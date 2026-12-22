// Job-readiness map for frontline users. For every critical task a frontline health worker must do on day one,
// the platform must: Explain it (E: module lessons), Demonstrate it (D: video), let the learner Practise it (P: guided
// simulator), Assess it (A: simulator skills check, scored, with harmful actions failing the check) and have it
// Verified on the job (V: an item on the supervisor's practical sign-off checklist, observed in the real system).
// scripts/build-content.js validates module/practical references; test/readiness.test.js checks videos and simulators.
import { t } from './lib.js';

// Videos and simulators attached to each module (shown in the course player and recorded as skills checks).
export const MEDIA = {
  g1: { videos: ['v-lit-phone', 'x-offline'], sims: ['lit-phone'] },
  g4: { videos: ['x-privacy', 'v-lit-phish'], sims: ['lit-phish'] },
  d1: { videos: ['x-dataflow'], sims: [] },
  d2: { videos: ['v-d-entry'], sims: ['d-entry'] },
  d3: { videos: ['v-d-dash'], sims: ['d-dash'] },
  d4: { videos: ['x-tracker', 'v-d-tracker', 'v-d-android'], sims: ['d-tracker', 'd-android'] },
  e1: { videos: ['x-emr'], sims: [] },
  e2: { videos: ['v-e-reg'], sims: ['e-reg'] },
  e3: { videos: ['v-e-consult'], sims: ['e-consult'] },
  c1: { videos: ['x-echis'], sims: [] },
  c2: { videos: ['v-c-household', 'v-c-sickchild'], sims: ['c-household', 'c-sickchild'] },
  c3: { videos: ['x-offline'], sims: [] },
  o1: { videos: ['x-opensrp'], sims: [] },
  o2: { videos: ['v-o-visit'], sims: ['o-visit'] },
};

