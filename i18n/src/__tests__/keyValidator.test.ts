import { describe, it, expect } from "vitest";
import {
  hasDuplicateKeys,
  getDuplicateKeys,
  hasDuplicateLanguageEntries,
  getDuplicateLanguageEntries,
  hasMissingLanguageEntries,
  getMissingLanguageEntries,
} from "../validators/keyValidator.js";
import type { I18nEntry } from "../types/index.js";

describe("keyValidator", () => {
  it("should detect duplicate keys", () => {
    const entries: I18nEntry[] = [
      { key: "key1", IContent: "内容1", Language: "zh_CN" },
      { key: "key2", IContent: "内容2", Language: "zh_CN" },
      { key: "key1", IContent: "内容3", Language: "zh_CN" }, // 同一个key的中文条目重复
    ];

    expect(hasDuplicateKeys(entries)).toBe(true);
  });

  it("should not detect duplicates when all keys are unique", () => {
    const entries: I18nEntry[] = [
      { key: "key1", IContent: "内容1", Language: "zh_CN" },
      { key: "key2", IContent: "内容2", Language: "zh_CN" },
      { key: "key3", IContent: "内容3", Language: "zh_CN" },
      { key: "key1", IContent: "content1", Language: "en_US" },
      { key: "key2", IContent: "content2", Language: "en_US" },
      { key: "key3", IContent: "content3", Language: "en_US" },
    ];

    expect(hasDuplicateKeys(entries)).toBe(false);
  });

  it("should return correct duplicate keys", () => {
    const entries: I18nEntry[] = [
      { key: "key1", IContent: "内容1", Language: "zh_CN" },
      { key: "key2", IContent: "内容2", Language: "zh_CN" },
      { key: "key1", IContent: "内容3", Language: "zh_CN" }, // 同一个key的中文条目重复
      { key: "key3", IContent: "内容4", Language: "zh_CN" },
      { key: "key2", IContent: "内容5", Language: "zh_CN" }, // 同一个key的中文条目重复
    ];

    const duplicates = getDuplicateKeys(entries);
    expect(duplicates).toContain("key1");
    expect(duplicates).toContain("key2");
    expect(duplicates).toHaveLength(2);
  });

  it("should return empty array when no duplicates exist", () => {
    const entries: I18nEntry[] = [
      { key: "key1", IContent: "内容1", Language: "zh_CN" },
      { key: "key2", IContent: "内容2", Language: "zh_CN" },
      { key: "key3", IContent: "内容3", Language: "zh_CN" },
      { key: "key1", IContent: "content1", Language: "en_US" },
      { key: "key2", IContent: "content2", Language: "en_US" },
      { key: "key3", IContent: "content3", Language: "en_US" },
    ];

    const duplicates = getDuplicateKeys(entries);
    expect(duplicates).toHaveLength(0);
  });
});

describe("languageEntryValidator", () => {
  it("should detect duplicate language entries", () => {
    const entries: I18nEntry[] = [
      { key: "key1", IContent: "内容1", Language: "zh_CN" },
      { key: "key1", IContent: "内容2", Language: "zh_CN" }, // 重复的中文条目
      { key: "key1", IContent: "content1", Language: "en_US" },
    ];

    expect(hasDuplicateLanguageEntries(entries)).toBe(true);
  });

  it("should return correct duplicate language entries", () => {
    const entries: I18nEntry[] = [
      { key: "key1", IContent: "内容1", Language: "zh_CN" },
      { key: "key1", IContent: "内容2", Language: "zh_CN" }, // 重复的中文条目
      { key: "key1", IContent: "content1", Language: "en_US" },
      { key: "key2", IContent: "content2", Language: "en_US" },
      { key: "key2", IContent: "content3", Language: "en_US" }, // 重复的英文条目
    ];

    const duplicates = getDuplicateLanguageEntries(entries);
    expect(duplicates).toContain("key1-zh_CN");
    expect(duplicates).toContain("key2-en_US");
    expect(duplicates).toHaveLength(2);
  });

  it("should detect missing language entries", () => {
    const entries: I18nEntry[] = [
      { key: "key1", IContent: "内容1", Language: "zh_CN" },
      { key: "key1", IContent: "content1", Language: "en_US" },
      { key: "key2", IContent: "内容2", Language: "zh_CN" },
      // key2 缺少英文内容
    ];

    expect(hasMissingLanguageEntries(entries)).toBe(true);
  });

  it("should return correct missing language entries", () => {
    const entries: I18nEntry[] = [
      { key: "key1", IContent: "内容1", Language: "zh_CN" },
      { key: "key1", IContent: "content1", Language: "en_US" },
      { key: "key2", IContent: "内容2", Language: "zh_CN" },
      // key2 缺少英文内容
      { key: "key3", IContent: "content3", Language: "en_US" },
      // key3 缺少中文内容
    ];

    const missing = getMissingLanguageEntries(entries);
    expect(missing).toContain("key2");
    expect(missing).toContain("key3");
    expect(missing).toHaveLength(2);
  });

  it("should not detect missing language entries when all keys have both languages", () => {
    const entries: I18nEntry[] = [
      { key: "key1", IContent: "内容1", Language: "zh_CN" },
      { key: "key1", IContent: "content1", Language: "en_US" },
      { key: "key2", IContent: "内容2", Language: "zh_CN" },
      { key: "key2", IContent: "content2", Language: "en_US" },
    ];

    expect(hasMissingLanguageEntries(entries)).toBe(false);
  });
});
