import { PageHeader } from "@/shared/components/PageHeader";
import { EmptyState } from "@/shared/components/EmptyState";

export default function HealthModule() {
    return (
        <div className="space-y-6">
            <PageHeader
                title="Health Check"
                description="Monitoramento de saúde do sistema e integrações."
            />
            <EmptyState
                title="Sistema Operacional"
                description="Todos os serviços estão funcionando normalmente."
            />
        </div>
    );
}
