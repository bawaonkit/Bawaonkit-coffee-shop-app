import mongoose from 'mongoose';
import { MenuItem } from '../src/models/MenuItem.js';
import { menuSeed } from '../src/menu-seed.js';
import { connectDatabase, reportDatabaseError } from '../src/db.js';

try {
  await connectDatabase();
  await MenuItem.init();
  // รันซ้ำได้ ไม่เพิ่มเมนูซ้ำและไม่ทับราคาที่แก้ไว้
  for (const item of menuSeed) {
    const nameKey = item.name.toLowerCase();
    await MenuItem.updateOne({ nameKey }, { $setOnInsert: { ...item, nameKey } }, { upsert: true, runValidators: true });
  }
  console.log(`Seed complete. Menu items: ${await MenuItem.countDocuments()}`);
} catch (error) {
  reportDatabaseError(error);
} finally {
  await mongoose.disconnect();
}
