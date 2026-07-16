"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useClient } from "@/hooks/useClient";
import PrincipalModal from "./modal/PrincipalModal";

export default function Navbar() {
  const { client } = useClient();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#inicio", label: "Inicio" },
    { href: "#desafios", label: "Desafíos" },
    { href: "#torneos", label: "Torneos" },
    { href: "#nosotros", label: "Nosotros" },
    { href: "#beneficios", label: "Beneficios" },
    { href: "#contacto", label: "Contacto" },
  ];

  return (
    <>
      <PrincipalModal show={open} onClose={handleClose} client={client} />
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container">
          <div className="nav-wrapper">
            <div className="logo">
              <Link href="/">
                <Image
                  src="/images/logo.png"
                  alt="Veltrix Funding"
                  width={160}
                  height={40}
                  priority
                  sizes="160px"
                />
              </Link>
            </div>

            <ul className={`nav-menu ${isOpen ? "active" : ""}`}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="nav-link"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="movilinicio">
                <a
                  href={client ? "/Dashboard" : "/auth/auth1/login"}
                  className="nav-link"
                  onClick={() => setIsOpen(false)}
                >
                  {client ? `Panel de ${client?.firstname}` : "Iniciar Sesión"}
                </a>
              </li>
              {!client && (
                <li className="movilinicio">
                  <a
                    href={
                      client
                        ? "https://app.veltrixfunding.com"
                        : "/auth/auth1/register"
                    }
                    className="nav-link"
                    onClick={() => setIsOpen(false)}
                  >
                    {client ? "Opera Ahora" : "Registrate Ahora"}
                  </a>
                </li>
              )}
            </ul>

            <div className="nav-buttons">
              <Link
                href={client ? "/Dashboard" : "/auth/auth1/login"}
                className="btn btn-secondary btn-sm"
              >
                {client ? `Panel de ${client?.firstname}` : "Iniciar Sesión"}
              </Link>
              <Link
                href={
                  client
                    ? "https://app.veltrixfunding.com"
                    : "/auth/auth1/register"
                }
                className="btn btn-primary btn-sm"
              >
                {client ? "Opera Ahora" : "Registrate Ahora"}
              </Link>
            </div>

            <button
              className={`hamburger ${isOpen ? "active" : ""}`}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              type="button"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
