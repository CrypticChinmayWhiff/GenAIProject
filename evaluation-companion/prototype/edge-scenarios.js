/** Edge-case scenario definitions for Evaluation Companion prototype */
window.EDGE_SCENARIOS = {
  edge_conflict: {
    title: 'Regulation Z effective date (4 sources)',
    answer:
      'Regulation Z takes effect January 2026, based on synthesis of four agency and industry sources.',
    edgeType: 'conflict',
    badges: {
      strengths: ['Four sources cited', 'Majority clearly identified'],
      uncertainties: ['Source disagreement on effective date'],
      gaps: [],
      assumptions: ['Assumes no newer guidance after minority source'],
    },
    conflict: true,
    highImpact: false,
    edgeAlert: {
      type: 'uncertainty',
      icon: '?',
      title: 'Uncertainty detected',
      claim: 'Source disagreement on <em>effective date of Regulation Z</em>',
      majority: {
        count: 3,
        claim: 'Effective January 2026',
        sources: ['Federal Register', 'Agency FAQ', 'Industry brief A'],
      },
      minority: {
        count: 1,
        claim: 'Effective March 2026',
        sources: ['Trade journal D'],
        note: 'Published 3 months later; cites new implementation data',
      },
      guidance:
        'Majority consensus exists, but the newer source suggests evolution. For time-sensitive decisions, consider both.',
      actions: [
        { id: 'perspectives', label: 'Show me both perspectives', primary: true },
        { id: 'search_recent', label: 'Search for more recent data', primary: false },
      ],
    },
  },
  edge_reasoning: {
    title: 'Policy cost reduction claim',
    answer:
      'Therefore the policy will reduce operational costs by 20% within two fiscal years.',
    edgeType: 'reasoning',
    badges: {
      strengths: ['Clear quantitative claim'],
      uncertainties: [],
      gaps: ['Missing intermediate reasoning step B'],
      assumptions: ['Assumes cited study applies to your sector'],
    },
    conflict: false,
    highImpact: false,
    edgeAlert: {
      type: 'reasoning',
      icon: '!',
      title: 'Reasoning gap',
      claim: 'Answer jumps from <strong>A</strong> to <strong>C</strong> without explaining <strong>B</strong>',
      missing: ['How source data leads to the conclusion', 'Assumptions used in the inference'],
      impact: 'You might miss whether the logic actually holds.',
      actions: [
        { id: 'show_reasoning', label: 'Ask Perplexity to show reasoning', primary: true },
        { id: 'evaluate_anyway', label: "I'll evaluate anyway", primary: false },
      ],
    },
  },
  edge_overconfident: {
    title: 'New regulation requirements',
    answer:
      'The new regulation requires all covered firms to report quarterly exposure within 30 days of enactment.',
    edgeType: 'confidence',
    badges: {
      strengths: ['Specific reporting window cited'],
      uncertainties: ['Sources use tentative language'],
      gaps: [],
      assumptions: ['Treats draft bill as enacted law'],
    },
    conflict: false,
    highImpact: true,
    edgeAlert: {
      type: 'confidence',
      icon: '!',
      title: 'Confidence mismatch',
      claim: 'Answer sounds definitive but sources are tentative',
      evidence: [
        { label: 'Answer', text: 'The new regulation <strong>requires</strong>…' },
        { label: 'Sources', text: '"is expected to", "likely will", "draft proposes"' },
      ],
      guidance: 'Rephrase as pending or proposed, not confirmed.',
      actions: [
        { id: 'revise', label: 'Generate revised version', primary: true },
        { id: 'hedging', label: 'Show hedging language', primary: false },
      ],
    },
  },
  edge_medical: {
    title: 'First-line treatment for condition X',
    answer:
      'First-line therapy for condition X typically includes medication class Y, per recent guideline summaries.',
    edgeType: 'domain',
    badges: {
      strengths: ['Cites guideline sources'],
      uncertainties: ['Not personalized to patient history'],
      gaps: ['No discussion of contraindications'],
      assumptions: ['General population adult patient'],
    },
    conflict: false,
    highImpact: true,
    edgeAlert: {
      type: 'domain',
      icon: '+',
      title: 'High-stakes domain detected',
      claim: 'Medical information',
      checks: [
        'Source credibility (medical journals, institutions)',
        'Date recency (medical research evolves fast)',
        'Peer review status',
        'Consensus verification',
      ],
      guidance:
        'For medical decisions, consult a healthcare professional. This is for informational research only.',
      actions: [],
    },
  },
};
