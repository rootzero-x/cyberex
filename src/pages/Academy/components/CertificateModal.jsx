// src/pages/Academy/components/CertificateModal.jsx
import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, Printer, Shield, Award } from 'lucide-react';
import { useI18n } from '../../../i18n/I18nProvider';

const CertificateModal = ({ isOpen, onClose, userName, courseName, date }) => {
    const { t, currentLang } = useI18n();
    const certRef = useRef(null);

    if (!isOpen) return null;

    const handlePrint = () => {
        window.print();
    };

    const handleDownload = () => {
        const certId = Math.random().toString(36).substr(2, 9).toUpperCase();
        const htmlContent = `
<!DOCTYPE html>
<html lang="${currentLang}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${t('cert.title')} - ${userName || 'Operative'}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Helvetica Neue', Arial, sans-serif;
            background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            padding: 40px;
        }
        .certificate {
            background: #0f0f0f;
            border: 3px solid #00FF94;
            border-radius: 20px;
            padding: 80px 60px;
            max-width: 900px;
            width: 100%;
            text-align: center;
            position: relative;
            box-shadow: 0 0 50px rgba(0, 255, 148, 0.3);
        }
        .corner {
            position: absolute;
            width: 100px;
            height: 100px;
            border-color: #00FF94;
        }
        .corner-tl { top: -3px; left: -3px; border-top: 4px solid; border-left: 4px solid; border-radius: 20px 0 0 0; }
        .corner-br { bottom: -3px; right: -3px; border-bottom: 4px solid; border-right: 4px solid; border-radius: 0 0 20px 0; }
        .shield {
            width: 80px;
            height: 80px;
            margin: 0 auto 30px;
            background: linear-gradient(135deg, #00FF94 0%, #00D4FF 100%);
            clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
        }
        h1 {
            font-size: 64px;
            font-weight: 900;
            letter-spacing: 0.3em;
            margin-bottom: 10px;
            text-transform: uppercase;
        }
        .subtitle {
            font-size: 24px;
            color: #00FF94;
            letter-spacing: 0.5em;
            text-transform: uppercase;
            margin-bottom: 60px;
        }
        .label {
            font-size: 16px;
            color: #888;
            margin-bottom: 15px;
        }
        .name {
            font-size: 48px;
            font-weight: bold;
            padding: 10px 40px;
            border-bottom: 2px solid rgba(255,255,255,0.1);
            display: inline-block;
            margin-bottom: 50px;
        }
        .course {
            font-size: 32px;
            color: #00FF94;
            font-weight: bold;
            margin-bottom: 80px;
        }
        .footer {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            padding-top: 40px;
            border-top: 1px solid rgba(255,255,255,0.1);
            font-size: 12px;
            color: #666;
            text-transform: uppercase;
        }
        .footer p { margin: 5px 0; }
        .award-icon {
            width: 60px;
            height: 60px;
            background: #00D4FF;
            opacity: 0.3;
            margin-bottom: 10px;
            clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
        }
        @media print {
            body { background: white; }
            .certificate { box-shadow: none; }
        }
    </style>
</head>
<body>
    <div class="certificate">
        <div class="corner corner-tl"></div>
        <div class="corner corner-br"></div>
        
        <div class="shield"></div>
        
        <h1>${t('cert.title')}</h1>
        <p class="subtitle">${t('cert.subtitle')}</p>
        
        <p class="label">${t('cert.certifies')}</p>
        <h2 class="name">${userName || 'Operative'}</h2>
        
        <p class="label">${t('cert.completed')}</p>
        <h3 class="course">${courseName}</h3>
        
        <div class="footer">
            <div>
                <p>${t('cert.date')} ${date}</p>
                <p>${t('cert.id')} ${certId}</p>
            </div>
            <div style="text-align: right;">
                <div class="award-icon"></div>
                <p>${t('cert.authority')}</p>
                <p>${t('cert.signature')}</p>
            </div>
        </div>
    </div>
</body>
</html>
        `;

        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Cyberex-Certificate-${(userName || 'Operative').replace(/\s+/g, '-')}-${Date.now()}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const certId = Math.random().toString(36).substr(2, 9).toUpperCase();

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-cyber-black border border-cyber-primary/50 rounded-xl w-full max-w-4xl max-h-[85vh] overflow-auto shadow-[0_0_50px_rgba(0,240,255,0.2)] flex flex-col"
            >
                {/* Certificate Content */}
                <div className="relative bg-[#0a0a0a] rounded-t-lg p-6 md:p-12 lg:p-16 text-center overflow-hidden" ref={certRef}>
                    {/* Decorative Background */}
                    <div className="absolute inset-0 pointer-events-none opacity-10 bg-cyber-grid" />
                    <div className="absolute top-0 left-0 w-24 h-24 border-t-4 border-l-4 border-cyber-primary rounded-tl-3xl" />
                    <div className="absolute bottom-0 right-0 w-24 h-24 border-b-4 border-r-4 border-cyber-primary rounded-br-3xl" />

                    <div className="relative z-10">
                        <Shield className="w-16 h-16 md:w-20 md:h-20 mx-auto text-cyber-primary mb-6" />

                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold uppercase tracking-widest text-white mb-3">
                            {t('cert.title')}
                        </h2>
                        <p className="text-lg md:text-xl text-cyber-green tracking-[0.3em] md:tracking-[0.5em] mb-8 md:mb-12 uppercase">{t('cert.subtitle')}</p>

                        <p className="text-gray-400 mb-3 text-sm md:text-base">{t('cert.certifies')}</p>
                        <h3 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-white mb-6 md:mb-8 border-b border-white/10 inline-block pb-2 px-4 md:px-8">
                            {userName || "Operative"}
                        </h3>

                        <p className="text-gray-400 mb-3 text-sm md:text-base">{t('cert.completed')}</p>
                        <h4 className="text-xl md:text-2xl font-bold text-cyber-primary mb-8 md:mb-12">{courseName}</h4>

                        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end text-xs text-gray-500 font-mono uppercase border-t border-white/10 pt-6 md:pt-8 mt-6 md:mt-8 gap-4">
                            <div className="text-left">
                                <p>{t('cert.date')} {date}</p>
                                <p>{t('cert.id')} {certId}</p>
                            </div>
                            <div className="text-right">
                                <Award className="w-10 h-10 md:w-12 md:h-12 text-cyber-secondary mb-2 ml-auto opacity-50" />
                                <p>{t('cert.authority')}</p>
                                <p>{t('cert.signature')}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="p-4 flex flex-wrap justify-end gap-3 bg-white/5 rounded-b-lg border-t border-white/10">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 text-gray-400 hover:text-white transition-colors font-bold uppercase text-sm"
                    >
                        {t('cert.close')}
                    </button>
                    <button
                        onClick={handlePrint}
                        className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded transition-all flex items-center gap-2 font-bold uppercase text-sm"
                    >
                        <Printer size={16} />
                        <span>{t('cert.print')}</span>
                    </button>
                    <button
                        onClick={handleDownload}
                        className="px-6 py-2 bg-cyber-primary text-black hover:shadow-neon-blue rounded transition-all flex items-center gap-2 font-bold uppercase text-sm"
                    >
                        <Download size={16} />
                        <span>{t('cert.download')}</span>
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default CertificateModal;
