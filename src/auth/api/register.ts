import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { email, password } = req.body;
    return res.status(200).json({
      message: 'User registered successfully!',
      data: { email, password },
    });
  }
  return res.status(405).json({ message: 'Method not allowed' });
}
