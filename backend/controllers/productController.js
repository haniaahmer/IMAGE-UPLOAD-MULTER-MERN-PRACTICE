import Product from '../models/Product.js';

export const createProduct = async (req, res) => {
  try {
    const { name, description } = req.body;
    const image = req.file.filename; // multer gives you file

    const product = new Product({ name, description, image });
    await product.save();

    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create product' });
  }
};
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};