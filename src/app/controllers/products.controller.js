const Product = require("../models/products.model")

// [GET] / products
const get = async (req, res) => {
    try {
        const data = await Product.find().populate("category")
        res.json(data)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// [GET] / products/ :id
const show = async (req, res) => {
    try {
        const data = await Product.findById(req.params.id).populate("category")
        if (!data) return res.status(404).json({ message: "Not Found" })
        res.json(data)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// [POST] / products
const create = async (req, res) => {
    try {
        const product = await Product.create(req.body)
        res.status(201).json(product)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const update = async (req, res) => {
    try {
        const {
            name,
            category,
            description,
            variants
        } = req.body

        // parse existing images
        const existingImages = JSON.parse(
            req.body.existingImages || '{}'
        )

        // parse variants
        let parsedVariants = []

        try {
            parsedVariants = JSON.parse(variants || "[]")
        } catch {
            return res.status(400).json({
                message: "Invalid variants JSON"
            })
        }

        // normalize colors
        const colors =
            req.body.color
                ? Array.isArray(req.body.color)
                    ? req.body.color
                    : [req.body.color]
                : []

        // uploaded images
        const uploadedImages = {}

        if (req.files && req.files.length > 0) {
            req.files.forEach((file, index) => {
                const color = colors[index]
                if (!uploadedImages[color]) {
                    uploadedImages[color] = []
                }
                uploadedImages[color].push(
                    `${req.protocol}://${req.get("host")}/uploads/${file.filename}`
                )
            })
        }

        // merge old + new images
        const finalImagesColor = []

        const allColors = new Set([
            ...Object.keys(existingImages),
            ...Object.keys(uploadedImages)
        ])

        allColors.forEach(color => {
            finalImagesColor.push({
                color,
                images: [
                    ...(existingImages[color] || []),
                    ...(uploadedImages[color] || [])
                ]
            })
        })
        const updated = await Product.findByIdAndUpdate(
            req.params.id,
            {
                name,
                category,
                description,
                variants: JSON.parse(variants),
                imagesByColor: finalImagesColor
            },
            { new: true }
        )

        if (!updated) {
            return res.status(404).json({ message: "Not Found" })
        }

        const data = await Product.findByIdAndUpdate(updated._id).populate("category")
        res.json(data)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const destroy = async (req, res) => {
    try {
        const data = await Product.findByIdAndDelete(req.params.id)
        if (!data) {
            return res.status(404).json({ message: "Not Found" })
        }
        res.json({ message: "Deleted" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = { get, show, create, update, destroy }