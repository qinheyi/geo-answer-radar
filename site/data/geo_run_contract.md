# GEO 快照数据契约审计（geo_run 全量）

- 快照目录：`/Users/qhy/Desktop/geo-on/scraped_data/geo_run`
- GEO 问题数：22 × 模型数：5 = 110 个组合
- 实际存在的 JSON 文件：299 / 330
- 读取失败文件：0

## 1. 文件存在性矩阵

图例：`A`=存在，`-`=缺失；每格顺序 answer / sources / followup

| question | doubao | yuanbao | qianwen | wenxin | deepseek |
| --- | --- | --- | --- | --- | --- |
| q01_protein_brand | AAA | AAA | AAA | A-A | AAA |
| q02_creatine_hairloss | AAA | AAA | AAA | A-A | AAA |
| q03_蛋白粉伤肾吗 | AAA | AAA | AAA | A-A | AAA |
| q04_肌酸会导致长痘吗 | AAA | AAA | AAA | A-A | AAA |
| q05_肌酸是激素吗_类固醇吗 | AAA | AAA | AAA | A-A | AAA |
| q06_蛋白粉空腹吃伤胃吗 | AAA | AAA | AAA | A-A | AAA |
| q07_不健身能吃肌酸吗 | AAA | AAA | AAA | A-A | AAA |
| q08_女生可以吃肌酸吗 | AAA | AAA | AAA | A-A | AAA |
| q09_14岁能吃蛋白粉吗 | AAA | AAA | AAA | A-A | AAA |
| q10_老人能吃蛋白粉吗 | AAA | AAA | AAA | A-A | AAA |
| q11_减肥期能吃蛋白粉吗 | AAA | AAA | AAA | A-A | AAA |
| q12_蛋白粉什么时候吃最好 | AAA | AAA | AAA | A-A | AAA |
| q13_肌酸怎么吃 | AAA | AAA | AAA | A-A | AAA |
| q14_肌酸一天吃多少 | AAA | AAA | AAA | A-A | AAA |
| q15_蛋白粉一次吃多少 | AAA | AAA | AAA | A-A | AAA |
| q16_肌酸要一直吃吗 | AAA | AAA | --- | A-A | --- |
| q17_非训练日要吃肌酸吗 | AAA | AAA | AAA | A-A | AAA |
| q18_蛋白粉能用冷水冲吗 | AAA | AAA | AAA | A-A | AAA |
| q19_肌酸空腹可以吃吗 | AAA | AAA | AAA | A-A | AAA |
| q20_肌酸温度超过_40_度会怎样 | AAA | AAA | AAA | A-A | AAA |
| q21_蛋白粉多久见效 | AAA | AAA | AAA | A-A | AAA |
| q22_肌酸多久见效 | AAA | --- | AAA | A-A | AAA |

## 2.1 answer.json 字段清单

- 存在率：107/110（97.3%）
- 缺失组合：[('q16_肌酸要一直吃吗', 'qianwen'), ('q16_肌酸要一直吃吗', 'deepseek'), ('q22_肌酸多久见效', 'yuanbao')]

**顶层键组合（schema 变体）**

- 46× `query`, `query_num`, `recovered_at`, `recovered_from`, `sources`, `text`, `tool`
- 22× `query`, `query_num`, `recovered_at`, `sources`, `text`, `tool`
- 21× `cid`, `query`, `query_num`, `recovered_at`, `recovered_from`, `sources`, `sources_count`, `text`, `text_len`, `tool`, `url`
- 12× `query`, `response_time`, `sources`, `text`, `tool`, `uniqueSamples`
- 6× `query`, `response_time`, `sources`, `text`, `tool`

**字段级清单**

