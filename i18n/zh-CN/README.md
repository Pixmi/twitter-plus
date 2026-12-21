## Twitterᴾˡᵘˢ
增强 X(Twitter) 使用体验。读取原始画质图片、自定义移除垃圾推文。

![image](https://github.com/Pixmi/twitter-plus/raw/main/images/remove-spam.jpg)

### 主要功能

* 读取原始画质的图片，从右键选单复制图片网址或储存都能取得原始画质。

  > X 会取代时间线图片的右键菜单，此脚本会还原成浏览器的菜单。
  >
  > 所有推文图片都会加载原始画质，因此会增加网络流量。

* 移除包含特定Hashtag或Hashtag达到数量上限的推文 (上限预设20，设为0则停用)

  > Hashtag 会区分大小写，保存设置后请刷新页面。

### 设置

在 X 页面点击脚本管理器的图标，再点选 Twitterᴾˡᵘˢ 下方的 **Setting**。

![image](https://github.com/Pixmi/twitter-plus/raw/main/images/settings.png)

### 隐藏广告推文 [实验性]

默认关闭，请在设置中启用并刷新页面。

此功能依赖 X 的内部数据，X 改版后可能会失效，届时广告只会重新显示。

### 安装

你可以在 [Greasyfork](https://greasyfork.org/en/scripts/387969) 或 [Github](https://github.com/Pixmi/twitter-plus) 安装。

### 推荐环境

* Firefox 130+, Chrome 130+

* Tampermonkey 5.3.2+, Violentmonkey 2.27.0+

> 假如在 Chrome 上没有正常运作，请确保启用了开发者模式。
>
> [对于使用基于Chrome浏览器的篡改猴（Tampermonkey）扩展的用户，启用开发者模式是根据Manifest V3更新引入的必要条件。](https://www.tampermonkey.net/faq.php?locale=zh#Q209)