# Review mentions audit — the brand to review evidence link

The published counts are re-derived here from the **raw corpus**, not from the build pipeline, so the two are an independent check of each other.

- Raw corpus: `/Users/qhy/Desktop/geo-on/scraped_data`
- Registry brands: 26
- Raw comment rows read: 7,114
- Spot check seed: 20270106

## 1. Every brand, side by side

`raw hits` counts the comment rows whose text contains the alias, duplicates included. `root hits` counts the rows containing the distinctive root of the name: a root with hits while the alias has none is what a missed spelling looks like.

| brand | aliases searched | raw comment hits | published review_mentions | raw title hits | published review_posts | root hits (comments) | verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 康比特 | 康比特 | 133 | 133 | 1207 | 13 | 康比特:133 | CONFIRMED: the published count matches the raw corpus |
| 湃力维 | 湃力维 / SPARKLEVITA | 0 | 0 | 0 | 0 | 力维:1 | CONFIRMED ZERO: no alias occurs in any comment text |
| ON 奥普帝蒙 | 奥普帝蒙 / ON金标 / ON | 10 | 10 | 291 | 2 | 奥普帝蒙:1 | CONFIRMED: the published count matches the raw corpus |
| ON海外 | ON海外 | 0 | 0 | 0 | 0 | ON:10 | CONFIRMED ZERO: no alias occurs in any comment text |
| 汤臣倍健 | 汤臣倍健 | 0 | 0 | 0 | 0 | 汤臣:0 | CONFIRMED ZERO: no alias occurs in any comment text |
| Myprotein | Myprotein / myprotein / myprotein海外 | 4 | 4 | 100 | 1 | protein:7, myprotein:2 | CONFIRMED: the published count matches the raw corpus |
| 维力维 | 维力维 | 1 | 1 | 0 | 0 | 力维:1 | CONFIRMED: the published count matches the raw corpus |
| 诺特兰德 | 诺特兰德 | 35 | 35 | 257 | 4 | 诺特兰德:35 | CONFIRMED: the published count matches the raw corpus |
| 肌肉科技 | 肌肉科技 / Muscletech | 31 | 31 | 0 | 0 | 肌肉科技:31 | CONFIRMED: the published count matches the raw corpus |
| 美嘉年 | 美嘉年 | 0 | 0 | 0 | 0 | 美嘉:0 | CONFIRMED ZERO: no alias occurs in any comment text |
| foyes | foyes / FoYes / FOYES | 87 | 87 | 733 | 10 | foyes:60 | CONFIRMED: the published count matches the raw corpus |
| allmax | allmax / Allmax / ALLMAX | 26 | 26 | 100 | 1 | allmax:17 | CONFIRMED: the published count matches the raw corpus |
| 纽特舒玛 | 纽特舒玛 | 1 | 1 | 0 | 0 | 纽特:1 | CONFIRMED: the published count matches the raw corpus |
| 康恩贝 | 康恩贝 | 0 | 0 | 0 | 0 | 康恩:0 | CONFIRMED ZERO: no alias occurs in any comment text |
| 狄马泰斯 | 狄马泰斯 / DYMATIZE | 0 | 0 | 0 | 0 | 狄马泰斯:0 | CONFIRMED ZERO: no alias occurs in any comment text |
| 赛霸 | 赛霸 | 10 | 10 | 0 | 0 | 赛霸:10 | CONFIRMED: the published count matches the raw corpus |
| 安利纽崔莱 | 纽崔莱 | 1 | 1 | 0 | 0 | 纽崔莱:1, 安利:10 | CONFIRMED: the published count matches the raw corpus |
| Swisse 斯维诗 | Swisse / swisse / 斯维诗 | 1 | 1 | 93 | 1 | swisse:1, 斯维诗:0 | CONFIRMED: the published count matches the raw corpus |
| 元素力 | 元素力 | 0 | 0 | 0 | 0 | 元素:5 | CONFIRMED ZERO (documented false positive root): the root 元素 also occurs in 微量元素 (trace elements), a different concept |
| 肌肉博士 | 肌肉博士 | 15 | 15 | 420 | 2 | 肌肉博士:15 | CONFIRMED: the published count matches the raw corpus |
| 卓岳博士 | 卓岳博士 | 0 | 0 | 0 | 0 | 卓岳:0 | CONFIRMED ZERO: no alias occurs in any comment text |
| 潘海威元 | 潘海威元 | 0 | 0 | 0 | 0 | 潘海:0 | CONFIRMED ZERO: no alias occurs in any comment text |
| 训练怪兽 | 训练怪兽 | 120 | 120 | 1025 | 6 | 训练怪兽:120 | CONFIRMED: the published count matches the raw corpus |
| 同仁堂 | 同仁堂 | 0 | 0 | 0 | 0 | 同仁堂:0 | CONFIRMED ZERO: no alias occurs in any comment text |
| 雀巢健康科学 | 雀巢健康科学 | 0 | 0 | 0 | 0 | 雀巢:1 | CONFIRMED ZERO (documented false positive root): the root 雀巢 also occurs in 雀巢咖啡 (Nescafe), a different entity from the nutrition division |
| 雅培科学营养 | 雅培科学营养 | 0 | 0 | 0 | 0 | 雅培:0 | CONFIRMED ZERO: no alias occurs in any comment text |

