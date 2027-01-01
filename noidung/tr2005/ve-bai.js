/* Bài giảng của từng câu ở trang luyện tập. Câu cần nhiều bài thì ghi bài sau cùng cần đọc. Mỗi dòng: chương, bài, các câu */
HK.veBai = Object.fromEntries([
  ['c1', 1, 'chbd'], ['c1', 2, 'do2 thanh ts1 den ch1 ch2 d1-2 d1-3 d1-4 d2-3'], ['c1', 3, 'don doi ts2 chot ch3 d2-4 d3-3 d3-4 d3-5'], ['c1', 4, 'dk ts3 ch5 d4-2 d4-3 d4-4 d5-1 d5-2 d5-3 d5-4'], ['c1', 5, 'day ch4 d6-2 d6-3 d6-4'], ['c1', 6, 'goc ch6 d7-2 d7-3'],
  ['c2', 1, 'ch2'], ['c2', 2, 'do2 thanh E b2 ts1 ch1 ch4 ch5 d1-4 d2-3 d2-4'], ['c2', 3, 'du ts2 ch3 d3-2 d3-3'], ['c2', 4, 'cp dk d4-3 d4-4'], ['c2', 5, 'poat ts3 ch6 d5-2 d5-3 d5-4'], ['c2', 6, 'nu dem d1-3 d6-2 d6-3 d6-4'],
  ['c3', 1, 'do2 thanh ts1 treo ch1 d1-2 d1-3 d1-4 d3-2 d3-3 d3-4'], ['c3', 2, 'cap ch2 ch3 d2-2 d2-3 d2-4'], ['c3', 3, 'hai ts2 tc ch4 d4-2 d4-3 d4-4 d5-5'], ['c3', 4, 'cot ch5 d5-3 d5-4'], ['c3', 5, 'nhiet ts3 ch6 d6-2 d6-3 d6-4'], ['c3', 6, 'lo tai ch7 d7-3'],
  ['c4', 2, 'bdt'], ['c4', 3, 'do1 do2 truc dai rang ban ch1'], ['c4', 4, 'ts1 ong bdu ch5 d1-5 d1-6 d2-3 d2-4'], ['c4', 5, 'ts2 cs ch3 d3-3 d3-4'], ['c4', 6, 'goc ts3 ch2 d2-5 d4-2 d4-3 d4-4'], ['c4', 7, 'hai ch4 d5-2 d5-3 d5-4 d5-5'],
  ['c5', 2, 'ts1'], ['c5', 3, 'do1 hai bdv ch3'], ['c5', 4, 'do2 ts2 d1-3'], ['c5', 5, 'phan bdm gop ch1 ch2'], ['c5', 6, 'tuong chia ts3 ch5 d1-4 d3-3 d4-2 d4-3 d4-4 d4-5'], ['c5', 7, 'mo ch4 d3-4 d5-2 d5-3 d5-4'],
  ['c6', 3, 'do1 ts1 hop ch3 d1-5'], ['c6', 4, 'bds do2 chuT ts2 ch1 ch2 d2-3 d2-4'], ['c6', 5, 'tuong rai ch4'], ['c6', 6, 'bdt ts3 d3-3 d3-4 d3-5'], ['c6', 7, 'dinh ch5 d4-3 d4-4'], ['c6', 8, 'chon tai d5-3 d5-4 d6-2 d6-3 d6-4'],
  ['c7', 1, 'tho'], ['c7', 3, 'nen ts2 d1-5'], ['c7', 5, 'ch7 ch1 d3-1 d3-2 d3-3 d3-4'], ['c7', 6, 'do1 ts1 ch8 ch2 ch3 d2-2 d2-3 d2-4 d4-1 d4-2 d4-3 d4-4'], ['c7', 7, 'xoan fs gang ch4 ch5 d5-5'], ['c7', 8, 'do2 ts3 tai ch6 d6-3 d6-4'],
  ['c8', 1, 'duong'], ['c8', 2, 'ch2 ch5 d1-2 d1-3'], ['c8', 3, 'do1 ts1 d2-2 d2-3 d2-4'], ['c8', 4, 'do2 ts2 ch1'], ['c8', 5, 'tai ch4 d3-4 d4-1 d4-2 d4-3 d4-4 d4-5'], ['c8', 6, 'ghep chong treo ts3 d5-5'], ['c8', 7, 'giua ch3 d6-3 d6-4'],
  ['c9', 1, 'ch1'], ['c9', 2, 'ch2'], ['c9', 3, 'do2 ts1 ch3 ch6'], ['c9', 4, 'tuong dinh ts2'], ['c9', 5, 'ao ch4 ch5'], ['c9', 6, 'chia'], ['c9', 7, 'rai ts3 xa ch7']
].flatMap(([c, b, ds]) => ds.split(' ').map(q => [`${c}-${q}`, `tr2005-${c}-b${b}`])));
