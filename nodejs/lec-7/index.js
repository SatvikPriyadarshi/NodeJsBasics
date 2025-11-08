const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();

app.set('view engine', 'ejs'); 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

// Homepage: Display all tasks
app.get('/', function (req, res) {
    fs.readdir('./files', (err, files) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading files');
        }

        // Read all files and their contents
        const tasks = files.map(file => {
            const content = fs.readFileSync(`./files/${file}`, 'utf-8');
            return {
                title: file.replace('.txt', ''), // Remove the ".txt" from the title
                description: content
            };
        });

        res.render("index", { files: tasks });
    });
});

// Task creation route
app.post('/create', function (req, res) {
    const { title, description } = req.body;
    const sanitizedTitle = title.split(' ').join(''); // Remove spaces in the title

    // Write task to a file
    fs.writeFile(`./files/${sanitizedTitle}.txt`, description, function(err) {
        if (err) {
            console.error(err);
            return res.status(500).send('Error creating file');
        }
        res.redirect('/');
    });
});

// Start the server
app.listen(3000, function () {
    console.log("Server running on port 3000");
});
