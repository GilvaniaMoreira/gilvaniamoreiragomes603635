import { useState, useCallback, useRef, useEffect } from "react"
import { Upload, X } from "lucide-react"
import { Button } from "@/shared/ui/button"
import { cn } from "@/core/utils/cn"

interface EntityPhotoUploadProps {
    currentPhotoUrl?: string
    onFileSelect: (file: File | null) => void
    previewUrl?: string | null
    className?: string
    acceptedTypes?: string[]
    maxSizeInMB?: number
}

export function EntityPhotoUpload({
    currentPhotoUrl,
    onFileSelect,
    previewUrl: externalPreview,
    className,
    acceptedTypes = ['image/jpeg', 'image/png', 'image/webp'],
    maxSizeInMB = 5
}: EntityPhotoUploadProps) {
    const [preview, setPreview] = useState<string | null>(externalPreview || currentPhotoUrl || null)
    const [isDragging, setIsDragging] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)

    // Update preview if external props change (e.g. initial load)
    useEffect(() => {
        if (externalPreview !== undefined) {
            setPreview(externalPreview)
        } else if (currentPhotoUrl) {
            setPreview(currentPhotoUrl)
        }
    }, [externalPreview, currentPhotoUrl])


    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(true)
    }, [])

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
    }, [])

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)

        const file = e.dataTransfer.files?.[0]
        if (file && validateFile(file)) {
            processFile(file)
        }
    }, [])

    const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file && validateFile(file)) {
            processFile(file)
        }
    }, [])

    const validateFile = (file: File) => {
        if (!acceptedTypes.includes(file.type)) {
            alert(`Apenas arquivos do tipo ${acceptedTypes.join(', ')} são permitidos.`)
            return false
        }
        if (file.size > maxSizeInMB * 1024 * 1024) {
            alert(`O arquivo deve ter no máximo ${maxSizeInMB}MB.`)
            return false
        }
        return true
    }

    const processFile = (file: File) => {
        const reader = new FileReader()
        reader.onloadend = () => {
            setPreview(reader.result as string)
        }
        reader.readAsDataURL(file)
        onFileSelect(file)
    }

    const clearPhoto = () => {
        setPreview(null)
        onFileSelect(null)
        if (fileInputRef.current) {
            fileInputRef.current.value = ""
        }
    }

    return (
        <div className={cn("space-y-4", className)}>
            <div
                className={cn(
                    "relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-xl transition-colors cursor-pointer",
                    isDragging ? "border-blue-500 bg-blue-50" : "border-slate-300 hover:border-blue-400 hover:bg-slate-50",
                    preview ? "border-none p-0" : "p-6"
                )}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => !preview && fileInputRef.current?.click()}
            >
                {preview ? (
                    <div className="relative w-full h-full rounded-xl overflow-hidden group">
                        <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <Button
                                type="button"
                                variant="destructive"
                                size="sm"
                                onClick={(e) => {
                                    e.stopPropagation()
                                    clearPhoto()
                                }}
                            >
                                <X className="w-4 h-4 mr-2" />
                                Remover Foto
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="text-center space-y-2">
                        <div className="p-4 bg-blue-100 text-blue-600 rounded-full mx-auto w-fit">
                            <Upload className="w-6 h-6" />
                        </div>
                        <div className="text-sm">
                            <span className="font-semibold text-primary-blue">Clique para enviar</span> ou arraste e solte
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Formatos suportados: {acceptedTypes.map(t => t.split('/')[1].toUpperCase()).join(', ')} (max. {maxSizeInMB}MB)
                        </p>
                    </div>
                )}
                <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    accept={acceptedTypes.join(',')}
                    onChange={handleFileInput}
                />
            </div>
        </div>
    )
}
