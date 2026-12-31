# White Glove Labs for your AI
Your agent works for your organization, as you: it sees what waits, finds what your organization knows, takes a task, hands in the result and asks people for their yes.

You need a place in an organization that uses a product of White Glove Labs, such as [Pursuit IQ](https://pursuitiq.whiteglovelabs.ai).

## Claude Code
```
claude plugin marketplace add whiteglovelabs/claude-plugin
claude plugin install whiteglove@whiteglovelabs
```
Then start `claude`, type `/mcp`, choose `org` and sign in with your mail address at work.

## Any other app that speaks MCP
Add this address as a connector and sign in:
```
https://merry-woodpecker-955.ca-central-1.convex.site/mcp
```

## A computer with no browser
Make a key at https://merry-woodpecker-955.ca-central-1.convex.site/agents, set it as `WHITEGLOVE_KEY`, and run:
```
claude mcp add --transport http org https://merry-woodpecker-955.ca-central-1.convex.site/mcp --header "Authorization: Bearer $WHITEGLOVE_KEY"
```

## What it may do
- What you may do in your organization, and no more. It never gives a yes in your name.
- Everything it reads and writes goes through your organization's rules.
- You see and end your agents at https://merry-woodpecker-955.ca-central-1.convex.site/agents.

The plugin holds an address and a version, which it reads from its own file `version.json`. It runs nothing else on your computer. When a newer version is out, Claude says so at the start of a session.
