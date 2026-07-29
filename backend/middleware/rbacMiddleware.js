/**
 * Role-Based Access Control (RBAC) Middleware
 * @param  {...string} allowedRoles - Allowed roles (e.g. 'admin', 'moderator')
 */
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Role (${req.user?.role || 'guest'}) is not authorized to access this resource`
      });
    }
    next();
  };
};

module.exports = { authorizeRoles };
