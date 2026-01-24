import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createBookingSession } from './booking'

const mocks = vi.hoisted(() => {
    const dbMock = {
        query: {
            services: { findFirst: vi.fn() },
            bookings: { findFirst: vi.fn() },
            clients: { findFirst: vi.fn() },
        },
        insert: vi.fn()
    }
    // recursive mock for insert builder
    dbMock.insert.mockReturnValue({
        values: vi.fn().mockReturnValue({
            returning: vi.fn()
        })
    })

    const stripeMock = {
        checkout: {
            sessions: {
                create: vi.fn()
            }
        }
    }
    return {
        db: dbMock,
        stripe: stripeMock
    }
})

vi.mock('@/lib/db', () => ({ db: mocks.db }))
vi.mock('@/lib/stripe', () => ({ stripe: mocks.stripe }))

vi.mock('next/headers', () => ({
    headers: vi.fn(async () => ({
        get: vi.fn((key) => {
            if (key === 'origin') return 'http://localhost:3000'
            return null
        })
    }))
}))

describe('createBookingSession', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        // Reset default mock implementations if needed
        mocks.db.insert.mockReturnValue({
            values: vi.fn().mockReturnValue({
                returning: vi.fn().mockResolvedValue([{ id: 'booking-123' }])
            })
        })
    })

    const validFormData = new FormData()
    validFormData.append('serviceId', 'service-123')
    validFormData.append('startTime', new Date().toISOString())
    validFormData.append('clientName', 'Test Client')
    validFormData.append('clientEmail', 'test@example.com')
    validFormData.append('answers', '{}')

    it('should return error for invalid input', async () => {
        const formData = new FormData()
        // Missing fields
        const result = await createBookingSession(formData)
        expect(result).toHaveProperty('error')
    })

    it('should return error if service not found', async () => {
        mocks.db.query.services.findFirst.mockResolvedValue(null)
        const result = await createBookingSession(validFormData)
        expect(result).toEqual({ error: 'Service not found' })
    })

    it('should return error if time slot is conflicted', async () => {
        mocks.db.query.services.findFirst.mockResolvedValue({
            id: 'service-123',
            durationMinutes: 60,
            coachId: 'coach-123',
            coach: { slug: 'coach-slug' }
        })

        // Simulate conflict
        mocks.db.query.bookings.findFirst.mockResolvedValue({ id: 'existing-booking' })

        const result = await createBookingSession(validFormData)
        expect(result).toEqual({ error: 'Time slot no longer available' })
    })

    it('should successfully create booking and return Stripe URL', async () => {
        // Setup service
        mocks.db.query.services.findFirst.mockResolvedValue({
            id: 'service-123',
            name: 'Test Service',
            description: 'Desc',
            durationMinutes: 60,
            priceCents: 1000,
            currency: 'USD',
            coachId: 'coach-123',
            coach: { slug: 'coach-slug' }
        })

        // No conflict
        mocks.db.query.bookings.findFirst.mockResolvedValue(null)

        // Existing client found
        mocks.db.query.clients.findFirst.mockResolvedValue({ id: 'client-123' })

        // Mock insert returning
        // Note: insert mock structure is complex, ensure it's set up in beforeEach or here
        // We set a default in beforeEach, but let's be explicit here just in case logic matches
        const returningMock = vi.fn().mockResolvedValue([{ id: 'booking-123' }])
        mocks.db.insert.mockReturnValue({
            values: vi.fn().mockReturnValue({
                returning: returningMock
            })
        })

        // Mock Stripe success
        mocks.stripe.checkout.sessions.create.mockResolvedValue({ url: 'https://stripe.com/checkout' })

        const result = await createBookingSession(validFormData)
        expect(result).toEqual({ url: 'https://stripe.com/checkout' })

        // Verify Stripe called with correct metadata
        expect(mocks.stripe.checkout.sessions.create).toHaveBeenCalledWith(expect.objectContaining({
            metadata: {
                bookingId: 'booking-123',
                serviceId: 'service-123'
            }
        }))
    })
})
