// Minimal exceljs wrapper so the one-off catalogue scripts keep working
// after dropping the vulnerable `xlsx` package.
import ExcelJS from "exceljs";

type Row = Record<string, any>;
interface Sheet { rows: Row[] }
interface Book { sheets: { name: string; sheet: Sheet }[] }

const cell = (v: unknown) =>
  v === null || v === undefined ? "" : typeof v === "object" ? JSON.stringify(v) : (v as ExcelJS.CellValue);

export const XLSX = {
  utils: {
    book_new: (): Book => ({ sheets: [] }),
    json_to_sheet: (rows: object[]): Sheet => ({ rows: rows as Row[] }),
    book_append_sheet: (book: Book, sheet: Sheet, name: string) => {
      book.sheets.push({ name, sheet });
    },
  },
  async writeFile(book: Book, file: string) {
    const wb = new ExcelJS.Workbook();
    for (const { name, sheet } of book.sheets) {
      const ws = wb.addWorksheet(name);
      const cols = Array.from(new Set(sheet.rows.flatMap((r) => Object.keys(r))));
      ws.columns = cols.map((key) => ({ header: key, key }));
      for (const r of sheet.rows) ws.addRow(Object.fromEntries(cols.map((c) => [c, cell(r[c])])));
    }
    await wb.xlsx.writeFile(file);
  },
};

/** Read the first sheet as an array of objects keyed by header row. */
export async function readFirstSheet(file: string): Promise<Row[]> {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(file);
  const ws = wb.worksheets[0];
  const headers: string[] = [];
  ws.getRow(1).eachCell((c, i) => (headers[i] = String(c.value ?? "")));
  const out: Row[] = [];
  ws.eachRow((row, n) => {
    if (n === 1) return;
    const o: Row = {};
    headers.forEach((h, i) => {
      if (!h) return;
      const v = row.getCell(i).value;
      o[h] = v && typeof v === "object" && "text" in (v as object) ? (v as { text: string }).text : v ?? "";
    });
    out.push(o);
  });
  return out;
}
