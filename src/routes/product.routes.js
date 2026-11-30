
import { Router } from "express";
import productController from "../controllers/product.controller.js";

const router = Router();

router.get("/", (req, res) => productController.getAll(req, res));

router.get("/:pid", (req, res) => productController.getById(req, res));

router.post("/", (req, res) => productController.create(req, res));

router.put("/:pid", (req, res) => productController.update(req, res));

router.delete("/:pid", (req, res) => productController.delete(req, res));

export default router;
