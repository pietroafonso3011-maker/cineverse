# Configuração do Usuário Admin - Cineverse

## Credenciais Padrão do Admin

- **Email:** `snowx@cineverse.app`
- **Usuário:** `snowx`
- **Senha:** `2710`

## Como Inicializar o Admin

Após clonar/extrair o projeto, execute o seguinte comando para criar/atualizar o usuário admin no banco de dados:

```bash
npm run init:admin
```

ou com pnpm:

```bash
pnpm init:admin
```

Este comando:
1. Verifica se o usuário `snowx` já existe no banco de dados
2. Se não existir, cria um novo usuário com as credenciais acima
3. Se já existir, atualiza a senha para garantir que está correta
4. Define o usuário como `admin`

## Login

1. Acesse o site
2. Na tela de login, use:
   - **Email:** `snowx@cineverse.app` (ou apenas `snowx`)
   - **Senha:** `2710`

## Após o Login

- Você verá um botão **ADMIN** no topo da página
- Clique nele para acessar o painel de gerenciamento
- No painel você pode:
  - Criar novas contas de usuários
  - Visualizar todos os usuários cadastrados
  - Gerenciar permissões

## Solução de Problemas

Se o login não funcionar:

1. Certifique-se de que executou `npm run init:admin`
2. Verifique se o banco de dados está conectado
3. Tente fazer login com `snowx` (apenas o nome de usuário) em vez do e-mail completo

## Alterando a Senha do Admin

Para alterar a senha, edite o arquivo `init-admin.ts` e mude o valor `'2710'` para a nova senha desejada, depois execute `npm run init:admin` novamente.
