import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LoginForm } from '../components/LoginForm';
import { Card, CardContent } from '@/shared/ui/card';
import bgImage from '@/assets/bg-image.jpg';

export function LoginPage() {
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard', { replace: true });
        }
    }, [isAuthenticated, navigate]);

    return (
        <div className="flex min-h-screen w-full">
            <div className="flex w-full flex-col items-center justify-center p-8 sm:w-[500px] sm:flex-none">
                <div className="mx-auto w-full max-w-[350px] space-y-6">
                    <div className="flex flex-col space-y-2 text-center">
                        <h1 className="text-2xl font-semibold tracking-tight text-blue-900">
                            Pet Manager
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Sistema de Cadastro Público de Pets e Tutores
                        </p>
                    </div>

                    <Card className="border-0 shadow-none">
                        <CardContent className="p-0">
                            <LoginForm />
                        </CardContent>
                    </Card>

                    <p className="px-8 text-center text-sm text-muted-foreground">
                        &copy; {new Date().getFullYear()} Governo do Estado do Mato Grosso.
                    </p>
                </div>
            </div>
            <div className="relative hidden flex-1 sm:flex bg-muted text-white dark:border-r">
                <div
                    className="relative h-full w-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${bgImage})` }}
                >
                    <div className="absolute inset-0 bg-blue-900/20" />
                </div>
            </div>
        </div>
    );
}
