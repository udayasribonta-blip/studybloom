import { subjects } from "./data.js";

const s = subjects[1];

export const iot56 = [
  {
    id: 501,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "What are the GPIO configuration parameters and their significance?",
    a: `• Mode selects input, output, alternate function, or analog operation.
• Output type selects push-pull or open-drain. Open-drain needs a pull-up for a HIGH level.
• Speed controls how quickly the pin switches.
• Pull-up/pull-down keeps an input at a stable level.
• Alternate function connects a pin to a peripheral such as UART or a timer.
Flow:
\`\`\`
Select GPIO mode
       ↓
Select output type
       ↓
Set speed and pull-up/pull-down
       ↓
Select alternate function, if needed
       ↓
GPIO pin connects to the circuit
\`\`\``
  },
  {
    id: 502,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "Explain the ARM Cortex processor families: Cortex-A, Cortex-R, and Cortex-M.",
    a: `• Cortex-A: High-performance processors for complex applications and operating systems.
• Cortex-R: Processors for fast, predictable real-time applications.
• Cortex-M: Low-power processors for microcontrollers and embedded control.
Flow:
\`\`\`
Choose processor family
   ├── Cortex-A → Complex applications
   ├── Cortex-R → Real-time systems
   └── Cortex-M → Microcontrollers
\`\`\``
  },
  {
    id: 503,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "Explain Input Capture mode with suitable applications.",
    a: `• Input Capture measures the timing of an external signal.
• When an input edge arrives, the timer copies CNT into a CCR register.
• Subtracting captured values gives the elapsed timer counts.
• It can measure frequency, pulse width, motor speed, and sensor pulses.
Flow:
\`\`\`
Input edge arrives
       ↓
Timer captures CNT value into CCR
       ↓
Read CCR values
       ↓
Calculate period or pulse width
       ↓
Find signal frequency or speed
\`\`\``
  },
  {
    id: 504,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "Discuss a complete IoT control example using ADC, Timer, and PWM.",
    a: `Example: IoT fan controlled by temperature.
• The temperature sensor provides an analog voltage.
• The ADC converts it into a digital value.
• A timer starts ADC readings at regular intervals.
• Firmware calculates the required fan speed.
• PWM controls the fan through a suitable driver.
• IoT sends readings and receives updated settings.
Flow:
\`\`\`
Temperature sensor
       ↓
ADC reads temperature
       ↓
Firmware calculates fan speed
       ↓
Timer generates PWM
       ↓
Driver controls fan
       ↓
IoT sends readings and receives settings
\`\`\``
  },
  {
    id: 505,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "Explain the PLL architecture and describe the PLL output frequency formula.",
    a: `• A PLL uses a reference clock to generate another clock frequency.
• Its main parts include dividers, a phase detector, a filter, and a voltage-controlled oscillator (VCO).
Formulas:
\`\`\`
fPLL input = fIN / M
fVCO      = fPLL input × N
fOUT      = fVCO / P
\`\`\`
Flow:
\`\`\`
Input clock
    ↓
Input divider M
    ↓
Phase detector and filter
    ↓
VCO generates a faster clock
    ↓
Output divider P
    ↓
PLL output clock
\`\`\``
  },
  {
    id: 506,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "Discuss STM32 microcontroller architecture with its major peripheral blocks.",
    a: `• CPU executes instructions.
• Flash stores the program.
• SRAM stores working data.
• RCC controls clocks and resets.
• Peripherals include GPIO, timers, ADC, communication interfaces, DMA, and interrupts.
Flow:
\`\`\`
Clock sources
     ↓
RCC and PLL
     ↓
CPU ─── Memory: Flash and SRAM
     ↓
Bus system
 ├── GPIO
 ├── Timers
 ├── ADC
 ├── UART / SPI / I²C
 └── DMA and interrupts
\`\`\``
  },
  {
    id: 507,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "Discuss the STM32H7 clock tree and the role of bus prescalers.",
    a: `• RCC selects a clock source and configures PLLs.
• SYSCLK passes through the AHB prescaler to make HCLK.
• APB prescalers divide HCLK to create peripheral clocks.
• Prescalers help keep bus and peripheral clocks within their limits.
Flow:
\`\`\`
HSE / HSI / CSI clock source
             ↓
            PLL
             ↓
           SYSCLK
             ↓
       AHB prescaler
             ↓
            HCLK
        ┌────┼─────┐
        ↓    ↓     ↓
      AHB   APB1  APB2
           PCLK1  PCLK2
\`\`\``
  },
  {
    id: 508,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "Compare Cache and Tightly Coupled Memory (TCM) in Cortex-M7.",
    a: `• Cache stores copies of recently used data; TCM is dedicated fast memory.
• Cache access time can vary; TCM access is predictable.
• Cache suits general code and data; TCM suits time-critical code and data.
• Cache handling is mostly automatic; software places data in TCM.
• DMA may require cache maintenance when it uses cacheable memory.
• TCM capacity is limited.
Flow:
\`\`\`
General memory → Cache → Cortex-M7
TCM memory     → Dedicated TCM port → Cortex-M7
\`\`\``,
    table: [
      ["Feature", "Cache", "TCM"],
      ["Purpose", "Copies of recently used data", "Dedicated fast memory"],
      ["Access time", "Can vary", "Predictable"],
      ["Best for", "General code and data", "Time-critical code and data"],
      ["Software handling", "Mostly automatic", "Software places data there"]
    ]
  },
  {
    id: 509,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "Explain Output Compare mode with suitable applications.",
    a: `• The timer compares CNT with a value stored in CCR.
• When they match, the timer can change an output pin or trigger an interrupt.
• It is used for timed events, pulses, and stepper motor control.
Flow:
\`\`\`
Timer counter CNT counts
          ↓
CNT reaches CCR value
          ↓
Compare event occurs
   ├── Change output pin
   ├── Generate interrupt
   └── Request DMA
\`\`\``
  },
  {
    id: 510,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "Explain the Cortex-M7 clock sources HSE, HSI, CSI, LSE, and LSI.",
    a: `• HSE: External high-speed clock; often accurate.
• HSI: Internal high-speed clock; starts quickly.
• CSI: Internal clock source on supported STM32H7 models.
• LSE: External low-speed clock, commonly used for RTC.
• LSI: Internal low-speed clock, often used for watchdogs.
Flow:
\`\`\`
HSE / HSI / CSI → RCC and PLL → System or peripheral clocks
LSE → RTC
LSI → Watchdog and low-speed functions
\`\`\``
  },
  {
    id: 511,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "How do you debug STM32 GPIO, ADC, Timer, and PWM problems?",
    a: `1. Check the MCU, pinout, wiring, and clock setup.
2. For GPIO, check mode and alternate-function selection.
3. For ADC, check channel, reference voltage, and sampling settings.
4. For timers, check timer clock, PSC, and ARR.
5. For PWM, check channel, CCR, polarity, and pin setup.
6. Measure the signal and change one setting at a time.
Flow:
\`\`\`
Identify the problem
        ↓
Check clocks and pin setup
        ↓
Check peripheral registers
        ↓
Verify calculations
        ↓
Measure the signal
        ↓
Change one setting and retest
\`\`\``
  },
  {
    id: 512,
    subject: s,
    marks: "5/6",
    topic: "Interrupts & PID",
    q: "What are NVIC priority levels, interrupt nesting, and the interrupt processing sequence?",
    a: `• NVIC manages and dispatches interrupts.
• Usually, a smaller priority number means a higher-priority interrupt.
• A higher-priority interrupt can interrupt a lower-priority handler.
• The CPU saves its current state, runs the handler, then resumes the program.
• Keep interrupt handlers short.
Flow:
\`\`\`
Peripheral event occurs
        ↓
Interrupt becomes pending
        ↓
NVIC checks priority
        ↓
CPU saves current state
        ↓
Interrupt handler runs
        ↓
Handler clears interrupt source
        ↓
CPU restores state and resumes program
\`\`\``
  },
  {
    id: 513,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "Demonstrate generating a 480 MHz SYSCLK from a 25 MHz HSE source.",
    a: `Given: fHSE = 25 MHz, M = 5, N = 192, P = 2.

Step 1: Calculate PLL input frequency.
\`\`\`
fPLL input = fHSE / M
           = 25 / 5
           = 5 MHz
\`\`\`

Step 2: Calculate VCO frequency.
\`\`\`
fVCO = fPLL input × N
     = 5 × 192
     = 960 MHz
\`\`\`

Step 3: Calculate SYSCLK.
\`\`\`
fSYSCLK = fVCO / P
        = 960 / 2
        = 480 MHz
\`\`\`

Answer: The calculated SYSCLK is 480 MHz. Confirm the selected MCU supports this clock and configure voltage, Flash wait states, and bus prescalers.`
  },
  {
    id: 514,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "Discuss the practical workflow from CubeMX configuration to firmware implementation.",
    a: `1. Select the MCU or board.
2. Set pins and clocks.
3. Configure peripherals, DMA, and interrupts.
4. Generate the code.
5. Add application logic.
6. Build, flash, debug, and test.
Flow:
\`\`\`
Select MCU
    ↓
Configure pins and clocks
    ↓
Configure peripherals
    ↓
Generate code
    ↓
Add application firmware
    ↓
Build and flash
    ↓
Debug and test
\`\`\``
  },
  {
    id: 515,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "Explain STM32 timer subsystems and classify timers.",
    a: `• Basic timers provide a time base and update events.
• General-purpose timers support input capture, output compare, and PWM.
• Advanced-control timers support motor-control PWM and fault handling.
• Low-power timers operate in supported low-power modes.
• High-resolution timers provide fine PWM timing on selected models.
• Common registers: CNT = counter, PSC = prescaler, ARR = period, CCR = capture/compare.`,
    table: [
      ["Timer type", "Main use"],
      ["Basic timer", "Time base and update events"],
      ["General-purpose timer", "Input capture, output compare, and PWM"],
      ["Advanced-control timer", "Motor-control PWM and fault handling"],
      ["Low-power timer", "Timing in supported low-power modes"],
      ["High-resolution timer", "Fine PWM timing on selected models"]
    ]
  },
  {
    id: 516,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "How do Cortex-M7 features improve application performance?",
    a: `• Pipeline and instruction paths help instructions execute efficiently.
• Cache can reduce average memory access time.
• TCM gives predictable access for critical code.
• FPU speeds up floating-point calculations.
• DSP instructions help signal-processing tasks.
• Actual performance depends on memory and software configuration.
Flow:
\`\`\`
Pipeline + Cache + TCM + FPU + DSP instructions
                         ↓
              Faster application execution
\`\`\``
  },
  {
    id: 517,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "Explain ADC architecture and ADC voltage conversion.",
    a: `• ADC selects an input, samples it, and converts it into a digital value.
• The result is stored in a register or transferred using DMA.

Formula:
\`\`\`
Vin ≈ (ADC code × VREF) / (2^N − 1)
\`\`\`

Given: 12-bit ADC, VREF = 3.3 V, ADC code = 2048.

Step 1: Find the maximum ADC code.
\`\`\`
Maximum code = 2^12 − 1
             = 4095
\`\`\`

Step 2: Calculate input voltage.
\`\`\`
Vin ≈ (2048 × 3.3) / 4095
    ≈ 1.65 V
\`\`\`

Answer: The input voltage is approximately 1.65 V.
Flow:
\`\`\`
Analog input
     ↓
Input selection
     ↓
Sample and hold
     ↓
ADC conversion
     ↓
Digital result
\`\`\``
  },
  {
    id: 518,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "Explain the System Tick timer and its applications.",
    a: `• SysTick is a 24-bit down-counter in Cortex-M processors.
• It can generate regular interrupts.
• It is used for OS ticks, delays, and timeouts.

Formula:
\`\`\`
LOAD = (Clock frequency × Tick period) − 1
\`\`\`

Given: Clock frequency = 100 MHz, tick period = 1 ms.

Step 1: Convert the values.
\`\`\`
100 MHz = 100,000,000 Hz
1 ms = 0.001 seconds
\`\`\`

Step 2: Calculate LOAD.
\`\`\`
LOAD = (100,000,000 × 0.001) − 1
     = 100,000 − 1
     = 99,999
\`\`\`

Answer: Set LOAD to 99,999 to generate a 1 ms tick.
Flow:
\`\`\`
Load counter value
       ↓
SysTick counts down
       ↓
Counter reaches zero
       ↓
Interrupt or system tick occurs
\`\`\``
  },
  {
    id: 519,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "Demonstrate PWM generation and sketch an 80% duty-cycle signal.",
    a: `Given: ARR = 999, CCR = 800.

Formula:
\`\`\`
Duty cycle = CCR / (ARR + 1) × 100%
\`\`\`

Step 1: Substitute the values.
\`\`\`
Duty cycle = 800 / (999 + 1) × 100%
           = 800 / 1000 × 100%
           = 80%
\`\`\`

Answer: The output is active for 80% of the period and inactive for 20%.
Flow:
\`\`\`
Timer counts from 0 to ARR
          ↓
CNT is compared with CCR
          ↓
Output switches at compare value
          ↓
Counter reaches ARR and starts next period

80% duty-cycle signal:
HIGH  ┌────────┐        ┌────────┐
      │        │        │        │
LOW ──┘        └────────┘        └──
       80% high   20% low
\`\`\``
  },
  {
    id: 520,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "Interpret the Cortex-M7 bus architecture and memory interfaces.",
    a: `• Separate instruction and data paths let the core access both in parallel.
• AXI/AHB connects the core to the MCU system.
• ITCM and DTCM provide fast, predictable memory access.
• The bus connects the CPU, memory, DMA, and peripherals.
• Cache can speed up access to slower memory.
Flow:
\`\`\`
Instruction path → Cache / ITCM ─┐
                                 ├→ Cortex-M7 core
Data path        → Cache / DTCM ─┘
                                         ↓
                                     System bus
                                         ↓
                                Memory / DMA / peripherals
\`\`\``
  },
  {
    id: 521,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "Explain Peripheral Prescalers.",
    a: `• A prescaler divides a clock to make it slower.
• The AHB prescaler creates HCLK from SYSCLK.
• APB prescalers create peripheral clocks from HCLK.
• Prescalers help meet clock limits and set peripheral timing.
Flow:
\`\`\`
SYSCLK
   ↓
AHB prescaler
   ↓
HCLK
   ↓
APB prescaler
   ↓
Peripheral clock
\`\`\``
  },
  {
    id: 522,
    subject: s,
    marks: "5/6",
    topic: "Motor Drives & CAN",
    q: "Apply Advanced-Control Timer features for motor control.",
    a: `• Advanced timers generate synchronized PWM.
• Complementary outputs control paired switches.
• Dead time prevents paired switches from turning on together.
• Break input can force outputs safe during a fault.
• Encoder and Hall features can measure motor position and speed.
Flow:
\`\`\`
Current / position sensors
          ↓
Control program
          ↓
Advanced timer creates PWM
          ↓
Motor driver
          ↓
Motor
          └── Sensor feedback returns to control program

Fault signal → Break input → Safe timer outputs
\`\`\``
  },
  {
    id: 523,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "For HSE = 8 MHz, SYSCLK = 120 MHz, AHB PSC = 1, APB1 PSC = 2, and APB2 PSC = 8, calculate HCLK, PCLK1, and PCLK2. Assume PLL multiplier = 8.",
    a: `Given: SYSCLK = 120 MHz, AHB prescaler = 1, APB1 prescaler = 2, APB2 prescaler = 8.

Step 1: Calculate HCLK.
\`\`\`
HCLK = SYSCLK / AHB prescaler
     = 120 / 1
     = 120 MHz
\`\`\`

Step 2: Calculate PCLK1.
\`\`\`
PCLK1 = HCLK / APB1 prescaler
      = 120 / 2
      = 60 MHz
\`\`\`

Step 3: Calculate PCLK2.
\`\`\`
PCLK2 = HCLK / APB2 prescaler
      = 120 / 8
      = 15 MHz
\`\`\`

Answer: HCLK = 120 MHz, PCLK1 = 60 MHz, and PCLK2 = 15 MHz.

Check: 8 MHz × 8 = 64 MHz, not 120 MHz. The stated HSE, PLL multiplier, and SYSCLK do not match, so verify the PLL settings.`
  },
  {
    id: 524,
    subject: s,
    marks: "5/6",
    topic: "STM32",
    q: "Demonstrate timer architecture and PWM calculation using PSC, ARR, and CCR registers.",
    a: `Given: fTIM = 84 MHz, PSC = 83, ARR = 999, CCR = 800.

Step 1: Calculate counter frequency.
\`\`\`
fCNT = fTIM / (PSC + 1)
     = 84,000,000 / (83 + 1)
     = 84,000,000 / 84
     = 1,000,000 Hz
     = 1 MHz
\`\`\`

Step 2: Calculate update frequency.
\`\`\`
fupdate = fCNT / (ARR + 1)
        = 1,000,000 / (999 + 1)
        = 1,000 Hz
        = 1 kHz
\`\`\`

Step 3: Calculate the period.
\`\`\`
T = 1 / fupdate
  = 1 / 1000
  = 0.001 seconds
  = 1 ms
\`\`\`

Step 4: Calculate PWM duty cycle.
\`\`\`
Duty cycle = CCR / (ARR + 1) × 100%
           = 800 / (999 + 1) × 100%
           = 800 / 1000 × 100%
           = 80%
\`\`\`

Answer: Counter frequency = 1 MHz, update frequency = 1 kHz, period = 1 ms, and duty cycle = 80%.`
  }
];