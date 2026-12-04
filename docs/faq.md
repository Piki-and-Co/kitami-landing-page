# FAQ — ajouter ou modifier une question

Toutes les questions vivent dans `src/content/faq/`, un dossier par thème. Une question = un
fichier Markdown. La même source produit :

- la page `/faq/` : tous les thèmes, dans l'ordre de `src/lib/faq.ts` (`faqThemes`) ;
- la FAQ de la page d'accueil : les questions qui ont un champ `landing` ;
- les données structurées `FAQPage` pour les moteurs de recherche et assistants IA.

Les trois ne peuvent donc pas diverger.

| Dossier | Thème (titre affiché, `src/lib/faq.ts`) |
|---------|------------------------------------------|
| `le-jeu/` | Le jeu |
| `campagne/` | Campagne, bêta-test et achat |
| `ecrans/` | Écrans et jeux vidéo |
| `cps/` | Les compétences psychosociales |
| `recherche/` | Méthode, recherche et Observatoire |
| `piki-and-co/` | Piki & Co |

## Ajouter une question

Créer par exemple `src/content/faq/le-jeu/10-ma-question.md` :

```markdown
---
question: "La question telle qu'affichée sur la page ?"
variant: "Une formulation alternative pour le SEO/GEO ?"
landing: 9
---

La réponse, en Markdown : **gras**, listes, [liens](/inscription/)…
```

| Champ | Requis | Rôle |
|-------|--------|------|
| `question` | oui | Texte affiché sur la page |
| `variant` | non | Formulation alternative, lue uniquement par les moteurs et assistants IA (jamais affichée) |
| `landing` | non | Position dans la FAQ de la page d'accueil (1 = première). Sans ce champ : `/faq/` seulement |

- **Ordre dans un thème** : celui des noms de fichiers (`01-…`, `02-…`). Pour déplacer une question, renommer le fichier.
- **Changer de thème** : déplacer le fichier dans l'autre dossier.
- **Supprimer** une question : supprimer son fichier.
- **Point à compléter** : `<mark class="todo">TODO(maintainer) : …</mark>` dans la réponse. Il est
  visible sur la page (encadré jaune) et retiré des données structurées.

## Ajouter un thème

1. Créer le dossier, par exemple `src/content/faq/tarifs/`, et ses fichiers.
2. L'ajouter à `faqThemes` dans `src/lib/faq.ts` (`slug` = nom du dossier = ancre `/faq/#tarifs`).
   Une question dans un dossier absent de `faqThemes` fait échouer le build : elle ne serait affichée nulle part.

## Vérifier

```bash
npm run build && npm run preview
```
