module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'method_not_allowed' });
  }

  const apiKey = process.env.RECAPTCHA_API_KEY;
  const projectId = process.env.RECAPTCHA_PROJECT_ID || 'mil-monsters';

  if (!apiKey) {
    return res.status(500).json({
      success: false,
      error: 'recaptcha_api_key_missing'
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const token = String(body.token || '');
    const siteKey = String(body.siteKey || '');

    if (!token || !siteKey) {
      return res.status(400).json({ success: false, error: 'missing_token' });
    }

    const forwarded = String(req.headers['x-forwarded-for'] || '');
    const userIpAddress = forwarded.split(',')[0].trim() || undefined;
    const userAgent = String(req.headers['user-agent'] || '');

    const event = {
      token,
      siteKey,
      userAgent
    };

    if (userIpAddress) event.userIpAddress = userIpAddress;

    const googleResponse = await fetch(
      `https://recaptchaenterprise.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/assessments?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event })
      }
    );

    const assessment = await googleResponse.json();

    if (!googleResponse.ok) {
      console.error('reCAPTCHA assessment error:', assessment);
      return res.status(502).json({
        success: false,
        error: 'recaptcha_assessment_failed'
      });
    }

    const tokenProperties = assessment?.tokenProperties || {};
    const hostname = String(tokenProperties.hostname || '').toLowerCase();

    const allowedHosts = new Set([
      'monster-rank-two.vercel.app',
      'monster-rank-luisin2.vercel.app'
    ]);

    const hostValid = allowedHosts.has(hostname);
    const valid = tokenProperties.valid === true;

    if (!valid || !hostValid) {
      console.warn('reCAPTCHA rejected:', {
        valid,
        hostname,
        invalidReason: tokenProperties.invalidReason || ''
      });
      return res.status(403).json({
        success: false,
        error: 'recaptcha_rejected'
      });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('CAPTCHA verification failed:', error);
    return res.status(500).json({
      success: false,
      error: 'server_error'
    });
  }
};
