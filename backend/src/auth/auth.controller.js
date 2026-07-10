import jwt from 'jsonwebtoken';

export const signup = async (req, res) => {
  const { email, password, name } = req.body;
  console.log("Signup Request Aayi:", { email, name });
  // Bina database ke temporary success return kar rahe hain testing ke liye
  return res.status(201).json({ success: true, message: "Account successfully ban gaya!" });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const token = jwt.sign({ id: "mock-id", role: "DEVELOPER" }, process.env.JWT_SECRET || "secret", { expiresIn: '1d' });
  return res.status(200).json({
    success: true,
    token,
    user: { id: "mock-id", name: "Test User", email }
  });
};