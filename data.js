/* Freyja's portfolio — all content in one place.
   Everything here is DUMMY content: replace titles, texts, dates and links with the real material.
   Images: give an item  img: 'media/your-file.jpg'  (and  video: 'media/your-file.mp4'  for videos);
   items without img get a drawn placeholder in the site's colours. */
window.SITE = {
  person: {
    name: 'Freyja Kira Baaré Cornelius',
    short: 'Freyja Kira',
    titles: ['Interaction designer', 'Graphic designer', 'Artist'],
    quote: 'My curiosity has a habit of becoming projects.',
    taglines: ['There\'s always something brewing', 'Making things is kind of my thing', 'Ideas tend to turn into projects around me', 'Endlessly curious and never out of ideas', 'Curious by nature, creative by instinct'],   // rotate in the footer
    email: 'freyjakbc@gmail.com',   // shown in the footer, CV and contact card; the phone on the contact page opens the mail app to it. If emptied, every email link hides and the phone sends via LinkedIn instead
    phone: '',                                                     // optional
    linkedin: 'https://www.linkedin.com/in/freyjakbc/',
    cvPdf: 'files/Freyja-Kira-Cornelius-CV.pdf',   // made from cv.html (print layout): remake it whenever the CV content changes                                                     // e.g. 'media/Freyja-Kira-CV.pdf'
    location: 'Aalborg, Denmark',
    intro: 'I design playful, human things: interfaces, images and objects. And I make art whenever my hands are free.',
    /* the profile at the top of the CV: more to the point than the intro */
    cvSummary: 'Interaction designer with a BA from Aalborg University, now studying for the MSc. I work across UX research, prototyping, game design and graphic design: from workshops and usability tests with users to visual identities used every day by real clients. Published at ACM CHI PLAY \'22.'
  },

  nav: [
    { label: 'Projects', href: 'projects.html' },
    { label: 'Experience', href: 'experience.html' },
    { label: 'Art', href: 'art.html' },
    { label: 'About', href: 'about.html' },
    { label: 'Contact', href: 'contact.html' }
  ],

  /* Project filters (red binder tabs). Colours come from the room picture: desk, shirt blue, sky orange, window green, moon yellow. Arcade = games, clothes rack uses the clothing page. */
  filters: [
    { id: 'all', label: 'All projects', short: 'All', color: '#efdcb6' }, { id: 'interaction', label: 'Interaction design', short: 'Interaction', color: '#3a5fa0', text: '#fffaf0' },
    { id: 'graphic', label: 'Graphic design', short: 'Graphic', color: '#f2c46b' }, { id: 'research', label: 'Research', color: '#e07a3a', text: '#fffaf0' }, { id: 'games', label: 'Games', color: '#2f6b4f', text: '#fffaf0' }
  ],

  /* Projects. Card fields: title, tagline, year, type (short), kind (study/work), tags (filters), featured + order (front page).
     Page fields: meta (overview bar: [label, value]), contribution, case, sections, quote, result, takeaway.
     A section: { title, text: [paragraphs; lines starting with '- ' become a list], note: { label, text }, visual: 'what image goes here' }.
     visual / heroVisual describe the image to add; give an item  img: 'media/file.jpg'  (or video: 'media/file.mp4') when it exists. */
  projects: [
    { id: 'bewrite', title: 'Bewrite', tagline: 'AI that helps you write, without writing for you', year: 2025, kind: 'study', thumb: 'media/thumbs/bewrite.webp', img: 'media/bewrite/mockup.webp',
      inShort: [['Challenge', 'Make AI help people write better without rewriting their messages for them.'], ['Key contributions', 'Figma prototype, AI chatbot prompts, test and interview design, and user evaluation.'], ['Outcome', 'A working app that scored 90.5 on the System Usability Scale (grade A).']],
      tags: ['interaction', 'research'], featured: true, order: 1, type: 'AI interaction · UX/UI',
      summary: 'An AI writing assistant that points out grammar, tone and context problems but leaves the rewriting to you.',
      meta: [['Role', 'UX/UI & Interaction Designer'], ['Timeline', 'Feb – May 2025'], ['Type', 'AI Interaction · UX/UI · Cognitive Support'],
             ['Tools', 'Figma · LLM Prompting · Make-exercises · Usability Testing · SUS'], ['Team', '5 Interaction Design students · supervisor Helena Bøjer Djernæs']],
      contribution: 'I worked across the broader design process, with particular responsibility for the Figma prototype, AI chatbot prompts, test and interview design, and user evaluation. I also designed the project\'s research poster. My involvement in the application\'s programming was more limited.',
      heroVisual: {"src": "media/bewrite/hero.webp", "cap": "Bewrite's onboarding screens", "w": 2000, "h": 1500},
      case: { heading: 'When does AI assistance stop being helpful?', text: [
        'AI writing tools can make communication faster, but automatically rewriting a message also removes the moment where the user has to understand why something could be improved.',
        'We explored whether AI could instead act as a cognitive support tool: identifying problems with grammar, tone and context while leaving the user responsible for deciding what to change, and how.',
        'The challenge became designing AI that supports better writing without replacing the writing process itself.'] },
      sections: [
        { title: 'Understanding communication problems', text: [
          'We began with user research around digital communication. Six semi-structured interviews gave us qualitative insight into problems such as ambiguous tone and missing contextual cues.',
          'Those findings shifted the project away from a conventional grammar assistant. Writing correctly was only part of the problem; understanding how a message might be perceived became equally important.'] },
        { title: 'Designing with users', text: [
          'Rather than deciding ourselves what an AI writing assistant should do, we ran four participatory Make-exercises with seven participants to explore what users expected from it.',
          'Participants built ideas from printed interface elements, paper phone templates, drawing materials and physical prompts such as LEGO, a watch and books. The deliberately open format helped surface needs we might not have generated ourselves.',
          'Several ideas from these sessions made their way into the final design, including contextual feedback and support for interpreting incoming messages.'],
          visual: {"src": "media/bewrite/make-exercise.webp", "cap": "A Make-exercise: paper phones, printed icons and props for building ideas", "w": 1600, "h": 1200} },
        { title: 'From many ideas to one interface', text: [
          'We moved from participatory ideas into Crazy 8 sketches, early wireframes and iterative Figma prototypes, using rapid exploration to compare different interaction patterns before refining the final interface.',
          'I took the lead on the Figma prototype, translating the research into a colour-coded feedback system:',
          '- Red: grammar', '- Yellow: tone', '- Blue: context',
          'A fourth feature, requested in the Make-exercises, lets users tap a message they have received to get help interpreting it. Rather than interrupting the conversation with constant corrections, feedback can be explored when the user needs it.'],
          compare: [{"src": "media/bewrite/crazy8.webp", "cap": "Crazy 8 sketches", "w": 1600, "h": 752}, {"src": "media/bewrite/wireframes.webp", "cap": "Early wireframe concepts", "w": 1572, "h": 856}],
          visual: {"src": "media/bewrite/feedback-screens.webp", "cap": "The final feedback system: grammar in red, tone in yellow, context in blue, and interpretation of received messages", "w": 2000, "h": 1333, "cut": true} },
        { title: 'Designing friction on purpose', text: [
          'One of our most important decisions was something we deliberately didn\'t automate.',
          'When Bewrite flags a grammar mistake, the suggestion can\'t simply be pasted in. Users have to type the correction themselves. Tone suggestions stay optional, so the user decides whether to use them.',
          'That extra effort is intentional design friction: a small interruption designed to encourage users to notice, understand and potentially remember the correction instead of outsourcing the entire process to AI.'],
          quote: 'Sometimes the most helpful interaction isn\'t the fastest one.',
          board: [{"src": "media/bewrite/onb-learn.webp", "cap": "Learn by doing", "w": 700, "h": 1558, "natural": true}, {"src": "media/bewrite/onb-mistakes.webp", "cap": "Mistakes as learning opportunities", "w": 700, "h": 1558, "natural": true}, {"src": "media/bewrite/onb-interpret.webp", "cap": "Help interpreting a message", "w": 700, "h": 1558, "natural": true}] },
        { title: 'Designing conversations to test AI', text: [
          'To evaluate contextual feedback consistently, I took a leading role in developing the test protocol, interview guide and prompts for AI chatbots representing different relationships and situations.',
          'Persona prompting let us create conversations with a friend, a boss, customer service and a family member, while keeping them consistent enough to compare participants\' experiences.',
          'Six participants aged 22–26 completed the four conversation scenarios in a usability lab, followed by a SUS questionnaire, six opinion-rated statements and a semi-structured interview.'] }
      ],
      result: { heading: 'High usability without removing the thinking', text: [
        'Bewrite became a functional application combining deterministic grammar checking with GPT-based reasoning for tone and context.',
        'It achieved an average System Usability Scale score of 90.5/100 (A), higher than comparable learning tools such as Grammarly (86) and Duolingo (77). Participants valued the guidance most in professional contexts and less in casual chats with friends.',
        'Several participants asked for one-click corrections, but also saw why we had kept them manual. As one put it: “In a learning situation, it\'s 100% better to correct it manually – then I go back, spell the word, and remember it next time.”',
        'With six participants and a short study, we deliberately stopped short of claiming that Bewrite improves writing ability. A longer study would be needed to establish that.'],
        stat: ['90.5', 'average SUS score (A)'],
        board: [{"src": "media/bewrite/mockup.webp", "cap": "The final app", "w": 1800, "h": 1200}, {"src": "media/bewrite/poster-white.webp", "cap": "My poster design", "w": 1170, "h": 1656, "natural": true}] },
      takeaway: ['Bewrite changed how I think about AI UX. Good AI interaction isn\'t necessarily about automating as much as possible.',
                 'Sometimes the designer\'s role is to decide what the AI should leave for the human to do.'] },
    { id: 'eggventures', title: 'Eggventures', tagline: 'Designing cooperation into play', year: 2022, kind: 'study', img: 'media/eggventures/card.webp', cardVideo: 'media/eggventures/card.mp4',
      inShort: [['Challenge', 'Turn “connecting people” into a game where players have to cooperate.'], ['Key contributions', 'Visual identity, character animation and level design, across the full design and research process.'], ['Outcome', 'Published at ACM CHI PLAY \'22 and given the Out-of-Competition Jury Award.']],
      tags: ['games', 'interaction', 'research'], featured: true, order: 2, type: 'Game design · HCI research',
      summary: 'A two-player platformer where an elastic rubber band ties the players together. Published at CHI PLAY \'22 and given the Out-of-Competition Jury Award.',
      meta: [['Role', 'Interaction & Game Designer'], ['Year', '2022'], ['Type', 'Game Design · Interaction Design · HCI Research'],
             ['Tools', 'Unity · C# · Adobe Illustrator · 2D Animation · Level Design · User Testing · Statistical Analysis'], ['Team', '6 Interaction Design students · supervisor Henning Pohl'],
             ['Recognition', 'ACM CHI PLAY \'22 · Published & presented · Out-of-Competition Jury Award']],
      contribution: 'I worked across the full design, development and research process, with particular responsibility for the game\'s visual identity, character animation and level design. The project later developed into a published paper presented at CHI PLAY 2022 in Bremen.',
      heroVisual: { video: 'media/eggventures/gameplay.mp4', poster: 'media/eggventures/gameplay.webp', cap: 'Two players, one rubber band: gameplay from the final game', w: 2100, h: 900 },
      case: { heading: 'Can a game mechanic make people cooperate?', text: [
        'Our starting theme was broad: Connecting People. Through ideation around different forms of connection, we became interested in something games already do well: bringing people together around a shared challenge.',
        'We decided to explore that idea by building a local two-player platform game in which progression depended on cooperation rather than simply placing two players in the same world.'] },
      sections: [
        { title: 'Turning “connection” into a game', text: [
          'We began by mapping different ways people connect and exploring existing digital platforms before narrowing the project to cooperative games.',
          'That led to Eggventures, a 2D platformer played by two people together on one keyboard. Players control a chicken and an owl and must navigate levels filled with obstacles, moving platforms and collectible eggs.'],
          board: [{"src": "media/eggventures/brainstorm.webp", "cap": "Early brainstorm", "w": 1400, "h": 630}, {"src": "media/eggventures/concept.webp", "cap": "First platformer concept", "w": 1000, "h": 736}, {"src": "media/eggventures/logo-sketches-r.webp", "cap": "Logo sketches", "w": 1600, "h": 1200}] },
        { title: 'Creating the world of Eggventures', text: [
          'Once the core concept was established, we developed the game in Unity, drawing all characters, tiles, backgrounds and props in Adobe Illustrator.',
          'My main focus within this phase was the visual experience of the game: developing the graphics, animating the characters frame by frame and designing the levels that shaped how the players moved and cooperated. The soft, low-contrast “dream world” backgrounds were chosen so they could never be mistaken for something to jump on.'],
          board: [{"src": "media/eggventures/characters.webp", "cap": "Character sketches: one pose per action", "w": 1200, "h": 1600}, {"src": "media/eggventures/owl-frames.webp", "cap": "Animation frames for the owl", "w": 748, "h": 391}, {"src": "media/eggventures/backgrounds.webp", "cap": "Background studies", "w": 448, "h": 610}, {"src": "media/eggventures/level-painting.webp", "cap": "Building a level in Unity", "w": 1037, "h": 601}, {"src": "media/eggventures/rope-level.webp", "cap": "A finished level", "w": 450, "h": 610}] },
        { title: 'The rubber-band mechanic', text: [
          'The central interaction became an elastic connection between the two characters.',
          'The rubber band limits how far players can move apart but can also be used strategically to catapult one another: one player crouches to anchor themselves while the other jumps. The band even changes colour as it stretches. Instead of cooperation being optional, the mechanic makes each player\'s movement affect the other.'],
          quote: 'Does making cooperation harder actually make players communicate and cooperate more?', visual: {"src": "media/eggventures/catapult.webp", "cap": "The tutorial for catapulting: one player crouches, the other jumps", "w": 1800, "h": 927} },
        { title: 'Testing cooperation', text: [
          'We compared gameplay with and without the rubber-band mechanic in a between-subjects study: 24 students played in pairs with someone they already knew, for ten minutes each.',
          'Rather than relying only on what players said afterwards, we combined a questionnaire with observations, screen recordings and audio. We analysed communication between players alongside deaths and level completion, allowing us to compare what participants experienced with what actually happened during play.',
          'The result was surprisingly nuanced: players felt connected in both versions, but with the rubber band they talked almost twice as much per minute and felt a stronger need to cooperate, while pairs without it finished levels about twice as fast.'],
          note: { label: 'A player put it simply', text: '“Yes, it would be easier [alone], but not more fun.”' },
          visual: {"src": "media/eggventures/chart.webp", "cap": "Communication per minute, with and without the rubber band", "w": 944, "h": 578, "small": true, "natural": true} }
      ],
      result: { heading: 'From semester project to HCI research', text: [
        'Eggventures became more than the game we originally set out to build.',
        'We developed our findings into “Eggventures: Strengthening Connectedness through Coop-Play”, published in the Extended Abstracts of ACM CHI PLAY \'22 and presented as a poster at the conference in Bremen.',
        'The project also received the Out-of-Competition Jury Award.'],
        boardDocs: true,
        board: [{"src": "media/eggventures/paper.webp", "cap": "The published paper", "w": 935, "h": 1210, "natural": true}, {"src": "media/eggventures/poster.webp", "cap": "Our conference poster", "w": 1100, "h": 1556, "natural": true}, {"src": "media/eggventures/bremen.webp", "cap": "The team at the poster in Bremen", "w": 1600, "h": 1200, "fill": true}, {"src": "media/eggventures/award.webp", "cap": "The Out-of-Competition Jury Award", "w": 900, "h": 1327, "natural": true}],
        links: [['Read the paper (ACM)', 'https://doi.org/10.1145/3505270.3558326']] },
      takeaway: ['Eggventures taught me that interaction design can shape behaviour in ways that aren\'t always about making an experience easier.',
                 'The rubber band deliberately makes movement more difficult, but that difficulty creates a reason for players to communicate. It showed me how constraints can become part of the experience rather than simply obstacles to remove.'] },
    { id: 'trekanten', title: 'Designing with Users at Trekanten', tagline: 'Designing with users, not just for them', year: 2021, kind: 'study', thumb: 'media/thumbs/trekanten.webp', img: 'media/trekanten/hero.webp',
      inShort: [['Challenge', 'Help new visitors feel welcome at a cultural centre in Aalborg Øst.'], ['Key contributions', 'Planning and facilitating the interviews and participatory workshops, and the visual design of the final concept.'], ['Outcome', 'An interactive screen concept that leads visitors to people and places, not away from them.']],
      tags: ['interaction', 'research'], featured: true, order: 4, type: 'Participatory design · UX research',
      summary: 'Participatory design with staff and newcomers at a cultural centre in Aalborg Øst, leading to a welcoming interactive information point.',
      meta: [['Role', 'Interaction Designer · Project Lead'], ['Timeline', 'Sep 2021 – Jan 2022'], ['Type', 'Interaction Design · Participatory Design · UX Research'],
             ['Tools', 'Adobe XD · Interviews · Workshops · Thematic Analysis · Affinity Mapping'], ['Team', '6 Interaction Design students']],
      contribution: 'A highly collaborative project where I was involved throughout the design process and took a leading role in planning and facilitating interviews and participatory design activities. I also created the visual design of the final concept.',
      heroVisual: {"src": "media/trekanten/hero.webp", "cap": "Turning the workshop with staff into an affinity diagram", "w": 2000, "h": 1500},
      heroExtra: [{"src": "media/trekanten/top-down.webp", "cap": "Sketches and notes from the design phase", "w": 1000, "h": 750}, {"src": "media/trekanten/mockup.webp", "cap": "The concept mocked up in Orangeriet, pointing on to the café", "w": 615, "h": 786}],
      case: { heading: 'Welcoming everyone, starting at the door', text: [
        'Trekanten is a cultural centre in Aalborg Øst built around the idea that everyone should feel welcome to participate and create. Yet we discovered a disconnect between that ambition and the experience of arriving as a new visitor.',
        'Our question became: How can we, by designing with users, develop an interactive concept that supports information sharing between Trekanten and new users, and helps newcomers feel welcome?'] },
      sections: [
        { title: 'Understanding Trekanten through its users', text: [
          'Rather than beginning with a predefined solution, we started by learning how Trekanten worked through the people who used it. Interviews with five volunteers showed that information sharing was the recurring problem: how information travelled through the building, and where new visitors could get lost.',
          'We followed a Double Diamond process, using exploratory research first to understand the problem before moving towards participatory design and prototyping.'],
          visual: {"small": true, "src": "media/trekanten/early-sketch.webp", "cap": "Early notes: how do we get people in, and how do they find information once inside?", "w": 960, "h": 676} },
        { title: 'A workshop with the people who run the house', text: [
          'We then held a workshop with Trekanten\'s leader and the leader of its Makerspace. Together we built a map of the building and walked through five role-played visitor scenarios.',
          'We transcribed the workshop and used thematic analysis and an affinity diagram to turn individual observations into larger patterns. Three themes stood out: chance encounters between visitors and employees, the café acting as the social heart of Trekanten, and Orangeriet, a large but relatively empty entrance space, described by staff as a “go away room”, with the corridor to the café “a mental desert walk”.'],
          note: { label: 'Why this mattered', text: 'Much of what newcomers needed depended on chance encounters with staff. The staff were also clear that technology should not replace people: “I think it is transgressive to talk about the employee-less Trekanten.” So the design had to lead visitors to people, not away from them.' },
          visual: {"src": "media/trekanten/affinity.webp", "cap": "The affinity diagram", "w": 1800, "h": 1350} },
        { title: 'Designing together', text: [
          'We invited three potential new users from Aalborg Øst, aged 24–55, into Trekanten rather than designing the solution ourselves. They first explored the building as newcomers before taking part in a workshop where they generated and discussed possible solutions.',
          'We introduced constraints such as making information easy to find, helping visitors navigate, inviting interaction, encouraging people to enter the building and helping them contact the right staff member. The constraints pushed participants beyond their first ideas while giving us insight into what they considered important.',
          'One finding became particularly important: participants described Trekanten as somewhere they were unsure they were supposed to enter. One said it “seems like a private building”; another guessed the locked Makerspace was a fitness room.'],
          board: [{"src": "media/trekanten/setup.webp", "cap": "Setting up the workshop", "w": 1400, "h": 933}, {"src": "media/trekanten/map-workshop.webp", "cap": "Mapping ideas onto the building", "w": 730, "h": 1118}, {"src": "media/trekanten/cards.webp", "cap": "Ideas and interests sorted on cards", "w": 1600, "h": 1067}] },
        { title: 'From insights to interface', text: [
          'We combined insights from staff and new users with our own design explorations, moving from storyboards and life-size paper prototypes to an initial interactive prototype in Adobe XD.',
          'The design centred on a wall-sized touch screen by the stairs in Orangeriet. It welcomes visitors (“touch me for info”), opens information wherever you touch, and lists activities by interest (for example 3D printing) rather than by room names like “Makerspace”. It also points visitors on to the café, where they can meet the staff.'],
          compare: [{"src": "media/trekanten/storyboard.webp", "cap": "Storyboard", "w": 918, "h": 429}, {"src": "media/trekanten/paper-prototype.webp", "cap": "Paper prototype", "w": 1600, "h": 1067}, {"src": "media/trekanten/final-ui.webp", "cap": "The interface (visual design by me)", "w": 1042, "h": 1062}] }
      ],
      result: { heading: 'An information point that invites participation', text: [
        'The final concept was a large interactive screen that welcomes visitors, makes information about Trekanten easy to find, and points them towards the people and places inside.',
        'Our research suggested that feeling welcome was not only about receiving information; it was also about feeling permitted to participate. The concept therefore combined wayfinding and information with an invitation to take part, reflecting Trekanten\'s own “We Create Together” philosophy.',
        'The project ended with an initial prototype. It was not yet tested with users, and ideas for letting visitors add to the screen themselves were left open for the next iteration.'] },
      takeaway: ['This project changed how I think about user involvement. The strongest insight was not something we had identified before entering the field: information and belonging were connected.',
                 'By involving people throughout the process, the brief itself evolved alongside the solution.'] },
    { id: 'rotatris', title: 'Rotatris', tagline: 'What if you could physically rotate Tetris?', year: 2022, kind: 'study', img: 'media/rotatris/arcade-card.webp', cardVideo: 'media/rotatris/arcade-card.mp4',
      inShort: [['Challenge', 'Find out what happens when you physically rotate the pieces in Tetris.'], ['Key contributions', 'Research, concept, physical construction, interaction design, prototyping and user evaluation.'], ['Outcome', 'A working arcade cabinet with seven tetromino controllers, tested with students.']],
      tags: ['games', 'interaction'], featured: true, order: 5, type: 'Tangible interaction · Physical prototyping',
      summary: 'A custom arcade controller with seven physical tetrominoes you rotate by hand to play Tetris.',
      meta: [['Role', 'Interaction Designer'], ['Timeline', 'Sep – Dec 2022'], ['Type', 'Tangible Interaction · Physical Prototyping · Game Design'],
             ['Tools', 'Arduino · SolidWorks · Laser cutting · 3D printing · Wizard of Oz · Co-design'], ['Team', '5 Interaction Design students']],
      contribution: 'A deeply collaborative project where I worked across research, concept development, physical construction, interaction design, prototyping and user evaluation.',
      heroVisual: {"src": "media/rotatris/hero.webp", "cap": "The finished Rotatris cabinet", "w": 1200, "h": 1600, "natural": true},
      case: { heading: 'From mental rotation to physical rotation', text: [
        'Tetris asks players to mentally rotate shapes before placing them. Conventional controllers translate that spatial task into button presses. We wanted to challenge that relationship.',
        'Could physically manipulating the seven tetrominoes create a different, and potentially more intuitive, way of playing Tetris?',
        'Our aim was to build a custom controller using tangible and embodied interaction, adding physical spatial transformation to the mental rotation already central to the game.'] },
      sections: [
        { title: 'From buttons to objects', text: [
          'We began by researching existing versions of Tetris, conventional controllers, tangible interaction and the relationship between Tetris and spatial skills.',
          'Early on, we tested the idea with lo-fi cardboard controllers and a small Wizard of Oz test before building anything electronic. This helped us set requirements for a controller where the interaction itself, not just the game on screen, would become part of the challenge.'],
          board: [{"src": "media/rotatris/lofi-pieces.webp", "cap": "Cardboard tetrominoes on a lo-fi controller", "w": 1400, "h": 1050}, {"src": "media/rotatris/lofi-blocks.webp", "cap": "Foam blocks cut for the first mock-ups", "w": 1400, "h": 1050}, {"src": "media/rotatris/lofi-slider.webp", "cap": "A paper slider for moving pieces sideways", "w": 1400, "h": 1050}, {"src": "media/rotatris/lofi-woz.webp", "cap": "Wizard of Oz: moving the pieces by hand", "w": 1400, "h": 1050}] },
        { title: 'Building the first Rotatris', text: [
          'Our first prototype turned each of Tetris\' seven tetrominoes into a physical controller on a rotary encoder, connected to an Arduino Mega.',
          'Instead of pressing a button to rotate a falling piece, players rotate its matching physical shape. The game ran on a home-made LED grid, and the cabinet was a hard-foam mock-up of an arcade machine.',
          'Left/right movement wasn\'t built yet. In the first evaluation, we let five participants try simulated options (a joystick, a slider, a wheel and buttons) and co-design the layout of the controls with us.'],
          board: [{"src": "media/rotatris/encoder-lit.webp", "cap": "A tetromino lit on its rotary encoder", "w": 1400, "h": 1050}, {"src": "media/rotatris/encoder-arduino.webp", "cap": "Rotary encoder wired to the Arduino Mega", "w": 1400, "h": 1050}, {"src": "media/rotatris/grid-cut.webp", "cap": "Cutting the LED grid", "w": 1400, "h": 1050}, {"src": "media/rotatris/grid-diffuser.webp", "cap": "The grid and its diffuser", "w": 1400, "h": 1050}, {"src": "media/rotatris/grid-solder.webp", "cap": "Fitting the LED strips into the grid", "w": 1400, "h": 1050}, {"src": "media/rotatris/grid-lit.webp", "cap": "The first lit cells", "w": 1400, "h": 1050}],
          board2: [{"src": "media/rotatris/first-led.webp", "cap": "The first LED grid running Tetris", "w": 398, "h": 600}, {"src": "media/rotatris/playtest-1.webp", "cap": "The first evaluation, with the hard-foam cabinet", "w": 1400, "h": 1050}] },
        { title: 'Test, rebuild, test again', text: [
          'Rotatris was developed through two major prototype iterations, each followed by user evaluation.',
          'Feedback from the first prototype guided the second build. Participants chose a wheel for left/right movement over buttons, and the controller layout ended up very close to the first one. We sketched the new cabinet, built a small cardboard model, and modelled it in SolidWorks before laser-cutting it from plywood.'],
          board: [{"src": "media/rotatris/sketch-1.webp", "cap": "Sketching the cabinet: next piece, score, wheel and pause", "w": 1400, "h": 1050}, {"src": "media/rotatris/sketch-2.webp", "cap": "A second take on the layout", "w": 1400, "h": 1050}, {"src": "media/rotatris/model-cardboard.webp", "cap": "A cardboard scale model", "w": 1400, "h": 1050}, {"src": "media/rotatris/foam-wheel.webp", "cap": "The wheel, added after the first evaluation", "w": 1400, "h": 1050}],
          compare: [{"src": "media/rotatris/layout.webp", "cap": "Pieces painted and mapped to the layout", "w": 682, "h": 238}, {"src": "media/rotatris/render.webp", "cap": "The second cabinet, modelled in SolidWorks", "w": 918, "h": 1200}] },
        { title: 'Building the second cabinet', text: [
          'The second Rotatris was built by hand over a few intense weeks: laser-cut plywood, a rebuilt LED display behind plexiglass, a drilled control panel for the seven pieces and the wheel, and a lot of wiring back to the Arduino.'],
          board: [{"src": "media/rotatris/build-plywood.webp", "cap": "The plywood cabinet with the pieces in place", "w": 1400, "h": 1050}, {"src": "media/rotatris/build-leds.webp", "cap": "Heat-shrinking the LED strip connections", "w": 1400, "h": 1050}, {"src": "media/rotatris/build-plexi.webp", "cap": "Working the plexiglass for the screen", "w": 1400, "h": 1050}, {"src": "media/rotatris/build-drill.webp", "cap": "Drilling the control panel", "w": 1400, "h": 1050}, {"src": "media/rotatris/build-wiring.webp", "cap": "Encoders and wiring under the panel", "w": 1400, "h": 1050}, {"src": "media/rotatris/build-paint.webp", "cap": "Painting the cabinet", "w": 1400, "h": 1050}] },
        { title: 'Adding physical feedback', text: [
          'The second iteration pushed the experience further as a physical object. Magnets inside each 3D-printed piece make it click into place every 90°, a prediction strip shows the coming pieces, and a small screen keeps the score.',
          'Because a piece falls in whatever orientation its controller is already in, players can rotate it before it appears. The goal wasn\'t to replicate the efficiency of a keyboard. It was to create an interaction where physically understanding the shapes becomes part of playing the game.'],
          board: [{"src": "media/rotatris/click-parts.webp", "cap": "Iterations of the 3D-printed click mechanism", "w": 1400, "h": 1050}, {"src": "media/rotatris/click-axle.webp", "cap": "The housing on its axle", "w": 1400, "h": 1050}, {"src": "media/rotatris/click-piece.webp", "cap": "A piece clicked onto its controller", "w": 1400, "h": 1050}, {"src": "media/rotatris/exploded.webp", "cap": "Exploded view of the controller", "w": 1060, "h": 795}] }
      ],
      result: { heading: 'Tetris you can touch', text: [
        'The final Rotatris prototype consists of seven physical tetromino controllers, each corresponding to its digital counterpart, combined with a wheel for left/right movement and an LED game display inside a custom arcade cabinet.',
        'Six students tested it in a common room at the university, and four of them mentioned the wheel without being asked. “It is actually quite intuitive … It was a lot of fun, more challenging, but that is also fun.”',
        'The prototype still had bugs, and the project did not establish whether the controls were objectively more intuitive or difficult than conventional ones.'],
        feature: [{"video": "media/rotatris/arcade-play.mp4", "poster": "media/rotatris/arcade-play.webp", "cap": "Rotatris being played", "w": 540, "h": 960}, {"src": "media/rotatris/final-cabinet.webp", "cap": "The finished cabinet", "w": 1400, "h": 1050}, {"src": "media/rotatris/final-controls.webp?v=3", "cap": "The control panel: one controller for each of the seven pieces", "w": 1044, "h": 783}] },
      takeaway: ['Rotatris made interaction design very literal: the interface became something we had to cut, assemble, rotate, break, test and rebuild.',
                 'It reinforced the value of prototyping early with the actual interaction. Some questions about physical feedback, reach and spatial mapping simply couldn\'t be answered on a screen.'] },
    { id: 'sana', title: 'SANA - The Wildlife Network', tagline: 'Developing a personal visual identity for an international wildlife network', year: 2021, kind: 'work',
      inShort: [['Challenge', 'Give a newly founded wildlife network a recognisable identity without losing its founder\'s hand-drawn mark.'], ['Key contributions', 'Logo system, visual applications and business cards, plus advice on consistent naming online.'], ['Outcome', 'An identity built from the original drawing that SANA can use across its growing public presence.']],
      tags: ['graphic'], featured: true, order: 7, type: 'Visual identity · Client work', layout: 'collage', thumb: 'media/thumbs/sana.webp', img: 'media/sana/hero.webp',
      summary: 'A visual identity built from the founder\'s own hand-drawn paw and handwriting, carried from screen to print.',
      meta: [['Role', 'Visual Identity Designer'], ['Year', '2021'], ['Client', 'SANA - The Wildlife Network'],
             ['Scope', 'Visual Identity · Logo Development · Brand Applications · Digital Presence']],
      heroVisual: {"src": "media/sana/hero.webp", "cap": "The finished SANA identity", "w": 1004, "h": 651},
      heroExtra: [{"src": "media/sana/badges.webp", "cap": "Circular badge versions", "w": 1200, "h": 1200}, {"src": "media/sana/printed-front.webp", "cap": "The printed business card", "w": 736, "h": 750}],
      case: { label: 'The story', heading: 'A very personal starting point', text: [
        'SANA began with something that already carried meaning.',
        'Its founder, Meriem Flih, had drawn a paw containing a world map and written the name SANA in her own handwriting. The organisation represented years of her personal commitment to wildlife, and although I was given the freedom to change the original design, I felt that replacing it entirely would also remove part of its story.',
        'Instead, I used her drawing and handwriting as the foundation for the identity.'],
        visual: {"src": "media/sana/original.webp", "cap": "Meriem's original hand-drawn paw with the world map: the starting point for the identity", "w": 591, "h": 756, "natural": true} },
      sections: [
        { title: 'Developing, not replacing', text: [
          'The challenge became less about designing a new logo and more about finding the right balance between personality and consistency.',
          'I explored different compositions, colours, backgrounds and relationships between the paw and wordmark, gradually developing the original artwork into something that could work across different contexts while retaining its handmade character.',
          'The process included variations where the wordmark overlapped the paw, sat beside or beneath it, appeared within circular forms, and was adapted for light, dark and monochrome applications.'],
          board: [{"src": "media/sana/iter-overlap.webp", "cap": "Wordmark overlapping the paw", "w": 1180, "h": 1180}, {"src": "media/sana/iter-beside.webp", "cap": "Wordmark beside the paw", "w": 1180, "h": 1180}, {"src": "media/sana/iter-circle.webp", "cap": "Within circular forms", "w": 1180, "h": 1180}, {"src": "media/sana/iter-tones.webp", "cap": "Light, dark and monochrome", "w": 1180, "h": 1180}],
          quote: 'The goal wasn\'t to replace what was personal, but to make it work.' },
        { title: 'One identity across different places', text: [
          'As SANA was establishing itself, its identity also needed to extend beyond the logo.',
          'I advised on how the organisation could present and name itself consistently across its website, email and social media, helping create a clearer connection between SANA, The Wildlife Network and its different digital touchpoints.',
          'I also developed supporting variations and graphic elements that allowed the identity to adapt to different formats and uses.'],
          board: [{"src": "media/sana/naming.webp", "cap": "One name across website, email and social media", "w": 1004, "h": 651}, {"src": "media/sana/variations.webp", "cap": "Logo variations", "w": 1400, "h": 1400}, {"src": "media/sana/badges.webp", "cap": "Badges", "w": 1200, "h": 1200}] },
        { title: 'From screen to print', text: [
          'Partway through the process, Meriem contacted me with a short-notice request. She was due to attend a talk by the French Ministry of Ecology and hoped to have SANA\'s identity and business cards ready in time.',
          'I worked within the tight turnaround to prepare the identity for print and design a business card that she could bring to the event.'],
          board: [{"src": "media/sana/card-front.webp", "cap": "Business card, front", "w": 1004, "h": 650}, {"src": "media/sana/card-back.webp", "cap": "Business card, back", "w": 1005, "h": 651}, {"src": "media/sana/printed-front.webp", "cap": "The printed card", "w": 736, "h": 750}, {"src": "media/sana/printed-back.webp", "cap": "Ready for the Ministry of Ecology", "w": 736, "h": 750}],
          }
      ],
      takeawayLabel: 'What I took with me',
      takeaway: ['SANA taught me that design doesn\'t always mean starting over.',
                 'Sometimes the more meaningful challenge is recognising what is already important, understanding why it matters, and finding a way for design to strengthen it without designing its character away.'] },

    { id: 'breadbykaerup', title: 'BreadByKaerup', tagline: 'Designing a visual identity that lives beyond the screen', year: '2020–2024', kind: 'work', thumb: 'media/thumbs/breadbykaerup.webp', img: 'media/breadbykaerup/hero.webp',
      inShort: [['Challenge', 'Give a sourdough bakery one mark that holds up at every size and on every material.'], ['Key contributions', 'The logo and its variations, carried through to signage, windows, cups and T-shirts.'], ['Outcome', 'An identity the bakery uses every day, inside and out.']],
      tags: ['graphic'], featured: true, order: 3, type: 'Logo design · Graphic design · Merchandise', layout: 'bleed',
      summary: 'A bakery logo and its variations, carried from sketches into signage, window graphics, takeaway cups and T-shirts.',
      meta: [['Role', 'Graphic Designer'], ['Timeline', 'Logo 2020 · Running-club T-shirt 2023 · Christmas T-shirt 2024'], ['Type', 'Logo Design · Graphic Design · Merchandise Design'],
             ['Selected work', 'Logo & Logo Variations · Signage · Window Graphics · Takeaway Cups · 2 T-shirt Designs']],
      heroVisual: {"src": "media/breadbykaerup/hero.webp", "cap": "The BreadByKaerup sign in Aalborg", "w": 1920, "h": 1280},
      case: { label: 'The challenge', heading: 'One logo, from a cup to a shop window', text: [
        'My work with BreadByKaerup started in 2020 with designing the bakery\'s logo and different versions of it.',
        'The logo needed to work across very different applications and scales. What began as a graphic identity would eventually appear throughout the physical bakery, from exterior signage and large window graphics to takeaway cups and merchandise.'] },
      sections: [
        { title: 'The process', text: [
          'The logo started as pencil sketches in 2020. The final mark combines an ear of grain and a drop of water, the two ingredients of sourdough, and is designed to work on its own as well as with the name around it.',
          'I developed it alongside different variations that could be used depending on the format and context.'],
          board: [{"src": "media/breadbykaerup/sketch-first.webp", "cap": "First pencil sketch, 2020", "w": 900, "h": 1200}, {"src": "media/breadbykaerup/sketch-digital.webp", "cap": "Exploring it digitally", "w": 900, "h": 1200}, {"src": "media/breadbykaerup/sketch-final.webp", "cap": "The grain and the drop", "w": 900, "h": 1200}, {"src": "media/breadbykaerup/logo-circle.webp", "cap": "The final logo", "w": 900, "h": 900, "show": "whole"}, {"src": "media/breadbykaerup/logo-icon.webp", "cap": "The mark on its own", "w": 900, "h": 900, "show": "whole"}],
          textAfter: [
            'My collaboration with BreadByKaerup has been iterative and often begins with conversations and brainstorming. I translate those ideas into sketches and visual proposals, which we can then develop further together.',
            'This way of working is also something William Kærup highlighted in his recommendation:'],
          testimonial: { text: '“Freyja is exceptionally good at turning ideas into reality. I have brainstormed my thoughts and ideas with Freyja on several occasions, and it hasn\'t taken many sketches before we have either exactly the product I had in mind, or something even better.”', by: 'William Kærup · BreadByKaerup', style: 'letter' } },
        { title: 'Extending the identity', text: [
          'As the work developed, the designs moved into different parts of BreadByKaerup\'s physical presence.'],
          compare: [{"src": "media/breadbykaerup/sign.webp", "cap": "Signage", "w": 900, "h": 1600}, {"src": "media/breadbykaerup/storefront.webp", "cap": "Storefront", "w": 1100, "h": 1650}, {"src": "media/breadbykaerup/cups.webp", "cap": "Takeaway cups", "w": 900, "h": 1600}],
          textAfter: ['I also designed two T-shirts for BreadByKaerup, extending the visual work into merchandise. The first, in 2023, was for the bakery\'s social running club, which hosts running events: “Slow Sundays · Great run · Good coffee”. The second was a Christmas edition in 2024. Both started as hand drawings that I then redrew digitally.'],
          board2Pairs: true,
          board2: [{"src": "media/breadbykaerup/motif-sketch.webp", "cap": "The motif, drawn by hand", "w": 900, "h": 1200}, {"src": "media/breadbykaerup/motif-ipad.webp", "cap": "Redrawing it digitally", "w": 900, "h": 1200}, {"src": "media/breadbykaerup/tee-2023.webp", "cap": "Running-club T-shirt, 2023", "w": 1000, "h": 1334, "cut": true}, {"src": "media/breadbykaerup/tee-2023-worn.webp", "cap": "The running-club T-shirt in the bakery", "w": 1000, "h": 1502}, {"src": "media/breadbykaerup/tee-xmas.webp", "cap": "Christmas edition, 2024", "w": 1000, "h": 1334, "cut": true}, {"src": "media/breadbykaerup/tee-xmas-worn.webp", "cap": "The Christmas T-shirt", "w": 1000, "h": 1250}],
          textEnd: ['Working across these formats meant considering how the designs would translate from something small and handheld to graphics experienced at architectural scale.'] }
      ],
      result: { heading: 'Designs in everyday use', text: [
        'The designs are now part of BreadByKaerup\'s physical environment and can be seen across the storefront, signage, takeaway cups and clothing.'],
        board: [{"src": "media/breadbykaerup/window.webp", "cap": "Window graphics", "w": 1100, "h": 1467}, {"src": "media/breadbykaerup/cups-context.webp", "cap": "Cups in everyday use", "w": 1000, "h": 1778}, {"src": "media/breadbykaerup/tee-flatlay.webp", "cap": "The Christmas edition", "w": 1100, "h": 1375}],
        textAfter: ['For me, these photographs are an important part of the project because they show the designs not as mockups, but as objects and graphics being used in the everyday life of the bakery.'],
        testimonial: { text: '“If I need another design made, there is no doubt who I will reach out to.”', by: 'William Kærup · BreadByKaerup', style: 'letter' } },
      takeawayLabel: 'Reflection',
      takeaway: ['BreadByKaerup gave me experience designing something that had to work far beyond a single format.',
                 'Seeing the work move from sketches and digital files into signage, windows, cups and clothing reinforced how differently a design can behave depending on its scale, material and surroundings.',
                 'It also showed me the value of close client collaboration: taking an initial thought, translating it visually and developing it through dialogue until it becomes something tangible.'] },

    { id: 'kaffebaren', title: 'Kaffebaren', tagline: 'Creating a playful visual language across physical and digital communication', year: '2021–2022', kind: 'work', thumb: 'media/thumbs/kaffebaren.webp', img: 'media/kaffebaren/hero.webp',
      inShort: [['Challenge', 'Very different messages, from a new cake to the wifi code, that still all had to look like Kaffebaren.'], ['Key contributions', 'Social media, photography and graphic design, including posters, signage and the menu card.'], ['Outcome', 'One visual voice across the café\'s physical and digital communication.']],
      tags: ['graphic'], featured: true, order: 6, type: 'Graphic design · Illustration · Photography', layout: 'classic',
      summary: 'Posters, signage, a menu card, photography and social media for a café, held together by one playful visual language.',
      meta: [['Role', 'Graphic Designer · Photographer · Social Media Manager'], ['Years', '2021–2022'], ['Type', 'Graphic Design · Illustration · Photography · Social Media'],
             ['Selected work', 'Posters · Signage · Menu Card · Photography · Social Media Content']],
      heroVisual: {"src": "media/kaffebaren/hero.webp", "cap": "Posters from the series", "w": 2000, "h": 1125, "natural": true},
      case: { label: 'The challenge', heading: 'Many messages, one recognisable café', text: [
        'At Kaffebaren, I was responsible for the café\'s social media platforms, photography and graphic design, including posters, signage and the menu card.',
        'The work covered many different types of communication, from promoting food and drinks to sharing practical information. The challenge was to create material that could adapt to these different purposes while still feeling visually connected and recognisable as Kaffebaren.'] },
      sections: [
        { title: 'From sketch to poster', text: [
          'For the illustrated poster series, I began by sketching compositions and individual elements by hand before developing them digitally.'],
          compare: [{"src": "media/kaffebaren/sketch.webp", "cap": "Original sketch", "w": 900, "h": 1248, "natural": true}, {"src": "media/kaffebaren/poster-0.webp?v=2", "cap": "Final poster", "w": 798, "h": 1120, "natural": true, "fill": true}],
          textAfter: ['Sketching allowed me to quickly explore the hierarchy, scale and relationship between elements before refining the finished artwork.'] },
        { title: 'A family of posters, not a template', text: [
          'Across the posters, I combined illustrations of food and drinks with bold typography, colour and graphic elements. Rather than using one fixed template, I worked with recurring visual characteristics that could connect the different designs while still allowing each poster to have its own composition and personality.'],
          board: [{"src": "media/kaffebaren/poster-3.webp", "cap": "Hot drinks", "w": 800, "h": 1120, "natural": true}, {"src": "media/kaffebaren/poster-7.webp", "cap": "Food", "w": 800, "h": 1120, "natural": true}, {"src": "media/kaffebaren/poster-5.webp", "cap": "The same drawing, a new colour", "w": 800, "h": 1120, "natural": true}, {"src": "media/kaffebaren/poster-8.webp", "cap": "Heart-warming coffee", "w": 800, "h": 1120, "natural": true}],
          textAfter: ['This approach also had to accommodate very different kinds of information. Some designs could be primarily expressive and illustrative, while others needed to communicate practical information clearly.'] }
      ],
      result: { heading: 'One visual voice, in the café and online', text: [
        'The work resulted in visual material used across Kaffebaren\'s physical and digital communication, including posters, signage, the menu card, photography and social media content.'],
        board: [{"src": "media/kaffebaren/poster-2.webp", "cap": "A seasonal message", "w": 800, "h": 1120, "natural": true}, {"src": "media/kaffebaren/poster-6.webp", "cap": "Practical information: social media, wifi and student discount", "w": 900, "h": 1260, "natural": true}],
        textAfter: ['Because my role included both graphic design and photography as well as responsibility for the social media platforms, I was able to work across several of the ways customers encountered the café visually.'] },
      takeawayLabel: 'Reflection',
      takeaway: ['Working with Kaffebaren taught me how to maintain a recognisable visual expression while continually designing for new formats, messages and situations.',
                 'It also strengthened my ability to move between illustration, graphic design, photography and content rather than treating them as separate disciplines.'] },

    { id: 'emojis', title: 'Emojis & Digital Communication', tagline: 'How one small symbol can change an entire message', year: 2020, kind: 'study', thumb: 'media/thumbs/emojis.webp', img: 'media/emojis/hero.webp',
      inShort: [['Challenge', 'Measure something as subjective as how a text message feels.'], ['Key contributions', 'Designing and running the experiment, and analysing the data (an individual project).'], ['Outcome', 'Two emojis changed how a message was read and felt; two different ones made it 14 times more likely to be read as funny. One emoji alone did not.']],
      tags: ['research'], featured: true, order: 8, type: 'Cognitive science · Experimental research', short: true,
      summary: 'An experiment with 67 participants showing that emojis don\'t just decorate a message, they change how it is read.',
      meta: [['Role', 'Researcher'], ['Year', '2020'], ['Type', 'Cognitive Science · Experimental Research · Digital Communication'],
             ['Methods', 'Online Experiment (PsychoPy) · Between-subjects Design · Statistical Modelling'], ['Team', 'Individual project']],
      heroVisual: {"src": "media/emojis/hero.webp", "cap": "The experiment: read a message, choose the emotion, rate its intensity", "w": 1481, "h": 341, "natural": true},
      case: { heading: 'Do emojis decorate a message, or change it?', text: [
        'Text messages strip away many of the non-verbal signals we rely on face-to-face: facial expression, gestures and vocal tone.',
        'Emojis have partly filled that gap, but I wanted to understand whether they simply decorate text or actually change how we interpret it.',
        'I designed an experiment investigating whether the presence, number and combination of emojis could change both the perceived emotional meaning and emotional intensity of otherwise written messages.'] },
      sections: [
        { title: 'Turning everyday communication into an experiment', text: [
          'The challenge was taking something as subjective as “what does this message feel like?” and making it measurable.',
          'I built an online experiment in PsychoPy in which participants read realistic iMessage screenshots, chose the emotion each message expressed (excited, funny, happy, sad or serious) and rated how intense it was on a 7-point scale.'] },
        { title: 'Manipulating the emojis', text: [
          'Participants were split into two groups who saw the same 51 messages. One group saw them with emojis (one emoji, two identical emojis or two different ones) and the other saw them without any emoji at all.',
          'In total, 67 participants aged 14–49 took part, and the data were analysed using multinomial logistic and linear mixed models.'],
          messages: [{ label: 'No emoji', text: 'I hate you' }, { label: 'Two identical', text: 'I hate you 😂😂' }, { label: 'Two identical', text: 'Great 😐😐' }, { label: 'Two different', text: 'You won\'t believe what just happened 😱😍' }] },
        { title: 'Comparing interpretation', text: [
          'The experiment allowed me to look beyond whether people liked emojis and instead examine whether the same written communication was interpreted differently when non-verbal visual cues were introduced.',
          'And it was.'] }
      ],
      result: { heading: 'Emojis don\'t just decorate a message. They can change its meaning.', text: [
        'The number and kind of emojis mattered: two emojis changed both how a message was read and how strongly it was felt, while one emoji on its own made no clear difference.',
          'The effects were modest, so the words still carry most of the meaning. But emojis are more than decoration: they actively shape how a message is understood.'],
        stat: ['67', 'participants · 51 messages'], chart: { title: 'What the emojis changed',
        sub: 'Each message was shown to one group without emojis and to the other group with them. The bars show how much more (or less) often the version with emojis was read as each feeling, instead of as serious.',
        labels: ['Excited', 'Funny', 'Happy', 'Sad'],
        rows: [
          { name: 'One emoji', without: 'Look outside!', with: 'Look outside! 😍', text: 'No clear change. If anything, a little more serious.',
            values: [[0.70, 1], [0.45, 1], [1.12, 0], [1.26, 0]] },
          { name: 'Two identical emojis', without: 'I hate you', with: 'I hate you 😂😂', text: 'Mostly turned the message funny.',
            values: [[1.11, 0], [4.34, 1], [0.60, 1], [1.23, 0]] },
          { name: 'Two different emojis', without: 'You won\'t believe what just happened', with: 'You won\'t believe what just happened 😱😍', text: 'The biggest change, in every direction.',
            values: [[6.94, 1], [14.03, 1], [6.52, 1], [9.15, 1]] }],
        note: 'Faded bars: no statistically clear difference. The numbers are odds ratios from the study\'s statistical model.',
        after: 'The messages also felt stronger: emotional intensity (rated 1–7) went up by about half a point with two emojis, identical or different. One emoji made no clear difference.' } },
      takeaway: ['This project was my introduction to studying interaction through human behaviour rather than interface design.',
                 'It taught me how to turn an everyday observation into a testable question, design an experiment around something inherently subjective, and use quantitative analysis to uncover patterns in how people interpret communication.'] },

    { id: 'tshirts', title: 'Sun & Moon T-shirts', tagline: 'T-shirt designs and the logo behind them', year: 2024, kind: 'work', placeholder: true,
      tags: ['graphic', 'clothing'], type: 'Print design & logo',
      summary: 'A small T-shirt collection and the logo behind it. (Placeholder: replace with the real project.)',
      meta: [['Role', 'Graphic Designer'], ['Year', '2024'], ['Type', 'Print design · Logo'], ['Tools', 'Procreate · Illustrator · Screen printing']],
      case: { heading: 'Placeholder case', text: ['Replace this text with the real T-shirt project.'] },
      sections: [{ title: 'The logo', id: 'logo', text: ['Placeholder: describe the logo here.'], visual: 'Logo and logo in use' }], takeaway: [] },

    { id: 'upcycling', title: 'Second Life: up-cycling course', tagline: 'Old clothes, new pieces', year: 2023, kind: 'study', placeholder: true,
      tags: ['clothing'], type: 'Course · Textiles',
      summary: 'Old clothes taken apart and made into new pieces during a course taken while working. (Placeholder.)',
      meta: [['Role', 'Participant and maker'], ['Year', '2023'], ['Type', 'Course · Textile project'], ['Tools', 'Sewing machine · Fabric dye · Embroidery']],
      case: { heading: 'Placeholder case', text: ['Replace this text with the real up-cycling project.'] },
      sections: [], takeaway: [] }
  ],

  /* Green binder: study & work. kind: 'work' or 'education'. tags decide where else an entry shows up:
     'teaching' -> Art page, 'photo' -> Photo page, 'textiles' -> Clothing page. page: true gets its own page. */
  experience: [
    /* work: summary = the longer text on the site, cv = the tighter version on the CV page */
    { id: 'msc', kind: 'education', role: 'MSc in Interaction Design', place: 'Aalborg University', start: '2026', end: 'now', tags: [],
      summary: 'Master\'s degree (kandidat) in Interaction Design, continuing from my bachelor\'s.',
      cv: 'Master\'s degree (kandidat) in Interaction Design, since September 2026.' },
    { id: 'ba', kind: 'education', role: 'BA in Interaction Design', place: 'Aalborg University', start: '2020', end: '2025', tags: [],
      summary: 'Bachelor\'s degree in Interaction Design.',
      cv: 'Bachelor\'s degree in Interaction Design. Project work in AI interaction, game design, tangible interaction and participatory design, including a paper published at ACM CHI PLAY \'22. Courses included user-centred design, UX, visual design and prototyping, programming and 3D modelling. Included one year\'s leave to work at UngAalborg and two periods of maternity leave.',
      /* why a three-year degree took five: shown as a little bar under the entry */
      journey: { note: 'A three-year degree that took five: a year off to work at UngAalborg, a maternity leave, and then one more little one before the master\'s.',
        from: '2020-09', to: '2026-08', parts: [
          { kind: 'study', from: '2020-09', to: '2022-11', label: 'Studying' },
          { kind: 'work', from: '2022-12', to: '2024-01', label: 'A year off to work at UngAalborg', href: 'job.html?id=ungaalborg' },
          { kind: 'mum', from: '2024-02', to: '2025-01', label: 'Maternity leave' },
          { kind: 'study', from: '2025-02', to: '2025-06', label: 'Finishing the BA' },
          { kind: 'mum', from: '2025-07', to: '2026-08', label: 'Maternity leave' }] },
      projects: ['bewrite', 'eggventures', 'trekanten', 'rotatris'] },
    { id: 'freelance', kind: 'work', role: 'Freelance Graphic Designer', place: 'Self-employed', start: '2020', end: 'now', tags: [], projects: ['breadbykaerup', 'sana'],
      summary: 'Visual identities, logos, print and merchandise for small businesses and organisations: the BreadByKaerup logo and everything it ended up on, from signage and cups to two T-shirts, and the visual identity for SANA - The Wildlife Network. Open to new projects.',
      cv: 'Logos, visual identities, print and merchandise for small clients: the BreadByKaerup logo, signage, takeaway cups and two T-shirt designs (2020–2024), and the visual identity and business cards for SANA - The Wildlife Network (2021). Open to new projects.' },
    { id: 'ungaalborg', kind: 'work', role: 'Creative Project Coordinator', place: 'UngAalborg', start: '2022', end: '2024', page: true, tags: ['teaching'],
      cover: 'media/ungaalborg/flowers.webp', photos: ['flowers', 'normal-life', 'records', 'squiggles', 'shapes', 'hama'].map(n => 'media/ungaalborg/' + n + '.webp'),
      /* things I designed while I was there */
      made: [{ img: 'media/digital/posters/ansvar-1.webp', title: 'Det er dit ansvar!', meta: 'Campaign poster, 2023 · six colourways', href: 'digital.html',
        text: 'A poster for week 6, when we teach young people about healthy relationships, boundaries and sex. It is in my digital art, with all six colourways.' },
        { img: 'media/ungaalborg/sidesporet.webp', title: 'Sidesporet', meta: 'Podcast logo · from pencil sketch to logo', href: 'https://aalborgungdomsskole.dk/sidesporet/', cta: 'Hear the podcast ↗',
          text: 'The logo for UngAalborg\'s podcast, where a panel of young people and professionals talk through young people\'s anonymous dilemmas. It started as a pencil sketch, where the S curls around the rest of the name.' }],
      /* from Camilla Lindum's recommendation (files/recommendation-freyja-cornelius.pdf) */
      summary: 'Maternity cover at the youth culture house Blok X, responsible for its artistic projects and activities and for Street Station, the urban art studio for young up-and-coming artists where I had started out as one of the artists. I also taught creative classes for school classes, from drawing, painting and digital art to ceramics and graffiti at summer school. All of it run with a high degree of youth involvement.',
      bullets: [
        'Responsible for Street Station, an urban art studio for young up-and-coming artists in Aalborg, and for the artistic projects and activities at Blok X.',
        'Developed both the house and the studio together with the young people who use them.',
        'Taught creative classes for school classes, such as drawing and painting, digital art and ceramics, and summer school classes in graffiti and street art.',
        'Ran well-being courses (trivselsforløb) for school classes, together with project colleagues from other fields such as theatre: courses that use alternative ways of learning, like art, theatre and outdoor activities, to build a stronger class community.',
        'Part of the team behind a school programme for young people with high absence, where art helped build safety, trust and a sense of belonging.',
        'Took part in a redesign and up-cycling project with UAX, UngAalborg\'s 10th grade, and joined the class on its study trip to Budapest.',
        'Reached young people across the municipality through social media.',
        'Designed campaign material, including the poster series “Det er dit ansvar!” for week 6, on healthy relationships, boundaries and sex.',
        'Designed the logo for Sidesporet, UngAalborg\'s podcast where a panel of young people and professionals talk through young people\'s anonymous dilemmas.'],
      cv: 'Maternity cover at the youth culture house Blok X: responsible for the urban art studio Street Station and the house\'s art projects, with a high degree of youth involvement. Taught drawing, painting, digital art, ceramics and summer-school graffiti, ran well-being courses for school classes, was part of the team behind a school programme for young people with high absence, and took part in an up-cycling project with a 10th-grade class, including its study trip to Budapest. Social media, campaign material such as the “Det er dit ansvar!” posters, and the logo for the podcast Sidesporet.' },
    { id: 'cafe', kind: 'work', role: 'Social Media & Graphic Design Assistant', place: 'Kaffebaren', start: '2021', end: '2022', page: true, tags: ['photo'], projects: ['kaffebaren'],
      summary: 'Responsible for social media, photography and graphic design across the café\'s digital and physical communication, including posters, signage and menu design.',
      cv: 'Social media, photography and graphic design: an illustrated poster series, signage, the menu card and social media content, all in one recognisable visual style.' },
    { id: 'surdejsbageren', kind: 'work', role: 'Social Media Manager & Barista', place: 'Surdejsbageren', start: '2020', end: '2021', page: true, tags: ['photo'],
      summary: 'Managed and streamlined the bakery\'s social media presence through product photography, graphics and visual content. Created a consistent Instagram presentation, including custom imagery and graphics for story highlights and seasonal content.',
      cv: 'Product photography, graphics and visual content for the bakery\'s social media, including a cohesive Instagram highlight system.' },
    { id: 'photography', kind: 'work', role: 'Photographer', place: 'Friends & family', start: 'Ongoing', tags: ['photo'],
      summary: 'Family portraits, weddings and events, and pregnancy shoots for friends and family. Every shoot runs from planning and directing on the day to editing the final pictures.',
      cv: 'Photography for friends and family: family portraits, weddings and events, and pregnancy shoots, from planning and directing to editing the final pictures.' },
    { id: 'cogsci', kind: 'education', role: 'Cognitive Science (first year of the BSc, 60 ECTS)', place: 'Aarhus University', start: '2019', end: '2020', tags: [],
      summary: 'The full first year (60 ECTS) of the bachelor\'s in Cognitive Science, before I moved to Interaction Design: an introduction to cognitive science, cognition and communication, cognitive neuroscience, and experimental methods and statistics.', projects: ['emojis'],
      cv: 'Cognitive science, cognition and communication, cognitive neuroscience, and experimental methods and statistics, including an online experiment on how emojis change the way a message is read.' },
    { id: 'studiodanmark', kind: 'work', role: 'Photography & Video Assistant', place: 'StudioDanmark', start: '2017', end: '2017', page: true, tags: ['photo'],
      summary: 'Assisted with photography and video production for weddings, advertising and music videos in Denmark and abroad, gaining early hands-on experience with visual storytelling and creative production.',
      cv: 'Assisted with photography and video production for weddings, advertising and music videos in Denmark and abroad.' },
    { id: 'gym', kind: 'education', noCv: true,   /* on the Experience page, but left off the CV now that there is a degree */ role: 'Upper secondary school exam', place: 'MSG Haslev', start: '2015', end: '2017', tags: [],
      summary: 'Upper secondary exam with biology, mathematics and physical education as main subjects.' }
  ],

  skills: {
    Design: ['Interaction design', 'UX/UI design', 'Designing for AI', 'Participatory design', 'Prototyping', 'Game design', 'Visual identity', 'Illustration'],
    Research: ['Interviews', 'Workshops & Make-exercises', 'Usability testing (SUS)', 'Thematic analysis', 'Experiments & statistics'],
    Tools: ['Figma', 'Adobe XD', 'Illustrator', 'Photoshop', 'InDesign', 'Lightroom', 'Premiere Pro', 'Procreate', 'Unity & C#', 'Python', 'R', 'Generative AI (Claude, ChatGPT, prompting)', 'Arduino', 'SolidWorks', 'Laser cutting & 3D printing'],
    Making: ['Painting', 'Printmaking', 'Photography', 'Sewing', 'Crochet & knitting'],
    Languages: ['Danish (native)', 'English (fluent)']
  },
  /* the contact page: a short chat on the red phone (hello -> pick a topic or just type -> name -> email -> the mail app opens) */
  contact: {
    hello: ['Hi, I\'m Freyja.', 'What brings you here?'],
    topics: [
      { label: 'I have a project', reply: ['Fun! Tell me a little about it.'], placeholder: 'What are you working on?', subject: 'A project' },
      { label: 'An internship', reply: ['Oh, exciting!', 'What\'s the role, and where?'], placeholder: 'The role and the place', subject: 'An internship', face: 'surprised' },
      { label: 'A job opportunity', reply: ['Ooh, tell me more!', 'What\'s the job, and where?'], placeholder: 'The role, the team and the place', subject: 'A job opportunity', face: 'surprised' },
      { label: 'Just saying hi', reply: ['Hi back!', 'What\'s on your mind?'], placeholder: 'Write a message…', subject: 'Hi', default: true }],
    coda: 'Prefer coffee to email? I\'m in Aalborg.'
  },
  /* the CV's "Recognition" list: [what, detail, link] */
  recognition: [['ACM CHI PLAY \'22, Bremen', 'Eggventures: paper published and presented, and given the Out-of-Competition Jury Award.', 'project.html?id=eggventures']],

  art: {
    intro: 'Paintings, close-ups and moments from the middle of the process. Some are finished, some never quite will be. Click anything to see the painting it belongs to, from start to wherever it is now.',
    /* the wall: a grid of finished paintings, process moments, close-ups and clips.
       [painting, file, size, column, row] on a 4-column grid where a row is half a column tall.
       sizes: big = 2 columns x 5 rows, tall = 1 x 4 (the clips), p = 1 x 3, s = 1 x 2, l = 2 x 3.
       One main picture per painting plus a few chosen moments (the rest of each story opens in the big view).
       Rows with no painting ('' + paper / clay / note) are plain breathing tiles, like the digital wall; they never touch each other.
       Phones show the paintings two by two, with the note as the only plain tile */
    wall: [
      ['The Pink Man', 'pink-final', 'big', 1, 1],
      ['Abstract I', 'abs1-room', 'p', 3, 1],
      ['Abstract II', 'abs2-d1', 's', 4, 1],
      ['For baby B', 'baby-final', 'p', 4, 3],
      ['Barnedåb', 'dab-final', 'p', 3, 4],
      ['Metanoia', 'meta-4', 'p', 1, 6],
      ['The Orangutan', 'oran-final', 'p', 2, 6],
      ['', 'clay', 's', 4, 6],
      ['Nalle', 'nalle-room-1', 'p', 3, 7],
      ['The Orangutan', 'oran-clip', 'tall', 4, 8],
      ['Abstract II', 'abs2-final', 'l', 1, 9],
      ['', 'paper', 's', 3, 10],
      ['Abstract I', 'abs1-final', 'p', 1, 12],
      ['Metanoia', 'meta-d2', 's', 2, 12],
      ['Nalle', 'nalle-final', 'l', 3, 12],
      ['Lille blob', 'blob-cat', 'p', 2, 14],
      ['The Woman in the Clouds', 'woman-5', 'p', 1, 15],
      ['', 'paper', 's', 3, 15],
      ['Abstract I', 'abs1-d1', 's', 4, 15],
      ['Nalle', 'nalle-d1', 's', 2, 17],
      ['Mama wolf', 'wolf-final', 'big', 3, 17],
      ['Metanoia', 'meta-clip', 'tall', 1, 18],
      ['The Woman in the Clouds', 'woman-final', 'p', 2, 19],
      ['Lille blob', 'blob-final', 'l', 1, 22],
      ['', 'note', 'p', 3, 22],
      ['The Pink Man', 'pink-05', 'p', 4, 22],
      ['Mama wolf', 'wolf-d1', 'p', 1, 25],
      ['The Tiger', 'tiger-final', 'p', 2, 25],
      ['Metanoia', 'meta-final', 'l', 3, 25]],
    /* real paintings. Each opens large with its process underneath; medium and size to come */
    works: [
      { title: 'The Woman in the Clouds', year: 2022, img: 'media/art/woman-final.webp?v=2', ratio: 0.773,
        process: [['media/art/woman-1.webp?v=2', 'A textured base'], ['media/art/woman-2.webp?v=2', 'Red first'], ['media/art/woman-3.webp?v=2', 'Purple in the shadows'], ['media/art/woman-4.webp?v=2', 'Orange clouds'], ['media/art/woman-5.webp?v=2', 'A teal night sky'], ['media/art/woman-6.webp?v=2', 'Softening the clouds'], ['media/art/woman-7.webp?v=2', 'The arch'], ['media/art/woman-8.webp?v=2', 'The woman'], ['media/art/woman-final.webp?v=2', 'Finished']] },
      { title: 'Metanoia', year: 2022, img: 'media/art/meta-final.webp?v=2', ratio: 1.25,
        process: [['media/art/meta-1.webp', 'It started with a doll’s face'], ['media/art/meta-2.webp', 'The face, ready to cast'], ['media/art/meta-3.webp', 'Casts on the canvas'], ['media/art/meta-4.webp', 'Plaster faces'], ['media/art/meta-5.webp', 'A black base'], ['media/art/meta-6.webp', 'Spray paint'], ['media/art/meta-7.webp', 'Pouring'], ['media/art/meta-final.webp?v=2', 'Finished'], ['media/art/meta-d1.webp', 'Detail'], ['media/art/meta-d2.webp', 'Detail'], ['media/art/meta-d3.webp', 'Detail'], ['media/art/meta-d4.webp', 'Detail'], ['media/art/meta-clip.mp4', 'Close up, moving']] },
      { title: 'The Pink Man', year: 2022, img: 'media/art/pink-final.webp?v=3', ratio: 0.8,
        process: [['media/art/pink-01.webp', 'First rough sketch'], ['media/art/pink-02.webp', 'The drawing, inked in my notebook'],
          ['media/art/pink-03.webp', 'Transferred to the canvas'], ['media/art/pink-04.webp', 'Outlines'], ['media/art/pink-05.webp', 'First colours on the figure'],
          ['media/art/pink-06.webp', 'Starting on the background'], ['media/art/pink-07.webp', 'Blue behind the figure, stripes around it'],
          ['media/art/pink-08.webp', 'Filling the colour fields'], ['media/art/pink-final.webp?v=3', 'Finished']] },
      { title: 'The Orangutan', year: 2022, img: 'media/art/oran-final.webp?v=2', ratio: 0.7,
        process: [['media/art/oran-1.webp', 'It began as another painting'], ['media/art/oran-2.webp', 'A woman among sunflowers'], ['media/art/oran-3.webp', 'The sunflowers grow'], ['media/art/oran-4.webp', 'Painted over in patches of colour'], ['media/art/oran-5.webp', 'Making room'], ['media/art/oran-final.webp?v=2', 'Finished: the orangutan'], ['media/art/oran-clip.mp4', 'Close up, moving']] },
      { title: 'The Tiger', year: 2023, status: 'In progress', img: 'media/art/tiger-final.webp?v=2', ratio: 0.76,
        process: [['media/art/tiger-1.webp', 'Tiger and colour shapes'], ['media/art/tiger-2.webp', 'The background comes together'], ['media/art/tiger-d1.webp', 'The face, close up'], ['media/art/tiger-final.webp?v=2', 'Where it is now']] },
      { title: 'Abstract I', year: 2025, img: 'media/art/abs1-final.webp?v=2', ratio: 0.667,
        process: [['media/art/abs1-1.webp', 'First layers, flat on the table'], ['media/art/abs1-2.webp', 'Building the colour fields'], ['media/art/abs1-3.webp', 'Adding the dark speckles'], ['media/art/abs1-final.webp?v=2', 'Finished'], ['media/art/abs1-d1.webp', 'Detail'], ['media/art/abs1-d2.webp', 'Detail'], ['media/art/abs1-room-2.webp', 'On the wall'], ['media/art/abs1-room-3.webp', 'On the wall, by the kitchen'], ['media/art/abs1-room.webp', 'Finished, down the hallway']] },
      { title: 'Abstract II', year: 2022, img: 'media/art/abs2-final.webp?v=2', ratio: 1.271,
        process: [['media/art/abs2-1.webp', 'Early layers'], ['media/art/abs2-final.webp?v=2', 'Finished'], ['media/art/abs2-d1.webp', 'Detail'], ['media/art/abs2-d2.webp', 'Detail'], ['media/art/abs2-d3.webp', 'Detail']] },
      { title: 'For baby B', year: 2025, img: 'media/art/baby-final.webp?v=2', ratio: 0.8,
        process: [['media/art/baby-1.webp', 'A red frame'], ['media/art/baby-2.webp', 'Cut into stripes'], ['media/art/baby-3.webp', 'A textured sky'], ['media/art/baby-4.webp', 'Sun rays'], ['media/art/baby-final.webp?v=2', 'Finished']] }
      ,{ title: 'Mama wolf', year: 2026, img: 'media/art/wolf-final.webp?v=2', ratio: 0.71,
        process: [['media/art/wolf-1.webp', 'It started as a seascape in an old frame'], ['media/art/wolf-2.webp', 'A pink sunset over the sea'], ['media/art/wolf-3.webp', 'Painted over: mountains and a moon'], ['media/art/wolf-4.webp', 'A pinker sky, deeper shadows'], ['media/art/wolf-final.webp?v=2', 'Finished, in a gold frame'], ['media/art/wolf-d1.webp', 'The wolf'], ['media/art/wolf-d2.webp', 'The moon']] },
      { title: 'Barnedåb', year: 2026, img: 'media/art/dab-final.webp', ratio: 0.753,
        process: [['media/art/dab-1.webp', 'Pencil sketch on the canvas'], ['media/art/dab-2.webp', 'A wash of green'], ['media/art/dab-final.webp', 'Finished'], ['media/art/dab-d1.webp', 'Detail']] },
      { title: 'Lille blob', year: 2023, img: 'media/art/blob-final.webp', ratio: 1.456,
        process: [['media/art/blob-sketch-2.webp', 'A first pencil sketch'], ['media/art/blob-final.webp', 'The castle'], ['media/art/blob-sketch-1.webp', 'The cat, sketched in pencil'], ['media/art/blob-cat.webp?v=2', 'The cat']] },
      { title: 'Nalle', year: 2021, img: 'media/art/nalle-final.webp?v=2', ratio: 1.4,
        process: [['media/art/nalle-1.webp', 'Painted flat on the dining table'], ['media/art/nalle-final.webp?v=2', 'Finished'],
                  ['media/art/nalle-d1.webp?v=2', 'Detail'], ['media/art/nalle-d2.webp', 'Detail'], ['media/art/nalle-d3.webp', 'Detail, signed in the corner'],
                  ['media/art/nalle-d4.webp', 'Detail'], ['media/art/nalle-room-2.webp', 'On the wall'], ['media/art/nalle-room-1.webp', 'Finished, on the wall']] }
    ],
    note: 'From the first layer to the last.',   /* the one line on the plain note tile */
    process: 'Here is one of them, from the first rough lines in my notebook to the finished painting. Click a stage to see it large.'
  },

  /* the front page's "Off the clock" strip: a few real pieces, each leading to where it lives */
  offClock: {
    eyebrow: 'Art, digital & clothing',
    links: [['Paintings', 'paintings.html'], ['Digital art', 'digital.html'], ['Clothing', 'clothing.html']],
    /* the carousel: a few at a time, arrows to see more. href = where the piece lives on the site; without one it opens large */
    items: [
      { title: 'The Pink Man', img: 'media/art/pink-final.webp?v=3', href: 'paintings.html' },
      { title: 'Dream Team', img: 'media/digital/posters/dream-1.webp?v=2', href: 'digital.html' },
      { title: 'Faces', img: 'media/digital/line-5.webp', clip: 'media/digital/line-5.mp4', href: 'digital.html', white: true },
      { title: 'A Candy Crush costume', img: 'media/clothing/phone.webp?v=2', href: 'clothing.html' },
      { title: 'Metanoia', img: 'media/art/meta-clip.webp', clip: 'media/art/meta-clip.mp4', href: 'paintings.html' },
      { title: 'A bouquet of paper flowers', img: 'media/about/bouquet.webp', href: 'about.html' },
      { title: 'Ceramics', img: 'media/about/mug-butterflies.webp', href: 'about.html' },
      { title: 'A sunflower cup', img: 'media/about/sunflower-cup.webp' },
      { title: 'A papier-mâché mobile', img: 'media/about/mobile.webp', href: 'about.html' },
      { title: 'A wedding sign', img: 'media/about/sign-wedding.webp' },
      { title: 'The Tiger, among the plants', img: 'media/about/tiger-home.webp', href: 'paintings.html' },
      { title: 'A colourful cardboard face', img: 'media/about/collage.webp', href: 'about.html' }]
  },

  /* the Art overview: one door per kind of work. img/clip is what the door shows */
  artIndex: {
    eyebrow: 'Made by hand',
    intro: 'Next to the design work I paint and draw, on canvas and on the iPad. Pick a door.',
    also: [['Photography', 'photo.html'], ['The notebook', 'sketchbook.html']],
    doors: [
      { id: 'paintings', href: 'paintings.html', title: 'Paintings', unit: 'paintings', text: 'Canvases big and small, from The Pink Man to abstract pours. Click any piece to follow it from the first sketch to its current state or finished painting.', img: 'media/art/pink-final.webp?v=3' },
      { id: 'digital', href: 'digital.html', title: 'Digital art', unit: 'pieces', text: 'One-line drawings that draw themselves, posters, and logos and prints made for Kaffebaren, BreadByKaerup, SANA and UngAalborg.', clip: 'media/digital/line-5.mp4', bg: '#fff' }
    ]
  },

  digital: {
    intro: 'Posters, logos and one-line drawings, made in Procreate and Adobe Illustrator. Some are gifts and personal projects, others were made for Kaffebaren, BreadByKaerup, SANA and UngAalborg.',
    /* the grid: 4 columns, a row is a third of a column, so a 1 x 4 tile is exactly the drawings' 3:4.
       [work number in the list below | 'poster:id' | plain tile 'navy' | 'black' | 'clay' | 'moss' | 'note', columns, rows, column, row]. The plain tiles are breathing room */
    grid: [[3, 2, 8, 1, 1], ['poster:dream', 1, 4, 3, 1], [1, 1, 4, 4, 1], ['poster:blast', 2, 4, 3, 5],
      ['poster:tee23', 1, 4, 1, 9], ['poster:bbklogo', 1, 4, 2, 9], ['clay', 1, 4, 1, 13], [0, 1, 4, 2, 13], [5, 2, 8, 3, 9],
      ['poster:kaffe', 1, 4, 1, 17], ['note', 1, 4, 2, 17], [7, 1, 4, 3, 17], ['poster:poop', 1, 4, 4, 17],
      ['poster:sana', 2, 4, 1, 21], [6, 1, 4, 3, 21], ['poster:kram', 1, 4, 4, 21],
      [8, 1, 4, 1, 25], ['navy', 1, 4, 2, 25], ['poster:teexmas', 1, 4, 1, 29], ['poster:mono', 1, 4, 2, 29], [4, 2, 8, 3, 25],
      ['poster:kfood', 1, 4, 1, 33], ['moss', 1, 4, 2, 33], [2, 1, 4, 3, 33], ['poster:pixel', 1, 4, 4, 33],
      ['black', 1, 4, 1, 37], ['poster:ansvar', 1, 4, 2, 37], ['poster:sanabadge', 1, 4, 3, 37], ['poster:sidesporet', 1, 4, 4, 37]],
    /* phones (2 columns): the same tiles in this order, filled row by row. Wide tiles take a whole row, the others pair up,
       and no two plain tiles ever share an edge (they only meet corner to corner). A plain tile listed twice = its 1st and 2nd use.
       The two T-shirts and the two SANA pieces are kept far apart */
    gridMobile: [3, 'poster:dream', 1, 'poster:blast', 'poster:tee23', 'poster:bbklogo', 5, 'clay', 0, 'poster:kaffe', 7, 'poster:poop', 'note',
      'poster:sana', 6, 'poster:kram', 8, 'navy', 'poster:teexmas', 'poster:mono', 4, 'poster:kfood', 'moss', 2, 'poster:pixel', 'black', 'poster:ansvar', 'poster:sanabadge', 'poster:sidesporet'],
    /* posters. Several colourways of one design share a tile and slowly change from one to the next */
    posters: {
      dream: { title: 'Dream Team', medium: 'Poster, four colourways', story: 'A gift for my sister: our dog Bønne and her nickname, Pølle.', imgs: [1, 2, 3, 4].map(n => `media/digital/posters/dream-${n}.webp?v=2`) },
      poop: { title: 'Full of Beans', medium: 'Poster, four colourways', story: 'A gift for my sister: our dog Bønne and her nickname, Pølle.', imgs: [1, 2, 3, 4].map(n => `media/digital/posters/poop-${n}.webp?v=2`) },
      sana: { title: 'One name, everywhere', from: 'SANA - The Wildlife Network', href: 'project.html?id=sana', medium: 'Business card idea', imgs: ['media/sana/naming.webp'], fit: 'contain',
        story: 'An idea for SANA\'s card: one name that works as website, email and social media. Not the one she chose, but still a favourite of mine.' },
      sanabadge: { title: 'SANA badges', from: 'SANA - The Wildlife Network', href: 'project.html?id=sana', medium: 'Logo badges', imgs: ['media/sana/badges.webp'], fit: 'contain' },
      mono: { title: 'Wedding monogram', medium: 'Monogram', story: 'The couple\'s initials, D and N, drawn by hand in pencil and then made digital.', still: true,
        imgs: ['media/digital/posters/mono-final.webp', 'media/digital/posters/mono-sketch-1.webp', 'media/digital/posters/mono-sketch-2.webp'],
        caps: ['The finished monogram', 'Trying out the letters', 'The pencil sketch'] },
      sidesporet: { title: 'Sidesporet', medium: 'Podcast logo', madeAt: ['UngAalborg', 'job.html?id=ungaalborg'], story: 'The logo for UngAalborg\'s podcast, where young people and professionals talk through young people\'s anonymous dilemmas. Drawn in pencil first, then made digital.', still: true, fit: 'contain',
        imgs: ['media/digital/posters/sidesporet-final.webp?v=2', 'media/digital/posters/sidesporet-sketch.webp'], caps: ['The finished logo', 'The pencil sketch'] },
      pixel: { title: 'Pixel Bean', medium: 'Poster', story: 'A gift for my sister: our dog Bønne and her nickname, Pølle.', imgs: ['media/digital/posters/pixel.webp'] },
      blast: { title: 'Mosaic Blast', medium: 'Poster', imgs: ['media/digital/posters/blast.webp'], fit: 'contain' },
      ansvar: { title: 'Det er dit ansvar!', madeAt: ['UngAalborg', 'job.html?id=ungaalborg'], medium: 'Campaign poster for UngAalborg, six colourways', story: 'Made for week 6, when young people learn about healthy relationships, boundaries and sex.', year: 2023, imgs: [1, 2, 3, 4, 5, 6].map(n => `media/digital/posters/ansvar-${n}.webp`), fit: 'contain' },
      /* work made for clients. These tiles link to the project they belong to */
      kaffe: { title: 'Meget mere end bare kaffe', medium: 'Poster for Kaffebaren', from: 'Kaffebaren', href: 'project.html?id=kaffebaren', imgs: [0, 3, 5, 8].map(n => `media/kaffebaren/poster-${n}.webp${n ? '' : '?v=2'}`) },
      kram: { title: 'Kaffe er som et kram', medium: 'Poster for Kaffebaren', from: 'Kaffebaren', href: 'project.html?id=kaffebaren', imgs: ['media/kaffebaren/poster-2.webp'] },
      kfood: { title: 'Lad dig friste', medium: 'Poster for Kaffebaren', from: 'Kaffebaren', href: 'project.html?id=kaffebaren', imgs: ['media/kaffebaren/poster-7.webp'] },
      tee23: { title: 'T-shirt print', medium: 'For BreadByKaerup', from: 'BreadByKaerup', href: 'project.html?id=breadbykaerup', imgs: ['media/breadbykaerup/tee-2023.webp'] },
      teexmas: { title: 'Christmas T-shirt', medium: 'For BreadByKaerup', from: 'BreadByKaerup', href: 'project.html?id=breadbykaerup', imgs: ['media/breadbykaerup/tee-xmas.webp'] },
      bbklogo: { title: 'The logo', medium: 'For BreadByKaerup', from: 'BreadByKaerup', href: 'project.html?id=breadbykaerup', imgs: ['media/breadbykaerup/logo-circle.webp'], fit: 'contain' }
    },
    note: 'One line. No lifting the pen.',
    /* screen recordings, cropped to the canvas and sped up to ~30 s loops. Titles are working titles */
    works: [
      { title: 'Medusa', year: 2022, medium: 'One-line drawing, Procreate', clip: 'media/digital/line-4.mp4' },
      { title: 'Curls', year: 2022, medium: 'One-line drawing, Procreate', clip: 'media/digital/line-1.mp4' },
      { title: 'Two pandas', year: 2022, medium: 'One-line drawing, Procreate', clip: 'media/digital/line-6b.mp4' },
      { title: 'Poppies', year: 2022, medium: 'One-line drawing, Procreate', clip: 'media/digital/line-3.mp4' },
      { title: 'David', year: 2022, medium: 'One-line drawing, Procreate', clip: 'media/digital/line-7b.mp4' },
      { title: 'Faces', year: 2022, medium: 'One-line drawing, Procreate', clip: 'media/digital/line-5.mp4' },
      { title: 'Turning away', year: 2022, medium: 'One-line drawing, Procreate', clip: 'media/digital/line-2.mp4' },
      { title: 'The bust', year: 2022, medium: 'One-line drawing, Procreate', clip: 'media/digital/line-8b.mp4' },
      { title: 'Reaching', year: 2022, medium: 'One-line drawing, Procreate', clip: 'media/digital/line-9b.mp4' }
    ]
  },

  photo: {
    intro: 'I take photos of people, places and small details, and I have worked with photography and social media professionally.',
    /* one gallery, travel and people mixed: { title, img (large view), thumb (-sm, for the grid), ratio }.
       label + alt: a photo that exists in colour and in black and white. The grid shows one, hovering shows the other,
       and the large view lets you switch between them */
    photos: [
      { title: 'A kiss under the arch', img: 'media/photo/people-8279-bw.webp', thumb: 'media/photo/people-8279-bw-sm.webp', ratio: 0.667, label: 'Black & white', alt: { img: 'media/photo/people-8279.webp', thumb: 'media/photo/people-8279-sm.webp', label: 'Colour' } },
      { title: 'A newborn in the mirror', img: 'media/photo/people-0644.webp', thumb: 'media/photo/people-0644-sm.webp', ratio: 0.667 },
      { title: 'Rice fields', img: 'media/photo/travel-03171.webp', thumb: 'media/photo/travel-03171-sm.webp', ratio: 1.5 },
      { title: 'Up in the air', img: 'media/photo/people-6322.webp', thumb: 'media/photo/people-6322-sm.webp', ratio: 1.5 },
      { title: 'Chasing bubbles', img: 'media/photo/people-9448.webp', thumb: 'media/photo/people-9448-sm.webp', ratio: 0.667 },
      { title: 'Just married', img: 'media/photo/people-8288.webp', thumb: 'media/photo/people-8288-sm.webp', ratio: 0.667, label: 'Colour', alt: { img: 'media/photo/people-8288-bw.webp', thumb: 'media/photo/people-8288-bw-sm.webp', label: 'Black & white' } },
      { title: 'Temple faces, Angkor, Cambodia', img: 'media/photo/travel-04020.webp', thumb: 'media/photo/travel-04020-sm.webp', ratio: 1.5 },
      { title: 'Christmas in red', img: 'media/photo/people-6969.webp', thumb: 'media/photo/people-6969-sm.webp', ratio: 0.667 },
      { title: 'Waiting for a baby', img: 'media/photo/people-8687.webp', thumb: 'media/photo/people-8687-sm.webp', ratio: 0.667 },
      { title: 'The wedding kiss', img: 'media/photo/people-7825.webp', thumb: 'media/photo/people-7825-sm.webp', ratio: 1.5, label: 'Colour', alt: { img: 'media/photo/people-7825-bw.webp', thumb: 'media/photo/people-7825-bw-sm.webp', label: 'Black & white' } },
      { title: 'Rice terraces, the Philippines', img: 'media/photo/travel-04854.webp', thumb: 'media/photo/travel-04854-sm.webp', ratio: 0.667 },
      { title: 'Under the old oak', img: 'media/photo/people-6283.webp', thumb: 'media/photo/people-6283-sm.webp', ratio: 1.5 },
      { title: 'Bubbles everywhere', img: 'media/photo/people-9436.webp', thumb: 'media/photo/people-9436-sm.webp', ratio: 0.667 },
      { title: 'A family kiss', img: 'media/photo/people-8206-bw.webp', thumb: 'media/photo/people-8206-bw-sm.webp', ratio: 1.5, label: 'Black & white', alt: { img: 'media/photo/people-8206.webp', thumb: 'media/photo/people-8206-sm.webp', label: 'Colour' } },
      { title: 'Borobudur at sunrise, Indonesia', img: 'media/photo/travel-03406.webp', thumb: 'media/photo/travel-03406-sm.webp', ratio: 1.5 },
      { title: 'Her own walk', img: 'media/photo/people-8349.webp', thumb: 'media/photo/people-8349-sm.webp', ratio: 0.667, label: 'Colour', alt: { img: 'media/photo/people-8349-bw.webp', thumb: 'media/photo/people-8349-bw-sm.webp', label: 'Black & white' } },
      { title: 'All smiles on the blanket', img: 'media/photo/people-6473.webp', thumb: 'media/photo/people-6473-sm.webp', ratio: 1.5 },
      { title: 'Terraces up the hillside, the Philippines', img: 'media/photo/travel-04896.webp', thumb: 'media/photo/travel-04896-sm.webp', ratio: 0.667 },
      { title: 'A quiet moment in the courtyard', img: 'media/photo/people-8251-bw.webp', thumb: 'media/photo/people-8251-bw-sm.webp', ratio: 0.667, label: 'Black & white', alt: { img: 'media/photo/people-8251.webp', thumb: 'media/photo/people-8251-sm.webp', label: 'Colour' } },
      { title: 'The first pictures', img: 'media/photo/people-8562.webp', thumb: 'media/photo/people-8562-sm.webp', ratio: 1.5 },
      { title: 'Reaching up', img: 'media/photo/people-7967-bw.webp', thumb: 'media/photo/people-7967-bw-sm.webp', ratio: 0.667 },
      { title: 'Stone guardians', img: 'media/photo/travel-04576.webp', thumb: 'media/photo/travel-04576-sm.webp', ratio: 1.5 },
      { title: 'Clapping by the tree', img: 'media/photo/people-6702.webp', thumb: 'media/photo/people-6702-sm.webp', ratio: 1.5 },
      { title: 'Blue hydrangeas', img: 'media/photo/people-8184.webp', thumb: 'media/photo/people-8184-sm.webp', ratio: 0.667, label: 'Colour', alt: { img: 'media/photo/people-8184-bw.webp', thumb: 'media/photo/people-8184-bw-sm.webp', label: 'Black & white' } },
      { title: 'Elephant', img: 'media/photo/travel-03616.webp', thumb: 'media/photo/travel-03616-sm.webp', ratio: 1.5 },
      { title: 'Reaching for bubbles', img: 'media/photo/people-9431.webp', thumb: 'media/photo/people-9431-sm.webp', ratio: 0.667 },
      { title: 'By the old door', img: 'media/photo/people-7960-bw.webp', thumb: 'media/photo/people-7960-bw-sm.webp', ratio: 1.5 },
      { title: 'Into the jungle', img: 'media/photo/travel-04901.webp', thumb: 'media/photo/travel-04901-sm.webp', ratio: 0.667 },
      { title: 'Held close in the park', img: 'media/photo/people-6365.webp', thumb: 'media/photo/people-6365-sm.webp', ratio: 1.5 },
      { title: 'Almost there', img: 'media/photo/people-8327.webp', thumb: 'media/photo/people-8327-sm.webp', ratio: 1.5, label: 'Colour', alt: { img: 'media/photo/people-8327-bw.webp', thumb: 'media/photo/people-8327-bw-sm.webp', label: 'Black & white' } },
      { title: 'A temple in the forest, Cambodia', img: 'media/photo/travel-04087.webp', thumb: 'media/photo/travel-04087-sm.webp', ratio: 1.5 },
      { title: 'Through the archway', img: 'media/photo/people-8281-bw.webp', thumb: 'media/photo/people-8281-bw-sm.webp', ratio: 0.667 },
      { title: 'Laughing by the tree', img: 'media/photo/people-6701.webp', thumb: 'media/photo/people-6701-sm.webp', ratio: 1.5 },
      { title: 'Rice terraces from above, the Philippines', img: 'media/photo/travel-04919.webp', thumb: 'media/photo/travel-04919-sm.webp', ratio: 0.667 },
      { title: 'All three at the door', img: 'media/photo/people-7965.webp', thumb: 'media/photo/people-7965-sm.webp', ratio: 0.667, label: 'Colour', alt: { img: 'media/photo/people-7965-bw.webp', thumb: 'media/photo/people-7965-bw-sm.webp', label: 'Black & white' } },
      { title: 'Bubbles by the water', img: 'media/photo/people-9081.webp', thumb: 'media/photo/people-9081-sm.webp', ratio: 0.667 },
      { title: 'Borobudur, Indonesia', img: 'media/photo/travel-03497.webp', thumb: 'media/photo/travel-03497-sm.webp', ratio: 1.5 },
      { title: 'On the sofa with the scans', img: 'media/photo/people-8561.webp', thumb: 'media/photo/people-8561-sm.webp', ratio: 1.5 },
      { title: 'A city by the sea', img: 'media/photo/travel-04749.webp', thumb: 'media/photo/travel-04749-sm.webp', ratio: 1.5 },
      { title: 'A family in the park', img: 'media/photo/people-6285.webp', thumb: 'media/photo/people-6285-sm.webp', ratio: 1.5 },
      { title: 'Running to mum and dad', img: 'media/photo/people-8328.webp', thumb: 'media/photo/people-8328-sm.webp', ratio: 1.5, label: 'Colour', alt: { img: 'media/photo/people-8328-bw.webp', thumb: 'media/photo/people-8328-bw-sm.webp', label: 'Black & white' } },
      { title: 'Clouds in the valley', img: 'media/photo/travel-04857.webp', thumb: 'media/photo/travel-04857-sm.webp', ratio: 0.667 },
      { title: 'Under the lamp', img: 'media/photo/people-7975-bw.webp', thumb: 'media/photo/people-7975-bw-sm.webp', ratio: 1.5 },
      { title: 'A pond between the terraces, the Philippines', img: 'media/photo/travel-04948.webp', thumb: 'media/photo/travel-04948-sm.webp', ratio: 1.5 },
      { title: 'Walking out together', img: 'media/photo/people-8287-bw.webp', thumb: 'media/photo/people-8287-bw-sm.webp', ratio: 0.667 },
      { title: 'Angkor, Cambodia', img: 'media/photo/travel-04025.webp', thumb: 'media/photo/travel-04025-sm.webp', ratio: 1.5 },
      { title: 'At the town hall', img: 'media/photo/people-7829-bw.webp', thumb: 'media/photo/people-7829-bw-sm.webp', ratio: 1.5 },
      { title: 'A waterfall in the hills, the Philippines', img: 'media/photo/travel-04954.webp', thumb: 'media/photo/travel-04954-sm.webp', ratio: 0.667 },
      { title: 'Light over the mountains', img: 'media/photo/travel-04391.webp', thumb: 'media/photo/travel-04391-sm.webp', ratio: 1.5 },
      { title: 'Out in the open', img: 'media/photo/travel-03685.webp', thumb: 'media/photo/travel-03685-sm.webp', ratio: 1.5 },
      { title: 'A small village school', img: 'media/photo/travel-04894.webp', thumb: 'media/photo/travel-04894-sm.webp', ratio: 1.5 },
      { title: 'Rice terraces, the Philippines', img: 'media/photo/travel-05016.webp', thumb: 'media/photo/travel-05016-sm.webp', ratio: 1.5 }
    ]
  },

  /* The notebook: spreads of two pages (L, R), each 520 x 680. Positions in page pixels; r = tilt in degrees. Built by perf/nbk2.py.
     pic = a print you can move · flap = a print taped at the top only: it flips up and shows the quote under it (hide) · pol = a polaroid, for photos only
     note / title = handwriting · link = handwriting that links to the finished piece · tapes: washi tape (c = red | navy | sage | sun) */
  sketchbook: [
    {"L": [{"t": "title", "text": "Notebook", "x": 60, "y": 70, "w": 400, "r": -2}, {"t": "note", "text": "Drawings, sketches and half-ideas.", "x": 66, "y": 170, "w": 380, "r": -1}, {"t": "note", "text": "Turn a page by clicking or dragging its edge.", "phone": "Swipe a page up to turn it, or just tap it.", "x": 66, "y": 230, "w": 370, "r": -1}, {"t": "sticky", "text": "Still filling this one in. More pages on the way!", "x": 200, "y": 450, "w": 250, "r": 4, "tape": {"c": "sage", "x": 75, "y": -13, "w": 100, "r": -3}}], "R": [{"t": "note", "text": "two faces, pencil", "x": 120, "y": 90, "w": 260, "r": -3}, {"t": "flap", "src": "media/notebook/sk-faces.webp", "x": 140, "y": 344, "w": 215, "r": 2, "tape": {"c": "red", "x": 50, "y": -12, "w": 120, "r": -2}, "hide": "My curiosity has a habit of becoming projects.", "ratio": 1.3333}]},
    {"L": [{"t": "pic", "src": "media/notebook/sk-sleep.webp", "x": 70, "y": 70, "w": 330, "r": -3, "tapes": [{"c": "navy", "x": 105, "y": -12, "w": 120, "r": 3}], "ratio": 1.3333}, {"t": "note", "text": "asleep", "x": 300, "y": 545, "w": 120, "r": -4}], "R": [{"t": "note", "text": "pencil studies, late evenings", "x": 90, "y": 100, "w": 330, "r": -2}, {"t": "flap", "src": "media/notebook/sk-child.webp", "x": 150, "y": 351, "w": 210, "r": 2, "tape": {"c": "sage", "x": 50, "y": -12, "w": 120, "r": -2}, "hide": "Try it, look at it, adjust it, try again.", "ratio": 1.3333}]},
    {"L": [{"t": "note", "text": "First semester at university, 2020: redesigning a snack vending machine.", "x": 60, "y": 60, "w": 400, "r": -1}, {"t": "pic", "src": "media/notebook/nb-vending-sketch.webp", "x": 50, "y": 170, "w": 420, "r": -2, "tapes": [{"c": "red", "x": 150, "y": -12, "w": 120, "r": 2}], "ratio": 0.6429}, {"t": "note", "text": "the first sketch", "x": 260, "y": 470, "w": 200, "r": -3}], "R": [{"t": "note", "text": "the redesign, with art on the sides", "x": 70, "y": 120, "w": 380, "r": -1}, {"t": "flap", "src": "media/notebook/nb-vending.webp", "x": 70, "y": 341, "w": 380, "r": 1.5, "tape": {"c": "sun", "x": 130, "y": -12, "w": 120, "r": -2}, "hide": "What if we tried…?", "ratio": 0.7343}]},
    {"L": [{"t": "note", "text": "a concept with hot-air balloons", "x": 80, "y": 120, "w": 360, "r": -1}, {"t": "flap", "src": "media/notebook/nb-balloon.webp", "x": 60, "y": 335, "w": 390, "r": -1.5, "tape": {"c": "navy", "x": 135, "y": -12, "w": 120, "r": 2}, "hide": "I love learning something I don’t know yet.", "ratio": 0.7314}], "R": [{"t": "pic", "src": "media/notebook/nb-shaker.webp", "x": 45, "y": 90, "w": 430, "r": 2, "tapes": [{"c": "sage", "x": 155, "y": -12, "w": 120, "r": -3}], "ratio": 0.7071}, {"t": "note", "text": "ideas first, details later", "x": 120, "y": 430, "w": 300, "r": -2}]},
    {"L": [{"t": "title", "text": "Before they were finished", "x": 50, "y": 110, "w": 430, "r": -2}, {"t": "note", "text": "Sketches for paintings, posters and logos. Each one links to what it became.", "x": 66, "y": 230, "w": 380, "r": -1}], "R": [{"t": "link", "text": "→ the finished painting: Barnedåb", "href": "paintings.html?open=dab-final", "x": 80, "y": 100, "w": 380, "r": -1}, {"t": "flap", "src": "media/notebook/sk-dab-1.webp", "x": 150, "y": 353, "w": 220, "r": 2, "tape": {"c": "red", "x": 50, "y": -12, "w": 120, "r": -2}, "hide": "Getting it wrong is part of getting it right.", "ratio": 1.2592}]},
    {"L": [{"t": "pic", "src": "media/notebook/sk-pink-01.webp", "x": 80, "y": 60, "w": 280, "r": -3, "tapes": [{"c": "sun", "x": 80, "y": -12, "w": 120, "r": 2}], "ratio": 1.3793}, {"t": "note", "text": "a first rough sketch", "x": 230, "y": 480, "w": 230, "r": -3}], "R": [{"t": "note", "text": "then inked", "x": 80, "y": 90, "w": 160, "r": -3}, {"t": "link", "text": "→ The Pink Man", "href": "paintings.html?open=pink-final", "x": 250, "y": 120, "w": 200, "r": -1}, {"t": "flap", "src": "media/notebook/sk-pink-02.webp", "x": 150, "y": 336, "w": 210, "r": 3, "tape": {"c": "navy", "x": 45, "y": -12, "w": 120, "r": -2}, "hide": "It started with drawing and painting, and it never really stopped.", "ratio": 1.4118}]},
    {"L": [{"t": "pic", "src": "media/notebook/sk-blob-bus.webp", "x": 50, "y": 90, "w": 400, "r": -2, "tapes": [{"c": "sage", "x": 140, "y": -12, "w": 120, "r": 2}], "ratio": 0.6892}, {"t": "note", "text": "a first sketch", "x": 90, "y": 400, "w": 300, "r": -2}], "R": [{"t": "note", "text": "Lille blob: the cat, before it got its colours", "x": 70, "y": 110, "w": 380, "r": -2}, {"t": "link", "text": "→ the painting", "href": "paintings.html?open=blob-cat", "x": 240, "y": 280, "w": 200, "r": -1}, {"t": "flap", "src": "media/notebook/sk-blob-cat.webp", "x": 160, "y": 342, "w": 200, "r": 3, "tape": {"c": "red", "x": 40, "y": -12, "w": 120, "r": -2}, "hide": "Every painting starts as a bit of a mess.", "ratio": 1.4581}]},
    {"L": [{"t": "pic", "src": "media/notebook/sk-bbk-first.webp", "x": 40, "y": 60, "w": 200, "r": -3, "tapes": [{"c": "navy", "x": 40, "y": -12, "w": 120, "r": 2}], "ratio": 1.4203}, {"t": "pic", "src": "media/notebook/sk-bbk-logo.webp", "x": 270, "y": 120, "w": 210, "r": 3, "tapes": [{"c": "navy", "x": 45, "y": -12, "w": 120, "r": -2}], "ratio": 1.3333}, {"t": "note", "text": "a logo for a bakery, in pencil", "x": 60, "y": 450, "w": 380, "r": -2}, {"t": "link", "text": "→ the finished logo", "href": "project.html?id=breadbykaerup&open=logo-circle", "x": 200, "y": 510, "w": 260, "r": -1}], "R": [{"t": "note", "text": "a motif for a T-shirt", "x": 70, "y": 100, "w": 230, "r": -2}, {"t": "link", "text": "→ the T-shirt", "href": "clothing.html?open=tee-2023", "x": 300, "y": 120, "w": 170, "r": -1}, {"t": "flap", "src": "media/notebook/sk-bbk-motif.webp", "x": 150, "y": 344, "w": 215, "r": 2, "tape": {"c": "sun", "x": 48, "y": -12, "w": 120, "r": -2}, "hide": "Draw it by hand first.", "ratio": 1.3333}]},
    {"L": [{"t": "note", "text": "a poster sketch for a café", "x": 60, "y": 90, "w": 280, "r": -2}, {"t": "link", "text": "→ the posters", "href": "project.html?id=kaffebaren&open=poster-0", "x": 200, "y": 140, "w": 160, "r": -1}, {"t": "flap", "src": "media/notebook/sk-kaffe.webp", "x": 150, "y": 334, "w": 215, "r": -2, "tape": {"c": "red", "x": 48, "y": -12, "w": 120, "r": 2}, "hide": "Make it, look at it, change it.", "ratio": 1.3873}], "R": [{"t": "pic", "src": "media/notebook/sk-egg-logos.webp", "x": 50, "y": 70, "w": 400, "r": 2, "tapes": [{"c": "sage", "x": 140, "y": -12, "w": 120, "r": -3}], "ratio": 0.6742}, {"t": "note", "text": "logo ideas for a game", "x": 80, "y": 368, "w": 260, "r": -2}, {"t": "link", "text": "→ Eggventures", "href": "project.html?id=eggventures&open=poster", "x": 260, "y": 432, "w": 200, "r": -1}]},
    {"L": [{"t": "pic", "src": "media/notebook/sk-rot-1.webp", "x": 50, "y": 60, "w": 400, "r": -2, "tapes": [{"c": "navy", "x": 140, "y": -12, "w": 120, "r": 2}], "ratio": 0.75}, {"t": "note", "text": "a Tetris you play with your hands", "x": 70, "y": 375, "w": 360, "r": -2}, {"t": "link", "text": "→ the Rotatris arcade", "href": "project.html?id=rotatris&open=final-cabinet", "x": 160, "y": 432, "w": 280, "r": -1}], "R": [{"t": "note", "text": "a wedding monogram", "x": 70, "y": 90, "w": 230, "r": -2}, {"t": "link", "text": "→ the monogram", "href": "digital.html?open=mono-final", "x": 230, "y": 140, "w": 190, "r": -1}, {"t": "flap", "src": "media/notebook/sk-mono-2.webp", "x": 160, "y": 365, "w": 205, "r": 3, "tape": {"c": "red", "x": 42, "y": -12, "w": 120, "r": -2}, "hide": "D and N, for a wedding.", "ratio": 1.2931}]},
    {"L": [{"t": "pic", "src": "media/digital/posters/sidesporet-sketch.webp", "x": 50, "y": 90, "w": 400, "r": 2, "tapes": [{"c": "sun", "x": 140, "y": -12, "w": 120, "r": -2}], "ratio": 0.7819}, {"t": "note", "text": "a logo for a podcast, in pencil", "x": 70, "y": 440, "w": 360, "r": -2}, {"t": "link", "text": "→ the logo", "href": "digital.html?open=sidesporet-final", "x": 250, "y": 500, "w": 200, "r": -1}], "R": [{"t": "note", "text": "and where some of them live now", "x": 60, "y": 60, "w": 400, "r": -2}, {"t": "pol", "src": "media/art/abs1-room.webp", "cap": "Abstract I, at home", "x": 60, "y": 150, "w": 190, "r": -4, "tapes": [{"c": "sun", "x": 55, "y": -10, "w": 80, "r": 3}]}, {"t": "pol", "src": "media/art/nalle-room-1.webp", "cap": "Nalle, above the sofa", "x": 270, "y": 300, "w": 190, "r": 5, "tapes": [{"c": "sage", "x": 55, "y": -10, "w": 80, "r": -4}]}]},
    {"L": [{"t": "title", "text": "to be continued …", "x": 60, "y": 290, "w": 400, "r": -2}], "R": []}
  ],

  clothing: {
    intro: 'Things I have made to be worn.',
    /* a gallery per section: 4 columns of 3:4 tiles (cols changes it). size big = 2 x 2 tiles, tall = 1 x 2. Each section's tiles fill whole rows.
       clip = a short film that plays in place of the picture. link = where the rest of it lives */
    sections: [
      { id: 'breadbykaerup', heading: 'T-shirts for BreadByKaerup', text: 'Drawn by hand, then redrawn digitally: one for the running club, one for Christmas.',
        link: ['See the whole BreadByKaerup project', 'project.html?id=breadbykaerup'], items: [
          { src: 'media/breadbykaerup/tee-2023.webp', cap: 'The running club', sub: '2023', size: 'big' },
          { src: 'media/breadbykaerup/tee-2023-worn.webp', cap: 'In the bakery', sub: '2023' },
          { src: 'media/clothing/bbk-xmas-flat.webp', cap: 'With a coffee, of course', sub: '2024' },
          { src: 'media/breadbykaerup/tee-xmas.webp', cap: 'The Christmas edition', sub: '2024', size: 'big' },
          { src: 'media/clothing/bbk-xmas-held.webp', cap: 'Christmas', sub: '2024' },
          { src: 'media/breadbykaerup/tee-xmas-worn.webp', cap: 'Worn', sub: '2024' }] },
      { id: 'jackets', heading: 'Hand-painted jackets', text: 'The leather is the canvas: drawn straight onto the jacket, then painted layer by layer.', items: [
          { src: 'media/clothing/jacket-sky.webp?v=2', cap: 'Inspired by The Starry Night by Van Gogh', sub: '2023', size: 'big' },
          { src: 'media/clothing/jacket-cbd.webp', clip: 'media/clothing/jacket-cbd.mp4', cap: 'Cute but dangerous', sub: '2022', size: 'tall' },
          { src: 'media/clothing/jacket-cbd-1.webp', cap: 'Drawn straight on the leather', sub: '2022' },
          { src: 'media/clothing/jacket-cbd-2.webp', cap: 'Painted', sub: '2022' }] },
      { id: 'tees', heading: 'More T-shirts', text: 'Someone\'s everyday doodles on napkins and paper plates, turned into a T-shirt that is all his. And T-shirts for a hen party.', items: [
          { src: 'media/clothing/doodle-1.webp', cap: 'A doodle on a napkin', sub: '2023' },
          { src: 'media/clothing/doodle-3.webp', cap: 'Faces on paper plates', sub: '2023' },
          { src: 'media/clothing/doodle-tee-front.webp', cap: 'The doodle T-shirt', sub: '2023' },
          { src: 'media/clothing/doodle-tee-back.webp', cap: 'And the back', sub: '2023' },
          { src: 'media/clothing/doodle-2.webp', cap: 'Another doodle', sub: '2023' },
          { src: 'media/clothing/doodle-4.webp', cap: 'More plates', sub: '2023' },
          { src: 'media/clothing/hen-tees.webp', cap: 'For a hen party', sub: '2026' },
          { src: 'media/clothing/hen-tees-2.webp', cap: 'Front and back', sub: '2026' }] },
      { id: 'costumes', heading: 'Costumes', text: 'I love an invite to a costume party, and I will not disappoint.', cols: 3, items: [
          { src: 'media/clothing/phone.webp?v=2', cap: 'A Candy Crush phone' },
          { src: 'media/clothing/wings-3.webp', cap: 'Fairy wings' },
          { src: 'media/clothing/gingerbread.webp', cap: 'A gingerbread house' }] }
    ],
    /* old placeholders, no longer shown */
    shirts: [
      { title: 'Sleepy sun', colour: '#f2d9a6', ink: '#c23a2b' },
      { title: 'Moon tee', colour: '#172d4b', ink: '#f2d9a6' },
      { title: 'Two faces', colour: '#e8e0cf', ink: '#2f6b4f' }
    ],
    upcycled: [
      { title: 'Shirt to top', before: 'Men\'s shirt', after: 'Cropped top with embroidery' },
      { title: 'Jeans to bag', before: 'Worn jeans', after: 'Tote bag with patches' },
      { title: 'Sweater to vest', before: 'Moth-eaten sweater', after: 'Darned vest' }
    ]
  },


  /* ABOUT ME: who I am. Projects show what I can do, the green binder where I've done it, Behind the portfolio how this site was made. */
  about: {
    hello: 'Interaction designer, creative thinker and lifelong maker.',
    intro: [
        'I simply cannot stop exploring, ideating and creating.',
        'I\'m currently pursuing a master\'s degree in Interaction Design at Aalborg University, with a background in cognitive science and experience spanning UX research, interaction design, visual communication and creative project coordination.',
        'What draws me to design is the combination of understanding people, thinking critically and having the freedom to imagine what could be different. I enjoy working across disciplines, moving between research, concept development and visual execution, and finding ways to make an idea work beyond the initial sketch.'],
    /* practical facts for whoever is skimming */
    now: { heading: 'Right now', items: [['Studying', 'MSc in Interaction Design, Aalborg University (2026–now)'], ['Open to', 'Internships in interaction and UX design, and freelance projects'], ['Based in', 'Aalborg, Denmark']],
      links: [['See my CV', 'cv.html'], ['Get in touch', 'contact.html']] },
    portrait: { src: 'media/about/portrait.webp', cap: 'that\'s me' },
    made: {
      heading: 'Always making something',
      before: [
        'I\'ve been drawing, painting and experimenting with different ways of creating for as long as I can remember. Apparently, sticking to one medium was never really an option.',
        'Over the years, that has led me to digital illustration, acrylic painting, ceramics, photography, video, papier-mâché, textiles, graphic design and countless other small creative experiments.',
        'I\'ve crocheted stuffed animals without patterns, painted clothes and designed my own knitting pattern while I was still learning how to knit.'],
      after: [
        'Crocheting without a pattern, to me, feels a lot like drawing pixel art in 3D. You build something one small unit at a time, figuring out the proportions and adjusting the shape as you go.',
        'I love that process of discovering how something works through actually doing it. Learning a new technique rarely feels like a barrier; it\'s often one of the most enjoyable parts.',
        'My head is usually full of things I\'d like to try, questions I\'d like to explore and projects I\'d like to bring to life. There just never seem to be enough hours in the day.'],
      /* a curated wall of my own work: linked pieces first, then a few objects */
      wall: [
        { src: 'media/about/tiger-home.webp', cap: 'The Tiger, at home among the plants', w: 825, h: 1100, href: 'paintings.html' },
        { src: 'media/breadbykaerup/sign.webp', cap: 'My logo for BreadByKaerup, out on the street', w: 900, h: 1600, href: 'project.html?id=breadbykaerup' },
        { src: 'media/digital/posters/dream-1.webp?v=2', cap: 'A poster for my sister', w: 1300, h: 1734, href: 'digital.html' },
        { src: 'media/kaffebaren/poster-0.webp?v=2', cap: 'A café poster for Kaffebaren', w: 798, h: 1120, href: 'project.html?id=kaffebaren' },
        { src: 'media/about/mobile.webp', cap: 'Papier-mâché and crochet mobile', w: 1012, h: 1100 },
        { src: 'media/clothing/jacket-cbd.webp', cap: 'A hand-painted leather jacket', w: 720, h: 1280, href: 'clothing.html', loop: 'media/clothing/jacket-cbd.mp4' },
        { src: 'media/about/mug-butterflies.webp', cap: 'Ceramics', w: 825, h: 1100 },
        { src: 'media/about/magpie.webp', cap: 'Watercolour', w: 825, h: 1100 },
        { src: 'media/about/paper-flowers-loop.webp', cap: 'Crepe-paper flowers', w: 400, h: 712, loop: 'media/about/paper-flowers-loop.mp4' },
        { src: 'media/about/collage.webp', cap: 'Collage', w: 825, h: 1100 }
      ]
    },
    people: {
      heading: 'How I think and work',
      text: [
        'I\'m naturally empathetic and genuinely interested in understanding other people. I want to know what shapes their experiences, why they do things the way they do, and what might make a situation better for them.',
        'This is something I bring into my design practice. I enjoy getting to know the people I\'m designing for, questioning initial assumptions and exploring problems from different perspectives before settling on a solution.',
        'My experiences outside traditional design roles have also shaped this approach. During my time at UngAalborg, I was responsible for artistic projects and activities at a youth culture house, where I worked closely with young people with different backgrounds and needs. It taught me the importance of listening, building trust and creating an environment in which people feel comfortable contributing.',
        'I enjoy the early, messy stages of a project, when there is still room to ask questions and explore unexpected directions, just as much as I enjoy refining the details of a final design. I like working independently, but I also value what happens when different perspectives and competencies come together.',
        'I\'m not afraid to take initiative, suggest a different direction or question something if I believe it can improve the outcome.']
    },
    mum: {
      clip: { src: 'media/about/drawing-together.mp4', poster: 'media/about/drawing-together.webp' },
      heading: 'My greatest creations',
      text: [
        'I\'m also a mum of two. Of everything I\'ve ever created, nothing quite comes close to literal human life. Hard to compete with.',
        'Motherhood has given me a new perspective on time, priorities and what really matters.',
        'Perhaps most importantly, I get to experience the world all over again through two wonderfully curious little humans. Things I\'ve taken for granted for years suddenly become fascinating again.',
        'There\'s something incredibly refreshing about the way children approach the world without all the assumptions we accumulate as adults. It reminds me to stay open-minded, ask questions and make room for a little more play.']
    },
    tools: {
      heading: 'New tools, same curious mind',
      text: [
        'I\'m fascinated by what new technologies allow us to do, including AI. I\'m excited by its creative possibilities, while remaining critical of when and how it should be used.',
        'For me, AI is a tool for exploring directions, developing prototypes and supporting a creative process, not a substitute for independent thinking or judgement.',
        'The portfolio you\'re exploring right now is an example of that approach.'],
      link: ['Behind the portfolio', 'behind.html']
    },
    traits: [
      ['A head full of ideas', 'Usually more projects than hours in the day.'],
      ['People person', 'Genuinely interested in what makes people tick.'],
      ['Serial maker', 'I\'ll probably try making it myself.'],
      ['A natural questioner', 'There\'s usually another way of looking at things.'],
      ['Organised chaos', 'I like a messy brainstorm and a clear plan.'],
      ['Possibility seeker', 'My first instinct is usually to see what could work.']],
    /* two people from very different places describing the same thing */
    words: [
      { text: 'Freyja is exceptionally good at turning ideas into reality.', name: 'William Kærup', role: 'BreadByKaerup', href: 'project.html?id=breadbykaerup', translated: true,
        original: 'Freyja er exceptionel god til at få tanker til virkelighed.',
        pdf: 'files/statement-william-kaerup.pdf', pdfLabel: 'Read the full statement' },
      { text: 'Freyja works independently, is flexible, and isn\'t afraid to ask the critical questions that help improve the task.',
        name: 'Camilla Lindum', role: 'Head of the youth culture houses Blok X and Stationen · UngAalborg', translated: true,
        href: 'job.html?id=ungaalborg', hrefLabel: 'See my experience →',
        original: 'Hun evner at arbejde selvstændigt, er fleksibel og er ikke bange for at stille de kritiske spørgsmål, der er med til at kvalificere opgaven.',
        pdf: 'files/recommendation-freyja-cornelius.pdf', pdfLabel: 'Read the full recommendation' }]
  },

  /* the hidden gems: hints only, until one is found. Then: idea (why it is there), made (how), look (the visuals). how = where it hides, for anyone who gives up */
  gems: {
    /* small details: effects anyone runs into without looking, so they are listed on the Behind page but don't count as gems */
    details: [
      { title: 'The plants', text: 'Move the cursor through the plants in the room and the leaves rustle. Every leaf is cut out on its own and pushed aside the way the cursor moves.' },
      { title: 'The camera', text: 'Open a photo on the Photography page and the camera flashes, short and soft, so photos feel like they were just taken.' },
      { title: 'Shooting stars', text: 'At night, a shooting star crosses the sky when you scroll down to Off the clock on the front page, and more fly across the night sky on the Digital art page now and then.' }],
    intro: 'The site is full of little things that only happen if you poke at them. Below are the hints. Once you find one, you can read why it is there and how it was made.',
    groups: [
      { title: 'In the room', items: [
        { id: 'moon', title: 'Day and night', hint: 'Something in the sky can be clicked.', idea: 'A room feels more like a room when it knows what time it is.', made: 'There are two full versions of the illustration, night and day, plus every moving piece in both. The new set loads and is swapped in all at once, so nothing flickers.', look: 'The same room and colours, just in different light: a pale blue sky, softer shadows, and the rest of the site turns lighter too.', how: 'The room follows the clock on your device: day in the daytime, night in the evening. Click the moon (or, in daylight, the sun) to switch, and the rest of the site follows.', href: 'index.html' },
        { id: 'lava', title: 'The lava lamp', hint: 'Not everything that glows is only glowing.', idea: 'A lava lamp that only sits there felt like a waste, so it had to work.', made: 'The wax isn\'t a video. It\'s worked out live, pixel by pixel, inside the shape of the glass, and each click blends to the next colour.', look: 'Every colour is taken from the room itself: the red wax, the sky, the sunflower, the plants.', how: 'Click the lava lamp and the lava changes colour.', href: 'index.html' },
        { id: 'shelf', title: 'The shelf lamp', hint: 'It is a bit dark in that corner.', idea: 'A small reward for the curious: a corner that is a bit darker than the rest.', made: 'A separate layer of warm light is laid over the shelf and only blends in while the lamp is on.', look: 'The light spills onto the books and the plant, the way a real lamp would.', how: 'Click the little lamp on the shelf to switch it on and off.', href: 'index.html' },
        { id: 'record', title: 'The record player', hint: 'Put something on.', idea: 'A record player you can\'t play felt wrong.', made: 'The tunes are made in your browser while they play, from simple sound waves, so there are no music files to load. The record spins and the tonearm bobs along.', look: 'While a record plays, little music notes float up from the player in the colour of its sleeve.', how: 'Click the record player and pick a record. The music is made right there in your browser.', href: 'index.html' },
        { id: 'markers', title: 'The markers', hint: 'She is drawing. You can too.', idea: 'She is drawing, so you should be able to draw too.', made: 'The paper slides up when you pick up a marker, the cap pops off and lands on the desk, and your lines are smoothed as you draw. A pinned drawing is kept while you look around the site.', look: 'The marker colours match the ones on the desk, and a pinned drawing is held up with washi tape, like in the notebook.', how: 'Pick up one of the markers on the desk and draw on the room. Pin your drawing, and it follows you around the site.', href: 'index.html' }] },
      { title: 'Around the site', items: [
        { id: 'logo', title: 'The logo', hint: 'Say hi to her. Then say it again.', idea: 'A logo of me should be able to react like me, and get a bit cheeky if you keep poking.', made: 'A drawing of my face, with two extra expressions drawn for it: a wink when you say hi, and a tongue sticking out if you keep going.', look: 'Drawn to look like the character in the room, simplified so it still reads at a small size.', how: 'Hover over the portrait in the top-left corner and she winks. Do it a few times in a row (or tap her twice quickly on a phone) and she sticks her tongue out.' },
        { id: 'arcade', title: 'The arcade', hint: 'Insert coin.', idea: 'Games are made to be played, not just looked at.', made: 'The game waits behind INSERT COIN, like a real cabinet. The Konami code is a nod to a classic cheat.', look: 'Pixel type and the colours of the arcade in the room.', how: 'On the games page the game hides behind INSERT COIN. And the Konami code (↑ ↑ ↓ ↓ ← → ← → B A) makes the cabinet glow in rainbow colours.', href: 'games.html' },
        { id: 'phone', title: 'The phone', hint: 'Someone is happy to hear from you.', idea: 'Writing to a stranger can feel a bit formal. A small, warm reaction on the other end makes it friendlier.', made: 'Hovering over Send makes little hearts float up from my photo, and a whole handful follows once your message is ready.', look: 'The phone is the red one from the desk, drawn in the same soft style as the room.', how: 'On the contact page, hold the pointer over Send, or send a message, and hearts float up from my photo.', href: 'contact.html' },
        { id: 'notebook', title: 'The notebook', hint: 'Some drawings are only taped at the top.', idea: 'Notebooks always hide a few things between the pages.', made: 'Some drawings are only taped along the top, so they flip up and lie flat over the tape, with a quote written underneath.', look: 'Drawn tape and real sketches, cleaned up so they sit on the page like paper.', how: 'In the notebook, a few drawings are taped along the top edge only. Click one and it flips up: there is a quote written underneath.', href: 'sketchbook.html' }] }]
  },

  /* BEHIND THE PORTFOLIO: not project 09. A small behind-the-scenes story, reached from the room, the footer and the About page. */
  behind: {
    id: 'behind', title: 'Behind the portfolio', tagline: 'Designing with AI, not letting AI design for me.', type: 'Behind the scenes', layout: 'classic', tags: [],
    heroVisual: { src: 'media/behind/room-final.webp', cap: 'The finished room, before anything moves', w: 1800, h: 1350, natural: true },
    meta: [['What', 'This portfolio and its interactive room'], ['Tools', 'ChatGPT · Photoshop · Lightroom · Claude'], ['Idea, choices & responsibility', 'Mine']],
    case: { label: 'Where it started', heading: 'A room instead of a list', me: 'img/me/sitting.webp', text: [
      'The interactive room started with a fairly simple idea: instead of only telling you what I do, I wanted to create a space you could explore. A room filled with pieces of me and my work: projects, art, photography, experiments and small details waiting to be discovered.',
      'I knew what I wanted it to feel like long before I knew exactly what it should look like or how I was going to build it.'] },
    sections: [
      { title: 'The idea', text: [
        'The room started as an idea in my head rather than a finished visual direction.',
        'I wanted the portfolio to feel personal and playful without making the work difficult to find. So the room became an extra way of exploring the portfolio, while the projects and information still had to stay clear and easy to reach.'] },
      { title: 'Exploring', text: [
        'I used generative AI to move quickly from an abstract idea to visual possibilities I could actually react to.',
        'With ChatGPT, I explored different versions of the room and tested how the concept might look. Rather than choosing one generated image and calling it finished, I compared iterations, kept elements I liked, rejected others and combined ideas from different directions.',
        'Getting something on screen quickly didn\'t finish the design process. It gave me something tangible to think with.'],
        visual: { src: 'media/behind/room-early.webp', cap: 'An earlier version of the room', w: 1800, h: 1013, natural: true },
        board2: [
          { src: 'media/behind/explore-line-1.webp', cap: 'A line-art direction', w: 1050, h: 1400, natural: true },
          { src: 'media/behind/explore-character.webp', cap: 'Working out the character from every angle', w: 1400, h: 933, natural: true },
          { src: 'media/behind/explore-2.webp', cap: 'A darker, moodier room', w: 1400, h: 788, natural: true },
          { src: 'media/behind/explore-4.webp', cap: 'A round rug and an orange window', w: 1400, h: 1050, natural: true },
          { src: 'media/behind/explore-3.webp', cap: 'Zooming in on the character', w: 1400, h: 788, natural: true }] },
      { title: 'Making it mine', text: [
        'Once the direction became clearer, the process moved back and forth between generative tools and manual editing.',
        'I combined elements from different explorations, rebuilt and adjusted details in Photoshop, used generative AI where it was useful and corrected things manually where it wasn\'t. I then refined the colours in Lightroom.',
        'The goal wasn\'t to preserve an AI-generated image. The goal was to get closer to the room I had imagined.'],
        compare: [{ src: 'media/behind/room-early.webp', cap: 'Earlier version', w: 1800, h: 1013 }, { src: 'media/behind/room-final.webp', cap: 'The finished static room', w: 1800, h: 1350 }],
        },
      { title: 'Making it move', text: [
        'A static illustration wasn\'t enough. I wanted the room to respond.',
        'I brought the image into Claude and used it as a coding tool while developing the interactive experience. Again, the process was a mixture of prompting, testing, correcting and manual work.',
        'When elements needed to move independently, I sometimes had to separate and prepare parts of the illustration myself. When an interaction didn\'t behave the way I wanted, I iterated on the implementation or changed it.'],
        board: [
          { src: 'media/behind/part-hair.webp', cap: 'Hair', w: 700, h: 661, tile: true, cut: true },
          { src: 'media/behind/part-hand.webp', cap: 'The drawing hand', w: 700, h: 213, tile: true, cut: true },
          { src: 'media/behind/part-eyes.webp', cap: 'Closed eyes, for blinking', w: 451, h: 221, tile: true, cut: true },
          { src: 'media/behind/part-arcade.webp', cap: 'The arcade', w: 700, h: 1260, tile: true, cut: true },
          { src: 'media/behind/part-lamp.webp', cap: 'Lava lamp', w: 220, h: 683, tile: true, cut: true },
          { src: 'media/behind/part-glass.webp', cap: 'The lamp\'s glass, for the lava', w: 204, h: 337, tile: true, cut: true },
          { src: 'media/behind/part-clothes.webp', cap: 'Clothes rack', w: 700, h: 729, tile: true, cut: true },
          { src: 'media/behind/part-binders.webp', cap: 'The two binders', w: 700, h: 338, tile: true, cut: true }],
        textAfter: ['Some things could be solved surprisingly quickly. Others took far more attempts than expected.'],
        board2: [
          { video: 'media/behind/clip-hand.mp4', poster: 'media/behind/clip-hand.webp', cap: 'Teaching the hand to draw', w: 640, h: 256 },
          { video: 'media/behind/clip-record.mp4', poster: 'media/behind/clip-record.webp', cap: 'The record player on hover', w: 640, h: 420 }],
        textEnd: ['The result came from moving continuously between direction, generation, editing, coding, testing and judgement, not from a single prompt.'] },
      { title: 'First tries', text: [
        'Pretty much everything on this site has changed a lot along the way. These are a few examples, from the first attempt to what is on the site now.'],
        progress: [
          { title: 'The lava lamp', area: 'tall', tight: true, text: 'My first lava was just flat, round blobs bouncing up and down like balls. Now the wax melts, stretches and slowly rises and sinks.',
            steps: [{ video: 'media/behind/prog-lava-1.mp4', poster: 'media/behind/prog-lava-1-poster.webp', cap: 'First try: bouncing blobs', w: 260, h: 600 },
                    { video: 'media/behind/prog-lava-2.mp4', poster: 'media/behind/prog-lava-2-poster.webp', cap: 'Now: wax that melts and drifts', w: 180, h: 468 }] },
          { title: 'The logo', text: 'It started as initials and a name. Then the logo became a little lava lamp: wax drifting inside a bubble, gathering into my name when you hovered over it. In the end it became a portrait, drawn to look like the character in the room.',
            steps: [{ src: 'media/behind/prog-logo-1.webp', cap: 'First: initials and a serif name', w: 484, h: 188, natural: true },
                    { video: 'media/behind/prog-logo-2.mp4', poster: 'media/behind/prog-logo-2-poster.webp', cap: 'Then: a lava lamp that turned into my name', w: 720, h: 480 },
                    { video: 'media/behind/prog-logo-3.mp4', poster: 'media/behind/prog-logo-3-poster.webp', cap: 'Now: a portrait that winks back', w: 376, h: 328 }] },
          { title: 'The front page', text: 'An earlier front page put everything on dark blue. Now the type is cleaner and the room gets more space.',
            steps: [{ src: 'media/behind/prog-front-2.webp', cap: 'Then: everything on dark blue', w: 1400, h: 875, natural: true },
                    { src: 'media/behind/prog-front-3.webp', cap: 'Now', w: 1400, h: 875, natural: true }] },
          { title: 'The footer', area: 'full', text: 'The footer started as a plain dark blue block, matching the front page of the time, with a short line about me in a serif. Now red clouds from the window roll in along its top edge, and a few short statements take turns on the left.',
            steps: [{ src: 'media/behind/prog-footer-1.webp', cap: 'Then: a plain dark blue block', w: 1400, h: 396, natural: true },
                    { src: 'media/behind/prog-footer-2.webp', cap: 'Now: a cloud edge and rotating statements', w: 1400, h: 506, natural: true }] },
          { title: 'The notebook', area: 'full', text: 'The first notebook was lined pages with placeholder pictures. A test with pressed flowers and a pen looked too much like clip art next to the rest of the site, so I ended up somewhere in between.',
            steps: [{ src: 'media/behind/prog-nb-1.webp', cap: 'First: lined pages and placeholders', w: 1400, h: 988, natural: true },
                    { src: 'media/behind/prog-nb-2.webp', cap: 'A test with flowers and a pen', w: 1156, h: 799, natural: true },
                    { src: 'media/behind/prog-nb-3.webp', cap: 'Now: real sketches, drawn tape and hidden quotes', w: 1400, h: 968, natural: true }] }] }
    ],
    stance: { label: 'Where I stand', heading: 'So, where do I stand on AI?', text: [
      'I use AI to think further, not to think less.',
      'It\'s very good at producing answers. Asking the right questions, and knowing a good answer when I see one, is still up to me.',
      'I\'m excited by what it makes possible, but I\'m also cautious about how we use it. It can take an idea to a first draft quickly, take over repetitive work and suggest directions I hadn\'t thought of. But I still want the idea, intention and point of view to come from me.',
      'I don\'t blindly trust what a model gives me, and I don\'t think something is good simply because it was produced quickly. I question it, edit it, combine it with my own work, discard what doesn\'t work and do things by hand when that gives a better result.',
      'This portfolio was created that way. AI appears throughout the process, but there was never a button that said “make my portfolio.”',
      'For me, AI is a creative tool, and a useful one. But the thinking, decisions and responsibility still belong to the person using it.'] }
  }
};

