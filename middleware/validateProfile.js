// Middleware: checks the request body before create (POST) and update (PUT).
const REQUIRED_FIELDS = ['name', 'email', 'title', 'bio'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateProfile(req, res, next) {
  const body = req.body || {};

  const missing = REQUIRED_FIELDS.filter(
    (field) => typeof body[field] !== 'string' || body[field].trim() === ''
  );

  if (missing.length > 0) {
    return res.status(400).json({
      error: 'Bad Request',
      message: `Missing or empty required fields: ${missing.join(', ')}`
    });
  }

  if (!EMAIL_PATTERN.test(body.email)) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Field "email" must be a valid email address'
    });
  }

  next();
}

module.exports = validateProfile;
