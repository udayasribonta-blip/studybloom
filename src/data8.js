import { subjects } from "./data.js";

const s = subjects[1];

export const iot8 = [
  {
    id: 801,
    subject: s,
    marks: 8,
    topic: "Motor Drives & CAN",
    q: "Explain the CAN frame format with a neat representation. Describe the purpose of SOF, Identifier, DLC, Data, CRC, ACK, and EOF fields.",
    a: `A CAN data frame carries a message from one node to other nodes on the bus.

Frame format:
\`\`\`
┌─────┬─────────────┬─────┬─────┬──────────┬─────┬─────┬─────┬─────┐
│ SOF │ Identifier  │ RTR │ IDE │ DLC      │Data │ CRC │ ACK │ EOF │
│ 1bit│ 11 bits     │1 bit│1 bit│4 bits    │0–8B │     │     │7bits│
└─────┴─────────────┴─────┴─────┴──────────┴─────┴─────┴─────┴─────┘
\`\`\`

• SOF (Start of Frame): Marks the beginning of a frame and helps synchronize nodes.
• Identifier: Identifies the message and determines its arbitration priority. It is not necessarily a node address.
• RTR (Remote Transmission Request): Distinguishes a data frame from a remote frame. A data frame has a dominant RTR bit.
• IDE (Identifier Extension): Identifies whether the frame uses a standard or extended identifier format.
• DLC (Data Length Code): Indicates the number of data bytes in the frame.
• Data: Contains the message payload. Classical CAN carries up to 8 bytes.
• CRC (Cyclic Redundancy Check): Helps receivers detect errors in the transmitted frame.
• ACK (Acknowledgement): A receiver that correctly receives the frame asserts the ACK slot.
• EOF (End of Frame): Seven recessive bits mark the end of the frame.`
  },
  {
    id: 802,
    subject: s,
    marks: 8,
    topic: "STM32",
    q: "Explain PWM generation using an STM32 timer. Describe how changing the timer compare register value controls duty cycle and DC motor speed.",
    a: `• Configure a timer channel for PWM mode and connect it to a suitable GPIO alternate function.
• The timer repeatedly counts from zero to its auto-reload value, ARR.
• The compare register, CCR, determines when the PWM output changes state.
• For edge-aligned PWM mode 1, the output is active while the counter is below CCR.
• Increasing CCR increases the active portion of the period; decreasing CCR reduces it.
• A motor driver is required. An STM32 pin should not drive the motor directly.

Formulas:
\`\`\`
Counter frequency = Timer frequency / (PSC + 1)
PWM frequency     = Counter frequency / (ARR + 1)
Duty cycle        ≈ CCR / (ARR + 1) × 100%
\`\`\`

Flow:
\`\`\`
Timer clock
     ↓
PSC divides clock
     ↓
Counter repeats from 0 to ARR
     ↓
CNT reaches CCR → PWM output changes
     ↓
Duty cycle controls average motor voltage
     ↓
Driver controls DC motor speed
\`\`\`

Example:
\`\`\`
ARR = 999, CCR = 250 → Duty cycle ≈ 25%
ARR = 999, CCR = 750 → Duty cycle ≈ 75%
\`\`\`

A higher duty cycle generally increases motor speed. Actual speed also depends on motor load, supply voltage, and driver.`
  },
  {
    id: 803,
    subject: s,
    marks: 8,
    topic: "Motor Drives & CAN",
    q: "Describe the CAN physical-layer arrangement, including the transceiver, CAN-H/CAN-L lines, twisted-pair cable, and termination resistors.",
    a: `• The CAN controller creates and interprets CAN messages.
• A CAN transceiver converts controller logic signals into differential bus signals and converts received bus signals back to logic levels.
• The bus uses two signal wires: CAN-H and CAN-L.
• The two wires are commonly carried as a twisted pair to help reduce external electromagnetic interference.
• The receiver detects the voltage difference between CAN-H and CAN-L.
• A 120 Ω termination resistor is placed at each physical end of the bus to reduce signal reflections.
• Two 120 Ω terminators in parallel appear as approximately 60 Ω when measured across CAN-H and CAN-L with power off.
• Nodes connect along the bus; long unterminated branches should be avoided.

Diagram:
\`\`\`
CAN controller
     │ Logic TX/RX
     ▼
CAN transceiver
     │
     ├── CAN-H ──────────────────────────────
     └── CAN-L ──────────────────────────────
           Twisted-pair bus with nodes
     │                                      │
  120 Ω                                  120 Ω
termination                            termination
\`\`\``
  },
  {
    id: 804,
    subject: s,
    marks: 8,
    topic: "Motor Drives & CAN",
    q: "Describe the structure of a closed-loop motor-control system. Explain the roles of the reference input, controller, driver, motor, sensor, and feedback signal.",
    a: `A closed-loop system measures the motor’s actual output and uses feedback to correct the difference from the target.

• Reference input: The desired value, such as target speed or position.
• Controller: Compares the reference with feedback, calculates the error, and decides the control command.
• Driver: Supplies the voltage or current needed by the motor, based on the controller command.
• Motor: Converts electrical energy into mechanical movement.
• Sensor: Measures actual speed, position, or another motor quantity.
• Feedback signal: Returns the measured value to the controller.
• The controller repeats this process to reduce the error.

Diagram:
\`\`\`
Reference input
       │
       ▼
Compare with feedback ←────────────────── Sensor
       │                                      ▲
       ▼                                      │
Controller → Driver → Motor ──────────────────┘
                     Mechanical output
\`\`\``
  },
  {
    id: 805,
    subject: s,
    marks: 8,
    topic: "Motor Drives & CAN",
    q: "Explain the Safe Operating Area (SOA) and derating concept for power electronic devices. Why should components not operate continuously at their full rated limits?",
    a: `• Safe Operating Area (SOA) is the range of voltage, current, power, and time conditions in which a device can operate without damage.
• The device datasheet gives limits such as maximum voltage, current, power dissipation, and junction temperature.
• Derating means operating below the maximum rating to allow for temperature rise, supply variation, component tolerances, and transient loads.
• A device’s ability to dissipate power generally decreases as its temperature rises.
• Operating continuously at maximum ratings can cause overheating, accelerated ageing, unreliable operation, or failure.
• Designers check worst-case conditions, provide cooling as needed, and leave an adequate safety margin.

Flow:
\`\`\`
Datasheet maximum limits
          ↓
Apply temperature and load conditions
          ↓
Choose lower operating limits (derating)
          ↓
Keep device inside its SOA
\`\`\``
  },
  {
    id: 806,
    subject: s,
    marks: 8,
    topic: "Motor Drives & CAN",
    q: "Explain CAN identifier-based priority and non-destructive bitwise arbitration. Why does this method avoid wasting bus bandwidth during simultaneous transmission?",
    a: `• If the bus is idle, multiple CAN nodes may begin transmitting at the same time.
• Each node transmits its identifier while monitoring the bus.
• CAN uses dominant and recessive bits. A dominant bit overrides a recessive bit.
• If a node sends recessive but reads dominant, it knows another node has a higher-priority message. It stops transmitting and retries later.
• The node that continues matching the bus wins and completes its frame.
• In standard CAN arbitration, the numerically lower identifier generally has higher priority.
• Arbitration is non-destructive because the winning frame continues without being corrupted. The bus does not need to discard a collision and retransmit it.

Flow:
\`\`\`
Bus is idle
     ↓
Nodes start transmitting identifiers
     ↓
Each node compares its bit with the bus
     ├── Sent recessive, read dominant → Stops and retries later
     └── Bits match → Continues transmitting
                            ↓
                     Winning frame completes
\`\`\``
  },
  {
    id: 807,
    subject: s,
    marks: 8,
    topic: "Motor Drives & CAN",
    q: "Discuss why CAN is widely used in automotive and industrial automation. Explain its multi-master, message-based, and real-time communication features.",
    a: `• Multi-master communication: Any node can transmit when the bus is available; one master does not have to control all traffic.
• Message-based communication: Nodes send messages identified by identifiers. Receivers can accept messages relevant to them.
• Priority-based access: Identifier arbitration gives higher-priority messages access to the bus first.
• Reliable communication: CAN includes error detection and error-handling mechanisms.
• Noise tolerance: Differential signalling helps communication in electrically noisy environments.
• Efficient shared bus: Many nodes can use the same two-wire bus, reducing wiring compared with separate point-to-point connections.
• Real-time use: Short, high-priority messages can be delivered promptly when the bus is correctly designed and traffic is controlled.
• These features make CAN useful in vehicles, machines, and industrial control networks.`
  }
];