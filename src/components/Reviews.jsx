import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Star,
  MessageSquareQuote,
  Send,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const REVIEWS_STORAGE_KEY = 'hari_dental_reviews';
const MAX_REVIEWS = 3;
const GOOGLE_RATING_BASE = 4.9;
const GOOGLE_REVIEWS_COUNT = 215;

const INITIAL_GOOGLE_REVIEWS = [
  {
    id: 'google-1',
    name: 'Google Review',
    treatment: '',
    rating: 5,
    comment:
      'Hari Multi-speciality Dental Clinic is an exceptional facility that exceeds expectations in dental care. With state-of-the-art equipment and a highly skilled team, they ensure a comfortable and efficient experience for every patient. The clinic offers a wide range of services, from routine check-ups to advanced treatments. The staff\'s professionalism and dedication to patient comfort are commendable. I highly recommend Hari Multi-speciality Dental Clinic for anyone seeking top-notch dental care!',
    createdAt: 'Google • 5.0 ★',
  },
  {
    id: 'google-2',
    name: 'Google Review',
    treatment: '',
    rating: 5,
    comment:
      'I had a good experience at the Hari Dental clinic. The doctors were friendly, caring and explained the treatment clearly. I am satisfied with the treatment and service.',
    createdAt: 'Google • 5.0 ★',
  },
];

