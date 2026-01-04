const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        username: true,
        email: true,
        createdAt: true,
      },
    });

    res.json({
      message: "Users fetched successfully",
      data: users,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const getUserById = async (req, res) => {
  const userId = Number(req.params.id);

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        username: true,
        email: true,
        createdAt: true,
      },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "User fetched successfully",
      data: user,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const updateUser = async (req, res) => {
  const userId = Number(req.params.id);
  const { username, email } = req.body;

  try {
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { username, email },
      select: { id: true, username: true, email: true },
    });

    res.json({
      message: "User updated successfully",
      data: updatedUser,
    });

  } catch (error) {
    res.status(500).json({ message: "User update failed" });
  }
};

const deleteUser = async (req, res) => {
  const userId = Number(req.params.id);

  try {
    await prisma.user.delete({ where: { id: userId } });

    res.json({ message: "User deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: "User deletion failed" });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
