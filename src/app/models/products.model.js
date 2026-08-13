const mongoose = require("mongoose")

const variantSchema = new mongoose.Schema({
    colorName: { type: String, required: true, trim: true },
    colorCode: { type: String, required: true },
    size: { type: String, required: true, trim: true },
    price: { type: Number, required: true, trim: true },
    stock: { type: Number, required: true, trim: true },

}, { _id: false })

const imageByColorSchema = new mongoose.Schema({
    colorName: { type: String, required: true, trim: true },
    colorCode: { type: String, required: true },
    images:
    {
        type: [String],
        default: []
    }

}, { _id: false })

const productSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },
    description: { type: String },
    variants: [variantSchema],
    imagesByColor: [imageByColorSchema]
}, {
    timestamps: true
})

module.exports = mongoose.model('Product', productSchema)