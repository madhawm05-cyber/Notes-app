const express = require('express');
const app = express()
const path = require('path')
const fs = require('fs');
const { log } = require('console');
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, 'public')))
app.set('view engine', 'ejs')


app.get('/', (req, res) => {
    fs.readdir(`./files`, (err, files) => {
        res.render('index', { files: files })
    })
})
app.get('/file/:name', (req, res) => {
    fs.readFile(`./files/${req.params.name}`,'utf-8', (err,data) => {
       res.render('show', {data: data, filename : req.params.name})             
    })
})
app.get('/edit/:name', (req, res) => {
    res.render('edit',{filename: req.params.name})
})

app.post('/edit', (req, res) => {
    fs.rename(`./files/${req.body.previous}`, `./files/${req.body.new}`, (err) => {
        if(err) throw  err
        res.redirect('/')        
    })    
})

app.post('/create', (req, res) => {
   fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`,req.body.details , (err) => {

    if (err) {
        console.log(err);            
    }else{
        console.log('done');        
    }
   })   

   res.redirect('/')

})

app.get('/remove/:filename', (req, res) => {
    fs.unlink(`./files/${req.params.filename}`, (err) => {
        if(err) throw err
        console.log('done');               
    })
    res.redirect('/')
})

app.listen(3000)