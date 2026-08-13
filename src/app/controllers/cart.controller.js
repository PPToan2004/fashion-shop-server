const cartModel = require('../models/cart.model')
const productsModel = require('../models/products.model')

async function calculateTotalPrice(cart) {
    const allProdcuts = cart.items.map((p) => p.productId)
    const productsData = await productsModel.find({ _id: { $in: allProdcuts } })
    let totalPrice = 0;

    for (const item of cart.items) {
        const product = productsData.find(
            p => p._id.toString() === item.productId.toString()
        )
        if (!product) continue
        const variant = product.variants.find(
            v =>
                v.color === item.color &&
                v.size === item.size
        )
        if (!variant) continue
        totalPrice += variant.price * item.quantity
    }
    return totalPrice
}

const show = async (req, res) => {
    try {
        const cart = await cartModel.findOne({
            userId: req.user.id
        })
        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            })
        }
        if (!cart.totalPrice) {
            cart.totalPrice = await calculateTotalPrice(cart)
            await cart.save()
        }
        return res.json(cart)
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }

}
const create = async (req, res) => {
    let cart = await cartModel.findOne({
        userId: req.user.id
    })
    if (!cart) {
        cart = await cartModel.create({
            userId: req.user.id,
            items: req.body
        })
    } else {
        const exstingItem = cart.items.find(
            (p) =>
                p.productId.toString() === req.body.productId &&
                p.color === req.body.color &&
                p.size === req.body.size
        )
        if (exstingItem) {
            exstingItem.quantity += req.body.quantity || 1
        } else {
            cart.items.push(req.body)
        }
    }
    const totalPrice = await calculateTotalPrice(cart)
    cart.totalPrice = totalPrice
    await cart.save()
    return res.json(cart)
}

const update = async (req, res) => {
    const { productId, color, size, newQuantity } = req.body;
    const cart = await cartModel.findOne({
        userId: req.user.id
    })

    if (!cart) {
        return res.status(404).json({
            message: "Cart not found"
        })
    }
    const item = cart.items.find(
        p =>
            p.productId.toString() === productId &&
            p.color === color &&
            p.size === size
    )

    if (!item) {
        return res.status(404).json({
            message: "Product not found in cart"
        })
    }
    if (Number(newQuantity) === 0) {
        cart.items = cart.items.filter(
            p =>
                !(
                    p.productId.toString() === productId &&
                    p.color === color &&
                    p.size === size
                )
        )
    } else {
        item.quantity = Number(newQuantity)
    }
    const totalPrice = await calculateTotalPrice(cart);
    cart.totalPrice = totalPrice
    await cart.save()
    return res.json(cart)
}

const deleteProductInCart = async (req, res) => {
    const { productId, color, size } = req.body
    console.log(productId)
    const cart = await cartModel.findOne({
        userId: req.user.id
    })
    if (!cart) {
        return res.status(404).json({
            message: "Cart not found"
        })
    }
    const originalLength = cart.items.length;
    cart.items = cart.items.filter(
        p =>
            !(
                p.productId.toString() === productId &&
                p.color === color &&
                p.size === size
            )
    )
    console.log(cart)
    if (cart.items.length === originalLength) {
        return res.status(404).json({
            message: 'Product not found in cart'
        })
    }
    const totalPrice = await calculateTotalPrice(cart)
    cart.totalPrice = totalPrice
    await cart.save()
    return res.json(cart)
}

module.exports = { show, create, update, deleteProductInCart }