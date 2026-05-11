import { useParams, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, Play, Plus } from "lucide-react";
import { useState } from "react";

export default function MovieDetail() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const movieId = params.id as string;
  
  const { data: movie, isLoading, error } = trpc.movies.byId.useQuery({ id: movieId });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-cineverse-dark text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cineverse-purple mx-auto mb-4" />
          <p>Carregando filme...</p>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-cineverse-dark text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">Erro ao carregar o filme</p>
          <button
            onClick={() => setLocation("/")}
            className="px-6 py-2 bg-cineverse-purple rounded-lg font-bold hover:shadow-lg hover:shadow-cineverse-glow transition"
          >
            Voltar para Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cineverse-dark text-white font-inter">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-gradient-to-b from-black/90 to-transparent px-6 py-4 border-b border-white/5">
        <button
          onClick={() => setLocation("/")}
          className="flex items-center gap-2 text-cineverse-purple hover:text-white transition"
        >
          <ArrowLeft size={20} /> Voltar
        </button>
      </div>

      {/* Movie Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Movie Info */}
          <div className="md:col-span-1">
            <div className="rounded-xl overflow-hidden mb-6">
              <img
                src={movie.thumbnail}
                alt={movie.title}
                className="w-full h-auto object-cover rounded-xl"
              />
            </div>
            <div className="space-y-4">
              <button 
                onClick={() => setLocation(`/watch/${movie.id}`)}
                className="w-full flex items-center justify-center gap-2 bg-cineverse-purple py-3 rounded-lg font-bold hover:shadow-lg hover:shadow-cineverse-glow transition"
              >
                <Play size={20} fill="currentColor" /> Assistir agora
              </button>
              <button className="w-full flex items-center justify-center gap-2 bg-white/10 backdrop-blur py-3 rounded-lg font-bold border border-white/20 hover:border-cineverse-purple transition">
                <Plus size={20} /> Adicionar à lista
              </button>
            </div>
          </div>

          {/* Player and Details */}
          <div className="md:col-span-2">
            <h1 className="text-4xl font-black mb-2">{movie.title}</h1>
            <p className="text-gray-400 mb-6">{movie.year}</p>

            {movie.description && (
              <div className="mb-8">
                <h2 className="text-xl font-bold mb-4">Sinopse</h2>
                <p className="text-gray-300 leading-relaxed">{movie.description}</p>
              </div>
            )}

            {/* Player Preview */}
            <div className="mb-8" data-player>
              <h2 className="text-xl font-bold mb-4">Assistir</h2>
              <div 
                onClick={() => setLocation(`/watch/${movie.id}`)}
                className="bg-black rounded-xl overflow-hidden aspect-video relative group cursor-pointer"
              >
                <img 
                  src={movie.thumbnail} 
                  alt={movie.title} 
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-30 transition-opacity"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-cineverse-purple p-6 rounded-full shadow-lg shadow-cineverse-glow group-hover:scale-110 transition transform">
                    <Play size={40} fill="currentColor" />
                  </div>
                </div>
              </div>
              <p className="text-center text-gray-500 mt-4 text-sm">Clique para abrir o player profissional</p>
            </div>

            {/* Movie Info */}
            <div className="bg-cineverse-card rounded-xl p-6 border border-white/5">
              <h2 className="text-xl font-bold mb-4">Informações</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm">Ano</p>
                  <p className="text-lg font-semibold">{movie.year}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Identificador</p>
                  <p className="text-lg font-semibold break-all">{movie.id}</p>
                </div>
                {movie.rating && movie.rating !== "N/A" && (
                  <div>
                    <p className="text-gray-400 text-sm">Avaliação</p>
                    <p className="text-lg font-semibold">⭐ {movie.rating}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
