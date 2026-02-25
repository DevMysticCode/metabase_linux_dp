import { screen } from "__support__/ui";
import { createMockUser } from "metabase-types/api/mocks";

import { type SetupOpts, setup } from "./setup";

function setupWhitelabelled(opts: SetupOpts) {
  return setup({
    hasEnterprisePlugins: true,
    hasWhitelabelToken: true,
    ...opts,
  });
}

describe("nav > containers > MainNavbar (EE with token)", () => {
  it("should work correctly", async () => {
    await setupWhitelabelled({
      user: createMockUser({ is_superuser: true }),
    });
    // Main navbar renders successfully
    expect(screen.getByRole("link", { name: /Home/i })).toBeInTheDocument();
  });
});
