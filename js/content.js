/* Content registry. Chapters live here; principles and heuristics are added by js/content/*.js.
   Nothing in this file touches the DOM. */
(function () {
  'use strict';

  window.UXP = {
    chapters: [
      {
        id: 'familiarity', number: 1, file: 'familiarity.html', layout: 'spread',
        title: 'Familiarity & Recognition',
        summary: 'Why people arrive at your product already knowing how it should work.',
        intro: [
          'Nobody opens your product with an empty head. They bring every shop, inbox and settings screen they have ever used, and they expect yours to behave the same way until it proves otherwise.',
          'This chapter has a single principle in it, because it sits underneath all the others. Before you ask people to decide, perceive or remember anything, ask what they already know.'
        ],
        question: 'What does someone already believe about this screen before they touch it?'
      },
      {
        id: 'interaction', number: 2, file: 'interaction.html', layout: 'stagger',
        title: 'Decisions & Interaction',
        summary: 'The time it takes to choose, to reach, and to hear back.',
        intro: [
          'Every interaction has the same anatomy. A person decides what to do, moves to do it, and waits to find out whether it worked. Each of those moments costs something.',
          'The four principles here put a price on each part: choosing, reaching, waiting, and the stubborn complexity that is left when everything else has been trimmed away.'
        ],
        question: 'Where in this flow does the person spend time, and what do they get for it?'
      },
      {
        id: 'perception', number: 3, file: 'perception.html', layout: 'plates',
        title: 'Visual Perception & Design',
        summary: 'How the eye groups, completes, prefers and singles things out.',
        intro: [
          'Seeing feels passive, but it is closer to guessing. Your visual system takes scattered marks and settles on the simplest arrangement that explains them, long before you read a word.',
          'Six Gestalt principles describe how that grouping happens. Three more explain what people do with the result: what they trust, what they notice, and what could be taken away.'
        ],
        question: 'If all the text were blurred, would the structure still make sense?'
      },
      {
        id: 'memory', number: 4, file: 'memory.html', layout: 'ledger',
        title: 'Memory & Experience',
        summary: 'What people hold on to, what they drop, and what they tell others afterwards.',
        intro: [
          'The experience you design and the experience people remember are different things. Working memory is small and leaky. Long-term memory is an editor with strong opinions.',
          'These four principles cover both: how much someone can hold in mind while using your product, and which moments survive once they have put it down.'
        ],
        question: 'What are we asking people to remember, and what will they remember anyway?'
      },
      {
        id: 'cognitive-psychology', number: 5, file: 'cognitive-psychology.html', layout: 'facing',
        title: 'Cognitive Psychology & Efficiency',
        summary: 'Being generous with input, and selective with effort.',
        intro: [
          'Neither principle in this chapter began in a psychology lab. One comes from the engineers who wrote the early internet protocols, the other from an economist studying who owned the land.',
          'They earn their place because they describe two kinds of efficiency that design teams keep rediscovering: accept what people naturally give you, and spend your effort where it counts.'
        ],
        question: 'Who is doing the hard work here, and is it the right work?'
      },
      {
        id: 'usability-heuristics', number: 6, file: 'usability-heuristics.html', layout: 'index',
        title: 'Usability Heuristics',
        summary: 'Ten broad rules for finding what is wrong with an interface, before users do.',
        intro: [
          'Jakob Nielsen and Rolf Molich introduced heuristic evaluation in 1990, and Nielsen refined the list into the ten heuristics below in 1994. They have outlived almost every interface they were first used on.',
          'They are called heuristics because they are rules of thumb, not a specification. Their value is in what they make you look at. Read them here, then use the audit toolkit to apply them to something real.'
        ],
        question: 'If an expert spent an hour with this interface, what would they write down?'
      }
    ],
    principles: [],
    heuristics: [],
    featured: ['fitts-law', 'peak-end-rule', 'closure', 'postels-law']
  };
})();
