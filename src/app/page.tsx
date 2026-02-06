import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex items-center h-16 border-b px-4 md:px-6">
        <div className="flex items-center gap-2 font-bold text-xl">
          <FileText className="w-6 h-6 text-blue-600" />
          QuoterAI
        </div>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link href="/dashboard" className="text-sm font-medium hover:underline underline-offset-4">
            Dashboard
          </Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 flex flex-col items-center text-center px-4 md:px-6">
          <div className="space-y-4 max-w-3xl">
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              Create Professional Quotations in Seconds
            </h1>
            <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
              Use AI to auto-generate line items, customize branding, and export pixel-perfect PDFs.
            </p>
          </div>
          <div className="space-x-4 mt-8">
            <Link href="/dashboard">
              <Button size="lg" className="h-12 px-8">
                Get Started <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/dashboard/projects/new">
              <Button variant="outline" size="lg" className="h-12 px-8">
                New Project
              </Button>
            </Link>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-100 dark:bg-slate-900">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-10 md:grid-cols-3">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-white rounded-full shadow-lg">
                  <FileText className="w-8 h-8 text-blue-500" />
                </div>
                <h2 className="text-xl font-bold">Fast Templates</h2>
                <p className="text-gray-500">Choose from minimal or corporate designs that look great on any device.</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-white rounded-full shadow-lg">
                  <Sparkles className="w-8 h-8 text-purple-500" />
                </div>
                <h2 className="text-xl font-bold">AI Powered</h2>
                <p className="text-gray-500">Describe your project and let AI suggest services, quantities, and rates for you.</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-white rounded-full shadow-lg">
                  <ArrowRight className="w-8 h-8 text-green-500" />
                </div>
                <h2 className="text-xl font-bold">Instant Export</h2>
                <p className="text-gray-500">Download high-quality PDFs instantly correctly formatted for print.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t font-light text-xs text-gray-400">
        <p>© 2026 QuoterAI. All rights reserved.</p>
      </footer>
    </div>
  );
}
