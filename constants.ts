import { MathTopic } from './types';

export const MATH_TOPICS: MathTopic[] = [
  { id: 'arithmetic', name: 'Arithmetic', color: 'bg-emerald-100 text-emerald-700' },
  { id: 'algebra', name: 'Algebra', color: 'bg-blue-100 text-blue-700' },
  { id: 'geometry', name: 'Geometry', color: 'bg-purple-100 text-purple-700' },
  { id: 'mensuration', name: 'Mensuration', color: 'bg-rose-100 text-rose-700' },
  { id: 'calculus', name: 'Calculus', color: 'bg-green-100 text-green-700' },
  { id: 'trig', name: 'Trigonometry', color: 'bg-orange-100 text-orange-700' },
  { id: 'stats', name: 'Statistics', color: 'bg-pink-100 text-pink-700' },
  { id: 'linear_alg', name: 'Linear Algebra', color: 'bg-teal-100 text-teal-700' },
  { id: 'diff_eq', name: 'Diff. Equations', color: 'bg-indigo-100 text-indigo-700' },
  { id: 'num_theory', name: 'Number Theory', color: 'bg-yellow-100 text-yellow-700' },
  { id: 'topology', name: 'Topology', color: 'bg-red-100 text-red-700' },
  { id: 'combinatorics', name: 'Combinatorics', color: 'bg-cyan-100 text-cyan-700' },
];

export const SUGGESTIONS = [
  "Solve x^2 + 5x + 6 = 0",
  "Calculate the derivative of x^2 * sin(x)",
  "Find eigenvalues of matrix [[1, 2], [3, 4]]",
  "Calculate the standard deviation of {2, 4, 4, 5, 7, 9}",
  "Find the volume of a sphere with radius 5 cm",
  "Solve the differential equation dy/dx + y = e^x",
];