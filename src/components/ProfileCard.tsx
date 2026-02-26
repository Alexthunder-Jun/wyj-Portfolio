"use client";

import Image from "next/image";
import { useState } from "react";

interface ProfileCardProps {
  name: string;
  title: string;
  avatar: string;
}

export default function ProfileCard({ name, title, avatar }: ProfileCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative w-28 h-28 mb-4 rounded-full overflow-hidden bg-gradient-to-br from-blue-400 to-purple-500">
        {!imgError && (
          <Image
            src={avatar}
            alt={name}
            fill
            className="object-cover"
            onError={() => setImgError(true)}
          />
        )}
        <span className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-white">
          {name.charAt(0)}
        </span>
      </div>
      <h1 className="text-xl font-bold text-gray-900">{name}</h1>
      <p className="mt-1 text-sm text-gray-500">{title}</p>
    </div>
  );
}
