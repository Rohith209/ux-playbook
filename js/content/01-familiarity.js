UXP.principles.push({
  id: 'jakobs-law', chapter: 'familiarity', title: 'Jakob’s Law', layout: 'wide', demo: 'jakob',
  keywords: 'convention familiar mental model navigation standard pattern redesign nielsen',
  line: 'People spend most of their time in other products, so they expect yours to work like those.',
  what: [
    'Think about the last online shop you used for the first time. You probably didn’t study it. You looked to the top right for the basket, clicked the logo to go home, and assumed the magnifying glass meant search. You had never been there before and you already knew your way around.',
    'That is Jakob’s Law at work. Jakob Nielsen put it plainly in 2000: users spend most of their time on other sites. Your product is a small part of a much larger education, and the lessons were taught by somebody else.'
  ],
  why: [
    'Familiarity is free usability. Every convention you adopt is a feature you don’t have to explain, document or support. Every convention you break is a small lesson you’re asking a stranger to sit through, usually while they’re trying to do something else.',
    'It also decides where your originality budget goes. If people aren’t spending effort on finding the menu, they have some left for the thing that makes your product worth using.'
  ],
  psychology: [
    'Psychologists call these stored expectations schemas, and designers usually call them mental models: compact theories of how a kind of thing works. When a new interface matches the model, people act on recognition, which is quick and nearly effortless. When it doesn’t, they have to stop and reason, which is slow and tiring.',
    'There is also transfer of learning. Skills carry over between situations that share a structure. Positive transfer is why you can drive a rental car. Negative transfer is why you keep switching on the wipers when you meant to indicate.'
  ],
  behaviour: [
    'People look where things usually are before they look where things actually are. When the expected spot is empty, they rarely conclude that the designer had a better idea. They conclude that the feature is missing, or that they are doing something wrong.',
    'The same force makes redesigns painful. Existing users have a model of your product, too, and a new layout breaks it overnight, even if newcomers would find it better.'
  ],
  examples: [
    { name: 'Windows 8', text: 'Microsoft removed the Start button that people had relied on since 1995. The reaction was strong enough that a Start button came back in Windows 8.1. The new Start screen had real ideas in it, but it asked a huge audience to unlearn a reflex.' },
    { name: 'YouTube', text: 'When YouTube introduced its Material redesign in 2017, it let people preview the new version and switch back while they adjusted. The change still came, but the model was given time to update.' },
    { name: 'Amazon', text: 'The basket sits at the top right, the search box spans the header and the logo leads home. Shops of every size follow the same arrangement, partly because so many shoppers learned it there.' }
  ],
  good: { title: 'A booking site that looks like a booking site', text: 'Destination, dates and guests sit in one bar at the top, in that order. The visual style is completely its own, but nobody has to work out how to begin.' },
  bad: { title: 'A booking site with a “journey canvas”', text: 'The visitor drags a glowing orb across a map to begin. It wins a design award. Visitors look for a date field, don’t find one, and open a competitor in the next tab.' },
  apply: [
    { t: 'List the conventions first', d: 'Before designing a common screen, open five products your audience already uses and write down what they share. That shared part is your baseline.' },
    { t: 'Keep standard names', d: 'Settings, Sign in, Basket and Search are boring words that everyone understands. A branded alternative makes people translate.' },
    { t: 'Innovate one layer up', d: 'Keep the mechanics conventional and put your invention into the content, the service or the one interaction that defines your product.' },
    { t: 'Offer a bridge when you change things', d: 'For a major redesign, let people opt in early, switch back for a while, and see what moved.' }
  ],
  mistakes: [
    { m: 'Treating “different” as a goal', f: 'Different is a cost. Ask what the person gains in return. If the honest answer is that it looks fresh, change the styling and leave the structure alone.' },
    { m: 'Copying the leader without checking the context', f: 'Your audience’s “other sites” may not be the ones you browse. Accountants bring expectations from Excel, clinicians from their records system. Find out which products taught them.' },
    { m: 'Using a familiar pattern for an unfamiliar job', f: 'A heart icon that archives something is worse than an unknown icon. If you borrow the look, honour the behaviour.' }
  ],
  best: [
    'Match platform conventions for navigation, forms and system gestures.',
    'Test new patterns with people who have never seen them, and without helping.',
    'When you break a convention, break one at a time and make the new behaviour obvious.',
    'Keep your own product consistent, because it is also something people learn from.'
  ],
  limits: [
    'Conventions are the best known answer so far, not the best possible one. Pull-to-refresh and pinch-to-zoom were both unfamiliar once. If a new pattern is clearly better, quick to learn and used often, the lesson can pay for itself.',
    'The law also has less pull in places people visit in order to be surprised, such as games, art and campaign sites. There, exploration is the point.'
  ],
  takeaways: [
    'Your users were trained by other products.',
    'Every broken convention is a lesson you make people sit through.',
    'Spend novelty where it creates value, not where people are looking for the door.'
  ],
  related: ['consistency-standards', 'match-real-world', 'recognition-recall', 'hicks-law'],
  source: ['Jakob Nielsen, “End of Web Design”, Nielsen Norman Group, 2000.']
});
