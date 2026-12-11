// Asset: mortar_and_pestle_stone | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted stone mortar & pestle crafting prop with turned wood coaster, forged metal band, and herb/crystal contents.
// Rig: static_diorama with zeroed pestle_pivot | Align: bottom-only | PBR: 5-tier matte stone to brushed brass & glossy crystals.

export const meta = {
  id: 'mortar_and_pestle_stone',
  name: 'Stone Mortar and Pestle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'alchemy', 'kitchen', 'mortar', 'pestle', 'stone', 'herbs', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the stone grinding basin for crushed herbs, powders, or arcane VFX',
    top_stack: 'Top rim plane of the mortar bowl for small prop placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'granite_apothecary',
      options: ['granite_apothecary', 'basalt_alchemist', 'sandstone_hearth', 'jade_imperial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.34,
      max: 0.62,
      step: 0.02
    },
    hasMetalBand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHerbContents: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Apothecary Granite Set',
      values: { colorway: 'granite_apothecary', accentColor: '', bowlWidth: 0.46, hasMetalBand: true, hasHerbContents: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hearth Mortar',
      values: { colorway: 'sandstone_hearth', accentColor: '', bowlWidth: 0.36, hasMetalBand: false, hasHerbContents: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Imperial Jade Basin',
      values: { colorway: 'jade_imperial', accentColor: '', bowlWidth: 0.60, hasMetalBand: true, hasHerbContents: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Basalt Grinder',
      values: { colorway: 'basalt_alchemist', accentColor: '#00E5FF', bowlWidth: 0.50, hasMetalBand: true, hasHerbContents: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Rustic Stone Bowl',
      values: { colorway: 'sandstone_hearth', accentColor: '#FF9E2C', bowlWidth: 0.56, hasMetalBand: false, hasHerbContents: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'alchemist_herb_rack',
    'glass_potion_phials',
    'apothecary_balance_scale',
    'wooden_crafting_workbench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeCurvedPatch, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['granite_apothecary', 'basalt_alchemist', 'sandstone_hearth', 'jade_imperial'], 'granite_apothecary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlWidth = clamp(options.bowlWidth, 0.34, 0.62, 0.46);
  const hasMetalBand = options.hasMetalBand !== undefined ? Boolean(options.hasMetalBand) : true;
  const hasHerbContents = options.hasHerbContents !== undefined ? Boolean(options.hasHerbContents) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlWidth, hasMetalBand, hasHerbContents, nightMode, scale: scaleVal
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
    granite_apothecary: {
      stone: '#7A828E', stoneDark: '#5E6672', wood: '#8E5E36',
      metal: '#D4A24C', herb: '#4B9446', berry: '#C94B4B', gem: '#38E8A8'
    },
    basalt_alchemist: {
      stone: '#484F5A', stoneDark: '#353B45', wood: '#5C3C24',
      metal: '#B8C4D0', herb: '#3B8C5A', berry: '#9B5DE5', gem: '#00E5FF'
    },
    sandstone_hearth: {
      stone: '#C6A982', stoneDark: '#A88B64', wood: '#7D4E2A',
      metal: '#B67B42', herb: '#5A9E42', berry: '#D95D39', gem: '#FF9E2C'
    },
    jade_imperial: {
      stone: '#5E8E78', stoneDark: '#456E5C', wood: '#5A3222',
      metal: '#E2B44C', herb: '#6BB852', berry: '#D64550', gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.granite_apothecary;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rOuter = (bowlWidth * 0.5) * S;
  const bowlH = rOuter * 1.18;
  const rFoot = rOuter * 0.72;
  const rWaist = rOuter * 0.79;
  const rBelly = rOuter;
  const rRimOuter = rOuter * 0.96;
  const rRimInner = rOuter * 0.75;
  const cavityBotY = bowlH * 0.29;
  const padH = 0.008 * S;
  const coasterH = 0.028 * S;
  const rCoaster = rOuter * 1.06;
  const mortarBaseY = padH + coasterH - 0.005 * S;
  const pestleLen = bowlH * 1.48;
  const rPestleBulb = rRimInner * 0.27;
  const rPestleNeck = rPestleBulb * 0.56;
  const rPestleTop = rPestleBulb * 0.78;
  const L = strictLayout({
    S, rOuter, bowlH, rFoot, rWaist, rBelly, rRimOuter, rRimInner,
    cavityBotY, padH, coasterH, rCoaster, mortarBaseY,
    pestleLen, rPestleBulb, rPestleNeck, rPestleTop
  });

  const matStone = makeMat('mat_mortar_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: Math.max(0.86, roleProfile.roughnessLadder.primary),
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matStoneTrim = makeMat('mat_mortar_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.82,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_coaster_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matPad = makeMat('mat_coaster_pad', 'secondary_trim', {
    color: '#3A322C',
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matMetal = makeMat('mat_mortar_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHerb = makeMat('mat_herb_foliage', 'cloth_accent', {
    color: pal.herb,
    roughness: 0.68,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBerry = makeMat('mat_spice_berry', 'organic_skin', {
    color: pal.berry,
    roughness: 0.42,
    metalness: 0.04
  });
  const matGem = makeMat('mat_reagent_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.granite_apothecary;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_mortar_stone) matByName.mat_mortar_stone.color.set(p.stone);
    if (matByName.mat_mortar_stone_dark) matByName.mat_mortar_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_coaster_wood) matByName.mat_coaster_wood.color.set(p.wood);
    if (matByName.mat_mortar_metal) matByName.mat_mortar_metal.color.set(p.metal);
    if (matByName.mat_herb_foliage) matByName.mat_herb_foliage.color.set(p.herb);
    if (matByName.mat_spice_berry) matByName.mat_spice_berry.color.set(p.berry);
    if (matByName.mat_reagent_gem) {
      matByName.mat_reagent_gem.color.set(gHex);
      setDayEmissive(matByName.mat_reagent_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_reagent_gem, gHex, 1.35);
    }
  });

  const radialSeg = lodSeg(28, 16);

  const coasterGeo = makeLatheProfile([
    [0, 0],
    [L.rCoaster * 0.94, 0],
    [L.rCoaster, L.coasterH * 0.35],
    [L.rCoaster * 0.99, L.coasterH * 0.82],
    [L.rCoaster * 0.92, L.coasterH],
    [L.rFoot * 1.05, L.coasterH],
    [L.rFoot * 1.02, L.coasterH * 0.80],
    [0, L.coasterH * 0.80]
  ], radialSeg, null, 38);
  const coasterMesh = markNamedPart(makeMesh('mortar_coaster', coasterGeo, matWood));
  coasterMesh.position.set(0, L.padH, 0);
  animGroup.add(coasterMesh);
  coasterGeo.dispose();

  const padGeo = makeRoundedBox(0.044 * S, L.padH + 0.004 * S, 0.044 * S, 0.008 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const pad = makeMesh(`coaster_pad_${i + 1}`, padGeo, matPad);
    pad.position.set(Math.cos(ang) * L.rCoaster * 0.72, (L.padH + 0.004 * S) * 0.5, Math.sin(ang) * L.rCoaster * 0.72);
    pad.rotation.y = -ang;
    animGroup.add(pad);
  }
  padGeo.dispose();

  const mortarGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.bowlH * 0.05],
    [L.rFoot * 0.99, L.bowlH * 0.14],
    [L.rWaist, L.bowlH * 0.24],
    [L.rBelly * 0.95, L.bowlH * 0.42],
    [L.rBelly, L.bowlH * 0.62],
    [L.rBelly * 0.98, L.bowlH * 0.82],
    [L.rRimOuter, L.bowlH * 0.93],
    [L.rRimOuter * 0.97, L.bowlH * 0.99],
    [(L.rRimOuter + L.rRimInner) * 0.5, L.bowlH],
    [L.rRimInner * 1.02, L.bowlH * 0.98],
    [L.rRimInner, L.bowlH * 0.89],
    [L.rRimInner * 0.93, L.bowlH * 0.68],
    [L.rRimInner * 0.75, L.bowlH * 0.46],
    [L.rRimInner * 0.42, L.bowlH * 0.33],
    [0, L.cavityBotY]
  ], radialSeg, null, 34);
  const mortarMesh = markNamedPart(makeMesh('mortar_bowl', mortarGeo, matStone));
  mortarMesh.position.set(0, L.mortarBaseY, 0);
  animGroup.add(mortarMesh);
  mortarGeo.dispose();

  const spoutShape = [
    [-0.048 * S, 0.018 * S],
    [-0.028 * S, -0.008 * S],
    [0, -0.016 * S],
    [0.028 * S, -0.008 * S],
    [0.048 * S, 0.018 * S],
    [0.036 * S, 0.022 * S],
    [0, 0.004 * S],
    [-0.036 * S, 0.022 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutShape, 0.072 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
  }));
  const spoutMesh = markNamedPart(makeMesh('mortar_spout', spoutGeo, matStone));
  spoutMesh.position.set(0, L.mortarBaseY + L.bowlH * 0.93, L.rRimOuter * 0.94);
  spoutMesh.rotation.x = 0.14;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.bowlH * 0.46, 0.024 * S, 0.008 * S, 2, 2.3, 0.86));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rib = makeMesh(`mortar_carved_rib_${i + 1}`, ribGeo, matStoneTrim);
    rib.position.set(
      Math.sin(ang) * (L.rBelly * 0.955),
      L.mortarBaseY + L.bowlH * 0.56,
      Math.cos(ang) * (L.rBelly * 0.955)
    );
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.058 * S, 0.014 * S],
    [0.050 * S, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(18, 12), null, 35));
  const bossMesh = markNamedPart(makeMesh('mortar_front_boss', bossGeo, hasMetalBand ? matMetal : matStoneTrim));
  bossMesh.rotation.x = Math.PI * 0.5;
  bossMesh.position.set(0, L.mortarBaseY + L.bowlH * 0.54, L.rBelly * 0.94);
  animGroup.add(bossMesh);
  bossGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_mortar_emblem_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B44C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F5D98E';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.56);
    ctx2d.lineTo(cx + r * 0.48, cy + r * 0.36);
    ctx2d.lineTo(cx - r * 0.48, cy + r * 0.36);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#E2B44C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RX', cx, cy + r * 0.08, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.24 });

  mountSurfaceDecal('mortar_front_decal', bossMesh, matEmblemDecal, [0.088 * S, 0.088 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  if (hasMetalBand) {
    const rBandInner = L.rBelly * 0.965;
    const rBandOuter = L.rBelly * 1.032;
    const bandH = L.bowlH * 0.17;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rBandInner, 0],
      [rBandOuter, 0.004 * S],
      [rBandOuter, bandH - 0.004 * S],
      [rBandInner, bandH],
      [rBandInner, 0]
    ], radialSeg, null, 30));
    const bandMesh = markNamedPart(makeMesh('mortar_metal_band', bandGeo, matMetal));
    bandMesh.position.set(0, L.mortarBaseY + L.bowlH * 0.54 - bandH * 0.5, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.052 * S, 0.009 * S, 2, 2.4));
    const ringGeo = new THREE.TorusGeometry(0.038 * S, 0.0095 * S, 8, 16);
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const lug = markNamedPart(makeMesh(`mortar_lug_${side}`, lugGeo, matMetal));
      lug.position.set(sx * (L.rBelly * 1.02), L.mortarBaseY + L.bowlH * 0.54, 0);
      animGroup.add(lug);

      const ring = makeMesh(`mortar_ring_${side}`, ringGeo, matMetal);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(sx * (L.rBelly * 1.06), L.mortarBaseY + L.bowlH * 0.48, 0);
      ring.rotation.z = sx * 0.22;
      animGroup.add(ring);
    }
    lugGeo.dispose();
    ringGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const rivet = makeMesh(`mortar_rivet_${i + 1}`, rivetGeo, matMetal);
      rivet.position.set(
        Math.sin(ang) * (L.rBelly * 1.036),
        L.mortarBaseY + L.bowlH * 0.54,
        Math.cos(ang) * (L.rBelly * 1.036)
      );
      animGroup.add(rivet);
    }
    rivetGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.068 * S, 0.026 * S, 0.008 * S, 2, 2.4));
    const clasp = markNamedPart(makeMesh('mortar_rear_clasp', claspGeo, matMetal));
    clasp.position.set(0, L.mortarBaseY + L.bowlH * 0.54, -(L.rBelly * 1.02));
    animGroup.add(clasp);
    claspGeo.dispose();

    const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
    const runeGem = makeMesh('mortar_rune_gem', runeGemGeo, matGem, false);
    runeGem.position.set(0, L.mortarBaseY + L.bowlH * 0.54, -(L.rBelly * 1.038));
    animGroup.add(runeGem);
    runeGemGeo.dispose();
  }

  if (hasHerbContents) {
    const moundGeo = makeSmoothBlob(L.rRimInner * 0.62, {
      wSeg: 14, hSeg: 10, amp: 0.12, freq: 3.4, scaleX: 1.02, scaleY: 0.36, scaleZ: 0.98, seed: 11
    });
    const mound = markNamedPart(makeMesh('herb_mound', moundGeo, matHerb));
    mound.position.set(0, L.mortarBaseY + L.cavityBotY + 0.028 * S, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const leafGeo = makeCurvedPatch(0.056 * S, 0.032 * S, 0.005 * S, 1.8, 0.9, { segX: 6, segY: 4, oval: 0.92 });
    const leafCoords = [
      [0.052, 0.048, 0.045, 0.35, 0.6, 0.25],
      [-0.062, 0.044, 0.032, 0.42, -1.1, -0.22],
      [0.018, 0.052, -0.058, -0.32, 2.2, 0.18],
      [-0.038, 0.046, -0.042, -0.28, -2.5, -0.30]
    ];
    for (let i = 0; i < leafCoords.length; i++) {
      const [lx, ly, lz, rx, ry, rz] = leafCoords[i];
      const leaf = makeMesh(`herb_leaf_${i + 1}`, leafGeo, matHerb);
      leaf.position.set(lx * (L.rRimInner / (0.172 * S)) * S, L.mortarBaseY + L.cavityBotY + ly * S, lz * (L.rRimInner / (0.172 * S)) * S);
      leaf.rotation.set(rx + (rand() - 0.5) * 0.1, ry, rz);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const berryGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.0, seed: 23 });
    const berryCoords = [
      [0.044, 0.044, -0.024],
      [-0.048, 0.046, 0.046],
      [0.012, 0.050, 0.056],
      [-0.022, 0.048, -0.054]
    ];
    for (let i = 0; i < berryCoords.length; i++) {
      const [bx, by, bz] = berryCoords[i];
      const berry = makeMesh(`spice_berry_${i + 1}`, berryGeo, matBerry);
      berry.position.set(bx * S, L.mortarBaseY + L.cavityBotY + by * S, bz * S);
      animGroup.add(berry);
    }
    berryGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const crystalCoords = [
      [0.036, 0.054, 0.026, 0.35, 0.4, 0.2, 0.85, 1.45, 0.85],
      [-0.034, 0.052, 0.018, -0.28, 1.2, -0.35, 0.72, 1.25, 0.72],
      [0.008, 0.056, -0.032, 0.22, 2.1, 0.18, 0.65, 1.18, 0.65]
    ];
    for (let i = 0; i < crystalCoords.length; i++) {
      const [cx, cy, cz, rx, ry, rz, sx, sy, sz] = crystalCoords[i];
      const crystal = makeMesh(`reagent_crystal_${i + 1}`, crystalGeo, matGem, false);
      crystal.position.set(cx * S, L.mortarBaseY + L.cavityBotY + cy * S, cz * S);
      crystal.rotation.set(rx, ry, rz);
      crystal.scale.set(sx, sy, sz);
      animGroup.add(crystal);
    }
    crystalGeo.dispose();
  }

  const pestlePivot = markNamedPart(mountPivotAtLocal('pestle_pivot', animGroup, [0, L.mortarBaseY + L.cavityBotY + L.rPestleBulb * 0.74, 0], {
    role: 'pestle_grind',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-26, 26], y: [-180, 180], z: [-26, 26] }
  }));
  const pestleOffset = makeOffsetGroup(pestlePivot, 'pestle_pose_offset', { rot: [-0.46, 0.42, -0.32] });

  const pestleGeo = makeLatheProfile([
    [0, -L.rPestleBulb * 0.68],
    [L.rPestleBulb * 0.62, -L.rPestleBulb * 0.56],
    [L.rPestleBulb * 0.96, -L.rPestleBulb * 0.24],
    [L.rPestleBulb, L.rPestleBulb * 0.18],
    [L.rPestleBulb * 0.86, L.pestleLen * 0.24],
    [L.rPestleNeck, L.pestleLen * 0.48],
    [L.rPestleNeck * 1.06, L.pestleLen * 0.68],
    [L.rPestleTop, L.pestleLen * 0.86],
    [L.rPestleTop * 0.94, L.pestleLen * 0.95],
    [L.rPestleTop * 0.55, L.pestleLen * 0.99],
    [0, L.pestleLen]
  ], lodSeg(22, 14), null, 34);
  const pestleMesh = markNamedPart(makeMesh('pestle_body', pestleGeo, matStone));
  pestleOffset.add(pestleMesh);
  pestleGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPestleNeck * 0.96, 0],
    [L.rPestleNeck * 1.24, 0.004 * S],
    [L.rPestleNeck * 1.24, 0.024 * S],
    [L.rPestleNeck * 0.98, 0.028 * S],
    [L.rPestleNeck * 0.96, 0]
  ], lodSeg(18, 12), null, 30));
  const collarMesh = markNamedPart(makeMesh('pestle_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.pestleLen * 0.56, 0);
  pestleOffset.add(collarMesh);
  collarGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPestleTop * 0.68, 0],
    [L.rPestleTop * 0.64, 0.012 * S],
    [L.rPestleTop * 0.34, 0.022 * S],
    [0, 0.025 * S]
  ], lodSeg(16, 10), null, 30));
  const capMesh = makeMesh('pestle_cap', capGeo, matMetal);
  capMesh.position.set(0, L.pestleLen * 0.965, 0);
  pestleOffset.add(capMesh);
  capGeo.dispose();

  const scoopGroup = makeGroup('wood_scoop_group');
  const rScoopOffset = L.rCoaster + 0.068 * S;
  scoopGroup.position.set(rScoopOffset * 0.78, 0, rScoopOffset * 0.68);
  scoopGroup.rotation.y = -0.78;
  animGroup.add(scoopGroup);

  const scoopBowlGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.032 * S, 0.009 * S],
    [0.034 * S, 0.022 * S],
    [0.028 * S, 0.024 * S],
    [0.024 * S, 0.012 * S],
    [0, 0.008 * S]
  ], lodSeg(16, 10), [1.0, 1.0, 1.32], 32);
  const scoopBowl = markNamedPart(makeMesh('wood_scoop_bowl', scoopBowlGeo, matWood));
  scoopBowl.position.set(0, 0, 0.042 * S);
  scoopGroup.add(scoopBowl);
  scoopBowlGeo.dispose();

  const scoopHandleGeo = makeRoundedBox(0.016 * S, 0.012 * S, 0.105 * S, 0.005 * S, 2, 2.4);
  const scoopHandle = makeMesh('wood_scoop_handle', scoopHandleGeo, matWood);
  scoopHandle.position.set(0, 0.014 * S, -0.032 * S);
  scoopHandle.rotation.x = -0.06;
  scoopGroup.add(scoopHandle);
  scoopHandleGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.mortarBaseY + L.cavityBotY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.mortarBaseY + L.bowlH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_mortar_base',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}