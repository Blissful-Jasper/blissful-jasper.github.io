---
layout: post
title: "ICON ｜ 从0开始学习ICON"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["ICON"]
excerpt: "不知不觉已经快过去5个月了，所幸按照csc的研究计划一切顺利。在完成第二个project内容后，终于有点时间停下来思考一下后续的研究内容。鉴于第三个project，还是需要通过跑模式来进行验证。本着来都来了，放着ICON这个工具在这，还是花时间了来学习一下如何跑模式以及后续的的敏感性实验设置。希望后…"
---
{% raw %}
## 写在前面

不知不觉已经快过去5个月了，所幸按照csc的研究计划一切顺利。在完成第二个project内容后，终于有点时间停下来思考一下后续的研究内容。鉴于第三个project，还是需要通过跑模式来进行验证。本着来都来了，放着ICON这个工具在这，还是花时间了来学习一下如何跑模式以及后续的的敏感性实验设置。希望后续一切顺利吧。

## ICON model

ICON模型系统包含大气、海洋和陆地三个组件，广泛应用于科研和业务数值天气预报领域。以下信息主要介绍MPI-M的主要用途和模型配置。

## 在哪里可以找到ICON代码

### 访问Git仓库

 加载gcc模块
 

 ```
 module load git/2.31.1-gcc-11.2.0
 ```

 
 确保你有gitlab的账户，登陆后，将public-key放到gitlab上，个人中心的SSH keys中：`https://gitlab.dkrz.de/-/user_settings/ssh_keys`
 
 如果没有生成ssh公钥，可以先创建一个：
 
 `ssh-keygen -t ed25519`
 
 然后，进入你的项目所在的work的个人账户下，clone仓库：
 

 ```
 git clone git@gitlab.dkrz.de:icon/icon-model.git
 ```

 
 
