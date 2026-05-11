# CineVerse - Project TODO

## Frontend Components & Pages

### Navbar & Navigation
- [x] Navbar premium com logo CineVerse, links (Início, Filmes, Séries, Categorias, Coleções, Minha Lista)
- [x] Barra de busca integrada na navbar com ícone de lupa
- [x] Botões "Entrar" e "Criar conta" na navbar
- [x] Responsividade da navbar em mobile (menu hamburger)

### Hero Section
- [x] Hero gigante com imagem de fundo cinematográfica
- [x] Título "METRÓPOLIS" em destaque (caixa alta)
- [x] Subtítulo "CLÁSSICO • 1927"
- [x] Descrição do filme no hero
- [x] Botão roxo "Assistir agora" com efeito glow
- [x] Botão "Minha Lista" com ícone de adição
- [x] Indicadores de slide (dots) no hero
- [ ] Navegação entre slides no hero (setas)

### Sidebar de Autenticação
- [x] Painel de login com campos de e-mail/usuário e senha
- [x] Opção "Lembrar de mim" no login
- [x] Link "Esqueceu sua senha?" no login
- [x] Login social via Google no painel de login
- [x] Login social via GitHub no painel de login
- [x] Painel de criar conta com campos de usuário, e-mail, senha
- [x] Aceite de termos e privacidade no painel de criar conta
- [x] Sidebar colapsável em mobile
- [x] Exibição de features info (100% Grátis, Filmes Clássicos, Qualidade)

### Movie Cards & Grid
- [x] Card de filme com thumbnail, badge "1080P", título e ano
- [x] Grid horizontal responsivo de cards
- [x] Animação de hover nos cards (elevação e transformação)
- [x] Link para página de detalhes do filme

### Categorias
- [x] Grid de categorias com ícones: Ação, Aventura, Clássicos, Comédia, Drama, Ficção Científica
- [x] Cards de categoria com ícone, nome e contagem de títulos
- [ ] Navegação para filtro por categoria

### Seções de Filmes
- [x] Seção "Em destaque" com filmes destacados
- [x] Seção "Lançamentos recentes" com filmes recentes
- [x] Título de seção com ícone de seta

##### Página de Detalhes do Filme
- [x] Exibição de informações completas do filme
- [x] Player embed do Internet Archive
- [x] Botão "Assistir agora" na página de detalhes (scroll suave para player)
- [x] Botão "Adicionar à lista" na página de detalhes
- [x] Exibição de ratings e avaliações
- [ ] Seção de filmes relacionados

### Busca em Tempo Real
- [x] Busca em tempo real integrada ao backend
- [ ] Debounce na busca para otimizar requisições
- [ ] Exibição dinâmica de resultados de busca
- [ ] Página de resultados de busca

### Autenticação & Conta
- [ ] Login com e-mail/usuário e senha
- [ ] Criar conta com validação de campos
- [ ] Login social via Google
- [ ] Login social via GitHub
- [ ] Logout do usuário
- [ ] Sessão persistente de usuário
- [ ] Página de perfil do usuário
- [ ] Edição de dados do perfil

### Sistema de Planos
- [ ] Página de planos/assinaturas
- [ ] Exibição de diferentes níveis de acesso
- [ ] Integração com sistema de pagamento (Stripe)
- [ ] Indicador de plano atual do usuário

