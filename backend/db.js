require('dotenv').config();
if (!process.env.DATABASE_URL) throw Error('Set DATABASE_URL in backend/.env');
module.exports = new (require('pg').Pool)({connectionString:process.env.DATABASE_URL});