/* Pictures that also come in a smaller copy in media/sm/ (same path after media/), sized for the walls, grids and pages they
   sit on (about 2x their shown size). Pages show the small copy; the full picture is only loaded when it's opened large.
   A new picture doesn't need one: anything not listed simply shows the full file. */
window.SITE.small = ['media/about/collage.webp', 'media/about/magpie.webp', 'media/about/mobile.webp', 'media/about/mug-butterflies.webp', 'media/about/portrait.webp', 'media/about/tiger-home.webp', 'media/art/abs1-d1.webp', 'media/art/abs1-final.webp', 'media/art/abs1-room.webp', 'media/art/abs2-d1.webp', 'media/art/baby-final.webp', 'media/art/blob-cat.webp', 'media/art/dab-final.webp', 'media/art/meta-4.webp', 'media/art/meta-d2.webp', 'media/art/nalle-d1.webp', 'media/art/nalle-room-1.webp', 'media/art/oran-final.webp', 'media/art/pink-05.webp', 'media/art/tiger-final.webp', 'media/art/wolf-d1.webp', 'media/art/woman-5.webp', 'media/art/woman-final.webp', 'media/behind/explore-2.webp', 'media/behind/explore-3.webp', 'media/behind/explore-4.webp', 'media/behind/explore-character.webp', 'media/behind/explore-line-1.webp', 'media/behind/part-arcade.webp', 'media/behind/part-binders.webp', 'media/behind/part-clothes.webp', 'media/behind/part-hair.webp', 'media/behind/part-hand.webp', 'media/behind/prog-front-2.webp', 'media/behind/prog-front-3.webp', 'media/behind/prog-nb-1.webp', 'media/behind/prog-nb-2.webp', 'media/behind/prog-nb-3.webp', 'media/bewrite/hero.webp', 'media/bewrite/make-exercise.webp', 'media/bewrite/mockup.webp', 'media/bewrite/onb-interpret.webp', 'media/bewrite/onb-learn.webp', 'media/bewrite/onb-mistakes.webp', 'media/bewrite/poster-white.webp', 'media/breadbykaerup/tee-2023-worn.webp', 'media/breadbykaerup/tee-flatlay.webp', 'media/breadbykaerup/window.webp', 'media/clothing/bbk-xmas-flat.webp', 'media/clothing/bbk-xmas-held.webp', 'media/clothing/doodle-1.webp', 'media/clothing/doodle-2.webp', 'media/clothing/doodle-3.webp', 'media/clothing/doodle-4.webp', 'media/clothing/doodle-tee-back.webp', 'media/clothing/doodle-tee-front.webp', 'media/clothing/hen-tees-2.webp', 'media/clothing/hen-tees.webp', 'media/clothing/jacket-cbd-1.webp', 'media/clothing/jacket-cbd-2.webp', 'media/digital/line-1.webp', 'media/digital/line-2.webp', 'media/digital/line-4.webp', 'media/digital/line-6b.webp', 'media/digital/line-8b.webp', 'media/digital/line-9b.webp', 'media/digital/posters/ansvar-1.webp', 'media/digital/posters/ansvar-2.webp', 'media/digital/posters/ansvar-3.webp', 'media/digital/posters/ansvar-4.webp', 'media/digital/posters/ansvar-5.webp', 'media/digital/posters/ansvar-6.webp', 'media/digital/posters/blast.webp', 'media/digital/posters/dream-1.webp', 'media/digital/posters/dream-2.webp', 'media/digital/posters/dream-3.webp', 'media/digital/posters/dream-4.webp', 'media/digital/posters/mono-final.webp', 'media/digital/posters/pixel.webp', 'media/digital/posters/poop-1.webp', 'media/digital/posters/poop-2.webp', 'media/digital/posters/poop-3.webp', 'media/digital/posters/poop-4.webp', 'media/eggventures/award.webp', 'media/eggventures/bremen.webp', 'media/eggventures/characters.webp', 'media/eggventures/logo-sketches-r.webp', 'media/eggventures/paper.webp', 'media/eggventures/poster.webp', 'media/kaffebaren/poster-3.webp', 'media/kaffebaren/poster-5.webp', 'media/kaffebaren/poster-7.webp', 'media/kaffebaren/poster-8.webp', 'media/rotatris/build-drill.webp', 'media/rotatris/build-leds.webp', 'media/rotatris/build-paint.webp', 'media/rotatris/build-plexi.webp', 'media/rotatris/build-plywood.webp', 'media/rotatris/build-wiring.webp', 'media/rotatris/click-axle.webp', 'media/rotatris/click-parts.webp', 'media/rotatris/click-piece.webp', 'media/rotatris/encoder-arduino.webp', 'media/rotatris/encoder-lit.webp', 'media/rotatris/exploded.webp', 'media/rotatris/foam-wheel.webp', 'media/rotatris/grid-cut.webp', 'media/rotatris/grid-diffuser.webp', 'media/rotatris/grid-lit.webp', 'media/rotatris/grid-solder.webp', 'media/rotatris/lofi-blocks.webp', 'media/rotatris/lofi-pieces.webp', 'media/rotatris/lofi-slider.webp', 'media/rotatris/lofi-woz.webp', 'media/rotatris/model-cardboard.webp', 'media/rotatris/playtest-1.webp', 'media/rotatris/sketch-1.webp', 'media/rotatris/sketch-2.webp', 'media/sana/badges.webp', 'media/sana/card-back.webp', 'media/sana/card-front.webp', 'media/sana/iter-beside.webp', 'media/sana/iter-circle.webp', 'media/sana/iter-overlap.webp', 'media/sana/iter-tones.webp', 'media/sana/printed-back.webp', 'media/sana/variations.webp', 'media/trekanten/cards.webp', 'media/trekanten/map-workshop.webp', 'media/trekanten/paper-prototype.webp', 'media/trekanten/setup.webp', 'media/ungaalborg/flowers.webp', 'media/ungaalborg/hama.webp', 'media/ungaalborg/normal-life.webp', 'media/ungaalborg/records.webp', 'media/ungaalborg/shapes.webp', 'media/ungaalborg/squiggles.webp'];
