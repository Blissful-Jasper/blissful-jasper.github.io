---
layout: post
title: "Radon变换法 ｜ 计算相速度"
date: 2026-06-17
categories: [学习笔记]
tags: ["谱分析", "赤道波动", "对流"]
excerpt: "Radon变换可以用来估计对流耦合波的相速度和群速度，而Hilbert Transform可以用于计算波包线,这里主要记录一下Radon变换的方法 任何波的相速度都表明其相传播，而群速度则表明波的能量分散。从物理上讲，群速度代表波包线的传播速度。 Radon变换（RT）是一种常用于图像重建和分析的数…"
---
{% raw %}
## 写在前面

Radon变换可以用来估计对流耦合波的相速度和群速度，而Hilbert Transform可以用于计算波包线,这里主要记录一下Radon变换的方法

任何波的相速度都表明其相传播，而群速度则表明波的能量分散。从物理上讲，群速度代表波包线的传播速度。

---
### 背景回顾

Radon变换（RT）是一种常用于图像重建和分析的数学技术。首次由Radon(1917)提出，然后应用到其他领域，包括大气科学。在大气和海洋领域，通常用来计算海洋和大气波动的相速度。RT在大气科学中最早的应用之一是Lindzen和Holton（1968）对重力波的研究。从那时起，RT已被用于多项研究来估计对流耦合波的相速度（Mayta & Adames，2021; Mayta等人，2021年; Yang等人，2007年b）。在Yang等人（2007 b）的一项研究中，RT被用于研究对流耦合波的水平相速度。他们发现，即使在复杂波场中，RT也能够提供相速度的准确估计。

---
## 主要步骤

### 1、提取波动信号

在计算对流耦合波的相速度，首先我们需要提前对流耦合波动信号，这可以通过Wheeler and Kiladis (1999)介绍的时空傅里叶分解方法实现。
- 这是通过仅保留与给定模式相关的频谱峰值对应的特定范围内的那些频谱系数来在波数-频率域中实现的。

下面是本文使用的滤波参数，虽然kw和ER没有给出等效深度，一般我也会用8-90m

