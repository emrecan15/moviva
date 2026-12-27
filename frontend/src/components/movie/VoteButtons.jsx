"use client";

import { useState, useTransition } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa6";
import { BiDislike, BiSolidDislike } from "react-icons/bi";

import { voteMovieAction } from "@/actions/movieActions";

export default function VoteButtons({ movie, isLoggedIn, onAuthRequired }) {
  const [vote, setVote] = useState(null);
  const [isPending, startTransition] = useTransition();
  const current = vote?.movie === movie ? vote.data : null;
  const likes = current?.likes ?? movie.likes ?? 0;
  const dislikes = current?.dislikes ?? movie.dislikes ?? 0;
  const liked = current?.liked ?? movie.likedByUser ?? false;
  const disliked = current?.disliked ?? movie.dislikedByUser ?? false;

  const handleVote = (type) => {
    if (!isLoggedIn) {
      onAuthRequired();
      return;
    }

    if (isPending) return;

    startTransition(async () => {
      const result = await voteMovieAction(movie.id, type);

      if (!result.success) {
        console.error(result.error);
        return;
      }

      setVote({ movie, data: result.data });
    });
  };

  return (
    <div className="flex items-center justify-around gap-4">
      <button
        type="button"
        disabled={isPending}
        onClick={() => handleVote("like")}
        className={`
          flex items-center gap-1 text-sm
          transition-colors duration-200
          cursor-pointer
          disabled:cursor-not-allowed
          disabled:opacity-50
          ${liked ? "text-danger" : "text-gray-600 hover:text-danger"}
        `}
      >
        {liked ? (
          <FaHeart className="text-lg" />
        ) : (
          <FaRegHeart className="text-lg" />
        )}

        <span className="text-xs font-medium">{likes}</span>
      </button>

      <button
        type="button"
        disabled={isPending}
        onClick={() => handleVote("dislike")}
        className={`
          flex items-center gap-1 text-sm
          transition-colors duration-200
          cursor-pointer
          disabled:cursor-not-allowed
          disabled:opacity-50
          ${disliked ? "text-danger" : "text-gray-600 hover:text-danger"}
        `}
      >
        {disliked ? <BiSolidDislike /> : <BiDislike />}

        <span className="text-xs font-medium">{dislikes}</span>
      </button>
    </div>
  );
}
