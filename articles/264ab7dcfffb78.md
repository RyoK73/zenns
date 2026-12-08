---
title: "基本情報技術者試験｜略称・頭文字まとめ"
emoji: "🐙"
type: "tech"
topics: ["note"]
published: false
---

> ルール：
>
> - 正式名称は「単語ごとに縦並び（<br>）」で統一
> - 正式名称の各単語の頭文字を太字（例：**C**entral<br>**P**rocessing<br>**U**nit）
> - 同じ略称が別の意味を持つ場合は分けて掲載（例：MAC）
> - 既出の被りは統合して1箇所に集約

---

## 🧱 ハードウェア（処理装置・周辺）

| 略称 | 正式名称                                       | 意味                                                  |
| ---- | ---------------------------------------------- | ----------------------------------------------------- |
| CPU  | **C**entral<br>**P**rocessing<br>**U**nit      | 演算や制御を行う中心的な処理装置                      |
| GPU  | **G**raphics<br>**P**rocessing<br>**U**nit     | 画像処理に特化した演算装置                            |
| NIC  | **N**etwork<br>**I**nterface<br>**C**ard       | ネットワーク接続のためのインタフェース（カード/機能） |
| UPS  | **U**ninterruptible<br>**P**ower<br>**S**upply | 停電時も電力供給を継続する装置                        |

---

## 💾 メモリ・記憶装置

| 略称 | 正式名称                               | 意味                               |
| ---- | -------------------------------------- | ---------------------------------- |
| RAM  | **R**andom<br>**A**ccess<br>**M**emory | 一時記憶。電源OFFで消える          |
| ROM  | **R**ead<br>**O**nly<br>**M**emory     | 原則書き換え不可。初期化情報など   |
| HDD  | **H**ard<br>**D**isk<br>**D**rive      | 長期保存向けの記憶装置             |
| SSD  | **S**olid<br>**S**tate<br>**D**rive    | フラッシュメモリ型で高速な記憶装置 |

---

## 🧠 OS・CPU・メモリ管理

### CPUスケジューリング

| 略称 | 正式名称                                         | 意味                   |
| ---- | ------------------------------------------------ | ---------------------- |
| FCFS | **F**irst<br>**C**ome<br>**F**irst<br>**S**erved | 到着順にCPU割当        |
| SJF  | **S**hortest<br>**J**ob<br>**F**irst             | 処理時間が短い順に実行 |
| RR   | **R**ound<br>**R**obin                           | 一定時間ごとに切り替え |

### プロセス・ハード連携

| 略称 | 正式名称                                       | 意味                           |
| ---- | ---------------------------------------------- | ------------------------------ |
| PCB  | **P**rocess<br>**C**ontrol<br>**B**lock        | プロセス管理情報               |
| DMA  | **D**irect<br>**M**emory<br>**A**ccess         | CPUを介さずI/O転送             |
| MMU  | **M**emory<br>**M**anagement<br>**U**nit       | 仮想→物理アドレス変換          |
| TLB  | **T**ranslation<br>**L**ookaside<br>**B**uffer | アドレス変換の高速化キャッシュ |

### ページ置換アルゴリズム

| 略称  | 正式名称                                    | 意味                                             |
| ----- | ------------------------------------------- | ------------------------------------------------ |
| FIFO  | **F**irst<br>**I**n<br>**F**irst<br>**O**ut | 一番古く入ったページを追い出す                   |
| LRU   | **L**east<br>**R**ecently<br>**U**sed       | 一番長く使われていないページを追い出す           |
| LFU   | **L**east<br>**F**requently<br>**U**sed     | 使用回数が最も少ないページを追い出す             |
| MRU   | **M**ost<br>**R**ecently<br>**U**sed        | 直近で使われたページを追い出す                   |
| OPT   | **O**ptimal                                 | 今後最も使われないページを追い出す（理論上最強） |
| NRU   | **N**ot<br>**R**ecently<br>**U**sed         | 最近使われていないページを優先して追い出す       |
| CLOCK | **C**lock<br>**A**lgorithm                  | LRUを簡略化した実用アルゴリズム                  |

---

## 🌐 ネットワーク（範囲・構成）

| 略称 | 正式名称                                   | 意味                                   |
| ---- | ------------------------------------------ | -------------------------------------- |
| LAN  | **L**ocal<br>**A**rea<br>**N**etwork       | 限定範囲のネットワーク                 |
| WAN  | **W**ide<br>**A**rea<br>**N**etwork        | 広域ネットワーク（LAN同士の接続など）  |
| SAN  | **S**torage<br>**A**rea<br>**N**etwork     | サーバと外部記憶装置を結ぶ高速な専用NW |
| NAS  | **N**etwork<br>**A**ttached<br>**S**torage | ネットワーク経由で使う共有ストレージ   |

