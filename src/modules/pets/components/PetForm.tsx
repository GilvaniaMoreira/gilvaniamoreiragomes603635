import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/shared/ui/form"
import { Input } from "@/shared/ui/input"
import { EntityPhotoUpload } from "@/shared/components/EntityPhotoUpload"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { EntityFormLayout } from "@/shared/components/EntityFormLayout"

import { petSchema, type PetFormData } from "../schemas/pet.schema"

export type { PetFormData }

interface PetFormProps {
    initialData?: PetFormData & { photoUrl?: string }
    onSubmit: (data: PetFormData, photo: File | null | undefined, removePhoto?: boolean) => Promise<void>
    isLoading?: boolean
    submitLabel?: string
}

export function PetForm({ initialData, onSubmit, isLoading, submitLabel = "Salvar" }: PetFormProps) {
    const navigate = useNavigate()
    const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null)

    const form = useForm<PetFormData>({
        resolver: zodResolver(petSchema),
        defaultValues: {
            nome: initialData?.nome || "",
            raca: initialData?.raca || "",
            idade: initialData?.idade,
        },
    })

    const handleSubmit = async (data: PetFormData) => {
        await onSubmit(data, selectedPhoto === null ? undefined : (selectedPhoto || null), selectedPhoto === null)
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)}>
                <EntityFormLayout
                    isLoading={isLoading}
                    submitLabel={submitLabel}
                    onCancel={() => navigate(-1)}
                    photoSlot={
                        <div className="space-y-4">
                            <h3 className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                Foto do Pet
                            </h3>
                            <EntityPhotoUpload
                                currentPhotoUrl={initialData?.photoUrl}
                                onFileSelect={setSelectedPhoto}
                                className="w-full h-full min-h-[300px]"
                            />
                        </div>
                    }
                    fieldsSlot={
                        <div className="space-y-4">
                            <FormField
                                control={form.control}
                                name="nome"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Nome *</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Nome do pet" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name="raca"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Raça</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Raça do pet" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="idade"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Idade (anos)</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    placeholder="Idade em anos"
                                                    min={1}
                                                    max={100}
                                                    {...field}
                                                    value={field.value ?? ''}
                                                    onChange={(e) => field.onChange(e.target.value)}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>
                    }
                />
            </form>
        </Form>
    )
}
