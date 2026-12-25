const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
})

const sendBillReminderEmail = async ({ to, name, bill }) => {
  const dueDateFormatted = new Date(bill.dueDate).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
await transporter.sendMail({
  from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
  to,
  subject: `Reminder: ${bill.title} is due ${dueDateFormatted}`,
  html: `
    <div style="margin:0; padding:0; background-color:#f4f2fb; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding: 32px 16px;">
        <tr>
          <td align="center">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 480px; background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 30px rgba(52,49,79,0.08);">

              <tr>
                <td style="background: linear-gradient(135deg, #7565ce, #998ae6); padding: 28px 32px;">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="color:#ffffff; font-size:20px; font-weight:700;">
                        Spend <span style="color:#d6f36d;">Drive</span>
                      </td>
                      <td align="right">
                        <span style="display:inline-block; background:rgba(255,255,255,0.2); color:#ffffff; font-size:12px; font-weight:700; padding:6px 12px; border-radius:20px;">
                          🔔 Bill Reminder
                        </span>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <tr>
                <td style="padding: 32px;">
                  <p style="margin:0 0 4px; color:#8a91a3; font-size:13px; font-weight:600; letter-spacing:0.5px; text-transform:uppercase;">
                    Hi ${name || 'there'},
                  </p>
                  <h1 style="margin:0 0 20px; color:#24352f; font-size:22px; font-weight:700; letter-spacing:-0.5px;">
                    ${bill.title} is due soon
                  </h1>

                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7f5ff; border:1px solid #e9e4ff; border-radius:16px; margin-bottom:20px;">
                    <tr>
                      <td style="padding: 20px 22px;">
                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                          <tr>
                            <td style="padding-bottom:14px;">
                              <span style="display:block; color:#8a91a3; font-size:11px; font-weight:700; letter-spacing:0.5px; text-transform:uppercase; margin-bottom:4px;">Amount</span>
                              <span style="color:#303647; font-size:26px; font-weight:700;">₹${bill.amount}</span>
                            </td>
                          </tr>
                          <tr>
                            <td style="border-top:1px solid #e9e4ff; padding-top:14px;">
                              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                  <td width="50%">
                                    <span style="display:block; color:#8a91a3; font-size:11px; font-weight:700; letter-spacing:0.5px; text-transform:uppercase; margin-bottom:4px;">Due date</span>
                                    <span style="color:#303647; font-size:14px; font-weight:600;">${dueDateFormatted}</span>
                                  </td>
                                  <td width="50%">
                                    <span style="display:block; color:#8a91a3; font-size:11px; font-weight:700; letter-spacing:0.5px; text-transform:uppercase; margin-bottom:4px;">Category</span>
                                    <span style="display:inline-block; background:#f0edff; color:#6f60c3; font-size:12px; font-weight:700; padding:5px 10px; border-radius:8px;">
                                      ${bill.category}
                                    </span>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>

                  ${bill.notes ? `
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fffaf1; border:1px solid #ffe6c2; border-radius:12px; margin-bottom:24px;">
                    <tr>
                      <td style="padding: 14px 16px;">
                        <span style="color:#b0761f; font-size:12px; font-weight:700;">📝 Note</span>
                        <p style="margin:6px 0 0; color:#6b5533; font-size:13px; line-height:1.5;">${bill.notes}</p>
                      </td>
                    </tr>
                  </table>
                  ` : ''}

                  <p style="margin:0; color:#8a91a3; font-size:13px; line-height:1.6;">
                    This is an automated reminder from Spend Drive so you never miss a payment.
                  </p>
                </td>
              </tr>

              <tr>
                <td style="padding: 20px 32px; background:#faf9fc; border-top:1px solid #efedf4;">
                  <p style="margin:0; color:#a3a8b8; font-size:12px; text-align:center;">
                    Sent by Spend Drive · Manage your bill reminders in the app
                  </p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </div>
  `
})
}

module.exports = { sendBillReminderEmail }