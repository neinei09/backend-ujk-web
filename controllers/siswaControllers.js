const db = require ('../db');

exports.createSiswa = (req,res)=>{
    const {kode,nama,alamat,tgl_lahir,jurusan} = req.body;
    db.query (
        'insert into data_siswa (kode,nama,alamat,tgl_lahir,jurusan) values (?,?,?,?,?)',
        [kode,nama,alamat,tgl_lahir,jurusan],
        (err,result)=>{
            if (err) return res.status(500).json({error:err.message});
            res.json({message:'Data siswa berhasil ditambahkan!', id:result.insertId});
        }
    )
}

exports.readAllSiswa = (req,res)=>{
    db.query (
        'select*from data_siswa',
        (err,result)=>{
            if (err) return res.status(500).json({error:err.message});
            res.json(result);
        }
    )
}

exports.readSiswaByKode = (req,res)=>{
    const {id} = req.params;
    db.query (
        'select*from data_siswa where id=?',
        [id],
        (err,result)=>{
            if (err) return res.status(500).json({error:err.message});
            if (result.length===0) return res.status(404).json({message:'Siswa tidak ditemukan'});
            res.json(result[0]);
        }
    )
}

exports.updateSiswa = (req,res)=>{
    const {kode,nama,alamat,tgl_lahir,jurusan} = req.body;
    const {id} = req.params;
    db.query (
        'update data_siswa set kode=?,nama=?,alamat=?,tgl_lahir=?,jurusan=? where id=?',
        [kode,nama,alamat,tgl_lahir,jurusan,id],
        (err,result)=>{
            if (err) return res.status(500).json({error:err.message});
            res.json({message:'Data siswa berhasil diperbarui!'});
        }
    )
}

exports.deleteSiswa = (req,res)=>{
    const {id} = req.params;
    db.query (
        'delete from data_siswa where id=?',
        [id],
        (err,result)=>{
            if (err) return res.status(500).json({error:err.message});
            res.json({message:'Data siswa berhasil dihapus!'});
        }
    )
}