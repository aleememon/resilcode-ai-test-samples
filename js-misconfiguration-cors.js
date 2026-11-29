// Example: permissive CORS (OWASP A02:2025 - Security Misconfiguration)
function configureApp(app, cors) {
  app.use(cors({ origin: "*" }));
}