---

## 🌐 基本プロトコル（土台・制御・名前解決・時刻・経路）

| 略称 | 正式名称                                                     | 意味                               |
| ---- | ------------------------------------------------------------ | ---------------------------------- |
| IP   | **I**nternet<br>**P**rotocol                                 | 宛先指定して配送する               |
| ICMP | **I**nternet<br>**C**ontrol<br>**M**essage<br>**P**rotocol   | エラー通知・疎通確認               |
| TCP  | **T**ransmission<br>**C**ontrol<br>**P**rotocol              | 信頼性重視。順序保証・再送あり     |
| UDP  | **U**ser<br>**D**atagram<br>**P**rotocol                     | 高速重視。再送なし                 |
| ARP  | **A**ddress<br>**R**esolution<br>**P**rotocol                | IPアドレスからMACアドレスを求める  |
| RARP | **R**everse<br>**A**ddress<br>**R**esolution<br>**P**rotocol | MACアドレスからIPアドレスを求める  |
| DHCP | **D**ynamic<br>**H**ost<br>**C**onfiguration<br>**P**rotocol | IPアドレスを自動割当               |
| DNS  | **D**omain<br>**N**ame<br>**S**ystem                         | ドメイン名をIPアドレスに変換       |
| NTP  | **N**etwork<br>**T**ime<br>**P**rotocol                      | 時刻同期を行う                     |
| RIP  | **R**outing<br>**I**nformation<br>**P**rotocol               | ルーティング（経路制御）プロトコル |
| NAT  | **N**etwork<br>**A**ddress<br>**T**ranslation                | 私用IPとグローバルIPの変換         |
| NAPT | **N**etwork<br>**A**ddress<br>**P**ort<br>**T**ranslation    | IP＋ポート番号で変換               |

---

## 📡 通信・転送・メール・監視

| 略称  | 正式名称                                                    | 意味                                |
| ----- | ----------------------------------------------------------- | ----------------------------------- |
| FTP   | **F**ile<br>**T**ransfer<br>**P**rotocol                    | ファイル転送                        |
| TFTP  | **T**rivial<br>**F**ile<br>**T**ransfer<br>**P**rotocol     | 簡易ファイル転送（UDP）             |
| SMTP  | **S**imple<br>**M**ail<br>**T**ransfer<br>**P**rotocol      | メール送信                          |
| POP3  | **P**ost<br>**O**ffice<br>**P**rotocol<br>**V**ersion 3     | メール受信（ダウンロード型）        |
| IMAP4 | **I**nternet<br>**M**essage<br>**A**ccess<br>**P**rotocol   | メール受信（サーバ管理型）          |
| POP   | **P**ost<br>**O**ffice<br>**P**rotocol                      | メール受信プロトコル（一般名）      |
| SNMP  | **S**imple<br>**N**etwork<br>**M**anagement<br>**P**rotocol | ネットワーク監視・管理              |
| SMB   | **S**erver<br>**M**essage<br>**B**lock                      | Windows系でのファイル共有プロトコル |
| NFS   | **N**etwork<br>**F**ile<br>**S**ystem                       | UNIX系でのファイル共有プロトコル    |

---

## 🌍 Web・識別子

| 略称  | 正式名称                                                    | 意味                                       |
| ----- | ----------------------------------------------------------- | ------------------------------------------ |
| WWW   | **W**orld<br>**W**ide<br>**W**eb                            | インターネット上のハイパーテキストシステム |
| URL   | **U**niform<br>**R**esource<br>**L**ocator                  | Web資源の所在を示すアドレス                |
| URI   | **U**niform<br>**R**esource<br>**I**dentifier               | リソース識別子（URLを含む）                |
| HTTP  | **H**yperText<br>**T**ransfer<br>**P**rotocol               | Web通信の基本                              |
| HTTPS | **H**yperText<br>**T**ransfer<br>**P**rotocol<br>**S**ecure | 暗号化されたHTTP                           |
| HTML  | **H**yperText<br>**M**arkup<br>**L**anguage                 | Webページ記述言語                          |
| CSS   | **C**ascading<br>**S**tyle<br>**S**heets                    | Webの見た目を指定する言語                  |

---

## 🔐 セキュリティ（暗号・認証・運用・防御・脅威）

### 暗号化・安全な接続

