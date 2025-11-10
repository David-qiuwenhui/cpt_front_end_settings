import { readFileSync } from "fs";
import { read as xlsxRead, utils as xlsxUtils } from "xlsx";
import type { I18nEntry, ParsedI18nData } from "../types/index.js";

/**
 * 解析Excel文件为JSON对象
 * @param filePath Excel文件路径
 * @returns 解析后的数据
 */
export function parseExcelFile(filePath: string): I18nEntry[] {
  const buffer = readFileSync(filePath);
  const workbook = xlsxRead(buffer);
  const firstSheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[firstSheetName!];

  // 转换为JSON格式
  const jsonData = xlsxUtils.sheet_to_json(worksheet!, { header: 1 });

  // 提取表头和数据行
  const headers = jsonData[0] as string[];
  const rows = jsonData.slice(1) as string[][];

  // 构建结果数组
  const result: I18nEntry[] = rows.map((row) => {
    const entry: Partial<I18nEntry> = {};
    headers.forEach((header, index) => {
      const value = row[index] ?? "";
      if (header === "Language") {
        // 确保Language字段只能是'zh_CN'或'en_US'
        if (value === "zh_CN" || value === "en_US") {
          entry.Language = value;
        }
      } else {
        entry[header as keyof Omit<I18nEntry, "Language">] = value;
      }
    });
    return entry as I18nEntry;
  });

  return result;
}

/**
 * 将I18n条目转换为键值对格式，分离中英文
 * @param entries I18n条目数组
 * @returns 解析后的中英文键值对
 */
export function convertToKeyValuePairs(entries: I18nEntry[]): ParsedI18nData {
  const result: ParsedI18nData = {};

  for (const entry of entries) {
    const { key, IContent, Language } = entry;

    if (!key || !IContent || (Language !== "zh_CN" && Language !== "en_US")) {
      continue;
    }

    if (!result[key]) {
      result[key] = { zh: "", en: "" };
    }

    // 根据Language字段设置对应语言的内容
    if (Language === "zh_CN") {
      result[key].zh = IContent.trim();
    } else if (Language === "en_US") {
      result[key].en = IContent.trim();
    }
  }

  return result;
}
