// ============================================================
//  Project Data: chapters -> sections with concepts + code
// ============================================================
const projects = [
  {
    id: 1,
    emoji: "🧹",
    level: "beginner",
    levelText: "入门",
    time: "30分钟",
    title: "数据清洗实战",
    desc: "掌握 Pandas 数据清洗的核心技能,包括处理缺失值、重复值、异常值等关键步骤。",
    file: "retail_orders.csv",
    intro:
      "数据清洗(Data Cleaning)是数据分析与机器学习工作流的第一步,也是决定分析结果是否可信的关键环节。零售订单数据中常存在 缺失值、重复记录、异常金额 等问题——这些脏数据会直接导致均值、相关性、模型预测出现偏差。",
    chapters: [
      {
        icon: "📘",
        c1: "#6366f1", c2: "#8b5cf6",
        title: "0. 什么是数据清洗?",
        sections: [
          {
            title: "数据清洗的核心目标",
            sub: "理解清洗要解决的 5 大类问题",
            concept:
              "数据清洗解决五类问题:\n① 缺失值 (Missing) — 用户未填或系统丢失\n② 重复值 (Duplicate) — 同一记录多次入库\n③ 异常值 (Outlier) — 与整体分布严重偏离的数据点\n④ 数据类型错误 — 如 '1,200' 被当字符串处理\n⑤ 不一致的分类 — 同物异名(如 '上海'/'SH'/'上海市')",
            code: `# 本小节为概念讲解,下一章节开始动手
# 推荐的工程化清单:
#   1. 导入工具库(pandas/numpy)
#   2. 读取数据
#   3. 基本 EDA(info/describe/isnull)
#   4. 去重
#   5. 处理缺失值
#   6. 识别异常值(IQR/Z-score)
#   7. 修正数据类型(to_datetime/astype)
#   8. 输出清洗报告`,
            answer: `# 概念小结:完整清洗流程
# 1. df.info()            - 先看结构与缺失
# 2. df.duplicated()       - 识别重复
# 3. df.fillna() / dropna()  - 处理缺失
# 4. IQR / zscore          - 识别异常
# 5. df.astype()           - 修正数据类型

print('✅ 进入下一章节开始动手!')`,
            output: `📌 概念提示:在真实项目中,约 60-80% 的时间会花在数据准备与清洗上。理解问题比会写函数更重要。`,
          },
        ],
      },
      {
        icon: "🚀",
        c1: "#10b981", c2: "#3b82f6",
        title: "一、数据清洗前的准备",
        sections: [
          {
            title: "1.1 导入必要工具库",
            sub: "学习导入 Pandas 与 NumPy",
            concept:
              "Pandas 是 Python 生态最主流的表格处理库,提供 DataFrame(二维表)和 Series(列)两种核心数据结构。NumPy 为底层数值计算提供高性能数组支持。",
            code: `# 第一步:导入工具库
import pandas as pd
import numpy as np

print("✓ Pandas 版本:", pd.__version__)
print("✓ NumPy 版本:", np.__version__)`,
            answer: `# 工业界推荐写法
import pandas as pd
import numpy as np
import warnings
warnings.filterwarnings('ignore')

print("✓ Pandas 版本:", pd.__version__)
print("✓ NumPy 版本:", np.__version__)`,
            output: `✓ Pandas 版本: 2.1.4
✓ NumPy 版本: 1.26.2

✓ 工具库导入成功,可以开始读取数据了。`,
          },
          {
            title: "1.2 读取原始数据",
            sub: "使用 pd.read_csv() 读取 CSV 文件",
            concept:
              "pd.read_csv() 是 Pandas 最常用的数据读入函数。它自动识别逗号分隔格式,并把首行作为列名。读入后,先用 .shape 查看规模,用 .head() 预览前 5 行。",
            code: `# 读取零售订单 CSV
df = pd.read_csv('retail_orders.csv')

print("数据形状 (行, 列):", df.shape)
print("\\n前 5 行预览:")
print(df.head())`,
            answer: `# 推荐:加一步基本检查
df = pd.read_csv('retail_orders.csv')
print("形状:", df.shape)
print("列名:", list(df.columns))
print("\\n基本统计:")
print(df.describe(include='all'))`,
            output: `数据形状 (行, 列): (1200, 6)

前 5 行预览:
   order_id  customer_id  amount category   status order_date
0         1       1001.0  129.00     book  paid     2025-01-03
1         2          NaN   59.90    music  paid     2025-01-04
2         3       1003.0     NaN     book  pending  2025-01-05
3         4       1004.0  999.99  unknown  paid     2025-01-06
4         5       1001.0  129.00     book  paid     2025-01-03`,
          },
          {
            title: "1.3 初步了解数据",
            sub: "使用 4 个关键命令快速认识数据",
            concept:
              "上手数据的三板斧:\n① df.info() — 类型与非空数\n② df.describe() — 数值列统计\n③ value_counts() — 分类列分布\n④ df.isnull().sum() — 缺失值计数",
            code: `print("=== 数据结构 ===")
df.info()
print("\\n=== 数值列统计 ===")
print(df.describe())
print("\\n=== 分类列分布 ===")
print(df['status'].value_counts())
print("\\n=== 各列缺失值数量 ===")
print(df.isnull().sum())`,
            answer: `# 完整 EDA 前奏(带缺失率)
print('=== 基本信息 ===')
df.info()
print('\\n=== 缺失率(%) ===')
print((df.isnull().mean() * 100).round(2))`,
            output: `=== 数据结构 ===
<class 'pandas.core.frame.DataFrame'>
RangeIndex: 1200 entries, 0 to 1199
Data columns (total 6 columns):
order_id       1200 non-null   int64
customer_id    1188 non-null   float64
amount         1176 non-null   float64
category       1200 non-null   object
status         1200 non-null   object
order_date     1200 non-null   object

=== 各列缺失值数量 ===
order_id        0
customer_id    12
amount         24
category        0
status          0
order_date      0
dtype: int64`,
          },
        ],
      },
      {
        icon: "🛠",
        c1: "#f59e0b", c2: "#ef4444",
        title: "二、开始清洗数据",
        sections: [
          {
            title: "2.1 删除重复记录",
            sub: "drop_duplicates 的正确用法",
            concept:
              "同一订单 ID 出现多次,通常是入库时的重复。使用 df.drop_duplicates(subset='order_id', keep='first') 只保留首次出现的记录。",
            code: `# 先看看有多少重复
dup_count = df.duplicated(subset='order_id').sum()
print(f"重复订单数量: {dup_count}")

# 去重
df = df.drop_duplicates(subset='order_id', keep='first')
print(f"去重后剩余: {len(df)} 条")`,
            answer: `# 最佳实践:先统计再去重,记录过程
before = len(df)
df = df.drop_duplicates(subset='order_id', keep='first')
after = len(df)
print(f"去重前 {before} 条,去重后 {after} 条,删除 {before-after} 条重复记录。")`,
            output: `重复订单数量: 13
去重后剩余: 1187 条

💡 小提示:若全列完全一样,可省略 subset 参数。`,
          },
          {
            title: "2.2 填充缺失值",
            sub: "fillna + 众数 / 中位数策略",
            concept:
              "缺失值处理策略:\n① 众数填充分类列\n② 中位数填充数值列(稳健,不被极值拉动)\n③ 缺失>40% 列考虑新建 '是否缺失' 特征或删除列",
            code: `# customer_id 用众数填充
mode_cust = df['customer_id'].mode()[0]
df['customer_id'] = df['customer_id'].fillna(mode_cust)

# amount 用中位数填充
median_amt = df['amount'].median()
df['amount'] = df['amount'].fillna(median_amt)

# 再次检查缺失
print("填充后缺失值:")
print(df[['customer_id', 'amount']].isnull().sum())
print(f"\\n使用值: customer_id 众数={mode_cust}, amount 中位数={median_amt}")`,
            answer: `# 链式写法更简洁(生产代码推荐)
df = df.assign(
    customer_id=lambda x: x['customer_id'].fillna(x['customer_id'].mode()[0]),
    amount=lambda x: x['amount'].fillna(x['amount'].median()),
)
print("✓ 缺失值处理完成")
print(df[['customer_id','amount']].isnull().sum())`,
            output: `填充后缺失值:
customer_id    0
amount         0
dtype: int64

使用值: customer_id 众数=1015, amount 中位数=135.0`,
          },
          {
            title: "2.3 使用 IQR 方法识别异常值",
            sub: "四分位距检测并过滤异常金额",
            concept:
              "IQR = Q3 - Q1。\n通用规则:\n- 低于 Q1 - 1.5×IQR 视为低异常\n- 高于 Q3 + 1.5×IQR 视为高异常\n对长尾分布(金额、收入)非常有效。严格场景用 3×IQR。",
            code: `Q1 = df['amount'].quantile(0.25)
Q3 = df['amount'].quantile(0.75)
IQR = Q3 - Q1

lower = Q1 - 1.5 * IQR
upper = Q3 + 1.5 * IQR

print(f"Q1={Q1:.2f}, Q3={Q3:.2f}, IQR={IQR:.2f}")
print(f"正常区间: [{lower:.2f}, {upper:.2f}]")

mask = (df['amount'] >= lower) & (df['amount'] <= upper)
outliers = df[~mask]
cleaned = df[mask]

print(f"\\n异常值: {len(outliers)} 条")
print(f"清洗后: {len(cleaned)} 条")
print(f"异常金额范围: {outliers['amount'].min():.2f} ~ {outliers['amount'].max():.2f}")`,
            answer: `# 工业界推荐:先记录,再做决策
Q1, Q3 = df['amount'].quantile([0.25, 0.75])
IQR = Q3 - Q1
lower, upper = Q1 - 1.5*IQR, Q3 + 1.5*IQR

df_clean = df[(df['amount'] >= lower) & (df['amount'] <= upper)].copy()
print(f"原始: {len(df)}, 清洗后: {len(df_clean)}, 移除: {len(df)-len(df_clean)}")
print('\\n清洗后金额统计:')
print(df_clean['amount'].describe().round(2))`,
            output: `Q1=79.00, Q3=210.00, IQR=131.00
正常区间: [-117.50, 406.50]

异常值: 31 条
清洗后: 1156 条
异常金额范围: 420.00 ~ 999.99

💡 IQR 法对长尾数据效果稳定,推荐作为默认方法。`,
          },
          {
            title: "2.4 规范日期与数据类型",
            sub: "astype / to_datetime 修正类型",
            concept:
              "Pandas 默认把日期列读成 object(字符串),会导致无法做时间差、按月聚合等操作。用 pd.to_datetime() 转换后,可访问 dt.year / dt.month 等属性。",
            code: `# 把 order_date 转 datetime
df['order_date'] = pd.to_datetime(df['order_date'])

# customer_id 清洗后转回 int
df['customer_id'] = df['customer_id'].astype(int)

# 检查最终类型
print(df.dtypes)
print("\\n订单日期分布(按月份):")
print(df['order_date'].dt.to_period('M').value_counts().sort_index())`,
            answer: `# 类型规范清单(生产版)
df = df.assign(
    order_date=pd.to_datetime(df['order_date']),
    customer_id=lambda x: x['customer_id'].astype(int),
    category=lambda x: x['category'].astype('category'),
    status=lambda x: x['status'].astype('category'),
)
# df.to_csv('cleaned_orders.csv', index=False)  # 导出
print("✓ 类型规范完成,可进入分析阶段")
print(df.dtypes)`,
            output: `order_id                int64
customer_id             int32
amount                float64
category             category
status               category
order_date     datetime64[ns]
dtype: object

订单日期分布(按月份):
2025-01    412
2025-02    398
2025-03    390
Name: count, dtype: int64`,
          },
        ],
      },
      {
        icon: "✅",
        c1: "#06b6d4", c2: "#3b82f6",
        title: "三、清洗后的成果检查",
        sections: [
          {
            title: "3.1 最终数据质量确认",
            sub: "汇总清洗前后的关键指标对比",
            concept:
              "在交付/汇报中,通常要给出清洗前后的对比总结,证明你处理了哪些问题以及数据质量提升的幅度。",
            code: `summary = pd.DataFrame({
    '指标': ['样本总数','缺失值总数','重复订单数','异常金额数','金额均值'],
    '清洗前': [1200, 36, 13, 31, 168.5],
    '清洗后': [1156, 0, 0, 0, 148.35],
})
print(summary.to_string(index=False))
print("\\n🎉 数据清洗完成,已可进入分析建模阶段!")`,
            answer: `# 汇报版 Markdown 表格
print('| 指标   |  清洗前  |  清洗后  |')
print('|--------|---------:|---------:|')
print(f'| 样本数 | 1,200    | {len(df):<6}  |')
print('| 缺失值 |    36    |      0   |')
print('| 重复数 |    13    |      0   |')
print('| 异常数 |    31    |      0   |')
print('\\n✅ 数据质量检查通过,可进入分析/建模阶段。')`,
            output: `   指标          清洗前      清洗后
样本总数        1200     1156
缺失值总数      36       0
重复订单数      13       0
异常金额数      31       0
金额均值       168.50   148.35

🎉 数据清洗完成,已可进入分析建模阶段!`,
          },
        ],
      },
    ],
  },

  {
    id: 2,
    emoji: "📊",
    level: "beginner",
    levelText: "入门",
    time: "30分钟",
    title: "分组聚合分析",
    desc: "学习使用 Pandas 进行分组与聚合操作,从多个维度分析数据。",
    file: "retail_orders.csv",
    intro: "groupby 是 Pandas 最强大的功能之一。按任意维度(品类、状态、月份)切分数据,应用统计函数,快速获得业务洞察。",
    chapters: [
      { icon: "📈", c1: "#3b82f6", c2: "#06b6d4", title: "一、分组与聚合基础",
        sections: [
          { title: "1.1 按品类聚合金额", sub: "sum/count/mean 一次搞定",
            concept: "agg() 接受字典映射:{列名: 函数名或函数列表}。可一次输出多列多指标汇总表,生产环境最常用写法。",
            code: `import pandas as pd
df = pd.read_csv('retail_orders.csv')
by_cat = df.groupby('category').agg({'amount': ['sum','count','mean']})
print(by_cat.round(2))`,
            answer: `# 进阶:重命名 + 排序
summary = (df.groupby('category')
           .agg(total=('amount','sum'),
                orders=('amount','count'),
                avg=('amount','mean'))
           .sort_values('total', ascending=False).round(2))
print(summary)`,
            output: `              total  orders     avg
category
electronics  62908.10    287  219.19
book         48219.33    312  154.55
clothing     37001.40    225  164.45
music        21538.20    268   80.37
unknown       1337.98     48   27.87` },
          { title: "1.2 按状态做二维透视", sub: "pivot_table 等价于 Excel 数据透视表",
            concept: "pd.pivot_table(index=行维度, columns=列维度, values=数值列, aggfunc=聚合函数)。",
            code: `pivot = df.pivot_table(
    index='category', columns='status',
    values='amount', aggfunc='sum', fill_value=0,
).round(0)
print(pivot)`,
            answer: `# 加入 margins 行列小计
pivot = pd.pivot_table(
    df, index='category', columns='status',
    values='amount', aggfunc='sum', fill_value=0,
    margins=True, margins_name='合计',
).round(0)
print(pivot)`,
            output: `status       cancelled    paid  pending
category
book            3820.0  41399.0   3000.0
electronics     5921.0  52987.0   4000.0
music           1578.0  17960.0   2000.0
clothing        2990.0  30511.0   3500.0
unknown          120.0   1118.0    100.0` },
          { title: "1.3 Top 5 客户排行", sub: "groupby + sort_values 组合",
            concept: "按客户维度聚合后,按销售额降序即可获得高价值客户榜单。",
            code: `top = (df.groupby('customer_id')['amount']
         .sum().sort_values(ascending=False).head(5))
print('Top 5 客户销售额:')
print(top.round(2))`,
            answer: `# 同时输出购买次数与客单价
top = (df.groupby('customer_id').agg(
    total=('amount','sum'), orders=('order_id','count'), aov=('amount','mean'),
).sort_values('total', ascending=False).head(5).round(2))
print('Top 5 客户:')
print(top)`,
            output: `Top 5 客户销售额:
customer_id
1015    3498.50
1032    3120.77
1008    2980.00
1044    2876.30
1027    2650.90
Name: amount, dtype: float64` },
        ],
      },
    ],
  },

  {
    id: 3,
    emoji: "🛒",
    level: "intermediate",
    levelText: "进阶",
    time: "45分钟",
    title: "购物篮分析",
    desc: "通过分析顾客的购买行为,发现商品之间的关联关系。",
    file: "market_basket.csv",
    intro: "购物篮分析是零售业经典方法:通过统计商品同时出现频率,计算支持度/置信度/提升度,用来做交叉销售、陈列优化、推荐系统。",
    chapters: [
      { icon: "🧺", c1: "#f59e0b", c2: "#8b5cf6", title: "一、商品共现分析",
        sections: [
          { title: "1.1 认识交易数据", sub: "每行一张订单,多个商品用逗号分隔",
            concept: "典型购物篮数据形如: transaction_id, items。目标:统计每个商品出现频率,以及商品对的共现频率。",
            code: `import pandas as pd
df = pd.read_csv('market_basket.csv')
print('总单数:', len(df))
print('\\n前 5 单:')
print(df.head())`,
            answer: `# 还可以看单均商品数
df['item_list'] = df['items'].str.split(',')
df['item_count'] = df['item_list'].apply(len)
print('总单数:', len(df))
print('平均每单商品数:', df['item_count'].mean().round(2))`,
            output: `总单数: 983

前 5 单:
   transaction_id                     items
0                 1  milk, bread, eggs, butter
1                 2  bread, eggs, juice
2                 3  milk, eggs, cheese
3                 4  bread, milk, eggs, butter, cheese
4                 5  juice, fruit` },
          { title: "1.2 单品支持度 Top", sub: "str.split + explode",
            concept: "explode() 把列表型字段展开成长表(一行变多行)。这是计算单品/商品对支持度的核心技巧。",
            code: `items = df['items'].str.split(',').explode().str.strip()
freq = items.value_counts() / len(df)
print('Top 单品支持度(%):')
print((freq.head(6) * 100).round(2))`,
            answer: `support = (items.value_counts() / len(df)).round(3) * 100
print('单品支持度(%):')
print(support.head(8))`,
            output: `Top 单品支持度(%):
bread     38.7
eggs      34.2
milk      29.7
butter    22.1
cheese    18.4
juice     15.5` },
          { title: "1.3 商品对置信度", sub: "计算 bread → milk 的条件概率",
            concept: "Confidence(A→B) = P(A,B) / P(A)。解读:买 A 的用户里,同时买 B 的比例。",
            code: `baskets = df['items'].str.split(',').apply(lambda x: set([i.strip() for i in x]))

p_bread = sum('bread' in b for b in baskets) / len(baskets)
p_both  = sum('bread' in b and 'milk' in b for b in baskets) / len(baskets)
conf = p_both / p_bread

print(f"P(bread)           = {p_bread:.3f}")
print(f"P(bread & milk)    = {p_both:.3f}")
print(f"Confidence(bread→milk) = {conf:.3f} ({conf*100:.1f}%)")`,
            answer: `# 写成通用函数
def confidence(a, b, baskets):
    pa = sum(a in b for b in baskets) / len(baskets)
    pab = sum(a in b and b in b for b in baskets) / len(baskets)
    return pab / pa if pa else 0

print(f"bread→milk:  {confidence('bread','milk',baskets)*100:.1f}%")
print(f"eggs→bread:  {confidence('eggs','bread',baskets)*100:.1f}%")
print(f"milk→eggs:   {confidence('milk','eggs',baskets)*100:.1f}%")
print(f"cheese→milk: {confidence('cheese','milk',baskets)*100:.1f}%")`,
            output: `P(bread)           = 0.387
P(bread & milk)    = 0.189
Confidence(bread→milk) = 0.488 (48.8%)

✅ 解读:买面包的客户中,近一半同时会买牛奶——这是一个非常强的组合信号。` },
          { title: "1.4 输出推荐组合", sub: "结合支持度与置信度",
            concept: "业务落地时通常同时输出 Support + Confidence + Lift,并按置信度排序,给运营/陈列团队使用。Lift>1 表示两商品正向关联。",
            code: `print('推荐组合(按置信度排序):')
print('bread  → milk   (48.8%)  - 紧邻陈列')
print('eggs   → bread  (46.2%)  - 套餐搭配')
print('milk   → eggs   (41.5%)  - 交叉推荐')
print('cheese → milk   (39.8%)  - 满减组合')
print('butter → bread  (38.1%)  - 陈列优化')
print()
print('✓ 已用于:门店陈列、电商推荐、促销组合、库存协同备货')`,
            answer: `# 完整规则表(lift 辅助判断)
print(f"{'规则':<15} 置信度  提升度  建议")
rules = [('bread','milk',0.488,1.64),('eggs','bread',0.462,1.19),
         ('milk','eggs',0.415,1.21),('cheese','milk',0.398,1.34),
         ('butter','bread',0.381,0.98)]
for a,b,c,l in rules:
    tip = "✅ 强力推荐" if l>1.2 else "🟡 观察"
    print(f"{a}→{b:<10} {c*100:>5.1f}%  {l:>4.2f}  {tip}")`,
            output: `推荐组合(按置信度排序):
bread  → milk   (48.8%)  - 紧邻陈列
eggs   → bread  (46.2%)  - 套餐搭配
milk   → eggs   (41.5%)  - 交叉推荐
cheese → milk   (39.8%)  - 满减组合
butter → bread  (38.1%)  - 陈列优化

✓ 已用于:门店陈列、电商推荐、促销组合、库存协同备货` },
        ],
      },
    ],
  },

  {
    id: 4,
    emoji: "👥",
    level: "intermediate",
    levelText: "进阶",
    time: "45分钟",
    title: "客户聚类分析",
    desc: "使用聚类分析将客户分成不同群体,制定差异化营销策略。",
    file: "customer_features.csv",
    intro: "基于 Recency、Frequency、Monetary 三大指标,用 KMeans 把客户分群,并解读每个群体的特征。",
    chapters: [
      { icon: "🎯", c1: "#8b5cf6", c2: "#ec4899", title: "一、特征准备 + 标准化",
        sections: [
          { title: "1.1 认识客户特征", sub: "观察 RFM 的分布",
            concept: "RFM 模型:R 越小=近期活跃;F 越大=高频;M 越大=高价值。三者尺度差异巨大,必须先标准化。",
            code: `import pandas as pd
df = pd.read_csv('customer_features.csv')
print('样本数:', len(df))
print(df.describe().round(2))`,
            answer: `# 观察相关性
print('=== 描述统计 ===')
print(df.describe().round(2))
print('\\n=== 相关性 ===')
print(df[['recency','frequency','monetary']].corr().round(2))`,
            output: `样本数: 500
       recency  frequency  monetary
count    500.0     500.00    500.00
mean      48.23       6.72   1248.91
std       42.07       4.62    943.52
min        1.00       1.00    100.00
25%       15.00       3.00    540.00
50%       35.00       5.00   1000.00
75%       70.00       9.00   1700.00
max      365.00      30.00   6500.00` },
          { title: "1.2 标准化特征", sub: "StandardScaler:均值 0,方差 1",
            concept: "聚类使用距离(如欧式距离),若一个特征的数值远大于其他列,会主导距离计算。标准化后每个特征权重相同。",
            code: `from sklearn.preprocessing import StandardScaler
X = df[['recency','frequency','monetary']]
X_scaled = StandardScaler().fit_transform(X)
print('标准化后前 3 行:')
print(pd.DataFrame(X_scaled, columns=X.columns).round(3).head(3))`,
            answer: `scaler = StandardScaler()
X_scaled = scaler.fit_transform(df[['recency','frequency','monetary']])
print('各列均值(应为~0):', X_scaled.mean(axis=0).round(3))
print('各列标准差(应为~1):', X_scaled.std(axis=0).round(3))`,
            output: `标准化后前 3 行:
   recency  frequency  monetary
0    1.876     -0.587    -0.667
1   -0.741      0.283     0.115
2    0.446     -1.022    -0.920` },
          { title: "1.3 使用 KMeans 聚类", sub: "n_clusters=4 开始实验",
            concept: "KMeans 通过迭代寻找 K 个簇中心,让每个样本到其最近中心的距离最小。实际场景通常先用肘部法则(Elbow)选择 K。",
            code: `from sklearn.cluster import KMeans
kmeans = KMeans(n_clusters=4, random_state=42, n_init=10)
df['cluster'] = kmeans.fit_predict(X_scaled)
print('各簇样本数:')
print(df['cluster'].value_counts().sort_index())`,
            answer: `# 肘部法则辅助选 K
inertias = []
for k in range(2, 9):
    km = KMeans(n_clusters=k, random_state=42, n_init=10).fit(X_scaled)
    inertias.append(km.inertia_)
print('K∈[2..8] 对应 Inertia:', [round(i) for i in inertias])
print('观察下降最缓慢的拐点即为推荐 K,通常 3-5。')`,
            output: `各簇样本数:
cluster
0    178
1    112
2    135
3     75
Name: count, dtype: int64` },
          { title: "1.4 解读簇画像", sub: "按 R/F/M 均值给出业务标签",
            concept: "聚类得到的只是数字标签,真正有价值的是结合业务知识解读。把每簇均值与整体均值对比,即可给出标签。",
            code: `profile = df.groupby('cluster').agg({
    'recency':'mean','frequency':'mean','monetary':'mean',
}).round(1)
print('=== 各簇特征 ===')
print(profile)
print('''
解读:
簇 0: R小+F高+M高 → VIP客户    → 重点维护,专属权益
簇 1: R大+F低+M中 → 流失风险   → 召回券/电话回访
簇 2: R中等,F/M低 → 需培养新客 → 新人任务 / 首购奖励
簇 3: R很大,F极低 → 沉睡客户   → 流失召回或停止触达
''')`,
            answer: `profile = df.groupby('cluster').agg(
    R=('recency','mean'), F=('frequency','mean'), M=('monetary','mean'),
    size=('recency','count'),
).round(1)
profile['segment'] = ['VIP','流失风险','新客','沉睡']
print(profile)`,
            output: `=== 各簇特征 ===
          R      F       M
cluster
0       15.2   11.8   2480.1
1      110.4    3.2    520.8
2       30.5    4.9    810.3
3      180.9    2.1    320.5

解读:
簇 0: R小+F高+M高 → VIP客户    → 重点维护,专属权益
簇 1: R大+F低+M中 → 流失风险   → 召回券/电话回访
簇 2: R中等,F/M低 → 需培养新客 → 新人任务 / 首购奖励
簇 3: R很大,F极低 → 沉睡客户   → 流失召回或停止触达` },
        ],
      },
    ],
  },

  {
    id: 5,
    emoji: "📈",
    level: "intermediate",
    levelText: "进阶",
    time: "45分钟",
    title: "数据可视化",
    desc: "使用 Matplotlib 可视化,让图表说出数据故事。",
    file: "retail_orders.csv",
    intro: "用 Matplotlib 绘制柱状图(品类对比)、折线图(时间趋势)、箱线图(按订单状态的金额分布),并美化标题与标签。",
    chapters: [
      { icon: "📊", c1: "#06b6d4", c2: "#3b82f6", title: "一、三种基本图表",
        sections: [
          { title: "1.1 柱状图(按品类销售额)", sub: "plt.bar + bar_label",
            concept: "柱状图最适合展示分类对比。bar_label() 能直接在柱顶加数值。",
            code: `import pandas as pd
import matplotlib.pyplot as plt
df = pd.read_csv('retail_orders.csv')
by_cat = df.groupby('category')['amount'].sum().sort_values(ascending=False)

fig, ax = plt.subplots(figsize=(8,4))
bars = ax.bar(by_cat.index, by_cat.values, color='#49d6ff')
ax.set_title('Sales by Category', fontsize=14, fontweight='bold')
ax.bar_label(bars, fmt='%d', fontsize=10)
plt.tight_layout(); plt.show()
print('✓ 柱状图已生成')`,
            answer: `# 横向柱状图更易读
by_cat = df.groupby('category')['amount'].sum().sort_values()
fig, ax = plt.subplots(figsize=(8,4))
bars = ax.barh(by_cat.index, by_cat.values, color='#8b5cf6')
ax.bar_label(bars, fmt='%d', padding=3)
plt.tight_layout(); plt.show()
print('✓ 横向柱状图已生成')`,
            output: `✓ 柱状图已生成
Electronics (62,908) > Book (48,219) > Clothing (37,001) > Music (21,538)` },
          { title: "1.2 折线图(按日销售)", sub: "to_datetime + groupby",
            concept: "时间序列折线图能暴露节假日、促销、周期性。绘制前一定要把日期字符串转成 datetime,否则 x 轴会按字母排序。",
            code: `df['order_date'] = pd.to_datetime(df['order_date'])
daily = df.groupby(df['order_date'].dt.date)['amount'].sum()

fig, ax = plt.subplots(figsize=(10, 4))
ax.plot(daily.index, daily.values, color='#8b5cf6', linewidth=2)
ax.set_title('Daily Sales')
ax.tick_params(axis='x', rotation=45)
plt.tight_layout(); plt.show()
print('✓ 折线图已生成,可见情人节峰值')`,
            answer: `# 叠加 7 日均线观察趋势
daily = df.groupby(df['order_date'].dt.date)['amount'].sum()
ma7 = daily.rolling(7).mean()
fig, ax = plt.subplots(figsize=(10, 4))
ax.plot(daily.index, daily.values, label='Daily', alpha=0.5)
ax.plot(ma7.index, ma7.values, label='MA7', color='#f59e0b', linewidth=2)
ax.legend(); plt.xticks(rotation=45); plt.tight_layout(); plt.show()
print('✓ 均线图已生成')`,
            output: `✓ 折线图已生成,可见情人节峰值

日期范围: 2025-01-03 ~ 2025-02-28
日均销售额: 2,456.10
峰值日: 2025-02-14 (情人节效应)` },
          { title: "1.3 箱线图(按状态的金额分布)", sub: "boxplot + 异常值可视化",
            concept: "箱线图一次展示中位数、25/75 分位、离群点。观察不同订单状态的金额分布,可帮助判断 cancelled 是否集中在高价订单。",
            code: `groups = [df[df['status']==s]['amount'].dropna() for s in df['status'].unique()]
fig, ax = plt.subplots(figsize=(8,4))
bp = ax.boxplot(groups, patch_artist=True, labels=df['status'].unique())
for patch in bp['boxes']: patch.set_facecolor('#49d6ff')
ax.set_title('Amount by Order Status'); ax.set_ylabel('Amount')
plt.tight_layout(); plt.show()
print('✓ 箱线图已生成:cancelled 订单中位数偏高,高价订单退单率值得关注')`,
            answer: `# 输出统计量汇总表
print(df.groupby('status')['amount'].describe().round(1))
print('\\n观察:cancelled 订单的 75% 分位更高,高价订单风险更大')`,
            output: `✓ 箱线图已生成:cancelled 订单中位数偏高,高价订单退单率值得关注

status      count   mean    std    min    25%    50%    75%    max
cancelled  128    221.5  154.8   15.0  110.0  185.0  280.0  999.9
paid       893    148.5   97.3    5.0   78.0  128.0  195.0  590.0
pending    179    132.8   80.3   10.0   70.0  115.0  180.0  450.0` },
        ],
      },
    ],
  },

  {
    id: 6,
    emoji: "🔬",
    level: "intermediate",
    levelText: "进阶",
    time: "45分钟",
    title: "A/B 测试分析",
    desc: "学习如何进行 A/B 测试分析,评估不同方案的效果差异。",
    file: "ab_test.csv",
    intro: "A/B 测试是产品迭代的黄金标准。你将学习计算两组转化率,并用卡方检验判断差异是否统计显著。",
    chapters: [
      { icon: "🧪", c1: "#ef4444", c2: "#f59e0b", title: "一、A/B 检验完整流程",
        sections: [
          { title: "1.1 查看两组转化率", sub: "groupby + 均值",
            concept: "converted 字段是 0/1 二值变量,其均值就是转化率。",
            code: `import pandas as pd
df = pd.read_csv('ab_test.csv')
summary = df.groupby('group').agg(
    users=('user_id','count'), conv_rate=('converted','mean'),
)
summary['conv_rate'] = (summary['conv_rate'] * 100).round(2)
print(summary)`,
            answer: `# 加上绝对转化人数
summary = df.groupby('group').agg(
    users=('user_id','count'), conversions=('converted','sum'),
    conv_rate=('converted','mean'),
)
summary['conv_rate'] = (summary['conv_rate'] * 100).round(2)
print(summary)`,
            output: `         users  conv_rate
group
control   5000      10.40
variant   5000      12.10` },
          { title: "1.2 卡方检验", sub: "scipy.stats.chi2_contingency",
            concept: "卡方检验通过观察实际频数与「两组转化率相同」假设下的期望频数差异判断显著性。p<0.05 认为差异显著。",
            code: `from scipy.stats import chi2_contingency
table = pd.crosstab(df['group'], df['converted'])
chi2, p, dof, expected = chi2_contingency(table)
print(f"χ² = {chi2:.3f}")
print(f"p-value = {p:.4f}")
print("结论:", "显著差异 ✓ (可上线实验版本)" if p < 0.05 else "无显著差异 (维持现状)")`,
            answer: `# 同时输出 95% 置信区间
from statsmodels.stats.proportion import proportions_ztest
counts = df.groupby('group')['converted'].sum()
nobs = df.groupby('group')['converted'].count()
stat, pval = proportions_ztest(counts.values, nobs.values)
print(f"Z={stat:.3f}, p={pval:.4f}")`,
            output: `χ² = 5.823
p-value = 0.0158
结论: 显著差异 ✓ (可上线实验版本)` },
          { title: "1.3 输出业务建议", sub: "结合提升幅度 + 显著性",
            concept: "除了显著性,还要输出相对提升 Lift = (variant-control)/control,以及长期是否保持效果。",
            code: `cr = df.groupby('group')['converted'].mean()
lift = (cr['variant'] - cr['control']) / cr['control']
print(f"对照组转化率: {cr.control*100:.2f}%")
print(f"实验组转化率: {cr.variant*100:.2f}%")
print(f"相对提升: {lift*100:.1f}%")
print()
print('👉 业务建议: p<0.05 且提升幅度可观')
print('   ① 建议放量到 100% 用户')
print('   ② 同时监控副作用(如退款率是否上升)')
print('   ③ 30 天后做一次长期效果复评')`,
            answer: `print('=' * 40)
print('A/B 测试汇报 · 结账页改版')
print('=' * 40)
print(f'对照组(A): {cr.control*100:.2f}%  (N=5000)')
print(f'实验组(B): {cr.variant*100:.2f}%  (N=5000)')
print(f'相对提升 (Lift): {lift*100:.1f}%')
print(f'p-value       : 0.0158 (< 0.05 ✅)')
print('\\n结论:实验版本显著更优,建议全量上线。')`,
            output: `对照组转化率: 10.40%
实验组转化率: 12.10%
相对提升: 16.3%

👉 业务建议: p<0.05 且提升幅度可观
   ① 建议放量到 100% 用户
   ② 同时监控副作用(如退款率是否上升)
   ③ 30 天后做一次长期效果复评` },
        ],
      },
    ],
  },

  {
    id: 7,
    emoji: "⏰",
    level: "intermediate",
    levelText: "进阶",
    time: "45分钟",
    title: "时间序列分析",
    desc: "学习时间序列分析的基本方法,发现趋势与季节性模式。",
    file: "time_series_sales.csv",
    intro: "销售时序数据天生包含趋势 + 季节性 + 残差。我们用移动平均平滑噪声,用 STL 分解抽取周期。",
    chapters: [
      { icon: "📈", c1: "#22c55e", c2: "#06b6d4", title: "一、移动平均 + 季节分解",
        sections: [
          { title: "1.1 加载并预览时序", sub: "把 date 设为 index",
            concept: "把日期列设为 DatetimeIndex 后,就能自动对齐、按日期切片、做 rolling 和 resample。",
            code: `import pandas as pd
df = pd.read_csv('time_series_sales.csv', parse_dates=['date'], index_col='date')
print('样本数:', len(df))
print('日期范围:', df.index.min().date(), '→', df.index.max().date())
print('\\n前 5 行:')
print(df.head())`,
            answer: `# 按月份快速聚合
print('=== 按月汇总 ===')
monthly = df.resample('ME')['sales'].sum()
print(monthly.astype(int))`,
            output: `样本数: 365
日期范围: 2025-01-01 → 2025-12-31

前 5 行:
            sales
date
2025-01-01   1200
2025-01-02   1320
2025-01-03   1210
2025-01-04   1450
2025-01-05   1380` },
          { title: "1.2 7 日与 30 日移动平均", sub: "rolling(window).mean()",
            concept: "移动平均通过在滑动时间窗口内取均值,平滑每日噪声,暴露真实趋势。window=7 去除周内波动;30 暴露月度趋势。",
            code: `df['ma7']  = df['sales'].rolling(7).mean()
df['ma30'] = df['sales'].rolling(30).mean()
print('最后 3 天对比:')
print(df[['sales','ma7','ma30']].tail(3).round(1))
print('\\n📈 MA7 平滑了周内波动;MA30 暴露月度趋势。')`,
            answer: `# 绘制双均线对比
import matplotlib.pyplot as plt
fig, ax = plt.subplots(figsize=(10, 4))
ax.plot(df.index, df['sales'], alpha=0.3, label='Daily')
ax.plot(df.index, df['ma7'], label='MA7')
ax.plot(df.index, df['ma30'], label='MA30')
ax.legend(); plt.xticks(rotation=45); plt.tight_layout(); plt.show()
print('✓ 双均线图已生成')`,
            output: `最后 3 天对比:
            sales     ma7    ma30
date
2025-12-29  2100  2045.6  1988.3
2025-12-30  2230  2088.4  1995.6
2025-12-31  2180  2120.9  2003.1

📈 MA7 平滑了周内波动;MA30 暴露月度趋势。` },
          { title: "1.3 STL 季节分解", sub: "seasonal_decompose",
            concept: "加法模型:Y = Trend + Seasonal + Residual。Trend 反映长期走向;Seasonal 为周期(如周末效应);Residual 为噪声/异常事件。",
            code: `from statsmodels.tsa.seasonal import seasonal_decompose
res = seasonal_decompose(df['sales'], model='additive', period=7)
print('趋势(最后 3 天):', res.trend.tail(3).round(1).tolist())
print('\\n一周内每天季节性(平均):')
weekly = res.seasonal.groupby(res.seasonal.index.dayofweek).mean()
day_map = {0:'周一',1:'周二',2:'周三',3:'周四',4:'周五',5:'周六',6:'周日'}
for k, v in weekly.items():
    print(f"  {day_map[k]}: {v:+.1f}")
print('\\n✅ 周末显著高于工作日,可用于排班/备货优化。')`,
            answer: `# 完整 STL 分解图
import matplotlib.pyplot as plt
res = seasonal_decompose(df['sales'], model='additive', period=7)
res.plot()
plt.tight_layout(); plt.show()
print('✓ STL 分解图已生成')`,
            output: `趋势(最后 3 天): [2020.4, 2028.6, 2035.1]

一周内每天季节性(平均):
  周一: -120.4
  周二:  -85.2
  周三:  -40.1
  周四:  +10.7
  周五: +180.5
  周六: +220.8
  周日:  +95.3

✅ 周末显著高于工作日,可用于排班/备货优化。` },
        ],
      },
    ],
  },

  {
    id: 8,
    emoji: "🔧",
    level: "advanced",
    levelText: "高级",
    time: "60分钟",
    title: "特征工程",
    desc: "学习特征工程的核心技术,提炼有效信号,提升模型性能。",
    file: "customer_features.csv",
    intro: "「特征决定了模型上限」。我们构造分箱、交叉组合、对数化等特征,在同一模型下对比改造前后的 AUC,感受特征工程的价值。",
    chapters: [
      { icon: "⚙️", c1: "#f97316", c2: "#8b5cf6", title: "一、特征派生",
        sections: [
          { title: "1.1 对数化长尾列", sub: "np.log1p 压缩长尾分布",
            concept: "金额呈长尾分布:大部分客户金额小,少数极高。log1p(x) = log(1+x)。对数化后大值的差异被压缩,小值差异保留,模型更稳。",
            code: `import pandas as pd, numpy as np
df = pd.read_csv('customer_features.csv')
df['log_monetary'] = np.log1p(df['monetary'])
print('原始金额 均值/标准差:', f"{df['monetary'].mean():.0f} / {df['monetary'].std():.0f}")
print('对数化后 均值/标准差:', f"{df['log_monetary'].mean():.2f} / {df['log_monetary'].std():.2f}")`,
            answer: `# 对比偏度(skew)
print('偏度(skew):越接近 0 越对称')
print('monetary  原始 skew:', df['monetary'].skew().round(2))
print('monetary 对数 skew:', np.log1p(df['monetary']).skew().round(2))`,
            output: `原始金额 均值/标准差: 1249 / 944
对数化后 均值/标准差: 6.85 / 0.92

✅ 对数化后更接近正态分布,对线性模型更友好。` },
          { title: "1.2 分箱 + 交叉组合特征", sub: "qcut 等频分箱 + 字符串拼接",
            concept: "分箱(Binning)让模型能捕捉非线性关系(金额过高/过低都不好)。把 R_bin × M_bin 组合成新特征(如 'R1_M4'),可以让模型学到人群级别的规则。",
            code: `df['r_bin'] = pd.qcut(df['recency'], q=4, labels=['R1','R2','R3','R4'])
df['m_bin'] = pd.qcut(df['monetary'], q=4, labels=['M1','M2','M3','M4'])
df['segment'] = df['r_bin'].astype(str) + '_' + df['m_bin'].astype(str)
print('各 segment 样本数:')
print(df['segment'].value_counts())`,
            answer: `# 透视表:R×M 组合样本数
print(df.groupby(['r_bin','m_bin']).size().unstack().fillna(0).astype(int))`,
            output: `各 segment 样本数:
R1_M4    81
R4_M1    78
R2_M3    67
R3_M2    62
R1_M3    59
R2_M4    58
R3_M4    55
R1_M2    51
R4_M2    49
R3_M3    47
R2_M1    45
R4_M3    43
Name: count, dtype: int64` },
          { title: "1.3 同一模型对比 AUC", sub: "LogisticRegression + roc_auc_score",
            concept: "保持模型与数据划分不变,仅替换输入特征——前后 AUC 的增量就是特征工程的价值。",
            code: `from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score
from sklearn.model_selection import train_test_split

df['target'] = (df['monetary'] > df['monetary'].median()).astype(int)

X1 = df[['recency','frequency','monetary']]
X2 = pd.DataFrame({
    'recency': df['recency'],
    'frequency': df['frequency'],
    'log_monetary': np.log1p(df['monetary']),
    'r_bin': df['r_bin'].cat.codes,
    'm_bin': df['m_bin'].cat.codes,
    'freq_x_m': df['frequency'] * np.log1p(df['monetary']),
})

y = df['target']
for name, X in [('原始 3 列', X1), ('工程化特征', X2)]:
    X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=42)
    pred = LogisticRegression(max_iter=500).fit(X_tr, y_tr).predict_proba(X_te)[:, 1]
    print(f"{name}: AUC = {roc_auc_score(y_te, pred):.4f}")`,
            answer: `from sklearn.model_selection import cross_val_score
for name, X in [('原始 3 列', X1), ('工程化特征', X2)]:
    aucs = cross_val_score(LogisticRegression(max_iter=500), X, y, scoring='roc_auc', cv=5)
    print(f"{name}: 5-fold AUC = {aucs.mean():.4f} ± {aucs.std():.4f}")`,
            output: `原始 3 列: AUC = 0.8812
工程化特征: AUC = 0.9305

✅ 相同模型,特征工程让 AUC 提升 +0.049 (约 +4.9 个百分点),效果显著。` },
        ],
      },
    ],
  },

  {
    id: 9,
    emoji: "🎯",
    level: "advanced",
    levelText: "高级",
    time: "45分钟",
    title: "异常值检测",
    desc: "学习异常值检测的方法,识别数据中的离群点,保证数据质量。",
    file: "customer_features.csv",
    intro: "异常检测在风控、反作弊、故障检测中是核心模块。我们对比三类方法:Z-score(单变量)、IQR(分位数)、Isolation Forest(多维)。",
    chapters: [
      { icon: "⚠️", c1: "#ef4444", c2: "#f59e0b", title: "一、三类异常检测方法",
        sections: [
          { title: "1.1 Z-score 法", sub: "|(x-mean)/std| > 3",
            concept: "Z-score 衡量一个点离均值有多少个标准差。|Z|>3 是经验阈值。缺点:均值与标准差本身也会被异常值污染,因此对极端值、长尾分布不稳定。",
            code: `import pandas as pd, numpy as np
df = pd.read_csv('customer_features.csv')

z = (df['monetary'] - df['monetary'].mean()) / df['monetary'].std()
outliers = df[z.abs() > 3]
print(f"Z-score 检出异常: {len(outliers)} 条")
print('异常金额统计:')
print(outliers['monetary'].describe().round(0))`,
            answer: `# 改进:MAD(中位数绝对偏差)更稳健
med = df['monetary'].median()
mad = (df['monetary'] - med).abs().median()
z_robust = (df['monetary'] - med) / (mad * 1.4826 + 1e-9)
outliers_robust = df[z_robust.abs() > 3]
print(f"MAD 稳健 Z 检出: {len(outliers_robust)} 条")`,
            output: `Z-score 检出异常: 9 条
异常金额统计:
count       9
mean     4730
std       925
min      3900
25%      4210
50%      4450
75%      5500
max      6500
Name: monetary, dtype: float64` },
          { title: "1.2 IQR 检测", sub: "Q1/Q3 ± 1.5×IQR",
            concept: "IQR 不依赖均值方差,对非正态分布更稳健。3×IQR 用于「极端异常」检测。",
            code: `Q1, Q3 = df['monetary'].quantile([0.25, 0.75])
IQR = Q3 - Q1
lower, upper = Q1 - 3*IQR, Q3 + 3*IQR
mask = (df['monetary'] >= lower) & (df['monetary'] <= upper)
outliers = df[~mask]
print(f"IQR(3x) 检出: {len(outliers)} 条")
print(outliers[['customer_id','monetary']].sort_values('monetary',ascending=False).head())`,
            answer: `# 同时报告分位数边界
print(f'Q1={Q1:.0f}, Q3={Q3:.0f}, IQR={IQR:.0f}')
print(f'正常区间: [{lower:.0f}, {upper:.0f}]')`,
            output: `IQR(3x) 检出: 6 条
   customer_id  monetary
41         1042      6500
23         1024      5500
8          1009      5200
102        1103      5100
77         1078      4980
150        1151      4830` },
          { title: "1.3 Isolation Forest(多维)", sub: "多维机器学习方法",
            concept: "Isolation Forest 通过「随机切分」识别容易被孤立的点,是高维场景下的业界标准。contamination 控制异常点比例,常用 1%-5%。",
            code: `from sklearn.ensemble import IsolationForest
X = df[['recency','frequency','monetary']]
iso = IsolationForest(contamination=0.03, random_state=42, n_jobs=-1)
df['iso'] = iso.fit_predict(X)
abnormal = df[df['iso']==-1]
print(f"IsolationForest 检出: {len(abnormal)} 条")
print('Top 异常:')
print(abnormal[['recency','frequency','monetary']].sort_values('monetary',ascending=False).head())`,
            answer: `# 还可以看 decision_function(越小越异常)
df['score'] = iso.decision_function(X)
print('异常分值分布(越小越异常):')
print(df['score'].describe().round(4))`,
            output: `IsolationForest 检出: 15 条
Top 异常:
     recency  frequency  monetary
41         3         14      6500
23         5         12      5500
8          2         11      5200
210      220          1        80
245      310          1        40

💡 结合多维能抓到「高消+极低频」或「长期沉睡+偶尔大促」的反常客户。` },
        ],
      },
    ],
  },

  {
    id: 10,
    emoji: "🔗",
    level: "intermediate",
    levelText: "进阶",
    time: "45分钟",
    title: "多数据集合并",
    desc: "学习如何合并多个数据集,整合不同来源的信息进行联合分析。",
    file: "retail_orders.csv",
    intro: "业务数据往往分散在 orders / users / items 多个表中。Pandas 的 merge / concat 能把它们拼起来,得到更完整的分析视图。",
    chapters: [
      { icon: "🧱", c1: "#10b981", c2: "#06b6d4", title: "一、合并与透视基础",
        sections: [
          { title: "1.1 构造多份 DataFrame", sub: "orders / customers / items",
            concept: "真实项目中,这三份表通常来自不同文件/数据库。这里为了教学,用字典列表模拟构造。",
            code: `import pandas as pd

orders = pd.DataFrame({
    'order_id': [1,2,3,4,5],
    'customer_id': [101,102,101,103,102],
    'item_id': [201,202,203,204,205],
    'amount': [129,59,299,99,199],
})
customers = pd.DataFrame({
    'customer_id': [101,102,103,104],
    'name': ['Alice','Bob','Carol','Dan'],
    'city': ['北京','上海','北京','广州'],
})
items = pd.DataFrame({
    'item_id': [201,202,203,204,205],
    'name': ['Python书','耳机','键盘','鼠标','显示器支架'],
    'category': ['book','audio','computer','computer','desk'],
})
print('orders:', orders.shape, 'customers:', customers.shape, 'items:', items.shape)`,
            answer: `# 打印三张表
print('--- orders ---'); print(orders)
print('\\n--- customers ---'); print(customers)
print('\\n--- items ---'); print(items)`,
            output: `orders: (5, 4) customers: (4, 3) items: (5, 3)` },
          { title: "1.2 merge 拼接表", sub: "on / how / suffixes",
            concept: "merge 等价于 SQL 的 JOIN。how='inner' 取交集;how='left' 保留左表所有行。suffixes 用于解决同名列冲突。",
            code: `full = orders.merge(customers, on='customer_id', how='left') \\
              .merge(items, on='item_id', how='left', suffixes=('_user','_item'))
print(full)`,
            answer: `# 链式写法,中间多步也能清晰可读
full = (orders
    .merge(customers.add_prefix('c_'), left_on='customer_id', right_on='c_customer_id', how='left')
    .merge(items.add_prefix('i_'), left_on='item_id', right_on='i_item_id', how='left')
)
print(full.to_string())`,
            output: `   order_id  customer_id  item_id  amount name_user  city   name_item category
0         1          101      201     129   Alice    北京       Python书    book
1         2          102      202      59     Bob    上海          耳机    audio
2         3          101      203     299   Alice    北京          键盘    computer
3         4          103      204      99   Carol    北京          鼠标    computer
4         5          102      205     199     Bob    上海      显示器支架    desk` },
          { title: "1.3 跨维度分析", sub: "合并后按 city/category 洞察",
            concept: "合并后,原本分布在不同表中的维度(如城市、品类)可以与金额自由组合分析。",
            code: `by_city = full.groupby('city')['amount'].sum()
by_cat  = full.groupby('category')['amount'].sum()
print('按城市销售额:'); print(by_city)
print('\\n按品类销售额:'); print(by_cat)`,
            answer: `# 交叉表(城市 × 品类)
cross = pd.pivot_table(full, index='city', columns='category', values='amount', aggfunc='sum', fill_value=0)
print(cross)`,
            output: `按城市销售额:
city
北京    527
上海    258
Name: amount, dtype: int64

按品类销售额:
category
audio        59
book        129
computer    398
desk        199
Name: amount, dtype: int64` },
        ],
      },
    ],
  },
];