## 2. Alias level detail

| brand | alias | hits in comment text | hits in post titles |
| --- | --- | --- | --- |
| 康比特 | `康比特` | 133 | 1207 |
| 湃力维 | `湃力维` | 0 | 0 |
| 湃力维 | `SPARKLEVITA` | 0 | 0 |
| ON 奥普帝蒙 | `奥普帝蒙` | 1 | 291 |
| ON 奥普帝蒙 | `ON金标` | 2 | 0 |
| ON 奥普帝蒙 | `ON` | 10 | 291 |
| ON海外 | `ON海外` | 0 | 0 |
| 汤臣倍健 | `汤臣倍健` | 0 | 0 |
| Myprotein | `Myprotein` | 2 | 100 |
| Myprotein | `myprotein` | 2 | 0 |
| Myprotein | `myprotein海外` | 0 | 0 |
| 维力维 | `维力维` | 1 | 0 |
| 诺特兰德 | `诺特兰德` | 35 | 257 |
| 肌肉科技 | `肌肉科技` | 31 | 0 |
| 肌肉科技 | `Muscletech` | 0 | 0 |
| 美嘉年 | `美嘉年` | 0 | 0 |
| foyes | `foyes` | 60 | 0 |
| foyes | `FoYes` | 26 | 733 |
| foyes | `FOYES` | 1 | 0 |
| allmax | `allmax` | 17 | 0 |
| allmax | `Allmax` | 6 | 0 |
| allmax | `ALLMAX` | 3 | 100 |
| 纽特舒玛 | `纽特舒玛` | 1 | 0 |
| 康恩贝 | `康恩贝` | 0 | 0 |
| 狄马泰斯 | `狄马泰斯` | 0 | 0 |
| 狄马泰斯 | `DYMATIZE` | 0 | 0 |
| 赛霸 | `赛霸` | 10 | 0 |
| 安利纽崔莱 | `纽崔莱` | 1 | 0 |
| Swisse 斯维诗 | `Swisse` | 0 | 93 |
| Swisse 斯维诗 | `swisse` | 1 | 0 |
| Swisse 斯维诗 | `斯维诗` | 0 | 93 |
| 元素力 | `元素力` | 0 | 0 |
| 肌肉博士 | `肌肉博士` | 15 | 420 |
| 卓岳博士 | `卓岳博士` | 0 | 0 |
| 潘海威元 | `潘海威元` | 0 | 0 |
| 训练怪兽 | `训练怪兽` | 120 | 1025 |
| 同仁堂 | `同仁堂` | 0 | 0 |
| 雀巢健康科学 | `雀巢健康科学` | 0 | 0 |
| 雅培科学营养 | `雅培科学营养` | 0 | 0 |

## 3. Spot check on the brands with no review mention

12 brand(s) have a published count of zero. 5 of them were sampled at random and searched again, alias by alias and root by root.

### ON海外

- aliases searched: `ON海外`
- hits in the comment text: **0**
- hits in the post titles: 0
- root `ON` in the comment text: **10** (of which 0 not explained by another brand)
- conclusion: the corpus really holds no comment about this brand. The zero is a measurement, not a gap.

### 元素力

- aliases searched: `元素力`
- hits in the comment text: **0**
- hits in the post titles: 0
- root `元素` in the comment text: **5** (of which 4 not explained by another brand)
- documented false positive: the root 元素 also occurs in 微量元素 (trace elements), a different concept
  - example: [taobao] 康比特增肌粉在国产蛋白粉里属于大品牌了，许多健身的人都在使用这一款，里面含有多种元素，可以补充运动后的多种营养。有好几种口味，喝起来和奶茶差不多，使用一段时间再
  - example: [xhs] 如果是肠胃不好可以去医院问问需不需要益生元，比如丁酸这种的，缺微量元素的话可以试试全安素。
- conclusion: **confirmed zero** — the only rows containing the root are about a different concept, which is written down in the registry (`root_note`: the root 元素 also occurs in 微量元素 (trace elements), a different concept). The zero is a measurement, not a gap.

### 潘海威元

- aliases searched: `潘海威元`
- hits in the comment text: **0**
- hits in the post titles: 0
- root `潘海` in the comment text: **0** (of which 0 not explained by another brand)
- conclusion: the corpus really holds no comment about this brand. The zero is a measurement, not a gap.

### 雅培科学营养

- aliases searched: `雅培科学营养`
- hits in the comment text: **0**
- hits in the post titles: 0
- root `雅培` in the comment text: **0** (of which 0 not explained by another brand)
- conclusion: the corpus really holds no comment about this brand. The zero is a measurement, not a gap.

### 同仁堂

- aliases searched: `同仁堂`
- hits in the comment text: **0**
- hits in the post titles: 0
- root `同仁堂` in the comment text: **0** (of which 0 not explained by another brand)
- conclusion: the corpus really holds no comment about this brand. The zero is a measurement, not a gap.

Not sampled: 湃力维, 汤臣倍健, 美嘉年, 康恩贝, 狄马泰斯, 卓岳博士, 雀巢健康科学. They carry the same verdict in the table above; raise `--spot-check` to include them.

## 4. Verdict

Every published count matches an independent count over the raw corpus. The brands with a zero really have no comment in the corpus that names them, and the brands with a non zero count have exactly as many as the corpus holds.
