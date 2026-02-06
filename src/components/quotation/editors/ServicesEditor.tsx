"use client";

import { Project, QuotationItem } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Trash2 } from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import { AISuggestionDialog } from "../AISuggestionDialog";

interface ServicesEditorProps {
    project: Project;
    onUpdate: (updates: Partial<Project>) => void;
}

export function ServicesEditor({ project, onUpdate }: ServicesEditorProps) {
    const updateItem = (id: string, field: keyof QuotationItem, value: any) => {
        const newItems = project.items.map(item => {
            if (item.id === id) {
                return { ...item, [field]: value };
            }
            return item;
        });
        onUpdate({ items: newItems });
    };

    const addItem = () => {
        const newItem: QuotationItem = {
            id: uuidv4(),
            description: "",
            quantity: 1,
            rate: 0
        };
        onUpdate({ items: [...project.items, newItem] });
    };

    const deleteItem = (id: string) => {
        onUpdate({ items: project.items.filter(i => i.id !== id) });
    };

    const calculateTotal = () => {
        return project.items.reduce((acc, item) => acc + (item.quantity * item.rate), 0);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Services & Pricing</h3>
                <div className="flex gap-2">
                    <AISuggestionDialog
                        description={project.description}
                        onApply={(newItems) => onUpdate({ items: [...project.items, ...newItems] })}
                    />
                    <Button onClick={addItem} size="sm">
                        <Plus className="w-4 h-4 mr-2" /> Add Item
                    </Button>
                </div>
            </div>

            <div className="border rounded-md">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[40%]">Description</TableHead>
                            <TableHead className="w-[15%]">Qty</TableHead>
                            <TableHead className="w-[20%]">Rate</TableHead>
                            <TableHead className="w-[20%]">Amount</TableHead>
                            <TableHead className="w-[5%]"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {project.items.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center text-muted-foreground h-24">
                                    No services added. Click "Add Item" to start.
                                </TableCell>
                            </TableRow>
                        )}
                        {project.items.map((item) => (
                            <TableRow key={item.id}>
                                <TableCell>
                                    <Input
                                        value={item.description}
                                        onChange={(e) => updateItem(item.id, "description", e.target.value)}
                                        placeholder="Service description"
                                    />
                                </TableCell>
                                <TableCell>
                                    <Input
                                        type="number"
                                        min="1"
                                        value={item.quantity}
                                        onChange={(e) => updateItem(item.id, "quantity", parseFloat(e.target.value) || 0)}
                                    />
                                </TableCell>
                                <TableCell>
                                    <Input
                                        type="number"
                                        min="0"
                                        value={item.rate}
                                        onChange={(e) => updateItem(item.id, "rate", parseFloat(e.target.value) || 0)}
                                    />
                                </TableCell>
                                <TableCell className="font-medium">
                                    ${(item.quantity * item.rate).toFixed(2)}
                                </TableCell>
                                <TableCell>
                                    <Button variant="ghost" size="icon" onClick={() => deleteItem(item.id)}>
                                        <Trash2 className="w-4 h-4 text-destructive" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            <div className="flex justify-end pr-12">
                <div className="text-right">
                    <p className="text-sm text-muted-foreground">Subtotal</p>
                    <p className="text-2xl font-bold">${calculateTotal().toFixed(2)}</p>
                </div>
            </div>
        </div>
    );
}
