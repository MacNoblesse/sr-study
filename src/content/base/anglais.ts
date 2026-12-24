import type { BasePack } from '../../types'

const b: BasePack = {
  chapters: [
    {
      id: 'b-grammar',
      title: 'Grammar for technical writing',
      intro: 'The grammar points you need for reports, letters and essays.',
      sections: [
        {
          h: 'The passive voice',
          body: `Use it when the ==action matters more than the person== who does it. Form: ==be + past participle==.
| Active | Passive |
|---|---|
| The technician configures the router. | The router ==is configured== by the technician. |
| We installed the server yesterday. | The server ==was installed== yesterday. |
| They will deploy the network. | The network ==will be deployed==. |`,
        },
        {
          h: 'Tenses you will use',
          body: `- ==Simple present== : facts and habits. "TCP **guarantees** delivery."
- ==Simple past== : finished actions at a known time. "I **completed** my internship in 2024."
- ==Present perfect== (have + past participle) : experience, with no precise time. "I **have configured** several VLANs."
- **Future** : "I **will be** available from June."
Common mistakes: "I am student" → "I ==am a== student" ; "informations" → "==information==" (uncountable) ; "I have finished it yesterday" → "I ==finished== it yesterday".`,
        },
        {
          h: 'Linking words',
          body: `| Purpose | Connectors |
|---|---|
| Add | ==moreover, furthermore, in addition== |
| Contrast | ==however, whereas, although, nevertheless== |
| Cause | because, since, due to |
| Consequence | ==therefore, thus, as a result, consequently== |
| Example | for example, for instance, such as |
| Conclude | in conclusion, to sum up |
Modals: ==must== (obligation), ==should== (advice), **can** (ability), **may / might** (possibility).`,
        },
      ],
      keys: ['Passive = be + past participle', 'Simple past + time ; present perfect without time', 'Information is uncountable', 'However, therefore, moreover', 'Must, should, can, may'],
      kind: 'base',
    },
    {
      id: 'b-professional',
      title: 'CV, emails and IT vocabulary',
      intro: 'Write and speak like an IT professional.',
      sections: [
        {
          h: 'The CV (résumé)',
          body: `Sections: ==personal details==, ==profile== (2 or 3 lines), ==education==, ==work experience / internships==, ==skills== (technical, languages), interests, references.
- List education and experience in ==reverse chronological order== (most recent first).
- Start each line with an ==action verb==: configured, installed, managed, designed, monitored, trained.
- Keep it to ==one or two pages==; no spelling mistakes.`,
        },
        {
          h: 'A professional email',
          body: `\`\`\`
Subject: Request for an internship – Network Administration
Dear Mr. Fon,
I am a third-year student in Systems and Networks at IAI Cameroon.
I am writing to request a three-month internship in your IT department.
Please find attached my CV.
I look forward to hearing from you.
Best regards,
Your Name
\`\`\`
Rules: a ==clear subject line==, a polite greeting, ==one purpose per email==, short paragraphs, a closing formula ("Best regards", "Kind regards").`,
        },
        {
          h: 'IT vocabulary',
          body: `| English | Français |
|---|---|
| ==hardware / software== | matériel / logiciel |
| ==network== administrator | administrateur réseau |
| ==switch==, router, ==firewall== | commutateur, routeur, pare-feu |
| to ==troubleshoot== | dépanner |
| ==backup== / to back up | sauvegarde / sauvegarder |
| ==bandwidth== | bande passante |
| ==data breach== | fuite de données |
| ==to deploy== | déployer |
| ==skills== | compétences |
| ==internship== | stage |`,
        },
      ],
      keys: ['CV in reverse chronological order', 'Action verbs: configured, managed', 'Email: subject, one purpose, Best regards', 'Troubleshoot, backup, bandwidth, internship'],
      kind: 'base',
    },
  ],
  flash: [
    ['Form of the passive voice?', 'be + past participle.'],
    ['Put in the passive: "They installed the server."', 'The server was installed.'],
    ['Simple past or present perfect: "I ___ (finish) it yesterday."', 'I finished it yesterday (simple past, precise time).'],
    ['Is "informations" correct?', 'No: "information" is uncountable.'],
    ['Three connectors of contrast?', 'However, whereas, although (nevertheless).'],
    ['Three connectors of consequence?', 'Therefore, thus, as a result (consequently).'],
    ['Must or should for advice?', 'Should.'],
    ['In what order do you list experience in a CV?', 'Reverse chronological order (most recent first).'],
    ['How do you close a professional email?', 'Best regards / Kind regards.'],
    ['"Dépanner" in English?', 'To troubleshoot.'],
    ['"Stage" in English?', 'Internship.'],
    ['"Bande passante" in English?', 'Bandwidth.'],
  ],
  qcm: [
    { q: 'Choose the passive: "The firewall ___ every night."', o: ['updates', 'is updated', 'updating', 'has update'], a: 1, e: '' },
    { q: '"I ___ three VLANs so far."', o: ['configure', 'configured', 'have configured', 'am configure'], a: 2, e: '"So far": present perfect.' },
    { q: 'The correct sentence:', o: ['I am student at IAI.', 'I am a student at IAI.', 'I am the student of IAI.', 'I student at IAI.'], a: 1, e: '' },
    { q: '"Pare-feu" in English:', o: ['fireplace', 'firewall', 'firework', 'fireman'], a: 1, e: '' },
    { q: 'A connector that adds an idea:', o: ['however', 'moreover', 'therefore', 'although'], a: 1, e: '' },
  ],
  tf: [
    { s: '"Hardware" means "logiciel".', v: false, why: 'It means "matériel"; software is "logiciel".' },
    { s: 'A CV starts with the oldest experience.', v: false, why: 'The most recent comes first.' },
  ],
  pairs: [['However', 'Contrast'], ['Therefore', 'Consequence'], ['Moreover', 'Addition'], ['Internship', 'Stage']],
}
export default b
