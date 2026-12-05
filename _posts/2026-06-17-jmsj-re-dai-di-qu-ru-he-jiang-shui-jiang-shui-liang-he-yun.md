---
layout: post
title: "JMSJ ｜ 热带地区如何降水？ 降水量和云分布的每日变化"
date: 2026-06-17
categories: [文献阅读]
tags: ["JMSJ", "降水", "云与辐射"]
excerpt: "探讨热带地区（30°S–30°N）日平均降水变率（day-to-day precipitation variability）的控制机制： 驱动降水变率的关键降水强度范围：是弱降水（20 mm·d⁻¹）、中等强度降水（20–70 mm·d⁻¹）还是强降水（70 mm·d⁻¹）？ 物理成因：降水变率主要…"
---
{% raw %}
> **原文**：Segura, H., and C. Hohenegger, 2024: How Do the Tropics Precipitate? Daily Variations in Precipitation and Cloud Distribution. Journal of the Meteorological Society of Japan, 102, 525–537, https://doi.org/10.2151/jmsj.2024-028.

## 研究总结

### 1. **核心研究问题**  
探讨热带地区（30°S–30°N）日平均降水变率（day-to-day precipitation variability）的控制机制：  
- **驱动降水变率的关键降水强度范围**：是弱降水（<20 mm·d⁻¹）、中等强度降水（20–70 mm·d⁻¹）还是强降水（>70 mm·d⁻¹）？  
- **物理成因**：降水变率主要由**降水面积变化**（area fraction）还是**降水强度变化**（mean intensity）驱动？  
- **云类型关联**：这种变率是否与特定对流云类型（浅对流云、积云 Congestus、积雨云 Cumulonimbus）相关？  
### 2. **研究方法与工具**  
- **模型与数据**：  
  - 使用全球耦合风暴解析模型 **ICON-Sapphire**（水平分辨率 5 km），运行 1 年（2020.2–2021.1）的模拟数。  
  - 对比观测数据 **IMERG**（卫星降水产品）。  
- **创新分析框架**：  
  - 提出量化框架，将降水变率分解为不同强度区间（如 20–70 mm·d⁻¹）的**面积分量（αₜₐᵤ）** 和**强度分量（Iₜₐᵤ）** 。  
  - 基于云液态水含量（*qₗ*）分类热带云类型（浅云、积云、积雨云）。  
### 3. **关键发现**  
#### (1) **降水变率的主控因子**  
- 60% 的热带降水日变率由 **20–70 mm·d⁻¹** 的中等强度降水贡献，但该强度区间仅占热带平均降水的 46% 。  
- **变率主要由面积分量驱动**：  
  - 降水增加源于该强度区间 **覆盖面积的扩张**（α₂₀⁷⁰ 增加），**而非强度增强**（*r* = 0.86, *p*<0.01）。  
  - 当划分阈值τ变化时（如 τ=100 mm·d⁻¹），结论仍稳健 。  
#### (2) **云类型的核心作用**  
- 20–70 mm·d⁻¹ 降水面积变化与 **积云（Congestus Clouds）** 显著相关，而非浅云或积雨云 ：  
  - 积云面积变率与 α₂₀⁷⁰ 的相关系数 *r* = 0.65（去季节化后 *r* = 0.82）[ Table 3]。  
  - **积云与积雨云对平均降水的贡献相近**（各占 ~40%），但**变率主要由积云驱动** 。  
#### (3) **模型有效性验证**  
- ICON-Sapphire **成功再现**了观测中降水概率密度函数（PDF）的特征（图1）以及特定降水强度对变率的控制机制 。  
- **首次在全球耦合风暴解析模型中验证热带云分布的合理性**，其海洋/陆地云分布差异（如陆地积雨云更显著）符合卫星观测。  
### 4. **科学意义与应用**  
- **解决气候模型偏差**：  
  - 传统参数化气候模型（Convective Parameterization）高估弱降水频率与持续性 。  
  - **风暴解析模型（如 ICON-Sapphire）通过规避对流参数化，更准确刻画了降水强度分配与变率机制** 。  
