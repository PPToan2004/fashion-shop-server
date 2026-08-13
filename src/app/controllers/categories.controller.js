const Category = require('../models/categories.model')
const Product = require('../models/products.model')

const { buildTree } = require("../../utils/buildTree")


// [POST] / categories
const create = async (req, res) => {
    try {
        const category = await Category.create(req.body)
        res.status(201).json(category)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// [GET] / categories
const get = async (req, res) => {
    try {
        const categories = await Category.find().lean();
        const tree = buildTree(categories)
        res.json(tree)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// [GET] / categories / :slug
const show = async (req, res) => {
    try {
        const category = await Category.findOne({ slug: req.params.slug })
        if (!category) return res.status(404).json({ message: "Not Found" });
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 3;
        const skip = (page - 1) * limit;
        const [products, total] = await Promise.all([
            Product.find({ category: category._id }).populate("category")
                .skip(skip)
                .limit(limit),
            Product.countDocuments()
        ])
        res.json({
            category,
            products,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// [PUT] / categories / :id
const update = async (req, res) => {
    try {
        const data = await Category.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(data)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// [DELETE] / categories / :id
const destroy = async (req, res) => {
    try {
        await Category.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = { create, get, show, update, destroy }  