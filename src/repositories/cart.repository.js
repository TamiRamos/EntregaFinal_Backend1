
import cartDAO from "../dao/cart.dao.js";

class CartRepository {

    async create(data) {
        return await cartDAO.create(data);
    }

    async findAll() {
        return await cartDAO.findAll();
    }

    async findById(id) {
        return await cartDAO.findById(id);
    }

    async findByIdWithoutPopulate(id) {
        return await cartDAO.findByIdWithoutPopulate(id);
    }

    async update(id, data) {
        return await cartDAO.update(id, data);
    }

    async delete(id) {
        return await cartDAO.delete(id);
    }
}

export default new CartRepository();

