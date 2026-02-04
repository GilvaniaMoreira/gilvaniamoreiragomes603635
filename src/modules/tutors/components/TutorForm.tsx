import { useForm } from "react-hook-form"
import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { EntityFormLayout } from "@/shared/components/EntityFormLayout"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/shared/ui/form"
import { Input } from "@/shared/ui/input"
import { EntityPhotoUpload } from "@/shared/components/EntityPhotoUpload"
import { TutorFormValues, tutorSchema } from "../schemas/tutor.schema"
import { maskUtils } from "@/core/utils/mask.utils"

import { TutorResponseDto, TutorResponseComPetsDto } from "../types/tutor.types"

interface TutorFormProps {
    initialData?: TutorResponseDto | TutorResponseComPetsDto
    onSubmit: (data: TutorFormValues, photo?: File, removePhoto?: boolean) => void
    onCancel: () => void
    isLoading: boolean
    submitLabel: string
}

export function TutorForm({ initialData, onSubmit, onCancel, isLoading, submitLabel }: TutorFormProps) {
    const form = useForm<TutorFormValues>({
        resolver: zodResolver(tutorSchema),
        defaultValues: {
            nome: initialData?.nome || "",
            telefone: maskUtils.phone(initialData?.telefone) || "",
            email: initialData?.email || "",
            endereco: initialData?.endereco || "",
            cpf: initialData?.cpf ? maskUtils.cpf(initialData.cpf) : "",
        },
    })

    const [selectedFile, setSelectedFile] = useState<File | null | undefined>(undefined)

    const handleFileSelect = (file: File | null) => {
        setSelectedFile(file)
    }

    const handleSubmit = (data: TutorFormValues) => {
        const cleanData = {
            ...data, // validated data
        }
        onSubmit(data, selectedFile === null ? undefined : (selectedFile || undefined), selectedFile === null)
    }
    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)}>
                <EntityFormLayout
                    onCancel={onCancel}
                    isLoading={isLoading}
                    submitLabel={submitLabel}
                    photoSlot={
                        <div className="space-y-4">
                            <h3 className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                Foto do Tutor
                            </h3>
                            <EntityPhotoUpload
                                currentPhotoUrl={initialData?.foto?.url}
                                onFileSelect={handleFileSelect}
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
                                        <FormLabel>Nome Completo *</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Ex: João da Silva" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name="telefone"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Telefone *</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="(00) 00000-0000"
                                                    {...field}
                                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                        const masked = maskUtils.phone(e.target.value)
                                                        field.onChange(masked)
                                                    }}
                                                    maxLength={15}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="cpf"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>CPF</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="000.000.000-00"
                                                    {...field}
                                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                        const masked = maskUtils.cpf(e.target.value)
                                                        field.onChange(masked)
                                                    }}
                                                    maxLength={14}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input type="email" placeholder="email@exemplo.com" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="endereco"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Endereço</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Rua, Número, Bairro, Cidade" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    }
                />
            </form>
        </Form>
    )
}
