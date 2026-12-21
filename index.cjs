'use strict';

/** Public Seges.ai remote MCP endpoint (Streamable HTTP, OAuth 2.1 PKCE). */
const ENDPOINT = 'https://seges.ai/api/mcp';

const metadata = Object.freeze({
  name: '@engineering-science/seges.ai',
  title: 'Seges.ai',
  description:
    'Seges.ai turns satellite imagery, soil and weather signals, and your own field records into clear, auditable daily decisions across crops, forestry, aquaculture, livestock, and compliance. Built for farmers and growers, agricultural and environmental research labs, forestry, aquaculture and livestock operators, and agtech and AI agent builders.',
  endpoint: ENDPOINT,
  transport: 'streamable-http',
  auth: 'OAuth 2.1 PKCE + CIMD/DCR',
  website: 'https://seges.ai',
  demo: 'https://seges.ai/demo/farm',
  icon: 'https://seges.ai/brand/seges-mark-v2-512.png',
  contact: 'zereo@seges.ai',
});

module.exports = {
  ENDPOINT,
  metadata,
  ...metadata,
};
