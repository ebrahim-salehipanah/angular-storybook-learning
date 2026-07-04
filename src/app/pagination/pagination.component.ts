import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';

import { FormsModule } from '@angular/forms';

export interface PaginationConfig {
  totalItems: number;
  currentPage: number;
  itemsPerPage: number;
  maxSize?: number;
  showFirstLast?: boolean;
  showPrevNext?: boolean;
  showPageNumbers?: boolean;
  showPageSizeSelector?: boolean;
  pageSizeOptions?: number[];
}

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [FormsModule],
  template: `
    @if (totalPages > 0) {
      <div class="pagination-container">
        @if (config.showPageSizeSelector) {
          <div class="page-size-selector">
            <label for="pageSize">Items per page:</label>
            <select
              id="pageSize"
              [(ngModel)]="config.itemsPerPage"
              (change)="onPageSizeChange()"
              class="page-size-select"
              >
              @for (size of config.pageSizeOptions; track size) {
                <option [value]="size">
                  {{ size }}
                </option>
              }
            </select>
          </div>
        }
        <!-- Pagination Controls -->
        <div class="pagination-controls">
          <!-- First Page -->
          @if (config.showFirstLast) {
            <button
              (click)="goToPage(1)"
              [disabled]="currentPage === 1"
              class="pagination-btn first-btn"
              aria-label="First page"
              >
              ««
            </button>
          }
          <!-- Previous Page -->
          @if (config.showPrevNext) {
            <button
              (click)="previousPage()"
              [disabled]="currentPage === 1"
              class="pagination-btn prev-btn"
              aria-label="Previous page"
              >
              «
            </button>
          }
          <!-- Page Numbers -->
          @if (config.showPageNumbers) {
            @for (page of pageNumbers; track page) {
              <button
                (click)="goToPage(page)"
                [class.active]="page === currentPage"
                class="pagination-btn page-btn"
                >
                {{ page }}
              </button>
            }
          }
          <!-- Next Page -->
          @if (config.showPrevNext) {
            <button
              (click)="nextPage()"
              [disabled]="currentPage === totalPages"
              class="pagination-btn next-btn"
              aria-label="Next page"
              >
              »
            </button>
          }
          <!-- Last Page -->
          @if (config.showFirstLast) {
            <button
              (click)="goToPage(totalPages)"
              [disabled]="currentPage === totalPages"
              class="pagination-btn last-btn"
              aria-label="Last page"
              >
              »»
            </button>
          }
        </div>
        <!-- Info Display -->
        <div class="pagination-info">
          <span>
            Showing {{ startItem }} - {{ endItem }} of {{ config.totalItems }} items
          </span>
        </div>
      </div>
    }
    @if (config.totalItems === 0) {
      <div class="no-items-message">
        No items to display
      </div>
    }
    `,
  styles: [`
    .pagination-container {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      padding: 1rem 0;
      gap: 1rem;
    }

    .page-size-selector {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .page-size-selector label {
      font-size: 0.9rem;
      color: #555;
      font-weight: 500;
    }

    .page-size-select {
      padding: 0.4rem 0.8rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      background-color: white;
      font-size: 0.9rem;
      cursor: pointer;
      transition: border-color 0.2s;
    }

    .page-size-select:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.25);
    }

    .pagination-controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.25rem;
    }

    .pagination-btn {
      padding: 0.4rem 0.8rem;
      border: 1px solid #ddd;
      background-color: white;
      color: #333;
      cursor: pointer;
      border-radius: 4px;
      font-size: 0.9rem;
      transition: all 0.2s ease;
      min-width: 36px;
      text-align: center;
    }

    .pagination-btn:hover:not(:disabled):not(.active) {
      background-color: #e9ecef;
      border-color: #dee2e6;
    }

    .pagination-btn:focus {
      outline: none;
      box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.25);
    }

    .pagination-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      background-color: #f8f9fa;
    }

    .pagination-btn.active {
      background-color: #007bff;
      color: white;
      border-color: #007bff;
      font-weight: 600;
    }

    .first-btn, .last-btn {
      font-weight: bold;
    }

    .pagination-info {
      font-size: 0.9rem;
      color: #555;
    }

    .no-items-message {
      padding: 1rem;
      text-align: center;
      color: #999;
      font-style: italic;
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .pagination-container {
        flex-direction: column;
        align-items: stretch;
        gap: 0.75rem;
      }

      .page-size-selector {
        justify-content: center;
      }

      .pagination-controls {
        justify-content: center;
      }

      .pagination-info {
        text-align: center;
      }

      .pagination-btn {
        padding: 0.3rem 0.6rem;
        font-size: 0.8rem;
        min-width: 30px;
      }
    }

    @media (max-width: 480px) {
      .pagination-controls {
        gap: 0.15rem;
      }

      .pagination-btn {
        padding: 0.2rem 0.4rem;
        font-size: 0.75rem;
        min-width: 26px;
      }

      .page-size-selector label {
        font-size: 0.8rem;
      }

      .page-size-select {
        padding: 0.3rem 0.6rem;
        font-size: 0.8rem;
      }
    }
  `]
})
export class PaginationComponent implements OnChanges {
  @Input() config: PaginationConfig = {
    totalItems: 0,
    currentPage: 1,
    itemsPerPage: 10,
    maxSize: 5,
    showFirstLast: true,
    showPrevNext: true,
    showPageNumbers: true,
    showPageSizeSelector: true,
    pageSizeOptions: [5, 10, 20, 50, 100]
  };

