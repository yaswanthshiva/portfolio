import { describe, expect, it } from "vitest";

import { codingProfiles, internships, projects, stats } from "@/data/portfolio";

describe("owner-provided portfolio information", () => {
  it("includes three internships and the supplied AIMTechnologies dates", () => {
    expect(internships).toHaveLength(3);
    expect(internships.map((job) => job.company)).toEqual([
      "Infosys Springboard",
      "AIMTechnologies",
      "1Stop.ai",
    ]);
    expect(internships.find((job) => job.company === "AIMTechnologies")?.period).toBe(
      "May 2026 – June 2026",
    );
    expect(stats.find((stat) => stat.label === "Internships")?.value).toBe("3");
  });

  it("keeps the unprovided AIMTechnologies certificate unavailable", () => {
    expect(internships.find((job) => job.company === "AIMTechnologies")?.certificateUrl).toBeNull();
  });

  it.each([
    [
      "neuroforge",
      "https://github.com/yaswanthshiva/Enterprise-Software-life-cycle-and-devops-management-system",
    ],
    [
      "smart-agriculture",
      "https://github.com/yaswanthshiva/IOT/tree/main/Smart%20irrigation%20system",
    ],
  ])("uses the supplied repository for %s", (id, url) => {
    expect(projects.find((project) => project.id === id)?.githubUrl).toBe(url);
  });

  it.each([
    ["Codolio", "https://codolio.com/profile/yaswanth_06"],
    ["LeetCode", "https://leetcode.com/u/Yaswanth_shiva"],
    ["HackerRank", "https://www.hackerrank.com/profile/yaswanthshivava1"],
    ["CodeChef", "https://www.codechef.com/users/yaswanth_shiva"],
    ["GeeksforGeeks", "https://www.geeksforgeeks.org/profile/yaswanthshiva006"],
  ])("uses the supplied coding profile for %s", (name, url) => {
    expect(codingProfiles.find((profile) => profile.name === name)?.url).toBe(url);
  });
});
