export interface QuotationItem {
    id: string;
    description: string;
    quantity: number;
    rate: number;
}

export interface BrandingConfig {
    companyName: string;
    logoUrl?: string;
    primaryColor?: string;
    logoPosition: 'left' | 'center' | 'right';
}

export interface Project {
    id: string;
    name: string;
    clientName: string;
    description: string;
    items: QuotationItem[];
    branding: BrandingConfig;
    templateId: 'minimal' | 'corporate';
    createdAt: number;
    updatedAt: number;
}
