"use client";
import React from "react";
import styled from "styled-components";

const Nav = styled.nav<{ $isVisible: boolean }>`
  display: flex;
  align-self: flex-end;
  align-items: center;
  gap: 8px;
  opacity: ${({ $isVisible }) => ($isVisible ? 1 : 0)};
  transition: ${({ $isVisible }) => $isVisible && "0.2s all ease-out"};
  pointer-events: ${({ $isVisible }) => ($isVisible ? "auto" : "none")};
`;

const NavButton = styled.button<{ $darkmode: boolean }>`
  padding: 2px 10px;
  border-radius: 20px;
  cursor: pointer;
  white-space: nowrap;
  font-size: 1rem;
  line-height: 1.5;
  font-family:
    Cooper Black,
    Supply,
    Radio Grotesk,
    sans-serif,
    monospace,
    sans-serif;
  background: ${({ $darkmode }) => ($darkmode ? "white" : "#303a49")};
  color: ${({ $darkmode }) => ($darkmode ? "#383842" : "#f4f4f4")};
  transition:
    background 0.15s ease-out,
    transform 0.15s ease-out;
  &:hover {
    background: ${({ $darkmode }) => ($darkmode ? "#e2e3e7" : "#1f2733")};
  }
  &:active {
    transform: scale(0.96);
  }
  &:focus-visible {
    outline: 2px solid ${({ $darkmode }) => ($darkmode ? "white" : "#303a49")};
    outline-offset: 2px;
  }
`;

interface TopNavProps {
  darkmode: boolean;
  isVisible: boolean;
  onCaseStudiesClick: () => void;
  onContactClick: () => void;
}

const TopNav: React.FC<TopNavProps> = ({
  darkmode,
  isVisible,
  onCaseStudiesClick,
  onContactClick,
}) => (
  <Nav $isVisible={isVisible} aria-label="Primary">
    <NavButton type="button" $darkmode={darkmode} onClick={onCaseStudiesClick}>
      Case studies
    </NavButton>
    <NavButton type="button" $darkmode={darkmode} onClick={onContactClick}>
      Contact
    </NavButton>
  </Nav>
);

export default React.memo(TopNav);
