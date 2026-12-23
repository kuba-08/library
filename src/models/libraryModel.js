
const { ObjectId } = require("mongodb");
const { getDB } = require("../data/connection");

async function getBooks(status) {
    const db = getDB();

    const filter = status ? {status: status} : {};

    return await db.collection("library")
        .find(filter)
        .toArray();
}

async function addBorrowing(borrowing) {
    const db = getDB();

    return await db.collection("borrowings").insertOne(borrowing);
}

async function getBookHistory(bookId) {
    const db = getDB();

    return await db.collection("borrowings")
        .find({ bookId: new ObjectId(bookId) })
        .sort({ borrowedAt: -1 })
        .toArray();
}

async function getActiveBorrowing(bookId) {
    const db = getDB();

    return await db.collection("borrowings").findOne({
        bookId: new ObjectId(bookId),
        returnedAt: null
    });
}

async function returnBorrowing(bookId) {
    const db = getDB();

    return await db.collection("borrowings").updateOne(
        {
            bookId: new ObjectId(bookId),
            returnedAt: null
        },
        {
            $set: {
                returnedAt: new Date()
            }
        }
    );
}

async function getBorrowings() {
    const db = getDB();

    return await db.collection("borrowings")
        .find()
        .sort({ borrowedAt: -1 })
        .toArray();
}

async function getBookById(id) {
    const db = getDB();

    return await db.collection("library")
        .findOne({ _id: new ObjectId(id) });
}

async function addBook(book) {
    const db = getDB();

    return await db.collection("library")
        .insertOne(book);
}

async function updateBook(id, book) {
    const db = getDB();

    return await db.collection("library").updateOne(
        { _id: new ObjectId(id) },
        { $set: book }
    );
}

async function deleteBook(id) {
    const db = getDB();

    return await db.collection("library")
        .deleteOne({ _id: new ObjectId(id) });
}

module.exports = {
    getBooks,
    getBookById,
    addBook,
    updateBook,
    deleteBook,
    addBorrowing,
    getActiveBorrowing,
    returnBorrowing,
    getBorrowings,
    getBookHistory
};
