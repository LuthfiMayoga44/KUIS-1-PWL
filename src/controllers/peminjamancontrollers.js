const Peminjaman = require("../models/peminjaman");

const Buku = require("../models/buku");

exports.getBorrows = async (req, res) => {

    const borrows = await Peminjaman.find()
        .populate("id_buku");

    res.json(borrows);
};

exports.getBorrowById = async (req, res) => {

    const borrow = await Peminjaman.findById(req.params.id)
        .populate("id_buku");

    res.json(borrow);
};

exports.createBorrow = async (req, res) => {

    const book = await Buku.findById(req.body.id_buku);

    if (!book) {
        return res.json({
            message: "Book not found"
        });
    }

    if (book.stok <= 0) {
        return res.json({
            message: "Stock habis"
        });
    }

    book.stok -= 1;

    await book.save();

    const borrow = await Peminjaman.create(req.body);

    res.json(borrow);
};

exports.updateBorrow = async (req, res) => {

    const oldBorrow = await Peminjaman.findById(req.params.id);

    const borrow = await Peminjaman.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    if (
        oldBorrow.is_return === false &&
        borrow.is_return === true
    ) {

        const book = await Buku.findById(borrow.id_buku);

        book.stok += 1;

        await book.save();
    }

    res.json(borrow);
};

exports.deleteBorrow = async (req, res) => {

    await Peminjaman.findByIdAndDelete(req.params.id);

    res.json({
        message: "Borrow deleted"
    });
};