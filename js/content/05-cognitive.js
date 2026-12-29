UXP.principles.push(
{
  id: 'postels-law', chapter: 'cognitive-psychology', title: 'Postel’s Law', layout: 'wide', demo: 'postel',
  keywords: 'robustness input form validation forgiving format flexible liberal conservative',
  line: 'Accept whatever people reasonably give you, and be precise about what you give back.',
  what: [
    'Ask a good shop assistant for “that blue thing you hang coats on” and they’ll bring you a coat hook. They won’t tell you to resubmit your request using the correct product name.',
    'Jon Postel wrote the rule in 1980 for computers exchanging data over the early internet: be conservative in what you do, be liberal in what you accept from others. It was advice about protocols. It happens to be some of the best advice ever written about forms.'
  ],
  why: [
    'People aren’t careless when they type a phone number with spaces. They’re writing it the way phone numbers are written. Rejecting it makes them do a job that software can do in one line of code.',
    'Being strict in the wrong place also costs you customers. A person who has been told twice that their real postcode is invalid doesn’t go off to study the format. They leave.'
  ],
  psychology: [
    'We store facts in familiar shapes. Your own phone number has a rhythm, and typing it in another format means pulling it apart and putting it back together, which uses working memory and invites mistakes.',
    'Error messages also carry a social tone. A rejection feels like being told off, and people often blame themselves for something the system could have handled.'
  ],
  behaviour: [
    'When input is strict, people get anxious, slow down and hunt for hints before typing. When it’s forgiving, they paste, dictate and autofill, and get on with it. They notice nothing at all, which is the goal.'
  ],
  examples: [
    { name: 'Google Search', text: 'Misspell a word and you still get results, usually with a note about what it searched for. It accepts a mess and hands back order.' },
    { name: 'Google Calendar', text: 'You can type something like “Lunch with Priya Thursday 1pm” and get an event with a title, a day and a time. The person writes a sentence, and the system does the filing.' },
    { name: 'Apple’s Spotlight', text: 'Type a sum, a currency amount, a person or a file into one field. It works out what you meant without making you choose a mode first.' }
  ],
  good: { title: 'Type it any way you like', text: '“98765 43210”, “+91-9876543210” and “09876543210” are all accepted. The form shows its tidy version so you can check it.' },
  bad: { title: '“Invalid format”', text: 'The field wants ten digits with no spaces, but only says so after you submit. It also clears the password field, for good measure.' },
  apply: [
    { t: 'Clean up before you validate', d: 'Trim spaces, ignore case, and remove dashes and brackets. Then check what remains.' },
    { t: 'Show how you understood it', d: 'Echo the result in a standard form, such as “Friday 6 March 2026”, so mistakes are easy to spot.' },
    { t: 'Ask when it’s truly ambiguous', d: '03/04 is March in one country and April in another. Don’t guess silently. Offer both.' },
    { t: 'Accept different ways in', d: 'Paste, voice, autofill, drag and drop, camera. The more doors there are, the fewer people get stuck outside.' }
  ],
  mistakes: [
    { m: 'Guessing without saying so', f: 'Being liberal is about accepting input, not about hiding what you did with it. Always show the interpretation.' },
    { m: 'Blocking paste', f: 'Usually done in the name of security, it breaks password managers and pushes people towards weaker passwords.' },
    { m: 'Rules that reject real people', f: 'Names can have one letter, an apostrophe, a space or no surname. Addresses don’t all have a postcode. If your rule rejects someone’s actual name, the rule is wrong.' }
  ],
  best: [
    'Store one clean format and accept many.',
    'Put helpful examples next to the field, before the error.',
    'Validate when the person leaves the field, not while they’re still typing.',
    'Say what to do in the message, not only what went wrong.'
  ],
  limits: [
    'Be strict when a wrong guess is dangerous or can’t be undone: medicine doses, legal names, the amount of a transfer. There, a moment of friction is a kindness.',
    'Engineers have reservations, too. The Internet Architecture Board’s RFC 9413 argues that quietly tolerating faulty input lets errors become permanent. Forgive people generously, but keep your own systems strict with one another.'
  ],
  takeaways: [
    'Let people write things the way they write them.',
    'Convert formats in code, not in the user’s head.',
    'Show your interpretation, and ask when it matters.'
  ],
  related: ['teslers-law', 'error-prevention', 'error-recovery', 'jakobs-law'],
  source: ['J. Postel, “DoD Standard Transmission Control Protocol”, RFC 761, 1980.', 'M. Thomson and D. Schinazi, “Maintaining Robust Protocols”, RFC 9413, 2023.']
},
{
  id: 'pareto-principle', chapter: 'cognitive-psychology', title: 'Pareto Principle', layout: 'dark', demo: 'pareto', demoFirst: true,
  keywords: '80/20 prioritise impact effort backlog frequency juran analytics focus',
  line: 'A small share of the causes is often behind most of the effect. Find it before you start work.',
  what: [
    'Open your wardrobe and count the clothes. Then count the ones you’ve worn this month. Most of us live in a small part of what we own, and the rest is there just in case.',
    'Around 1900, the economist Vilfredo Pareto observed that about 80% of the land in Italy belonged to about 20% of the people. In the 1940s, the quality engineer Joseph Juran found similar imbalances in manufacturing defects and gave the pattern Pareto’s name. He called it the vital few and, later, the useful many.'
  ],
  why: [
    'Design teams never have time for everything, and a backlog makes every item look the same size. The Pareto principle is a prompt to stop and look for the imbalance: which few screens, tasks or defects account for most of the trouble?',
    'It’s especially useful after an audit. A list of sixty findings is discouraging. Learning that five of them cause most of the support calls is a plan.'
  ],
  psychology: [
    'We’re not naturally good at this. Recent complaints feel common because they’re easy to recall, which is known as the availability heuristic. Loud ones feel important. A simple count corrects for both.',
    'There’s comfort in small tasks, too. Closing ten minor tickets feels more productive than wrestling with one serious problem, even if nobody outside the team can tell the difference.'
  ],
  behaviour: [
    'Usage in software is usually lopsided. Most people use a small set of features over and over and touch the rest rarely or never. But the rarely used parts aren’t the same for everyone, which is where a careless reading of the rule goes wrong.'
  ],
  examples: [
    { name: 'Microsoft Office', text: 'When designing the ribbon for Office 2007, Microsoft studied large amounts of usage data and found that a few commands, with Paste at the top, made up a big share of all use. Paste duly got one of the biggest buttons.' },
    { name: 'Amazon', text: 'The order page puts tracking and returns within immediate reach. Dozens of other account functions exist, one level down, because far fewer visits need them.' },
    { name: 'Google Docs', text: 'The toolbar shows a small selection of formatting tools, and the menus and a search field hold the rest. Common things are visible and everything is reachable.' }
  ],
  good: { title: 'Fix the few that hurt the many', text: 'The team counts support tickets by cause, finds three that dominate, and gives those a whole sprint. The rest are scheduled honestly for later.' },
  bad: { title: 'Work through the list from the top', text: 'Issues are fixed in the order they were filed. A year later, 140 tickets are closed and the main complaint in every review is unchanged.' },
  apply: [
    { t: 'Count before you prioritise', d: 'Group issues by cause, count how often each occurs, and sort. A rough tally beats a confident opinion.' },
    { t: 'Weigh severity as well as frequency', d: 'A rare problem that loses someone’s data can matter more than a common one that causes a shrug.' },
    { t: 'Give top tasks the best places', d: 'Find the handful of things most people come to do, and make those fast and obvious.' },
    { t: 'Re-measure afterwards', d: 'Once the biggest cause is gone, a new one takes its place. Look again before planning the next round.' }
  ],
  mistakes: [
    { m: 'Treating 80/20 as a law of nature', f: 'The figures don’t have to be 80 and 20, and they don’t have to add up to 100. Your data may be 60/10 or fairly even. Look at the actual shape.' },
    { m: 'Deleting the “useless” 80%', f: 'If each person uses a different few of the rare features, removing them annoys almost everyone. Move them out of the way instead.' },
    { m: 'Counting only what is easy to count', f: 'People who gave up don’t appear in usage data. Pair the numbers with research on who isn’t there.' }
  ],
  best: [
    'Turn audit findings into a ranked chart before the planning meeting.',
    'Agree on what “impact” means for this product.',
    'Keep accessibility problems out of the popularity contest. They are requirements.',
    'Revisit priorities on a schedule, because the vital few change.'
  ],
  limits: [
    'Don’t use it to dismiss minorities. If 3% of people rely on a keyboard or a screen reader, their needs aren’t the unimportant tail.',
    'It’s also a poor guide when a product is new and there’s no usage to analyse, or when many small details together create the quality people feel.'
  ],
  takeaways: [
    'Effort and impact are rarely spread evenly.',
    'Count first, then choose.',
    'Rarely used is not the same as unimportant.'
  ],
  related: ['occams-razor', 'hicks-law', 'flexibility-efficiency', 'fitts-law'],
  source: ['J. M. Juran, Quality Control Handbook, McGraw-Hill, 1951.', 'J. M. Juran, “The non-Pareto principle; mea culpa”, Quality Progress, 1975.']
});
