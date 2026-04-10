'use client';

import React from 'react';
import Link from 'next/link';
import { Download } from 'lucide-react';
import Navbar from '@/components/shared/Navbar';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 font-poppins">
      <Navbar
        customCta={{
          type: 'download',
          text: 'Download PDF',
          href: '/documents/privacy-policy.pdf',
        }}
      />

      {/* Header */}
      <header className="bg-white border-b border-gray-200 pt-32">
        <div className="max-w-5xl mx-auto px-6 py-12">
          <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-3">Privacy Policy</h1>
              <p className="text-gray-600">
                Last Updated: <span className="font-medium text-gray-900">09 April 2026</span>
              </p>
            </div>
            <a
              href="/documents/privacy-policy.pdf"
              download
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors shrink-0"
            >
              <Download size={16} />
              Download PDF
            </a>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg border border-gray-200 p-8 lg:p-12 space-y-10">

          {/* Introduction */}
          <div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Thank you for visiting SkillSnap Learning Website and reviewing our privacy policy. The policy
              is simple: We collect no personal information about you unless you choose to provide that
              information to us. We strictly do not share, give, transfer or sell any of your personal
              information to any third party.
            </p>
            <p className="text-gray-700 leading-relaxed">
              In case, if you want to know about how we record non-personal information when you visit our
              site or how we use the information that you voluntarily submit, read further:
            </p>
          </div>

          {/* Non-Personal Information */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200">
              Non-Personal Information that we Record
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              On visiting our website, if you just browse through read or download information, our
              site&apos;s operating system will automatically record some general information about your visit.
            </p>
            <p className="text-gray-700 mb-4">During your visit, the web operating system will record:</p>
            <ul className="space-y-3 text-gray-700 ml-6">
              <li className="flex items-start gap-3">
                <span className="text-gray-400 mt-1.5">•</span>
                <span>
                  The Internet domain for your internet service, such as &quot;xyz.net&quot; or &quot;xyz.com&quot; if you
                  are using private internet access account or if you connect from college or university domain.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gray-400 mt-1.5">•</span>
                <span>
                  The type of browser (such as &quot;Internet explorer version x&quot; or &quot;netscape version x&quot;) that
                  you are using.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gray-400 mt-1.5">•</span>
                <span>
                  The operating system that you are currently using (such as Windows, Unix, or Macintosh)
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gray-400 mt-1.5">•</span>
                <span>
                  The time and date that you visit our site, and the webpages that you visit on our site.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gray-400 mt-1.5">•</span>
                <span>
                  The address of the previous website you were visiting, in case you linked us from another website.
                </span>
              </li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4">
              This purpose of recording this information is for statistical analysis, to help make our site
              more useful to visitors. Individual information is not recorded by this tracking system.
            </p>
          </section>

          {/* Cookies */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200">
              Cookies
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We use &quot;cookies&quot; on certain SkillSnap Learning pages to help you use our website
              interactively. If you are wondering what is a cookie? It is a small file that a website
              transfers to your computer&apos;s hard disk, usually to keep track of you while you are
              connected to that site.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Cookies of SkillSnap Learning web pages do not collect information about you, but just the
              &quot;browser&quot; session. The webpages dynamic features becomes easier for you to use because of
              the cookie, it prevents the cycle of having to provide the same information again as you
              browse from one page to another.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Remember in order to protect your privacy, be sure to close your browser entirely after you
              have finished conducting your business with a website that uses cookies. In case you are
              concerned about the potential misuse of information gathered by cookies placed in your
              system, set your browser to prompt you before it accepts a cookie. Almost all internet
              browsers have settings that help you identify cookies.
            </p>
            <p className="text-gray-700 leading-relaxed">
              When you send us an email, the message usually contains your return email address. Email is
              not necessarily secure against interception. If you include personally – identifying
              information in your email because you want to address issues specific to your situation, we
              may use that information in responding to your request. It is important you send only
              information necessary to help us process your request.
            </p>
          </section>

          {/* Interactive Forms */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200">
              Information collected from Interactive Forms
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Some of our web pages have interactive forms that allow you to voluntarily submit personal
              information (such as your e-mail address, name, or organization). This happens when you are
              registering for online counseling, seminars, various tests, quizzes, workshops or training
              sessions offered by SkillSnap Learning, downloading admission forms from SkillSnap Learning.
              In those cases, all submitted information is used only for the purposes for which it is
              intended and is not made available to any third party.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              When you voluntarily send us electronic mail, we will keep a record of this information so
              that we can respond to you. We only collect information from you when you register on our
              site or fill out a form. Also, when filling out a form on our site, you may be asked to
              enter your: name, e-mail address or phone number. You may, however, visit our site
              anonymously.
            </p>
            <p className="text-gray-700 leading-relaxed">
              In case you have submitted your personal information and contact details, we reserve the
              rights to Call, SMS, Email or WhatsApp about our products and offers, even if your number
              has DND activated on it.
            </p>
          </section>

          {/* Links to Other Sites */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200">
              Links to Other Sites
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our policy mentioned above discloses the privacy practices for SkillSnap Learning website.
              However, SkillSnap Learning provides links to other websites. When you leave SkillSnap
              Learning website, you will be going to sites that are beyond our control. These websites may
              send their own cookies to users, collect data or solicit personal information. The privacy
              policies and procedures described here for SkillSnap Learning do not apply to any other
              external links.
            </p>
            <p className="text-gray-700 leading-relaxed">
              It is advisable to read the privacy policies of any site you link from ours, especially
              where you share any personal information. Be informed. The best person qualified for your
              privacy is you.
            </p>
          </section>

          {/* Contact */}
          <section className="bg-gray-50 rounded-lg p-6 border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-gray-700 mb-4">
              If you have any questions or concerns about this Privacy Policy, please contact us:
            </p>
            <div className="space-y-2 text-gray-700">
              <p className="font-semibold text-gray-900">SkillSnap Learning Pvt Ltd</p>
              <p>
                Email:{' '}
                <a href="mailto:info@skillsnaplearning.com" className="text-gray-900 hover:underline font-medium">
                  info@skillsnaplearning.com
                </a>
              </p>
              <p>
                Phone:{' '}
                <a href="tel:+919217374255" className="text-gray-900 hover:underline font-medium">
                  +91 9217374255
                </a>
              </p>
              <p>Address: Gurgaon, Haryana</p>
            </div>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 gap-4">
            <p>&copy; 2026 Skillsnap Learning Pvt. Ltd. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy-policy" className="font-medium text-gray-900">
                Privacy Policy
              </Link>
              <Link href="/terms-of-use" className="hover:text-gray-900 transition-colors">
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
