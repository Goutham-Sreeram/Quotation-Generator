"use client";

import { useEffect, useState } from "react";
import { Project } from "@/lib/types";
import { getProject, saveProject } from "@/lib/projects";
import { useDebouncedCallback } from "use-debounce";
import { useRouter } from "next/navigation";
import { EditorPanel } from "./EditorPanel";
import { PreviewPanel } from "./PreviewPanel";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";

export function QuotationBuilder({ projectId }: { projectId: string }) {
    const [project, setProject] = useState<Project | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const p = getProject(projectId);
        if (!p && !loading) {
            // Handle not found
        }
        if (p) {
            setProject(p);
        }
        setLoading(false);
    }, [projectId]);

    const handleUpdate = (updates: Partial<Project>) => {
        if (!project) return;
        const updated = { ...project, ...updates, updatedAt: Date.now() };
        setProject(updated);
        debouncedSave(updated);
    };

    const debouncedSave = useDebouncedCallback((p: Project) => {
        saveProject(p);
    }, 1000);

    if (loading) return <div className="p-8">Loading project...</div>;
    if (!project) return <div className="p-8">Project not found. <button onClick={() => router.back()} className="text-blue-500 underline">Go back</button></div>;

    return (
        <div className="h-[calc(100vh-4rem)]">
            <ResizablePanelGroup direction="horizontal">
                <ResizablePanel defaultSize={40} minSize={30} className="bg-background">
                    <EditorPanel project={project} onUpdate={handleUpdate} />
                </ResizablePanel>
                <ResizableHandle />
                <ResizablePanel defaultSize={60} minSize={30} className="bg-slate-50 dark:bg-slate-900">
                    <PreviewPanel project={project} />
                </ResizablePanel>
            </ResizablePanelGroup>
        </div>
    )
}
