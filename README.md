# 国际化内容管理工具

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/your-username/your-repo/blob/main/LICENSE)

一个用于处理国际化（i18n）内容的工具，支持将 Excel 表格转换为代码化管理的 JSON 格式，并提供重复 key 检查、单元测试等功能。

## 功能特性

- ✅ **Excel 解析**：将 `.xlsx` 文件解析为结构化的 JSON 数据
- ✅ **代码化管理**：将国际化内容转换为易于维护的代码格式
- ✅ **重复 Key 检查**：防止同一语言中 key 被重复定义
- ✅ **语言完整性检查**：确保每个 key 都有对应的中英文内容
- ✅ **Git 跟踪**：利用 Git 进行变更记录和版本控制
- ✅ **单元测试**：使用 Vitest 保障核心逻辑正确性
- ✅ **TypeScript 支持**：完整的类型定义和类型检查

## 目录结构

```
.
├── i18n/
│   ├── input/              # 输入文件目录
│   │   └── i18n.xlsx       # 原始 Excel 文件
│   ├── output/             # 输出文件目录
│   │   ├── i18n.json       # 生成的 JSON 文件
│   │   └── i18n.xlsx       # 重新生成的 Excel 文件
│   └── src/                # 源代码目录
│       ├── main.ts         # 主程序入口
│       ├── types/          # 类型定义
│       ├── utils/          # 工具函数
│       ├── validators/     # 验证器
│       └── __tests__/      # 单元测试
├── dist/                   # 编译后的代码
└── ...
```

## 安装与设置

### 环境要求

- Node.js (>= 16.x)
- Yarn (推荐使用 Yarn 进行包管理)

### 安装依赖

```bash
yarn install
```

### 编译项目

```bash
yarn build
```

## 使用方法

### 1. 处理 Excel 文件生成 JSON

将 Excel 文件解析为 JSON 格式：

```bash
yarn i18n:build
```

该命令会读取 `i18n/input/i18n.xlsx` 文件，解析后生成 `i18n/output/i18n.json` 文件。

### 2. 从 JSON 生成 Excel 文件

将 JSON 文件重新导出为 Excel 格式：

```bash
yarn i18n:export
```

该命令会读取 `i18n/output/i18n.json` 文件，生成 `i18n/output/i18n.xlsx` 文件。

### 3. 运行单元测试

运行所有单元测试以确保代码质量：

```bash
yarn test
```

### 4. Git 提交检查

项目集成了 Husky，在每次 Git 提交时会自动检查是否存在重复的国际化 key。

## Excel 文件格式

Excel 文件应包含以下列：

| 列名             | 必填 | 说明                                   |
| ---------------- | ---- | -------------------------------------- |
| key              | 是   | 国际化的键                             |
| IContent         | 是   | 国际化的内容（中文或英文）             |
| Language         | 是   | 语言标识，只能是 `zh_CN` 或 `en_US`    |
| Remark           | 否   | 备注信息，一般填写维护人               |
| Last Update Date | 否   | 最后更新日期                           |

示例：

```
key,IContent,Language,Remark,Last Update Date
welcome,欢迎,zh_CN,Developer,2023-01-01
welcome,Welcome,en_US,Developer,2023-01-01
logout,退出登录,zh_CN,Developer,2023-01-01
logout,Logout,en_US,Developer,2023-01-01
```

### 规范要求

1. `Language` 字段的值只能为 `zh_CN`（中文）或 `en_US`（英文）其中之一，不可为空或者其他值
2. 每个 `key` 必须同时存在中文和英文的内容条目，不允许一个 `key` 存在两个中文条目或两个英文条目

## 开发指南

### 项目结构说明

- `i18n/src/main.ts` - 主程序入口文件
- `i18n/src/types/index.ts` - 类型定义文件
- `i18n/src/utils/excelParser.ts` - Excel 解析工具
- `i18n/src/utils/jsonExporter.ts` - JSON 和 Excel 导出工具
- `i18n/src/validators/keyValidator.ts` - 重复 key 和语言完整性验证器
- `i18n/src/__tests__/` - 单元测试文件目录

### 添加新的功能

1. 在相应的目录中创建新的 TypeScript 文件
2. 实现功能逻辑
3. 添加对应的单元测试
4. 运行测试确保功能正常

### 运行测试

```bash
yarn test
```

## 贡献

欢迎提交 Issue 和 Pull Request 来改进这个工具。

## 许可证

本项目采用 MIT 许可证。详情请见 [LICENSE](./LICENSE) 文件。
