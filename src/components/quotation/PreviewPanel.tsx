"use client";

import { Project } from "@/lib/types";
import { MinimalTemplate } from "@/templates/MinimalTemplate";
import { CorporateTemplate } from "@/templates/CorporateTemplate";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useRef, useState } from "react";

interface PreviewPanelProps {
    project: Project;
}

export function PreviewPanel({ project }: PreviewPanelProps) {
    const [downloading, setDownloading] = useState(false);
    const templateRef = useRef<HTMLDivElement>(null);

    const handleDownload = async () => {
        if (!templateRef.current) return;
        setDownloading(true);

        try {
            // Wait for images to load if any? html2canvas handles it mostly
            const canvas = await html2canvas(templateRef.current, {
                scale: 2,
                useCORS: true,
                logging: false,
                allowTaint: true,
                backgroundColor: "#ffffff"
            });

            const imgData = canvas.toDataURL('image/jpeg', 1.0);
            const pdf = new jsPDF({
                orientation: 'p',
                unit: 'mm',
                format: 'a4'
            });

            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            const imgWidth = canvas.width;
            const imgHeight = canvas.height;
            const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);

            // For full page A4 fit, we usually just force fit 210x297 if the div is defined as such
            pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`${project.name.replace(/\s+/g, '_')}_quotation.pdf`);
        } catch (err) {
            console.error("PDF Generation failed", err);
            alert("Failed to generate PDF. Check console.");
        } finally {
            setDownloading(false);
        }
    };

    const TemplateComponent = project.templateId === 'corporate' ? CorporateTemplate : MinimalTemplate;

    return (
        <div className="h-full flex flex-col">
            <div className="border-b p-4 bg-white dark:bg-slate-950 flex justify-between items-center shadow-sm z-10 sticky top-0">
                <h2 className="font-semibold">Live Preview</h2>
                <Button onClick={handleDownload} disabled={downloading}>
                    {downloading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Download className="w-4 h-4 mr-2" />}
                    {downloading ? "Generating..." : "Download PDF"}
                </Button>
            </div>

            <div className="flex-1 bg-slate-200/50 overflow-auto p-4 md:p-8 flex justify-center items-start">
                <div
                    className="origin-top transform-gpu shadow-2xl transition-all"
                >
                    <div ref={templateRef} className="w-[210mm] min-h-[297mm] bg-white mx-auto">
                        <TemplateComponent project={project} />
                    </div>
                </div>
            </div>
        </div>
    );
}
