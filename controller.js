
const Request = require("./request");

exports.createRequest = async (req, res) => {
  try {
    const request = new Request({
      wasteType: req.body.wasteType,
      location: req.body.location,
      citizenId: req.user.id
    });

    await request.save();
    res.status(201).json(request);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getRequest = async (req, res) => {
  const requests = await Request.find();
  res.json(requests);
};

exports.updateStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const updated = await Request.findByIdAndUpdate(
    id,
    { status },
    { new: true }
  );

  res.json(updated);
};
