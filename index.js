module.exports = loader

const emptyBiome = {
  color: 0,
  height: null,
  name: '',
  rainfall: 0,
  temperature: 0
}

function loader (registryOrVersion) {
  const registry = typeof registryOrVersion === 'string' ? require('prismarine-registry')(registryOrVersion) : registryOrVersion
  const biomes = registry?.biomes
  const biomesByName = registry?.biomesByName

  function Biome (id) {
    if (!(this instanceof Biome)) {
      return new Biome(id)
    }
    let raw = biomes?.[id]
    if (!raw && typeof id === 'string' && biomesByName) {
      const cleanName = id.startsWith('minecraft:') ? id.slice('minecraft:'.length) : id
      raw = biomesByName[cleanName]
    }
    Object.assign(this, raw ? { ...raw } : { ...emptyBiome, id })
  }

  return Biome
}
