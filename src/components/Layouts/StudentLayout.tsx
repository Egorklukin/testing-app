import { NavLink, Outlet } from "react-router";
import {
  LogoIcon,
  ProfileIcon,
  StatsIcon,
  TestsIcon,
} from "C:/Users/kluki/test/src/assets/icons.tsx";
import styled from "@emotion/styled";
import { useTheme } from "../../hooks/useTheme";
import type { Theme } from "../../context/ThemeContext";

type Palette = {
  pageBg: string; // фон основной области
  sidebarBg: string; // фон боковой панели
  textColor: string; // цвет основного текста
  navActiveBg: string; // подсветка активного пункта меню
  logoColor: string;
  buttonBg: string; // оформление кнопки переключения
  buttonColor: string;
  buttonBorder: string;
};

const palettes: Record<Theme, Palette> = {
  light: {
    pageBg: "#ffffff",
    sidebarBg: "#f4f9ff",
    textColor: "#000000",
    navActiveBg: "#e8f5ff",
    logoColor: "#0e73f6",
    buttonBg: "#0e73f6",
    buttonColor: "#ffffff",
    buttonBorder: "#0e73f6",
  },
  dark: {
    pageBg: "#12151c",
    sidebarBg: "#1c212b",
    textColor: "#f2f4f7",
    navActiveBg: "#243447",
    logoColor: "#5b9bff",
    buttonBg: "#0e73f6",
    buttonColor: "#ffffff",
    buttonBorder: "#5b9bff",
  },
};

const Container = styled.div<{ $bg: string; $color: string }>`
  min-height: 100vh;
  display: flex;
  background-color: ${({ $bg }) => $bg};
  color: ${({ $color }) => $color};

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const NavContainer = styled.div<{ $bg: string }>`
  display: flex;
  flex-direction: column;
  margin: 30px 16px;
  gap: 25px;
  width: 240px;
  flex-shrink: 0;
  min-height: 100vh;
  background-color: ${({ $bg }) => $bg};
  border-radius: 16px;
  padding: 16px 12px;

  @media (max-width: 600px) {
    width: 100%;
    min-height: auto;
    border-radius: 0;
  }
`;

const Logo = styled.div<{ $color: string }>`
  color: ${({ $color }) => $color};
`;

const ThemeIcon = styled.button<{
  $bg: string;
  $color: string;
  $border: string;
}>`
  cursor: pointer;
  border: 1px solid ${({ $border }) => $border};
  border-radius: 10px;
  padding: 10px 12px;
  background-color: ${({ $bg }) => $bg};
  color: ${({ $color }) => $color};
  font-size: 14px;
  font-weight: 500;
  transition: background-color 0.2s ease;

  &:hover {
    opacity: 0.9;
  }
`;

const RoutesContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const RouteContainer = styled.div<{ isActive?: boolean; $activeBg: string }>`
  display: flex;
  cursor: pointer;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  background-color: ${({ isActive, $activeBg }) =>
    isActive ? $activeBg : "transparent"};
  border-radius: 10px;
  padding: 10px;
  color: inherit;
`;

const StyledNavLink = styled(NavLink)`
  text-decoration: none;
  color: inherit;

  &.active {
    color: #0e73f6;
  }
`;

const RouteTitle = styled.p`
  font-weight: 500;
  font-size: 14px;
  margin: 0;
`;

const Main = styled.main`
  padding: 26px 36px;
  width: 100%;
`;

export function StudentLayout() {
  const { toggleTheme, theme } = useTheme();
  const colors = palettes[theme];

  const getTheme = (theme: Theme) => {
    const themes = {
      light: "Светлая",
      dark: "Темная",
    };
    return themes[theme];
  };

  return (
    <Container $bg={colors.pageBg} $color={colors.textColor}>
      <NavContainer $bg={colors.sidebarBg}>
        <Logo $color={colors.logoColor}>
          <LogoIcon w={163} h={23} />
        </Logo>
        <ThemeIcon
          $bg={colors.buttonBg}
          $color={colors.buttonColor}
          $border={colors.buttonBorder}
          onClick={() => toggleTheme()}
        >
          {getTheme(theme)}
        </ThemeIcon>
        <RoutesContainer>
          <StyledNavLink to="/student/tests">
            {({ isActive }) => (
              <RouteContainer
                isActive={isActive}
                $activeBg={colors.navActiveBg}
              >
                <TestsIcon size={24} />
                <RouteTitle>Тестирования</RouteTitle>
              </RouteContainer>
            )}
          </StyledNavLink>
          <StyledNavLink to="/student/stats">
            {({ isActive }) => (
              <RouteContainer
                isActive={isActive}
                $activeBg={colors.navActiveBg}
              >
                <StatsIcon size={20} />
                <RouteTitle>Статистика</RouteTitle>
              </RouteContainer>
            )}
          </StyledNavLink>
          <StyledNavLink to="/student/profile">
            {({ isActive }) => (
              <RouteContainer
                isActive={isActive}
                $activeBg={colors.navActiveBg}
              >
                <ProfileIcon w={16} h={20} isActive />
                <RouteTitle>Профиль</RouteTitle>
              </RouteContainer>
            )}
          </StyledNavLink>
        </RoutesContainer>
      </NavContainer>
      <Main>
        <Outlet />
      </Main>
    </Container>
  );
}
