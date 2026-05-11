import { getDb } from './server/db';
import { hashPassword } from './server/db';
import { users } from './drizzle/schema';
import { eq } from 'drizzle-orm';

async function initializeAdmin() {
  try {
    console.log('[INIT] Inicializando usuário admin...');
    
    const db = await getDb();
    if (!db) {
      console.error('[INIT] Erro: Banco de dados não disponível');
      process.exit(1);
    }

    // Verificar se o usuário já existe
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, 'snowx@cineverse.app'))
      .limit(1);

    if (existingUser.length > 0) {
      console.log('[INIT] ✓ Usuário admin já existe');
      
      // Atualizar para garantir que tem a senha correta
      const passwordHash = await hashPassword('2710');
      await db
        .update(users)
        .set({
          passwordHash,
          role: 'admin',
          name: 'snowx'
        })
        .where(eq(users.email, 'snowx@cineverse.app'));
      
      console.log('[INIT] ✓ Credenciais do admin atualizadas');
    } else {
      // Criar novo usuário admin
      const passwordHash = await hashPassword('2710');
      
      await db.insert(users).values({
        email: 'snowx@cineverse.app',
        name: 'snowx',
        passwordHash,
        role: 'admin',
        loginMethod: 'email',
        emailVerified: new Date(),
        lastSignedIn: new Date(),
        openId: 'local_admin_snowx'
      });
      
      console.log('[INIT] ✓ Usuário admin criado com sucesso');
    }

    console.log('[INIT] ✓ Inicialização concluída');
    console.log('[INIT] Credenciais:');
    console.log('[INIT]   Email: snowx@cineverse.app');
    console.log('[INIT]   Senha: 2710');
    
    process.exit(0);
  } catch (error) {
    console.error('[INIT] Erro ao inicializar admin:', error);
    process.exit(1);
  }
}

initializeAdmin();
