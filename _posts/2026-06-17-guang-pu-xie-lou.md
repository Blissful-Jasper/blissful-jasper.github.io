---
layout: post
title: "光谱泄露"
date: 2026-06-17
categories: [学习笔记]
tags: ["谱分析"]
excerpt: "在对有限的离散时间序列（不是无限时间序列）进行频谱分析时，会出现两个关键问题： 我们只解析低于奈奎斯特频率 的频率，高于此频率的频率会混叠到较低的频率。 我们假设所有波形在 和 处停止和开始，但在现实世界中，这些波数中的许多波可能无法完成整个域中的完整的整数个周期，从而导致频谱泄漏到其他波数。 假设…"
---
{% raw %}
## Spectral Leakage

在对有限的离散时间序列（不是无限时间序列）进行频谱分析时，会出现两个关键问题：
### Aliasing

- 我们只解析低于奈奎斯特频率 $$(\frac{1}{2\Delta t}),$$ 的频率，高于此频率的频率会混叠到较低的频率。

### Spectral Leakage

- 我们假设所有波形在 $$t = 0$$和$$t = T$$处停止和开始，但在现实世界中，这些波数中的许多波可能无法完成整个域中的完整的整数个周期，从而导致频谱泄漏到其他波数。

## 简单解释

假设我们有一个时间序列 ：$$y(t)$$,其中，$$t$$定义为$$-\infty\leq t\leq\infty.$$

将这个时间序列概念化的另一种方法是,$$y(t)g(t)$$,其中，$$g(t)$$为一个函数，对所有的t值为1，如下左图所示。

