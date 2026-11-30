
import { Router } from "express";
import cartController from "../controllers/cart.controller.js";

const router = Router();

router.get("/", (req, res) => cartController.getAll(req, res));

router.post("/", (req, res) => cartController.create(req, res));

router.get("/:cid", (req, res) => cartController.getById(req, res));

router.post("/:cid/product/:pid", (req, res) => cartController.addProduct(req, res));

router.put("/:cid/product/:pid", (req, res) => cartController.updateProduct(req, res));

router.delete("/:cid/product/:pid", (req, res) => cartController.removeProduct(req, res));

router.delete("/:cid/empty", (req, res) => cartController.empty(req, res));

router.delete("/:cid", (req, res) => cartController.delete(req, res));

export default router;
