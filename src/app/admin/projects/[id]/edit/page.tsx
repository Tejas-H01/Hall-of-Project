import { notFound } from "next/navigation";
import { getProjectById } from "@/lib/db/queries";
import { ProjectForm } from "@/components/admin/ProjectForm";
import type { Metadata } from "next";

interface EditProjectPageProps {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = {
  title: "Preserve Modifications — Hall of Project",
};

export default async function EditProjectPage({ params }: EditProjectPageProps) {
  const { id } = await params;
  const numId = parseInt(id, 10);

  if (isNaN(numId)) {
    notFound();
  }

  const project = await getProjectById(numId);

  if (!project) {
    notFound();
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#140E0A",
        color: "#E8DDC9",
        padding: "3rem 1.5rem 6rem",
      }}
    >
      <div style={{ maxWidth: "860px", margin: "0 auto", marginBottom: "2rem" }}>
        <div
          style={{
            fontSize: "0.75rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#B28A4A",
            fontFamily: "Inter, sans-serif",
            marginBottom: "0.25rem",
          }}
        >
          ✦ Archival Restoration ✦
        </div>
        <h1
          style={{
            fontFamily: "Cormorant Garamond, Georgia, serif",
            fontSize: "2.5rem",
            fontWeight: 400,
            color: "#F5EAD4",
            margin: 0,
          }}
        >
          Modify Exhibit: {project.title}
        </h1>
        <p
          style={{
            fontSize: "0.95rem",
            color: "#C9B48A",
            fontStyle: "italic",
            fontFamily: "Cormorant Garamond, Georgia, serif",
            margin: "0.25rem 0 0 0",
          }}
        >
          Refine the curatorial statements and catalog data for this work
        </p>
      </div>

      <ProjectForm initialData={project} isEditing={true} />
    </div>
  );
}
