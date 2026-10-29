import type { Metadata } from "next";
import RecordingReview from "./RecordingReview";

export const metadata: Metadata = { title: "Voice message review · Matthew McDaniel", robots: { index: false, follow: false } };
export default function ReviewPage() { return <RecordingReview />; }
