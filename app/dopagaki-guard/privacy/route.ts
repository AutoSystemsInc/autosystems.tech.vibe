const policy = `<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ドパガキガード Android版 プライバシーポリシー | AutoSystems</title>
  <link rel="canonical" href="https://www.autosystems.tech/dopagaki-guard/privacy">
  <style>
    :root { color-scheme: light; }
    body { margin: 0; background: #f7f8fb; color: #172033; font-family: system-ui, sans-serif; line-height: 1.8; }
    main { box-sizing: border-box; max-width: 48rem; margin: 0 auto; padding: clamp(1.25rem, 5vw, 3.5rem); overflow-wrap: anywhere; }
    h1 { font-size: clamp(1.65rem, 5vw, 2.35rem); line-height: 1.35; margin: .2em 0 .65em; }
    h2 { font-size: 1.2rem; margin: 2em 0 .35em; }
    p { margin: 0 0 1em; }
    a { color: #174ea6; text-underline-offset: .18em; }
    .app { font-weight: 650; margin: 0; }
  </style>
</head>
<body>
  <main>
    <header>
      <p class="app">ドパガキガード Android版</p>
      <h1>プライバシーポリシー</h1>
      <p>オートシステムズ株式会社は、ドパガキガード Android版におけるデータの取り扱いを以下のとおり定めます。</p>
    </header>
    <section>
      <h2>アクセスする情報と利用目的</h2>
      <p>対象アプリを選べるよう、端末にインストールされている起動可能なアプリの名前や識別子を参照します。「使用状況へのアクセス」を許可した場合、Androidが記録したアプリの利用イベント（アプリの識別子、利用の開始・終了などの時刻等）を参照し、選択したアプリのその日の利用時間を端末内で集計します。</p>
      <p>上限到達の通知をオンにすると、本アプリを開いていない間も端末内で利用時間を定期的に確認し、通知が許可されていれば端末に通知します。アカウントの作成やログインは必要ありません。</p>
    </section>
    <section>
      <h2>端末外への送信・第三者提供</h2>
      <p>本アプリは、参照したアプリの一覧や利用履歴、利用時間、設定を当社のサーバーや第三者に送信しません。これらの情報を広告や外部のアクセス解析に使用しません。ポリシーや問い合わせページを開くときは、本アプリとは別にブラウザで当社サイトにアクセスします。</p>
    </section>
    <section>
      <h2>端末内の保管・削除</h2>
      <p>利用イベントは集計時に参照し、本アプリが利用履歴のコピーを保存することはありません。選択したアプリ、時間の上限、通知の設定や通知済みの日付は、端末内の本アプリ専用領域に保存します。設定を変更するか、Androidの設定で本アプリのデータを消去する、または本アプリをアンインストールするまで、設定は保持されます。</p>
      <p>参照を停止するには、Androidの設定から本アプリの「使用状況へのアクセス」をオフにしてください。本アプリのデータを消去しても、Android自体が管理する利用履歴は削除されません。</p>
    </section>
    <section>
      <h2>お問い合わせ</h2>
      <p>プライバシーに関するお問い合わせは、<a href="/contact">オートシステムズ株式会社のお問い合わせ窓口</a>へお寄せください。</p>
    </section>
  </main>
</body>
</html>
`

export const dynamic = 'force-static'

export function GET() {
  return new Response(policy, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  })
}
