const express = require("express");

const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const postRoutes = require("./routes/post.routes");

const app = express();
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Database connected");
  })
  .catch((err) => console.log(err));

app.use("/api", postRoutes);

app.get("/posts", (req,res) =>{   //get is a method to fetch data
    //logic 
 
    return res.json({
        posts: [
            {
                id:1,
                name: "Saumya",
            },

            {
                id:2,
                name: "Parneet",
            },
            {
                id:3,
                name:"Manju",
            },
            {
                id:4,
                name:"Anushika",
            },
        ],
    });
});


//const PORT = process.env.PORT || 5000;
app.listen(5000, () => {
  console.log("Server is running on port 5000");
  //console.log(Server running at http://localhost:${PORT});
});