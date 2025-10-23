import * as SQLite from 'expo-sqlite';

let dbInstance: SQLite.SQLiteDatabase | null = null;

export function getDb(): SQLite.SQLiteDatabase {
  if (!dbInstance) {
    dbInstance = SQLite.openDatabaseSync('brandmoa.db');
  }
  return dbInstance;
}

export async function initDb(): Promise<void> {
  const db = getDb();
  
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS captures (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      uri TEXT NOT NULL,
      brand TEXT,
      category TEXT,
      productName TEXT,
      extractedText TEXT,
      confidence REAL,
      createdAt INTEGER
    );
  `);

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS brand_stats (
      brand TEXT PRIMARY KEY,
      totalShots INTEGER,
      lastSeenAt INTEGER,
      categories TEXT,
      avgConfidence REAL
    );
  `);
}

export interface CaptureRow {
  id?: number;
  uri: string;
  brand?: string;
  category?: string;
  productName?: string;
  extractedText?: string;
  confidence?: number;
  createdAt: number;
}

export const CapturesRepo = {
  async insert(row: CaptureRow): Promise<number> {
    const db = getDb();
    const result = await db.runAsync(
      `INSERT INTO captures (uri, brand, category, productName, extractedText, confidence, createdAt)
       VALUES (?, ?, ?, ?, ?, ?, ?);`,
      [
        row.uri,
        row.brand || null,
        row.category || null,
        row.productName || null,
        row.extractedText || null,
        row.confidence ?? null,
        row.createdAt,
      ]
    );
    return result.lastInsertRowId;
  },

  async listRecent(limit: number = 50): Promise<CaptureRow[]> {
    const db = getDb();
    const result = await db.getAllAsync<CaptureRow>(
      `SELECT * FROM captures ORDER BY createdAt DESC LIMIT ?;`,
      [limit]
    );
    return result;
  },

  async getById(id: number): Promise<CaptureRow | null> {
    const db = getDb();
    const row = await db.getFirstAsync<CaptureRow>(`SELECT * FROM captures WHERE id = ?;`, [id]);
    return row ?? null;
  },

  async remove(id: number): Promise<void> {
    const db = getDb();
    await db.runAsync(`DELETE FROM captures WHERE id = ?;`, [id]);
  },

  async removeSimulationData(): Promise<number> {
    const db = getDb();
    // simulation:// 로 시작하는 URI를 가진 레코드 삭제
    const result = await db.runAsync(`DELETE FROM captures WHERE uri LIKE 'simulation://%';`);
    console.log('🗑️ 시뮬레이션 데이터 삭제 완료:', result.changes);
    return result.changes;
  },

  async removeByBrandNames(brandNames: string[]): Promise<number> {
    const db = getDb();
    const placeholders = brandNames.map(() => '?').join(',');
    const result = await db.runAsync(
      `DELETE FROM captures WHERE brand IN (${placeholders});`,
      brandNames
    );
    console.log('🗑️ 특정 브랜드 데이터 삭제 완료:', result.changes, brandNames);
    return result.changes;
  },
};

export const BrandStatsRepo = {
  async upsert(brand: string, category: string | undefined, confidence: number | undefined, seenAt: number): Promise<void> {
    const db = getDb();
    
    // read existing
    const existing = await db.getFirstAsync<{
      brand: string;
      totalShots: number;
      lastSeenAt: number;
      categories: string;
      avgConfidence: number;
    }>(`SELECT * FROM brand_stats WHERE brand = ?;`, [brand]);

    const totalShots = existing ? existing.totalShots + 1 : 1;
    const lastSeenAt = seenAt;
    const avgConfidence = existing && existing.avgConfidence && confidence
      ? (existing.avgConfidence * existing.totalShots + confidence) / (existing.totalShots + 1)
      : (confidence ?? null);

    // merge categories
    const categoriesSet = new Set<string>();
    if (existing && existing.categories) {
      try {
        (JSON.parse(existing.categories) as string[]).forEach((c) => categoriesSet.add(c));
      } catch {}
    }
    if (category) categoriesSet.add(category);
    const categoriesJson = JSON.stringify(Array.from(categoriesSet));

    await db.runAsync(
      `REPLACE INTO brand_stats (brand, totalShots, lastSeenAt, categories, avgConfidence)
       VALUES (?, ?, ?, ?, ?);`,
      [brand, totalShots, lastSeenAt, categoriesJson, avgConfidence]
    );
  },
};



