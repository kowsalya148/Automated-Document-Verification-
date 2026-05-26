module.exports = function emailTemplate({
  name,
  regNo,
  category,
  status,
  remark
}) {
  const statusColor = status === "Approved" ? "#28a745" : "#dc3545";

  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #f4f6f8;
        padding: 20px;
      }
      .container {
        max-width: 600px;
        background: #ffffff;
        margin: auto;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 0 10px rgba(0,0,0,0.1);
      }
      .header {
        background-color: #0d6efd;
        color: white;
        padding: 15px;
        text-align: center;
      }
      .content {
        padding: 20px;
        color: #333;
      }
      .status {
        font-size: 18px;
        font-weight: bold;
        color: ${statusColor};
      }
      .footer {
        background: #f1f1f1;
        text-align: center;
        padding: 10px;
        font-size: 12px;
        color: #666;
      }
    </style>
  </head>

  <body>
    <div class="container">
      <div class="header">
        <h2>Document Verification Update</h2>
      </div>

      <div class="content">
        <p>Dear <strong>${name}</strong>,</p>

        <p>Your document submitted for <strong>${category}</strong> has been reviewed.</p>

        <p class="status">Status: ${status}</p>

        <p><strong>Register Number:</strong> ${regNo}</p>

        ${remark ? `<p><strong>Admin Remark:</strong> ${remark}</p>` : ""}

        <p>If you have any questions, please contact the administration office.</p>

        <p>Regards,<br/>
        <strong>Document Verification Team</strong></p>
      </div>

      <div class="footer">
        © 2026 Automated Document Screening System
      </div>
    </div>
  </body>
  </html>
  `;
};
