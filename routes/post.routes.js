const express = require("express");

// import user model
const Post = require("../models/post.model");

//router -> to create apis

//create a post

const router = express.Router();
router.post("/create/posts", async function (req, res) {
  try {
    //store user
    const { title, content, author, tags } = req.body;

    // create new user
    const newPost = new Post({
      title,
      content,
      author,
      tags,
    });

    //save user
    await newPost.save();
    return res.json({ message: "Posts stored successfully ", post: newPost });
  } catch (err) {
    console.log(err);
  }
});

router.get("/posts", async (req, res) => {
  try {
    const posts = await Post.find(); // array[]
    return res.json({ message: "post fetched", posts });
  } catch (err) {
    console.log(err);
  }
});

module.exports = router;