![window](https://files.mdnice.com/user/57394/bd0c46ba-8b57-4b43-957d-9a5c6d02a8cd.png)

但我们真正拥有一个时间序列,$$y(t)$$，定义为从 $$0$$ 开始到$$T$$结束的的时间间隔；应用与上面相同的概念，我们可以表示这个时间序列,如上面的右图所示。

想表达的意思就是：$$g(t)$$在有限时间序列的情况下，可以认为是一个窗口，这个窗口可以作用于截断不完全循环，并导致谱泄漏。但什么是光谱泄漏呢？让我们来看一个使用简单正弦波的例子。

```python
# Import packages
import numpy as np
import matplotlib.pyplot as plt
import scipy.stats as st
import scipy.signal as sig
# define parameters

# length of time domain
T = 8*np.pi

# time variable
t = np.arange(0,T+0.05*np.pi,0.05*np.pi)

# frequency
freq = np.arange(0,int(len(t)/2.0)+1)/len(t)
# Define sine function
y1 = np.sin(t)
# Plot sine function
plt.figure(figsize=(14,5),dpi=200)
plt.plot(t,y1)
plt.axhline(0,color='k')
plt.title("Sine Wave")
```

![正弦波](https://files.mdnice.com/user/57394/27e6e678-d4bb-4262-b191-8c2aa1e866b3.png)

这里，我们有4个完整的正弦波周期。现在，让我们计算这个正弦波的离散功率谱。
## 离散功率谱

```python
# compute FFT
yfft1_raw = np.fft.fft(y1)
yfft1 = yfft1_raw/len(y1)

# compute variance as a function of frequency (spectral power)
ck2y1 = 2*np.abs(yfft1[0:int(len(t)/2.0+1)])**2

# Plot normalized power as a function of frequency
plt.figure(figsize=(14,5),dpi=200)
plt.bar(freq,ck2y1,width=0.0025)
plt.xlabel('Frequency (cycles per time step)')
plt.ylabel('Normalized Power')
plt.xlim(0,0.1)
plt.title("Discrete Power Spectrum for Un-windowed Sine Wave")
```

![离散功率谱](https://files.mdnice.com/user/57394/d6a3d74c-e62d-4c28-ab14-c83c164d20af.png)

我们得到了与正弦波频率相对应的单个谱峰。

现在，让我们来看看，如果我们对正弦波应用一个窗口来切断正弦波，使得正弦函数不能在时间域内完成整数个周期，会发生什么情况。

```python
# Now let's window our data, such that we are not cleanly sampling our sine function
y2 = []
bxcr = []
for i in t:
    if (i < 1.5*np.pi) or (i > 6.5*np.pi):
        y2.append(0)
        bxcr.append(0)
    else:
        y2.append(np.sin(i))
        bxcr.append(1)
y2 = np.asarray(y2)
bxcr = np.asarray(bxcr)
# Plot windowed sine wave, window
plt.figure(figsize=(14,5),dpi=200)
plt.subplot(1,2,1)
plt.plot(t,y2)
plt.plot(t,bxcr,'r')
plt.title('Windowed Sine Wave')

plt.subplot(1,2,2)
plt.plot(t,y1*bxcr, 'g')
plt.title('Also a Windowed Sine Wave')
```

上面，我们创建了一个名为 bxcr (box-car 的缩写)的窗口函数和截止正弦波。让我们把这些画出来，看看它们长什么样子。注意，如果我们把 bxcr 和原来的正弦波相乘，就得到了修正的正弦波。

![](https://files.mdnice.com/user/57394/a2cafce5-2dc0-4385-9542-ba463071f87b.png)
## 频谱泄露
为了证明频谱泄漏是什么，我们现在将计算开窗正弦波的离散功率谱，看看会发生什么。

```python
# compute FFT
yfft2_raw = np.fft.fft(y2)
yfft2 = yfft2_raw/len(y2)

# compute variance as a function of frequency (spectral power)
ck2y2 = 2*np.abs(yfft2[0:int(len(t)/2.0+1)])**2
# Plot Power Spectrum of windowed data
plt.figure(figsize=(14,5),dpi=200)
plt.bar(freq,ck2y2,width=0.0025)
plt.xlabel('frequency')
plt.ylabel('power')
plt.xlim(0,0.1)
plt.title("Discrete Power Spectrum for Windowed Sine Wave")

```

![](https://files.mdnice.com/user/57394/16f29e85-95d8-402d-b41c-05266cca3735.png)

发生什么事了？我们的傅里叶变换无法清楚地分离出正弦波频率作为唯一的频率。这是频谱泄漏的本质，它是有问题的，因为它可以在时间序列中引入实际上并不存在的频率。

## 卷积

我们可以通过对数据应用不同的窗口来最大限度地减少频谱泄漏，即通过为 创建不同的功能形式。要了解应用不同的窗口如何提供帮助，我们首先需要定义一种称为卷积的东西。

两个函数的卷积为：

$$
(g*y)(t)=\int_{-\infty}^\infty g(\tau)y(t-\tau) d\tau
$$

其中 （*） 符号表示卷积。让我们举个例子，看看这个方程式实际上告诉我们什么（事实证明它并没有那么复杂！

$$
当 \tau=-2, -1, 0, 1, 2 时，令g(\tau)=[0 \ {\frac{1}{3}}\ {\frac{1}{3}}\ {\frac{1}{3}}\ 0]
$$

$$
当 t=1, 2, 3, 4,... 时，令y(t)=\left[9\ 7 \ 8 \ 6 \ 5 \ 4 \ 3 \ 8 \ 9 \ 10 \ 11\right]
$$

所以：

$$
(g*y)(t=4)=7\cdot0 + 8\cdot\frac{1}{3} + 6\cdot\frac{1}{3} + 5\cdot\frac{1}{3} + 4\cdot0=\frac{19}{3}
$$

因此，卷积实际上只是一个滑动窗口，或者说，一个滑动加权平均值！

卷积定理告诉我们，两个函数乘积的傅里叶变换是它们各自傅里叶变换的卷积（反之亦然）。

在数学上，我们写道：

$$
\begin{aligned}
\mathcal{F}(y(t)g(t))& =\mathcal{F}(y(t))*\mathcal{F}(g(t)) \\
&=\mathcal{Y}(\omega)*\mathcal{G}(\omega)
\end{aligned}
$$

和

$$
\begin{aligned}\mathcal{F}(y(t)*g(t))&=\mathcal{F}(y(t))\mathcal{F}(g(t))\\&=\mathcal{Y}(\omega)\mathcal{G}(\omega)\end{aligned}
$$

其中$$\mathcal{F}$$ 是傅里叶变换运算符，花哨的大写字母表示其小写函数的傅里叶变换。回想一下

$$
y(t)=\frac1{2\pi}\int_{-\infty}^\infty Y(\omega)e^{i\omega t} d\omega
$$

和

$$
Y(\omega)=\int_{-\infty}^\infty y(t)e^{-i\omega t} dt
$$

那么，这一切对光谱泄漏意味着什么？所以，回到最开始的这张图：

![window](https://files.mdnice.com/user/57394/bd0c46ba-8b57-4b43-957d-9a5c6d02a8cd.png)

- 如果我们有一个有限的时间序列，当我们取它的傅里叶变换时，我们真正要做的是取$$y(t)g(t)$$ 的傅里叶变换！凉！因此，卷积定理告诉我们，$$y(t)g(t)$$的傅里叶变换，是单个傅里叶变换的卷积进而导致的谱泄漏。

在数学上，卷积定理告诉我们，如果，

$$
\mathcal{F}(y(t)g(t))=\int_{-\infty}^{\infty}y(t)g(t)e^{-i\omega t} dt
$$

然后

$$
\begin{aligned}
\mathcal{F}(y(t)g(t))& =\mathcal{F}(y(t))*\mathcal{F}(g(t)) \\
&=\int_{-\infty}^{\infty}\mathcal{Y}(\omega_{0})\mathcal{G}(\omega-\omega_{0}) d\omega_{0}
\end{aligned}
$$

因此，我们的离散和有限时间序列的傅里叶变换$$y(t)$$和窗口$$g(t)$$,可以通过卷积各个傅里叶变换$$\mathcal{Y}(\omega)$$ & $$\mathcal{G}(\omega)$$来找到

考虑这个问题的一种方法是，我们的无限傅里叶变换$$\mathcal{Y}(\omega)$$,被一个移动的加权平均值 看起来像是傅里叶变化的$$\mathcal{G}(\omega)$$平滑掉

那么，下面我们就来看看这个窗口$$g(t)$$的功率谱是啥样的。

## 窗口的FFT - 功率谱

同时，我们可以通过卷积 `y1`和 `bxcr` 的傅里叶变换,来测试这个卷积定理看看我们能否得到它们的傅里叶变换`y2`

```python
# compute FFT
bfft_raw = np.fft.fft(bxcr)
bfft = bfft_raw/len(bxcr)

# compute variance as a function of frequency (spectral power)
ck2bxcr = 2*np.abs(bfft[0:int(len(t)/2.0+1)])**2

# Plot Power spectrum of boxcar window
plt.figure(figsize=(14,5),dpi=200)
plt.bar(freq,ck2bxcr,width=0.0025)
plt.xlabel('frequency')
plt.ylabel('power')
plt.xlim(0,0.1)
plt.title("Discrete Power Spectrum for Boxcar Function")

# Convolution of y1 and bxcr using inverse FFT
cfft = np.fft.ifft(np.fft.fft(yfft1)*np.fft.fft(bfft))

# compute variance as a function of frequency (spectral power)
ck2c = 2*np.abs(cfft[0:int(len(t)/2)+1])**2

plt.figure(figsize=(14,5),dpi=200)
plt.bar(freq,ck2c,width=0.0025)
plt.xlabel('frequency')
plt.ylabel('power')
plt.xlim(0,0.1)
plt.title("Discrete Power Spectrum for Boxcar Function")

```

![](https://files.mdnice.com/user/57394/eba464c6-c52e-479a-91af-b7beae966f90.png)

![](https://files.mdnice.com/user/57394/61844ead-e5cf-4664-b66e-77f64ad9c5f2.png)

结果非常的amazing呀，我们看到，当我们卷积单个时间序列的傅里叶变换时，我们可以恢复 `y2`的离散功率谱

这里需要牢记的一点就是：

- **窗口时间序列的傅里叶变换对应于单个傅里叶变换的卷积**

所以说，为了防止频谱泄露，我们就是要找到一个理想的函数来替代原本的窗口$$g(t)$$

## 最小化光谱泄漏的替代窗口

这里主要介绍的就是：**Hanning Window**

`Hanning Window`是许多窗口中的一个，它的作用是使时间序列的末端变细，而不是像`boxcar`窗口那样有一个尖锐的矩形角。汉宁窗口的功能形式是:

$$
h(t)=\frac{1}{2}\left(1-\cos(\frac{2\pi t}{T})\right)\quad\text{when}0\leq t\leq T
$$

![Hanning Window & Boxcar Window 示意图](https://files.mdnice.com/user/57394/6ae003eb-99f9-4986-9834-2ad5b786afe9.png)

`Hanning Window`的响应函数（即傅里叶变换）如下：

$$
\mathcal{G}(\omega)=sinc(\omega T/2\pi)+\frac{1}{2}(sinc(\omega T/2\pi+1)+sinc(\omega T/2\pi-1))
$$

当然，这个窗口也存在问题：

- 如果你有一个很短的时间序列，你最终会使用很少的数据在你的时间序列的边缘; 但是，这个数据在时间序列的中心是同样重要的数据！
- 这不仅是一个短时间序列的问题，但它也可以是一个问题，当你把你的时间序列分割成更小的块，以建立一个连续的功率谱，并增加你的自由度。

## 一个更好的方法

这里介绍一个更推荐的方法，就是 `Welch’s method`,可以在python的scipy包中直接进行调用：

```python

scipy.signal.welch

scipy.signal.welch(x, 
                  fs=1.0, window='hann',
                  nperseg=None, noverlap=None,
                  nfft=None, detrend='constant', 
                  return_onesided=True, scaling='density', 
                  axis=-1, average='mean')[source]
```

 `Welch’s method`,通过将数据划分为重叠的部分，计算每个部分的修改周期图并对周期图进行平均来计算功率谱密度的估计值。
 
 
 
 下面，通过代码进行测试:

 ```python

# input parameters
T = 256         #length of time series
N = 4           #number of chunks
alpha = 0.5     #red noise lag-one autocorrelation
beta = np.sqrt(1.-alpha**2)  #beta, red noise parameter

T2 = T/(2*N)
freq = np.arange(0.,T2+1.)/(T/N)

# contstruct expected red noise spectrum 
rspec = []
for h in np.arange(0,T2+1,1):
    rspec.append((1.-alpha**2)/(1.-2.*alpha*np.cos(np.pi*(h)/T2)+alpha**2))

# initialize array for zeros for synthetic time series
x = np.zeros(T,)

# construct synthetic time series (note the f for the cosine wave is approximate 0.2)
x[0] = beta*np.random.randn()

for j in np.arange(1,T,1):
    x[j] = 0.5*np.cos(j) + 0.75*beta*np.random.randn()

# compute power spectrum (try window = "boxcar" for comparison)
p = sig.welch(x,window='hann', nperseg=int(T/N))
pave = p[1]

# normalize the spectrum
pave = pave/np.sum(pave)

# calculate significance using F-test
dof = 2*N*1.2
fstat = st.f.ppf(.99,dof,1000)
spec99 = [fstat*m for m in rspec]
    
fstat = st.f.ppf(.95,dof,1000)
spec95 = [fstat*m for m in rspec]
    
# plot power spectrum and red noise spectra
plt.figure(figsize=(7,5),dpi=200)
plt.xlabel('Frequency (cycles per time step)')
plt.ylabel('Normalized Power')
plt.title('# Chunks = 4')
plt.xlim(0,0.5)
plt.plot(freq,pave,'-k', label = 'data')
plt.plot(freq,rspec/np.sum(rspec),'-', label = 'red-noise fit', color = 'blue')
plt.plot(freq,spec99/np.sum(rspec),'--', label = '99% confidence', color = 'red')
plt.plot(freq,spec95/np.sum(rspec),'--', label = '95% confidence', color = 'orange')
plt.legend(frameon = False)
plt.tight_layout()
 ```

 
 

 在这里，使用带有一点白噪声的余弦波时间序列来测试该函数；此外，还测试了将时间序列划分为1、2、 4 、8个块的结果；
 
![N = 1](https://files.mdnice.com/user/57394/44e7022d-3c4e-42b0-9bc5-96f899d74dd7.png)
![N = 2](https://files.mdnice.com/user/57394/e70cb11c-a95c-4438-ad74-52bee9ac7cc7.png)
![N = 4](https://files.mdnice.com/user/57394/661d4806-9a57-4788-b0c8-5ecd682c916c.png)
![N = 8](https://files.mdnice.com/user/57394/a7afdd21-72a4-49de-8320-b4a0163d4b8d.png)

应该注意到，随着我们增加块的数量，光谱峰值会变得更宽。这是因为随着时间段的缩短，我们正在丢失信息;然而，Welch方法仍然能够识别峰值的正确频率，并且随着我们增加块的数量，与数据中周期频率相对应的峰值成为唯一重要的峰值 - 减少频谱泄漏。
 

> https://kls2177.github.io/Climate-and-Geophysical-Data-Analysis/chapters/Week6/leak.html
> 
> https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.welch.html
>
> P. Welch, “The use of the fast Fourier transform for the estimation of power spectra: A method based on time averaging over short, modified periodograms”, IEEE Trans. Audio Electroacoust. vol. 15, pp. 70-73, 1967.
{% endraw %}
