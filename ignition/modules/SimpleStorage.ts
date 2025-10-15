import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

/**
 * @title SimpleStorageModule
 * @dev Defines the deployment plan for the SimpleStorage contract using Hardhat Ignition.
 * Since the SimpleStorage contract has no constructor arguments, the deployment is simple.
 */
const SimpleStorageModule = buildModule("SimpleStorageModule", (m) => {
  // 1. Define the SimpleStorage contract deployment.
  // The contract name is "SimpleStorage" as defined in the Solidity file.
  // The arguments array is empty because the contract has no constructor arguments.
  const simpleStorage = m.contract("SimpleStorage", []);

  // 2. Return the deployed contract artifact(s)
  // This allows other modules to depend on this deployment.
  return { simpleStorage };
});

export default SimpleStorageModule;
