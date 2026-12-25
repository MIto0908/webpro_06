# レポート提出物

Webプログラミング情工（2026年度後期）のレポートとして開発した3つのWebアプリケーション．

## システム一覧

| No. | システム名 | リソース名 | 特徴 |
| --- | --- | --- | --- |
| 1 | 近鉄奈良線システム | `/kintetsu` | 基本のCRUDのみ |
| 2 | ゲームコレクション管理システム | `/game` | 状態による絞り込み |
| 3 | 睡眠記録システム | `/sleep` | 平均睡眠時間・平均就寝時刻の計算 |

## 仕様書

| 対象読者 | ファイル |
| --- | --- |
| 利用者向け | [docs/user.md](docs/user.md) |
| 管理者向け | [docs/admin.md](docs/admin.md) |
| 開発者向け（近鉄奈良線） | [docs/dev_kintetsu.md](docs/dev_kintetsu.md) |
| 開発者向け（ゲームコレクション） | [docs/dev_game.md](docs/dev_game.md) |
| 開発者向け（睡眠記録） | [docs/dev_sleep.md](docs/dev_sleep.md) |

## 起動方法

```
cd report
node app.js
```

ブラウザで `http://localhost:8080/kintetsu` を開く．

詳しい手順は [docs/admin.md](docs/admin.md) を参照．

## ディレクトリ構成

```
report/
├── README.md        このファイル
├── app.js           プログラム本体
├── views/           EJSテンプレート
├── public/          静的ファイル（HTML・CSS・画像）
└── docs/            仕様書
    └── images/      スクリーンショット
```
