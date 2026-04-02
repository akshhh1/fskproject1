// Unit 4.25 - Create and export a custom module
const logMessage = (msg) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${msg}`);
};

module.exports = { logMessage };
