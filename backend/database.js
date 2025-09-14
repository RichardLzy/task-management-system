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
  const [allAcountRoles] = await pool.query("SELECT * FROM account_role")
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
  const [allAcount] = await pool.query("SELECT * FROM account")
  return allAcount
}
// Create an Account
export async function createAccount(fname, lname, email, password, dob, role_id, team_id = null, club_id = null) {
  const [account] = await pool.query(`INSERT INTO account (acc_fname, acc_lname, acc_email, 
                                                              acc_password, acc_dob, role_id, team_id, club_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, 
                                                              [fname, lname, email, password, dob, role_id, team_id, club_id])
  return account
}
// Delete an Account
export async function deleteAccount(accId) {
  const [account] = await pool.query("DELETE FROM account WHERE acc_id = ?", [accId])
  return account
}
// Upadate an Account
export async function updateAccount(accId, fname, lname, email, password, dob, role_id, team_id = null, club_id = null) {
  const [account] = await pool.query(`UPDATE account SET acc_fname = ?, acc_lname = ?,acc_email = ?, acc_password = ?, 
                                                        acc_dob = ?, role_id = ?, team_id = ?, club_id = ?
                                                      WHERE acc_id = ?`,
                                                      [fname, lname, email, password, dob, role_id, team_id, club_id, accId])
  return account
}
// Get one Account
export async function getAllAccount(accId) {
  const [account] = await pool.query(`SELECT * FROM account WHERE acc_id = ?`, [accId])
  return account
}
//Create a Club
export async function createClub(club_name, club_desc) {
  const sql = 'INSERT INTO club (club_name, club_desc) VALUES (?, ?)'
  const [res] = await pool.query(sql, [club_name, club_desc])
  return { insertId: res.insertId, affectedRows: res.affectedRows }
}
//Update Club by ID
export async function updateClubById(clubId, club_name, club_desc) {
  const sql = 'UPDATE club SET club_name = ?, club_desc = ? WHERE club_id = ?'
  const [res] = await pool.query(sql, [club_name, club_desc, clubId])
  return { affectedRows: res.affectedRows }
}
//Delete Club by ID
export async function deleteClubById(clubId) {
  const sql = 'DELETE FROM club WHERE club_id = ?'
  const [res] = await pool.query(sql, [clubId])
  return { affectedRows: res.affectedRows }
}
//Get all Clubs with member, project, and event counts
export async function getClubsWithCounts() {
  const sql = `SELECT c.club_id, c.club_name, c.club_desc,
              COALESCE(members.cnt, 0)  AS member_count,
              COALESCE(projects.cnt, 0) AS project_count,
              COALESCE(events.cnt, 0)   AS event_count
              FROM club c
              LEFT JOIN (SELECT club_id, COUNT(*) cnt FROM account WHERE club_id IS NOT NULL GROUP BY club_id) members ON members.club_id = c.club_id
              LEFT JOIN (SELECT club_id, COUNT(*) cnt FROM project GROUP BY club_id) projects ON projects.club_id = c.club_id
              LEFT JOIN (SELECT club_id, COUNT(*) cnt FROM club_event GROUP BY club_id) events ON events.club_id = c.club_id
              ORDER BY c.club_name`
  const [rows] = await pool.query(sql)
  return rows
}
//Get Club by ID
export async function getClubById(clubId) {
  const [rows] = await pool.query('SELECT * FROM club WHERE club_id = ?', [clubId])
  return rows[0] || null
}
//Get Projects by Club id
export async function getProjectsByClubId(clubId) {
  const [rows] = await pool.query('SELECT * FROM project WHERE club_id = ?', [clubId])
  return rows
}
// Get all Club Events
export async function getAllClubEvents() {
  const [events] = await pool.query("SELECT * FROM club_event");
  return events;
}
// Create a new Club Event
export async function createClubEvent(eventName, eventStart, eventEnd, clubId) {
  const [result] = await pool.query(`INSERT INTO club_event (event_name, event_start, event_end, club_id) VALUES (?, ?, ?, ?)`,
                                      [eventName, eventStart, eventEnd, clubId]);
  return { event_id: result.insertId, eventName, eventStart, eventEnd, clubId };
}
// Delete a Club Event
export async function deleteClubEvent(eventId) {
  const [result] = await pool.query("DELETE FROM club_event WHERE event_id = ?", [eventId]);
  return result;
}
// Update a Club Event
export async function updateClubEvent(eventId, event_name, event_start, event_end, club_id) {
  const [event] = await pool.query(`UPDATE club_event SET event_name  = ?, event_start = ?, event_end = ?, club_id = ?
                                  WHERE event_id  = ?`, [event_name, event_start, event_end, club_id, eventId])
  return event
}

// Testers for Account Role entity
// const accountRole = await deleteAccountRole(1)
// console.log(accountRole)
// const accountRoles = await getAllAccountRoles()
// console.log(accountRoles)
// const accountRole = await createAccountRole('admin')
// console.log(accountRole)
// Testers for Account entity
const accounts = await getAllAccount()
console.log(accounts)
// const accountRoles = await getAllAccountRoles()
// console.log(accountRoles)
// const accountRole = await createAccountRole('admin')
// console.log(accountRole)