import { writeFileSync } from "fs";
import { utils as xlsxUtils, writeFile as xlsxWriteFile } from "xlsx";
import type { ParsedI18nData } from "../types/index.js";

/**
 * 将解析后的数据导出为JSON文件
 * @param data 解析后的数据
 * @param outputPath 输出文件路径
 */
export function exportToJson(data: ParsedI18nData, outputPath: string): void {
  const jsonContent = JSON.stringify(data, null, 2);
  writeFileSync(outputPath, jsonContent, "utf8");
}

/**
 * 将解析后的数据导出为Excel文件
 * @param data 解析后的数据
 * @param outputPath 输出文件路径
 */
export function exportToExcel(data: ParsedI18nData, outputPath: string): void {
  // 将数据转换为适合Excel的格式
  const rows: (string | undefined)[][] = [];

  // 添加表头
  rows.push(["key", "IContent", "Remark", "Last Update Date"]);

  // 添加数据行
  for (const [key, content] of Object.entries(data)) {
    const IContent = `${content.zh}|${content.en}`;
    rows.push([key, IContent, "", ""]);
  }

  // 创建工作表
  const worksheet = xlsxUtils.aoa_to_sheet(rows);

  // 创建工作簿
  const workbook = xlsxUtils.book_new();
  xlsxUtils.book_append_sheet(workbook, worksheet, "i18n");

  // 写入文件
  xlsxWriteFile(workbook, outputPath);
}
