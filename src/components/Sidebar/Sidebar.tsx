import React from "react";
import styles from "./Sidebar.module.css";
import { FiMail, FiMapPin, FiGithub, FiLinkedin, FiDownload , } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import { PiCertificate} from "react-icons/pi";
import { BiMailSend } from "react-icons/bi";


export type SidebarLinks = {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  external?: boolean;
};

export type SidebarProps = {
  name?: string;
  role?: string;
  tagline?: string;
  email?: string;
  location?: string;
  avatarSrc?: string | null;
  linkedin?:string;
  resume?:string;
  github?:string;
  leetcode?:string;
  certificate?:string;
  links?: SidebarLinks[];
};

function IconButton({ href, children, label }: { href?: string; children: React.ReactNode; label?: string }) {
  if (href) {
    return (
      <a className={styles.iconBtn} href={href} target="_blank" rel="noreferrer" aria-label={label}>
        {children}
      </a>
    );
  }
  return <div className={styles.iconBtn}>{children}</div>;
}

export default function Sidebar({
  name = "Hritik Manbattulwar",
  role = "Software Engineer",
  tagline = "Open to opportunities",
  email = "manbattulwarhritik@gmail.com",
  location = "Nagpur, India",
  avatarSrc = 'src/assets/avatar.png',
  links = [],
}: SidebarProps) {
  return (
    <aside className={styles.container} aria-label="Sidebar">
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.avatarWrap} aria-hidden>
            {avatarSrc ? (
              <img src={avatarSrc} alt={`${name} avatar`} className={styles.avatarImage} />
            ) : (
              <div className={styles.avatarPlaceholder} />
            )}
          </div>

          <div className={styles.titleWrap}>
            <h1 className={styles.name} title={name}>
              {name}
            </h1>
            <p className={styles.role}>{role}</p>
          </div>
        </div>

        <div className={styles.tagline}>{tagline}</div>
        
        <div className={styles.info}>
          <a className={styles.infoLink} href={`mailto:${email}`}>
            <FiMail className={styles.icon} aria-hidden /> <span className={styles.infoText}>{email}</span>
          </a>

          <a className={styles.infoLink} href="#linkedin" onClick={(e) => e.preventDefault()} aria-disabled>
            <FiLinkedin className={styles.icon} aria-hidden /> <span className={styles.infoText}>LinkedIn</span>
          </a>

          <a className={styles.infoLink} href="#github" onClick={(e) => e.preventDefault()} aria-disabled>
            <FiGithub className={styles.icon} aria-hidden /> <span className={styles.infoText}>GitHub</span>
          </a>

          <a className={styles.infoLink} href="#leetcode" onClick={(e) => e.preventDefault()} aria-disabled>
            <SiLeetcode className={styles.icon} aria-hidden /> <span className={styles.infoText}>Leetcode</span>
          </a>

          <div className={styles.infoLink}>
            <FiMapPin className={styles.icon} aria-hidden /> <span className={styles.infoText}>{location}</span>
          </div>
        </div>
      </div>

      <div className={styles.card + " " + styles.quickLinks}>
        <h3 className={styles.quickTitle}>Quick Links</h3>

        <div className={styles.links}>
          <a className={styles.linkItem} href="/resume">
            <FiDownload className={styles.linkIcon} /> <span>View Resume</span>
          </a>
           <a className={styles.linkItem} href="/certificates">
            <PiCertificate className={styles.linkIcon} /> <span>View certificates</span>
          </a>

          <a className={styles.linkItem} href="/mail">
            <BiMailSend className={styles.linkIcon} /> <span>Send a Mail</span>
          </a>

          {links.map((l) => (
            <a
              key={l.label}
              className={styles.linkItem}
              href={l.href}
              target={l.external ? "_blank" : undefined}
              rel={l.external ? "noreferrer" : undefined}
            >
              {l.icon && <span className={styles.linkIcon}>{l.icon}</span>}
              <span>{l.label}</span>
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
