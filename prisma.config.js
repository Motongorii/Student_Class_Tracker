
// Prisma 7+ config file for database connection
// See: https://pris.ly/d/config-datasource

module.exports = {
	datasource: {
		provider: 'postgresql',
		url: process.env.DATABASE_URL,
	},
};