- **理论框架价值**：提出的降水变率分解方法可推广至气候模型评估，提升降水过程模拟精度 。  
### 5. **结论**  
热带降水日变率主要由 **20–70 mm·d⁻¹ 中等强度降水的面积变化** 主导，且该过程与 **积云的活动** 密切相关。

## 逐日降水量变化的推导

为了分析热带降水的日常变化（以下也称为热带降水变化），我们遵循 Atlas 等人（1990）引入的框架。 我们首先根据**个别日降水率计算年平均降水量和热带平均降水量$$\overline{[P]}_{\tau}^{\tau+\delta\tau}$$**：

$$
\overline{[P]}_{\tau}^{\tau+\delta\tau}=\frac{\int_{t=1}^{t=366}\langle P(\lambda,\phi,t)A_{\tau}^{\tau+\delta\tau}(\lambda,\phi,t)\rangle dt}{\langle A_{\tau=0}^{\tau=\infty}(\lambda,\phi)\rangle\int_{t=1}^{t=366}dt}.\quad(1)
$$

左侧的术语表示从$$\tau$$到$$\tau+\delta\tau$$的年平均热带降水量的降水率,例如从（0.1 mm/day 到1 mm/day）

 $$\overline{[P]}_{\tau}^{\tau+\delta\tau}$$使用所有降水率得出年热带平均降水量$$\overline{[P]}$$。
 - 其中，$$\overline{}$$ 和 $$[ ]$$分别表示对于空间和时间到平均。
 
 $$< >$$表示热带求和，分别沿着经度和纬度
 

 $$
< >  = \int_{-180}^{180}\int_{-30}^{30}..\cos\phi d\phi d\lambda.
 $$

 
 这里定义热带纬度范围是30S-30N，P 为格点降水率，$${A}_{\tau}^{\tau+\delta\tau}$$ 是一个掩膜，对于任何一个时刻某一个空间的网格点降水，进行判断，
 
如果满足，$$\tau\leq P(\lambda,\phi,t)\leq\tau+\delta\tau$$那么取1，否则取0

举个例子，如果一个时刻上某一个空间网格点到降水大于0.1mm/day，小于1mm/day，就把这个格点取为1，否则为0.

怎么定义不同的阈值呢？

 使用方程式(1) 热带地区的**日降水量平均值**，降水率介于某个阈值 τ 和接近无穷大的降水率之间：
 
 

 $$
[P(t)]_{\tau}^{\infty}=\frac{\langle P(\lambda,\phi,t)A_{\tau}^{\infty}(\lambda,\phi,t)\rangle}{\langle A_{0}^{\infty}(\lambda,\phi,t)\rangle},\quad(2)
 $$

 
 或者下面这种形式：
 
 

 $$
[P(t)]_{\tau}^{\infty}=\frac{\langle A_{\tau}^{\infty}(\lambda,\phi,t)\rangle}{\langle A_{0}^{\infty}(\lambda,\phi,t)\rangle}\frac{\langle P(\lambda,\phi,t)A_{\tau}^{\infty}(\lambda,\phi,t)\rangle}{\langle A_{\tau}^{\infty}(\lambda,\phi,t)\rangle},\quad(3)
 $$

 
 - 将A的上下限区分开两部分
 
 这里，$$\frac{\langle A_{\tau}^{\infty}(\lambda,\phi,t)\rangle}{\langle A_{0}^{\infty}(\lambda,\phi,t)\rangle}$$
 
 是降水率大于 τ 覆盖的面积分数，记作$$\alpha_{\tau}^{\infty}(t).$$
 
 而
 

 $$
\frac{\langle P(\lambda,\phi,t)A_{\tau}^{\infty}(\lambda,\phi,t)\rangle}{\langle A_{\tau}^{\infty}(\lambda,\phi,t)\rangle}
 $$

 是大于 τ 的降水率的平均强度，表示为$$I_{\tau}^{\infty}(t).$$

