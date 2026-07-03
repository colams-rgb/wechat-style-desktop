use serde::{Deserialize, Serialize};
use rusqlite::{params, Result};
use crate::AppState;
use tauri::State;

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct Menu {
    pub id: i64,
    pub name: String,
    pub route: String,
    pub icon: String,
    pub sort_order: i32,
    pub enabled: bool,
    pub created_at: String,
    pub updated_at: String,
}

#[derive(Debug, Deserialize)]
pub struct CreateMenuPayload {
    pub name: String,
    pub route: String,
    pub icon: String,
    pub sort_order: Option<i32>,
}

#[derive(Debug, Deserialize)]
pub struct UpdateMenuPayload {
    pub id: i64,
    pub name: Option<String>,
    pub route: Option<String>,
    pub icon: Option<String>,
    pub sort_order: Option<i32>,
    pub enabled: Option<bool>,
}

#[derive(Debug, Deserialize)]
pub struct ReorderMenuItem {
    pub id: i64,
    pub sort_order: i32,
}

#[tauri::command]
pub fn get_menus(state: State<AppState>) -> Result<Vec<Menu>, String> {
    let db = state.db.lock().map_err(|e| e.to_string())?;
    let mut stmt = db.conn
        .prepare("SELECT id, name, route, icon, sort_order, enabled, created_at, updated_at FROM menus ORDER BY sort_order ASC, id ASC")
        .map_err(|e| e.to_string())?;
    
    let menus = stmt.query_map([], |row| {
        Ok(Menu {
            id: row.get(0)?,
            name: row.get(1)?,
            route: row.get(2)?,
            icon: row.get(3)?,
            sort_order: row.get(4)?,
            enabled: row.get::<_, i32>(5)? == 1,
            created_at: row.get(6)?,
            updated_at: row.get(7)?,
        })
    })
    .map_err(|e| e.to_string())?
    .collect::<Result<Vec<_>, _>>()
    .map_err(|e| e.to_string())?;
    
    Ok(menus)
}

#[tauri::command]
pub fn create_menu(state: State<AppState>, payload: CreateMenuPayload) -> Result<Menu, String> {
    let db = state.db.lock().map_err(|e| e.to_string())?;
    
    let sort_order = payload.sort_order.unwrap_or(0);
    
    db.conn.execute(
        "INSERT INTO menus (name, route, icon, sort_order, enabled) VALUES (?1, ?2, ?3, ?4, 1)",
        params![payload.name, payload.route, payload.icon, sort_order],
    )
    .map_err(|e| e.to_string())?;
    
    let id = db.conn.last_insert_rowid();
    
    let menu = db.conn.query_row(
        "SELECT id, name, route, icon, sort_order, enabled, created_at, updated_at FROM menus WHERE id = ?1",
        params![id],
        |row| {
            Ok(Menu {
                id: row.get(0)?,
                name: row.get(1)?,
                route: row.get(2)?,
                icon: row.get(3)?,
                sort_order: row.get(4)?,
                enabled: row.get::<_, i32>(5)? == 1,
                created_at: row.get(6)?,
                updated_at: row.get(7)?,
            })
        },
    )
    .map_err(|e| e.to_string())?;
    
    Ok(menu)
}

#[tauri::command]
pub fn update_menu(state: State<AppState>, payload: UpdateMenuPayload) -> Result<Menu, String> {
    let db = state.db.lock().map_err(|e| e.to_string())?;
    
    if let Some(name) = &payload.name {
        db.conn.execute(
            "UPDATE menus SET name = ?1, updated_at = CURRENT_TIMESTAMP WHERE id = ?2",
            params![name, payload.id],
        )
        .map_err(|e| e.to_string())?;
    }
    
    if let Some(route) = &payload.route {
        db.conn.execute(
            "UPDATE menus SET route = ?1, updated_at = CURRENT_TIMESTAMP WHERE id = ?2",
            params![route, payload.id],
        )
        .map_err(|e| e.to_string())?;
    }
    
    if let Some(icon) = &payload.icon {
        db.conn.execute(
            "UPDATE menus SET icon = ?1, updated_at = CURRENT_TIMESTAMP WHERE id = ?2",
            params![icon, payload.id],
        )
        .map_err(|e| e.to_string())?;
    }
    
    if let Some(sort_order) = payload.sort_order {
        db.conn.execute(
            "UPDATE menus SET sort_order = ?1, updated_at = CURRENT_TIMESTAMP WHERE id = ?2",
            params![sort_order, payload.id],
        )
        .map_err(|e| e.to_string())?;
    }
    
    if let Some(enabled) = payload.enabled {
        db.conn.execute(
            "UPDATE menus SET enabled = ?1, updated_at = CURRENT_TIMESTAMP WHERE id = ?2",
            params![if enabled { 1 } else { 0 }, payload.id],
        )
        .map_err(|e| e.to_string())?;
    }
    
    let menu = db.conn.query_row(
        "SELECT id, name, route, icon, sort_order, enabled, created_at, updated_at FROM menus WHERE id = ?1",
        params![payload.id],
        |row| {
            Ok(Menu {
                id: row.get(0)?,
                name: row.get(1)?,
                route: row.get(2)?,
                icon: row.get(3)?,
                sort_order: row.get(4)?,
                enabled: row.get::<_, i32>(5)? == 1,
                created_at: row.get(6)?,
                updated_at: row.get(7)?,
            })
        },
    )
    .map_err(|e| e.to_string())?;
    
    Ok(menu)
}

#[tauri::command]
pub fn delete_menu(state: State<AppState>, id: i64) -> Result<(), String> {
    let db = state.db.lock().map_err(|e| e.to_string())?;
    
    db.conn.execute(
        "DELETE FROM menus WHERE id = ?1",
        params![id],
    )
    .map_err(|e| e.to_string())?;
    
    Ok(())
}

#[tauri::command]
pub fn reorder_menus(state: State<AppState>, items: Vec<ReorderMenuItem>) -> Result<(), String> {
    let db = state.db.lock().map_err(|e| e.to_string())?;
    
    for item in items {
        db.conn.execute(
            "UPDATE menus SET sort_order = ?1, updated_at = CURRENT_TIMESTAMP WHERE id = ?2",
            params![item.sort_order, item.id],
        )
        .map_err(|e| e.to_string())?;
    }
    
    Ok(())
}

#[tauri::command]
pub fn toggle_menu(state: State<AppState>, id: i64, enabled: bool) -> Result<(), String> {
    let db = state.db.lock().map_err(|e| e.to_string())?;
    
    db.conn.execute(
        "UPDATE menus SET enabled = ?1, updated_at = CURRENT_TIMESTAMP WHERE id = ?2",
        params![if enabled { 1 } else { 0 }, id],
    )
    .map_err(|e| e.to_string())?;
    
    Ok(())
}
