const jwt = require("jsonwebtoken");
const User = require("./user");

const SECRET = "smartcitysecret";

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(401).json({ message: "User not found" });
  }

  // password check skipped for now
  const token = jwt.sign(
    { id: user._id }, // ✅ real ObjectId
    SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token });
};
