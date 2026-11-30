
import ProductModel from "../models/product.model.js";

class ProductDAO {

    async create(data) {
        return await ProductModel.create(data);
    }

    async findAll(filter = {}, options = {}) {
        return await ProductModel.find(filter, null, options);
    }

    async findById(id) {
        return await ProductModel.findById(id);
    }

    async update(id, data) {
        return await ProductModel.findByIdAndUpdate(
            id,
            data,
            {
                new: true,
                runValidators: true
            }
        );
    }

    async delete(id) {
        return await ProductModel.findByIdAndDelete(id);
    }

    async count(filter = {}) {
        return await ProductModel.countDocuments(filter);
    }
}

export default new ProductDAO();
