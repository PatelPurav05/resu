"use client";

interface ExportOptions {
  filename?: string;
}

export async function exportToPdf(
  _resumeData: unknown,
  options: ExportOptions = {}
): Promise<void> {
  const { filename = "resume.pdf" } = options;

  // Find the preview paper element in the DOM
  const paperElement = document.querySelector('[data-resume-paper="true"]') as HTMLElement;
  
  if (!paperElement) {
    throw new Error("Could not find resume preview. Please switch to Preview mode first.");
  }

  // Clone the element
  const clone = paperElement.cloneNode(true) as HTMLElement;
  
  // Remove all interactive elements
  clone.querySelectorAll('button').forEach(el => el.remove());
  clone.querySelectorAll('[contenteditable]').forEach(el => {
    (el as HTMLElement).removeAttribute('contenteditable');
  });

  // Get computed styles from the document
  const styleSheets = Array.from(document.styleSheets);
  let cssText = '';
  
  styleSheets.forEach((sheet) => {
    try {
      const rules = sheet.cssRules || sheet.rules;
      for (let i = 0; i < rules.length; i++) {
        cssText += rules[i].cssText + '\n';
      }
    } catch {
      // Cross-origin stylesheets will throw, ignore them
    }
  });

  // Build full HTML document
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <title>Resume</title>
        <style>
          ${cssText}
          
          @page {
            size: letter;
            margin: 0;
          }
          
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          
          html, body {
            margin: 0;
            padding: 0;
            background: white;
            font-family: 'Times New Roman', Times, serif;
          }
          
          .resume-paper {
            width: 8.5in;
            min-height: 11in;
            padding: 0.75in;
            box-sizing: border-box;
            background: white;
            font-size: 11pt;
            line-height: 1.4;
            color: #1a1a1a;
          }
          
          .resume-paper * {
            box-shadow: none !important;
          }
          
          .resume-paper h1 {
            font-size: 24pt;
            font-weight: bold;
            text-align: center;
            margin: 0 0 8px 0;
            color: #111827;
          }
          
          .resume-paper h2 {
            font-size: 11pt;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            border-bottom: 1.5px solid #374151;
            padding-bottom: 4px;
            margin: 16px 0 10px 0;
            color: #1f2937;
          }
          
          .resume-paper h3 {
            font-size: 11pt;
            font-weight: 600;
            margin: 0;
            color: #111827;
          }
          
          /* Flexbox for date alignment */
          .resume-paper [class*="entryHeader"],
          .resume-paper [class*="entry-header"] {
            display: flex !important;
            justify-content: space-between !important;
            align-items: baseline !important;
          }
          
          .resume-paper [class*="entryRight"],
          .resume-paper [class*="entry-right"] {
            flex-shrink: 0 !important;
            text-align: right !important;
            white-space: nowrap !important;
          }
          
          .resume-paper [class*="contact"] {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 6px;
            font-size: 10pt;
          }
          
          .resume-paper ul {
            margin: 4px 0 8px 18px;
            padding: 0;
          }
          
          .resume-paper li {
            margin: 2px 0;
          }
          
          .resume-paper a {
            color: #2563eb;
            text-decoration: none;
          }
          
          button, [contenteditable] {
            display: none !important;
          }
        </style>
      </head>
      <body>
        <div class="resume-paper">
          ${clone.innerHTML}
        </div>
      </body>
    </html>
  `;

  try {
    // Call the API endpoint
    const response = await fetch('/api/export-pdf', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ html, filename }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'PDF generation failed');
    }

    // Download the PDF
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('PDF export failed:', error);
    throw error;
  }
}
