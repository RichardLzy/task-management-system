import mysql from 'mysql2'
import dotenv from 'dotenv'

dotenv.config()

const pool = mysql.createPool({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
}).promise()

// Get all Account roles
export async function getAllAccountRoles() {
  const [allAcountRoles] = await pool.query("select * from account_role")
  return allAcountRoles
}
// Create an Account role
export async function createAccountRole(roleName) {
  const [accountRole] = await pool.query(`INSERT INTO account_role (role_name) VALUES (?)`, [roleName])
  return accountRole
}
// Delete an Account role
export async function deleteAccountRole(roleId) {
  const [accountRole] = await pool.query("DELETE FROM account_role WHERE role_id = ?", [roleId])
  return accountRole
}

// Testers 
// const accountRole = await deleteAccountRole(1)
// console.log(accountRole)
const accountRoles = await getAllAccountRoles()
console.log(accountRoles)
// const accountRole = await createAccountRole('admin')
// console.log(accountRole)