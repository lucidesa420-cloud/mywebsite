// Vercel serverless function for contact form
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  // Using Formspree API
  try {
    const response = await fetch('https://formspree.io/f/xjgjzpkp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ name, email, message })
    });

    if (response.ok) {
      return res.status(200).json({ success: true, message: 'Message sent!' });
    } else {
      return res.status(500).json({ error: 'Failed to send message' });
    }
  } catch (error) {
    return res.status(500).json({ error: 'Server error' });
  }
}