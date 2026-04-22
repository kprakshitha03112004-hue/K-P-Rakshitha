const Restaurant = require('../models/restaurentModel');

// @desc    Get all restaurents
// @route   GET /api/restaurents
exports.getRestaurants = async (req, res, next) => {
  try {
    const restaurents = await Restaurent.find().sort({ createdAt: -1 });
    res.status(200).json(restaurents);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single restaurent
// @route   GET /api/restaurents/:id
exports.getRestaurentById = async (req, res, next) => {
  try {
    const restaurent = await Restaurent.findById(req.params.id);
    if (!restaurent) {
      return res.status(404).json({ message: 'Restaurent not found' });
    }
    res.status(200).json(restaurent);
  } catch (error) {
    next(error);
  }
};

// @desc    Create new restaurent
// @route   POST /api/restaurents
exports.createRestaurent = async (req, res, next) => {
  try {
    const { name, address, cuisine_type, rating } = req.body;

    if (!name || !address) {
      return res.status(400).json({ message: 'Name and address are required' });
    }

    const restaurent = await Restaurent.create({
      name,
      address,
      cuisine_type,
      rating
    });

    res.status(201).json(restaurent);
  } catch (error) {
    next(error);
  }
};

// @desc    Update restaurent
// @route   PUT /api/restaurents/:id
exports.updateRestaurent = async (req, res, next) => {
  try {
    const restaurent = await Restaurent.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!restaurent) {
      return res.status(404).json({ message: 'Restaurent not found' });
    }

    res.status(200).json(restaurent);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete restaurent
// @route   DELETE /api/restaurents/:id
exports.deleteRestaurent = async (req, res, next) => {
  try {
    const restaurent = await Restaurent.findByIdAndDelete(req.params.id);

    if (!restaurent) {
      return res.status(404).json({ message: 'Restaurent not found' });
    }

    res.status(200).json({ message: 'Restaurent deleted successfully' });
  } catch (error) {
    next(error);
  }
};
const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Restaurent API is running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});