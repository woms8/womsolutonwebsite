"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { FaAngleDown } from "react-icons/fa";

export default function NavMenu({ items }) {
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const hideTimer = useRef(null);

  const clearHide = () => {
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  };

  const startHide = (delay = 150) => {
    clearHide();
    hideTimer.current = setTimeout(() => {
      setActiveMenu(null);
      setActiveSubmenu(null);
      hideTimer.current = null;
    }, delay);
  };

  const hideMenu = () => {
    clearHide();
    setActiveMenu(null);
    setActiveSubmenu(null);
  };

  return (
    <nav
      className="nav-menu"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "24px",
        flex: 1,
        justifyContent: "center",
      }}
    >
      {items.map((item) => (
        <div
          key={item.id}
          style={{ position: "relative" }}
          onMouseEnter={() => {
            clearHide();
            setActiveMenu(item.id);
          }}
          onMouseLeave={() => startHide()}
        >
          {/* Top Menu Item */}
          {item.href && !item.submenu ? (
            <Link
              href={item.href}
              onClick={hideMenu}
              style={{
                textDecoration: "none",
                color: "#333",
                cursor: "pointer",
                padding: "8px 0",
                display: "block",
              }}
            >
              {item.label}
            </Link>
          ) : (
            <div
              style={{
                color: "#333",
                cursor: "pointer",
                padding: "3px 0",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              {item.label}
              {item.submenu && (
                <span style={{ fontSize: "12px" }}>
                  <FaAngleDown />
                </span>
              )}
            </div>
          )}

          {/* Main Submenu (2 Columns) */}
          {item.submenu && activeMenu === item.id && (
            <div
              style={{
                position: "absolute",
                top: "100%",
                left: "50%",
                width: "600px",
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                transform: "translateX(-50%)",
                background: "#fff",
                border: "1px solid #eee",
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgba(0,0,0,.1)",
                marginTop: "8px",
                zIndex: 1000,
              }}
            >
              {item.submenu.map((subitem, idx) => (
                <div
                  key={idx}
                  style={{
                    position: "relative",
                    width: 300,
                    boxSizing: "border-box",
                    padding: "8px",
                  }}
                  onMouseEnter={() => {
                    clearHide();
                    setActiveSubmenu(idx);
                  }}
                  onMouseLeave={() => startHide()}
                >
                  <Link
                    href={subitem.href || "#"}
                    onClick={hideMenu}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      textDecoration: "none",
                      color: "#0e0a0a",
                      borderBottom:
                        idx < item.submenu.length - 1
                          ? "1px solid #f0f0f0"
                          : "none",
                    }}
                  >
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontWeight: 500, fontSize: "14px" }}>
                        {subitem.name}
                      </span>
                      <span
                        style={{
                          fontSize: "12px",
                          color: "#666",
                          marginTop: "4px",
                        }}
                      >
                        {subitem.description}
                      </span>
                    </div>
                    {subitem.items && (
                      <span style={{ fontSize: "12px" }}>→</span>
                    )}
                  </Link>

                  {/* 3rd Level Menu */}
                  {subitem.items && activeSubmenu === idx && (
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: "100%",
                        background: "#fff",
                        border: "1px solid #eee",
                        borderRadius: "8px",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        minWidth: "240px",
                        marginLeft: "8px",
                        zIndex: 1001,
                      }}
                    >
                      {subitem.items.map((nested, nestedIdx) => (
                        <Link
                          key={nestedIdx}
                          href={nested.href || "#"}
                          style={{
                            display: "block",
                            padding: "10px 16px",
                            textDecoration: "none",
                            color: "#333",
                            fontSize: "13px",
                            borderBottom:
                              nestedIdx < subitem.items.length - 1
                                ? "1px solid #f0f0f0"
                                : "none",
                          }}
                        >
                          {nested.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}
