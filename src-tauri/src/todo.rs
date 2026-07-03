use serde::{Deserialize, Serialize};
use rusqlite::{params, Result};
use crate::AppState;
use tauri::State;

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct Todo {
    pub id: i64,
    pub title: String,
    pub description: Option<String>,
    pub completed: bool,
    pub due_date: Option<String>,
    pub created_at: String,
    pub updated_at: String,
}

#[derive(Debug, Deserialize)]
pub struct CreateTodoPayload {
    pub title: String,
    pub description: Option<String>,
    pub due_date: Option<String>,
}

#[derive(Debug, Deserialize)]
pub struct UpdateTodoPayload {
    pub id: i64,
    pub title: Option<String>,
    pub description: Option<String>,
    pub completed: Option<bool>,
    pub due_date: Option<String>,
}

#[tauri::command]
pub fn get_todos(state: State<AppState>, filter: Option<String>) -> Result<Vec<Todo>, String> {
    let db = state.db.lock().map_err(|e| e.to_string())?;
    
    let query = match filter.as_deref() {
        Some("today") => {
            "SELECT id, title, description, completed, due_date, created_at, updated_at 
             FROM todos 
             WHERE DATE(due_date) = DATE('now', 'localtime') OR due_date IS NULL
             ORDER BY completed ASC, created_at DESC"
        }
        Some("tomorrow") => {
            "SELECT id, title, description, completed, due_date, created_at, updated_at 
             FROM todos 
             WHERE DATE(due_date) = DATE('now', 'localtime', '+1 day')
             ORDER BY completed ASC, created_at DESC"
        }
        _ => {
            "SELECT id, title, description, completed, due_date, created_at, updated_at 
             FROM todos 
             ORDER BY completed ASC, created_at DESC"
        }
    };
    
    let mut stmt = db.conn.prepare(query).map_err(|e| e.to_string())?;
    
    let todos = stmt.query_map([], |row| {
        Ok(Todo {
            id: row.get(0)?,
            title: row.get(1)?,
            description: row.get(2)?,
            completed: row.get::<_, i32>(3)? == 1,
            due_date: row.get(4)?,
            created_at: row.get(5)?,
            updated_at: row.get(6)?,
        })
    })
    .map_err(|e| e.to_string())?
    .collect::<Result<Vec<_>, _>>()
    .map_err(|e| e.to_string())?;
    
    Ok(todos)
}

#[tauri::command]
pub fn create_todo(state: State<AppState>, payload: CreateTodoPayload) -> Result<Todo, String> {
    let db = state.db.lock().map_err(|e| e.to_string())?;
    
    db.conn.execute(
        "INSERT INTO todos (title, description, due_date, completed) VALUES (?1, ?2, ?3, 0)",
        params![payload.title, payload.description, payload.due_date],
    )
    .map_err(|e| e.to_string())?;
    
    let id = db.conn.last_insert_rowid();
    
    let todo = db.conn.query_row(
        "SELECT id, title, description, completed, due_date, created_at, updated_at FROM todos WHERE id = ?1",
        params![id],
        |row| {
            Ok(Todo {
                id: row.get(0)?,
                title: row.get(1)?,
                description: row.get(2)?,
                completed: row.get::<_, i32>(3)? == 1,
                due_date: row.get(4)?,
                created_at: row.get(5)?,
                updated_at: row.get(6)?,
            })
        },
    )
    .map_err(|e| e.to_string())?;
    
    Ok(todo)
}

#[tauri::command]
pub fn update_todo(state: State<AppState>, payload: UpdateTodoPayload) -> Result<Todo, String> {
    let db = state.db.lock().map_err(|e| e.to_string())?;
    
    if let Some(title) = &payload.title {
        db.conn.execute(
            "UPDATE todos SET title = ?1, updated_at = CURRENT_TIMESTAMP WHERE id = ?2",
            params![title, payload.id],
        )
        .map_err(|e| e.to_string())?;
    }
    
    if payload.description.is_some() {
        db.conn.execute(
            "UPDATE todos SET description = ?1, updated_at = CURRENT_TIMESTAMP WHERE id = ?2",
            params![payload.description, payload.id],
        )
        .map_err(|e| e.to_string())?;
    }
    
    if let Some(completed) = payload.completed {
        db.conn.execute(
            "UPDATE todos SET completed = ?1, updated_at = CURRENT_TIMESTAMP WHERE id = ?2",
            params![if completed { 1 } else { 0 }, payload.id],
        )
        .map_err(|e| e.to_string())?;
    }
    
    if payload.due_date.is_some() {
        db.conn.execute(
            "UPDATE todos SET due_date = ?1, updated_at = CURRENT_TIMESTAMP WHERE id = ?2",
            params![payload.due_date, payload.id],
        )
        .map_err(|e| e.to_string())?;
    }
    
    let todo = db.conn.query_row(
        "SELECT id, title, description, completed, due_date, created_at, updated_at FROM todos WHERE id = ?1",
        params![payload.id],
        |row| {
            Ok(Todo {
                id: row.get(0)?,
                title: row.get(1)?,
                description: row.get(2)?,
                completed: row.get::<_, i32>(3)? == 1,
                due_date: row.get(4)?,
                created_at: row.get(5)?,
                updated_at: row.get(6)?,
            })
        },
    )
    .map_err(|e| e.to_string())?;
    
    Ok(todo)
}

#[tauri::command]
pub fn delete_todo(state: State<AppState>, id: i64) -> Result<(), String> {
    let db = state.db.lock().map_err(|e| e.to_string())?;
    
    db.conn.execute(
        "DELETE FROM todos WHERE id = ?1",
        params![id],
    )
    .map_err(|e| e.to_string())?;
    
    Ok(())
}

#[tauri::command]
pub fn toggle_todo(state: State<AppState>, id: i64, completed: bool) -> Result<Todo, String> {
    let db = state.db.lock().map_err(|e| e.to_string())?;
    
    db.conn.execute(
        "UPDATE todos SET completed = ?1, updated_at = CURRENT_TIMESTAMP WHERE id = ?2",
        params![if completed { 1 } else { 0 }, id],
    )
    .map_err(|e| e.to_string())?;
    
    let todo = db.conn.query_row(
        "SELECT id, title, description, completed, due_date, created_at, updated_at FROM todos WHERE id = ?1",
        params![id],
        |row| {
            Ok(Todo {
                id: row.get(0)?,
                title: row.get(1)?,
                description: row.get(2)?,
                completed: row.get::<_, i32>(3)? == 1,
                due_date: row.get(4)?,
                created_at: row.get(5)?,
                updated_at: row.get(6)?,
            })
        },
    )
    .map_err(|e| e.to_string())?;
    
    Ok(todo)
}
