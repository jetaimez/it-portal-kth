import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Do not auto-generate AGENTS.md / CLAUDE.md files in the repo.
  agentRules: false,
};

export default nextConfig;