![](https://files.mdnice.com/user/57394/4bfa61d8-8186-4f31-a116-7d26f49a01d1.png)

### 2、计算相速度和群速度

一般通过Radon方法来计算相速度$$f$$和群速度$$E$$，是**基于Time-longitude二维数据来实现**。常见的方法就是取一个纬度范围进行平均，这没有固定的范围。
- 在Yang et al.(2007 b)中使用了6°S-6°N，和6-16°N，可以根据不同波动信号的获取范围进行选择；在Mayta et al.(2022)中使用了5°S-10°N。

变化流程如下图一所示：

![](https://files.mdnice.com/user/57394/ebc60ea5-a8b4-40f1-a1e6-673fc2d30f31.png)

为了简单起见，仅显示相速度的推导:

$$f(\lambda,t)$$是$$f$$沿着以角度为$$\theta$$的线$$L$$的积分，角度范围从0°-180°。因此，Radon变换被定义为$$f(\lambda,t)$$在$$L$$上的投影，如下所示：

$$
p(s,\theta)=\int_{u}f(\lambda,t)d u,
$$

其中$$u$$是与$$L$$正交的方向，$$s$$是$$L$$上的坐标。因此，对于给定的角$$\theta$$，Radon变换是线坐标$$s$$的函数。进一步可以重写以上公式为：

$$
\left.p(\lambda^{\prime},\theta)=\int_{t^{\prime}}f(\lambda,t)\left|
\begin{aligned}
 & \lambda=\lambda^{\prime}\cos\theta-t^{\prime}\sin\theta \\
 & t=\lambda^{\prime}\sin\theta+t^{\prime}\cos\theta
\end{aligned}\right.\right\}dt^{\prime}
$$

当线垂直于波峰和波峰的排列时（图1的顶部），投影将给出沿着其投影线的图像像素数量。原始和旋转坐标的零点是E和f具有最大幅度的地方。

因此，垂直于该投影的角度（$$\theta_p$$和$$\theta_g$$）给出了波的传播方向及其在时经图中的频散能量，从而分别给出了相速和群速。

值得注意的是，波传播的幅度和方向与最大方差相关，由图1底部的虚线表示。最后，使用$$\theta$$的值计算相速度和群速度

$$
c_{p,g}=\frac{2\pi a\cos\phi}{360°}\tan(\theta_{\max_{p,g}})\frac{\Delta x}{\Delta t},
$$

其中，$$a$$是地球半径，$$\frac{2\pi acos\phi} {360°}$$是单位度数在纬度上的长度, $$\Delta x$$和$$\Deltat$$是网格和数据分辨率。

表2给出了相关对流耦合波计算出来结果的大致范围

![](https://files.mdnice.com/user/57394/888b5f7a-c177-4f2d-8f2b-d227d5042c4b.png)

## python函数

本来想通过公式手算的，后来发现python提供了一个Radon transform的工具包，这里来检验一下是否可以使用。

## 实操

下面，我来计算一下cckw的相速度.使用的数据是OLR，分辨率为2.5°x2.5°，采样频率为1day

这里测试了两个波动信号的相速度和群速度，分别是kelvin波和MRG波，相关计算的代码是通过gpt来实现的

### kelvin波

![](https://files.mdnice.com/user/57394/a6df504d-ab7c-452f-a3e9-7e917dadea52.png)

![](https://files.mdnice.com/user/57394/57a7219c-3a01-4ff0-a568-00df6396b224.png)

![](https://files.mdnice.com/user/57394/21439e85-f65f-49de-9a5b-fd706747d20e.png)

```python

def calc_radon_angle(field: np.ndarray, theta_range=(0, 180)):
    
    theta = np.linspace(theta_range[0], theta_range[1], max(field.shape), endpoint=False)
    
    sinogram = radon(field, theta=theta, circle=False)
    intensity = np.sum(sinogram**2, axis=0)
    theta_max = theta[np.argmax(intensity)]
    return theta, intensity, theta_max

def calc_c_from_theta(theta_deg: float, dx_deg: float, dt_sec: float, lat: float = 0.0):
    a = 6.371e6  # 地球半径，单位 m
    meter_per_deg = 2 * np.pi * a * np.cos(np.deg2rad(lat)) / 360
    speed = meter_per_deg * np.tan(np.deg2rad(theta_deg)) * dx_deg / dt_sec
    return speed

def plot_radon_energy_distribution(theta, energy, title='Radon Power Spectrum', color='gray'):
    energy_norm = energy / np.max(energy)
    theta_max = theta[np.argmax(energy)]

    threshold = 0.95
    mask = energy_norm >= threshold
    theta_ci = theta[mask]
    theta_min, theta_max_ci = theta_ci[0], theta_ci[-1]

    plt.figure(figsize=(8, 4), dpi=150)
    plt.plot(theta, energy_norm, label='Normalized Radon Power', color=color)
    plt.axvline(theta_max, color='r', linestyle='--', label=f'θmax = {theta_max:.2f}°')
    plt.fill_between(theta, 0, 1, where=mask, color=color, alpha=0.3, label='95% peak width')

    plt.xlabel("θ (degrees)")
    plt.ylabel("Normalized Radon Power")
    plt.title(title)
    plt.legend()
    plt.grid(True)
    plt.tight_layout()
    plt.show()
    return theta_max, (theta_min, theta_max_ci)

# 主程序
# composite_zonal_mean_clean = composite_zonal_mean.interpolate_na(dim='lag', method='linear', fill_value="extrapolate")
# signal = composite_zonal_mean_clean.values  # lag × lon
signal = composite_zonal_mean.values  # lag × lon
signal[np.isnan(signal)] = 0.0
envelope = np.abs(hilbert(signal, axis=1))  # 群速度对应波包
theta_p, power_p, theta_max_p = calc_radon_angle(signal,theta_range=(0, 180))
plot_radon_energy_distribution(theta_p, power_p, title='Phase Speed θ Distribution', color='blue')
theta_g, power_g, theta_max_g = calc_radon_angle(envelope,theta_range=(0, 180))
plot_radon_energy_distribution(theta_g, power_g, title='Group Velocity θ Distribution', color='green')
print(f"θ_p max: {theta_max_p:.2f}°  |  95% CI: [待计算]")
print(f"θ_g max: {theta_max_g:.2f}°  |  95% CI: [待计算]")
dx_deg = float(composite_zonal_mean.lon[1] - composite_zonal_mean.lon[0])
dt_day = float(composite_zonal_mean.lag[1] - composite_zonal_mean.lag[0])
dt_sec = dt_day * 86400
lat = 7.5
cp = calc_c_from_theta(theta_max_p, dx_deg, dt_sec, lat)
cg = calc_c_from_theta(theta_max_g, dx_deg, dt_sec, lat)
print(f"相速度 cp = {cp:.2f} m/s, 对应角度 θp = {theta_max_p:.2f}°")
print(f"群速度 cg = {cg:.2f} m/s, 对应角度 θg = {theta_max_g:.2f}°")
θ_p max: 77.50°  |  95% CI: [待计算]
θ_g max: 90.00°  |  95% CI: [待计算]
相速度 cp = 14.51 m/s, 对应角度 θp = 77.50°
群速度 cg = 52544877369597504.00 m/s, 对应角度 θg = 90.00°
```

对于相速度的计算，还是比较符合的（文章中计算为14.2m/s）。与本文的计算以及其他文献中计算出的速度还比较接近，群速度没法看。

### MRG波

![](https://files.mdnice.com/user/57394/c9921d3e-479b-4f8c-b9fb-bdc6ce322678.png)

![](https://files.mdnice.com/user/57394/f9a3c96f-6c06-405b-941e-da7cb9dbffca.png)

![](https://files.mdnice.com/user/57394/a37241ad-95aa-4327-b9e4-3b2507b2d186.png)

```python
θ_p max: 98.75°  |  95% CI: [待计算]
θ_g max: 88.75°  |  95% CI: [待计算]
相速度 cp = -20.73 m/s, 对应角度 θp = 98.75°
群速度 cg = 146.19 m/s, 对应角度 θg = 88.75°
```

同样的，MRG波的计算速度与文章中的（**-29.2m/s**）相比也还凑合，慢了一些，起码量级上还是对的上的。群速度的计算和kelvin波的计算一样没法看。

## 总结

总得来说， 基于以上方法来计算相速度还是可行的。但是，对于群速度计算还是有问题的。我思考了一下可能原因，可能是原本文章中提高的time-long的结果太好了，甚至说干净的有点过分。我没有仔细去看他文章里面是怎么来实现的time-lon。我这里是直接通过将原始场数据回归到滤波场的base point的序列上得到的的回归系数。

这使得计算群速度时，如果对应角度接近90°，计算会直接爆炸。所以kelvin波的群速度没法看，MRG的起码量级上还是正常的，虽然也是快的离谱。
此外，在使用radon转换时，数组中不能有nan值，我的回归系数计算完是有nan的，所以我将其全部替换为0，这可能也是影响计算群速度结果一个原因。同时，基于回归系数的结果，在群速度的表征上也不太明显，这在kelvin波上很明显。最后，感觉还是和time-lon的结果关系更大一点。anyway，能用就行，还好我只看看相速度就可以。但是说实话，从time-lon图自己瞄一下算一个大致速度可能更快。这方法在做事件追踪或者统计上可能更有用一点。

##
> Mayta, V. C., Á. F. Adames Corraliza, and Q. Lin, 2024: The radon and hilbert transforms and their applications to atmospheric waves. Atmos. Sci. Lett., 25, e1215, https://doi.org/10.1002/asl.1215.
>
> Yang, G.-Y., B. Hoskins, and J. Slingo, 2007: Convectively Coupled Equatorial Waves. Part II: Propagation Characteristics. Journal of the Atmospheric Sciences, 64, 3424–3437, https://doi.org/10.1175/JAS4018.1.
>
> Mayta, V. C., G. N. Kiladis, J. Dias, P. L. Silva Dias, and M. Gehne, 2021: Convectively Coupled Kelvin Waves Over Tropical South America. Journal of Climate, 1–52, https://doi.org/10.1175/JCLI-D-20-0662.1.
>
>
> https://scikit-image.org/docs/0.25.x/auto_examples/transform/plot_radon_transform.html
{% endraw %}
