import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut, Menu, Search, Settings, UserRound, UsersRound, X } from "lucide-react";
import { useAuth } from "../../authentication/hooks/useAuth";
import { Link, useNavigate } from "react-router";
import { RouteConstants } from "../../../routes/utils/routeConstants";
import "../styles/Header.scss";
import { logout } from "../service/Header";

export type HeaderNavItem = {
  label: string;
  items?: { label: string; href: string }[];
};

type Props = {
  organizationName?: string;
  userName?: string;
  userAvatarUrl?: string;
  navItems?: HeaderNavItem[];
  onSignIn?: () => void;
  onSignUp?: () => void;
  onSearch?: (query: string) => void;
  onNavigate?: (href: string) => void;
};

const defaultNav: HeaderNavItem[] = [
  { label: "Explore", items: [{ label: "Browse Workers", href: "/workers" }, { label: "Browse Projects", href: "/projects" }] },
  { label: "Hire Talent", items: [{ label: "Find Workers", href: "/hire/workers" }, { label: "Post a Requirement", href: "/hire/post" }] },
  { label: "Get Hired", items: [{ label: "Find Work", href: "/jobs" }, { label: "My Applications", href: "/applications" }] },
  { label: "Community", items: [{ label: "Discussions", href: "/community" }, { label: "Updates", href: "/updates" }] },
];

export function Header({
  organizationName = "Centring Workers Union",
  userName = "User",
  userAvatarUrl,
  navItems = [],
  onSearch,
  onNavigate
}: Props) {
  const [query, setQuery] = useState("");
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const auth = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const closeOutside = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
        setProfileOpen(false);
      }
    };
    const closeEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setProfileOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeEscape);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      document.removeEventListener("keydown", closeEscape);
    };
  }, []);

  const initials = userName.trim().split(/\\s+/).slice(0, 2).map((s) => s[0]?.toUpperCase()).join("") || "U";
  const goTo = (href: string) => {
    onNavigate?.(href);
    setOpenMenu(null);
    setProfileOpen(false);
    setMobileOpen(false);
  };
  const search = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (query.trim()) onSearch?.(query.trim());
  };

  const logoutHandler = async () => {
    try{
      await logout();
      auth.logout();
      navigate(RouteConstants.LOGIN);
    }catch(e){
      console.log(e);
    }
  }

  return (
    <header className="centring-header" ref={rootRef}>
      <div className="centring-header__inner">
        <Link className="centring-header__brand" to={RouteConstants.Home}>
          <UsersRound className="centring-header__brand-icon" aria-hidden="true" />
          <span className="centring-header__divider" />
          <span className="centring-header__brand-name">{organizationName}</span>
        </Link>

        {!auth.isLoggedIn ? (
          <div className="centring-header__auth">
            <button className="centring-header__button centring-header__button--outline" onClick={() => navigate(RouteConstants.REGISTER)} type="button">Sign up</button>
            <button className="centring-header__button centring-header__button--primary" onClick={() => navigate(RouteConstants.LOGIN)} type="button">Sign in</button>
          </div>
        ) : (
          <>
            <button className="centring-header__mobile-toggle" type="button" aria-label="Toggle navigation" aria-expanded={mobileOpen} onClick={() => setMobileOpen((v) => !v)}>
              {mobileOpen ? <X /> : <Menu />}
            </button>
            <div className={`centring-header__right ${mobileOpen ? "is-open" : ""}`}>
              <form className="centring-header__search" role="search" onSubmit={search}>
                <Search size={18} aria-hidden="true" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search here..." aria-label="Search" />
                {query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")}><X size={15} /></button>}
              </form>

              <nav className="centring-header__nav" aria-label="Main navigation">
                {navItems.map((item) => (
                  <div className="centring-header__nav-item" key={item.label}>
                    <button className="centring-header__nav-trigger" type="button" aria-expanded={openMenu === item.label} onClick={() => setOpenMenu((v) => v === item.label ? null : item.label)}>
                      {item.label}{item.items?.length ? <ChevronDown size={15} /> : null}
                    </button>
                    {item.items?.length && openMenu === item.label && (
                      <div className="centring-header__dropdown">
                        {item.items.map((link) => <button className="centring-header__dropdown-link" type="button" key={link.label} onClick={() => goTo(link.href)}>{link.label}</button>)}
                      </div>
                    )}
                  </div>
                ))}
              </nav>

              <div className="centring-header__profile">
                <button className="centring-header__profile-trigger" type="button" aria-label="Account menu" aria-expanded={profileOpen} onClick={() => { setProfileOpen((v) => !v); setOpenMenu(null); }}>
                  {userAvatarUrl ? <img className="centring-header__avatar" src={userAvatarUrl} alt="" /> : <span className="centring-header__avatar centring-header__avatar--initials">{initials}</span>}
                  <ChevronDown size={16} />
                </button>
                {profileOpen && (
                  <div className="centring-header__dropdown centring-header__profile-menu">
                    <div className="centring-header__profile-name">{userName}</div>
                    <button className="centring-header__dropdown-link" type="button" onClick={() => { }}><UserRound size={16} />My profile</button>
                    <button className="centring-header__dropdown-link" type="button" onClick={() => { }}><Settings size={16} />Settings</button>
                    <button className="centring-header__dropdown-link" type="button" onClick={logoutHandler}><LogOut size={16} />Sign out</button>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
