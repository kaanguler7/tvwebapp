"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Search,
  Heart,
  User,
  ShoppingCart,
  Phone,
  Mail,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Tv,
} from "lucide-react";

// Product data with placeholder images
const products = [
  {
    id: 1,
    brand: "SAMSUNG",
    title: "SAMSUNG UE55JU6570UXTK T-CON BOARD , BN95-01942A , BN97-09229A , BN41-02297A",
    price: "500,00 TL+KDV",
  },
  {
    id: 2,
    brand: "SAMSUNG",
    title: "65T41-C03, T650QVR01.0 CTRL BD, 2015_AUO_UHD_HAWK_UFT , 5555T24C01",
    price: "1.000,00 TL+KDV",
  },
  {
    id: 3,
    brand: "SAMSUNG",
    title: "BN41-02229A, BN95-02101A, BN97-09363A, BN96-35372A, BN95-02015A",
    price: "300,00 TL+KDV",
  },
  {
    id: 4,
    brand: "SAMSUNG",
    title: "BN41-02417A, BN97-09400A, BN94-08843A, CY-GJ075FLLV3H, HAWK-UFP-T",
    price: "300,00 TL+KDV",
  },
];

const categories = [
  { name: "TV BOARD", hasSubmenu: true },
  { name: "TV PANEL LEDLERİ", hasSubmenu: false },
  { name: "TV KUMANDASI", hasSubmenu: false },
  { name: "TV YER AYAĞI", hasSubmenu: false },
  { name: "TV PANEL", hasSubmenu: false },
  { name: "KABLO ÇEŞİTLERİ", hasSubmenu: false },
  { name: "DİĞER TV PARÇALARI", hasSubmenu: false },
  { name: "ENTEGRE-TRANSİSTÖR", hasSubmenu: false },
  { name: "TV ASKI APARATI", hasSubmenu: false },
  { name: "LED TV LED TEST CİHAZI", hasSubmenu: false },
];

const tvBoardSubmenu = [
  "Led Driver Board",
  "Main Board",
  "Pawer Board",
  "Inverter Board",
  "Ctrl-Logc-Board",
  "Y Sus Board",
  "Z Sus Board",
  "Buffer Board",
  "Tcon Board-Adres Board",
  "Diğer Tüm Boardlar",
];

