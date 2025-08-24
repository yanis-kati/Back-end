// n3ayto l express (library ta3na)
const express = require('express');
// n3ayto l path bach n3arfou chemin ta3 files
const path = require('path');
// n3ayto l fs bach n9raw w nktbou f files
const fs = require('fs');

const app = express();
const port = 3000;

// chemin ta3 file counter
const counterFile = path.join(__dirname, 'counter.json');

// fonction bach n9raw counter mel file
function getCounter() {
  try {
    const data = fs.readFileSync(counterFile, 'utf8');
    return JSON.parse(data).count;
  } catch (err) {
    return 0; // ila makench file nbdew men 0
  }
}

// fonction bach nktbou counter lel file
function saveCounter(count) {
  fs.writeFileSync(counterFile, JSON.stringify({ count: count }));
}

// nchargiw frontend files (html, css, js)
app.use(express.static(path.join(__dirname, '../Front-end')));

// route bach nzidou 1 lel counter
app.get('/api/increment', (req, res) => {
  let counter = getCounter();
  counter++;
  saveCounter(counter);
  res.json({ total: counter });
});

// route bach nrj3ou valeur ta3 counter
app.get('/api/counter', (req, res) => {
  let counter = getCounter();
  res.json({ total: counter });
});

// nbdew server
app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});
