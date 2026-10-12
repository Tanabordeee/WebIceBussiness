import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'กรุณาระบุชื่อบทความ'],
    trim: true,
  },
  slug: {
    type: String,
    required: [true, 'กรุณาระบุ slug'],
    unique: true,
    trim: true,
  },
  content: {
    type: String,
    required: [true, 'กรุณาระบุเนื้อหาบทความ'],
  },
  coverImage: {
    type: String,
    required: [true, 'กรุณาระบุรูปภาพปก'],
  },
  metaTitle: {
    type: String,
    required: [true, 'กรุณาระบุ meta title'],
  },
  metaDescription: {
    type: String,
    required: [true, 'กรุณาระบุ meta description'],
    maxLength: 160,
  },
  keywords: [{
    type: String,
    trim: true,
  }],
  publishedAt: {
    type: Date,
  },
  // Optional FAQ pairs; rendered on the article page and emitted as FAQPage JSON-LD.
  faqs: [{
    _id: false,
    q: { type: String, trim: true },
    a: { type: String, trim: true },
  }],
}, {
  timestamps: true,
});


blogSchema.index({ title: 'text', content: 'text' });

const Blog = mongoose.models.Blog || mongoose.model('Blog', blogSchema);

export default Blog; 