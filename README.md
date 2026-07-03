# WeChat Style Desktop

一个仿微信桌面版的高质量跨平台桌面应用，基于 Tauri 2.0 + React + TypeScript 构建。

---

## 目录

- [项目简介](#项目简介)
- [技术栈](#技术栈)
- [项目结构](#项目结构)
- [快速开始](#快速开始)
- [核心功能](#核心功能)
- [新手教程：新增一个菜单功能](#新手教程新增一个菜单功能)
- [打包发布](#打包发布)
- [常见问题](#常见问题)

---

## 项目简介

本项目是一个仿微信桌面版 UI 的跨平台桌面应用模板，深度整合 Tauri 2.0 的本地能力，提供侧边栏导航、多主题支持、动态菜单管理、聊天界面、每日待办等完整功能模块。

**主要特性：**
- 仿微信经典三栏布局（侧边栏 + 列表栏 + 内容区）
- Light/Dark 双主题，支持跟随系统
- 动态菜单管理，支持 CRUD、排序、显隐控制
- SQLite 本地持久化存储
- MySQL 远程连接能力预留
- 完整的开发者新手指南

---

## 技术栈

### 前端 (Frontend)
- **React 18** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **Tailwind CSS** - 原子化 CSS
- **Zustand** - 状态管理
- **Lucide React** - 图标库
- **Shadcn UI 风格** - 组件设计参考

### 后端/核心 (Backend/Core)
- **Tauri 2.0** - 桌面应用框架
- **Rust** - 系统级编程语言
- **rusqlite** - SQLite 数据库

### 数据库
- **SQLite** - 本地持久化（默认启用）
- **MySQL** - 远程连接能力（预留接口与配置）

---

## 项目结构

```
wechat-style-desktop/
├── src/                          # 前端源码 (React + TypeScript)
│   ├── api/                      # Tauri API 调用层
│   │   └── index.ts              # 封装所有 invoke 调用
│   ├── components/               # 公共组件
│   │   └── layout/               # 布局组件
│   │       ├── MainLayout.tsx    # 主布局
│   │       └── Sidebar.tsx       # 侧边栏导航
│   ├── lib/                      # 工具函数
│   │   ├── utils.ts              # cn() 等通用工具
│   │   └── icons.ts              # 图标映射
│   ├── pages/                    # 页面组件
│   │   ├── chat/                 # 聊天子组件
│   │   │   ├── ContactList.tsx   # 联系人列表
│   │   │   └── ChatArea.tsx      # 聊天区域
│   │   ├── ChatView.tsx          # 聊天页面
│   │   ├── TodoView.tsx          # 每日待办页面
│   │   ├── MenuManagement.tsx    # 菜单管理页面
│   │   └── Settings.tsx          # 系统设置页面
│   ├── store/                    # Zustand 状态管理
│   │   ├── app.ts                # 全局状态（主题、菜单等）
│   │   └── chat.ts               # 聊天状态（Mock 数据）
│   ├── types/                    # TypeScript 类型定义
│   │   └── index.ts
│   ├── App.tsx                   # 应用入口组件
│   ├── main.tsx                  # React 入口
│   ├── index.css                 # 全局样式 + Tailwind
│   └── vite-env.d.ts             # Vite 类型声明
│
├── src-tauri/                    # Tauri Rust 后端
│   ├── src/
│   │   ├── main.rs               # Tauri 主入口
│   │   ├── db.rs                 # SQLite 数据库模块
│   │   ├── menu.rs               # 菜单管理命令
│   │   ├── todo.rs               # 待办事项命令
│   │   └── mysql_config.rs       # MySQL 配置命令
│   ├── capabilities/             # Tauri 2.0 权限配置
│   │   └── main.json             # 主窗口权限
│   ├── Cargo.toml                # Rust 依赖配置
│   ├── build.rs                  # 构建脚本
│   └── tauri.conf.json           # Tauri 配置文件
│
├── index.html                    # HTML 入口
├── package.json                  # 前端依赖
├── vite.config.ts                # Vite 配置
├── tailwind.config.js            # Tailwind 配置
├── postcss.config.js             # PostCSS 配置
├── tsconfig.json                 # TypeScript 配置
└── README.md                     # 项目文档
```

---

## 快速开始

### 环境要求

在开始之前，请确保你的系统已安装以下工具：

#### 通用
- **Node.js** >= 18.0.0
- **npm** 或 **pnpm** / **yarn**
- **Rust** >= 1.70.0（通过 rustup 安装）

#### macOS
- Xcode Command Line Tools: `xcode-select --install`

#### Windows
- Microsoft Visual Studio Build Tools（需包含 "Desktop development with C++" 工作负载）
- WebView2（Windows 11 已内置，Win10 可能需要手动安装）

### 安装步骤

#### 1. 安装 Rust

```bash
# macOS / Linux
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Windows
# 访问 https://rustup.rs/ 下载并运行 rustup-init.exe
```

#### 2. 安装前端依赖

```bash
# 使用 npm
npm install

# 或使用 pnpm（推荐）
pnpm install

# 或使用 yarn
yarn
```

### 开发模式

```bash
# 启动开发服务器（同时启动前端和 Tauri 窗口）
npm run tauri:dev

# 或分别启动
# 终端 1: 启动前端开发服务器
npm run dev
# 终端 2: 启动 Tauri 窗口
npm run tauri dev
```

首次启动会下载 Rust 依赖并编译，可能需要几分钟时间。后续启动会快很多。

---

## 核心功能

### 1. 基础布局与多主题

- 仿微信经典三栏布局：侧边栏导航 + 列表/内容区
- 支持浅色（Light）、深色（Dark）、跟随系统（System）三种模式
- 完美适配 macOS 和 Windows 窗口风格

**相关文件：**
- [MainLayout.tsx](src/components/layout/MainLayout.tsx) - 主布局组件
- [Sidebar.tsx](src/components/layout/Sidebar.tsx) - 侧边栏导航
- [app.ts](src/store/app.ts) - 主题状态管理
- [tailwind.config.js](tailwind.config.js) - Tailwind 主题配置

### 2. 动态菜单管理

- 默认包含四个菜单：聊天、每日待办、菜单管理、系统设置
- 支持新增、修改、删除菜单
- 支持调整菜单顺序、显示/隐藏菜单
- 菜单配置存储在本地 SQLite 中

**相关文件：**
- [menu.rs](src-tauri/src/menu.rs) - Rust 端菜单 CRUD
- [MenuManagement.tsx](src/pages/MenuManagement.tsx) - 菜单管理界面

### 3. 聊天界面 (Mock)

- 仿微信聊天 UI：左侧联系人列表 + 右侧对话框
- 支持消息气泡区分（自己/对方）、头像展示
- 输入文本后按 Enter 发送
- 1 秒后自动 Mock 回复随机消息

**相关文件：**
- [ChatView.tsx](src/pages/ChatView.tsx) - 聊天主页面
- [chat.ts](src/store/chat.ts) - 聊天状态与 Mock 数据

### 4. 每日待办 (Todo List)

- 高效的列表式 Todo 模块
- 支持添加、完成/取消完成、删除待办
- 支持按日期筛选：今天 / 明天 / 全部
- 数据持久化存储在本地 SQLite

**相关文件：**
- [todo.rs](src-tauri/src/todo.rs) - Rust 端 Todo CRUD
- [TodoView.tsx](src/pages/TodoView.tsx) - 待办页面

### 5. MySQL 远程连接

- 在系统设置中配置 MySQL 连接信息
- 支持测试连接可用性
- Rust 端预留完整的配置结构体与接口

**相关文件：**
- [mysql_config.rs](src-tauri/src/mysql_config.rs) - MySQL 配置模块
- [Settings.tsx](src/pages/Settings.tsx) - 系统设置页面

---

## 新手教程：新增一个菜单功能

本教程将以 **「每日待办 (Todo)」** 功能为例，从零开始完整演示如何在现有项目上新增一个菜单并实现具体功能。

> 注：项目中已包含 Todo 功能，本教程讲解其实现思路，你可以照着这个流程添加自己的新功能。

### 完整链路概览

```
数据库表设计 → Rust 后端命令 → 前端 API 封装 → 前端 Store(可选) 
→ 前端页面组件 → 注册菜单 → 路由渲染
```

---

### 第一步：数据库设计（Rust 端）

所有数据持久化都通过 SQLite 实现。首先需要在 `db.rs` 中创建对应的数据表。

**文件：** [src-tauri/src/db.rs](src-tauri/src/db.rs)

在 `init_tables` 方法中添加建表语句：

```rust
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
```

**说明：**
- 使用 `INTEGER PRIMARY KEY AUTOINCREMENT` 创建自增主键
- 布尔值用 `INTEGER` 存储（0 = false, 1 = true）
- 时间戳使用 `TEXT` 类型，默认值 `CURRENT_TIMESTAMP`

---

### 第二步：Rust 后端命令实现

为每个功能模块创建独立的 `.rs` 文件，编写 Tauri Command。

**文件：** [src-tauri/src/todo.rs](src-tauri/src/todo.rs)

#### 2.1 定义数据结构

```rust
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
```

#### 2.2 编写查询命令

```rust
#[tauri::command]
pub fn get_todos(state: State<AppState>, filter: Option<String>) -> Result<Vec<Todo>, String> {
    let db = state.db.lock().map_err(|e| e.to_string())?;
    
    let query = match filter.as_deref() {
        Some("today") => "SELECT ... WHERE DATE(due_date) = DATE('now', 'localtime')",
        Some("tomorrow") => "SELECT ... WHERE DATE(due_date) = DATE('now', 'localtime', '+1 day')",
        _ => "SELECT ... ORDER BY completed ASC, created_at DESC",
    };
    
    let mut stmt = db.conn.prepare(query).map_err(|e| e.to_string())?;
    
    let todos = stmt.query_map([], |row| {
        Ok(Todo {
            id: row.get(0)?,
            title: row.get(1)?,
            // ... 其他字段映射
            completed: row.get::<_, i32>(3)? == 1,  // INTEGER -> bool
        })
    })
    .map_err(|e| e.to_string())?
    .collect::<Result<Vec<_>, _>>()
    .map_err(|e| e.to_string())?;
    
    Ok(todos)
}
```

**关键点：**
- 使用 `#[tauri::command]` 宏标记可被前端调用的函数
- 通过 `State<AppState>` 获取共享状态（数据库连接）
- 错误统一转换为 `String` 返回给前端
- 布尔值在数据库中是 `INTEGER`，读取时需手动转换

#### 2.3 编写创建命令

```rust
#[tauri::command]
pub fn create_todo(state: State<AppState>, payload: CreateTodoPayload) -> Result<Todo, String> {
    let db = state.db.lock().map_err(|e| e.to_string())?;
    
    db.conn.execute(
        "INSERT INTO todos (title, description, due_date, completed) VALUES (?1, ?2, ?3, 0)",
        params![payload.title, payload.description, payload.due_date],
    )
    .map_err(|e| e.to_string())?;
    
    let id = db.conn.last_insert_rowid();
    
    // 查询并返回新创建的记录
    let todo = db.conn.query_row(
        "SELECT ... FROM todos WHERE id = ?1",
        params![id],
        |row| { /* ... 映射字段 */ },
    )
    .map_err(|e| e.to_string())?;
    
    Ok(todo)
}
```

#### 2.4 在 main.rs 中注册命令

**文件：** [src-tauri/src/main.rs](src-tauri/src/main.rs)

```rust
mod todo;  // 声明模块

use db::Database;
use std::sync::Mutex;

pub struct AppState {
    pub db: Mutex<Database>,
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            let db = Database::new(app.handle())?;
            app.manage(AppState {
                db: Mutex::new(db),
            });
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            // ... 其他命令
            todo::get_todos,       // ← 添加新命令
            todo::create_todo,
            todo::update_todo,
            todo::delete_todo,
            todo::toggle_todo,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
```

**重要提醒：**
- 数据库连接必须在 `setup` 阶段通过 `app.manage()` 注入到 State 中
- 所有 command 都需要在 `invoke_handler` 里注册
- 不要忘记在文件顶部声明模块（`mod todo;`）

---

### 第三步：前端 API 封装

在前端统一封装所有 Tauri invoke 调用，便于维护和错误处理。

**文件：** [src/api/index.ts](src/api/index.ts)

```typescript
import { invoke } from '@tauri-apps/api/core';
import type { Todo } from '@/types';

async function safeInvoke<T>(cmd: string, args?: Record<string, unknown>): Promise<T> {
  try {
    return await invoke<T>(cmd, args);
  } catch (error) {
    console.error(`Invoke error [${cmd}]:`, error);
    throw error;
  }
}

export const todoApi = {
  getTodos: (filter?: string) => safeInvoke<Todo[]>('get_todos', { filter }),
  createTodo: (data: { title: string; description?: string; due_date?: string }) =>
    safeInvoke<Todo>('create_todo', { payload: data }),
  updateTodo: (data: { id: number; title?: string; completed?: boolean }) =>
    safeInvoke<Todo>('update_todo', { payload: data }),
  deleteTodo: (id: number) => safeInvoke<void>('delete_todo', { id }),
  toggleTodo: (id: number, completed: boolean) =>
    safeInvoke<Todo>('toggle_todo', { id, completed }),
};
```

**命名约定：**
- Rust 端命令使用 `snake_case`（Rust 惯例）
- 前端调用时函数名使用 `camelCase`（JS/TS 惯例）
- 参数名与 Rust 结构体字段保持一致

---

### 第四步：类型定义

**文件：** [src/types/index.ts](src/types/index.ts)

```typescript
export interface Todo {
  id: number;
  title: string;
  description?: string | null;
  completed: boolean;
  due_date?: string | null;
  created_at: string;
  updated_at: string;
}

export type TodoFilter = 'all' | 'today' | 'tomorrow';
```

**注意：**
- Rust 的 `Option<String>` 对应 TS 的 `string | null | undefined`
- 日期时间统一用 `string` 类型（ISO 格式）

---

### 第五步：创建页面组件

**文件：** [src/pages/TodoView.tsx](src/pages/TodoView.tsx)

```tsx
import { useState, useEffect } from 'react';
import { Plus, Trash2, CheckSquare, Square } from 'lucide-react';
import { todoApi } from '@/api';
import type { Todo, TodoFilter } from '@/types';
import { cn } from '@/lib/utils';

export default function TodoView() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<TodoFilter>('all');
  const [newTitle, setNewTitle] = useState('');

  const loadTodos = async () => {
    try {
      const data = await todoApi.getTodos(filter);
      setTodos(data);
    } catch (error) {
      console.error('Failed to load todos:', error);
    }
  };

  useEffect(() => {
    loadTodos();
  }, [filter]);

  const handleAddTodo = async () => {
    if (!newTitle.trim()) return;
    try {
      const todo = await todoApi.createTodo({ title: newTitle.trim() });
      setTodos([todo, ...todos]);
      setNewTitle('');
    } catch (error) {
      console.error('Failed to create todo:', error);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-gray-900">
      {/* 头部 */}
      <div className="h-14 flex items-center px-6 border-b border-wechat-border dark:border-wechat-borderDark">
        <h1 className="text-lg font-semibold">每日待办</h1>
      </div>
      
      {/* 内容区 */}
      <div className="p-6">
        {/* 添加输入框 */}
        <button onClick={handleAddTodo}>添加</button>
        
        {/* Todo 列表 */}
        {todos.map((todo) => (
          <div key={todo.id}>{todo.title}</div>
        ))}
      </div>
    </div>
  );
}
```

---

### 第六步：注册菜单

菜单数据存储在 SQLite 中，但在 `db.rs` 的初始化代码中需要插入默认菜单。

**文件：** [src-tauri/src/db.rs](src-tauri/src/db.rs)

```rust
// 在 init_tables 中，检查菜单表是否为空
let menu_count: i64 = self.conn.query_row(
    "SELECT COUNT(*) FROM menus",
    [],
    |row| row.get(0),
)?;

if menu_count == 0 {
    let default_menus = vec![
        ("聊天", "chat", "MessageCircle", 1),
        ("每日待办", "todo", "CheckSquare", 2),   // ← 新增的菜单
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
```

**菜单字段说明：**
- `name`: 菜单显示名称
- `route`: 路由标识（前端用来判断渲染哪个页面）
- `icon`: 图标名称（需在 `src/lib/icons.ts` 中有对应映射）
- `sort_order`: 排序号
- `enabled`: 是否启用

---

### 第七步：前端路由渲染

在主布局组件中，根据 `activeMenu` 状态渲染对应的页面组件。

**文件：** [src/components/layout/MainLayout.tsx](src/components/layout/MainLayout.tsx)

```tsx
import ChatView from '@/pages/ChatView';
import TodoView from '@/pages/TodoView';           // ← 导入
import MenuManagement from '@/pages/MenuManagement';
import Settings from '@/pages/Settings';

export default function MainLayout() {
  const { activeMenu, menus } = useAppStore();

  const renderContent = () => {
    switch (activeMenu) {
      case 'chat':
        return <ChatView />;
      case 'todo':                    // ← 添加 case
        return <TodoView />;
      case 'menu-management':
        return <MenuManagement />;
      case 'settings':
        return <Settings />;
      default:
        return <ChatView />;
    }
  };

  return (
    <div className="flex h-full w-full">
      <Sidebar menus={menus.filter(m => m.enabled)} />
      <div className="flex-1 flex flex-col overflow-hidden">
        {renderContent()}
      </div>
    </div>
  );
}
```

---

### 恭喜！你已经完成了一个新功能模块

完整的链路回顾：

1. ✅ 数据库表设计（`db.rs` 建表）
2. ✅ Rust 后端命令（`todo.rs` 中实现 CRUD）
3. ✅ 注册命令（`main.rs` 的 `invoke_handler`）
4. ✅ 前端 API 封装（`src/api/index.ts`）
5. ✅ 类型定义（`src/types/index.ts`）
6. ✅ 页面组件（`src/pages/TodoView.tsx`）
7. ✅ 注册菜单（`db.rs` 默认菜单 + `MainLayout.tsx` 路由渲染）

现在你可以按照这个模式，添加任意多的新功能模块了！

---

## 打包发布

### macOS 打包

```bash
npm run tauri:build
```

打包完成后，可执行文件位于：
```
src-tauri/target/release/bundle/dmg/WeChat Style Desktop_0.1.0_x64.dmg
src-tauri/target/release/bundle/macos/WeChat Style Desktop.app
```

### Windows 打包

```bash
npm run tauri:build
```

打包完成后，可执行文件位于：
```
src-tauri/target/release/bundle/msi/WeChat Style Desktop_0.1.0_x64_en-US.msi
src-tauri/target/release/wechat-style-desktop.exe
```

### 交叉编译说明

Tauri 不支持跨平台交叉编译（在 macOS 上编译 Windows 版本等）。你需要：
- 在 macOS 上编译 macOS 版本
- 在 Windows 上编译 Windows 版本
- 可使用 CI/CD（如 GitHub Actions）实现多平台自动构建

---

## Tauri 2.0 配置说明

### tauri.conf.json 核心配置

**文件：** [src-tauri/tauri.conf.json](src-tauri/tauri.conf.json)

```json
{
  "$schema": "https://schema.tauri.app/config/2.0",
  "productName": "WeChat Style Desktop",
  "version": "0.1.0",
  "identifier": "com.wechatstyle.desktop",
  "build": {
    "beforeDevCommand": "npm run dev",
    "devUrl": "http://localhost:1420",
    "beforeBuildCommand": "npm run build",
    "frontendDist": "../dist"
  },
  "app": {
    "windows": [
      {
        "title": "WeChat Style Desktop",
        "width": 1000,
        "height": 680,
        "minWidth": 800,
        "minHeight": 500,
        "resizable": true,
        "decorations": true
      }
    ],
    "security": {
      "csp": null,
      "capabilities": ["main"]
    }
  }
}
```

### 权限配置 (Capabilities)

Tauri 2.0 使用 Capability 系统管理权限，而不是 v1 中的 allowlist。

**文件：** [src-tauri/capabilities/main.json](src-tauri/capabilities/main.json)

```json
{
  "$schema": "../gen/schemas/desktop-schema.json",
  "identifier": "main",
  "description": "Main capability for the app",
  "windows": ["main"],
  "permissions": [
    "core:default",
    "shell:allow-open"
  ]
}
```

添加新权限时，只需在 `permissions` 数组中追加即可。

---

## 常见问题

### Q: 首次启动很慢？

A: 首次运行 `tauri dev` 需要下载并编译 Rust 依赖，这是正常的。后续启动会快很多（增量编译）。

### Q: 前端报错 "Cannot find module '@tauri-apps/api/core'"？

A: 确保安装了正确版本的 Tauri API：
```bash
npm install @tauri-apps/api@^2.0.0
```

### Q: 如何开启无边框窗口并自定义标题栏？

A: 在 `tauri.conf.json` 中将窗口的 `decorations` 设为 `false`，然后在前端实现自定义标题栏（需要处理拖拽、最大化/最小化/关闭按钮）。

### Q: SQLite 数据库文件在哪里？

A:
- **macOS**: `~/Library/Application Support/com.wechatstyle.desktop/app.db`
- **Windows**: `%APPDATA%\com.wechatstyle.desktop\app.db`
- **Linux**: `~/.local/share/com.wechatstyle.desktop/app.db`

### Q: 如何添加更多图标？

A: 在 [src/lib/icons.ts](src/lib/icons.ts) 的 `iconMap` 对象中添加新的图标映射。图标来自 `lucide-react`，你可以在 [Lucide 官网](https://lucide.dev/icons/) 查找所有可用图标。

---

## License

MIT
