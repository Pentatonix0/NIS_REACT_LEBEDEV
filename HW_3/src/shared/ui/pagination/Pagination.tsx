import { memo } from 'react';
import { Button } from '@/shared/ui/button';
import './pagination.css';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  prevLabel?: string;
  nextLabel?: string;
}

export const Pagination = memo(
  ({
    currentPage,
    totalPages,
    onPageChange,
    prevLabel = 'Prev',
    nextLabel = 'Next',
  }: PaginationProps): JSX.Element => {
    if (totalPages <= 1) {
      return <></>;
    }

    const canGoBack = currentPage > 1;
    const canGoForward = currentPage < totalPages;

    return (
      <nav className="ui-pagination" aria-label="pagination">
        <Button
          variant="secondary"
          size="sm"
          disabled={!canGoBack}
          onClick={() => onPageChange(currentPage - 1)}
        >
          {prevLabel}
        </Button>
        <span className="ui-pagination__status">
          {currentPage} / {totalPages}
        </span>
        <Button
          variant="secondary"
          size="sm"
          disabled={!canGoForward}
          onClick={() => onPageChange(currentPage + 1)}
        >
          {nextLabel}
        </Button>
      </nav>
    );
  },
);

Pagination.displayName = 'Pagination';
