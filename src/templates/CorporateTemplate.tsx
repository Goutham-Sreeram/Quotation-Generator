import { Project } from "@/lib/types";

export function CorporateTemplate({ project }: { project: Project }) {
    const total = project.items.reduce((sum, item) => sum + (item.quantity * item.rate), 0);

    return (
        <div className="w-full h-full bg-white text-slate-900 relative flex flex-col" id="quotation-template">
            <div className="bg-slate-900 text-white p-12 flex justify-between items-center">
                <div>
                    {project.branding.logoUrl && (
                        <img src={project.branding.logoUrl} alt="Logo" className="h-12 mb-4 object-contain brightness-0 invert" />
                    )}
                    <h1 className="text-3xl font-bold tracking-tight">{project.branding.companyName || "Your Company"}</h1>
                </div>
                <div className="text-right">
                    <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-1">Quotation</h2>
                    <p className="text-2xl font-mono">#{project.id.slice(0, 8)}</p>
                </div>
            </div>

            <div className="p-12 flex-1">
                <div className="flex justify-between mb-16">
                    <div>
                        <h3 className="text-xs font-bold text-slate-400 uppercase mb-4">Bill To</h3>
                        <p className="text-xl font-bold text-slate-800">{project.clientName}</p>
                        <div className="h-1 w-10 bg-blue-600 mt-2"></div>
                    </div>
                    <div className="text-right">
                        <h3 className="text-xs font-bold text-slate-400 uppercase mb-4">Project Details</h3>
                        <p className="font-medium text-slate-800">{project.name}</p>
                        <p className="text-slate-500 text-sm mt-1">{new Date(project.updatedAt).toLocaleDateString()}</p>
                    </div>
                </div>

                <div className="border rounded-lg overflow-hidden mb-12">
                    <table className="w-full">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="text-left py-4 px-6 font-semibold text-slate-700 text-sm">Description</th>
                                <th className="text-right py-4 px-6 font-semibold text-slate-700 text-sm">Quantity</th>
                                <th className="text-right py-4 px-6 font-semibold text-slate-700 text-sm">Rate</th>
                                <th className="text-right py-4 px-6 font-semibold text-slate-700 text-sm">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {project.items.map(item => (
                                <tr key={item.id}>
                                    <td className="py-4 px-6 text-slate-700">{item.description}</td>
                                    <td className="text-right py-4 px-6 text-slate-700">{item.quantity}</td>
                                    <td className="text-right py-4 px-6 text-slate-700">${item.rate.toFixed(2)}</td>
                                    <td className="text-right py-4 px-6 font-bold text-slate-900">${(item.quantity * item.rate).toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="flex justify-end">
                    <div className="w-1/2 p-6 bg-slate-50 rounded-lg">
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-slate-600 font-medium">Subtotal</span>
                            <span className="font-bold text-slate-800">${total.toFixed(2)}</span>
                        </div>
                        <div className="border-t border-slate-200 mt-4 pt-4 flex justify-between items-center">
                            <span className="text-slate-900 font-extrabold text-xl">Grand Total</span>
                            <span className="text-blue-600 font-extrabold text-2xl">${total.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-slate-100 p-8 text-center text-slate-500 text-sm">
                Thank you for your business.
            </div>
        </div>
    )
}
