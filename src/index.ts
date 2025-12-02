import { App } from "openai/apps";

export default App({
  // Runs for every incoming user message
  async onMessage({ message, reply }) {
    // Get the raw text from the user's message
    const text =
      (typeof message?.content === "string" ? message.content : "").trim() || "";

    // Try to extract a name from a few simple formats:
    // - "hello Alice"
    // - "name: Alice"
    // - "name=Alice"
    const helloMatch = text.match(/^\s*hello\s+([A-Za-z][\w-]*)\s*$/i);
    const nameKeyMatch = text.match(/name\s*[:=]\s*([A-Za-z][\w-]*)/i);

    const name = helloMatch?.[1] || nameKeyMatch?.[1];

    if (name) {
      await reply(`Hello, ${name}! 👋`);
      return;
    }

    // Default "Hello World" and a hint for input
    await reply(
      'Hello World! You can also tell me your name, e.g. "hello Alice" or "name: Alice".'
    );
  },
});
