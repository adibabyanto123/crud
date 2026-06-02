let mahasiswa = [
    {
        id: 1,
        nama: "Muhammad Faisal Alfris",
        nim: "202451177",
        jurusan: "Teknik Informatika"
    },
    {
        id: 2, 
        nama: "om anton",
        nim: "2024511111",
        jurusan: "Rekayasa Informatika"
    }
]

let nextId = 3

module.exports = { mahasiswa, getNextId: () => nextId++ }