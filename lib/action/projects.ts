"use server";

import { db } from "@/lib/prisma";

export async function getProjects() {
  try {
    const projects = await db.orm.Project.where({ hidden: false })
      .orderBy({ createdAt: -1 })
      .all();

    const mappedProjects = projects.map((project) => ({
      id: project.id,
      title: project.title,
      description: project.description,
      image: project.imageUrl,
      tags: [...project.tags],
      siteLink: project.siteLink,
      githubLink: project.githubLink,
    }));
    return mappedProjects;
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
}
