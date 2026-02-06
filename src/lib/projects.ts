"use client";

import { Project } from "./types";

const STORAGE_KEY = "quoter-ai-projects";

export function getProjects(): Project[] {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    try {
        const parsed = JSON.parse(data);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        console.error("Failed to parse projects from localStorage", e);
        return [];
    }
}

export function saveProject(project: Project) {
    if (typeof window === "undefined") return;
    const projects = getProjects();
    const existingIndex = projects.findIndex((p) => p.id === project.id);

    if (existingIndex > -1) {
        projects[existingIndex] = project;
    } else {
        projects.push(project);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

export function getProject(id: string): Project | undefined {
    return getProjects().find((p) => p.id === id);
}

export function deleteProject(id: string) {
    if (typeof window === "undefined") return;
    const projects = getProjects();
    const filtered = projects.filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}
