UXP.principles.push(
{
  id: 'hicks-law', chapter: 'interaction', title: 'Hick’s Law', layout: 'split', demo: 'hick',
  keywords: 'choice options decision time menu overload hyman reduce paradox',
  line: 'The more options you put in front of someone, the longer they take to pick one.',
  what: [
    'You are standing at a food counter with a queue behind you. The board lists four soups and you order in a second. Now imagine it lists forty dishes in no particular order. Nothing about your hunger has changed, but you’re stuck, and the person behind you has started to sigh.',
    'In 1952 the psychologist William Edmund Hick measured this with lamps and keys, and Ray Hyman extended the work a year later. Reaction time grew with the number of equally likely choices. It didn’t grow in a straight line, though. It followed a logarithm, so going from two options to four hurts more than going from twenty to twenty-two.'
  ],
  why: [
    'Every option you add is paid for by everyone who doesn’t want it. A menu item that serves one person in a hundred still has to be seen, considered and dismissed by the other ninety-nine.',
    'Slow decisions also compound. A single hesitation is trivial, but a checkout with nine of them is where people put the phone down.'
  ],
  psychology: [
    'One way to read the curve is that we don’t weigh options one by one. We split the set, discard half, and split again. That is why organised options are so much easier than disorganised ones: good categories do the first few cuts for us.',
    'The law describes choices where people already know what each option means. When options are unfamiliar or hard to compare, people have to evaluate them as well, and the time climbs well beyond what the formula predicts.'
  ],
  behaviour: [
    'Faced with too much, people reach for shortcuts. They take the default, the first item, the one marked “popular”, or nothing at all. If you see one option chosen far more often than its merits deserve, you may be looking at fatigue rather than preference.'
  ],
  examples: [
    { name: 'Google', text: 'The search homepage has stayed famously sparse for decades while the company behind it grew to offer hundreds of services. One box, one obvious next action.' },
    { name: 'Netflix', text: 'The catalogue is vast, so the homepage never shows it as one list. It cuts it into named rows, each a small decision. A “Top 10” row is a way of saying: start here.' },
    { name: 'Apple TV Remote', text: 'A remote with a handful of buttons moves the complexity onto the screen, where options can appear only when they are relevant. Compare it with a universal remote, which shows you every possible choice all the time.' }
  ],
  good: { title: 'Three plans, one recommended', text: 'Each plan is described by who it suits. The full feature comparison is a click away for the few people who need it.' },
  bad: { title: 'Seven plans and a matrix', text: 'Forty rows of ticks and crosses, with names like Core, Plus and Pro+. Everyone reads it, nobody understands it, and support answers the same question all day.' },
  apply: [
    { t: 'Give each screen one main action', d: 'Secondary actions can exist, but they shouldn’t compete for the same attention.' },
    { t: 'Reveal in stages', d: 'Show the common options first and keep the rest behind a clearly named control. This is progressive disclosure.' },
    { t: 'Group long lists', d: 'If you can’t shorten the list, give it headings that match how people think about the contents.' },
    { t: 'Choose a sensible default', d: 'A good default turns a decision into a confirmation. Make sure it’s the right one for the person, not just for you.' }
  ],
  mistakes: [
    { m: 'Hiding things and calling it simple', f: 'Moving twelve items behind a vague “More” doesn’t remove the decision. It adds a guess in front of it. Cut or group before you hide.' },
    { m: 'Applying the law to lists people search', f: 'Finding your country in an alphabetical list is scanning, not choosing. Two hundred items are fine there if the order is predictable and you can type to jump.' },
    { m: 'Splitting one decision into ten screens', f: 'Fewer options per step helps only if each step feels meaningful. Ten trivial questions can be more tiring than one clear form.' }
  ],
  best: [
    'Count the decisions in a flow, not just the clicks.',
    'Remove the options nobody uses before redesigning the ones they do.',
    'Label choices by outcome, so they can be compared at a glance.',
    'Keep frequent choices in a stable position so people stop needing to decide.'
  ],
  limits: [
    'Experts are a real exception. Someone who uses a tool all day no longer chooses from the toolbar, they reach for a known position. A dense trading screen or audio mixer can be right for them and terrible for a visitor.',
    'Fewer is not always better, either. If the option someone needs isn’t there, their decision time is the least of your problems.'
  ],
  takeaways: [
    'Decision time rises with the number and the difficulty of the options.',
    'Structure can help as much as subtraction.',
    'Finding a known item is a different task from choosing between unknown ones.'
  ],
  related: ['millers-law', 'occams-razor', 'teslers-law', 'von-restorff-effect'],
  source: ['W. E. Hick, “On the rate of gain of information”, Quarterly Journal of Experimental Psychology, 1952.', 'R. Hyman, “Stimulus information as a determinant of reaction time”, Journal of Experimental Psychology, 1953.']
},
{
  id: 'fitts-law', chapter: 'interaction', title: 'Fitts’s Law', layout: 'dark', demo: 'fitts', demoFirst: true,
  keywords: 'target size distance tap click button touch thumb pointer movement reach',
  line: 'Big, near targets are quick to hit. Small, distant ones are slow, and people miss them.',
  what: [
    'Try pressing a lift button while holding two bags of shopping. A palm-sized button is no trouble. A flush little circle the width of a pencil takes aim, and probably a second attempt.',
    'Paul Fitts studied this in 1954 by having people tap a stylus back and forth between two metal plates. He found that the time to reach a target depends on the relationship between how far away it is and how wide it is. Double the distance and double the width, and the task is about as hard as it was before.'
  ],
  why: [
    'Every tap in your product is a tiny feat of aiming, repeated thousands of times by people on trains, with cold hands, with a tremor, or with a child on one arm. Small targets don’t just slow them down. They cause errors, and errors cost far more than milliseconds.',
    'It’s also one of the few principles you can check with a ruler, which makes it a useful thing to bring to a design review.'
  ],
  psychology: [
    'Reaching has two phases. First comes a fast, ballistic throw in roughly the right direction. Then comes a slower series of corrections guided by the eye. Small targets need more correction, and long distances make the first throw less accurate.',
    'Screen edges change the maths for a mouse. The pointer stops at the edge no matter how hard you throw it, so a target there is effectively very deep. Touchscreens don’t get that bonus, because your finger doesn’t stop at the glass.'
  ],
  behaviour: [
    'People slow down when they expect to miss. You can watch it in usability sessions: the hand hovers, the thumb is replaced by an index finger, the phone is pulled closer. When a destructive action sits right beside a common one, some of that care turns into avoidance.'
  ],
  examples: [
    { name: 'macOS menu bar', text: 'The menu bar is fixed to the very top of the screen, so you can fling the pointer upwards and land on it without braking. A menu bar inside a window has to be aimed at.' },
    { name: 'Apple and Google touch guidance', text: 'Apple’s guidelines have long recommended tap targets of at least 44 by 44 points, and Material Design recommends 48 by 48 dp. WCAG 2.2 sets a minimum of 24 by 24 CSS pixels at level AA, with some exceptions for spacing.' },
    { name: 'Spotify', text: 'Play is by far the largest control on the now-playing screen. Shuffle and repeat are smaller and sit further out. The sizes follow how often each one is needed.' }
  ],
  good: { title: 'The whole row is the target', text: 'In a settings list, tapping the label, the empty space or the switch all do the same thing. The visible switch is small, and the area that responds is not.' },
  bad: { title: 'The cookie banner cross', text: 'A 12-pixel cross in the corner, right beside a large “Accept all”. The size difference is doing persuasion, and it shuts out people with limited dexterity.' },
  apply: [
    { t: 'Extend the hit area, not the drawing', d: 'Use padding to make a 20-pixel icon respond across 44 pixels. The design stays light and the target becomes generous.' },
    { t: 'Put the next action near the last one', d: 'After someone fills in a field, the button they need should be close by, not at the far corner of the page.' },
    { t: 'Design for the thumb', d: 'On large phones, the bottom of the screen is easier to reach than the top. Put frequent actions there.' },
    { t: 'Use distance on purpose', d: 'Keep “Delete” away from “Save”. Making something slightly harder to hit is a valid use of the law.' }
  ],
  mistakes: [
    { m: 'Making only the text clickable', f: 'If something looks like a card, a row or a button, the entire shape should respond.' },
    { m: 'Packing icon buttons edge to edge', f: 'Large targets that touch still cause mis-taps. Leave a gap, especially between actions with different consequences.' },
    { m: 'Making everything huge', f: 'If every target is large, distances grow and hierarchy vanishes. Size should follow frequency and importance.' }
  ],
  best: [
    'Aim for at least 44 by 44 CSS pixels for touch, and treat 24 by 24 as an absolute floor.',
    'Attach labels to checkboxes and radio buttons so both are clickable.',
    'Test on a real phone, one-handed, while walking.',
    'Give dangerous actions distance as well as a confirmation.'
  ],
  limits: [
    'The law describes a single pointing movement towards a target you’ve already found. It says nothing about how long the finding takes, so a huge button in an unexpected place can still be slow.',
    'It also doesn’t apply to keyboard, voice or switch users, who don’t aim at all. For them, focus order and clear names do the same job.'
  ],
  takeaways: [
    'Time to hit a target depends on distance and size together.',
    'The clickable area matters more than the visible one.',
    'Small targets punish some people far more than others.'
  ],
  related: ['doherty-threshold', 'proximity', 'error-prevention', 'hicks-law'],
  source: ['P. M. Fitts, “The information capacity of the human motor system in controlling the amplitude of movement”, Journal of Experimental Psychology, 1954.', 'WCAG 2.2, Success Criterion 2.5.8 Target Size (Minimum), W3C.']
},
{
  id: 'doherty-threshold', chapter: 'interaction', title: 'Doherty Threshold', layout: 'split', demo: 'doherty',
  keywords: 'speed latency performance response time 400ms loading skeleton optimistic feedback wait',
  line: 'When a system answers in under about 400 milliseconds, people stay in the flow of what they’re doing.',
  what: [
    'Conversation has a rhythm. If you ask a friend something and they answer straight away, you carry on. If they pause for three seconds each time, you start wondering whether they’re listening, and then what you were talking about.',
    'In 1982, when a two-second response was widely considered good enough, Walter Doherty and Arvind Thadhani of IBM argued that it wasn’t. Their figures showed programmers getting through far more work as response times dropped below that, and the 400-millisecond mark became attached to Doherty’s name.'
  ],
  why: [
    'The old assumption was that people use a delay to think about their next step. IBM’s argument was the reverse: the delay breaks up the thinking. A person holds a short sequence of intentions in mind, and each wait lets some of it slip.',
    'That makes speed a design matter and not only an engineering one. You decide what appears first, what can be assumed, and what someone sees while the rest arrives.'
  ],
  psychology: [
    'Our sense of cause and effect has a short window. Around a tenth of a second, a response feels like something we did ourselves. Up to about a second we notice the delay but keep our train of thought. Beyond ten seconds most of us have gone to do something else. These bands come from response-time research going back to Robert Miller in 1968, and Nielsen later popularised them.',
    'Waiting is also elastic. Unexplained waits feel longer than explained ones, and idle waits feel longer than occupied ones. You can’t always shorten the clock, but you can often change the experience of it.'
  ],
  behaviour: [
    'When nothing happens, people press again. That’s how double orders and duplicate comments are born. When delays are constant they adapt in worse ways: batching up tasks, avoiding features, keeping a second tab open.'
  ],
  examples: [
    { name: 'Google Search', text: 'Suggestions update as you type, so the system seems to respond to each letter. By the time you press Enter, you’ve often already chosen.' },
    { name: 'Google Docs', text: 'Your letters appear at once, and saving happens in the background with a quiet status message. You never wait for a server to agree that you typed something.' },
    { name: 'Messaging apps', text: 'In WhatsApp and similar apps, your message lands in the conversation the moment you send it. A small mark shows its real delivery status later. That is an optimistic interface.' }
  ],
  good: { title: 'The interface answers first', text: 'Tapping “Save” changes the button immediately and the item appears in the list. If the server later refuses, the item is marked and offers a retry.' },
  bad: { title: 'The silent button', text: 'Tapping “Save” does nothing for two seconds. People tap again. Two copies are saved, and the support team writes an article about it.' },
  apply: [
    { t: 'Acknowledge within 100 milliseconds', d: 'Even if the work takes longer, the control should change state straight away.' },
    { t: 'Assume success when failure is rare and reversible', d: 'Likes, tags, sorting and drafts are good candidates. Payments are not.' },
    { t: 'Match the indicator to the wait', d: 'Under a second, show nothing extra. For a few seconds, show a skeleton or spinner. Beyond that, show real progress and what is happening.' },
    { t: 'Start work early', d: 'Begin uploading while the caption is still being written. Fetch the likely next page before it’s asked for.' }
  ],
  mistakes: [
    { m: 'Showing a spinner for everything', f: 'A spinner that flashes for 150 milliseconds makes a fast app feel nervous. Delay it slightly so it only appears when there’s something to wait for.' },
    { m: 'Long animations between states', f: 'A 600-millisecond transition is a delay you built by hand. Keep functional motion short, and never make someone wait for it to finish.' },
    { m: 'Faking progress', f: 'A bar that races to 90% and sits there teaches people not to believe it. If you can’t measure progress, describe the step instead.' }
  ],
  best: [
    'Set a response budget for key interactions and test it on a slow phone.',
    'Keep the page usable while part of it is loading.',
    'Say what is happening in any wait longer than a couple of seconds.',
    'Prevent accidental repeats by changing the button state on the first press.'
  ],
  limits: [
    'The number is a practical target, not a biological constant. Nothing in the brain switches off at 401 milliseconds.',
    'Sometimes a pause helps. Moving money, deleting an account or submitting an exam benefits from a deliberate beat. An answer that arrives suspiciously fast can also seem careless, which is why some services show the checks they’re running.'
  ],
  takeaways: [
    'Fast responses protect a person’s train of thought.',
    'Acknowledge instantly, even when the work takes time.',
    'Perceived speed is something you can design.'
  ],
  related: ['visibility-status', 'fitts-law', 'zeigarnik-effect', 'teslers-law'],
  source: ['W. J. Doherty and A. J. Thadhani, “The Economic Value of Rapid Response Time”, IBM, 1982.', 'R. B. Miller, “Response time in man-computer conversational transactions”, AFIPS, 1968.']
},
{
  id: 'teslers-law', chapter: 'interaction', title: 'Tesler’s Law', layout: 'wide', demo: 'tesler',
  keywords: 'complexity conservation simplicity defaults automation larry tesler irreducible',
  line: 'Every task has some complexity that can’t be removed. The only question is who deals with it.',
  what: [
    'Booking a flight will always involve a date, a place, a passenger and a payment. You can make the form beautiful, but you can’t make those facts disappear. You can only choose who works them out.',
    'Larry Tesler, who worked on early graphical interfaces at Xerox PARC and Apple, called this the conservation of complexity. Push on it in one place and it comes out in another. If the software doesn’t absorb it, the person will.'
  ],
  why: [
    'It changes the question from “how do we make this simple?” to “who should be carrying this?”. That’s a much better argument to have, because it exposes the trade honestly.',
    'Tesler’s own reasoning was about scale. An engineer might spend an extra week removing a small annoyance, and otherwise a very large number of people will each spend a little of their life on it, over and over.'
  ],
  psychology: [
    'Cognitive load theory draws a similar line. Intrinsic load belongs to the task itself. Extraneous load comes from how the task is presented. Good design strips away the second kind and finds a sensible home for the first.',
    'There’s a limit to how much should be hidden, however. People need enough of a model to notice when something is wrong. If the system does all the thinking invisibly, they can’t correct it.'
  ],
  behaviour: [
    'When complexity is pushed onto people, they build workarounds: sticky notes, spreadsheets, a colleague who “knows how it works”. When too much is hidden, you see the opposite problem. People repeat actions or distrust results because they can’t tell what was done for them.'
  ],
  examples: [
    { name: 'Amazon 1-Click', text: 'Address, card and delivery preferences didn’t vanish from the order. Amazon stored them once and carried them from then on, so buying took a single press.' },
    { name: 'Gmail', text: 'Mail has to be addressed to an exact string of characters. Autocomplete lets you type three letters of a name and takes responsibility for the rest.' },
    { name: 'Apple Wallet', text: 'A boarding pass shows up on the lock screen around the time you need it. Working out when and where it’s relevant is still a complicated job. You just don’t do it.' }
  ],
  good: { title: 'The card form that already knows', text: 'You type a card number and the form recognises the card type, formats the digits and moves on. Nobody has to choose “Visa” from a list.' },
  bad: { title: 'The date in the required format', text: '“Enter date as DD-MMM-YYYY.” Parsing a date is a solved problem for software. Here it has been handed to every person who ever uses the form.' },
  apply: [
    { t: 'Ask what the system already knows', d: 'Location, previous answers, the file’s own metadata, the time zone. Don’t ask people for anything you can work out reliably.' },
    { t: 'Turn questions into confirmations', d: '“Deliver to your home address?” is easier than an empty form, and people can still say no.' },
    { t: 'Keep the hidden work visible on request', d: 'Show what was assumed and let people change it. A small “Edit” is often enough.' },
    { t: 'Give experts the controls back', d: 'A photographer wants the aperture. Offer an automatic mode and a manual one instead of a compromise between them.' }
  ],
  mistakes: [
    { m: 'Simplifying the screen and complicating the task', f: 'Removing a field that people need just moves the work to an email or a phone call. Follow the task all the way to the end before calling it simpler.' },
    { m: 'Automating a guess', f: 'If the system is only right some of the time, suggest rather than act. Undoing a wrong assumption is often more work than answering the question.' },
    { m: 'Using the law as an excuse', f: '“It’s a complex domain” explains the intrinsic part only. Most of the difficulty in most enterprise tools is extraneous.' }
  ],
  best: [
    'Map each step of a task and mark who does it today: the person or the system.',
    'Move work to the system when it is frequent, tedious and predictable.',
    'Leave decisions that involve judgement or values with the person.',
    'Budget engineering time for removing user effort, not only for adding features.'
  ],
  limits: [
    'Total complexity isn’t literally constant. Some of it really can be deleted, because a surprising number of steps exist for reasons nobody remembers. Look for those before you start moving things around.',
    'In learning tools and creative ones, the effort can be the point. Taking it away takes away the value.'
  ],
  takeaways: [
    'Irreducible complexity goes somewhere. Decide where.',
    'A little work for the team can save a lot of work for everyone else.',
    'Automate the tedious parts and keep people in charge of the judgement.'
  ],
  related: ['postels-law', 'occams-razor', 'hicks-law', 'flexibility-efficiency'],
  source: ['Larry Tesler, interviewed in Dan Saffer, Designing for Interaction, New Riders, 2006.']
});
