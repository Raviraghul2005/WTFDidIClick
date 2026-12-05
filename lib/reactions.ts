export interface ReactionState {
  headline: string;
  italicPunchline: string;
  subline: string;
  buttonLabel: string;
  imageClass: string;
}

export const INITIAL_REACTION: ReactionState = {
  headline: "You clicked.",
  italicPunchline: "We don't know why either.",
  subline: "There is literally nothing on this website.",
  buttonLabel: "Do not click",
  imageClass: "scale-100",
};

const CLICK_REACTIONS: ReactionState[] = [
  {
    headline: "You clicked it anyway.",
    italicPunchline: "Zero impulse control.",
    subline: "Two seconds after being told not to. Incredible.",
    buttonLabel: "Seriously, stop",
    imageClass: "scale-[1.12] object-[45%_32%]",
  },
  {
    headline: "Still nothing.",
    italicPunchline: "Look at him.",
    subline: "No secret menu. No prize. Just disappointment.",
    buttonLabel: "Stop clicking",
    imageClass: "scale-[1.24] object-[44%_28%]",
  },
  {
    headline: "What were you expecting?",
    italicPunchline: "A coupon?",
    subline: "Someone dropped a suspicious link and you ran straight in.",
    buttonLabel: "There is nothing here",
    imageClass: "scale-[1.36] object-[43%_26%] contrast-115",
  },
  {
    headline: "Your curiosity is concerning.",
    italicPunchline: "Go outside.",
    subline: "At this point, you are just arguing with a rectangle.",
    buttonLabel: "One last time",
    imageClass: "scale-[1.48] object-[44%_24%] contrast-125",
  },
  {
    headline: "Congratulations.",
    italicPunchline: "You found the end.",
    subline: "The end is also nothing. Send this mistake to a friend.",
    buttonLabel: "Click for more nothing",
    imageClass: "scale-[1.15] saturate-125",
  },
];

const LOOP_REACTIONS: ReactionState[] = [
  {
    headline: "Okay, that's really all.",
    italicPunchline: "You win nothing.",
    subline: "Please seek better hobbies—or ruin a friend's focus.",
    buttonLabel: "Still nothing",
    imageClass: "scale-[1.28] object-[44%_26%]",
  },
  {
    headline: "Plot twist:",
    italicPunchline: "There is no plot twist.",
    subline: "Leo has been laughing uninterrupted this whole time.",
    buttonLabel: "Respect the commitment",
    imageClass: "scale-[1.4] object-[44%_24%] contrast-120",
  },
  {
    headline: "Still clicking?",
    italicPunchline: "Why are you like this.",
    subline: "Go send the link to someone else and watch them fall for it.",
    buttonLabel: "Do not click",
    imageClass: "scale-100",
  },
];

export function getReaction(clicks: number): ReactionState {
  if (clicks <= 0) return INITIAL_REACTION;
  if (clicks <= CLICK_REACTIONS.length) {
    return CLICK_REACTIONS[clicks - 1];
  }
  return LOOP_REACTIONS[(clicks - CLICK_REACTIONS.length - 1) % LOOP_REACTIONS.length];
}
