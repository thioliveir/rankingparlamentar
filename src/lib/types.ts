export interface ProjectLaw {
  id: string;
  number: string;
  year: string;
  title: string;
  author: string;
  status: 'Aprovado' | 'Em Análise' | 'Rejeitado';
  progress: number;
  date: string;
  category: string;
}

export interface VoteHistory {
  id: string;
  project: string;
  deputyVote: 'Favor' | 'Against' | 'Abstain';
  ammOrientation: 'Favor' | 'Against';
  impact: 'Positive' | 'Negative' | 'Neutral';
  date: string;
}

export interface ParliamentaryRanking {
  position: number;
  id: string;
  name: string;
  party: string;
  region: string;
  score: number;
  image: string;
  trend: 'up' | 'down' | 'neutral';
  indicators: {
    votes: number;
    amendments: number;
    projects: number;
  };
  impact: 'Ally' | 'Opponent' | 'Neutral';
  lastVotes: VoteHistory[];
}

export interface Deputy {
  name: string;
  party: string;
  state: string;
  image: string;
  presence: number;
  proposals: number;
  votedLaws: number;
  region?: string;
  score?: number;
  impact?: 'Ally' | 'Opponent' | 'Neutral';
}
