"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// トップページ
app.get("/", (req, res) => {
  res.render('index');
});

// 近鉄奈良線のうち，東大阪市内にある駅（布施駅〜石切駅）
// distance は布施駅からの営業キロ（km），passengers は1日乗降人員（人）
let station = [
  { id:1,  code:"A06", name:"布施駅",     change:"近鉄大阪線",     passengers:37538, distance:0.0 },
  { id:2,  code:"A07", name:"河内永和駅", change:"JRおおさか東線", passengers:12865, distance:0.8 },
  { id:3,  code:"A08", name:"河内小阪駅", change:"",               passengers:21266, distance:1.6 },
  { id:4,  code:"A09", name:"八戸ノ里駅", change:"",               passengers:25538, distance:2.4 },
  { id:5,  code:"A10", name:"若江岩田駅", change:"",               passengers:15298, distance:4.1 },
  { id:6,  code:"A11", name:"河内花園駅", change:"",               passengers:10803, distance:5.0 },
  { id:7,  code:"A12", name:"東花園駅",   change:"",               passengers:17688, distance:5.8 },
  { id:8,  code:"A13", name:"瓢箪山駅",   change:"",               passengers:18711, distance:7.0 },
  { id:9,  code:"A14", name:"枚岡駅",     change:"",               passengers:4421,  distance:8.3 },
  { id:10, code:"A15", name:"額田駅",     change:"",               passengers:2963,  distance:9.0 },
  { id:11, code:"A16", name:"石切駅",     change:"",               passengers:7684,  distance:10.1 },
];

// 一覧表示（Read）
app.get("/kintetsu", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('kintetsu', { data: station });
});

// 新規登録フォームの表示
// 「/xxx/:number」は任意の1語に一致するので，必ずその前に定義する
app.get("/kintetsu/create", (req, res) => {
  res.redirect("/public/kintetsu_new.html");
});

// 詳細表示（Read）
app.get("/kintetsu/:number", (req, res) => {
  let number = req.params.number;
  res.render('kintetsu_detail', { data: station[number], number: number });
});

// 編集画面の表示
app.get("/kintetsu/edit/:number", (req, res) => {
  let number = req.params.number;
  res.render('kintetsu_edit', { data: station[number], number: number });
});

// 更新（Update）
app.post("/kintetsu/update/:number", (req, res) => {
  let number = req.params.number;
  station[number].code = req.body.code;
  station[number].name = req.body.name;
  station[number].change = req.body.change;
  station[number].passengers = Number(req.body.passengers);
  station[number].distance = Number(req.body.distance);
  res.redirect("/kintetsu");
});

// 削除確認画面の表示
app.get("/kintetsu/delete/:number", (req, res) => {
  let number = req.params.number;
  res.render('kintetsu_delete', { data: station[number], number: number });
});

// 削除（Delete）
app.post("/kintetsu/delete/:number", (req, res) => {
  let number = req.params.number;
  station.splice(number, 1);
  res.redirect("/kintetsu");
});

// 新規登録（Create）
app.post("/kintetsu", (req, res) => {
  // 新しいIDを決める（今あるIDの最大値 + 1）
  let maxId = 0;
  for( let row of station ) {
    if( row.id > maxId ) maxId = row.id;
  }
  station.push({
    id: maxId + 1,
    code: req.body.code,
    name: req.body.name,
    change: req.body.change,
    passengers: Number(req.body.passengers),
    distance: Number(req.body.distance)
  });
  res.redirect("/kintetsu");
});

// 持っているゲームの一覧
// status は「プレイ中」「クリア」「積みゲー」のどれか，rating は5点満点
let game = [
  { id:1, title:"Terraria",                 platform:"PC",     genre:"サンドボックス",       release:2011, status:"クリア",   rating:5 },
  { id:2, title:"雀魂",                     platform:"PC",     genre:"対戦麻雀",             release:2019, status:"プレイ中", rating:4 },
  { id:3, title:"ELDEN RING",               platform:"PS5",    genre:"アクションRPG",        release:2022, status:"プレイ中", rating:5 },
  { id:4, title:"ゼルダの伝説 ティアーズ オブ ザ キングダム", platform:"Switch", genre:"アクションアドベンチャー", release:2023, status:"クリア",   rating:5 },
  { id:5, title:"Minecraft",                platform:"PC",     genre:"サンドボックス",       release:2011, status:"クリア",   rating:4 },
  { id:6, title:"Hollow Knight",            platform:"PC",     genre:"メトロイドヴァニア",   release:2017, status:"積みゲー", rating:3 },
];

