const mongoose = require("mongoose")


const categorySchema = new mongoose.Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true },
    description: { type: String },
    type: {
        type: String,
        enum: ["menu", "category", "collection"],
        default: "category"
    },
    feature: {
        image: { type: String },
        title: { type: String }
    },
    parent: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        default: null
    }
}, {
    timestamps: true
}
)
module.exports = mongoose.model('Category', categorySchema)