module.exports = ({ env }) => ({
  connection: {
    client: "postgres",
    connection: {
      // En Railway usa la red privada (DATABASE_URL); DATABASE_PUBLIC_URL solo como respaldo para correr local.
      connectionString: env("DATABASE_URL", env("DATABASE_PUBLIC_URL")),
    },
    debug: env.bool("DATABASE_DEBUG", false),
    pool: { min: 0, max: 7 },
  },
});