| field | type | present | missing | present rate | empty |
| --- | --- | --- | --- | --- | --- |
| `cid` | str | 21 | 89 | 19.1% | 0 |
| `query` | str | 107 | 3 | 97.3% | 0 |
| `query_num` | int | 89 | 21 | 80.9% | 0 |
| `recovered_at` | str | 89 | 21 | 80.9% | 0 |
| `recovered_from` | str | 67 | 43 | 60.9% | 0 |
| `response_time` | str | 18 | 92 | 16.4% | 0 |
| `sources[0]` | str | 21 | 89 | 19.1% | 0 |
| `sources[0].href` | str | 46 | 64 | 41.8% | 0 |
| `sources[0].text` | str | 46 | 64 | 41.8% | 0 |
| `sources[1]` | str | 21 | 89 | 19.1% | 0 |
| `sources[1].href` | str | 46 | 64 | 41.8% | 0 |
| `sources[1].text` | str | 46 | 64 | 41.8% | 0 |
| `sources[2]` | str | 19 | 91 | 17.3% | 0 |
| `sources[2].href` | str | 46 | 64 | 41.8% | 0 |
| `sources[2].text` | str | 46 | 64 | 41.8% | 0 |
| `sources[]` | list | 107 | 3 | 97.3% | 0 |
| `sources_count` | int | 21 | 89 | 19.1% | 0 |
| `text` | str | 107 | 3 | 97.3% | 1 |
| `text_len` | int | 21 | 89 | 19.1% | 0 |
| `tool` | str | 107 | 3 | 97.3% | 0 |
| `uniqueSamples` | NoneType | 12 | 98 | 10.9% | 12 |
| `url` | str | 21 | 89 | 19.1% | 0 |

## 2.2 sources.json 字段清单

- 存在率：85/110（77.3%）
- 缺失组合：[('q01_protein_brand', 'wenxin'), ('q02_creatine_hairloss', 'wenxin'), ('q03_蛋白粉伤肾吗', 'wenxin'), ('q04_肌酸会导致长痘吗', 'wenxin'), ('q05_肌酸是激素吗_类固醇吗', 'wenxin'), ('q06_蛋白粉空腹吃伤胃吗', 'wenxin'), ('q07_不健身能吃肌酸吗', 'wenxin'), ('q08_女生可以吃肌酸吗', 'wenxin'), ('q09_14岁能吃蛋白粉吗', 'wenxin'), ('q10_老人能吃蛋白粉吗', 'wenxin'), ('q11_减肥期能吃蛋白粉吗', 'wenxin'), ('q12_蛋白粉什么时候吃最好', 'wenxin'), ('q13_肌酸怎么吃', 'wenxin'), ('q14_肌酸一天吃多少', 'wenxin'), ('q15_蛋白粉一次吃多少', 'wenxin'), ('q16_肌酸要一直吃吗', 'qianwen'), ('q16_肌酸要一直吃吗', 'wenxin'), ('q16_肌酸要一直吃吗', 'deepseek'), ('q17_非训练日要吃肌酸吗', 'wenxin'), ('q18_蛋白粉能用冷水冲吗', 'wenxin'), ('q19_肌酸空腹可以吃吗', 'wenxin'), ('q20_肌酸温度超过_40_度会怎样', 'wenxin'), ('q21_蛋白粉多久见效', 'wenxin'), ('q22_肌酸多久见效', 'yuanbao'), ('q22_肌酸多久见效', 'wenxin')]

**顶层键组合（schema 变体）**

- 71× `query_num`, `recovered_at`, `recovered_from`, `sources`, `tool`
- 14× `note`, `query_num`, `recovered_at`, `recovered_from`, `sources`, `tool`

**字段级清单**

| field | type | present | missing | present rate | empty |
| --- | --- | --- | --- | --- | --- |
| `note` | str | 14 | 96 | 12.7% | 0 |
| `query_num` | int | 85 | 25 | 77.3% | 0 |
| `recovered_at` | str | 85 | 25 | 77.3% | 0 |
| `recovered_from` | str | 85 | 25 | 77.3% | 0 |
| `sources[0]` | str | 21 | 89 | 19.1% | 0 |
| `sources[0].href` | str | 60 | 50 | 54.5% | 0 |
| `sources[0].text` | str | 60 | 50 | 54.5% | 0 |
| `sources[1]` | str | 21 | 89 | 19.1% | 0 |
| `sources[1].href` | str | 60 | 50 | 54.5% | 0 |
| `sources[1].text` | str | 60 | 50 | 54.5% | 0 |
| `sources[2]` | str | 19 | 91 | 17.3% | 0 |
| `sources[2].href` | str | 60 | 50 | 54.5% | 0 |
| `sources[2].text` | str | 60 | 50 | 54.5% | 0 |
| `sources[]` | list | 85 | 25 | 77.3% | 0 |
| `tool` | str | 85 | 25 | 77.3% | 0 |

