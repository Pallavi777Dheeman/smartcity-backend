
const Request = require("./request");

exports.createRequest = async (req, res) => {
  try {
    const { wasteType, location } = req.body;

    if (!wasteType || !location) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const request = await Request.create({
      wasteType,
      location,
    });

    res.status(201).json(request);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getRequest = async (req, res) => {
  const requests = await Request.find();
  res.json(requests);
};
