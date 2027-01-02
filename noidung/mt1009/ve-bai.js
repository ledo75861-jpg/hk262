/* Bài giảng của từng câu ở trang luyện tập. Mỗi dòng: chương, bài, các câu. Câu dùng kiến thức của nhiều bài thì ghi bài học sau cùng */
Object.assign(HK.veBai, Object.fromEntries([
  ['c1', 1, 'd1-1 d1-2 d1-2a d1-3 d1-3a h1 h2'],
  ['c1', 2, 'd2-1 d2-2 d2-3 d2-3a d2-4 d2-4a h3'],
  ['c1', 3, 'd3-1'],
  ['c1', 4, 'd1-4 d1-4a d3-2 d3-2a d3-3 d3-3a d3-4 d3-4a h4'],
  ['c2', 1, 'd2-2 d2-3 d2-3a d2-4a h1'],
  ['c2', 2, 'd2-1 d4-1 d4-3a'],
  ['c2', 3, 'd1-1 d1-2 d1-3 d1-3a d1-4 d2-4 h4'],
  ['c2', 4, 'd3-1a d3-2a d3-4b'],
  ['c2', 5, 'd3-3 d3-3a h2'],
  ['c2', 6, 'd3-1 d3-2 d3-4 d3-4a'],
  ['c2', 7, 'd4-2 d4-3 d4-4 h5'],
  ['c2', 8, 'd5-1 d5-1a d5-3 d5-3a d5-3b'],
  ['c2', 9, 'd5-2 d5-2a d5-4 d5-4a h3'],
  ['c2', 10, 'd6-1 d6-2 d6-3 d6-3a d6-4 d6-4a']
].flatMap(([c, b, ds]) => ds.split(' ').map(q => [`mt-${c}-${q}`, `mt1009-${c}-b${b}`]))));
