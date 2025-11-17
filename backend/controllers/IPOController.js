import IPO from "../models/IPOSchema.js";

// CREATE IPO
export const createIPO = async (req, res) => {
  try {
    const ipo = await IPO.create(req.body);
    res.status(201).json({
      message: "IPO created successfully",
      ipo,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ALL IPOs
export const getAllIPOs = async (req, res) => {
  try {
    const ipos = await IPO.find();
    res.status(200).json(ipos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET IPO BY ID
export const getIPOById = async (req, res) => {
  try {
    const ipo = await IPO.findById(req.params.id);

    if (!ipo) {
      return res.status(404).json({ message: "IPO not found" });
    }

    res.status(200).json(ipo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE IPO
export const updateIPO = async (req, res) => {
  try {
    const ipo = await IPO.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!ipo) {
      return res.status(404).json({ message: "IPO not found" });
    }

    res.status(200).json({
      message: "IPO updated successfully",
      ipo,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE IPO
export const deleteIPO = async (req, res) => {
  try {
    const ipo = await IPO.findByIdAndDelete(req.params.id);

    if (!ipo) {
      return res.status(404).json({ message: "IPO not found" });
    }

    res.status(200).json({ message: "IPO deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
