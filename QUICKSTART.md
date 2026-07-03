# 快速启动指南 (Quick Start)

> 下载本项目后，请按照以下步骤操作。

---

## 一、环境准备（首次必读）

本项目是 **Tauri 2.0** 桌面应用，除了 Node.js，还需要安装 **Rust** 环境。

### 1. 安装 Node.js（>= 18）

下载地址：https://nodejs.org/

验证安装：
```bash
node -v
npm -v
```

### 2. 安装 Rust

#### macOS / Linux
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

#### Windows
访问 https://rustup.rs/ 下载 `rustup-init.exe` 并运行。

> Windows 还需要安装 **Visual Studio Build Tools**，安装时勾选 "Desktop development with C++"。

验证安装：
```bash
rustc --version
cargo --version
```

### 3. macOS 额外依赖
```bash
xcode-select --install
```

---

## 二、安装依赖

进入项目根目录，执行：

```bash
npm install
```

> 如果你使用 pnpm：`pnpm install`
> 如果你使用 yarn：`yarn`

---

## 三、启动项目

### ⚠️ 重要区别

| 命令 | 作用 | 是否有桌面窗口 |
|------|------|:---:|
| `npm run dev` | 仅启动前端 Vite 开发服务器（浏览器预览） | ❌ 没有 |
| `npm run tauri:dev` | **启动完整的桌面应用**（前端 + Rust 窗口） | ✅ 有 |

### 启动桌面应用（推荐）

```bash
npm run tauri:dev
```

首次运行会自动编译 Rust 代码，可能需要 **3-10 分钟**（取决于网络和机器性能），之后会弹出一个桌面窗口。后续启动会快很多。

### 仅启动前端（调试 UI 时用）

```bash
npm run dev
```

然后浏览器访问 `http://localhost:1420`。

> 注意：仅启动前端时，Tauri 的 Rust 后端命令（如数据库操作）无法调用。

---

## 四、打包发布

### 打包命令

```bash
npm run tauri:build
```

执行后会自动编译并生成对应平台的安装包。

### 打包产物位置

打包完成后，文件位于 `src-tauri/target/release/bundle/` 目录下：

#### macOS
```
src-tauri/target/release/bundle/
├── dmg/      → WeChat Style Desktop_0.1.0_x64.dmg    (安装包)
└── macos/    → WeChat Style Desktop.app              (应用)
```

#### Windows
```
src-tauri/target/release/bundle/
└── msi/      → WeChat Style Desktop_0.1.0_x64_en-US.msi  (安装包)

src-tauri/target/release/
└── wechat-style-desktop.exe   (可执行文件)
```

### 交叉编译说明

Tauri **不支持跨平台交叉编译**，即：
- 在 macOS 上只能打包 macOS 版本
- 在 Windows 上只能打包 Windows 版本

如需同时发布双端版本，建议使用 GitHub Actions CI 自动构建。

---

## 五、常用命令速查表

```bash
# 安装依赖
npm install

# 开发模式（桌面应用，推荐）
npm run tauri:dev

# 开发模式（仅前端，浏览器预览）
npm run dev

# 构建前端产物
npm run build

# 打包桌面应用安装包
npm run tauri:build

# 清理构建缓存（遇到编译奇怪问题时用）
cd src-tauri && cargo clean && cd ..
```

---

## 六、常见问题

### Q1: 启动报错 "command not found: cargo"

Rust 没有安装或环境变量未生效。重新安装 Rust，或重启终端后再试：
```bash
source "$HOME/.cargo/env"
```

### Q2: `npm run dev` 能跑，但 `npm run tauri:dev` 报错？

通常是 Rust 编译错误。检查：
1. Rust 是否正确安装：`rustc --version`
2. 进入 `src-tauri` 目录手动编译查看详细报错：`cargo build`

### Q3: Windows 下编译报错 "link.exe not found"

缺少 C++ 编译工具链。安装 **Visual Studio Build Tools**，勾选 "Desktop development with C++"。

### Q4: 首次启动特别慢？

首次编译需要下载 Rust 依赖并编译，这是正常的。国内网络可配置加速镜像：
```bash
# 在 ~/.cargo/config.toml 中添加国内镜像源
[source.crates-io]
replace-with = 'ustc'

[source.ustc]
registry = "https://mirrors.ustc.edu.cn/crates.io-index"
```

### Q5: macOS 上窗口一直白屏？

可能是前端端口被占用。确保 1420 端口没被其他程序占用，或修改 `vite.config.ts` 中的端口并同步更新 `tauri.conf.json` 的 `devUrl`。
