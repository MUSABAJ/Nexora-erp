// Minimal OpenAPI spec. Extend with each module's endpoints (FR-PLT-08).
export const openapiSpec = {
  openapi: "3.0.3",
  info: { title: "Nexora ERP API", version: "0.1.0" },
  servers: [{ url: "/api/v1" }],
  paths: {
    "/health": {
      get: {
        summary: "Health check",
        tags: ["System"],
        responses: { "200": { description: "API is running" } },
      },
    },
  },
};
