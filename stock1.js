function Stock(quantity) {
    if (quantity > 0) {
        return "Available Stock: " + quantity;
    } else {
        return "Out of Stock";
    }
}

module.exports = Stock;