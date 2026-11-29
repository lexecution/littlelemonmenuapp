import * as SQLite from 'expo-sqlite';

const MENU_URL =
  'https://raw.githubusercontent.com/Meta-Mobile-Developer-PC/Working-With-Data-API/main/capstone.json';

let databasePromise;

const getDatabase = () => {
  if (!databasePromise) {
    databasePromise = SQLite.openDatabaseAsync('little_lemon');
  }
  return databasePromise;
};

export async function createTable() {
  const db = await getDatabase();
  await db.execAsync(
    `CREATE TABLE IF NOT EXISTS menu (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      price REAL NOT NULL,
      description TEXT,
      image TEXT,
      category TEXT
    );`
  );
}

export async function getMenuItems() {
  const db = await getDatabase();
  return db.getAllAsync('SELECT * FROM menu');
}

export async function fetchMenu() {
  const response = await fetch(MENU_URL);
  if (!response.ok) {
    throw new Error(`Menu request failed with status ${response.status}`);
  }
  const json = await response.json();
  return json.menu;
}

export async function saveMenuItems(items) {
  const db = await getDatabase();
  await db.withTransactionAsync(async () => {
    for (const item of items) {
      await db.runAsync(
        'INSERT OR IGNORE INTO menu (name, price, description, image, category) VALUES (?, ?, ?, ?, ?)',
        item.name,
        item.price,
        item.description,
        item.image,
        item.category
      );
    }
  });
}

export async function filterMenuItems(query, categories) {
  const db = await getDatabase();
  const conditions = ["name LIKE ? ESCAPE '\\'"];
  const params = [`%${query.trim().replace(/[\\%_]/g, '\\$&')}%`];
  if (categories.length > 0) {
    conditions.push(`category IN (${categories.map(() => '?').join(', ')})`);
    params.push(...categories);
  }
  return db.getAllAsync(`SELECT * FROM menu WHERE ${conditions.join(' AND ')}`, params);
}
