import { getDb, createUser, hashPassword } from './server/db.ts';

async function createAdmin() {
  try {
    const passwordHash = await hashPassword('2710');
    const result = await createUser('snowx@cineverse.app', passwordHash, 'snowx');
    console.log('Admin user created successfully:', result);
  } catch (error) {
    console.error('Error creating admin:', error);
  }
  process.exit(0);
}

createAdmin();
