import type { Metadata } from 'next'

import { pageMetadata } from '@/lib/content'
import { BooksPage } from './BooksPage'

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata('books')
}

export default BooksPage
