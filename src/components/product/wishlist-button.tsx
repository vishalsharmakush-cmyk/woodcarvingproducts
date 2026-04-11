"use client";

import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import { addToWishlist, removeFromWishlist, isWishlisted } from "@/actions/wishlist";
import { getOrCreateSessionId } from "@/lib/session";

const EMOTIONAL_TAGS = [
  "Dream Home",
  "Gift Idea",
  "Office Redesign",
  "Wedding",
  "Anniversary",
  "Saving Up For",
  "Inspiration",
];

interface Props {
  productId: string;
  productName: string;
}

export function WishlistButton({ productId, productName }: Props) {
  const [wishlisted, setWishlisted]   = useState(false);
  const [showModal,  setShowModal]    = useState(false);
  const [tag,        setTag]          = useState("");
  const [note,       setNote]         = useState("");
  const [saving,     setSaving]       = useState(false);
  const [sessionId,  setSessionId]    = useState("");

  useEffect(() => {
    const sid = getOrCreateSessionId();
    setSessionId(sid);
    isWishlisted(sid, productId).then(setWishlisted);
  }, [productId]);

  const handleHeartClick = () => {
    if (wishlisted) {
      handleRemove();
    } else {
      setShowModal(true);
    }
  };

  const handleRemove = async () => {
    await removeFromWishlist(sessionId, productId);
    setWishlisted(false);
  };

  const handleSave = async () => {
    setSaving(true);
    await addToWishlist(sessionId, productId, tag || undefined, note || undefined);
    setWishlisted(true);
    setShowModal(false);
    setSaving(false);
    setTag("");
    setNote("");
  };

  const handleSkip = async () => {
    await addToWishlist(sessionId, productId);
    setWishlisted(true);
    setShowModal(false);
  };

  return (
    <>
      <button
        onClick={handleHeartClick}
        title={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
        className={`flex items-center gap-2 text-sm transition-all duration-300 ${
          wishlisted
            ? "text-gold"
            : "text-silver hover:text-gold"
        }`}
      >
        <Heart
          className={`w-5 h-5 transition-all duration-300 ${
            wishlisted ? "fill-gold stroke-gold scale-110" : "stroke-current"
          }`}
        />
        {wishlisted ? "Saved" : "Save"}
      </button>

      {/* Emotional tag modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 bg-obsidian/70 flex items-center justify-center px-4 animate-fade-in-slow"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-pearl w-full max-w-sm p-8 shadow-2xl border-t-4 border-gold"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-2">
              Saving to Wishlist
            </p>
            <h3 className="font-heading text-2xl text-obsidian mb-1">
              {productName}
            </h3>
            <p className="text-silver text-sm mb-6">
              What does this piece mean to you?
            </p>

            {/* Tag chips */}
            <div className="flex flex-wrap gap-2 mb-5">
              {EMOTIONAL_TAGS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTag(tag === t ? "" : t)}
                  className={`text-xs px-3 py-1.5 border transition-colors ${
                    tag === t
                      ? "border-gold bg-gold/10 text-gold"
                      : "border-silver/30 text-silver hover:border-gold/40 hover:text-ash"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Optional note */}
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a personal note… (optional)"
              rows={2}
              className="w-full border border-silver/30 px-3 py-2 text-sm text-obsidian placeholder-silver focus:outline-none focus:border-gold/50 bg-white resize-none mb-5"
            />

            <div className="flex gap-3">
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex-1 bg-obsidian text-ivory text-sm py-3 hover:bg-charcoal transition-colors"
              >
                {saving ? "Saving…" : "Save to Wishlist"}
              </button>
              <button
                onClick={handleSkip}
                className="text-sm text-silver hover:text-ash transition-colors px-4"
              >
                Skip
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
