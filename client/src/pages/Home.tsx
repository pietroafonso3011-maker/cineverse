import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { Play, Search, Globe, Shield, LogOut } from "lucide-react";
import { useLocation } from "wouter";
import { useLanguage } from "@/hooks/useLanguage";

function MovieCard({ movie }: { movie: any }) {
  return (
    <a href={`/movie/${movie.id}`} className="group cursor-pointer block">
      <div className="relative aspect-video rounded-lg overflow-hidden mb-3 bg-cineverse-card group-hover:scale-105 transition transform duration-300">
        <img
          src={movie.thumbnail}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Play size={40} className="text-white fill-white" />
        </div>
        <span className="absolute top-2 left-2 bg-black/70 px-2 py-1 text-xs font-bold rounded">1080P</span>
      </div>
      <h3 className="text-sm font-semibold truncate group-hover:text-cineverse-purple transition">{movie.title}</h3>
      <div className="flex items-center justify-between mt-1">
        <p className="text-xs text-gray-400">{movie.year}</p>
        {movie.rating && movie.rating !== "N/A" && (
          <p className="text-xs text-cineverse-purple font-semibold">⭐ {movie.rating}</p>
        )}
      </div>
    </a>
  );
}

export default function Home() {
  const [, setLocation] = useLocation();
  const { user, logout } = useAuth();
  const { language, toggleLanguage } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);

  // Fetch featured movies
  const { data: featuredMovies = [] } = trpc.movies.featured.useQuery();
  
  // Fetch all movies with pagination
  const { data: allMovies = [] } = trpc.movies.list.useQuery({ page: 1 });

  // Search movies
  const { data: searchMovies = [] } = trpc.movies.search.useQuery(
    { query: searchQuery },
    { enabled: searchQuery.length > 1 }
  );

  // Séries e Ação
  const series = allMovies.slice(0, 6);
  const actionMovies = allMovies.slice(6, 12);

  // Use first featured movie as hero
  const heroMovie = featuredMovies.length > 0 ? featuredMovies[0] : {
    id: "tt0111161",
    title: "METRÓPOLIS",
    year: "1927",
    description: "Em uma cidade futurista dividida entre ricos e pobres, um jovem tenta unir os dois mundos em uma história visionária de ficção científica.",
    thumbnail: "https://m.media-amazon.com/images/M/MV5BYjc0YzBhNzUtOWZkNC00MWE2LWFmZTgtNDJjNjZmYzc5MDZmXkEyXkFqcGc@._V1_SX300.jpg",
    rating: "8.3",
  };

  return (
    <div className="min-h-screen bg-cineverse-dark text-white font-inter">
      {/* NAVBAR FIXA */}
      <nav className="sticky top-0 z-50 bg-gradient-to-b from-black/95 to-black/80 backdrop-blur border-b border-white/5">
        <div className="flex items-center justify-between px-6 py-4 gap-4">
          {/* LOGO */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="text-2xl font-bold text-cineverse-purple">▶</div>
            <div>
              <h1 className="text-lg font-bold tracking-widest">CINEVERSE</h1>
              <p className="text-xs text-gray-400 tracking-widest">FREE MOVIES</p>
            </div>
          </div>

          {/* BARRA DE PESQUISA CENTRALIZADA */}
          <div className="flex-1 max-w-md">
            <div className="flex items-center bg-cineverse-input px-4 py-2 rounded-full gap-2">
              <Search size={18} className="text-gray-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Pesquisar filmes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none text-sm flex-1 min-w-0"
              />
            </div>
          </div>

          {/* CONTROLES DIREITA */}
          <div className="flex items-center gap-3 flex-shrink-0">
            {/* IDIOMA */}
            <div className="relative">
              <button
                onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium hover:text-cineverse-purple transition"
              >
                <Globe size={18} />
                <span className="text-xs hidden sm:inline">{language === "pt-BR" ? "PT" : "EN"}</span>
              </button>
              {showLanguageMenu && (
                <div className="absolute top-full right-0 mt-2 bg-cineverse-card border border-white/10 rounded-lg overflow-hidden z-50">
                  <button
                    onClick={() => {
                      if (language !== "pt-BR") toggleLanguage();
                      setShowLanguageMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-cineverse-input transition flex items-center gap-2"
                  >
                    <span>🇧🇷</span>
                    <span>Português</span>
                    {language === "pt-BR" && <span className="ml-auto text-cineverse-purple">✓</span>}
                  </button>
                  <button
                    onClick={() => {
                      if (language !== "en") toggleLanguage();
                      setShowLanguageMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-cineverse-input transition flex items-center gap-2 border-t border-white/10"
                  >
                    <span>🇺🇸</span>
                    <span>English</span>
                    {language === "en" && <span className="ml-auto text-cineverse-purple">✓</span>}
                  </button>
                </div>
              )}
            </div>

            {/* BOTÃO ADMIN - APENAS PARA SNOWX */}
            {user?.name === "snowx" && (
              <button
                onClick={() => setLocation("/admin")}
                className="flex items-center gap-2 px-3 py-2 bg-cineverse-purple/20 border border-cineverse-purple/50 rounded-lg text-cineverse-purple hover:bg-cineverse-purple hover:text-white transition text-sm font-bold"
              >
                <Shield size={18} />
                <span className="hidden sm:inline">ADMIN</span>
              </button>
            )}

            {/* BOTÃO SAIR */}
            <button
              onClick={() => logout()}
              className="flex items-center gap-2 px-3 py-2 text-gray-400 hover:text-white transition"
            >
              <LogOut size={18} />
              <span className="hidden sm:inline text-sm">Sair</span>
            </button>
          </div>
        </div>
      </nav>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="hero-cineverse relative h-96 md:h-[500px] rounded-3xl overflow-hidden mx-6 my-6 bg-gradient-to-r from-cineverse-dark via-cineverse-dark to-transparent">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{
              backgroundImage: `url('${heroMovie.thumbnail}')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-cineverse-dark via-cineverse-dark/50 to-transparent" />
          
          <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-12 max-w-2xl">
            <p className="text-cineverse-purple font-bold text-xs md:text-sm tracking-widest mb-4">DESTAQUE • {heroMovie.year}</p>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">{heroMovie.title}</h1>
            <p className="text-gray-300 text-sm md:text-base mb-8 max-w-lg leading-relaxed">{heroMovie.description}</p>
            
            <div className="flex items-center gap-4 mb-8">
              <button 
                onClick={() => setLocation(`/movie/${heroMovie.id}`)}
                className="flex items-center gap-2 bg-cineverse-purple px-6 py-3 rounded-lg font-bold hover:shadow-lg hover:shadow-cineverse-glow transition"
              >
                <Play size={20} fill="currentColor" /> Assistir Agora
              </button>
            </div>
          </div>
        </section>

        {/* RESULTADOS DE BUSCA */}
        {searchQuery.length > 1 && (
          <section className="px-6 md:px-12 py-8">
            <h2 className="text-2xl font-bold mb-6">Resultados para "{searchQuery}"</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {searchMovies.map((movie: any) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </section>
        )}

        {/* FILMES POPULARES */}
        <section className="px-6 md:px-12 py-8">
          <h2 className="text-2xl font-bold mb-6">Filmes Populares</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
            {featuredMovies.map((movie: any) => (
              <div key={movie.id} className="min-w-[200px] md:min-w-[250px] snap-start">
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        </section>

        {/* SÉRIES */}
        <section className="px-6 md:px-12 py-8">
          <h2 className="text-2xl font-bold mb-6">Séries</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
            {series.map((movie: any) => (
              <div key={movie.id} className="min-w-[200px] md:min-w-[250px] snap-start">
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        </section>

        {/* AÇÃO */}
        <section className="px-6 md:px-12 py-8">
          <h2 className="text-2xl font-bold mb-6">Ação</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
            {actionMovies.map((movie: any) => (
              <div key={movie.id} className="min-w-[200px] md:min-w-[250px] snap-start">
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        </section>

        {/* ESPAÇO RODAPÉ */}
        <div className="h-12" />
      </main>
    </div>
  );
}
