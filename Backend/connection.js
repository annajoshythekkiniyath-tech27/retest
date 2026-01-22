const mongoose = require("mongoose");

// ✅ missing code
require("dotenv").config();

mongoose
  .connect(
    "mongodb+srv://annajoshythekkiniyath_db_user:WJtbr8yEnLposh3h@retest.9rbi9te.mongodb.net/?appName=retest"
  )
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log(error);
  });
