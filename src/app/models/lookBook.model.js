const mongoose = require("mongoose")


const imageSchema = new mongoose.Schema({
    images: { type: [String],  default: [] },
    order: { type: Number, default: 0 }
})

const lookBookSchema = new mongoose.Schema({
    season: { type: String, required: true },
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    image: { type: String, required: true },
    images:[imageSchema],
    link: { type: String, required: true },
    order: { type: Number, default: 0 }
}, {
    timestamps: true
})

module.exports = mongoose.model('lookBook', lookBookSchema)

