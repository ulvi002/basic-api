const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const createProduct = async (req, res) => {
  const { name, description, price } = req.body;

  try {
    const product = await prisma.product.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        userId: req.user.id,
      },
    });

    res.status(201).json({
      message: "Product created successfully",
      data: product,
    });

  } catch (error) {
    res.status(500).json({ message: "Product creation failed" });
  }
};

const getAllProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      include: { user: { select: { id: true, Username: true } } },
    });

    res.json({
      message: "Products fetched successfully",
      data: products,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const getProductById = async (req, res) => {
  const productId = Number(req.params.id);

  try {
    const product = await prisma.product.findUnique({
      where: { id: productId },
      include: { user: { select: { id: true, Username: true } } },
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({
      message: "Product fetched successfully",
      data: product,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const updateProduct = async (req, res) => {
  const productId = Number(req.params.id);
  const { name, description, price } = req.body;

  try {
    const product = await prisma.product.findUnique({ where: { id: productId } });

    if (!product) return res.status(404).json({ message: "Product not found" });
    if (product.userId !== req.user.id) return res.status(403).json({ message: "Not allowed" });

    const updatedProduct = await prisma.product.update({
      where: { id: productId },
      data: { name, description, price: parseFloat(price) },
    });

    res.json({
      message: "Product updated successfully",
      data: updatedProduct,
    });

  } catch (error) {
    res.status(500).json({ message: "Product update failed" });
  }
};

const deleteProduct = async (req, res) => {
  const productId = Number(req.params.id);

  try {
    const product = await prisma.product.findUnique({ where: { id: productId } });

    if (!product) return res.status(404).json({ message: "Product not found" });
    if (product.userId !== req.user.id) return res.status(403).json({ message: "Not allowed" });

    await prisma.product.delete({ where: { id: productId } });

    res.json({ message: "Product deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: "Product deletion failed" });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
