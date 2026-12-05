import { subjects } from "./data.js";

const s = subjects[1];

export const iot9 = [
  {
    id: 901, subject: s, marks: 9, topic: "Motor Drives & CAN",
    q: "A 12 V DC motor is driven using PWM. Determine the average motor voltage at duty cycles of 25%, 50%, and 75%. Explain how duty cycle affects motor speed.",
    a: `Given: Supply voltage = 12 V.

Formula:
\`\`\`
Average voltage = Duty cycle × Supply voltage
\`\`\`

At 25% duty:
\`\`\`
Average voltage = 0.25 × 12
                = 3 V
\`\`\`

At 50% duty:
\`\`\`
Average voltage = 0.50 × 12
                = 6 V
\`\`\`

At 75% duty:
\`\`\`
Average voltage = 0.75 × 12
                = 9 V
\`\`\`

Answer: The average voltages are 3 V, 6 V, and 9 V. Increasing duty cycle generally increases motor speed, although actual speed also depends on motor load and losses.
\`\`\`
25% duty → 3 V average → Lower speed
50% duty → 6 V average → Medium speed
75% duty → 9 V average → Higher speed
\`\`\``
  },
  {
    id: 902, subject: s, marks: 9, topic: "Motor Drives & CAN",
    q: "A CAN message carries vehicle speed, and its frame uses identifier 0x101 with DLC 2. Identify the meaning of these values and explain how the Data, CRC, and ACK fields help deliver the message.",
    a: `• Identifier 0x101 identifies the message and participates in arbitration priority.
• DLC 2 means the frame carries 2 data bytes.
• The Data field contains the vehicle-speed value.
• The CRC field helps receiving nodes check the frame for transmission errors.
• The ACK field is asserted by a receiver that received the frame correctly.

\`\`\`
ID 0x101 → Identifies the message
DLC 2    → Two data bytes follow
Data     → Carries vehicle speed
CRC      → Helps detect errors
ACK      → Receiver acknowledges correct reception
\`\`\``
  },
  {
    id: 903, subject: s, marks: 9, topic: "Motor Drives & CAN",
    q: "A CAN bus has two 120 Ω termination resistors connected at its ends. Calculate the equivalent resistance across the bus when they are in parallel. Explain the likely communication issue if one termination resistor is omitted.",
    a: `Given: R1 = 120 Ω and R2 = 120 Ω.

Formula:
\`\`\`
Req = (R1 × R2) / (R1 + R2)
\`\`\`

Step 1: Substitute the values.
\`\`\`
Req = (120 × 120) / (120 + 120)
    = 14,400 / 240
    = 60 Ω
\`\`\`

Answer: The equivalent resistance is 60 Ω across CAN-H and CAN-L.

If one termination is omitted, signal reflections can occur. These may distort the bus signal and cause communication errors, especially at higher bit rates or longer cable lengths.`
  },
  {
    id: 904, subject: s, marks: 9, topic: "Motor Drives & CAN",
    q: "A 12 V motor is controlled by PWM. If the required average voltage is 9.6 V, calculate the required duty cycle. Using the same supply, determine the average voltage at 40% duty cycle and compare the two conditions.",
    a: `Given: Supply voltage = 12 V and required average voltage = 9.6 V.

Formula:
\`\`\`
Duty cycle = Average voltage / Supply voltage
\`\`\`

Step 1: Calculate the duty cycle for 9.6 V.
\`\`\`
Duty cycle = 9.6 / 12
           = 0.8
           = 80%
\`\`\`

Step 2: Calculate average voltage at 40% duty.
\`\`\`
Average voltage = 0.40 × 12
                = 4.8 V
\`\`\`

Answer: The required duty cycle for 9.6 V is 80%. At 40% duty, the average voltage is 4.8 V, so the motor would generally run slower than at 80% duty.`
  },
  {
    id: 905, subject: s, marks: 9, topic: "Motor Drives & CAN",
    q: "A stepper motor has a step angle of 0.9°. Calculate the number of steps per revolution and the number of input pulses needed to rotate the shaft through 135°.",
    a: `Given: Step angle = 0.9°.

Step 1: Calculate steps per revolution.
\`\`\`
Steps per revolution = 360° / Step angle
                     = 360° / 0.9°
                     = 400 steps
\`\`\`

Step 2: Calculate pulses for 135° rotation.
\`\`\`
Pulses = Rotation angle / Step angle
       = 135° / 0.9°
       = 150 pulses
\`\`\`

Answer: The motor has 400 steps per revolution and needs 150 pulses to rotate 135°.`
  },
  {
    id: 906, subject: s, marks: 9, topic: "Motor Drives & CAN",
    q: "A stepper motor has 200 steps per revolution. Calculate its step angle and determine the number of pulses required for a 90° rotation. Explain how the pulse sequence can reverse its direction.",
    a: `Given: 200 steps per revolution.

Step 1: Calculate the step angle.
\`\`\`
Step angle = 360° / Steps per revolution
           = 360° / 200
           = 1.8°
\`\`\`

Step 2: Calculate pulses for 90° rotation.
\`\`\`
Pulses = Rotation angle / Step angle
       = 90° / 1.8°
       = 50 pulses
\`\`\`

Direction control: Change the order of the coil excitation sequence to reverse the direction.
\`\`\`
Forward: A → B → C → D
Reverse: D → C → B → A
\`\`\``
  },
  {
    id: 907, subject: s, marks: 9, topic: "Motor Drives & CAN",
    q: "During simultaneous CAN transmission, Node A has ID 0x010, Node B has ID 0x050, and Node C has ID 0x120. Arrange the nodes in priority order and determine which node wins arbitration.",
    a: `Rule: The numerically lowest CAN identifier has the highest priority.

Compare the identifiers:
\`\`\`
0x010 < 0x050 < 0x120
\`\`\`

Priority order:
\`\`\`
1. Node A: 0x010
2. Node B: 0x050
3. Node C: 0x120
\`\`\`

Answer: Node A wins arbitration because it has the lowest identifier. Nodes B and C stop transmitting when they detect that they lost arbitration, then retry when the bus becomes available.`
  },
  {
    id: 908, subject: s, marks: 9, topic: "Motor Drives & CAN",
    q: "An STM32-based motor drive uses a 12 V supply and must provide an average motor voltage of 7.2 V. Calculate the required PWM duty cycle. If the duty cycle is then raised to 80%, calculate the new average voltage and describe the expected change in motor speed.",
    a: `Given: Supply voltage = 12 V and required average voltage = 7.2 V.

Step 1: Calculate required duty cycle.
\`\`\`
Duty cycle = Average voltage / Supply voltage
           = 7.2 / 12
           = 0.6
           = 60%
\`\`\`

Step 2: Calculate average voltage at 80% duty.
\`\`\`
Average voltage = 0.80 × 12
                = 9.6 V
\`\`\`

Answer: The duty cycle for 7.2 V is 60%. Raising it to 80% gives 9.6 V, so the motor will generally run faster, subject to load and motor characteristics.`
  },
  {
    id: 909, subject: s, marks: 9, topic: "Motor Drives & CAN",
    q: "A stepper motor is operated in half-step mode. Its full-step angle is 1.8°. Determine the half-step angle and the number of half-steps required for one complete revolution. Explain the benefit compared with full-step operation.",
    a: `Given: Full-step angle = 1.8°.

Step 1: Calculate half-step angle.
\`\`\`
Half-step angle = Full-step angle / 2
                = 1.8° / 2
                = 0.9°
\`\`\`

Step 2: Calculate half-steps per revolution.
\`\`\`
Half-steps per revolution = 360° / Half-step angle
                          = 360° / 0.9°
                          = 400 half-steps
\`\`\`

Answer: Half-step angle = 0.9°, and one revolution requires 400 half-steps. Half-step mode doubles the number of positioning increments compared with full-step operation.`
  },
  {
    id: 910, subject: s, marks: 9, topic: "Motor Drives & CAN",
    q: "A CAN network is configured for 1 Mbps communication. From the syllabus bit-rate/distance table, state the corresponding maximum distance. If the required distance is increased to 250 m, select the corresponding bit rate and explain the trade-off.",
    a: `Using the syllabus table:
\`\`\`
About 40 m  → 1 Mbps
About 250 m → 250 kbps
\`\`\`

• At 1 Mbps, the corresponding maximum distance in this table is approximately 40 m.
• For approximately 250 m, select 250 kbps.

Answer: Lowering the bit rate allows communication over a longer cable, but reduces the amount of data transmitted per second.`
  },
  {
    id: 911, subject: s, marks: 9, topic: "Motor Drives & CAN",
    q: "Three CAN nodes begin transmitting simultaneously with identifiers 0x050, 0x080, and 0x300. Apply the CAN arbitration rule to identify the winning node and explain how the other nodes respond.",
    a: `Rule: The numerically lowest identifier has the highest priority.
\`\`\`
0x050 < 0x080 < 0x300
\`\`\`

Answer: The node transmitting 0x050 wins arbitration.
• The nodes transmitting 0x080 and 0x300 detect that they lost.
• They stop transmitting without corrupting the winning frame.
• They retry after the bus becomes available.

\`\`\`
Compare identifiers
       ↓
0x050 is lowest
       ↓
Node with 0x050 wins
       ├── 0x080 node waits and retries
       └── 0x300 node waits and retries
\`\`\``
  },
  {
    id: 912, subject: s, marks: 9, topic: "Motor Drives & CAN",
    q: "A CAN network is required to operate over a cable distance of 500 m. Using the bit-rate/distance information in the syllabus, select a suitable bit rate and justify your choice. State the general relationship between bit rate and network distance.",
    a: `Using the syllabus table:
\`\`\`
About 500 m → 125 kbps
\`\`\`

Answer: Select 125 kbps for a 500 m cable run, according to this table.
• Longer cable distance generally requires a lower bit rate.
• Shorter cable distance can support a higher bit rate.`
  },
  {
    id: 913, subject: s, marks: 9, topic: "Interrupts & PID",
    q: "A motor-control system has a desired speed of 1500 rpm and a measured speed of 1320 rpm. Calculate the error signal. Explain how proportional, integral, and derivative actions contribute to control.",
    a: `Given: Desired speed = 1500 rpm; measured speed = 1320 rpm.

Formula:
\`\`\`
Error = Desired speed − Measured speed
\`\`\`

Calculation:
\`\`\`
Error = 1500 − 1320
      = 180 rpm
\`\`\`

Answer:
• The speed error is 180 rpm.
• Proportional action responds to the current error. A larger error produces a larger immediate correction.
• Integral action accumulates error over time and helps remove steady-state error.
• Derivative action responds to how quickly the error changes and can reduce overshoot.

\`\`\`
Desired speed − Measured speed
             ↓
          Error = 180 rpm
             ↓
        ┌────┼────┐
        ↓    ↓    ↓
        P    I    D
        └────┼────┘
             ↓
      Motor-drive command
\`\`\``
  },
  {
    id: 914, subject: s, marks: 9, topic: "Motor Drives & CAN",
    q: "Four CAN nodes transmit messages with identifiers 0x010, 0x050, 0x120, and 0x300 at the same time. Determine the transmission order based on priority, assuming each winning node completes its transmission before the next arbitration.",
    a: `Rule: The lowest numerical identifier has the highest priority.

Compare the identifiers:
\`\`\`
0x010 < 0x050 < 0x120 < 0x300
\`\`\`

Transmission order:
\`\`\`
1. 0x010
2. 0x050
3. 0x120
4. 0x300
\`\`\`

Explanation: The 0x010 node wins the first arbitration. After its frame finishes, the remaining nodes arbitrate again. The 0x050 node wins next, followed by 0x120 and then 0x300.`
  },
  {
    id: 915, subject: s, marks: 9, topic: "Motor Drives & CAN",
    q: "A CAN network currently uses 250 kbps and must be redesigned for a cable run of 500 m. Use the syllabus table to identify the suitable bit rate and compare it with the original configuration.",
    a: `Using the syllabus table:
\`\`\`
250 kbps → approximately 250 m
125 kbps → approximately 500 m
\`\`\`

Step 1: The current 250 kbps setting corresponds to about 250 m in this table.
Step 2: For a 500 m cable run, select 125 kbps.

Answer: Reduce the bit rate from 250 kbps to 125 kbps. The lower rate supports a longer cable run but reduces communication speed.`
  },
  {
    id: 916, subject: s, marks: 9, topic: "Motor Drives & CAN",
    q: "A four-phase stepper motor is operated in full-step mode using coils A, B, C, and D. Write the excitation sequence for eight successive steps and determine the number of complete revolutions represented by 800 steps if the motor has 200 steps per revolution.",
    a: `For a common two-phase-on full-step sequence, energize adjacent coils together.

Eight successive steps:
\`\`\`
Step 1: A + B
Step 2: B + C
Step 3: C + D
Step 4: D + A
Step 5: A + B
Step 6: B + C
Step 7: C + D
Step 8: D + A
\`\`\`

Given: 200 steps per revolution; total steps = 800.

Calculation:
\`\`\`
Revolutions = Total steps / Steps per revolution
            = 800 / 200
            = 4 revolutions
\`\`\`

Answer: The sequence is shown above, and 800 steps represent 4 complete revolutions.`
  }
];