### Design & Styling
- [x] Tema escuro premium com fundo #05070a
- [x] Acentos roxo/índigo (#6366f1)
- [x] Glow roxo em botões e elementos ativos
- [x] Tipografia Inter em todo o projeto
- [x] Variáveis CSS para cores e espaçamento
- [x] Responsividade completa (mobile 375px, tablet 768px, desktop 1024px+)
- [x] Transições e animações suaves
- [x] Grid adaptativo (2 col mobile, 3 col tablet, 6 col desktop)
- [x] Hero redimensionável (384px mobile, 500px tablet+)
- [x] Menu hamburger em mobile
- [x] Padding e spacing responsivos

### Internacionalização (i18n)
- [x] Sistema de traduções PT-BR e EN
- [x] Seletor de idioma na navbar
- [x] Persistência de idioma em localStorage
- [x] Todos os textos traduzidos (navbar, hero, seções, categorias)
- [x] Áudio sintetizado (Web Speech API) para leitura de textos
- [x] Detecção automática de idioma do navegador
- [x] Testes de i18n (11/11 passando)

## Backend API & Integração

### Autenticação & Usuários
- [ ] Rota POST /api/auth/register para criar conta
- [ ] Rota POST /api/auth/login para fazer login
- [ ] Rota POST /api/auth/logout para fazer logout
- [ ] Rota POST /api/auth/google para login via Google
- [ ] Rota POST /api/auth/github para login via GitHub
- [ ] Rota GET /api/auth/me para obter usuário autenticado
- [ ] Rota PUT /api/auth/profile para editar perfil
- [ ] Middleware de autenticação (JWT)
- [ ] Validação de tokens JWT
- [ ] Refresh token para manter sessão

### Filmes & Catálogo
- [x] Rota GET /api/movies para listar filmes com paginação (tRPC: movies.list)
- [x] Rota GET /api/movies/:id para detalhes do filme (tRPC: movies.byId)
- [x] Rota GET /api/movies/search para buscar filmes (tRPC: movies.search)
- [ ] Rota GET /api/movies/category/:category para filmes por categoria
- [x] Rota GET /api/movies/featured para filmes destacados (tRPC: movies.featured)
- [ ] Rota GET /api/movies/recent para filmes recentes
- [x] Integração com OMDb API para filmes modernos tipo Netflix
- [x] Posters profissionais dos filmes (IMDb)
- [x] Ratings e avaliações dos filmes
- [ ] Cache de filmes para otimizar requisições
- [ ] Filtro por qualidade, ano, gênero

### Minha Lista & Favoritos
- [ ] Rota POST /api/watchlist/add para adicionar à lista
- [ ] Rota DELETE /api/watchlist/remove para remover da lista
- [ ] Rota GET /api/watchlist para listar filmes salvos
- [ ] Persistência de lista no banco de dados

### Planos & Assinaturas
- [ ] Rota GET /api/plans para listar planos disponíveis
- [ ] Rota GET /api/subscription/current para plano atual do usuário
- [ ] Rota POST /api/subscription/upgrade para upgrade de plano
- [ ] Integração com Stripe para pagamentos
- [ ] Webhook de confirmação de pagamento
- [ ] Verificação de acesso baseado em plano

### Busca
- [ ] Busca em tempo real com debounce
- [ ] Busca por título, diretor, ator
- [ ] Filtros avançados de busca
- [ ] Sugestões de busca

## Database Schema

### Users Table
- [ ] id (primary key)
- [ ] email (unique)
- [ ] username (unique)
- [ ] password_hash
- [ ] name
- [ ] profile_picture
- [ ] role (user, admin)
- [ ] subscription_plan (free, premium, vip)
- [ ] created_at
- [ ] updated_at
- [ ] last_login

### Movies Table
- [ ] id (primary key)
- [ ] title
- [ ] description
- [ ] year
- [ ] director
- [ ] genre
- [ ] thumbnail_url
- [ ] archive_id (Internet Archive identifier)
- [ ] tmdb_id
- [ ] quality
- [ ] duration
- [ ] rating
- [ ] created_at

### Watchlist Table
- [ ] id (primary key)
- [ ] user_id (foreign key)
- [ ] movie_id (foreign key)
- [ ] added_at

### Subscriptions Table
- [ ] id (primary key)
- [ ] user_id (foreign key)
- [ ] plan_type
- [ ] status (active, cancelled, expired)
- [ ] start_date
- [ ] end_date
- [ ] stripe_subscription_id
- [ ] created_at

## Environment Variables
- [ ] TMDB_API_KEY - chave da API do TMDB
- [ ] STRIPE_SECRET_KEY - chave secreta do Stripe
- [ ] STRIPE_PUBLISHABLE_KEY - chave pública do Stripe
- [ ] JWT_SECRET - segredo para assinar JWTs
- [ ] DATABASE_URL - URL de conexão com banco de dados
- [ ] NODE_ENV - ambiente (development, production)

## Testing & Validation
- [ ] Testes unitários para rotas de autenticação
- [ ] Testes de integração com APIs externas
- [ ] Validação de formulários no frontend
- [ ] Testes de responsividade em diferentes dispositivos
- [ ] Teste de performance de carregamento de filmes

## Deployment & Publicação
- [ ] Build de produção do frontend
- [ ] Build de produção do backend
- [ ] Configuração de variáveis de ambiente em produção
- [ ] Deploy no Manus
- [ ] Teste de funcionalidades em produção


## Autenticação & Usuários

### Backend de Autenticação
- [x] Rota POST /api/auth/register para criar conta (tRPC: auth.register)
- [x] Rota POST /api/auth/login para fazer login (tRPC: auth.login)
- [x] Rota POST /api/auth/verify-code para validar código de email (tRPC: auth.verifyCode)
- [ ] Rota POST /api/auth/send-code para enviar código por email
- [ ] Rota POST /api/auth/forgot-password para recuperar senha
- [ ] Rota POST /api/auth/reset-password para resetar senha
- [x] Hash de senhas com bcrypt (instalado)
- [x] Geração de tokens JWT
- [x] Validação de email (Zod schema)
- [x] Geração de código de 6 dígitos
- [ ] Envio de email com código (usando Manus API)
- [x] Salvamento de usuários em MongoDB (database)

### Frontend de Autenticação
- [x] Página de Login (/login)
- [x] Página de Registro (/register)
- [x] Página de Verificação de Código (integrada em /register)
- [ ] Página de Recuperação de Senha (/forgot-password)
- [ ] Página de Reset de Senha (/reset-password)
- [ ] Modal de Login (alternativa à página)
- [ ] Modal de Registro (alternativa à página)

### Fluxo de Login
- [x] Campo de email com validação
- [x] Campo de senha com toggle de visibilidade
- [x] Checkbox "Lembrar de mim"
- [x] Link "Esqueci a senha"
- [x] Link "Criar conta"
- [x] Botão de login com Google
- [x] Botão de login com GitHub
- [x] Mensagens de erro/sucesso
- [x] Loading state durante login

### Fluxo de Registro
- [x] Campo de email com validação
- [x] Campo de senha com validação (mín 8 caracteres)
- [x] Campo de confirmar senha
- [x] Validação de força da senha (fraca/média/forte)
- [x] Checkbox de aceitar termos
- [x] Link para termos de serviço
- [x] Link para política de privacidade
- [x] Envio de código de verificação
- [x] Página de verificação de código
- [x] Input de 6 dígitos para código
- [x] Botão "Reenviar código"
- [ ] Timer de expiração do código (10 minutos)
- [x] Mensagens de erro/sucesso
- [x] Loading state durante registro

### Validação de Código
- [x] Geração de código aleatório de 6 dígitos
- [ ] Envio de código por email (via Manus API)
- [ ] Armazenamento seguro do código (hash)
- [ ] Expiração de código (10 minutos)
- [ ] Limite de tentativas (5 tentativas)
- [x] Validação do código inserido
- [x] Mensagens de erro específicas
- [x] Opção de reenviar código

### Segurança
- [ ] Proteção contra força bruta (rate limiting)
- [ ] Validação de CSRF
- [ ] Sanitização de inputs
- [ ] Proteção de senhas (bcrypt com salt)
- [ ] Tokens JWT com expiração
- [ ] Refresh tokens
- [ ] Cookies seguros (HttpOnly, Secure, SameSite)
- [ ] Validação de email antes de criar conta
- [ ] Prevenção de duplicação de email

### Integração OAuth
- [ ] Login com Google (OAuth 2.0)
- [ ] Login com GitHub (OAuth 2.0)
- [ ] Mapeamento de usuário OAuth
- [ ] Criação automática de usuário via OAuth
- [ ] Vinculação de contas existentes
- [ ] Logout de todas as contas vinculadas

### Testes de Autenticação
- [x] Testes de registro com email válido (6/9 passando)
- [x] Testes de registro com email inválido
- [x] Testes de registro com senha fraca
- [x] Testes de validação de código
- [ ] Testes de código expirado
- [x] Testes de código incorreto
- [ ] Testes de login com credenciais corretas (em progresso)
- [ ] Testes de login com credenciais incorretas
- [ ] Testes de força bruta
- [ ] Testes de recuperação de senha


## URGENTE - Prioridade Alta

### Botão Assistir
- [ ] Botão "Assistir agora" deve abrir player embed funcional
- [ ] Player deve exibir o filme para assistir de verdade
- [ ] Integração com IMDb embed ou player alternativo

### Login Admin
- [ ] Criar usuário admin: snowx / 2710
- [ ] Admin consegue fazer login com essas credenciais
- [ ] Admin tem acesso ao site normalmente
