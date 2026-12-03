const db=require('./db'); const fs=require('fs');
(async()=>{try{await db.query(fs.readFileSync(__dirname+'/schema.sql','utf8')); console.log('Database ready');}catch(e){console.error(e.message);process.exitCode=1;}finally{await db.end();}})();
