# RecettesApp - Design Document

## Vue d'ensemble
Une application mobile de recettes utilisant l'API TheMealDB. L'application permet aux utilisateurs de découvrir des recettes par catégories, de rechercher des plats spécifiques et de consulter les détails des recettes.

## Orientation et Considérations
- **Orientation**: Portrait (9:16)
- **Interaction**: Optimisée pour une utilisation d'une main
- **Style**: Moderne et épuré, inspiré des standards iOS (HIG)

---

## Liste des écrans

### 1. **Home Screen (Accueil)**
Écran principal avec accès aux catégories de recettes et recherche rapide.

**Contenu principal:**
- Titre "Recettes" en haut
- Barre de recherche pour trouver des recettes par nom
- Grille de catégories (2 colonnes) avec images et noms
- Scroll vertical pour explorer toutes les catégories

**Fonctionnalités:**
- Afficher les 10-15 catégories principales
- Chaque catégorie est un bouton cliquable
- Recherche en temps réel

### 2. **Search Results Screen (Résultats de recherche)**
Affiche les résultats de la recherche par nom de recette.

**Contenu principal:**
- Barre de recherche en haut (avec bouton retour)
- Liste verticale des recettes trouvées
- Chaque élément affiche: image, nom, catégorie

**Fonctionnalités:**
- Recherche en temps réel
- Affichage du nombre de résultats
- Message "Aucun résultat" si nécessaire

### 3. **Category Meals Screen (Recettes par catégorie)**
Affiche toutes les recettes d'une catégorie sélectionnée.

**Contenu principal:**
- En-tête avec nom de la catégorie et image
- Grille de recettes (2 colonnes)
- Chaque carte affiche: image, nom de la recette

**Fonctionnalités:**
- Scroll vertical pour explorer
- Bouton retour vers l'accueil
- Chaque recette est cliquable

### 4. **Meal Detail Screen (Détails de la recette)**
Affiche les informations complètes d'une recette.

**Contenu principal:**
- Grande image de la recette en haut
- Nom de la recette
- Catégorie et région d'origine
- **Ingrédients**: Liste avec quantités
- **Instructions**: Étapes de préparation
- Bouton "Partager" ou "Ajouter aux favoris" (optionnel)

**Fonctionnalités:**
- Scroll vertical pour voir tous les détails
- Bouton retour vers l'écran précédent
- Affichage complet des instructions

---

## Flux utilisateur principal

### Flux 1: Parcourir par catégorie
1. Utilisateur arrive sur l'écran d'accueil
2. Voit la grille de catégories
3. Tape sur une catégorie → va à "Category Meals Screen"
4. Voit les recettes de cette catégorie
5. Tape sur une recette → va à "Meal Detail Screen"
6. Consulte les détails, ingrédients et instructions

### Flux 2: Rechercher une recette
1. Utilisateur arrive sur l'écran d'accueil
2. Tape sur la barre de recherche
3. Tape le nom d'une recette → va à "Search Results Screen"
4. Voit les résultats correspondants
5. Tape sur une recette → va à "Meal Detail Screen"
6. Consulte les détails

### Flux 3: Retour
- À tout moment, l'utilisateur peut revenir à l'écran précédent via le bouton retour

---

## Choix de couleurs

| Élément | Couleur | Utilisation |
|---------|---------|-------------|
| **Primaire** | #FF6B35 | Boutons, accents, catégories actives |
| **Secondaire** | #F7931E | Hover states, highlights |
| **Arrière-plan** | #FFFFFF (light) / #1A1A1A (dark) | Fond des écrans |
| **Surface** | #F5F5F5 (light) / #2D2D2D (dark) | Cartes, conteneurs |
| **Texte primaire** | #1A1A1A (light) / #FFFFFF (dark) | Titres, texte principal |
| **Texte secondaire** | #666666 (light) / #AAAAAA (dark) | Sous-titres, descriptions |
| **Bordure** | #E0E0E0 (light) / #404040 (dark) | Séparateurs, bordures |

---

## Typographie

- **Titres (écrans)**: 28px, Bold
- **Titres (cartes)**: 16px, Semibold
- **Texte corps**: 14px, Regular
- **Texte petit**: 12px, Regular

---

## Composants réutilisables

1. **CategoryCard**: Affiche une catégorie avec image et nom
2. **MealCard**: Affiche une recette avec image et nom
3. **SearchBar**: Barre de recherche avec icône
4. **Header**: En-tête avec titre et bouton retour
5. **IngredientItem**: Affiche un ingrédient avec quantité
6. **InstructionStep**: Affiche une étape de préparation

---

## Considérations techniques

- Utiliser `FlatList` pour les listes longues (performance)
- Implémenter le cache des images
- Gestion d'état avec React Context ou Zustand
- Appels API via axios ou fetch
- Pas d'authentification requise (API publique)
