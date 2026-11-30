
import productDAO from "../dao/product.dao.js";

class ProductRepository {

    async create(data) {
        return await productDAO.create(data);
    }

    async findAll(filter, options) {
        return await productDAO.findAll(filter, options);
    }

    async findById(id) {
        return await productDAO.findById(id);
    }

    async update(id, data) {
        return await productDAO.update(id, data);
    }

    async delete(id) {
        return await productDAO.delete(id);
    }

    async count(filter) {
        return await productDAO.count(filter);
    }
}

export default new ProductRepository();
