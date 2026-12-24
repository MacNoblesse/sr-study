import type { BasePack } from '../../types'

const b: BasePack = {
  chapters: [
    {
      id: 'b-supports',
      title: 'Types de réseaux, topologies et supports',
      intro: 'Le vocabulaire de base pour décrire n\'importe quel réseau.',
      sections: [
        {
          h: 'Classer les réseaux par taille',
          body: `| Type | Portée | Exemple |
|---|---|---|
| ==PAN== | quelques mètres | Bluetooth |
| ==LAN== | un bâtiment | réseau de l'IAI |
| ==MAN== | une ville | boucle fibre urbaine |
| ==WAN== | pays, continent | Internet, liaisons opérateur |`,
        },
        {
          h: 'Les topologies',
          body: `- **Bus** : un seul câble partagé. Simple, mais une coupure arrête tout.
- **Anneau** : chaque poste relié au suivant (Token Ring, FDDI).
- ==Étoile== : tout passe par un commutateur central. C'est la topologie des LAN actuels.
- **Maillée** : plusieurs chemins entre les nœuds. Très tolérante aux pannes, mais coûteuse (cœur de réseau, WAN).
- **Hybride** : un mélange, par exemple une étoile d'étoiles (arbre).
La ==topologie physique== est le câblage ; la ==topologie logique== est la façon dont les données circulent.`,
        },
        {
          h: 'Les supports de transmission',
          body: `| Support | Débit typique | Portée | À retenir |
|---|---|---|---|
| Paire torsadée (UTP/STP) | 100 Mbit/s à 10 Gbit/s | ==100 m== | connecteur RJ45, le plus courant |
| Câble coaxial | ~10 Mbit/s (Ethernet ancien) | 185 à 500 m | télévision, ancien Ethernet |
| Fibre optique | Gbit/s à Tbit/s | km | ==insensible aux perturbations électromagnétiques== |
| Ondes radio | Wi-Fi, 4G | variable | partagé, à sécuriser |
**Mode de transmission** : ==simplex== (un seul sens, radio FM), ==half-duplex== (les deux sens, un à la fois, talkie-walkie), ==full-duplex== (les deux sens en même temps, téléphone).`,
        },
      ],
      keys: ['PAN < LAN < MAN < WAN', 'Étoile = LAN actuel ; maillée = tolérance aux pannes', 'Paire torsadée : 100 m', 'Simplex, half-duplex, full-duplex'],
      kind: 'base',
    },
    {
      id: 'b-ip',
      title: 'IP, ARP et ICMP en bref',
      intro: 'Ce qui se passe quand un poste envoie un paquet.',
      sections: [
        {
          h: 'L\'adresse IPv4',
          body: `Une adresse IPv4 fait ==32 bits==, écrite en 4 octets décimaux (192.168.1.10). Le ==masque== sépare la partie réseau de la partie hôte : /24 = 255.255.255.0.
- **Adresse réseau** : tous les bits hôte à 0. **Broadcast** : tous à 1.
- Nombre d'hôtes : ==2^(bits hôte) − 2==.
- **Adresses privées** (RFC 1918) : ==10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16==. Elles sortent sur Internet grâce au NAT.
- **IPv6** : 128 bits, en hexadécimal (2001:db8::1). Plus de broadcast : il y a du multicast.`,
        },
        {
          h: 'ARP : trouver l\'adresse MAC',
          body: `Pour envoyer une trame sur le LAN, il faut l'adresse MAC du destinataire (ou de la passerelle s'il est sur un autre réseau).
1. Le poste regarde sa ==table ARP== (\`arp -a\`).
2. S'il ne trouve rien, il envoie une **requête ARP en broadcast** : « Qui a 192.168.1.1 ? ».
3. La machine concernée répond en **unicast** avec sa MAC.
4. La réponse est gardée en cache.`,
        },
        {
          h: 'ICMP : le protocole des messages d\'erreur',
          body: `ICMP (couche 3) signale les problèmes et teste la connectivité.
- \`ping\` : ==Echo Request (type 8) / Echo Reply (type 0)==.
- \`traceroute\` / \`tracert\` : utilise le ==TTL== qui diminue de 1 à chaque routeur ; chaque routeur renvoie « Time Exceeded » (type 11).
- « Destination Unreachable » (type 3) : réseau ou port inaccessible.`,
        },
      ],
      keys: ['IPv4 32 bits, IPv6 128 bits', 'Hôtes = 2^n − 2', 'Privées : 10/8, 172.16/12, 192.168/16', 'ARP : requête broadcast, réponse unicast', 'ping = ICMP 8/0 ; traceroute = TTL'],
      kind: 'base',
    },
  ],
  flash: [
    ['Différence LAN / WAN ?', 'LAN : réseau local (bâtiment). WAN : réseau étendu (pays, continent, Internet).'],
    ['Topologie des LAN actuels ?', 'L\'étoile, autour d\'un commutateur.'],
    ['Avantage de la topologie maillée ?', 'Plusieurs chemins : elle tolère les pannes de liens.'],
    ['Longueur maximale d\'un câble à paire torsadée Ethernet ?', '100 mètres.'],
    ['Simplex, half-duplex, full-duplex ?', 'Un seul sens ; deux sens alternés ; deux sens simultanés.'],
    ['Les trois plages d\'adresses privées ?', '10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.'],
    ['Nombre d\'hôtes dans un /26 ?', '2^6 − 2 = 62.'],
    ['À quoi sert ARP ?', 'Trouver l\'adresse MAC qui correspond à une adresse IP sur le réseau local.'],
    ['La requête ARP est-elle unicast ou broadcast ?', 'Broadcast. La réponse est unicast.'],
    ['Quel champ utilise traceroute ?', 'Le TTL, décrémenté à chaque routeur.'],
  ],
  qcm: [
    { q: 'Quelle topologie arrête tout le réseau si le câble principal est coupé ?', o: ['étoile', 'bus', 'maillée', 'arbre'], a: 1, e: 'Tous les postes partagent le même câble.' },
    { q: 'Le support insensible aux perturbations électromagnétiques :', o: ['UTP', 'coaxial', 'fibre optique', 'Wi-Fi'], a: 2, e: 'La fibre transporte de la lumière.' },
    { q: 'Quelle adresse est privée ?', o: ['172.32.1.1', '192.169.0.1', '172.20.5.4', '11.0.0.1'], a: 2, e: '172.16.0.0 à 172.31.255.255.' },
    { q: 'ping utilise :', o: ['TCP', 'UDP', 'ICMP', 'ARP'], a: 2, e: 'Echo Request / Echo Reply.' },
    { q: 'Le téléphone fonctionne en :', o: ['simplex', 'half-duplex', 'full-duplex', 'multiplex'], a: 2, e: 'Les deux parlent en même temps.' },
  ],
  tf: [
    { s: 'IPv6 utilise le broadcast.', v: false, why: 'IPv6 remplace le broadcast par le multicast.' },
    { s: 'La réponse ARP est envoyée en unicast.', v: true, why: '' },
  ],
  pairs: [['ARP', 'IP → MAC'], ['ICMP', 'ping, traceroute'], ['Étoile', 'commutateur central']],
}
export default b
