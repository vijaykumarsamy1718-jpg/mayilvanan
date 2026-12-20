import mongoose, { Schema, type Model } from 'mongoose';

export interface IService {
  id: string;
  number: string;
  title: string;
  summary: string;
  outcome: string;
  deliverables: string[];
  featured?: boolean;
  order: number;
}

const serviceSchema = new Schema<IService>(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      match: /^[a-z0-9-]{1,64}$/,
    },
    number: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    summary: { type: String, required: true, trim: true },
    outcome: { type: String, required: true, trim: true },
    deliverables: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0, index: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Service: Model<IService> =
  mongoose.models.Service || mongoose.model<IService>('Service', serviceSchema);
