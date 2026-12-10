const bcrypt = require("bcrypt")
const con = require("./db_connect");

async function createTable(){
    let sql = `create table if not exists note (
        title varchar(15) not null default 'Untitled Note',
        accountID int(8) null unique default 00000000,
        folderName varchar(15) not null unique default 'root',
        text blob null default null,
        image blob null default null,
        constraint note_pk primary key(title),
        constraint note_fk foreign key(accountID) references account(accountID)
        )`;

    await con.query (sql);
}
createTable();

async function noteExists(note) {
    let sql = `
      SELECT * FROM note 
      WHERE name=?
    `
    let cnote = await con.query(sql, [note.title])
    return cnote[0]
}

async function createNote({accountID = null, title, folderName = "root", text = null, image = null}){
    const sql = `insert into note(
    accountID, title, folderName, text, image)
    values(?, ?, ?, ?, ?)
    `;
    await con.query(sql, [note.accountID, note.title, note.folderName, note.text, note.image])

    cnote = await(noteExists(note));
    return cnote
}

async function getNote(title) {
    const sql = "SELECT * FROM note WHERE title = ?";
    const [rows] = await con.query(sql, [title]);
    return rows[0] || null;
}

async function getAllNotes(){
    let sql = 'SELECT * FROM note;'
    return await con.query(sql)
}

module.exports={getNote,getAllNotes}
