import { keyframes, useTheme } from "@emotion/react";
import styled from "@emotion/styled";
import {
  AddRounded,
  CategoryRounded,
  DownloadDoneRounded,
  FiberManualRecord,
  Logout,
  SettingsRounded,
  TaskAltRounded,
  ThumbUpRounded,
} from "@mui/icons-material";
import {
  Dialog,
  DialogActions,
  DialogContent,
  Divider,
  IconButton,
  MenuItem,
  SwipeableDrawer,
  Tooltip,
} from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CustomDialogTitle, LogoutDialog, SettingsDialog } from ".";
import { defaultUser } from "../constants/defaultUser";
import { UserContext } from "../contexts/UserContext";
import { DialogBtn, UserAvatar, pulseAnimation, reduceMotion, ring } from "../styles";
import { ColorPalette } from "../theme/themeConfig";
import {
  getProfilePictureFromDB,
  showToast,
  systemInfo,
} from "../utils";

export const ProfileSidebar = () => {
  const { user, setUser } = useContext(UserContext);
  const { name, profilePicture, tasks, settings } = user;
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const [openLogoutDialog, setOpenLogoutDialog] = useState<boolean>(false);
  const [openSettings, setOpenSettings] = useState<boolean>(false);

  const theme = useTheme();
  const n = useNavigate();

  const [avatarSrc, setAvatarSrc] = useState<string | null>(null);

  useEffect(() => {
    const loadProfilePicture = async () => {
      const picture = await getProfilePictureFromDB(profilePicture);
      setAvatarSrc(picture);
    };
    loadProfilePicture();
  }, [profilePicture]);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Container>
      <Tooltip title={<div translate={name ? "no" : "yes"}>{name || "User"}</div>}>
        <IconButton
          aria-label="Sidebar"
          aria-controls={open ? "basic-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={open ? "true" : undefined}
          onClick={handleClick}
          sx={{ zIndex: 1 }}
        >
          <UserAvatar
            src={avatarSrc || undefined}
            alt={name || "User"}
            hasimage={profilePicture !== null}
            pulse={
              user.name === defaultUser.name &&
              user.profilePicture === defaultUser.profilePicture &&
              JSON.stringify(user.settings) === JSON.stringify(defaultUser.settings)
            }
            size="52px"
            onError={() => {
              if (!navigator.onLine) return;
              setUser((prevUser) => ({
                ...prevUser,
                profilePicture: null,
              }));
              showToast("Error in profile picture URL", { type: "error" });
            }}
          >
            {name ? name[0].toUpperCase() : undefined}
          </UserAvatar>
        </IconButton>
      </Tooltip>

      <StyledSwipeableDrawer
        disableBackdropTransition={systemInfo.os !== "iOS"}
        disableDiscovery={systemInfo.os === "iOS"}
        id="basic-menu"
        anchor="right"
        open={open}
        onOpen={(e) => e.preventDefault()}
        onClose={handleClose}
      >
        <LogoContainer
          translate="no"
          onClick={() => {
            n("/");
            handleClose();
          }}
        >
          <Logo src="/logo.png" alt="logo" />
          <LogoText>
            <span>Listify</span> <span></span>
          </LogoText>
        </LogoContainer>

        <MenuLink to="/">
          <StyledMenuItem onClick={handleClose}>
            <TaskAltRounded /> &nbsp; Tasks
            {tasks.filter((task) => !task.done).length > 0 && (
              <Tooltip title={`${tasks.filter((task) => !task.done).length} tasks to do`}>
                <MenuLabel>
                  {tasks.filter((task) => !task.done).length > 99
                    ? "99+"
                    : tasks.filter((task) => !task.done).length}
                </MenuLabel>
              </Tooltip>
            )}
          </StyledMenuItem>
        </MenuLink>

        <MenuLink to="/add">
          <StyledMenuItem onClick={handleClose}>
            <AddRounded /> &nbsp; Add Task
          </StyledMenuItem>
        </MenuLink>

        {settings.enableCategories && (
          <MenuLink to="/categories">
            <StyledMenuItem onClick={handleClose}>
              <CategoryRounded /> &nbsp; Categories
            </StyledMenuItem>
          </MenuLink>
        )}
        <StyledDivider />

        <StyledMenuItem
          tabIndex={0}
          onClick={() => {
            handleClose();
            setOpenLogoutDialog(true);
          }}
          sx={{ color: "#780606ff !important" }}
        >
          <Logout className="LogoutIcon" /> &nbsp; Logout
        </StyledMenuItem>

        <ProfileOptionsBottom>
          <SettingsMenuItem
            tabIndex={0}
            onClick={() => {
              setOpenSettings(true);
              handleClose();
            }}

          >
            <SettingsRounded className="SettingsRoundedIcon" /> &nbsp; Settings
          </SettingsMenuItem>

          <StyledDivider />
          <MenuLink to="/user">
            <ProfileMenuItem translate={name ? "no" : "yes"} onClick={handleClose}>
              <UserAvatar
                src={avatarSrc || undefined}
                hasimage={profilePicture !== null}
                size="44px"
              >
                {name ? name[0].toUpperCase() : undefined}
              </UserAvatar>
              <h4 style={{ margin: 0, fontWeight: 600 }}> {name || "User"}</h4>
            </ProfileMenuItem>
          </MenuLink>

          <StyledDivider />
        </ProfileOptionsBottom>
      </StyledSwipeableDrawer>

      <LogoutDialog open={openLogoutDialog} onClose={() => setOpenLogoutDialog(false)} />
      <SettingsDialog
        open={openSettings}
        onClose={() => setOpenSettings(false)}
        handleOpen={() => setOpenSettings(true)}
      />
    </Container>
  );
};