// 一覧表示（Read）．?status=クリア のように指定すると絞り込める
app.get("/game", (req, res) => {
  let status = req.query.status;

  // 絞り込むと行数が変わるので，もとの配列の何番目かを一緒に持たせる
  let list = [];
  for( let i = 0; i < game.length; i++ ) {
    if( status === undefined || game[i].status === status ) {
      list.push({ row: game[i], number: i });
    }
  }

  // 表示している分の集計
  let total = list.length;
  let clear = 0;
  let sum = 0;
  for( let item of list ) {
    if( item.row.status === "クリア" ) clear = clear + 1;
    sum = sum + item.row.rating;
  }
  let clearRate = 0;
  let average = 0;
  if( total > 0 ) {
    clearRate = Math.round( clear / total * 100 );
    average = Math.round( sum / total * 10 ) / 10;
  }

  res.render('game', { data: list, total: total, clearRate: clearRate, average: average });
});

// 新規登録フォームの表示
// 「/xxx/:number」は任意の1語に一致するので，必ずその前に定義する
app.get("/game/create", (req, res) => {
  res.redirect("/public/game_new.html");
});

// 詳細表示（Read）
app.get("/game/:number", (req, res) => {
  let number = req.params.number;
  res.render('game_detail', { data: game[number], number: number });
});

// 編集画面の表示
app.get("/game/edit/:number", (req, res) => {
  let number = req.params.number;
  res.render('game_edit', { data: game[number], number: number });
});

// 更新（Update）
app.post("/game/update/:number", (req, res) => {
  let number = req.params.number;
  game[number].title = req.body.title;
  game[number].platform = req.body.platform;
  game[number].genre = req.body.genre;
  game[number].release = Number(req.body.release);
  game[number].status = req.body.status;
  game[number].rating = Number(req.body.rating);
  res.redirect("/game");
});

// 削除確認画面の表示
app.get("/game/delete/:number", (req, res) => {
  let number = req.params.number;
  res.render('game_delete', { data: game[number], number: number });
});

// 削除（Delete）
app.post("/game/delete/:number", (req, res) => {
  let number = req.params.number;
  game.splice(number, 1);
  res.redirect("/game");
});

// 新規登録（Create）
app.post("/game", (req, res) => {
  // 新しいIDを決める（今あるIDの最大値 + 1）
  let maxId = 0;
  for( let row of game ) {
    if( row.id > maxId ) maxId = row.id;
  }
  game.push({
    id: maxId + 1,
    title: req.body.title,
    platform: req.body.platform,
    genre: req.body.genre,
    release: Number(req.body.release),
    status: req.body.status,
    rating: Number(req.body.rating)
  });
  res.redirect("/game");
});

// 雀魂の対局記録
// rule は「東風戦」か「半荘戦」，rank は1〜4位，score は最終持ち点
// yaku と point はその対局で一番良かった和了の役と点数
let mahjong = [
  { id:1, date:"2026-12-18", rule:"半荘戦", rank:1, score:42300, yaku:"リーチ・ツモ・ドラ3",         point:18000, memo:"親の跳満が入った" },
  { id:2, date:"2026-12-19", rule:"東風戦", rank:3, score:21500, yaku:"タンヤオ・ドラ1",             point:2000,  memo:"" },
  { id:3, date:"2026-12-20", rule:"半荘戦", rank:2, score:31800, yaku:"リーチ・ドラ2",               point:5200,  memo:"" },
  { id:4, date:"2026-12-21", rule:"東風戦", rank:4, score:8600,  yaku:"リーチのみ",                   point:1000,  memo:"放銃が多かった" },
  { id:5, date:"2026-12-22", rule:"半荘戦", rank:1, score:48700, yaku:"リーチ・一発・ツモ・裏ドラ2", point:8000,  memo:"" },
  { id:6, date:"2026-12-23", rule:"東風戦", rank:2, score:28400, yaku:"役牌・ドラ2",                 point:3900,  memo:"" },
  { id:7, date:"2026-12-24", rule:"半荘戦", rank:4, score:12900, yaku:"ピンフ・ツモ",                 point:1500,  memo:"ラス親で捲られた" },
  { id:8, date:"2026-12-25", rule:"半荘戦", rank:3, score:23100, yaku:"混一色・役牌",                 point:7700,  memo:"" },
];

