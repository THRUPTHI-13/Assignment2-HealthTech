const bcrypt = require("bcryptjs");

bcrypt.hash("doctor123", 10).then(console.log);