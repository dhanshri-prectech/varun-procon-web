"use client";

import React from "react";
import Link from "next/link";

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              IODoc
            </Link>
            <nav className="hidden md:flex ml-10 space-x-8">
              <Link href="/documents" className="text-gray-600 hover:text-gray-900">
                Documents
              </Link>
              <Link href="/inward" className="text-gray-600 hover:text-gray-900">
                Inward
              </Link>
              <Link href="/outward" className="text-gray-600 hover:text-gray-900">
                Outward
              </Link>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-gray-600 hover:text-gray-900">
              Settings
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