![](https://files.mdnice.com/user/57394/eb489b0e-7d07-4fd6-8778-b197ae34ed5a.png)

如果没有以上gitlab账户，可以直接将该网页下压缩包下载下来也是一样的。

![](https://files.mdnice.com/user/57394/417df263-6b19-47f8-ac8b-78b836cc1316.png)

clone顺利成功后，本地路径下就会出现一个icon-model的文件夹

![](https://files.mdnice.com/user/57394/5fc53cd8-7520-472c-b516-cf406f1360e1.png)

进入该文件夹后，可以发现自动出现了gitlab的分支。查看状态，应该显示为：

```
On branch release-2025.10-public
Your branch is up-to-date with 'origin/release-2025.10-public'.
nothing to commit, working directory clean
```

![](https://files.mdnice.com/user/57394/29c3820f-237b-4a75-a179-f048cd7f031c.png)

可以通过git命令切换分支,并且更新JSBACH组件

```python
git checkout -b xianpu
git submodule update
```

进行参数配置，并编译：

```python
./config/dkrz/levante.intel --enable-openmp  --enable-mixed-precision

make -j 32
```

![](https://files.mdnice.com/user/57394/cb4eb54b-d35b-4a48-b00b-202f18c0416a.png)

所有的开发者都需要一个由三个字母组成的个人 ID。通常情况下，这三个字母是用户姓名（包括名字和/或姓氏）的首字母。该 ID 必须是唯一的。MPI-M 用户的现有 ID 列于“ID 列表”中。请将您独创的缩写词添加到此列表中。如果您无法访问此列表，请联系 sebastian.rast@mpimet.mpg.de 或 monika.esch@mpimet.mpg.de。实验名称应以您的 3 个字符的 ID 加上一个 4 位数字命名，例如 abc0001。后续实验名称应依次为 abc0002、abc0003、…、abc9999。

### 生成运行脚本

运行目录中预定义了几个实验，列于列表中`exp.<experiment-name>`。要为其中一个实验生成运行脚本，请执行以下操作:

```python
./make_runscripts <experiment-name> 
```

请务必记住实验名称。否则，`make_runscripts` 会生成所有可能的运行脚本。`make_runscripts` 只有在配置好模型后才能运行，因为它需要所用编译器的正确信息。

生成的运行脚本`exp.<experiment-name>.run`（对于某些实验，还包括后处理脚本`post.<experiment-name>.run`）将存储在运行目录中，可能需要进行额外的编辑。

**使用您的实验者 ID**

一般来说，为了简化协作，复制给定脚本的既定方法是按照我们个性化的命名约定进行，请参阅ID 列表。

### 生成运行脚本

运行目录中预定义了几个实验，列于列表中`exp.<experiment-name>`。要为其中一个实验生成运行脚本，请执行以下操作。

```python
./make_runscripts <实验名称>
```

请务必记住实验名称。否则，`make_runscripts` 会生成所有可能的运行脚本。`make_runscripts` 只有在配置好模型后才能运行，因为它需要所用编译器的正确信息。

使用您的实验者 ID:
- 一般来说，为了简化协作，复制给定脚本的既定方法是按照我们个性化的命名约定进行，

并行计算：
- 将 exp.amip 实验模板复制到您的个人实验 ID：

```python
cp run/exp.aes_amip run/exp.abc0001
./make_runscripts abc0001
cd run
```

![](https://files.mdnice.com/user/57394/bb1fdcb4-4477-446b-8c20-4fb378ae91d7.png)

编辑文件 exp.abc0001.run 并更改模型设置（例如帐户 mh0287）,这里意思就是将你的账户名添加上去,并且将节点数量调到100，即 R2B8 分辨率。

```python
#SBATCH --account=mpiaes
to
#SBATCH --account=mh0287

#SBATCH --nodes=1
to
#SBATCH --nodes=100
```

提交作业：

```bash
sbatch exp.abc0001.run
```

我这里就是提交我的作业名称

![](https://files.mdnice.com/user/57394/8d729a22-5d46-4012-90a4-7a558904d0cd.png)

通过以下方式查看您的任务状态：

```bash
squeue -u $USER
```

![](https://files.mdnice.com/user/57394/d8b80610-779e-442a-8000-80f5eb807d98.png)

结果将写在icon-mpim/experiments/abc0001

如果您想在 R2B8 中运行一个月的此实验，则必须调整运行脚本中的运行时间：将作业的运行时间设置为至少 5 小时，具体时间还取决于您的输出量：

```
#SBATCH --time=05:00:00
```

检查输出，当脚本成功运行完成，在`experiments`文件夹下会出现对应的实验文件夹，里面有对应的输出数据

![](https://files.mdnice.com/user/57394/19988e7e-c43c-45ef-83a3-2aac06a50d93.png)

![](https://files.mdnice.com/user/57394/8c4337bb-68cd-49a3-b8be-0bec804244ae.png)

使用cdo对于输出的un-structured 网格数据进行后处理，并使用panoply查看数据

## ICON 运行脚本参数说明文档

**脚本文件：** `exp.xpj001.run`  
**模型：** ICON (ICOsahedral Nonhydrostatic) 大气模式  
**配置：** 独立大气模式（Atmosphere Standalone），Sapphire 2.0 namelist，R02B08 分辨率  

---

## 目录

1. [SLURM 作业调度参数](#1-slurm-作业调度参数 "SLURM 作业调度参数")
2. [Shell 基础设置](#2-shell-基础设置 "Shell 基础设置")
3. [OpenMP 并行参数](#3-openmp-并行参数 "OpenMP 并行参数")
4. [MPI 并行参数](#4-mpi-并行参数 "MPI 并行参数")
5. [向量化与阻塞参数](#5-向量化与阻塞参数 "向量化与阻塞参数")
6. [环境变量与目录设置](#6-环境变量与目录设置 "环境变量与目录设置")
7. [实验时间设置](#7-实验时间设置 "实验时间设置")
8. [模型网格设置](#8-模型网格设置 "模型网格设置")
9. [JSBACH 陆面模式设置](#9-jsbach-陆面模式设置 "JSBACH 陆面模式设置")
10. [输出控制设置](#10-输出控制设置 "输出控制设置")
11. [大气 Namelist 参数详解](#11-大气-namelist-参数详解 "大气 Namelist 参数详解")
    - [parallel_nml（并行控制）](#parallel_nml并行控制 "parallel_nml（并行控制）")
    - [grid_nml（网格）](#grid_nml网格 "grid_nml（网格）")
    - [run_nml（运行控制）](#run_nml运行控制 "run_nml（运行控制）")
    - [extpar_nml（外部参数）](#extpar_nml外部参数 "extpar_nml（外部参数）")
    - [initicon_nml（初始化）](#initicon_nml初始化 "initicon_nml（初始化）")
    - [nonhydrostatic_nml（非静力动力核）](#nonhydrostatic_nml非静力动力核 "nonhydrostatic_nml（非静力动力核）")
    - [sleve_nml（垂直坐标）](#sleve_nml垂直坐标 "sleve_nml（垂直坐标）")
    - [dynamics_nml（动力学）](#dynamics_nml动力学 "dynamics_nml（动力学）")
    - [transport_nml（示踪物输送）](#transport_nml示踪物输送 "transport_nml（示踪物输送）")
    - [aes_phy_nml（物理过程调度）](#aes_phy_nml物理过程调度 "aes_phy_nml（物理过程调度）")
    - [aes_rad_nml（辐射方案）](#aes_rad_nml辐射方案 "aes_rad_nml（辐射方案）")
    - [aes_vdf_nml（垂直扩散）](#aes_vdf_nml垂直扩散 "aes_vdf_nml（垂直扩散）")
    - [aes_cov_nml（云覆盖）](#aes_cov_nml云覆盖 "aes_cov_nml（云覆盖）")
    - [aes_cop_nml（对流参数化）](#aes_cop_nml对流参数化 "aes_cop_nml（对流参数化）")
    - [sea_ice_nml（海冰）](#sea_ice_nml海冰 "sea_ice_nml（海冰）")
    - [io_nml（输入输出控制）](#io_nml输入输出控制 "io_nml（输入输出控制）")
12. [JSBACH 陆面 Namelist 参数详解](#12-jsbach-陆面-namelist-参数详解 "JSBACH 陆面 Namelist 参数详解")
13. [边界条件与初始场文件](#13-边界条件与初始场文件 "边界条件与初始场文件")
14. [输出文件定义](#14-输出文件定义 "输出文件定义")
15. [重启（Restart）机制](#15-重启restart机制 "重启（Restart）机制")
16. [模型启动流程](#16-模型启动流程 "模型启动流程")

---

## 1. SLURM 作业调度参数

```bash
#SBATCH --account=m***         # 计费账户名，运算资源费用记到该项目
#SBATCH --job-name=exp.xpj001.run # 作业名称，显示在 squeue 队列中
#SBATCH --partition=compute        # 使用的分区（compute 为普通CPU计算节点）
#SBATCH --nodes=20                 # 申请节点数：共 20 个计算节点
#SBATCH --mem=0                    # 内存限制：0 表示使用节点全部可用内存
#SBATCH --chdir=...                # 作业的工作目录（运行脚本所在位置）
#SBATCH --output=LOG.exp.xpj001.run.%j.o  # 标准输出日志文件（%j = 作业ID）
#SBATCH --time=06:00:00            # 最大运行时间 6 小时，超时后作业自动终止
```

> **注意：** 节点数 `--nodes=20` 配合 MPI 进程数决定了并行规模，需根据模型分辨率合理设置。

---

## 2. Shell 基础设置

```bash
set +x            # 关闭命令回显（不在日志中打印每条命令）
set -o pipefail   # 管道中任一命令失败则整个管道返回失败状态
ulimit -s unlimited  # 解除栈大小限制，避免大规模计算时栈溢出
```

### 异常捕获

```bash
trap catchCancel SIGTERM SIGINT SIGKILL
```

当 SLURM 取消作业时（发送 SIGTERM），脚本会执行 `catchCancel` 函数，以非零退出码退出，便于上层系统感知作业异常终止，而不是误报成功。

---

## 3. OpenMP 并行参数

```bash
export OMP_NUM_THREADS=$(( 4 * 1))   # 每个 MPI 进程使用 4 个 OpenMP 线程
export ICON_THREADS=$(( 4 * 1))      # ICON 内部使用的线程数（同上）
export OMP_SCHEDULE=dynamic,1        # 动态调度，每次分配 1 个循环块（适合负载不均的计算）
export OMP_DYNAMIC="false"           # 禁止运行时自动调整线程数
export OMP_STACKSIZE=200M            # 每个 OpenMP 线程的栈大小 200MB
```

> ICON 使用 **MPI + OpenMP 混合并行**，每节点 128 核 ÷ 4 线程 = 32 MPI 进程/节点。

---

## 4. MPI 并行参数

```bash
proc0_shift=0          # rank 0 进程是否偏移（通常为 0，不偏移）
num_io_procs=1         # 专用 I/O 进程数（本变量为底层默认，后被 mpi_atm_io_procs 覆盖）

no_of_nodes=20         # 节点数（来自 SLURM_JOB_NUM_NODES）
mpi_procs_pernode=32   # 每节点 MPI 进程数 = 128核 / 4线程
mpi_total_procs=640    # 总 MPI 进程数 = 20节点 × 32进程
```

**MPI 通信库设置（OpenMPI + UCX）：**

| 变量 | 值 | 含义 |
|------|-----|------|
| `OMPI_MCA_pml` | `ucx` | 使用 UCX 点对点通信层 |
| `OMPI_MCA_osc` | `ucx` | 单边通信使用 UCX |
| `OMPI_MCA_btl` | `self` | 仅使用本地传输（配合 UCX） |
| `OMPI_MCA_coll` | `^ml,hcoll` | 禁用 ml/hcoll 集合通信，避免冲突 |
| `OMPI_MCA_io` | `romio321` | 使用 ROMIO 并行 I/O 实现 |
| `UCX_TLS` | `shm,dc_mlx5,dc_x,self` | UCX 传输层：共享内存 + InfiniBand DC 模式 |
| `UCX_UNIFIED_MODE` | `y` | 启用 UCX 统一内存模式 |
| `UCX_HANDLE_ERRORS` | `bt` | UCX 错误时打印回溯栈信息 |

---

## 5. 向量化与阻塞参数

```bash
nproma=32       # 水平方向内循环阻塞长度（vector blocking length）
                # 决定每次处理多少个网格列，影响缓存利用率和向量化效率
nproma_sub=32   # 辐射计算的阻塞长度（≤ nproma）
nblocks_c=0     # 单元格循环块数（0 = 自动计算）

radiation_ecrad_isolver=0  # ECRad 辐射求解器类型：0=CPU/向量版，2=GPU版
```

> `nproma` 是 ICON 性能调优的关键参数，通常取 16~64，需与 CPU 向量寄存器宽度匹配。

---

## 6. 环境变量与目录设置

```bash
export EXPNAME="xpj001"        # 实验名称，用于命名输出文件和目录
basedir="...icon-model/build"  # 编译目录（模型可执行文件、数据等的根目录）
experiments_dir="${basedir}/experiments"  # 实验输出的存放目录

export icon_data_rootFolder="/pool/data/ICON"  # ICON 公共数据池（网格、边界条件等）

export START="srun -l --kill-on-bad-exit=1 ..."  # 模型启动命令（srun 参数链）
export MODEL="...build/bin/icon"                  # ICON 可执行文件路径

export PYTHON="...mambaforge.../bin/python3"      # Python 解释器路径
export PYTHONPATH="...mtime/build/python"         # Python 模块搜索路径
```

**Intel MKL / CPU 优化：**

| 变量 | 值 | 含义 |
|------|-----|------|
| `KMP_AFFINITY` | `granularity=fine,scatter` | 线程分散绑定到不同物理核，减少竞争 |
| `KMP_LIBRARY` | `turnaround` | 线程忙等待模式，降低延迟 |
| `MKL_ENABLE_INSTRUCTIONS` | `AVX2` | 启用 AVX2 向量指令集 |
| `MKL_DEBUG_CPU_TYPE` | `5` | 强制 MKL 识别 AMD/Intel CPU 类型 |
| `MALLOC_TRIM_THRESHOLD_` | `-1` | 禁止内存归还系统，减少 malloc 开销 |
| `SLURM_DIST_PLANESIZE` | `32` | MPI 进程平面分布大小（plane distribution） |

---

## 7. 实验时间设置

```bash
grid_refinement=R02B08   # 水平分辨率（约 5km 全球）

# R02B08 分辨率下的参数：
start_date="2020-01-01T00:00:00Z"   # 积分开始时间（ISO 8601 格式，UTC）
end_date="2020-01-10T00:00:00Z"     # 积分结束时间（共 10 天）

radTimeStep="PT15M"      # 辐射计算时间步长：15 分钟
atmTimeStep="PT60S"      # 大气动力学时间步长：60 秒

checkpoint_interval="P3M"  # 检查点间隔：每 3 个月写一次检查点文件
restart_interval="P3M"     # 重启文件间隔：每 3 个月保存一次重启文件
```

> **时间格式说明：** ISO 8601 持续时间格式，`P` = Period，`T` = Time，如 `PT60S` = 60秒，`P3M` = 3个月。

**分辨率对比：**

| 参数 | R02B08（生产用） | R02B04（测试用） |
|------|----------------|----------------|
| 水平分辨率 | ~5 km | ~80 km |
| 大气步长 | 60 s | 40 s |
| 辐射步长 | 15 min | 12 min |
| grid_id | 0054 | 0049 |

---

## 8. 模型网格设置

```bash
grid_id=0054                         # 网格文件编号（ICON 标准网格库中的编号）
grid_label=G                         # G = 全球（Global）网格
grid_name=icon_grid_0054_R02B08_G    # 网格文件名（不含 .nc 后缀）
atmo_dyn_grids="'icon_grid_0054_R02B08_G.nc'"  # 大气动力学使用的网格文件

grids_folder="${icon_data_poolFolder}/0054"    # 网格文件存储路径
```

> ICON 使用**三角形网格（Icosahedral Grid）**，`R02B08` 表示从正二十面体经过 2 次均匀细化（R02）再经 8 次双重细化（B08）得到的网格，全球约有 300 万个网格点。

---

## 9. JSBACH 陆面模式设置

```bash
jsbach_usecase=jsbach_pfts   # 陆面方案：pfts = 植被功能类型（Plant Functional Types）
                              # 另一选项：jsbach_lite（简化版）
jsbach_with_carbon=no        # 是否启用碳循环模块（需要 jsbach_pfts）

# 根据是否包含 pfts，选择相应的土地覆盖文件标签
pft_file_tag="11pfts_"       # 使用 11 种植被功能类型
```

---

## 10. 输出控制设置

```bash
atm_output_interval_2d="P1D"   # 2D 变量输出间隔：每天
atm_output_interval_3d="P1D"   # 3D 变量输出间隔：每天
atm_file_interval="P1M"        # 每个输出文件包含的时间长度：1 个月

# 各类输出文件开关（yes/no）：
output_atm_vgrid=no        # 垂直网格信息（只写一次，用于坐标参考）
output_atm_2d_hiopy=no     # 高频 2D 输出（20min, 3H, 1D 三种频率）
output_atm_3d_hiopy=no     # 高频 3D 输出（26 个标准层）
output_atm_gmean=no        # 全球平均量（能量收支诊断）
output_atm_qp=yes          # 快速绘图输出（2D+3D 日均，用于质控）

mpi_atm_io_procs=2         # 异步 I/O 进程数（应等于激活的输出文件组数）
```

> **`output_atm_qp=yes`** 激活了两个输出文件：3D 日均（ta, ua, va, hus）和 2D 日均（大量地表变量）。

---

## 11. 大气 Namelist 参数详解

### `parallel_nml`（并行控制）

| 参数 | 值 | 说明 |
|------|----|------|
| `nproma` | 32 | 水平阻塞长度（来自环境变量） |
| `nblocks_c` | 0 | 单元块数（0=自动） |
| `nproma_sub` | 32 | 辐射阻塞长度 |
| `num_io_procs` | 2 | 异步 I/O 进程数 |
| `iorder_sendrecv` | 3 | MPI 通信的发送/接收顺序（3 = 非阻塞） |
| `io_proc_chunk_size` | 46 | 每次 I/O 传输的数据块大小 |
| `io_process_stride` | 8 | I/O 进程的 rank 间隔 |
| `num_restart_procs` | 10 | 用于写重启文件的专用进程数 |

---

### `grid_nml`（网格）

| 参数 | 值 | 说明 |
|------|----|------|
| `dynamics_grid_filename` | `icon_grid_0054_R02B08_G.nc` | 动力学计算使用的水平网格文件 |

---

### `run_nml`（运行控制）

| 参数 | 值 | 说明 |
|------|----|------|
| `num_lev` | 90 | 垂直层数（90 层，顶高约 75 km） |
| `modeltimestep` | PT60S | 大气模式时间步长（60 秒） |
| `ltestcase` | .FALSE. | 不使用理想化测试算例（真实模拟） |
| `ldynamics` | .TRUE. | 启用动力学积分 |
| `ltransport` | .TRUE. | 启用示踪物输送 |
| `iforcing` | 2 | 物理强迫类型：2 = ECHAM 物理包（AES） |
| `output` | `'nml'` | 输出由 `output_nml` 控制 |
| `msg_level` | 10 | 日志详细程度（10 = 中等，调试用可设更高） |
| `restart_filename` | `${EXPNAME}_restart_atm_<rsttime>.mfr` | 重启文件名模板（.mfr = 多文件重启格式） |
| `activate_sync_timers` | .TRUE. | 启用同步计时器（用于性能分析） |
| `profiling_output` | 1 | 输出性能分析报告 |
| `timers_level` | 10 | 计时器详细级别 |

---

### `extpar_nml`（外部参数）

| 参数 | 值 | 说明 |
|------|----|------|
| `itopo` | 1 | 地形读取方式：1 = 从网格文件中读取地形（ICON 标准方式） |

---

### `initicon_nml`（初始化）

| 参数 | 值 | 说明 |
|------|----|------|
| `init_mode` | 2 | 初始化模式：2 = 从 IFS 分析场初始化（ERA5/ECMWF 分析场） |
| `ifs2icon_filename` | `ifs2icon.nc` | IFS 初始场文件名（水平插值到 ICON 网格） |

---

### `nonhydrostatic_nml`（非静力动力核）

| 参数 | 值 | 说明 |
|------|----|------|
| `ndyn_substeps` | 5 | 每个大气时间步内动力核子步数（大步长÷动力步长） |
| `damp_height` | 44000 m | 顶层海绵层（瑞利阻尼）起始高度，吸收上传的重力波 |
| `rayleigh_coeff` | 1 | 瑞利阻尼系数（顶层海绵层强度） |
| `vwind_offctr` | 0.2 | 垂直风的时间偏心（off-centering），提高稳定性 |
| `divdamp_fac` | 0.004 | 散度阻尼系数（抑制声波和数值噪声） |
| `divdamp_order` | 24 | 散度阻尼阶数（高阶 = 更局地化） |
| `divdamp_trans_start` | 12500 m | 散度阻尼过渡区起始高度 |
| `divdamp_trans_end` | 17500 m | 散度阻尼过渡区结束高度 |
| `divdamp_type` | 32 | 散度阻尼类型（32 = 3D 散度阻尼） |
| `exner_expol` | 0.333 | Exner 函数外推系数（时间积分方案参数） |
| `hbot_qvsubstep` | 16000 m | 水汽子步长积分的底部高度 |
| `htop_moist_proc` | 22500 m | 湿物理过程的顶部高度（以上不做云物理） |
| `iadv_rhotheta` | 2 | 密度×位温的平流方案（2 = Miura 方案） |
| `igradp_method` | 3 | 气压梯度力计算方法（3 = 切线方向重建） |
| `itime_scheme` | 4 | 时间积分方案（4 = 4 阶 Runge-Kutta） |
| `ivctype` | 2 | 垂直坐标类型（2 = SLEVE 坐标） |
| `l_zdiffu_t` | .TRUE. | 启用温度的垂直扩散（地形区的数值稳定） |
| `thhgtd_zdiffu` | 125 m | 触发垂直扩散的地形高度梯度阈值 |
| `thslp_zdiffu` | 0.02 | 触发垂直扩散的地形坡度阈值 |

---

### `sleve_nml`（垂直坐标）

ICON 使用 **SLEVE（Smooth Level Vertical Elevation）坐标**，平滑跟随地形的混合坐标。

| 参数 | 值 | 说明 |
|------|----|------|
| `min_lay_thckn` | 25 m | 最底层的最小厚度（贴地面层） |
| `max_lay_thckn` | 400 m | 层厚度的最大值（低层） |
| `top_height` | 75000 m | 模式顶高度（75 km） |
| `stretch_fac` | 0.9 | 垂直层拉伸因子（<1 = 高层拉伸） |
| `decay_scale_1` | 4000 m | 地形影响的第一衰减尺度（小尺度地形） |
| `decay_scale_2` | 2500 m | 地形影响的第二衰减尺度 |
| `decay_exp` | 1.2 | 地形衰减指数 |
| `flat_height` | 22500 m | 坐标面转为水平面的高度（以上为纯压力坐标） |
| `htop_thcknlimit` | 14000 m | 层厚度限制的顶部高度 |

---

### `dynamics_nml`（动力学）

| 参数 | 值 | 说明 |
|------|----|------|
| `lmoist_thdyn` | .TRUE. | 启用湿热力学动力学（考虑水汽对密度的影响） |

---

### `transport_nml`（示踪物输送）

```
tracer_names = 'hus','clw','cli','qr','qs','qg'
```

| 示踪物 | 全称 | 说明 |
|--------|------|------|
| `hus` | Specific Humidity | 比湿（水汽） |
| `clw` | Cloud Liquid Water | 云液水 |
| `cli` | Cloud Ice | 云冰 |
| `qr` | Rain Water | 雨水 |
| `qs` | Snow | 雪 |
| `qg` | Graupel | 霰 |

| 参数 | 值 | 说明 |
|------|----|------|
| `ivadv_tracer` | 3 | 垂直平流方案（3 = PPM，片段抛物线法） |
| `itype_hlimit` | 3/4 | 水平限制器类型（3=单调，4=正定） |
| `ihadv_tracer` | 20 | 水平平流方案（20 = Miura 2阶 + 斜率限制器） |

---

### `aes_phy_nml`（物理过程调度）

| 参数 | 值 | 说明 |
|------|----|------|
| `dt_rad` | PT15M | 辐射过程调用频率（每 15 分钟） |
| `dt_vdf` | PT60S | 垂直扩散调用频率（每步） |
| `dt_mig` | PT60S | 云微物理调用频率（每步） |
| `ljsb` | .TRUE. | 启用 JSBACH 陆面模式 |
| `lamip` | .TRUE. | 使用 AMIP 模式（prescribed SST/SIC） |
| `lice` | .TRUE. | 启用海冰模型 |
| `lmlo` | .FALSE. | 关闭混合层海洋 |
| `llake` | .FALSE. | 关闭湖泊模型 |
| `use_shflx_adjustment` | .FALSE. | 不使用感热通量调整 |
| `iqneg_d2p` | 2 | 动力→物理界面负湿度处理（2=截断并修正） |
| `iqneg_p2d` | 2 | 物理→动力界面负湿度处理 |

---

### `aes_rad_nml`（辐射方案）

使用 **RTE-RRTMGP** 辐射方案（基于 ECHAM6 气体光学参数）。

| 参数 | 值 | 说明 |
|------|----|------|
| `isolrad` | 1 | 太阳辐射：时变太阳光谱（从文件读取） |
| `irad_h2o` | 1 | 水汽：在线计算（使用模式水汽场） |
| `irad_co2` | 3 | CO₂：时变浓度（从温室气体文件读取） |
| `irad_ch4` | 13 | CH₄：时变浓度 + 气候态（文件+标准化） |
| `irad_n2o` | 13 | N₂O：同上 |
| `irad_o3` | 5 | O₃：月平均瞬变值（从文件读取） |
| `irad_o2` | 2 | O₂：气候态常数 |
| `irad_cfc11` | 3 | CFC-11：时变浓度 |
| `irad_cfc12` | 3 | CFC-12：时变浓度 |
| `irad_aero` | 13 | 气溶胶：Kinne 对流层气溶胶光学参数（含年份文件） |

**温室气体场景：SSP3-7.0**（`greenhouse_ssp370.nc`，`bc_ozone_ssp370_*.nc`）

---

### `aes_vdf_nml`（垂直扩散）

| 参数 | 值 | 说明 |
|------|----|------|
| `turb` | 2 | 湍流方案：2 = Smagorinsky 型 |
| `pr0` | 0.7 | 中性层结下的 Prandtl 数 |
| `use_tmx` | .TRUE. | 启用 TMX 湍流混合方案（新一代方案） |
| `energy_type` | 2 | TMX 能量耗散类型（仅 TMX 使用） |
| `dissipation_factor` | 1.3 | TMX 耗散因子（仅 TMX 使用） |
| `louis_constant_b` | 3.2 | Louis 稳定性函数参数 b（在 TMX 中自动缩放） |
| `lcuda_graph_vdf` | .false. | 不使用 GPU CUDA graph 加速 |

---

### `aes_cov_nml`（云覆盖）

| 参数 | 值 | 说明 |
|------|----|------|
| `cqx` | 1e-6 | 云量计算的最小液水/冰水含量阈值（kg/kg） |

---

### `aes_cop_nml`（对流参数化）

ICON Sapphire 使用**对流性降水参数化（COP）** 方案。

| 参数 | 值 | 说明 |
|------|----|------|
| `cinhomi` | 0.6 | 冰相非均匀核化因子（inhomogeneous ice nucleation） |
| `cinhoml_cfl` | 0.3 | 液相非均匀核化因子（CFL 对流触发限制） |
| `cinhoml_cfo` | 0.3 | 液相非均匀核化因子（对流抑制参数） |
| `cinhoml_sf` | 0.725 | 液相非均匀核化缩放因子 |
| `cn1lnd` | 50.0 | 陆地 CCN 浓度下限（cm⁻³） |
| `cn1sea` | 50.0 | 海洋 CCN 浓度下限（cm⁻³） |
| `cn2lnd` | 220.0 | 陆地 CCN 浓度上限（cm⁻³） |
| `cn2sea` | 100.0 | 海洋 CCN 浓度上限（cm⁻³） |

---

### `sea_ice_nml`（海冰）

使用 ICON 内置海冰动力热力模式（VP 流变学 + EVP 求解器）。

| 参数 | 值 | 说明 |
|------|----|------|
| `albedow_sim` | 0.10 | 海洋表面（无冰）反照率 |
| `albi` | 0.70 | 干净海冰反照率（可见光） |
| `albim` | 0.68 | 融化海冰反照率 |
| `albs` | 0.81 | 干净积雪反照率 |
| `albsm` | 0.77 | 融化积雪反照率 |
| `i_ice_dyn` | 1 | 海冰动力学：1 = VP/EVP 流变 |
| `i_ice_therm` | 1 | 海冰热力学：1 = Semtner 零层模型 |
| `leadclose_1` | 0.25 | 冰间水道关闭参数 |
| `leadclose_2n` | 0.666 | 冰间水道关闭参数（新开） |
| `delta_min` | 2e-9 | EVP 最小变形率（s⁻¹），避免奇异 |
| `cd_io` | 5.5e-3 | 冰-海洋拖曳系数 |
| `evp_rheol_steps` | 240 | EVP 流变学子迭代步数 |
| `luse_replacement_pressure` | .true. | 使用替代气压方案（提高稳定性） |

---

### `io_nml`（输入输出控制）

| 参数 | 值 | 说明 |
|------|----|------|
| `output_nml_dict` | `dict.xpj001` | 输出变量名转换字典（CF 标准名↔ICON 内部名） |
| `netcdf_dict` | `dict.xpj001` | NetCDF 文件变量名字典 |
| `itype_pres_msl` | 4 | 海平面气压计算方法（4 = 改进型） |
| `restart_file_type` | 5 | 重启文件格式（5 = NetCDF-4 并行） |
| `restart_write_mode` | `'joint procs multifile'` | 多进程联合写入多文件重启格式（高效） |
| `lnetcdf_flt64_output` | .FALSE. | 输出精度：FALSE = 32位浮点（节省空间） |

---

## 12. JSBACH 陆面 Namelist 参数详解

### `jsb_model_nml`（JSBACH 全局）

| 参数 | 值 | 说明 |
|------|----|------|
| `usecase` | `jsbach_pfts` | 使用植被功能类型方案 |
| `use_lakes` | .TRUE. | 启用湖泊处理 |
| `use_tmx` | .TRUE. | 使用 TMX 湍流方案（与大气一致） |
| `fract_filename` | `bc_land_frac.nc` | 土地类型分数文件 |
| `init_from_ifs` | .TRUE. | 从 IFS 分析场初始化陆面状态 |

### 关键过程开关

| Namelist | 参数 | 说明 |
|----------|------|------|
| `jsb_sse_nml` | `l_heat_cap_dyn=.TRUE.` | 动态土壤热容量 |
| | `l_heat_cond_dyn=.TRUE.` | 动态土壤热传导率 |
| | `l_snow=.TRUE.` | 启用积雪层 |
| | `l_dynsnow=.TRUE.` | 动态积雪密度 |
| | `l_freeze=.TRUE.` | 土壤冻结 |
| | `l_supercool=.TRUE.` | 土壤过冷液水 |
| | `l_soil_texture=.TRUE.` | 使用土壤质地图（R02B08 专用） |
| `jsb_assimi_nml` | `active=.TRUE.` | 启用光合作用模拟（pfts 必须） |
| `jsb_pheno_nml` | `scheme='logrop'` | 使用 logistic 生长物候方案 |
| `jsb_carbon_nml` | `active=.FALSE.` | 关闭碳循环 |
| `jsb_fuel_nml` | `active=.FALSE.` | 关闭燃料（火灾）模块 |
| `jsb_disturb_nml` | `active=.FALSE.` | 关闭扰动（火灾/风折）模块 |

---

## 13. 边界条件与初始场文件

| 文件 | 本地链接名 | 说明 |
|------|-----------|------|
| `ifs2icon_2020010100_0054_R02B08_G.nc` | `ifs2icon.nc` | 2020年1月1日00UTC IFS 初始场 |
| `bc_sst_2019-2021.nc` | `bc_sst.nc` | 海表温度（prescribed，AMIP 强迫） |
| `bc_sic_2019-2021.nc` | `bc_sic.nc` | 海冰浓度（prescribed，AMIP 强迫） |
| `bc_ozone_ssp370_YYYY.nc` | `bc_ozone_YYYY.nc` | 臭氧场（SSP3-7.0 情景，按年） |
| `bc_aeropt_kinne_sw_b14_fin_YYYY.nc` | 同名 | Kinne 气溶胶短波光学参数（按年） |
| `bc_aeropt_kinne_lw_b16_coa.nc` | 同名 | Kinne 气溶胶长波光学参数（气候态） |
| `greenhouse_ssp370.nc` | `bc_greenhouse_gases.nc` | 温室气体浓度（SSP3-7.0） |
| `swflux_14band_cmip6_1850-2299-v3.2.nc` | `bc_solar_irradiance_sw_b14.nc` | CMIP6 太阳辐照度（14波段） |
| `ic_land_soil.nc` | 同名 | 土壤初始状态 |
| `bc_land_frac_11pfts_2015.nc` | `bc_land_frac.nc` | 2015 年土地利用/覆盖分类 |
| `bc_land_phys.nc` | 同名 | 陆面物理边界条件（反照率等） |
| `bc_land_soil.nc` | 同名 | 土壤边界条件（质地等） |
| `bc_land_sso.nc` | 同名 | 次网格地形统计量 |
| `rrtmgp-gas-lw-g128.nc` | `coefficients_lw.nc` | RTE-RRTMGP 长波气体光学参数 |
| `rrtmgp-gas-sw-g112.nc` | `coefficients_sw.nc` | RTE-RRTMGP 短波气体光学参数 |

---

## 14. 输出文件定义

本实验仅激活 `output_atm_qp=yes`，产生以下两组文件：

### 2D 日均输出（`xpj001_atm_2d_P1D_ml`）

包含变量：`tas`, `cllvi`, `clivi`, `hfls`, `hfss`, `pr`, `prw`, `prls`, `prlr`, `pr_rain`, `pr_ice`, `pr_snow`, `pr_grpl`, `qgvi`, `qrvi`, `qsvi`, `rlds`, `rlus`, `rlut`, `rsds`, `rsdt`, `rsus`, `rsut`, `sfcwind`, `sic`, `sit`, `tauu`, `tauv`, `evspsbl`, `uas`, `vas`, `ps`, `ts`, `psl`, `clt`, `qv2m`, `pres_msl`, `pres_sfc`

### 3D 日均输出（`xpj001_atm_3d_qp_ml`）

| 变量 | 全名 | 说明 |
|------|------|------|
| `ta` | Temperature | 温度（全层） |
| `ua` | Eastward Wind | 纬向风（全层） |
| `va` | Northward Wind | 经向风（全层） |
| `hus` | Specific Humidity | 比湿（全层） |

**`output_nml` 通用参数说明：**

| 参数 | 说明 |
|------|------|
| `output_filename` | 输出文件名前缀 |
| `filename_format` | 文件名格式（`<datetime2>` = 时间戳） |
| `filetype` | 5 = NetCDF-4 格式 |
| `mode` | 1 = 时间平均 |
| `output_interval` | 每次写出的时间间隔 |
| `file_interval` | 每个文件覆盖的时间范围 |
| `operation` | `'mean'` = 时间平均输出 |
| `ml_varlist` | 模式层（model level）输出变量列表 |
| `m_levels` | 仅输出指定层编号（高频输出减少数据量） |

---

## 15. 重启（Restart）机制

```
checkpoint_interval = "P3M"   # 每 3 个月写检查点（可从此重新开始）
restart_interval    = "P3M"   # 每 3 个月正式重启文件
restart_write_mode = 'joint procs multifile'  # 多进程协同写入，提高 I/O 效率
num_restart_procs  = 10        # 10 个专用进程负责写重启文件
```

**自动重启流程：**
1. 模型运行结束返回状态 `"RESTART"`
2. 脚本创建 `isRestartRun.sem` 信号文件
3. 通过 `sbatch` 重新提交本脚本
4. 下次运行检测到 `.sem` 文件，设置 `restart=.true.`

---

## 16. 模型启动流程

```bash
# 启动命令完整展开：
srun -l --kill-on-bad-exit=1 \
     --nodes=20 \
     --distribution=plane \        # 平面分布（连续 rank 放在同一节点）
     --hint=nomultithread \         # 禁用超线程
     --ntasks=640 \                 # 总 MPI 进程数
     --ntasks-per-node=32 \         # 每节点进程数
     --cpus-per-task=4 \            # 每进程 CPU 数（= OMP 线程数）
     /work/.../icon
```

**总并行规模：**
- 节点数：**20**
- MPI 进程/节点：**32**（= 128核/4线程）
- 每进程线程：**4**
- 总 MPI 进程：**640**
- 总 CPU 核：**2560**

---

## 附：关键配置汇总

| 类别 | 配置 | 值 |
|------|------|-----|
| 实验名 | EXPNAME | xpj001 |
| 水平分辨率 | R02B08 | ~5 km 全球 |
| 垂直层数 | num_lev | 90 层，顶高 75 km |
| 积分时段 | 2020-01-01 → 2020-01-10 | 10天 |
| 大气步长 | atmTimeStep | 60 秒 |
| 辐射步长 | radTimeStep | 15 分钟 |
| 强迫情景 | SSP3-7.0 | 温室气体 + 臭氧 |
| 陆面模式 | JSBACH pfts | 11 种植被类型 |
| 海面强迫 | AMIP | prescribed SST/SIC |
| 并行配置 | 20节点 × 32MPI × 4OMP | 共 2560 核 |
| 输出频率 | P1D | 每日平均 |

---

*文档生成于 2026-02-20，基于 `exp.xpj001.run` 脚本内容整理。*

> https://wiki.mpimet.mpg.de/doku.php?id=models:icon:start
{% endraw %}
