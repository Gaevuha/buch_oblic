declare module "pdfmake/build/pdfmake";
declare module "pdfmake/build/vfs_fonts";

declare module "pdfmake/build/pdfmake" {
  const pdfMake: {
    createPdf: (docDefinition: unknown) => {
      download: (filename: string) => void;
    };
    vfs: unknown;
  };

  export default pdfMake;
}

declare module "pdfmake/build/vfs_fonts" {
  const pdfFonts: {
    vfs: unknown;
  };

  export default pdfFonts;
}
