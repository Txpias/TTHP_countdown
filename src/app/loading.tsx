import Image from "next/image";

export default function Loading() {
  return (
    <div className="grid min-h-svh place-items-center bg-background animate-spin!">
      <Image
      src="/peukku-alex.jpg"
      alt="Loading..."
      width={400}
      height={300}
      />
    </div>
  );
}