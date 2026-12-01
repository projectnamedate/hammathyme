// Every line of text the game shows. Lower case, dry, short.
import type { CritterKind } from '../sim/content.ts';

export const BANNERS: Record<CritterKind, { app: string; lines: string[] }> = {
  ping: { app: 'notifications', lines: [
    'someone liked a photo of yours from 2019', 'you have 3 new followers', 'your screen time was up 14% last week',
    'storage almost full', 'a software update is ready', 'you were mentioned in a comment', 'someone viewed your profile',
    'your order has shipped', 'reminder: drink water', 'new login from a device you might recognise',
  ] },
  dm: { app: 'messages', lines: [
    'mum: call me when you can', 'hey u up', 'can you look at something real quick', 'sam: did you see this??',
    'unknown number: is this your car', 'jo: are we still on for later', 'dad: what is the wifi password', 'kai: lol',
  ] },
  group: { app: 'group chat', lines: [
    'the group chat (14)', 'family: 9 new messages', 'fantasy league: 22 new', 'work drinks?? (31)', 'book club (we never read)',
  ] },
  news: { app: 'breaking', lines: [
    'experts react to other experts', 'developing story, more to follow', 'a thing happened, here is how to feel about it',
    'live: the situation is evolving', 'what this means for you (nothing)',
  ] },
  streak: { app: 'streaks', lines: [
    'your 340 day streak ends in 2 hours', 'practise now or lose your streak', 'you missed a day. it’s fine. it’s not fine',
    'keep the streak alive', 'your streak is about to go out',
  ] },
  post: { app: 'the feed', lines: ['a post you have to see'] },
  invite: { app: 'calendar', lines: [
    'invite: sync about the sync', 'meeting moved to right now', 'quick call? (45 min)', 'invite: q3 alignment (optional, mandatory)',
    'can we push this to a quick chat', 'invite: catch up re: catch up',
  ] },
};

export const STAGE_LINES = [
  'touch five patches of grass. the planters count.',
  'touch six patches of grass. the lawns help.',
  'touch six. the dog run is open.',
  'touch seven before the sun goes.',
  'the feed. stand in the rings and look up.',
];

export const LOSE_LINES = [
  'you’ve been doomscrolling for six hours.',
  'you looked up. eventually.',
  'the phone won this one.',
  'it’s been a long day of nothing.',
];

export const WIN_LINE = 'you touched grass.';
export const CREDIT = 'made by hammer with loktar’s sprite-stack-animation kit and the pixelfx effects by patch and hugo duprez';

// the feed you scroll with your head down
export const FEED: [string, string][] = [
  ['@trend.daily', 'you won\u2019t believe what this sandwich did'], ['@fit.guru', 'day 312 of telling you to hydrate'], ['@cat.content', 'he did it again'],
  ['@news.now', 'experts are worried about experts'], ['@your.ex', 'new profile picture'], ['@sponsored', 'limited time only. only today. ends never'],
  ['@lifehacks', 'fold your shirts like this (you won\u2019t)'], ['@park.official', 'it\u2019s a nice day out btw'], ['@crypto.bro', 'still early'],
  ['@asmr', '45 minutes of grass sounds'], ['@mum', 'shared a video: dogs that look like soup'], ['@ai.slop', 'a cat with eleven fingers playing jazz'],
];
