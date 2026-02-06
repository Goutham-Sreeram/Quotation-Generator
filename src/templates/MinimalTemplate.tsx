import { Project } from "@/lib/types";

export function MinimalTemplate({ project }: { project: Project }) {
    const total = project.items.reduce((sum, item) => sum + (item.quantity * item.rate), 0);

    return (
        <div className="w-full h-full bg-white text-slate-900 relative p-12" id="quotation-template">
            <div className={`flex justify-between items-start mb-12 ${project.branding.logoPosition === 'center' ? 'flex-col items-center text-center' : ''} ${project.branding.logoPosition === 'right' ? 'flex-row-reverse' : ''}`}>
                <div>
                    {project.branding.logoUrl && (
                        <img src={project.branding.logoUrl} alt="Logo" className="h-16 mb-4 object-contain" />
                    )}
                    <h1 className="text-2xl font-bold">{project.branding.companyName || "Your Company"}</h1>
                </div>
                <div className={`${project.branding.logoPosition === 'center' ? 'mt-8' : 'text-right'}`}>
                    <h2 className="text-4xl font-light text-slate-300 tracking-widest">QUOTATION</h2>
                    <p className="text-slate-400 mt-2">#{project.id.slice(0, 8)}</p>
                    <p className="text-slate-400">{new Date(project.updatedAt).toLocaleDateString()}</p>
                </div>
            </div>

            <div className="mb-12 p-6 bg-slate-50 rounded-lg">
                <h3 className="text-xs font-bold text-slate-500 uppercase mb-2 tracking-wider">Prepared For</h3>
                <p className="text-2xl font-semibold mb-1">{project.clientName}</p>
                <p className="text-slate-600">{project.name}</p>
            </div>

            <table className="w-full mb-12">
                <thead>
                    <tr className="border-b-2 border-slate-900">
                        <th className="text-left py-3 font-semibold text-slate-900 uppercase text-xs tracking-wider">Description</th>
                        <th className="text-right py-3 font-semibold text-slate-900 uppercase text-xs tracking-wider">Qty</th>
                        <th className="text-right py-3 font-semibold text-slate-900 uppercase text-xs tracking-wider">Rate</th>
                        <th className="text-right py-3 font-semibold text-slate-900 uppercase text-xs tracking-wider">Amount</th>
                    </tr>
                </thead>
                <tbody>
                    {project.items.map(item => (
                        <tr key={item.id} className="border-b border-slate-100">
                            <td className="py-4 text-slate-700">{item.description}</td>
                            <td className="text-right py-4 text-slate-700">{item.quantity}</td>
                            <td className="text-right py-4 text-slate-700">${item.rate.toFixed(2)}</td>
                            <td className="text-right py-4 font-medium text-slate-900">${(item.quantity * item.rate).toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="flex justify-end">
                <div className="w-1/2 md:w-1/3">
                    <div className="flex justify-between items-center mb-2 border-b py-2">
                        <span className="text-slate-600">Subtotal</span>
                        <span className="font-semibold">${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                        <span className="text-slate-900 font-bold text-lg">Total</span>
                        <span className="text-slate-900 font-bold text-2xl">${total.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