  @Output() pageChange = new EventEmitter<{ page: number; itemsPerPage: number }>();
  @Output() pageSizeChange = new EventEmitter<number>();

  currentPage = 1;
  totalPages = 0;
  pageNumbers: number[] = [];
  startItem = 0;
  endItem = 0;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['config']) {
      this.initializePagination();
    }
  }

  private initializePagination(): void {
    if (!this.config) return;

    this.currentPage = this.config.currentPage || 1;
    this.totalPages = Math.ceil(this.config.totalItems / this.config.itemsPerPage);

    // Ensure current page doesn't exceed total pages
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages;
    }

    this.updatePageNumbers();
    this.calculateItemRange();
  }

  private updatePageNumbers(): void {
    if (!this.config.showPageNumbers) {
      this.pageNumbers = [];
      return;
    }

    const maxSize = this.config.maxSize || 5;
    const totalPages = this.totalPages;
    const currentPage = this.currentPage;

    let startPage: number, endPage: number;

    if (totalPages <= maxSize) {
      // Less than or equal to max pages to show
      startPage = 1;
      endPage = totalPages;
    } else {
      // More than max pages to show
      const maxPagesBeforeCurrent = Math.floor(maxSize / 2);
      const maxPagesAfterCurrent = Math.ceil(maxSize / 2) - 1;

      if (currentPage <= maxPagesBeforeCurrent) {
        startPage = 1;
        endPage = maxSize;
      } else if (currentPage + maxPagesAfterCurrent >= totalPages) {
        startPage = totalPages - maxSize + 1;
        endPage = totalPages;
      } else {
        startPage = currentPage - maxPagesBeforeCurrent;
        endPage = currentPage + maxPagesAfterCurrent;
      }
    }

    this.pageNumbers = Array.from(
      { length: endPage - startPage + 1 },
      (_, i) => startPage + i
    );
  }

  private calculateItemRange(): void {
    if (this.config.totalItems === 0) {
      this.startItem = 0;
      this.endItem = 0;
      return;
    }

    const start = (this.currentPage - 1) * this.config.itemsPerPage + 1;
    const end = Math.min(
      this.currentPage * this.config.itemsPerPage,
      this.config.totalItems
    );

    this.startItem = start;
    this.endItem = end;
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages || page === this.currentPage) {
      return;
    }

    this.currentPage = page;
    this.updatePageNumbers();
    this.calculateItemRange();

    this.emitPageChange();
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.goToPage(this.currentPage - 1);
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.goToPage(this.currentPage + 1);
    }
  }

  onPageSizeChange(): void {
    this.currentPage = 1; // Reset to first page when changing items per page
    this.totalPages = Math.ceil(this.config.totalItems / this.config.itemsPerPage);
    this.updatePageNumbers();
    this.calculateItemRange();

    this.pageSizeChange.emit(this.config.itemsPerPage);
    this.emitPageChange();
  }

  private emitPageChange(): void {
    this.pageChange.emit({
      page: this.currentPage,
      itemsPerPage: this.config.itemsPerPage
    });
  }
}