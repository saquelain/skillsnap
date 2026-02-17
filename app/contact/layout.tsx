import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | SkillSnap Learning',
  description: 'Get in touch with SkillSnap Learning. Reach us via phone, WhatsApp, or email. We are here to help parents and students with any queries about our online classes.',
  robots: {
    index: true,
    follow: true,
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}