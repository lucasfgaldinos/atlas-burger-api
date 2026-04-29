import mongoose from "mongoose";
import Sequelize from "sequelize";
import Category from "../app/models/Category.js";
import Product from "../app/models/Product.js";
import User from "../app/models/User.js";
import configDatabase from "../config/database.js";

const models = [User, Product, Category];

class Database {
	constructor() {
		this.init();
		this.mongo();
	}

	init() {
		this.connection = new Sequelize(configDatabase);
		models
			.map((model) => model.init(this.connection))
			.map(
				// biome-ignore lint/complexity/useOptionalChain: <explanation>
				(model) => model.associate && model.associate(this.connection.models),
			);
	}

	mongo() {
		const stringConnMongo = process.env.STRING_CONN_MONGO;

		if (!stringConnMongo) {
			throw new Error("String de conexão do Mongo não definida!");
		}

		this.mongoConnection = mongoose.connect(stringConnMongo);
	}
}

export default new Database();
