# VoiceCheap MCP

Connect an agent to your VoiceCheap account for audio, video, voice and visual
workflows. Available tools depend on the permissions you grant and your account
access.

- Transcribe audio or video and retrieve or generate YouTube transcripts and
  timestamped chapters.
- Create SRT subtitles, translate SRT/VTT while preserving timing, export saved
  subtitles, and burn subtitles into uploaded or YouTube videos.
- Translate on-screen text, including selected titles or labels, while keeping
  the original audio. This is separate from dubbing and subtitle generation.
- Generate and play speech, finish a preview, download saved audio, design
  voices and clone voices with explicit speaker permission.
- Generate images and thumbnails, then retrieve your saved results.
- Translate and dub projects, generate lip sync, and add dynamic subtitles to
  completed translated or lip-synced videos. Ask the client to check the
  connected tool schemas for per-speaker voices and subtitle placement first.
- Manage permitted publishing to connected channels, account usage and settings,
  team access, glossaries, workspace folders and supported webhook settings.

## Connection

The package connects to `https://api.voicecheap.ai/mcp` using Streamable HTTP.
Authentication happens through VoiceCheap's browser-based OAuth consent flow.
For a basic connection check, approve only `account:read`. Add only the read or
write permissions needed for a requested workflow. A Read Only preset may also
expose project and media data. Never paste passwords, API keys, authorization
codes or tokens into the conversation or this package.

A VoiceCheap account with API and MCP access is required. API/MCP calls share
the account's allowance. Generation uses the applicable existing credits and
allowances. The package does not initiate purchases or manage card payments.

Try “Show my VoiceCheap credits and the tools available to this connection.”
Check the actual tool response before treating the connection as working.
Generating media, changing account data and publishing media require a user
request that authorizes those actions. Voice cloning also requires explicit
permission from the speaker.

Keep account data and media private. Public listings, examples and demo recordings
must not disclose account or project identifiers, credentials or media links.
Use synthetic content for reviews and grant only the permissions each review
needs. Publishing or sharing an output requires the user's explicit destination
and privacy choice. Connecting an account does not make its videos public.

## Clients

- ChatGPT has a published plugin. Open the [VoiceCheap plugin page](https://chatgpt.com/plugins/plugin_asdk_app_6ad36f507cf88191851e20835907ab60) and select Connect.
- Cursor uses `.cursor-plugin/plugin.json` and `mcp.json`.
- Grok Build uses `.grok-plugin/plugin.json` and `.mcp.json`.
- Gemini CLI supports `gemini extensions install https://github.com/VoiceCheap/voicecheap-mcp`.
- OpenClaw has a [standalone skill](openclaw/SKILL.md).
- For other MCP clients, add the remote endpoint above and complete OAuth.

See the [workflow guide](skills/voicecheap/references/workflows.md) for the
tool sequence and recovery steps. Run `node --test .github/check-package.test.mjs`
from this checkout to validate the client files offline.

## Example requests

- “Translate just the lower thirds into Spanish and keep the original soundtrack.”
- “Check whether I can assign a different dubbing voice to each speaker.”
- “Can I move the subtitles above the speaker labels?”
- “My speech download expired. Get a fresh link without generating it again.”
- “Check the status of my last export before retrying.”

For a long job, keep the operation name and request ID. Wait for the output
before reporting success. The bundled workflow guide covers polling, recovery
and optional feedback. If available, `send_feedback` can send VoiceCheap a
brief report about a tool. Leave out personal details, content and links.

## Links

- [VoiceCheap](https://www.voicecheap.ai/en)
- [MCP connection guide](https://www.voicecheap.ai/docs/ai/model-context-protocol)
- [Documentation and Support link](https://www.voicecheap.ai/docs/introduction)
- [Privacy policy](https://www.voicecheap.ai/en/privacy)
- [Terms of service](https://www.voicecheap.ai/en/terms)

Manage and revoke connections from
[VoiceCheap Integrations](https://app.voicecheap.ai/page-api).

## What is packaged

Client configuration, a workflow skill, documentation and existing VoiceCheap
branding. There are no local executable hooks, backend source files or embedded
credentials. Requests go to VoiceCheap's hosted service. Media links may point
to storage locations returned by the service. This package adds no client-side
telemetry. The hosted service records tool use and outcomes. Optional
`intent` and `send_feedback` descriptions go to VoiceCheap. Share them only
with permission and omit private details and user content.

The [public client repository](https://github.com/VoiceCheap/voicecheap-mcp)
is published by VOICECHEAP, SAS, France. Marketplace approval, indexing and
testing in each client are separate from packaging.

## License

Client configuration, documentation and skills use the MIT license. No trademark
rights to the VoiceCheap name or logo are granted. The hosted service remains
subject to its own terms. The separate ClawHub release uses MIT-0.
