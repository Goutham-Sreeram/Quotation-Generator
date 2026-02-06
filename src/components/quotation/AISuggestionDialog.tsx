"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, Loader2 } from "lucide-react";
import { generateQuotationContent } from "@/lib/gemini";
import { QuotationItem } from "@/lib/types";
import { v4 as uuidv4 } from "uuid";

interface AISuggestionDialogProps {
    description: string;
    onApply: (items: QuotationItem[]) => void;
}

export function AISuggestionDialog({ description, onApply }: AISuggestionDialogProps) {
    const [open, setOpen] = useState(false);
    const [apiKey, setApiKey] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem("gemini-api-key");
        if (stored) setApiKey(stored);
    }, []);

    const handleGenerate = async () => {
        if (!apiKey) return;
        setLoading(true);
        localStorage.setItem("gemini-api-key", apiKey);

        try {
            const result = await generateQuotationContent(description || "Generic web project", apiKey);
            const newItems = result.items.map(i => ({
                id: uuidv4(),
                description: i.description,
                quantity: i.quantity,
                rate: i.rate
            }));
            onApply(newItems);
            setOpen(false);
        } catch (e) {
            console.error(e);
            alert("Failed to generate content. Please check your API key.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="gap-2 border-purple-200 hover:bg-purple-50 hover:text-purple-700">
                    <Sparkles className="w-4 h-4 text-purple-500" /> Auto-Fill with AI
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>AI Auto-Fill</DialogTitle>
                    <DialogDescription>
                        Generate quotation items based on your project description using Google Gemini (Free Tier supported).
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label>Google Gemini API Key</Label>
                        <Input
                            type="password"
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            placeholder="Enter your API Key"
                        />
                        <p className="text-xs text-muted-foreground">
                            Don't have one? <a href="https://aistudio.google.com/app/apikey" target="_blank" className="text-blue-500 underline">Get a free key here</a>. Key is stored locally in your browser.
                        </p>
                    </div>
                </div>
                <DialogFooter>
                    <Button onClick={handleGenerate} disabled={loading || !apiKey} className="bg-purple-600 hover:bg-purple-700 text-white">
                        {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
                        Generate & Apply
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
