import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  image: String, // will store image filename
});

export default mongoose.model('Product', productSchema);
