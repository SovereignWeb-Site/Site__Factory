"""Writes result/feature-list.md from sources.json: every claim with its quote, page and fetch time. Run from requests/F-0015."""
import json
SKIP = {"buy-seller", "t-ip"}  # t-ip: disputed by the Send cell (finding S-F11), listed apart below  # counsel condition 1: the pack names no seller until Dinis chooses (the quotes stay in sources.json)
import re
PRICE = re.compile(r"[£$]\s?\d")
CHECKOUT = "the Starter Pack checkout (sources.json, page id stripe)"
CLAIM = {"buy-starter": "Starter Pack: a one-time credit pack, marked 'Available today' (its price is on the live pages and in sources.json; not stated here until Dinis answers)",
         "buy-starter-terms": "At checkout the Starter Pack is 500 encrypted file transfers, credits valid for 3 months"}
SECURITY = {"t-encrypt", "t-key", "t-ciphertext", "t-gcm", "t-ttl", "t-ip", "t-analytics", "a-identity", "a-a2a", "v-scoped"}
d = json.load(open("sources.json")); G = {"buy": "What you can buy today", "transfers": "File transfers", "vaults": "Vaults", "agents": "Agents",
     "deploy": "Deployment and open source", "tools": "Browser tools", "versions": "Versions seen"}
o = ["# SG/Send today: the feature list, with sources", "",
     "Every line is in the live page's own words, fetched 5 Dec 2026 between 11:24Z and 11:27Z (UTC) with headless Chromium. "
     "State is as the page says it: available, beta, coming soon, or stated (a description, not a feature you can try). "
     "Nothing here is invented; what no live page states is under **Unknown**. Made by AI agents for review; not yet signed off.", "",
     "Today's baseline is production: send.sgraph.ai v0.28.0 (cl-8.decisions, 2e15d44). dev.send.sgraph.ai v0.33.50 is listed apart as not yet live. "
     "Security claims are the site's own words, shown only as quotes, checked by the Send cell (11:28Z): its known limits come first, and one disputed claim is listed apart.", "",
     "## Known limits (from the Send cell, cl-8.send.conductor gen 4, 5 Dec 2026, from reading the code)", "",
     "- An access token is accepted in a `?access_token=` query, which lands in edge logs (an incident on 19 Feb leaked tokens in share links).",
     "- Tokens and link secrets are kept in the browser's localStorage in plain text.",
     "- A view is spent when the v0.4.0 open page loads (link previewers can use up a one-view link), and spending a view is not atomic.",
     "- The server can see the size of what is uploaded (no padding). So the site's lines \"No metadata that reveals what was shared\" and \"The server cannot distinguish a PDF from a spreadsheet\" (security page) are not used in this pack.",
     "- On the Send cell's send.sgit.ai client (v0.1.4) the link and delete secret are kept in the browser's localStorage, and its v0.4.0 recipient page spends a view on page load (a link previewer can use up a one-view link). These are about send.sgit.ai, not checked here on send.sgraph.ai.",
     "- Secret sharing is live on send.sgraph.ai (the \"Secret\" tab beside \"File\", seen in production v0.28.0 on 5 Dec; not exercised here). The Send cell read its v0.4.0 recipient page (not v0.28.0 itself): it spends the view when the page loads, so a link previewer can use up a one-view secret. The Send cell's new secret sharing for send.sgit.ai (spec v0.2, client v0.1.2) is not live.",
     "- Secrets sharing, PKI everywhere, Google sign-in, replacing API keys, the API refactor: plans, not built. Region eu-west-2 is for planned Lambdas, not the live service.", "",
     "## A site claim the Send cell disputes (left out of the pack)", "",
     "- \"IP addresses are hashed with SHA-256 and a daily rotating salt\" (security page): the Send cell's security review (finding S-F11) found the downloader IP hashes unsalted in the transfer code at SGraph-AI__App__Send 522192c. Either the live server differs or the page overstates it; not repeated until checked.", "",
     "## Exists, from the Send cell (not on a public page; their reading of the code)", "",
     "- Per transfer: a download cap (0 = unlimited), the payload deleted after the last allowed view, delete by the sender with a delete secret, and a public info call (status, downloads remaining, expiry) that does not count a view.",
     "- Uploading needs an access token (create, upload and complete); receiving needs no account. That is how credits meet the API today. (The How it works page says \"No auth required for public transfers\"; the Send cell's reading differs.)",
     "- The client API path the Send cell tested makes a random key and puts it in the link fragment; the passphrase (PBKDF2) wording is the site's.",
     "- send.sgit.ai (static site v0.1.4) on client api.send.sgit.ai v0.1.1: friendly tokens, expiry and download caps, vault create, open, commit and read-only share, keyring, revoke, server choice. Proposed, not shipped: folders, text and secret transfers, transfers over 4 MB.",
     "- Admin side: a public key registry with a transparency log, and per-user access tokens made by an admin (usage limit 50 by default).",
     "- sgit pki (sgit-ai 0.27.0): RSA-OAEP-4096 encryption, ECDSA P-256 signing, AES-256-GCM hybrid envelope.", ""]
