## Twitterᴾˡᵘˢ

X（Twitter）のユーザー体験を向上させる。オリジナル品質の画像を表示し、スパムツイートの削除をカスタマイズする。

![image](https://github.com/Pixmi/twitter-plus/raw/main/images/remove-spam.jpg)

### 主な機能

* オリジナル品質の画像にアクセスできます。画像のURLをコピーするか、右クリックメニューから直接保存することで、オリジナル品質を取得できます。

  > X はタイムライン画像の右クリックメニューを独自のものに置き換えますが、このスクリプトはブラウザのメニューに戻します。
  >
  > すべてのツイート画像をオリジナル品質で読み込むため、通信量が増加します。

* 特定のハッシュタグを含むツイートや、ハッシュタグ数が上限に達したツイート（デフォルトの上限は20、0で無効）の削除ができます。

  > ハッシュタグは大文字と小文字を区別します。設定を保存した後はページを再読み込みしてください。

### 設定

X のページでスクリプトマネージャーのアイコンをクリックし、Twitterᴾˡᵘˢ の下にある **Setting** を選択してください。

![image](https://github.com/Pixmi/twitter-plus/raw/main/images/settings.png)

### 広告ツイートを非表示 [実験的]

デフォルトでは無効です。設定で有効にし、ページを再読み込みしてください。

X の内部データに依存しているため、X の更新後に動作しなくなる可能性があります。その場合は広告が再び表示されるだけです。

### インストール

[Greasyfork](https://greasyfork.org/ja/scripts/387969) または [Github](https://github.com/Pixmi/twitter-plus) からスクリプトをインストールできます。

### 推奨環境

* Firefox 130+, Chrome 130+

* Tampermonkey 5.3.2+, Violentmonkey 2.27.0+

> Chromeで動作しない場合は、**開発者モード**が有効になっていることを確認してください。
>
> [ChromeベースのブラウザでTampermonkey拡張機能を使用するユーザーにとって、開発者モードを有効にすることは、Manifest V3のアップデートにより導入された必須条件です。](https://www.tampermonkey.net/faq.php?locale=ja#Q209)