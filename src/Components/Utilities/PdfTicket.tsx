import React, { ReactElement, useRef } from "react";
import { jsPDF } from "jspdf";
import html2canvas, { Options } from "html2canvas";
import { JsxElement } from "typescript";

const PdfTicket: React.FC<{element: HTMLElement, options?: Partial<Options>,fileTitle?:string}> = ({element,options,fileTitle}) => {
  const generatePDF = async () => {
    if (!element) return;
    
    const canvas = await html2canvas(element,options);
    const imgData = canvas.toDataURL("image/jpeg",0.5);

    const pdf = new jsPDF("p", "mm", "a4");
    const imgWidth = 210; // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "JPEG", (210-canvas.width/20)/2, 0, canvas.width/20, canvas.height/20);
    pdf.save(fileTitle??"document.pdf");
  };

  return (
    <div className="d-flex justify-content-center btn-clr-save" onClick={generatePDF}>
      <div className="material-symbols-outlined">print</div>
      <div className=" p-2 my-auto">تحميل بيانات الحجز...</div>
    </div>
  );
};

export default PdfTicket;
