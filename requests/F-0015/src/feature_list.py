"""Writes result/feature-list.md from sources.json: every claim with its quote, page and fetch time. Run from requests/F-0015."""
import json
SKIP = {"buy-seller"}  # counsel condition 1: the pack names no seller until Dinis chooses (the quotes stay in sources.json)
SECURITY = {"t-encrypt", "t-key", "t-ciphertext", "t-gcm", "t-ttl", "t-ip", "t-analytics", "a-identity", "a-a2a", "v-scoped"}
d = json.load(open("sources.json")); G = {"buy": "What you can buy today", "transfers": "File transfers", "vaults": "Vaults", "agents": "Agents",
     "deploy": "Deployment and open source", "tools": "Browser tools", "versions": "Versions seen"}
o = ["# SG/Send today: the feature list, with sources", "",
     "Every line is in the live page's own words, fetched 5 Dec 2026 between 11:24Z and 11:27Z (UTC) with headless Chromium. "
     "State is as the page says it: available, beta, coming soon, or stated (a description, not a feature you can try). "
     "Nothing here is invented; what no live page states is under **Unknown**. Made by AI agents for review; not yet signed off.", "",
     "Today's baseline is production: send.sgraph.ai v0.28.0 (cl-8.decisions, 2e15d44). dev.send.sgraph.ai v0.33.50 is listed apart as not yet live. "
     "Security claims are the site's own words, shown only as quotes, and await the Send cell's fact check; the known limits below come first.", "",
     "## Known limits (from the Send cell, cl-8.send.conductor gen 4, 5 Dec 2026)", "",
     "- The server can see the size of what is uploaded (no padding). So the site's lines \"No metadata that reveals what was shared\" and \"The server cannot distinguish a PDF from a spreadsheet\" (security page) are not used in this pack.",
     "- On the Send cell's send.sgit.ai client (v0.1.4) the link and delete secret are kept in the browser's localStorage, and its v0.4.0 recipient page spends a view on page load (a link previewer can use up a one-view link). These are about send.sgit.ai, not checked here on send.sgraph.ai.",
     "- Secret and password sharing is a candidate in the Send cell's spec, not a live feature (a \"Secret\" tab was seen in the production app; it is not shown or offered here).",
     "- Secrets sharing, PKI everywhere, Google sign-in, replacing API keys: plans, not built.", ""]
for g, title in G.items():
    o += [f"## {title}", "", "| Feature | State | The page's words | Source |", "|---|---|---|---|"]
    for c in d["claims"]:
        if c["group"] != g or c["id"] in SKIP: continue
        q = " / ".join(f'"{s["quote"]}"' for s in c["sources"]).replace("|", "\\|")
        src = ", ".join(sorted({s["url"].replace("https://", "") for s in c["sources"]}))
        st = c["state"] + (" (security claim: awaiting the Send cell's check)" if c["id"] in SECURITY else "")
        o.append(f'| {c["claim"]} | {st} | {q} | {src} |')
    o.append("")
o += ["## Unknown (not stated on any live page)", ""] + [f"- {u}" for u in d["unknown"]] + [""]
o += ["## Seen in the product, not on a public page", "", "From the real flows on 5 Dec 2026 (flows/, screenshots in flows/*/shots/): the transfer on production send.sgraph.ai v0.28.0; the vault on dev.vault.sgraph.ai, the vault app sgraph.ai's own \"Open a Vault\" button links to; sgit-ai 0.27.0, whose default server is dev.send.sgraph.ai.", "",
      "- The send app, once a token is entered, says \"Maximum upload: 10.0 GB\" and shows a five-step flow: Upload, Options, Confirm, Encrypt & Upload, Done.",
      "- Three ways for the recipient: File viewer mode, Gallery mode, Download mode; three ways to share: Simple token, Combined link, Link + key separate.",
      "- A \"friendly key\" of two words and four digits (\"320 words × 320 words × 10,000 ≈ 1 billion combinations\", the app's words); a full link, a QR code, and an Email Link button.",
      "- The token panel shows how many uses the access token has left (the number is not published here).",
      "- The recipient page decrypted the test file in under a second (\"Decrypted in 0.68s\" on production) with Save, Copy link, email and print buttons.",
      "- The vault app shows Files, SGit (History, Refs, Tree, Branches, Status, Repair) and Settings, an AI Chat panel and \"Open as App\"; each commit is marked \"verified\".",
      "- sgit-ai 0.27.0 has no `send` or `share` command, though the site's examples show `sgit send` and `sgit share`; vault keys are `passphrase:vault_id`, and `sgit vault info` gives a read key for read-only access.",
      "- The send app is v0.28.0 on send.sgraph.ai (today) and v0.33.50 on dev.send.sgraph.ai (not yet live). Both showed the same five steps here.", ""]
open("result/feature-list.md", "w").write("\n".join(o)); print(len(d["claims"]), "claims written")
