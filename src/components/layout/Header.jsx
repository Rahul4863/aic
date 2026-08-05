"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { mainMenu, applyLink } from "@/data/navigation";
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState(null);
  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", isMenuOpen);
  }, [isMenuOpen]);
  const toggleMobileSubmenu = (label) => {
    setOpenMobileSubmenu((prev) => (prev === label ? null : label));
  };
  return (
    <>
      {/* header-section start */}
      <header className="header-section-4">
        <div className="top-bar d-none d-md-block">
          <div className="container-fluid">
            <div className="row">
              <div className="col-xl-12">
                <div className="top-bar-content text-center">
                  <div className="text-wrap">
                    <img src="/assets/img/icons/calendar-time.svg" alt="icon" />
                    <span>
                      Announcement: 3 Month Pre-Incubation Program for Future
                      Founders
                    </span>
                  </div>
                  <a
                    href={applyLink}
                    target="_blank"
                    rel="noreferrer"
                    className="e-primary-btn is-hover-white top-btn top-btn-2"
                  >
                    Join Event
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="header-bottom">
          <div className="container">
            <div className="row">
              <div className="col-xl-12">
                <div className="header-bottom-layout">
                  <div className="header-left-2">
                    <div className="logo-wrap">
                      <Link href="/">
                        <img
                          src="/assets/img/logo/logo.png"
                          alt="AIC IIT Delhi logo"
                        />
                      </Link>
                    </div>
                    <div className="header-divider-bar d-none d-xxl-block"></div>
                    <nav className="main-menu d-none d-xl-block">
                      <ul>
                        {mainMenu.map((item) => (
                          <li
                            key={item.label}
                            className={item.children ? "has-dropdown" : ""}
                          >
                            <Link href={item.href}>{item.label}</Link>
                            {item.children && (
                              <ul className="sub-menu">
                                {item.children.map((child) => (
                                  <li key={child.label}>
                                    {child.external ? (
                                      <a
                                        href={child.href}
                                        target="_blank"
                                        rel="noreferrer"
                                      >
                                        {child.label}
                                      </a>
                                    ) : (
                                      <Link href={child.href}>
                                        {child.label}
                                      </Link>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                        <li>
                          <a
                            className="gradient-fill"
                            target="_blank"
                            rel="noreferrer"
                            href={applyLink}
                          >
                            Apply for Incubation
                          </a>
                        </li>
                      </ul>
                    </nav>
                  </div>
                  <div className="header-right">
                    <div className="header-info d-none d-xl-flex">
                      <a href="tel:+917496959613" className="header-info-icon-2">
                        <i className="fa-regular fa-phone"></i>
                      </a>
                    </div>
                    <div
                      className="header-bar open-mobile-menu d-xl-none"
                      onClick={() => setIsMenuOpen(true)}
                    >
                      <div className="bar bar-1"></div>
                      <div className="bar bar-2"></div>
                      <div className="bar bar-3"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      {/* header-section end */}

      {/* off-canvas-menubar start */}
      <div
        className="off-canvas-menubar"
        style={isMenuOpen ? { right: 0 } : undefined}
      >
        <div className="off-canvas-menubar-body">
          <div className="off-canvas-head">
            <div className="off-canvas-logo">
              <Link href="/">
                <img src="/assets/img/logo/logo.png" alt="AIC IIT Delhi logo" />
              </Link>
            </div>
            <div
              className="off-canvas-menubar-close"
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="fa-regular fa-xmark"></i>
            </div>
          </div>
          <div className="off-canvas-menu">
            <ul>
              {mainMenu.map((item) => (
                <li
                  key={item.label}
                  className={`${item.children ? "has-dropdown" : ""} ${
                    openMobileSubmenu === item.label ? "menu-open" : ""
                  }`}
                >
                  {item.children ? (
                    <a
                      href="#!"
                      onClick={(e) => {
                        e.preventDefault();
                        toggleMobileSubmenu(item.label);
                      }}
                    >
                      {item.label}
                      <i className="fa-regular fa-chevron-down"></i>
                    </a>
                  ) : (
                    <Link href={item.href} onClick={() => setIsMenuOpen(false)}>
                      {item.label}
                    </Link>
                  )}
                  {item.children && (
                    <ul className="sub-menu">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          {child.external ? (
                            <a href={child.href} target="_blank" rel="noreferrer">
                              {child.label}
                            </a>
                          ) : (
                            <Link
                              href={child.href}
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {child.label}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li>
                <a href={applyLink} target="_blank" rel="noreferrer">
                  Apply for Incubation
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div
        className="off-canvas-menubar-overlay"
        style={isMenuOpen ? { opacity: 1, visibility: "visible" } : undefined}
        onClick={() => setIsMenuOpen(false)}
      ></div>
      {/* off-canvas-menubar end */}
    </>
  );
}
