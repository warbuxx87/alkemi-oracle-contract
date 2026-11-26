# Alkemi Oracle Contract

> Solidity oracle contract that records book-keeping votes from oracle nodes and triggers settlement events. Truffle.

<p>
<img src="https://img.shields.io/badge/Solidity-363636?style=flat-square&logo=solidity&logoColor=white" alt="Solidity" />
<img src="https://img.shields.io/badge/Truffle-5E464D?style=flat-square&logo=truffle&logoColor=white" alt="Truffle" />
</p>

**About this repo:** The on-chain side of the platform's oracle design (2019): [book-keeper nodes](https://github.com/warbuxx87/book-keeper-node) submit votes here, which trigger settlement. Written by me. The original notes follow.

---

<details open>
<summary><b>Original README</b></summary>

# Alkemi-Oracle
[![Documentation](https://img.shields.io/badge/documentation-yes-brightgreen.svg)](https://alkemi.atlassian.net/wiki/spaces/EI/pages/2883820/Oracle)

## Overview:
The oracle is in charge of book keeping. During this process the oracle collects all completed trades and profit reports from the containers. After a time based period or a volume trigger is reached the oracle will send a vote action to the smart contract for a new settlement event to take place. This will include the current settlement ID and a Hash of the current book data.  After a majority of the oracles vote for a resettlement to occur with the same settlement id and hash the smart contract will initiate a settlement event. During the settlement event the Exchange Containers will be paused to ensure no new data is generated during the event. Once a settlement event is completed the smart contract will present the next settlement id and allow the exchange containers to begin trading again.

The goal of the re-balance is to ensure that the amount of assets sold/bought are the same as they where before the trades took place. Then it uses any overages as the profit for that settlement period. If an offset is found it marks that the asset offset will be covered by the insurance pool. Once the book is balanced the oracles will then send the book’s hash and settlement id to the smart contract as a vote action.

## How it works

An oracle brings off-chain data onto the blockchain for use in smart contracts. Existing oracle designs are optimized for one-time responses and are not suited for regularly updating data streams. Previous efforts at building data feeds oracles have been centralized or expensive to maintain.

The Alkemi oracle depends on public key encryption to report data on-chain and verify correctness. Each historical feed is created with a whitelisted set of sources (the exchange containers). The public key of these sources are stored on-chain and used to verify that only approved sources can contribute.

To write data to a settlement feed, reporters fetch data from sources and write the data on-chain. Reporters send a sorted list of balances on-chain. The Alkemi Smart contract checks that the list is sorted and each data point came from a whitelisted source. If all conditions pass, the value is written on-chain. Otherwise, the entire list is rejected.

With public key encryption, reporters cannot manipulate the price.


## Glossary of Terms
* Datafeed: data feed that is available on-chain
* Data sources: external APIs providing the raw data
* Proxy Signers: utility service used by data sources to sign messages
* Reporters: external actors that bring data from off-chain on to the blockchain
* Watchers: external actors that review the data and alert the network of corrupted data sources. They form the last line of defense to prevent against economic attacks on the oracle network.
* TODO Token:​ An ERC20 token that serves as a protection against economic attacks on the oracle network.
* TODO ​Voters:​ Token holders who maintain the data quality by voting on corrupted data sources.


</details>
