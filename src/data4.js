import { subjects } from "./data.js";

const s = subjects[1]; // IoT

export const iot4 = [
  {
    id: 301, subject: s, marks: 4, topic: "STM32",
    q: "Discuss the structure of the vector table.",
    a: "• The vector table is a list of addresses stored in memory.\n• Its first entry stores the initial stack pointer.\n• Other entries point to exception and interrupt handlers.\n• Example: When a timer interrupt occurs, the processor finds the timer handler’s address in the table.\nFlow:\n```\nInterrupt occurs\n       ↓\nProcessor checks vector table\n       ↓\nFinds the handler address\n       ↓\nRuns the handler\n```"
  },
  {
    id: 302, subject: s, marks: 4, topic: "STM32",
    q: "What is the ADC workflow in an IoT node?",
    a: "• A sensor produces an analog voltage.\n• The ADC converts the voltage into a digital number.\n• The microcontroller processes the number.\n• Example: A temperature reading is sent to the cloud through Wi-Fi.\nFlow:\n```\nSensor\n   ↓\nADC\n   ↓\nMicrocontroller\n   ↓\nNetwork\n   ↓\nCloud\n```"
  },
  {
    id: 303, subject: s, marks: 4, topic: "STM32",
    q: "Discuss the advantages of NVIC.",
    a: "• NVIC manages interrupts for the processor.\n• It assigns priorities to interrupts.\n• A high-priority interrupt can interrupt a low-priority one.\n• Example: A motor-fault interrupt can be handled before a timer interrupt.\nFlow:\n```\nInterrupts occur\n       ↓\nNVIC checks priorities\n       ↓\nHighest-priority interrupt is selected\n       ↓\nProcessor runs its handler\n```"
  },
  {
    id: 304, subject: s, marks: 4, topic: "STM32",
    q: "Explain different GPIO modes available in STM32.",
    a: "• Input mode: Reads a signal. Example: reads a button.\n• Output mode: Sets a pin HIGH or LOW. Example: controls an LED.\n• Alternate-function mode: Connects a pin to a peripheral. Example: UART communication.\n• Analog mode: Connects a pin to an analog function. Example: reads a sensor using ADC.\nFlow:\n```\nSelect GPIO pin\n       ↓\nChoose its mode\n       ↓\nUse it for input, output, peripheral, or analog signal\n```"
  },
  {
    id: 305, subject: s, marks: 4, topic: "STM32",
    q: "Explain the role of PLL1, PLL2 and PLL3 in STM32H7.",
    a: "• PLLs generate clock signals from sources such as HSE or HSI.\n• PLL1 mainly supplies the system clock for the CPU and buses.\n• PLL2 and PLL3 can supply clocks to peripherals.\n• Example: The CPU and a peripheral can receive different clock speeds.\nFlow:\n```\nHSE or HSI\n     ↓\n   PLLs\n  ↙  ↓  ↘\nCPU  Buses  Peripherals\n```"
  },
  {
    id: 306, subject: s, marks: 4, topic: "STM32",
    q: "Identify when you would prefer HSE clock over HSI clock on the basis of application.",
    a: "• HSE uses an external crystal or clock source.\n• HSI is built into the STM32 chip.\n• Choose HSE when the application needs a more accurate or stable clock.\n• Example: Use HSE for an application with strict timing needs; use HSI for a simple project.\nFlow:\n```\nNeed a more accurate clock?\n       ↓\n      Yes → Use HSE\n       ↓\n      No  → HSI may be suitable\n```"
  },
  {
    id: 307, subject: s, marks: 4, topic: "STM32",
    q: "Describe HAL API functions used for GPIO operations.",
    a: "• HAL_GPIO_Init() sets the pin mode and configuration.\n• HAL_GPIO_WritePin() sets an output pin HIGH or LOW.\n• HAL_GPIO_ReadPin() reads the state of an input pin.\n• Example: Initialize an LED pin, then use HAL_GPIO_WritePin() to turn it on.\nFlow:\n```\nInitialize pin\n      ↓\nRead or write pin\n      ↓\nUse the result\n```"
  },
  {
    id: 308, subject: s, marks: 4, topic: "STM32",
    q: "Explain STM32 timer counting modes. Provide examples.",
    a: "• Up-counting: Counts from zero to a set limit. Example: creates a periodic delay.\n• Down-counting: Counts from a set value down to zero. Example: makes a countdown timer.\n• Center-aligned: Counts up and then down. Example: produces PWM for motor control.\n• The selected mode depends on the application.\nFlow:\n```\nUp-counting:       0 → Limit\nDown-counting:     Limit → 0\nCenter-aligned:    0 → Limit → 0\n```"
  },
  {
    id: 309, subject: s, marks: 4, topic: "STM32",
    q: "Write down the difference between push-pull and open-drain outputs on the basis of application.",
    a: "• Push-pull can drive a pin both HIGH and LOW.\n• Open-drain can pull a pin LOW or release it; a pull-up resistor brings it HIGH.\n• Push-pull is useful for controlling an LED.\n• Example: Open-drain is used for shared I2C lines.\nFlow:\n```\nPush-pull:\nPin drives HIGH or LOW\n\nOpen-drain:\nPin pulls LOW or releases line\n                 ↓\n          Pull-up makes it HIGH\n```"
  },
  {
    id: 310, subject: s, marks: 4, topic: "STM32",
    q: "Explain the importance of clock trees in STM32H7 with the help of well-labelled diagram.",
    a: "• The clock tree distributes clock signals to the CPU, buses and peripherals.\n• Different parts can use suitable clock speeds.\n• Correct clock settings help devices operate at the required speed and timing.\n• Example: The CPU can run fast while a peripheral uses a different clock.\nFlow:\n```\nHSE or HSI\n     ↓\n   PLLs\n     ↓\nSystem clock\n  ↙    ↓    ↘\nCPU   Buses   Peripherals\n```"
  },
  {
    id: 311, subject: s, marks: 4, topic: "Interrupts & PID",
    q: "Compare polling and interrupts with respect to CPU utilization and response to events.",
    a: "• Polling: The CPU repeatedly checks whether an event happened.\n• Interrupt: A device signals the CPU when an event happens.\n• Polling can waste CPU time; interrupts let the CPU do other work while waiting.\n• Example: Polling checks a button every 1 ms; an interrupt responds when the button is pressed.",
    table: [
      ["Method", "CPU use", "Response"],
      ["Polling", "CPU keeps checking", "Depends on how often it checks"],
      ["Interrupt", "CPU works until notified", "Responds when interrupt is handled"]
    ]
  },
  {
    id: 312, subject: s, marks: 4, topic: "Interrupts & PID",
    q: "Describe the steps involved in configuring an STM32 peripheral interrupt, including IRQ enabling and priority setting.",
    a: "• Configure the peripheral and enable its interrupt source.\n• Set the interrupt priority using the NVIC.\n• Enable the interrupt with NVIC_EnableIRQ() or the relevant HAL function.\n• Write the ISR or callback to handle the event; clear the interrupt flag if required.\nFlow:\n```\nConfigure peripheral\n        ↓\nEnable its interrupt source\n        ↓\nSet NVIC priority and enable IRQ\n        ↓\nInterrupt occurs → ISR/callback runs\n```\n\nExample: Configure a timer to overflow every 1 ms, enable its IRQ, then toggle an LED in the timer callback."
  },
  {
    id: 313, subject: s, marks: 4, topic: "Interrupts & PID",
    q: "Explain the roles of the proportional, integral, and derivative terms in a PID controller.",
    a: "Formula:\n```\nP = Kp × e[k]\nI[k] = I[k−1] + Ki × e[k] × Ts\nD[k] = Kd × (e[k] − e[k−1]) ÷ Ts\nOutput = P + I + D\n```\n\nMeaning of each term:\n• P – Proportional term\n• I[k] – Current integral value\n• I[k−1] – Previous integral value\n• D[k] – Derivative term\n• Kp – Proportional gain\n• Ki – Integral gain\n• Kd – Derivative gain\n• e[k] – Current error\n• e[k−1] – Previous error\n• Ts – Sampling period\n\nCalculation:\nGiven: Target speed = 1000 RPM, actual speed = 900 RPM, Kp = 2.\n```\n1. e[k] = Target speed − Actual speed\n2. e[k] = 1000 − 900 = 100 RPM\n3. P = Kp × e[k] = 2 × 100 = 200\n```\n\nAnswer: The proportional term is 200 output units."
  },
  {
    id: 314, subject: s, marks: 4, topic: "Interrupts & PID",
    q: "Describe output saturation in a PID-controlled actuator and explain why it occurs.",
    a: "• Saturation occurs when the actuator reaches its minimum or maximum output.\n• The controller may request more output than the actuator can provide.\n• For a motor drive, output may be limited to 0% ≤ PWM ≤ 100%.\n• Example: A controller requests 120% PWM, but the motor driver can supply only 100%.\nFormula:\n```\nActual output = min(max(requested output, minimum), maximum)\n```"
  },
  {
    id: 315, subject: s, marks: 4, topic: "Interrupts & PID",
    q: "Explain the purpose of priority grouping and how the PRIGROUP field relates to interrupt priorities.",
    a: "• NVIC priority bits can be divided into pre-emption priority and subpriority.\n• Pre-emption priority decides whether one interrupt can interrupt another.\n• Subpriority decides which interrupt is handled first when pending interrupts have equal pre-emption priority.\n• PRIGROUP selects how the available priority bits are divided.\n\nExample: With the same pre-emption priority, a pending interrupt with higher subpriority is selected first; it cannot pre-empt the other ISR."
  },
  {
    id: 316, subject: s, marks: 4, topic: "Interrupts & PID",
    q: "Describe how timer interrupts can support periodic sensor sampling and control-loop scheduling.",
    a: "• Set a timer to generate an update event at a fixed interval.\n• Enable its interrupt in the NVIC.\n• On each interrupt, read the sensor and run the control calculation.\n• Update the actuator, such as the motor’s PWM duty cycle.\nFlow:\n```\nTimer interval\n      ↓\nTimer interrupt\n      ↓\nRead sensor\n      ↓\nCalculate control output\n      ↓\nUpdate actuator\n```\n\nExample: A 10 ms timer period gives 1 / 0.01 = 100 control updates per second."
  },
  {
    id: 317, subject: s, marks: 4, topic: "Interrupts & PID",
    q: "Explain how a discrete-time PID controller approximates integration and differentiation on a microcontroller.",
    a: "What happens at each sample:\n• The microcontroller reads the sensor at regular intervals.\n• It calculates the current error and updates the integral sum.\n• It estimates the error’s rate of change for the derivative term.\n\nFormulas:\n```\nIntegral:   I[k] = I[k−1] + Ki × e[k] × Ts\nDerivative: D[k] = Kd × (e[k] − e[k−1]) ÷ Ts\n```\n\nExample calculation:\nThe error changes from 10 to 8 in a sampling period of 0.1 seconds. Let Kd = 2.\n```\n1. Change in error:\n   e[k] − e[k−1] = 8 − 10 = −2\n2. Error change per second:\n   −2 ÷ 0.1 = −20 units/s\n3. Derivative term:\n   D[k] = 2 × (−20) = −40\n```\n\nThe derivative term is −40 output units. The negative sign shows the error is decreasing."
  },
  {
    id: 318, subject: s, marks: 4, topic: "Interrupts & PID",
    q: "Describe how derivative action can affect overshoot, settling, and measurement-noise sensitivity.",
    a: "• Derivative action responds to how quickly the error changes.\n• It can reduce overshoot by opposing rapid movement toward or past the target.\n• It may help the system settle sooner when tuned appropriately.\n• It can amplify measurement noise because noise changes quickly.\nFormula:\n```\nD[k] = Kd × (e[k] − e[k−1]) / Ts\n```\n\nExample: A sudden noisy sensor change can create a large derivative output, so practical controllers often filter the derivative term."
  },
  {
    id: 319, subject: s, marks: 4, topic: "Interrupts & PID",
    q: "Explain how interrupt nesting allows a higher-priority interrupt to interrupt a lower-priority ISR.",
    a: "• A higher-priority interrupt can pre-empt a lower-priority ISR when nesting is enabled.\n• The processor saves the lower-priority ISR’s state and runs the higher-priority ISR.\n• After it finishes, the processor resumes the interrupted ISR.\n• This helps urgent events get a faster response.\nFlow:\n```\nLow-priority ISR is running\n             ↓\nHigh-priority interrupt occurs\n             ↓\nLow-priority ISR pauses\n             ↓\nHigh-priority ISR runs\n             ↓\nLow-priority ISR resumes\n```"
  },
  {
    id: 320, subject: s, marks: 4, topic: "Interrupts & PID",
    q: "Describe the purpose of EXTI and explain how GPIO edge detection can trigger an external interrupt.",
    a: "• EXTI is the STM32 external interrupt/event controller.\n• A GPIO line can be configured to detect a rising edge, falling edge, or both.\n• When the selected edge occurs, EXTI sets a pending flag and can request an interrupt.\n• The ISR or callback handles the event and clears the pending flag as required.\nFlow:\n```\nGPIO signal changes\n        ↓\nSelected edge detected by EXTI\n        ↓\nInterrupt request sent to NVIC\n        ↓\nISR/callback handles the event\n```\n\nExample: Configure a button pin for a falling edge to detect a press when the signal goes from HIGH to LOW."
  },
  {
    id: 321, subject: s, marks: 4, topic: "Interrupts & PID",
    q: "Explain the discrete-time PID control sequence from sensor measurement to actuator update.",
    a: "• Read the sensor at each fixed sampling time and calculate error: e[k] = target − measured value.\n• Calculate the proportional, integral, and derivative terms.\n• Add them to find the requested control output: u[k] = P[k] + I[k] + D[k].\n• Limit the output to safe actuator bounds and update the actuator.\nFlow:\n```\nRead sensor\n     ↓\nCalculate error\n     ↓\nCalculate P + I + D\n     ↓\nLimit output\n     ↓\nUpdate actuator\n```\n\nExample: A microcontroller reads motor speed, calculates the error, then adjusts PWM duty cycle."
  },
  {
    id: 322, subject: s, marks: 4, topic: "Interrupts & PID",
    q: "Describe integral windup and explain its likely effects on a motor speed response.",
    a: "• Integral windup happens when error keeps accumulating while the actuator is already at its output limit.\n• The integral term can become very large even though the motor cannot receive more power.\n• When the error later decreases, the large integral term can keep driving the motor too hard.\n• This can cause overshoot and slow settling; anti-windup methods limit or pause integral accumulation during saturation.\nExample calculation:\n```\nKi = 2, error = 5, Ts = 0.1 s\nIntegral increase each sample = Ki × error × Ts\n                              = 2 × 5 × 0.1\n                              = 1\n```\n\nIf the actuator stays at maximum output for many samples, these increases add up."
  },
];