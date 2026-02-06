"use client";

import { Project } from "@/lib/types";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";

interface SettingsEditorProps {
    project: Project;
    onUpdate: (updates: Partial<Project>) => void;
}

export function SettingsEditor({ project, onUpdate }: SettingsEditorProps) {
    return (
        <div className="space-y-6">
            <h3 className="text-lg font-medium">Project Settings</h3>
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label>Template Design</Label>
                    <Select
                        value={project.templateId}
                        onValueChange={(v: "minimal" | "corporate") => onUpdate({ templateId: v })}
                    >
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="minimal">Minimal Design</SelectItem>
                            <SelectItem value="corporate">Corporate Design</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Label>Project Name</Label>
                    <Input
                        value={project.name}
                        onChange={(e) => onUpdate({ name: e.target.value })}
                    />
                </div>
                <div className="space-y-2">
                    <Label>Client Name</Label>
                    <Input
                        value={project.clientName}
                        onChange={(e) => onUpdate({ clientName: e.target.value })}
                    />
                </div>
            </div>
        </div>
    );
}
