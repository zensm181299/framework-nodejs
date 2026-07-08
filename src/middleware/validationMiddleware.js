const { z, ZodError } = require('zod');

// Definisikan skema validasi untuk registrasi
const registerSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters long'),
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters long')
});

const validateRegister = (req, res, next) => {
  try {
    registerSchema.parse(req.body);
    next(); 
  } catch (error) {
    if (error instanceof ZodError) {
      // ◄ PERBAIKAN: Gunakan error.issues, bukan error.errors
      const formattedErrors = error.issues.map(err => ({ 
        field: err.path[0], 
        message: err.message 
      }));
      
      return res.error('Validation Error', 400, formattedErrors);
    }
    
    next(error);
  }
};

const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(1, 'Password is required')
});

const validateLogin = (req, res, next) => {
  try {
    loginSchema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      // ◄ PERBAIKAN: Gunakan error.issues, bukan error.errors
      const formattedErrors = error.issues.map(err => ({ 
        field: err.path[0], 
        message: err.message 
      }));
      
      return res.error('Validation Error', 400, formattedErrors);
    }
    
    next(error);
  }
};

module.exports = { validateRegister, validateLogin };