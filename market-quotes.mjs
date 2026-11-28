// type: "quote" = by the named author | "thought" = original market thought

export const quotes = [
  // ---------- WARREN BUFFETT ----------
  { text: "Be fearful when others are greedy, and greedy when others are fearful.", author: "Warren Buffett", type: "quote" },
  { text: "Price is what you pay. Value is what you get.", author: "Warren Buffett", type: "quote" },
  { text: "Only when the tide goes out do you discover who's been swimming naked.", author: "Warren Buffett", type: "quote" },
  { text: "Rule No. 1: Never lose money. Rule No. 2: Never forget rule No. 1.", author: "Warren Buffett", type: "quote" },
  { text: "The stock market is a device for transferring money from the impatient to the patient.", author: "Warren Buffett", type: "quote" },
  { text: "Diversification is protection against ignorance. It makes little sense if you know what you are doing.", author: "Warren Buffett", type: "quote" },

  // ---------- GEORGE SOROS ----------
  { text: "It's not whether you're right or wrong that's important, but how much money you make when you're right and how much you lose when you're wrong.", author: "George Soros", type: "quote" },
  { text: "I'm only rich because I know when I'm wrong.", author: "George Soros", type: "quote" },
  { text: "Markets are constantly in a state of uncertainty and flux, and money is made by discounting the obvious and betting on the unexpected.", author: "George Soros", type: "quote" },

  // ---------- RAY DALIO ----------
  { text: "He who lives by the crystal ball will eat shattered glass.", author: "Ray Dalio", type: "quote" },
  { text: "Pain + Reflection = Progress.", author: "Ray Dalio", type: "quote" },
  { text: "Diversifying well is the most important thing you need to do in order to invest well.", author: "Ray Dalio", type: "quote" },

  // ---------- NASSIM NICHOLAS TALEB ----------
  { text: "Don't tell me what you think, tell me what you have in your portfolio.", author: "Nassim Nicholas Taleb", type: "quote" },
  { text: "The three most harmful addictions are heroin, carbohydrates, and a monthly salary.", author: "Nassim Nicholas Taleb", type: "quote" },
  { text: "Wind extinguishes a candle and energizes fire.", author: "Nassim Nicholas Taleb", type: "quote" },
  { text: "Mild success can be explainable by skills and labor. Wild success is attributable to variance.", author: "Nassim Nicholas Taleb", type: "quote" },

  // ---------- PAUL TUDOR JONES ----------
  { text: "Losers average losers.", author: "Paul Tudor Jones", type: "quote" },
  { text: "Every day I assume every position I have is wrong.", author: "Paul Tudor Jones", type: "quote" },
  { text: "Play great defense, not great offense.", author: "Paul Tudor Jones", type: "quote" },

  // ---------- OTHERS ----------
  { text: "There is nothing new in Wall Street. There can't be because speculation is as old as the hills.", author: "Jesse Livermore", type: "quote" },
  { text: "The market can remain irrational longer than you can remain solvent.", author: "John Maynard Keynes", type: "quote" },
  { text: "Invert, always invert.", author: "Charlie Munger", type: "quote" },
  { text: "The big money is not in the buying and selling, but in the waiting.", author: "Charlie Munger", type: "quote" },
  { text: "Know what you own, and know why you own it.", author: "Peter Lynch", type: "quote" },
  { text: "You can't predict. You can prepare.", author: "Howard Marks", type: "quote" },
  { text: "The four most dangerous words in investing are: 'this time it's different.'", author: "John Templeton", type: "quote" },
  { text: "In the short run, the market is a voting machine, but in the long run, it is a weighing machine.", author: "Benjamin Graham", type: "quote" },
  { text: "The way to build long-term returns is through preservation of capital and home runs.", author: "Stanley Druckenmiller", type: "quote" },
  { text: "Stability is destabilizing.", author: "Hyman Minsky", type: "quote" },
  { text: "The elements of good trading are: cutting losses, cutting losses, and cutting losses.", author: "Ed Seykota", type: "quote" },

  // ---------- ORIGINAL MARKET THOUGHTS ----------
  { text: "A bird in the hand is better than ten in the tree. Realized gains pay the rent. Paper gains are just opinions about a future the market hasn't agreed to yet.", author: "Market Thought", type: "thought" },
  { text: "Your career is decided by a handful of at-bats out of thousands, like in baseball. Survive every game so you are still swinging when the fat pitch arrives.", author: "Market Thought", type: "thought" },
  { text: "Opinions are free, positions cost something. Weigh a forecast by what the forecaster stands to lose if he is wrong.", author: "Market Thought", type: "thought" },
  { text: "Don't ask how likely you are to be right. Ask what happens when you are wrong. Payoff matters more than probability.", author: "Market Thought", type: "thought" },
  { text: "Average returns belong to the ensemble, but you live a single path. If ruin is possible, the average is irrelevant.", author: "Market Thought", type: "thought" },
  { text: "The turkey feels safest the day before Thanksgiving. A calm tape with leverage underneath is the turkey's best day.", author: "Market Thought", type: "thought" },
  { text: "Every macro story is told after the move, not before it. A clean explanation of a price is usually a story fitted to the chart.", author: "Market Thought", type: "thought" },
  { text: "Improve a portfolio by subtraction. Remove leverage, fees, and anything you can't explain. Fewer ways to blow up beats more ways to win.", author: "Market Thought", type: "thought" },
  { text: "Keep most capital very safe and a sliver very speculative. The comfortable middle is where hidden risk lives.", author: "Market Thought", type: "thought" },
  { text: "Advice from someone with no downside is entertainment. Prefer the analyst who eats his own cooking.", author: "Market Thought", type: "thought" },
  { text: "Macro forecasts are precise the way a mirage is precise. Build exposures that survive you being wrong about the future.", author: "Market Thought", type: "thought" },
  { text: "Debt is the quiet accelerant of fragility. It turns a bad month into the end of the game.", author: "Market Thought", type: "thought" },
  { text: "If an asset, rule, or idea has survived a century, expect it to outlive what launched last year.", author: "Market Thought", type: "thought" },
  { text: "The more often you check prices, the more noise you mistake for signal. Looking less is a risk-control tool.", author: "Market Thought", type: "thought" },
  { text: "Position size is the real strategy. Idea quality sets how much you could make, but size decides whether you're still here.", author: "Market Thought", type: "thought" },
  { text: "Cash is an option on fear. It costs little to hold and is priceless when everyone else is forced to sell.", author: "Market Thought", type: "thought" },
  { text: "You only hear from the survivors. Before copying a great trader, ask how many tried the same strategy and vanished.", author: "Market Thought", type: "thought" },
  { text: "Rare events are not rare in effect, they dominate outcomes. Ten years of profits can be erased by one Tuesday.", author: "Market Thought", type: "thought" },
  { text: "Don't predict the storm, own something that gains when it arrives. Convexity beats clairvoyance.", author: "Market Thought", type: "thought" },
  { text: "When the whole room agrees on a macro call, the crowd is already positioned. Ask what is already priced in.", author: "Market Thought", type: "thought" },
];

export function getRandomQuote() {
  return quotes[Math.floor(Math.random() * quotes.length)];
}
