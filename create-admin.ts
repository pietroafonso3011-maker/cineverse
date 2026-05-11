import { createUser, hashPassword } from './server/db';

async function createAdmin() {
  try {
    const passwordHash = await hashPassword('2710');
    const result = await createUser('snowx@cineverse.app', passwordHash, 'snowx');
    // Forçar role admin para o snowx
    const dbInstance = await getDb();
    if (dbInstance) {
      const { users } = await import('./drizzle/schema');
      const { eq } = await import('drizzle-orm');
      await dbInstance.update(users).set({ role: 'admin', openId: 'local_admin_snowx' }).where(eq(users.email, 'snowx@cineverse.app'));
    }
    console.log('Admin user created successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin:', error);
    process.exit(1);
  }
}

createAdmin();
