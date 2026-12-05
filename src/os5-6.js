import { subjects } from "./data.js";

const subject = subjects[3]; // Operating Systems

// All Operating Systems questions in this file belong to the 5/6 Marks section.
// Questions are numbered in the order provided by the user.
export const os56 = [
  {
    id: 5101, subject, marks: "5/6",
    q: "1. A program invokes read() to read data from a file. Explain the sequence of operations performed during system-call execution.",
    a: "A system call lets a user program request a service from the operating system.\n\n1. The program calls read() with the file descriptor and a buffer.\n2. The CPU executes a system-call/trap instruction.\n3. The CPU changes from user mode to kernel mode.\n4. The OS checks the request and permissions, then obtains the file data.\n5. The OS returns the result or an error code.\n6. The CPU returns to user mode and the program continues.",
    diagram: "User program\n     |\n   read()\n     |\nSystem-call trap\n     |\nSwitch to kernel mode\n     |\nCheck request and read file\n     |\nReturn result\n     |\nResume user program"
  },
  {
    id: 5102, subject, marks: "5/6",
    q: "2. A media player performs audio playback, video decoding, and subtitle display simultaneously. Explain how threads and the POSIX Thread API support it.",
    a: "A thread is an execution path within a process. Threads share process resources, but each thread has its own stack for function calls and local variables.\n\n1. The media player can use separate threads for audio, video decoding, and subtitles.\n2. User-level threads are managed by a thread library; kernel threads are scheduled by the OS.\n3. The POSIX Thread (Pthreads) API creates and manages threads.\n4. pthread_create() starts a thread, pthread_join() waits for one, and pthread_exit() ends one.\n5. The scheduler lets these tasks make progress concurrently.",
    diagram: "                 Media player process\n                          |\n           +--------------+--------------+\n           |              |              |\n     Audio thread    Video thread   Subtitle thread\n           |              |              |\n        Stack           Stack           Stack\n           +--------------+--------------+\n                          |\n                   POSIX Pthreads API"
  },
  {
    id: 5103, subject, marks: "5/6",
    q: "3. Trace the development of operating systems from early libraries to modern operating systems, considering protection and virtualization.",
    a: "1. Early libraries provided reusable routines for programs to interact with hardware, with little protection.\n2. Batch systems ran groups of jobs with limited user interaction.\n3. Multiprogramming kept several jobs in memory to improve CPU use.\n4. Time-sharing let multiple users interact with the system and introduced stronger protection.\n5. Modern operating systems provide multitasking, security, multiprocessing, and virtual memory.\n6. Virtualization allows several isolated virtual machines to share one physical computer.",
    diagram: "Early libraries -> Batch systems -> Multiprogramming\n          -> Time-sharing -> Modern protected OS\n          -> Virtual machines sharing hardware"
  },
  {
    id: 5104, subject, marks: "5/6",
    q: "4. Outline how an operating system simplifies hardware interaction and manages system resources.",
    a: "An operating system acts as an interface between applications and computer hardware.\n\n• Process management creates, schedules, and ends processes.\n• Memory management allocates and releases memory.\n• File management organizes files and directories.\n• Device management uses drivers to control hardware and I/O.\n• Security controls access to system resources.\n• Resource allocation shares CPU time, memory, and devices among programs.",
    diagram: "Users and applications\n          |\n   Operating system\n    /      |       \\\n  CPU    Memory   Devices\n          |\n       Files and I/O"
  },
  {
    id: 5105, subject, marks: "5/6",
    q: "5. Discuss how an operating system provides user convenience and efficient resource use.",
    a: "An OS provides a user interface and common services so people and programs can use the computer without controlling hardware directly. It manages processes, memory, files, devices, and security. Scheduling shares the CPU, while memory and device management allocate resources as needed. These functions improve convenience, utilization, and system performance."
  },
  {
    id: 5106, subject, marks: "5/6",
    q: "6. A parent has children that terminate before their exit status is collected, while another child continues after the parent exits. Explain orphan and zombie processes and their handling in Linux.",
    a: "Zombie: A child has terminated, but its process-table entry remains until the parent collects its exit status using wait() or waitpid(). The OS then removes the entry.\n\nOrphan: A child is still running after its parent terminates. Linux adopts it through PID 1 or a designated subreaper, which later collects its status when it exits.\n\nKey difference: A zombie has finished; an orphan is still executing.",
    diagram: "Zombie: Parent does not wait -> child exits -> exit record remains\n\nOrphan: Parent exits -> child keeps running -> adopted by PID 1/subreaper"
  },
  {
    id: 5107, subject, marks: "5/6",
    q: "7. Illustrate the main process-state transitions with a state diagram.",
    a: "New: process is being created. Ready: waiting for CPU. Running: executing. Waiting: waiting for I/O or an event. Terminated: finished.\n\nThe scheduler dispatches a ready process to the CPU. An I/O request moves a running process to waiting; I/O completion returns it to ready. Preemption returns running to ready.",
    diagram: "New --admitted--> Ready --dispatch--> Running --exit--> Terminated\n                         ^                |\n                         |                +-- I/O wait --> Waiting\n                         |                                  |\n                         +--------- I/O complete -----------+\n\nRunning --interrupt/time slice expires--> Ready"
  },
  {
    id: 5108, subject, marks: "5/6",
    q: "8. A child created with fork() does not immediately duplicate the parent's memory. Explain the Copy-on-Write mechanism.",
    a: "Copy-on-Write (COW) lets parent and child initially share physical pages.\n\n1. fork() creates the child and maps the shared pages into both processes.\n2. The OS marks shared pages read-only.\n3. If either process writes to a page, a protection fault occurs.\n4. The OS copies that page and maps the private copy to the writer.\n5. The writer changes its copy; the other process keeps the original.\n\nCOW saves memory and avoids copying pages that are never modified.",
    diagram: "fork()\n  |\nParent and child share read-only pages\n  |\nA process writes to a shared page\n  |\nPage fault -> OS copies that page\n  |                      |\nOriginal page       Private writable copy"
  },
  {
    id: 5109, subject, marks: "5/6",
    q: "9. Demonstrate Priority Scheduling and explain how aging prevents starvation.",
    a: "Priority Scheduling selects the ready process with the highest priority. It may be preemptive or non-preemptive. A low-priority process can starve if higher-priority work keeps arriving. Aging gradually raises the priority of a process the longer it waits, so it eventually gets CPU time.\n\nExample (smaller number means higher priority): P2 (1) -> P3 (2) -> P1 (3).",
    table: [["Process", "Priority"], ["P1", "3"], ["P2", "1"], ["P3", "2"]]
  },
  {
    id: 5110, subject, marks: "5/6",
    q: "10. Apply non-preemptive SJF and Round Robin (time quantum 3 ms) to P1-P4. Find average waiting and turnaround times.",
    a: "Given: P1(AT=0,BT=5), P2(2,9), P3(4,3), P4(6,7). TAT = CT - AT; WT = TAT - BT.",
    schedules: [
      {
        title: "SJF (non-preemptive)",
        segments: [{ p: "P1", start: 0, end: 5 }, { p: "P3", start: 5, end: 8 }, { p: "P4", start: 8, end: 15 }, { p: "P2", start: 15, end: 24 }],
        results: [["P1", 0, 5, 5, 5, 0], ["P2", 2, 9, 24, 22, 13], ["P3", 4, 3, 8, 4, 1], ["P4", 6, 7, 15, 9, 2]],
        averageWT: "4 ms",
        averageTAT: "10 ms",
      },
      {
        title: "Round Robin (time quantum = 3 ms)",
        segments: [{ p: "P1", start: 0, end: 3 }, { p: "P2", start: 3, end: 6 }, { p: "P1", start: 6, end: 8 }, { p: "P3", start: 8, end: 11 }, { p: "P4", start: 11, end: 14 }, { p: "P2", start: 14, end: 17 }, { p: "P4", start: 17, end: 20 }, { p: "P2", start: 20, end: 23 }, { p: "P4", start: 23, end: 24 }],
        results: [["P1", 0, 5, 8, 8, 3], ["P2", 2, 9, 23, 21, 12], ["P3", 4, 3, 11, 7, 4], ["P4", 6, 7, 24, 18, 11]],
        averageWT: "7.5 ms",
        averageTAT: "13.5 ms",
      },
    ]
  },
  {
    id: 5111, subject, marks: "5/6",
    q: "11. Explain preemptive and non-preemptive scheduling and the importance of context switching.",
    a: "Preemptive scheduling lets the OS take the CPU from a running process, for example when a higher-priority process arrives or a time slice ends. Non-preemptive scheduling lets a process keep the CPU until it finishes or blocks. Context switching saves the current process state and restores another process state. It enables multitasking and CPU sharing, but takes time.",
    diagram: "P1 running -> save P1 context -> scheduler selects P2\n     -> restore P2 context -> P2 running"
  },
  {
    id: 5112, subject, marks: "5/6",
    q: "12. Explain how Linux CFS uses virtual runtime, a red-black tree, and nice values to share CPU time.",
    a: "The traditional Completely Fair Scheduler (CFS) tracks each runnable task's virtual runtime (vruntime), adjusted by its weight. Runnable tasks are ordered by vruntime in a red-black tree. CFS generally selects the task with the smallest vruntime. Nice values range from -20 to +19: a lower nice value gives a task a larger weight and a greater share of CPU time. Modern Linux fair scheduling has evolved beyond the original CFS model.",
    diagram: "Runnable tasks -> red-black tree ordered by vruntime\n                         |\n             choose smallest vruntime\n                         |\n                      run task\n                         |\n                 update vruntime"
  },
  {
    id: 5113, subject, marks: "5/6",
    q: "13. Explain how sleeping and waking processes improve CPU utilization when processes wait for I/O.",
    a: "A process that requests I/O cannot usefully continue, so it sleeps in a waiting state. The scheduler can run another ready process. When the I/O event completes, the OS wakes the waiting process and places it in the ready queue. This avoids busy-waiting and lets the CPU do useful work.",
    diagram: "Running -> I/O request -> Sleeping/Waiting\n                                  |\n                         I/O completes\n                                  |\n                              Woken up\n                                  |\n                                Ready"
  },
  {
    id: 5114, subject, marks: "5/6",
    q: "14. Apply non-preemptive SJF and Round Robin (time quantum 3 units) to P1-P4. Find completion, turnaround, and waiting times.",
    a: "Given: P1(AT=0,BT=5), P2(1,8), P3(3,3), P4(6,7). TAT = CT - AT; WT = TAT - BT.",
    schedules: [
      {
        title: "SJF (non-preemptive)",
        segments: [{ p: "P1", start: 0, end: 5 }, { p: "P3", start: 5, end: 8 }, { p: "P4", start: 8, end: 15 }, { p: "P2", start: 15, end: 23 }],
        results: [["P1", 0, 5, 5, 5, 0], ["P2", 1, 8, 23, 22, 14], ["P3", 3, 3, 8, 5, 2], ["P4", 6, 7, 15, 9, 2]],
        averageWT: "4.5 units",
        averageTAT: "10.25 units",
      },
      {
        title: "Round Robin (time quantum = 3 units)",
        segments: [{ p: "P1", start: 0, end: 3 }, { p: "P2", start: 3, end: 6 }, { p: "P3", start: 6, end: 9 }, { p: "P1", start: 9, end: 11 }, { p: "P4", start: 11, end: 14 }, { p: "P2", start: 14, end: 17 }, { p: "P4", start: 17, end: 20 }, { p: "P2", start: 20, end: 22 }, { p: "P4", start: 22, end: 23 }],
        results: [["P1", 0, 5, 11, 11, 6], ["P2", 1, 8, 22, 21, 13], ["P3", 3, 3, 9, 6, 3], ["P4", 6, 7, 23, 17, 10]],
        averageWT: "8 units",
        averageTAT: "13.75 units",
      },
    ]
  },
  {
    id: 5115, subject, marks: "5/6",
    q: "15. Explain Rate Monotonic Scheduling (RMS) and give applications.",
    a: "RMS is a fixed-priority algorithm for periodic real-time tasks. A task with a shorter period receives a higher fixed priority. The highest-priority ready task runs, and may preempt lower-priority tasks. RMS is used in automotive control, medical devices, and industrial automation.",
    table: [["Task", "Period", "Priority"], ["T1", "10 ms", "Highest"], ["T2", "20 ms", "Medium"], ["T3", "30 ms", "Lowest"]]
  },
  {
    id: 5116, subject, marks: "5/6",
    q: "16. Explain scheduling metrics used to evaluate a time-sharing operating system.",
    a: "CPU utilization is the fraction of time the CPU is busy; throughput is completed processes per unit time. Turnaround time measures total completion time. Waiting time is time in the ready queue. Response time is time until the first response. A time-sharing system usually aims for good utilization and throughput, with low response and waiting times and fair service.",
    calculation: "Turnaround time (TAT) = Completion time (CT) - Arrival time (AT)\nWaiting time (WT) = TAT - CPU burst time (BT)"
  },
  {
    id: 5117, subject, marks: "5/6",
    q: "17. Explain MLFQ scheduling and how processes move between queues to improve responsiveness and fairness.",
    a: "Multi-Level Feedback Queue (MLFQ) uses several priority queues. New processes usually enter a high-priority queue. A process that uses its full time slice may move to a lower-priority queue, while interactive or waiting processes may remain high or be promoted. Periodic priority boosts help prevent starvation. This balances quick response for short interactive work with CPU access for longer jobs.",
    diagram: "Queue 1: highest priority, short time slice\n                 | uses full slice\n                 v\nQueue 2: medium priority\n                 | uses full slice\n                 v\nQueue 3: lowest priority\n\nWaiting tasks may be promoted; priority boost prevents starvation."
  },
  {
    id: 5118, subject, marks: "5/6",
    q: "18. Apply FCFS and SRTF to P1-P5 and calculate average waiting and turnaround times.",
    a: "Given: P1(AT=0,BT=7), P2(1,3), P3(3,5), P4(5,2), P5(7,6). TAT = CT - AT; WT = TAT - BT.",
    schedules: [
      {
        title: "FCFS",
        segments: [{ p: "P1", start: 0, end: 7 }, { p: "P2", start: 7, end: 10 }, { p: "P3", start: 10, end: 15 }, { p: "P4", start: 15, end: 17 }, { p: "P5", start: 17, end: 23 }],
        results: [["P1", 0, 7, 7, 7, 0], ["P2", 1, 3, 10, 9, 6], ["P3", 3, 5, 15, 12, 7], ["P4", 5, 2, 17, 12, 10], ["P5", 7, 6, 23, 16, 10]],
        averageWT: "6.6 units",
        averageTAT: "11.2 units",
      },
      {
        title: "SRTF",
        segments: [{ p: "P1", start: 0, end: 1 }, { p: "P2", start: 1, end: 4 }, { p: "P3", start: 4, end: 5 }, { p: "P4", start: 5, end: 7 }, { p: "P3", start: 7, end: 11 }, { p: "P1", start: 11, end: 17 }, { p: "P5", start: 17, end: 23 }],
        results: [["P1", 0, 7, 17, 17, 10], ["P2", 1, 3, 4, 3, 0], ["P3", 3, 5, 11, 8, 3], ["P4", 5, 2, 7, 2, 0], ["P5", 7, 6, 23, 16, 10]],
        averageWT: "4.6 units",
        averageTAT: "9.2 units",
      },
    ]
  },
  {
    id: 5119, subject, marks: "5/6",
    q: "19. Use scheduling criteria to select a suitable CPU scheduling algorithm for a server.",
    a: "Consider CPU utilization, throughput, waiting time, turnaround time, response time, fairness, and whether tasks have deadlines. The best algorithm depends on the workload: Round Robin suits interactive requests, SJF can reduce waiting for short known jobs, fair scheduling shares CPU among users, and EDF suits schedulable real-time tasks. Measure the workload and prioritize its main requirement before selecting an algorithm.",
    table: [["Server need", "Possible choice"], ["Interactive response", "Round Robin"], ["Short known jobs", "SJF"], ["Fair CPU sharing", "Fair scheduler"], ["Deadlines", "EDF"]]
  },
  {
    id: 5120, subject, marks: "5/6",
    q: "20. Explain how Earliest Deadline First (EDF) schedules real-time tasks.",
    a: "EDF is a dynamic-priority real-time algorithm. The scheduler runs the ready task whose deadline is nearest. If a new task arrives with an earlier deadline, it may preempt the running task. EDF can meet deadlines when the task workload is schedulable and execution requirements are known.",
    diagram: "Ready tasks with deadlines -> compare deadlines\n                                  |\n                     run earliest deadline first\n                                  |\n              new earlier deadline? -> preempt if needed"
  },
  {
    id: 5121, subject, marks: "5/6",
    q: "21. Examine x86-64 paging and explain how a virtual address is converted into a physical address.",
    a: "Paging divides virtual memory into pages and physical memory into frames. The CPU divides a virtual address into page-table indexes and an offset. The TLB is checked first. On a TLB miss, the hardware walks the page tables (commonly PML4 -> PDPT -> PD -> PT). The final entry gives the physical frame; combining that frame with the unchanged offset forms the physical address. Page tables also hold permissions and validity information.",
    diagram: "Virtual address: [PML4 | PDPT | PD | PT | offset]\n                         |\n                      TLB lookup\n                   hit /       \\ miss\n                      |         page-table walk\n                      +---- frame number\n                               |\nPhysical address:       [frame number | offset]"
  },
  {
    id: 5122, subject, marks: "5/6",
    q: "22. A computer has 8 GB RAM but processes need more memory. Explain how virtual memory handles this.",
    a: "Virtual memory gives processes a large virtual address space while RAM holds the pages currently needed. Other pages can remain on secondary storage. If a referenced page is absent, a page fault causes the OS to load it into RAM; if RAM is full, another page may be replaced. This supports large programs and multiple processes, but frequent disk paging can slow the system.",
    diagram: "Processes -> virtual address spaces -> page tables\n                                   |\n                              physical RAM\n                                   |\n                    disk/swap holds inactive pages"
  },
  {
    id: 5123, subject, marks: "5/6",
    q: "23. Analyze a system where most CPU time is spent swapping pages instead of executing processes.",
    a: "This is thrashing: the system spends more time moving pages between RAM and disk than executing useful work. Causes include too few frames, too many active processes, or a working set larger than available memory. Page faults and disk I/O rise while CPU utilization and throughput fall. Solutions include adding RAM, reducing the degree of multiprogramming, or using working-set/page-fault-frequency controls.",
    diagram: "Too few frames / too many processes\n                 |\n            Page faults rise\n                 |\n          Excessive page swapping\n                 |\n              Thrashing\n                 |\n      Lower CPU use and performance"
  },
  {
    id: 5124, subject, marks: "5/6",
    q: "24. Compare Optimal, FIFO, and LRU page replacement using four frames and the given reference string.",
    a: "Reference string: 1, 4, 2, 6, 4, 1, 5, 2, 7, 5, 3, 1. Number of frames: 4. F means page fault; H means page hit. Optimal replaces the page whose next use is farthest in the future (or that is never used again). FIFO replaces the oldest-loaded page. LRU replaces the least recently used page.",
    calculation: "FIFO (frames after each reference)\nRef | Frames       | F/H\n1   | 1 - - -      | F\n4   | 1 4 - -      | F\n2   | 1 4 2 -      | F\n6   | 1 4 2 6      | F\n4   | 1 4 2 6      | H\n1   | 1 4 2 6      | H\n5   | 5 4 2 6      | F\n2   | 5 4 2 6      | H\n7   | 5 7 2 6      | F\n5   | 5 7 2 6      | H\n3   | 5 7 3 6      | F\n1   | 5 7 3 1      | F\nFaults = 8; hits = 4\n\nOptimal: faults = 7; hits = 5\nLRU: faults = 9; hits = 3\nSummary: FIFO 8 faults, Optimal 7 faults, LRU 9 faults.\nOptimal's total is corrected from the supplied table after recounting the reference string."
  },
  {
    id: 5125, subject, marks: "5/6",
    q: "25. Explain demand paging and how memory virtualization improves physical-memory utilization.",
    a: "Demand paging loads a page into RAM only when it is needed. The OS checks the page table when a process requests a page. If the page is absent, a page fault occurs; the OS locates the page on disk, loads it into a free frame (or replaces a page if needed), updates the mapping, and resumes the process. This saves RAM, supports large programs, and allows more processes to remain active. Excessive faults cause slow disk access.",
    diagram: "Page request\n     |\nPage in RAM?\n  /       \\\nYes       No\n |         |\nContinue  Page fault\n             |\n       Load page from disk\n             |\n          Continue",
    calculation: "Example: A program has 100 pages but initially uses 10.\nDemand paging can load those 10 needed pages first instead of loading all 100."
  },
  {
    id: 5126, subject, marks: "5/6",
    q: "26. Explain Copy-on-Write when a parent and child process share memory pages.",
    a: "After fork(), parent and child can map the same physical pages. The OS marks them read-only. When either process writes to a shared page, a fault makes the OS create a private copy for that process. It then performs the write on the copy. COW saves memory and avoids unnecessary copying when pages are only read.",
    diagram: "fork() -> parent and child share read-only pages\n                         |\n                 child writes to page\n                         |\n                     page fault\n                         |\n                 OS copies that page\n                    /          \\\n             parent page    child copy"
  },
  {
    id: 5127, subject, marks: "5/6",
    q: "27. Explain how memory virtualization gives multiple processes separate virtual address spaces.",
    a: "Each process uses its own virtual addresses. The MMU translates them through that process's page tables into physical frames. The OS controls these mappings and permission bits, preventing one process from accessing another's protected pages. This provides isolation, security, and simpler program memory management.",
    diagram: "Process P1 -> virtual space 1 -> page table 1 --+\n                                                   +-> Physical RAM\nProcess P2 -> virtual space 2 -> page table 2 --+"
  },
  {
    id: 5128, subject, marks: "5/6",
    q: "28. Compare registers, caches, RAM, and disk in the memory hierarchy.",
    a: "Registers are inside the CPU and are the fastest, smallest storage. L1/L2/L3 caches hold recently or frequently used data and are very fast but small. RAM holds currently active programs and data; it is larger but slower than cache. HDD/SSD storage is non-volatile, much larger, and slower than RAM. Faster memory generally costs more per unit and has lower capacity.",
    diagram: "Fastest, smallest, highest cost per unit\n                 Registers\n                    |\n                 L1 cache\n                    |\n                 L2 cache\n                    |\n                 L3 cache\n                    |\n                   RAM\n                    |\n                 HDD / SSD\nSlowest, largest, lowest cost per unit",
    table: [["Level", "Relative speed", "Capacity"], ["Registers", "Fastest", "Tiny"], ["L1/L2/L3 cache", "Very fast", "Small"], ["RAM", "Medium", "Large"], ["Disk", "Slowest", "Very large"]]
  },
  {
    id: 5129, subject, marks: "5/6",
    q: "29. Explain how address-space abstraction provides memory protection and isolation.",
    a: "An address space is the range of addresses available to a process. Each process gets a separate virtual address space. The OS sets up page tables and the MMU translates addresses. Page-table permission bits specify whether pages may be read, written, or executed. Invalid or unauthorized access is blocked, protecting processes and the OS from one another.",
    diagram: "Process P1 -> Address space 1 --+\n                                  +-> OS/MMU -> Physical RAM\nProcess P2 -> Address space 2 --+\n\nPage-table permissions control read/write/execute access."
  },
  {
    id: 5130, subject, marks: "5/6",
    q: "30. Compare FIFO and LRU page replacement using three frames and the given reference string.",
    a: "Reference string: 3, 4, 7, 6, 1, 7, 6, 1, 2, 7, 2, 5, 3. Number of frames: 3. FIFO evicts the page loaded earliest; LRU evicts the page that has gone unused for the longest time.",
    calculation: "Ref | FIFO frames | F/H | LRU frames | F/H\n3   | 3 - -       | F   | 3 - -       | F\n4   | 3 4 -       | F   | 3 4 -       | F\n7   | 3 4 7       | F   | 3 4 7       | F\n6   | 6 4 7       | F   | 6 4 7       | F\n1   | 6 1 7       | F   | 6 1 7       | F\n7   | 6 1 7       | H   | 6 1 7       | H\n6   | 6 1 7       | H   | 6 1 7       | H\n1   | 6 1 7       | H   | 6 1 7       | H\n2   | 6 1 2       | F   | 6 1 2       | F\n7   | 7 1 2       | F   | 7 1 2       | F\n2   | 7 1 2       | H   | 7 1 2       | H\n5   | 7 5 2       | F   | 7 5 2       | F\n3   | 3 5 2       | F   | 3 5 2       | F\nTotal: FIFO = 9 faults; LRU = 9 faults. Both have 4 hits."
  },
  {
    id: 5131, subject, marks: "5/6",
    q: "31. Explain the Clock page-replacement algorithm using four frames and the given reference string.",
    a: "Reference string: 2, 3, 2, 1, 5, 2, 4, 5, 3, 2, 1, 4. Each frame has a reference bit. A hit sets its bit to 1. On a fault, the clock hand scans: a 1 is cleared and skipped; the first 0 is replaced, and the hand moves on.",
    calculation: "Ref | Frames after access | F/H\n2   | 2 - - -            | F\n3   | 2 3 - -            | F\n2   | 2 3 - -            | H\n1   | 2 3 1 -            | F\n5   | 2 3 1 5            | F\n2   | 2 3 1 5            | H\n4   | 4 3 1 5            | F\n5   | 4 3 1 5            | H\n3   | 4 3 1 5            | H\n2   | 4 3 2 5            | F\n1   | 4 1 2 5            | F\n4   | 4 1 2 5            | H\nTotal page faults = 7; hits = 5."
  },
  {
    id: 5132, subject, marks: "5/6",
    q: "32. Explain demand paging and memory virtualization with a suitable example.",
    a: "Demand paging loads pages into RAM when they are requested. The OS checks the page table; if the page is absent, a page fault causes it to be read from disk and mapped into a frame. Memory virtualization gives each process its own virtual space while the OS maps only needed pages to physical RAM. This saves RAM and supports large programs, though too many faults reduce performance.",
    diagram: "Program requests a page -> page-table check\n                               |\n                         page absent\n                               |\n                          page fault\n                               |\n                       load page from disk\n                               |\n                       map page in RAM\n                               |\n                       resume program",
    calculation: "Example: A 50-page program initially needs 5 pages.\nThe OS can load those 5 pages first and bring in other pages only when requested."
  },
  {
    id: 5133, subject, marks: "5/6",
    q: "33. Compare FFS, ext2, ext3, and ext4 by design, storage organization, and performance.",
    a: "FFS groups related data (classically in cylinder groups) to improve locality. ext2 is a simple Linux file system without journaling. ext3 adds journaling for improved recovery after a crash. ext4 adds extents, delayed allocation, larger file-system limits, and performance improvements. ext4 is generally the most feature-rich of these.",
    table: [["File system", "Main feature"], ["FFS", "Cylinder groups improve locality"], ["ext2", "Simple; no journaling"], ["ext3", "Journaling"], ["ext4", "Extents, delayed allocation, larger limits"]]
  },
  {
    id: 5134, subject, marks: "5/6",
    q: "34. Explain the sequence of operations when a client accesses a file through NFS.",
    a: "NFS lets a client access a remote directory as a mounted path.\n\n1. The client application requests a file.\n2. The NFS client sends the operation over the network.\n3. The NFS server checks the request and locates the file.\n4. The server reads or writes the file in its local file system.\n5. The server returns data or a result to the client.",
    diagram: "Client application -> NFS client -> Network -> NFS server\n                                                |\n                                         Server file system\n                                                |\n                                           File data\n\nResponse returns from server to client."
  },
  {
    id: 5135, subject, marks: "5/6",
    q: "35. Compare HDD, SSD, and NVMe storage by I/O performance and scheduling needs.",
    a: "HDDs use rotating disks and moving heads, so random access has seek and rotational delay; request ordering can reduce movement. SSDs use flash and have no moving parts, so seek-time optimization matters less. NVMe devices use PCIe and support parallel queues and high throughput, so scheduling overhead and parallelism matter.",
    table: [["Device", "Access characteristics", "Scheduling focus"], ["HDD", "Mechanical; slow random access", "Seek optimization"], ["SSD", "Flash; faster access", "Low overhead"], ["NVMe", "PCIe; parallel queues", "Parallelism and low overhead"]]
  },
  {
    id: 5136, subject, marks: "5/6",
    q: "36. Explain when Deadline and BFQ I/O schedulers are suitable.",
    a: "Deadline keeps separate request queues and assigns deadlines to reduce long waits and improve predictable response. It suits workloads that need bounded latency. BFQ (Budget Fair Queueing) assigns I/O budgets to processes to provide fairness and responsiveness, making it useful for interactive desktop workloads. The best choice depends on device and workload.",
    table: [["Scheduler", "Main focus", "Suitable workload"], ["Deadline", "Limit request delay", "Latency-sensitive I/O"], ["BFQ", "Fair I/O budgets", "Interactive workloads"]]
  },
  {
    id: 5137, subject, marks: "5/6",
    q: "37. Explain HDD, SSD, and NVMe performance differences and factors that affect I/O scheduler selection.",
    a: "HDD performance is affected by seek and rotational delays. SSDs remove mechanical delays and handle random access faster. NVMe uses PCIe and parallel queues for very high throughput. Scheduler selection should consider device type, sequential or random access, read/write mix, request size, latency target, fairness, and queue depth.",
    table: [["Device", "Main performance factor"], ["HDD", "Mechanical seek and rotation"], ["SSD", "Flash access and controller"], ["NVMe", "PCIe bandwidth and parallel queues"]]
  },
  {
    id: 5138, subject, marks: "5/6",
    q: "38. Explain the evolution from FFS to ext4 in storage organization and performance.",
    a: "FFS used cylinder groups to keep related data near each other. ext2 provided a basic Linux file system without journaling. ext3 added journaling to improve recovery. ext4 added extents, delayed allocation, and support for larger files and volumes. Each generation added storage-management or reliability improvements.",
    diagram: "FFS -> ext2 -> ext3 -> ext4\nLocality  Basic   Journaling  Extents and larger limits"
  },
  {
    id: 5139, subject, marks: "5/6",
    q: "39. Compare NFS and local file systems by access, performance, and resource needs.",
    a: "NFS stores files on a remote server and accesses them over a network. It supports sharing and centralized storage but depends on network availability and speed. A local file system stores files on a device attached to the computer and accesses it directly; its latency depends on the local storage device.",
    table: [["Feature", "NFS", "Local file system"], ["Storage", "Remote server", "Local device"], ["Network", "Required", "Not required"], ["Performance", "Depends on network/server", "Depends on local device"], ["Sharing", "Convenient across clients", "Usually local"]]
  },
  {
    id: 5140, subject, marks: "5/6",
    q: "40. Explain file-system organization using directory hierarchy, superblock, inodes, and data blocks.",
    a: "A directory maps names to inode numbers. An inode stores metadata and references to the file's data blocks. Data blocks contain the file contents. The superblock stores file-system-wide information such as size, block counts, and free-space details.",
    diagram: "Superblock -> file-system-wide information\n\nDirectory name -> inode number -> data-block addresses -> file contents"
  },
  {
    id: 5141, subject, marks: "5/6",
    q: "41. Explain the structures used when a user opens a file through a directory.",
    a: "1. The program calls open() with a path.\n2. The OS searches directory entries for the name.\n3. The directory entry identifies the inode.\n4. The inode provides metadata and data-block locations.\n5. The OS reads the requested data and returns a file descriptor to the program.",
    diagram: "open(\"file.txt\") -> directory lookup -> inode\n                                      |\n                               data-block addresses\n                                      |\n                                  file data"
  },
  {
    id: 5142, subject, marks: "5/6",
    q: "42. Compare Direct I/O, Buffered I/O, and Memory-Mapped I/O.",
    a: "Direct I/O transfers between application buffers and storage while bypassing the normal page cache; it can suit large aligned database I/O. Buffered I/O uses the page cache and is a good general-purpose choice, especially for repeated access. Memory-mapped I/O maps file contents into virtual memory and supports convenient random access. Performance depends on workload and implementation.",
    diagram: "Direct:         Application <-> Storage\nBuffered:       Application <-> Page cache <-> Storage\nMemory-mapped:  Application <-> Virtual memory mapping <-> File",
    table: [["Method", "Access path", "Common use"], ["Direct I/O", "Application buffer to storage", "Large aligned transfers"], ["Buffered I/O", "Through page cache", "General and repeated file access"], ["Memory-mapped", "File mapped into virtual memory", "Convenient random access"]]
  },
  {
    id: 5143, subject, marks: "5/6",
    q: "43. Compare sequential and random workloads and explain how they affect I/O method selection.",
    a: "Sequential workloads access adjacent data in order, such as reading a movie file; large buffered transfers are often suitable. Random workloads access scattered locations, such as database lookups; memory mapping or direct I/O may suit them depending on access patterns and cache behavior. HDDs benefit more from sequential ordering than SSDs or NVMe devices.",
    table: [["Workload", "Access pattern", "Possible choice"], ["Sequential", "Adjacent data in order", "Buffered I/O / large transfers"], ["Random", "Scattered locations", "Memory-mapped or direct I/O, as suitable"]]
  },
  {
    id: 5144, subject, marks: "5/6",
    q: "44. Explain how the page cache affects buffered I/O during repeated file reads.",
    a: "The page cache is RAM used by the OS to keep recently accessed file data. On a read, the OS checks the cache first. A cache hit returns data from RAM; a miss reads data from storage and may place it in the cache. Repeated reads can therefore avoid storage access and become faster, though cache capacity and memory pressure affect results.",
    diagram: "Read request -> page-cache lookup\n                    /          \\\n                 hit            miss\n                  |               |\n             return RAM       read storage\n                                  |\n                           store in cache\n                    \\          /\n                    return data"
  }
];
