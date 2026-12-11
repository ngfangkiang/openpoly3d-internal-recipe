// Asset: primitive_stone_furnace | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (crafting_outdoor_station) | Rig: hinge_mechanism
// Features: Hollow firebox cavity, hinged iron grate door, layered cobbles, tapered chimney & side fuel stack

export const meta = {
  id: 'primitive_stone_furnace',
  name: 'Primitive Stone Furnace',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'light_source', 'openable_container', 'customizable_colorway'],
  sceneTags: ['crafting', 'furnace', 'stone', 'forge', 'survival', 'primitive', 'hearth'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the stone firebox cavity for ore crucibles, coals, or flame VFX',
    top_stack: 'Top of the stone chimney flue for rising smoke plumes or heat VFX',
    slot_1: 'Side stone hearth ledge for resting ingots, ore chunks, or forging tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'river_cobble',
      options: ['river_cobble', 'basalt_forge', 'sandstone_kiln']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chimneyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.42,
      max: 0.92,
      step: 0.05
    },
    hasSideFuelStack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      label: 'River Cobble Furnace',
      values: { colorway: 'river_cobble', accentColor: '', chimneyHeight: 0.62, hasSideFuelStack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Camp Kiln',
      values: { colorway: 'sandstone_kiln', accentColor: '', chimneyHeight: 0.42, hasSideFuelStack: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Basalt Smelter',
      values: { colorway: 'basalt_forge', accentColor: '', chimneyHeight: 0.92, hasSideFuelStack: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Hearth Blazing',
      values: { colorway: 'basalt_forge', accentColor: '#FF6B1A', chimneyHeight: 0.68, hasSideFuelStack: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Arcane Kiln',
      values: { colorway: 'sandstone_kiln', accentColor: '#00E5FF', chimneyHeight: 0.82, hasSideFuelStack: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'primitive_stone_anvil',
    'wooden_bellows_stand',
    'raw_iron_ore_pile',
    'clay_smelting_crucible'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['river_cobble', 'basalt_forge', 'sandstone_kiln'], 'river_cobble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chimneyHeight = clamp(options.chimneyHeight, 0.42, 0.92, 0.62);
  const hasSideFuelStack = options.hasSideFuelStack !== undefined ? Boolean(options.hasSideFuelStack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chimneyHeight, hasSideFuelStack, openAmount, nightMode, scale: scaleVal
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
    river_cobble: {
      stone: '#7C838C',
      stoneDark: '#5A616B',
      clay: '#9E7454',
      wood: '#8C5D36',
      woodChar: '#3B2D24',
      iron: '#3C434D',
      brass: '#C99A49',
      ember: '#FF8C24'
    },
    basalt_forge: {
      stone: '#525864',
      stoneDark: '#393E47',
      clay: '#6E5448',
      wood: '#6A452A',
      woodChar: '#2D2420',
      iron: '#2E343D',
      brass: '#D4A24C',
      ember: '#FF5E1A'
    },
    sandstone_kiln: {
      stone: '#B89B74',
      stoneDark: '#8E7352',
      clay: '#C47E4E',
      wood: '#96663C',
      woodChar: '#443327',
      iron: '#48423D',
      brass: '#DFAF56',
      ember: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.river_cobble;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const plinthW = 1.06 * S;
  const plinthH = 0.11 * S;
  const plinthD = 0.96 * S;
  const bodyW = 0.86 * S;
  const bodyH = 0.64 * S;
  const bodyD = 0.78 * S;
  const wallBorder = 0.14 * S;
  const recessDepth = 0.44 * S;
  const domeH = 0.24 * S;
  const chimH = chimneyHeight * S;
  const rChimBase = 0.23 * S;
  const rChimTop = 0.165 * S;
  const bodyCenterY = plinthH + bodyH * 0.5;
  const bodyTopY = plinthH + bodyH;
  const domeTopY = bodyTopY + domeH;
  const chimTopY = domeTopY + chimH;
  const doorW = bodyW - wallBorder * 1.85;
  const doorH = bodyH - wallBorder * 1.85;
  const doorCenterY = bodyCenterY;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = bodyD * 0.5 + 0.014 * S;
  const sideBenchX = plinthW * 0.5 + 0.20 * S;
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.55, 2.3);

  const L = strictLayout({
    S, plinthW, plinthH, plinthD,
    bodyW, bodyH, bodyD, wallBorder, recessDepth,
    domeH, chimH, rChimBase, rChimTop,
    bodyCenterY, bodyTopY, domeTopY, chimTopY,
    doorW, doorH, doorCenterY, doorHingeX, doorHingeZ,
    sideBenchX, smooth, hasSideFuelStack
  });

  const matStone = makeMat('mat_furnace_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_furnace_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.91, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matClay = makeMat('mat_furnace_clay', 'primary_surface', {
    color: pal.clay, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cork', weathering: 'subtle'
  });
  const matWood = makeMat('mat_furnace_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matWoodChar = makeMat('mat_furnace_char', 'wood_natural', {
    color: pal.woodChar, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'bark'
  });
  const matIron = makeMat('mat_furnace_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_furnace_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matEmber = makeMat('mat_furnace_ember', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.08,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.85 : 0.48,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.48,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.river_cobble;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_furnace_stone) matByName.mat_furnace_stone.color.set(p.stone);
    if (matByName.mat_furnace_stone_dark) matByName.mat_furnace_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_furnace_clay) matByName.mat_furnace_clay.color.set(p.clay);
    if (matByName.mat_furnace_wood) matByName.mat_furnace_wood.color.set(p.wood);
    if (matByName.mat_furnace_char) matByName.mat_furnace_char.color.set(p.woodChar);
    if (matByName.mat_furnace_iron) matByName.mat_furnace_iron.color.set(p.iron);
    if (matByName.mat_furnace_brass) matByName.mat_furnace_brass.color.set(p.brass);
    if (matByName.mat_furnace_ember) {
      matByName.mat_furnace_ember.color.set(eHex);
      setDayEmissive(matByName.mat_furnace_ember, eHex, 0.48);
      setNightEmissive(matByName.mat_furnace_ember, eHex, 1.85);
    }
  });

  // 1. Flagstone Plinth & Front Ash Apron
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 2, L.smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('furnace_plinth', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const apronH = L.plinthH * 0.72;
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 1.24, apronH, 0.24 * S, 0.020 * S, 2, L.smooth, 0.96));
  const apronMesh = markNamedPart(makeMesh('furnace_ash_apron', apronGeo, matStone));
  apronMesh.position.set(0, apronH * 0.5, L.plinthD * 0.5 + 0.075 * S);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.plinthH * 0.88, 0.18 * S, 0.024 * S, 2, 2.2));
  const curbSpecs = [
    [-L.plinthW * 0.44, L.plinthD * 0.40, 0.25],
    [L.plinthW * 0.44, L.plinthD * 0.40, -0.22],
    [-L.plinthW * 0.44, -L.plinthD * 0.40, -0.28],
    [L.plinthW * 0.44, -L.plinthD * 0.40, 0.24]
  ];
  for (const [ci, [cx, cz, cyaw]] of curbSpecs.entries()) {
    const curb = makeMesh(`plinth_curb_${ci + 1}`, curbGeo, ci % 2 === 0 ? matStone : matStoneDark);
    curb.position.set(cx, L.plinthH * 0.44, cz);
    curb.rotation.set(0, cyaw + (rand() - 0.5) * 0.08, 0);
    animGroup.add(curb);
  }
  curbGeo.dispose();

  // 2. Main Hollow Stone Firebox Body (True +Z Cavity)
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallBorder, L.recessDepth, 0.026 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('furnace_body', bodyGeo, matClay));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Sculpted Fieldstone Cobble Courses around Left, Right, Back & Front
  const cobbleWideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.12 * S, 0.026 * S, 2, 2.2));
  const cobbleSmallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.13 * S, 0.11 * S, 0.024 * S, 2, 2.2));
  const sideCobbleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.22 * S, 0.024 * S, 2, 2.2));

  const rowYs = [L.plinthH + 0.11 * S, L.plinthH + 0.28 * S, L.plinthH + 0.46 * S];
  for (const [ri, ry] of rowYs.entries()) {
    const zStagger = ri % 2 === 0 ? 0.05 * S : -0.05 * S;
    for (const sx of [-1, 1]) {
      for (const [si, sz] of [-0.21 * S, 0.0 * S, 0.21 * S].entries()) {
        const stone = makeMesh(`cobble_side_${sx > 0 ? 'l' : 'r'}_${ri + 1}_${si + 1}`, sideCobbleGeo, (ri + si) % 2 === 0 ? matStone : matStoneDark);
        stone.position.set(sx * (L.bodyW * 0.5 + 0.014 * S), ry, sz + zStagger * 0.45);
        stone.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.05);
        animGroup.add(stone);
      }
    }
    const backXs = ri % 2 === 0 ? [-0.26 * S, 0.0, 0.26 * S] : [-0.30 * S, -0.10 * S, 0.10 * S, 0.30 * S];
    for (const [bi, bx] of backXs.entries()) {
      const geo = ri % 2 === 0 ? cobbleWideGeo : cobbleSmallGeo;
      const bStone = makeMesh(`cobble_back_${ri + 1}_${bi + 1}`, geo, (ri + bi) % 2 === 0 ? matStone : matStoneDark);
      bStone.position.set(bx, ry, -(L.bodyD * 0.5 + 0.014 * S));
      bStone.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.05);
      animGroup.add(bStone);
    }
  }
  cobbleWideGeo.dispose();
  cobbleSmallGeo.dispose();
  sideCobbleGeo.dispose();

  // Rear Cleanout Draft Hatch (Back-3/4 Polish)
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const rearHatch = markNamedPart(makeMesh('rear_draft_hatch', hatchGeo, matIron));
  rearHatch.position.set(0, L.plinthH + 0.19 * S, -(L.bodyD * 0.5 + 0.056 * S));
  animGroup.add(rearHatch);
  hatchGeo.dispose();

  const rearRing = makeMesh('rear_draft_ring', new THREE.TorusGeometry(0.034 * S, 0.008 * S, 8, 12), matBrass);
  rearRing.position.set(0, L.plinthH + 0.19 * S, -(L.bodyD * 0.5 + 0.078 * S));
  animGroup.add(rearRing);

  // Front Keystone Arch Surround over Firebox Mouth
  const archStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.095 * S, 0.11 * S, 0.018 * S, 2, 2.2));
  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.065 * S, 0.062 * S], [0.065 * S, 0.062 * S], [0.046 * S, -0.055 * S], [-0.046 * S, -0.055 * S]],
    0.115 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const archZ = L.bodyD * 0.5 + 0.012 * S;
  const archBaseY = L.bodyCenterY + L.doorH * 0.5 + 0.042 * S;
  const archOffsets = [
    [-0.24 * S, -0.055 * S, 0.42],
    [-0.125 * S, -0.012 * S, 0.18],
    [0.125 * S, -0.012 * S, -0.18],
    [0.24 * S, -0.055 * S, -0.42]
  ];
  for (const [ai, [ax, ay, arot]] of archOffsets.entries()) {
    const vStone = makeMesh(`firebox_voussoir_${ai + 1}`, archStoneGeo, ai % 2 === 0 ? matStone : matStoneDark);
    vStone.position.set(ax, archBaseY + ay, archZ);
    vStone.rotation.z = arot;
    animGroup.add(vStone);
  }
  const keystone = markNamedPart(makeMesh('firebox_keystone', keystoneGeo, matStone));
  keystone.position.set(0, archBaseY + 0.016 * S, archZ + 0.010 * S);
  animGroup.add(keystone);
  archStoneGeo.dispose();
  keystoneGeo.dispose();

  // Forged Iron Waist Tension Band & Chunky Brass Rivets
  const bandThick = 0.022 * S;
  const bandH = 0.052 * S;
  const bandY = L.bodyTopY - 0.058 * S;
  const bandSpanX = L.bodyW + 0.13 * S;
  const bandSpanZ = L.bodyD + 0.13 * S;
  const bandFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandSpanX, bandH, bandThick, 0.006 * S, 1, 2.8));
  const bandLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandThick, bandH, bandSpanZ, 0.006 * S, 1, 2.8));
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sz of [-1, 1]) {
    const bFB = makeMesh(`iron_band_${sz > 0 ? 'front' : 'back'}`, bandFBGeo, matIron);
    bFB.position.set(0, bandY, sz * (bandSpanZ * 0.5 - bandThick * 0.4));
    animGroup.add(bFB);
    for (const rx of [-0.34 * S, 0.34 * S]) {
      const rv = makeMesh(`band_rivet_${sz > 0 ? 'f' : 'b'}_${rx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rv.position.set(rx, bandY, sz * (bandSpanZ * 0.5 + 0.004 * S));
      animGroup.add(rv);
    }
  }
  for (const sx of [-1, 1]) {
    const bLR = makeMesh(`iron_band_${sx > 0 ? 'left' : 'right'}`, bandLRGeo, matIron);
    bLR.position.set(sx * (bandSpanX * 0.5 - bandThick * 0.4), bandY, 0);
    animGroup.add(bLR);
    for (const rz of [-0.24 * S, 0.24 * S]) {
      const rv = makeMesh(`band_rivet_${sx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (bandSpanX * 0.5 + 0.004 * S), bandY, rz);
      animGroup.add(rv);
    }
  }
  bandFBGeo.dispose();
  bandLRGeo.dispose();
  rivetGeo.dispose();

  // 3. Glowing Ember Bed & Charred Firewood inside Hollow Firebox Cavity
  const cavityFloorY = L.bodyCenterY - L.doorH * 0.5 + 0.018 * S;
  const cavityCenterZ = L.bodyD * 0.5 - L.recessDepth * 0.52;

  const emberMoundGeo = makeSmoothBlob(L.doorW * 0.34, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.12, scaleY: 0.36, scaleZ: 0.92, seed: 19
  });
  const emberMound = markNamedPart(makeMesh('firebox_ember_bed', emberMoundGeo, matEmber, false));
  emberMound.position.set(0, cavityFloorY + 0.032 * S, cavityCenterZ);
  animGroup.add(emberMound);
  emberMoundGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.044 * S, 0)));
  const coalPositions = [
    [-0.12 * S, 0.055 * S, 0.05 * S],
    [0.10 * S, 0.062 * S, 0.03 * S],
    [-0.02 * S, 0.088 * S, -0.02 * S],
    [0.05 * S, 0.052 * S, -0.07 * S]
  ];
  for (const [ci, [cx, cy, cz]] of coalPositions.entries()) {
    const coal = makeMesh(`firebox_coal_${ci + 1}`, coalGeo, matEmber, false);
    coal.position.set(cx, cavityFloorY + cy, cavityCenterZ + cz);
    coal.rotation.set(0.5 * ci, 0.8 * ci, 0.3 * ci);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  const innerLogGeo = makeTaperedTube(
    [[-0.14 * S, 0, 0], [0, 0.012 * S, 0.008 * S], [0.14 * S, 0, 0]],
    [0.034 * S, 0.038 * S, 0.031 * S],
    8, 7, { capEnds: true }
  );
  const logA = makeMesh('firebox_log_1', innerLogGeo, matWoodChar);
  logA.position.set(-0.02 * S, cavityFloorY + 0.085 * S, cavityCenterZ + 0.02 * S);
  logA.rotation.set(0.18, 0.38, 0.24);
  animGroup.add(logA);

  const logB = makeMesh('firebox_log_2', innerLogGeo, matWoodChar);
  logB.position.set(0.03 * S, cavityFloorY + 0.095 * S, cavityCenterZ - 0.03 * S);
  logB.rotation.set(-0.14, -0.52, -0.26);
  animGroup.add(logB);
  innerLogGeo.dispose();

  // 4. Hinged Forged Iron Firebox Grate Door (Zeroed Rest Pose)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorCenterY, L.doorHingeZ], {
    role: 'firebox_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const frameT = 0.036 * S;
  const frameD = 0.024 * S;
  const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, frameT, frameD, 0.007 * S, 1, 2.8));
  const railVGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameT, L.doorH - frameT * 1.6, frameD, 0.007 * S, 1, 2.8));
  const grateBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.doorH - frameT * 1.4, 0.016 * S, 0.004 * S, 1, 2.6));

  const topRail = makeMesh('door_rail_top', railHGeo, matIron);
  topRail.position.set(L.doorW * 0.5, L.doorH * 0.5 - frameT * 0.5, 0);
  doorOffset.add(topRail);

  const botRail = makeMesh('door_rail_bot', railHGeo, matIron);
  botRail.position.set(L.doorW * 0.5, -L.doorH * 0.5 + frameT * 0.5, 0);
  doorOffset.add(botRail);

  const leftStile = makeMesh('door_stile_l', railVGeo, matIron);
  leftStile.position.set(frameT * 0.5, 0, 0);
  doorOffset.add(leftStile);

  const rightStile = makeMesh('door_stile_r', railVGeo, matIron);
  rightStile.position.set(L.doorW - frameT * 0.5, 0, 0);
  doorOffset.add(rightStile);

  for (const [gi, frac] of [0.25, 0.50, 0.75].entries()) {
    const bar = makeMesh(`door_grate_bar_${gi + 1}`, grateBarGeo, matIron);
    bar.position.set(L.doorW * frac, 0, 0);
    doorOffset.add(bar);
  }
  railHGeo.dispose();
  railVGeo.dispose();
  grateBarGeo.dispose();

  // Hinge Knuckles Bridging Door to Stone Jamb
  const knuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.056 * S, 8);
  for (const [ki, ky] of [-L.doorH * 0.30, L.doorH * 0.30].entries()) {
    const knuckle = makeMesh(`door_hinge_knuckle_${ki + 1}`, knuckleGeo, matBrass);
    knuckle.position.set(0, ky, -0.004 * S);
    doorOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // High-Contrast Brass Latch Handle Affordance
  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.088 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const latchPlate = markNamedPart(makeMesh('door_latch_plate', latchPlateGeo, matBrass));
  latchPlate.position.set(L.doorW - 0.026 * S, 0, frameD * 0.5 + 0.006 * S);
  doorOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const handleLoop = makeMesh('door_latch_handle', new THREE.TorusGeometry(0.028 * S, 0.009 * S, 8, 12), matBrass);
  handleLoop.rotation.y = Math.PI / 2;
  handleLoop.position.set(L.doorW - 0.022 * S, 0, frameD * 0.5 + 0.028 * S);
  doorOffset.add(handleLoop);

  // 5. Tapered Stone Dome Shoulder, Primitive Seal Decal & Watertight Hollow Chimney Flue
  const domeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, L.domeH + 0.03 * S, L.bodyD * 0.94, 0.045 * S, 2, L.smooth, 0.66));
  const domeMesh = markNamedPart(makeMesh('furnace_dome_hood', domeGeo, matStone));
  domeMesh.position.set(0, L.bodyTopY + L.domeH * 0.5 - 0.015 * S, -0.02 * S);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // Carved Primitive Hearth Seal Decal on Front Dome Face
  const matSealDecal = makeCanvasDecal('mat_furnace_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B453F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.quadraticCurveTo(w * 0.72, h * 0.48, w * 0.62, h * 0.74);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.62, w * 0.38, h * 0.74);
    ctx2d.quadraticCurveTo(w * 0.28, h * 0.48, w * 0.5, h * 0.18);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.45, metalness: 0.18, clipCircle: true });
  mountSurfaceDecal('furnace_hearth_seal', domeMesh, matSealDecal, [0.16 * S, 0.16 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Watertight Tapered Stone Chimney with Recessed Dark Interior Flue
  const flueInnerR = L.rChimTop * 0.62;
  const flueDepth = 0.14 * S;
  const chimProfile = [
    [0, -0.04 * S],
    [L.rChimBase * 1.06, -0.04 * S],
    [L.rChimBase * 1.04, L.chimH * 0.12],
    [L.rChimBase * 0.92, L.chimH * 0.35],
    [L.rChimTop * 1.08, L.chimH * 0.68],
    [L.rChimTop * 1.12, L.chimH * 0.90],
    [L.rChimTop * 1.18, L.chimH],
    [flueInnerR, L.chimH],
    [flueInnerR * 0.92, L.chimH - flueDepth],
    [0, L.chimH - flueDepth]
  ];
  const chimGeo = bakeConvexEdgeHighlight(makeLatheProfile(chimProfile, lodSeg(10, 8), null, 38));
  const chimMesh = markNamedPart(makeMesh('furnace_chimney', chimGeo, matStoneDark));
  chimMesh.position.set(0, L.domeTopY - 0.02 * S, -0.05 * S);
  animGroup.add(chimMesh);
  chimGeo.dispose();

  // Forged Iron Chimney Collar & Stone Rain-Cap on 4 Struts
  const collarProfile = [
    [0, 0],
    [L.rChimTop * 1.24, 0],
    [L.rChimTop * 1.24, 0.048 * S],
    [0, 0.048 * S]
  ];
  const collarGeo = makeLatheProfile(collarProfile, lodSeg(10, 8));
  const collarMesh = makeMesh('chimney_iron_collar', collarGeo, matIron);
  collarMesh.position.set(0, L.domeTopY + L.chimH * 0.72, -0.05 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const capY = L.chimTopY + 0.088 * S;
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rChimTop * 2.75, 0.058 * S, L.rChimTop * 2.75, 0.016 * S, 2, L.smooth, 0.84));
  const capMesh = markNamedPart(makeMesh('chimney_rain_cap', capGeo, matStone));
  capMesh.position.set(0, capY, -0.05 * S);
  animGroup.add(capMesh);
  capGeo.dispose();

  for (const [si, ang] of [0.25, 0.75, 1.25, 1.75].entries()) {
    const rad = ang * Math.PI;
    const bx = Math.cos(rad) * L.rChimTop * 0.92;
    const bz = -0.05 * S + Math.sin(rad) * L.rChimTop * 0.92;
    makeStrutBetween(
      `chimney_cap_strut_${si + 1}`,
      [bx, L.chimTopY - 0.02 * S, bz],
      [bx * 0.94, capY - 0.015 * S, -0.05 * S + Math.sin(rad) * L.rChimTop * 0.86],
      [0.016 * S, 0.014 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 6. Optional Asymmetric Side Fuel Stack, Ore Ledge & Leaning Iron Poker
  let sideClusterGroup = null;
  if (L.hasSideFuelStack) {
    sideClusterGroup = makeGroup('side_fuel_cluster');
    animGroup.add(sideClusterGroup);

    const benchW = 0.34 * S;
    const benchH = 0.095 * S;
    const benchD = 0.54 * S;
    const benchGeo = bakeConvexEdgeHighlight(makeRoundedBox(benchW, benchH, benchD, 0.022 * S, 2, L.smooth, 0.95));
    const benchMesh = markNamedPart(makeMesh('side_hearth_ledge', benchGeo, matStoneDark));
    benchMesh.position.set(L.sideBenchX, benchH * 0.5, -0.02 * S);
    sideClusterGroup.add(benchMesh);
    benchGeo.dispose();

    // Pyramid of 5 Split Firewood Logs (Analytical Non-Overlapping Spacing)
    const rLog = 0.040 * S;
    const logLen = 0.36 * S;
    const stackLogGeo = makeTaperedTube(
      [[0, 0, -logLen * 0.5], [0, 0, 0], [0, 0, logLen * 0.5]],
      [rLog * 0.96, rLog * 1.04, rLog * 0.92],
      8, 7, { capEnds: true }
    );
    const yRow1 = benchH + rLog * 0.92;
    const yRow2 = yRow1 + rLog * Math.sqrt(3) * 0.98;
    const stackCoords = [
      [-2 * rLog * 1.04, yRow1],
      [0, yRow1],
      [2 * rLog * 1.04, yRow1],
      [-rLog * 1.04, yRow2],
      [rLog * 1.04, yRow2]
    ];
    for (const [li, [lx, ly]] of stackCoords.entries()) {
      const logMesh = makeMesh(`fuel_stack_log_${li + 1}`, stackLogGeo, li % 2 === 0 ? matWood : matWoodChar);
      logMesh.position.set(L.sideBenchX + lx, ly, -0.06 * S);
      logMesh.rotation.set(0, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.08);
      sideClusterGroup.add(logMesh);
    }
    stackLogGeo.dispose();

    // Perimeter Leather Binding Strap around Fuel Bundle
    const strapPts = [
      [L.sideBenchX - 3.1 * rLog, yRow1 - rLog * 0.75, -0.06 * S],
      [L.sideBenchX + 3.1 * rLog, yRow1 - rLog * 0.75, -0.06 * S],
      [L.sideBenchX + 2.1 * rLog, yRow2 + rLog * 0.85, -0.06 * S],
      [L.sideBenchX - 2.1 * rLog, yRow2 + rLog * 0.85, -0.06 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 16, 6, { closed: true, profile: 'strap', aspect: 2.2 });
    const strapMesh = makeMesh('fuel_bundle_strap', strapGeo, matClay);
    sideClusterGroup.add(strapMesh);
    strapGeo.dispose();

    // Raw Ore Chunks on Front Edge of Side Ledge
    const rOre = 0.052 * S;
    const oreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(rOre, 0)));
    const oreA = makeMesh('side_ore_chunk_1', oreGeo, matIron);
    oreA.position.set(L.sideBenchX - 0.05 * S, benchH + rOre * 0.72, 0.17 * S);
    oreA.rotation.set(0.4, 0.8, 0.2);
    sideClusterGroup.add(oreA);

    const oreB = makeMesh('side_ore_chunk_2', oreGeo, matBrass);
    oreB.scale.setScalar(0.74);
    oreB.position.set(L.sideBenchX + 0.065 * S, benchH + rOre * 0.54, 0.18 * S);
    oreB.rotation.set(0.9, 0.3, 0.5);
    sideClusterGroup.add(oreB);
    oreGeo.dispose();

    // Leaning Forged-Iron Stoking Poker against Left Furnace Flank
    const pokerBase = [L.bodyW * 0.5 + 0.19 * S, 0.02 * S, 0.24 * S];
    const pokerTop = [L.bodyW * 0.5 + 0.048 * S, L.bodyTopY - 0.04 * S, 0.20 * S];
    makeStrutBetween('furnace_stoking_poker', pokerBase, pokerTop, [0.011 * S, 0.012 * S], matIron, {
      embed: 0.008 * S, radialSeg: 7, parent: sideClusterGroup
    });
    const pokerHook = makeMesh('poker_handle_ring', new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 12), matBrass);
    pokerHook.position.set(pokerTop[0], pokerTop[1] + 0.022 * S, pokerTop[2]);
    pokerHook.rotation.y = Math.PI * 0.35;
    sideClusterGroup.add(pokerHook);
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, cavityFloorY + 0.09 * S, cavityCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, capY + 0.032 * S, -0.05 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.hasSideFuelStack ? L.sideBenchX : L.plinthW * 0.5 + 0.10 * S, L.hasSideFuelStack ? 0.10 * S : L.plinthH, 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider([plinthMesh, bodyMesh, domeMesh], {
    name: 'col_furnace_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([chimMesh, capMesh], {
    name: 'col_furnace_chimney',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (sideClusterGroup) {
    addAutoCollider(sideClusterGroup, {
      name: 'col_side_fuel_stack',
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