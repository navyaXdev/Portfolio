import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Clock,
  ExternalLink,
  ZoomIn,
  X,
  Copy,
  Check,
  FileText,
  Sparkles,
  Award,
  Calendar
} from 'lucide-react';
import { SectionHeading } from '../UI/SectionHeading';
import { Badge } from '../UI/Badge';
import { Button } from '../UI/Button';
import { achievementsData } from '../../data/achievements';
import { AchievementItem } from '../../types';
import { EASINGS, DURATIONS, VIEWPORT_CONFIG } from '../../utils/motion';

export const Achievements: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<AchievementItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const certifications = achievementsData.filter(a => a.type === 'certification');
  const verifiedHackathon = achievementsData.find(a => a.type === 'hackathon-verified');
  const pendingHackathon = achievementsData.find(a => a.type === 'hackathon-pending');

  const openModal = (item: AchievementItem) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setSelectedItem(item);
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

  // Copy credential ID handler with graceful fallback
  const handleCopyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = id;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(prev => (prev === id ? null : prev)), 2000);
  };

  // Modal keyboard, scroll-lock, and focus management
  useEffect(() => {
    if (!selectedItem) {
      document.body.style.overflow = 'unset';
      if (lastFocusedRef.current) {
        lastFocusedRef.current.focus();
        lastFocusedRef.current = null;
      }
      return;
    }

    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedItem]);

  return (
    <section id="achievements" className="py-24 relative border-t border-white/5 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          tag="CERTIFICATIONS, HACKATHONS & CREDENTIALS"
          title="Certifications & Achievements"
          subtitle="Verified cybersecurity certifications, documented hackathon qualifications, and institutional credentials issued by official organizations."
        />

        {/* Screen-reader live announcement for copy actions */}
        <div className="sr-only" role="status" aria-live="polite">
          {copiedId ? `Certificate ID ${copiedId} copied to clipboard.` : ''}
        </div>

        <div className="space-y-12">
          {/* 1. Cybersecurity Certifications */}
          {certifications.length > 0 && (
            <div className="space-y-6" aria-labelledby="certifications-heading">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2.5">
                  <Award className="w-4 h-4 text-emerald-glow" aria-hidden="true" />
                  <h3
                    id="certifications-heading"
                    className="font-mono text-xs sm:text-sm font-bold tracking-widest uppercase text-white"
                  >
                    Cybersecurity Certifications
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-cyber-muted uppercase tracking-wider">
                  {String(certifications.length).padStart(2, '0')} Credentials
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {certifications.map((cert, index) => (
                  <motion.article
                    key={cert.id}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{
                      duration: DURATIONS.entrance,
                      delay: index * 0.08,
                      ease: EASINGS.luxuryDecel
                    }}
                    className="group flex flex-col rounded-2xl glass-card border border-white/10 hover:border-emerald-glow/35 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden shadow-[0_0_40px_rgba(0,245,160,0.03)]"
                  >
                    {/* Top luminous accent */}
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-glow via-cyber-cyan/70 to-transparent" />

                    {/* Certificate Preview */}
                    <div className="p-4 sm:p-5 pb-0">
                      <button
                        type="button"
                        onClick={() => cert.image && openModal(cert)}
                        aria-label={`View full ${cert.title} certificate from ${cert.organization}`}
                        className="relative block w-full overflow-hidden rounded-xl bg-void-950 border border-white/10 group-hover:border-emerald-glow/40 transition-colors aspect-[1.414/1] focus:outline-none focus:ring-2 focus:ring-emerald-glow/50"
                      >
                        {cert.image && (
                          <img
                            src={cert.image}
                            alt={`${cert.title} certificate of completion issued by ${cert.organization} to Dinesh Patra`}
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            loading="lazy"
                          />
                        )}

                        {/* Hover Preview Overlay */}
                        <div className="absolute inset-0 bg-void-950/65 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2 p-4 text-center">
                          <div className="p-3 rounded-full bg-emerald-glow/20 text-emerald-glow border border-emerald-glow/40 shadow-glow-sm">
                            <ZoomIn className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <span className="font-mono text-xs font-semibold text-white tracking-wider uppercase">
                            Preview Full Certificate
                          </span>
                        </div>
                      </button>
                    </div>

                    {/* Certificate Metadata Body */}
                    <div className="flex flex-col flex-1 p-5 sm:p-6 space-y-4">
                      {/* Issuer & Verified Status Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 font-mono text-xs text-cyber-silver">
                          <span className="uppercase tracking-widest font-semibold">
                            {cert.organization}
                          </span>
                          {cert.courseLevel && (
                            <>
                              <span className="text-white/20" aria-hidden="true">•</span>
                              <span className="text-cyber-muted">{cert.courseLevel}</span>
                            </>
                          )}
                        </div>

                        {cert.status === 'verified' && (
                          <span
                            title={
                              cert.verifiedDate
                                ? `Verified authentic on SkillTrack (${cert.verifiedDate})`
                                : 'Verified credential'
                            }
                          >
                            <Badge variant="emerald" size="sm">
                              <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                              <span>Verified</span>
                            </Badge>
                          </span>
                        )}
                      </div>

                      {/* Title & Summary */}
                      <div>
                        <h4 className="text-xl sm:text-2xl font-display font-extrabold text-white tracking-tight">
                          {cert.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-cyber-silver/90 font-body leading-relaxed mt-1.5">
                          {cert.description}
                        </p>
                      </div>

                      {/* Issue Date & Valid Until Grid */}
                      {(cert.issueDate || cert.validUntil) && (
                        <dl className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-void-900/80 border border-white/5">
                          {cert.issueDate && (
                            <div className="space-y-0.5">
                              <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-cyber-muted">
                                <Calendar className="w-3 h-3 text-emerald-glow" aria-hidden="true" />
                                <span>Issue Date</span>
                              </dt>
                              <dd className="font-mono text-xs font-semibold text-white">
                                {cert.issueDate}
                              </dd>
                            </div>
                          )}
                          {cert.validUntil && (
                            <div className="space-y-0.5">
                              <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-cyber-muted">
                                <Clock className="w-3 h-3 text-cyber-cyan" aria-hidden="true" />
                                <span>Valid Until</span>
                              </dt>
                              <dd className="font-mono text-xs font-semibold text-white">
                                {cert.validUntil}
                              </dd>
                            </div>
                          )}
                        </dl>
                      )}

                      {/* Credential ID Copy Row */}
                      {cert.credentialId && (
                        <div className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-lg bg-void-900/80 border border-white/10">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="font-mono text-[10px] text-cyber-muted uppercase shrink-0">
                              ID:
                            </span>
                            <code className="font-mono text-xs font-bold text-cyber-silver truncate">
                              {cert.credentialId}
                            </code>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopyId(cert.credentialId!)}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-mono text-cyber-muted hover:text-emerald-glow focus:outline-none focus:ring-2 focus:ring-emerald-glow/40 transition-colors shrink-0"
                            aria-label={`Copy Certificate ID ${cert.credentialId}`}
                          >
                            {copiedId === cert.credentialId ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-glow" aria-hidden="true" />
                                <span className="text-emerald-glow">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                <span className="hidden sm:inline">Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}

                      {/* Actions Footer */}
                      <div className="mt-auto pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => cert.image && openModal(cert)}
                          icon={<ZoomIn className="w-4 h-4" aria-hidden="true" />}
                          className="flex-1"
                        >
                          View Certificate
                        </Button>

                        {cert.verificationUrl && (
                          <Button
                            asLink
                            href={cert.verificationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="outline"
                            size="sm"
                            icon={<ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />}
                            className="flex-1"
                          >
                            Verify Certificate
                          </Button>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          )}

          {/* 2. Hackathons & Competitions */}
          {(verifiedHackathon || pendingHackathon) && (
            <div className="space-y-6" aria-labelledby="hackathons-heading">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-emerald-glow" aria-hidden="true" />
                  <h3
                    id="hackathons-heading"
                    className="font-mono text-xs sm:text-sm font-bold tracking-widest uppercase text-white"
                  >
                    Hackathons & Competitions
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-cyber-muted uppercase tracking-wider">
                  {String([verifiedHackathon, pendingHackathon].filter(Boolean).length).padStart(2, '0')} Entries
                </span>
              </div>

              <div className="space-y-8">
                {/* Verified Achievement: NYC CodeQuest */}
                {verifiedHackathon && (
                  <motion.article
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: DURATIONS.entrance, ease: EASINGS.luxuryDecel }}
                    className="p-6 sm:p-8 md:p-10 rounded-2xl glass-card border border-emerald-glow/20 relative overflow-hidden shadow-[0_0_40px_rgba(0,245,160,0.04)]"
                  >
                    {/* Top gradient accent */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-glow via-cyber-cyan to-transparent" />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                      {/* Left Preview Column */}
                      <div className="lg:col-span-5 flex flex-col items-center">
                        <motion.button
                          type="button"
                          initial={{ clipPath: 'inset(10% 0% 0% 0%)', opacity: 0 }}
                          whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: DURATIONS.cinematic, ease: EASINGS.luxuryDecel }}
                          onClick={() => verifiedHackathon.image && openModal(verifiedHackathon)}
                          aria-label="View full NYC CodeQuest certificate"
                          className="relative group block w-full cursor-pointer rounded-2xl overflow-hidden bg-void-950 border border-white/10 hover:border-emerald-glow/50 transition-all shadow-xl aspect-[1.414/1] max-w-md focus:outline-none focus:ring-2 focus:ring-emerald-glow/50"
                        >
                          {verifiedHackathon.image && (
                            <img
                              src={verifiedHackathon.image}
                              alt="NYC CodeQuest Certificate of Achievement — Round 3 Qualifier"
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                              loading="lazy"
                            />
                          )}

                          {/* Hover Overlay */}
                          <div className="absolute inset-0 bg-void-950/70 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-4 text-center">
                            <div className="p-3 rounded-full bg-emerald-glow/20 text-emerald-glow border border-emerald-glow/40 shadow-glow-sm">
                              <ZoomIn className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <span className="font-mono text-xs font-semibold text-white tracking-wider">
                              Click to Expand Certificate
                            </span>
                            <span className="font-mono text-[10px] text-cyber-muted">
                              Full-resolution official document
                            </span>
                          </div>

                          {/* Floating Corner Badge on thumbnail */}
                          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-void-950/90 border border-emerald-glow/30 backdrop-blur-md">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-glow" aria-hidden="true" />
                            <span className="font-mono text-[10px] font-bold text-white tracking-wider">
                              CERTIFIED
                            </span>
                          </div>
                        </motion.button>

                        {/* Thumbnail footer caption */}
                        <div className="w-full flex items-center justify-between text-[11px] font-mono text-cyber-muted mt-3 max-w-md px-1">
                          <span className="flex items-center gap-1">
                            <FileText className="w-3.5 h-3.5 text-cyber-silver" aria-hidden="true" />
                            <span>Document: PNG (1.5 MB)</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => verifiedHackathon.image && openModal(verifiedHackathon)}
                            className="text-emerald-glow hover:underline flex items-center gap-1 font-bold"
                          >
                            <span>Open Preview</span>
                            <ZoomIn className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      {/* Right Details Column */}
                      <div className="lg:col-span-7 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-glow/10 border border-emerald-glow/30 text-emerald-glow font-mono text-xs font-bold tracking-wider uppercase shadow-glow-sm">
                              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Verified Achievement</span>
                            </span>
                          </div>

                          {verifiedHackathon.credentialId && (
                            <div className="flex items-center gap-1.5 bg-void-900 border border-white/10 px-3 py-1 rounded-lg">
                              <span className="text-[10px] font-mono text-cyber-muted uppercase">ID:</span>
                              <code className="text-xs font-mono font-bold text-cyber-silver">
                                {verifiedHackathon.credentialId}
                              </code>
                              <button
                                type="button"
                                onClick={() => handleCopyId(verifiedHackathon.credentialId!)}
                                title="Copy Credential ID"
                                className="ml-1 p-1 text-cyber-muted hover:text-emerald-glow transition-colors"
                                aria-label={`Copy Certificate ID ${verifiedHackathon.credentialId}`}
                              >
                                {copiedId === verifiedHackathon.credentialId ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-glow" aria-hidden="true" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                )}
                              </button>
                            </div>
                          )}
                        </div>

                        <div>
                          <div className="font-mono text-xs text-cyber-silver flex items-center gap-2 mb-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-emerald-glow" aria-hidden="true" />
                            <span className="uppercase tracking-widest">{verifiedHackathon.organization}</span>
                            {verifiedHackathon.organizerDetail && (
                              <>
                                <span className="text-white/20" aria-hidden="true">•</span>
                                <span>{verifiedHackathon.organizerDetail}</span>
                              </>
                            )}
                          </div>

                          <h4 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">
                            {verifiedHackathon.achievementTitle || verifiedHackathon.title}
                          </h4>

                          <div className="text-sm font-mono text-emerald-glow mt-1">
                            {verifiedHackathon.title} · Issued to Dinesh Patra
                          </div>
                        </div>

                        {verifiedHackathon.citation && (
                          <div className="p-4 rounded-xl bg-void-900/80 border border-white/5 text-xs sm:text-sm text-cyber-silver/90 font-body leading-relaxed italic">
                            &ldquo;{verifiedHackathon.citation}&rdquo;
                          </div>
                        )}

                        {verifiedHackathon.signatory && (
                          <div className="text-xs font-mono text-cyber-muted">
                            Authorized Signatory:{' '}
                            <strong className="text-white font-medium">{verifiedHackathon.signatory.name}</strong> ({verifiedHackathon.signatory.role})
                          </div>
                        )}

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 w-full">
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => verifiedHackathon.image && openModal(verifiedHackathon)}
                            icon={<ZoomIn className="w-4 h-4" aria-hidden="true" />}
                            className="w-full sm:w-auto min-h-[44px]"
                          >
                            View Full Certificate
                          </Button>

                          {verifiedHackathon.image && (
                            <a
                              href={verifiedHackathon.image}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-void-900 border border-white/10 hover:border-emerald-glow/40 text-xs font-mono text-cyber-silver hover:text-white transition-all min-h-[44px]"
                            >
                              <span>Open in New Tab</span>
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                )}

                {/* Pending Participation: Smart India Hackathon (SIH) */}
                {pendingHackathon && (
                  <motion.article
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: DURATIONS.entrance, delay: 0.1, ease: EASINGS.luxuryDecel }}
                    className="p-6 sm:p-8 rounded-2xl glass-card border border-white/10 hover:border-cyber-amber/30 transition-all relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyber-amber/40 via-cyber-cyan/30 to-transparent" />

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="space-y-3 max-w-3xl">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-amber/10 border border-cyber-amber/30 text-cyber-amber font-mono text-xs font-bold uppercase tracking-wider">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-amber opacity-75" />
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-amber" />
                            </span>
                            <span>Result Awaited</span>
                          </span>

                          <span className="text-white/20" aria-hidden="true">/</span>

                          <span className="font-mono text-xs text-cyber-muted">
                            {pendingHackathon.organization}
                          </span>
                        </div>

                        <h4 className="text-xl sm:text-2xl font-display font-bold text-white">
                          {pendingHackathon.title}
                        </h4>

                        <p className="text-xs sm:text-sm text-cyber-silver/90 font-body leading-relaxed">
                          {pendingHackathon.description}
                        </p>

                        {pendingHackathon.tags && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {pendingHackathon.tags.map((tag, i) => (
                              <span
                                key={i}
                                className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-void-950 text-cyber-muted border border-white/5"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="shrink-0 p-4 rounded-xl bg-void-950/80 border border-white/5 flex flex-col items-center justify-center text-center">
                        <Clock className="w-5 h-5 text-cyber-amber mb-1.5 animate-pulse" aria-hidden="true" />
                        <span className="text-xs font-mono font-bold text-cyber-amber uppercase">
                          Evaluation in Progress
                        </span>
                        <span className="text-[10px] font-mono text-cyber-muted mt-1 max-w-[160px]">
                          Official announcement pending organizer release
                        </span>
                      </div>
                    </div>
                  </motion.article>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Accessible Interactive Lightbox Modal rendered in portal above fixed navbar */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedItem && selectedItem.image && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.18 } }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-void-950/90 backdrop-blur-xl"
                onClick={closeModal}
                role="dialog"
                aria-modal="true"
                aria-labelledby="certificate-modal-title"
              >
                <motion.div
                  initial={{ scale: 0.95, opacity: 0, y: 14 }}
                  animate={{
                    scale: 1,
                    opacity: 1,
                    y: 0,
                    transition: { type: 'spring', damping: 26, stiffness: 320 }
                  }}
                  exit={{ scale: 0.96, opacity: 0, y: 10, transition: { duration: 0.16 } }}
                  className="relative max-w-5xl w-full max-h-[92vh] flex flex-col bg-void-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
                  onClick={e => e.stopPropagation()}
                >
                  {/* Modal Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 p-4 px-5 sm:px-6 border-b border-white/10 bg-void-950/80">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ShieldCheck className="w-4 h-4 text-emerald-glow shrink-0" aria-hidden="true" />
                      <h3
                        id="certificate-modal-title"
                        className="font-mono text-xs font-bold text-white uppercase tracking-wider truncate"
                      >
                        {selectedItem.title} — {selectedItem.organization}
                      </h3>
                      {selectedItem.credentialId && (
                        <>
                          <span className="hidden sm:inline text-white/20" aria-hidden="true">|</span>
                          <span className="hidden sm:inline font-mono text-xs text-cyber-silver shrink-0">
                            {selectedItem.credentialId}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {selectedItem.credentialId && (
                        <button
                          type="button"
                          onClick={() => handleCopyId(selectedItem.credentialId!)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-void-900 border border-white/10 text-xs font-mono text-cyber-silver hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-glow/40"
                        >
                          {copiedId === selectedItem.credentialId ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-glow" aria-hidden="true" />
                              <span className="text-emerald-glow">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copy ID</span>
                            </>
                          )}
                        </button>
                      )}

                      {selectedItem.verificationUrl && (
                        <a
                          href={selectedItem.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-glow/10 border border-emerald-glow/30 text-xs font-mono text-emerald-glow hover:bg-emerald-glow/20 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-glow/40"
                        >
                          <span>Verify</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}

                      <button
                        ref={closeButtonRef}
                        type="button"
                        onClick={closeModal}
                        className="p-1.5 rounded-lg bg-void-900 border border-white/10 text-cyber-muted hover:text-white hover:border-emerald-glow/40 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-glow/50"
                        aria-label="Close certificate preview"
                      >
                        <X className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Modal Image Viewport */}
                  <div className="p-3 sm:p-6 overflow-auto flex items-center justify-center bg-void-950/50">
                    <img
                      src={selectedItem.image}
                      alt={`Full resolution ${selectedItem.title} certificate from ${selectedItem.organization}`}
                      className="max-h-[72vh] w-auto object-contain rounded-lg shadow-2xl border border-white/5"
                    />
                  </div>

                  {/* Modal Footer */}
                  <div className="p-3 px-5 sm:px-6 border-t border-white/10 bg-void-950/80 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-cyber-muted">
                    <span>
                      {selectedItem.issueDate && selectedItem.validUntil
                        ? `Issued ${selectedItem.issueDate} · Valid until ${selectedItem.validUntil}`
                        : `Issued by ${selectedItem.organization}`}
                      {selectedItem.verifiedDate ? ` · Verified ${selectedItem.verifiedDate}` : ''}
                    </span>
                    <div className="flex items-center gap-3">
                      {selectedItem.verificationUrl && (
                        <a
                          href={selectedItem.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sm:hidden text-emerald-glow hover:underline inline-flex items-center gap-1"
                        >
                          <span>Verify Certificate</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                      <span className="hidden sm:inline">Press Esc or click backdrop to close</span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};
