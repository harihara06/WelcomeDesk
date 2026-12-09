/* eslint-disable  */
import React, { useEffect, useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import ImageLoader from "../UI/ImageLoader";
import { Dropdown } from "antd";
import { handleLogout, UserDropdownMenu } from "./Header";
// import useUserStore from "../../store/useUserStore";
import { localStorageGetItem } from "../../utility/Utils";
import ViewProfile from "../../pages/Profile/ViewProfile";

const ICON_MENU_MAP = {
  dashboard: ["Dashboard"],
  clients: ["Clients"],
  products: ["Contact Point Verification", "Risk Control Unit", "Field Agent"],
  settings: [
    "User Managements",
    "Access Settings",
    "Security settings",
    "Product Master",
  ],
  download: ["Download Manager"],
};

const getMenusByIcon = (menus, activeIcon) => {
  const allowed = ICON_MENU_MAP[activeIcon] || [];
  return menus
    .filter(m => allowed.includes(m.menuName))
    .sort((a, b) => a.sortOrder - b.sortOrder);
};

const Sidebar = () => {
  // const userDetails = useUserStore(state => state.userDetails);
  // const profileData = userDetails || {};
  const [activeIcon, setActiveIcon] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  const menuList = JSON.parse(localStorage.getItem("userDetails"));
  const menuResponse = menuList?.menuDetails || [];

  const menusToShow = getMenusByIcon(menuResponse, activeIcon);

  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;

    if (path.startsWith("/dashboard")) {
      setActiveIcon("dashboard");
    } else if (path.startsWith("/clients")) {
      setActiveIcon("clients");
    } else if (
      path.startsWith("/contact-point-verification") ||
      path.startsWith("/risk-control-unit") ||
      path.startsWith("/field-agents")
    ) {
      setActiveIcon("products");
    } else if (path.startsWith("/settings")) {
      setActiveIcon("settings");
    } else if (path.startsWith("/download")) {
      setActiveIcon("download");
    }
  }, [location.pathname]);

  return (
    <div className="flex h-screen overflow-hidden">
      <IconRail
        activeIcon={activeIcon}
        setActiveIcon={setActiveIcon}
        toggleCollapse={() => setCollapsed(p => !p)}
        navigate={navigate}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        // profileData={profileData}
      />

      <div
        className={`
          transition-all duration-300 ease-in-out
          ${collapsed || activeIcon === "dashboard" ? "w-0" : "w-50"}
          overflow-hidden
        `}
      >
        {!collapsed && activeIcon !== "dashboard" && (
          <ContextMenu menus={menusToShow} activeIcon={activeIcon} />
        )}
      </div>
    </div>
  );
};

