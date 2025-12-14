// Light-weight authentication middleware
// This checks for a user token header or uses a default demo user

const authenticateUser = (req, res, next) => {
  // Check for auth token in headers
  const authHeader = req.headers.authorization;
  let userId = 1; // Default demo user

  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7);
    // In a real app, you would validate the JWT token here
    // For demo purposes, we'll just extract user ID from token or use default
    try {
      // Simple demo token parsing (not secure, just for demonstration)
      const decoded = JSON.parse(Buffer.from(token, 'base64').toString());
      if (decoded.userId) {
        userId = decoded.userId;
      }
    } catch (error) {
      // If token parsing fails, use default user
      console.log('Invalid token, using default user');
    }
  }

  req.user = { id: userId };
  next();
};

module.exports = { authenticateUser };