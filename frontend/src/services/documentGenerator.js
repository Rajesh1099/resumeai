import { jsPDF } from 'jspdf';
import { Document, Packer, Paragraph, TextRun } from 'docx';
import { saveAs } from 'file-saver';

// Generate PDF from resume text
export const generatePDF = async (resumeText, filename) => {
  // Create a temporary div to render the content
  const tempDiv = document.createElement('div');
  tempDiv.style.padding = '20px';
  tempDiv.style.fontFamily = 'Arial, sans-serif';
  tempDiv.style.width = '8.5in'; // Standard US letter size
  tempDiv.style.position = 'absolute';
  tempDiv.style.left = '-9999px';
  tempDiv.style.top = '-9999px';
  
  // Format the content with proper line breaks
  tempDiv.innerHTML = resumeText.replace(/\n/g, '<br>');
  
  document.body.appendChild(tempDiv);
  
  try {
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });
    
    // Split text into multiple pages if needed
    const lines = resumeText.split('\n');
    let y = 20; // Starting y position
    const lineHeight = 7;
    const margin = 20;
    const pageHeight = pdf.internal.pageSize.height;
    const width = pdf.internal.pageSize.width - 2 * margin;
    
    pdf.setFont('helvetica');
    pdf.setFontSize(10);
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      
      // Check if line is a heading
      if (line.startsWith('#')) {
        pdf.setFontSize(16);
        pdf.setFont('helvetica', 'bold');
        y += lineHeight;
      } else if (line.startsWith('##')) {
        pdf.setFontSize(14);
        pdf.setFont('helvetica', 'bold');
        y += lineHeight;
      } else if (line.startsWith('###')) {
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'bold');
        y += lineHeight;
      } else {
        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'normal');
      }
      
      // Remove markdown symbols
      const cleanLine = line.replace(/^#+\s/, '').replace(/\*\*/g, '');
      
      // Check if we need a new page
      if (y > pageHeight - margin) {
        pdf.addPage();
        y = 20;
      }
      
      if (cleanLine) {
        // Add text with word wrap
        const splitText = pdf.splitTextToSize(cleanLine, width);
        pdf.text(splitText, margin, y);
        y += lineHeight * splitText.length;
      } else {
        // Empty line
        y += lineHeight / 2;
      }
    }
    
    pdf.save(filename);
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw new Error('Failed to generate PDF');
  } finally {
    // Clean up
    document.body.removeChild(tempDiv);
  }
};

// Generate DOCX from resume text
export const generateDOCX = async (resumeText, filename) => {
  try {
    const lines = resumeText.split('\n');
    const paragraphs = [];
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      
      if (line) {
        // Check if line is a heading
        if (line.startsWith('#')) {
          const cleanLine = line.replace(/^#+\s/, '');
          paragraphs.push(
            new Paragraph({
              text: cleanLine,
              heading: 'Heading1',
              spacing: { before: 200, after: 120 }
            })
          );
        } else if (line.startsWith('##')) {
          const cleanLine = line.replace(/^#+\s/, '');
          paragraphs.push(
            new Paragraph({
              text: cleanLine,
              heading: 'Heading2',
              spacing: { before: 160, after: 80 }
            })
          );
        } else if (line.startsWith('###')) {
          const cleanLine = line.replace(/^#+\s/, '');
          paragraphs.push(
            new Paragraph({
              text: cleanLine,
              heading: 'Heading3',
              spacing: { before: 120, after: 40 }
            })
          );
        } else if (line.startsWith('- ') || line.startsWith('• ')) {
          // Bullet point
          const cleanLine = line.replace(/^[-•]\s/, '');
          paragraphs.push(
            new Paragraph({
              text: cleanLine,
              bullet: { level: 0 },
              spacing: { before: 20, after: 20 }
            })
          );
        } else {
          // Regular paragraph
          paragraphs.push(
            new Paragraph({
              text: line,
              spacing: { before: 20, after: 20 }
            })
          );
        }
      } else {
        // Empty line
        paragraphs.push(new Paragraph({}));
      }
    }
    
    const doc = new Document({
      sections: [{
        properties: {},
        children: paragraphs
      }]
    });
    
    const buffer = await Packer.toBlob(doc);
    saveAs(buffer, filename);
  } catch (error) {
    console.error('Error generating DOCX:', error);
    throw new Error('Failed to generate DOCX');
  }
};
