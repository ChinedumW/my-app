'use client';

import { X, BarChart3, Package, Plus, Settings, Upload } from 'lucide-react';
import Link from 'next/link';
import { useState, useRef } from 'react';

type SidebarProps = {
  currentPath: string;
  isOpen: boolean;
  onClose: () => void;
};

export default function Sidebar({
  currentPath,
  isOpen,
  onClose,
}: SidebarProps) {
  const [userImage, setUserImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUserImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };
  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
    { name: 'Inventory', href: '/inventory', icon: Package },
    { name: 'Add-product', href: '/add-product', icon: Plus },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <>
      {/* Backdrop (mobile only) */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50
          h-screen w-64
          bg-gray-900 text-white
          transform transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6">
          <a href='/' className="flex items-center gap-2">
            <BarChart3 className="w-6 h-6" />
            <span className="text-lg font-semibold">Next App</span>
          </a>

          {/* Close button (mobile only) */}
          <button
            onClick={onClose}
            className="lg:hidden p-1 rounded hover:bg-gray-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="px-4 space-y-1">
          <p className="text-xs uppercase text-gray-400 mb-2">
            Inventory
          </p>

          {navigation.map((item) => {
            const Icon = item.icon;
            const active = currentPath === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`
                  flex items-center gap-3 px-3 py-2 rounded-lg text-sm
                  ${
                    active
                      ? 'bg-purple-100 text-gray-900'
                      : 'text-gray-300 hover:bg-gray-800'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 w-full p-6 border-t border-gray-700 text-sm text-gray-400">
          <div className="mb-4">
            <div className="flex gap-2 mb-4">
              <Link href="/login">
                <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded text-xs">
                  Login
                </button>
              </Link>
              <Link href="/signup">
                <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded text-xs">
                  Sign Up
                </button>
              </Link>
            </div>

            {/* User Image and Name */}
            <div className="flex items-center gap-3">
              <div
                onClick={handleImageClick}
                className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center cursor-pointer hover:bg-gray-500 transition-colors overflow-hidden"
              >
                {userImage ? (
                  <img
                    src={userImage}
                    alt="User avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Upload className="w-4 h-4 text-gray-300" />
                )}
              </div>
              <span className="text-sm">Chinedum Wisdom</span>
            </div>

            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>
        </div>
      </aside>
    </>
  );
}
