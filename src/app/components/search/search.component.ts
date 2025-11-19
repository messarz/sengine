import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-engine',
  standalone: true,
  imports: [FormsModule],
  template: `
    <main class="p-6 max-w-lg mx-auto min-h-screen text-[#444444]">
      <input
        type="text"
        placeholder="Search Error"
        [(ngModel)]="searchTerm"
        (ngModelChange)="search()"
        class="border rounded-full p-3 w-full mb-4 [outline:1px_solid_#edd712]"
      />

      @if (results.length > 0) {
        @for (result of results; track result.team) {
          <div class="mb-2 p-4 border rounded shadow">
            <div class="font-bold">{{ result.team }}</div>
            <div class="text-sm text-gray-600 mb-1">Match: {{ result.percentage }}%</div>
            <div class="w-full bg-gray-200 rounded h-2">
              <div
                class="bg-yellow-400 h-2 rounded"
                [style.width.%]="result.percentage"
              ></div>
            </div>
          </div>
        }
      } @else if (searchTerm) {
        <div class="text-slate-500">
          No matching teams found.
        </div>
      }
    </main>
  `,
  styles: []
})
export class SearchEngineComponent {
  readonly searchTerm = <string>('');
  results: { team: string; percentage: number }[] = [];

  private teams = [
    { team: 'R&D Business Systems', keywords: ['workspace', 'workspaces', 'corrupt database corrupt','wsp'] },
    { team: 'Saas Transitions Team', keywords: ['server', 'database', 'fastline', 'mainline'] },
    { team: 'Security & Privacy', keywords: ['stolen laptop stolen', 'okta'] },
    { team: 'Enterprise Content Mgnt', keywords: ['payment', 'outlook', 'microsoft account'] }
  ];

  search() {
    const term = this.searchTerm.trim().toLowerCase();

    if (!term) {
      this.results = [];
      return;
    }

    this.results = this.teams
      .map(team => {
        // Check if any keyword partially matches the search term
        const matches = team.keywords.filter(keyword =>
          keyword.toLowerCase().includes(term) || term.includes(keyword.toLowerCase())
        );
        // Calculate percentage based on match quality
        let percentage = 0;
        if (matches.length > 0) {
          percentage = matches.some(k => k.toLowerCase() === term) ? 100 : 80; // Increased partial match to 80% for better visibility
        }

        return { team: team.team, percentage };
      })
      .filter(result => result.percentage > 0)
      .sort((a, b) => b.percentage - a.percentage);
  }
}
