import { useState, useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, UserPlus, Users, Mail, Lock, Shield } from "lucide-react";

export default function Admin() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Redirecionar se não for admin
  useEffect(() => {
    if (isAuthenticated && user?.name !== "snowx") {
      setLocation("/");
    }
  }, [isAuthenticated, user, setLocation]);

  // Procedimentos tRPC
  const listUsers = trpc.auth.listUsers.useQuery(undefined, {
    enabled: isAuthenticated && user?.name === "snowx"
  });
  
  const registerMutation = trpc.auth.registerDirect.useMutation();

  const handleCreateAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email || !password) {
      setError("Preencha email e senha");
      return;
    }

    try {
      await registerMutation.mutateAsync({ email, password, name });
      setSuccess("✓ Conta criada com sucesso!");
      setEmail("");
      setPassword("");
      setName("");
      setTimeout(() => {
        setSuccess("");
        listUsers.refetch();
      }, 2000);
    } catch (err: any) {
      setError(err.message || "Erro ao criar conta");
    }
  };

  if (!isAuthenticated || user?.name !== "snowx") {
    return null;
  }

  return (
    <div className="min-h-screen bg-cineverse-dark text-white font-inter">
      {/* HEADER */}
      <div className="sticky top-0 z-40 px-6 py-6 border-b border-white/5 bg-gradient-to-b from-black/95 to-black/80 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setLocation("/")}
            className="p-2 hover:bg-white/10 rounded-full transition"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Shield className="text-cineverse-purple" /> Painel Admin
          </h1>
        </div>
        <div className="text-sm text-gray-400">
          Usuário: <span className="text-cineverse-purple font-bold">{user?.name}</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* FORMULÁRIO CRIAR CONTA */}
        <div className="lg:col-span-1">
          <div className="bg-cineverse-card rounded-2xl p-6 border border-white/10 sticky top-32">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <UserPlus size={20} className="text-cineverse-purple" /> Criar Conta
            </h2>

            {error && (
              <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3 mb-4 text-red-200 text-xs">
                {error}
              </div>
            )}
            {success && (
              <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-3 mb-4 text-green-200 text-xs">
                {success}
              </div>
            )}

            <form onSubmit={handleCreateAccount} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Nome (opcional)</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nome do usuário"
                  className="w-full bg-cineverse-input border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-cineverse-purple"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">E-mail *</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="usuario@email.com"
                    className="w-full bg-cineverse-input border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-cineverse-purple"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Senha *</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-cineverse-input border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-cineverse-purple"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={registerMutation.isLoading}
                className="w-full bg-cineverse-purple py-3 rounded-lg font-bold hover:shadow-lg hover:shadow-cineverse-glow transition disabled:opacity-50"
              >
                {registerMutation.isLoading ? "Criando..." : "Criar Acesso"}
              </button>
            </form>
          </div>
        </div>

        {/* LISTA DE USUÁRIOS */}
        <div className="lg:col-span-2">
          <div className="bg-cineverse-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Users size={20} className="text-cineverse-purple" /> Usuários Cadastrados ({listUsers.data?.length || 0})
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/5 text-gray-400 text-xs uppercase tracking-wider">
                    <th className="px-4 py-3 font-medium">Nome</th>
                    <th className="px-4 py-3 font-medium">E-mail</th>
                    <th className="px-4 py-3 font-medium">Tipo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {listUsers.data && listUsers.data.length > 0 ? (
                    listUsers.data.map((u: any) => (
                      <tr key={u.id} className="hover:bg-white/5 transition">
                        <td className="px-4 py-4">
                          <div className="font-medium">{u.name || "Sem nome"}</div>
                        </td>
                        <td className="px-4 py-4 text-gray-300 break-all">{u.email || "N/A"}</td>
                        <td className="px-4 py-4">
                          <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                            u.role === 'admin' ? 'bg-cineverse-purple/20 text-cineverse-purple' : 'bg-gray-500/20 text-gray-400'
                          }`}>
                            {u.role || 'user'}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={3} className="px-4 py-8 text-center text-gray-500">
                        {listUsers.isLoading ? "Carregando..." : "Nenhum usuário"}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
