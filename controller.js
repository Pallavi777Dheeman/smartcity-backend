
const Request = require("./request");

exports.createRequest = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const request = new Request({
      wasteType: req.body.wasteType,
      location: req.body.location,
    });

    await request.save();
    res.status(201).json(request);
  } catch (error) {
    console.error("ERROR:", error.message);
    res.status(400).json({ error: error.message });
  }
};



exports.getRequest = async (req, res) => {
  try {
    const requests = await Request.find();
    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updated = await Request.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
