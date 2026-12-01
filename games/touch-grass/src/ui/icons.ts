// 12 x 12 pixel icons for the things you carry and the notification apps, drawn as SVG rects.
const PAL: Record<string, string> = {
  k: '#1d1b26', w: '#fbf6ec', r: '#e5483b', R: '#a8302a', g: '#6fbf3f', G: '#3d7f34', y: '#f2c75c', Y: '#c9962c', o: '#e9813f',
  b: '#4d7fd6', B: '#2c4f9a', c: '#8fe2ff', C: '#3fa6c9', p: '#ef8fb4', v: '#8d5ad8', n: '#9a6a43', N: '#5c3d27', s: '#e8b393',
  t: '#d8c39a', e: '#8a8f9c', E: '#555a67',
};

const ICONS: Record<string, string[]> = {
  sunglasses: ['............', '............', '............', 'kkkkkkkkkkkk', 'kBBBBkkBBBBk', 'kBccBkkBccBk', 'kBBBBk.kBBBB', '.kBBk...kBBk', '..kk.....kk.', '............', '............', '............'],
  flip: ['...kkkkkk...', '...kEEEEk...', '...kccccK...'.replace('K', 'k'), '...kccccK...'.replace('K', 'k'), '...kEEEEk...', '..kkkkkkkk..', '..keeeeeek..', '..kewewewk..', '..keeeeeek..', '..kewewewk..', '..keeeeeek..', '..kkkkkkkk..'],
  dog: ['............', '.nn......nn.', '.Nnn....nnN.', '.Nnnnnnnnnn.', '..nnknnknn..', '..nnnnnnnn..', '..nnnwwnnn..', '...nnkknn...', '...nwrrwn...', '....wwww....', '............', '............'],
  airplane: ['.....kk.....', '.....kck....', '.....kck....', '....kccck...', 'kkkkkccckkkk', 'kcccccccccck', '.kkkkcckkkk.', '.....cck....', '....kccck...', '...kkkkkkk..', '............', '............'],
  dnd: ['...kkkkkk...', '..kvvvvvvk..', '.kvvvvvvvvk.', 'kvvvwwvvvvvk', 'kvvwwvvvvvvk', 'kvvwwvvvvvvk', 'kvvwwvvvvvvk', 'kvvvwwvvvvvk', '.kvvvwwwvvk.', '..kvvvvvvk..', '...kkkkkk...', '............'],
  blanket: ['............', 'kkkkkkkkkkkk', 'krrwwrrwwrrk', 'krrwwrrwwrrk', 'kwwrrwwrrwwk', 'kwwrrwwrrwwk', 'krrwwrrwwrrk', 'krrwwrrwwrrk', 'kwwrrwwrrwwk', 'kkkkkkkkkkkk', '............', '............'],
  barefoot: ['............', '..s.s.s.....', '.sssss......', '.ssssss.....', '.ssssss.....', '..sssss.....', '..sssss.....', '...ssss.....', '...ssss.....', 'gGgGgGgGgGgG', 'GgGgGgGgGgGg', '............'],
  earbuds: ['............', '..kkk..kkk..', '.kwwwk.kwwwk', '.kwwwk.kwwwk', '..kwk...kwk.', '..kwk...kwk.', '..kwk...kwk.', '..kkk...kkk.', '............', '..y.....y...', '.yyy...yyy..', '..y.....y...'],
  bike: ['............', '.......kk...', '......k.....', '..kkkkkk....', '...k...kk...', '..kk...k.k..', '.kEEk.kEEk..', 'kE..EkE..Ek.', 'kE..EkE..Ek.', '.kEEk..kEEk.', '..kk....kk..', '............'],
  protector: ['..kkkkkkkk..', '..kccccwck..', '..kcccwcck..', '..kccwccck..', '..kcwcccck..', '..kwccccck..', '..kccccwck..', '..kcccwcck..', '..kccwccck..', '..kcccccck..', '..kkkkkkkk..', '............'],
  hat: ['............', '............', '....kkkk....', '...kyyyyk...', '...kyyyyk...', '...krrrrk...', 'kkkkyyyykkkk', 'kyyyyyyyyyyk', '.kkkkkkkkkk.', '............', '............', '............'],
  thumb: ['............', '.....g......', '....gGg.....', '...gG.Gg....', '....gGg.....', '.....G......', '..ssssG.....', '.sssssss....', '.sssssss....', '..ssssss....', '...ssss.....', '............'],
  harder: ['............', '..g..g..g...', '.gG.gGg.gG..', '.Gg.GgG.Gg..', 'gGgGgGgGgGg.', 'GgGgGgGgGgG.', '..ssss......', '.ssssss.....', '.ssssss.....', '..ssss......', '............', '............'],
  grayscale: ['..kkkkkkkk..', '..kEEEEEEk..', '..kwwwwwwk..', '..keeeeeek..', '..kEEEEEEk..', '..kkkkkkkk..', '..kwwwwwwk..', '..keeeeeek..', '..kEEEEEEk..', '..kkkkkkkk..', '............', '............'],
  battery: ['............', '............', 'kkkkkkkkkk..', 'kr.......k..', 'kr.......kk.', 'kr.......kk.', 'kr.......kk.', 'kr.......k..', 'kkkkkkkkkk..', '............', '............', '............'],
  mutegroups: ['............', '.kkkkkk.....', 'kppppppk....', 'kppppppk.kk.', 'kppppppkkppk', '.kkpkkkkpppk', '...k..kppppk', '.......kkpk.', '.r.......k..', '..r.........', '...r........', '............'],
  unsub: ['............', '.kkkkkkkkkk.', '.kwwwwwwwwk.', '.kkwwwwwwkk.', '.kwkwwwwkwk.', '.kwwkkkkwwk.', '.kwwwwwwwwk.', '.kkkkkkkkkk.', '.....r...r..', '......r.r...', '.......r....', '......r.r...'],
  watch: ['....kkkk....', '....kEEk....', '...kkkkkk...', '..kkccccck..', '..kcckcccck.'.slice(0, 12), '..kcckkkcck.', '..kccccccck.', '..kkccccckk.', '...kkkkkk...', '....kEEk....', '....kkkk....', '............'],
  kite: ['.....r......', '....rrr.....', '...rrwrr....', '..rrrwrrr...', '.rrrrwrrrr..', '..bbbwbbb...', '...bbwbb....', '....bwb.....', '.....b......', '.....k......', '......k.....', '.......k....'],
  breath: ['............', '..cc........', '.c..c.......', '....c..ccc..', '...c..c...c.', '..c.......c.', '.cccccccc.c.', '.........c..', '..cccccc....', '........c...', '.......c....', '............'],
  binoculars: ['............', '..kk....kk..', '.kEEk..kEEk.', '.kEEkkkkEEk.', 'kEEEEkkEEEEk', 'kEEEEkkEEEEk', 'kcccEkkEccck', 'kccccEEccccc'.slice(0, 11) + 'k', 'kcccck.kcccc'.slice(0, 11) + 'k', '.kkkk..kkkk.', '............', '............'],
  golden: ['.....y......', '..y..y..y...', '...y.y.y....', '....yyy.....', 'yyyyyYyyyyy.', '....yyy.....', '...y.y.y....', '..y..y..y...', '.....y......', 'oooooooooooo', 'YYYYYYYYYYYY', '............'],
  doom: ['..kkkkkkkk..', '..kccccccck.'.slice(0, 12), '..kcrrrrcck.', '..kcrwwrcck.', '..kcrrrrcck.', '..kcccccck..', '..kcrrrrcck.', '..kcrwwrcck.', '..kcrrrrcck.', '..kcccccck..', '..kkkkkkkk..', '............'],
  receipts: ['............', '..kkkkkkkk..', '..kwwwwwwk..', '..kwbwbwwk..', '..kwwwwwwk..', '..kwbwbwwk..', '..kwwwwwwk..', '..kkkkkkkk..', '...b.b......', '..b.b.......', '............', '............'],
  // notification apps
  app_ping: ['............', '..rrrrrrrr..', '.rrrrrrrrrr.', '.rrrrwwrrrr.', '.rrrrwwrrrr.', '.rrrrwwrrrr.', '.rrrrwwrrrr.', '.rrrrrrrrrr.', '.rrrrwwrrrr.', '.rrrrrrrrrr.', '..rrrrrrrr..', '............'],
  app_dm: ['............', '..bbbbbbbb..', '.bbbbbbbbbb.', '.bwwwwwwwwb.', '.bwwwwwwwwb.', '.bwwwwwwwwb.', '.bbwwwwwwbb.', '.bbbwbbbbbb.', '.bbwbbbbbbb.', '.bbbbbbbbbb.', '..bbbbbbbb..', '............'],
  app_group: ['............', '..pppppppp..', '.pppppppppp.', '.pwwwppwwwp.', '.pwwwppwwwp.', '.pppppppppp.', '.pwwwwwwwwp.', '.pwwwwwwwwp.', '.pppppppppp.', '.pppppppppp.', '..pppppppp..', '............'],
  app_news: ['............', '..yyyyyyyy..', '.yyyyyyyyyy.', '.ykkkkkkkky.', '.yyyyyyyyyy.', '.ykkykkkkky.', '.ykkyyyyyyy.', '.ykkykkkkky.', '.yyyyyyyyyy.', '.yyyyyyyyyy.', '..yyyyyyyy..', '............'],
  app_streak: ['............', '..oooooooo..', '.oooooyoooo.', '.oooooyyooo.', '.ooooyyyooo.', '.oooyywyyoo.', '.oooywwwyoo.', '.oooywwwyoo.', '.ooooyyyooo.', '.oooooooooo.', '..oooooooo..', '............'],
  app_invite: ['............', '..vvvvvvvv..', '.vvkvvvvkvv.', '.vwwwwwwwwv.', '.vwwwwwwwwv.', '.vwwkkwwwwv.', '.vwwkkwwwwv.', '.vwwwwwwwwv.', '.vwwwwwwwwv.', '.vvvvvvvvvv.', '..vvvvvvvv..', '............'],
  heart: ['............', '..kk...kk...', '.kwwk.kwwk..', 'kwwwwkwwwwk.', 'kwwwwwwwwwk.', 'kwwwwwwwwwk.', '.kwwwwwwwk..', '..kwwwwwk...', '...kwwwk....', '....kwk.....', '.....k......', '............'],
  chat: ['............', '..kkkkkkk...', '.kwwwwwwwk..', 'kwwwwwwwwwk.', 'kwwwwwwwwwk.', 'kwwwwwwwwwk.', '.kwwwwwwwk..', '..kkkwkkk...', '....kwk.....', '....kk......', '............', '............'],
  share: ['............', '......k.....', '......kk....', 'kkkkkkwwk...', 'kwwwwwwwwk..', 'kwwwwwwwwwk.', 'kwwwwwwwwk..', 'kkkkkkwwk...', '......kk....', '......k.....', '............', '............'],
  grass: ['............', '............', '....g...g...', '.g..gG.gG.g.', '.gG.Gg.Gg.G.', '.Gg.gGgGg.g.', 'gGgGgGgGgGgG', 'GgGgGgGgGgGg', 'nNnNnNnNnNnN', '............', '............', '............'],
};

export function icon(id: string, px = 3): string {
  const rows = ICONS[id] || ICONS.grass;
  let rects = '';
  rows.forEach((row, y) => { for (let x = 0; x < 12; x++) { const c = PAL[row[x]]; if (c) rects += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${c}"/>`; } });
  return `<svg class="px-icon" width="${12 * px}" height="${12 * px}" viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}
