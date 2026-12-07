import Navbar from "@/componts/nav";
import Footer from "@/componts/footer";

import BlogContent from "../blog/[slug]/components/BlogContent.js";
import BlogTOC from "../blog/[slug]/components/BlogTOC.js";
import BlogFAQ from "../blog/[slug]/components/BlogFAQ.js"; // FAQ accordion component

import axios from "axios";
import { notFound, permanentRedirect } from "next/navigation";

import {
  extractHeadings,
  addIdsToHeadings,
} from "../blog/[slug]/utils/blogHelpers";
import { Breadcrumb } from "@/componts/breadcrumb";
import RecentPosts from "../blog/[slug]/components/relative-blog.js";
import { baseUrl } from "@/lib/utils.js";

// Fetch recent blogs excluding the current one
export async function getRecentBlogs(currentSlug) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/city-blogs`, {
      cache: "no-store",
    });

    if (!res.ok) throw new Error("Failed to fetch blogs");

    const data = await res.json();

    const blogs = data.data.products
      .filter((blog) => blog.slug !== currentSlug)
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 7);

    return blogs;
  } catch (error) {
    console.error("Error fetching recent blogs:", error);
    return [];
  }
}

// Fetch a single blog by slug — returns null on failure instead of throwing
const getBlog = async (slug) => {
  try {
    const { data } = await axios.get(
      `${baseUrl}/city-blogs/get-by-slug/${slug}`
    );
    return data.data;
  } catch (error) {
    console.error("Error fetching blog:", error?.response?.status, slug);
    return null;
  }
};

// If a crane page or blog post is requested without its prefix (/slug),
// find where it actually lives so we can 301 to /crane/slug or /blog/slug
// instead of returning a 404.
const findPrefixedPath = async (slug) => {
  const sources = [
    { endpoint: "product-pages", prefix: "/crane/" },
    { endpoint: "blogs", prefix: "/blog/" },
  ];
  for (const { endpoint, prefix } of sources) {
    try {
      const { data } = await axios.get(
        `${baseUrl}/${endpoint}/get-by-slug/${slug}`
      );
      if (data?.data?.slug) return `${prefix}${data.data.slug}`;
    } catch {
      // not found in this source, try the next one
    }
  }
  return null;
};

// Generate page metadata from blog data
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getBlog(slug);

  // Fallback metadata when blog is not found
  if (!data) {
    return {
      title: "Page Not Found",
      description: "The page you are looking for does not exist.",
    };
  }

  return {
    title: data?.meta_title ? data?.meta_title : data?.title,
    description: data?.meta_description,
    keywords: data?.meta_keywords,
    alternates: {
      canonical: `/${data?.slug}`,
    },
    openGraph: {
      title: data?.meta_title ?? data?.title,
      description: data?.meta_description,
      images: data?.image,
      type: "website",
    },
  };
}

export default async function BlogPage({ params }) {
  const { slug } = await params;
  const blog = await getBlog(slug);

  // Not a city page: redirect to /crane/ or /blog/ if it exists there, else 404
  if (!blog) {
    const target = await findPrefixedPath(slug);
    if (target) permanentRedirect(target);
    notFound();
  }

  const recentBlogs = await getRecentBlogs(slug);

  const headings = extractHeadings(blog.content);
  const content = addIdsToHeadings(blog.content, headings);

  return (
    <>
      {/* LocalBusiness / Product JSON-LD schema from API */}
      {blog?.jsonld_schema && (
        <div dangerouslySetInnerHTML={{ __html: blog.jsonld_schema }} />
      )}

      <Navbar />

      <Breadcrumb
        title={blog.title}
        backgroundImage="/img/header1.webp"
        items={[
          {
            label: blog.title,
            href: `/${blog.slug}`,
            isCurrent: true,
          },
        ]}
      />

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 mb-12">
        <div className="mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-4">
            {/* Table of Contents */}
            <BlogTOC
              headings={headings}
              className="order-2 lg:order-1 lg:col-span-3 w-full"
            />

            {/* Main content + FAQ */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <BlogContent
                // title={blog.title}
                content={content}
                img={blog.pictures[0]}
              />

              {/* FAQ accordion rendered below the main content */}
              {blog?.faq?.length > 0 && <BlogFAQ faqs={blog.faq} />}
            </div>

            {/* Recent / Related Posts */}
            <RecentPosts
              blogs={recentBlogs}
              href="/"
              className="order-3 lg:order-3 lg:col-span-3"
            />
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
