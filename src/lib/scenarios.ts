export interface ScenarioAssumptions {
  interestedShare: number;
  buyShare: number;
}

export interface Scenario {
  id: 'careful' | 'moderate' | 'optimistic';
  label: string;
  assumptions: ScenarioAssumptions;
}

export const scenarios: Scenario[] = [
  {
    id: 'careful',
    label: 'Осторожный',
    assumptions: { interestedShare: 0.1, buyShare: 0.07 },
  },
  {
    id: 'moderate',
    label: 'Умеренный',
    assumptions: { interestedShare: 0.15, buyShare: 0.1 },
  },
  {
    id: 'optimistic',
    label: 'Оптимистичный',
    assumptions: { interestedShare: 0.2, buyShare: 0.12 },
  },
];

export interface ScenarioResult {
  id: Scenario['id'];
  label: string;
  interested: number;
  buyers: number;
  revenue: number;
  assumptions: ScenarioAssumptions;
}

const fmtInt = (n: number) => n.toLocaleString('ru-RU');

export function calcScenario(
  views: number,
  price: number,
  scenario: Scenario,
): ScenarioResult {
  const { interestedShare, buyShare } = scenario.assumptions;
  const interested = Math.floor(views * interestedShare);
  const buyers = Math.floor(interested * buyShare);
  return {
    id: scenario.id,
    label: scenario.label,
    interested,
    buyers,
    revenue: buyers * price,
    assumptions: scenario.assumptions,
  };
}
