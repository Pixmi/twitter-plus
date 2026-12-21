## Twitterᴾˡᵘˢ
增強 X(Twitter) 使用體驗。讀取原始畫質圖片、自定義移除垃圾推文。

![image](https://github.com/Pixmi/twitter-plus/raw/main/images/remove-spam.jpg)

### 主要功能

* 讀取原始畫質的圖片，從右鍵選單複製圖片網址或儲存都能取得原始畫質。

  > X 會取代時間軸圖片的右鍵選單，此腳本會還原成瀏覽器的選單。
  >
  > 所有推文圖片都會載入原始畫質，因此會增加網路流量。

* 移除包含特定Hashtag或Hashtag達到數量上限的推文 (上限預設20，設為0則停用)

  > Hashtag 會區分大小寫，儲存設定後請重新整理頁面。

### 設定

在 X 頁面點擊腳本管理器的圖示，再點選 Twitterᴾˡᵘˢ 下方的 **Setting**。

![image](https://github.com/Pixmi/twitter-plus/raw/main/images/settings.png)

### 隱藏廣告推文 [實驗性]

預設關閉，請在設定中啟用並重新整理頁面。

此功能依賴 X 的內部資料，X 改版後可能會失效，屆時廣告只會重新顯示。

### 安裝

你可以在 [Greasyfork](https://greasyfork.org/en/scripts/387969) 或 [Github](https://github.com/Pixmi/twitter-plus) 安裝。

### 推薦環境

* Firefox 130+, Chrome 130+

* Tampermonkey 5.3.2+, Violentmonkey 2.27.0+

> 假如在 Chrome 上沒有正常運作，請確保啟用了開發者模式。
>
> [對於使用基於Chrome瀏覽器的篡改猴（Tampermonkey）擴充功能的用戶，啟用開發者模式是根據Manifest V3更新引入的必要條件。](https://www.tampermonkey.net/faq.php?locale=zh#Q209)