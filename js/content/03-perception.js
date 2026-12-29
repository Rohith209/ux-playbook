UXP.principles.push(
{
  id: 'proximity', chapter: 'perception', group: 'Gestalt', title: 'Proximity', layout: 'split', demo: 'proximity', demoFirst: true,
  keywords: 'gestalt spacing grouping whitespace layout distance forms labels',
  line: 'Things that sit close together look like they belong together.',
  what: [
    'Look at people waiting on a railway platform. Nobody tells you which ones are travelling together, but you know. Two are standing shoulder to shoulder, one is four metres away. The gap did the explaining.',
    'Interfaces work the same way. Before anyone reads a label, they have already sorted the screen into clusters using nothing but distance. If your spacing matches your meaning, the layout explains itself.'
  ],
  why: [
    'Whitespace is the cheapest structural tool you have. It groups without adding a line, a box or a colour, so it leaves nothing extra to look at.',
    'It’s also the easiest to get wrong without noticing. Even spacing looks tidy in a design file, but it says that everything on the screen is equally related to everything else.'
  ],
  psychology: [
    'Max Wertheimer described this in 1923, along with several other grouping principles, using little more than rows of dots. He showed that we don’t see dots and then infer groups. We see groups first.',
    'What matters is relative distance, not absolute distance. Sixteen pixels reads as “together” if the next gap is forty, and as “apart” if the next gap is four.'
  ],
  behaviour: [
    'People scan by cluster. They pick a group that looks promising and ignore the others entirely. If an important control has drifted away from the thing it affects, it might as well be on another page.'
  ],
  examples: [
    { name: 'Google Search', text: 'Each result is a tight bundle of site name, title and snippet, followed by a larger gap. There’s no need for boxes around the results, because the spacing already separates them.' },
    { name: 'Apple’s Settings app', text: 'Rows about the same subject are stacked together, then a gap, then the next stack. A long list of settings becomes a handful of neighbourhoods.' },
    { name: 'Printed menus', text: 'A dish, its description and its price sit together with space around them. Move the price halfway to the next dish and you’d hesitate every time.' }
  ],
  good: { title: 'Label near its own field', text: 'Four pixels between a label and its input, twenty-four before the next label. You could blur the text and still know what goes with what.' },
  bad: { title: 'Label floating in the middle', text: 'Sixteen pixels above and sixteen below. On a long form, people fill the second name into the first field and don’t understand why it was rejected.' },
  apply: [
    { t: 'Use a spacing scale with clear steps', d: 'If related items are 8 apart, make groups at least 24 apart. A gap has to be noticeably bigger to read as a break.' },
    { t: 'Attach headings to what follows', d: 'The space above a heading should be clearly larger than the space beneath it.' },
    { t: 'Keep errors beside the field', d: 'A message at the top of the page has to be matched back to the problem. One next to the field doesn’t.' },
    { t: 'Try distance before decoration', d: 'Before adding a divider or a card, increase the gap. Often that’s enough.' }
  ],
  mistakes: [
    { m: 'Uniform spacing everywhere', f: 'Consistent doesn’t mean identical. Use a consistent system with at least two or three distinct distances.' },
    { m: 'Losing the groups on mobile', f: 'When columns stack, side-by-side gaps become vertical ones. Check that the groups survive at every width.' },
    { m: 'Accidental groups', f: 'A “Delete account” link that happens to land under “Save changes” now looks related to it. Look at what your gaps are implying.' }
  ],
  best: [
    'Squint at the screen, or blur it, and check that the clusters match the content.',
    'Make the space inside a group smaller than the space around it.',
    'Group controls with the thing they control.',
    'Reflect the same grouping in the markup, with fieldsets, lists and headings, so it isn’t only visual.'
  ],
  limits: [
    'Proximity can be overruled. A shared background or a connecting line usually wins over distance, so if a layout must be dense, use those instead.',
    'In very dense expert tools there may not be room for generous gaps. Alignment and subtle dividers can carry the grouping there.'
  ],
  takeaways: [
    'Distance is read before words are.',
    'What matters is the ratio between gaps, not their size.',
    'Space can often replace a border.'
  ],
  related: ['common-region', 'similarity', 'millers-law', 'occams-razor'],
  source: ['M. Wertheimer, “Untersuchungen zur Lehre von der Gestalt II”, Psychologische Forschung, 1923.']
},
{
  id: 'similarity', chapter: 'perception', group: 'Gestalt', title: 'Similarity', layout: 'wide', demo: 'similarity',
  keywords: 'gestalt color shape size consistency buttons links visual language',
  line: 'Things that look alike are assumed to do alike.',
  what: [
    'In a football match you never wonder who is on which team. Twenty-two people are scattered over a large field, constantly moving and mixing, and one shared property, the colour of a shirt, sorts them instantly.',
    'On a screen, shared colour, shape, size or typeface does the same. If three things are blue and underlined and one of them is a link, people will try to click all three.'
  ],
  why: [
    'Similarity lets you teach once. After someone has pressed one filled blue button, they know how the next one behaves, even on a page they have never seen. A design system is largely this principle, written down.',
    'It works in reverse, too. When two things look the same but behave differently, you’ve told the person something untrue.'
  ],
  psychology: [
    'Certain features, such as colour, orientation and size, are picked up very early in visual processing and across the whole field of view at once. That’s why similar items seem to link up across a distance, in a way that proximity alone can’t manage.',
    'The features aren’t equally strong. Colour tends to beat shape when the two compete, which you can check for yourself in the demonstration on this page.'
  ],
  behaviour: [
    'People build rules from very few examples. Two or three grey, non-clickable labels are enough to teach them that grey means “not a control”. They’ll then walk straight past the grey button.'
  ],
  examples: [
    { name: 'Google Calendar', text: 'Each calendar has its own colour. Events for work and home can overlap all week, and you can still see one of them as a single set.' },
    { name: 'Spotify', text: 'Artist images are round while albums and playlists are square. You know what kind of thing you’re looking at before reading its name.' },
    { name: 'Transit maps', text: 'A line that wanders through forty stations is still one line, because it never changes colour.' }
  ],
  good: { title: 'One look for each role', text: 'All primary buttons share one treatment, all secondary buttons another, and links a third. A newcomer learns the scheme by the second screen.' },
  bad: { title: 'Tags that look like buttons', text: 'Status labels and action buttons are both small grey pills. People tap “Pending” expecting something to happen, then hesitate over the real buttons.' },
  apply: [
    { t: 'Reserve your action colour', d: 'If blue means “you can press this”, don’t also use it for headings and decorative icons.' },
    { t: 'Vary only when meaning varies', d: 'A different corner radius or weight should tell people something. If it doesn’t, make it the same.' },
    { t: 'Repeat layouts for repeated content', d: 'When every product tile has its price in the same place, comparing them becomes a glance.' },
    { t: 'Pair colour with a second cue', d: 'Add an icon, shape or label, because not everyone can tell your colours apart.' }
  ],
  mistakes: [
    { m: 'Relying on colour alone', f: 'Roughly one man in twelve has some form of colour vision deficiency. Use shape or text as well, which WCAG also requires.' },
    { m: 'Styling by page instead of by role', f: 'When each team designs its own “special” button, similarity stops carrying meaning. Define roles and stick to them.' },
    { m: 'Making everything match', f: 'If the destructive button looks exactly like the safe one, similarity is now working against you.' }
  ],
  best: [
    'Define what each colour, shape and weight means, then hold to it.',
    'Audit a few screens by asking of every element: what does this look like it does?',
    'Make differences obvious. A shade that is 5% darker is noise, not a signal.',
    'Check grouping in greyscale.'
  ],
  limits: [
    'Similarity is weaker than enclosure and connection. If two similar items sit in different boxes, the boxes win.',
    'It’s also the thing to break when you want attention. The Von Restorff effect only works because everything else is similar.'
  ],
  takeaways: [
    'Same look, same behaviour.',
    'People learn visual rules quickly, including wrong ones.',
    'Never let colour carry meaning alone.'
  ],
  related: ['von-restorff-effect', 'consistency-standards', 'proximity', 'common-region'],
  source: ['M. Wertheimer, “Untersuchungen zur Lehre von der Gestalt II”, Psychologische Forschung, 1923.']
},
{
  id: 'common-region', chapter: 'perception', group: 'Gestalt', title: 'Common Region', layout: 'split', demo: 'region',
  keywords: 'gestalt card container border background enclosure panel grouping palmer',
  line: 'Draw a boundary around things and they become a set, whatever else is going on.',
  what: [
    'Put a picnic blanket down on a crowded beach and you’ve made a room. People will walk around it. It has no walls and no roof, just an edge, and everyone respects it.',
    'A border or a tinted background does this on a screen. Whatever is inside belongs together, and whatever is outside doesn’t. The effect is strong enough to override distance: two items far apart in the same box look more related than two neighbours in different boxes.'
  ],
  why: [
    'Regions let you group things that can’t sit close together, or that look nothing alike. A photo, a name, a price and a button become one product because they share a surface.',
    'That strength is also why they’re overused. Boxes are so reliable that it’s tempting to put everything in one, and a page where everything is contained has no structure left.'
  ],
  psychology: [
    'The psychologist Stephen Palmer added common region to the classic list in 1992, long after Wertheimer. One explanation is that our visual system evolved to find objects, and a closed, evenly filled area behaves like one: it has an edge, a surface and things attached to it.',
    'Because the region is seen as an object, we also expect it to act like one. We expect it to move, open or be dismissed as a whole.'
  ],
  behaviour: [
    'People treat a container as a unit of meaning and often as a unit of action. They tap anywhere on a card and expect it to open. They assume a button inside a panel affects only that panel.'
  ],
  examples: [
    { name: 'iPhone notifications', text: 'Each notification is its own rounded slab holding an icon, an app name, a message and a time. Swipe one and the entire slab moves, exactly as its appearance promised.' },
    { name: 'Trello', text: 'Lists are regions that contain smaller regions. You can see at a glance which stage a card is in, because the column literally holds it.' },
    { name: 'Gmail', text: 'The toolbar for a message stays within that message’s area, so you don’t wonder which conversation “Reply” belongs to.' }
  ],
  good: { title: 'One surface, one job', text: 'An order summary has a light tint, and the total and “Place order” sit inside it. The rest of the page is open, so the summary stands out as a unit.' },
  bad: { title: 'Boxes within boxes', text: 'A card inside a panel inside a section, each with its own border and shadow. Four edges separate the reader from one number.' },
  apply: [
    { t: 'Use a region for real objects', d: 'Things that can be opened, moved, selected or deleted as a unit deserve a container.' },
    { t: 'Keep actions within their scope', d: 'Put a control inside the region it affects, and page-wide controls outside every region.' },
    { t: 'Prefer the lightest edge that works', d: 'A small change in background is often enough. Use a border or shadow when you need more.' },
    { t: 'Make the entire card respond', d: 'If the card has one main destination, let the whole surface lead there.' }
  ],
  mistakes: [
    { m: 'Putting everything in cards', f: 'Text, headings and simple lists rarely need a container. Use space first and keep boxes for things that act like objects.' },
    { m: 'Splitting related things with a box', f: 'A filter bar in its own panel can look unconnected to the table below. If they work together, let them share a surface.' },
    { m: 'Boundaries too faint to see', f: 'A 2% tint disappears on a cheap monitor in sunlight. If the grouping matters, it has to survive bad conditions.' }
  ],
  best: [
    'Limit nesting to two levels, and question the second.',
    'Give the inside of a region more padding than the gaps between its contents.',
    'Label regions with a heading so the grouping exists for screen readers as well.',
    'Remove each border in turn and see if anything becomes unclear.'
  ],
  limits: [
    'For long-form reading, regions interrupt. An article in boxes reads like a form.',
    'When items need to be compared across a row, as in a data table, enclosing each one separately makes it harder.'
  ],
  takeaways: [
    'Enclosure is one of the strongest grouping cues available.',
    'A box makes a promise that its contents act as one.',
    'Use it for objects, not as a default.'
  ],
  related: ['proximity', 'similarity', 'aesthetic-minimalist', 'closure'],
  source: ['S. E. Palmer, “Common region: A new principle of perceptual grouping”, Cognitive Psychology, 1992.']
},
{
  id: 'continuity', chapter: 'perception', group: 'Gestalt', title: 'Continuity', layout: 'wide', demo: 'continuity',
  keywords: 'gestalt alignment line flow path carousel stepper reading order grid',
  line: 'The eye follows the smoothest path, and keeps going until something stops it.',
  what: [
    'When two roads cross, you see two roads crossing. You could just as well see four roads meeting at a point, or two bent ones that touch, but you don’t. Your eye takes each line and carries it straight on.',
    'Designers use this every time they align something. A column of left-aligned text has no line down its edge, but you can see one, and it leads you down the page.'
  ],
  why: [
    'Continuity tells people where to look next without an arrow. It connects a row of steps, a line of a chart or a set of thumbnails into a single movement.',
    'It’s also how you hint at what isn’t visible. An image cut off at the edge of the screen suggests that the row carries on, and people reach out to pull it.'
  ],
  psychology: [
    'Edges in the natural world tend to be smooth. A branch that disappears behind a leaf usually comes out the other side in the same direction. A visual system that assumes this will be right most of the time.',
    'So we favour gentle continuation over sharp turns, and we group elements that lie along a line or curve even when their colour or spacing varies.'
  ],
  behaviour: [
    'Aligned things are scanned in one sweep. Every break in alignment is a small stop, where the eye has to find a new starting point. A form with fields at five different left edges feels longer than it is.',
    'The reverse is a real problem. If content lines up perfectly with the bottom of the screen, people think the page has ended.'
  ],
  examples: [
    { name: 'Netflix', text: 'Rows run off the right-hand edge with a poster cut in half. The row obviously continues, so nobody needs a label that says “scroll”.' },
    { name: 'Google Maps', text: 'A route is a single unbroken line over a very busy map. You can trace it through junctions and under labels because it never stops being smooth.' },
    { name: 'Parcel tracking', text: 'Ordered, shipped, out for delivery, delivered. A line through the four dots turns separate facts into one journey with a direction.' }
  ],
  good: { title: 'One strong left edge', text: 'Heading, fields, help text and button all begin on the same line. The eye drops straight down and finishes at the button.' },
  bad: { title: 'A centred form', text: 'Labels, fields and buttons of different widths are all centred. Each row begins somewhere new, so each row has to be found.' },
  apply: [
    { t: 'Align to fewer edges', d: 'Count the distinct left edges on a screen. Taking a few away usually improves it more than any new element.' },
    { t: 'Let scrollable content peek', d: 'Show a slice of the next item, at every screen width, so that the row visibly carries on.' },
    { t: 'Draw steps along a line', d: 'A connected stepper shows order and distance. Loose numbered circles only show quantity.' },
    { t: 'Match visual and DOM order', d: 'If the eye goes left to right, keyboard focus should as well.' }
  ],
  mistakes: [
    { m: 'The false floor', f: 'A full-height hero with nothing breaking the bottom edge hides everything beneath it. Let something cross the line.' },
    { m: 'Broken lines in charts', f: 'Joining points across missing data claims a continuity that isn’t there. Leave a gap or use a dashed segment.' },
    { m: 'Zigzag reading paths', f: 'Alternating image and text, left then right, looks lively but makes people hunt. Use it for a few items, never for twenty.' }
  ],
  best: [
    'Use a grid, and let it be seen in the alignment and not in drawn lines.',
    'Break alignment deliberately, once, to mark something important.',
    'Check that carousels show a partial item on small, medium and large screens.',
    'Follow the reading direction of the language, and mirror it for right-to-left scripts.'
  ],
  limits: [
    'Editorial and exploratory pages sometimes want the eye to stop. A deliberate break creates emphasis, provided the rest of the page is steady enough for it to register.',
    'Endless continuity can be a trap. Infinite scroll takes away the natural stopping points that help people decide they’re finished.'
  ],
  takeaways: [
    'Alignment is an invisible line the eye will follow.',
    'A cut-off item says there is more.',
    'Every break in the line costs a moment, so spend it on purpose.'
  ],
  related: ['closure', 'proximity', 'common-fate', 'serial-position-effect'],
  source: ['M. Wertheimer, “Untersuchungen zur Lehre von der Gestalt II”, Psychologische Forschung, 1923.']
},
{
  id: 'closure', chapter: 'perception', group: 'Gestalt', title: 'Closure', layout: 'dark', demo: 'closure', demoFirst: true,
  keywords: 'gestalt icon logo incomplete shape gap illusion skeleton kanizsa',
  line: 'Give people enough of a shape and they’ll finish it themselves.',
  what: [
    'Children draw a circle in one hurried stroke and the ends rarely meet. No one has ever looked at it and said “that’s a curve”. It’s a circle. You closed it without being asked.',
    'Our eyes are eager to complete things. Show three-quarters of a letter, a face half in shadow, or a triangle suggested by nothing but its corners, and we see the whole. The missing part isn’t noticed as missing.'
  ],
  why: [
    'Closure lets you draw less. An icon needs only the strokes that identify it, and at sixteen pixels every stroke you leave out makes the others clearer.',
    'It also gives people something to do. A shape you complete yourself is slightly more satisfying than one handed to you, which is one reason so many logos leave a gap.'
  ],
  psychology: [
    'We rarely see entire objects in daily life. Things overlap, stand in shadow or are partly out of view, so the brain fills in what’s most likely. The Italian psychologist Gaetano Kanizsa showed how far this goes: in his figures, people see the edges of a bright triangle that isn’t drawn at all.',
    'Filling in depends on two things: enough evidence, and a familiar shape to complete. Take away too much of either and the fragments go back to being fragments.'
  ],
  behaviour: [
    'People respond to the shape they completed, not the one you drew. A grey outline of a page while it loads is already “the page”, and they begin to plan where they will look.',
    'An incomplete figure can also create a mild pull towards finishing. A ring that is nearly closed asks to be closed.'
  ],
  examples: [
    { name: 'The WWF panda', text: 'The top of the head and the back have no outline. A few black patches on white are enough, and almost nobody notices that half the animal isn’t there.' },
    { name: 'Apple Watch activity rings', text: 'A ring with a gap reads as an unfinished circle, not as an arc. The phrase “close your rings” only makes sense because of closure.' },
    { name: 'Skeleton screens', text: 'Apps such as LinkedIn and YouTube show pale blocks where content will appear. The layout looks nearly complete before any of it has arrived.' }
  ],
  good: { title: 'An icon with room to breathe', text: 'A magnifying glass made of one ring and one short line. There’s no reflection, no bevel and no handle detail, and it works at any size.' },
  bad: { title: 'An icon that lost too much', text: 'The outline has been broken for style until a printer could be a drawer or a mailbox. People now rely on the tooltip, if there is one.' },
  apply: [
    { t: 'Remove strokes until it breaks, then go back one', d: 'That’s the simplest version of an icon that still says what it is.' },
    { t: 'Use partial content to suggest more', d: 'A card cut off by the edge is completed in the mind, which works alongside continuity to invite scrolling.' },
    { t: 'Shape skeletons like the real thing', d: 'A placeholder only helps if it matches the layout that replaces it.' },
    { t: 'Drop the full border', d: 'Corner marks or a single edge are often enough to define an area, for example in a camera viewfinder.' }
  ],
  mistakes: [
    { m: 'Assuming everyone fills the gap the same way', f: 'Closure relies on having seen the object before. Show an icon to people without a label and ask what it is.' },
    { m: 'Accidental shapes', f: 'The space between elements can form a figure as well. Look at the negative space, or someone on the internet will do it for you.' },
    { m: 'Skeletons that never resolve', f: 'A promised shape that doesn’t arrive is worse than an honest message. Replace it with an error state after a reasonable time.' }
  ],
  best: [
    'Test icons at their smallest real size, in one colour.',
    'Keep gaps small in relation to the shape.',
    'Pair unfamiliar icons with a text label.',
    'Hide skeletons from screen readers and announce the loading state in words.'
  ],
  limits: [
    'Don’t ask people to complete critical information. A warning, a dose, a price or a status must be stated in full.',
    'People with low vision may not perceive a thin, broken outline as a shape. Control boundaries need contrast and completeness.'
  ],
  takeaways: [
    'The mind completes what the eye is given.',
    'Leave out what people will fill in reliably, and nothing more.',
    'An almost-finished shape invites finishing.'
  ],
  related: ['continuity', 'zeigarnik-effect', 'occams-razor', 'common-region'],
  source: ['G. Kanizsa, “Subjective contours”, Scientific American, 1976.']
},
{
  id: 'common-fate', chapter: 'perception', group: 'Gestalt', title: 'Common Fate', layout: 'split', demo: 'fate',
  keywords: 'gestalt motion animation movement transition drag group direction',
  line: 'Things that move together are seen as one thing.',
  what: [
    'A bird sitting in a tree is nearly invisible. When the flock takes off, you see it at once, and you see it as one flock, not as two hundred birds. Shared movement made it a single object.',
    'On screen, elements that move in the same direction at the same speed fuse in the same way. It doesn’t matter if they look different or sit apart. For as long as they’re moving, they are one.'
  ],
  why: [
    'Interfaces change constantly: menus open, lists reorder, panels slide. Motion is how you explain which parts changed together and where they went. Without it, one arrangement simply replaces another and people have to work out the difference.',
    'It can also mislead. If unrelated elements happen to animate in step, you’ve just told people they’re connected.'
  ],
  psychology: [
    'Movement is among the strongest cues we have for telling objects from their background, for good evolutionary reasons. Something moving as a unit is probably alive, or attached to something that is.',
    'Peripheral vision is especially sensitive to motion. That makes it an excellent way to call attention, and a dreadful thing to leave running in the corner of a page someone is trying to read.'
  ],
  behaviour: [
    'When someone drags a folder and its files travel with it, they stop thinking about the files. They’ve understood the relationship by watching it. The same goes for a panel that slides out of the button that opened it: they know where to send it back.'
  ],
  examples: [
    { name: 'iPhone home screen', text: 'Opening an app makes it grow out of its icon, and closing it returns it to the same spot. The motion ties the two together, so you never lose track of where you are.' },
    { name: 'Google Maps', text: 'When you pan the map, roads, labels and pins travel as one surface. The search bar stays still, so you know it isn’t part of the map.' },
    { name: 'Parallax headers', text: 'Layers moving at different speeds separate into foreground and background. It’s common fate used to create depth.' }
  ],
  good: { title: 'The accordion that pushes', text: 'Opening a section moves everything below it down together. You see one block making room, and nothing seems to have been replaced.' },
  bad: { title: 'The staggered dashboard', text: 'Twelve widgets bounce in one at a time from different directions. Each one asks to be noticed, and none of the movement means anything.' },
  apply: [
    { t: 'Move related parts as one block', d: 'Give a card, its image and its caption the same timing and easing.' },
    { t: 'Start motion where it was triggered', d: 'A menu should grow from its button. It shows cause and effect in a single gesture.' },
    { t: 'Animate reordering', d: 'When a list is sorted, let the items slide to their new places so people can follow the one they care about.' },
    { t: 'Keep fixed things fixed', d: 'Stillness groups, too. Navigation that doesn’t move is clearly separate from content that does.' }
  ],
  mistakes: [
    { m: 'Decorative entrance animations', f: 'If every section fades up while scrolling, motion stops carrying information. Keep it for changes that need explaining.' },
    { m: 'Ignoring reduced motion', f: 'For people with vestibular disorders, large movement can cause real dizziness and nausea. Honour prefers-reduced-motion and replace movement with a simple change of state.' },
    { m: 'Mismatched timing', f: 'If a panel lands 200 milliseconds before its contents, the two look unrelated. Animate them as one.' }
  ],
  best: [
    'Keep interface transitions short, roughly 150 to 300 milliseconds.',
    'Use one direction for one meaning, such as right for deeper and left for back.',
    'Give people a way to pause anything that moves for more than five seconds.',
    'Make sure the grouping is still clear when everything is still.'
  ],
  limits: [
    'Motion disappears. It’s good at explaining a change and bad at expressing a permanent relationship, so back it up with proximity or a region.',
    'In tools used all day, even a well-made animation becomes a toll. Shorten or remove it for frequent actions.'
  ],
  takeaways: [
    'Shared movement creates a group instantly.',
    'Use motion to explain change, not to decorate it.',
    'Always provide a still version.'
  ],
  related: ['continuity', 'similarity', 'visibility-status', 'doherty-threshold'],
  source: ['M. Wertheimer, “Untersuchungen zur Lehre von der Gestalt II”, Psychologische Forschung, 1923.', 'WCAG 2.2, Success Criterion 2.2.2 Pause, Stop, Hide, W3C.']
},
{
  id: 'aesthetic-usability-effect', chapter: 'perception', title: 'Aesthetic-Usability Effect', layout: 'wide', demo: 'aesthetic',
  keywords: 'beauty visual design trust halo attractive polish perception kurosu',
  line: 'People believe that good-looking things work better, at least for a while.',
  what: [
    'Two cafés, same coffee, same price. One has chipped cups and a flickering light. The other is calm and well kept. You’ll swear the coffee is better in the second, and you’ll forgive a longer wait for it.',
    'In 1995, Masaaki Kurosu and Kaori Kashimura of Hitachi’s Design Center asked people to rate 26 layouts for a cash machine. How easy a layout looked had more to do with how beautiful it was than with the features that were supposed to make it easy.'
  ],
  why: [
    'First impressions are formed quickly, and nearly everything that follows is filtered through them. A considered design earns patience: people try a second time, blame themselves less harshly and read the message rather than leaving.',
    'It should also make you suspicious of your own research. Someone who struggles with a beautiful prototype may still tell you they loved it.'
  ],
  psychology: [
    'This is related to the halo effect, where one good quality spreads to our judgement of others. If the surface shows care, we assume the parts we can’t see were made with care as well.',
    'Don Norman has argued that mood plays a part, too. When we feel at ease we explore and tolerate small obstacles. When we’re tense, we narrow our focus and every obstacle looks like proof.'
  ],
  behaviour: [
    'In a usability test, listen for a gap between what people do and what they say. Four failed attempts followed by “it’s really nice, very clean” is this effect speaking.',
    'The goodwill runs out. Minor problems are forgiven and serious ones aren’t, and a lovely interface that loses someone’s work feels like a betrayal.'
  ],
  examples: [
    { name: 'Apple', text: 'The company puts care into places few people look, including packaging and the inside of machines. It leads customers to expect the same care everywhere, which is an advantage and a burden.' },
    { name: 'Airbnb', text: 'Early on, the founders photographed listings in New York themselves because the existing pictures were poor. Better photographs made the same homes seem more trustworthy.' },
    { name: 'Banking apps', text: 'Newer banks often compete with established ones on almost identical services. A clear, polished app stands in for a trustworthiness that customers can’t inspect directly.' }
  ],
  good: { title: 'Polish on top of a working flow', text: 'The team fixes the confusing step first, then refines type, spacing and tone. Now the good impression is accurate.' },
  bad: { title: 'Polish instead of a working flow', text: 'Testers praise the visuals, so the team ships. Weeks later, analytics show that most people abandon the third step.' },
  apply: [
    { t: 'Get the basics right everywhere', d: 'Consistent spacing, legible type and aligned edges do more for perceived quality than illustration does.' },
    { t: 'Polish the first minute', d: 'Sign-up, empty states and the first success set the expectations for everything after.' },
    { t: 'Test early versions rough', d: 'Sketches and grey wireframes get more honest criticism, because nobody is dazzled.' },
    { t: 'Measure what people do', d: 'Record completion, errors and time alongside satisfaction, and pay attention when they disagree.' }
  ],
  mistakes: [
    { m: 'Taking compliments as evidence', f: '“It looks great” tells you about the surface. Ask people to do a task and watch what happens.' },
    { m: 'Beauty that lowers usability', f: 'Pale grey text on white is a fashionable way to exclude people. If a visual choice hurts legibility, it’s a defect.' },
    { m: 'Treating visuals as the last step', f: 'If appearance changes how people judge the product, it’s part of the function and deserves time in the plan.' }
  ],
  best: [
    'Combine task data with opinions in every study.',
    'Hold visual quality steady when comparing two flows, so you compare the flows.',
    'Remember that taste varies between cultures, industries and generations.',
    'Fix serious usability problems before refining the look.'
  ],
  limits: [
    'Where performance is critical, such as cockpits, clinical systems or control rooms, a pleasing look can’t be allowed to hide a slow or ambiguous control. Objective measures have to lead.',
    'The effect is strongest before and early in use. With daily tools, experience gradually outweighs appearance.'
  ],
  takeaways: [
    'Attractive design buys patience, not usability.',
    'It can hide problems from your own research.',
    'Watch behaviour first and collect opinions second.'
  ],
  related: ['von-restorff-effect', 'aesthetic-minimalist', 'peak-end-rule', 'occams-razor'],
  source: ['M. Kurosu and K. Kashimura, “Apparent usability vs. inherent usability”, CHI ’95 Conference Companion, 1995.', 'N. Tractinsky, A. S. Katz and D. Ikar, “What is beautiful is usable”, Interacting with Computers, 2000.']
},
{
  id: 'von-restorff-effect', chapter: 'perception', title: 'Von Restorff Effect', layout: 'dark', demo: 'restorff', demoFirst: true,
  keywords: 'isolation distinctive highlight emphasis contrast attention call to action',
  line: 'The one that’s different is the one that gets noticed and remembered.',
  what: [
    'Picture a row of black umbrellas in a stand, and one yellow. Ask someone about the stand an hour later and they’ll mention the yellow one. They may not be able to tell you how many black ones there were.',
    'In 1933, Hedwig von Restorff showed that an item which stands out from a uniform list is remembered better than its neighbours. It’s also called the isolation effect, and the name is a good reminder: the yellow umbrella needs the black ones.'
  ],
  why: [
    'You nearly always want people to notice one thing first. This principle tells you how, and also what it costs. Emphasis is relative, so each highlight you add takes something from the ones already there.',
    'Highlight one plan out of three and people look at it. Highlight all three and you’ve decorated a table.'
  ],
  psychology: [
    'Our attention is tuned to contrast. In a uniform field, whatever differs seems to pop out without any searching, and it goes on popping out no matter how many plain items surround it.',
    'Memory benefits as well, because the distinctive item isn’t competing with a crowd of similar ones when you try to recall it later.'
  ],
  behaviour: [
    'Eyes go to the odd one out first and tend to return to it. But people have also learned to ignore whatever looks like advertising. A loud banner in the usual banner place is distinctive and still invisible.'
  ],
  examples: [
    { name: 'Apple’s notification badges', text: 'A small red circle on a screen full of colourful icons still manages to nag, because nothing else in the system looks like it. It weakens as soon as every app has one.' },
    { name: 'Pricing pages', text: 'A single plan with a stronger border and a “Most popular” label attracts the eye. It works because the plans on either side are plain.' },
    { name: 'Google Calendar', text: 'Today’s date is a filled circle in a grid of plain numbers. You never have to search for it.' }
  ],
  good: { title: 'One filled button', text: '“Pay now” is solid blue. “Edit basket” and “Continue shopping” are plain text. You know what the page is for before reading it.' },
  bad: { title: 'Four kinds of urgent', text: 'A red sale banner, an orange countdown, a green button and a pulsing chat bubble. Each was added to stand out, and together they cancel out.' },
  apply: [
    { t: 'Decide the one thing', d: 'Write down what should be noticed first on the screen. If the team can’t agree on that, no visual treatment will help.' },
    { t: 'Quiet the neighbours', d: 'Turning down everything else is often better than turning up the hero.' },
    { t: 'Use more than one dimension', d: 'Combine colour with size, weight or position, so the difference is visible to everyone.' },
    { t: 'Show exceptions, not norms', d: 'In a table of healthy systems, mark only the failing one. Green ticks everywhere are just more noise.' }
  ],
  mistakes: [
    { m: 'Highlighting everything', f: 'Set a budget. One strong emphasis per view, and perhaps one mild one.' },
    { m: 'Using red because it’s loud', f: 'Red already means danger or error. If it’s on the promotion, it won’t work on the warning.' },
    { m: 'Steering people against their interest', f: 'Making “Accept all” bright and “Reject” nearly invisible uses the effect to manipulate. It erodes trust and may break consent rules.' }
  ],
  best: [
    'View the page in greyscale and see if the key element still stands out.',
    'Reserve one accent colour for the most important action.',
    'Remove an old highlight whenever you add a new one.',
    'Avoid permanent movement as a way to stand out.'
  ],
  limits: [
    'On pages meant for reading or comparing evenly, a highlight introduces bias. A ballot, a medical consent form or a neutral comparison should treat options alike.',
    'Difference costs consistency. If your special button breaks the pattern people have learned, they may notice it and still not recognise it as a button.'
  ],
  takeaways: [
    'Standing out requires something to stand out from.',
    'Emphasis is a fixed budget.',
    'Quieting the rest is usually the better move.'
  ],
  related: ['similarity', 'serial-position-effect', 'hicks-law', 'aesthetic-minimalist'],
  source: ['H. von Restorff, “Über die Wirkung von Bereichsbildungen im Spurenfeld”, Psychologische Forschung, 1933.']
},
{
  id: 'occams-razor', chapter: 'perception', title: 'Occam’s Razor', layout: 'split', demo: 'occam',
  keywords: 'simplicity reduce remove minimal parsimony ockham feature creep',
  line: 'If two designs do the job equally well, choose the one with less in it.',
  what: [
    'Look at an old kitchen drawer: a garlic press, an egg slicer, an avocado tool, a melon baller. Then watch a professional cook, who does the work of all four with one knife. Nothing was sacrificed. The drawer just had more parts than the problem did.',
    'The idea is named after William of Ockham, a fourteenth-century friar and logician, although others had said it before him. In philosophy, it means not assuming more than you need to. In design, it means not adding more than you need to.'
  ],
  why: [
    'Every element has to be loaded, read, translated, tested, maintained and made accessible. It keeps charging rent long after the meeting where somebody asked for it.',
    'Interfaces rarely become cluttered in one decision. They become cluttered through fifty reasonable ones, each of which made sense by itself. The razor gives you a reason to look at the total.'
  ],
  psychology: [
    'We can attend to very little at a time, and irrelevant items aren’t free simply because they’re ignored. Ignoring takes work, too, and clutter makes the relevant things harder to find.',
    'There’s a bias to watch for in ourselves as well. When asked to improve something, people tend to think of additions and overlook what they could take away. Subtraction usually has to be suggested on purpose.'
  ],
  behaviour: [
    'On a simple screen, people act. On a busy one, they survey first, and some of them never get past surveying. You’ll also see fewer errors, because there are fewer wrong things to press.'
  ],
  examples: [
    { name: 'Google', text: 'In 1998 the leading portals filled their homepages with news, weather and links. Google offered a logo, a box and two buttons, and people understood that it was for searching.' },
    { name: 'iPhone', text: 'The first model replaced a fixed keyboard with a screen that shows keys only when you’re typing. The hardware got simpler because the need was only occasional.' },
    { name: 'Medium', text: 'The editor starts as a blank page with a title. Formatting controls appear when you select text, which is the moment you want them.' }
  ],
  good: { title: 'Sign-up with two fields', text: 'Email and password, then straight into the product. The company size question is asked later, when the answer changes something.' },
  bad: { title: 'Sign-up with eleven fields', text: 'Phone number, job title, “How did you hear about us?”. Every department added one field. Not one of them helps the person signing up.' },
  apply: [
    { t: 'Make every element justify itself', d: 'Ask what would go wrong for the person if it weren’t there. “Nothing” is an answer.' },
    { t: 'Remove, then test', d: 'Take something out for a week and see if anyone notices. Analytics and support messages will tell you.' },
    { t: 'Merge near-duplicates', d: 'Two buttons that lead to nearly the same place force people to compare them.' },
    { t: 'Cut words as well', d: 'Instructions are often apologies for a confusing screen. Fix the screen and delete the paragraph.' }
  ],
  mistakes: [
    { m: 'Removing the labels', f: 'An icon-only toolbar has fewer elements, but it takes more effort. Simplicity is measured in the person’s head, not in pixels.' },
    { m: 'Cutting what a minority depends on', f: 'Low usage isn’t the same as low value. Exports, captions and “forgot password” are rarely used and essential.' },
    { m: 'Stopping at the visual layer', f: 'A minimal page in front of a convoluted process is still a convoluted process.' }
  ],
  best: [
    'Start reviews by asking what can go, before asking what is missing.',
    'Set limits early, such as one primary action or five navigation items.',
    'Keep the essential and the reassuring. Delivery cost and security notes earn their place.',
    'Schedule regular pruning, not just regular releases.'
  ],
  limits: [
    'The razor applies when options do the job equally well. If the simpler version is worse for the person, it isn’t the right choice, only the shorter one.',
    'Professionals often need density. A pilot or an analyst would rather see it all at once than click through a series of clean, empty screens.'
  ],
  takeaways: [
    'Prefer the design with fewer parts, as long as it does the same job.',
    'Every element has a running cost.',
    'Simple means easy to understand, not empty.'
  ],
  related: ['teslers-law', 'hicks-law', 'aesthetic-minimalist', 'pareto-principle'],
  source: ['Attributed to William of Ockham, 14th century.', 'G. S. Adams et al., “People systematically overlook subtractive changes”, Nature, 2021.']
});
