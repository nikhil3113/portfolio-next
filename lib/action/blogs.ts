import { db } from "@/lib/prisma";

export async function getBlogs() {
  try {
    const blogs = await db.orm.Blog.where({ isPublished: true })
      .select(
        "id",
        "h1",
        "metaDescription",
        "imageUrl",
        "author",
        "slug",
        "createdAt",
      )
      .orderBy({ createdAt: -1 })
      .all();
    return blogs;
  } catch (error) {
    console.log("Error fetching blogs:", error);
    return [];
  }
}

export async function getLatestBlogs(count = 2) {
  try {
    const blogs = await db.orm.Blog.where({ isPublished: true })
      .select(
        "id",
        "h1",
        "metaDescription",
        "imageUrl",
        "author",
        "slug",
        "createdAt",
      )
      .orderBy({ createdAt: -1 })
      .limit(count)
      .all();
    return blogs;
  } catch (error) {
    console.log("Error fetching latest blogs:", error);
    return [];
  }
}

export async function getPublishedBlogSlugs() {
  try {
    return await db.orm.Blog.where({ isPublished: true })
      .select("slug")
      .all();
  } catch (error) {
    console.error("Error fetching published blog slugs:", error);
    return [];
  }
}

export async function getPublishedBlogsForSitemap() {
  try {
    return await db.orm.Blog.where({ isPublished: true })
      .select("slug", "updatedAt")
      .orderBy({ updatedAt: -1 })
      .all();
  } catch (error) {
    console.error("Error fetching sitemap blogs:", error);
    return [];
  }
}

export async function getBlogBySlug(slug: string) {
  try {
    const blog = await db.orm.Blog.where({
      slug,
      isPublished: true,
    }).first();
    return blog;
  } catch (error) {
    console.log("Error fetching blog by ID:", error);
    return null;
  }
}

export async function getBlogBySlugForPreview(slug: string) {
  try {
    return await db.orm.Blog.where({ slug }).first();
  } catch (error) {
    console.error("Error fetching blog preview:", error);
    return null;
  }
}
