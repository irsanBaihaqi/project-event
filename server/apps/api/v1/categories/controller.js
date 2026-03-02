const Categories = require('./model');
const {getAllCategories, createCategories, updateCategories, destroyCategories} = require('../../../services/mongose/categories');
const create = async (req, res, next) => {
    try {
        const result = await createCategories(req);
        res.status(201).json({data: result});
    } catch (error) {
        next(error);
    }
}
const index = async (req, res, next) => {
    try {
        const result = await getAllCategories();
        res.status(200).json({data: result});
    } catch (error) {
        next(error);
    }
}
const find = async (req, res, next) => {
    try {
        const {id} = req.params;
        const result = await Categories.findOne({_id: id});
        if (!result) {
            return res.status(404).json({message: 'Category not found'});
        }
        res.status(200).json({data: result});
    } catch (error) {
        next(error);
    }
}
const update = async (req, res, next) => {
    try {
        const result = await updateCategories(req);
        res.status(200).json({data: result});
    } catch (error) {
        next(error);
    }
}
const destroy = async (req, res, next) => {
    try {
        const result = await destroyCategories(req);
        res.status(200).json({data: result});
    } catch (error) {
        next(error);
    }
}
module.exports = {
    create,
    index,
    find,
    update,
    destroy
}