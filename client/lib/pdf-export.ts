/**
 * PDF Export Utility (Fail-Safe Dark Mode)
 * * Fixes "Black Pages": Removes 'visibility: hidden' which blocked html2canvas capture.
 * * Fixes "Missing Text": Forces white text color on all elements recursively.
 * * Preserves Layout: Uses Smart Linearization to break pages correctly.
 */

import { Report } from "@shared/types";

export async function exportReportToPDF(report: Report, elementId: string): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const html2canvas = await import("html2canvas").then((m) => m.default);

  const sourceElement = document.getElementById(elementId);
  if (!sourceElement) {
    alert("Error: Report element not found.");
    return;
  }

  try {
    // 1. SETUP: Create a container that is OFF-SCREEN but VISIBLE
    // html2canvas requires the element to be rendered in the DOM
    const printContainer = document.createElement("div");
    printContainer.style.position = "fixed"; // Fixed prevents scrolling issues
    printContainer.style.left = "-10000px";  // Move far off-screen
    printContainer.style.top = "0";
    printContainer.style.width = "800px";    // Fixed A4 width context
    printContainer.style.zIndex = "-9999";
    
    // DARK MODE STYLING BASE
    printContainer.style.backgroundColor = "#09090b"; // Zinc 950
    printContainer.style.color = "#ffffff";           // Pure White
    printContainer.style.fontFamily = "Inter, sans-serif";

    // Clone the source
    const clone = sourceElement.cloneNode(true) as HTMLElement;
    
    // REMOVE INTERACTIVE ELEMENTS
    const buttons = clone.querySelectorAll("button");
    buttons.forEach((btn) => btn.remove());
    
    // 2. TEXT CONTRAST ENFORCER
    // Recursively force all text to white to ensure it shows up on black pages
    const allElements = clone.querySelectorAll("*");
    allElements.forEach((el) => {
      if (el instanceof HTMLElement) {
        // Force text color
        el.style.color = "#ffffff";
        
        // Lighten borders
        const style = window.getComputedStyle(el);
        if (style.borderColor !== "rgba(0, 0, 0, 0)" && style.borderWidth !== "0px") {
          el.style.borderColor = "#3f3f46"; // Zinc 700
        }
      }
      // Fix SVG Charts specifically
      if (el.tagName === "text") {
        (el as SVGElement).style.fill = "#a1a1aa"; // Zinc 400 for chart labels
      }
      if (el.tagName === "line" || el.tagName === "path") {
        // Ensure chart grid lines are visible but subtle
        if (el.getAttribute("stroke") === "hsl(var(--border))") {
           el.setAttribute("stroke", "#27272a");
        }
      }
    });

    // 3. LINEARIZE CONTENT (Explode tall containers)
    const printableBlocks: HTMLElement[] = [];
    
    // Helper to push blocks
    const addBlock = (el: Element | null) => {
        if (el) printableBlocks.push(el as HTMLElement);
    };

    // Deconstruct the clone based on known structure
    // [0] Header, [1] Summary, [2] Sections Wrapper, [3] Insights, [4] Footer
    if (clone.children.length > 0) addBlock(clone.children[0]); // Header
    if (clone.children.length > 1) addBlock(clone.children[1]); // Summary
    
    const sectionsWrapper = clone.children[2] as HTMLElement;
    if (sectionsWrapper && sectionsWrapper.children.length > 0) {
        // Add each section individually to allow page breaks between them
        Array.from(sectionsWrapper.children).forEach(section => addBlock(section));
    }

    if (clone.children.length > 3) addBlock(clone.children[3]); // Insights Grid
    if (clone.children.length > 4) addBlock(clone.children[4]); // Footer

    // 4. PREPARE FLATTENED CONTAINER
    const flatContainer = document.createElement("div");
    flatContainer.style.display = "flex";
    flatContainer.style.flexDirection = "column";
    flatContainer.style.gap = "32px"; // Good spacing between blocks
    flatContainer.style.padding = "40px";
    flatContainer.style.backgroundColor = "#09090b";

    printableBlocks.forEach(block => {
        // Ensure full width
        block.style.width = "100%";
        flatContainer.appendChild(block);
    });

    printContainer.appendChild(flatContainer);
    document.body.appendChild(printContainer);

    // 5. GENERATE PDF
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const pageWidth = 210;
    const pageHeight = 297;
    const margin = 10;
    const contentWidth = pageWidth - (margin * 2);
    
    // Paint first page background
    pdf.setFillColor(9, 9, 11);
    pdf.rect(0, 0, pageWidth, pageHeight, "F");

    let currentY = margin;

    // Capture Loop
    // We wait slightly for the DOM to settle
    await new Promise(resolve => setTimeout(resolve, 500));

    for (const block of Array.from(flatContainer.children) as HTMLElement[]) {
      // Skip invisible/empty blocks
      if (block.offsetHeight === 0) continue;

      try {
        const canvas = await html2canvas(block, {
            scale: 2,
            useCORS: true,
            backgroundColor: "#09090b", // Match background
            logging: false,
        });

        const imgData = canvas.toDataURL("image/png");
        const imgHeight = (canvas.height * contentWidth) / canvas.width;

        // Page Break Logic
        if (currentY + imgHeight > pageHeight - margin) {
            pdf.addPage();
            pdf.setFillColor(9, 9, 11); // Paint new page background
            pdf.rect(0, 0, pageWidth, pageHeight, "F");
            currentY = margin;
        }

        pdf.addImage(imgData, "PNG", margin, currentY, contentWidth, imgHeight);
        currentY += imgHeight + 5;

      } catch (err) {
        console.warn("Block capture warning:", err);
      }
    }

    // 6. CLEANUP & DOWNLOAD
    document.body.removeChild(printContainer);
    
    const dateStr = new Date().toISOString().split("T")[0];
    pdf.save(`AURA_Dark_Report_${dateStr}.pdf`);

  } catch (error) {
    console.error("PDF Export Critical Error:", error);
    alert("Export failed. Please check console.");
  }
}