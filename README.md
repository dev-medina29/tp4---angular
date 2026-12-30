# Rapport de TP N°4 : Découverte d'Angular 19

**Étudiant :** Medina MBEDI MANGANGA Veniel  
**TP SUR :** Framework Angular  


## 1. Introduction

Ce travail pratique porte sur la découverte du framework Angular 19 à travers la création d'une application web monopage (*Single Page Application*, SPA). Il permet de comprendre l'organisation d'un projet Angular, la création de composants autonomes (*standalone*), la navigation entre vues, l'affichage dynamique des données et l'utilisation de services. La dernière partie de la démonstration présente également la communication avec une API REST Spring Boot.

## 2. Objectifs pédagogiques

- Installer et vérifier les outils nécessaires au développement Angular.
- Créer et exécuter un projet Angular.
- Identifier les fichiers importants et le rôle des composants.
- Mettre en place Bootstrap et une navigation entre pages.
- Afficher une liste de produits avec `@for` et `@if`.
- Gérer une suppression avec un événement `(click)`.
- Séparer les traitements de l'interface grâce à un service.
- Comprendre l'appel d'une API REST avec `HttpClient`, les observables et CORS.


Commandes de vérification :
```bash
ng serve
```
![img.png](img.png)
Explication : l'application est lancée en utilisant la commande "ng serve"
L'application locale est accessible à l'adresse : **http://localhost:4200**.

## 3. Aperçu du site sans utilisation du backend
![img_1.png](img_1.png)

## 6. Composants et liaison des données

Un composant Angular regroupe une classe TypeScript, une vue HTML et éventuellement des styles CSS. Le décorateur `@Component` définit notamment son sélecteur et son modèle de présentation.

Exemple de propriété déclarée dans la classe :

```ts
email: string = 'exemple@email.com';
```

Affichage par interpolation dans le template :

```html
<p>Email : {{ email }}</p>
```

L'interpolation `{{ ... }}` affiche la valeur d'une expression dans la vue.


## 7. Installation et utilisation de Bootstrap

La démonstration utilise Bootstrap pour mettre en forme les boutons et les tableaux.

```bash
npm install bootstrap
npm install bootstrap-icons
```

Exemple d'import dans `src/styles.css` :

```css
@import 'bootstrap/dist/css/bootstrap.min.css';
@import 'bootstrap-icons/font/bootstrap-icons.min.css';
```

**📸 CAPTURE 07 :** Fichier `styles.css` montrant les imports de Bootstrap et Bootstrap Icons.  
![img_17.png](img_17.png)
`![Capture 07 - Bootstrap](captures/07-bootstrap.png)`

## 8. Création des composants Home et Products

Commandes présentées dans la démonstration :

```bash
ng generate component home
ng generate component products
```

Les composants permettent de séparer l'accueil et la gestion des produits.

**📸 CAPTURE 08 :** Dossiers `home` et `products` dans l'arborescence.  
![img_16.png](img_16.png)
`![Capture 08 - Composants](captures/08-composants.png)`

## 9. Mise en place du routage

Le routage permet d'afficher un composant selon l'URL demandée. Exemple de configuration dans `app.routes.ts` :

```ts
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProductsComponent } from './products/products.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'products', component: ProductsComponent },
  { path: '', redirectTo: 'home', pathMatch: 'full' }
];
```

Dans un composant standalone, `RouterLink` et `RouterOutlet` doivent être disponibles dans les imports du composant qui les utilise.

Exemple de template :

```html
<nav class="p-3">
  <a class="btn btn-outline-primary" routerLink="/home">Home</a>
  <a class="btn btn-outline-primary ms-2" routerLink="/products">Products</a>
</nav>
<router-outlet></router-outlet>
```

**📸 CAPTURE 09 :** Code de `app.routes.ts` et configuration du routage.  
![img_15.png](img_15.png)
`![Capture 09 - Routes](captures/09-routes.png)`

**📸 CAPTURE 10 :** Affichage de la page Home après clic sur Home.  ![img_14.png](img_14.png)
`![Capture 10 - Accueil](captures/10-home.png)`

## 10. Affichage dynamique d'une liste de produits

Dans la démonstration, les produits comportent notamment un identifiant, un nom, un prix et un état de sélection. Le tableau est parcouru avec la syntaxe moderne `@for`.

Avec données locales :

```ts
products = [
  { id: 1, name: 'Computer', price: 1300, selected: true },
  { id: 2, name: 'Printer', price: 500, selected: false },
  { id: 3, name: 'Smartphone', price: 900, selected: true }
];
```


