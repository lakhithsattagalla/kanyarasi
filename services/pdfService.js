const { PDFDocument, StandardFonts, rgb } = require('pdf-lib');

const buildReportPdf = async ({ report, user }) => {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595, 842]);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const titleFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const margin = 40;
  let y = 780;

  const drawText = (text, size = 11, options = {}) => {
    page.drawText(text, {
      x: margin,
      y,
      size,
      font: options.bold ? titleFont : font,
      color: rgb(0.05, 0.2, 0.25),
      maxWidth: 520,
      lineHeight: 16,
    });
    y -= size + 10;
  };

  drawText('AI Rural Healthcare Guardian – Health Summary', 18, { bold: true });
  drawText(`Patient: ${user.name} (${user.email})`, 12);
  drawText(`Generated: ${new Date(report.generatedAt).toLocaleString()}`, 12);
  y -= 10;

  drawText('Symptoms', 14, { bold: true });
  drawText(report.symptoms, 11);

  drawText('AI Summary', 14, { bold: true });
  drawText(report.summary, 11);

  drawText('Risk Level', 14, { bold: true });
  drawText(report.riskLevel, 11);

  drawText('Recommendations', 14, { bold: true });
  drawText(report.recommendations, 11);

  if (report.doctorReferral) {
    drawText('Suggested Specialist', 14, { bold: true });
    drawText(report.doctorReferral, 11);
  }

  if (report.hospitals?.length) {
    drawText('Hospitals', 14, { bold: true });
    report.hospitals.forEach((hospital) => {
      drawText(`${hospital.name} · ${hospital.address} · ${hospital.phone || 'N/A'}`, 11);
    });
  }

  if (report.schemes?.length) {
    drawText('Government Schemes', 14, { bold: true });
    report.schemes.forEach((scheme) => {
      drawText(`${scheme.title} · Eligibility: ${scheme.eligibility}`, 11);
    });
  }

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
};

module.exports = { buildReportPdf };
