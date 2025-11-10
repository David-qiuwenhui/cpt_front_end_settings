/**
 * 国际化条目类型定义
 */
export interface I18nEntry {
  key: string;
  IContent: string;
  Language: "zh_CN" | "en_US";
  Remark?: string;
  "Last Update Date"?: string;
}

/**
 * 解析后的国际化内容类型
 */
export interface ParsedI18nData {
  [key: string]: {
    zh: string;
    en: string;
  };
}
