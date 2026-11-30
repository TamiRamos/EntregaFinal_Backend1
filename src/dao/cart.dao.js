
import CartModel from "../models/cart.model.js";

class CartDAO {

    async create(data = {}) {
        return await CartModel.create(data);
    }

    async findAll() {
        return await CartModel.find()
            .populate("products.product");
    }

    async findById(id) {
        return await CartModel.findById(id)
            .populate("products.product");
    }

    async findByIdWithoutPopulate(id) {
        return await CartModel.findById(id);
    }

    async update(id, data) {
        return await CartModel.findByIdAndUpdate(
            id,
            data,
            {
                new: true,
                runValidators: true
            }
        ).populate("products.product");
    }

    async delete(id) {
        return await CartModel.findByIdAndDelete(id);
    }
}

export default new CartDAO();
