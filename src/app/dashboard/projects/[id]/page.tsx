import { QuotationBuilder } from "@/components/quotation/QuotationBuilder";

interface PageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function ProjectEditorPage(props: PageProps) {
    const params = await props.params;
    return <QuotationBuilder projectId={params.id} />;
}
