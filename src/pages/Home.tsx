import avatar from "../assets/avatar.jpeg";
import { profile, projects } from "../data";
import { PostList } from "./Blog";

const H = ({ children }: { children: string }) => <h2 className="mb-5 mt-14 text-lg font-bold text-white">{children}</h2>;

export default function Home() {
  return (
    <>
      <header className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">{profile.headline}</h1>
          <p className="mt-4 max-w-2xl">{profile.bio}</p>
        </div>
        <img
          src={avatar}
          alt={`${profile.handle} avatar`}
          width={144}
          height={144}
          className="h-28 w-28 shrink-0 rounded-full border-2 border-g object-cover sm:h-36 sm:w-36"
        />
      </header>

      <H>Projects</H>
      <ul className="space-y-6">
        {projects.map((p) => (
          <li key={p.name} className="glow">
            <h3 className="font-bold text-g">{p.name}</h3>
            <p className="mt-2 max-w-3xl">{p.blurb}</p>
            <p className="mt-2 text-sm text-mute">{p.stack.join(", ")}</p>
            <a className="prose-link mt-3 inline-block" href={p.repo}>{p.linkLabel}</a>
          </li>
        ))}
      </ul>

      <H>Writing</H>
      <PostList />
    </>
  );
}
