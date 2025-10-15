import { describe, it } from "node:test";
import { network } from "hardhat";
import assert from "node:assert";

const { viem } = await network.connect();
const simpleStorage = await viem.deployContract("SimpleStorage");

describe("SimpleStorage", () => {
  describe("Given the contract is deployed", () => {
    it("Then favorite number should be zero", async function () {
      assert.equal(0, await simpleStorage.read.retrieve());
    });
  });

  describe("Given a new number is stored", () => {
    it("Then the favorite number should be updated to that value", async function () {
      await simpleStorage.write.store([1n]);
      assert.equal(1n, await simpleStorage.read.retrieve());
    });
  });

  describe("Given a new person is added", () => {
    it("Should add a new person with their favorite number", async function () {
      // Add a person
      await simpleStorage.write.addPerson(["Alice", 7n]);

      // Check the stored person data in the people array
      const person = await simpleStorage.read.people([0n]);
      assert.equal(person[0], 7n);
      assert.equal(person[1], "Alice");

      // Check the mapping for the person's favorite number
      const mappedNumber = await simpleStorage.read.nameToFavoriteNumber([
        "Alice",
      ]);
      assert.equal(mappedNumber, 7n);
    });

    it("Should handle multiple people correctly", async function () {
      // Add another person
      await simpleStorage.write.addPerson(["Bob", 42n]);

      // Check the new person in the people array
      const person = await simpleStorage.read.people([1n]);
      assert.equal(person[0], 42n);
      assert.equal(person[1], "Bob");

      // Check the mapping for the new person
      const mappedNumber = await simpleStorage.read.nameToFavoriteNumber([
        "Bob",
      ]);
      assert.equal(mappedNumber, 42n);
    });

    it("Should update mapping if adding a person with an existing name", async function () {
      // Add a person with an existing name but different number
      await simpleStorage.write.addPerson(["Alice", 99n]);

      // The mapping for Alice should be updated
      const mappedNumber = await simpleStorage.read.nameToFavoriteNumber([
        "Alice",
      ]);
      assert.equal(mappedNumber, 99n);

      // The array should have a new entry and not modify the original
      const originalAlice = await simpleStorage.read.people([0n]);
      const newAlice = await simpleStorage.read.people([2n]);

      assert.equal(originalAlice[0], 7n);
      assert.equal(originalAlice[1], "Alice");
      assert.equal(newAlice[0], 99n);
      assert.equal(newAlice[1], "Alice");
    });
  });
});
