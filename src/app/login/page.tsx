'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CircleAlert, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { login } from '../../features/auth/api/auth';
import { auth, firestore } from '@/lib/firebase/config';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const Login = () => {
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    // the password starts hidden; the eye button reveals it
    const [isVisible, setIsVisible] = useState<boolean>(false);

    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            // executes firebase authentication
            await login(email, password);

            // guarantees user object is instantiated before database query
            if (!auth.currentUser) {
                throw new Error('usuário não instanciado após o login');
            }

            // fetches user document to validate existence
            const userDocSnap = await getDoc(doc(firestore, 'users', auth.currentUser.uid));

            if (userDocSnap.exists()) {
                // redirects to unified learning environment
                router.push('/learn');
            } else {
                setError('Não encontramos o seu perfil. Fale com o professor da disciplina.');
                await auth.signOut();
            }
        } catch {
            setError('E-mail ou senha incorretos.');
        } finally {
            setIsLoading(false);
        }
    };

    // toggles the password input type
    const toggleVisibility = () => setIsVisible(!isVisible);

    return (
        <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-12">
            <div className="flex w-full max-w-sm flex-col gap-8">
                <div className="flex flex-col gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element -- small svg, same as the sidebar */}
                    <img src="/ui/logo-horizontal.svg" alt="Graphics is Cool" className="mb-4 h-9 self-start" />
                    <h1 className="text-4xl leading-[1.05]">Entrar</h1>
                    <p className="text-[15px] leading-relaxed text-muted-foreground">
                        Use a sua conta da disciplina para acompanhar o roadmap e a sua equipe.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5" aria-describedby={error ? 'login-error' : undefined}>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="email">E-mail</Label>
                        <Input
                            id="email"
                            type="email"
                            autoComplete="email"
                            placeholder="voce@alu.ufc.br"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            startContent={<Mail />}
                            aria-invalid={error ? true : undefined}
                            required
                            disabled={isLoading}
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="password">Senha</Label>
                        <Input
                            id="password"
                            type={isVisible ? 'text' : 'password'}
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            startContent={<Lock />}
                            endContent={
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon-sm"
                                    onClick={toggleVisibility}
                                    aria-label={isVisible ? 'Ocultar senha' : 'Mostrar senha'}
                                    aria-pressed={isVisible}
                                    className="-mr-1.5"
                                >
                                    {isVisible ? <EyeOff /> : <Eye />}
                                </Button>
                            }
                            aria-invalid={error ? true : undefined}
                            required
                            disabled={isLoading}
                        />
                    </div>

                    {error && (
                        <p id="login-error" role="alert" className="flex items-start gap-2 text-sm text-destructive">
                            <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                            {error}
                        </p>
                    )}

                    <div className="mt-2 flex flex-col gap-2">
                        <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                            {isLoading ? 'Entrando…' : 'Entrar'}
                        </Button>
                        <Button
                            type="button"
                            variant="ghost"
                            size="lg"
                            className="w-full"
                            onClick={() => router.push('/learn')}
                            disabled={isLoading}
                        >
                            Continuar como visitante
                        </Button>
                    </div>
                </form>
            </div>
        </main>
    );
};

export default Login;
