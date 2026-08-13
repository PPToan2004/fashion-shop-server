const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    orderCode: {
        type: String,
        unique: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    delivery: {
        country: { type: String },
        firstName: { type: String },
        lastName: { type: String },
        company: { type: String },
        address: { type: String },
        apartment: { type: String },
        city: { type: String },
        postCode: { type: String },
        phone: { type: String },
        mobilePhone: { type: String }
    },
    items: [
        {
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product"
            },
            productName: { type: String },
            color: { type: String },
            image : {type : String},
            size: { type: String },
            quantity: { type: Number },
            price: { type: Number }
        }
    ],
    totalPrice: Number,
    paymentMethod: {
        type: String,
        enum: ['cod', 'momo']
    },
    paymentStatus: {
        type: String,
        enum: ['unpaid', 'paid'],
        default: 'unpaid'
    },
    transactionId: String,
    status: {
        type: String,
        enum: [
            'pending',
            'confirmed',
            'shipping',
            'complete',
            'cancel'
        ],
        default: 'pending'
    }
}, {
    timestamps: true
}
)

module.exports = mongoose.model('Order', orderSchema)