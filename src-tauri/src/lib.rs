
use tauri::{AppHandle, Manager, Emitter};
use std::{thread, time::Duration};

use device_query::{DeviceQuery, DeviceState};

// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[tauri::command]
fn set_ignore_cursor_events(window: tauri::Window, ignore: bool) {
    window.set_ignore_cursor_events(ignore).unwrap();
}

// Use to track the mouse location every 20 milliseconds
fn start_hit_test_loop(_app: AppHandle) {
    let window = _app.get_webview_window("main").unwrap();

    thread::spawn(move || {
        let mut was_over = false;

        loop {
            // Obtain cursor position from a suitable crate/platform API.

            let device_state = DeviceState::new();
            let mouse = device_state.get_mouse();

            let cursor_x = mouse.coords.0;
            let cursor_y = mouse.coords.1;
            

            let window_pos = window.outer_position().unwrap();

            let local_x = cursor_x - window_pos.x;
            let local_y = cursor_y - window_pos.y;

            let is_over =
                local_x >= 100 &&
                local_x <= 300 &&
                local_y >= 100 &&
                local_y <= 300;

            if is_over != was_over {
                was_over = is_over;

                if is_over {
                    let _ = window.emit("pet-enter", ());
                    // disable click-through
                    window.set_ignore_cursor_events(false).unwrap();
                    
                } else {
                    let _ = window.emit("pet-leave", ());
                    // enable click-through
                    window.set_ignore_cursor_events(true).unwrap();
                }
            }

             thread::sleep(Duration::from_millis(20));
        }
    });
}
//  end of set_sprite_bounds

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run(){
    tauri::Builder::default()
    .plugin(tauri_plugin_opener::init())
    .invoke_handler(tauri::generate_handler![
        greet,
        set_ignore_cursor_events,
        // set_sprite_bounds
    ])

    .setup(|_app| {
        let app_handle = _app.handle().clone();
        start_hit_test_loop(app_handle);

        Ok(())
    })
       
    .run(tauri::generate_context!())
    .expect("error while running tauri application");
}
