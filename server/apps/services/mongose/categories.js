const Categories = require('../../api/v1/categories/model');
const {
    BadRequestError
} = require('../../errors/index');
const getAllCategories = async () => {
    const result = await Categories.find();
    return result;
}
const createCategories = async (req) => {
    const {
        name
    } = req.body;
    const check = await Categories.findOne({
        name
    });
    if (check) {
        throw new BadRequestError('Category already exists');
    }
    const result = await Categories.create({
        name
    });
    return result;
}
const getOneCategories = async (req) => {
    const {
        id
    } = req.params;
    const result = await Categories.findOne({
        _id: id
    });
    if (!result) {
        throw new BadRequestError(`Tidak ada kategori dengan id ${id}`);
    }
    return result;
}
const updateCategories = async (req) => {
    const {
        id
    } = req.params;
    const {
        name
    } = req.body;

    const existing = await Categories.findById(id);
    if (!existing) {
        throw new BadRequestError(`Tidak ada kategori dengan id ${id}`);
    }

    const check = await Categories.findOne({
        name,
        _id: {
            $ne: id
        }
    });

    if (check) {
        throw new BadRequestError('Category already exists');
    }

    const result = await Categories.findByIdAndUpdate(
        id, {
            name
        }, {
            new: true,
            runValidators: true
        }
    );

    return result;
};
const destroyCategories = async (req) => {
    const {
        id
    } = req.params;
    const result = await Categories.findByIdAndDelete(id);
    if (!result) {
        throw new BadRequestError(`Tidak ada kategori dengan id ${id}`);
    };
    return result;
}

module.exports = {
    getAllCategories,
    createCategories,
    getOneCategories,
    updateCategories,
    destroyCategories
}