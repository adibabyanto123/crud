const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const mahasiswaRoutes = require('./routes/mahasiswa');
app.use('/api/mahasiswa', mahasiswaRoutes);

app.get('/', (req,res) => {
    res.json({pesan: 'sever crud aktif! '});
});

app.listen(port, () => {
    console.log(`server berjalan di https//localhost:${port}`);
});