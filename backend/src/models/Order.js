import mongoose from 'mongoose';

// เก็บ unitPrice ไว้ในออร์เดอร์ ถ้าแก้ราคาเมนูทีหลัง ยอดของออร์เดอร์เก่าจะไม่เปลี่ยน
const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true, trim: true, minlength: 2 },
  menuId: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem', required: true },
  unitPrice: { type: Number, required: true, min: 1 },
  quantity: { type: Number, required: true, min: 1, max: 10, validate: Number.isInteger },
  temperature: { type: String, required: true, enum: ['hot', 'iced', 'frappe'] },
  comment: { type: String, default: '', trim: true },
  status: { type: String, enum: ['pending', 'preparing', 'ready', 'picked_up'], default: 'pending' },
}, { timestamps: true, bufferCommands: false });

export const Order = mongoose.model('Order', orderSchema);