| 略称  | 正式名称                                     | 意味                               |
| ----- | -------------------------------------------- | ---------------------------------- |
| SSL   | **S**ecure<br>**S**ockets<br>**L**ayer       | 暗号化プロトコル（TLSの前身）      |
| TLS   | **T**ransport<br>**L**ayer<br>**S**ecurity   | 通信の暗号化と認証（現行）         |
| IPsec | **I**nternet<br>**P**rotocol<br>**S**ecurity | IPレベルで暗号化                   |
| VPN   | **V**irtual<br>**P**rivate<br>**N**etwork    | インターネット上に仮想専用NWを構築 |
| SSH   | **S**ecure<br>**S**hell                      | 安全な遠隔操作（リモートログイン） |
| PKI   | **P**ublic<br>**K**ey<br>**I**nfrastructure  | 公開鍵基盤                         |

### 認証・アクセス制御

| 略称      | 正式名称                                           | 意味                          |
| --------- | -------------------------------------------------- | ----------------------------- |
| OTP       | **O**ne<br>**T**ime<br>**P**assword                | 使い捨てパスワード            |
| MFA       | **M**ulti<br>**F**actor<br>**A**uthentication      | 多要素認証                    |
| ACL       | **A**ccess<br>**C**ontrol<br>**L**ist              | 許可/禁止のアクセス制御リスト |
| DAC       | **D**iscretionary<br>**A**ccess<br>**C**ontrol     | 任意アクセス制御              |
| MAC(制御) | **M**andatory<br>**A**ccess<br>**C**ontrol         | 強制アクセス制御              |
| RBAC      | **R**ole<br>**B**ased<br>**A**ccess<br>**C**ontrol | 役割ベース制御                |

### 監視・防御・運用

| 略称 | 正式名称                                                        | 意味                                   |
| ---- | --------------------------------------------------------------- | -------------------------------------- |
| IDS  | **I**ntrusion<br>**D**etection<br>**S**ystem                    | 不正侵入を検知する                     |
| IPS  | **I**ntrusion<br>**P**revention<br>**S**ystem                   | 不正侵入を検知し遮断する               |
| WAF  | **W**eb<br>**A**pplication<br>**F**irewall                      | Webアプリへの攻撃を防ぐ装置            |
| SOC  | **S**ecurity<br>**O**peration<br>**C**enter                     | セキュリティ監視・分析の専門部署       |
| DMZ  | **D**eMilitarized<br>**Z**one                                   | 内部NWから隔離した中間ネットワーク領域 |
| ISMS | **I**nformation<br>**S**ecurity<br>**M**anagement<br>**S**ystem | 情報セキュリティ管理の仕組み           |

### セキュリティ基本・攻撃

| 略称 | 正式名称                                                 | 意味                             |
| ---- | -------------------------------------------------------- | -------------------------------- |
| CIA  | **C**onfidentiality<br>**I**ntegrity<br>**A**vailability | 情報セキュリティ3要素            |
| XSS  | **C**ross<br>**S**ite<br>**S**cripting                   | 悪意あるスクリプトを埋め込む攻撃 |

### アドレス（※同名注意）

| 略称          | 正式名称                               | 意味                                  |
| ------------- | -------------------------------------- | ------------------------------------- |
| MAC(アドレス) | **M**edia<br>**A**ccess<br>**C**ontrol | 機器識別に使うMACアドレス（L2識別子） |

---

## 🧩 ソフトウェア工学・開発・設計

| 略称 | 正式名称                                            | 意味                               |
| ---- | --------------------------------------------------- | ---------------------------------- |
| UML  | **U**nified<br>**M**odeling<br>**L**anguage         | 設計のモデリング言語               |
| MVC  | **M**odel<br>**V**iew<br>**C**ontroller             | アプリ構造モデル                   |
| API  | **A**pplication<br>**P**rogramming<br>**I**nterface | 機能の呼び出し口（連携仕様）       |
| SDK  | **S**oftware<br>**D**evelopment<br>**K**it          | 開発ツール/ライブラリ一式          |
| OSS  | **O**pen<br>**S**ource<br>**S**oftware              | ソース公開で利用可能なソフト       |
| RAD  | **R**apid<br>**A**pplication<br>**D**evelopment     | 試作を重ねて短期開発する手法       |
| DFD  | **D**ata<br>**F**low<br>**D**iagram                 | データの流れを図で表す             |
| WBS  | **W**ork<br>**B**reakdown<br>**S**tructure          | 作業を階層分解した構成図           |
| OCR  | **O**ptical<br>**C**haracter<br>**R**ecognition     | 文字を読み取ってデータ化           |
| OMR  | **O**ptical<br>**M**ark<br>**R**eader               | マークシートの塗りつぶしを読み取る |

