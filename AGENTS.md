<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep salon identity and location in the shared browser-safe salon module so contact links and address displays stay consistent.
- Keep the GLANZ presentation on the index route with local German/English copy; no booking submission is enabled without verified salon contact details.
- Keep bilingual service prices in a shared browser-safe module with numeric CHF amounts so both languages use the same verified prices.
- Define price categories and the featured combination in the shared price module, referencing service IDs so amounts are never duplicated.
- Use separate legal content routes with a shared presentation layout; keep incomplete legal pages marked as drafts and noindex until operator details and review are supplied.
