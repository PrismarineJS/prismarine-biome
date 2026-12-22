const assert = require('assert')
const biomeLoader = require('../')

const mockRegistry = {
  biomes: {
    0: { id: 0, name: 'ocean', color: 112, height: null, rainfall: 0.5, temperature: 0.5 },
    1: { id: 1, name: 'plains', color: 9286496, height: null, rainfall: 0.4, temperature: 0.8 }
  },
  biomesByName: {
    ocean: { id: 0, name: 'ocean', color: 112, height: null, rainfall: 0.5, temperature: 0.5 },
    plains: { id: 1, name: 'plains', color: 9286496, height: null, rainfall: 0.4, temperature: 0.8 }
  }
}

const Biome = biomeLoader(mockRegistry)

const b1 = new Biome(1)
assert.ok(b1 instanceof Biome)
assert.strictEqual(b1.name, 'plains')

// Mutating a Biome instance must not mutate the underlying registry
b1.color = 999999
assert.strictEqual(mockRegistry.biomes[1].color, 9286496)

// Calling Biome without `new` also returns a Biome instance
const b2 = Biome(0)
assert.ok(b2 instanceof Biome)
assert.strictEqual(b2.name, 'ocean')

// Supports biome name and namespaced biome name lookups
assert.strictEqual(new Biome('plains').id, 1)
assert.strictEqual(new Biome('minecraft:plains').id, 1)

// Unknown biome falls back to emptyBiome defaults
const unknown = new Biome(9999)
assert.ok(unknown instanceof Biome)
assert.strictEqual(unknown.id, 9999)
assert.strictEqual(unknown.name, '')

console.log('prismarine-biome tests passed')
