import type { Subject } from '../types'

const s: Subject = {
  id: 'secu',
  title: 'Sécurité des réseaux',
  short: 'Sécurité réseaux',
  semester: 'S5',
  ue: 'Sécurité',
  tags: ['Cryptographie', 'Pare-feu', 'VPN IPsec', 'Attaques', 'Wi-Fi'],
  format: 'Pas d\'épreuve IAI disponible. Format probable : définitions + questions de cours + exercice (règles de pare-feu, choix de protocole, chiffrement).',
  patterns: [
    { src: 'Admin. & sécurité réseaux 2022 (IAI)', what: 'Choisir VPN, DMZ ou ACL selon le besoin d\'une entreprise multi-sites.' },
    { src: 'Modélisation 2021 (IAI)', what: 'Deux mesures de sécurité pour un Wi-Fi d\'entreprise, avec l\'objectif de chacune.' },
    { src: 'Annales d\'autres universités', what: 'Triade CIA, chiffrement symétrique vs asymétrique, signature numérique, IPsec AH/ESP, modes transport/tunnel, règles de pare-feu, attaques (DoS, MITM, spoofing).' },
  ],
  chapters: [
    {
      id: 'bases',
      title: 'Objectifs, menaces et attaques',
      intro: 'Ce que l\'on protège, et contre quoi.',
      sections: [
        {
          h: 'Les objectifs',
          body: `- **Confidentialité** : seuls les ayants droit lisent l'information (chiffrement).
- **Intégrité** : l'information n'est pas modifiée (hachage, MAC).
- **Disponibilité** : le service reste accessible (redondance, anti-DoS).
On ajoute souvent l'**authentification** (prouver son identité) et la **non-répudiation** (ne pas pouvoir nier une action : signature).
[[schema:cia]]`,
        },
        {
          h: 'Les attaques courantes',
          body: `| Attaque | Principe | Parade |
|---|---|---|
| DoS / DDoS | saturer un service | filtrage, CDN, limitation de débit |
| Man-in-the-middle | s'intercaler entre deux parties | chiffrement + certificats, HTTPS |
| ARP spoofing | usurper la MAC de la passerelle | DAI, ARP statique |
| IP spoofing | falsifier l'IP source | filtrage anti-spoofing (uRPF) |
| Phishing | tromper l'utilisateur | sensibilisation, filtrage |
| Force brute | essayer tous les mots de passe | mots de passe forts, verrouillage |
| Malware (virus, ver, cheval de Troie, rançongiciel) | code malveillant | antivirus, mises à jour |
| Sniffing | écouter le trafic | chiffrement, commutateurs |
| Injection SQL | requête malveillante | requêtes préparées |`,
        },
      ],
      keys: ['CIA : confidentialité, intégrité, disponibilité', '+ authentification et non-répudiation', 'MITM → chiffrement + certificats'],
    },
    {
      id: 'crypto',
      title: 'Cryptographie',
      intro: 'Chiffrer, hacher, signer.',
      sections: [
        {
          h: 'Symétrique et asymétrique',
          body: `- **Symétrique** : ==une même clé== pour chiffrer et déchiffrer. Rapide. Problème : échanger la clé. Ex. **AES**, 3DES.
- **Asymétrique** : ==une paire de clés== publique / privée. On chiffre avec la clé publique du destinataire, il déchiffre avec sa clé privée. Plus lent. Ex. **RSA**, ECC, Diffie-Hellman (échange de clé).
- En pratique (**TLS**) : l'asymétrique sert à échanger une clé de session, puis le symétrique chiffre les données.`,
        },
        {
          h: 'Hachage et signature',
          body: `- **Fonction de hachage** : empreinte de taille fixe, impossible à inverser. Ex. **SHA-256** (MD5 et SHA-1 sont cassés). Sert à vérifier l'**intégrité**.
- **Signature numérique** : l'émetteur hache le message et ==chiffre l'empreinte avec sa clé privée==. Le destinataire la vérifie avec la ==clé publique== de l'émetteur. Elle garantit intégrité, authentification et non-répudiation.
- **Différence** avec le chiffrement : le chiffrement protège la confidentialité ; la signature prouve l'origine et l'intégrité.
- **Certificat X.509** : lie une clé publique à une identité, signé par une **autorité de certification** (PKI).`,
        },
      ],
      keys: ['Symétrique : 1 clé (AES) ; asymétrique : paire de clés (RSA)', 'Signature = empreinte chiffrée avec la clé privée', 'Certificat = clé publique signée par une AC'],
    },
    {
      id: 'perimetre',
      title: 'Pare-feu, DMZ, IDS',
      intro: 'Filtrer et surveiller le trafic.',
      sections: [
        {
          h: 'Les pare-feu',
          body: `- **Filtrage de paquets (stateless)** : règles sur IP source/destination, protocole, ports. Ex. ACL Cisco, iptables simple.
- **Filtrage à états (stateful)** : suit les connexions ; une réponse à une connexion sortante est autorisée automatiquement.
- **Pare-feu applicatif / proxy** : analyse le contenu (HTTP, DNS…).
- **Politique par défaut** : ==tout interdire sauf ce qui est explicitement autorisé==.
\`\`\`
iptables -P INPUT DROP
iptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT
iptables -A INPUT -p tcp --dport 22 -s 10.0.0.0/24 -j ACCEPT
iptables -A INPUT -p tcp --dport 80 -j ACCEPT
\`\`\``,
        },
        {
          h: 'DMZ, IDS et IPS',
          body: `- **DMZ** : zone tampon où l'on place les serveurs accessibles depuis Internet (web, messagerie, DNS public). Internet → DMZ autorisé sur ports précis ; Internet → LAN interdit.
- **IDS** (détection) : analyse le trafic et ==alerte== (ex. Snort, Suricata).
- **IPS** (prévention) : placé en coupure, il ==bloque== le trafic malveillant.
- **Proxy** : intermédiaire pour la navigation (filtrage, cache, journalisation).
[[schema:dmz]]`,
        },
      ],
      keys: ['Stateless vs stateful', 'Par défaut : tout interdire', 'IDS alerte, IPS bloque', 'DMZ pour les serveurs publics'],
    },
    {
      id: 'vpn',
      title: 'VPN, IPsec et TLS',
      intro: 'Protéger les communications à travers un réseau public.',
      sections: [
        {
          h: 'IPsec',
          body: `**IPsec** sécurise IP au niveau 3. Ses éléments :
- **IKE** : négocie les algorithmes et ==échange les clés== (crée les associations de sécurité, SA).
- **AH** (Authentication Header) : ==intégrité et authentification==, mais **pas de chiffrement**.
- **ESP** (Encapsulating Security Payload) : ==chiffrement + intégrité==.
Deux modes :
- **Transport** : seule la charge utile est protégée, l'en-tête IP d'origine reste (poste à poste).
- **Tunnel** : tout le paquet est encapsulé dans un nouveau paquet IP (==VPN site à site== entre routeurs).
[[schema:vpn-ipsec]]`,
        },
        {
          h: 'Autres VPN et TLS',
          body: `- **VPN SSL/TLS** (OpenVPN, accès distant par navigateur), **WireGuard** (moderne, léger).
- **TLS** (HTTPS, port 443) : authentifie le serveur par certificat, échange une clé de session, chiffre le flux.
- **SSH** (port 22) : administration à distance chiffrée, remplace Telnet.`,
        },
      ],
      keys: ['IKE : clés ; AH : intégrité sans chiffrement ; ESP : chiffrement', 'Transport : charge utile ; Tunnel : paquet entier', 'Site à site = mode tunnel'],
    },
    {
      id: 'lan-wifi',
      title: 'Sécuriser le LAN et le Wi-Fi',
      intro: 'Mesures concrètes sur commutateurs et bornes.',
      sections: [
        {
          h: 'Commutateurs',
          body: `- **Port security** : limiter le nombre de MAC par port.
- Désactiver les ports inutilisés, changer le VLAN natif, VLAN de gestion séparé.
- **802.1X** : authentifier les postes avant d'ouvrir le port (avec RADIUS).
- **DHCP snooping**, **DAI** contre l'ARP spoofing.
- Accès d'administration en **SSH**, mots de passe chiffrés (\`enable secret\`).`,
        },
        {
          h: 'Wi-Fi d\'entreprise',
          body: `| Mesure | Objectif visé |
|---|---|
| ==WPA2/WPA3-Entreprise== (AES) | confidentialité des échanges radio |
| ==802.1X + RADIUS== | n'admettre que les utilisateurs authentifiés |
| VLAN invités séparé | protéger le LAN interne |
| Changer les mots de passe par défaut de la borne | empêcher la prise de contrôle |
| Filtrage MAC, masquer le SSID | mesures d'appoint (faibles seules) |
WEP est cassé et ne doit plus être utilisé.
[[schema:wifi-sec]]`,
        },
      ],
      keys: ['Port security, 802.1X, DHCP snooping', 'Wi-Fi : WPA2/3-Entreprise + RADIUS + VLAN invités', 'WEP est cassé'],
    },
  ],
  flash: [
    ['Que signifie la triade CIA ?', 'Confidentialité, Intégrité, Disponibilité.'],
    ['Différence chiffrement symétrique et asymétrique ?', 'Symétrique : une seule clé partagée. Asymétrique : paire clé publique / clé privée.'],
    ['Exemple d\'algorithme symétrique ?', 'AES.'],
    ['Exemple d\'algorithme asymétrique ?', 'RSA (ou ECC).'],
    ['Rôle d\'une fonction de hachage ?', 'Produire une empreinte fixe et irréversible pour vérifier l\'intégrité.'],
    ['Comment fonctionne une signature numérique ?', 'On hache le message et on chiffre l\'empreinte avec sa clé privée ; on vérifie avec la clé publique.'],
    ['Différence entre cryptographie (chiffrement) et signature ?', 'Le chiffrement protège la confidentialité ; la signature prouve l\'origine, l\'intégrité et la non-répudiation.'],
    ['Qu\'est-ce qu\'un certificat numérique ?', 'Document qui lie une clé publique à une identité, signé par une autorité de certification.'],
    ['Qu\'est-ce que la non-répudiation ?', 'L\'impossibilité pour l\'auteur de nier avoir envoyé un message.'],
    ['Rôle d\'IKE dans IPsec ?', 'Négocier les algorithmes et échanger les clés (associations de sécurité).'],
    ['AH ou ESP : lequel chiffre ?', 'ESP. AH assure seulement intégrité et authentification.'],
    ['Mode transport vs mode tunnel ?', 'Transport : protège la charge utile. Tunnel : encapsule tout le paquet (VPN site à site).'],
    ['Différence IDS et IPS ?', 'IDS détecte et alerte ; IPS détecte et bloque.'],
    ['Pare-feu stateful ?', 'Pare-feu qui suit l\'état des connexions et autorise les réponses aux connexions établies.'],
    ['Politique de filtrage recommandée ?', 'Tout interdire par défaut, n\'autoriser que le nécessaire.'],
    ['Qu\'est-ce qu\'une DMZ ?', 'Zone réseau isolée où l\'on place les serveurs accessibles depuis Internet.'],
    ['Qu\'est-ce qu\'une attaque Man-in-the-middle ?', 'L\'attaquant s\'intercale entre deux parties pour lire ou modifier leurs échanges.'],
    ['Qu\'est-ce qu\'un DDoS ?', 'Déni de service distribué : saturer un service depuis de nombreuses machines.'],
    ['Parade contre l\'ARP spoofing ?', 'Dynamic ARP Inspection (DAI), entrées ARP statiques.'],
    ['Deux mesures de sécurité Wi-Fi ?', 'WPA2/WPA3-Entreprise pour la confidentialité ; 802.1X/RADIUS pour l\'authentification.'],
    ['Pourquoi ne plus utiliser WEP ?', 'Son chiffrement est cassé en quelques minutes.'],
    ['Port de SSH et de HTTPS ?', 'SSH 22, HTTPS 443.'],
    ['Qu\'est-ce que le port security ?', 'Limiter les adresses MAC autorisées sur un port de commutateur.'],
    ['Différence virus et ver ?', 'Le virus a besoin d\'un hôte et d\'une action ; le ver se propage seul par le réseau.'],
  ],
  qcm: [
    { q: 'Quel protocole IPsec assure le chiffrement ?', o: ['AH', 'ESP', 'IKE', 'GRE'], a: 1, e: 'AH = intégrité seulement.' },
    { q: 'Un VPN site à site entre deux routeurs utilise généralement le mode :', o: ['transport', 'tunnel', 'passif', 'promiscuous'], a: 1, e: 'Le paquet entier est encapsulé.' },
    { q: 'Pour signer, on chiffre l\'empreinte avec :', o: ['la clé publique du destinataire', 'sa propre clé privée', 'une clé symétrique', 'la clé publique de l\'AC'], a: 1, e: 'Vérification avec la clé publique de l\'émetteur.' },
    { q: 'AES est un algorithme :', o: ['asymétrique', 'symétrique', 'de hachage', 'de signature'], a: 1, e: '' },
    { q: 'SHA-256 sert à garantir :', o: ['la confidentialité', 'l\'intégrité', 'la disponibilité', 'l\'anonymat'], a: 1, e: 'Empreinte.' },
    { q: 'Un équipement qui bloque automatiquement une attaque détectée :', o: ['IDS', 'IPS', 'Hub', 'Proxy cache'], a: 1, e: '' },
    { q: 'Où placer un serveur web public ?', o: ['Dans le LAN', 'Dans la DMZ', 'Sur un poste client', 'Derrière le VLAN de gestion'], a: 1, e: '' },
    { q: 'Mesure la plus solide pour un Wi-Fi d\'entreprise :', o: ['Masquer le SSID', 'Filtrage MAC', 'WPA2-Entreprise avec 802.1X', 'WEP 128 bits'], a: 2, e: 'Les autres sont faibles.' },
    { q: 'Une attaque qui sature un serveur depuis des milliers de machines :', o: ['Phishing', 'DDoS', 'Sniffing', 'Injection SQL'], a: 1, e: '' },
    { q: 'Le pilier CIA visé par une sauvegarde régulière :', o: ['Confidentialité', 'Intégrité', 'Disponibilité', 'Non-répudiation'], a: 2, e: 'On peut restaurer le service.' },
    { q: 'Quel protocole remplace Telnet de façon sécurisée ?', o: ['FTP', 'SSH', 'SNMPv1', 'HTTP'], a: 1, e: '' },
    { q: 'Rôle d\'une autorité de certification :', o: ['chiffrer les données', 'signer les certificats', 'filtrer les paquets', 'attribuer les IP'], a: 1, e: '' },
  ],
  open: [
    {
      q: 'Différence entre cryptographie (chiffrement) et signature numérique ? Illustrez.',
      pts: 3,
      model: `- **Chiffrement** : rend le message illisible pour un tiers. Alice chiffre avec la **clé publique de Bob** (ou une clé partagée) ; seul Bob déchiffre avec sa clé privée. Objectif : **confidentialité**.
- **Signature** : Alice hache le message et chiffre l'empreinte avec **sa clé privée**. Bob déchiffre la signature avec la **clé publique d'Alice** et compare avec sa propre empreinte. Objectifs : **intégrité, authentification, non-répudiation** ; le message peut rester lisible.`,
      keys: ['Chiffrement = confidentialité', 'Signature = intégrité + origine', 'Bonnes clés utilisées'],
    },
    {
      q: 'Expliquer le fonctionnement d\'un VPN IPsec site à site.',
      pts: 4,
      model: `1. Les deux routeurs négocient avec **IKE** (phase 1 : canal sécurisé et authentification par clé partagée ou certificat ; phase 2 : associations de sécurité IPsec).
2. Le trafic « intéressant » (défini par une ACL) entre les deux LAN est encapsulé en **mode tunnel** : un nouvel en-tête IP (adresses publiques des routeurs) est ajouté.
3. **ESP** chiffre et protège l'intégrité du paquet d'origine.
4. Le routeur distant déchiffre et transmet le paquet d'origine à son LAN.
Résultat : les deux sites communiquent comme sur un réseau privé, à travers Internet.`,
      keys: ['IKE phases', 'Mode tunnel', 'ESP chiffrement', 'Transparence pour les LAN'],
    },
  ],
  pairs: [
    ['AES', 'Chiffrement symétrique'],
    ['RSA', 'Chiffrement asymétrique'],
    ['SHA-256', 'Hachage'],
    ['ESP', 'Chiffre les paquets IPsec'],
    ['AH', 'Intégrité sans chiffrement'],
    ['IKE', 'Échange de clés'],
    ['IDS', 'Détecte et alerte'],
    ['IPS', 'Détecte et bloque'],
  ],
  order: [
    { title: 'Signature numérique (émission puis vérification)', items: ['Hacher le message', 'Chiffrer l\'empreinte avec la clé privée', 'Envoyer message + signature', 'Déchiffrer avec la clé publique', 'Comparer les empreintes'] },
  ],
  tf: [
    { s: 'AH chiffre les données.', v: false, why: 'AH ne fait qu\'intégrité et authentification.' },
    { s: 'Le chiffrement asymétrique est plus rapide que le symétrique.', v: false, why: 'C\'est l\'inverse.' },
    { s: 'Masquer le SSID suffit à sécuriser un Wi-Fi.', v: false, why: 'Le SSID se retrouve facilement.' },
    { s: 'Un pare-feu stateful autorise les réponses aux connexions établies.', v: true, why: '' },
    { s: 'MD5 est recommandé pour protéger des mots de passe aujourd\'hui.', v: false, why: 'Il est cassé ; on utilise bcrypt, scrypt ou Argon2.' },
  ],
}
export default s
