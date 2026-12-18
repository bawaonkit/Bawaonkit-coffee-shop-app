import mongoose from 'mongoose';

export async function connectDatabase(options = {}) {
  const uri = process.env.MONGODB_URI;
  if (!uri || /DB_USER|ENCODED_PASSWORD|YOUR_HOST/.test(uri)) {
    throw new Error('MISSING_DB_URI');
  }
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000, ...options });
}

// ไม่พิมพ์ error.message ของ driver เพราะอาจมี URI ของฐานข้อมูลติดมา
export function reportDatabaseError(error) {
  const message = error.message === 'MISSING_DB_URI'
    ? 'Set MONGODB_URI in your private .env; replace all Atlas placeholders.'
    : 'Database operation failed. Check database user/password, IP access list, or DNS/network. See README.md.';
  console.error(message);
  process.exitCode = 1;
}