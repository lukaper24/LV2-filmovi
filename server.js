const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Postavljanje EJS-a kao template enginea
app.set('view engine', 'ejs');

// Poslužuje statičke datoteke iz public mape
app.use(express.static(path.join(__dirname, 'public')));

// Početna stranica
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const movieMap = {
    "slika1.jpg": "Some Like It Hot",
    "slika2.jpg": "Fail-Safe",
    "slika3.jpg": "Sleeping with the Enemy",
    "slika4.jpg": "Diner",
    "slika5.jpg": "Dead-Bang",
    "slika6.jpg": "Bugs Bunny's Third Movie"
};
// Dinamička galerija
app.get('/slike', (req, res) => {
    const folderPath = path.join(__dirname, 'public', 'images', 'galerija');
    const files = fs.readdirSync(folderPath);

    const images = files
        .filter(file => /\.(jpg|jpeg|png|webp)$/i.test(file))
        .map((file, index) => ({
            url: `/images/galerija/${file}`,
            id: `slika${index + 1}`,
            title: movieMap[file] || "Nepoznati film"
        }));

    res.render('slike', { images });
});

app.listen(PORT, () => {
    console.log(`Server radi na http://localhost:${PORT}`);
});