const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  images: {
    type: [{
      url: { type: String, required: true },
      isMain: { type: Boolean, default: false }
    }],
    validate: {
      validator: function(images) {
        return images && images.length >= 1 && images.length <= 4;
      },
      message: 'Product must have between 1-4 images (you can upload just 1 image if you prefer)'
    },
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Pre-save hook ensures proper main image handling for both single and multiple images
productSchema.pre('save', function(next) {
  if (this.images && this.images.length > 0) {
    // For single image: automatically make it the main image
    if (this.images.length === 1) {
      this.images[0].isMain = true;
    } else {
      // For multiple images: ensure only one main image
      const hasMain = this.images.some(img => img.isMain);
      if (!hasMain) {
        this.images[0].isMain = true; // Make first image main if none specified
      }
      
      // Ensure only one main image
      let mainCount = 0;
      this.images.forEach((img, index) => {
        if (img.isMain) {
          mainCount++;
          if (mainCount > 1) {
            img.isMain = false;
          }
        }
      });
    }
  }
  next();
});

module.exports = mongoose.model('Product', productSchema);