
// // POST / api/upload
const create = (req, res) => {
    res.json({
        url: `http://localhost:3000/uploads/${req.file.filename}`
    })
}

module.exports = { create }

