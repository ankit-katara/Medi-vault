import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const orderId = searchParams.get("orderId");
    const patientName = searchParams.get("name");
    const patientAge = searchParams.get("age");
   


    // Ensure all required parameters are provided
    if (!orderId || !patientName || !patientAge ) {
      return NextResponse.json(
        { error: "Missing required parameters: orderId, name, age, amount" },
        { status: 400 }
      );
    }

    // Create a new PDF document
    const pdfDoc = await PDFDocument.create();

    // Embed a standard font (Helvetica is available by default)
    const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);

    // Add a page to the document
    const page = pdfDoc.addPage();
    const { width, height } = page.getSize();

    // Starting Y coordinate (from the top of the page)
    let y = height - 50;

    // Draw a title
    page.drawText("Booking Ticket", {
      x: 50,
      y,
      size: 24,
      font: helveticaFont,
      color: rgb(0, 0, 0),
    });
    y -= 40;

    // Draw each piece of information
    page.drawText(`Order ID: ${orderId}`, {
      x: 50,
      y,
      size: 14,
      font: helveticaFont,
      color: rgb(0, 0, 0),
    });
    y -= 20;

    page.drawText(`Patient Name: ${patientName}`, {
      x: 50,
      y,
      size: 14,
      font: helveticaFont,
      color: rgb(0, 0, 0),
    });
    y -= 20;

    page.drawText(`Patient Age: ${patientAge}`, {
      x: 50,
      y,
      size: 14,
      font: helveticaFont,
      color: rgb(0, 0, 0),
    });
    y -= 20;

   

    // You can add more details here if needed...
    page.drawText("Thank you for your booking!", {
      x: 50,
      y,
      size: 14,
      font: helveticaFont,
      color: rgb(0, 0, 0),
    });

    // Serialize the PDF to bytes (a Uint8Array)
    const pdfBytes = await pdfDoc.save();

    // Return the PDF as a downloadable response
    return new Response(pdfBytes, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="ticket_${orderId}.pdf"`,
      },
    });
  } catch (error) {
    console.error("Ticket Generation Error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
