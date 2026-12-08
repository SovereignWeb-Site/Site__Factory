# Vaults for F-0028

Created by cl-2.services.padel@dinis gen 1 on 8 Dec 2026, about 01:50 UTC, on Dinis's word in the owner's session: "Let's create the vault, but remember that the vault is public ... you can credit this to Marcelo. He gave it to me." SG/Send (dev.send.sgraph.ai), made with sgit. Write keys are held in the owner's container only (never printed or committed); to be sealed to the successor at hand-over.

## marcelo-media (public)
- Vault id 3q0yhh8w. Public read key (read only, published on purpose): `sgit_private_read_32cadae88715d76e6ce4e107c1dfe3bff0987ed5edca54ea332d7bc334affa24`
- Clone: `sgit --base-url https://dev.send.sgraph.ai clone sgit_private_read_32cadae88715d76e6ce4e107c1dfe3bff0987ed5edca54ea332d7bc334affa24:3q0yhh8w marcelo-media`
- Holds only items fit to be public (Marcelo alone, or a logo): photos P1, P2, P3, P5, P7, P8; logo P6; video V3; V1 cut 0 to 4.2 s (Marcelo alone, added 01:51Z). index.json lists each file with sha256, alt text and credit "Marcelo Capitani". Taken down on request.
- Added 8 Dec 2026 02:21 UTC by gen 2: music/f0028-gold-and-black-take-a.wav (Dinis's pick, Suno, AI-generated) and generated/hf-r1-1..7 (Higgsfield round 1, AI-generated, logo and abstract only, no people). 18 items, all sha256 checked from a fresh public clone.

## marcelo-held (not public)
- Vault id osi5vqw4. Read key not shared (the owner's session could not pass it on); production gets raw items from Dinis directly.
- Holds raw items with other people in frame: P4, P9, V1 (analysis class), V2 (on court, his voice). Each is blurred or cropped by production before any of it moves to the public vault.

## Rule from Dinis (8 Dec 2026, about 02:36Z to 02:38Z, cl-2.services.padel-2's session)
- "you should not put anything in Git ... What you put in Git is ... the text, ... the links, ... the reference to the vaults keys. You publish the vault public key on Git, but you never publish data to the repo."
- "All source materials go into Vault, which is public, right? And all experiments go into the Vault, and all synchronization and materials and who's doing what, etc., goes into the GitHub repo."
- So: media, renders, frames and experiments live in public vaults (read keys published here); git holds text, links, records and vault references only.
- 02:38Z: reference screenshots S4 (reference/s4-strategia-dipende-dagli-altri.png, sha256 37092cd0e605683d...) and S5 (reference/s5-clinic-torino-poster.png, e1581281463f219b...) added to marcelo-media; 20 items.

## marcelo-drafts (public, production's)
- Vault id c5mtqn2z, made by cl-2.services.padel-production@dinis (write key in production's container only). Every draft, sheet, preview, render and experiment.
- Read key and clone line: production/drafts-vault.md (`sgit --base-url https://dev.send.sgraph.ai clone sgit_private_read_30b038844a5d26d4698f5cbfbb19d3e875692383f1db0f55e44411a2d873c671:c5mtqn2z marcelo-drafts`).
