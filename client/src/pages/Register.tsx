import { useState } from "react";
import { Eye, EyeOff, ArrowLeft, Check } from "lucide-react";
import { useLocation } from "wouter";
import { useLanguage } from "@/hooks/useLanguage";
import { trpc } from "@/lib/trpc";

type RegisterStep = "form" | "verify";

export default function Register() {
  const [, setLocation] = useLocation();
  const { t } = useLanguage();
  const [step, setStep] = useState<RegisterStep>("form");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [code, setCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState<"weak" | "medium" | "strong">("weak");

  const registerMutation = trpc.auth.register.useMutation();
  const verifyCodeMutation = trpc.auth.verifyCode.useMutation();

  // Calculate password strength
  const calculatePasswordStrength = (pwd: string) => {
    if (pwd.length < 8) return "weak";
    if (pwd.length < 12) return "medium";
    return "strong";
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const pwd = e.target.value;
    setPassword(pwd);
    setPasswordStrength(calculatePasswordStrength(pwd));
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (!email || !password || !confirmPassword) {
        setError("Por favor, preencha todos os campos");
        return;
      }

      if (password !== confirmPassword) {
        setError("As senhas não conferem");
        return;
      }

      if (password.length < 8) {
        setError("A senha deve ter no mínimo 8 caracteres");
        return;
      }

      if (!acceptTerms) {
        setError("Você precisa aceitar os termos de serviço");
        return;
      }

      const result = await registerMutation.mutateAsync({
        email,
        password,
        confirmPassword,
      });

      if (result.success) {
        setStep("verify");
        setError("");
      }
    } catch (err: any) {
      setError(err.message || "Erro ao criar conta");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (!code || code.length !== 6) {
        setError("Por favor, insira um código válido de 6 dígitos");
        return;
      }

      const result = await verifyCodeMutation.mutateAsync({
        email,
        code,
      });

      if (result.success) {
        // Redirect to login
        setLocation("/login");
      }
    } catch (err: any) {
      setError(err.message || "Código inválido");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cineverse-dark text-white font-inter flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
        <button
          onClick={() => setLocation("/")}
          className="flex items-center gap-2 text-cineverse-purple hover:text-white transition"
        >
          <ArrowLeft size={20} /> Voltar
        </button>
        <div className="flex items-center gap-3">
          <div className="text-2xl font-bold text-cineverse-purple">▶</div>
          <div>
            <h1 className="text-lg font-bold tracking-widest">CINEVERSE</h1>
          </div>
        </div>
        <div className="w-20" /> {/* Spacer for alignment */}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="bg-cineverse-card rounded-2xl p-8 border border-white/10">
            {step === "form" ? (
              <>
                <h2 className="text-3xl font-bold mb-2 text-center">Criar conta</h2>
                <p className="text-gray-400 text-center mb-8">
                  Junte-se ao CineVerse e aproveite filmes grátis
                </p>

                {error && (
                  <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 mb-6 text-red-200 text-sm">
                    {error}
                  </div>
                )}

                <form onSubmit={handleRegister} className="space-y-6">
                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu@email.com"
                      className="w-full bg-cineverse-input border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cineverse-purple transition"
                    />
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Senha</label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={handlePasswordChange}
                        placeholder="••••••••"
                        className="w-full bg-cineverse-input border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cineverse-purple transition"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
                      >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                    {password && (
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all ${
                              passwordStrength === "weak"
                                ? "w-1/3 bg-red-500"
                                : passwordStrength === "medium"
                                ? "w-2/3 bg-yellow-500"
                                : "w-full bg-green-500"
                            }`}
                          />
                        </div>
                        <span className="text-xs text-gray-400">
                          {passwordStrength === "weak"
                            ? "Fraca"
                            : passwordStrength === "medium"
                            ? "Média"
                            : "Forte"}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Confirmar Senha</label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-cineverse-input border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cineverse-purple transition"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
                      >
                        {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                    {confirmPassword && password === confirmPassword && (
                      <div className="mt-2 flex items-center gap-2 text-green-400 text-sm">
                        <Check size={16} /> Senhas conferem
                      </div>
                    )}
                  </div>

                  {/* Accept Terms */}
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="acceptTerms"
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                      className="w-4 h-4 rounded border-white/20 bg-cineverse-input cursor-pointer mt-1"
                    />
                    <label htmlFor="acceptTerms" className="text-sm cursor-pointer">
                      Eu concordo com os{" "}
                      <a href="#" className="text-cineverse-purple hover:text-white transition">
                        Termos de Serviço
                      </a>{" "}
                      e{" "}
                      <a href="#" className="text-cineverse-purple hover:text-white transition">
                        Política de Privacidade
                      </a>
                    </label>
                  </div>

                  {/* Register Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-cineverse-purple py-3 rounded-lg font-bold hover:shadow-lg hover:shadow-cineverse-glow transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Criando conta..." : "Criar conta"}
                  </button>
                </form>

                {/* Login Link */}
                <div className="mt-8 text-center">
                  <p className="text-gray-400">
                    Já tem uma conta?{" "}
                    <button
                      onClick={() => setLocation("/login")}
                      className="text-cineverse-purple hover:text-white transition font-medium"
                    >
                      Entrar
                    </button>
                  </p>
                </div>
              </>
            ) : (
              <>
                <h2 className="text-3xl font-bold mb-2 text-center">Verificar Email</h2>
                <p className="text-gray-400 text-center mb-8">
                  Enviamos um código de 6 dígitos para <br />
                  <span className="text-white font-medium">{email}</span>
                </p>

                {error && (
                  <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 mb-6 text-red-200 text-sm">
                    {error}
                  </div>
                )}

                <form onSubmit={handleVerifyCode} className="space-y-6">
                  {/* Code Input */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Código de Verificação</label>
                    <input
                      type="text"
                      value={code}
                      onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      placeholder="000000"
                      maxLength={6}
                      className="w-full bg-cineverse-input border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cineverse-purple transition text-center text-2xl tracking-widest font-bold"
                    />
                  </div>

                  {/* Verify Button */}
                  <button
                    type="submit"
                    disabled={loading || code.length !== 6}
                    className="w-full bg-cineverse-purple py-3 rounded-lg font-bold hover:shadow-lg hover:shadow-cineverse-glow transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Verificando..." : "Verificar Código"}
                  </button>
                </form>

                {/* Resend Code */}
                <div className="mt-8 text-center">
                  <p className="text-gray-400 text-sm">
                    Não recebeu o código?{" "}
                    <button
                      onClick={() => setStep("form")}
                      className="text-cineverse-purple hover:text-white transition font-medium"
                    >
                      Reenviar
                    </button>
                  </p>
                </div>

                {/* Back to Register */}
                <div className="mt-4 text-center">
                  <button
                    onClick={() => setStep("form")}
                    className="text-gray-400 hover:text-white transition text-sm"
                  >
                    ← Voltar ao formulário
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
