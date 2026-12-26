const StakeBrowser = require('./browser');
require('dotenv').config();

class StakeClient {
    constructor() {
        this.browser = new StakeBrowser();
    }

    async query(query, variables = {}) {
        try {
            return await this.browser.gql(query, variables);
        } catch (error) {
            console.error('API Request Failed:', error.message);
            return null;
        }
    }

    async getBalance() {
        const query = `
            query GetBalance {
                user {
                    name
                    balances {
                        available {
                            amount
                            currency
                        }
                    }
                }
            }
        `;
        return this.query(query);
    }

    async getLiveCricket() {
        // This is a more complex query based on what we saw in the python bot
        // But for now we'll stick to a basic structure that we know works for listing
        const query = `
            query GetLiveCricket {
                sport(slug: "cricket") {
                    id
                    activeMatches {
                        id
                        slug
                        name
                        competitors { name }
                        markets {
                            id
                            name
                            outcomes {
                                id
                                name
                                odds
                            }
                        }
                    }
                }
            }
        `;
        return this.query(query);
    }

    async placeBet(outcomeId, amountUsdt) {
        const mutation = `
            mutation SportBet($amount: Float!, $outcomeId: String!) {
              sportBet(
                amount: $amount
                currency: usdt
                outcomeIds: [$outcomeId]
                oddsChange: any
                betType: sports
              ) { 
                id 
                status 
                payoutMultiplier 
                cashoutMultiplier 
                potentialMultiplier 
              }
            }
        `;
        return this.query(mutation, { 
            amount: parseFloat(amountUsdt.toFixed(6)), 
            outcomeId 
        });
    }

    async cashoutBet(betId, multiplier = 1.0) {
        const mutation = `
            mutation CashoutSportBet($betId: String!, $multiplier: Float!) {
              cashoutSportBet(betId: $betId, multiplier: $multiplier) {
                id 
                status 
              }
            }
        `;
        return this.query(mutation, { betId, multiplier });
    }
}

module.exports = StakeClient;
