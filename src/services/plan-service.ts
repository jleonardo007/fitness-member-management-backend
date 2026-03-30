import { PlanRepository } from '@repositories';

class PlanService {
  async getPlans() {
    return PlanRepository.findAllPlans();
  }
}

export const planService = new PlanService();
