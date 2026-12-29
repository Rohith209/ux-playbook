UXP.principles.push(
{
  id: 'millers-law', chapter: 'memory', title: 'Miller’s Law', layout: 'split', demo: 'miller', demoFirst: true,
  keywords: 'working memory chunking seven plus minus two cowan group digits phone number',
  line: 'Working memory is tiny, so give people chunks instead of pieces.',
  what: [
    'Someone reads you a phone number across a noisy room. If they say it as one long string, you’ll ask them to repeat it. If they say it in three short bursts, you’ll probably manage. The digits are the same, and only the packaging changed.',
    'In 1956 George Miller wrote a paper with a wonderful title, “The Magical Number Seven, Plus or Minus Two”. He noticed that people could hold about seven items in immediate memory. His more useful point was that an item can be almost anything. Seven letters, or seven words, or seven well-known phrases. The trick is to make bigger chunks.'
  ],
  why: [
    'Any time your interface makes someone hold something in mind, such as a code from another screen, a rule from step one or a price from another tab, you’re spending a very small budget. When it runs out, they make mistakes or start again.',
    'Chunking stretches that budget. It’s also why a well-structured page feels shorter than a badly structured one with half as many words.'
  ],
  psychology: [
    'More recent work puts the limit lower. Nelson Cowan’s 2001 review suggests around four chunks when people can’t rehearse or use tricks. Without rehearsal, the contents also fade within seconds, and any interruption can wipe them.',
    'Long-term memory works with working memory. The string FBINASAUSB is ten letters to someone who doesn’t know the abbreviations, and three chunks to someone who does. What counts as a chunk depends on what a person already knows.'
  ],
  behaviour: [
    'Watch people copy a long reference number. They look, type three or four characters, look back, type some more. They’re making their own chunks because the design didn’t provide any.'
  ],
  examples: [
    { name: 'Payment cards', text: 'Sixteen digits are printed in four groups of four. You read a group, type it, and never lose your place.' },
    { name: 'iPhone contacts', text: 'Type a phone number and it’s spaced out as you go, following the pattern of the country. You can check it by eye because it looks the way numbers look.' },
    { name: 'One-time codes', text: 'Phones now offer to fill in the code from a text message for you. That’s the best use of the principle: don’t make people remember it at all.' }
  ],
  good: { title: 'An IBAN in groups of four', text: 'GB00 TEST 0000 0000 0000 00. The field adds the spaces as you type and accepts the number with or without them.' },
  bad: { title: 'An IBAN as a brick', text: 'GB00TEST00000000000000. The field rejects spaces, so anyone who pastes a neatly grouped number gets an error.' },
  apply: [
    { t: 'Group long strings', d: 'Break account numbers, codes and phone numbers into threes and fours, and accept them back in any format.' },
    { t: 'Give long pages a skeleton', d: 'Headings, short sections and lists let people take in a page as a few ideas and not as forty paragraphs.' },
    { t: 'Carry information forward', d: 'Show the chosen flight on the payment page. Don’t expect anyone to remember it.' },
    { t: 'Chunk by meaning', d: 'Groups should follow how people think, such as “Delivery” and “Payment”, not how the database is organised.' }
  ],
  mistakes: [
    { m: '“No more than seven menu items”', f: 'This is the most common misreading. A menu stays on the screen, so nobody has to remember it. Miller’s limit is about memory, not about visible choices. Look at Hick’s Law for menus.' },
    { m: 'Arbitrary groups', f: 'Splitting twelve settings into three groups of four only helps if each group means something. Otherwise, people have to learn the groups as well.' },
    { m: 'Asking for information shown elsewhere', f: 'If someone has to switch tabs to copy something, the design is using their memory as a clipboard.' }
  ],
  best: [
    'Aim for three to five items per chunk when people must hold them in mind.',
    'Keep instructions visible while they are being followed.',
    'Let people paste, and strip the formatting yourself.',
    'Save progress, so an interruption doesn’t cost everything.'
  ],
  limits: [
    'The number isn’t a design rule. It varies between people and situations, and falls under stress, tiredness or distraction. Assume less than seven.',
    'If the information remains visible, memory limits hardly matter, and readability and structure are what count.'
  ],
  takeaways: [
    'People can hold only a few chunks at once.',
    'Meaningful grouping stretches that limit.',
    'The best option is to remove the need to remember.'
  ],
  related: ['recognition-recall', 'proximity', 'serial-position-effect', 'hicks-law'],
  source: ['G. A. Miller, “The magical number seven, plus or minus two”, Psychological Review, 1956.', 'N. Cowan, “The magical number 4 in short-term memory”, Behavioral and Brain Sciences, 2001.']
},
{
  id: 'serial-position-effect', chapter: 'memory', title: 'Serial Position Effect', layout: 'wide', demo: 'serial',
  keywords: 'primacy recency order list first last navigation ebbinghaus sequence',
  line: 'People remember the start and the end. The middle is where things go to be forgotten.',
  what: [
    'You go shopping without the list. You remember the milk, because it was at the top, and the batteries, because you added them as you left. Somewhere between them were five other things, and you’ll remember those when you get home.',
    'Hermann Ebbinghaus noticed this pattern in the nineteenth century, using himself as the test subject. Later experiments drew it as a curve with two high ends and a sag in the middle. Remembering the start is called primacy, and remembering the end is called recency.'
  ],
  why: [
    'Order is never neutral. The moment you put things in a sequence, you’ve decided which will be remembered and which won’t. If you don’t make that decision deliberately, the alphabet or the database will make it for you.',
    'It applies to anything with a beginning and an end: a navigation bar, a list of features, an onboarding flow, a presentation to your stakeholders.'
  ],
  psychology: [
    'The two ends are remembered for different reasons. Early items get more rehearsal, so they have a better chance of reaching long-term memory. Late items are simply still in working memory when you’re asked.',
    'Experiments support the split. If people do some arithmetic before recalling the list, the advantage of the last items largely disappears while that of the first ones survives.'
  ],
  behaviour: [
    'In navigation bars, the outer positions are easier to find again because they have an edge to hold on to. In lists of benefits, people repeat the first and the last. In long forms, the middle is where attention drops and mistakes collect.'
  ],
  examples: [
    { name: 'Mobile tab bars', text: 'Instagram and many other apps have long put Home at one end and Profile at the other. The two destinations people return to most have the two positions that are easiest to learn.' },
    { name: 'Apple keynotes', text: 'Presentations open with something strong, and for years the most anticipated item came at the end as “one more thing”. The incremental updates went in between.' },
    { name: 'Spotify playlists', text: 'Anyone who has made a playlist or an album running order knows that the opener and the closer matter most. That’s the serial position effect, set to music.' }
  ],
  good: { title: 'Lead and close with what matters', text: 'A cancellation page opens with what the person will lose access to and when, and closes with how to come back. Details sit in the middle.' },
  bad: { title: 'The buried condition', text: 'Eight bullet points, and the fifth says the price doubles after three months. Everyone “read” it and nobody remembers it.' },
  apply: [
    { t: 'Put key destinations at the ends', d: 'Place your most important navigation items first and last, and the less frequent ones between them.' },
    { t: 'Shorten the middle', d: 'The fewer items there are, the less there is to forget. Cutting two weak points strengthens the others.' },
    { t: 'Break long sequences up', d: 'Each section has its own beginning and end, so four groups of three create eight strong positions instead of two.' },
    { t: 'Repeat what is critical', d: 'If something important must sit in the middle, bring it back in the summary.' }
  ],
  mistakes: [
    { m: 'Relying on position to hide bad news', f: 'Putting a fee where people won’t remember it works until the invoice arrives. Then you’ve lost more than the fee.' },
    { m: 'Reordering a list people already know', f: 'If the menu has been in one order for years, muscle memory matters more than primacy.' },
    { m: 'Applying it to lookup lists', f: 'Countries, time zones and names should be in a predictable order. No one is trying to memorise them.' }
  ],
  best: [
    'Decide the order on purpose and write down why.',
    'Open with what matters to the reader, not with background.',
    'End on the next step.',
    'Use subheadings to create more beginnings and ends.'
  ],
  limits: [
    'The effect is about recall after the list has gone. If the list stays visible and people are scanning it, layout and labels matter more.',
    'Something truly distinctive in the middle will be remembered as well. That’s the Von Restorff effect, and it can rescue one item, but only one.'
  ],
  takeaways: [
    'First and last positions are remembered best.',
    'Order is a design decision, even when nobody made it.',
    'More sections means more memorable positions.'
  ],
  related: ['peak-end-rule', 'millers-law', 'von-restorff-effect', 'continuity'],
  source: ['H. Ebbinghaus, Über das Gedächtnis, 1885.', 'B. B. Murdock, “The serial position effect of free recall”, Journal of Experimental Psychology, 1962.', 'M. Glanzer and A. R. Cunitz, “Two storage mechanisms in free recall”, 1966.']
},
{
  id: 'zeigarnik-effect', chapter: 'memory', title: 'Zeigarnik Effect', layout: 'split', demo: 'zeigarnik',
  keywords: 'unfinished incomplete progress checklist onboarding resume ovsiankina motivation',
  line: 'An unfinished task keeps tugging at us, so show people what’s left and make it easy to return.',
  what: [
    'The episode ends as the door opens and we don’t see who is there. You had planned to go to bed. Instead you’re reaching for the remote, because something has been left open.',
    'In the 1920s, Bluma Zeigarnik, a student of Kurt Lewin in Berlin, reported that people remembered interrupted tasks better than completed ones. The story goes that the idea came from waiters who could recall unpaid orders in detail and forgot them as soon as the bill was settled.'
  ],
  why: [
    'Most products involve tasks that can’t be finished in one sitting. People are interrupted, run out of time, or need a document from another room. Whether they come back depends largely on whether the unfinished thing is visible and easy to pick up.',
    'It’s also a principle where the evidence has shifted, so it pays to know which part of it you’re relying on.'
  ],
  psychology: [
    'Lewin’s idea was that starting a task sets up a kind of tension that is released on completion. It’s an attractive theory, but the memory claim has been hard to reproduce. A 2025 meta-analysis by Romain Ghibellini and Beat Meier found no general memory advantage for unfinished tasks.',
    'The same analysis did support a related finding by Zeigarnik’s colleague Maria Ovsiankina: people tend to resume a task they’ve started when they get the chance. For designers, that is the part worth building on. Don’t count on people remembering. Help them to resume.'
  ],
  behaviour: [
    'A visible gap invites action. People will add a photo to move a profile from “almost complete” to “complete”, even when they had no need for one. That’s useful when the steps help them, and unpleasant when the steps only help you.'
  ],
  examples: [
    { name: 'Netflix', text: '“Continue watching” keeps unfinished films near the top of the home screen, with a bar showing how far you got. It remembers so you don’t have to.' },
    { name: 'LinkedIn', text: 'Its profile guidance has long shown how complete your profile is and suggested the next thing to add. A single concrete step is easier to take than “improve your profile”.' },
    { name: 'Duolingo', text: 'Units appear as a path with finished and unfinished steps. The path is motivating, and the pressure around streaks shows how close motivation sits to nagging.' }
  ],
  good: { title: 'A draft that waits', text: '“You’ve completed 3 of 5 sections. About 4 minutes left. Next: Employment.” One button takes you to the exact field you stopped at.' },
  bad: { title: 'A progress bar that can’t be finished', text: 'A profile stuck at 90% because the final item is “Invite 10 contacts”. The open loop now serves the company, and the person feels it.' },
  apply: [
    { t: 'Show what’s done and what’s left', d: 'A checklist beats a percentage, because it says which step comes next.' },
    { t: 'Save automatically and say so', d: 'People leave more calmly, and return more often, when they know nothing will be lost.' },
    { t: 'Return people to the exact spot', d: 'Resume at the paragraph, field or timestamp, not at the start of the section.' },
    { t: 'Give credit for what exists', d: 'If someone already signed up, mark that step as done. Beginning at one of five feels better than zero of four.' }
  ],
  mistakes: [
    { m: 'Manufacturing loose ends', f: 'Red dots for nothing, fake “1 new message”, endless levels. They work briefly and teach people to ignore you.' },
    { m: 'Showing progress without an end', f: 'A bar is a promise that there’s a finish line. If the task has no end, show recent activity instead.' },
    { m: 'Making optional steps look compulsory', f: 'Label them as optional and let people dismiss them. A completed state should be reachable without giving up more than they want to.' }
  ],
  best: [
    'Keep lists of steps short enough to finish in one go.',
    'Celebrate completion once, then get out of the way.',
    'Send reminders only for tasks the person cares about, and make them easy to stop.',
    'Express progress in words as well as graphics.'
  ],
  limits: [
    'If someone never wanted the task, showing it as unfinished won’t create the wish. It creates irritation.',
    'Be careful where open loops can cause distress, such as health tracking or debt. Also consider work tools: unfinished tasks that follow people into the evening aren’t a success.'
  ],
  takeaways: [
    'People tend to resume what they’ve started, if you make it easy.',
    'The famous memory claim is shaky, so don’t rely on people remembering.',
    'Every open loop should be worth closing for the person, not only for you.'
  ],
  related: ['closure', 'peak-end-rule', 'visibility-status', 'doherty-threshold'],
  source: ['B. Zeigarnik, “Über das Behalten von erledigten und unerledigten Handlungen”, Psychologische Forschung, 1927.', 'R. Ghibellini and B. Meier, “Interruption, recall and resumption: a meta-analysis of the Zeigarnik and Ovsiankina effects”, Humanities and Social Sciences Communications, 2025.']
},
{
  id: 'peak-end-rule', chapter: 'memory', title: 'Peak-End Rule', layout: 'dark', demo: 'peakend', demoFirst: true,
  keywords: 'emotion journey map kahneman ending confirmation memory moment delight',
  line: 'People judge an experience by its most intense moment and by how it ended.',
  what: [
    'Think of a holiday you enjoyed. You’re probably not averaging every hour of it. You’re thinking of one evening, one view, and perhaps the journey home. The hours in the airport queue have been quietly edited out.',
    'Daniel Kahneman and his colleagues tested this in 1993 with cold water. People put a hand in painfully cold water for a minute. In another trial they did the same, then kept it in for thirty seconds more while the water warmed very slightly. More pain in total, but a better ending. When asked which to repeat, most chose the longer one.'
  ],
  why: [
    'Teams tend to improve everything a little. This rule suggests looking for the worst moment and the final one, because those are what people will base their verdict on, and what they’ll tell a friend.',
    'It’s encouraging, too. You may not be able to make a tax return enjoyable, but you can take away its most frightening moment and end it well.'
  ],
  psychology: [
    'Kahneman separated the experiencing self, which lives through each moment, from the remembering self, which keeps the story. The remembering self is a poor statistician. It holds on to intensity and endings and largely ignores how long things lasted, a pattern called duration neglect.',
    'A strong emotion marks a moment as worth keeping. The ending matters because it’s when we find out how the story turned out.'
  ],
  behaviour: [
    'Whether people return, recommend or complain depends on the remembered experience. A smooth ten-minute checkout that ends in “Something went wrong” is remembered as a failure. An awkward one that ends with a clear confirmation is remembered as fine.'
  ],
  examples: [
    { name: 'Spotify Wrapped', text: 'Each December, a year of ordinary listening is turned into one vivid, shareable story. It gives the year both a peak and an end.' },
    { name: 'Uber', text: 'The ride ends when you get out. There’s no fumbling for cash at the kerb, because payment happens in the background, so the least pleasant part of a taxi ride no longer comes last.' },
    { name: 'Mailchimp', text: 'Sending a campaign to thousands of people is a tense moment. For years a cartoon high five marked the send, admitting the tension and turning it into relief.' }
  ],
  good: { title: 'An ending with a next step', text: '“You’re booked. We’ve emailed your tickets. Doors open at 7, and here’s how to get there.” The last screen answers the next three questions.' },
  bad: { title: 'An ending that asks for more', text: 'The order goes through, and the final screen is an advert, a survey and a request to install the app. The relief lasted half a second.' },
  apply: [
    { t: 'Map the emotional line', d: 'Plot how people feel at each step of the journey. Work on the lowest point and the last point first.' },
    { t: 'Design the confirmation screen properly', d: 'It’s often the last thing anyone designs and the last thing users see. Say what happened, what comes next and what to do if something is wrong.' },
    { t: 'Turn a low peak around', d: 'An error handled with real care can become the moment people remember fondly.' },
    { t: 'Take care over goodbyes', d: 'A simple, respectful cancellation is an ending as well, and people do come back.' }
  ],
  mistakes: [
    { m: 'Adding confetti to a bad flow', f: 'A cheerful ending doesn’t erase a terrible middle if the middle was the peak. Fix the worst moment first.' },
    { m: 'Asking for a rating at the wrong time', f: 'Interrupting a task to ask how it’s going creates a new low point. Wait until the person has what they came for.' },
    { m: 'Assuming the end is your last screen', f: 'For a delivery, the end is the box arriving. For a refund, it’s the money in the account. Design those as well.' }
  ],
  best: [
    'Ask people a day or two later what they remember, not only right after the test.',
    'Remove negative peaks before inventing positive ones.',
    'Keep celebration in proportion. A bill payment needs clarity, not fireworks.',
    'End support conversations by confirming what was solved.'
  ],
  limits: [
    'It describes episodes with a clear beginning and end. A tool that’s open all day is judged more by its general reliability than by any particular moment.',
    'It’s not permission to neglect the rest. People live through every minute, even the ones they won’t remember, and someone who gives up halfway never reaches your lovely ending.'
  ],
  takeaways: [
    'Memory keeps the peak and the end, and mostly forgets the length.',
    'Fix the worst moment, then finish well.',
    'Your confirmation screen deserves a real design.'
  ],
  related: ['serial-position-effect', 'zeigarnik-effect', 'error-recovery', 'aesthetic-usability-effect'],
  source: ['D. Kahneman, B. L. Fredrickson, C. A. Schreiber and D. A. Redelmeier, “When more pain is preferred to less: Adding a better end”, Psychological Science, 1993.']
});
