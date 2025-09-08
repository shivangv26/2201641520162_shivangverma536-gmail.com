const axios = require('axios');
 
const AUTH_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzaGl2YW5ndmVybWE1MzZAZ21haWwuY29tIiwiZXhwIjoxNzU3MzIwNzA3LCJpYXQiOjE3NTczMTk4MDcsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI0ODNlZTMzMi1iYTliLTRkMzQtOTMyNi04OWMyZTk0NzA0NTciLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJzaGl2YW5nIHZlcm1hIiwic3ViIjoiNmQ0MzBlOTAtMjdhMy00ZmEyLWJlMDUtOGY0OGE5MGIyZTNjIn0sImVtYWlsIjoic2hpdmFuZ3Zlcm1hNTM2QGdtYWlsLmNvbSIsIm5hbWUiOiJzaGl2YW5nIHZlcm1hIiwicm9sbE5vIjoiMjIwMTY0MTUyMDE2MiIsImFjY2Vzc0NvZGUiOiJzQVdUdVIiLCJjbGllbnRJRCI6IjZkNDMwZTkwLTI3YTMtNGZhMi1iZTA1LThmNDhhOTBiMmUzYyIsImNsaWVudFNlY3JldCI6IlBqcERVWUtjWE11S2FTa1gifQ.oTcuCevd8MArWE7o_i6o4nCbgkD5784apU5sHyP5AeQ';
const LOG_API_URL = 'http://20.244.56.144/evaluation-service/logs';
 
const ALLOWED_STACKS = ['backend', 'frontend'];
const ALLOWED_LEVELS = ['debug', 'info', 'warn', 'error', 'fatal']; 
const ALLOWED_PACKAGES = new Set([
  'cache', 'controller', 'cron_job', 'db', 'domain', 'handler',
  'repository', 'route', 'service', 'api', 'auth', 'config',
  'middleware', 'utils', 'component', 'hook', 'page', 'state', 'style'
]);


/**
 * Sends a log message to the remote logging service.
 * This function validates inputs before making the API call.
 * @param {string} stack - The application stack ('backend' or 'frontend').
 * @param {string} level - The log level (e.g., 'info', 'error').
 * @param {string} pkg - The package/module where the log originated. We use 'pkg' as 'package' is a reserved keyword.
 * @param {string} message - The log message.
 * @returns {Promise<object>} The response data from the API.
 */
async function Log(stack, level, pkg, message) {
  try { 
    if (!stack || !level || !pkg || !message) {
      throw new Error('All log parameters (stack, level, package, message) are required.');
    }

    const lowerStack = stack.toLowerCase();
    const lowerLevel = level.toLowerCase();
    const lowerPkg = pkg.toLowerCase();

    if (!ALLOWED_STACKS.includes(lowerStack)) {
      throw new Error(`Invalid stack: '${stack}'. Must be one of [${ALLOWED_STACKS.join(', ')}].`);
    }
    if (!ALLOWED_LEVELS.includes(lowerLevel)) {
      throw new Error(`Invalid level: '${level}'. Must be one of [${ALLOWED_LEVELS.join(', ')}].`);
    }
    if (!ALLOWED_PACKAGES.has(lowerPkg)) {
      throw new Error(`Invalid package: '${pkg}'. Not in the list of allowed packages.`);
    }
 
    const headers = {
      'Authorization': `Bearer ${AUTH_TOKEN}`,
      'Content-Type': 'application/json',
    };

    const body = {
      stack: lowerStack,
      level: lowerLevel,
      package: lowerPkg,  
      message: message,
    };
 
    console.log(`\n[Log] Sending log to API:`, JSON.stringify(body));
    const response = await axios.post(LOG_API_URL, body, { headers });
    
    console.log(`[Log] API Success:`, response.data);
    return response.data;

  } catch (error) { 
    if (error.response) { 
      console.error('[Log] API Error:', error.response.status, error.response.data);
    } else if (error.request) { 
      console.error('[Log] Network Error: No response received from server.');
    } else { 
      console.error('[Log] Client-side Error:', error.message);
    } 
    throw error;
  }
}
 
module.exports = { Log };