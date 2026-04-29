import { Router } from "express";
import multer from "multer";
import CategoryController from "./app/controllers/CategoryController.js";
import OrderController from "./app/controllers/OrderController.js";
import ProductsController from "./app/controllers/ProductsController.js";
import SessionController from "./app/controllers/SessionController.js";
import UserController from "./app/controllers/UserController.js";
import CreatePaymentIntentController from "./app/controllers/stripe/CreatePaymentIntentController.js";
import authMiddleware from "./app/middlewares/auth.js";
import authAdminMiddleware from "./app/middlewares/authAdmin.js";
import multerConfig from "./config/multer.js";

const routes = new Router();

const upload = multer(multerConfig);

// Rotas de auntenticação
routes.post("/users", UserController.store); // Criar novo usuário ✅
routes.post("/session", SessionController.store); // Fazer login ✅

routes.use(authMiddleware); // Middleware que verifica se usuário pode ver produtos, categorias, etc... ✅

routes.get("/products", ProductsController.index); // Lista os produtos ✅

routes.get("/categories", CategoryController.index); // Lista as categorias ✅

routes.post("/orders", OrderController.store); // Cria um pedido ✅

routes.post("/create-payment-intent", CreatePaymentIntentController.store); // Cria uma intenção de pagamento

routes.use(authAdminMiddleware); // Middleware que verifica se usuário pode acessar área de admin ✅

routes.post("/products", upload.single("file"), ProductsController.store); // Cria um novo produto ✅

routes.put("/products/:id", upload.single("file"), ProductsController.update); // Edita um produto ✅

routes.post("/categories", upload.single("file"), CategoryController.store); // Cria uma nova categoria ✅

routes.put("/categories/:id", upload.single("file"), CategoryController.update); // Edita uma categoria ✅

routes.get("/orders", OrderController.index); // Lista os pedidos ✅

routes.put("/orders/:id", OrderController.update); // Edita o status de um pedido ✅

export default routes;
