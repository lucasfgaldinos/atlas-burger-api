export default {
	dialect: "postgres",
	host: "localhost",
	port: 5432,
	username: process.env.PG_DB_USERNAME,
	password: process.env.PG_DB_USERNAME,
	database: "atlas_burger",
	define: {
		timestamps: true,
		underscored: true,
		underscoredAll: true,
	},
};
