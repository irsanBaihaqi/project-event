const Images = require('./models/images');
const CreateImage = async (req) => {
    const result = await Images.create({
        name: req.file ? `uploads/${req.file.filename}` : 'uploads/avatar/default.png'
    });
    return result;
}
module.exports = CreateImage;