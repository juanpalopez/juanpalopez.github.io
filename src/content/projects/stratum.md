---
name: stratum
description: A layer-1 blockchain built from scratch in Rust, one crate at a time. Hashing, keys, signatures, transactions and Merkle trees are done; state, gossip, consensus and the VM come next.
stack: [Rust]
githubUrl: https://github.com/juanpalopez/stratum
progress:
  - { name: core, detail: "hashes, keys, Merkle", status: done }
  - { name: state, detail: world state, status: next }
  - { name: network, detail: gossip, status: next }
  - { name: consensus, detail: PoA to BFT, status: next }
  - { name: vm, detail: bytecode, status: next }
featured: true
status: in-progress
order: 3
---
