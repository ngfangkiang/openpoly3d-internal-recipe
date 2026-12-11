// Asset: cursed_skull_totem | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stepped octagonal plinth + carved totem shaft + sculpted vinyl skull + core_pivot crystal
// Knobs: colorway, accentColor, totemHeight, hasCursedHorns, hasOrbitRunes, nightMode, scale

export const meta = {
  id: 'cursed_skull_totem',
  name: 'Cursed Skull Totem',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cursed_shrine', 'arcane_emitter', 'customizable_colorway'],
  sceneTags: ['dungeon', 'totem', 'skull', 'cursed', 'shrine', 'arcane', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 19, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown apex above the skull for cursed flames, ritual orbs, or status VFX',
    slot_1: 'Front stone offering ledge for ritual candles, relics, or small loot pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'necrotic_obsidian',
      options: ['necrotic_obsidian', 'mossy_crypt', 'crimson_bloodstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    totemHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.95,
      min: 1.45,
      max: 2.55,
      step: 0.05
    },
    hasCursedHorns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOrbitRunes: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Necrotic Obsidian Totem',
      values: { colorway: 'necrotic_obsidian', accentColor: '', totemHeight: 1.95, hasCursedHorns: true, hasOrbitRunes: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Pillar',
      values: { colorway: 'mossy_crypt', accentColor: '', totemHeight: 1.45, hasCursedHorns: false, hasOrbitRunes: false, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Bloodstone Monolith',
      values: { colorway: 'crimson_bloodstone', accentColor: '', totemHeight: 2.55, hasCursedHorns: true, hasOrbitRunes: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Spectral Totem',
      values: { colorway: 'necrotic_obsidian', accentColor: '#00E5FF', totemHeight: 2.05, hasCursedHorns: true, hasOrbitRunes: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Horned Mossy Shrine',
      values: { colorway: 'mossy_crypt', accentColor: '#FF9E2C', totemHeight: 1.75, hasCursedHorns: true, hasOrbitRunes: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_brazier_stand',
    'cursed_rune_altar',
    'hanging_iron_cage',
    'dungeon_skull_pile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['necrotic_obsidian', 'mossy_crypt', 'crimson_bloodstone'], 'necrotic_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const totemHeight = clamp(options.totemHeight, 1.45, 2.55, 1.95);
  const hasCursedHorns = options.hasCursedHorns !== undefined ? Boolean(options.hasCursedHorns) : true;
  const hasOrbitRunes = options.hasOrbitRunes !== undefined ? Boolean(options.hasOrbitRunes) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, totemHeight, hasCursedHorns, hasOrbitRunes, nightMode, scale: scaleVal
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
    necrotic_obsidian:  { stone: '#4B515E', wood: '#5A3E2A', bone: '#DDD3C2', boneDark: '#AFA28D', iron: '#383F49', brass: '#C99B44', cloth: '#5F2B49', glow: '#2CF59A' },
    mossy_crypt:        { stone: '#636E67', wood: '#5A4632', bone: '#E0D8C4', boneDark: '#B4AA93', iron: '#45403B', brass: '#719880', cloth: '#39614A', glow: '#FF9E2C' },
    crimson_bloodstone: { stone: '#423B45', wood: '#4C2E26', bone: '#D9C9BB', boneDark: '#A89486', iron: '#31353D', brass: '#D4A24C', cloth: '#8E2536', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.necrotic_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = totemHeight * S;
  const plinthH = 0.24 * S;
  const rPlinth = 0.36 * S;
  const rShaft = 0.145 * S;
  const skullH = 0.44 * S;
  const rSkull = 0.225 * S;
  const shaftBotY = plinthH - 0.02 * S;
  const shaftTopY = totalH - skullH - 0.22 * S;
  const shaftH = Math.max(0.55 * S, shaftTopY - shaftBotY);
  const collarY = shaftBotY + shaftH;
  const skullCenterY = collarY + skullH * 0.50;
  const crownCoreY = skullCenterY + skullH * 0.56 + 0.12 * S;
  const ledgeTopY = 0.135 * S;
  const ledgeZ = rPlinth * 0.92;
  const topSocketY = crownCoreY + 0.14 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, rShaft, skullH, rSkull,
    shaftBotY, shaftTopY, shaftH, collarY, skullCenterY,
    crownCoreY, ledgeTopY, ledgeZ, topSocketY,
    hasCursedHorns, hasOrbitRunes
  });

  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_totem_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: 'subtle'
  });
  const matBone = makeMat('mat_totem_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.48, metalness: 0.04,
    microTexture: true, microKind: 'horn_bone'
  });
  const matBoneDark = makeMat('mat_totem_horn', 'secondary_trim', {
    color: pal.boneDark, roughness: 0.56, metalness: 0.04,
    microTexture: true, microKind: 'horn_bone'
  });
  const matIron = makeMat('mat_totem_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_totem_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCavity = makeMat('mat_totem_cavity', 'secondary_trim', {
    color: '#191C22', roughness: 0.92, metalness: 0.02
  });
  const matGlow = makeMat('mat_totem_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.necrotic_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
    if (matByName.mat_totem_bone) matByName.mat_totem_bone.color.set(p.bone);
    if (matByName.mat_totem_horn) matByName.mat_totem_horn.color.set(p.boneDark);
    if (matByName.mat_totem_iron) matByName.mat_totem_iron.color.set(p.iron);
    if (matByName.mat_totem_brass) matByName.mat_totem_brass.color.set(p.brass);
    if (matByName.mat_totem_cloth) matByName.mat_totem_cloth.color.set(p.cloth);
    if (matByName.mat_totem_glow) {
      matByName.mat_totem_glow.color.set(gHex);
      setDayEmissive(matByName.mat_totem_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_totem_glow, gHex, 1.55);
    }
  });

  // 1. Stepped Octagonal Stone Plinth + Iron Corner Clamps + Front Offering Ledge
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.96, L.plinthH * 0.42],
    [L.rPlinth * 0.80, L.plinthH * 0.48],
    [L.rPlinth * 0.76, L.plinthH * 0.86],
    [L.rPlinth * 0.64, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('totem_stone_plinth', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.plinthH * 0.56, 0.095 * S, 0.012 * S, 2, 2.4, 0.86));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const cx = Math.sin(ang) * L.rPlinth * 0.86;
    const cz = Math.cos(ang) * L.rPlinth * 0.86;
    const clampMesh = makeMesh(`plinth_clamp_${i + 1}`, clampGeo, matIron);
    clampMesh.position.set(cx, L.plinthH * 0.28, cz);
    clampMesh.rotation.y = ang;
    animGroup.add(clampMesh);

    const rivet = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.sin(ang) * L.rPlinth * 0.96, L.plinthH * 0.34, Math.cos(ang) * L.rPlinth * 0.96);
    animGroup.add(rivet);
  }
  clampGeo.dispose();

  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.ledgeTopY, 0.16 * S, 0.016 * S, 2, 2.35, 0.92));
  const ledgeMesh = markNamedPart(makeMesh('totem_offering_ledge', ledgeGeo, matStone));
  ledgeMesh.position.set(0, L.ledgeTopY * 0.5, L.ledgeZ - 0.02 * S);
  animGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  // Asymmetric ritual candle on front-right offering ledge
  const candleGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.025 * S, 0.078 * S], [0.021 * S, 0.088 * S], [0, 0.082 * S]
  ], 10);
  const candleMesh = makeMesh('offering_candle', candleGeo, matBone);
  candleMesh.position.set(0.072 * S, L.ledgeTopY - 0.008 * S, L.ledgeZ + 0.005 * S);
  candleMesh.rotation.z = -0.04;
  animGroup.add(candleMesh);
  candleGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0.014 * S], [0.011 * S, 0.032 * S], [0, 0.052 * S]
  ], 8);
  const flameMesh = makeMesh('offering_candle_flame', flameGeo, matGlow, false);
  flameMesh.position.set(0.074 * S, L.ledgeTopY + 0.076 * S, L.ledgeZ + 0.005 * S);
  animGroup.add(flameMesh);
  flameGeo.dispose();

  // Rear stone spine buttress for strong back-3/4 silhouette
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.08 * S, 0], [0.08 * S, 0], [0.055 * S, L.shaftH * 0.72], [0, L.shaftH * 0.82], [-0.055 * S, L.shaftH * 0.72]
  ], 0.11 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const buttressMesh = markNamedPart(makeMesh('totem_rear_buttress', buttressGeo, matStone));
  buttressMesh.position.set(0, L.plinthH * 0.55, -L.rShaft * 0.92);
  animGroup.add(buttressMesh);
  buttressGeo.dispose();

  // 2. Carved Totem Pillar Shaft + Iron Collars + Asymmetric Cloth Wrap
  const shaftGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft * 1.18, 0],
    [L.rShaft * 1.08, L.shaftH * 0.12],
    [L.rShaft * 0.94, L.shaftH * 0.34],
    [L.rShaft * 1.06, L.shaftH * 0.56],
    [L.rShaft * 0.92, L.shaftH * 0.78],
    [L.rShaft * 1.24, L.shaftH * 0.94],
    [L.rShaft * 1.32, L.shaftH],
    [0, L.shaftH]
  ], 12);
  const shaftMesh = markNamedPart(makeMesh('totem_pillar_shaft', shaftGeo, matWood));
  shaftMesh.position.set(0, L.shaftBotY, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const bandGeo = new THREE.TorusGeometry(L.rShaft * 1.03, 0.022 * S, 8, 16);
  for (const [bIdx, frac] of [[1, 0.24], [2, 0.72]]) {
    const band = makeMesh(`shaft_iron_band_${bIdx}`, bandGeo, matIron);
    band.rotation.x = Math.PI * 0.5;
    band.position.set(0, L.shaftBotY + L.shaftH * frac, 0);
    animGroup.add(band);
  }
  bandGeo.dispose();

  const sashGeo = wrapRibbonOnSurface(
    () => L.rShaft * 1.01,
    L.shaftBotY + L.shaftH * 0.14,
    L.shaftBotY + L.shaftH * 0.44,
    { turns: 1.65, samples: 28, thickness: 0.016 * S, width: 0.068 * S, embed: 0.004 * S, startDeg: 25, profile: 'strap' }
  );
  const sashMesh = markNamedPart(makeMesh('totem_ritual_sash', sashGeo, matCloth));
  animGroup.add(sashMesh);
  sashGeo.dispose();

  // Front recessed rune tablet + Canvas Decal sigil
  const tabletW = 0.165 * S;
  const tabletH = Math.min(0.32 * S, L.shaftH * 0.36);
  const tabletGeo = makeRecessedPanel(tabletW, tabletH, 0.055 * S, 0.022 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' });
  const tabletMesh = markNamedPart(makeMesh('totem_rune_tablet', tabletGeo, matStone));
  tabletMesh.position.set(0, L.shaftBotY + L.shaftH * 0.56, L.rShaft * 0.96);
  animGroup.add(tabletMesh);
  tabletGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_totem_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#232832';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#C99B44';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.76, h * 0.48);
    ctx2d.lineTo(w * 0.5, h * 0.84);
    ctx2d.lineTo(w * 0.24, h * 0.48);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, w * 0.13, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8E2D5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HEX', w * 0.5, h * 0.92, w - 48);
  }, {
    width: 256, height: 256, roughness: 0.36, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  mountSurfaceDecal('totem_front_rune_decal', tabletMesh, matRuneDecal, [tabletW * 0.70, tabletH * 0.74], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back rune seal on rear buttress for back-3/4 view polish
  const rearSealGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.075 * S], [0.055 * S, 0], [0, -0.075 * S], [-0.055 * S, 0]
  ], 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const rearSeal = makeMesh('totem_rear_rune_seal', rearSealGeo, matBrass);
  rearSeal.position.set(0, L.shaftBotY + L.shaftH * 0.52, -L.rShaft * 0.92 - 0.058 * S);
  animGroup.add(rearSeal);
  rearSealGeo.dispose();

  // Side carved totemic spirit wings + hanging bone charms
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -0.055 * S], [0.24 * S, -0.025 * S], [0.30 * S, 0.065 * S], [0.16 * S, 0.088 * S], [0, 0.058 * S]
  ], 0.044 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const charmGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0.024 * S], [0.022 * S, 0.068 * S], [0.010 * S, 0.095 * S], [0, 0.105 * S]
  ], 8);
  const wingY = L.shaftBotY + L.shaftH * 0.80;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wing = markNamedPart(makeMesh(`totem_spirit_wing_${tag}`, wingGeo, matWood));
    wing.position.set(sx * (L.rShaft * 0.78), wingY, 0);
    if (sx < 0) wing.rotation.y = Math.PI;
    wing.rotation.z = sx * (0.08 + (rand() - 0.5) * 0.04);
    animGroup.add(wing);

    const pTop = [sx * (L.rShaft * 0.78 + 0.19 * S), wingY - 0.015 * S, 0];
    const pBot = [sx * (L.rShaft * 0.78 + 0.20 * S), wingY - 0.135 * S, 0];
    makeStrutBetween(`totem_charm_link_${tag}`, pTop, pBot, 0.008 * S, matIron, {
      embed: 0.014 * S, radialSeg: 6, parent: animGroup
    });

    const charm = makeMesh(`totem_bone_charm_${tag}`, charmGeo, matBone);
    charm.position.set(pBot[0], pBot[1] - 0.092 * S, 0);
    charm.rotation.z = sx * 0.06;
    animGroup.add(charm);
  }
  wingGeo.dispose();
  charmGeo.dispose();

  // 3. Flared Iron Cradle Collar + Sculpted Hero Cursed Skull
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rShaft * 1.15, 0],
    [L.rSkull * 1.06, 0.058 * S],
    [L.rSkull * 0.94, 0.095 * S],
    [0, 0.075 * S]
  ], 12));
  const collarMesh = markNamedPart(makeMesh('totem_skull_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.collarY - 0.02 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const craniumGeo = makeImplicitBlob([
    { pos: [0, 0.045 * S, -0.015 * S], rx: L.rSkull * 0.98, ry: L.rSkull * 0.94, rz: L.rSkull * 1.04 },
    { pos: [0, 0.015 * S, 0.085 * S], rx: L.rSkull * 0.76, ry: L.rSkull * 0.56, rz: L.rSkull * 0.62 },
    { pos: [-L.rSkull * 0.58, -0.038 * S, 0.095 * S], rx: 0.068 * S, ry: 0.056 * S, rz: 0.072 * S },
    { pos: [L.rSkull * 0.58, -0.038 * S, 0.095 * S], rx: 0.068 * S, ry: 0.056 * S, rz: 0.072 * S },
    { pos: [0, -0.095 * S, 0.085 * S], rx: L.rSkull * 0.58, ry: 0.072 * S, rz: 0.092 * S }
  ], { resolution: 20, blend: 0.055 * S, creaseAO: 0.24, seed: 11 });
  const skullMesh = markNamedPart(makeMesh('totem_cursed_skull', craniumGeo, matBone));
  skullMesh.position.set(0, L.skullCenterY, 0);
  animGroup.add(skullMesh);
  craniumGeo.dispose();

  // Sculpted lower jaw + chunky stylized teeth
  const jawGeo = makeRoundedBox(L.rSkull * 1.04, 0.088 * S, L.rSkull * 0.88, 0.022 * S, 2, 2.35, 0.86);
  const jawMesh = markNamedPart(makeMesh('skull_lower_jaw', jawGeo, matBoneDark));
  jawMesh.position.set(0, L.skullCenterY - L.skullH * 0.36, 0.068 * S);
  animGroup.add(jawMesh);
  jawGeo.dispose();

  const toothGeo = makeRoundedBox(0.034 * S, 0.054 * S, 0.028 * S, 0.008 * S, 1, 2.4);
  for (const [ti, tx] of [[1, -0.064], [2, -0.022], [3, 0.022], [4, 0.064]]) {
    const tooth = makeMesh(`skull_tooth_${ti}`, toothGeo, matBone);
    tooth.position.set(tx * S, L.skullCenterY - L.skullH * 0.28, L.rSkull * 0.78);
    tooth.rotation.z = (rand() - 0.5) * 0.12;
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  // Deep eye sockets + glowing spectral ember irises + nasal cavity
  const socketGeo = new THREE.SphereGeometry(0.056 * S, 10, 8);
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eyeSocket = makeMesh(`skull_eye_socket_${tag}`, socketGeo, matCavity);
    eyeSocket.scale.set(1.05, 0.92, 0.58);
    eyeSocket.position.set(sx * 0.076 * S, L.skullCenterY - 0.005 * S, L.rSkull * 0.80);
    animGroup.add(eyeSocket);

    const ember = makeMesh(`skull_eye_ember_${tag}`, emberGeo, matGlow, false);
    ember.position.set(sx * 0.076 * S, L.skullCenterY - 0.005 * S, L.rSkull * 0.87);
    ember.rotation.set(0.3, sx * 0.4, 0.2);
    animGroup.add(ember);
  }
  socketGeo.dispose();
  emberGeo.dispose();

  const noseGeo = makeBeveledExtrude([
    [0, 0.038 * S], [0.026 * S, -0.026 * S], [0, -0.016 * S], [-0.026 * S, -0.026 * S]
  ], 0.036 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 });
  const noseMesh = makeMesh('skull_nasal_cavity', noseGeo, matCavity);
  noseMesh.position.set(0, L.skullCenterY - 0.075 * S, L.rSkull * 0.86);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  // Forehead cursed sigil + asymmetric iron crack staple
  const browSigilGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.052 * S], [0.024 * S, 0], [0, -0.044 * S], [-0.024 * S, 0]
  ], 0.020 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const browSigil = markNamedPart(makeMesh('skull_forehead_sigil', browSigilGeo, matGlow, false));
  browSigil.position.set(0, L.skullCenterY + 0.088 * S, L.rSkull * 0.90);
  browSigil.rotation.x = -0.18;
  animGroup.add(browSigil);
  browSigilGeo.dispose();

  makeStrutBetween(
    'skull_iron_staple',
    [0.085 * S, L.skullCenterY + 0.125 * S, L.rSkull * 0.72],
    [0.145 * S, L.skullCenterY + 0.085 * S, L.rSkull * 0.56],
    0.009 * S, matIron, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
  );

  // Rear occipital iron spine-brace clamping skull to pillar
  makeStrutBetween(
    'skull_occipital_brace',
    [0, L.collarY - 0.04 * S, -L.rShaft * 0.96],
    [0, L.skullCenterY + 0.12 * S, -L.rSkull * 0.92],
    [0.026 * S, 0.020 * S], matIron, { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
  );

  // 4. Optional Cursed Horns (Structure Knob #1)
  if (L.hasCursedHorns) {
    const hornRingGeo = new THREE.TorusGeometry(0.052 * S, 0.013 * S, 8, 14);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const hornPts = [
        [sx * (L.rSkull * 0.72), L.skullCenterY + 0.075 * S, -0.015 * S],
        [sx * (L.rSkull * 1.32), L.skullCenterY + 0.135 * S, -0.045 * S],
        [sx * (L.rSkull * 1.66), L.skullCenterY + 0.265 * S, -0.025 * S],
        [sx * (L.rSkull * 1.48), L.skullCenterY + 0.425 * S, 0.035 * S]
      ];
      const hornGeo = makeTaperedTube(hornPts, [0.056 * S, 0.044 * S, 0.028 * S, 0.007 * S], 14, 8, {
        profile: 'round', capEnds: true
      });
      const hornMesh = markNamedPart(makeMesh(`skull_cursed_horn_${tag}`, hornGeo, matBoneDark));
      animGroup.add(hornMesh);
      hornGeo.dispose();

      const hRing = makeMesh(`skull_horn_ring_${tag}`, hornRingGeo, matBrass);
      hRing.position.set(sx * (L.rSkull * 0.98), L.skullCenterY + 0.102 * S, -0.030 * S);
      hRing.rotation.set(0.25, sx * 1.15, 0);
      animGroup.add(hRing);
    }
    hornRingGeo.dispose();

    const talismanRing = makeMesh('horn_talisman_ring', new THREE.TorusGeometry(0.034 * S, 0.008 * S, 6, 12), matBrass);
    talismanRing.position.set(L.rSkull * 1.46, L.skullCenterY + 0.165 * S, -0.038 * S);
    talismanRing.rotation.y = 0.45;
    animGroup.add(talismanRing);
  }

  // 5. Crown Iron Circlet + Core Pivot (Energy Core & Optional Orbiting Runes — Structure Knob #2)
  const crownRing = markNamedPart(makeMesh('skull_crown_circlet', new THREE.TorusGeometry(L.rSkull * 0.54, 0.016 * S, 8, 16), matIron));
  crownRing.rotation.x = Math.PI * 0.5;
  crownRing.position.set(0, L.skullCenterY + L.skullH * 0.48, -0.01 * S);
  animGroup.add(crownRing);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownCoreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.022, bobHz: 0.8 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.072 * S, 0)));
  const crystalMesh = markNamedPart(makeMesh('totem_soul_crystal', crystalGeo, matGlow, false));
  crystalMesh.scale.set(0.82, 1.45, 0.82);
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  if (L.hasOrbitRunes) {
    const haloGeo = new THREE.TorusGeometry(0.185 * S, 0.009 * S, 8, 22);
    const haloMesh = markNamedPart(makeMesh('totem_arcane_halo', haloGeo, matGlow, false));
    haloMesh.rotation.x = Math.PI * 0.5;
    haloMesh.userData.allowFloat = true;
    corePivot.add(haloMesh);
    haloGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0.072 * S], [0.028 * S, 0.015 * S], [0.020 * S, -0.058 * S], [0, -0.078 * S], [-0.020 * S, -0.058 * S], [-0.028 * S, 0.015 * S]
    ], 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const rOrbit = 0.235 * S;
    for (let i = 0; i < 4; i++) {
      const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
      const shard = makeMesh(`totem_orbit_rune_${i + 1}`, shardGeo, matStone);
      shard.position.set(Math.sin(ang) * rOrbit, (i % 2 === 0 ? 0.025 : -0.020) * S, Math.cos(ang) * rOrbit);
      shard.rotation.set(0.14 * (i % 2 === 0 ? 1 : -1), ang, 0.08);
      shard.userData.allowFloat = true;
      corePivot.add(shard);
    }
    shardGeo.dispose();
  }

  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-0.068 * S, L.ledgeTopY, L.ledgeZ - 0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_totem_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}