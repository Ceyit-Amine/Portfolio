# Why a Running Container Can Still Fail

The server thread was running. The page existed. Yet the health check found three faults before it sent a single request. Restarting the container would recreate all three.

![Three stacked containers connected to a service probe](../Blog/docker-diagnosis.svg)

1. **Read the file** — Can the service user open index.html?
1. **Resolve the name** — Does localhost point to loopback?
1. **Match the port** — Use the port the server actually bound.
1. **Check the response** — GET / must return the bytes healthy.

Repair bench checks the first three conditions independently. It only sends a request when all three pass.

## Start inside the container

The client and server in this exercise share one container. That makes `127.0.0.1` the right destination. If you split them into two containers, that same address would point back at the client. Draw the boundary before changing the network configuration.

From the Repair bench repository, build the image and let the automated repair run. It needs no published port.

~~~
docker build -t repair-local .
docker run --rm --network none repair-local
~~~

## Read the fault list from left to right

**Permissions.** The page starts with mode `000`. The process runs as user 10001 and owns the file. Changing the mode to `600` gives that owner read and write access. Running as root could hide the exact mistake the exercise is designed to reveal.

**Name.** The starting hostname is `missing.invalid`. The repair changes it to `localhost`. This lab checks name resolution separately, then sends the HTTP request to the numeric loopback address.

**Port.** The server asks the OS for an available port by binding to zero. The initial check guesses port 1. The recorded listener was 39193, but copying that number into the next run would be another guess. Read `server.server_port` instead.

## Prove that the right page answered

~~~
(['permissions', 'name', 'port'], [])
~~~

The empty list means the checks passed, including the body comparison. An unrelated server could also return HTTP 200. Checking for the exact text `healthy` catches a surprising number of wrong-page mistakes.

## Try it yourself

Change the page content in demo.py to “ready” while leaving the expected bytes alone. Rebuild and repeat. The second list should now contain “body”.

[Lab source ↗](https://github.com/Ceyit-Amine/repair-bench)   [Test output ↗](https://github.com/Ceyit-Amine/repair-bench/blob/main/EVIDENCE.md)

[← Portfolio](../README.md)
