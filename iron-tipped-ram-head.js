// Asset: iron_tipped_ram_head | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted cast-iron battering ram head with swept spiral horns, beveled steel impact tip, iron-banded oak beam stub, and optional timber siege cradle.

export const meta = {
  id: 'iron_tipped_ram_head',
  name: 'Iron-Tipped Ram Head',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'siege_attachment', 'forge_relic', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'siege', 'ram', 'iron', 'prop', 'armory', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_impact: 'Front iron-tipped battering nose for siege impact sparks and shockwave VFX',
    top_stack: 'Top forged iron suspension shackle for hoist chains or status VFX',
    mount_rear: 'Rear oak timber beam socket for mounting onto a siege carriage or wall rack'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_siege', 'obsidian_ember']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamLength: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.65,
      max: 1.25,
      step: 0.05
    },
    hasDisplayCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hornBands: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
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
      label: 'Forged Iron Siege Ram',
      values: { colorway: 'forged_iron', accentColor: '', beamLength: 0.90, hasDisplayCradle: true, hornBands: 2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Iron Ram Cap',
      values: { colorway: 'forged_iron', accentColor: '', beamLength: 0.65, hasDisplayCradle: false, hornBands: 0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Siege Ram',
      values: { colorway: 'gilded_siege', accentColor: '', beamLength: 1.25, hasDisplayCradle: true, hornBands: 3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Ember-Forged Night Ram',
      values: { colorway: 'obsidian_ember', accentColor: '#FF6B2C', beamLength: 0.95, hasDisplayCradle: true, hornBands: 2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heavy Banded Field Ram',
      values: { colorway: 'gilded_siege', accentColor: '#FF9E2C', beamLength: 1.10, hasDisplayCradle: false, hornBands: 3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wheeled_siege_carriage',
    'ironbound_castle_gate',
    'forge_anvil_and_tongs',
    'siege_chain_hoist'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeStrutBetween, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_siege', 'obsidian_ember'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamLength = clamp(options.beamLength, 0.65, 1.25, 0.90);
  const hasDisplayCradle = options.hasDisplayCradle !== undefined ? Boolean(options.hasDisplayCradle) : true;
  const hornBands = clampInt(options.hornBands, 0, 3, 2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamLength, hasDisplayCradle, hornBands, nightMode, scale: scaleVal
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
    forged_iron:    { iron: '#434B56', steelTip: '#B8C4D0', horn: '#30363F', brass: '#C89B4B', wood: '#8B5E34', darkWood: '#5E3D20', ember: '#FF8C2A' },
    gilded_siege:   { iron: '#3A404A', steelTip: '#C9D3DC', horn: '#483D35', brass: '#E2B44B', wood: '#7A4926', darkWood: '#4E2E18', ember: '#FFBE3B' },
    obsidian_ember: { iron: '#2C313A', steelTip: '#8E9AA8', horn: '#23262E', brass: '#B66B36', wood: '#4D3729', darkWood: '#34241B', ember: '#FF5522' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const beamW = 0.28 * S;
  const beamH = 0.28 * S;
  const beamLen = beamLength * S;
  const runnerH = 0.072 * S;
  const beamY = hasDisplayCradle ? 0.34 * S : 0.22 * S;
  const beamFrontZ = 0.05 * S;
  const beamRearZ = beamFrontZ - beamLen;
  const collarW = beamW + 0.064 * S;
  const collarH = beamH + 0.064 * S;
  const collarD = 0.21 * S;
  const collarCenterZ = 0.04 * S;
  const headBaseZ = 0.08 * S;
  const headTipZ = 0.56 * S;
  const tipCapZ = 0.61 * S;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, beamW, beamH, beamLen, runnerH, beamY, beamFrontZ, beamRearZ,
    collarW, collarH, collarD, collarCenterZ, headBaseZ, headTipZ, tipCapZ,
    smoothK, hasDisplayCradle, hornBands
  });

  const matIron = makeMat('mat_ram_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteelTip = makeMat('mat_ram_steel_tip', 'metal_hardware', {
    color: pal.steelTip, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matHorn = makeMat('mat_ram_horn', 'secondary_trim', {
    color: pal.horn, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.78,
    microTexture: true, microKind: 'horn_bone'
  });
  const matBrass = makeMat('mat_ram_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_ram_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_ram_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matEmber = makeMat('mat_ram_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.16,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_ram_iron) matByName.mat_ram_iron.color.set(p.iron);
    if (matByName.mat_ram_steel_tip) matByName.mat_ram_steel_tip.color.set(p.steelTip);
    if (matByName.mat_ram_horn) matByName.mat_ram_horn.color.set(p.horn);
    if (matByName.mat_ram_brass) matByName.mat_ram_brass.color.set(p.brass);
    if (matByName.mat_ram_wood) matByName.mat_ram_wood.color.set(p.wood);
    if (matByName.mat_ram_dark_wood) matByName.mat_ram_dark_wood.color.set(p.darkWood);
    if (matByName.mat_ram_ember) {
      matByName.mat_ram_ember.color.set(eHex);
      setDayEmissive(matByName.mat_ram_ember, eHex, 0.16);
      setNightEmissive(matByName.mat_ram_ember, eHex, 1.45);
    }
  });

  // 1. Primary Oak Battering Beam Stub & Heavy Iron Mounting Collar
  const beamGeo = makeRoundedBox(L.beamW, L.beamH, L.beamLen, 0.032 * S, 2, L.smoothK);
  const beamMesh = markNamedPart(makeMesh('ram_timber_beam', beamGeo, matWood));
  beamMesh.position.set(0, L.beamY, L.beamFrontZ - L.beamLen * 0.5);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.034 * S, 2, 2.5, 0.94));
  const collarMesh = markNamedPart(makeMesh('ram_mounting_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.beamY, L.collarCenterZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const collarLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW + 0.022 * S, L.collarH + 0.022 * S, 0.044 * S, 0.014 * S, 1, 2.8));
  const collarLip = makeMesh('ram_collar_rear_lip', collarLipGeo, matSteelTip);
  collarLip.position.set(0, L.beamY, L.collarCenterZ - L.collarD * 0.5 + 0.012 * S);
  animGroup.add(collarLip);
  collarLipGeo.dispose();

  // Scalloped iron strap flanges extending back along the oak beam
  const flangePts = [
    [-0.042 * S, -0.095 * S], [0.042 * S, -0.095 * S],
    [0.052 * S, 0.065 * S], [0.0, 0.115 * S], [-0.052 * S, 0.065 * S]
  ];
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, 0.018 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1
  }));
  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.014 * S, 0.016 * S, 6);
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const sideFlange = makeMesh(`ram_collar_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
    sideFlange.rotation.set(0, sx * Math.PI * 0.5, Math.PI * 0.5);
    sideFlange.position.set(sx * (L.beamW * 0.5 + 0.006 * S), L.beamY, L.collarCenterZ - L.collarD * 0.5 - 0.08 * S);
    animGroup.add(sideFlange);

    for (const [ri, rz] of [[1, -0.05], [2, -0.13]]) {
      const sideBolt = makeMesh(`ram_flange_bolt_${sx > 0 ? 'l' : 'r'}_${ri}`, boltGeo, matBrass);
      sideBolt.rotation.z = Math.PI * 0.5;
      sideBolt.position.set(sx * (L.beamW * 0.5 + 0.018 * S), L.beamY, L.collarCenterZ - L.collarD * 0.5 + rz * S);
      animGroup.add(sideBolt);
    }
  }
  flangeGeo.dispose();

  // Reinforcing Iron Barrel Hoops along the Timber Beam
  const hoopCount = L.beamLen >= 1.05 * S ? 3 : 2;
  const hoopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.032 * S, L.beamH + 0.032 * S, 0.052 * S, 0.022 * S, 2, 2.6));
  const hoopZList = [];
  for (let i = 0; i < hoopCount; i++) {
    const frac = (i + 1) / (hoopCount + 1);
    const hz = L.collarCenterZ - L.collarD * 0.5 - frac * (L.beamLen - L.collarD * 0.65);
    hoopZList.push(hz);
    const hoop = markNamedPart(makeMesh(`ram_beam_hoop_${i + 1}`, hoopGeo, matIron));
    hoop.position.set(0, L.beamY, hz);
    animGroup.add(hoop);

    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const rv = makeMesh(`ram_hoop_rivet_${i + 1}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.beamW * 0.5 + 0.017 * S), L.beamY + sy * (L.beamH * 0.30), hz);
        animGroup.add(rv);
      }
    }
  }
  hoopGeo.dispose();

  // Rear Iron End-Cap Trim Ring on Timber Beam
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.020 * S, L.beamH + 0.020 * S, 0.036 * S, 0.018 * S, 1, 2.7));
  const endCap = makeMesh('ram_beam_end_cap', endCapGeo, matIron);
  endCap.position.set(0, L.beamY, L.beamRearZ + 0.024 * S);
  animGroup.add(endCap);
  endCapGeo.dispose();

  // Top Forged Iron Suspension Shackle & Hoist Ring
  const shackleZ = hoopZList[0] !== undefined ? hoopZList[0] : -L.beamLen * 0.45;
  const shackleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.034 * S, 0.096 * S, 0.009 * S, 1, 2.8));
  const shackleBase = markNamedPart(makeMesh('ram_shackle_plate', shackleBaseGeo, matSteelTip));
  shackleBase.position.set(0, L.beamY + L.beamH * 0.5 + 0.020 * S, shackleZ);
  animGroup.add(shackleBase);
  shackleBaseGeo.dispose();

  const shackleLugGeo = new THREE.TorusGeometry(0.028 * S, 0.011 * S, 8, lodSeg(14, 10), Math.PI);
  const shackleLug = makeMesh('ram_shackle_lug', shackleLugGeo, matIron);
  shackleLug.position.set(0, L.beamY + L.beamH * 0.5 + 0.032 * S, shackleZ);
  animGroup.add(shackleLug);
  shackleLugGeo.dispose();

  const rHoistRing = 0.056 * S;
  const hoistRingGeo = new THREE.TorusGeometry(rHoistRing, 0.014 * S, 10, lodSeg(18, 12));
  const hoistRing = markNamedPart(makeMesh('ram_hoist_ring', hoistRingGeo, matBrass));
  hoistRing.rotation.y = Math.PI * 0.5;
  hoistRing.position.set(0, L.beamY + L.beamH * 0.5 + 0.082 * S, shackleZ);
  animGroup.add(hoistRing);
  hoistRingGeo.dispose();

  // 2. Sculpted Cast-Iron Ram Head (Chiseled Stylized Loft + Faceted Cheek/Jaw Armor)
  const makeRamSection = (rx, ry, browFlat = 0.85, jawPinch = 0.72) => [
    [0, ry * browFlat],
    [rx * 0.62, ry * 0.92],
    [rx * 1.0, ry * 0.25],
    [rx * 0.88, -ry * 0.42],
    [rx * jawPinch, -ry * 0.88],
    [0, -ry * 1.0],
    [-rx * jawPinch, -ry * 0.88],
    [-rx * 0.88, -ry * 0.42],
    [-rx * 1.0, ry * 0.25],
    [-rx * 0.62, ry * 0.92]
  ];

  const headPath = [
    [0, L.beamY + 0.015 * S, L.headBaseZ],
    [0, L.beamY + 0.038 * S, 0.22 * S],
    [0, L.beamY + 0.005 * S, 0.36 * S],
    [0, L.beamY - 0.042 * S, 0.48 * S],
    [0, L.beamY - 0.058 * S, L.headTipZ]
  ];
  const headStations = [
    { t: 0.00, profile: makeRamSection(0.168 * S, 0.175 * S, 0.92, 0.78) },
    { t: 0.28, profile: makeRamSection(0.184 * S, 0.194 * S, 0.98, 0.74) },
    { t: 0.60, profile: makeRamSection(0.136 * S, 0.148 * S, 0.94, 0.68) },
    { t: 0.86, profile: makeRamSection(0.104 * S, 0.112 * S, 0.90, 0.74) },
    { t: 1.00, profile: makeRamSection(0.064 * S, 0.068 * S, 0.88, 0.76) }
  ];
  const ramHeadGeo = bakeConvexEdgeHighlight(makeLoftSurface(headPath, headStations, {
    tubularSeg: lodSeg(18, 12),
    radialSeg: 10,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  }), 0.08);
  const ramHeadMesh = markNamedPart(makeMesh('ram_head_cranium', ramHeadGeo, matIron));
  animGroup.add(ramHeadMesh);
  ramHeadGeo.dispose();

  // Heavy Iron-Tipped Battering Nose Cap (Brushed Steel Impact Tip)
  const tipProfile = [
    [0, 0.0],
    [0.098 * S, 0.0],
    [0.108 * S, 0.025 * S],
    [0.102 * S, 0.075 * S],
    [0.086 * S, 0.118 * S],
    [0.058 * S, 0.142 * S],
    [0, 0.148 * S]
  ];
  const tipGeo = bakeConvexEdgeHighlight(makeLatheProfile(tipProfile, lodSeg(12, 8), [1.0, 1.0, 1.04], 32), 0.12);
  const tipMesh = markNamedPart(makeMesh('ram_iron_impact_tip', tipGeo, matSteelTip));
  tipMesh.rotation.x = Math.PI * 0.5;
  tipMesh.position.set(0, L.beamY - 0.056 * S, L.headTipZ - 0.095 * S);
  animGroup.add(tipMesh);
  tipGeo.dispose();

  // Crossed Steel Impact Ribs & Forehead Crown Boss
  const noseRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.145 * S, 0.048 * S, 0.008 * S, 1, 2.8));
  const noseRibV = makeMesh('ram_tip_rib_vertical', noseRibGeo, matBrass);
  noseRibV.position.set(0, L.beamY - 0.054 * S, L.tipCapZ - 0.022 * S);
  animGroup.add(noseRibV);
  noseRibGeo.dispose();

  const browBossPts = [
    [-0.088 * S, 0.092 * S], [0.088 * S, 0.092 * S],
    [0.112 * S, 0.015 * S], [0.072 * S, -0.105 * S],
    [0.0, -0.135 * S], [-0.072 * S, -0.105 * S], [-0.112 * S, 0.015 * S]
  ];
  const browBossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(browBossPts, 0.042 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }), 0.12);
  const browBoss = markNamedPart(makeMesh('ram_forehead_impact_plate', browBossGeo, matSteelTip));
  browBoss.rotation.x = -0.58;
  browBoss.position.set(0, L.beamY + 0.148 * S, 0.315 * S);
  animGroup.add(browBoss);
  browBossGeo.dispose();

  // Glowing Forge Rune Gem set into the Forehead Impact Plate
  const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const browRune = markNamedPart(makeMesh('ram_brow_forge_rune', runeGeo, matEmber, false));
  browRune.scale.set(0.85, 1.35, 0.55);
  browRune.rotation.x = -0.58;
  browRune.position.set(0, L.beamY + 0.165 * S, 0.342 * S);
  animGroup.add(browRune);
  runeGeo.dispose();

  // Chin / Iron Beard Guard under the Snout
  const jawPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.142 * S, 0.078 * S, 0.24 * S, 0.018 * S, 2, 2.5, 0.85));
  const jawPlate = markNamedPart(makeMesh('ram_jaw_guard', jawPlateGeo, matIron));
  jawPlate.rotation.x = 0.24;
  jawPlate.position.set(0, L.beamY - 0.132 * S, 0.30 * S);
  animGroup.add(jawPlate);
  jawPlateGeo.dispose();

  // Fierce Brow Ridges, Glowing Furnace Eyes, Cheek Plates, Nostril Bosses & Iron Ears
  const browRidgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.036 * S, 0.135 * S, 0.010 * S, 1, 2.6));
  const cheekPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.115 * S, 0.185 * S, 0.012 * S, 1, 2.6));
  const eyeSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.046 * S, 0.068 * S, 0.009 * S, 1, 2.6));
  const eyeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.021 * S, 0)));
  const nostrilGeo = new THREE.TorusGeometry(0.020 * S, 0.008 * S, 8, 12);
  const earPts = [[0, 0], [0.052 * S, 0.018 * S], [0.115 * S, -0.006 * S], [0.046 * S, -0.036 * S]];
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, 0.024 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';

    const brow = makeMesh(`ram_brow_ridge_${tag}`, browRidgeGeo, matSteelTip);
    brow.position.set(sx * 0.112 * S, L.beamY + 0.088 * S, 0.305 * S);
    brow.rotation.set(0.28, sx * -0.24, sx * -0.28);
    animGroup.add(brow);

    const eyeSocket = makeMesh(`ram_eye_socket_${tag}`, eyeSocketGeo, matHorn);
    eyeSocket.position.set(sx * 0.128 * S, L.beamY + 0.036 * S, 0.315 * S);
    eyeSocket.rotation.set(0.12, sx * -0.32, 0);
    animGroup.add(eyeSocket);

    const eyeGem = makeMesh(`ram_eye_ember_${tag}`, eyeGemGeo, matEmber, false);
    eyeGem.scale.set(0.65, 0.72, 1.25);
    eyeGem.position.set(sx * 0.142 * S, L.beamY + 0.036 * S, 0.322 * S);
    eyeGem.rotation.set(0.12, sx * -0.32, 0);
    animGroup.add(eyeGem);

    const cheek = makeMesh(`ram_cheek_plate_${tag}`, cheekPlateGeo, matIron);
    cheek.position.set(sx * 0.148 * S, L.beamY - 0.036 * S, 0.245 * S);
    cheek.rotation.set(0.16, sx * -0.26, sx * 0.18);
    animGroup.add(cheek);

    const cheekRivet = makeMesh(`ram_cheek_rivet_${tag}`, rivetGeo, matBrass);
    cheekRivet.position.set(sx * 0.172 * S, L.beamY - 0.025 * S, 0.225 * S);
    animGroup.add(cheekRivet);

    const nostril = makeMesh(`ram_nostril_${tag}`, nostrilGeo, matHorn);
    nostril.position.set(sx * 0.072 * S, L.beamY - 0.056 * S, 0.515 * S);
    nostril.rotation.set(0.15, sx * 0.65, 0);
    animGroup.add(nostril);

    const ear = makeMesh(`ram_iron_ear_${tag}`, earGeo, matIron);
    ear.position.set(sx * 0.145 * S, L.beamY + 0.052 * S, 0.125 * S);
    ear.rotation.set(0.18, sx > 0 ? -0.35 : Math.PI + 0.35, sx * -0.22);
    animGroup.add(ear);
  }
  browRidgeGeo.dispose();
  cheekPlateGeo.dispose();
  eyeSocketGeo.dispose();
  eyeGemGeo.dispose();
  nostrilGeo.dispose();
  earGeo.dispose();

  // 3. Sweeping Spiral Cast-Iron Ram Horns + Optional Forged Reinforcement Bands
  const hornBasePoints = [
    [0.068,  0.155, 0.245],
    [0.145,  0.238, 0.205],
    [0.245,  0.252, 0.125],
    [0.315,  0.175, 0.028],
    [0.318,  0.045, 0.010],
    [0.292, -0.058, 0.088],
    [0.268, -0.086, 0.205],
    [0.242, -0.052, 0.305]
  ];
  const hornRadii = [0.068 * S, 0.064 * S, 0.056 * S, 0.048 * S, 0.041 * S, 0.034 * S, 0.026 * S, 0.015 * S];
  const hornBandIndices = [2, 4, 6];
  const upVec = new THREE.Vector3(0, 1, 0);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pts = hornBasePoints.map(([px, py, pz]) => [sx * px * S, L.beamY + py * S, pz * S]);
    const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, hornRadii, lodSeg(22, 14), lodSeg(10, 8), {
      capEnds: true
    }), 0.08);
    const hornMesh = markNamedPart(makeMesh(`ram_spiral_horn_${tag}`, hornGeo, matHorn));
    animGroup.add(hornMesh);
    hornGeo.dispose();

    // Sculpted Horn Base Collar Ring where horn emerges from cranium
    const baseDir = new THREE.Vector3(
      pts[1][0] - pts[0][0],
      pts[1][1] - pts[0][1],
      pts[1][2] - pts[0][2]
    ).normalize();
    const baseBandGeo = new THREE.TorusGeometry(hornRadii[1] + 0.008 * S, 0.014 * S, 8, lodSeg(14, 10));
    const baseBand = makeMesh(`ram_horn_root_collar_${tag}`, baseBandGeo, matIron);
    baseBand.position.set(pts[1][0], pts[1][1], pts[1][2]);
    baseBand.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), baseDir);
    animGroup.add(baseBand);
    baseBandGeo.dispose();

    // Structure Knob: Forged Brass/Steel Horn Reinforcement Bands (0..3)
    for (let bi = 0; bi < L.hornBands; bi++) {
      const idx = hornBandIndices[bi];
      const pPrev = pts[idx - 1];
      const pCur = pts[idx];
      const pNext = pts[idx + 1];
      const tang = new THREE.Vector3(pNext[0] - pPrev[0], pNext[1] - pPrev[1], pNext[2] - pPrev[2]).normalize();
      const rBand = hornRadii[idx] + 0.007 * S;
      const bandGeo = new THREE.TorusGeometry(rBand, 0.013 * S, 8, lodSeg(14, 10));
      const bandMesh = makeMesh(`ram_horn_band_${tag}_${bi + 1}`, bandGeo, bi === L.hornBands - 1 ? matSteelTip : matBrass);
      bandMesh.position.set(pCur[0], pCur[1], pCur[2]);
      bandMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tang);
      animGroup.add(bandMesh);
      bandGeo.dispose();

      // Add a small protruding brass ridge stud on the outer curve of each band
      const studPos = new THREE.Vector3(pCur[0], pCur[1], pCur[2]).addScaledVector(upVec, rBand * 0.35);
      const stud = makeMesh(`ram_horn_stud_${tag}_${bi + 1}`, rivetGeo, matBrass);
      stud.position.set(studPos.x + sx * 0.012 * S, studPos.y, studPos.z);
      animGroup.add(stud);
    }
  }

  // 4. Optional Heavy Timber Siege Cradle / Armory Display Stand (Structure Knob)
  if (L.hasDisplayCradle) {
    const cradleFrontZ = -0.10 * S;
    const cradleRearZ = L.beamRearZ + 0.16 * S;
    const runnerLen = Math.max(0.42 * S, cradleFrontZ - cradleRearZ + 0.24 * S);
    const runnerMidZ = (cradleFrontZ + cradleRearZ) * 0.5;
    const runnerHalfX = L.beamW * 0.5 + 0.095 * S;

    const runnerGeo = makeRoundedBox(0.092 * S, L.runnerH, runnerLen, 0.014 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      const runner = markNamedPart(makeMesh(`cradle_runner_${sx > 0 ? 'l' : 'r'}`, runnerGeo, matDarkWood));
      runner.position.set(sx * runnerHalfX, L.runnerH * 0.5, runnerMidZ);
      animGroup.add(runner);
    }
    runnerGeo.dispose();

    const sillTopY = L.beamY - L.beamH * 0.5 + 0.008 * S;
    const sillH = sillTopY - L.runnerH + 0.012 * S;
    const sillW = runnerHalfX * 2 + 0.088 * S;
    const sillGeo = makeRoundedBox(sillW, sillH, 0.115 * S, 0.014 * S, 2, 2.4);
    const chockH = 0.165 * S;
    const chockGeo = makeRoundedBox(0.096 * S, chockH, 0.105 * S, 0.014 * S, 2, 2.4, 0.84);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.11 * S, 0.125 * S, 0.007 * S, 1, 2.8));

    const trestleZs = [cradleFrontZ, cradleRearZ];
    for (let ti = 0; ti < trestleZs.length; ti++) {
      const tz = trestleZs[ti];
      const sill = markNamedPart(makeMesh(`cradle_sill_${ti + 1}`, sillGeo, matWood));
      sill.position.set(0, L.runnerH + sillH * 0.5 - 0.010 * S, tz);
      animGroup.add(sill);

      for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const chock = makeMesh(`cradle_chock_${ti + 1}_${tag}`, chockGeo, matDarkWood);
        chock.position.set(sx * (L.beamW * 0.5 + 0.044 * S), sillTopY + chockH * 0.5 - 0.022 * S, tz);
        animGroup.add(chock);

        const brk = makeMesh(`cradle_bracket_${ti + 1}_${tag}`, bracketGeo, matIron);
        brk.position.set(sx * (runnerHalfX + 0.038 * S), L.runnerH + 0.042 * S, tz);
        animGroup.add(brk);

        const brkBolt = makeMesh(`cradle_bolt_${ti + 1}_${tag}`, boltGeo, matBrass);
        brkBolt.rotation.z = Math.PI * 0.5;
        brkBolt.position.set(sx * (runnerHalfX + 0.056 * S), L.runnerH + 0.052 * S, tz);
        animGroup.add(brkBolt);
      }
    }
    sillGeo.dispose();
    chockGeo.dispose();
    bracketGeo.dispose();

    // Diagonal Iron Tie-Rods bracing the two timber trestles
    makeStrutBetween(
      'cradle_tie_rod_l',
      [runnerHalfX - 0.03 * S, L.runnerH + 0.04 * S, cradleRearZ],
      [-runnerHalfX + 0.03 * S, L.runnerH + 0.04 * S, cradleFrontZ],
      0.014 * S,
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'cradle_tie_rod_r',
      [-runnerHalfX + 0.03 * S, L.runnerH + 0.04 * S, cradleRearZ],
      [runnerHalfX - 0.03 * S, L.runnerH + 0.04 * S, cradleFrontZ],
      0.014 * S,
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }

  boltGeo.dispose();
  rivetGeo.dispose();

  // 5. Crisp Procedural Canvas Decals (Rear Oak End-Grain + Top Foundry Crest)
  const matEndGrainDecal = makeCanvasDecal('mat_ram_beam_endgrain', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#6A4423';
    ctx2d.fillRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    for (let r = 10; r < w * 0.46; r += 13) {
      ctx2d.strokeStyle = r % 26 === 0 ? '#4B2E16' : '#855A32';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#3B2310';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.36, cy - h * 0.22);
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx - w * 0.32, cy + h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IV', cx, cy, w * 0.5);
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02 });

  mountSurfaceDecal('ram_beam_end_grain', beamMesh, matEndGrainDecal, [L.beamW * 0.78, L.beamH * 0.78], {
    face: '-z',
    shape: 'rect',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matFoundryStamp = makeCanvasDecal('mat_ram_foundry_stamp', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B313A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 44px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRON', cx, cy - 16, w * 0.62);
    ctx2d.font = 'bold 28px serif';
    ctx2d.fillText('SIEGE', cx, cy + 28, w * 0.62);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.42, clipCircle: true });

  mountSurfaceDecal('ram_collar_foundry_stamp', collarMesh, matFoundryStamp, [0.13 * S, 0.13 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Standard Hardware Sockets & Analytical Collider
  addSocket('vfx_impact', animGroup, [0, L.beamY - 0.056 * S, L.tipCapZ + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.beamY + L.beamH * 0.5 + 0.138 * S, shackleZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('mount_rear', animGroup, [0, L.beamY, L.beamRearZ], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_ram_head_body',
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