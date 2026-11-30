export type Gender = 'male' | 'female'

export interface BoxerRecord {
  name: string
  total: number
  wins: number
  kos: number
  winsByKnockout?: number
  winsBySubmission?: number
  winsByDecision?: number
  losses: number
  lossesByKnockout?: number
  lossesBySubmission?: number
  lossesByDecision?: number
  lossesByDisqualification?: number
  draws: number
  noContests?: number
  nationality: string
  wikipediaUrl: string
  lastUpdated: string
  gender?: Gender
  weightClass?: string
  imageUrl?: string
  previousRank?: number
  /** Latest rank movement, retained until the fighter moves again. */
  rankChange?: number
  thirdaryScore?: number
  birthDate?: string
  isSenior?: boolean
}

export interface RankingsData {
  lastUpdated: string
  fighters: BoxerRecord[]
  worst?: BoxerRecord[]
  thirdary?: BoxerRecord[]
  thirdaryWorst?: BoxerRecord[]
  wbaChampions?: WbaChampion[]
}

export interface WbaChampion {
  name: string
  weightClass: string
  status?: string
  lineage: string
  reignStart: string
  reignEnd?: string
  reigning: boolean
  reignDays: number
  reignLabel: string
  defenses: number
  wikipediaUrl: string
}

export interface WikipediaInfobox {
  total: number | null
  wins: number | null
  kos: number | null
  losses: number | null
  draws: number | null
  nationality: string
}

export interface UpcomingFightEntry {
  boxerName: string
  headline: string
  url: string
  source: string
  publishedAt: string
}

export interface UpcomingFightsData {
  lastUpdated: string
  fights: UpcomingFightEntry[]
}