---

## 💾 データベース

| 略称 | 正式名称                                                            | 意味                       |
| ---- | ------------------------------------------------------------------- | -------------------------- |
| DBMS | **D**ataBase<br>**M**anagement<br>**S**ystem                        | データベース管理システム   |
| RDB  | **R**elational<br>**D**ataBase                                      | 関係データベース（表形式） |
| SQL  | **S**tructured<br>**Q**uery<br>**L**anguage                         | DB操作言語                 |
| ERD  | **E**ntity<br>**R**elationship<br>**D**iagram                       | データ構造図               |
| ACID | **A**tomicity<br>**C**onsistency<br>**I**solation<br>**D**urability | トランザクションの特性     |
| DDL  | **D**ata<br>**D**efinition<br>**L**anguage                          | 定義（CREATEなど）         |
| DML  | **D**ata<br>**M**anipulation<br>**L**anguage                        | 操作（SELECT/UPDATEなど）  |
| DCL  | **D**ata<br>**C**ontrol<br>**L**anguage                             | 権限管理                   |
| KVS  | **K**ey<br>**V**alue<br>**S**tore                                   | キーと値で管理するDB方式   |

---

## 🏗 システム構成・信頼性・性能

| 略称 | 正式名称                                                  | 意味                       |
| ---- | --------------------------------------------------------- | -------------------------- |
| SLA  | **S**ervice<br>**L**evel<br>**A**greement                 | サービス品質の合意         |
| SLM  | **S**ervice<br>**L**evel<br>**M**anagement                | サービス品質の管理プロセス |
| RAS  | **R**eliability<br>**A**vailability<br>**S**erviceability | 信頼性設計の指標           |
| MTBF | **M**ean<br>**T**ime<br>**B**etween<br>**F**ailures       | 平均故障間隔               |
| MTTR | **M**ean<br>**T**ime<br>**T**o<br>**R**epair              | 平均修復時間               |
| QoS  | **Q**uality<br>**o**f<br>**S**ervice                      | 通信品質制御               |

---

## 📊 マネジメント・戦略・調達

| 略称 | 正式名称                                                      | 意味                            |
| ---- | ------------------------------------------------------------- | ------------------------------- |
| SWOT | **S**trength<br>**W**eakness<br>**O**pportunity<br>**T**hreat | 企業分析手法                    |
| KPI  | **K**ey<br>**P**erformance<br>**I**ndicator                   | 主要業績評価指標                |
| ROI  | **R**eturn<br>**O**n<br>**I**nvestment                        | 投資利益率                      |
| BSC  | **B**alanced<br>**S**core<br>**C**ard                         | 経営評価手法                    |
| PPM  | **P**roduct<br>**P**ortfolio<br>**M**anagement                | 製品/事業を分類し資源配分に活用 |
| EVM  | **E**arned<br>**V**alue<br>**M**anagement                     | 進捗とコストを統合管理          |
| TCO  | **T**otal<br>**C**ost<br>**o**f<br>**O**wnership              | 導入〜廃棄までの総コスト        |
| RFI  | **R**equest<br>**F**or<br>**I**nformation                     | 情報提供依頼書                  |
| RFP  | **R**equest<br>**F**or<br>**P**roposal                        | 提案依頼書                      |
| CSF  | **C**ritical<br>**S**uccess<br>**F**actor                     | 成功要因                        |
| PDCA | **P**lan<br>**D**o<br>**C**heck<br>**A**ct                    | 継続的改善サイクル              |
| BCP  | **B**usiness<br>**C**ontinuity<br>**P**lan                    | 事業継続計画                    |
| BCM  | **B**usiness<br>**C**ontinuity<br>**M**anagement              | 事業継続を管理する仕組み        |

---

## 🏢 経営・業務（全社/顧客/営業/供給/取引/生産）