`@for` permet de répéter les lignes et `@if` d'afficher conditionnellement une icône.

**📸 CAPTURE 12 :** Code de la liste et de la boucle `@for`.  
![img_13.png](img_13.png)
`![Capture  - Code tableau](captures/12-tableau-code.png)`
`![Capture - Taleau produits](captures/13-tableau-produits.png)`

## 11. Suppression d'un produit

La démonstration ajoute un bouton de suppression qui déclenche une méthode TypeScript et demande une confirmation.

Exemple de bouton à placer dans une cellule de chaque ligne :

```html
<button class="btn btn-outline-danger" (click)="handleDelete(p)">
  <i class="bi bi-trash"></i>
</button>
```

Exemple de méthode pour la **version avec données locales** :

```ts
handleDelete(product: { id: number }): void {
  if (confirm('Voulez-vous supprimer ce produit ?')) {
    this.products = this.products.filter(p => p.id !== product.id);
  }
}
```

**📸 CAPTURE 14 :** Bouton Supprimer visible dans le tableau.  
![img_12.png](img_12.png)
`![Capture 14 - Bouton suppression](captures/14-bouton-suppression.png)`


**📸 CAPTURE 16 :** Tableau après suppression d'un produit.  
![img_11.png](img_11.png)
`![Capture 16 - Suppression réussie](captures/16-apres-suppression.png)`

## 12. Création et injection d'un service Angular

Pour séparer l'affichage de la gestion des données, la vidéo introduit un service de produits.

```bash
ng generate service services/product
```

Le service est marqué avec `@Injectable({ providedIn: 'root' })`. Dans la version locale, il peut exposer des méthodes telles que `getAllProducts()` et `deleteProduct()`. Le composant peut recevoir le service par injection de dépendances :

```ts
constructor(private productService: ProductService) {}
```

L'initialisation des données peut être déclenchée dans `ngOnInit()`. Après une suppression, la liste affichée est actualisée.

**📸 CAPTURE 17 :** Fichier du service avec les méthodes de gestion des produits. 
![img_9.png](img_9.png)
`![Capture 17 - Service](captures/17-service.png)`

**📸 CAPTURE 18 :** Composant utilisant le service et `ngOnInit()`

![img_8.png](img_8.png)
`![Capture 18 - Injection service](captures/18-injection-service.png)`

## 13. Communication avec un backend Spring Boot 

Pour utiliser `HttpClient` dans une application standalone, la configuration Angular peut déclarer `provideHttpClient()` dans `app.config.ts`.

Exemple d'appel HTTP dans un service :

```ts
getAllProducts() {
  return this.http.get<Product[]>(this.apiUrl);
}
```

La réponse est un **Observable**. Le composant s'abonne au résultat :

```ts
this.productService.getAllProducts().subscribe({
  next: data => { this.products = data; },
  error: err => console.error(err)
});
```

`Product` et `apiUrl` doivent être définis dans le projet réel. L'exemple illustre le principe et ne constitue pas un fichier complet prêt à exécuter.

**📸 CAPTURE 19 :** Configuration `provideHttpClient()` et méthode HTTP du service.  
![img_3.png](img_3.png)
`![Capture 19 - HttpClient](captures/19-httpclient.png)`

**📸 CAPTURE 20 :** Réponse JSON de l'API ou documentation Swagger du backend.  
![img_4.png](img_4.png)
![img_5.png](img_5.png)
`Reponse obtenue quand on lance le frontend`


### 13.1. Problème CORS

Une application Angular et un backend exécutés sur des origines différentes peuvent rencontrer un blocage CORS. La configuration doit autoriser explicitement l'origine du frontend,  `http://localhost:4200`, sur le backend.

**📸 CAPTURE 21 :** Configuration CORS dans le backend
![img_6.png](img_6.png)
`![Capture 21 - Configuration CORS](captures/21-cors.png)`

**📸 CAPTURE 22 :** Onglet Réseau/Network du navigateur montrant une requête GET ou DELETE réussie. 

![img_7.png](img_7.png)
`Requete HTTP reussi vers http://localhost:8083/products `


## 14. Aperçu du Site nourri par le backend
![img_2.png](img_2.png)

## 15. Conclusion

Ce TP m'a permis d'étudier les principes fondamentaux d'Angular 19, notamment la structure d'une application SPA, les composants standalone, le data binding, le routage et le rendu conditionnel. La démonstration de la gestion des produits met en évidence l'intérêt de séparer les responsabilités entre composants et services. La partie consacrée à `HttpClient` introduit enfin les échanges asynchrones avec un backend REST et la question des autorisations CORS.

