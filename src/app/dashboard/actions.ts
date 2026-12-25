"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "my-website";
}

export async function createProject(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const description = String(formData.get("description") || "").trim();
  if (name.length < 2 || name.length > 80) throw new Error("Project name must be between 2 and 80 characters.");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const slug = `${slugify(name)}-${crypto.randomUUID().slice(0,6)}`;
  const { error } = await supabase.from("projects").insert({
    owner_id: user.id, name, slug, description,
    site_document: { version: 1, pages: [{ id: "home", path: "/", title: "Home", components: [] }], tokens: {} },
  });
  if (error) throw new Error(error.message);
  revalidatePath("/dashboard");
}