| 略称 | 正式名称                                            | 意味                                 |
| ---- | --------------------------------------------------- | ------------------------------------ |
| ERP  | **E**nterprise<br>**R**esource<br>**P**lanning      | 基幹業務を統合管理                   |
| EPM  | **E**nterprise<br>**P**erformance<br>**M**anagement | 経営目標の達成状況を管理・分析       |
| BPR  | **B**usiness<br>**P**rocess<br>**R**e-engineering   | 業務プロセスを根本から再設計         |
| CRM  | **C**ustomer<br>**R**elationship<br>**M**anagement  | 顧客関係を管理・強化                 |
| SFA  | **S**ales<br>**F**orce<br>**A**utomation            | 営業活動を支援・自動化               |
| SCM  | **S**upply<br>**C**hain<br>**M**anagement           | 供給連鎖全体の最適化                 |
| EDI  | **E**lectronic<br>**D**ata<br>**I**nterchange       | 企業間でデータを電子交換             |
| POS  | **P**oint<br>**O**f<br>**S**ales                    | 販売時点の情報を記録・管理           |
| EOS  | **E**lectronic<br>**O**rdering<br>**S**ystem        | 受発注をオンライン化                 |
| MRP  | **M**aterial<br>**R**equirements<br>**P**lanning    | 材料の量とタイミングを計算           |
| MRPⅡ | **M**anufacturing<br>**R**esource<br>**P**lanning   | 設備・人員も含めて管理               |
| CIM  | **C**omputer<br>**I**ntegrated<br>**M**anufacturing | 設計〜製造を統合管理                 |
| JIT  | **J**ust<br>**I**n<br>**T**ime                      | 必要なものを必要なときに（在庫削減） |
| CAD  | **C**omputer<br>**A**ided<br>**D**esign             | 設計をコンピュータで支援             |
| CAM  | **C**omputer<br>**A**ided<br>**M**anufacturing      | 製造をコンピュータで支援             |

---

## 🧑‍💻 UI・操作方式

| 略称 | 正式名称                                   | 意味                              |
| ---- | ------------------------------------------ | --------------------------------- |
| GUI  | **G**raphical<br>**U**ser<br>**I**nterface | 画面のボタンやアイコンで操作      |
| CLI  | **C**ommand<br>**L**ine<br>**I**nterface   | コマンド入力で操作                |
| CUI  | **C**haracter<br>**U**ser<br>**I**nterface | 文字ベースで操作（CLIに近い文脈） |

---

## 📄 ファイル形式・データ表現

| 略称 | 正式名称                                      | 意味                                     |
| ---- | --------------------------------------------- | ---------------------------------------- |
| CSV  | **C**omma<br>**S**eparated<br>**V**alues      | カンマ区切りのデータ形式                 |
| PDF  | **P**ortable<br>**D**ocument<br>**F**ormat    | 環境差を吸収して同じ見た目で表示         |
| BMP  | **B**it<br>**M**ap                            | 非圧縮でサイズが大きくなりやすい画像形式 |
| GIF  | **G**raphics<br>**I**nterchange<br>**F**ormat | 256色まで。軽量な画像形式                |
| PNG  | **P**ortable<br>**N**etwork<br>**G**raphics   | 可逆圧縮で劣化しにくい画像形式           |

---

## 🎧 信号・計測・単位

| 略称 | 正式名称                                | 意味                                         |
| ---- | --------------------------------------- | -------------------------------------------- |
| PCM  | **P**ulse<br>**C**ode<br>**M**odulation | 音声などのアナログ信号をディジタル化する方式 |
| BPS  | **B**its<br>**P**er<br>**S**econd       | 1秒あたりのビット転送量                      |
| DPI  | **D**ots<br>**P**er<br>**I**nch         | 解像度の指標（1インチあたりのドット数）      |
| CPS  | **C**haracters<br>**P**er<br>**S**econd | 1秒あたりの印字文字数（主にプリンタ性能）    |

---

## 🧾 役職・IT用語（周辺）

| 略称 | 正式名称                                                          | 意味                           |
| ---- | ----------------------------------------------------------------- | ------------------------------ |
| CEO  | **C**hief<br>**E**xecutive<br>**O**fficer                         | 最高経営責任者                 |
| CIO  | **C**hief<br>**I**nformation<br>**O**fficer                       | 最高情報責任者                 |
| ICT  | **I**nformation<br>**a**nd<br>**C**ommunication<br>**T**echnology | 情報技術＋通信技術の総称       |
| OEM  | **O**riginal<br>**E**quipment<br>**M**anufacturer                 | 他社ブランド製品を製造する形態 |
| RPA  | **R**obotic<br>**P**rocess<br>**A**utomation                      | 定型業務の自動化               |

---

## 🧩 OSI参照モデル

| 層    | 名称                 | 代表例          |
| ----- | -------------------- | --------------- |
| 第7層 | アプリケーション層   | HTTP, FTP, SMTP |
| 第6層 | プレゼンテーション層 | 暗号化, 圧縮    |
| 第5層 | セッション層         | セッション管理  |
| 第4層 | トランスポート層     | TCP, UDP        |
| 第3層 | ネットワーク層       | IP, ICMP        |
| 第2層 | データリンク層       | Ethernet        |
| 第1層 | 物理層               | ケーブル        |
