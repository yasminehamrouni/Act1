@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>📱 Accessoires Téléphoniques</h1>

    <p><strong>Total articles :</strong> {{ articles.length }}</p>
    <p><strong>Disponibles :</strong> {{ availableCount }}</p>
    <p><strong>Total valeur stock :</strong> {{ totalValue }} €</p>

    <ul>
      <li *ngFor="let article of articles; trackBy: trackById" class="article-item">
        <b>{{ article.name }}</b> - {{ article.price }} €

        <span *ngIf="article.in_stock; else rupture" class="in-stock">
          ✔ Disponible
        </span>

        <ng-template #rupture>
          <span class="out-stock">❌ Rupture</span>
        </ng-template>

        <button (click)="deleteArticle(article.id)" class="btn-delete">
          Supprimer
        </button>
      </li>
    </ul>

    <hr>

    <button (click)="addArticle()" class="btn-add">
      ➕ Ajouter Article Test
    </button>
  `,
  styles: [`
    h1 {
      color: #2c3e50;
      text-align: center;
      font-family: 'Arial', sans-serif;
    }

    p {
      font-size: 16px;
      margin: 5px 0;
    }

    ul {
      list-style: none;
      padding: 0;
      max-width: 600px;
      margin: 20px auto;
    }

    .article-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 15px;
      margin-bottom: 10px;
      border: 1px solid #ddd;
      border-radius: 8px;
      background-color: #f9f9f9;
    }

    .in-stock {
      color: green;
      margin-left: 10px;
      font-weight: bold;
    }

    .out-stock {
      color: red;
      margin-left: 10px;
      font-weight: bold;
    }

    .btn-delete {
      background-color: #e74c3c;
      color: white;
      border: none;
      padding: 5px 10px;
      border-radius: 5px;
      cursor: pointer;
    }

    .btn-delete:hover {
      background-color: #c0392b;
    }

    .btn-add {
      display: block;
      margin: 20px auto;
      padding: 10px 20px;
      font-size: 16px;
      background-color: #3498db;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
    }

    .btn-add:hover {
      background-color: #2980b9;
    }
  `]
})
export class App implements OnInit {
  // ton code TypeScript reste identique
}