const express = require('express')
const router = express.Router()
const {mahasiswa, GetNextId, getNextId}= require ('../data/dataMahasiswa')

router.get('/', (req, res) => {
    res.json({
        success: true,
        total: mahasiswa.length,
        data: mahasiswa
    })
})

router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const mhs = mahasiswa.find(m => m.id === id)

    if (!mhs) {
        return res.status(404).json({
            success: false,
            pesan: 'mahasiswa tidak ditemukan!'
        })
    }
    res.json({
        success: true,
        data: mhs
    })
})

router.post('/', (req, res) => {
    const {nama, nim, jurusan} = req.body

    if (!nama || !nim || !jurusan) {
        return res.status(400).json({
            success: false,
            pesan: 'nim, nama, jurusan wajib diisi'
        })
    }
    const mhsBaru = {
        id: getNextId(),
        nama,
        nim,
        jurusan
    }

    mahasiswa.push(mhsBaru)

    res.status(201).json({
        success: true,
        pesan: 'mahasiswa berhasil di tambahkan',
        data: mhsBaru
    })
})

router.put('/:id', (req, res)=>{
    const id = parseInt(req.params.id)
    const idx = mahasiswa.findIndex(m => m.id === id)

    if (idx === -1) {
        return res.status(404).json({
            success: false,
            pesan: 'mahasiswa tidak ditemukan'
        })
    }
    const { nama, nim, jurusan } = req.body

    if (nama) mahasiswa[idx].nama = nama
    if (nim) mahasiswa[idx].nim = nim
    if (jurusan) mahasiswa[idx].jurusan = jurusan

    res.json({
        success: true,
        pesan: 'data berhasil diupdet',
        data: mahasiswa[idx]
    })
})

router.put('/:id', (req, res)=>{
    const id = parseInt(req.params.id)

    const idx = mahasiswa.findIndex(m => m.id === id)

    if (idx === -1)
        return
})