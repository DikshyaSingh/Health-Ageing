import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
    const { t } = useLanguage();

    return (
        <footer className="bg-gray-900 text-white mt-16 py-8">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-8">
                    <div>
                        <h4 className="font-bold mb-3">{t.appName}</h4>
                        <p className="text-sm text-gray-400">
                            {t.footerTagline}
                        </p>
                    </div>
                    <div>
                        <h5 className="font-semibold mb-3">{t.quickLinks}</h5>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white">{t.aboutUs}</a></li>
                            <li><a href="#" className="hover:text-white">{t.contact}</a></li>
                            <li><a href="#" className="hover:text-white">{t.privacyPolicy}</a></li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="font-semibold mb-3">{t.resources}</h5>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white">{t.allFaqs}</a></li>
                            <li><a href="#" className="hover:text-white">{t.documentLibrary}</a></li>
                            <li><a href="#" className="hover:text-white">{t.community}</a></li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="font-semibold mb-3">{t.support}</h5>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white">{t.helpCenter}</a></li>
                            <li><a href="#" className="hover:text-white">{t.reportIssue}</a></li>
                            <li><a href="#" className="hover:text-white">{t.feedback}</a></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm text-gray-400">
                    {t.copyright}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
