"use client";

import { Project, BrandingConfig } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface BrandingEditorProps {
    project: Project;
    onUpdate: (updates: Partial<Project>) => void;
}

export function BrandingEditor({ project, onUpdate }: BrandingEditorProps) {
    const updateBranding = (field: keyof BrandingConfig, value: any) => {
        onUpdate({ branding: { ...project.branding, [field]: value } });
    };

    return (
        <div className="space-y-6">
            <h3 className="text-lg font-medium">Branding Configuration</h3>
            <div className="grid gap-4">
                <div className="space-y-2">
                    <Label>Company Name</Label>
                    <Input
                        value={project.branding.companyName}
                        onChange={(e) => updateBranding("companyName", e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label>Logo URL</Label>
                    <Input
                        value={project.branding.logoUrl || ""}
                        onChange={(e) => updateBranding("logoUrl", e.target.value)}
                        placeholder="https://example.com/logo.png"
                    />
                </div>
                <div className="space-y-2">
                    <Label>Logo Position</Label>
                    <Select
                        value={project.branding.logoPosition}
                        onValueChange={(v: any) => updateBranding("logoPosition", v)}
                    >
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="left">Left</SelectItem>
                            <SelectItem value="center">Center</SelectItem>
                            <SelectItem value="right">Right</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
        </div>
    );
}
