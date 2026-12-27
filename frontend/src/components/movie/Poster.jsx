import Image from "next/image";
export default function Poster({ poster_path, title, className = "" }) {
  return (
    <Image
      unoptimized
      loading="eager"
      width={500}
      height={750}
      src={`https://image.tmdb.org/t/p/w500${poster_path}`}
      alt={title}
      className={`aspect-2/3 object-cover ${className}`}
    />
  );
}
