import mongoose, { Schema, type Model } from 'mongoose';

export interface IProjectSeo {
  title: string;
  description: string;
  keywords: string[];
}

export interface IProject {
  id: string;
  title: string;
  sampleLabel: string;
  category: 'Business' | 'E-Commerce';
  serviceMatch: string;
  year: string;
  summary: string;
  challenge: string;
  architecture: string;
  stack: string[];
  deliverables: string[];
  image: string;
  imageAlt: string;
  accentHue: 'blue' | 'violet' | 'cyan';
  featuredSpan?: boolean;
  liveUrl?: string;
  isLive?: boolean;
  seo?: IProjectSeo;
  order: number;
}

const projectSeoSchema = new Schema<IProjectSeo>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    keywords: { type: [String], default: [] },
  },
  { _id: false }
);

const projectSchema = new Schema<IProject>(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      match: /^[a-z0-9-]{1,64}$/,
    },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    sampleLabel: { type: String, required: true, trim: true, maxlength: 60 },
    category: {
      type: String,
      required: true,
      enum: ['Business', 'E-Commerce'],
    },
    serviceMatch: { type: String, required: true, trim: true },
    year: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    challenge: { type: String, required: true, trim: true },
    architecture: { type: String, required: true, trim: true },
    stack: { type: [String], default: [] },
    deliverables: { type: [String], default: [] },
    image: { type: String, required: true, trim: true },
    imageAlt: { type: String, required: true, trim: true },
    accentHue: {
      type: String,
      required: true,
      enum: ['blue', 'violet', 'cyan'],
      default: 'blue',
    },
    featuredSpan: { type: Boolean, default: false },
    liveUrl: { type: String, trim: true },
    isLive: { type: Boolean, default: false },
    seo: { type: projectSeoSchema },
    order: { type: Number, default: 0, index: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Project: Model<IProject> =
  mongoose.models.Project || mongoose.model<IProject>('Project', projectSchema);
