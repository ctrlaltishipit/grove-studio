// Public figures used on the site. Each one was read at its source (see the
// 04-Evidence pack) and is used once. Rules kept here so nobody breaks them:
// every figure shows its source; a Microsoft figure always sits beside an
// Atlassian, Gartner or Pew figure; none is ever written as a GroveStudio
// result; Gartner lines keep their limiting words ("in marketing teams",
// "in supply chain organisations") and their percentages in brackets.

const ATLASSIAN = { label: 'Atlassian, Workplace Woes: Meetings Edition, 20 March 2024. 5,000 knowledge workers.', href: 'https://www.atlassian.com/blog/workplace-woes-meetings' };

export const FIG = {
  // Home, WHY band.
  e2: { big: '54%', line: 'of knowledge workers often leave meetings without a clear idea of next steps or who owns which task.', src: ATLASSIAN },
  e3: { big: '77%', line: 'are often in meetings that end with a decision to schedule another meeting.', src: ATLASSIAN },
  e17: { big: '47%', line: 'of digital workers struggle to find the information they need to do their jobs. The average desk worker now uses 11 apps, up from 6 in 2019.', src: { label: 'Gartner survey of 4,861 employees in the US, UK, India and China, press release, 10 May 2023.', href: 'https://www.gartner.com/en/newsroom/press-releases/2023-05-10-gartner-survey-reveals-47-percent-of-digital-workers-struggle-to-find-the-information-needed-to-effectively-perform-their-jobs' } },
  s6: { big: '84%', line: 'In marketing teams, 84% report high collaboration drag when they work with other functions. Gartner defines it as too many meetings, too much feedback and unclear decision-making authority.', src: { label: 'Gartner survey of 329 marketing leaders and 78 leaders from other functions, July to August 2023, countries not named, press release, 14 May 2024.', href: 'https://www.gartner.com/en/newsroom/press-releases/2024-05-14-gartner-survey-reveals-eighty-four-percent-of-marketers-report-experiencing-high-collaboration-drag-from-cross-functional-work' } },

  // /why, "Why now" band.
  e19: { big: '30%', line: 'of meetings now span multiple time zones.', src: { label: 'Microsoft WorkLab, Breaking down the infinite workday, 17 June 2025, Microsoft 365 data.', href: 'https://www.microsoft.com/en-us/worklab/work-trend-index/breaking-down-infinite-workday' } },
  e23: { big: '53%', line: 'of US workers who work from home at least some of the time say it hurts how connected they feel to co-workers.', src: { label: 'Pew Research Center, 30 March 2023, 5,775 US working adults.', href: 'https://www.pewresearch.org/short-reads/2023/03/30/about-a-third-of-us-workers-who-can-work-from-home-do-so-all-the-time/' } },
  e9: { big: '71%', line: 'of managers thought meetings were costly and unproductive, even before the pandemic.', src: { label: 'As reported by MIT Sloan Management Review, The Surprising Impact of Meeting-Free Days, 18 January 2022.', href: 'https://sloanreview.mit.edu/article/the-surprising-impact-of-meeting-free-days/' } },
  s8: { line: 'Hybrid meetings are ranked the second least productive kind of meeting (17%) by digital workers, and in-person meetings the most productive (46%). In a hybrid meeting some people are in the room and others dial in.', src: { label: 'Gartner survey of 4,861 employees in the US, UK, India and China, September to November 2022, press release, 10 May 2023.', href: 'https://www.gartner.com/en/newsroom/press-releases/2023-5-10-three-quarters-of-digital-workers-want-to-participate-in-creating-their-hybrid-work-model-according-to-gartner' } },

  // /features.
  e34: { big: '66%', line: 'of US adults are highly concerned about people getting inaccurate information from AI. That’s why every Studio answer shows the note it came from.', src: { label: 'Pew Research Center, How the U.S. Public and AI Experts View Artificial Intelligence, 3 April 2025, 5,410 US adults.', href: 'https://www.pewresearch.org/internet/2025/04/03/how-the-us-public-and-ai-experts-view-artificial-intelligence/' } },
  s1: { big: '4.11 hours', line: 'a week is what generative AI tools saved each desk-based worker in supply chain organisations. At team level the saving was 1.5 hours per team member, with no link to better output or higher quality of work.', src: { label: 'Gartner survey of supply chain organisations, global: 265 respondents in August 2024 and 75 interviews with supply chain leaders, press release, 5 February 2025.', href: 'https://www.gartner.com/en/newsroom/press-releases/2025-02-05-gartner-survey-supply-chain-genai-productivity-gains-at-individual-level-while-creating-new-complications-for-organizations' } },
  e7: { big: '78%', line: 'of people say they’re expected to attend so many meetings, it’s hard to get their work done.', src: ATLASSIAN },
};

export const NOT_OURS = 'These figures describe meetings and work in general. They are not GroveStudio results.';
