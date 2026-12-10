const con = require("./db_connect")
const bcrypt = require("bcrypt")

async function createTable(){
    let sql = `create table if not exists account (
        accountID int(11) not null unique default 00000000,
        name varchar(40) not null default 'N/A',
        email varchar(30) not null default 'N/A',
        username varchar(15) not null unique default 'username',
        password varchar(15) not null unique default 'password',
        constraint account_pk primary key(accountID)
        )`;
    await con.query (sql);
}
createTable();

async function accountExists(account) {
    let sql = `
      SELECT * FROM account 
      WHERE username=? OR email=?
    `
    let caccount = await con.query(sql, [account.username, account.email])
    return caccount[0]
}

async function register(account) {
    let caccount = await accountExists(account)
    if(caccount) throw Error("Username or Email already in use!")
    
    let hashedPassword = await bcrypt.hash(account.password, 10)
    
    let sql = `
      INSERT INTO account(username, email, password, name)
      VALUES(?, ?, ?, ?)
    `

    await con.query(sql, [account.username, account.email, hashedPassword, account.name])

    caccount = await accountExists(account)
    return caccount
}

async function login(account){
    let caccount = await accountExists(account)
    if(!account) throw Error("username does not exist")

    let match = await bcrypt.compare(account.password, caccount.password)
    if(!match) throw Error("wrong password dummy")

    return caccount
}

async function getAllUsers(){
    let sql = 'SELECT * FROM account;'
    return await confirm.query(sql)
}


module.exports = {getAllUsers}


