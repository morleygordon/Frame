import { LOADING_QUOTES } from './prompts'

export function getRandomQuote() {
  return LOADING_QUOTES[Math.floor(Math.random() * LOADING_QUOTES.length)]
}
