"use client";
import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { ReviewAvatar } from "./review-avatar";
import type { ManagedReview } from "@/lib/reviews";

export function ReviewManager({ csrf }: { csrf: string }) {
  const [reviews, setReviews] = useState<ManagedReview[] | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState("");
  const load = useCallback(async () => {
    setError("");
    try {
      const response = await fetch("/api/studio/reviews", { cache: "no-store" });
      if (!response.ok) throw new Error();
      setReviews((await response.json()).reviews);
    } catch { setError("Could not load reviews. Please refresh."); }
  }, []);
  useEffect(() => { void load(); }, [load]);
  async function change(review: ManagedReview, status?: "published" | "hidden") {
    if (!status && !window.confirm(`Delete ${review.firstName} ${review.lastName}’s review for good? This cannot be undone.`)) return;
    setSaving(review.id); setError("");
    try {
      const response = await fetch("/api/studio/reviews", { method: status ? "PATCH" : "DELETE", headers: { "Content-Type": "application/json", "X-CSRF-Token": csrf }, body: JSON.stringify(status ? { id: review.id, status } : { id: review.id }) });
      if (!response.ok) throw new Error((await response.json().catch(() => ({}))).error);
      setReviews(current => current?.flatMap(item => item.id !== review.id ? [item] : status ? [{ ...item, status }] : []) ?? null);
    } catch (failure) { setError(failure instanceof Error && failure.message ? failure.message : "Could not update this review."); }
    finally { setSaving(""); }
  }
  const card = (review: ManagedReview) => <article key={review.id} className="lead-card review-admin-card">
    <div className="review-author"><ReviewAvatar firstName={review.firstName} lastName={review.lastName} src={review.hasPhoto ? `/api/studio/reviews?photo=${review.id}` : undefined}/><div><strong>{review.firstName} {review.lastName}</strong><span>{review.status === "pending" ? "Waiting for approval" : review.status === "published" ? "On the website" : "Hidden"} · {new Date(review.createdAt).toLocaleString()}</span></div></div>
    <p className="lead-message">{review.review}</p>
    <div className="lead-contact"><a href={`mailto:${review.email}`}>{review.email}<ArrowUpRight size={15}/></a><a href={`tel:${review.phone.replace(/[^+\d]/g, "")}`}>{review.phone}</a></div>
    <div className="review-admin-actions">{review.status !== "published" && <button className="button button-dark" disabled={saving === review.id} onClick={() => void change(review, "published")}>Publish</button>}{review.status !== "hidden" && <button className="button button-outline" disabled={saving === review.id} onClick={() => void change(review, "hidden")}>Hide</button>}<button className="button button-outline" disabled={saving === review.id} onClick={() => void change(review)}>Delete</button></div>
  </article>;
  const pending = reviews?.filter(review => review.status === "pending") ?? [];
  const handled = reviews?.filter(review => review.status !== "pending") ?? [];
  return <section className="review-manager" aria-labelledby="review-manager-title">
    <h2 id="review-manager-title">Traveller reviews</h2>
    {error && <p role="alert" className="form-error">{error} <button type="button" onClick={() => void load()}>Try again</button></p>}
    {reviews === null ? !error && <p className="loading-state"><LoaderCircle className="spinner" size={20}/>Loading reviews…</p> : <>
      <p>{pending.length ? `${pending.length} waiting for your approval. Nothing appears on the website until you publish it.` : "No reviews are waiting for approval."}</p>
      {pending.length > 0 && <div className="lead-list">{pending.map(card)}</div>}
      {handled.length > 0 && <details><summary>Published and hidden reviews ({handled.length})</summary><div className="lead-list">{handled.map(card)}</div></details>}
    </>}
  </section>;
}
