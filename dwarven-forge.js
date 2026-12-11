// Asset: dwarven_forge | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Dwarven Runic Forge: stepped basalt hearth, hinged iron spark-grate, pump bellows, chimney hood, anvil & quench trough
// Rig: hinge_mechanism (lid_pivot spark-grate + lever_pivot bellows) | Slots: stone, iron, brass, wood, leather, water, ember

export const meta = {
  id: 'dwarven_forge',
  name: 'Dwarven Runic Forge',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'openable_grate', 'interactive_bellows', 'customizable_colorway'],
  sceneTags: ['dwarven', 'forge', 'blacksmith', 'anvil', 'crafting', 'fantasy', 'hearth'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of glowing coal hearth basin for heated ingots, crucibles, or flame VFX',
    slot_1: 'Top working face of the dwarven anvil for weapons, tools, or hot steel billets',
    slot_2: 'Quench trough and side tool rest for tongs, hammers, or cooling blades',
    top_stack: 'Flat upper hearth mantel shelf for stacking oil flasks, ingots, or rune lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironhills_basalt',
      options: ['ironhills_basalt', 'gilded_khazad', 'magma_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hearthWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.95,
      max: 1.50,
      step: 0.05
    },
    hasAnvilAndTrough: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ironhills Runic Forge',
      values: { colorway: 'ironhills_basalt', accentColor: '', hearthWidth: 1.20, hasAnvilAndTrough: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Hearth',
      values: { colorway: 'ironhills_basalt', accentColor: '', hearthWidth: 0.95, hasAnvilAndTrough: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Khazad Foundry',
      values: { colorway: 'gilded_khazad', accentColor: '', hearthWidth: 1.50, hasAnvilAndTrough: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Molten Night Smelter',
      values: { colorway: 'magma_obsidian', accentColor: '#FF6B1A', hearthWidth: 1.25, hasAnvilAndTrough: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Gilded Smelting Hearth',
      values: { colorway: 'gilded_khazad', accentColor: '#00E5FF', hearthWidth: 1.40, hasAnvilAndTrough: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dwarven_warhammer',
    'blacksmith_weapon_rack',
    'dwarven_ore_cart',
    'runic_ingot_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironhills_basalt', 'gilded_khazad', 'magma_obsidian'], 'ironhills_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hearthWidth = clamp(options.hearthWidth, 0.95, 1.50, 1.20);
  const hasAnvilAndTrough = options.hasAnvilAndTrough !== undefined ? Boolean(options.hasAnvilAndTrough) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hearthWidth, hasAnvilAndTrough, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    ironhills_basalt: {
      stone: '#5E6673', stoneDark: '#444B56', iron: '#363D47', steel: '#8B97A6',
      brass: '#D4A24C', wood: '#7D512D', leather: '#5A3822', ember: '#FF8C1A', water: '#2A5C6B'
    },
    gilded_khazad: {
      stone: '#6B6760', stoneDark: '#4B4842', iron: '#3A3E46', steel: '#A6B2BF',
      brass: '#E6B84C', wood: '#6E4222', leather: '#4D2E1B', ember: '#FFAE2B', water: '#255E70'
    },
    magma_obsidian: {
      stone: '#3E424D', stoneDark: '#2A2D36', iron: '#292E38', steel: '#788496',
      brass: '#C9843B', wood: '#593722', leather: '#42281A', ember: '#FF521B', water: '#214A59'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ironhills_basalt;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const plinthH = 0.14 * S;
  const hearthW = hearthWidth * S;
  const hearthH = 0.76 * S;
  const hearthD = 0.88 * S;
  const plinthW = hearthW + 0.16 * S;
  const plinthD = hearthD + 0.14 * S;
  const hearthTopY = plinthH + hearthH;
  const backWallD = 0.24 * S;
  const backWallH = 1.08 * S;
  const hoodBaseY = hearthTopY + 0.44 * S;
  const hoodH = 0.56 * S;
  const chimneyH = 0.62 * S;
  const chimneyW = Math.min(hearthW * 0.46, 0.54 * S);
  const chimneyD = 0.44 * S;
  const grateHingeY = hearthTopY + 0.025 * S;
  const grateHingeZ = -hearthD * 0.5 + backWallD + 0.04 * S;
  const grateW = hearthW - 0.24 * S;
  const grateD = hearthD - backWallD - 0.14 * S;
  const bellowsX = -hearthW * 0.5 - 0.06 * S;
  const bellowsY = plinthH + hearthH * 0.64;
  const bellowsZ = 0.04 * S;
  const rStump = 0.21 * S;
  const stumpH = 0.50 * S;
  const anvilX = hearthW * 0.5 + 0.14 * S + rStump;
  const anvilZ = 0.12 * S;
  const rTrough = 0.22 * S;
  const troughH = 0.42 * S;
  const troughX = anvilX - 0.04 * S;
  const troughZ = anvilZ - (rStump + rTrough + 0.09 * S);

  const L = strictLayout({
    S, plinthH, hearthW, hearthH, hearthD, plinthW, plinthD, hearthTopY,
    backWallD, backWallH, hoodBaseY, hoodH, chimneyH, chimneyW, chimneyD,
    grateHingeY, grateHingeZ, grateW, grateD,
    bellowsX, bellowsY, bellowsZ,
    rStump, stumpH, anvilX, anvilZ, rTrough, troughH, troughX, troughZ,
    hasAnvilAndTrough
  });

  const sm = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const matStone = makeMat('mat_forge_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_forge_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_forge_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_forge_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_forge_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_forge_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_forge_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matCoal = makeMat('mat_forge_coal', 'secondary_trim', {
    color: '#25272C', roughness: 0.92, metalness: 0.02
  });
  const matWater = makeMat('mat_forge_water', 'glass_clear', {
    color: pal.water, roughness: 0.12, metalness: 0.14,
    clearcoat: 0.65, clearcoatRoughness: 0.12
  });
  const matEmber = makeMat('mat_forge_ember', 'emissive_core', {
    color: emberHex, roughness: 0.18, metalness: 0.06,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.55,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironhills_basalt;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_forge_stone) matByName.mat_forge_stone.color.set(p.stone);
    if (matByName.mat_forge_stone_dark) matByName.mat_forge_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_forge_iron) matByName.mat_forge_iron.color.set(p.iron);
    if (matByName.mat_forge_steel) matByName.mat_forge_steel.color.set(p.steel);
    if (matByName.mat_forge_brass) matByName.mat_forge_brass.color.set(p.brass);
    if (matByName.mat_forge_wood) matByName.mat_forge_wood.color.set(p.wood);
    if (matByName.mat_forge_leather) matByName.mat_forge_leather.color.set(p.leather);
    if (matByName.mat_forge_water) matByName.mat_forge_water.color.set(p.water);
    if (matByName.mat_forge_ember) {
      matByName.mat_forge_ember.color.set(eHex);
      setDayEmissive(matByName.mat_forge_ember, eHex, 0.55);
      setNightEmissive(matByName.mat_forge_ember, eHex, 1.65);
    }
  });

  // 1. Primary Hearth Plinth & Recessed Firebox Basin
  const hearthGroup = makeGroup('forge_hearth_group');
  animGroup.add(hearthGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 2, sm, 0.96));
  const plinthMesh = markNamedPart(makeMesh('forge_plinth', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  hearthGroup.add(plinthMesh);
  plinthGeo.dispose();

  const hearthGeo = makeRecessedPanel(L.hearthW, L.hearthH, L.hearthD, 0.11 * S, L.hearthH * 0.36, 0.022 * S, { upAxis: '+y' });
  const hearthMesh = markNamedPart(makeMesh('forge_hearth_body', hearthGeo, matStone));
  hearthMesh.position.set(0, L.plinthH + L.hearthH * 0.5, 0);
  hearthGroup.add(hearthMesh);
  hearthGeo.dispose();

  // Stepped corner buttresses & brass rivets (proud by 0.016*S, zero coplanar Z-fighting)
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.hearthH + 0.04 * S, 0.11 * S, 0.018 * S, 2, sm, 0.92));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.042 * S, 0.132 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = sx * (L.hearthW * 0.5 - 0.025 * S);
      const bz = sz * (L.hearthD * 0.5 - 0.025 * S);
      const buttress = makeMesh(`forge_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matStoneDark);
      buttress.position.set(bx, L.plinthH + L.hearthH * 0.5 + 0.01 * S, bz);
      hearthGroup.add(buttress);

      const cap = makeMesh(`forge_buttress_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matIron);
      cap.position.set(bx, L.hearthTopY + 0.032 * S, bz);
      hearthGroup.add(cap);

      const rivet = makeMesh(`forge_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(bx + sx * 0.016 * S, L.hearthTopY - 0.09 * S, bz + sz * 0.056 * S);
      hearthGroup.add(rivet);
    }
  }
  buttressGeo.dispose();
  capGeo.dispose();

  // Front hearth iron strap & dwarven rune frieze decal
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW + 0.036 * S, 0.068 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const frontStrap = markNamedPart(makeMesh('forge_front_strap', strapGeo, matIron));
  frontStrap.position.set(0, L.plinthH + L.hearthH * 0.80, L.hearthD * 0.5 + 0.006 * S);
  hearthGroup.add(frontStrap);
  strapGeo.dispose();

  const matRuneFrieze = makeCanvasDecal('mat_forge_rune_frieze', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2F343D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    const step = 64;
    for (let x = 44; x < w - 44; x += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(x - 18, h * 0.5);
      ctx2d.lineTo(x, h * 0.24);
      ctx2d.lineTo(x + 18, h * 0.5);
      ctx2d.lineTo(x, h * 0.76);
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h * 0.34);
      ctx2d.lineTo(x, h * 0.66);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.28 });

  mountSurfaceDecal('forge_front_rune_frieze', hearthMesh, matRuneFrieze, [L.hearthW * 0.66, 0.16 * S], {
    face: '+z',
    offsetUV: [0, -0.08 * S],
    surfaceOffset: 0.005 * S,
    parent: hearthGroup
  });

  // Front ash-pit arch recess
  const ashArchGeo = makeRecessedPanel(L.hearthW * 0.38, L.hearthH * 0.34, 0.06 * S, 0.042 * S, 0.036 * S, 0.010 * S, { upAxis: '+z' });
  const ashArch = markNamedPart(makeMesh('forge_ash_pit', ashArchGeo, matIron));
  ashArch.position.set(0, L.plinthH + L.hearthH * 0.22, L.hearthD * 0.5 + 0.018 * S);
  hearthGroup.add(ashArch);
  ashArchGeo.dispose();

  // 2. Glowing Coal Bed & Ember Crystals inside Hearth Cavity
  const coalMoundGeo = makeSmoothBlob(L.hearthW * 0.28, {
    wSeg: 14, hSeg: 9, amp: 0.12, freq: 3.4, scaleX: 1.28, scaleY: 0.36, scaleZ: 0.82, seed: 19
  });
  const coalMound = markNamedPart(makeMesh('forge_coal_mound', coalMoundGeo, matCoal));
  coalMound.position.set(0, L.hearthTopY - 0.14 * S, 0.05 * S);
  hearthGroup.add(coalMound);
  coalMoundGeo.dispose();

  const emberChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.052 * S, 0)));
  const coalChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0)));
  const emberSpots = [
    [-0.14, 0.02, 0.06, true], [0.0, 0.045, 0.04, true], [0.15, 0.025, 0.07, true],
    [-0.08, 0.03, -0.04, true], [0.10, 0.032, -0.03, true],
    [-0.24, 0.0, 0.02, false], [0.24, 0.005, 0.03, false], [0.03, 0.01, 0.15, false], [-0.16, 0.01, 0.14, false]
  ];
  for (let i = 0; i < emberSpots.length; i++) {
    const [ex, ey, ez, isHot] = emberSpots[i];
    const chunk = makeMesh(`forge_${isHot ? 'ember' : 'coal'}_${i + 1}`, isHot ? emberChunkGeo : coalChunkGeo, isHot ? matEmber : matCoal, !isHot);
    chunk.position.set(ex * S, L.hearthTopY - 0.075 * S + ey * S, ez * S);
    chunk.rotation.set(rand() * 2.2, rand() * 3.1, rand() * 1.8);
    hearthGroup.add(chunk);
  }
  emberChunkGeo.dispose();
  coalChunkGeo.dispose();

  // 3. Backwall, Tapered Dwarven Chimney Hood, Rear Ash Door & Top Crown
  const chimneyGroup = makeGroup('forge_chimney_group');
  animGroup.add(chimneyGroup);

  const backWallZ = -L.hearthD * 0.5 + L.backWallD * 0.5;
  const backWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW - 0.06 * S, L.backWallH, L.backWallD, 0.022 * S, 2, sm, 0.92));
  const backWall = markNamedPart(makeMesh('forge_backwall', backWallGeo, matStone));
  backWall.position.set(0, L.hearthTopY + L.backWallH * 0.5 - 0.03 * S, backWallZ);
  chimneyGroup.add(backWall);
  backWallGeo.dispose();

  // Rear masonry buttress ribs & ash cleanout door (back_34 detail)
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.hearthH + L.backWallH * 0.72, 0.09 * S, 0.014 * S, 1, 2.6, 0.88));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`forge_rear_rib_${sx > 0 ? 'l' : 'r'}`, rearRibGeo, matStoneDark);
    rib.position.set(sx * (L.hearthW * 0.28), L.plinthH + (L.hearthH + L.backWallH * 0.72) * 0.5, -L.hearthD * 0.5 - 0.03 * S);
    chimneyGroup.add(rib);
  }
  rearRibGeo.dispose();

  const rearDoorGeo = makeRecessedPanel(0.26 * S, 0.28 * S, 0.045 * S, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });
  const rearDoor = markNamedPart(makeMesh('forge_rear_cleanout_door', rearDoorGeo, matIron));
  rearDoor.position.set(0, L.plinthH + L.hearthH * 0.45, -L.hearthD * 0.5 - 0.018 * S);
  chimneyGroup.add(rearDoor);
  rearDoorGeo.dispose();

  const rearHandle = makeMesh('forge_rear_handle', new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 12), matBrass);
  rearHandle.position.set(0.06 * S, L.plinthH + L.hearthH * 0.45, -L.hearthD * 0.5 - 0.044 * S);
  chimneyGroup.add(rearHandle);

  // Cantilevered Dwarven Chimney Hood + Support Brackets
  const hoodZ = -0.06 * S;
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW + 0.04 * S, L.hoodH, L.hearthD * 0.82, 0.026 * S, 2, sm, 0.54));
  const hoodMesh = markNamedPart(makeMesh('forge_chimney_hood', hoodGeo, matStoneDark));
  hoodMesh.position.set(0, L.hoodBaseY + L.hoodH * 0.5, hoodZ);
  chimneyGroup.add(hoodMesh);
  hoodGeo.dispose();

  const hoodRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW + 0.09 * S, 0.075 * S, L.hearthD * 0.86, 0.014 * S, 1, 2.8));
  const hoodRim = markNamedPart(makeMesh('forge_hood_rim', hoodRimGeo, matIron));
  hoodRim.position.set(0, L.hoodBaseY + 0.025 * S, hoodZ);
  chimneyGroup.add(hoodRim);
  hoodRimGeo.dispose();

  // Iconic Dwarven Keystone & Glowing Rune Gem on Front Hood
  const keystonePts = [
    [-0.12 * S, 0.14 * S], [0.12 * S, 0.14 * S],
    [0.085 * S, -0.11 * S], [0, -0.15 * S], [-0.085 * S, -0.11 * S]
  ];
  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, 0.055 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const keystone = markNamedPart(makeMesh('forge_hood_keystone', keystoneGeo, matBrass));
  keystone.position.set(0, L.hoodBaseY + 0.16 * S, hoodZ + L.hearthD * 0.37);
  keystone.rotation.x = -0.22;
  chimneyGroup.add(keystone);
  keystoneGeo.dispose();

  const keystoneRune = makeMesh('forge_keystone_rune', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0))), matEmber, false);
  keystoneRune.position.set(0, L.hoodBaseY + 0.16 * S, hoodZ + L.hearthD * 0.37 + 0.042 * S);
  keystoneRune.scale.set(0.85, 1.35, 0.55);
  chimneyGroup.add(keystoneRune);

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `forge_hood_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.hearthW * 0.44), L.hearthTopY + 0.04 * S, backWallZ + 0.06 * S],
      [sx * (L.hearthW * 0.44), L.hoodBaseY + 0.02 * S, hoodZ + L.hearthD * 0.30],
      [0.032 * S, 0.028 * S],
      matIron,
      { embed: 0.03 * S, radialSeg: 8, parent: chimneyGroup }
    );
  }

  // Tapered Chimney Flue & Crown Cap (top_down polish)
  const flueBaseY = L.hoodBaseY + L.hoodH - 0.03 * S;
  const flueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chimneyW, L.chimneyH, L.chimneyD, 0.022 * S, 2, sm, 0.84));
  const flueMesh = markNamedPart(makeMesh('forge_chimney_flue', flueGeo, matStone));
  flueMesh.position.set(0, flueBaseY + L.chimneyH * 0.5, hoodZ - 0.06 * S);
  chimneyGroup.add(flueMesh);
  flueGeo.dispose();

  const flueBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chimneyW * 0.96, 0.055 * S, L.chimneyD * 0.96, 0.010 * S, 1, 2.8));
  const flueBand = makeMesh('forge_chimney_band', flueBandGeo, matIron);
  flueBand.position.set(0, flueBaseY + L.chimneyH * 0.62, hoodZ - 0.06 * S);
  chimneyGroup.add(flueBand);
  flueBandGeo.dispose();

  const crownY = flueBaseY + L.chimneyH;
  const crownGeo = makeRecessedPanel(L.chimneyW * 1.04, 0.11 * S, L.chimneyD * 1.04, 0.065 * S, 0.075 * S, 0.014 * S, { upAxis: '+y' });
  const crownMesh = markNamedPart(makeMesh('forge_chimney_crown', crownGeo, matStoneDark));
  crownMesh.position.set(0, crownY + 0.035 * S, hoodZ - 0.06 * S);
  chimneyGroup.add(crownMesh);
  crownGeo.dispose();

  const rainCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chimneyW * 1.12, 0.055 * S, L.chimneyD * 1.12, 0.014 * S, 1, 2.6, 0.72));
  const rainCap = markNamedPart(makeMesh('forge_chimney_raincap', rainCapGeo, matIron));
  rainCap.position.set(0, crownY + 0.19 * S, hoodZ - 0.06 * S);
  chimneyGroup.add(rainCap);
  rainCapGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `forge_cap_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [sx * L.chimneyW * 0.38, crownY + 0.07 * S, hoodZ - 0.06 * S + sz * L.chimneyD * 0.36],
        [sx * L.chimneyW * 0.40, crownY + 0.18 * S, hoodZ - 0.06 * S + sz * L.chimneyD * 0.38],
        0.018 * S,
        matIron,
        { embed: 0.02 * S, radialSeg: 6, parent: chimneyGroup }
      );
    }
  }

  // 4. Hinged Iron Spark-Grate Lid (lid_pivot at upper-rear rim Z <= baseCenter.z, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.grateHingeY, L.grateHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.92, 0, 0] });

  const grateFrameGeo = makeRecessedPanel(L.grateW, 0.038 * S, L.grateD, 0.048 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' });
  const grateFrame = markNamedPart(makeMesh('forge_grate_frame', grateFrameGeo, matIron));
  grateFrame.position.set(0, 0.019 * S, L.grateD * 0.5);
  lidOffset.add(grateFrame);
  grateFrameGeo.dispose();

  const barCount = 5;
  const barGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, L.grateD - 0.06 * S, 8);
  barGeo.rotateX(Math.PI * 0.5);
  for (let i = 0; i < barCount; i++) {
    const frac = (i / (barCount - 1)) * 2 - 1;
    const bar = makeMesh(`forge_grate_bar_${i + 1}`, barGeo, matSteel);
    bar.position.set(frac * (L.grateW * 0.36), 0.020 * S, L.grateD * 0.5);
    lidOffset.add(bar);
  }
  barGeo.dispose();

  const grateHandle = makeMesh('forge_grate_handle', new THREE.TorusGeometry(0.038 * S, 0.009 * S, 8, 12), matBrass);
  grateHandle.position.set(0, 0.032 * S, L.grateD + 0.022 * S);
  grateHandle.rotation.x = Math.PI * 0.35;
  lidOffset.add(grateHandle);

  // 5. Side Dwarven Bellows & Articulated Pump Lever (lever_pivot on -X side)
  const bellowsBracket = makeStrutBetween(
    'forge_bellows_nozzle',
    [-L.hearthW * 0.5 + 0.04 * S, L.bellowsY, L.bellowsZ],
    [L.bellowsX - 0.14 * S, L.bellowsY, L.bellowsZ],
    [0.046 * S, 0.034 * S],
    matIron,
    { embed: 0.03 * S, radialSeg: 10, parent: hearthGroup }
  );
  markNamedPart(bellowsBracket);

  const bellowsStand = makeStrutBetween(
    'forge_bellows_stand',
    [L.bellowsX - 0.24 * S, L.plinthH * 0.3, L.bellowsZ],
    [L.bellowsX - 0.24 * S, L.bellowsY - 0.06 * S, L.bellowsZ],
    [0.032 * S, 0.026 * S],
    matIron,
    { embed: 0.03 * S, radialSeg: 8, parent: hearthGroup }
  );
  markNamedPart(bellowsStand);

  const bellowsPts = [
    [0.0, -0.05 * S], [0.36 * S, -0.17 * S], [0.46 * S, -0.09 * S],
    [0.46 * S, 0.09 * S], [0.36 * S, 0.17 * S], [0.0, 0.05 * S]
  ];
  const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bellowsPts, 0.034 * S, 0.008 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 1
  }));
  const lowerPaddle = markNamedPart(makeMesh('forge_bellows_lower', paddleGeo, matWood));
  lowerPaddle.position.set(L.bellowsX - 0.06 * S, L.bellowsY - 0.045 * S, L.bellowsZ);
  lowerPaddle.rotation.y = Math.PI;
  hearthGroup.add(lowerPaddle);

  const leatherBagGeo = makeSmoothBlob(0.16 * S, {
    wSeg: 12, hSeg: 8, amp: 0.06, freq: 3.5, scaleX: 1.18, scaleY: 0.56, scaleZ: 0.92, seed: 11
  });
  const leatherBag = markNamedPart(makeMesh('forge_bellows_bag', leatherBagGeo, matLeather));
  leatherBag.position.set(L.bellowsX - 0.28 * S, L.bellowsY + 0.02 * S, L.bellowsZ);
  hearthGroup.add(leatherBag);
  leatherBagGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bellowsX - 0.06 * S, L.bellowsY + 0.015 * S, L.bellowsZ], {
    role: 'bellows_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-26, 12] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pump_offset', { rot: [0, 0, -0.12 - openAmount * 0.24] });

  const upperPaddle = markNamedPart(makeMesh('forge_bellows_upper', paddleGeo, matWood));
  upperPaddle.position.set(0, 0.065 * S, 0);
  upperPaddle.rotation.y = Math.PI;
  leverOffset.add(upperPaddle);
  paddleGeo.dispose();

  const bellowsClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.046 * S, 0.14 * S, 0.008 * S, 1, 2.8));
  const bellowsClasp = makeMesh('forge_bellows_clasp', bellowsClaspGeo, matBrass);
  bellowsClasp.position.set(-0.34 * S, 0.078 * S, 0);
  leverOffset.add(bellowsClasp);
  bellowsClaspGeo.dispose();

  makeStrutBetween(
    'forge_bellows_handle',
    [-0.38 * S, 0.075 * S, 0],
    [-0.64 * S, 0.14 * S, 0],
    [0.018 * S, 0.015 * S],
    matIron,
    { embed: 0.02 * S, radialSeg: 8, parent: leverOffset }
  );
  const handleKnob = makeMesh('forge_bellows_knob', new THREE.SphereGeometry(0.028 * S, 10, 8), matBrass);
  handleKnob.position.set(-0.65 * S, 0.142 * S, 0);
  leverOffset.add(handleKnob);

  // 6. Optional Side Dwarven Anvil on Oak Stump & Quench Trough (hasAnvilAndTrough structure knob)
  const anvilGroup = makeGroup('forge_anvil_station');
  if (L.hasAnvilAndTrough) {
    animGroup.add(anvilGroup);

    // Tapered oak stump (closed watertight lathe profile)
    const stumpProfile = [
      [0, 0],
      [L.rStump * 1.06, 0],
      [L.rStump * 1.04, L.stumpH * 0.18],
      [L.rStump * 0.96, L.stumpH * 0.65],
      [L.rStump * 0.94, L.stumpH],
      [0, L.stumpH]
    ];
    const stumpGeo = makeLatheProfile(stumpProfile, 14, null, 28);
    const stumpMesh = markNamedPart(makeMesh('forge_anvil_stump', stumpGeo, matWood));
    stumpMesh.position.set(L.anvilX, 0, L.anvilZ);
    anvilGroup.add(stumpMesh);
    stumpGeo.dispose();

    const hoopGeo = new THREE.TorusGeometry(L.rStump * 0.98, 0.014 * S, 8, 18);
    hoopGeo.rotateX(Math.PI * 0.5);
    for (const [hi, hy] of [[1, L.stumpH * 0.24], [2, L.stumpH * 0.78]]) {
      const hoop = makeMesh(`forge_stump_band_${hi}`, hoopGeo, matIron);
      hoop.position.set(L.anvilX, hy, L.anvilZ);
      anvilGroup.add(hoop);
    }
    hoopGeo.dispose();

    // Sculpted Dwarven Horned Anvil
    const anvilBaseY = L.stumpH - 0.012 * S;
    const anvilFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.08 * S, 0.22 * S, 0.014 * S, 1, 2.8, 0.82));
    const anvilFoot = markNamedPart(makeMesh('forge_anvil_foot', anvilFootGeo, matIron));
    anvilFoot.position.set(L.anvilX, anvilBaseY + 0.04 * S, L.anvilZ);
    anvilGroup.add(anvilFoot);
    anvilFootGeo.dispose();

    const anvilWaistGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.12 * S, 0.14 * S, 0.016 * S, 1, 2.6, 1.10));
    const anvilWaist = makeMesh('forge_anvil_waist', anvilWaistGeo, matIron);
    anvilWaist.position.set(L.anvilX, anvilBaseY + 0.13 * S, L.anvilZ);
    anvilGroup.add(anvilWaist);
    anvilWaistGeo.dispose();

    const anvilFaceY = anvilBaseY + 0.225 * S;
    const anvilFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.105 * S, 0.19 * S, 0.014 * S, 2, 2.8));
    const anvilFace = markNamedPart(makeMesh('forge_anvil_face', anvilFaceGeo, matSteel));
    anvilFace.position.set(L.anvilX, anvilFaceY, L.anvilZ);
    anvilGroup.add(anvilFace);
    anvilFaceGeo.dispose();

    // Tapered conical anvil horn pointing +X (rotation.z = -Math.PI/2 maps +Y -> +X)
    const hornProfile = [
      [0, 0],
      [0.068 * S, 0],
      [0.056 * S, 0.07 * S],
      [0.028 * S, 0.16 * S],
      [0.008 * S, 0.21 * S],
      [0, 0.215 * S]
    ];
    const hornGeo = bakeConvexEdgeHighlight(makeLatheProfile(hornProfile, 12, [0.82, 1.0, 1.0], 30));
    const anvilHorn = markNamedPart(makeMesh('forge_anvil_horn', hornGeo, matSteel));
    anvilHorn.rotation.z = -Math.PI * 0.5;
    anvilHorn.position.set(L.anvilX + 0.16 * S, anvilFaceY + 0.006 * S, L.anvilZ);
    anvilGroup.add(anvilHorn);
    hornGeo.dispose();

    // Forging Hammer resting on the anvil face
    const hammerY = anvilFaceY + 0.052 * S + 0.032 * S;
    const hammerHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.062 * S, 0.062 * S, 0.010 * S, 1, 2.8));
    const hammerHead = markNamedPart(makeMesh('forge_hammer_head', hammerHeadGeo, matSteel));
    hammerHead.position.set(L.anvilX - 0.04 * S, hammerY, L.anvilZ - 0.01 * S);
    hammerHead.rotation.y = 0.42;
    anvilGroup.add(hammerHead);
    hammerHeadGeo.dispose();

    makeStrutBetween(
      'forge_hammer_handle',
      [L.anvilX - 0.04 * S, hammerY, L.anvilZ - 0.01 * S],
      [L.anvilX + 0.06 * S, hammerY - 0.008 * S, L.anvilZ + 0.19 * S],
      [0.014 * S, 0.016 * S],
      matWood,
      { embed: 0.015 * S, radialSeg: 8, parent: anvilGroup }
    );

    // Iron-banded Wooden Quench Trough with Glossy Water Surface
    const troughGeo = makeRecessedPanel(L.rTrough * 2.0, L.troughH, L.rTrough * 1.85, 0.042 * S, L.troughH * 0.72, 0.016 * S, { upAxis: '+y' });
    const troughMesh = markNamedPart(makeMesh('forge_quench_trough', troughGeo, matWood));
    troughMesh.position.set(L.troughX, L.troughH * 0.5, L.troughZ);
    anvilGroup.add(troughMesh);
    troughGeo.dispose();

    const tBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTrough * 2.04, 0.036 * S, L.rTrough * 1.89, 0.010 * S, 1, 2.8));
    for (const [ti, ty] of [[1, L.troughH * 0.25], [2, L.troughH * 0.78]]) {
      const tBand = makeMesh(`forge_trough_band_${ti}`, tBandGeo, matIron);
      tBand.position.set(L.troughX, ty, L.troughZ);
      anvilGroup.add(tBand);
    }
    tBandGeo.dispose();

    const waterGeo = makeRoundedBox(L.rTrough * 1.56, 0.04 * S, L.rTrough * 1.42, 0.008 * S, 1, 2.4);
    const waterMesh = markNamedPart(makeMesh('forge_quench_water', waterGeo, matWater, false));
    waterMesh.position.set(L.troughX, L.troughH * 0.78, L.troughZ);
    anvilGroup.add(waterMesh);
    waterGeo.dispose();
  }
  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.hearthTopY - 0.04 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, L.hasAnvilAndTrough
    ? [L.anvilX, L.stumpH + 0.265 * S, L.anvilZ]
    : [L.hearthW * 0.34, L.hearthTopY + 0.02 * S, L.hearthD * 0.28], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, L.hasAnvilAndTrough
    ? [L.troughX, L.troughH + 0.02 * S, L.troughZ]
    : [-L.hearthW * 0.34, L.hearthTopY + 0.02 * S, L.hearthD * 0.28], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.hoodBaseY + 0.065 * S, L.hearthD * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(hearthGroup, {
    name: 'col_forge_hearth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(chimneyGroup, {
    name: 'col_forge_chimney',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  if (L.hasAnvilAndTrough) {
    addAutoCollider(anvilGroup, {
      name: 'col_forge_anvil_station',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}