const Buku = require("../models/buku");

exports.getBooks = async (req, res) => {
    const books = await Buku.find();

    res.json(books);
};

exports.getBookById = async (req, res) => {
    const book = await Buku.findById(req.params.id);

    res.json(book);
};

exports.createBook = async (req, res) => {
    const book = await Buku.create(req.body);

    res.json(book);
};

exports.updateBook = async (req, res) => {
    const book = await Buku.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(book);
};

exports.deleteBook = async (req, res) => {
    await Buku.findByIdAndDelete(req.params.id);

    res.json({
        message: "Book deleted"
    });
};