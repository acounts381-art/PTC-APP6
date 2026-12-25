import { CapacitorSQLite, SQLiteConnection } from '@capacitor-community/sqlite';

const sqlite = new SQLiteConnection(CapacitorSQLite);
const NAME = 'saleapp';
let conn = null;

async function open() {
  if (conn) return conn;
  const exists = (await sqlite.isConnection(NAME, false)).result;
  const c = exists
    ? await sqlite.retrieveConnection(NAME, false)
    : await sqlite.createConnection(NAME, false, 'no-encryption', 1, false);
  await c.open();
  await c.execute(
    'CREATE TABLE IF NOT EXISTS bills (no TEXT PRIMARY KEY, date TEXT, shop TEXT, amt REAL, paid REAL, st TEXT, items TEXT)'
  );
  try { await c.execute('ALTER TABLE bills ADD COLUMN oid TEXT'); } catch (e) { /* column pehle se hai */ }
  try { await c.execute('ALTER TABLE bills ADD COLUMN disc REAL'); } catch (e) { /* column pehle se hai */ }
  try { await c.execute('ALTER TABLE bills ADD COLUMN usr TEXT'); } catch (e) { /* column pehle se hai */ }
  conn = c;
  return conn;
}

window.nativeDB = {
  // Bill save na ho to error throw hota hai, page usay screen par dikhata hai
  async saveBill(b) {
    const c = await open();
    await c.run(
      'INSERT OR REPLACE INTO bills (no,date,shop,amt,paid,st,items,oid,disc,usr) VALUES (?,?,?,?,?,?,?,?,?,?)',
      [String(b.no), b.date, b.shop, Number(b.amt) || 0, Number(b.paid) || 0, b.st, JSON.stringify(b.items || []), String(b.oid || ''), Number(b.disc) || 0, String(b.user || '')]
    );
  },
  async deleteBills(nos) {
    const c = await open();
    for (const n of nos) {
      await c.run('DELETE FROM bills WHERE no = ?', [String(n)]);
    }
  },
  async loadBills() {
    const c = await open();
    const r = await c.query('SELECT * FROM bills ORDER BY rowid');
    return (r.values || []).map((x) => ({
      no: x.no, date: x.date, shop: x.shop, oid: x.oid || '', disc: Number(x.disc) || 0, user: x.usr || '',
      amt: Number(x.amt).toFixed(2), paid: x.paid, st: x.st,
      items: JSON.parse(x.items || '[]')
    }));
  }
};
