/**
 * CampusMart AI — Polite, Professional & Friendly Student Copilot Engine
 * 
 * Generates structured, academically rigorous, and encouraging responses for:
 * 1. Greetings, Conversational Pleasantries & Capability Overviews
 * 2. Coding, Algorithms (DSA), OOP, Data Structures & Debugging with fenced code blocks
 * 3. Assignments, Essays, Homework, Thesis Outlines & Citations (IEEE/APA)
 * 4. Project, Hackathon, and Capstone Architectures with Modern Tech Stacks
 * 5. High-Yield Exam Preparation, Formulas & Active Recall Protocols
 * 6. Campus Marketplace, Secondhand Valuations, Safety & Campus Life
 */

export type AgentMode = 'all' | 'academic' | 'ideas' | 'code' | 'exam' | 'marketplace';

export function generateStudentAIResponse(
  message: string,
  mode: AgentMode = 'all',
  _chatHistory: any[] = []
): string {
  const rawMsg = message.trim();
  const q = rawMsg.toLowerCase();

  // Warm, polite, and professional greeting generator
  const getGreeting = () => {
    const greetings = [
      "Hello! It is my absolute pleasure to assist you with your academic work today.",
      "Greetings! I would be delighted to help you master this concept thoroughly.",
      "Hello there! I am very glad to help guide you through this step-by-step.",
      "Certainly! It is wonderful to assist you with your university coursework.",
      "Welcome! I am excited to help you explore and solve this effectively.",
    ];
    return greetings[rawMsg.length % greetings.length];
  };

  // Polite and supportive closing sign-off generator with interactive follow-up questions
  const getClosing = (topicHint?: string, customQuestions?: string[]) => {
    const questions = customQuestions || [
      topicHint ? `Would you like me to provide a step-by-step example of ${topicHint}?` : 'Would you like a step-by-step practice problem with solutions?',
      'Can you explain the theoretical background and common exam pitfalls?',
      'How can this concept be implemented in a real-world software project?',
    ];

    const questionsList = questions.map((item) => `* ${item}`).join('\n');

    return `
---
#### 💡 Helpful Follow-Up Inquiries
Feel free to tap or ask any of these follow-up inquiries to continue:
${questionsList}

I sincerely hope this explanation proves valuable for your studies! Please let me know if you would like me to clarify or expand upon any detail. Wishing you immense success in your coursework! ✨`;
  };

  // ----------------------------------------------------
  // Domain 0: Greetings, Conversational Pleasantries & Help
  // ----------------------------------------------------
  if (
    q === 'hi' ||
    q === 'hello' ||
    q === 'hey' ||
    q === 'greetings' ||
    q === 'good morning' ||
    q === 'good afternoon' ||
    q === 'good evening' ||
    q.startsWith('who are you') ||
    q.startsWith('what can you do') ||
    q === 'help' ||
    q === 'help me' ||
    q.includes('thank you') ||
    q.includes('thanks')
  ) {
    if (q.includes('thank you') || q.includes('thanks')) {
      return `You are most welcome! It is truly a pleasure assisting you. 

Please never hesitate to reach out whenever you encounter a challenging assignment, need an algorithmic breakdown, or want to explore new hackathon concepts. 

---
#### 💡 Suggested Next Steps
* Would you like me to quiz you on this topic for exam preparation?
* Can you suggest a related project idea to add to my resume?
* How can I verify fair pricing for items on CampusMart?

I wish you great productivity and success in all your university endeavors! ✨`;
    }

    return `### 👋 Hello and Welcome! I am CampusMart AI — Your University Copilot

It is my genuine pleasure to assist you today! I am your dedicated personal academic companion and campus life guide, modeled with Gemini-grade intelligence. Whether you are tackling difficult coursework, designing software, or exploring the campus marketplace, I am here to help you excel.

#### 🌟 How I Can Assist You:
* 📚 **Assignments & Papers:** Structured essay outlines, mathematical derivations, and IEEE/APA citations.
* 💡 **Project & Hackathon Ideas:** High-scoring capstone topics, system architectures, and MVP roadmaps.
* 💻 **Code Mentor & DSA:** Clean, syntax-highlighted code in Python, TypeScript, C++, Java, bug diagnosis, and Big-O analysis.
* 📝 **Exam Cheat Sheets:** High-yield semester recaps, key formula sheets, and 30-minute active recall routines.
* 🛒 **Campus Marketplace:** Secondhand price estimates, safe meetup locations, and roommate matching.

---
#### 💡 Suggested Inquiries to Get Started
Tap any question below to immediately explore:
* Would you like 3 innovative Hackathon project ideas using Next.js and Gemini?
* How can I outline an engineering term paper on Generative AI Ethics?
* Can you explain the Two-Pointer algorithmic technique in Python?
* What is a fair campus secondhand price for a Casio FX-991EX calculator?

How may I assist you with your studies or campus questions today? Please choose an option above or type your question!`;
  }

  // ----------------------------------------------------
  // Domain 1: Coding, Algorithms (DSA) & Programming
  // ----------------------------------------------------
  if (
    mode === 'code' ||
    q.includes('code') ||
    q.includes('python') ||
    q.includes('javascript') ||
    q.includes('typescript') ||
    q.includes('c++') ||
    q.includes('cpp') ||
    q.includes('java') ||
    q.includes('algorithm') ||
    q.includes('dsa') ||
    q.includes('function') ||
    q.includes('debug') ||
    q.includes('error') ||
    q.includes('implement') ||
    q.includes('stack') ||
    q.includes('queue') ||
    q.includes('linked list') ||
    q.includes('binary tree') ||
    q.includes('polymorphism') ||
    q.includes('oop') ||
    q.includes('sql')
  ) {
    // 1.1 Reverse String / Palindrome
    if (q.includes('reverse') || q.includes('palindrome')) {
      return `${getGreeting()}

Here is a clean, optimal implementation to reverse a sequence and verify palindromes with full edge-case coverage:

\`\`\`python
def reverse_string(text: str) -> str:
    """
    Reverses a string efficiently using slicing (C-level pointer optimization).
    Time Complexity: O(N) linear time
    Space Complexity: O(N) memory allocation for new string
    """
    if not isinstance(text, str):
        raise TypeError("Input must be a valid string.")
    return text[::-1]

def is_palindrome(text: str) -> bool:
    """
    Checks if a string reads identically forwards and backwards,
    ignoring case, spaces, and punctuation using the Two-Pointer technique.
    Time Complexity: O(N)
    Space Complexity: O(1) auxiliary space
    """
    cleaned = ''.join(char.lower() for char in text if char.isalnum())
    left, right = 0, len(cleaned) - 1
    
    while left < right:
        if cleaned[left] != cleaned[right]:
            return False
        left += 1
        right -= 1
        
    return True

# Example Verification:
if __name__ == "__main__":
    sample_text = "A man, a plan, a canal: Panama"
    print("Reversed:", reverse_string("CampusMart"))  # Output: traMsupmaC
    print(f"Is Palindrome ('{sample_text}'):", is_palindrome(sample_text))  # Output: True
\`\`\`

#### ⚡ Algorithmic Breakdown
* **Time Complexity:** $O(N)$ — where $N$ is string length; each character is visited at most twice.
* **Space Complexity:** $O(1)$ auxiliary space for two-pointer comparison.
* **Key Edge Cases Handled:** Strings with mixed capitalization, non-alphanumeric punctuation, and empty strings.

${getClosing('palindrome checking with recursion', [
  'Would you like me to demonstrate the recursive implementation of string reversal?',
  'How do we solve the Longest Palindromic Substring problem in O(N^2) or O(N) time?',
  'Can you explain the difference between string slicing and the in-place two-pointer approach in C++?'
])}`;
    }

    // 1.2 Binary Search / Sorting
    if (q.includes('binary search') || q.includes('search') || q.includes('sort')) {
      return `${getGreeting()}

Here is an optimal Binary Search implementation with safeguards against integer overflow:

\`\`\`typescript
/**
 * Executes Binary Search on an ascending sorted array.
 * @param arr - Ascending sorted list of numbers
 * @param target - The number to search for
 * @returns Index of target, or -1 if not found
 */
function binarySearch(arr: number[], target: number): number {
  let low = 0;
  let high = arr.length - 1;

  while (low <= high) {
    // Prevents potential integer overflow (low + high) / 2 in massive datasets
    const mid = low + Math.floor((high - low) / 2);

    if (arr[mid] === target) {
      return mid; // Target found
    } else if (arr[mid] < target) {
      low = mid + 1; // Discard left half
    } else {
      high = mid - 1; // Discard right half
    }
  }

  return -1; // Target not present in array
}

// Verification Driver:
const examScores = [45, 58, 67, 72, 85, 91, 98];
const targetScore = 85;
const foundIndex = binarySearch(examScores, targetScore);
console.log(\`Score \${targetScore} located at index: \${foundIndex}\`); // Index: 4
\`\`\`

#### ⚡ Complexity Analysis
* **Time Complexity:** $O(\log N)$ — divides the active search space in half during every iteration.
* **Space Complexity:** $O(1)$ — requires constant additional memory.
* **Prerequisite:** The input array **must** be sorted prior to binary search execution.

${getClosing('Binary Search with recursion vs iteration', [
  'Would you like me to explain QuickSort vs MergeSort with time complexity trade-offs?',
  'How do we find the first and last occurrence of an element in a sorted array with duplicates?',
  'Can you explain Search in Rotated Sorted Array (LeetCode 33)?'
])}`;
    }

    // 1.3 OOP / Polymorphism / Encapsulation / Inheritance
    if (q.includes('polymorphism') || q.includes('oop') || q.includes('encapsulation') || q.includes('inheritance')) {
      return `${getGreeting()}

Here is an elegant, real-world demonstration of **Object-Oriented Programming (Polymorphism & Inheritance)** using TypeScript:

\`\`\`typescript
// 1. Base Abstract Class (Abstraction)
abstract class UniversityMember {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly email: string
  ) {}

  // Abstract method to be overridden polymorphically
  abstract calculateLibraryQuota(): number;

  public getSummary(): string {
    return \`[\${this.id}] \${this.name} (\${this.email}) - Max Books: \${this.calculateLibraryQuota()}\`;
  }
}

// 2. Derived Student Class (Inheritance & Subtype Polymorphism)
class StudentMember extends UniversityMember {
  constructor(id: string, name: string, email: string, public gpa: number) {
    super(id, name, email);
  }

  // Polymorphic implementation
  calculateLibraryQuota(): number {
    return this.gpa >= 3.5 ? 8 : 4; // Honor students receive extra checkout allowance
  }
}

// 3. Derived Faculty Class (Inheritance & Subtype Polymorphism)
class FacultyMember extends UniversityMember {
  constructor(id: string, name: string, email: string, public department: string) {
    super(id, name, email);
  }

  // Polymorphic implementation
  calculateLibraryQuota(): number {
    return 20; // Faculty receive extended research quota
  }
}

// 4. Polymorphic Dispatch Demonstration:
const campusRoster: UniversityMember[] = [
  new StudentMember('STU_101', 'Aditi Sharma', 'aditi@campus.edu', 3.8),
  new FacultyMember('FAC_402', 'Dr. Ramesh Rao', 'rao@campus.edu', 'Computer Science'),
];

campusRoster.forEach((member) => console.log(member.getSummary()));
\`\`\`

#### ⚡ Core OOP Principles Illustrated
1. **Encapsulation:** Internal state protected with access modifiers (\`readonly\`, \`public\`, \`private\`).
2. **Inheritance:** Code reuse via \`extends\` from the parent abstract class.
3. **Polymorphism:** A single unified interface (\`calculateLibraryQuota\`) executes specialized behavior at runtime depending on the object type.

${getClosing('Abstract Classes vs Interfaces', [
  'Would you like me to explain the difference between Compile-time (Overloading) and Runtime (Overriding) Polymorphism?',
  'How do we implement Design Patterns like Factory and Singleton in TypeScript/Python?',
  'Can you show how this is implemented in C++ with virtual functions and vtables?'
])}`;
    }

    // 1.4 Data Structures: Stack, Queue, Linked List
    if (q.includes('stack') || q.includes('queue') || q.includes('linked list') || q.includes('tree')) {
      return `${getGreeting()}

Here is a robust, generic implementation of a **Stack Data Structure** adhering to the LIFO (Last-In, First-Out) principle with $O(1)$ operations:

\`\`\`typescript
/**
 * Generic Stack Data Structure adhering to LIFO principle.
 * Time Complexity: O(1) for push, pop, and peek operations.
 */
class Stack<T> {
  private items: T[] = [];

  // Pushes an item onto the stack: O(1) amortized
  push(element: T): void {
    this.items.push(element);
  }

  // Removes and returns the top item: O(1)
  pop(): T | undefined {
    if (this.isEmpty()) {
      throw new Error("Stack Underflow: Cannot pop from an empty stack.");
    }
    return this.items.pop();
  }

  // Views top item without removal: O(1)
  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  size(): number {
    return this.items.length;
  }
}

// Verification Driver: Valid Parentheses Checker using Stack
function isValidParentheses(s: string): boolean {
  const stack = new Stack<string>();
  const pairs: Record<string, string> = { ')': '(', '}': '{', ']': '[' };

  for (const char of s) {
    if (['(', '{', '['].includes(char)) {
      stack.push(char);
    } else if ([')', '}', ']'].includes(char)) {
      if (stack.isEmpty() || stack.pop() !== pairs[char]) {
        return false;
      }
    }
  }
  return stack.isEmpty();
}

console.log("Is Valid '({[]})':", isValidParentheses('({[]})')); // True
console.log("Is Valid '([)]':", isValidParentheses('([)]'));     // False
\`\`\`

#### ⚡ Algorithmic Highlights
* **Time Complexity:** Push $O(1)$, Pop $O(1)$, Peek $O(1)$.
* **Common Interview Applications:** Expression evaluation, browser history back/forward buttons, syntax parsing, and DFS traversal.

${getClosing('Singly vs Doubly Linked Lists', [
  'Would you like me to explain how to reverse a Singly Linked List in O(N) time and O(1) space?',
  'How do we implement a Circular Queue using an array?',
  'Can you show how Binary Search Tree (BST) insertion and search work?'
])}`;
    }

    // 1.5 Recursion & Dynamic Programming
    if (q.includes('fibonacci') || q.includes('factorial') || q.includes('recursion') || q.includes('dynamic programming') || q.includes('dp')) {
      return `${getGreeting()}

Here is an optimal Top-Down Dynamic Programming (Memoization) approach compared with naive recursion:

\`\`\`python
from typing import Dict

def fibonacci_memoized(n: int, memo: Dict[int, int] = None) -> int:
    """
    Computes the N-th Fibonacci number using Top-Down Memoization.
    Time Complexity: O(N) linear time (compared to O(2^N) naive recursion)
    Space Complexity: O(N) call stack and memo cache
    """
    if memo is None:
        memo = {}
        
    if n in memo:
        return memo[n]
    if n <= 0:
        return 0
    if n == 1:
        return 1
        
    memo[n] = fibonacci_memoized(n - 1, memo) + fibonacci_memoized(n - 2, memo)
    return memo[n]

# Example Demonstration:
if __name__ == "__main__":
    n = 50
    print(f"Fibonacci({n}) =", fibonacci_memoized(n))
    # Computes in under 1 millisecond without recursion stack overflow!
\`\`\`

#### ⚡ Performance Comparison
* **Naive Recursion:** $O(2^N)$ exponential time due to duplicate subproblems.
* **Memoized Dynamic Programming:** $O(N)$ linear time by storing previously evaluated states.

${getClosing('Tabulation (Bottom-Up) Dynamic Programming', [
  'Would you like me to solve the 0/1 Knapsack Problem using Dynamic Programming?',
  'How does Bottom-Up Tabulation save call stack memory compared to Memoization?',
  'Can you explain the Coin Change Problem (LeetCode 322)?'
])}`;
    }

    // 1.6 React & Frontend State
    if (q.includes('react') || q.includes('useeffect') || q.includes('usestate') || q.includes('hook') || q.includes('component')) {
      return `${getGreeting()}

Here is a clean pattern for managing React asynchronous state and lifecycle side-effects without infinite re-render loops:

\`\`\`tsx
import React, { useState, useEffect, useCallback } from 'react';

interface StudentProfile {
  id: string;
  name: string;
  department: string;
}

export const StudentDirectory: React.FC = () => {
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Stable callback reference to prevent unnecessary effect triggers
  const fetchStudentData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/students');
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error('Failed to load student records:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Safe effect: executes strictly once upon component mount
  useEffect(() => {
    fetchStudentData();
  }, [fetchStudentData]);

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-slate-900 text-white rounded-2xl border border-slate-800">
      <h2 className="text-lg font-bold">University Student Roster</h2>
      <input
        type="text"
        placeholder="Search student by name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full bg-slate-800 p-2.5 rounded-xl border border-slate-700 text-sm mt-3"
      />
      {loading ? (
        <p className="text-xs text-slate-400 mt-3">Loading directory records...</p>
      ) : (
        <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
          {filteredStudents.map((s) => (
            <li key={s.id} className="p-2 bg-slate-800/60 rounded-lg flex justify-between">
              <span>{s.name}</span>
              <span className="text-cyan-400 font-semibold">{s.department}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
\`\`\`

#### 🛡️ Best Practices to Prevent React Render Traps
1. **Never mutate state directly;** always use updater functions.
2. Memoize callbacks passed into dependency arrays with \`useCallback\`.
3. Use primitive dependencies (e.g., \`id: string\`) rather than inline object or array literals.

${getClosing('React Custom Hooks', [
  'Would you like me to build a custom useDebounce hook for live search inputs?',
  'How do we handle global state with Zustand or Context API cleanly?',
  'Can you explain the differences between useMemo and useCallback?'
])}`;
    }

    // Default Fallback Code Mentor
    return `${getGreeting()}

Here is a clean, production-ready solution with explicit type safety and asymptotic performance analysis:

\`\`\`typescript
/**
 * Optimal Two-Pointer Algorithm for Target Sum in a Sorted Array.
 * Time Complexity: O(N) linear time
 * Space Complexity: O(1) constant auxiliary space
 */
function findTargetPair(arr: number[], target: number): [number, number] | null {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const currentSum = arr[left] + arr[right];
    if (currentSum === target) {
      return [arr[left], arr[right]]; // Pair discovered
    } else if (currentSum < target) {
      left++; // Increase sum by shifting left pointer rightward
    } else {
      right--; // Decrease sum by shifting right pointer leftward
    }
  }

  return null; // No matching pair exists
}

// Verification Test:
const dataset = [10, 20, 35, 50, 75, 100];
const targetValue = 85;
const pairResult = findTargetPair(dataset, targetValue);
console.log('Resulting Pair:', pairResult); // Output: [35, 50]
\`\`\`

#### ⚡ Asymptotic Complexity
* **Time Complexity:** $O(N)$ — single pass over the elements.
* **Space Complexity:** $O(1)$ — constant auxiliary memory footprint.

${getClosing('custom algorithmic problem solving', [
  'Would you like me to adapt this solution for unsorted arrays using a Hash Set in O(N) time?',
  'How can we solve the 3-Sum problem using this two-pointer foundation?',
  'Can you explain how to write comprehensive unit tests with Vitest or Jest for this function?'
])}`;
  }

  // ----------------------------------------------------
  // Domain 2: Assignments, Homework, Essays & Research
  // ----------------------------------------------------
  if (
    mode === 'academic' ||
    q.includes('assignment') ||
    q.includes('homework') ||
    q.includes('essay') ||
    q.includes('thesis') ||
    q.includes('research paper') ||
    q.includes('outline') ||
    q.includes('citation') ||
    q.includes('literature review') ||
    q.includes('abstract')
  ) {
    const topic = extractSubjectTopic(rawMsg, 'Academic Coursework');

    return `${getGreeting()}

Here is a comprehensive, high-scoring academic structure tailored specifically for your coursework on **${topic}**:

### 📚 Academic Strategy & Submission Framework

#### 1. Core Thesis Statement
> *"While foundational models in ${topic} establish theoretical benchmarks, rigorous empirical evaluation requires balancing algorithmic computational constraints, real-world data drift, and ethical safeguards."*

#### 2. Detailed Modular Outline
1. **Introduction & Motivation (15%)**
   * Contextualizing ${topic} within current technological and university standards.
   * Precise problem statement and research scope.
2. **Theoretical Foundations & Literature Review (25%)**
   * Synthesis of seminal papers and authoritative findings.
   * Comparative evaluation matrix contrasting existing methodologies.
3. **Core Methodology & Implementation (35%)**
   * Step-by-step mathematical derivation, experimental pipeline, or architectural design.
   * Quantitative results and edge-case validation.
4. **Discussion, Trade-offs & Limitations (15%)**
   * Critical reflection on performance bottlenecks, scalability, and ethical implications.
5. **Conclusion & Future Directions (10%)**
   * Summary of contributions and recommendations for future academic exploration.

#### 📝 Citation Standards Reference
* **Engineering & CS:** Use **IEEE** format with bracketed numbers \`[1]\`.
* **Sciences & Social Sciences:** Use **APA 7th Edition** with \`(Author, Year)\`.

${getClosing('writing an executive summary or literature review', [
  'Would you like me to draft an APA or IEEE formatted reference bibliography for this topic?',
  'How can I refine the thesis statement to make it more persuasive and specific?',
  'Can you write a compelling 200-word academic abstract for this paper?'
])}`;
  }

  // ----------------------------------------------------
  // Domain 3: Project, Hackathon & Capstone Ideas
  // ----------------------------------------------------
  if (
    mode === 'ideas' ||
    q.includes('project') ||
    q.includes('hackathon') ||
    q.includes('capstone') ||
    q.includes('final year') ||
    q.includes('startup') ||
    q.includes('idea')
  ) {
    return `${getGreeting()}

Here are 3 innovative, high-impact college and hackathon project architectures designed to impress professors and industry judges:

### 💡 High-Impact Project Architectures

#### 1. CampusPulse — Real-Time Smart Campus Resource Optimizer
* **The Problem:** Congested campus canteens, overcrowded library study zones, and wasted hostel electricity.
* **Tech Stack:** Next.js 15, React 19, Tailwind CSS, FastAPI (Python), Supabase (PostgreSQL), Gemini 2.5 Flash API.
* **Key Features:** Automated crowd prediction model, smart notification alerts, zero-wait hostel resource queue.
* **Hackathon Pitch:** *"Reduces student waiting times by 40% while cutting campus building energy costs by up to 25%."*

#### 2. PeerGrade AI — Formative Automated Coding & Homework Reviewer
* **The Problem:** Teaching assistants take weeks to return code feedback, depriving students of rapid learning cycles.
* **Tech Stack:** React 19, TypeScript, Docker execution sandbox, Python AST parser, Gemini API for code reasoning.
* **Key Features:** Automated linting, Big-O complexity diagnostics ($O(N)$ vs $O(N^2)$), and progressive hints that never spoil the answer.
* **Hackathon Pitch:** *"Delivers instant, rubric-guided formative feedback for 500+ programming students in seconds."*

#### 3. EcoExchange — Proof-of-Circularity Campus Marketplace
* **The Problem:** Graduating seniors dump hundreds of kilograms of working calculators, textbooks, and cycles every semester.
* **Tech Stack:** Vite, React, Express, Node.js, QR Code Scanner, Cloudinary.
* **Key Features:** QR code verification for physical handoffs, hostel-block drop-off points, zero platform commission.
* **Hackathon Pitch:** *"The student-exclusive circular exchange keeping tons of usable campus gear out of landfills."*

${getClosing('generating database schemas and API routes', [
  'Would you like me to generate the complete PostgreSQL schema and API endpoints for one of these projects?',
  'How do we build a winning 3-minute pitch deck for hackathon judges?',
  'What are the best free cloud platforms (e.g. Vercel, Supabase, Render) to deploy this MVP?'
])}`;
  }

  // ----------------------------------------------------
  // Domain 4: Exam Prep, Cheat Sheets & Revision
  // ----------------------------------------------------
  if (
    mode === 'exam' ||
    q.includes('exam') ||
    q.includes('cheat sheet') ||
    q.includes('formula') ||
    q.includes('revision') ||
    q.includes('midterm') ||
    q.includes('finals')
  ) {
    return `${getGreeting()}

Here is a high-yield exam revision cheat sheet and study strategy:

### 📝 Semester Exam Revision Cheat Sheet

#### ⚡ Core High-Yield Topics & Equations
1. **Operating Systems:**
   * **Virtual Memory:** $\text{Logical Address Space} = \text{Page Size} \times \text{Number of Pages}$.
   * **Coffman's 4 Deadlock Conditions:** Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait. Eliminating any one condition guarantees deadlock freedom.
2. **Database Management (DBMS):**
   * **ACID Guarantees:** Atomicity (All or Nothing), Consistency (Rules valid), Isolation (Concurrent safety), Durability (Committed data persists).
   * **Normalization Sequence:** 1NF (Atomic attributes) $\rightarrow$ 2NF (No partial dependency) $\rightarrow$ 3NF (No transitive dependency) $\rightarrow$ BCNF.
3. **Data Structures & Algorithms:**
   * **QuickSort:** Average $O(N \log N)$, Worst-case $O(N^2)$ when pivot selection is unbalanced.
   * **Dijkstra's Shortest Path:** $O((V + E) \log V)$ using a min-heap priority queue; requires strictly non-negative edge weights.

#### 🎯 30-Minute Rapid Exam Protocol
* **Step 1 (10 mins):** Solve past 3 years' university question papers (PYQs) to identify recurring patterns.
* **Step 2 (15 mins):** Practice active recall on boundary conditions and formula derivations.
* **Step 3 (5 mins):** Rehearse drawing clear architectural diagrams to capture visual partial credit.

${getClosing('sample practice exam questions with solutions', [
  'Would you like me to test you with 5 high-yield multiple choice questions on OS or DBMS?',
  'Can you provide a formula cheat sheet for Computer Networks (Subnetting, TCP window)?',
  'How can I answer 10-mark university subjective questions to score maximum points?'
])}`;
  }

  // ----------------------------------------------------
  // Domain 5: Campus Marketplace & Student Life
  // ----------------------------------------------------
  if (
    mode === 'marketplace' ||
    q.includes('buy') ||
    q.includes('sell') ||
    q.includes('price') ||
    q.includes('calculator') ||
    q.includes('cycle') ||
    q.includes('book') ||
    q.includes('hostel') ||
    q.includes('roommate')
  ) {
    return `${getGreeting()}

Here is your essential guide to navigating CampusMart safely and securing fair valuations:

### 🛒 CampusMart Marketplace & Safe College Guide

#### 1. Fair Campus Second-Hand Valuation Guidelines
* **Scientific Calculators (e.g. Casio FX-991EX ClassWiz):**
  * Retail Price: ~₹1,500 - ₹1,700
  * Fair Second-Hand Range: **₹950 - ₹1,150** (Like New with working dual solar/battery).
* **Engineering Textbooks (DSA, Karumanchi, GATE Solved):**
  * Fair Second-Hand Range: **50% - 65%** of original retail cover price.
* **Hostel Commute Cycles (Gear / Single Speed):**
  * Fair Second-Hand Range: **₹3,200 - ₹4,500** with functional brakes, tires, and cable lock included.

#### 2. Campus Safety & Pickup Rules
* **Public Designated Hubs:** Always arrange physical exchanges in verified public campus areas — **Central Library Ground Floor**, **Central Canteen**, or the **Student Activity Center (SAC)**.
* **Physical QR Verification:** When meeting the seller or buyer, tap the item modal to reveal your **Campus Pickup QR Code** to securely confirm completion.
* **Zero Platform Fees:** CampusMart is 100% peer-to-peer and free for verified university students.

${getClosing('calculating a fair price for an item', [
  'Would you like tips on how to write an attractive product title and description to sell items fast?',
  'What should I inspect before buying a used bicycle on campus?',
  'How do I find a compatible roommate for the upcoming semester?'
])}`;
  }

  // ----------------------------------------------------
  // Domain 6: General Explanations & Friendly Default
  // ----------------------------------------------------
  const topic = extractSubjectTopic(rawMsg, 'Your Inquired Concept');

  return `${getGreeting()}

Here is a structured, friendly explanation to assist you with **${topic}**:

### 🧠 Conceptual Overview: ${topic}

#### 1. Intuition & Practical Analogy
Think of **${topic}** like an efficient university campus navigation system. Instead of wandering randomly through every building, a clear index and structured pathways guide you directly to your exact destination with minimum time and energy.

#### 2. Key Academic Takeaways
* **Fundamental Principle:** Establishes predictable, deterministic behavior while managing resource constraints.
* **Practical Application:** Applied across modern cloud architectures, operating system kernels, distributed web apps, and machine learning pipelines.
* **Exam & Viva Tip:** Always state the boundary conditions and computational tradeoffs first to demonstrate thorough understanding.

${getClosing(topic, [
  `Would you like me to provide a step-by-step example of ${topic}?`,
  'Can you explain the theoretical background and common exam pitfalls?',
  'How can this concept be implemented in a real-world software project?'
])}`;
}

// Helper to extract subject keyword from student queries
function extractSubjectTopic(query: string, fallback: string): string {
  const cleaned = query
    .replace(/^(what is|how to|explain|tell me about|help me with|write an essay on|give me|outline an?|please explain|can you tell me about|can you explain)/i, '')
    .replace(/[?!.]+$/, '')
    .trim();

  if (cleaned.length > 2 && cleaned.length < 50) {
    return cleaned
      .split(' ')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  }
  return fallback;
}
