# Where Did Checkout Spend 97 Milliseconds?

A customer sees one slow checkout. The service sees three calls. Which one deserves the next hour of engineering time? The answer gets easier when we put all three on the same clock.

![A trace waterfall under a magnifying glass](../Blog/reading-traces.svg)

1. **Lookup** — 2.42 ms
1. **Shipping** — 90.28 ms
1. **Tax** — 4.22 ms

Measured child spans in execution order. Their combined duration is about 96.93 ms. The parent also includes time between operations.

## Follow one request

In Trace clinic, a checkout span encloses three child spans. A span records the beginning and end of a piece of work. The parent ID connects each child to its checkout, even if another request happens to be running at the same time.

~~~
with tracer.start_as_current_span("checkout"):
    with tracer.start_as_current_span("shipping"):
        get_shipping_quote()
~~~

This sketch shows where a real shipping call would go. The lab uses a controlled sleep in its place. That gives us a known delay to find before we trust the instrumentation.

## Estimate the payoff first

Shipping accounts for roughly 93% of the measured child time. Halving lookup saves about 1.21 ms. Halving shipping saves about 45.14 ms. Both changes sound equally impressive as percentages, but only one would make a large difference here.

That arithmetic depends on the calls running in sequence. If shipping and tax ran together, a faster tax call might save no time at all. Follow the chain of work that must finish before checkout can return.

## Compare the metric with the trace

The shipping histogram recorded one observation of about 90.12 ms. The span measured 90.28 ms. The timer starts inside the span and stops before recording the metric, so the two intervals have different boundaries.

One sample tells us what happened once. To decide whether the delay is typical, collect many checkouts and look at the distribution per operation. A mean can hide a small group of painfully slow requests.

## Try it yourself

In demo.py change the shipping delay from .09 to .001 seconds. Rebuild and rerun the demo. Tax should usually become the longest child. Check the measured result before drawing conclusions.

[Lab source ↗](https://github.com/Ceyit-Amine/trace-clinic)   [Test output ↗](https://github.com/Ceyit-Amine/trace-clinic/blob/main/EVIDENCE.md)

[← Portfolio](../README.md)
