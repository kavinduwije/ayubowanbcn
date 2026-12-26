import { UserRound } from "lucide-react";
import { reviewInitials } from "@/lib/reviews";

/** Profile picture, or the first letters of the first and last name when there is none. */
export function ReviewAvatar({ firstName, lastName, src }: { firstName: string; lastName: string; src?: string }) {
  return <span className="review-avatar" aria-hidden="true">{src ? <img src={src} alt="" width="64" height="64" loading="lazy"/> : reviewInitials(firstName, lastName) || <UserRound size={28}/>}</span>;
}
