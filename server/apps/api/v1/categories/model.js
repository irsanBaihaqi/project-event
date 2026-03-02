const mongoose = require('mongoose');
const { model, Schema } = mongoose;

let categorySchema = Schema(
    {
        name: {
            type: String,
            minlength: [3, 'Panjang nama minimal 3 karakter'],
            maxlength: [30, 'Panjang nama maksimal 30 karakter'],
            required: [true, 'Nama kategori harus diisi']
        },
    },
    {
        timestamps: true
    }
);

module.exports = model('Category', categorySchema);