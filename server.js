const mongoose = require("mongoose");
const express = require("express");
const app = express();
app.use(express.json());
app.use("/api/task",
    require("./router/taskRoute")
);
mongoose.connect("mongodb://localhost:27017/afford"
);
app.listen(5000,()=>{
    console.log("Server is running on port 5000");
}
);
