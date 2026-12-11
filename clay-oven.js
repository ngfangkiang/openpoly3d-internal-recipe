// Asset: clay_oven | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted artisan cob-clay wood-fired oven with recessed hearth, hinged cast-iron door,
// asymmetrical clay chimney, firewood alcove, and propped baking peel.

export const meta = {
  id: 'clay_oven',
  name: 'Artisan Clay Oven',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'openable_door', 'light_source', 'customizable_colorway'],
  sceneTags: ['oven', 'clay', 'bakery', 'crafting', 'hearth', 'village', 'cozy', 'wood_fired'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the brick hearth chamber for placing baking trays, bread loaves, or fire VFX',
    top_stack: 'Right-side hearth landing shelf for placing ceramic bowls, loaves, or small props',
    slot_1: 'Chimney flue crown for attaching rising smoke or ember trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_cob',
      options: ['terracotta_cob', 'tuscan_plaster', 'charcoal_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    domeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.48,
      max: 0.72,
      step: 0.02
    },
    hasFirewoodAndTools: {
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
      label: 'Terracotta Cob Oven',
      values: { colorway: 'terracotta_cob', accentColor: '', domeRadius: 0.58, hasFirewoodAndTools: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Village Kiln',
      values: { colorway: 'tuscan_plaster', accentColor: '', domeRadius: 0.48, hasFirewoodAndTools: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Bakery Hearth',
      values: { colorway: 'terracotta_cob', accentColor: '', domeRadius: 0.72, hasFirewoodAndTools: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Night Hearth',
      values: { colorway: 'charcoal_hearth', accentColor: '#FF9E2C', domeRadius: 0.60, hasFirewoodAndTools: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tuscan Plaster Oven',
      values: { colorway: 'tuscan_plaster', accentColor: '#FF6B2B', domeRadius: 0.66, hasFirewoodAndTools: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'artisan_bread_basket',
    'stacked_firewood_rack',
    'wooden_dough_table',
    'ceramic_flour_jar'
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
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_cob', 'tuscan_plaster', 'charcoal_hearth'], 'terracotta_cob');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const domeRadius = clamp(options.domeRadius, 0.48, 0.72, 0.58);
  const hasFirewoodAndTools = options.hasFirewoodAndTools !== undefined ? Boolean(options.hasFirewoodAndTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, domeRadius, hasFirewoodAndTools, openAmount, nightMode, scale: scaleVal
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
    terracotta_cob:  { clay: '#C8784E', stone: '#868077', brick: '#A84E32', wood: '#8E5E36', bark: '#5C3A21', iron: '#383E46', brass: '#D4A24C', glaze: '#2F6F7E', bread: '#D99B52', ember: '#FF8C24' },
    tuscan_plaster:  { clay: '#E5CFA8', stone: '#9B9284', brick: '#B85A3A', wood: '#9C6B3F', bark: '#644228', iron: '#3E444D', brass: '#CFA04A', glaze: '#4A7C59', bread: '#DCA15A', ember: '#FF9E2C' },
    charcoal_hearth: { clay: '#68625E', stone: '#525760', brick: '#8C4330', wood: '#754C2C', bark: '#462C1A', iron: '#2A2F36', brass: '#D9A648', glaze: '#A84232', bread: '#D49248', ember: '#FF6B2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_cob;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rDome = domeRadius * S;
  const plinthW = rDome * 2.12;
  const plinthH = 0.66 * S;
  const plinthD = rDome * 1.98;
  const hearthH = 0.088 * S;
  const hearthW = plinthW + 0.08 * S;
  const hearthD = plinthD + 0.22 * S;
  const hearthZ = 0.07 * S;
  const hearthTopY = plinthH + hearthH;
  const domeH = rDome * 1.18;
  const domeZ = -0.04 * S;
  const mouthW = Math.min(rDome * 0.96, 0.56 * S);
  const mouthH = Math.min(rDome * 0.78, 0.44 * S);
  const mouthD = 0.26 * S;
  const mouthZ = domeZ + rDome * 0.80;
  const mouthFrontZ = mouthZ + mouthD * 0.5;
  const doorW = mouthW - 0.07 * S;
  const doorH = mouthH - 0.04 * S;
  const doorHingeX = -doorW * 0.5 - 0.008 * S;
  const doorHingeY = hearthTopY + doorH * 0.5 + 0.012 * S;
  const doorHingeZ = mouthFrontZ + 0.010 * S;
  const chimneyX = -rDome * 0.24;
  const chimneyZ = domeZ + rDome * 0.34;
  const chimneyBaseY = hearthTopY + domeH * 0.72;
  const chimneyH = 0.42 * S;
  const rChimney = 0.088 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rDome, plinthW, plinthH, plinthD, hearthH, hearthW, hearthD, hearthZ,
    hearthTopY, domeH, domeZ, mouthW, mouthH, mouthD, mouthZ, mouthFrontZ,
    doorW, doorH, doorHingeX, doorHingeY, doorHingeZ,
    chimneyX, chimneyZ, chimneyBaseY, chimneyH, rChimney, smooth
  });

  const matClay = makeMat('mat_oven_clay', 'primary_surface', {
    color: pal.clay, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStone = makeMat('mat_oven_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matBrick = makeMat('mat_oven_brick', 'secondary_trim', {
    color: pal.brick, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_oven_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matBark = makeMat('mat_oven_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.84, metalness: 0.01, microTexture: true, microKind: 'bark'
  });
  const matIron = makeMat('mat_oven_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_oven_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlaze = makeMat('mat_oven_glaze', 'secondary_trim', {
    color: pal.glaze, roughness: 0.16, metalness: 0.06
  });
  const matBread = makeMat('mat_oven_bread', 'organic_skin', {
    color: pal.bread, roughness: 0.78, metalness: 0.0
  });
  const matSoot = makeMat('mat_oven_soot', 'secondary_trim', {
    color: '#231F1E', roughness: 0.92, metalness: 0.0
  });
  const matEmber = makeMat('mat_oven_ember', 'emissive_core', {
    color: emberHex, roughness: 0.36, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_cob;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_oven_clay) matByName.mat_oven_clay.color.set(p.clay);
    if (matByName.mat_oven_stone) matByName.mat_oven_stone.color.set(p.stone);
    if (matByName.mat_oven_brick) matByName.mat_oven_brick.color.set(p.brick);
    if (matByName.mat_oven_wood) matByName.mat_oven_wood.color.set(p.wood);
    if (matByName.mat_oven_bark) matByName.mat_oven_bark.color.set(p.bark);
    if (matByName.mat_oven_iron) matByName.mat_oven_iron.color.set(p.iron);
    if (matByName.mat_oven_brass) matByName.mat_oven_brass.color.set(p.brass);
    if (matByName.mat_oven_glaze) matByName.mat_oven_glaze.color.set(p.glaze);
    if (matByName.mat_oven_bread) matByName.mat_oven_bread.color.set(p.bread);
    if (matByName.mat_oven_ember) {
      matByName.mat_oven_ember.color.set(eHex);
      setDayEmissive(matByName.mat_oven_ember, eHex, 0.35);
      setNightEmissive(matByName.mat_oven_ember, eHex, 1.85);
    }
  });

  // 1. Stone Plinth Base with Recessed Front Firewood Alcove
  const plinthGroup = makeGroup('oven_plinth_group');
  animGroup.add(plinthGroup);

  const plinthGeo = makeRecessedPanel(
    L.plinthW, L.plinthH, L.plinthD,
    0.145 * S, L.plinthD * 0.66, 0.022 * S,
    { upAxis: '+z' }
  );
  const plinthMesh = markNamedPart(makeMesh('oven_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  plinthGroup.add(plinthMesh);
  plinthGeo.dispose();

  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.018 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      for (const [qi, qy] of [0.11 * S, 0.33 * S, 0.55 * S].entries()) {
        const q = makeMesh(`plinth_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${qi + 1}`, quoinGeo, qi === 1 ? matBrick : matStone);
        const stepOut = qi === 1 ? 0.012 * S : 0.020 * S;
        q.position.set(
          sx * (L.plinthW * 0.5 - 0.055 * S + stepOut),
          qy,
          sz * (L.plinthD * 0.5 - 0.055 * S + stepOut)
        );
        q.rotation.y = (rand() - 0.5) * 0.05;
        plinthGroup.add(q);
      }
    }
  }
  quoinGeo.dispose();

  const rearStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.28, 0.13 * S, 0.048 * S, 0.012 * S, 2, L.smooth));
  for (const [ri, rx, ry] of [[1, -L.plinthW * 0.18, 0.20 * S], [2, L.plinthW * 0.16, 0.36 * S], [3, -L.plinthW * 0.04, 0.52 * S]]) {
    const rs = makeMesh(`plinth_rear_ashlar_${ri}`, rearStoneGeo, ri === 2 ? matBrick : matStone);
    rs.position.set(rx, ry, -L.plinthD * 0.5 - 0.014 * S);
    rs.rotation.z = (rand() - 0.5) * 0.04;
    plinthGroup.add(rs);
  }
  rearStoneGeo.dispose();

  // Hearth Landing Slab
  const hearthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW, L.hearthH, L.hearthD, 0.022 * S, 2, L.smooth));
  const hearthMesh = markNamedPart(makeMesh('oven_hearth_slab', hearthGeo, matStone));
  hearthMesh.position.set(0, L.plinthH + L.hearthH * 0.5, L.hearthZ);
  plinthGroup.add(hearthMesh);
  hearthGeo.dispose();

  // Front Bakery Maker's Plaque Decal on Hearth Slab Front Edge
  const matPlaqueDecal = makeCanvasDecal('mat_oven_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B281B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEARTH 1894', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.38, metalness: 0.22 });
  mountSurfaceDecal('oven_hearth_plaque', hearthMesh, matPlaqueDecal, [0.30 * S, 0.062 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: plinthGroup
  });

  // Left-side wrought-iron utility ring on plinth
  const sideHookPlate = makeMesh('plinth_hook_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.095 * S, 0.095 * S, 0.008 * S, 1, 2.8)), matIron);
  sideHookPlate.position.set(-L.plinthW * 0.5 - 0.006 * S, L.plinthH * 0.62, 0.04 * S);
  plinthGroup.add(sideHookPlate);
  const sideRing = makeMesh('plinth_utility_ring', new THREE.TorusGeometry(0.046 * S, 0.010 * S, 8, 16), matIron);
  sideRing.rotation.y = Math.PI * 0.5;
  sideRing.position.set(-L.plinthW * 0.5 - 0.022 * S, L.plinthH * 0.57, 0.04 * S);
  plinthGroup.add(sideRing);

  // 2. Sculpted Cob-Clay Beehive Dome
  const domeGroup = makeGroup('oven_dome_group');
  animGroup.add(domeGroup);

  const domePairs = [
    [0, 0],
    [L.rDome * 1.03, 0],
    [L.rDome * 1.04, L.domeH * 0.08],
    [L.rDome * 0.99, L.domeH * 0.20],
    [L.rDome * 0.96, L.domeH * 0.36],
    [L.rDome * 0.87, L.domeH * 0.54],
    [L.rDome * 0.72, L.domeH * 0.72],
    [L.rDome * 0.48, L.domeH * 0.88],
    [L.rDome * 0.22, L.domeH * 0.97],
    [0, L.domeH]
  ];
  const domeGeo = makeLatheProfile(domePairs, 28, [1.0, 1.0, 1.02], 32);
  const domeMesh = markNamedPart(makeMesh('oven_clay_dome', domeGeo, matClay));
  domeMesh.position.set(0, L.hearthTopY - 0.012 * S, L.domeZ);
  domeGroup.add(domeMesh);
  domeGeo.dispose();

  // Decorative Terracotta Clay Belt & Rear Buttress Ribs
  const beltPts = [];
  const beltCount = 24;
  const rBelt = L.rDome * 0.995;
  for (let i = 0; i < beltCount; i++) {
    const a = (i / beltCount) * Math.PI * 2;
    beltPts.push([Math.cos(a) * rBelt, L.hearthTopY + L.domeH * 0.16, L.domeZ + Math.sin(a) * rBelt * 1.02]);
  }
  const beltGeo = makeTaperedTube(beltPts, 0.024 * S, 24, 8, { closed: true, profile: 'd_trim' });
  const beltMesh = makeMesh('oven_clay_belt', beltGeo, matBrick);
  domeGroup.add(beltMesh);
  beltGeo.dispose();

  const ribPts = [
    [0, L.hearthTopY + 0.02 * S, L.domeZ - L.rDome * 0.99],
    [0, L.hearthTopY + L.domeH * 0.34, L.domeZ - L.rDome * 0.96],
    [0, L.hearthTopY + L.domeH * 0.68, L.domeZ - L.rDome * 0.74],
    [0, L.hearthTopY + L.domeH * 0.92, L.domeZ - L.rDome * 0.34]
  ];
  const ribGeo = makeTaperedTube(ribPts, [0.036 * S, 0.032 * S, 0.026 * S, 0.018 * S], 12, 8, { profile: 'd_trim' });
  const rearRib = makeMesh('oven_rear_clay_rib', ribGeo, matBrick);
  domeGroup.add(rearRib);
  ribGeo.dispose();

  // 3. Recessed Brick Hearth Mouth, Voussoir Arch, Glowing Embers & Bread
  const mouthGeo = makeRecessedPanel(
    L.mouthW, L.mouthH, L.mouthD,
    0.052 * S, L.mouthD * 0.78, 0.016 * S,
    { upAxis: '+z' }
  );
  const mouthMesh = markNamedPart(makeMesh('oven_hearth_mouth', mouthGeo, matSoot));
  mouthMesh.position.set(0, L.hearthTopY + L.mouthH * 0.5 - 0.008 * S, L.mouthZ);
  domeGroup.add(mouthMesh);
  mouthGeo.dispose();

  const archBrickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.125 * S, 0.012 * S, 2, L.smooth));
  const archCount = 7;
  const rArchX = L.mouthW * 0.52;
  const rArchY = L.mouthH * 0.54;
  for (let i = 0; i < archCount; i++) {
    const t = i / (archCount - 1);
    const ang = Math.PI * (0.08 + t * 0.84);
    const bx = Math.cos(ang) * rArchX;
    const by = L.hearthTopY + L.mouthH * 0.44 + Math.sin(ang) * rArchY;
    const brick = makeMesh(`oven_arch_brick_${i + 1}`, archBrickGeo, i === 3 ? matStone : matBrick);
    brick.position.set(bx, by, L.mouthFrontZ - 0.042 * S + (i === 3 ? 0.012 * S : 0));
    brick.rotation.z = ang - Math.PI * 0.5 + (rand() - 0.5) * 0.04;
    domeGroup.add(brick);
  }
  archBrickGeo.dispose();

  // Side Brick Jamb Pillars framing the oven mouth
  const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, L.mouthH * 0.56, 0.13 * S, 0.012 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const jamb = makeMesh(`oven_mouth_jamb_${sx > 0 ? 'l' : 'r'}`, jambGeo, matBrick);
    jamb.position.set(sx * (L.mouthW * 0.5 + 0.008 * S), L.hearthTopY + L.mouthH * 0.26, L.mouthFrontZ - 0.046 * S);
    domeGroup.add(jamb);
  }
  jambGeo.dispose();

  // Glowing Ember Bed, Charred Logs & Artisan Loaf inside the Recessed Chamber
  const emberGeo = makeSmoothBlob(0.115 * S, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 1.45, scaleY: 0.34, scaleZ: 0.85, seed: 19
  });
  const emberMesh = markNamedPart(makeMesh('oven_ember_bed', emberGeo, matEmber, false));
  emberMesh.position.set(0, L.hearthTopY + 0.036 * S, L.mouthZ + 0.018 * S);
  domeGroup.add(emberMesh);
  emberGeo.dispose();

  const charLogGeo = makeTaperedTube(
    [[-0.12 * S, 0, -0.02 * S], [0, 0.012 * S, 0], [0.12 * S, -0.005 * S, 0.02 * S]],
    [0.024 * S, 0.022 * S, 0.020 * S], 8, 7, { capEnds: true }
  );
  for (const [li, ly, rotY] of [[1, 0.068 * S, 0.28], [2, 0.088 * S, -0.36]]) {
    const cl = makeMesh(`oven_charred_log_${li}`, charLogGeo, matSoot);
    cl.position.set(0, L.hearthTopY + ly, L.mouthZ + 0.015 * S);
    cl.rotation.y = rotY;
    domeGroup.add(cl);
  }
  charLogGeo.dispose();

  const loafGeo = makeSmoothBlob(0.082 * S, {
    wSeg: 12, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 1.18, scaleY: 0.58, scaleZ: 0.92, seed: 31
  });
  const loafMesh = markNamedPart(makeMesh('oven_baking_loaf', loafGeo, matBread));
  loafMesh.position.set(0.06 * S, L.hearthTopY + 0.064 * S, L.mouthZ + 0.065 * S);
  domeGroup.add(loafMesh);
  loafGeo.dispose();

  // 4. Asymmetrical Clay Flue Chimney & Iron Rain Hood
  const chimneyPairs = [
    [0, 0],
    [L.rChimney * 1.48, 0],
    [L.rChimney * 1.32, L.chimneyH * 0.16],
    [L.rChimney * 1.02, L.chimneyH * 0.34],
    [L.rChimney * 0.88, L.chimneyH * 0.84],
    [L.rChimney * 1.08, L.chimneyH * 0.90],
    [L.rChimney * 1.08, L.chimneyH],
    [0, L.chimneyH]
  ];
  const chimneyGeo = makeLatheProfile(chimneyPairs, 18, null, 28);
  const chimneyMesh = markNamedPart(makeMesh('oven_clay_chimney', chimneyGeo, matClay));
  chimneyMesh.position.set(L.chimneyX, L.chimneyBaseY, L.chimneyZ);
  domeGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  const damperBandGeo = makeLatheProfile([
    [0, 0], [L.rChimney * 1.04, 0], [L.rChimney * 1.04, 0.042 * S], [0, 0.042 * S]
  ], 16, null, 28);
  const damperBand = makeMesh('chimney_iron_collar', damperBandGeo, matIron);
  damperBand.position.set(L.chimneyX, L.chimneyBaseY + L.chimneyH * 0.62, L.chimneyZ);
  domeGroup.add(damperBand);
  damperBandGeo.dispose();

  const hoodY = L.chimneyBaseY + L.chimneyH + 0.088 * S;
  const hoodGeo = makeLatheProfile([
    [0, 0], [L.rChimney * 1.48, 0], [L.rChimney * 1.42, 0.022 * S], [L.rChimney * 0.28, 0.098 * S], [0, 0.112 * S]
  ], 16, null, 26);
  const hoodMesh = markNamedPart(makeMesh('chimney_rain_hood', hoodGeo, matIron));
  hoodMesh.position.set(L.chimneyX, hoodY, L.chimneyZ);
  domeGroup.add(hoodMesh);
  hoodGeo.dispose();

  const finialGeo = makeLatheProfile([[0, 0], [0.020 * S, 0.014 * S], [0.012 * S, 0.042 * S], [0, 0.056 * S]], 10, null, 24);
  const finial = makeMesh('chimney_brass_finial', finialGeo, matBrass);
  finial.position.set(L.chimneyX, hoodY + 0.104 * S, L.chimneyZ);
  domeGroup.add(finial);
  finialGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    const pBot = [
      L.chimneyX + Math.cos(a) * L.rChimney * 0.92,
      L.chimneyBaseY + L.chimneyH - 0.010 * S,
      L.chimneyZ + Math.sin(a) * L.rChimney * 0.92
    ];
    const pTop = [
      L.chimneyX + Math.cos(a) * L.rChimney * 1.10,
      hoodY + 0.012 * S,
      L.chimneyZ + Math.sin(a) * L.rChimney * 1.10
    ];
    makeStrutBetween(`chimney_hood_strut_${i + 1}`, pBot, pTop, 0.009 * S, matIron, {
      embed: 0.012 * S, radialSeg: 6, parent: domeGroup
    });
  }

  // 5. Hinged Cast-Iron Oven Door (Zeroed Rest Pose -> door_l_pivot)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'oven_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-120, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 2.02, 0] });

  const archPts2D = [];
  const halfDW = L.doorW * 0.5;
  const halfDH = L.doorH * 0.5;
  archPts2D.push([0, -halfDH], [L.doorW, -halfDH], [L.doorW, halfDH * 0.25]);
  for (let i = 1; i <= 7; i++) {
    const a = (i / 8) * Math.PI;
    archPts2D.push([halfDW + Math.cos(a) * halfDW, halfDH * 0.25 + Math.sin(a) * (halfDH * 0.75)]);
  }
  archPts2D.push([0, halfDH * 0.25]);

  const doorPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts2D, 0.026 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const doorPlate = markNamedPart(makeMesh('oven_door_plate', doorPlateGeo, matIron));
  doorPlate.position.set(0.006 * S, 0, 0);
  doorOffset.add(doorPlate);
  doorPlateGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 0.84, 0.034 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const [si, sy] of [[1, -halfDH * 0.48], [2, halfDH * 0.22]]) {
    const strap = makeMesh(`door_hinge_strap_${si}`, strapGeo, matBrass);
    strap.position.set(L.doorW * 0.44, sy, 0.018 * S);
    doorOffset.add(strap);

    const knuckle = makeMesh(`door_hinge_knuckle_${si}`, makeLatheProfile([
      [0, -0.026 * S], [0.016 * S, -0.026 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]
    ], 10, null, 24), matIron);
    knuckle.position.set(0, sy, 0.004 * S);
    doorOffset.add(knuckle);

    for (const [ri, rx] of [[1, L.doorW * 0.22], [2, L.doorW * 0.72]]) {
      const rv = makeMesh(`door_rivet_${si}_${ri}`, rivetGeo, matBrass);
      rv.position.set(rx, sy, 0.026 * S);
      doorOffset.add(rv);
    }
  }
  strapGeo.dispose();
  rivetGeo.dispose();

  const handlePts = [
    [L.doorW * 0.82, -0.065 * S, 0.012 * S],
    [L.doorW * 0.82, -0.055 * S, 0.066 * S],
    [L.doorW * 0.82, 0.055 * S, 0.066 * S],
    [L.doorW * 0.82, 0.065 * S, 0.012 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.010 * S, 12, 8, { capEnds: true });
  const doorHandle = markNamedPart(makeMesh('oven_door_handle', handleGeo, matIron));
  doorOffset.add(doorHandle);
  handleGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.044 * S], [0.015 * S, -0.044 * S], [0.018 * S, 0], [0.015 * S, 0.044 * S], [0, 0.044 * S]
  ], 10, null, 24);
  const doorGrip = makeMesh('oven_door_wood_grip', gripGeo, matWood);
  doorGrip.position.set(L.doorW * 0.82, 0, 0.066 * S);
  doorOffset.add(doorGrip);
  gripGeo.dispose();

  const ventGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.048 * S, 0.014 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]
  ], 14, null, 24);
  const ventDial = makeMesh('oven_door_vent_dial', ventGeo, matBrass);
  ventDial.rotation.x = Math.PI * 0.5;
  ventDial.position.set(L.doorW * 0.44, -halfDH * 0.14, 0.014 * S);
  doorOffset.add(ventDial);
  ventGeo.dispose();

  // 6. Optional Firewood Pyramid, Propped Baking Peel & Glazed Ceramic Crock
  if (hasFirewoodAndTools) {
    const rLog = 0.054 * S;
    const logLen = L.plinthD * 0.54;
    const logGeo = makeLatheProfile([
      [0, -logLen * 0.5], [rLog * 0.94, -logLen * 0.5],
      [rLog * 1.02, -logLen * 0.18], [rLog * 0.98, logLen * 0.22],
      [rLog * 0.92, logLen * 0.5], [0, logLen * 0.5]
    ], 10, null, 24);
    const cutEndGeo = makeLatheProfile([
      [0, 0], [rLog * 0.78, 0], [rLog * 0.78, 0.008 * S], [0, 0.008 * S]
    ], 10, null, 24);

    const floorY = 0.145 * S;
    const stepX = rLog * 2.08;
    const row1Y = floorY + rLog;
    const row2Y = floorY + rLog + rLog * Math.sqrt(3);
    const row3Y = floorY + rLog + 2 * rLog * Math.sqrt(3);
    const logSlots = [
      [-stepX, row1Y, 0.02 * S],
      [0, row1Y, 0.04 * S],
      [stepX, row1Y, 0.01 * S],
      [-stepX * 0.5, row2Y, 0.03 * S],
      [stepX * 0.5, row2Y, 0.01 * S],
      [0, row3Y, 0.02 * S]
    ];
    for (const [li, [lx, ly, lzOff]] of logSlots.entries()) {
      const logMesh = makeMesh(`firewood_log_${li + 1}`, logGeo, matBark);
      logMesh.rotation.x = Math.PI * 0.5;
      logMesh.rotation.z = (rand() - 0.5) * 0.06;
      logMesh.position.set(lx, ly, L.plinthD * 0.14 + lzOff);
      plinthGroup.add(logMesh);

      const cutEnd = makeMesh(`firewood_cut_${li + 1}`, cutEndGeo, matWood);
      cutEnd.rotation.x = Math.PI * 0.5;
      cutEnd.position.set(lx, ly, L.plinthD * 0.14 + lzOff + logLen * 0.5 - 0.002 * S);
      plinthGroup.add(cutEnd);
    }
    logGeo.dispose();
    cutEndGeo.dispose();

    // Propped Wooden Pizza / Bread Peel leaning on Right Flank (+X)
    const peelGroup = markNamedPart(makeGroup('baking_peel_prop'));
    const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.125 * S, 0], [0.125 * S, 0], [0.135 * S, 0.24 * S],
      [0.095 * S, 0.31 * S], [-0.095 * S, 0.31 * S], [-0.135 * S, 0.24 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 1 }));
    const paddleMesh = makeMesh('peel_paddle_blade', paddleGeo, matWood);
    paddleMesh.position.set(0, 0.012 * S, 0);
    peelGroup.add(paddleMesh);
    paddleGeo.dispose();

    const peelShaftGeo = makeTaperedTube(
      [[0, 0.29 * S, 0], [0, 0.72 * S, 0], [0, 1.18 * S, 0]],
      [0.019 * S, 0.016 * S, 0.015 * S], 10, 8, { capEnds: true }
    );
    const peelShaft = makeMesh('peel_wood_shaft', peelShaftGeo, matWood);
    peelGroup.add(peelShaft);
    peelShaftGeo.dispose();

    const peelHook = makeMesh('peel_hang_ring', new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 12), matBrass);
    peelHook.position.set(0, 1.195 * S, 0);
    peelGroup.add(peelHook);

    peelGroup.position.set(L.plinthW * 0.5 + 0.165 * S, 0.006 * S, 0.16 * S);
    peelGroup.rotation.set(0, Math.PI * 0.5, 0.165);
    animGroup.add(peelGroup);

    // Glazed Ceramic Oil/Seasoning Crock on Right Hearth Corner (clear of -X hinged door arc)
    const rCrock = 0.072 * S;
    const crockGeo = makeLatheProfile([
      [0, 0], [rCrock * 0.76, 0], [rCrock * 1.04, 0.075 * S],
      [rCrock * 0.94, 0.145 * S], [rCrock * 0.62, 0.185 * S],
      [rCrock * 0.72, 0.208 * S], [0, 0.208 * S]
    ], 16, null, 28);
    const crockMesh = markNamedPart(makeMesh('hearth_ceramic_crock', crockGeo, matGlaze));
    crockMesh.position.set(L.hearthW * 0.37, L.hearthTopY - 0.004 * S, L.hearthZ + L.hearthD * 0.34);
    domeGroup.add(crockMesh);
    crockGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, 0], [rCrock * 0.48, 0], [rCrock * 0.56, 0.036 * S], [0, 0.036 * S]
    ], 10, null, 24);
    const corkMesh = makeMesh('hearth_crock_stopper', corkGeo, matWood);
    corkMesh.position.set(L.hearthW * 0.37, L.hearthTopY + 0.198 * S, L.hearthZ + L.hearthD * 0.34);
    domeGroup.add(corkMesh);
    corkGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.hearthTopY + 0.08 * S, L.mouthZ + 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.hearthW * 0.34, L.hearthTopY, L.hearthZ + L.hearthD * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.chimneyX, hoodY + 0.08 * S, L.chimneyZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_oven_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(domeGroup, {
    name: 'col_oven_dome',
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