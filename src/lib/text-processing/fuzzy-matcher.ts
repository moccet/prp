/**
 * Advanced text processing service for handling typos, misspellings, and synonyms
 */

export class FuzzyMatcher {
  /**
   * Calculate Levenshtein distance between two strings
   * This measures the minimum number of single-character edits needed
   */
  static levenshteinDistance(str1: string, str2: string): number {
    const len1 = str1.length;
    const len2 = str2.length;
    const matrix: number[][] = [];

    // Initialize matrix
    for (let i = 0; i <= len1; i++) {
      matrix[i] = [i];
    }
    for (let j = 0; j <= len2; j++) {
      matrix[0][j] = j;
    }

    // Calculate distances
    for (let i = 1; i <= len1; i++) {
      for (let j = 1; j <= len2; j++) {
        const cost = str1[i - 1] === str2[j - 1] ? 0 : 1;
        matrix[i][j] = Math.min(
          matrix[i - 1][j] + 1,     // deletion
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j - 1] + cost // substitution
        );
      }
    }

    return matrix[len1][len2];
  }

  /**
   * Calculate similarity score between two strings (0-1)
   */
  static similarity(str1: string, str2: string): number {
    const distance = this.levenshteinDistance(str1.toLowerCase(), str2.toLowerCase());
    const maxLength = Math.max(str1.length, str2.length);
    return maxLength === 0 ? 1 : 1 - distance / maxLength;
  }

  /**
   * Find best match from a list of candidates
   */
  static findBestMatch(
    input: string, 
    candidates: string[], 
    threshold: number = 0.7
  ): { match: string | null; score: number } {
    let bestMatch: string | null = null;
    let bestScore = 0;

    for (const candidate of candidates) {
      const score = this.similarity(input, candidate);
      if (score > bestScore && score >= threshold) {
        bestScore = score;
        bestMatch = candidate;
      }
    }

    return { match: bestMatch, score: bestScore };
  }

  /**
   * Soundex algorithm for phonetic matching
   * Helps match words that sound similar but are spelled differently
   */
  static soundex(str: string): string {
    const cleaned = str.toUpperCase().replace(/[^A-Z]/g, '');
    if (!cleaned) return '0000';

    const soundexMap: { [key: string]: string } = {
      B: '1', F: '1', P: '1', V: '1',
      C: '2', G: '2', J: '2', K: '2', Q: '2', S: '2', X: '2', Z: '2',
      D: '3', T: '3',
      L: '4',
      M: '5', N: '5',
      R: '6'
    };

    let code = cleaned[0];
    let previousCode = soundexMap[cleaned[0]] || '0';

    for (let i = 1; i < cleaned.length && code.length < 4; i++) {
      const currentCode = soundexMap[cleaned[i]] || '0';
      if (currentCode !== '0' && currentCode !== previousCode) {
        code += currentCode;
      }
      if (currentCode !== '0') {
        previousCode = currentCode;
      }
    }

    return code.padEnd(4, '0');
  }

  /**
   * Check if two words sound similar
   */
  static soundsSimilar(word1: string, word2: string): boolean {
    return this.soundex(word1) === this.soundex(word2);
  }

  /**
   * Extract n-grams from a string (for partial matching)
   */
  static getNGrams(str: string, n: number = 3): Set<string> {
    const normalized = str.toLowerCase();
    const ngrams = new Set<string>();
    
    for (let i = 0; i <= normalized.length - n; i++) {
      ngrams.add(normalized.slice(i, i + n));
    }
    
    return ngrams;
  }

  /**
   * Calculate n-gram similarity (Jaccard similarity)
   */
  static ngramSimilarity(str1: string, str2: string, n: number = 3): number {
    const ngrams1 = this.getNGrams(str1, n);
    const ngrams2 = this.getNGrams(str2, n);
    
    if (ngrams1.size === 0 && ngrams2.size === 0) return 1;
    if (ngrams1.size === 0 || ngrams2.size === 0) return 0;
    
    const intersection = new Set([...ngrams1].filter(x => ngrams2.has(x)));
    const union = new Set([...ngrams1, ...ngrams2]);
    
    return intersection.size / union.size;
  }

  /**
   * Combined fuzzy matching score using multiple algorithms
   */
  static fuzzyMatch(input: string, target: string): number {
    // Exact match
    if (input.toLowerCase() === target.toLowerCase()) return 1;

    // Calculate different similarity scores
    const levenshteinScore = this.similarity(input, target);
    const ngramScore = this.ngramSimilarity(input, target);
    const soundsLike = this.soundsSimilar(input, target) ? 0.7 : 0;

    // Weighted average
    return (levenshteinScore * 0.5) + (ngramScore * 0.3) + (soundsLike * 0.2);
  }

  /**
   * Find all matches above threshold
   */
  static findAllMatches(
    input: string,
    candidates: string[],
    threshold: number = 0.6
  ): Array<{ match: string; score: number }> {
    const matches = candidates
      .map(candidate => ({
        match: candidate,
        score: this.fuzzyMatch(input, candidate)
      }))
      .filter(result => result.score >= threshold)
      .sort((a, b) => b.score - a.score);

    return matches;
  }
}