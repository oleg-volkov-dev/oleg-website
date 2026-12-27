import title from "../../images/projects/snitchilibrium/Snitchilibrium_logo.png";
import oracle from "../../images/projects/snitchilibrium/Oracle.png";
import loyalist from "../../images/projects/snitchilibrium/Loyalist.png";
import berserker from "../../images/projects/snitchilibrium/Berserker.png";
import manipulator from "../../images/projects/snitchilibrium/Manipulator.png";
import merchant from "../../images/projects/snitchilibrium/Merchant.png";
import chaotic from "../../images/projects/snitchilibrium/Chaotic.png";
import maximizer from "../../images/projects/snitchilibrium/Maximizer.png";
import opportunist from "../../images/projects/snitchilibrium/Opportunist.png";
import paranoid from "../../images/projects/snitchilibrium/Paranoid.png";
import vengeful from "../../images/projects/snitchilibrium/Vengeful.png";
import expansionist from "../../images/projects/snitchilibrium/Expansionist.png";
import coward from "../../images/projects/snitchilibrium/Coward.png";
import titForTat from "../../images/projects/snitchilibrium/TitForTat.png";
import gold from "../../images/projects/snitchilibrium/Gold.png";
import rock from "../../images/projects/snitchilibrium/Rock.png";
import grass from "../../images/projects/snitchilibrium/Grass.png";

// Descriptions summarize src/simulation/presets.ts and the project's README.
export const snitchilibriumArtwork = {
  title,
  titleAlt: "Snitchilibrium illustrated title with red, purple, green, and blue hooded characters",
  characters: [
    { name: "Oracle", image: oracle, color: "#e9be61", role: "The rational strategist", traits: ["High intellect", "No irrationality", "Measured risk"], description: "The preset built around maximum intellect and zero irrationality. Oracle suppresses decision noise, weighs threats, and scrutinizes potential allies.", prompt: "Can careful decisions hold up against an unpredictable opponent?" },
    { name: "Loyalist", image: loyalist, color: "#83acff", role: "The steadfast ally", traits: ["High loyalty", "High trust", "Low greed"], description: "Stable relationships come first. A Loyalist is inclined to cooperate, share with weaker allies, and support the group when it comes under attack.", prompt: "Does loyalty pay when an ally has every reason to defect?" },
    { name: "Berserker", image: berserker, color: "#e6987e", role: "The relentless fighter", traits: ["High aggression", "High risk tolerance", "Low intellect"], description: "Aggressive and willing to take risks, the Berserker readily commits to fights. Low caution and limited memory make survival a different challenge from winning the next attack.", prompt: "When does relentless aggression become overcommitment?" },
    { name: "Manipulator", image: manipulator, color: "#c89bdf", role: "The calculating defector", traits: ["High intellect", "High trust", "Low loyalty"], description: "An alliance can be a means to an end. High trust opens the door to cooperation, while greed and very low loyalty make a profitable betrayal tempting.", prompt: "Can a short-term advantage outweigh the loss of every ally?" },
    { name: "Merchant", image: merchant, color: "#b8cd7c", role: "The resource collector", traits: ["High greed", "Low aggression", "High intellect"], description: "The Merchant prioritizes gathering and avoids unnecessary conflict. Intellect helps weigh resource value against distance, while low risk tolerance favors caution.", prompt: "Is a rich corner of the map still valuable when the death zone closes?" },
    { name: "Chaotic", image: chaotic, color: "#d69af0", role: "The unpredictable rival", traits: ["Decision noise", "Low intellect", "Short memory"], description: "Irrationality and low intellect introduce more noise into decisions. Chaotic may act against its immediate interests, making it a disruptive neighbor for more calculated agents.", prompt: "How do stable strategies respond to an unreliable partner?" },
    { name: "Maximizer", image: maximizer, color: "#dcc695", role: "The utility seeker", traits: ["High intellect", "Long memory", "Low irrationality"], description: "A calculated personality with strong memory and a desire to accumulate resources. Little decision noise keeps its choices focused on the engine’s utility scores.", prompt: "Does the best immediate score lead to the best outcome?" },
    { name: "Opportunist", image: opportunist, color: "#ed9681", role: "The fair-weather friend", traits: ["High greed", "Low loyalty", "Open to alliances"], description: "Cooperation is useful while it offers an advantage. The Opportunist combines a willingness to ally with low loyalty, leaving relationships vulnerable when circumstances change.", prompt: "At what point does a useful ally become a tempting target?" },
    { name: "Paranoid", image: paranoid, color: "#b8c4d1", role: "The suspicious outsider", traits: ["Low trust", "High aggression", "Long memory"], description: "Very low trust makes alliances uncommon, while aggression encourages preemptive attacks. Strong memory keeps past encounters relevant to future decisions.", prompt: "Does avoiding betrayal also mean missing the protection of a group?" },
    { name: "Vengeful", image: vengeful, color: "#e48d98", role: "The grudge keeper", traits: ["Long memory", "High aggression", "Lasting resentment"], description: "Harm is difficult to forget. Vengeful combines strong memory with aggression, allowing resentment to pull decisions away from efficient resource gathering.", prompt: "What does an old grudge cost in a world that keeps moving?" },
    { name: "Expansionist", image: expansionist, color: "#f0b16d", role: "The bold contender", traits: ["High risk tolerance", "High aggression", "High greed"], description: "Dominance takes priority over caution. This aggressive, risk-tolerant preset is willing to push forward even when personal safety would suggest retreat.", prompt: "Can a bold advance survive a coordinated alliance?" },
    { name: "Coward", image: coward, color: "#c5a087", role: "The cautious survivor", traits: ["Low aggression", "Low risk tolerance", "Strong memory"], description: "Fighting is a last resort. Low risk tolerance encourages early retreat and healing, while memory helps the Coward retain useful information about its surroundings.", prompt: "Can avoiding the fight be enough to outlast everyone else?" },
    { name: "TitForTat", image: titForTat, color: "#eeadca", role: "The reciprocal partner", traits: ["High trust", "Strong memory", "Cooperative loyalty"], description: "A cooperative preset built to respond to how others behave. Trust and loyalty support alliances, while strong memory keeps past treatment in the decision process.", prompt: "Can reciprocity maintain cooperation after trust has been broken?" },
  ],
  terrain: [
    { name: "Resources", image: gold, description: "A reason to gather, share, or betray. Resource gains can decide the winner." },
    { name: "Obstacles", image: rock, description: "Blocked tiles shape movement and change the routes agents can take." },
    { name: "Cover", image: grass, description: "Grass offers temporary concealment from other agents while remaining visible to the observer." },
  ],
};
