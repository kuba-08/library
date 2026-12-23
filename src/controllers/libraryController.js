const Library = require("../models/libraryModel");

exports.getBooks = async (req,res) => {
    try{
        const status = req.query.status;
        const books = await Library.getBooks(status);
    res.render("library", {books, selectedStatus: status || ""});
    } catch(error){
        res.send("Błąd pobierania książek");
    }
};

exports.getNewBook = (req,res) => {
    res.render("new", {book: null});
};

exports.addBook = async (req,res) => {
    try{
        const book = {
            title: req.body.title,
            author: req.body.author,
            year: req.body.year ? Number(req.body.year) : null,
            description: req.body.description,
            status: req.body.status || "available"
        };
        if (!book.title || !book.author || !book.description || book.status !== "available" && book.status !== "borrowed") {
            return res.send("Nieprwidłowe dane książki")
        }
        await Library.addBook(book);
        res.redirect("/");
    } catch(error){
        res.send("Błąd dodawania książki");
    }
}

exports.getBook = async (req, res) => {
    try {
        const book = await Library.getBookById(req.params.id);

        if (!book) {
            return res.send("Nie znaleziono książki");
        }

        const history = await Library.getBookHistory(req.params.id);

        res.render("show", {
            book,
            history
        });

    } catch (error) {
        console.log(error);
        res.send("Błąd pobierania książki");
    }
};

exports.getEditBook = async (req,res) => {
    try{
        const book = await Library.getBookById(req.params.id);
        res.render("edit", {book});
    } catch(error)
    {
        res.send("Nieprawidłowe ID książki");
    }
}

exports.editBook = async (req,res) => {
    try{
        const book = {
            title: req.body.title,
            author: req.body.author,
            year: req.body.year ? Number(req.body.year) : null,
            description: req.body.description,
            status: req.body.status
    };
    if (!book.title || !book.author || !book.description || book.status !== "available" && book.status !== "borrowed") {
            return res.send("Nieprwidłowe dane książki")
        }
        const result = await Library.updateBook(req.params.id, book);
        res.redirect(`/books/${req.params.id}`);
        } catch(error)
        {
            res.send("Błąd edycji książki");
        }
}

exports.deleteBook = async (req,res) => {
    try{
        const result = await Library.deleteBook(req.params.id);
        res.redirect("/")
    } catch(error){
        res.send("Błąd usuwania książki")
    }
}

exports.returnBook = async (req, res) => {
    try {
        const book = await Library.getBookById(req.params.id);

        const borrowing = await Library.getActiveBorrowing(req.params.id);

        await Library.returnBorrowing(req.params.id);

        await Library.updateBook(req.params.id, {
            status: "available"
        });

        res.redirect(`/books/${req.params.id}`);

    } catch (error) {
        console.log("Błąd zwrotu:", error);
        res.send("Błąd zwracania książki");
    }
};

exports.borrowBook = async (req, res) => {
    try {
        const book = await Library.getBookById(req.params.id);

        if (!book) {
            return res.send("Nie znaleziono książki");
        }

        if (book.status !== "available") {
            return res.send("Książka jest już wypożyczona");
        }

        const borrower = req.body.borrower?.trim();

        if (!borrower) {
            return res.send("Podaj imię i nazwisko");
        }

        await Library.addBorrowing({
            bookId: book._id,
            bookTitle: book.title,
            borrower: borrower,
            borrowedAt: new Date(),
            returnedAt: null
        });

        await Library.updateBook(req.params.id, {
            status: "borrowed"
        });

        res.redirect(`/books/${req.params.id}`);

    } catch (error) {
        console.log(error);
        res.send("Błąd wypożyczania książki");
    }
};