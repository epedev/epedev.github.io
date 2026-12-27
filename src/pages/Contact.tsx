import { profile, project } from "../data";

export default function Contact() {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold text-white">Contact</h1>
     
      <ul className="mt-6 space-y-3">
        {profile.email && <li><a className="prose-link" href={`mailto:${profile.email}`}>{profile.email}</a></li>}
        <li><a className="prose-link" href={`${project.repo}/issues`}>
        <li><a className="prose-link" href={profile.github}>github.com/epedev</a></li>
      </ul>
    </>
  );
}
