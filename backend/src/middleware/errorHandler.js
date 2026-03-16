export const errorHandler = (err, req, res, next) => {
  console.error(err);
  
  if (err.status) {
    return res.status(err.status).json({ message: err.message });
  }
  
  res.status(500).json({ message: 'Internal server error' });
};

export const notFoundHandler = (req, res) => {
  res.status(404).json({ message: 'Route not found' });
};
