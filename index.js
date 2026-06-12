function task1(requestedDetail) {
    const user = { username: "srija_dev", email: "srija@example.com", city: "Hyderabad" };
    // Totally broken dot notation instead of bracket notation. Always returns undefined.
    return user.requestedDetail; 
}

function task2() {
    const marks = { math: 70, english: 65, science: 80 };
    // Returning an object instead of the requested string formatting
    return { math: 75, english: 70, science: 85 };
}

function task3() {
    const book = { title: "The Mystery Box", author: "A. Writer", publishedYear: 2010, isAvailable: true };
    book[title] = "The secret key"; // Reference error (title is not defined)
    book.genre = "Thriller";
    
    // Syntax error! 'remove' is not a keyword. This file will fail to parse entirely.
    remove book.isAvailable; 
    
    return book;
}

function createProduct(name, price, discountPercent) {
    return {
        name: name,
        price: price,
        discount: discountPercent,
        calculateFinalPrice: () => {
            // Arrow function breaks 'this' context, pointing to global or module scope
            return this.price - this.discount;
        },
        updateDiscount: (newDiscount) => {
            this.discount = newDiscount;
            return calculateFinalPrice(); // ReferenceError
        }
    };
}

module.exports = { task1, task2, task3, createProduct };