如果 τ 等于 0，等式(3) 给出了热带地区的日平均降水量 [P (t )]，也可以计算为：

$$
[P(t)]=\alpha_0^\tau(t)I_0^\tau(t)+\alpha_\tau^\infty(t)I_\tau^\infty(t).\quad(4)
$$

而且，

$$
\begin{gathered}\alpha_{0}^{\tau}(t)+\alpha_{\tau}^{\infty}(t)=1\mathrm{(5)}\\I_{\tau}^{\infty}(t)-I_{0}^{\tau}(t)=\Delta I(t).\mathrm{(6)}\end{gathered}
$$

引入方程式（5）和（6） 到(4) ，我们得到：

$$
[P(t)]=I_0^\tau(t)+\alpha_\tau^\infty(t)\Delta I(t).\quad(7)
$$

分解式(7) 根据其日变化量(‘)和平均状态或时间均值(—)，我们可以得到热带降水变化率[P(t)]’的表达式如下：

$$
\begin{aligned}
P[(t)]^{\prime}&=I_{0}^{\tau}(t)^{\prime}+\alpha_{\tau}^{\infty}(t)^{\prime}\overline{\Delta I}+\Delta I(t)^{\prime}\overline{\alpha_{\tau}^{\infty}}\\&+\alpha_{\tau}^{\infty}(t)^{\prime}\Delta I(t)^{\prime}-\overline{\alpha_{\tau}^{\infty}(t)^{\prime}\Delta I(t)^{\prime}}.&\mathrm{(8)}
\end{aligned}
$$

因此，等式 (8) 表明某一天热带平均降水量的增加可以

通过**少雨地区平均强度的增强**来解释:
- $$I_{0}^{\tau}(t)^{\prime}$$>0

或扩大多雨地区:
- $$\alpha_{\tau}^{\infty}(t)^{\prime}>0$$

或两个区域之间平均强度差异的加剧:
- $$(\Delta I(t)^{\prime}>0)$$

如果降水率大于 τ 的区域的扩大或缩小分别意味着两个区域之间平均强度差异的加剧或减弱

