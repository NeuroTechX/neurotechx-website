import profiles from '@/data/open-to-work.json';

// Members who asked to be listed as open to work (src/data/open-to-work.json).
// A profile is added only from what the member sent us, with their written consent to publish it,
// and `approved` is set once a NeuroTechX editor has checked the links. No resume files, email
// addresses or phone numbers go in this file. Profiles stay in the member's own language.
export type OpenToWorkProfile = {
  id: string;
  approved: boolean;
  name: string;
  /** What they are looking for, in their words: role, internship, consulting. */
  seeking: string;
  location: string;
  remote?: boolean;
  skills: string[];
  /** One thing they built. `context` marks work done in the NeuroTechX community. */
  built?: { title: string; href?: string; context?: 'hackathon' | 'club' | 'chapter' | 'lab' };
  /** Where an employer reaches them: their LinkedIn, GitHub or personal site. */
  link: string;
  addedAt: string;
  /** Profiles come down after six months unless the member renews. */
  expires: string;
};

export function loadOpenToWork(): OpenToWorkProfile[] {
  const today = new Date().toISOString().slice(0, 10);
  return (profiles as OpenToWorkProfile[])
    .filter((p) => p.approved && p.expires >= today)
    .sort((a, b) => b.addedAt.localeCompare(a.addedAt));
}
