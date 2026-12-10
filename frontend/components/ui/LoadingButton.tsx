"use client";

interface Props {
  loading: boolean;
  text: string;
  loadingText: string;
}

export default function LoadingButton({
  loading,
  text,
  loadingText,
}: Props) {
  return (
    <button
      disabled={loading}
      className="
        w-full
        rounded-xl
        bg-blue-700
        py-3
        text-white
        font-medium
        transition
        hover:bg-blue-800
        disabled:opacity-60
      "
    >
      {loading ? loadingText : text}
    </button>
  );
}