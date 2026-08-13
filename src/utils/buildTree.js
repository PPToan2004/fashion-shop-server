const buildTree = (categories, parent = null) => {
    return categories
        .filter(item => String(item.parent) === String(parent))
        .map(item => ({
            ...item.toObject?.() || item,
            children: buildTree(categories, item._id)
        }))
}

module.exports = {
    buildTree
}