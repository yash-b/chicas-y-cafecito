'use client'

import { useRef } from 'react'
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi'

type Book = {
  id: number
  title: string
  author: string
  tone: string
}

type BookShelfProps = {
  books: Book[]
}

export default function BookShelf({ books }: BookShelfProps) {
  const shelfRef = useRef<HTMLDivElement>(null)

  const scrollShelf = (direction: 'left' | 'right') => {
    shelfRef.current?.scrollBy({
      left: direction === 'left' ? -260 : 260,
      behavior: 'smooth',
    })
  }

  return (
    <div className="book-shelf-wrap">
      <button
        type="button"
        className="book-shelf-arrow"
        aria-label="Scroll books left"
        onClick={() => scrollShelf('left')}
      >
        <HiArrowLeft />
      </button>

      <div className="book-shelf" ref={shelfRef}>
        {books.map((book) => (
          <article className={`book-cover book-cover-${book.tone}`} key={book.id}>
            <div className="book-cover-spine" />
            <div className="book-cover-content">
              <p>{book.author}</p>
              <h3>{book.title}</h3>
            </div>
          </article>
        ))}
      </div>

      <button
        type="button"
        className="book-shelf-arrow"
        aria-label="Scroll books right"
        onClick={() => scrollShelf('right')}
      >
        <HiArrowRight />
      </button>

      <div className="book-shelf-plank" aria-hidden="true" />
    </div>
  )
}
