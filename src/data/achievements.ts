import { AchievementItem } from '../types';
import certNycCodeQuest from '../assets/certificates/CERT-2026-MFDX9C.png';
import certWifiHacking from '../assets/certificates/CERT-2026-001200.webp';
import certWifiPentesting from '../assets/certificates/CERT-2026-000495.webp';

export const achievementsData: AchievementItem[] = [
  {
    id: 'asd-wifi-hacking-2026',
    type: 'certification',
    title: 'WiFi Hacking',
    organization: 'ASD Academy',
    organizerDetail: '1 Month Course Duration',
    status: 'verified',
    statusLabel: 'Verified Credential',
    credentialId: 'CERT-2026-001200',
    issueDate: '19 August 2026',
    validUntil: '19 August 2027',
    verificationUrl: 'https://skilltrack.top/verify.php?verification_code=CERT-2026-001200',
    verifiedDate: 'December 27, 2026',
    courseLevel: 'Level L1',
    citation: 'This certificate is awarded for successfully completing a 1 Month course duration. The learner demonstrated dedication and consistent participation throughout the training program.',
    image: certWifiHacking,
    description: 'Completed ASD Academy\'s 1-month WiFi Hacking training program covering wireless network fundamentals and security concepts.',
    tags: ['WiFi Security', 'Cybersecurity', 'ASD Academy', 'Level L1']
  },
  {
    id: 'asd-wifi-pentesting-2026',
    type: 'certification',
    title: 'WiFi Pentesting',
    organization: 'ASD Academy',
    organizerDetail: '1 Month Course Duration',
    status: 'verified',
    statusLabel: 'Verified Credential',
    credentialId: 'CERT-2026-000495',
    issueDate: '15 August 2026',
    validUntil: '15 August 2027',
    verificationUrl: 'https://skilltrack.top/verify.php?verification_code=CERT-2026-000495',
    verifiedDate: 'December 27, 2026',
    courseLevel: 'Level L1',
    citation: 'This certificate is awarded for successfully completing a 1 Month course duration. The learner demonstrated dedication and consistent participation throughout the training program.',
    image: certWifiPentesting,
    description: 'Completed ASD Academy\'s 1-month WiFi Pentesting training program focused on assessing wireless network defenses and penetration testing workflows.',
    tags: ['WiFi Pentesting', 'Penetration Testing', 'ASD Academy', 'Level L1']
  },
  {
    id: 'nyc-codequest-2026',
    type: 'hackathon-verified',
    title: 'NYC CodeQuest',
    organization: 'NYC CodeQuest',
    organizerDetail: 'Harsh Vandana Sharma · CEO & Founder',
    status: 'verified',
    statusLabel: 'Verified Achievement',
    achievementTitle: 'Round 3 Qualifier',
    credentialId: 'CERT-2026-MFDX9C',
    citation: 'In recognition of successfully qualifying for and competing in Round 3 of NYC CodeQuest demonstrating exceptional promise, creative thinking, technical aptitude, and determination throughout the competition.',
    signatory: {
      name: 'Harsh Vandana Sharma',
      role: 'CEO & Founder'
    },
    image: certNycCodeQuest,
    description: 'Successfully qualified through competitive screening rounds into Round 3 of NYC CodeQuest, building real-world software and security solutions under competitive constraints.',
    tags: ['NYC CodeQuest', 'Round 3 Qualifier', 'Hackathon', 'Verified Credential']
  },
  {
    id: 'smart-india-hackathon',
    type: 'hackathon-pending',
    title: 'Smart India Hackathon (SIH)',
    organization: 'Ministry of Education Innovation Cell & AICTE',
    organizerDetail: 'Government of India',
    status: 'result-awaited',
    statusLabel: 'Result Awaited',
    achievementTitle: 'National Hackathon Participant',
    description: 'Participated in the premier nationwide innovation hackathon organized by the Ministry of Education Innovation Cell and AICTE. Official project submissions have been concluded; evaluation and final results are currently pending.',
    tags: ['Smart India Hackathon', 'National Innovation', 'Nationwide Hackathon', 'Result Awaited']
  }
];
