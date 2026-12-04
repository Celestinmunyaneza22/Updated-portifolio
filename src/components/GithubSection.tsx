import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { GitHubCalendar } from "react-github-calendar";
import { motion } from "framer-motion";
import { FiExternalLink, FiGitBranch, FiGithub, FiStar, FiUsers } from "react-icons/fi";
import SectionTitle from "./SectionTitle";
import { profile } from "../data";
import { useTheme } from "../context/theme-context";

interface Repo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

interface GithubUser {
  public_repos: number;
  followers: number;
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572a5",
  HTML: "#e34c26",
  CSS: "#7c5cff",
  Java: "#b07219",
  PHP: "#8892bf",
  "Jupyter Notebook": "#da5b0b",
  Shell: "#89e051",
};
const FALLBACK_COLORS = ["#8e9bff", "#3fd6cd", "#ffb067", "#f472b6", "#a3e635"];

const API = `https://api.github.com/users/${profile.github}`;

export default function GithubSection() {
  const { theme } = useTheme();
  const [repos, setRepos] = useState<Repo[]>([]);
  const [user, setUser] = useState<GithubUser | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      axios.get<Repo[]>(`${API}/repos?sort=updated&per_page=40`, { signal: controller.signal }),
      axios.get<GithubUser>(API, { signal: controller.signal }),
    ])
      .then(([reposResponse, userResponse]) => {
        setRepos(reposResponse.data.filter((r) => !r.fork));
        setUser(userResponse.data);
        setStatus("ready");
      })
      .catch((error: unknown) => {
        if (!axios.isCancel(error)) setStatus("error");
      });
    return () => controller.abort();
  }, []);

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    repos.forEach((r) => {
      if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    });
    const total = [...counts.values()].reduce((a, b) => a + b, 0);
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count], i) => ({
        name,
        percent: total ? Math.round((count / total) * 100) : 0,
        color: LANGUAGE_COLORS[name] ?? FALLBACK_COLORS[i % FALLBACK_COLORS.length],
      }));
  }, [repos]);

  return (
    <section id="github" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle title="Open source and GitHub">
          Live data from my GitHub profile: latest repositories, languages and daily activity.
        </SectionTitle>

        {status === "loading" && <p className="text-muted">Loading repositories…</p>}
        {status === "error" && (
          <p className="glass rounded-2xl p-5 text-muted">
            GitHub data could not be loaded right now (the request may be rate-limited).{" "}
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline">
              Open my GitHub profile
            </a>
            .
          </p>
        )}

        {status === "ready" && (
          <>
            <div className="mb-8 flex flex-wrap gap-4">
              {user && (
                <>
                  <span className="glass flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-semibold">
                    <FiGithub className="text-accent" aria-hidden="true" /> {user.public_repos} public repositories
                  </span>
                  <span className="glass flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-semibold">
                    <FiUsers className="text-accent" aria-hidden="true" /> {user.followers} followers
                  </span>
                </>
              )}
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {repos.slice(0, 6).map((repo, i) => (
                <motion.article
                  key={repo.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                  className="glass flex flex-col rounded-3xl p-6"
                >
                  <h3 className="break-words font-display text-lg font-bold">{repo.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {repo.description ?? "No description yet."}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
                    {repo.language && (
                      <span className="flex items-center gap-1.5">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ background: LANGUAGE_COLORS[repo.language] ?? "var(--accent)" }}
                        />
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1"><FiStar aria-hidden="true" /> {repo.stargazers_count}</span>
                    <span className="flex items-center gap-1"><FiGitBranch aria-hidden="true" /> {repo.forks_count}</span>
                  </div>
                  <div className="mt-5 flex gap-4 text-sm font-semibold">
                    <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-accent">
                      <FiGithub aria-hidden="true" /> Code
                    </a>
                    {repo.homepage && (
                      <a href={repo.homepage} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-accent hover:underline">
                        <FiExternalLink aria-hidden="true" /> Live
                      </a>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>

            {languages.length > 0 && (
              <div className="glass mt-8 rounded-3xl p-6 sm:p-7">
                <h3 className="font-display text-xl font-bold">Most used languages</h3>
                <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-fg/10" role="img" aria-label="Language share across my repositories">
                  {languages.map((l) => (
                    <div key={l.name} style={{ width: `${l.percent}%`, background: l.color }} title={`${l.name} ${l.percent}%`} />
                  ))}
                </div>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  {languages.map((l) => (
                    <li key={l.name} className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: l.color }} />
                      <span className="font-semibold">{l.name}</span>
                      <span className="text-muted">{l.percent}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}

        <div className="glass mt-8 rounded-3xl p-6 sm:p-7">
          <h3 className="font-display text-xl font-bold">Contributions</h3>
          <div className="mt-5 overflow-x-auto pb-2">
            <div className="flex min-w-[720px] justify-center">
              <GitHubCalendar
                username={profile.github}
                colorScheme={theme}
                blockSize={13}
                blockMargin={4}
                fontSize={13}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
