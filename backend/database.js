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
// Get count of users joined in a Club Event
export async function getCountInClubEvent(eventId) {
  const [rows] = await pool.query(`SELECT COUNT(acc_id) AS userCount FROM account_club_event
                                  WHERE event_id =?`, [eventId]);
  return rows[0].userCount;
}
// Get all events that a particular user is in
export async function getAllEventsForAccount(accountId) {
  const [events] = await pool.query(`SELECT event_id FROM account_club_event
                                  WHERE acc_id =? AND join_status = 'Y'`, [accountId]);
  return events;
}
//Get Projects by status
export async function getProjectsByStatus(status) {
  const [rows] = await pool.query('SELECT * FROM project WHERE project_status = ?', [status])
  return rows
}
//Get Project by ID
export async function getProjectById(projectId) {
  const [rows] = await pool.query('SELECT * FROM project WHERE project_id = ?', [projectId])
  return rows[0] || null
}
//Create a Project
export async function createProject(project_name, project_desc, project_status, club_id) {
  const sql = 'INSERT INTO project (project_name, project_desc, project_status, club_id) VALUES (?, ?, ?, ?)'
  const [res] = await pool.query(sql, [project_name, project_desc, project_status, club_id])
  return { insertId: res.insertId, affectedRows: res.affectedRows }
}
//Update Project by ID
export async function updateProjectById(projectId, project_name, project_desc, project_status) {
  const sql = 'UPDATE project SET project_name = ?, project_desc = ?, project_status = ? WHERE project_id = ?'
  const [res] = await pool.query(sql, [project_name, project_desc, project_status, projectId])
  return { affectedRows: res.affectedRows }
}
//Delete Project by ID
export async function deleteProjectById(projectId) {
  const sql = 'DELETE FROM project WHERE project_id = ?'
  const [res] = await pool.query(sql, [projectId])
  return { affectedRows: res.affectedRows }
}
// Get all Tasks
export async function getAllTasks() {
  const [tasks] = await pool.query("SELECT * FROM task");
  return tasks;
}
// Create a Task
export async function createTask(name, desc, deadline, status, projId = null) {
  const [result] = await pool.query(`INSERT INTO task (task_name, task_desc, task_deadline, task_status, proj_id) VALUES (?, ?, ?, ?, ?)`,
                                    [name, desc, deadline, status, projId]);
  return { task_id: result.insertId, name, desc, deadline, status, projId };
}
// Delete a Task
export async function deleteTask(taskId) {
  const [result] = await pool.query("DELETE FROM task WHERE task_id = ?", [taskId]);
  return result;
}
// Assign a Task to an account
export async function assignTaskToAccount(accId, taskId) {
  const [result] = await pool.query(`INSERT INTO account_task (acc_id, task_id) VALUES (?, ?)`, [accId, taskId]);
  return result;
}
// Get all Tasks for a specific account
export async function getTasksForAccount(accId) {
  const [rows] = await pool.query(`SELECT t.* FROM task t JOIN account_task at ON t.task_id = at.task_id WHERE at.acc_id = ?`, [accId]);
  return rows;
}
//Get a Team
export async function getTeamById(teamId) {
  const [rows] = await pool.query('SELECT * FROM team WHERE team_id = ?', [teamId])
  return rows[0] || null
}
//Create a Team
export async function createTeam(team_name, team_desc) {
  const sql = 'INSERT INTO team (team_name, team_desc) VALUES (?, ?)'
  const [res] = await pool.query(sql, [team_name, team_desc])
  return { insertId: res.insertId, affectedRows: res.affectedRows }
}
//Get all Teams
export async function getAllTeams() {
  const [rows] = await pool.query('SELECT * FROM team')
  return rows
}
//Update Team 
export async function updateTeamById(teamId, team_name, team_desc) {
  const sql = 'UPDATE team SET team_name = ?, team_desc = ? WHERE team_id = ?'
  const [res] = await pool.query(sql, [team_name, team_desc, teamId])
  return { affectedRows: res.affectedRows }
}
//Delete a Team
export async function deleteTeamById(teamId) {
  const sql = 'DELETE FROM team WHERE team_id = ?'
  const [res] = await pool.query(sql, [teamId])
  return { affectedRows: res.affectedRows }
}
//Get Team member count
export async function getTeamMemberCount(teamId) {
  const sql = 'SELECT COUNT(*) AS member_count FROM account WHERE team_id = ?'
  const [rows] = await pool.query(sql, [teamId])
  return rows[0].member_count
}
// Remove a single assignment
export async function unassignTaskFromAccount(accId, taskId) {
  const [res] = await pool.query('DELETE FROM account_task WHERE acc_id = ? AND task_id = ?', [accId, taskId]);
  return { removed: res.affectedRows === 1 };
}
// All tasks assigned to an account (with task details)
export async function getTasksForAccount(accId) {
  const [rows] = await pool.query(`SELECT t.* FROM account_task at
                                JOIN task t ON t.task_id = at.task_id
                                WHERE at.acc_id = ?
                                ORDER BY t.task_deadline, t.task_id`,
                                [accId]);
  return rows;
}
// All accounts assigned to a task (with account details)
export async function getAccountsForTask(taskId) {
  const [rows] = await pool.query(`SELECT a.* FROM account_task at
                                  JOIN account a ON a.acc_id = at.acc_id
                                  WHERE at.task_id = ?
                                  ORDER BY a.acc_lname, a.acc_fname, a.acc_id`,
                                  [taskId]);
  return rows;
}
// Convenience: check if a specific assignment exists
export async function isTaskAssignedToAccount(accId, taskId) {
  const [rows] = await pool.query('SELECT 1 FROM account_task WHERE acc_id = ? AND task_id = ? LIMIT 1', [accId, taskId]);
  return rows.length === 1;
}
// Optional bulk assign (skips duplicates)
export async function bulkAssignTask(taskId, accIds = []) {
  if (!Array.isArray(accIds) || accIds.length === 0) return { inserted: 0 };
  const values = accIds.map(() => '(?, ?)').join(', ');
  const params = accIds.flatMap(accId => [accId, taskId]);
  const [res] = await pool.query(`INSERT IGNORE INTO account_task (acc_id, task_id) VALUES ${values}`, params);
  return { inserted: res.affectedRows }; // number of new pairs created
}
// Optional “reassign” helper (safe even if new pair already exists)
export async function reassignTask(taskId, fromAccId, toAccId) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query(
      'INSERT IGNORE INTO account_task (acc_id, task_id) VALUES (?, ?)',
      [toAccId, taskId]
    );
    await conn.query(
      'DELETE FROM account_task WHERE acc_id = ? AND task_id = ?',
      [fromAccId, taskId]
    );
    await conn.commit();
    return { ok: true };
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally {
    conn.release();
  }
}
// Testers for Account Role entity
// const accountRole = await deleteAccountRole(1)
// console.log(accountRole)
// const accountRoles = await getAllAccountRoles()
// console.log(accountRoles)
// const accountRole = await createAccountRole('admin')
// console.log(accountRole)
// Testers for Account entity
// const accounts = await getAllAccount()
// console.log(accounts)
// const accountRoles = await getAllAccountRoles()
// console.log(accountRoles)
// const accountRole = await createAccountRole('admin')
// console.log(accountRole)