// Supervisor's practical sign-off: observed on the learner's real system during the first weeks of supervised use.
const P = (id, en, fr) => ({ id, text: t(en, fr) });
export const PRACTICAL = {
  literacy: [
    P('lit-p1', 'Starts the day with the device ready: charged, mobile data on, automatic date and time, enough free storage.', 'Commence la journée avec un appareil prêt : chargé, données mobiles activées, date et heure automatiques, stockage suffisant.'),
    P('lit-p2', 'Uses only their own account, locks the screen and logs out of shared computers.', 'Utilise uniquement son propre compte, verrouille l’écran et se déconnecte des ordinateurs partagés.'),
    P('lit-p3', 'Recognises a suspicious message and reports it instead of opening links or sharing codes.', 'Reconnaît un message suspect et le signale au lieu d’ouvrir les liens ou de partager des codes.'),
    P('lit-p4', 'Syncs before clearing anything and never clears a health app\'s data or reinstalls it with records waiting.', 'Synchronise avant de nettoyer quoi que ce soit et ne vide jamais les données d’une application de santé ni ne la réinstalle avec des fiches en attente.'),
    P('lit-p5', 'Knows who to call and what to report (screenshot, error message, time) when a problem cannot be fixed.', 'Sait qui appeler et quoi signaler (capture d’écran, message d’erreur, heure) quand un problème ne peut pas être réglé.'),
  ],
  dhis2: [
    P('dhis2-p1', 'Selects the correct organisation unit, data set and period without help.', 'Sélectionne seul la bonne unité d’organisation, le bon ensemble de données et la bonne période.'),
    P('dhis2-p2', 'Enters a full monthly report from the register with no transcription error (supervisor spot-checks 10 values).', 'Saisit un rapport mensuel complet à partir du registre sans erreur de recopie (le superviseur vérifie 10 valeurs).'),
    P('dhis2-p3', 'Runs validation and resolves or explains every violation against the source before completing on time.', 'Lance la validation et résout ou justifie chaque violation à partir de la source avant de compléter à temps.'),
    P('dhis2-p4', 'Searches before enrolling a person in a tracker program and records events in the right stage.', 'Recherche avant d’inscrire une personne dans un programme tracker et enregistre les événements dans la bonne étape.'),
    P('dhis2-p5', 'Acts on program rule warnings and records the action taken.', 'Réagit aux alertes des règles de programme et enregistre l’action réalisée.'),
    P('dhis2-p6', 'Syncs Android Capture at least daily, with no records stuck in error for more than a day.', 'Synchronise Android Capture au moins une fois par jour, sans fiche bloquée en erreur plus d’une journée.'),
    P('dhis2-p7', 'Reads the facility dashboard and names one concrete action at the monthly review.', 'Lit le tableau de bord de l’établissement et propose une action concrète à la revue mensuelle.'),
  ],
  emr: [
    P('emr-p1', 'Searches by name and phone (or ID) before registering, and opens the existing record when it matches.', 'Recherche par nom et téléphone (ou identifiant) avant d’enregistrer, et ouvre le dossier existant s’il correspond.'),
    P('emr-p2', 'Registers new patients with all mandatory fields and reports suspected duplicates to the records officer.', 'Enregistre les nouveaux patients avec tous les champs obligatoires et signale les doublons suspects au responsable des dossiers.'),
    P('emr-p3', 'Records vital signs with correct units at every visit observed.', 'Enregistre les signes vitaux avec les bonnes unités à chaque visite observée.'),
    P('emr-p4', 'Orders tests in the system and reviews results before recording a confirmed diagnosis.', 'Demande les examens dans le système et consulte les résultats avant d’enregistrer un diagnostic confirmé.'),
    P('emr-p5', 'Records coded diagnoses that match the clinical notes.', 'Enregistre des diagnostics codés conformes aux notes cliniques.'),
    P('emr-p6', 'Checks allergies before prescribing and never overrides an alert without a documented reason.', 'Vérifie les allergies avant de prescrire et ne passe jamais outre une alerte sans raison documentée.'),
    P('emr-p7', 'Signs or closes visits the same day and locks or logs out when leaving the workstation.', 'Signe ou clôture les visites le jour même et verrouille ou se déconnecte en quittant le poste.'),
  ],
  echis: [
    P('echis-p1', 'Searches the village list, obtains consent and registers households and members correctly (3 households verified).', 'Cherche dans la liste du village, obtient le consentement et enregistre correctement les ménages et leurs membres (3 ménages vérifiés).'),
    P('echis-p2', 'Asks every danger-sign question and records the caregiver\'s answers exactly (observed visit).', 'Pose chaque question sur les signes de danger et enregistre exactement les réponses (visite observée).'),
    P('echis-p3', 'Refers urgently whenever the app shows a danger sign and gives a referral note.', 'Réfère d’urgence chaque fois que l’application montre un signe de danger et remet une fiche de référence.'),
    P('echis-p4', 'Completes follow-up tasks on time (task list reviewed with the supervisor).', 'Réalise les tâches de suivi à temps (liste revue avec le superviseur).'),
    P('echis-p5', 'Syncs at least daily and solves or reports sync problems the same day.', 'Synchronise au moins une fois par jour et résout ou signale les problèmes de synchronisation le jour même.'),
    P('echis-p6', 'Keeps the phone charged, locked and for work use only; never shares the PIN.', 'Garde le téléphone chargé, verrouillé et réservé au travail ; ne partage jamais le code.'),
  ],
  opensrp: [
    P('opensrp-p1', 'Syncs at the start and end of each working day.', 'Synchronise au début et à la fin de chaque journée de travail.'),
    P('opensrp-p2', 'Searches the register before adding a client and works from the due list.', 'Cherche dans le registre avant d’ajouter un client et travaille à partir de la liste des échéances.'),
    P('opensrp-p3', 'Records only services actually given, with the reason for any service not given.', 'N’enregistre que les services réellement fournis, avec la raison de tout service non fourni.'),
    P('opensrp-p4', 'Tells the caregiver the next visit date shown by the app.', 'Indique à l’accompagnant la date de la prochaine visite affichée par l’application.'),
    P('opensrp-p5', 'Confirms that nothing is waiting to upload before leaving the session.', 'Vérifie que rien n’attend d’être envoyé avant de quitter la séance.'),
  ],
};