- $$(\alpha_\tau^\infty(t)^{\prime}\Delta I(t)^{\prime}>0$$

评估方程(8) 我们需要将降水率离散化，计算如下, 实际上就是安装不同的区间进行分组：

```python
BINS_MM_DAY = (
    0.0, 0.1, 1, 2, 3, 4, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50,
    60, 70, 80, 90, 100, 125, 150, 175, 200, 225, 250, 275, 300,
)
```

其中，1-5的间隔为1，
5-50的间隔为5，
50-100的间隔为10，
100-300的间隔为25.

该箱分布也用于评估方程(1).

ICON-和观测的热带降水分布率如图1所示，关注在年和热带平均降水：
![](https://files.mdnice.com/user/57394/c92101a1-fdd9-45c8-8aaf-b6257318df6d.png)

## 每日热带降水变率
计算方法如下：
对于每一个时间 t 和每一个阈值 τ：

```python
region1: 0 <= P < τ
=> alpha_0_tau(t), I_0_tau(t)

region2: τ <= P < infinity
=> alpha_tau_inf(t), I_tau_inf(t)
```

对应：

`alpha_0_tau(t) = area(P(t) < τ) / area_tropics`

`alpha_tau_inf(t) = area(P(t) >= τ) / area_tropics`

`I_0_tau(t) = mean(P(t) | P(t) < τ, area-weighted)`

`I_tau_inf(t) = mean(P(t) | P(t) >= τ, area-weighted)`

这相当于把整个热带分成：
- [0,𝜏) 和 [𝜏,∞)

计算这两部分各自的面积：

$$
\begin{aligned}A_{0,\tau}&=\sum_{ds<\tau}a\\A_{\tau,\infty}&=\sum_{ds\geq\tau}a\end{aligned}
$$

计算两部分面积占整个热带面积的比例：

$$
\begin{aligned}\alpha_{0,\tau}&=\frac{A_{0,\tau}}{A_{\mathrm{trop}}}\\\\\alpha_{\tau,\infty}&=\frac{A_{\tau,\infty}}{A_{\mathrm{trop}}}\end{aligned}
$$

计算两部分中 ds_trop 的面积加权平均值：

$$
I_{0,\tau}=\frac{\sum_{ds<\tau}ds\cdot a}{A_{0,\tau}}
$$

$$
I_{\tau,\infty}=\frac{\sum_{ds\geq\tau}ds\cdot a}{A_{\tau,\infty}}
$$

最终这个 result 数据集包含四个量：

- alpha_0_tau：低值区面积占比
- I_0_tau：低值区的面积加权均值
- alpha_tau_inf：高值区面积占比
- I_tau_inf：高值区的面积加权均值

实现方法是：

```python
import numpy as np
import xarray as xr

tau = [0.1,1,2,3,4,5,10,15,20,25,30,35,40,45,50,60,70,80,90,100,
       125,150,175,200,225,250,275,300]

tau_da = xr.DataArray(
    np.array(tau),
    dims="tau",
    coords={"tau": tau},
)

ds_trop = ds.sel(lat=slice(-30, 30))
area_trop = cal_area(ds).sel(lat=slice(-30, 30))

area_tropics = area_trop.sum(dim=("lon", "lat"))

mask_region1 = ds_trop < tau_da
mask_region2 = ds_trop >= tau_da

area_region1 = area_trop.where(mask_region1).sum(dim=("lon", "lat"))
area_region2 = area_trop.where(mask_region2).sum(dim=("lon", "lat"))

alpha_0_tau = area_region1 / area_tropics
alpha_tau_inf = area_region2 / area_tropics

I_0_tau = (
    (ds_trop * area_trop).where(mask_region1).sum(dim=("lon", "lat"))
    / area_region1
)

I_tau_inf = (
    (ds_trop * area_trop).where(mask_region2).sum(dim=("lon", "lat"))
    / area_region2
)

result = xr.Dataset(
    {
        "alpha_0_tau": alpha_0_tau,
        "I_0_tau": I_0_tau,
        "alpha_tau_inf": alpha_tau_inf,
        "I_tau_inf": I_tau_inf,
    }
)

```

得到以上4个结果后，就可以接着算其他公式的各部分因素。

$$
\begin{aligned}
P[(t)]^{\prime}&=I_{0}^{\tau}(t)^{\prime}+\alpha_{\tau}^{\infty}(t)^{\prime}\overline{\Delta I}+\Delta I(t)^{\prime}\overline{\alpha_{\tau}^{\infty}}\\&+\alpha_{\tau}^{\infty}(t)^{\prime}\Delta I(t)^{\prime}-\overline{\alpha_{\tau}^{\infty}(t)^{\prime}\Delta I(t)^{\prime}}.&\mathrm{(8)}
\end{aligned}
$$

具体包括以下几项：

- $$\overline{I}_{0}^{\tau}$$
 
- $$\overline{I}_{\tau}^{\infty}$$

- $$I_{0}^{\tau}(t)^\prime$$

- $$I_{\tau}^\infty(t)^\prime$$

- $$\overline{\alpha}_{0}^{\tau}$$

- $$\overline{\alpha}_{\tau}^{\infty}$$

- $$\alpha_{0}^{\tau}(t)^\prime$$

- $$\alpha_{\tau}^{\infty}(t)^\prime$$

-  $$\Delta{I}(t)$$
-  $$\overline{\Delta{I}}$$
-  $$\Delta{I}(t)^\prime$$

-  $$\overline{\Delta{I}(t)^\prime\alpha_{\tau}^{\infty}(t)^\prime}$$
-  $$\Delta{I}(t)^\prime\alpha_{\tau}^{\infty}(t)^\prime$$
-  $$P^{\prime}$$ : time series of tropical precipitation variability

进一步，计算4项与降水变率的相关系数，只考虑时间dependent的部分。
得到以下结果：

![](https://files.mdnice.com/user/57394/ca3bcf0a-7939-42ca-8911-a39295f4960e.png)
下图是原文
![](https://files.mdnice.com/user/57394/1442053b-9092-4513-afdb-3f92c3696858.png)

- $$\overline{\Delta{I}(t)^\prime\alpha_{\tau}^{\infty}(t)^\prime}$$ 这一项在时间上是恒定的，因此不能解释热带降水的变化，而其他四项是主要贡献者。

图 2 中要强调的一个重要特征是 [P (t )] 和超过 20 mm/d 的网格点面积变化之间的高度相关性，由$$\alpha_{\tau}^{\infty}(t)^\prime$$证明。
其中，高相关性 (r = 0.9) 可以通过随时间变化的变量$$\alpha_{20}^{\infty}(t)^\prime$$来解释，因为 $$\overline{\Delta{I}}$$ 在时间上是恒定的。

- 但是，在我复现的结果里面，是25mm/day的时候，相关系数可以达到0.89,不晓得是不是我没有乘上相关恒定变量的原因

对于小于阈值的平均降水来看，只有超过100mm/day，才会有类似高的相关系数，但是这可能是由于数学方法计算导致的。

为了进一步验证，$$\alpha_{20}^{\infty}(t)^\prime$$不仅是相关上与降水变率一致，而且其时间序列的变化也是一致的。

- 时间序列的视觉比较（图 3）证实，**降水量超过 20 mm/d 的区域面积分数的变化与降水变化相关，不仅在季节时间尺度上，而且在日常变化上**。
![](https://files.mdnice.com/user/57394/88bbffba-c13b-4f35-8de2-55be7bb340ab.png)

当降水阈值超过20时，相关系数减弱，因此，下一步，我们确定降水率范围，网格点的数量可以解释至少 50% 的热带降水变化。然后发现
- ICON-Sapphire (r = 0.75) 和 IMERG (r = 0.76) 中 60% 的热带降水变率是通过 20 mm/d 和 70 mm/d 之间降水的网格点数量的变化来解释的

![](https://files.mdnice.com/user/57394/cb946ecd-f73d-44df-bb03-568c5d93ad24.png)

而且，20-70mmm/day面积分数的变化与两个数据集中的 [P (t )] 的变化相匹配

![](https://files.mdnice.com/user/57394/0124304e-6165-47df-b38d-f8cfc00d8993.png)

进一步的就是分析，热带不同云的分布与降水变率的联系，
- 2.5 公里左右的峰值反映了边界层积云或浅云的优势。位于太平洋和大西洋东侧的海洋层云也促成了 2.5 公里的峰值。 
- 5 公里处的第二个峰值表示冰冻高度和浓云密布的高度。
- 由于积雨云，在 10 公里左右观察到云分布的小峰值。

虽然 ICON-Sapphire 中热带云的分布与卫星数据的分布类似，但与卫星估计相比，与积雨云相关的峰值更小且海拔更低（参见 Dessler 等人 2006 年的图 2）。对这种差异的一个可能的解释是，在本研究的云高计算中排除了云冰。
- 由于海洋覆盖面积大，海洋上空的云分布与整个热带地区相似。但在陆地上，与边界层积云相关的峰值在高度上增加了1公里，这可能与陆地上对流更剧烈和边界层更深有关。此外，低层云比海洋上空出现的频率要低得多，导致其频率与浓云相似。与积雨云相关的峰值在陆地上比在海洋上更明显，这意味着积雨云在大陆上空相对更频繁，这一特征也在卫星数据中观察到

![](https://files.mdnice.com/user/57394/4487fd8f-2164-417f-b346-8b916a4a777d.png)
{% endraw %}
