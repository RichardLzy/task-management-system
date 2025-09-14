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
// Get all Account
export async function getAllAccount() {
  const [allAcount] = await pool.query("select * from account")
  return allAcount
}
// Create an Account
export async function createAccount(fname, lname, email, password, dob, role_id, team_id = null, club_id = null) {
  const [accountRole] = await pool.query(`INSERT INTO account (acc_fname, acc_lname, acc_email, 
                                                              acc_password, acc_dob, role_id, team_id, club_id) VALUES (?)`, 
                                                              [fname, lname, email, password, dob, role_id, team_id, club_id])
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