import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/shared/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/shared/ui/form"
import { Input } from "@/shared/ui/input"
import { PhotoUpload } from "./PhotoUpload"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Loader2 } from "lucide-react"

import { petSchema, type PetFormData } from "../schemas/pet.schema"

export type { PetFormData }

interface PetFormProps {
    initialData?: PetFormData & { photoUrl?: string }
    onSubmit: (data: PetFormData, photo: File | null) => Promise<void>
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
        await onSubmit(data, selectedPhoto)
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
                <div className="space-y-6">
                    <div className="space-y-4">
                        <h3 className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            Foto do Pet
                        </h3>
                        <PhotoUpload
                            currentPhotoUrl={initialData?.photoUrl}
                            onFileSelect={setSelectedPhoto}
                        />
                    </div>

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

                <div className="flex gap-4 justify-end">
                    <Button type="button" variant="outline" onClick={() => navigate(-1)} disabled={isLoading}>
                        Cancelar
                    </Button>
                    <Button type="submit" disabled={isLoading}>
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {submitLabel}
                    </Button>
                </div>
            </form>
        </Form>
    )
}
