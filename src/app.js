const express = require("express")
const noteModel = require("./models/nodes.model.js")

const  app = express()

app.use(express.json())

//post
app.post("/notes", async (req,res) => {
    const { title,description,age } = req.body

    const note = await noteModel.create({
        title,description,age
    })

    res.status(201).json({
        message:"Note created successfully",
        note
    })
})

//get
app.get("/notes", async (req,res)=>{
    const notes = await noteModel.find()

    res.status(200).json({
        message:"fetch data successfully",
        notes
    })

})

module.exports = app