// controllers/UserController.js
import User from "../models/UserListModel.js";

// Get all users
export const getUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add a new user
export const addUser = async (req, res) => {
  const { name, email, srNo } = req.body;
  try {
    const newUser = await User.create({ name, email, srNo });
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Edit user
export const editUser = async (req, res) => {
  const { id } = req.params;
  const { name, email, srNo } = req.body;
  try {
    const user = await User.findByIdAndUpdate(
      id,
      { name, email, srNo },
      { new: true, runValidators: true }
    );
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete user
export const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await User.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
