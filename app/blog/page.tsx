import { BlogHero } from "@/components/blog-hero"
import { BlogGrid } from "@/components/blog-grid"
import { BlogSidebar } from "@/components/blog-sidebar"

export default function BlogPage() {
  return (
    <main className="min-h-screen">
      <BlogHero />
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <BlogGrid />
          </div>
          <div>
            <BlogSidebar />
          </div>
        </div>
      </div>
    </main>
  )
}
