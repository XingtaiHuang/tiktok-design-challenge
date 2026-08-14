/**
 * The four quick replies, from Figma node 3314:8716. Emoji and label are stored
 * separately because the emoji is reused on its own — the send toast, and the
 * balloon burst on the DM screen.
 *
 * Copy is verbatim, including the curly apostrophe in "I’m ded". The space between
 * emoji and label is the author's addition; the node sets them flush.
 */
export const QUICK_REPLIES = [
  { emoji: '🤣', label: 'LOL' },
  { emoji: '💀', label: 'I’m ded' },
  { emoji: '💅', label: 'Period' },
]

export type Reply = (typeof QUICK_REPLIES)[number]
