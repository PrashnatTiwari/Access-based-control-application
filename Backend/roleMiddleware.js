const authorizeRoles = (...allowedRoles) => {
  return (request, response, next) => {
    if (!allowedRoles.includes(request.role)) {
      return response.status(401), response.json({ message: "Access denied" });
    }
    next();
  };
};

module.exports = authorizeRoles;
