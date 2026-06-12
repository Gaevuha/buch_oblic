import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";

(pdfMake as unknown as { vfs: unknown }).vfs = pdfFonts.vfs;

export function exportToPDF(title: string, data: Record<string, unknown>[]) {
  const docDefinition = {
    content: [
      { text: title, style: "header" },
      {
        table: {
          body: [
            Object.keys(data[0] || {}),
            ...data.map((row) => Object.values(row)),
          ],
        },
      },
    ],
  };

  pdfMake.createPdf(docDefinition).download("report.pdf");
}
