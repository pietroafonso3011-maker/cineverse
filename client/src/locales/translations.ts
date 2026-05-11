export const translations = {
  "pt-BR": {
    // Navbar
    navbar: {
      home: "Início",
      movies: "Filmes",
      series: "Séries",
      categories: "Categorias",
      collections: "Coleções",
      myList: "Minha Lista",
      search: "Pesquisar filmes...",
      login: "Entrar",
      signup: "Criar conta",
      logout: "Sair",
    },
    // Hero Section
    hero: {
      classic: "CLÁSSICO",
      watchNow: "Assistir agora",
      addToList: "Minha Lista",
    },
    // Sections
    sections: {
      featured: "Em destaque",
      recentReleases: "Lançamentos recentes",
      categories: "Categorias",
    },
    // Categories
    categories: {
      action: "Ação",
      adventure: "Aventura",
      classics: "Clássicos",
      comedy: "Comédia",
      drama: "Drama",
      scifi: "Ficção Científica",
    },
    // Sidebar
    sidebar: {
      welcomeBack: "Bem-vindo de volta!",
      loginToContinue: "Faça login para continuar assistindo",
      email: "Email ou nome de usuário",
      password: "Senha",
      rememberMe: "Lembrar de mim",
      forgotPassword: "Esqueceu sua senha?",
      login: "Entrar",
      orContinueWith: "Ou continue com",
      google: "Google",
      github: "GitHub",
      noAccount: "Não tem uma conta?",
      createAccount: "Criar conta",
      createYourAccount: "Crie sua conta",
      joinCineverse: "Junte-se ao CineVerse e aproveite filmes grátis",
      username: "Nome de usuário",
      confirmPassword: "Confirmar senha",
      iAgree: "Eu concordo com os",
      termsOfUse: "Termos de Uso",
      privacyPolicy: "Política de Privacidade",
      signup: "Criar conta",
      haveAccount: "Já tem uma conta?",
    },
    // Features
    features: {
      free: "100% Grátis",
      noAds: "Sem anúncios",
      classics: "Filmes Clássicos",
      publicDomain: "Domínio público",
      quality: "Qualidade",
      upTo1080p: "Até 1080p",
    },
    // Movie Details
    movieDetail: {
      back: "Voltar",
      watchNow: "Assistir agora",
      addToList: "Adicionar à lista",
      synopsis: "Sinopse",
      information: "Informações",
      year: "Ano",
      identifier: "Identificador",
      rating: "Avaliação",
      genre: "Gênero",
      director: "Diretor",
      watch: "Assistir",
    },
    // Language
    language: {
      portuguese: "Português",
      english: "English",
      selectLanguage: "Selecionar idioma",
    },
  },
  en: {
    // Navbar
    navbar: {
      home: "Home",
      movies: "Movies",
      series: "Series",
      categories: "Categories",
      collections: "Collections",
      myList: "My List",
      search: "Search movies...",
      login: "Sign In",
      signup: "Sign Up",
      logout: "Sign Out",
    },
    // Hero Section
    hero: {
      classic: "CLASSIC",
      watchNow: "Watch Now",
      addToList: "My List",
    },
    // Sections
    sections: {
      featured: "Featured",
      recentReleases: "Recent Releases",
      categories: "Categories",
    },
    // Categories
    categories: {
      action: "Action",
      adventure: "Adventure",
      classics: "Classics",
      comedy: "Comedy",
      drama: "Drama",
      scifi: "Sci-Fi",
    },
    // Sidebar
    sidebar: {
      welcomeBack: "Welcome back!",
      loginToContinue: "Sign in to continue watching",
      email: "Email or username",
      password: "Password",
      rememberMe: "Remember me",
      forgotPassword: "Forgot your password?",
      login: "Sign In",
      orContinueWith: "Or continue with",
      google: "Google",
      github: "GitHub",
      noAccount: "Don't have an account?",
      createAccount: "Create one",
      createYourAccount: "Create your account",
      joinCineverse: "Join CineVerse and enjoy free movies",
      username: "Username",
      confirmPassword: "Confirm password",
      iAgree: "I agree to the",
      termsOfUse: "Terms of Use",
      privacyPolicy: "Privacy Policy",
      signup: "Create Account",
      haveAccount: "Already have an account?",
    },
    // Features
    features: {
      free: "100% Free",
      noAds: "Ad-free",
      classics: "Classic Movies",
      publicDomain: "Public Domain",
      quality: "Quality",
      upTo1080p: "Up to 1080p",
    },
    // Movie Details
    movieDetail: {
      back: "Back",
      watchNow: "Watch Now",
      addToList: "Add to List",
      synopsis: "Synopsis",
      information: "Information",
      year: "Year",
      identifier: "Identifier",
      rating: "Rating",
      genre: "Genre",
      director: "Director",
      watch: "Watch",
    },
    // Language
    language: {
      portuguese: "Português",
      english: "English",
      selectLanguage: "Select Language",
    },
  },
};

export type Language = "pt-BR" | "en";
export type TranslationKey = keyof typeof translations["pt-BR"];