for g, title in G.items():
    o += [f"## {title}", "", "| Feature | State | The page's words | Source |", "|---|---|---|---|"]
    for c in d["claims"]:
        if c["group"] != g or c["id"] in SKIP: continue
        qs = [x for x in c["sources"] if not PRICE.search(x["quote"])]   # prices stay in sources.json until Dinis answers
        q = " / ".join(f'"{x["quote"]}"' for x in qs).replace("|", "\\|")
        src = ", ".join(sorted({CHECKOUT if "buy.stripe.com" in x["url"] else x["url"].replace("https://", "") for x in qs}))
        claim = CLAIM.get(c["id"], c["claim"])
        st = c["state"] + (" (security claim: the site's words; see the Send cell's notes below)" if c["id"] in SECURITY else "")
        o.append(f'| {claim} | {st} | {q} | {src} |')
    if g == "buy":
        o.append('| Seller: The Cyber Boardroom Ltd, as the checkout states it; confirmed by Dinis as the legal entity (signed record Site__Agent__Decisions 771a296) | stated | "Powered by SG/Send from The Cyber Boardroom Ltd." | the Starter Pack checkout (sources.json, page id stripe) |')
    o.append("")
o += ["## Unknown (not stated on any live page)", ""] + [f"- {u}" for u in d["unknown"]] + [""]
o += ["## Seen in the product, not on a public page", "", "From the real flows on 5 Dec 2026 (flows/, screenshots in flows/*/shots/): the transfer on production send.sgraph.ai v0.28.0; the vault on dev.vault.sgraph.ai, the vault app sgraph.ai's own \"Open a Vault\" button links to; sgit-ai 0.27.0, whose default server is dev.send.sgraph.ai.", "",
      "- The send app, once a token is entered, says \"Maximum upload: 10.0 GB\" and shows a five-step flow: Upload, Options, Confirm, Encrypt & Upload, Done.",
      "- Three ways for the recipient: File viewer mode, Gallery mode, Download mode; three ways to share: Simple token, Combined link, Link + key separate.",
      "- A \"friendly key\" of two words and four digits (\"320 words × 320 words × 10,000 ≈ 1 billion combinations\", the app's words); a full link, a QR code, and an Email Link button.",
      "- The token panel shows how many uses the access token has left (the number is not published here).",
      "- The recipient page decrypted the test file in under a second (\"Decrypted in 0.68s\" on production) with Save, Copy link, email and print buttons.",
      "- The vault app shows Files, SGit (History, Refs, Tree, Branches, Status, Repair) and Settings, an AI Chat panel and \"Open as App\"; each commit is marked \"verified\".",
      "- sgit-ai 0.27.0 (its help, 5 Dec) has no `send` or `share` command, though the site's examples show `sgit send` and `sgit share`; whether the site is ahead of or behind the released CLI is unverified. Vault keys are `passphrase:vault_id`, and `sgit vault info` gives a read key for read-only access.",
      "- The send app is v0.28.0 on send.sgraph.ai (today) and v0.33.50 on dev.send.sgraph.ai (not yet live). Both showed the same five steps here.", ""]
open("result/feature-list.md", "w").write("\n".join(o)); print(len(d["claims"]), "claims written")