const IconRail = ({
  activeIcon,
  setActiveIcon,
  navigate,
  collapsed,
  toggleCollapse,
  setCollapsed,
  profileData,
}) => {
  const [profileOpen, setProfileOpen] = useState(false);

  const loginDetails = localStorageGetItem("userDetail");
  const toggleProfileModal = () => {
    setProfileOpen(!profileOpen);
  };

  return (
    <div className="w-16 border-r border-[#051360] h-screen bg-[#051360] flex flex-col">
      <div
        className="flex items-center justify-center py-4 shrink-0 cursor-pointer"
        onClick={toggleCollapse}
      >
        {collapsed || activeIcon === "dashboard" ? (
          <ImageLoader imageKey="StatfinIcon" className="w-7 h-7" />
        ) : (
          <ImageLoader imageKey="Container" className="w-7 h-7 curso" />
        )}
      </div>
      <div className="flex-1 overflow-y-auto flex flex-col items-center gap-4 py-2 scrollbar-hide">
        <IconBtn
          active={activeIcon === "dashboard"}
          onClick={() => {
            setActiveIcon("dashboard");
            navigate("/dashboard");
          }}
        >
          <ImageLoader imageKey="DashboardIcon" className="w-7 h-7" />
        </IconBtn>

        <IconBtn
          active={activeIcon === "clients"}
          onClick={() => {
            setActiveIcon("clients");
            setCollapsed(false);
          }}
        >
          <ImageLoader imageKey="ClientsIcon" className="w-7 h-7" />
        </IconBtn>

        <IconBtn
          active={activeIcon === "products"}
          onClick={() => {
            setActiveIcon("products");
            setCollapsed(false);
          }}
        >
          <ImageLoader imageKey="reportsIcon" className="w-7 h-7" />
        </IconBtn>

        <IconBtn
          active={activeIcon === "settings"}
          onClick={() => {
            setActiveIcon("settings");
            setCollapsed(false);
          }}
        >
          <ImageLoader imageKey="SettingsIcon" className="w-7 h-7" />
        </IconBtn>

        <IconBtn
          active={activeIcon === "download"}
          onClick={() => {
            setActiveIcon("download");
            setCollapsed(false);
          }}
        >
          <ImageLoader imageKey="DownloadManagerIcon" className="w-7 h-7" />
        </IconBtn>
      </div>

      <div className="shrink-0 flex flex-col items-center gap-5 py-4 border-t border-white/10">
        {/* <IconBtn>
          <ImageLoader imageKey="searchIcon" className="w-6 h-6" />
        </IconBtn> */}
        {/* <IconBtn>
          <ImageLoader imageKey="addNewIcon" className="w-6 h-6" />
        </IconBtn> */}
        {/* <IconBtn className="relative">
          <ImageLoader imageKey="NotifyIcon" className="w-6 h-6" />
        </IconBtn> */}

        <Dropdown
          overlay={
            <UserDropdownMenu
              // profileData={profileData}
              onLogout={handleLogout}
              toggleProfileModal={toggleProfileModal}
              loginDetails={loginDetails}
            />
          }
          trigger={["hover"]}
          placement="rightBottom"
          arrow
        >
          <div className="cursor-pointer select-none">
            <ImageLoader
              imageKey="EmployeeIcon"
              className="w-10 h-10 rounded-[10px]"
            />
          </div>
        </Dropdown>
      </div>
      {profileOpen && (
        <ViewProfile isOpen={profileOpen} onClose={toggleProfileModal} />
      )}
    </div>
  );
};

const IconBtn = ({ children, active, ...props }) => (
  <button
    {...props}
    className={`
      relative z-10
       p-3
      rounded-l-[18px] cursor-pointer
      transition-all duration-300
      ${active ? "bg-[#06114B]" : ""}
    `}
  >
    {children}
  </button>
);

