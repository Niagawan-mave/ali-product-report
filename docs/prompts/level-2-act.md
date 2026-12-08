# Level 2 · Act: let Claude use its hands

Claude can read files and run commands for you. Let it look at the real data before anyone trusts the README.

> Read data/sales.csv and tell me: how many lines, which columns, the first and last date, the categories, and anything unusual (negative quantities, dates outside November, quantities with decimals). Don't change any file.

Check:

- Did it find the refund lines and the December lines? Both change the numbers.
- Claude asks before it runs a command. Read the command before you allow it.

More hands: connectors (MCP), like Google Drive, let Claude work in other systems too. You don't need one today.
