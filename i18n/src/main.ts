// 主程序入口文件
import { parseExcelFile, convertToKeyValuePairs } from "./utils/excelParser.js";
import { exportToJson, exportToExcel } from "./utils/jsonExporter.js";
import {
  hasDuplicateKeys,
  getDuplicateKeys,
  hasDuplicateLanguageEntries,
  getDuplicateLanguageEntries,
  hasMissingLanguageEntries,
  getMissingLanguageEntries,
} from "./validators/keyValidator.js";
import { readFileSync } from "fs";

// 定义输入输出路径
const INPUT_FILE = "./i18n/input/i18n.xlsx";
const JSON_OUTPUT_FILE = "./i18n/output/i18n.json";
const EXCEL_OUTPUT_FILE = "./i18n/output/i18n.xlsx";

/**
 * 主函数 - 处理Excel到JSON的转换
 */
function main() {
  try {
    // 解析Excel文件
    console.log("正在解析Excel文件...");
    const entries = parseExcelFile(INPUT_FILE);

    // 检查重复key
    if (hasDuplicateKeys(entries)) {
      const duplicates = getDuplicateKeys(entries);
      console.error("发现重复的key:", duplicates);
      process.exit(1);
    }

    // 检查重复的语言条目
    if (hasDuplicateLanguageEntries(entries)) {
      const duplicates = getDuplicateLanguageEntries(entries);
      console.error("发现重复的语言条目:", duplicates);
      process.exit(1);
    }

    // 检查缺失的语言条目
    if (hasMissingLanguageEntries(entries)) {
      const missing = getMissingLanguageEntries(entries);
      console.error("发现缺少语言条目的key:", missing);
      process.exit(1);
    }

    // 转换为键值对格式
    console.log("正在转换数据格式...");
    const parsedData = convertToKeyValuePairs(entries);

    // 导出为JSON文件
    console.log("正在导出为JSON文件...");
    exportToJson(parsedData, JSON_OUTPUT_FILE);

    console.log("处理完成！");
  } catch (error) {
    console.error("处理过程中发生错误:", error);
    process.exit(1);
  }
}

/**
 * 生成Excel文件的函数
 */
function generateExcel() {
  try {
    // 读取JSON文件
    console.log("正在读取JSON文件...");
    const jsonData = JSON.parse(readFileSync(JSON_OUTPUT_FILE, "utf8"));

    // 导出为Excel文件
    console.log("正在生成Excel文件...");
    exportToExcel(jsonData, EXCEL_OUTPUT_FILE);

    console.log("Excel文件生成完成！");
  } catch (error) {
    console.error("生成Excel文件过程中发生错误:", error);
    process.exit(1);
  }
}

// 根据命令行参数执行不同的操作
const args = process.argv.slice(2);
if (args.includes("--generate-excel")) {
  generateExcel();
} else {
  main();
}
