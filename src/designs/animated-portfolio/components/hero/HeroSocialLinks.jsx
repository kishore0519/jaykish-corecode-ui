import { Github, Linkedin, Mail } from 'lucide-react';

export default function HeroSocialLinks({ profile }) {
  return (
    <div className="ap-social-links">
      {(profile?.social || []).map((item) => (
        <a
          href={item.url}
          key={item.label}
          target="_blank"
          rel="noreferrer"
          aria-label={item.label}
        >
          {item.label === 'GitHub' ? <Github size={16} /> : <Linkedin size={16} />}
        </a>
      ))}
      {profile?.email && (
        <a href={`mailto:${profile.email}`} aria-label="Email">
          <Mail size={16} />
        </a>
      )}
    </div>
  );
}
