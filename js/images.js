// Tableaux du domaine public, servis par Wikimedia Commons : [fichier, artiste, date, cadrage]
const IMG = {
  creation: ["Michelangelo - Creation of Adam (cropped).jpg", "Michelangelo", "1511", "60% 40%"],
  arbre: ["Lucas Cranach d.Ä. - Adam und Eva (Courtauld Institute of Art).jpg", "Lucas Cranach", "1526", "50% 25%"],
  arche: ["Edward Hicks, American - Noah's Ark - Google Art Project.jpg", "Edward Hicks", "1846"],
  tente: ["Molnár Ábrahám kiköltözése 1850.jpg", "József Molnár", "1850"],
  gerbe: ["Girodet Joseph reconnu par ses frères.JPG", "Girodet", "1789"],
  mer: ["Aivazovsky Passage of the Jews through the Red Sea.jpg", "Ivan Aivazovsky", "1891"],
  tables: ["Rembrandt - Moses with the Ten Commandments - Google Art Project.jpg", "Rembrandt", "1659", "50% 20%"],
  couronne: ["Caravaggio - David with the Head of Goliath - Vienna.jpg", "Caravaggio", "1607", "50% 20%"],
  temple: ["Sir Edward John Poynter - The visit of the Queen of Sheba to King Solomon - Google Art Project.jpg", "Edward Poynter", "1890"],
  rouleau: ["Rembrandt Harmensz. van Rijn - Jeremia treurend over de verwoesting van Jeruzalem - Google Art Project.jpg", "Rembrandt", "1630", "50% 40%"],
  exil: ["Tissot The Flight of the Prisoners.jpg", "James Tissot", "1902"],
  mur: ["104.Cyrus Restores the Vessels of the Temple.jpg", "Gustave Doré", "1866"],
  attente: ["Jesaja (Michelangelo).jpg", "Michelangelo", "1509", "50% 25%"],
  creche: ["Gerard van Honthorst - Adoration of the Shepherds (1622).jpg", "Gerard van Honthorst", "1622"],
  colombe: ["Andrea del Verrocchio, Leonardo da Vinci - Baptism of Christ - Uffizi.jpg", "Verrocchio, Leonardo da Vinci", "1475", "50% 25%"],
  poisson: ["Carl Bloch - The Sermon on the Mount.jpg", "Carl Bloch", "1877", "50% 25%"],
  calice: ["Leonardo da Vinci (1452-1519) - The Last Supper (1495-1498).jpg", "Leonardo da Vinci", "1498"],
  calvaire: ["Cristo crucificado.jpg", "Diego Velázquez", "1632", "50% 20%"],
  tombeau: ["Burnand Les Disciples Jean et Pierre Courant au Sépulcre.jpg", "Eugène Burnand", "1898", "40% 50%"],
  flamme: ["Pentecostés (El Greco, c. 1600) Prado.jpg", "El Greco", "1600", "50% 28%"],
  bateau: ["Conversion on the Way to Damascus-Caravaggio (c.1600-1).jpg", "Caravaggio", "1601", "50% 80%"],
  lettre: ["Valentin de Boulogne - Saint Paul Writing His Epistles - BF.1991.4 - Museum of Fine Arts.jpg", "Valentin de Boulogne", "1620"],
  martyrs: ["Jean-Léon Gérôme - The Christian Martyrs' Last Prayer - Walters 37113.jpg", "Jean-Léon Gérôme", "1883", "70% 50%"],
  nicee: ["School of Raphael - Vision of the Cross.jpg", "Atelier / school of Raphael", "1524"],
  trinite: ["Andrey Rublev - Св. Троица - Google Art Project.jpg", "Andrey Rublev", "1425", "50% 30%"],
  eglises: ["St-peters-basilica-interior-pannini-1735.jpg", "Giovanni Paolo Pannini", "1735"]
};
const imgUrl = (k, w = 960) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(IMG[k][0]).replace(/'/g, '%27')}?width=${w}`;
const imgPage = k => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(IMG[k][0].replace(/ /g, '_')).replace(/'/g, '%27')}`;
