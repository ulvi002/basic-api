const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.m");

const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/user.c");


router.get("/", authMiddleware, getAllUsers);

router.get("/:id", authMiddleware, getUserById);

router.put("/:id", authMiddleware, updateUser);

router.delete("/:id", authMiddleware, deleteUser);

module.exports = router;
