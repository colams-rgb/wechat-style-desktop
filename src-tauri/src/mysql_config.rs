use serde::{Deserialize, Serialize};
use rusqlite::{params, Result};
use crate::AppState;
use tauri::State;

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct MySqlConfig {
    pub host: String,
    pub port: i32,
    pub user: String,
    pub password: String,
    pub database: String,
    pub enabled: bool,
}

#[tauri::command]
pub fn get_mysql_config(state: State<AppState>) -> Result<MySqlConfig, String> {
    let db = state.db.lock().map_err(|e| e.to_string())?;
    
    let config = db.conn.query_row(
        "SELECT host, port, user, password, database, enabled FROM mysql_config WHERE id = 1",
        [],
        |row| {
            Ok(MySqlConfig {
                host: row.get(0)?,
                port: row.get(1)?,
                user: row.get(2)?,
                password: row.get(3)?,
                database: row.get(4)?,
                enabled: row.get::<_, i32>(5)? == 1,
            })
        },
    )
    .map_err(|e| e.to_string())?;
    
    Ok(config)
}

#[tauri::command]
pub fn save_mysql_config(state: State<AppState>, config: MySqlConfig) -> Result<MySqlConfig, String> {
    let db = state.db.lock().map_err(|e| e.to_string())?;
    
    db.conn.execute(
        "UPDATE mysql_config SET host = ?1, port = ?2, user = ?3, password = ?4, database = ?5, enabled = ?6 WHERE id = 1",
        params![
            config.host,
            config.port,
            config.user,
            config.password,
            config.database,
            if config.enabled { 1 } else { 0 }
        ],
    )
    .map_err(|e| e.to_string())?;
    
    let saved_config = db.conn.query_row(
        "SELECT host, port, user, password, database, enabled FROM mysql_config WHERE id = 1",
        [],
        |row| {
            Ok(MySqlConfig {
                host: row.get(0)?,
                port: row.get(1)?,
                user: row.get(2)?,
                password: row.get(3)?,
                database: row.get(4)?,
                enabled: row.get::<_, i32>(5)? == 1,
            })
        },
    )
    .map_err(|e| e.to_string())?;
    
    Ok(saved_config)
}

#[tauri::command]
pub async fn test_mysql_connection(config: MySqlConfig) -> Result<bool, String> {
    use std::net::TcpStream;
    use std::time::Duration;
    
    let addr = format!("{}:{}", config.host, config.port);
    
    match tokio::task::spawn_blocking(move || {
        TcpStream::connect_timeout(
            &addr.parse().map_err(|e| format!("Invalid address: {}", e))?,
            Duration::from_secs(5),
        )
        .map(|_| true)
        .map_err(|e| format!("Connection failed: {}", e))
    })
    .await
    {
        Ok(result) => result,
        Err(e) => Err(format!("Task error: {}", e)),
    }
}
