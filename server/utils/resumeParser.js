import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

export async function parseResume(fileBuffer) {
    try {
        if (!fileBuffer || fileBuffer.length == 0) {
            throw new Error("received empty buffer");
        }

        const uint8Array = new Uint8Array(
            fileBuffer.buffer,
            fileBuffer.byteOffset,
            fileBuffer.byteLength
        );

        const loadingTask = pdfjsLib.getDocument({ data: uint8Array });
        const pdf = await loadingTask.promise;
        let extractedText = "";

        for (let pagenum = 1; pagenum <= pdf.numPages; pagenum++) {
            const page = await pdf.getPage(pagenum);
            const content = await page.getTextContent();
            const strings = content.items.map(item => item.str);
            extractedText += strings.join(" ");
        }

        return extractedText;

    } catch (error) {
        console.log("pdf parsing error :", error);
        throw error;
    }
}
