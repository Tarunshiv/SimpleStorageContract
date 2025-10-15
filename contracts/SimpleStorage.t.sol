// SPDX-License-Identifier: MIT
pragma solidity ^0.8.8;

import {Test} from "forge-std/Test.sol";
import {SimpleStorage} from "./SimpleStorage.sol";

contract SimpleStorageTest is Test {
    // State variable to hold the deployed contract instance
    SimpleStorage public simpleStorage;

    /// @notice The setUp function runs before every test function.
    function setUp() public {
        // Deploy a fresh instance of the SimpleStorage contract for each test
        simpleStorage = new SimpleStorage();
    }

    /// @notice Tests that the initial value of favoriteNumber is 0.
    function test_InitialFavoriteNumberIsZero() public view {
        // We expect the default state variable value to be 0
        assertEq(simpleStorage.retrieve(), 0, "Initial number should be 0");
    }

    /// @notice Tests the store and retrieve functions work correctly.
    function test_StoreAndRetrieve() public {
        uint256 expectedNumber = 12345;
        simpleStorage.store(expectedNumber);

        // Check if the stored value matches the retrieved value
        assertEq(
            simpleStorage.retrieve(),
            expectedNumber,
            "Stored number mismatch"
        );
    }

    /// @notice Tests that addPerson correctly updates the 'people' array and the mapping.
    function test_AddPerson() public {
        string memory name = "Bob";
        uint256 favNumber = 77;

        simpleStorage.addPerson(name, favNumber);

        // 1. Verify update to the 'people' array at index 0
        // The contract returns a tuple (uint256, string) for the People struct
        (
            uint256 retrievedFavNumber,
            string memory retrievedName
        ) = simpleStorage.people(0);

        assertEq(
            retrievedName,
            name,
            "Name in people array should match input"
        );
        assertEq(
            retrievedFavNumber,
            favNumber,
            "Favorite number in people array should match input"
        );

        // 2. Verify update to the 'nameToFavoriteNumber' mapping
        assertEq(
            simpleStorage.nameToFavoriteNumber(name),
            favNumber,
            "Favorite number in mapping should match input"
        );
    }

    /// @notice Tests adding multiple people to ensure array indexing and mapping handle unique names.
    function test_AddMultiplePeople() public {
        // Add first person (index 0)
        simpleStorage.addPerson("Alice", 10);
        // Add second person (index 1)
        simpleStorage.addPerson("Charlie", 20);

        // Check the second person added (index 1)
        (uint256 charlieFavNumber, string memory charlieName) = simpleStorage
            .people(1);
        assertEq(charlieName, "Charlie");
        assertEq(charlieFavNumber, 20);

        // Check the mapping for both
        assertEq(simpleStorage.nameToFavoriteNumber("Alice"), 10);
        assertEq(simpleStorage.nameToFavoriteNumber("Charlie"), 20);
    }
}
