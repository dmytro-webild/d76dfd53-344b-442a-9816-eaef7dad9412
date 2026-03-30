"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TeamCardTen from '@/components/sections/team/TeamCardTen';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Activity, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSmallSizeLargeTitles"
        background="floatingGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Anasayfa",
          id: "#hero",
        },
        {
          name: "Hizmetlerimiz",
          id: "#services",
        },
        {
          name: "Doktorlarımız",
          id: "#team",
        },
        {
          name: "İletişim",
          id: "#contact",
        },
      ]}
      brandName="Beylikdüzü Hospital"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "gradient-bars",
      }}
      title="24/7 Güvenilir Sağlık Hizmeti"
      description="Uzman doktor kadrosu ile hızlı ve güvenli tedavi. Beylikdüzü'nde sağlığınız emin ellerde."
      buttons={[
        {
          text: "Hemen Ara",
          href: "tel:+902120000000",
        },
        {
          text: "Randevu Al",
          href: "#contact",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BesY6UR9dwLGckcf40qrLuqaea/a-professional-and-clean-photograph-of-a-1774860992736-de2c2277.png?_wi=1"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BesY6UR9dwLGckcf40qrLuqaea/a-close-up-portrait-of-a-happy-smiling-m-1774860991495-90ea49e4.png",
          alt: "Hasta Yorumu 1",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BesY6UR9dwLGckcf40qrLuqaea/a-close-up-portrait-of-a-happy-older-man-1774860989780-6d3d1052.png",
          alt: "Hasta Yorumu 2",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BesY6UR9dwLGckcf40qrLuqaea/a-close-up-portrait-of-a-young-adult-hea-1774860987797-e457bfb9.png",
          alt: "Hasta Yorumu 3",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BesY6UR9dwLGckcf40qrLuqaea/a-close-up-portrait-of-a-middle-aged-man-1774860990290-44267487.png",
          alt: "Hasta Yorumu 4",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BesY6UR9dwLGckcf40qrLuqaea/a-professional-portrait-of-a-kind-experi-1774860993268-43685887.png",
          alt: "Uzman Kadro",
        },
      ]}
      avatarText="100.000'den fazla mutlu hasta."
      marqueeItems={[
        {
          type: "text",
          text: "Acil Servis",
        },
        {
          type: "text",
          text: "Ortopedi",
        },
        {
          type: "text",
          text: "Estetik & Cerrahi",
        },
        {
          type: "text",
          text: "Kardiyoloji",
        },
        {
          type: "text",
          text: "Nöroloji",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          title: "Acil Servis",
          description: "24/7 kesintisiz acil müdahale hizmeti.",
          bentoComponent: "reveal-icon",
          icon: Activity,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BesY6UR9dwLGckcf40qrLuqaea/a-professional-and-clean-photograph-of-a-1774860992736-de2c2277.png?_wi=2",
          imageAlt: "A professional and clean photograph of a modern hospital entrance in Istanbul, featuring natural sun",
        },
        {
          title: "Ortopedi",
          description: "İleri cerrahi ve tedavi teknikleri.",
          bentoComponent: "reveal-icon",
          icon: Activity,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BesY6UR9dwLGckcf40qrLuqaea/a-minimalist-medical-icon-depicting-an-e-1774860986261-3357ebe9.png",
          imageAlt: "A minimalist medical icon depicting an emergency cross symbol, blue and white colors, professional a",
        },
        {
          title: "Estetik & Cerrahi",
          description: "Uzman ellerde güzelliğinize kavuşun.",
          bentoComponent: "reveal-icon",
          icon: Sparkles,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BesY6UR9dwLGckcf40qrLuqaea/a-minimalist-medical-icon-depicting-bone-1774860992950-855df36f.png",
          imageAlt: "A minimalist medical icon depicting bones or orthopedics related symbol, blue and white colors, prof",
        },
      ]}
      title="Uzmanlık Alanlarımız"
      description="Modern tesislerimizde sunduğumuz geniş kapsamlı sağlık çözümleri."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "20+",
          description: "Uzman Doktor",
        },
        {
          id: "m2",
          value: "100k+",
          description: "Mutlu Hasta",
        },
        {
          id: "m3",
          value: "24/7",
          description: "Kesintisiz Hizmet",
        },
      ]}
      title="Güven ve Kalite"
      description="İstanbul'un önde gelen hastanelerinden biriyiz."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardTen
      useInvertedBackground={true}
      title="Uzman Doktorlarımız"
      tag="Sağlık Ekibimiz"
      membersAnimation="slide-up"
      members={[
        {
          id: "d1",
          name: "Dr. Ahmet Yılmaz",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BesY6UR9dwLGckcf40qrLuqaea/a-professional-portrait-of-a-kind-experi-1774860993268-43685887.png",
        },
        {
          id: "d2",
          name: "Dr. Ayşe Demir",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BesY6UR9dwLGckcf40qrLuqaea/a-professional-portrait-of-a-skilled-sur-1774860990467-a95511f0.png",
        },
        {
          id: "d3",
          name: "Dr. Mehmet Kaya",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BesY6UR9dwLGckcf40qrLuqaea/a-professional-portrait-of-a-female-spec-1774860988862-546cea1b.png",
        },
      ]}
      memberVariant="card"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="Hastanedeki ilgi ve alaka harikaydı, tüm ekibe teşekkür ederim."
      rating={5}
      author="Fatma G."
      avatars={[
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BesY6UR9dwLGckcf40qrLuqaea/a-close-up-portrait-of-a-happy-smiling-m-1774860991495-90ea49e4.png",
          alt: "Fatma G",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BesY6UR9dwLGckcf40qrLuqaea/a-close-up-portrait-of-a-happy-older-man-1774860989780-6d3d1052.png",
          alt: "Mehmet A",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BesY6UR9dwLGckcf40qrLuqaea/a-close-up-portrait-of-a-young-adult-hea-1774860987797-e457bfb9.png",
          alt: "Ayşe B",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BesY6UR9dwLGckcf40qrLuqaea/a-close-up-portrait-of-a-middle-aged-man-1774860990290-44267487.png",
          alt: "Veli D",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BesY6UR9dwLGckcf40qrLuqaea/a-close-up-portrait-of-a-happy-smiling-m-1774860991495-90ea49e4.png",
          alt: "Zeynep S",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "Randevu nasıl alabilirim?",
          content: "İnternet sitemizdeki randevu formunu doldurabilir veya hemen bizi arayabilirsiniz.",
        },
        {
          id: "f2",
          title: "Acil servis 24 saat açık mı?",
          content: "Evet, acil servis birimimiz 7 gün 24 saat kesintisiz hizmet vermektedir.",
        },
        {
          id: "f3",
          title: "Uluslararası hastalar için destek var mı?",
          content: "Evet, uluslararası hastalarımıza çeviri ve konaklama konularında rehberlik ediyoruz.",
        },
      ]}
      title="Sıkça Sorulan Sorular"
      description="Merak ettiğiniz tüm konuları burada yanıtladık."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="İletişim"
      title="Hemen İletişime Geçin"
      description="Randevu almak veya bilgi edinmek için bize hemen ulaşın."
      buttons={[
        {
          text: "Hemen Ara",
          href: "tel:+902120000000",
        },
        {
          text: "WhatsApp'tan Yaz",
          href: "https://wa.me/902120000000",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Beylikdüzü Hospital"
      columns={[
        {
          title: "Hizmetler",
          items: [
            {
              label: "Acil Servis",
              href: "#",
            },
            {
              label: "Ortopedi",
              href: "#",
            },
          ],
        },
        {
          title: "Kurumsal",
          items: [
            {
              label: "Doktorlarımız",
              href: "#",
            },
            {
              label: "İletişim",
              href: "#contact",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
