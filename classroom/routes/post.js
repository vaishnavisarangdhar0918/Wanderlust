const express = require("express");
const router = express.Router();


// Posts
// Index
router.get("/",(req,res)=>{
    res.send("GET for posts");
});

// Show 
router.get("/:id",(req,res)=>{
    res.send("show post id!");
});

// Post  
router.post("/",(req,res)=>{
    res.send("post for post!");
});

// DELETE
router.delete("/:id",(req,res)=>{
    res.send("Hii, Delete for post id!");
});

module.exports = router;