const MenuLink = ({ to, children }: { to: string; children: React.ReactNode }) => {
  const styles: React.CSSProperties = { borderRadius: "14px" };
  return to.startsWith("/") || to === "" ? (
    <Link to={to} style={styles}>
      {children}
    </Link>
  ) : (
    <a href={to} target="_blank" style={styles}>
      {children}
    </a>
  );
};

const Container = styled.div`
  position: absolute;
  right: 16vw;
  top: 14px;
  z-index: 900;
  @media (max-width: 1024px) {
    right: 16px;
  }
  @media print {
    display: none;
  }
`;

const StyledSwipeableDrawer = styled(SwipeableDrawer)`
  & .MuiPaper-root {
    border-radius: 24px 0 0 0;
    min-width: 300px;
    box-shadow: none;
    padding: 4px 12px;
    color: ${({ theme }) => (theme.darkmode ? ColorPalette.fontLight : "#101727")};
    z-index: 999;
    ${({ theme }) => reduceMotion(theme)}
  }
`;

const StyledMenuItem = styled(MenuItem)`
  padding: 16px 12px;
  border-radius: 14px;
  font-weight: 500;
  gap: 6px;

  & svg {
    transition: 0.4s transform;
  }

  &:hover {
    & svg.LogoutIcon {
      animation: ${keyframes`
        0% { transform: scale(1); opacity: 1; }
        50% { transform: scale(0.9) translateX(-2px); opacity: 0.7; }
        100% { transform: scale(1); opacity: 1; }
      `} 0.5s ease-in alternate;
    }
  }
`;

const SettingsMenuItem = styled(StyledMenuItem)`
  background: ${({ theme }) => (theme.darkmode ? "#1f1f1f" : "#101727")};
  color: ${ColorPalette.fontLight} !important;
  margin-top: 8px !important;
`;

const ProfileMenuItem = styled(StyledMenuItem)`
  display: flex;
  align-items: center;
  gap: 10px;
  background: ${({ theme }) => (theme.darkmode ? "#1f1f1f" : "#d7d7d7")};
`;

const MenuLabel = styled.span`
  margin-left: auto;
  font-weight: 600;
  background: ${({ theme }) => theme.primary + "35"};
  color: ${({ theme }) => theme.primary};
  padding: 2px 12px;
  border-radius: 32px;
  font-size: 14px;
`;

const StyledDivider = styled(Divider)`
  margin: 8px 4px;
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
`;

const Logo = styled.img`
  width: 52px;
  height: 52px;
  border-radius: 14px;
`;

const LogoText = styled.h2`
  & span {
    color: #ff8000ff;
  }
`;

const ProfileOptionsBottom = styled.div`
  margin-top: auto;
  margin-bottom: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