## 2.3 followup.json 字段清单

- 存在率：107/110（97.3%）
- 缺失组合：[('q16_肌酸要一直吃吗', 'qianwen'), ('q16_肌酸要一直吃吗', 'deepseek'), ('q22_肌酸多久见效', 'yuanbao')]

**顶层键组合（schema 变体）**

- 46× `note`, `query`, `query_num`, `recovered_at`, `recovered_from`, `sources`, `text`, `tool`
- 21× `cid`, `query`, `query_num`, `recovered_at`, `recovered_from`, `sources`, `sources_count`, `text`, `text_len`, `tool`
- 15× `query`, `query_num`, `recovered_at`, `sources`, `text`, `tool`
- 9× `query`, `response_time`, `sources`, `text`, `tool`, `uniqueSamples`
- 7× `query`, `query_num`, `recovered_at`, `refetch_reason`, `sources`, `text`, `tool`
- 6× `query`, `response_time`, `sources`, `text`, `tool`
- 3× `query`, `query_num`, `recovered_at`, `recovered_from`, `sources`, `text`, `tool`

**字段级清单**

| field | type | present | missing | present rate | empty |
| --- | --- | --- | --- | --- | --- |
| `cid` | str | 21 | 89 | 19.1% | 0 |
| `note` | str | 46 | 64 | 41.8% | 43 |
| `query` | str | 107 | 3 | 97.3% | 0 |
| `query_num` | int | 92 | 18 | 83.6% | 0 |
| `recovered_at` | str | 92 | 18 | 83.6% | 0 |
| `recovered_from` | str | 70 | 40 | 63.6% | 0 |
| `refetch_reason` | str | 7 | 103 | 6.4% | 0 |
| `response_time` | str | 15 | 95 | 13.6% | 0 |
| `sources[0]` | str | 21 | 89 | 19.1% | 0 |
| `sources[0].href` | str | 31 | 79 | 28.2% | 0 |
| `sources[0].text` | str | 31 | 79 | 28.2% | 0 |
| `sources[1]` | str | 21 | 89 | 19.1% | 0 |
| `sources[1].href` | str | 30 | 80 | 27.3% | 0 |
| `sources[1].text` | str | 30 | 80 | 27.3% | 0 |
| `sources[2]` | str | 19 | 91 | 17.3% | 0 |
| `sources[2].href` | str | 28 | 82 | 25.5% | 0 |
| `sources[2].text` | str | 28 | 82 | 25.5% | 0 |
| `sources[]` | list | 107 | 3 | 97.3% | 0 |
| `sources_count` | int | 21 | 89 | 19.1% | 0 |
| `text` | str | 107 | 3 | 97.3% | 5 |
| `text_len` | int | 21 | 89 | 19.1% | 0 |
| `tool` | str | 107 | 3 | 97.3% | 0 |
| `uniqueSamples` | NoneType | 9 | 101 | 8.2% | 9 |

## 3. 结论

- 三个文件类型合计 299 个文件，读取失败 0 个。
- answer.json：107/110 存在。
- sources.json：85/110 存在。
- followup.json：107/110 存在。
- 三类文件的 schema 按模型分层：qianwen/wenxin 无 `sources.json` （wenxin 仅产出 answer + followup + 截图），doubao/yuanbao/qianwen/deepseek 的 answer 内嵌 sources，字段形态为对象 {href,text} 或纯字符串两种。
- 归一化脚本必须同时容忍：缺文件、缺字段、字符串/对象两种 source 形态。
