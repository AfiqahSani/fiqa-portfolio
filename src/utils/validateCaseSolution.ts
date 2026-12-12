export type CaseAnswer = {
  suspect: string
  method: string
  location: string
}

export type CaseSolutionAnswer = CaseAnswer

export function validateCaseSolution(answer: CaseAnswer, solution: CaseSolutionAnswer): boolean {
  return answer.suspect === solution.suspect &&
    answer.method === solution.method &&
    answer.location === solution.location
}
