"use client";

import { useId, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const subscribeNoop = () => () => {};

// false on the server and during hydration, true afterwards
const useIsClient = () =>
  useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );

// toggles between viewport (dark) and papel (light)
export const PaperModeSwitch = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const isClient = useIsClient();
  // the sidebar can be mounted twice (desktop and the mobile sheet), so the id is generated
  const switchId = useId();

  // the theme is only known on the client; the server renders the default (viewport)
  const isPaper = isClient && resolvedTheme === "light";

  return (
    <div className="flex h-9 items-center justify-between gap-3 px-2.5 max-lg:h-11">
      <Label htmlFor={switchId} className="text-sm font-medium text-muted-foreground">
        Modo papel
      </Label>
      <Switch
        id={switchId}
        checked={isPaper}
        onCheckedChange={(checked) => setTheme(checked ? "light" : "dark")}
      />
    </div>
  );
};
