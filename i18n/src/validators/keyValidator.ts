import type { I18nEntry } from "../types/index.js";

/**
 * 检查国际化key是否在同一种语言中被重复使用
 * @param entries 国际化条目数组
 * @returns 如果有重复返回true，否则返回false
 */
export function hasDuplicateKeys(entries: I18nEntry[]): boolean {
  // 检查同一key是否在同一语言中重复出现
  const seen = new Set<string>();

  for (const entry of entries) {
    // 检查Language字段是否有效
    if (entry.Language !== "zh_CN" && entry.Language !== "en_US") {
      continue;
    }

    const identifier = `${entry.key}-${entry.Language}`;
    if (seen.has(identifier)) {
      return true;
    }
    seen.add(identifier);
  }

  return false;
}

/**
 * 检查是否有重复的语言条目（同一key的同一语言出现多次）
 * @param entries 国际化条目数组
 * @returns 如果有重复语言条目返回true，否则返回false
 */
export function hasDuplicateLanguageEntries(entries: I18nEntry[]): boolean {
  const seen = new Set<string>();

  for (const entry of entries) {
    // 检查Language字段是否有效
    if (entry.Language !== "zh_CN" && entry.Language !== "en_US") {
      continue;
    }

    const identifier = `${entry.key}-${entry.Language}`;
    if (seen.has(identifier)) {
      return true;
    }
    seen.add(identifier);
  }

  return false;
}

/**
 * 获取重复的语言条目
 * @param entries 国际化条目数组
 * @returns 重复的语言条目列表
 */
export function getDuplicateLanguageEntries(entries: I18nEntry[]): string[] {
  const seen = new Set<string>();
  const duplicates = new Set<string>();

  for (const entry of entries) {
    // 检查Language字段是否有效
    if (entry.Language !== "zh_CN" && entry.Language !== "en_US") {
      continue;
    }

    const identifier = `${entry.key}-${entry.Language}`;
    if (seen.has(identifier)) {
      duplicates.add(identifier);
    }
    seen.add(identifier);
  }

  return Array.from(duplicates);
}

/**
 * 检查是否每个key都有对应的中英文内容
 * @param entries 国际化条目数组
 * @returns 如果有缺失返回true，否则返回false
 */
export function hasMissingLanguageEntries(entries: I18nEntry[]): boolean {
  const keyLanguages = new Map<string, Set<"zh_CN" | "en_US">>();

  // 收集每个key的语言条目
  for (const entry of entries) {
    if (entry.Language !== "zh_CN" && entry.Language !== "en_US") {
      continue;
    }

    if (!keyLanguages.has(entry.key)) {
      keyLanguages.set(entry.key, new Set());
    }

    keyLanguages.get(entry.key)!.add(entry.Language);
  }

  // 检查每个key是否都有两种语言
  for (const languages of keyLanguages.values()) {
    if (languages.size !== 2) {
      return true;
    }
  }

  return false;
}

/**
 * 获取缺少语言条目的key列表
 * @param entries 国际化条目数组
 * @returns 缺少语言条目的key列表
 */
export function getMissingLanguageEntries(entries: I18nEntry[]): string[] {
  const keyLanguages = new Map<string, Set<"zh_CN" | "en_US">>();
  const missingKeys = new Set<string>();

  // 收集每个key的语言条目
  for (const entry of entries) {
    if (entry.Language !== "zh_CN" && entry.Language !== "en_US") {
      continue;
    }

    if (!keyLanguages.has(entry.key)) {
      keyLanguages.set(entry.key, new Set());
    }

    keyLanguages.get(entry.key)!.add(entry.Language);
  }

  // 检查每个key是否都有两种语言
  for (const [key, languages] of keyLanguages.entries()) {
    if (languages.size !== 2) {
      missingKeys.add(key);
    }
  }

  return Array.from(missingKeys);
}

/**
 * 获取重复的key列表
 * @param entries 国际化条目数组
 * @returns 重复的key列表
 */
export function getDuplicateKeys(entries: I18nEntry[]): string[] {
  // 检查同一key是否在同一语言中重复出现
  const seen = new Set<string>();
  const duplicateKeys = new Set<string>();

  for (const entry of entries) {
    // 检查Language字段是否有效
    if (entry.Language !== "zh_CN" && entry.Language !== "en_US") {
      continue;
    }

    const identifier = `${entry.key}-${entry.Language}`;
    if (seen.has(identifier)) {
      // 只添加key，不添加语言后缀
      duplicateKeys.add(entry.key);
    }
    seen.add(identifier);
  }

  return Array.from(duplicateKeys);
}
