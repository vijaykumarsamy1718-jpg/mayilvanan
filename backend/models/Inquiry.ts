import mongoose, { Schema, type Model } from 'mongoose';

export interface IInquiry {
  name: string;
  email: string;
  company?: string;
  service: string;
  budget?: string;
  timeline: string;
  message: string;
  status: 'new' | 'reviewed' | 'archived';
}

const inquirySchema = new Schema<IInquiry>(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 180,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    },
    company: { type: String, trim: true, maxlength: 140, default: '' },
    service: { type: String, required: true, trim: true, maxlength: 120 },
    budget: { type: String, trim: true, maxlength: 80, default: '' },
    timeline: { type: String, required: true, trim: true, maxlength: 80 },
    message: { type: String, required: true, trim: true, minlength: 15, maxlength: 2500 },
    status: {
      type: String,
      enum: ['new', 'reviewed', 'archived'],
      default: 'new',
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Inquiry: Model<IInquiry> =
  mongoose.models.Inquiry || mongoose.model<IInquiry>('Inquiry', inquirySchema);
