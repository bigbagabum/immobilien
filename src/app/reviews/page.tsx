import CreateReviewForm from "@/components/create-review-form";
import Reviews from "@/components/reviews";
import { authOptions } from "@/lib/auth/auth-options";
import { getServerSession } from "next-auth";

export default async function ReviewsPage() {
  const session = await getServerSession(authOptions);

  return (
    <section className="mx-auto max-w-5xl px-4 py-16">
      {session ? (
        <CreateReviewForm />
      ) : (
        <div className="mb-8 rounded-2xl border border-dashed p-6 text-center text-gray-600">
          🔒 Please sign in to leave a review
        </div>
      )}
      <Reviews />
    </section>
  );
}
