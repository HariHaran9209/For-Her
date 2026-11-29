export const siteContent = {
  meta: {
    pageTitle: 'For Kanishka',
  },

  opening: {
    // Small film-leader stamp at the very top (not a navigation bar)
    contactSheetCode: 'NOVEMBER 29, 2026 - 04:13 PM',
    // REPLACE: Her name or the nickname you call her
    name: 'Kanishka',
    // One quiet line underneath her name
    subtitle: 'A few things this idiot wish to let you know before you leave(might)',
    // Subtle prompt at the bottom of the opening screen
    scrollCue: 'Scroll slowly',
  },

  framesSection: {
    eyebrow: 'CONTACT SHEET  —  SELECTED EXPOSURES',
    heading: 'Frames',
    // A small handwritten margin note near the top of the film strip (optional; set to '' to hide)
    introNote: 'We might not have much photos together but some photos are worth a photo together :)',
    frames: [
      {
        id: 'frame-01',
        frameNumber: '04A',
        // Landscape, portrait, or square — pick whichever matches your photo best
        aspect: 'landscape',
        imageSrc: '/placeholders/frame-02.jpg',
        date: 'OCT 2, 2026',
        caption: 'My first ever bestfriend in Minecraft',
        // Handwritten note tucked in the margin beside this frame (optional)
        marginNote: 'It might not mean much to you but it means a lot to me',
        // Draws a subtle burnt-sienna chinagraph mark like a darkroom proof selection
        greaseMark: true,
        // Visual scrapbook details: 'top-left' | 'top-right' | 'both' | 'none'
        tape: 'top-left',
        // Slight manual tilt in degrees (between -2.5 and 2.5 works best)
        tilt: -1.4,
      },
      {
        id: 'frame-02',
        frameNumber: '07A',
        aspect: 'portrait',
        imageSrc: '/placeholders/frame-03.jpg',
        date: 'OCT 14, 2026',
        caption: '& Just like that, You guys became my bestfriends for life.',
        marginNote: '',
        greaseMark: false,
        tape: 'top-right',
        tilt: 1.8,
      },
      {
        id: 'frame-03',
        frameNumber: '11',
        aspect: 'square',
        imageSrc: '/placeholders/frame-033.jpeg',
        date: 'OCT 25, 2026',
        caption: 'A moment I will never forget, the day we all met in real life for the first time.',
        marginNote: '',
        greaseMark: false,
        tape: 'none',
        tilt: -0.8,
      },
      {
        id: 'frame-04',
        frameNumber: '14A',
        aspect: 'landscape',
        imageSrc: '/placeholders/frame-04.jpeg',
        date: 'COT 25, 2026',
        caption: 'The Real Gangggg 🔥🔥🔥',
        marginNote: 'I mean, seriously, never had a gang like this but yeanred like hell',
        greaseMark: true,
        tape: 'both',
        tilt: 1.2,
      },
      {
        id: 'frame-05',
        frameNumber: '19',
        aspect: 'portrait',
        imageSrc: '/placeholders/frame-05.jpeg',
        date: 'OCT 29, 2026',
        caption: 'When no one did, You did. You always did and I hope You always will.',
        marginNote: 'I missed you so much, If you were there with me, I am sure I would have been a lot happier than I was',
        greaseMark: false,
        tape: 'top-left',
        tilt: -1.9,
      },
      {
        id: 'frame-06',
        frameNumber: '23A',
        aspect: 'landscape',
        imageSrc: '/placeholders/frame-06.jpg',
        date: 'NOV 22, 2026',
        caption: 'All this and I would still be texting you in a cornor...',
        marginNote: 'You might think I have my people but You guys are literally my people and I am so glad I have you guys in my life',
        greaseMark: false,
        tape: 'top-right',
        tilt: 0.9,
      },
    ],
  },

  insideJokesSection: {
    eyebrow: 'Pee College with Pee Friends',
    heading: 'Things only we understand',
    // Mix of styles: 'index-card' | 'torn-note' | 'darkroom-slip'
    notes: [
      {
        id: 'note-01',
        variant: 'index-card',
        label: '5:13 Rule',
        text: 'I will trust your timing and will miss the bus and catch it running together',
        handwrittenAside: 'still undefeated',
        tilt: -1.6,
        hasCoffeeRing: false,
      },
      {
        id: 'note-02',
        variant: 'torn-note',
        label: 'Eaten Rat',
        text: 'You can look like a straight up model but still call yourself a eaten rat',
        handwrittenAside: '',
        tilt: 1.4,
        hasCoffeeRing: true,
      },
      {
        id: 'note-03',
        variant: 'darkroom-slip',
        label: 'TELEPATHY',
        text: 'You wear black, I wear black, You wear white and I wear white. No communication but we still matched',
        handwrittenAside: '& thats what it means to be bestfriends',
        tilt: -0.9,
        hasCoffeeRing: false,
      },
      {
        id: 'note-04',
        variant: 'torn-note',
        label: 'THE ORIGIN',
        text: 'i had no friends bro, that tamil was just a reason, i genuinely wanted to be friends with you.',
        handwrittenAside: 'Sep 19, 2026',
        tilt: 2.0,
        hasCoffeeRing: false,
      },
      {
        id: 'note-05',
        variant: 'index-card',
        label: 'LUCKY CHARM',
        text: 'Life was soooo much better when you were around, I got a new laptop, I was actually happy, I actually felt cared, loved, seen, and somewhere inbetween, I got lucky',
        handwrittenAside: '& thats because of you, My Lucky Charm',
        tilt: -1.2,
        hasCoffeeRing: false,
      },
    ],
  },

  letterSection: {
    eyebrow: 'ON PAPER  —  NO. 01',
    dateLocation: 'Late November, Sunday evening',
    // REPLACE: Her name
    salutation: 'Dear Kanishka,',
    // REPLACE: Write as many paragraphs as you want below (currently placeholder copy).
    // The first letter of the first paragraph automatically becomes a drop cap.
    paragraphs: [
      'There are a few things I want to share with you before you might change college, mostly because every time I tried to write down why our friendship matters to me, it came out sounding way too serious for two people who mostly communicate in half-finished sentences and talking in reels.',
      'We might have fought alot, mostly because I am a dumbass and I made some mistakes kanishka, I agree that, but I swear to god I will behave well hereafter, I think, I might have expected a lil too much which probably isn’t possible because of the way things are for me. Yk aboutme, I’ve never had the basic love from my family, I never had such good friends, All I had was truamas and PTSDs',
      'But you are such a unexpected, I mean, Its maybe just months since we talked but I don’t think, like, You’re just soo special to me that everyone knows you, Ahmm maybe not by your name but for sure by Pee Uruti they’ll know 😂',
      'It is unacceptable, that you might leave and I seriously can’t imagine my college life without you and I might sound selfish but If i had the same chance to go to my dream college, I don’t think I will cuz, I got my dream right here, you guys. but if its for your career, I mean, I strongly advise you to change but I don’t think I can live with that. I won’t even survive 1 week without you and trust me, If I could, I’d fight the world for you to stay...🫠',
    ],
    signOff: 'Always in your corner,',
    // REPLACE: Your name
    signature: '— Motta Kozhi',
    // Optional postscript (set to '' if you don't want one)
    postscript: 'P.S. If a photo here looks slightly crooked, leave it. It was meant to.',
  },

  closingSection: {
    // Quiet, zero-pressure sign-off
    line: 'No need to reply right away, or at all. Just wanted you to have this.',
    colophon: 'SET IN INSTRUMENT SERIF & NEWSREADER  ·  INK GREEN & BONE PAPER',
    backToTopLabel: 'Back to the first frame',
  },

  music: {
    // Audio file inside public/
    audioSrc: '/placeholders/See You Again.mp3',
    label: 'TAPE 01  ·  SIDE A',
    title: 'See You Again',
    introLabel: 'piano intro...',
    outroLabel: 'fading out...',
    // Timestamped in seconds to match /placeholders/See You Again.mp3
    lyrics: [
      { time: 10.8, text: "It's been a long day without you, my friend" },
      { time: 15.0, text: "And I'll tell you all about it when I see you again" },
      { time: 23.4, text: "We've come a long way from where we began" },
      { time: 29.4, text: "Oh, I'll tell you all about it when I see you again" },
      { time: 35.4, text: 'When I see you again' },
      { time: 39.0, text: 'Damn, who knew?' },
      { time: 40.6, text: 'All the planes we flew, good things we been through' },
      { time: 43.8, text: "That I'd be standing right here talkin' to you" },
      { time: 46.6, text: "'Bout another path, I know we loved to hit the road and laugh" },
      { time: 50.3, text: "But something told me that it wouldn't last" },
      { time: 53.2, text: 'Had to switch up, look at things different, see the bigger picture' },
      { time: 56.7, text: 'Those were the days, hard work forever pays' },
      { time: 59.7, text: 'Now I see you in a better place, uh' },
      { time: 62.8, text: "How can we not talk about family when family's all that we got?" },
      { time: 66.5, text: 'Everything I went through, you were standing there by my side' },
      { time: 70.2, text: "And now you gon' be with me for the last ride" },
      { time: 74.0, text: "It's been a long day without you, my friend" },
      { time: 78.0, text: "And I'll tell you all about it when I see you again (I'll see you again)" },
      { time: 86.4, text: "We've come a long way (yeah, we came a long way)" },
      { time: 89.6, text: 'From where we began (you know where we started)' },
      { time: 92.4, text: "Oh, I'll tell you all about it when I see you again (let me tell you)" },
      { time: 98.4, text: 'When I see you again' },
      { time: 102.0, text: 'Oh, oh' },
      { time: 107.8, text: 'Ooh (yeah)' },
      { time: 113.8, text: 'First, you both go out your way, and the vibe is feeling strong' },
      { time: 117.7, text: "And what's small turned to a friendship, a friendship turned to a bond" },
      { time: 121.6, text: 'And that bond will never be broken, the love will never get lost' },
      { time: 125.6, text: 'And when brotherhood come first, then the line will never be crossed' },
      { time: 129.6, text: 'Established it on our own when that line had to be drawn' },
      { time: 133.6, text: "And that line is what we reached, so remember me when I'm gone" },
      { time: 137.8, text: "How can we not talk about family when family's all that we got?" },
      { time: 141.7, text: 'Everything I went through, you were standing there by my side' },
      { time: 145.6, text: "And now you gon' be with me for the last ride" },
      { time: 149.8, text: 'So let the light guide your way, yeah' },
      { time: 155.3, text: 'Hold every memory as you go' },
      { time: 161.0, text: 'And every road you take' },
      { time: 165.0, text: 'Will always lead you home, home' },
      { time: 173.0, text: "It's been a long day without you, my friend" },
      { time: 177.0, text: "And I'll tell you all about it when I see you again" },
      { time: 185.5, text: "We've come a long way from where we began" },
      { time: 191.5, text: "Oh, I'll tell you all about it when I see you again" },
      { time: 197.4, text: 'When I see you again (oh, uh)' },
      { time: 201.0, text: 'Yeah-yeah (oh, yeah, ooh, yup)' },
      { time: 205.5, text: 'When I see you again (yup, uh)' },
      { time: 209.5, text: 'See you again (oh, yeah), yeah-yeah (oh, yeah), oh-oh (yeah)' },
      { time: 215.5, text: 'Ooh (uh-huh)' },
      { time: 219.5, text: 'When I see you again (yup)' },
    ],
  },
};
