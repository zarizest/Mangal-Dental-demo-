import React, { useState } from 'react';
import { 
  Star, 
  Quote, 
  CheckCircle, 
  ThumbsUp, 
  MessageSquare, 
  ExternalLink, 
  Award,
  Sparkles,
  Plus
} from 'lucide-react';
import { CLINIC_REVIEWS, CLINIC_INFO, GoogleReview } from '../data/clinicData';

export const PatientTestimonials: React.FC = () => {
  const [reviewsList, setReviewsList] = useState<GoogleReview[]>(CLINIC_REVIEWS);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [showAddReviewModal, setShowAddReviewModal] = useState<boolean>(false);
  const [likedReviews, setLikedReviews] = useState<Record<string, boolean>>({});

  // New review form state
  const [newAuthor, setNewAuthor] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newTreatment, setNewTreatment] = useState('Dental Treatment');
  const [newReviewText, setNewReviewText] = useState('');
  const [newDoctorMention, setNewDoctorMention] = useState('Dr. Deepak');

  const filteredReviews = reviewsList.filter((rev) => {
    if (selectedFilter === 'all') return true;
    return rev.treatment.toLowerCase().includes(selectedFilter.toLowerCase());
  });

  const handleLike = (id: string) => {
    setLikedReviews((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newReviewText.trim()) return;

    const created: GoogleReview = {
      id: 'rev-user-' + Date.now(),
      author: newAuthor.trim(),
      rating: newRating,
      timeAgo: 'Just now',
      badge: 'Verified Patient',
      reviewText: newReviewText.trim(),
      doctorMention: newDoctorMention,
      treatment: newTreatment,
      likes: 1,
    };

    setReviewsList([created, ...reviewsList]);
    setShowAddReviewModal(false);
    setNewAuthor('');
    setNewReviewText('');
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 pb-12">
      {/* Google Rating Overview Banner (Bento style) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main rating score card */}
        <div className="lg:col-span-5 bg-slate-900 rounded-3xl p-6 sm:p-8 text-white flex flex-col justify-between relative overflow-hidden shadow-lg">
          <div className="absolute top-0 right-0 w-48 h-48 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-center gap-2 text-teal-400 text-xs font-bold uppercase tracking-widest">
              <Award className="w-4 h-4" />
              <span>Google Verified Reviews</span>
            </div>
            <div className="flex items-baseline gap-3 mt-4">
              <span className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white">5.0</span>
              <div className="flex flex-col">
                <div className="flex text-amber-400 text-lg">
                  {'★'.repeat(5)}
                </div>
                <span className="text-xs text-slate-400 mt-0.5">Based on 31 verified reviews</span>
              </div>
            </div>
            <p className="text-slate-300 text-sm mt-4 leading-relaxed">
              &ldquo;Professional treatment, hygienic clinic, and caring staff. Doctor Deepak understands patient needs and ensures a 100% painless experience.&rdquo;
            </p>
          </div>

          <div className="pt-6 border-t border-slate-800 flex items-center justify-between mt-6">
            <a
              id="google-review-source-btn"
              href={CLINIC_INFO.shareLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-teal-400 hover:text-teal-300 text-xs font-bold transition-colors"
            >
              <span>View on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              id="write-patient-review-btn"
              onClick={() => setShowAddReviewModal(true)}
              className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Share Feedback</span>
            </button>
          </div>
        </div>

        {/* Rating Breakdown Highlights */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-800">Why Patients Trust Mangal Dental</h3>
            <p className="text-slate-500 text-xs mt-1">Key highlights mentioned by patients in Sambhajinagar</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
              <div className="p-4 bg-teal-50/70 border border-teal-100 rounded-2xl">
                <div className="text-2xl font-extrabold text-teal-900">100%</div>
                <div className="text-xs font-bold text-teal-800 mt-1">Painless Root Canals</div>
                <p className="text-[11px] text-teal-700/80 mt-1">Advanced rotary endodontics with computer numbing.</p>
              </div>

              <div className="p-4 bg-blue-50/70 border border-blue-100 rounded-2xl">
                <div className="text-2xl font-extrabold text-blue-900">10:30 PM</div>
                <div className="text-xs font-bold text-blue-800 mt-1">Late Evening Hours</div>
                <p className="text-[11px] text-blue-700/80 mt-1">Convenient appointments after working office hours.</p>
              </div>

              <div className="p-4 bg-amber-50/70 border border-amber-100 rounded-2xl">
                <div className="text-2xl font-extrabold text-amber-900">5-Tier</div>
                <div className="text-xs font-bold text-amber-800 mt-1">Hospital Grade Sterility</div>
                <p className="text-[11px] text-amber-700/80 mt-1">Class-B vacuum autoclave on 100% instruments.</p>
              </div>
            </div>
          </div>

          {/* Treatment Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pt-4 border-t border-slate-100 mt-5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0">
              Filter:
            </span>
            {[
              { id: 'all', label: 'All Reviews' },
              { id: 'root canal', label: 'Root Canal' },
              { id: 'implants', label: 'Dental Implants' },
              { id: 'whitening', label: 'Whitening & Cleaning' },
              { id: 'pediatric', label: 'Pediatric Care' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setSelectedFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  selectedFilter === f.id
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredReviews.map((rev) => (
          <div
            key={rev.id}
            id={`review-card-${rev.id}`}
            className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
          >
            <div>
              {/* Top rating and badge */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex text-amber-400 text-sm">
                  {'★'.repeat(rev.rating)}
                </div>
                <span className="text-[11px] font-semibold text-slate-400">{rev.timeAgo}</span>
              </div>

              {/* Treatment Tag */}
              <div className="mt-2.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                  <CheckCircle className="w-3 h-3 text-teal-600" />
                  {rev.treatment}
                </span>
              </div>

              {/* Review Quote */}
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed mt-3">
                &ldquo;{rev.reviewText}&rdquo;
              </p>

              {/* Doctor mention highlight */}
              {rev.doctorMention && (
                <div className="mt-3 text-[11px] font-medium text-slate-500 bg-slate-50 p-2 rounded-xl border border-slate-100">
                  Special mention: <strong className="text-teal-900 font-semibold">{rev.doctorMention}</strong>
                </div>
              )}

              {/* Clinic Response if present */}
              {rev.ownerResponse && (
                <div className="mt-3 bg-teal-50/80 border-l-2 border-teal-600 p-2.5 rounded-r-xl text-xs">
                  <div className="text-[10px] font-bold uppercase text-teal-800">Response from Mangal Dental</div>
                  <p className="text-[11px] text-teal-950 mt-0.5">{rev.ownerResponse}</p>
                </div>
              )}
            </div>

            {/* Author Footer */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-teal-700 text-white font-bold text-xs flex items-center justify-center">
                  {rev.author.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">{rev.author}</h4>
                  <p className="text-[10px] text-slate-400">{rev.badge || 'Verified Google Review'}</p>
                </div>
              </div>

              <button
                onClick={() => handleLike(rev.id)}
                className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg transition-colors ${
                  likedReviews[rev.id]
                    ? 'text-teal-700 bg-teal-50 font-bold'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>{rev.likes + (likedReviews[rev.id] ? 1 : 0)}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Review Modal */}
      {showAddReviewModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowAddReviewModal(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-slate-200 shadow-2xl space-y-5 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900">Share Your Experience</h3>
              <button
                onClick={() => setShowAddReviewModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddReview} className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  Your Rating
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setNewRating(star)}
                      className={`text-2xl transition-transform ${
                        star <= newRating ? 'text-amber-400 scale-110' : 'text-slate-300'
                      }`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  placeholder="e.g. Anand Kulkarni"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  Treatment Received
                </label>
                <select
                  value={newTreatment}
                  onChange={(e) => setNewTreatment(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-600 focus:bg-white"
                >
                  <option value="Single Sitting Root Canal">Single Sitting Root Canal</option>
                  <option value="Titanium Dental Implants">Titanium Dental Implants</option>
                  <option value="Laser Teeth Whitening">Laser Teeth Whitening</option>
                  <option value="Clear Aligners / Braces">Clear Aligners / Braces</option>
                  <option value="Pediatric Dental Care">Pediatric Dental Care</option>
                  <option value="Ultrasonic Cleaning">Ultrasonic Cleaning</option>
                  <option value="Wisdom Tooth Extraction">Wisdom Tooth Extraction</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  Review &amp; Feedback *
                </label>
                <textarea
                  rows={4}
                  required
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  placeholder="Tell us about Dr. Deepak’s treatment, painlessness, clinic hygiene, and staff..."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-600 focus:bg-white"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddReviewModal(false)}
                  className="flex-1 py-3 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 rounded-xl shadow-md shadow-teal-600/20"
                >
                  Post Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