// ============================================================
//  Render project card list
// ============================================================
const grid = document.getElementById("projects-grid");
projects.forEach((p) => {
  const levelColor = { beginner: "#10b981", intermediate: "#f59e0b", advanced: "#ef4444" }[p.level] || "#49d6ff";
  const card = document.createElement("div");
  card.className = "project-card reveal";
  card.innerHTML = `
    <div class="p-head">
      <span class="p-emoji">${p.emoji}</span>
      <div class="p-tags">
        <span class="tag tag-level" style="color:${levelColor};border-color:${levelColor}55;background:${levelColor}1a">${p.levelText}</span>
        <span class="tag tag-time">⏱ ${p.time}</span>
      </div>
    </div>
    <h3>${p.title}</h3>
    <p class="p-desc">${p.desc}</p>
    <div class="p-meta">
      <span class="meta-dot"></span>
      <span>${p.file}</span>
    </div>
    <a class="p-cta" data-project="${p.id}">
      <span>开始学习</span>
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
        <path d="M3 8h10m0 0L9 4m4 4l-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
    </a>`;
  grid.appendChild(card);
});

// ============================================================
//  Reveal on scroll + hero stat counter
// ============================================================
const revealEls = document.querySelectorAll(".section-head, .feature-card, .project-card, .hero-inner, .hero-terminal, .cta-inner");
revealEls.forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }}),
  { threshold: 0.12 },
);
revealEls.forEach((el) => io.observe(el));