export default function Reviews({ lang, t }) {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const reviewsTrackRef = useRef(null);

  const scrollReviews = (direction) => {
    if (!reviewsTrackRef.current) return;
    reviewsTrackRef.current.scrollBy({
      left: direction * Math.round(window.innerWidth * 0.8),
      behavior: 'smooth',
    });
  };

  const [reviews, setReviews] = useState(() => {
    try {
      const saved = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.slice(-MAX_REVIEWS);
      }
      return INITIAL_GOOGLE_REVIEWS;
    } catch {
      return INITIAL_GOOGLE_REVIEWS;
    }
  });

  const [name, setName] = useState('');
  const [treatment, setTreatment] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [reviews]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          force3D: true,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [lang]);

  const { averageRating, totalReviewsCount } = useMemo(() => {
    const userSubmitted = reviews.filter(
      (item) => item.id !== 'google-1' && item.id !== 'google-2'
    );
    const totalCount = GOOGLE_REVIEWS_COUNT + userSubmitted.length;
    const weightedSum =
      GOOGLE_RATING_BASE * GOOGLE_REVIEWS_COUNT +
      userSubmitted.reduce((acc, item) => acc + Number(item.rating || 0), 0);
    return {
      averageRating: (weightedSum / totalCount).toFixed(1),
      totalReviewsCount: totalCount,
    };
  }, [reviews]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedComment = comment.trim();

    if (!trimmedName || !trimmedComment || rating < 1 || rating > 5) {
      setError(t.reviews.validationError);
      setSubmitted(false);
      return;
    }

    const newReview = {
      id: `${Date.now()}`,
      name: trimmedName,
      treatment: treatment.trim(),
      rating,
      comment: trimmedComment,
      createdAt: new Date().toLocaleDateString(
        lang === 'ta' ? 'ta-IN' : 'en-IN',
        { year: 'numeric', month: 'short', day: 'numeric' }
      ),
    };

    // FIFO queue: keep at most MAX_REVIEWS (3), dropping the oldest first
    setReviews((prev) => [...prev, newReview].slice(-MAX_REVIEWS));
    setName('');
    setTreatment('');
    setRating(5);
    setHoverRating(0);
    setComment('');
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="overflow-x-clip bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="reviews-heading"
    >
      <div ref={contentRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-mint-light px-4 py-1.5 text-xs font-semibold tracking-wider text-teal-primary uppercase sm:text-sm">
              {t.reviews.eyebrow}
            </span>
            <h2
              id="reviews-heading"
              className="font-heading mt-3 text-3xl font-bold text-teal-dark sm:text-4xl lg:text-5xl"
            >
              {t.reviews.title}
            </h2>
            <div className="mt-4 h-1 w-16 rounded-full bg-gold-accent" />
            <p className="mt-4 text-base leading-relaxed text-ink/80 sm:text-lg">
              {t.reviews.subtitle}
            </p>
          </div>

          {/* Live Rating Summary Pill */}
          <div className="inline-flex w-full items-center gap-4 self-start rounded-3xl border border-teal-primary/15 bg-mint-light/70 px-5 py-4 shadow-xs sm:w-auto sm:px-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-gold-accent shadow-xs">
              <Star className="h-6 w-6 fill-gold-accent text-gold-accent" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-teal-primary uppercase">
                {t.reviews.summaryLabel}
              </p>
              <p className="font-heading text-2xl font-bold text-teal-dark">
                {averageRating} / 5
                <span className="ml-2 font-sans text-sm font-medium text-ink/70">
                  ({totalReviewsCount}{' '}
                  {totalReviewsCount === 1
                    ? t.reviews.singleReviewLabel
                    : t.reviews.reviewsCountLabel}
                  )
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Post a Review Form */}
          <form
            onSubmit={handleSubmit}
            className="w-full min-w-0 rounded-3xl border border-teal-primary/12 bg-mint-light/45 p-5 shadow-sm sm:p-8 lg:col-span-5"
          >
            <h3 className="font-heading text-2xl font-bold text-teal-dark">
              {t.reviews.formTitle}
            </h3>

            {/* Star Rating Picker */}
            <div className="mt-5">
              <span className="block text-sm font-semibold text-teal-dark">
                {t.reviews.ratingLabel}
              </span>
              <div
                role="radiogroup"
                aria-label={t.reviews.ratingLabel}
                className="mt-2 inline-flex items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2.5 shadow-xs"
              >
                {[1, 2, 3, 4, 5].map((starValue) => {
                  const active = starValue <= (hoverRating || rating);
                  return (
                    <button
                      key={starValue}
                      type="button"
                      onClick={() => setRating(starValue)}
                      onMouseEnter={() => setHoverRating(starValue)}
                      onMouseLeave={() => setHoverRating(0)}
                      aria-label={`${starValue} / 5`}
                      className="cursor-pointer p-1 transition-transform hover:scale-110 active:scale-95"
                    >
                      <Star
                        className={`h-6 w-6 transition-colors ${
                          active
                            ? 'fill-gold-accent text-gold-accent'
                            : 'text-ink/25'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Name */}
            <div className="mt-4">
              <label
                htmlFor="review-name"
                className="block text-sm font-semibold text-teal-dark"
              >
                {t.reviews.nameLabel}
              </label>
              <input
                id="review-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError('');
                }}
                placeholder={t.reviews.namePlaceholder}
                className="mt-1.5 w-full rounded-2xl border border-teal-primary/20 bg-white px-4 py-3 text-base text-ink focus:border-teal-primary focus:outline-none"
              />
            </div>

            {/* Treatment */}
            <div className="mt-4">
              <label
                htmlFor="review-treatment"
                className="block text-sm font-semibold text-teal-dark"
              >
                {t.reviews.treatmentLabel}
              </label>
              <select
                id="review-treatment"
                value={treatment}
                onChange={(e) => setTreatment(e.target.value)}
                className="mt-1.5 w-full rounded-2xl border border-teal-primary/20 bg-white px-4 py-3 text-base text-ink focus:border-teal-primary focus:outline-none"
              >
                <option value="">{t.reviews.treatmentPlaceholder}</option>
                {t.services.items.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Comment */}
            <div className="mt-4">
              <label
                htmlFor="review-comment"
                className="block text-sm font-semibold text-teal-dark"
              >
                {t.reviews.commentLabel}
              </label>
              <textarea
                id="review-comment"
                rows={4}
                value={comment}
                onChange={(e) => {
                  setComment(e.target.value);
                  setError('');
                }}
                placeholder={t.reviews.commentPlaceholder}
                className="mt-1.5 w-full rounded-2xl border border-teal-primary/20 bg-white px-4 py-3 text-base text-ink focus:border-teal-primary focus:outline-none"
              />
            </div>

            {error && (
              <p className="mt-3 rounded-xl bg-red-50 px-3.5 py-2 text-sm font-medium text-red-700">
                {error}
              </p>
            )}

            {submitted && !error && (
              <p className="mt-3 flex items-center gap-2 rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-teal-primary shadow-xs">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{t.reviews.successMessage}</span>
              </p>
            )}

            <button
              type="submit"
              className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-teal-primary px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-teal-dark active:scale-95"
            >
              <Send className="h-4 w-4 text-gold-accent" />
              <span>{t.reviews.submitButton}</span>
            </button>
          </form>

          {/* Submitted Reviews List */}
          <div className="w-full min-w-0 lg:col-span-7">
            {reviews.length === 0 ? (
              <div className="flex min-h-72 flex-col items-center justify-center rounded-3xl border border-teal-primary/12 bg-mint-light/30 p-8 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-teal-primary shadow-xs">
                  <MessageSquareQuote className="h-7 w-7" />
                </span>
                <h3 className="font-heading mt-5 text-2xl font-bold text-teal-dark">
                  {t.reviews.noReviewsTitle}
                </h3>
                <p className="mt-2 max-w-md text-base text-ink/75">
                  {t.reviews.noReviewsBody}
                </p>
              </div>
            ) : (
              <div>
                <div className="mb-3 flex items-center justify-end gap-2 sm:hidden">
                  <button
                    type="button"
                    onClick={() => scrollReviews(-1)}
                    aria-label="Previous review"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-teal-primary/20 bg-mint-light text-teal-primary shadow-xs active:scale-95"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollReviews(1)}
                    aria-label="Next review"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-teal-primary text-white shadow-xs active:scale-95"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div
                  ref={reviewsTrackRef}
                  className="no-scrollbar touch-scroll-x flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0"
                >
                {[...reviews].reverse().map((item) => (
                  <article
                    key={item.id}
                    className="flex w-[82vw] shrink-0 snap-start flex-col justify-between rounded-3xl border border-teal-primary/12 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:w-auto sm:p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className="flex items-center gap-1"
                          aria-label={`${item.rating} / 5`}
                        >
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-4 w-4 ${
                                star <= item.rating
                                  ? 'fill-gold-accent text-gold-accent'
                                  : 'text-ink/20'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs font-medium text-ink/55">
                          {item.createdAt}
                        </span>
                      </div>

                      <p className="mt-4 text-base leading-relaxed text-ink/85">
                        &ldquo;{item.comment}&rdquo;
                      </p>
                    </div>

                    <div className="mt-5 border-t border-teal-primary/10 pt-3.5">
                      <p className="font-heading text-base font-bold text-teal-dark">
                        {item.name}
                      </p>
                      {item.treatment && (
                        <p className="mt-0.5 text-xs font-semibold text-teal-primary">
                          {item.treatment}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
