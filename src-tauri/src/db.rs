use rusqlite::{params, Connection, Result};
use tauri::{AppHandle, Manager};
use std::path::PathBuf;

pub struct Database {
    pub conn: Connection,
}

impl Database {
    pub fn new(app: &AppHandle) -> Result<Self, String> {
        let app_dir = app
            .path()
            .app_data_dir()
            .map_err(|e| format!("Failed to get app data dir: {}", e))?;
        
        std::fs::create_dir_all(&app_dir)
            .map_err(|e| format!("Failed to create app data dir: {}", e))?;
        
        let db_path: PathBuf = app_dir.join("app.db");
        let conn = Connection::open(&db_path)
            .map_err(|e| format!("Failed to open database: {}", e))?;
        
        let db = Database { conn };
        db.init_tables()
            .map_err(|e| format!("Failed to init tables: {}", e))?;
        
        Ok(db)
    }

    fn init_tables(&self) -> Result<()> {
        self.conn.execute(
            "CREATE TABLE IF NOT EXISTS menus (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                route TEXT NOT NULL UNIQUE,
                icon TEXT NOT NULL,
                sort_order INTEGER NOT NULL DEFAULT 0,
                enabled INTEGER NOT NULL DEFAULT 1,
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            )",
            [],
        )?;

        self.conn.execute(
            "CREATE TABLE IF NOT EXISTS todos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                description TEXT,
                completed INTEGER NOT NULL DEFAULT 0,
                due_date TEXT,
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            )",
            [],
        )?;

        self.conn.execute(
            "CREATE TABLE IF NOT EXISTS mysql_config (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                host TEXT NOT NULL DEFAULT 'localhost',
                port INTEGER NOT NULL DEFAULT 3306,
                user TEXT NOT NULL DEFAULT '',
                password TEXT NOT NULL DEFAULT '',
                database TEXT NOT NULL DEFAULT '',
                enabled INTEGER NOT NULL DEFAULT 0
            )",
            [],
        )?;

        let menu_count: i64 = self.conn.query_row(
            "SELECT COUNT(*) FROM menus",
            [],
            |row| row.get(0),
        )?;

        if menu_count == 0 {
            let default_menus = vec![
                ("聊天", "chat", "MessageCircle", 1),
                ("每日待办", "todo", "CheckSquare", 2),
                ("菜单管理", "menu-management", "Settings", 3),
                ("系统设置", "settings", "Sliders", 4),
            ];

            for (name, route, icon, sort_order) in default_menus {
                self.conn.execute(
                    "INSERT INTO menus (name, route, icon, sort_order, enabled) VALUES (?1, ?2, ?3, ?4, 1)",
                    params![name, route, icon, sort_order],
                )?;
            }
        }

        let mysql_count: i64 = self.conn.query_row(
            "SELECT COUNT(*) FROM mysql_config",
            [],
            |row| row.get(0),
        )?;

        if mysql_count == 0 {
            self.conn.execute(
                "INSERT INTO mysql_config (id, host, port, user, password, database, enabled) VALUES (1, 'localhost', 3306, '', '', '', 0)",
                [],
            )?;
        }

        Ok(())
    }
}
