function notFound(req, res) {
  res.status(404).json({ message: `Route introuvable : ${req.originalUrl}` });
}

// Express 5 envoie ici les erreurs des fonctions async automatiquement
function errorHandler(err, req, res, next) {
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map((e) => e.message).join(', ');
    return res.status(400).json({ message });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Identifiant ou valeur invalide' });
  }
  if (err.code === 11000) {
    return res.status(409).json({ message: 'Cette donnée existe déjà' });
  }
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? 'Erreur du serveur' : err.message });
}

module.exports = { notFound, errorHandler };