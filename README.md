# 坂本陽介｜Webアプリ・業務自動化のポートフォリオ

相場の過去検証、仲間と使うチャット、動画制作など、自分の仕事に必要な道具を作り、使いながら直してきました。制作物ごとの担当範囲と確かめた動作を、公開できるサンプルで紹介しています。

[ポートフォリオを見る](https://yousukesakamoto007.github.io/yosuke-sakamoto-ai-portfolio/) · [YouTube制作・公開予約の実装記録](https://yousukesakamoto007.github.io/yosuke-sakamoto-ai-portfolio/engineering/product-work/#youtube-production)

**2026年12月26日更新。** [八咫守（やたもり）](https://yousukesakamoto007.github.io/yosuke-sakamoto-ai-portfolio/engineering/product-work/#yatamori)は、自分のWindows PCで不正アクセスやマルウェアの兆候に気づくために作った監視アプリです。アプリ別の通信を連続監視し、Microsoft Defenderの検出と対処結果を照合します。実機で監視とログの読み取りを確認し、回線の遮断・復帰は模擬テストで検証しました。

同じ設計をクラウドに応用する場合、AWSでは[Amazon GuardDutyの検出結果をAmazon EventBridgeで振り分ける方法](https://docs.aws.amazon.com/ja_jp/guardduty/latest/ug/guardduty_findings_eventbridge.html)、Azureでは[Microsoft Sentinelの自動化ルールとプレイブック](https://learn.microsoft.com/ja-jp/azure/sentinel/automation/run-playbooks)を想定しています。どちらも今後の検証案で、現時点の実装範囲はWindows PCです。

**2026年12月23日更新。** [天音帖（あまねちょう）](https://yousukesakamoto007.github.io/yosuke-sakamoto-ai-portfolio/engineering/product-work/#amanecho)の会議メモで、質問と決定事項を分けて読めるようにしました。誰が何を担当し、何が保留になったかも、時刻と話者名の付いた全文と一緒にPC内に残せます。

**2026年12月15日更新。** [水鏡相場録を作ったきっかけ](https://yousukesakamoto007.github.io/yosuke-sakamoto-ai-portfolio/engineering/product-work/#mizukagami)と、検証中のチャートに先の値動きを表示しない工夫を追記しました。

**2026年12月11日更新。** [学び場の現行画面](https://yousukesakamoto007.github.io/yosuke-sakamoto-ai-portfolio/engineering/product-work/#chat)を架空の会話で撮影し、引用返信と端末に保存した履歴の説明を更新しました。すみかマップ、買い物スコープ、世界時計も追加しました。 台本から映像を作る自動化と、本人が採用した動画をYouTube Studioで投稿・予約して反映を確かめる工程を追加しました。トップページで字幕と図解の無音サンプルを再生できます。

## 公開デモ

- [Relay | 業務依頼管理](https://sakamoto-relay-ops.sukekyu82.chatgpt.site/)
- [余白カフェ予約デモ](https://yohaku-cafe-reservation.sukekyu82.chatgpt.site)
- [FX Trade Analytics](https://yousukesakamoto007.github.io/yosuke-sakamoto-ai-portfolio/projects/fx-trade-analytics/)
- [フルリモート求人 日次トリアージ](https://yousukesakamoto007.github.io/yosuke-sakamoto-ai-portfolio/projects/remote-job-triage-demo/)

Portfolio、FX分析、求人整理は、許可した静的ファイルだけをGitHub Pages向けに配信する構成です。FXのCSVはブラウザ内で処理し、求人デモは架空の内容を使います。ログイン後の保存機能を含む余白カフェとRelayはSitesホストを利用します。非公開コード原本は公開しません。

### 公開の仕組み

`scripts/build-pages.mjs` に明記したファイルだけを `_site/` に生成します。リポジトリ全体、テスト、文書、非公開の原本や応募データはPagesの配信物に含めません。GitHub Actionsの設定では、集計・デモ操作・相対リンク・公開範囲を確認し、条件を満たした場合に`main`からGitHub Pagesへ配信します。

ローカル確認（Node.js 24、追加パッケージ不要）:

```sh
node --test projects/fx-trade-analytics/tests/analytics-core.test.js projects/remote-job-triage-demo/tests/demo.test.cjs scripts/pages.test.mjs
```

## 自社・個人開発の記録

[実装と検証の記録](https://yousukesakamoto007.github.io/yosuke-sakamoto-ai-portfolio/engineering/product-work/)に、匿名化した説明のみを掲載します。

| 制作物 | 整理時点の状態 | 主な内容 |
| --- | --- | --- |
| 八咫守（やたもり） | 個人開発・試作 | PCのセキュリティ監視、通信の異常検知、端末内AIの解説、Defenderの処理結果の照合、重大時の警告と対処手順 |
| YouTube動画の制作・公開予約 | 制作・投稿に使用中 | Python・Pillow・FFmpegで音声、字幕、図解を映像化。本人の確認後、AIエージェントがStudioで投稿・予約し、予約状態と日時を再確認 |
| 学び場 | 利用・改善中 | 仲間との会話に使うチャット。引用返信、ピン留め、検索、ZIP添付、端末への履歴保存、PC復帰後の投稿取り込み |
| [動画書類デスク](https://yousukesakamoto007.github.io/yosuke-sakamoto-ai-portfolio/engineering/video-document-desk/) | 架空書類で検証 | 撮影した領収書の確認、取引先別の集計、送付用下書きの作成 |
| 記事公開の自動化 | 自社運用 | 保存検知、重複防止、公開、通知、履歴 |
| Job Radar | 本人利用・改善中 | Gmail読取専用接続、公開API、条件整理、更新状態管理 |
| MT5移植・EA | テスター検証中 | MQL5とPythonの別実装の比較、指標の設定保持 |
| 水鏡相場録 | 本人が利用・改善中 | MT4やMT5を起動せず、日付を選んですぐにドル円の仮想売買を開始。4画面での再生、損益集計、検証記録の保存・再開 |
| YouTube分析 | 実APIの読取・表示を確認 | OAuth、集計、欠測表示、ルールベース分析 |
| 写楽 | 本人が利用・改善中 | 撮影・録画、注釈の保存と再編集、撮影履歴からのドラッグ |
| 兆し | 本人用のWebアプリ | TypeScript・React・Next.jsで年運・月運を一覧化。節入りの境目を確認し、2027年の計算結果84件を資料と照合 |
| すみかマップ | 個人用Webアプリ | 登録した土地や家の地図表示と3件比較、メモを保ったCSV更新 |
| 買い物スコープ | 個人用Webアプリ | 商品の容量・送料を照合し、確認できた条件で総額を比較 |
| 世界時計ミニウィジェット | Windowsアプリ | 日本・ロンドン・ニューヨークの日付と時刻、夏時間切り替え |
| 天音帖（あまねちょう） | Windows実機で確認 | C#・WPF・Python・faster-whisper・WASAPI・ローカルLLMを使用。日本語の文字起こし、会議の話者分けと名前修正、決定事項と質問を分けた要約、Markdown保存、履歴検索 |

私的なブランド名、サービスURL、実際の会話、利用者データ、業務画面、原本コードは追加しません。実際のアプリを架空データで撮影した画面、描画プレビュー、構成図には、それぞれ作り方を添えています。利用状況と検証範囲は各制作物の詳細ページに記載しています。

## 公開用のサンプル素材

- 八咫守の3枚（`assets/yatamori-{sample,warning,action}.webp`）は、オフラインのデモで撮影した通信監視、赤い警告、対処履歴の画面です。アプリ名・通信先・数値と検出・隔離の記録は架空です。時刻は説明用に設定しました。本人が課題と確認方針を決め、AIエージェントが実装を支援しました。実機のログや監視機能は公開ページに含みません。

- `assets/youtube-workflow-demo.mp4` と `assets/youtube-workflow-poster.webp` は、公開用にPython・Pillow・FFmpegで作成した約7秒の無音動画と先頭画像です。架空の受付フローを使い、字幕と図の切り替わりを示します。

- `assets/chat-sample.jpg`: 現行の「学び場」を独立した架空データで起動し、Chromeで撮影しました。3つの部屋、制作ノートでの引用返信、ピン留め、端末への保存状態が見られます。表示名と会話は公開用の見本です。詳細ページにはZIP添付の架空の表示例も掲載しています。
- `assets/capture-sample.png`: 現行のWindowsアプリの描画処理で、合成画像に連続矢印と編集ハンドルを表示したプレビュー。背景と注釈は公開用サンプルです。

- `assets/mizukagami-sample.jpg`: 水鏡相場録の独立した合成デモをChromeで確認した画面。2026年12月11日に現行の4画面を撮影しました。1分足・5分足には移動平均線、30分足にはRSI、4時間足にはボリンジャーバンドを表示しています。画面の資産や価格は実際の取引・運用成績ではありません。

- `assets/amanecho-live.webp` と `assets/amanecho-history.webp` は、天音帖の合成音声を使った公開用サンプルです。会議モードの録音画面と、質問と決定事項を分けた要約と話者名・時刻付きの全文を保存した架空の会議メモを撮影しました。

実際の会話・利用者情報・私的ブランド名・私的サービスURLを含まないことを目視確認して掲載します。画像は元の画面を基にしたサンプルであり、利用実績や認証・安全性の証明とは区別します。応募書類はこのリポジトリに保存しません。

## Public demos

### 1. Relay | 業務依頼管理

Webサイト、データ、業務運用に関する依頼を作成し、状態と変更履歴を追うデモです。固定の架空サンプルは閲覧専用で、ChatGPTにログインすると本人の依頼を保存・更新できます。

本人別のデータ境界、再送時の重複作成防止、バージョン照合による同時更新制御、D1トリガーによる変更履歴を扱います。複数人の共有チームやロール管理機能、侵入テスト・第三者診断を提供するものではありません。原本コードは非公開です。

[Relayを開く](https://sakamoto-relay-ops.sukekyu82.chatgpt.site/)

[Relayの設計・検証ページ](https://sakamoto-relay-ops.sukekyu82.chatgpt.site/engineering) · [公開ケーススタディ](https://yousukesakamoto007.github.io/yosuke-sakamoto-ai-portfolio/engineering/relay/)

主な観点: backend、QA設計、本人別データ境界、状態遷移

### 2. 余白カフェ予約デモ

架空のカフェを題材に、空席の閲覧から予約・予約内容の確認・取消までの画面とデータの流れを示すデモです。空席などの公開画面はログインなしで閲覧でき、予約の保存、本人の予約一覧、取消にはChatGPTへのログインが必要です。重複予約を防ぐデータベース制約を設けています。

React 19、TypeScript、Vinext（Next.js App Router互換）、Cloudflare D1、Drizzle ORMを使用しています。実店舗の運営実績や実在店舗の予約サービスではありません。詳しい設計概要は[余白カフェ予約デモの説明](docs/yohaku-cafe-showcase.md)を参照してください。

主な観点: 予約画面、フロントエンド、データベース設計、予約データ整合性

### 3. FX Trade Analytics

取引履歴CSVから、総損益、勝率、最大ドローダウン、PF、月次・通貨ペア別成績を算出します。累計・年別・月別の期間分析に加え、取引ごとのエントリー、TP、LC、実決済位置、決済理由をワンクリックで振り返れます。

主な観点: データ分析、リスク管理、CSV設計、可視化

### 4. フルリモート求人 日次トリアージ

公開デモでは、求人情報を確認し、条件に沿って整理する画面を紹介しています。外部サービスからの自動収集や応募の実送信が実装済みであることを示すデモではありません。公開版に実在求人、個人情報、ログイン情報は含めていません。

主な観点: 業務整理、条件判定、状態管理

### 参考作品: 京丹波・自然農 野菜年間カレンダー

京丹波の地域条件と自然農の実践知を、月、野菜、作業内容から確認できる形に整理しました。月齢と伝統的な月相農事暦も表示しますが、効果未確立であることを明記し、作物別適期、地温、水分、霜、天候を優先します。

[自然農カレンダーを見る](https://y-sakamoto-fx-analytics.sukekyu82.chatgpt.site/agri/)

## AI-Assisted Development

本人が課題を選び、要望を伝え、操作確認と改善判断を行っています。AIコーディングエージェントは設計、実装、検証を支援しています。公開デモと自社制作のケーススタディを分けています。自社業務や本人が実際に使っているものと、テスターで検証しているものの状態は、それぞれの説明に記載します。

## 制作物を更新するとき

新規アプリと改修したアプリは、制作元の既定ブランチ・動作を確かめた版・公開中の一覧、詳細、画像を照合します。画面が変わったら架空データで撮り直し、掲載漏れと旧版デモの説明も見直します。変更をテストしてGitHubの既定ブランチに保存し、Pages上で該当箇所を開いて確認します。

## Repository Policy

このリポジトリは採用・ポートフォリオ確認用です。FX分析・求人整理・自然農の公開用静的デモのコードを収録しています。Relayと余白カフェはデモと設計説明を掲載し、原本コードは非公開です。公開ケーススタディには設計説明と匿名化した検証結果のみを掲載します。次の情報は含めていません。

- 実在求人の転載データ
- 履歴書原本、非公開の応募プロフィール、住所・私的連絡先（公開著者名と公開経歴要約を除く）
- ログイン状態、Cookie、認証情報
- 実取引データや口座情報
- ローカル実運用のキャッシュ・履歴ファイル
- 非公開コードや認証用の秘密情報

## Run Locally

リポジトリに公開している静的デモは、各プロジェクトの `index.html` をブラウザで開くと確認できます。FX集計ロジックのテストは次のコマンドで実行します。

```bash
cd projects/fx-trade-analytics
node --test tests/analytics-core.test.js
```

## Author

坂本 陽介

