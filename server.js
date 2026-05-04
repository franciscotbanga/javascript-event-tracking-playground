// Static server for the pixel scenario pages.
// Six self-contained HTML pages under /scenarios/, each demonstrating a real
// pixel install pattern. No backend logic — pixel calls go to a stub that
// logs to a console panel. The install code is what's important here.

const express = require('express');
const path = require('path');

const app = express();
const PORT = 3031;  // 3031: distinct from 3000/3030/3032/3033

app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'] }));

app.listen(PORT, () => {
  console.log(`Pixel playground running at http://localhost:${PORT}`);
});
