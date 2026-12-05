import { subjects } from "./data.js";

const s = subjects[3]; // Operating Systems

export const os2 = [
  // Process and scheduling questions
  {
    id: 1101, subject: s, marks: 2,
    q: "Mention the purpose of efficient resource allocation in an operating system.",
    a: "Efficient resource allocation distributes resources such as CPU time, memory, and I/O devices among processes.\n\nPurpose:\n• Improves system performance.\n• Avoids resource wastage.\n• Ensures fair use of resources."
  },
  {
    id: 1102, subject: s, marks: 2,
    q: "Compare the capabilities of early operating systems with modern operating systems.",
    a: "• Early operating systems supported one task at a time and had limited memory and processing capabilities.\n• Modern operating systems support multitasking, multiprocessing, multithreading, security, and networking."
  },
  {
    id: 1103, subject: s, marks: 2,
    q: "Illustrate the switching between user mode and kernel mode during a system call.",
    a: "A user program requests an operating-system service by making a system call.\n\n1. The program runs in user mode.\n2. The system call transfers control to kernel mode.\n3. The operating system performs the requested operation.\n4. Control returns to user mode.\n\nFlow:\n```\nUser program runs in user mode\n             ↓\nSystem call occurs\n             ↓\nOperating system runs in kernel mode\n             ↓\nService completes\n             ↓\nProgram resumes in user mode\n```"
  },
  {
    id: 1104, subject: s, marks: 2,
    q: "State the meaning of soft CPU affinity and hard CPU affinity.",
    a: "• Soft CPU affinity: The operating system tries to run a process on the same CPU, but it may move the process to another CPU.\n• Hard CPU affinity: A process is restricted to a specific CPU or a selected set of CPUs."
  },
  {
    id: 1105, subject: s, marks: 2,
    q: "Identify the functions performed by the long-term scheduler and the short-term scheduler.",
    a: "• Long-term scheduler: Selects processes from the job pool and loads them into main memory.\n• Short-term scheduler: Selects a process from the ready queue and allocates the CPU to it."
  },
  {
    id: 1106, subject: s, marks: 2,
    q: "Name any four criteria used to evaluate CPU scheduling algorithms.",
    a: "1. CPU utilization\n2. Throughput\n3. Turnaround time\n4. Waiting time"
  },
  {
    id: 1107, subject: s, marks: 2,
    q: "Examine the reliability characteristics of microkernels in comparison with monolithic kernels.",
    a: "• Microkernel: More reliable because only essential services run in kernel mode. Failures in other services are less likely to crash the entire system.\n• Monolithic kernel: Most operating-system services run in kernel mode. A failure in one service can affect the entire system."
  },
  {
    id: 1108, subject: s, marks: 2,
    q: "State the purpose of maintaining process context during context switching.",
    a: "Process context stores the current state of a process, such as CPU registers, the program counter, and the stack pointer.\n\nPurpose: It allows the process to resume execution from where it was stopped."
  },
  {
    id: 1109, subject: s, marks: 2,
    q: "Outline the procedure for removing zombie processes.",
    a: "1. The parent process calls wait() or waitpid().\n2. The operating system collects the child process's exit status.\n3. The zombie's entry is removed from the process table."
  },
  {
    id: 1110, subject: s, marks: 2,
    q: "Illustrate the importance of CPU affinity in improving scheduling performance.",
    a: "CPU affinity keeps a process running on the same CPU whenever possible.\n\nImportance:\n• Improves cache performance.\n• Reduces cache misses.\n• Reduces unnecessary process migration.\n• Can improve scheduling efficiency."
  },
  {
    id: 1111, subject: s, marks: 2,
    q: "Summarize the concept of context switching in operating systems.",
    a: "Context switching saves the state of the currently running process and loads the state of another process. It allows multiple processes to share the CPU."
  },
  {
    id: 1112, subject: s, marks: 2,
    q: "Identify the outcome of choosing a very small time quantum in Round Robin scheduling.",
    a: "• Causes frequent context switches.\n• Increases CPU overhead.\n• Reduces CPU efficiency.\n• Gives processes more frequent turns and can improve response time."
  },
  {
    id: 1113, subject: s, marks: 2,
    q: "Summarize the contribution of the POSIX thread API to multithreaded programming.",
    a: "The POSIX thread API (Pthreads) provides standard functions to create, manage, synchronize, and terminate threads. It supports multithreaded programming."
  },
  {
    id: 1114, subject: s, marks: 2,
    q: "Illustrate the use of a trap instruction in switching to kernel mode.",
    a: "A trap instruction transfers control from user mode to kernel mode.\n\n1. A user program executes a trap instruction.\n2. The CPU switches to kernel mode.\n3. The operating system performs the requested service.\n4. Control returns to user mode.\n\nFlow:\n```\nUser program\n     ↓ trap instruction\nKernel mode\n     ↓ OS performs service\nReturn to user mode\n```"
  },
  {
    id: 1115, subject: s, marks: 2,
    q: "Discuss the information maintained by task_struct for process management.",
    a: "task_struct is a Linux kernel data structure that stores process information, such as:\n1. Process ID (PID).\n2. Process state.\n3. CPU registers and scheduling information.\n4. Memory-management details.\n5. File information.\n6. Parent and child process details."
  },
  {
    id: 1116, subject: s, marks: 2,
    q: "Outline the concept of cache affinity and its role in CPU scheduling.",
    a: "Cache affinity means keeping a process on the same CPU where it previously ran.\n\nRole:\n• Reuses data already stored in that CPU's cache.\n• Reduces cache misses.\n• Can improve execution speed and scheduling performance."
  },
  {
    id: 1117, subject: s, marks: 2,
    q: "Identify the key features of SJF and Round Robin scheduling algorithms.",
    a: "SJF (Shortest Job First):\n• Selects the process with the shortest CPU burst time.\n• Can minimize average waiting time.\n• Longer processes may experience starvation.\n\nRound Robin (RR):\n• Each process gets a fixed time quantum.\n• Processes run in circular order.\n• Provides fair CPU sharing."
  },
  {
    id: 1118, subject: s, marks: 2,
    q: "Illustrate how sleeping and waking up support process scheduling.",
    a: "• Sleeping: A process enters the waiting state while it waits for an event or I/O operation.\n• Waking up: When the event occurs, the process returns to the ready queue.\n\nThis lets the CPU run other ready processes while the first process waits."
  },

  // Memory and file-system questions
  {
    id: 1121, subject: s, marks: 2,
    q: "Describe the purpose and advantages of multi-level page tables in memory management.",
    a: "Multi-level page tables divide one large page table into smaller levels.\n\nAdvantages:\n• Reduce page-table memory usage.\n• Support large virtual address spaces.\n• Allocate page-table memory only when needed."
  },
  {
    id: 1122, subject: s, marks: 2,
    q: "Summarize memory-mapped files and their benefits in memory management.",
    a: "Memory-mapped files map a file directly into a process's virtual memory.\n\nBenefits:\n• Can make file access faster.\n• Reduce unnecessary data copying.\n• Allow multiple processes to share file data."
  },
  {
    id: 1123, subject: s, marks: 2,
    q: "Outline the working-set model used in memory management.",
    a: "The working-set model tracks the pages recently used by a process within a fixed time window (Δ). It helps prevent thrashing by ensuring that enough pages are available in memory."
  },
  {
    id: 1124, subject: s, marks: 2,
    q: "Distinguish the characteristics of file abstraction and raw block devices.",
    a: "• File abstraction: Provides data access through filenames and file operations such as read and write.\n• Raw block device: Provides direct access to storage blocks without using the file-system abstraction."
  },
  {
    id: 1125, subject: s, marks: 2,
    q: "Summarize the directory hierarchy and its organization as a tree of inodes.",
    a: "A directory hierarchy organizes files and directories in a tree structure. Directory entries map filenames to inode numbers. An inode stores file metadata and information about the file's data blocks."
  },
  {
    id: 1126, subject: s, marks: 2,
    q: "State the significance of FFS in classical file-system design.",
    a: "FFS (Fast File System) improved traditional UNIX file-system performance by organizing data efficiently on disk. It uses techniques such as block grouping and cylinder groups to reduce disk access time."
  },
  {
    id: 1127, subject: s, marks: 2,
    q: "Describe the role of huge pages in improving virtual memory management.",
    a: "Huge pages are larger than normal memory pages.\n\nBenefits:\n• Reduce the number of page-table entries.\n• Can reduce TLB misses.\n• May improve memory-access performance."
  },
  {
    id: 1128, subject: s, marks: 2,
    q: "Summarize the /proc filesystem and its memory-related information in Linux.",
    a: "The /proc filesystem is a virtual Linux filesystem that provides information about running processes and system resources.\n\nMemory-related files include:\n• /proc/meminfo — system memory details.\n• /proc/[pid]/maps — a process's memory mappings.\n• /proc/[pid]/status — process status and memory statistics."
  },
  {
    id: 1129, subject: s, marks: 2,
    q: "Outline the characteristics of RAM in the computer memory hierarchy.",
    a: "RAM (Random Access Memory) is the computer's main memory.\n\nCharacteristics:\n• Volatile memory.\n• Fast read and write operations.\n• Stores currently running programs and data.\n• Slower than CPU cache but faster than secondary storage."
  },
  {
    id: 1130, subject: s, marks: 2,
    q: "Summarize the major features of ext2, ext3, and ext4 file systems.",
    a: "• ext2: Traditional Linux file system without journaling.\n• ext3: Adds journaling to support recovery after a crash.\n• ext4: Supports extents, large file systems, and performance improvements."
  },
  {
    id: 1131, subject: s, marks: 2,
    q: "Classify the major Linux I/O schedulers based on their characteristics.",
    a: "1. NOOP: Performs simple I/O request handling with minimal overhead.\n2. Deadline: Uses deadlines to reduce I/O starvation.\n3. CFQ: Distributes disk I/O fairly among processes."
  },
  {
    id: 1132, subject: s, marks: 2,
    q: "Summarize the concept of multiple-process access to a shared file.",
    a: "Multiple processes can access the same file. File-sharing mechanisms and locking techniques help prevent conflicts and maintain consistency."
  },
  {
    id: 1133, subject: s, marks: 2,
    q: "Classify L1, L2, and L3 caches based on their characteristics.",
    a: "• L1 cache: Smallest and fastest cache, located inside a CPU core.\n• L2 cache: Larger than L1 but slower.\n• L3 cache: Larger than L2, slower, and commonly shared among CPU cores."
  },
  {
    id: 1134, subject: s, marks: 2,
    q: "Summarize the advantages of multi-level page tables compared with single-level page tables.",
    a: "• Reduce page-table memory usage.\n• Support large virtual address spaces.\n• Allocate page-table memory only when required.\n• Work efficiently with sparse address spaces."
  },
  {
    id: 1135, subject: s, marks: 2,
    q: "Compare the FIFO and LRU page replacement algorithms based on their characteristics.",
    a: "• FIFO (First In First Out): Replaces the page that entered memory first.\n• LRU (Least Recently Used): Replaces the page that has not been used for the longest time.\n• LRU often performs better than FIFO because it considers recent page usage."
  },
  {
    id: 1136, subject: s, marks: 2,
    q: "Summarize the main characteristics of a file as a stream of bytes.",
    a: "A file viewed as a stream of bytes is a sequence of bytes stored in a file.\n\nCharacteristics:\n• Data can be accessed sequentially or randomly.\n• The operating system does not interpret the file's internal data structure.\n• Files can store text, images, audio, and other data."
  },
  {
    id: 1137, subject: s, marks: 2,
    q: "Outline the purpose of I/O scheduling in Linux.",
    a: "I/O scheduling organizes disk read and write requests.\n\nPurpose:\n• Reduce disk access time.\n• Improve I/O performance.\n• Provide fair access to storage devices.\n• Reduce waiting time."
  },
  {
    id: 1138, subject: s, marks: 2,
    q: "Describe multiple-process access to a file.",
    a: "Multiple processes can read or write the same file. Shared locks and exclusive locks can control access and help prevent data inconsistency."
  }
];