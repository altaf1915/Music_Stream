import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import fs from 'fs';
import adminModel from '../models/adminModel.js';
import musicModel from '../models/musicModel.js';

const createToken = (id) => {
  const secret = process.env.JWT_SECRET || 'development_secret_change_this';
  return jwt.sign({ id }, secret, { expiresIn: '7d' });
};

const normalizePath = (filePath) => filePath.replace(/\\/g, '/');

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    const existingUser = await adminModel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ success: false, message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await adminModel.create({ username, email, password: hashedPassword });
    const token = createToken(newUser._id);

    const userResponse = {
      id: newUser._id,
      username: newUser.username,
      email: newUser.email,
    };

    res.status(201).json({ success: true, message: 'Registered successfully', user: userResponse, token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    const user = await adminModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = createToken(user._id);
    const userResponse = {
      id: user._id,
      username: user.username,
      email: user.email,
    };

    res.status(200).json({ success: true, message: 'Login successful', user: userResponse, token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

const uploadMusic = async (req, res) => {
  try {
    const { title, artist } = req.body;

    if (!title || !artist) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    const musicFile = req.files?.music?.[0];
    const imageFile = req.files?.image?.[0];

    if (!musicFile) {
      return res.status(400).json({ success: false, message: 'No music file uploaded' });
    }

    if (!imageFile) {
      return res.status(400).json({ success: false, message: 'Image file is required' });
    }

    const music = await musicModel.create({
      title,
      artist,
      filePath: normalizePath(musicFile.path),
      imageFilePath: normalizePath(imageFile.path),
    });

    res.status(201).json({ success: true, message: 'Music uploaded successfully', music });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message || 'Internal server error' });
  }
};

const getMusic = async (req, res) => {
  try {
    const musics = await musicModel.find().sort({ createdAt: -1 });
    res.json({ success: true, musics });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

const deleteMusic = async (req, res) => {
  try {
    const { id } = req.params;
    const music = await musicModel.findByIdAndDelete(id);

    if (!music) {
      return res.status(404).json({ success: false, message: 'Music not found' });
    }

    [music.filePath, music.imageFilePath].forEach((filePath) => {
      if (filePath && fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    });

    res.status(200).json({ success: true, message: 'Music deleted successfully', music });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

export { register, login, uploadMusic, getMusic, deleteMusic };
