const mongoose = require('mongoose')
const cartSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    items: [
        {
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product"
            },
            productName: { type: String },
            color: { type: String },
            image: { type: String },
            size: { type: String },
            quantity: { type: Number },
            price: { type: Number }
        }
    ],
    totalPrice :{
        type : String,
        default : 0
    }
}, {
    timestamps: true
})

module.exports = mongoose.model('Cart', cartSchema)