"use client";

import { Project } from "@/lib/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ServicesEditor } from "./editors/ServicesEditor";
import { BrandingEditor } from "./editors/BrandingEditor";
import { SettingsEditor } from "./editors/SettingsEditor";

interface EditorPanelProps {
    project: Project;
    onUpdate: (updates: Partial<Project>) => void;
}

export function EditorPanel({ project, onUpdate }: EditorPanelProps) {
    return (
        <div className="h-full flex flex-col bg-white dark:bg-slate-950 border-r">
            <div className="border-b px-4 pt-4">
                <Tabs defaultValue="services" className="w-full">
                    <TabsList className="w-full justify-start mb-0 rounded-b-none border-b-0">
                        <TabsTrigger value="services">Services</TabsTrigger>
                        <TabsTrigger value="branding">Branding</TabsTrigger>
                        <TabsTrigger value="settings">Settings</TabsTrigger>
                    </TabsList>

                    <div className="h-[calc(100vh-10rem)] overflow-y-auto p-4">
                        <TabsContent value="services" className="mt-0">
                            <ServicesEditor project={project} onUpdate={onUpdate} />
                        </TabsContent>
                        <TabsContent value="branding" className="mt-0">
                            <BrandingEditor project={project} onUpdate={onUpdate} />
                        </TabsContent>
                        <TabsContent value="settings" className="mt-0">
                            <SettingsEditor project={project} onUpdate={onUpdate} />
                        </TabsContent>
                    </div>
                </Tabs>
            </div>
        </div>
    );
}