// Product placeholder component
function ProductPlaceholder({ index }: { index: number }) {
  const colors = ["#10B981", "#3B82F6", "#8B5CF6", "#F59E0B"];
  const color = colors[index % colors.length];

  return (
    <div
      className="w-full h-full flex items-center justify-center"
      style={{ backgroundColor: `${color}15` }}
    >
      <div className="text-center">
        <div
          className="w-16 h-16 mx-auto rounded-lg flex items-center justify-center mb-2"
          style={{ backgroundColor: `${color}30` }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke={color}
            strokeWidth="1.5"
            className="w-8 h-8"
          >
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <path d="M8 21h8" />
            <path d="M12 17v4" />
          </svg>
        </div>
        <span className="text-xs font-medium" style={{ color }}>
          TV Board
        </span>
      </div>
    </div>
  );
}

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [expandedCategory, setExpandedCategory] = useState<string | null>("TV BOARD");
  const [email, setEmail] = useState("");

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % 3);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + 3) % 3);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Header Bar */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-600 hover:text-[#e34c22]">AnaSayfa</a>
            <a href="#" className="text-gray-600 hover:text-[#e34c22]">Siparişlerim</a>
            <a href="#" className="text-gray-600 hover:text-[#e34c22]">Hakkımızda</a>
          </div>
          <div className="flex items-center gap-6">
            <a href="tel:02164895067" className="flex items-center gap-2 text-gray-600">
              <Phone className="w-4 h-4" />
              <span>(0216) 489 50 67 / GSM (0533) 397 89 83</span>
            </a>
            <a href="mailto:02164895067" className="flex items-center gap-2 text-gray-600">
              <Mail className="w-4 h-4" />
              <span>02164895067</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center">
              <Tv className="w-8 h-8 text-[#e34c22]" />
              <div className="ml-2">
                <span className="text-lg font-bold text-[#e34c22]">TV</span>
                <span className="text-lg font-bold text-gray-700">PARCASIBURADA</span>
                <span className="text-[10px] text-[#e34c22] font-semibold">.com</span>
              </div>
            </div>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <Input
                type="text"
                placeholder="Ürün, Marka veya Kategori Ara"
                className="w-full pl-4 pr-12 py-2 border border-gray-300 rounded-md focus:border-[#e34c22] focus:ring-[#e34c22]"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#e34c22]" type="button">
                <Search className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-6">
            <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-[#e34c22]">
              <Heart className="w-5 h-5" />
              <span className="text-sm">Favorilerim</span>
            </a>
            <div className="flex items-center gap-2 text-gray-600 hover:text-[#e34c22] cursor-pointer">
              <User className="w-5 h-5" />
              <span className="text-sm">Hesabım</span>
            </div>
            <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-[#e34c22]">
              <ShoppingCart className="w-5 h-5" />
              <span className="text-sm">Sepetim</span>
            </a>
          </div>
        </div>
      </div>

      {/* Secondary Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-6 text-sm">
          <a href="#" className="text-gray-700 hover:text-[#e34c22]">Whatsapp: (0533) 397 89 83</a>
          <a href="#" className="text-gray-700 hover:text-[#e34c22]">Destek Tel 0216 489 50 67</a>
          <a href="#" className="text-gray-700 hover:text-[#e34c22]">İletişim</a>
          <a href="#" className="text-gray-700 hover:text-[#e34c22]">Müşteri Hizmetleri</a>
          <a href="#" className="text-gray-700 hover:text-[#e34c22] font-medium">TV BOARD</a>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Categories Sidebar */}
          <div className="w-60 flex-shrink-0">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                <h3 className="font-semibold text-gray-800">Kategoriler</h3>
              </div>
              <div className="py-2">
                {categories.map((category) => (
                  <div key={category.name}>
                    <button
                      onClick={() => {
                        if (category.hasSubmenu) {
                          setExpandedCategory(
                            expandedCategory === category.name ? null : category.name
                          );
                        }
                      }}
                      className="w-full px-4 py-2 flex items-center justify-between text-sm text-gray-700 hover:bg-gray-50 category-item"
                      type="button"
                    >
                      <span>{category.name}</span>
                      {category.hasSubmenu && (
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            expandedCategory === category.name ? "rotate-180" : ""
                          }`}
                        />
                      )}
                    </button>
                    {category.hasSubmenu && expandedCategory === category.name && (
                      <div className="bg-gray-50 border-t border-gray-100">
                        {tvBoardSubmenu.map((item) => (
                          <a
                            key={item}
                            href="#"
                            className="block px-8 py-2 text-sm text-gray-600 hover:text-[#e34c22] hover:bg-gray-100"
                          >
                            {item}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            {/* Hero Banner */}
            <div className="mb-8 rounded-lg overflow-hidden bg-gradient-to-r from-[#2a9d8f] to-[#40b98d] p-8">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-white mb-2">
                  LED-LCD-PLAZMA
                </h1>
                <h2 className="text-2xl font-bold text-[#e34c22] mb-4">
                  TV PARÇASI MERKEZİ
                </h2>
                <div className="w-24 h-1 bg-[#e34c22] mx-auto mb-4" />
                <p className="text-white text-sm max-w-2xl mx-auto leading-relaxed">
                  ÜRÜNLERİMİZ İKİNCİ EL OLUP UZMAN TEKNİSYENLERİMİZ TARAFINDAN
                  KONTROL EDİLMİŞTİR. ARZANIZDAN EMİN OLUP ALIM YAPINIZ.
                </p>
                <p className="text-yellow-300 text-sm mt-2 font-medium">
                  Anlaşmalı Kargomuz Vardır, Kargo Ücreti Alıcıya Attır.
                </p>
              </div>
            </div>

            {/* Product Carousel */}
            <div className="relative">
              <div className="grid grid-cols-4 gap-4">
                {products.map((product, index) => (
                  <div
                    key={product.id}
                    className="bg-white border border-gray-200 rounded-lg overflow-hidden product-card transition-all duration-200 cursor-pointer hover:shadow-lg"
                  >
                    <div className="relative h-44">
                      <ProductPlaceholder index={index} />
                      <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow z-10" type="button">
                        <Heart className="w-4 h-4 text-gray-400 hover:text-[#e34c22]" />
                      </button>
                    </div>
                    <div className="p-4">
                      <div className="text-sm font-semibold text-[#e34c22] mb-1">{product.brand}</div>
                      <h4 className="text-sm text-gray-700 line-clamp-2 mb-3 h-10">{product.title}</h4>
                      <div className="text-base font-bold text-gray-900">{product.price}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Carousel Navigation */}
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:shadow-lg transition-shadow"
                type="button"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:shadow-lg transition-shadow"
                type="button"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>

              {/* Carousel Dots */}
              <div className="flex justify-center gap-2 mt-6">
                {[0, 1, 2].map((dot) => (
                  <button
                    key={dot}
                    onClick={() => setCurrentSlide(dot)}
                    className={`carousel-dot ${currentSlide === dot ? "active" : ""}`}
                    type="button"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-[#f6f8f9] py-12 mt-8">
        <div className="max-w-2xl mx-auto text-center px-4">
          <h3 className="text-2xl font-semibold text-gray-800 mb-3">E-Bülten Aboneliği</h3>
          <p className="text-gray-600 mb-6">
            Kampanya ve yeniliklerden haberdar olmak için e-bültenimize abone olun!
          </p>
          <div className="flex gap-2">
            <Input
              type="email"
              placeholder="E-posta adresinizi giriniz *"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              className="flex-1 py-3 px-4 border border-gray-300 rounded-md focus:border-[#e34c22] focus:ring-[#e34c22] bg-white"
            />
            <Button className="px-8 py-3 bg-[#e34c22] hover:bg-[#c9401d] text-white font-medium rounded-md">
              Kayıt Ol
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-5 gap-8">
            {/* Categories */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-4">Kategoriler</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-gray-600 hover:text-[#e34c22]">TV BOARD</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-[#e34c22]">LED TV PANEL LEDLERİ</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-[#e34c22]">TV KUMANDASI</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-[#e34c22]">TV PANEL</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-[#e34c22]">TV ASKI APARATI</a></li>
              </ul>
            </div>

            {/* Important Info */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-4">Önemli Bilgiler</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-gray-600 hover:text-[#e34c22]">Teslimat Koşulları</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-[#e34c22]">Üyelik Sözleşmesi</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-[#e34c22]">Satış Sözleşmesi</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-[#e34c22]">Garanti ve İade Koşulları</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-[#e34c22]">Gizlilik ve Güvenlik</a></li>
              </ul>
            </div>

            {/* Quick Access */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-4">Hızlı Erişim</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-gray-600 hover:text-[#e34c22]">Anasayfa</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-[#e34c22]">Yeni Ürünler</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-[#e34c22]">İndirimdekiler</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-[#e34c22]">Müşteri Hizmetleri</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-[#e34c22]">Sepetim</a></li>
              </ul>
            </div>

            {/* Member */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-4">Üye</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-gray-600 hover:text-[#e34c22]">Yeni Üyelik</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-[#e34c22]">Üye Girişi</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-4">Adres & İletişim</h4>
              <div className="space-y-3 text-sm text-gray-600">
                <div>
                  <div className="font-medium text-gray-700">Adres</div>
                  <div>Zümrütevler Mah Tülin Cad Halil Bey Apt No:114/B</div>
                  <div>Maltepe/İstanbul</div>
                </div>
                <div>
                  <div className="font-medium text-gray-700">Telefon</div>
                  <div>(0216) 489 50 67 / GSM (0533) 397 89 83</div>
                </div>
                <div>
                  <div className="font-medium text-gray-700">E-Posta</div>
                  <div>02164895067</div>
                </div>
              </div>

              {/* Social Media Icons */}
              <div className="flex gap-2 mt-4">
                <a href="#" className="w-9 h-9 bg-[#3b5998] rounded-full flex items-center justify-center text-white hover:opacity-80">
                  <span className="text-sm font-bold">f</span>
                </a>
                <a href="#" className="w-9 h-9 bg-[#1da1f2] rounded-full flex items-center justify-center text-white hover:opacity-80">
                  <span className="text-sm font-bold">t</span>
                </a>
                <a href="#" className="w-9 h-9 bg-[#dd4b39] rounded-full flex items-center justify-center text-white hover:opacity-80">
                  <span className="text-sm font-bold">g+</span>
                </a>
                <a href="#" className="w-9 h-9 bg-[#ff0000] rounded-full flex items-center justify-center text-white hover:opacity-80">
                  <span className="text-sm font-bold">Y</span>
                </a>
                <a href="#" className="w-9 h-9 bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] rounded-full flex items-center justify-center text-white hover:opacity-80">
                  <span className="text-sm font-bold">I</span>
                </a>
                <a href="#" className="w-9 h-9 bg-[#25d366] rounded-full flex items-center justify-center text-white hover:opacity-80">
                  <span className="text-sm font-bold">W</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Bottom Bar */}
      <div className="bg-gray-50 border-t border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-4 flex justify-center">
          <span className="text-sm text-gray-500">T-SOFT</span>
          <span className="text-sm text-[#e34c22] ml-1">360</span>
        </div>
      </div>
    </div>
  );
}
