/* Data-access layer. Uses the shared Supabase backend when configured, otherwise DEMO data from data.js.
   Only PUBLISHED content is ever requested; database policies enforce this server-side too. */
window.CM_API = (() => {
  const C = window.CM_CONFIG, D = window.CM_DATA, url = (C.SUPABASE_URL || "").replace(/\/$/, ""), key = C.SUPABASE_ANON_KEY || "", live = !!(url && key);
  const H = { apikey: key, Authorization: "Bearer " + key };
  const get = async p => { const r = await fetch(url + "/rest/v1/" + p, { headers: H, cache: "no-store" }); if (!r.ok) throw new Error("HTTP " + r.status); return r.json() };
  return {
    isConnected: () => live,
    getProjects: async () => live ? (await get("projects?select=*&status=eq.published&order=display_order.asc,created_at.desc")).map(p => ({ id: p.id, title: p.title, client: p.client_name, category: p.category, cover: p.cover_image_url, images: p.gallery_images || [], description: p.short_description, fullDescription: p.full_description, videoUrl: p.video_url, projectUrl: p.project_url, services: p.services || [], date: p.project_date, featured: p.featured })) : D.projects.filter(p => p.published),
    getTestimonials: async () => live ? (await get("testimonials?select=*&status=eq.published&order=display_order.asc,created_at.desc")).map(t => ({ id: t.id, name: t.client_name, business: t.business_name, title: t.title, text: t.testimonial_text, avatar: t.image_url, rating: t.rating, service: t.service, date: t.testimonial_date, featured: t.featured })) : D.testimonials.filter(t => t.published),
    getFeedback: async () => live ? (await get("customer_feedback?select=id,customer_name,business_name,rating,service,review_text,image_url,created_at&status=eq.published&order=created_at.desc")).map(f => ({ id: f.id, name: f.customer_name, business: f.business_name, service: f.service, rating: f.rating, text: f.review_text, image: f.image_url, date: f.created_at })) : D.feedback,
    // Customer feedback is saved as "pending" by the database. It is never published automatically.
    submitFeedback: async f => {
      if (!live) throw new Error("not_configured");
      const id = crypto.randomUUID(); let image = null;
      if (f.file) {
        const ext = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }[f.file.type], path = "feedback/" + id + "." + ext;
        const u = await fetch(url + "/storage/v1/object/feedback-images/" + path, { method: "POST", headers: { ...H, "Content-Type": f.file.type, "x-upsert": "false" }, body: f.file });
        if (!u.ok) throw new Error("upload_failed"); image = url + "/storage/v1/object/public/feedback-images/" + path;
      }
      const J = { ...H, "Content-Type": "application/json", Prefer: "return=minimal" };
      const r = await fetch(url + "/rest/v1/customer_feedback", { method: "POST", headers: J, body: JSON.stringify({ id, customer_name: f.name, business_name: f.business || null, rating: f.rating, service: f.service || null, review_text: f.text, image_url: image }) });
      if (!r.ok) throw new Error("HTTP " + r.status);
      if (f.email) await fetch(url + "/rest/v1/feedback_private", { method: "POST", headers: J, body: JSON.stringify({ feedback_id: id, email_private: f.email }) }).catch(() => {});
    }
  };
})();
