"use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from "@/components/ui/pagination";

interface PaginationComponentProps {
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function PaginationComponent({
  currentPage,
  onPageChange,
}: PaginationComponentProps) {
  const pageWindow = 2; // show 2 pages before & after current page

  const pagesToShow = [];

  // Add previous 2 pages
  for (let p = currentPage - pageWindow; p < currentPage; p++) {
    if (p > 0) pagesToShow.push(p);
  }

  // Add current page
  pagesToShow.push(currentPage);

  // Add next 2 pages
  for (let p = currentPage + 1; p <= currentPage + pageWindow; p++) {
    pagesToShow.push(p);
  }

  return (
    <Pagination className="mt-4">
      <PaginationContent>
        {/* PREVIOUS */}
        <PaginationItem>
          <PaginationPrevious
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (currentPage > 1) onPageChange(currentPage - 1);
            }}
          />
        </PaginationItem>

        {/* Page numbers */}
        {pagesToShow.map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              href="#"
              isActive={page === currentPage}
              onClick={(e) => {
                e.preventDefault();
                onPageChange(page);
              }}
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}

        {/* After 2 pages → always show ellipsis */}
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>

        {/* NEXT */}
        <PaginationItem>
          <PaginationNext
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onPageChange(currentPage + 1);
            }}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
