const { Log } = require('./logger');
 
async function runTests() {
  console.log('--- Starting Log Middleware Tests ---'); 
  try {
    await Log('backend', 'info', 'db', 'Successfully connected to the primary database.');
  } catch (err) {
    console.error('Test Case 1 FAILED');
  }
 
  try {
    await Log('frontend', 'error', 'api', 'User authentication failed with status 401.');
  } catch (err) {
    console.error('Test Case 2 FAILED');
  }
   
  try {
    await Log('Backend', 'WARN', 'Handler', 'API endpoint /v1/users is deprecated.');
  } catch (err) {
    console.error('Test Case 3 FAILED');
  }
 
  try {
    await Log('backend', 'critical', 'db', 'This should not be sent.');
  } catch (err) {
    console.log("Test Case 4 PASSED: Correctly caught invalid level.");
  }
 
  try {
    await Log('frontend', 'info', 'database', 'This should not be sent.');
  } catch (err) {
    console.log("Test Case 5 PASSED: Correctly caught invalid package.");
  }
   
  try {
    await Log('frontend', 'info', 'utils'); 
  } catch (err) {
    console.log("Test Case 6 PASSED: Correctly caught missing parameter.");
  }

  console.log('\n--- All Log Middleware Tests Completed ---');
}
 
runTests();