const ContextMenu = ({ menus, activeIcon }) => {
  const [expanded, setExpanded] = useState({});
  const [search, setSearch] = useState("");
  const isDeepRoute = path => path.split("/").filter(Boolean).length > 2;
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!search) {
      setExpanded({});
    }
  }, [search]);

  useEffect(() => {
    menus.forEach(menu => {
      if (
        menu.childMenus?.some(c => location.pathname.startsWith(c.webPathUrl))
      ) {
        setExpanded({ [menu.menuName]: true });
      }
    });
  }, [location.pathname, menus]);

  const isSingleMenu = menus.length === 1;

  const normalizedMenus = useMemo(() => {
    if (!isSingleMenu) {
      return menus;
    }

    const onlyMenu = menus[0];

    if (onlyMenu.childMenus?.length) {
      return onlyMenu.childMenus.map(child => ({
        ...child,
        _flat: true,
      }));
    }

    return menus;
  }, [menus, isSingleMenu]);

  useEffect(() => {
    if (!isSingleMenu) return;
    if (!normalizedMenus?.length) return;

    const current = location.pathname.replace(/^\/+|\/+$/g, "");

    // 🚫 DO NOT redirect deep routes like /clients/report/ID
    if (isDeepRoute(current)) return;

    const alreadyInside = normalizedMenus.some(item => {
      if (!item.webPathUrl) return false;

      const target = item.webPathUrl.replace(/^\/+|\/+$/g, "");

      return current === target || current.startsWith(`${target}/`);
    });

    if (alreadyInside) return;

    const firstItem = normalizedMenus[0];

    if (firstItem?.webPathUrl) {
      navigate(firstItem.webPathUrl, { replace: true });
    }
  }, [isSingleMenu, normalizedMenus, location.pathname]);

  const filteredMenus = useMemo(() => {
    if (!search) {
      return normalizedMenus;
    }

    const query = search.toLowerCase();

    return normalizedMenus
      .map(menu => {
        if (menu._flat) {
          return menu.menuName.toLowerCase().includes(query) ? menu : null;
        }

        const parentMatch = menu.menuName.toLowerCase().includes(query);

        const matchedChildren =
          menu.childMenus?.filter(child =>
            child.menuName.toLowerCase().includes(query)
          ) || [];

        if (parentMatch) {
          return menu;
        }

        if (matchedChildren.length) {
          return {
            ...menu,
            childMenus: matchedChildren,
          };
        }

        return null;
      })
      .filter(Boolean);
  }, [normalizedMenus, search]);

  useEffect(() => {
    if (search) {
      const openAll = {};
      filteredMenus.forEach(m => (openAll[m.menuName] = true));
      setExpanded(openAll);
    }
  }, [search, filteredMenus]);

  const ICON_TITLE_MAP = {
    clients: "Clients",
    products: "Services",
    settings: "Settings",
    download: "Download Manager",
  };

  const isActivePath = childPath => {
    if (!childPath) {
      return false;
    }
    const current = location.pathname.replace(/^\/+|\/+$/g, "");
    const child = childPath.replace(/^\/+|\/+$/g, "");
    return current.startsWith(child);
  };

  return (
    <div className="h-full bg-[#06114B] text-white flex flex-col">
      <div className="px-2 py-5 border-b border-[#182461] shrink-0">
        <ImageLoader imageKey="StatfinLogo" />
      </div>
      <div className="px-2 py-3">
        <p className="text-base font-semibold mb-1 capitalize text-white">
          {ICON_TITLE_MAP[activeIcon]}
        </p>
        <div className="h-px w-4 bg-primary-theme mb-1 rounded" />
      </div>

      <div className="px-2 flex items-center gap-1 text-[#919FBE]">
        <ImageLoader imageKey="uiSearch" className="w-4 h-4" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search Modules..."
          className="bg-transparent outline-none w-full text-sm"
        />
      </div>

      <div className="flex-1 overflow-y-auto mt-2">
        {filteredMenus.map(menu => {
          if (menu._flat) {
            const active = isActivePath(menu.webPathUrl);

            return (
              <div
                key={menu.id}
                onClick={() => navigate(menu.webPathUrl)}
                className={`mx-2 my-1 px-4 py-2 rounded-md cursor-pointer text-[13px]
          ${
            active
              ? "bg-[#0F1C60] text-white font-medium"
              : "text-[#A0ADC9] hover:bg-white/10"
          }
        `}
              >
                {menu.menuName}
              </div>
            );
          }

          return (
            <div key={menu.menuName}>
              <div
                onClick={() =>
                  setExpanded(prev => ({
                    [menu.menuName]: !prev[menu.menuName],
                  }))
                }
                className="flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer"
              >
                <AntdTruncate
                  text={menu.menuName}
                  className="text-white text-[13px]"
                />

                {menu.childMenus?.length > 0 && (
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      expanded[menu.menuName] ? "rotate-180" : ""
                    }`}
                  />
                )}
              </div>

              {expanded[menu.menuName] && (
                <div className="px-2 pt-1 pb-2 space-y-1">
                  {menu.childMenus?.map(child => {
                    const active = isActivePath(child.webPathUrl);

                    return (
                      <div
                        key={child.id}
                        onClick={() => navigate(child.webPathUrl)}
                        className={`px-5 py-2 cursor-pointer truncate
                  ${
                    active
                      ? "bg-[#0F1C60] text-white font-medium"
                      : "text-[#A0ADC9] hover:bg-white/10"
                  }
                `}
                      >
                        <AntdTruncate
                          text={child.menuName}
                          className="text-[12px]"
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        <br />
      </div>
    </div>
  );
};

const AntdTruncate = ({ text, className }) => (
  <span className={`block truncate ${className}`}>{text}</span>
);

export default Sidebar;
