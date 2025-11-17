import IPOReport from "../models/IPOReportSchema.js";

// CREATE REPORT
export const createIPOReport = async (req, res) => {
  try {
    const report = await IPOReport.create(req.body);
    res.status(201).json({
      message: "IPO report created successfully",
      report,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ALL REPORTS
export const getAllIPOReports = async (req, res) => {
  try {
    const reports = await IPOReport.find().populate("ipo_id");
    res.status(200).json(reports);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET SINGLE REPORT BY ID
export const getIPOReportById = async (req, res) => {
  try {
    const report = await IPOReport.findById(req.params.id).populate("ipo_id");

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    res.status(200).json(report);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE REPORT
export const updateIPOReport = async (req, res) => {
  try {
    const report = await IPOReport.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    res.status(200).json({
      message: "Report updated successfully",
      report,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE REPORT
export const deleteIPOReport = async (req, res) => {
  try {
    const report = await IPOReport.findByIdAndDelete(req.params.id);

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    res.status(200).json({ message: "Report deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
