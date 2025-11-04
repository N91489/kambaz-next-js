"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function KambazNavigation() {
  const pathname = usePathname();

  const links = [
    {
      id: "wd-account-link",
      label: "Account",
      href: "/Account",
      icon: "bi-person-circle",
      external: false,
    },
    {
      id: "wd-dashboard-link",
      label: "Dashboard",
      href: "/Dashboard",
      icon: "bi-speedometer2",
      external: false,
    },
    {
      id: "wd-course-link",
      label: "Courses",
      href: "/Dashboard",
      icon: "bi-book",
      external: false,
    },
    {
      id: "wd-calendar-link",
      label: "Calendar",
      href: "https://registrar.northeastern.edu/article/academic-calendar/",
      icon: "bi-calendar",
      external: true,
    },
    {
      id: "wd-inbox-link",
      label: "Inbox",
      href: "https://outlook.office.com/mail/",
      icon: "bi-envelope",
      external: true,
    },
    {
      id: "wd-labs-link",
      label: "Labs",
      href: "/Labs",
      icon: "bi-flask",
      external: false,
    },
  ];

  const isLinkActive = (link: {
    href: string;
    label: string;
    external: boolean;
  }) => {
    if (link.external) return false;
    if (link.label === "Dashboard") {
      return pathname === "/Dashboard";
    }
    if (link.label === "Courses") {
      return pathname.startsWith("/Courses/");
    }
    return pathname.startsWith(link.href);
  };

  return (
    <div
      id="wd-kambaz-navigation"
      style={{
        width: "120px",
        backgroundColor: "black",
        color: "white",
        position: "fixed",
        top: 0,
        bottom: 0,
        left: 0,
        overflowY: "auto",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          textAlign: "center",
          padding: "15px 10px",
          borderBottom: "1px solid #333",
          fontSize: "11px",
        }}
      >
        <div>
          <b>Nishit Agarwal</b>
        </div>
        <a
          href="https://github.com/N91489/kambaz-next-js"
          target="_blank"
          style={{ color: "#00d4ff", textDecoration: "none", fontSize: "10px" }}
        >
          GitHub
        </a>
      </div>

      {links.map((link) => {
        const isActive = isLinkActive(link);
        const LinkComponent = link.external ? "a" : Link;
        const linkProps = link.external
          ? { href: link.href, target: "_blank", rel: "noopener noreferrer" }
          : { href: link.href };

        return (
          <LinkComponent
            key={link.id}
            {...linkProps}
            id={link.id}
            style={{ textDecoration: "none", display: "block" }}
          >
            <div
              style={{
                textAlign: "center",
                padding: "15px 10px",
                backgroundColor: isActive ? "white" : "black",
                borderBottom: "1px solid #333",
              }}
            >
              <i
                className={`bi ${link.icon}`}
                style={{
                  fontSize: "24px",
                  color: "red",
                  display: "block",
                  marginBottom: "5px",
                }}
              ></i>
              <div
                style={{
                  fontSize: "11px",
                  color: isActive ? "red" : "white",
                  fontWeight: isActive ? "bold" : "normal",
                }}
              >
                {link.label}
              </div>
            </div>
          </LinkComponent>
        );
      })}
    </div>
  );
}
