import { ProjectForm } from "@/components/admin/ProjectForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Acquire New Exhibit — Hall of Project",
};

export default function NewProjectPage() {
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
          ✦ Permanent Collection Acquisition ✦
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
          Acquire New Exhibit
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
          Inscribe a new work of software engineering into the museum registry
        </p>
      </div>

      <ProjectForm isEditing={false} />
    </div>
  );
}
