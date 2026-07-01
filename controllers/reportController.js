const HealthReport = require('../models/HealthReport');
const User = require('../models/User');
const { buildReportPdf } = require('../services/pdfService');

const generateReport = async (req, res, next) => {
  try {
    const { symptoms, summary, riskLevel, hospitals = [], schemes = [], recommendations, doctorReferral } = req.body;
    if (!symptoms || !summary || !riskLevel || !recommendations) {
      return res.status(400).json({ message: 'Missing required report fields' });
    }

    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const report = new HealthReport({
      user: req.user.id,
      symptoms,
      summary,
      riskLevel,
      hospitals,
      schemes,
      recommendations,
      doctorReferral,
    });

    const pdfBytes = await buildReportPdf({ report, user });
    const pdfBase64 = Buffer.from(pdfBytes).toString('base64');

    report.pdfUrl = `data:application/pdf;base64,${pdfBase64}`;
    await report.save();

    res.json({ report, pdfBase64 });
  } catch (error) {
    next(error);
  }
};

module.exports = { generateReport };
