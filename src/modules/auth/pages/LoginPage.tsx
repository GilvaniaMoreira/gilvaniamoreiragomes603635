import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LoginForm } from '../components/LoginForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card';

export function LoginPage() {
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard', { replace: true }); // Or home '/'
        }
    }, [isAuthenticated, navigate]);

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image - Happy Pets */}
            <div
                className="absolute inset-0 bg-cover bg-center z-0 bg-no-repeat fixed"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=2669&auto=format&fit=crop")' }}
            />

            {/* Content */}
            <div className="relative z-20 w-full max-w-md px-4">
                <Card className="w-full bg-white shadow-xl rounded-2xl border-0">
                    <CardHeader className="space-y-4 text-center pb-2">
                        {/* Government Logo Layout */}
                        <div className="mx-auto flex flex-col items-center justify-center space-y-2">
                            <div className="h-16 w-16 bg-blue-900 rounded-lg flex items-center justify-center shadow-sm">
                                <span className="text-white font-serif text-2xl font-bold">MT</span>
                            </div>
                            <span className="text-xs font-semibold tracking-widest text-blue-900 uppercase opacity-80">
                                Governo do Estado
                            </span>
                        </div>

                        <div className="space-y-1 mt-4">
                            <CardTitle className="text-3xl font-bold tracking-tight text-blue-900">
                                Pet Manager
                            </CardTitle>
                            <CardDescription className="text-base text-slate-500 font-medium">
                                Sistema de Cadastro Público de Pets e Tutores
                            </CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-4">
                        <LoginForm />
                    </CardContent>
                </Card>

                <p className="mt-4 text-center text-sm text-blue-100 opacity-80">
                    &copy; {new Date().getFullYear()} Governo do Estado. Todos os direitos reservados.
                </p>
            </div>
        </div>
    );
}
