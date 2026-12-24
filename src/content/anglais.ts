import type { Subject } from '../types'

const s: Subject = {
  id: 'anglais',
  title: 'Anglais expert',
  short: 'Anglais',
  semester: 'S5',
  ue: 'Langues et communication',
  tags: ['Scientific writing', 'Text structures', 'Communication', 'Cover letter'],
  format: '1 h à 2 h · MCQ on scientific writing + short essay + writing task (cover or application letter).',
  patterns: [
    { src: 'Exams', what: 'MCQ: features of a scientific text, the five content structures, title page, scientific novelty, plagiarism, engaging an audience.' },
    { src: 'Exams', what: 'Essay: explain the five basic content structures; define communication and give 3 types.' },
    { src: 'Writing', what: 'Cover / application letter: Microsoft Cameroon, IT officer in Bertoua, Data Analyst at Kribi Port, ICT officer at NRC Buea.' },
  ],
  chapters: [
    {
      id: 'scientific',
      title: 'Scientific writing',
      intro: 'How a scientific text is built.',
      sections: [
        {
          h: 'Features of a scientific text',
          body: `A scientific text is ==clear, precise, objective, logical and concise==. It uses formal vocabulary, the passive voice when the action matters more than the actor, and cites its sources.
It does **not** have to be published to be scientific.
- **Scientific novelty**: the ==newness== of the contribution.
- **Cumulative meaning**: ideas build ==step by step==.
- **Plagiarism**: using someone else's work without credit; it breaks ==intellectual property law==.
- **Title page**: title, author(s), institution, supervisor, date.
- Typical structure (IMRaD): Introduction, Methods, Results, and Discussion, plus abstract and references.`,
        },
        {
          h: 'The five content structures',
          body: `| Structure | Purpose | Signal words |
|---|---|---|
| ==Description== | describes features of a topic | for example, such as, characteristics |
| ==Sequence== | puts events or steps in ==chronological order== | first, then, next, finally |
| ==Cause / effect== | explains why something happens | because, therefore, as a result |
| ==Compare / contrast== | shows similarities and differences | whereas, however, similarly |
| ==Problem / solution== | states a problem and its answers | the problem is, one solution, to solve |`,
        },
        {
          h: 'Presenting your work',
          body: `Think about the ==audience==, the ==logical flow==, ==visual aids== and ==engagement==: ask questions, give examples, keep eye contact. Practise and respect your time.`,
        },
      ],
      keys: ['Clear, logical, objective, concise', 'Description, sequence, cause/effect, compare/contrast, problem/solution', 'Sequence = chronological', 'Engage the audience: ask questions'],
    },
    {
      id: 'communication',
      title: 'Communication',
      intro: 'Short essay topic.',
      sections: [
        {
          h: 'Definition and types',
          body: `**Communication** is the ==process of sending and receiving information== (ideas, feelings, data) between a sender and a receiver through a channel, with feedback.
Elements: sender, message, channel, receiver, feedback, noise, context.
Types:
- ==Verbal== (spoken words: meetings, phone calls).
- ==Non-verbal== (body language, gestures, facial expressions, tone).
- ==Written== (emails, reports, letters).
- ==Visual== (charts, diagrams, slides).`,
        },
      ],
      keys: ['Sender → message → channel → receiver → feedback', 'Verbal, non-verbal, written, visual'],
    },
    {
      id: 'letter',
      title: 'Cover and application letters',
      intro: 'A letter that earns points every year.',
      sections: [
        {
          h: 'Layout',
          body: `1. ==Sender's address== (top right or top left), phone, email.
2. ==Date==.
3. ==Recipient's name, title and address== (left).
4. ==Subject line==: "Re: Application for the position of IT Officer".
5. ==Salutation==: "Dear Sir/Madam," (or "Dear Mr. Ndi,").
6. **Introduction**: the position and where you saw the advert.
7. **Body**: your training (IAI Cameroon, Systems and Networks), skills and experience ==matched to the job duties==.
8. **Closing paragraph**: availability, ==request for an interview==, thanks.
9. ==Complimentary close==: "Yours faithfully," (if "Dear Sir/Madam") or "Yours sincerely," (if you used a name).
10. Signature and full name.
11. ==Enclosures==: CV, copies of diplomas and certificates.
[[schema:cover-letter]]`,
        },
        {
          h: 'Useful phrases',
          body: `- "I am writing to apply for the position of Data Analyst advertised on your website."
- "I am currently completing a Bachelor's degree in Systems and Networks at IAI Cameroon."
- "During my internship at …, I configured VLANs, administered Windows Server and monitored network performance."
- "I would welcome the opportunity to discuss my application in an interview."
- "Thank you for considering my application."`,
        },
      ],
      keys: ['Addresses, date, Re:, Dear Sir/Madam', 'Intro: position + source', 'Body: skills matched to duties', 'Yours faithfully / sincerely + enclosures'],
    },
  ],
  flash: [
    ['Main features of a scientific text?', 'Clear, precise, objective, logical and concise.'],
    ['Must a scientific text be published?', 'No.'],
    ['The five basic content structures?', 'Description, sequence, cause/effect, compare/contrast, problem/solution.'],
    ['Which structure follows chronological order?', 'Sequence.'],
    ['Signal words for cause/effect?', 'Because, therefore, as a result, consequently.'],
    ['Signal words for compare/contrast?', 'Whereas, however, similarly, on the other hand.'],
    ['What is scientific novelty?', 'The newness of the contribution.'],
    ['What is plagiarism?', 'Using someone else\'s work without credit; it breaks intellectual property law.'],
    ['How do you engage an audience?', 'Ask questions, give examples, use visuals, keep eye contact.'],
    ['Define communication.', 'The process of sending and receiving information between a sender and a receiver, with feedback.'],
    ['Three types of communication?', 'Verbal, non-verbal, written (and visual).'],
    ['Salutation when you don\'t know the name?', 'Dear Sir/Madam,'],
    ['Closing after "Dear Sir/Madam"?', 'Yours faithfully,'],
    ['Closing after "Dear Mr. Ndi"?', 'Yours sincerely,'],
    ['What goes in the first paragraph of an application letter?', 'The position applied for and where you saw the advert.'],
    ['What are enclosures?', 'Documents attached: CV, diplomas, certificates.'],
    ['What does IMRaD stand for?', 'Introduction, Methods, Results, and Discussion.'],
  ],
  qcm: [
    { q: 'Which is NOT a characteristic of a scientific text?', o: ['clear', 'logical', 'simple', 'must be published'], a: 3, e: '' },
    { q: 'The structure that presents events in chronological order:', o: ['description', 'sequence', 'cause/effect', 'problem/solution'], a: 1, e: '' },
    { q: 'Scientific novelty refers to:', o: ['length', 'newness', 'style', 'citations'], a: 1, e: '' },
    { q: 'Cumulative meaning means ideas are built:', o: ['randomly', 'step by step', 'in reverse', 'in tables'], a: 1, e: '' },
    { q: 'Plagiarism violates:', o: ['traffic law', 'intellectual property law', 'labour law', 'tax law'], a: 1, e: '' },
    { q: 'A good way to engage an audience:', o: ['read your slides', 'ask questions', 'speak fast', 'avoid eye contact'], a: 1, e: '' },
    { q: 'Which is NOT a key consideration for a presentation?', o: ['audience', 'flow', 'engagement', 'the colour of the room'], a: 3, e: '' },
    { q: '"Whereas" signals:', o: ['sequence', 'compare/contrast', 'description', 'cause/effect'], a: 1, e: '' },
    { q: 'After "Dear Sir/Madam", you close with:', o: ['Yours sincerely', 'Yours faithfully', 'Cheers', 'Best'], a: 1, e: '' },
    { q: 'Gestures and facial expressions are:', o: ['verbal', 'written', 'non-verbal', 'visual'], a: 2, e: '' },
  ],
  open: [
    {
      q: 'Write an application letter for the position of ICT Officer at the Norwegian Refugee Council (NRC), Buea.',
      pts: 10,
      model: `Your Name · P.O. Box …, Yaoundé · phone · email
24 December 2026
The Country Director, Norwegian Refugee Council, Buea
**Re: Application for the position of ICT Officer**
Dear Sir/Madam,
I am writing to apply for the position of ICT Officer advertised on your website.
I am completing a Bachelor's degree in Systems and Networks at IAI Cameroon. I can install and administer Windows Server and Linux, configure switches and routers (VLAN, OSPF, ACL), secure networks and support users. During my internship, I deployed a DHCP and DNS service and set up a backup plan.
I am available immediately and would welcome the opportunity to discuss my application in an interview.
Yours faithfully,
*(signature)* Your Name
Enclosures: CV, copies of diplomas and certificates.`,
      keys: ['Layout complete', 'Subject line', 'Skills matched to duties', 'Interview request', 'Correct closing', 'Enclosures'],
    },
    {
      q: 'Explain the five basic content structures of a scientific text.',
      pts: 5,
      model: `- **Description**: presents the features of a topic ("Fibre optics has three parts…").
- **Sequence**: gives steps in chronological order ("First, …, then…").
- **Cause/effect**: explains why something happens ("Because of noise, the signal…").
- **Compare/contrast**: shows similarities and differences ("TCP is reliable, whereas UDP…").
- **Problem/solution**: states a problem and proposes solutions ("Congestion can be solved by QoS").`,
      keys: ['5 structures', 'Purpose of each', 'Examples or signal words'],
    },
  ],
  pairs: [
    ['Sequence', 'First, then, finally'],
    ['Cause/effect', 'Because, therefore'],
    ['Compare/contrast', 'Whereas, however'],
    ['Problem/solution', 'One solution is'],
    ['Description', 'Such as, for example'],
    ['Dear Sir/Madam', 'Yours faithfully'],
    ['Dear Mr. Ndi', 'Yours sincerely'],
    ['Enclosures', 'CV and diplomas'],
  ],
  order: [
    { title: 'Parts of an application letter', items: ['Sender\'s address', 'Date', 'Recipient\'s address', 'Subject line', 'Salutation', 'Introduction', 'Body', 'Closing paragraph', 'Complimentary close', 'Enclosures'] },
  ],
  tf: [
    { s: 'A scientific text must be published.', v: false, why: '' },
    { s: '"Yours faithfully" follows "Dear Sir/Madam".', v: true, why: '' },
    { s: 'Body language is verbal communication.', v: false, why: 'It is non-verbal.' },
    { s: 'The sequence structure uses chronological order.', v: true, why: '' },
  ],
}
export default s
