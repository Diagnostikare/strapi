module.exports = ({ env }) => ({
  i18n: {
    enabled: true,
  },
  "users-permissions": {
    config: {
      jwtSecret: env("JWT_SECRET"),
    },
  },
  upload: {
    config: {
      provider: "local",
      security: {
        // Bloquea subir archivos que el navegador puede ejecutar (HTML/JS) en el origen del CMS.
        // SVG se mantiene permitido porque el contenido actual usa logos SVG.
        allowedTypes: ["image/*", "application/pdf", "video/*"],
        deniedTypes: ["text/html", "application/javascript", "text/javascript", "application/x-sh"],
      },
      actionOptions: {
        upload: {},
        delete: {},
      },
    },
  },
  graphql: {
    enabled: true, // Es buena práctica asegurarse de que el plugin esté habilitado
    config: {
      // Strapi aplica un límite de 10 por defecto si "defaultLimit" no se define.
      // Se pone en -1 para no limitar la cantidad de elementos devueltos.
      defaultLimit: -1,
      maxLimit: -1,
      apolloServer: {
        // Solo fuera de producción: en producción expone el esquema completo a cualquiera.
        introspection: env("NODE_ENV") === "development",
      },
    },
  },
  "color-picker": {
    enabled: true,
  },
});
