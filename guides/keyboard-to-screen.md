# How a Keypress Reaches a Rust Kernel

When the prompt says RUST READY, the kernel can already write text. That tells us nothing about whether it can read a key. To test the other half, follow one lowercase “a” through the emulator.

![A cyan terminal and a floating A keycap](../Blog/keyboard-to-screen.svg)

1. **QEMU sends a key** — The test requests a press and release.
1. **Poll the controller** — Check bit 0 at port 0x64 before reading 0x60.
1. **Decode the byte** — Scan code 0x1e selects the first letter of asdfghjkl.
1. **Emit the character** — Write a VGA cell and mirror the byte to the debug port.

The path in Key kernel uses polling and a small scan-code table. It runs inside QEMU.

## Boot just far enough to print

The program has `#![no_std]` and `#![no_main]`. There is no terminal supplied by a host process. QEMU loads the Multiboot image, a short assembly entry point sets up a stack, and Rust writes the prompt one character at a time.

## Separate a physical key from a character

The keyboard controller supplies a scan code. In this emulator setup, pressing the A key gives `0x1e`. The kernel subtracts the first code in the home row and indexes a byte string.

~~~
n @ 0x1e..=0x26 =>
    b"asdfghjkl"[(n - 0x1e) as usize],
~~~

At 0x1e the index is zero. At 0x20 it is two, which selects “d”. Release codes fall outside these ranges and are ignored. Shift is ignored too, so the kernel cannot produce an uppercase A through this path.

## Why write each byte twice?

The visible path stores a character and color in a VGA text cell. The second path sends the same character to QEMU’s debug port. A Python test can read the resulting log without taking screenshots or recognizing pixels.

~~~
RUST READY > hello
~~~

The test waits for the prompt, sends one letter, then waits for the accumulated output before sending the next. A stalled test identifies the first missing character. The log verifies the echoed bytes, but it cannot tell you whether the VGA color was correct.

## Try it yourself

In a local copy of console.py, replace the default “hello” with “dad” and rebuild the lab image. Predict the scan codes before running the emulator. Keep the exercise inside QEMU.

[Lab source ↗](https://github.com/Ceyit-Amine/key-kernel)   [Test output ↗](https://github.com/Ceyit-Amine/key-kernel/blob/main/EVIDENCE.md)

[← Portfolio](../README.md)
