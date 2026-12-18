import {
  app,
  downloads,
  faqs,
  integrations,
  links,
  siteUrl,
} from "../content/site";

export const prerender = true;

export function GET() {
  const packages = downloads.map(({ platform, arch, files }) => {
    const options = files.map(([label, href]) => `[${label}](${href})`);
    return `- ${platform} (${arch}) — ${options.join(", ")}`;
  });
  const questions = faqs.map(
    ({ id, question, answer }) =>
      `- [${question}](${siteUrl}/#${id}) ${answer}`,
  );

  const text = `# ${app.name}

> Playhead is a free, open-source waveform music player for macOS, Windows and Linux. Play your local collection offline without an account, ads or a subscription.

The current stable release is [Playhead ${app.version}](${links.releaseNotes}) by [${app.author.name}](${app.author.url}).

## Downloads

${packages.join("\n")}

On macOS you can also run \`${app.homebrew}\`.

## Questions and answers

${questions.join("\n")}

## Optional connections

${integrations.map(({ name, body }) => `- **${name}** ${body}`).join("\n")}
- **SoundCloud** Stream your collections, read timed comments and edit playlists.

## Links

- [Playhead website](${siteUrl}/)
- [All downloads](${siteUrl}/#downloads)
- [Source code](${links.github})
- [MIT license](${app.license})
- [Anonymous usage events](${links.tracking})
- [Report an issue or request a feature](${links.issues})
`;

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
