# Graphify

Use the source graph to locate symbols and trace relationships across files. When
`graphify-out/graph.json` is available and current, start with `graphify def NAME`,
`graphify callers NAME`, or `graphify query "question"`. Verify the relevant source
files, particularly for Foundry hooks and other dynamic behavior.

## Build locally

With Python 3.12 and uv, run these commands from the repository root:

```sh
uv tool install graphifyy==0.9.129
graphify extract . --code-only --max-workers 2 --exclude ".github/"
graphify cluster-only . --no-label
```

The build uses local static analysis without a model API key. Run the last two
commands again after changing the source. Open `graphify-out/graph.html` to explore
the interactive map. The standard HTML viewer loads its library from a CDN. See
`graphify-out/GRAPH_REPORT.md` for the text report.

GitHub Actions also builds these files after pushes to `main`. Download the
`graphify` artifact from a successful run or start a run manually from the
**Actions → Graphify**.
