"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { v4 as uuidv4 } from "uuid";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Project, BrandingConfig } from "@/lib/types";
import { saveProject } from "@/lib/projects";

const formSchema = z.object({
    name: z.string().min(2, {
        message: "Project name must be at least 2 characters.",
    }),
    clientName: z.string().min(2, {
        message: "Client name must be at least 2 characters.",
    }),
    description: z.string().optional(),
});

export default function NewProjectPage() {
    const router = useRouter();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            clientName: "",
            description: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log("Form submitted. Values:", values);
        try {
            const newProject: Project = {
                id: uuidv4(),
                name: values.name,
                clientName: values.clientName,
                description: values.description || "",
                items: [],
                branding: {
                    companyName: "My Company",
                    logoPosition: "right",
                } as BrandingConfig,
                templateId: "minimal",
                createdAt: Date.now(),
                updatedAt: Date.now(),
            };

            console.log("Saving project:", newProject);
            saveProject(newProject);
            console.log("Project saved. Redirecting...");
            router.push(`/dashboard/projects/${newProject.id}`);
        } catch (error: any) {
            console.error("Error creating project:", error);
            alert(`Failed to create project: ${error.message}`);
        }
    }

    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Create New Project</CardTitle>
                    <CardDescription>
                        Start a new quotation project. You can use AI to auto-generate the quotation details later.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Project Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Website Redesign for ACME" {...field} />
                                        </FormControl>
                                        <FormDescription>
                                            Internal identifier for this project.
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="clientName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Client Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="ACME Corp" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="description"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Project Description</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="Describe the scope of work (e.g., 'Build a responsive landing page with contact form and dark mode'). This will be used by AI to suggest services."
                                                className="resize-none h-32"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className="flex justify-end gap-x-4">
                                <Button type="button" variant="ghost" onClick={() => router.back()}>Cancel</Button>
                                <Button type="submit">Create Project</Button>
                            </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
}