// 一覧表示（Read）．?rule=半荘戦 のように指定すると絞り込める
app.get("/mahjong", (req, res) => {
  let rule = req.query.rule;

  // 絞り込むと行数が変わるので，もとの配列の何番目かを一緒に持たせる
  let list = [];
  for( let i = 0; i < mahjong.length; i++ ) {
    if( rule === undefined || mahjong[i].rule === rule ) {
      list.push({ row: mahjong[i], number: i });
    }
  }

  // 表示している分の成績を集計する
  let total = list.length;
  let rankSum = 0;   // 順位の合計
  let top = 0;       // 1位の回数
  let second = 0;    // 1位か2位の回数
  let maxPoint = 0;  // 一番大きかった和了の点数
  for( let item of list ) {
    rankSum = rankSum + item.row.rank;
    if( item.row.rank === 1 ) top = top + 1;
    if( item.row.rank <= 2 ) second = second + 1;
    if( item.row.point > maxPoint ) maxPoint = item.row.point;
  }
  let averageRank = 0;
  let topRate = 0;
  let secondRate = 0;
  if( total > 0 ) {
    averageRank = Math.round( rankSum / total * 100 ) / 100;
    topRate = Math.round( top / total * 100 );
    secondRate = Math.round( second / total * 100 );
  }

  res.render('mahjong', {
    data: list,
    total: total,
    averageRank: averageRank,
    topRate: topRate,
    secondRate: secondRate,
    maxPoint: maxPoint
  });
});

// 新規登録フォームの表示
// 「/xxx/:number」は任意の1語に一致するので，必ずその前に定義する
app.get("/mahjong/create", (req, res) => {
  res.redirect("/public/mahjong_new.html");
});

// 詳細表示（Read）
app.get("/mahjong/:number", (req, res) => {
  let number = req.params.number;
  res.render('mahjong_detail', { data: mahjong[number], number: number });
});

// 編集画面の表示
app.get("/mahjong/edit/:number", (req, res) => {
  let number = req.params.number;
  res.render('mahjong_edit', { data: mahjong[number], number: number });
});

// 更新（Update）
app.post("/mahjong/update/:number", (req, res) => {
  let number = req.params.number;
  mahjong[number].date = req.body.date;
  mahjong[number].rule = req.body.rule;
  mahjong[number].rank = Number(req.body.rank);
  mahjong[number].score = Number(req.body.score);
  mahjong[number].yaku = req.body.yaku;
  mahjong[number].point = Number(req.body.point);
  mahjong[number].memo = req.body.memo;
  res.redirect("/mahjong");
});

// 削除確認画面の表示
app.get("/mahjong/delete/:number", (req, res) => {
  let number = req.params.number;
  res.render('mahjong_delete', { data: mahjong[number], number: number });
});

// 削除（Delete）
app.post("/mahjong/delete/:number", (req, res) => {
  let number = req.params.number;
  mahjong.splice(number, 1);
  res.redirect("/mahjong");
});

// 新規登録（Create）
app.post("/mahjong", (req, res) => {
  // 新しいIDを決める（今あるIDの最大値 + 1）
  let maxId = 0;
  for( let row of mahjong ) {
    if( row.id > maxId ) maxId = row.id;
  }
  mahjong.push({
    id: maxId + 1,
    date: req.body.date,
    rule: req.body.rule,
    rank: Number(req.body.rank),
    score: Number(req.body.score),
    yaku: req.body.yaku,
    point: Number(req.body.point),
    memo: req.body.memo
  });
  res.redirect("/mahjong");
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));