import fs from 'fs';
import path from 'path';

export type EventRecord<T=any> = {
  type: string;
  id: string;
  ts: string;
  payload: T;
};

export class FileDB {
  root: string;
  constructor(rootDir: string) {
    this.root = rootDir;
    fs.mkdirSync(this.root, { recursive: true });
  }

  private ensureDir(p: string) {
    fs.mkdirSync(p, { recursive: true });
  }

  appendJSONL(relPath: string, obj: any) {
    const filePath = path.join(this.root, relPath);
    this.ensureDir(path.dirname(filePath));
    const line = JSON.stringify(obj) + '\n';
    fs.appendFileSync(filePath, line, { encoding: 'utf8' });
    return filePath;
  }

  readJSONL<T=any>(relPath: string): T[] {
    const filePath = path.join(this.root, relPath);
    if (!fs.existsSync(filePath)) return [];
    const text = fs.readFileSync(filePath, 'utf8');
    return text.split('\n').filter(Boolean).map(line => JSON.parse(line));
  }

  writeJSON(relPath: string, obj: any) {
    const filePath = path.join(this.root, relPath);
    this.ensureDir(path.dirname(filePath));
    fs.writeFileSync(filePath, JSON.stringify(obj, null, 2), 'utf8');
  }

  readJSON<T=any>(relPath: string): T | null {
    const filePath = path.join(this.root, relPath);
    if (!fs.existsSync(filePath)) return null;
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  }
}