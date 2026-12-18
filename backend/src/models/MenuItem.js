import mongoose from 'mongoose';

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 3 },
  nameTh: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: ['coffee', 'non-coffee'] },
  price: { type: Number, required: true, min: 1, max: 500, validate: Number.isInteger },
  description: { type: String, required: true, trim: true },
  nameKey: { type: String, required: true }, // ใช้ตรวจชื่อซ้ำแบบไม่สนตัวพิมพ์
}, { timestamps: true, bufferCommands: false });
menuItemSchema.index({ nameKey: 1 }, { unique: true });

export const MenuItem = mongoose.model('MenuItem', menuItemSchema);
