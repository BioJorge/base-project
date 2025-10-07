// src/components/GenericNotFound.tsx
"use client";

import { useRouter } from "next/navigation";
import { Button } from "./ui/button";
import Image from "next/image";

export const GenericNotFound = () => {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center h-full min-w-full border shadow-md rounded-sm">
      <Image
        src="/404.svg"
        alt="not found image"
        width={400}
        height={400}
        className=""
      />
      <h2 className="text-2xl font-semibold text-gray-700 mt-4 text-center">
        Page not found
      </h2>
      <p className="text-gray-600 mt-2 mb-4 text-center">
        The page you are looking for does not exist
      </p>
      <Button
        onClick={() => router.push("/")}
        className="cursor-pointer rounded-sm"
      >
        Back to Homepage
      </Button>
    </div>
  );
};
