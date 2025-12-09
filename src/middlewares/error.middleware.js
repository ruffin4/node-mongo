export default function errorMiddleware(err, req, res, next) {
  const status = err.status || 500;
  const message = err.message || "Erreur interne du serveur";

  return res.status(status).json({
    success: false,
    status,
    message,
  });
}
