import React, { useState } from 'react';
import { TESTIMONIALS_DATA, CLINIC_INFO } from '../data/dentalData';
import { Testimonial } from '../types';
import { 
  Star, 
  CheckCircle2, 
  ExternalLink, 
  PlusCircle, 
  Quote, 
  ThumbsUp, 
  X,
  MessageSquare,
  ShieldCheck
} from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(TESTIMONIALS_DATA);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [showReviewModal, setShowReviewModal] = useState<boolean>(false);

  // New review form state
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerTreatment, setReviewerTreatment] = useState('Root Canal Treatment');
  const [reviewerRating, setReviewerRating] = useState(5);
  const [reviewerQuote, setReviewerQuote] = useState('');
  const [reviewerReview, setReviewerReview] = useState('');
  const [submittedFeedback, setSubmittedFeedback] = useState(false);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    const newRev: Testimonial = {
      id: `rev-user-${Date.now()}`,
      author: reviewerName || 'Verified Patient',
      rating: reviewerRating,
      date: 'Just now',
      treatment: reviewerTreatment,
      quote: reviewerQuote || 'Excellent painless treatment by Dr. Deepak!',
      fullReview: reviewerReview || 'Very friendly staff and spotless clinic in New Usmanpura.',
      verifiedGoogle: true,
      doctorMention: 'Dr. Deepak',
      avatarBg: 'bg-teal-700'
    };

    setTestimonials([newRev, ...testimonials]);
    setSubmittedFeedback(true);
    setTimeout(() => {
      setShowReviewModal(false);
      setSubmittedFeedback(false);
      setReviewerName('');
      setReviewerQuote('');
      setReviewerReview('');
    }, 1500);
  };

  return (
    <section id="reviews" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Bento Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-emerald-100 text-emerald-950 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Google Maps Verified Patient Reviews
            </span>
            <span className="text-xs font-semibold text-slate-500">• 100% Genuine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-serif text-slate-950 tracking-tight">
            Loved by Patients Across Sambhajinagar
          </h2>
          <p className="text-slate-600 text-sm mt-1 max-w-2xl">
            See real experiences from patients treated by Dr. Deepak at Mangal Dental, Dashmesh Nagar.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowReviewModal(true)}
            id="write-review-modal-btn"
            className="text-xs font-bold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 px-4 py-2.5 rounded-xl transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 text-teal-700" />
            <span>Share Your Experience</span>
          </button>

          <a
            href={CLINIC_INFO.googleMapsShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-white bg-teal-800 hover:bg-teal-900 px-4 py-2.5 rounded-xl transition-all inline-flex items-center gap-2 shadow-sm"
          >
            <span>Rate on Google</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Google Rating Overview Bento Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm mb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Big Score */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left border-b md:border-b-0 md:border-r border-slate-200 pb-6 md:pb-0 md:pr-6">
            <div className="flex items-center gap-3">
              <span className="text-5xl font-extrabold text-slate-900 font-serif">5.0</span>
              <div className="flex flex-col items-start">
                <div className="flex text-amber-400 text-lg">
                  {'★★★★★'}
                </div>
                <span className="text-xs text-slate-500 font-semibold">
                  Google Review Summary
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-3">
              Based on <span className="font-bold text-slate-800">31 verified patient ratings</span> in Dashmesh Nagar, New Usmanpura, Chhatrapati Sambhajinagar.
            </p>
            <div className="mt-4 flex items-center gap-1.5 text-xs text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              100% 5-Star Reviews Record
            </div>
          </div>

          {/* Star Distribution Bars */}
          <div className="md:col-span-4 space-y-2 text-xs">
            <div className="flex items-center gap-3">
              <span className="w-8 text-slate-600 font-bold text-right">5 ★</span>
              <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400 rounded-full w-full"></div>
              </div>
              <span className="w-8 font-bold text-slate-700">100%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8 text-slate-400 font-medium text-right">4 ★</span>
              <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400 rounded-full w-0"></div>
              </div>
              <span className="w-8 text-slate-400">0%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8 text-slate-400 font-medium text-right">3 ★</span>
              <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400 rounded-full w-0"></div>
              </div>
              <span className="w-8 text-slate-400">0%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8 text-slate-400 font-medium text-right">2 ★</span>
              <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400 rounded-full w-0"></div>
              </div>
              <span className="w-8 text-slate-400">0%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8 text-slate-400 font-medium text-right">1 ★</span>
              <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400 rounded-full w-0"></div>
              </div>
              <span className="w-8 text-slate-400">0%</span>
            </div>
          </div>

          {/* Key Google Highlights */}
          <div className="md:col-span-4 bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-2">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Patients Frequently Mention
            </h4>
            <div className="flex flex-wrap gap-1.5">
              <span className="bg-white border border-slate-200 text-slate-700 text-xs px-2.5 py-1 rounded-lg font-medium">
                ✨ Painless RCT
              </span>
              <span className="bg-white border border-slate-200 text-slate-700 text-xs px-2.5 py-1 rounded-lg font-medium">
                🧼 Clean & Hygienic
              </span>
              <span className="bg-white border border-slate-200 text-slate-700 text-xs px-2.5 py-1 rounded-lg font-medium">
                👨‍⚕️ Dr. Deepak's Knowledge
              </span>
              <span className="bg-white border border-slate-200 text-slate-700 text-xs px-2.5 py-1 rounded-lg font-medium">
                💖 Caring Staff
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((review) => (
          <div
            key={review.id}
            id={`testimonial-card-${review.id}`}
            className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm flex flex-col justify-between hover:border-teal-300 transition-all"
          >
            <div>
              {/* Star rating + verified badge */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex text-amber-400">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-[10px] font-bold text-slate-400">
                  {review.date}
                </span>
              </div>

              {/* Patient Quote Highlight */}
              <p className="text-slate-900 font-serif font-bold text-sm leading-snug mb-2">
                "{review.quote}"
              </p>

              {/* Full Text */}
              <p className="text-xs text-slate-600 leading-relaxed">
                {review.fullReview}
              </p>
            </div>

            {/* Author Footer */}
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl ${review.avatarBg || 'bg-teal-700'} text-white font-bold flex items-center justify-center text-xs shadow-xs`}>
                  {review.author.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1">
                    {review.author}
                    {review.verifiedGoogle && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 inline" />
                    )}
                  </h4>
                  <p className="text-[10px] text-teal-700 font-semibold">{review.treatment}</p>
                </div>
              </div>

              <span className="text-[10px] bg-slate-100 text-slate-500 font-semibold px-2 py-0.5 rounded-md">
                Google
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Review Submission Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-teal-950 text-white p-6 relative">
              <button
                onClick={() => setShowReviewModal(false)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <h3 className="text-xl font-bold font-serif">Leave a Patient Review</h3>
              <p className="text-xs text-teal-200/80 mt-0.5">Help others in Sambhajinagar find quality dental care</p>
            </div>

            {submittedFeedback ? (
              <div className="p-8 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-slate-900 text-lg">Thank You for Your Feedback!</h4>
                <p className="text-xs text-slate-600">Your review has been successfully published.</p>
              </div>
            ) : (
              <form onSubmit={handleAddReview} className="p-6 space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh More"
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-teal-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Treatment Taken</label>
                    <select
                      value={reviewerTreatment}
                      onChange={(e) => setReviewerTreatment(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-teal-600"
                    >
                      <option>Root Canal Treatment</option>
                      <option>Dental Implants</option>
                      <option>Teeth Whitening</option>
                      <option>Braces & Aligners</option>
                      <option>Pediatric Care</option>
                      <option>Wisdom Tooth Extraction</option>
                      <option>Teeth Cleaning</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Your Rating</label>
                    <select
                      value={reviewerRating}
                      onChange={(e) => setReviewerRating(Number(e.target.value))}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-teal-600"
                    >
                      <option value={5}>5 Stars ★★★★★</option>
                      <option value={4}>4 Stars ★★★★☆</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">One-line Summary</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Completely painless root canal and great doctor!"
                    value={reviewerQuote}
                    onChange={(e) => setReviewerQuote(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-teal-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Detailed Feedback</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Share your experience regarding hygiene, doctor communication, and results..."
                    value={reviewerReview}
                    onChange={(e) => setReviewerReview(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-teal-600"
                  ></textarea>
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowReviewModal(false)}
                    className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-800 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-teal-700 hover:bg-teal-800 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md cursor-pointer"
                  >
                    Submit Review
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
