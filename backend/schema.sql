/*drop any table that exist in the database with the current name(s)*/
DROP TABLE IF EXISTS account;
DROP TABLE IF EXISTS account_role;
DROP TABLE IF EXISTS team;
DROP TABLE IF EXISTS task;
DROP TABLE IF EXISTS account_task;
DROP TABLE IF EXISTS project;
DROP TABLE IF EXISTS club;
DROP TABLE IF EXISTS club_event;
DROP TABLE IF EXISTS account_club_event;
/*end of drop table statements*/

-- ACCOUNT
CREATE TABLE account (
    acc_id         INT AUTO_INCREMENT PRIMARY KEY NOT NULL COMMENT 'Account identifier (ID)',
    acc_fname      VARCHAR (30) NOT NULL COMMENT 'Account first name',
    acc_lname      VARCHAR (30) NOT NULL COMMENT 'Account last name',
    acc_email      VARCHAR (320) NOT NULL COMMENT 'Account email',
    acc_password   VARCHAR (128) NOT NULL COMMENT 'Account password',
    acc_dob        DATE NOT NULL COMMENT 'Account date of birth',
    role_id        INT NOT NULL COMMENT 'Account role',
    team_id        INT COMMENT 'Team that the account belongs to',
    club_id        INT COMMENT 'Club that the account belongs to'
);   

ALTER TABLE account AUTO_INCREMENT = 1;
ALTER TABLE account ADD CONSTRAINT account_uq UNIQUE ( acc_email );

-- ROLE
CREATE TABLE account_role (
    role_id       INT AUTO_INCREMENT PRIMARY KEY NOT NULL COMMENT 'Role identifier (ID)',
    role_name     VARCHAR (30) NOT NULL COMMENT 'The role name'
);

ALTER TABLE account_role AUTO_INCREMENT = 1;
ALTER TABLE account_role ADD CONSTRAINT account_role_uq UNIQUE ( role_name );

-- TEAM
CREATE TABLE team (
    team_id       INT AUTO_INCREMENT PRIMARY KEY NOT NULL COMMENT 'Team identifier (ID)',
    team_name     VARCHAR (30) NOT NULL COMMENT 'Team name'
);

ALTER TABLE team AUTO_INCREMENT = 1;
ALTER TABLE team ADD CONSTRAINT team_uq UNIQUE ( team_name );

-- TASK
CREATE TABLE task (
    task_id            INT AUTO_INCREMENT PRIMARY KEY NOT NULL COMMENT 'Task Identifier (ID)',
    task_name          VARCHAR (30) NOT NULL COMMENT 'The task name',
    task_desc          VARCHAR (1000) NOT NULL COMMENT 'The task description',
    task_deadline      DATE NOT NULL COMMENT 'Task deadline',
    task_status        CHAR(1) NOT NULL COMMENT "'C' for complete and 'I' for incomplete",
    proj_id            INT COMMENT 'Project that the task belongs to'
);

ALTER TABLE task AUTO_INCREMENT = 1;
ALTER TABLE task ADD CONSTRAINT task_chk CHECK (task_status IN ('C', 'I'));

-- ACCOUNT TASK
CREATE TABLE account_task (
    acc_id       INT NOT NULL COMMENT 'Account identifier foreign key from Account entity',
    task_id      INT NOT NULL COMMENT 'Task identifier foreign key from Task entity',
    PRIMARY KEY (acc_id, task_id)
);

-- PROJECT
CREATE TABLE project (
    proj_id            INT AUTO_INCREMENT PRIMARY KEY NOT NULL COMMENT 'Project Identifier (ID)',
    proj_name          VARCHAR (30) NOT NULL COMMENT 'The project name',
    proj_desc          VARCHAR (1000) NOT NULL COMMENT 'The project description',
    proj_deadline      DATE NOT NULL COMMENT 'Project deadline',
    proj_status        CHAR(1) NOT NULL COMMENT "'C' for complete and 'I' for incomplete",
    club_id            INT NOT NULL COMMENT 'Club that the project belongs to'
);

ALTER TABLE project AUTO_INCREMENT = 1;
ALTER TABLE project ADD CONSTRAINT project_chk CHECK (proj_status IN ('C', 'I'));

-- CLUB
CREATE TABLE club (
    club_id            INT AUTO_INCREMENT PRIMARY KEY NOT NULL COMMENT 'Club Identifier (ID)',
    club_name          VARCHAR (30) NOT NULL COMMENT 'The club name',
    club_desc          VARCHAR (1000) NOT NULL COMMENT 'The club description'
);

ALTER TABLE club AUTO_INCREMENT = 1;

-- EVENT 
CREATE TABLE club_event (
    event_id            INT AUTO_INCREMENT PRIMARY KEY NOT NULL COMMENT 'Club Identifier (ID)',
    event_name          VARCHAR (30) NOT NULL COMMENT 'The event name',
    event_start         DATE NOT NULL COMMENT 'Event starting date',
    event_end           DATE NOT NULL COMMENT 'Event ending date',
    club_id             INT NOT NULL COMMENT 'Club that the event belongs to'
);

ALTER TABLE club_event AUTO_INCREMENT = 1;

-- ACCOUNT_CLUB_EVENT 
CREATE TABLE account_club_event (
    acc_id              INT  NOT NULL COMMENT 'Account identifier (ID)',
    event_id            INT  NOT NULL COMMENT 'Club Identifier (ID)',
    join_status         CHAR(1) NOT NULL COMMENT "'Y' for joined and 'N' for not joined",
    PRIMARY KEY (acc_id, event_id)
);

ALTER TABLE account_club_event ADD CONSTRAINT account_club_event_chk CHECK (join_status IN ('Y', 'N'));

-- Add all missing FK Constraints below here
ALTER TABLE account
    ADD CONSTRAINT account_role_account_fk FOREIGN KEY ( role_id )
        REFERENCES account_role ( role_id );

ALTER TABLE account
    ADD CONSTRAINT team_account_fk FOREIGN KEY ( team_id )
        REFERENCES team ( team_id );

ALTER TABLE account
    ADD CONSTRAINT club_account_fk FOREIGN KEY ( club_id )
        REFERENCES club ( club_id );      

ALTER TABLE task
    ADD CONSTRAINT project_task_fk FOREIGN KEY ( proj_id )
        REFERENCES project ( proj_id );

ALTER TABLE account_task
    ADD CONSTRAINT account_account_task_fk FOREIGN KEY ( acc_id )
        REFERENCES account ( acc_id );

ALTER TABLE account_task
    ADD CONSTRAINT task_account_task_fk FOREIGN KEY ( task_id )
        REFERENCES task ( task_id );

ALTER TABLE club_event
    ADD CONSTRAINT club_club_event_fk FOREIGN KEY ( club_id )
        REFERENCES club ( club_id );

ALTER TABLE account_club_event
    ADD CONSTRAINT account_account_club_event_fk FOREIGN KEY ( acc_id )
        REFERENCES account ( acc_id );

ALTER TABLE account_club_event
    ADD CONSTRAINT club_event_account_club_event_fk FOREIGN KEY ( event_id )
        REFERENCES club_event ( event_id );
    
    

