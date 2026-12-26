import { acc } from "@prisma/orm-mongo/query-builder";
import { db } from "@/lib/prisma";

export type AdminCounts = {
  totalProjects: number;
  totalBlogs: number;
};

export type TopBlog = {
  id: string;
  h1: string;
  slug: string;
  views: number;
  isPublished: boolean;
};

export type DashboardStats = AdminCounts & {
  hiddenProjects: number;
  publishedBlogs: number;
  draftBlogs: number;
  totalViews: number;
  topBlogs: TopBlog[];
};

export async function getAdminCounts(): Promise<AdminCounts> {
  const runtime = await db.runtime();
  const [projectCounts, blogCounts] = await Promise.all([
    runtime.query(db.query.from("Project").count("total").build()),
    runtime.query(db.query.from("Blog").count("total").build()),
  ]);

  return {
    totalProjects: projectCounts[0]?.total ?? 0,
    totalBlogs: blogCounts[0]?.total ?? 0,
  };
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const runtime = await db.runtime();
  const [
    projectCounts,
    hiddenProjectCounts,
    blogCounts,
    publishedBlogCounts,
    viewTotals,
    topBlogs,
  ] = await Promise.all([
    runtime.query(db.query.from("Project").count("total").build()),
    runtime.query(
      db.query
        .from("Project")
        .match((f) => f.hidden.eq(true))
        .count("total")
        .build(),
    ),
    runtime.query(db.query.from("Blog").count("total").build()),
    runtime.query(
      db.query
        .from("Blog")
        .match((f) => f.isPublished.eq(true))
        .count("total")
        .build(),
    ),
    runtime.query(
      db.query
        .from("Blog")
        .group((f) => ({ _id: null, total: acc.sum(f.views) }))
        .build(),
    ),
    db.orm.Blog.orderBy({ views: -1 })
      .limit(5)
      .select("id", "h1", "slug", "views", "isPublished")
      .all(),
  ]);

  const totalProjects = projectCounts[0]?.total ?? 0;
  const hiddenProjects = hiddenProjectCounts[0]?.total ?? 0;
  const totalBlogs = blogCounts[0]?.total ?? 0;
  const publishedBlogs = publishedBlogCounts[0]?.total ?? 0;
  const totalViews = Number(viewTotals[0]?.total ?? 0);

  return {
    totalProjects,
    totalBlogs,
    hiddenProjects,
    publishedBlogs,
    draftBlogs: totalBlogs - publishedBlogs,
    totalViews,
    topBlogs: topBlogs.map((blog) => ({
      id: blog.id,
      h1: blog.h1,
      slug: blog.slug,
      views: blog.views,
      isPublished: blog.isPublished,
    })),
  };
}