// Critical day-one tasks per tool (frontline roles). Advanced configuration and administration tasks (d5–d6, e4–e5,
// c5, o3–o5) are for data managers and implementers and are covered by modules and labs, not by this map.
const R = (id, tool, en, fr, modules, videos, sims, practical) => ({ id, tool, task: t(en, fr), modules, videos, sims, practical });
export const READINESS = [
  R('lit-1', 'literacy', 'Prepare the work device each day (data, date and time, battery, storage).', 'Préparer chaque jour l’appareil de travail (données, date et heure, batterie, stockage).', ['g1'], ['v-lit-phone'], ['lit-phone'], ['lit-p1']),
  R('lit-2', 'literacy', 'Free up storage and fix problems without deleting unsynced health data.', 'Libérer du stockage et régler les problèmes sans effacer de données de santé non synchronisées.', ['g1', 'g5'], ['v-lit-phone', 'x-offline'], ['lit-phone'], ['lit-p4', 'lit-p5']),
  R('lit-3', 'literacy', 'Recognise phishing and social-engineering requests and report them.', 'Reconnaître l’hameçonnage et les demandes d’ingénierie sociale et les signaler.', ['g4'], ['v-lit-phish'], ['lit-phish'], ['lit-p3']),
  R('lit-4', 'literacy', 'Protect accounts and patient data: own account, strong passphrase, locked screen.', 'Protéger les comptes et les données des patients : compte personnel, phrase de passe robuste, écran verrouillé.', ['g4'], ['x-privacy', 'v-lit-phish'], ['lit-phish'], ['lit-p2']),
  R('dhis2-1', 'dhis2', 'Open the right form: organisation unit, data set and period.', 'Ouvrir le bon formulaire : unité d’organisation, ensemble de données et période.', ['d1', 'd2'], ['x-dataflow', 'v-d-entry'], ['d-entry'], ['dhis2-p1']),
  R('dhis2-2', 'dhis2', 'Enter aggregate values accurately from the register.', 'Saisir les valeurs agrégées avec exactitude à partir du registre.', ['d2'], ['v-d-entry'], ['d-entry'], ['dhis2-p2']),
  R('dhis2-3', 'dhis2', 'Run validation, fix violations from the source and complete on time.', 'Lancer la validation, corriger les violations à partir de la source et compléter à temps.', ['d2'], ['v-d-entry'], ['d-entry'], ['dhis2-p3']),
  R('dhis2-4', 'dhis2', 'Search before enrolling a person in a tracker program; enrol and record an event.', 'Rechercher avant d’inscrire une personne dans un programme tracker ; inscrire et enregistrer un événement.', ['d4'], ['x-tracker', 'v-d-tracker'], ['d-tracker'], ['dhis2-p4']),
  R('dhis2-5', 'dhis2', 'Act on program rule warnings and record the action.', 'Réagir aux alertes des règles de programme et enregistrer l’action.', ['d4'], ['v-d-tracker'], ['d-tracker'], ['dhis2-p5']),
  R('dhis2-6', 'dhis2', 'Work offline in Android Capture, sync, and fix sync errors without losing data.', 'Travailler hors ligne avec Android Capture, synchroniser et corriger les erreurs sans perdre de données.', ['d4', 'c3'], ['x-offline', 'v-d-android'], ['d-android'], ['dhis2-p6']),
  R('dhis2-7', 'dhis2', 'Read a dashboard (lowest, highest, trend, completeness) and propose an action.', 'Lire un tableau de bord (minimum, maximum, tendance, complétude) et proposer une action.', ['d3'], ['v-d-dash'], ['d-dash'], ['dhis2-p7']),
  R('emr-1', 'emr', 'Search for the patient before registering and recognise a match despite spelling differences.', 'Rechercher le patient avant de l’enregistrer et reconnaître une correspondance malgré l’orthographe.', ['e2'], ['x-emr', 'v-e-reg'], ['e-reg'], ['emr-p1']),
  R('emr-2', 'emr', 'Register a new patient with all mandatory identifiers and route the visit.', 'Enregistrer un nouveau patient avec tous les identifiants obligatoires et orienter la visite.', ['e2'], ['v-e-reg'], ['e-reg'], ['emr-p2']),
  R('emr-3', 'emr', 'Record vital signs with correct units.', 'Enregistrer les signes vitaux avec les bonnes unités.', ['e3'], ['v-e-consult'], ['e-consult'], ['emr-p3']),
  R('emr-4', 'emr', 'Order a lab test and read the result in the record.', 'Demander un examen de laboratoire et lire le résultat dans le dossier.', ['e3'], ['v-e-consult'], ['e-consult'], ['emr-p4']),
  R('emr-5', 'emr', 'Record specific coded diagnoses.', 'Enregistrer des diagnostics codés précis.', ['e3'], ['v-e-consult'], ['e-consult'], ['emr-p5']),
  R('emr-6', 'emr', 'Prescribe safely and respond correctly to allergy alerts.', 'Prescrire en sécurité et réagir correctement aux alertes d’allergie.', ['e3'], ['v-e-consult'], ['e-consult'], ['emr-p6']),
  R('emr-7', 'emr', 'Sign and close the visit the same day; protect the record.', 'Signer et clôturer la visite le jour même ; protéger le dossier.', ['e1', 'e3'], ['x-emr', 'v-e-consult'], ['e-consult'], ['emr-p7']),
  R('echis-1', 'echis', 'Register a household with consent, location and members (search first).', 'Enregistrer un ménage avec consentement, localisation et membres (rechercher d’abord).', ['c2'], ['x-echis', 'v-c-household'], ['c-household'], ['echis-p1']),
  R('echis-2', 'echis', 'Assess a sick child, recording danger signs exactly as reported.', 'Évaluer un enfant malade en enregistrant les signes de danger exactement comme rapportés.', ['c2'], ['v-c-sickchild'], ['c-sickchild'], ['echis-p2']),
  R('echis-3', 'echis', 'Refer urgently when the app shows a danger sign.', 'Référer d’urgence quand l’application montre un signe de danger.', ['c2'], ['x-echis', 'v-c-sickchild'], ['c-sickchild'], ['echis-p3']),
  R('echis-4', 'echis', 'Use the task list: follow-ups are planned and completed on time.', 'Utiliser la liste des tâches : les suivis sont planifiés et réalisés à temps.', ['c2'], ['v-c-sickchild', 'v-c-household'], ['c-sickchild', 'c-household'], ['echis-p4']),
  R('echis-5', 'echis', 'Sync daily and keep the device ready and secure.', 'Synchroniser chaque jour et garder l’appareil prêt et sécurisé.', ['c3', 'g1'], ['x-offline', 'v-lit-phone'], ['c-household', 'lit-phone'], ['echis-p5', 'echis-p6']),
  R('opensrp-1', 'opensrp', 'Sync at the start of the day so registers and due lists are current.', 'Synchroniser en début de journée pour que registres et échéances soient à jour.', ['o2'], ['x-opensrp', 'v-o-visit'], ['o-visit'], ['opensrp-p1']),
  R('opensrp-2', 'opensrp', 'Find the client from the register using the due list and search.', 'Trouver le client dans le registre avec la liste des échéances et la recherche.', ['o2'], ['v-o-visit'], ['o-visit'], ['opensrp-p2']),
  R('opensrp-3', 'opensrp', 'Record services given truthfully, with reasons for services not given.', 'Enregistrer fidèlement les services fournis, avec les raisons des services non fournis.', ['o2'], ['v-o-visit'], ['o-visit'], ['opensrp-p3', 'opensrp-p4']),
  R('opensrp-4', 'opensrp', 'Upload the day\'s work and confirm nothing is waiting.', 'Envoyer le travail de la journée et vérifier que rien n’attend.', ['o2', 'o1'], ['x-opensrp', 'v-o-visit'], ['o-visit'], ['opensrp-p5']),
];
