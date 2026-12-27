import { profile } from "../data";

export function Prompt({ path = "~" }: { path?: string }) {
  return (
    <span className="select-none whitespace-nowrap">
      <span className="text-g">{profile.handle}@{profile.host}</span>
      <span className="text-mute">:{path}$ </span>
    </span>
  );
}
