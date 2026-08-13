const LookBook = require('../models/lookBook.model');

// [GET] / lookbook
const get = async (req, res) => {
    try {
        const data = await LookBook.find().sort({ order: 1 })
        res.json(data)
    } catch (error) {
        console.error(error)
    }

}

// [GET] / lookbook / : slug
const show = async (req, res) => {
    try {
        const data = await LookBook.findOne({
            slug: req.params.slug
        })
        if (!data) {
            return res.status(404).json({
                message: "Lookbook not found"
            })
        }
        res.json(data)
    } catch (error) {
        console.error(error)
    }
}


module.exports = { get, show }