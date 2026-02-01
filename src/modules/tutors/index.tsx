import { PageHeader } from "@/shared/components/PageHeader";
import { EmptyState } from "@/shared/components/EmptyState";
import { Button } from "@/shared/ui/button";
import { Plus } from "lucide-react";

export default function TutorsModule() {
    return (
        <div className="space-y-6">
            <PageHeader
                title="Tutores"
                description="Gerencie o cadastro de tutores e proprietários."
                action={
                    <Button className="gap-2">
                        <Plus className="h-4 w-4" />
                        Novo Tutor
                    </Button>
                }
            />
            <EmptyState
                title="Nenhum tutor encontrado"
                description="Cadastre os responsáveis peos animais."
                actionLabel="Cadastrar Tutor"
                onAction={() => alert("Criar tutor")}
            />
        </div>
    );
}
