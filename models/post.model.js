const mongoose = require("mongoose")

//user schema

const postSchema = new mongoose.Schema({
	title: {
		type: String, 
		required: true,
		minlength: 5
	},
	content:{
		type: String,
		required: true,
		minlength: 20
	},
	author: {
		type: String,
		required: true
	},
	tags:{
		type: [String],
		default: []
	},
	likes:{
		type: Number, 
		default: 0
	}
}, 
{timestamps : true}
);

//model

const Post = mongoose.model("Post", postSchema);


//export means we can import it on other file now
module.exports = Post;