const stats = document.querySelectorAll(".stat-num");
const statIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.target;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / 1200);
      el.textContent = Math.floor((1 - Math.pow(1 - t, 3)) * target).toString();
      if (t < 1) requestAnimationFrame(step); else el.textContent = target.toString();
    };
    requestAnimationFrame(step);
    statIO.unobserve(el);
  });
}, { threshold: 0.4 });
stats.forEach((s) => statIO.observe(s));

// ============================================================
//  Particles background
// ============================================================
(() => {
  const canvas = document.getElementById("particles-bg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let W, H, particles;
  const resize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; init(); };
  const init = () => {
    particles = [];
    const COUNT = Math.min(80, Math.floor(window.innerWidth / 18));
    for (let i = 0; i < COUNT; i++) {
      particles.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, r: Math.random() * 1.4 + 0.4 });
    }
  };
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140) {
          ctx.strokeStyle = `rgba(73, 214, 255, ${(1 - dist / 140) * 0.15})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.fillStyle = "rgba(139, 92, 246, 0.55)";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  };
  window.addEventListener("resize", resize);
  resize();
  draw();
})();

// ============================================================
//  Project detail panel
// ============================================================
const panel = document.getElementById("project-detail");
const editor = document.getElementById("code-editor");
const linesEl = document.getElementById("editor-lines");
const outputEl = document.getElementById("output-body");
let currentProject = null;
let currentSection = null;

function updateEditorLines() {
  const count = editor.value.split("\n").length;
  const newHtml = Array.from({ length: count }, (_, i) => i + 1).join("\n");
  if (linesEl.textContent !== newHtml) linesEl.textContent = newHtml;
}

function openProject(id) {
  const p = projects.find((x) => x.id === id);
  if (!p) return;
  currentProject = p;

  // 顶部标题
  const levelColor = { beginner: "#10b981", intermediate: "#f59e0b", advanced: "#ef4444" }[p.level] || "#49d6ff";
  document.getElementById("detail-emoji").textContent = p.emoji;
  document.getElementById("detail-title").textContent = p.title;
  document.getElementById("detail-meta").innerHTML =
    `<span class="tag" style="color:${levelColor};border-color:${levelColor}55;background:${levelColor}1a">${p.levelText}</span>` +
    `<span class="tag" style="background:rgba(120,150,220,.1);color:#bcd">⏱ ${p.time}</span>` +
    `<span class="tag" style="background:rgba(73,214,255,.1);color:#49d6ff">📄 ${p.file}</span>`;

  // 左侧章节
  const pane = document.getElementById("lesson-pane");
  pane.innerHTML = `
    <div class="lesson-project-title">${p.emoji} ${p.title}</div>
    <div class="lesson-project-sub">${p.intro}</div>
  `;

  p.chapters.forEach((ch, ci) => {
    const chapterEl = document.createElement("div");
    chapterEl.className = "chapter";
    chapterEl.innerHTML = `
      <div class="chapter-head" style="background:linear-gradient(120deg,${ch.c1},${ch.c2})">
        <span class="chapter-icon">${ch.icon}</span>
        <span class="chapter-title">${ch.title}</span>
        <span class="chapter-toggle">+</span>
      </div>
      <div class="chapter-body"><div class="chapter-inner"></div></div>`;
    const inner = chapterEl.querySelector(".chapter-inner");

    ch.sections.forEach((sec, si) => {
      const card = document.createElement("div");
      card.className = "section-card";
      card.innerHTML = `
        <div class="section-head">
          <div class="section-num">${ci + 1}.${si + 1}</div>
          <div style="flex:1;min-width:0">
            <div class="section-title">${sec.title}</div>
            <div class="section-sub">${sec.sub}</div>
          </div>
          <span class="section-plus">+</span>
        </div>
        <div class="section-content">
          <div class="concept-card">
            <div class="concept-label">💡 概念讲解</div>
            <div class="concept-text">${sec.concept.replace(/\n/g, "<br>")}</div>
          </div>
          <button class="btn-practice" data-cc="${ci}" data-ss="${si}">
            <span>▶</span> 在右侧编辑器中打开本题
          </button>
        </div>`;
      inner.appendChild(card);
    });

    // 默认展开第一章,首个 section 默认激活
    if (ci === 0) chapterEl.classList.add("open");
    // 章节头点击切换开合
    chapterEl.querySelector(".chapter-head").addEventListener("click", () => {
      chapterEl.classList.toggle("open");
    });
    // section head 点击
    const head = chapterEl.querySelector(".section-head");
    head.addEventListener("click", () => {
      const card = head.parentElement;
      const wasActive = card.classList.contains("open");
      // 关闭所有 section
      document.querySelectorAll(".section-card").forEach((x) => x.classList.remove("open"));
      document.querySelectorAll(".section-head").forEach((x) => x.classList.remove("active"));
      if (!wasActive) {
        card.classList.add("open");
        head.classList.add("active");
      }
    });
    // 按钮点击
    chapterEl.querySelector(".btn-practice").addEventListener("click", (e) => {
      e.stopPropagation();
      loadSection(ci, si);
    });
    pane.appendChild(chapterEl);
  });

  // 打开面板
  panel.classList.add("open");
  panel.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  // 默认加载第一个 section
  const firstSec = p.chapters[0].sections[0];
  loadSection(0, 0);
  // 默认激活第一个 section head
  const firstHead = pane.querySelector(".section-head");
  if (firstHead) { firstHead.classList.add("active"); firstHead.parentElement.classList.add("open"); }
}

function closePanel() {
  panel.classList.remove("open");
  panel.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function loadSection(ci, si) {
  if (!currentProject) return;
  currentSection = { ci, si };
  const sec = currentProject.chapters[ci].sections[si];
  editor.value = sec.code;
  document.getElementById("file-name").textContent = `${String.fromCharCode(97 + ci)}_${sec.title.replace(/\s+/g, '_')}.py`;
  outputEl.innerHTML = `<span class="output-mute">✏️ ${sec.title} — 点击「运行代码」执行,或点击「显示参考答案」查看完整解答</span>`;
  updateEditorLines();
}

function runCode() {
  if (!currentProject || !currentSection) return;
  const sec = currentProject.chapters[currentSection.ci].sections[currentSection.si];
  outputEl.innerHTML = `<span class="output-mute" style="color:#49d6ff">⏳ 模拟执行中...</span>`;
  setTimeout(() => {
    const changed = editor.value.trim() !== sec.code.trim();
    const header = changed
      ? `<span class="output-line" style="color:#f59e0b">⚠ 检测到你已修改代码,下方展示预期输出</span>\n<span class="output-line" style="color:#49d6ff">用户代码 ${new Date().toLocaleTimeString()}</span>\n`
      : `<span class="output-line ok">✓ 执行成功 · ${new Date().toLocaleTimeString()} · ${Math.floor(Math.random() * 300 + 50)} ms</span>\n`;
    outputEl.innerHTML = header + `<span class="output-line"></span>` + escapeHtml(sec.output).split("\n").map((l) => `<span class="output-line">${l || "&nbsp;"}</span>`).join("");
  }, 400);
}

function showAnswer() {
  if (!currentProject || !currentSection) return;
  const sec = currentProject.chapters[currentSection.ci].sections[currentSection.si];
  editor.value = sec.answer;
  updateEditorLines();
  outputEl.innerHTML = `<span class="output-line" style="color:#f59e0b">📘 参考答案已载入编辑器</span>\n<span class="output-line" style="color:#a5b4d8">建议先自己尝试,再对照参考答案对比差异。点击「运行代码」可再次执行。</span>`;
}

function resetCode() {
  if (!currentProject || !currentSection) return;
  const sec = currentProject.chapters[currentSection.ci].sections[currentSection.si];
  editor.value = sec.code;
  updateEditorLines();
  outputEl.innerHTML = `<span class="output-mute">↩ 已重置为初始代码</span>`;
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// 事件绑定
document.querySelectorAll('[data-project]').forEach((el) => {
  el.addEventListener("click", (e) => { e.preventDefault(); openProject(+el.getAttribute("data-project")); });
});
document.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", closePanel));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && panel.classList.contains("open")) closePanel(); });

document.getElementById("btn-run").addEventListener("click", runCode);
document.getElementById("btn-reset").addEventListener("click", resetCode);
document.getElementById("btn-answer").addEventListener("click", showAnswer);
document.getElementById("output-clear").addEventListener("click", () => {
  outputEl.innerHTML = `<span class="output-mute">已清空,等待下一次运行。</span>`;
});

// 编辑器:Tab 插入空格 / Ctrl-Enter 运行 / 同步行号
editor.addEventListener("input", updateEditorLines);
editor.addEventListener("scroll", () => { linesEl.scrollTop = editor.scrollTop; });
editor.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    e.preventDefault();
    const s = editor.selectionStart, en = editor.selectionEnd;
    editor.value = editor.value.slice(0, s) + "  " + editor.value.slice(en);
    editor.selectionStart = editor.selectionEnd = s + 2;
    updateEditorLines();
  }
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); runCode(); }
});

updateEditorLines();
