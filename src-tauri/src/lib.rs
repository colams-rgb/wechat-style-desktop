#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod db;
mod menu;
mod todo;
mod mysql_config;

use db::Database;
use std::sync::Mutex;
use tauri::Manager;

pub struct AppState {
    pub db: Mutex<Database>,
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .setup(|app| {
            let db = Database::new(app.handle())?;
            app.manage(AppState {
                db: Mutex::new(db),
            });
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            menu::get_menus,
            menu::create_menu,
            menu::update_menu,
            menu::delete_menu,
            menu::reorder_menus,
            menu::toggle_menu,
            todo::get_todos,
            todo::create_todo,
            todo::update_todo,
            todo::delete_todo,
            todo::toggle_todo,
            mysql_config::get_mysql_config,
            mysql_config::save_mysql_config,
            mysql_config::test_mysql_connection,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}