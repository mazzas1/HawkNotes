async function getAllUsers(){
    let sql = 'SELECT * FROM USER;'
    return await confirm.query(sql)
}
module.exports = {getAllUsers}