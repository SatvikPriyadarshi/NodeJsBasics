const http = require('http');
const nodemailer = require("nodemailer");


const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'priyadarshisatvik8@gmail.com',
        pass: 'eblkwvtcggrynucp'
    }
});

const ui = `
   <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Offer Letter</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #f2f2f2;
        }
        .container {
            width: 100%;
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        h1 {
            color: #FF9900; /* Amazon Orange */
            text-align: center;
        }
        p {
            color: #333333;
            line-height: 1.6;
        }
        .footer {
            text-align: center;
            font-size: 12px;
            color: #888888;
            margin-top: 20px;
        }
        .button {
            display: inline-block;
            background-color: #FF9900; /* Amazon Orange */
            color: white;
            padding: 10px 20px;
            text-decoration: none;
            border-radius: 5px;
            margin-top: 20px;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Amazon Offer Letter</h1>
        <p>Dear Shubham Gendu,</p>
        <p>We are excited to extend an offer for you to join Amazon as a <strong>Software Development Engineer</strong> in our Bangalore office. After careful consideration, we believe that your skills and experiences align perfectly with our team's goals and vision.</p>
        <p>Below are the details of your offer:</p>
        <ul>
            <li><strong>Position:</strong> Software Development Engineer</li>
            <li><strong>Annual Salary:</strong> ₹17,00,000 (17 LPA)</li>
            <li><strong>Location:</strong> Bangalore, India</li>
            <li><strong>Start Date:</strong> [Insert Start Date]</li>
        </ul>
        <p>As part of our team, you will have the opportunity to work on innovative projects that make a real difference in the lives of our customers.</p>
        <p>To formally accept this offer, please click the button below:</p>
        <a href="[Acceptance Link]" class="button">Accept Offer</a>
        <p>If you have any questions or need further information, please feel free to reach out to me at <strong>hr@amazon.com</strong>.</p>
        <p>We look forward to welcoming you to Amazon!</p>
        <p>Best regards,<br>The Amazon HR Team</p>
        <div class="footer">
            <p>&copy; 2024 Amazon.com, Inc. or its affiliates. All rights reserved.</p>
        </div>
    </div>
</body>
</html>


`
// Create the HTTP server
const server = http.createServer((req, res) => {
    const options = { 
        from: 'priyadarshisatvik8@gmail.com',
        to: 'shubhamkumar23379@gmail.com',
        subject: 'Offer Letter',
        text: 'Hi, this is the offer letter from the XYZ company.',
        html: ui
    };

    transporter.sendMail(options)
        .then(() => {
            res.writeHead(200, { 'Content-Type': 'text/plain' }); 
            res.write("Email sent successfully");
            res.end();
        })
        .catch((err) => {
            console.error(err); 
            res.writeHead(500, { 'Content-Type': 'text/plain' }); 
            res.write("Error sending email: " + err.message);
            res.end();
        });
});

// Start the server
server.listen(8080, () => {
    console.log('Server is listening on port 8080');
});
