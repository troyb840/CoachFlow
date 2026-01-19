'use client'

import { deleteService } from '@/app/actions/service'
import { Trash2 } from 'lucide-react'
import { useTransition } from 'react'

export function DeleteServiceButton({ id }: { id: string }) {
    const [isPending, startTransition] = useTransition()

    return (
        <button
            onClick={() => {
                if (confirm('Are you sure you want to delete this service?')) {
                    startTransition(async () => {
                        await deleteService(id)
                    })
                }
            }}
            disabled={isPending}
            className="text-red-600 hover:text-red-900 disabled:opacity-50"
        >
            <Trash2 className="w-4 h-4" />
        </button>
    )
}
