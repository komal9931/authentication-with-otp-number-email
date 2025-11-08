const dns = require("dns");

async function verifyEmailDomain(email) {
  return new Promise((resolve) => {
    const domain = email.split("@")[1];
    dns.resolveMx(domain, (err, addresses) => {
      if (err || !addresses || addresses.length === 0) {
        console.log("❌ Invalid domain:", domain);
        resolve(false);
      } else {
        console.log("✅ Valid domain:", domain);
        resolve(true);
      }
    });
  });
}

module.exports = verifyEmailDomain;