import type { MouseEvent } from "react";

import LogoIcon from "metabase/common/components/LogoIcon";
import { useIsAtHomepageDashboard } from "metabase/common/hooks/use-is-at-homepage-dashboard";
import { useSetting } from "metabase/common/hooks";

import { LogoLink } from "./AppBarLogo.styled";

export interface AppBarLogoProps {
  isSmallAppBar?: boolean;
  isLogoVisible?: boolean;
  isNavBarEnabled?: boolean;
  onLogoClick?: () => void;
}

export function AppBarLogo({
  isLogoVisible,
  isSmallAppBar,
  isNavBarEnabled,
  onLogoClick,
}: AppBarLogoProps): JSX.Element | null {
  const isAtHomepageDashboard = useIsAtHomepageDashboard();
  const homeRedirectUrl = useSetting("home-redirect-url");

  if (!isLogoVisible) {
    return null;
  }

  // Determine the target URL
  const targetUrl = homeRedirectUrl || "/";
  const isExternalUrl = /^https?:\/\//.test(targetUrl);

  const handleClick = (event: MouseEvent) => {
    // If it's an external URL, navigate using window.location
    if (isExternalUrl) {
      event.preventDefault();
      window.location.href = targetUrl;
      return;
    }

    // For internal URLs, prevent navigating to the dashboard homepage when a user is already there
    // https://github.com/metabase/metabase/issues/43800
    if (isAtHomepageDashboard) {
      event.preventDefault();
    }
    onLogoClick?.();
  };

  return (
    <LogoLink
      to={isExternalUrl ? "#" : targetUrl}
      isSmallAppBar={Boolean(isSmallAppBar)}
      onClick={handleClick}
      disabled={!isNavBarEnabled}
      data-testid="main-logo-link"
    >
      <LogoIcon height={32} />
    </LogoLink>
  );
}
