// Asset: wooden_mantlet | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Medieval wheeled wooden siege mantlet with hinged armored firing shutter, iron strapping,
// rear timber bracing, hanging guard lantern, heraldic shield crest, and optional battle gear.

export const meta = {
  id: 'wooden_mantlet',
  name: 'Wooden Mantlet',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_shutter', 'tactical_cover', 'customizable_colorway'],
  sceneTags: ['medieval', 'siege', 'mantlet', 'barricade', 'shield', 'wood', 'fortification', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Defender cover position behind the mantlet for ammo crates or supply pickups',
    top_stack: 'Top crown beam of the mantlet for banners, torches, or status VFX',
    slot_1: 'Recessed embrasure firing slit for resting crossbows or ranged muzzle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'siege_oak',
      options: ['siege_oak', 'iron_bulwark', 'royal_vanguard']
    },
    shieldWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.10,
      max: 1.70,
      step: 0.05
    },
    hasSiegeWheels: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBattleGear: {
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
      label: 'Siege Oak Mantlet',
      values: { colorway: 'siege_oak', shieldWidth: 1.36, hasSiegeWheels: true, hasBattleGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Skirmisher Shield',
      values: { colorway: 'siege_oak', shieldWidth: 1.10, hasSiegeWheels: false, hasBattleGear: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Fortress Bulwark',
      values: { colorway: 'iron_bulwark', shieldWidth: 1.70, hasSiegeWheels: true, hasBattleGear: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Firing Post',
      values: { colorway: 'iron_bulwark', shieldWidth: 1.40, hasSiegeWheels: true, hasBattleGear: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Royal Garrison Barricade',
      values: { colorway: 'royal_vanguard', shieldWidth: 1.50, hasSiegeWheels: false, hasBattleGear: true, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'spiked_wooden_barricade',
    'siege_sandbag_wall',
    'splintered_supply_crate',
    'ironbound_powder_keg'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['siege_oak', 'iron_bulwark', 'royal_vanguard'], 'siege_oak');
  const shieldWidth = clamp(options.shieldWidth, 1.10, 1.70, 1.36);
  const hasSiegeWheels = options.hasSiegeWheels !== undefined ? Boolean(options.hasSiegeWheels) : true;
  const hasBattleGear = options.hasBattleGear !== undefined ? Boolean(options.hasBattleGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, shieldWidth, hasSiegeWheels, hasBattleGear, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    siege_oak:      { wood: '#96653B', woodDark: '#6A4424', iron: '#3A424D', brass: '#D4A24C', leather: '#5C3A21', cloth: '#B8393F', flame: '#FF9E2C', crestBg: '#6B2428' },
    iron_bulwark:   { wood: '#6F553E', woodDark: '#4D3B2B', iron: '#323944', brass: '#A9B4C2', leather: '#473324', cloth: '#3B5C8C', flame: '#00E5FF', crestBg: '#273852' },
    royal_vanguard: { wood: '#8C5B32', woodDark: '#5E3B1E', iron: '#444C58', brass: '#E2B44B', leather: '#5A341C', cloth: '#2E66B8', flame: '#FFB340', crestBg: '#1F4278' }
  };
  const pal = PALETTES[colorway] || PALETTES.siege_oak;

  const S = scaleVal;
  const W = shieldWidth * S;
  const shieldH = 1.62 * S;
  const plankD = 0.082 * S;
  const tiltRad = 0.26;
  const skidH = 0.082 * S;
  const skidW = 0.105 * S;
  const skidFrontZ = 0.30 * S;
  const skidRearZ = -0.48 * S;
  const skidX = W * 0.35;
  const shieldBaseY = skidH * 0.88;
  const shieldBaseZ = 0.16 * S;
  const slitW = Math.min(W * 0.42, 0.56 * S);
  const slitH = 0.24 * S;
  const slitBotY = 1.02 * S;
  const slitTopY = slitBotY + slitH;
  const battenLowY = 0.36 * S;
  const battenMidY = 0.88 * S;
  const battenTopY = 1.38 * S;
  const rWheel = 0.21 * S;
  const wheelThick = 0.072 * S;
  const wheelAxleZ = -0.26 * S;

  const L = strictLayout({
    S, W, shieldH, plankD, tiltRad,
    skidH, skidW, skidFrontZ, skidRearZ, skidX,
    shieldBaseY, shieldBaseZ,
    slitW, slitH, slitBotY, slitTopY,
    battenLowY, battenMidY, battenTopY,
    rWheel, wheelThick, wheelAxleZ,
    hasSiegeWheels, hasBattleGear
  });

  const toShieldWorld = (lx, ly, lz) => {
    const cosT = Math.cos(L.tiltRad);
    const sinT = Math.sin(L.tiltRad);
    return [
      lx,
      L.shieldBaseY + ly * cosT + lz * sinT,
      L.shieldBaseZ - ly * sinT + lz * cosT
    ];
  };

  const sm = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_mantlet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_mantlet_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_mantlet_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_mantlet_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_mantlet_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matCloth = makeMat('mat_mantlet_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEFF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.14, metalness: 0.08,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.65
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.siege_oak;
    if (matByName.mat_mantlet_wood) matByName.mat_mantlet_wood.color.set(p.wood);
    if (matByName.mat_mantlet_wood_dark) matByName.mat_mantlet_wood_dark.color.set(p.woodDark);
    if (matByName.mat_mantlet_iron) matByName.mat_mantlet_iron.color.set(p.iron);
    if (matByName.mat_mantlet_brass) matByName.mat_mantlet_brass.color.set(p.brass);
    if (matByName.mat_mantlet_leather) matByName.mat_mantlet_leather.color.set(p.leather);
    if (matByName.mat_mantlet_cloth) matByName.mat_mantlet_cloth.color.set(p.cloth);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_lantern_flame, p.flame, 0.28);
      setNightEmissive(matByName.mat_lantern_flame, p.flame, 1.65);
    }
  });

  // 1. Primary Tilted Timber Shield Wall (True Pass-Through Embrasure Aperture)
  const shieldGroup = markNamedPart(makeGroup('mantlet_shield_wall'));
  shieldGroup.position.set(0, L.shieldBaseY, L.shieldBaseZ);
  shieldGroup.rotation.x = -L.tiltRad;
  animGroup.add(shieldGroup);

  const sideZoneW = (L.W - L.slitW) * 0.5;
  const sidePlankCount = Math.max(2, Math.round(sideZoneW / (0.175 * S)));
  const sidePlankW = sideZoneW / sidePlankCount;

  for (const sx of [-1, 1]) {
    for (let i = 0; i < sidePlankCount; i++) {
      const px = sx * (L.slitW * 0.5 + (i + 0.5) * sidePlankW);
      const thickJitter = (rand() - 0.5) * 0.008 * S;
      const pGeo = makeRoundedBox(sidePlankW - 0.006 * S, L.shieldH, L.plankD + thickJitter, 0.012 * S, 2, sm);
      const plankMat = (i % 2 === 0) ? matWood : matWoodDark;
      const plank = makeMesh(`shield_plank_${sx > 0 ? 'l' : 'r'}_${i + 1}`, pGeo, plankMat);
      plank.position.set(px, L.shieldH * 0.5, 0);
      plank.rotation.z = (rand() - 0.5) * 0.012;
      shieldGroup.add(plank);
      pGeo.dispose();
    }
  }

  const centerPlankCount = 3;
  const centerPlankW = L.slitW / centerPlankCount;
  const topHeaderH = L.shieldH - L.slitTopY;
  for (let i = 0; i < centerPlankCount; i++) {
    const px = -L.slitW * 0.5 + (i + 0.5) * centerPlankW;
    const plankMat = (i % 2 === 1) ? matWood : matWoodDark;
    const lowGeo = makeRoundedBox(centerPlankW - 0.006 * S, L.slitBotY, L.plankD, 0.012 * S, 2, sm);
    const lowPlank = makeMesh(`shield_center_low_${i + 1}`, lowGeo, plankMat);
    lowPlank.position.set(px, L.slitBotY * 0.5, 0);
    shieldGroup.add(lowPlank);
    lowGeo.dispose();

    const topGeo = makeRoundedBox(centerPlankW - 0.006 * S, topHeaderH, L.plankD, 0.012 * S, 2, sm);
    const topPlank = makeMesh(`shield_center_top_${i + 1}`, topGeo, plankMat);
    topPlank.position.set(px, L.slitTopY + topHeaderH * 0.5, 0);
    shieldGroup.add(topPlank);
    topGeo.dispose();
  }

  // Embrasure iron lining frame (true hollow pass-through window)
  const frameThick = 0.028 * S;
  const frameDepth = L.plankD + 0.024 * S;
  const hFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slitW + frameThick * 2, frameThick, frameDepth, 0.008 * S, 1, 2.6));
  const vFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameThick, L.slitH, frameDepth, 0.008 * S, 1, 2.6));
  for (const [tag, fy] of [['bot', L.slitBotY - frameThick * 0.45], ['top', L.slitTopY + frameThick * 0.45]]) {
    const fBar = makeMesh(`embrasure_frame_${tag}`, hFrameGeo, matIron);
    fBar.position.set(0, fy, 0);
    shieldGroup.add(fBar);
  }
  for (const sx of [-1, 1]) {
    const vBar = makeMesh(`embrasure_frame_${sx > 0 ? 'l' : 'r'}`, vFrameGeo, matIron);
    vBar.position.set(sx * (L.slitW * 0.5 + frameThick * 0.45), L.slitBotY + L.slitH * 0.5, 0);
    shieldGroup.add(vBar);
  }
  hFrameGeo.dispose();
  vFrameGeo.dispose();

  // Top beveled timber crown beam & iron rain-flashing cap
  const crownGeo = makeRoundedBox(L.W + 0.06 * S, 0.075 * S, L.plankD + 0.045 * S, 0.016 * S, 2, sm);
  const crownMesh = markNamedPart(makeMesh('mantlet_crown_beam', crownGeo, matWoodDark));
  crownMesh.position.set(0, L.shieldH + 0.025 * S, 0.008 * S);
  shieldGroup.add(crownMesh);
  crownGeo.dispose();

  const capStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.072 * S, 0.024 * S, L.plankD + 0.056 * S, 0.008 * S, 1, 2.8));
  const capStrip = makeMesh('mantlet_crown_iron_cap', capStripGeo, matIron);
  capStrip.position.set(0, L.shieldH + 0.062 * S, 0.008 * S);
  shieldGroup.add(capStrip);
  capStripGeo.dispose();

  // Base sill timber beam anchoring bottom of shield planks
  const sillGeo = makeRoundedBox(L.W + 0.04 * S, 0.088 * S, L.plankD + 0.04 * S, 0.015 * S, 2, sm);
  const sillMesh = markNamedPart(makeMesh('mantlet_base_sill', sillGeo, matWoodDark));
  sillMesh.position.set(0, 0.036 * S, 0);
  shieldGroup.add(sillMesh);
  sillGeo.dispose();

  // Front forged-iron reinforcement straps & 1.5x domed rivets
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.022 * S, 0.072 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const bandYs = [0.20 * S, L.battenMidY, L.battenTopY + 0.06 * S];
  const rivetCols = [-0.44, -0.22, 0, 0.22, 0.44];
  for (const [bIdx, by] of bandYs.entries()) {
    const band = makeMesh(`shield_iron_band_${bIdx + 1}`, bandGeo, matIron);
    band.position.set(0, by, L.plankD * 0.5 + 0.010 * S);
    shieldGroup.add(band);
    for (const [rIdx, rxFrac] of rivetCols.entries()) {
      const rv = makeMesh(`shield_rivet_${bIdx + 1}_${rIdx + 1}`, rivetGeo, matBrass);
      rv.position.set(rxFrac * L.W, by, L.plankD * 0.5 + 0.022 * S);
      rv.scale.set(1, 1, 0.65);
      shieldGroup.add(rv);
    }
  }
  bandGeo.dispose();

  // Front heraldic wooden escutcheon plaque & canvas decal
  const plaqueW = Math.min(L.W * 0.34, 0.46 * S);
  const plaqueH = 0.44 * S;
  const plaquePts = [
    [-plaqueW * 0.5, plaqueH * 0.48],
    [plaqueW * 0.5, plaqueH * 0.48],
    [plaqueW * 0.46, -plaqueH * 0.14],
    [0, -plaqueH * 0.50],
    [-plaqueW * 0.46, -plaqueH * 0.14]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.026 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const plaqueMesh = markNamedPart(makeMesh('mantlet_heraldic_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, 0.55 * S, L.plankD * 0.5 + 0.014 * S);
  shieldGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_mantlet_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.crestBg,
      primaryColor: pal.brass,
      accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, roughness: 0.44, metalness: 0.18 });
  mountSurfaceDecal('mantlet_crest_decal', plaqueMesh, matCrestDecal, [plaqueW * 0.72, plaqueH * 0.68], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: shieldGroup
  });

  // Rear heavy timber cross-battens & carved push handles (Back-3/4 Polish)
  const battenGeo = makeRoundedBox(L.W - 0.06 * S, 0.095 * S, 0.064 * S, 0.014 * S, 2, sm);
  for (const [idx, by] of [[1, L.battenLowY], [2, L.battenMidY], [3, L.battenTopY]]) {
    const batten = makeMesh(`rear_cross_batten_${idx}`, battenGeo, matWoodDark);
    batten.position.set(0, by, -L.plankD * 0.5 - 0.028 * S);
    shieldGroup.add(batten);
  }
  battenGeo.dispose();

  const handleGripGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.03 * S], [0.022 * S, 0.14 * S],
    [0.029 * S, 0.24 * S], [0.026 * S, 0.28 * S], [0, 0.29 * S]
  ], 10);
  const handleCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.064 * S, 0.028 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const hx = sx * L.skidX;
    const collar = makeMesh(`rear_handle_collar_${sx > 0 ? 'l' : 'r'}`, handleCollarGeo, matIron);
    collar.position.set(hx, L.battenMidY, -L.plankD * 0.5 - 0.062 * S);
    shieldGroup.add(collar);

    const grip = markNamedPart(makeMesh(`rear_push_handle_${sx > 0 ? 'l' : 'r'}`, handleGripGeo, matLeather));
    grip.position.set(hx, L.battenMidY, -L.plankD * 0.5 - 0.056 * S);
    grip.rotation.x = -Math.PI * 0.5 + L.tiltRad;
    shieldGroup.add(grip);
  }
  handleGripGeo.dispose();
  handleCollarGeo.dispose();

  // 2. Hinged Armored Firing Shutter (lid_pivot -> lid_open_offset, Zeroed Rest Pose)
  const lidPivotWorld = toShieldWorld(0, L.slitTopY + 0.026 * S, L.plankD * 0.5 + 0.016 * S);
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, lidPivotWorld, {
    role: 'shutter_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-L.tiltRad - openAmount * 1.45, 0, 0]
  });

  const shutterW = L.slitW + 0.10 * S;
  const shutterH = L.slitH + 0.08 * S;
  const shutterD = 0.036 * S;
  const shutterGeo = makeRoundedBox(shutterW, shutterH, shutterD, 0.010 * S, 2, sm);
  const shutterMesh = markNamedPart(makeMesh('embrasure_shutter_panel', shutterGeo, matWood));
  shutterMesh.position.set(0, -shutterH * 0.5 - 0.008 * S, shutterD * 0.5 + 0.004 * S);
  lidOffset.add(shutterMesh);
  shutterGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, shutterH + 0.022 * S, 0.016 * S, 0.006 * S, 1, 2.8));
  const knuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.064 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`shutter_hinge_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
    strap.position.set(sx * shutterW * 0.34, -shutterH * 0.5 - 0.004 * S, shutterD + 0.008 * S);
    lidOffset.add(strap);

    const knuckle = makeMesh(`shutter_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matBrass);
    knuckle.position.set(sx * shutterW * 0.34, 0, 0.006 * S);
    lidOffset.add(knuckle);

    const sRivet = makeMesh(`shutter_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    sRivet.position.set(sx * shutterW * 0.34, -shutterH * 0.78, shutterD + 0.016 * S);
    sRivet.scale.set(1, 1, 0.65);
    lidOffset.add(sRivet);
  }
  strapGeo.dispose();
  knuckleGeo.dispose();

  const latchRing = makeMesh('shutter_pull_ring', new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 14), matBrass);
  latchRing.position.set(0, -shutterH * 0.80, shutterD + 0.018 * S);
  lidOffset.add(latchRing);

  // 3. Ground Runner Skids, Diagonal Prop Struts & Rear Tie-Bar
  const skidLen = L.skidFrontZ - L.skidRearZ;
  const skidMidZ = (L.skidFrontZ + L.skidRearZ) * 0.5;
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, skidLen, 0.014 * S, 2, sm);
  const sledTipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0], [0.11 * S, 0.055 * S], [0.095 * S, 0.095 * S], [0, L.skidH]
  ], L.skidW * 0.92, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  const ironShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.014 * S, 0.022 * S, 0.14 * S, 0.006 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.skidX;
    const skid = markNamedPart(makeMesh(`mantlet_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(xPos, L.skidH * 0.5, skidMidZ);
    animGroup.add(skid);

    const tip = makeMesh(`mantlet_skid_nose_${tag}`, sledTipGeo, matWoodDark);
    tip.position.set(xPos, 0, L.skidFrontZ - 0.01 * S);
    animGroup.add(tip);

    const shoe = makeMesh(`mantlet_skid_shoe_${tag}`, ironShoeGeo, matIron);
    shoe.position.set(xPos, 0.016 * S, L.skidFrontZ - 0.04 * S);
    animGroup.add(shoe);

    // Primary diagonal rear prop strut (embedded at both ends)
    const topAnchor = toShieldWorld(xPos, L.battenTopY - 0.08 * S, -L.plankD * 0.5 - 0.03 * S);
    const botAnchor = [xPos, L.skidH * 0.65, L.skidRearZ + 0.07 * S];
    makeStrutBetween(`rear_prop_strut_${tag}`, topAnchor, botAnchor, [0.038 * S, 0.044 * S], matWood, {
      embed: 0.026 * S, radialSeg: 8, parent: animGroup
    });

    // Lower knee brace strut
    const midAnchor = toShieldWorld(xPos, L.battenLowY, -L.plankD * 0.5 - 0.03 * S);
    const midSkidAnchor = [xPos, L.skidH * 0.65, L.skidRearZ + 0.24 * S];
    makeStrutBetween(`rear_knee_brace_${tag}`, midAnchor, midSkidAnchor, [0.028 * S, 0.032 * S], matWoodDark, {
      embed: 0.022 * S, radialSeg: 8, parent: animGroup
    });

    // Iron foot bracket clamping strut to rear skid
    const footClamp = makeMesh(`strut_foot_bracket_${tag}`, ironShoeGeo, matIron);
    footClamp.position.set(xPos, L.skidH + 0.008 * S, L.skidRearZ + 0.08 * S);
    animGroup.add(footClamp);
  }
  skidGeo.dispose();
  sledTipGeo.dispose();
  ironShoeGeo.dispose();

  // Rear horizontal cross-tie beam between skids
  const tieGeo = makeRoundedBox(L.skidX * 2 + L.skidW * 0.4, 0.068 * S, 0.074 * S, 0.012 * S, 2, sm);
  const tieBeam = markNamedPart(makeMesh('rear_skid_tie_beam', tieGeo, matWood));
  tieBeam.position.set(0, L.skidH + 0.022 * S, L.skidRearZ + 0.09 * S);
  animGroup.add(tieBeam);
  tieGeo.dispose();

  // 4. Optional Wheeled Siege Carriage (Structure Knob 1: hasSiegeWheels)
  if (L.hasSiegeWheels) {
    const axleSpan = L.skidX * 2 + L.skidW + L.wheelThick * 2 + 0.14 * S;
    const axleGeo = new THREE.CylinderGeometry(0.036 * S, 0.036 * S, axleSpan, 10);
    axleGeo.rotateZ(Math.PI * 0.5);
    const axleMesh = markNamedPart(makeMesh('siege_wheel_axle', axleGeo, matWoodDark));
    axleMesh.position.set(0, L.rWheel, L.wheelAxleZ);
    animGroup.add(axleMesh);
    axleGeo.dispose();

    const pedH = L.rWheel - L.skidH + 0.03 * S;
    const pedGeo = makeRoundedBox(L.skidW * 0.92, pedH, 0.11 * S, 0.012 * S, 1, 2.6);
    const uStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.02 * S, 0.042 * S, 0.095 * S, 0.008 * S, 1, 2.8));
    const tireGeo = new THREE.TorusGeometry(L.rWheel - 0.018 * S, 0.022 * S, 10, 20);
    tireGeo.rotateY(Math.PI * 0.5);
    const rimWoodGeo = new THREE.TorusGeometry(L.rWheel - 0.046 * S, 0.028 * S, 10, 20);
    rimWoodGeo.rotateY(Math.PI * 0.5);
    const spokeGeo = makeRoundedBox(L.wheelThick * 0.65, (L.rWheel - 0.045 * S) * 1.9, 0.036 * S, 0.007 * S, 1, 2.5);
    const hubGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, L.wheelThick + 0.04 * S, 12);
    hubGeo.rotateZ(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const ped = makeMesh(`axle_pedestal_${tag}`, pedGeo, matWood);
      ped.position.set(sx * L.skidX, L.skidH + pedH * 0.5 - 0.012 * S, L.wheelAxleZ);
      animGroup.add(ped);

      const strap = makeMesh(`axle_u_bracket_${tag}`, uStrapGeo, matIron);
      strap.position.set(sx * L.skidX, L.rWheel + 0.024 * S, L.wheelAxleZ);
      animGroup.add(strap);

      const wx = sx * (L.skidX + L.skidW * 0.5 + L.wheelThick * 0.5 + 0.026 * S);
      const wheelGrp = markNamedPart(makeGroup(`siege_wheel_${tag}`));
      wheelGrp.position.set(wx, L.rWheel, L.wheelAxleZ);
      animGroup.add(wheelGrp);

      wheelGrp.add(makeMesh(`wheel_iron_tire_${tag}`, tireGeo, matIron));
      wheelGrp.add(makeMesh(`wheel_wood_rim_${tag}`, rimWoodGeo, matWood));
      wheelGrp.add(makeMesh(`wheel_hub_${tag}`, hubGeo, matIron));

      for (let sp = 0; sp < 3; sp++) {
        const spoke = makeMesh(`wheel_spoke_${tag}_${sp + 1}`, spokeGeo, matWoodDark);
        spoke.rotation.x = (sp * Math.PI) / 3;
        wheelGrp.add(spoke);
      }

      const cap = makeMesh(`wheel_hubcap_${tag}`, rivetGeo, matBrass);
      cap.position.set(sx * (L.wheelThick * 0.5 + 0.022 * S), 0, 0);
      cap.scale.set(1.2, 1.5, 1.5);
      wheelGrp.add(cap);
    }
    pedGeo.dispose();
    uStrapGeo.dispose();
    tireGeo.dispose();
    rimWoodGeo.dispose();
    spokeGeo.dispose();
    hubGeo.dispose();
  }

  // 5. Asymmetric Hanging Guard Lantern (Night Mode & Silhouette Focal Accent)
  const hookMountWorld = toShieldWorld(L.W * 0.5 - 0.02 * S, L.shieldH - 0.14 * S, 0);
  const hookTipWorld = [hookMountWorld[0] + 0.17 * S, hookMountWorld[1] + 0.06 * S, hookMountWorld[2] + 0.04 * S];
  const hookCurve = [
    [hookMountWorld[0] - 0.02 * S, hookMountWorld[1] - 0.04 * S, hookMountWorld[2]],
    [hookMountWorld[0] + 0.06 * S, hookMountWorld[1] + 0.05 * S, hookMountWorld[2] + 0.02 * S],
    [hookTipWorld[0], hookTipWorld[1] + 0.02 * S, hookTipWorld[2]],
    [hookTipWorld[0], hookTipWorld[1] - 0.03 * S, hookTipWorld[2]]
  ];
  const hookGeo = makeTaperedTube(hookCurve, [0.016 * S, 0.013 * S, 0.011 * S, 0.010 * S], 12, 8);
  animGroup.add(makeMesh('lantern_iron_hook', hookGeo, matIron));
  hookGeo.dispose();

  const lanternGrp = markNamedPart(makeGroup('guard_storm_lantern'));
  lanternGrp.position.set(hookTipWorld[0], hookTipWorld[1] - 0.045 * S, hookTipWorld[2]);
  animGroup.add(lanternGrp);

  const lRing = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 12), matBrass);
  lanternGrp.add(lRing);

  const lCapGeo = makeLatheProfile([
    [0, 0.05 * S], [0.025 * S, 0.04 * S], [0.088 * S, 0.005 * S], [0.092 * S, -0.01 * S], [0, -0.01 * S]
  ], 10);
  const lCap = makeMesh('lantern_cap', lCapGeo, matIron);
  lCap.position.set(0, -0.05 * S, 0);
  lanternGrp.add(lCap);
  lCapGeo.dispose();

  const lGlassGeo = new THREE.CylinderGeometry(0.064 * S, 0.054 * S, 0.145 * S, 10);
  const lGlass = makeMesh('lantern_glass', lGlassGeo, matGlass, false);
  lGlass.position.set(0, -0.13 * S, 0);
  lanternGrp.add(lGlass);
  lGlassGeo.dispose();

  const lFlameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const lFlame = makeMesh('lantern_flame_core', lFlameGeo, matFlame, false);
  lFlame.position.set(0, -0.135 * S, 0);
  lFlame.scale.set(0.85, 1.35, 0.85);
  lanternGrp.add(lFlame);
  lFlameGeo.dispose();

  const lBaseGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.078 * S, 0.028 * S], [0.060 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);
  const lBase = makeMesh('lantern_base_cup', lBaseGeo, matIron);
  lBase.position.set(0, -0.235 * S, 0);
  lanternGrp.add(lBase);
  lBaseGeo.dispose();

  const lBarGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.16 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const bar = makeMesh(`lantern_cage_bar_${i + 1}`, lBarGeo, matBrass);
    bar.position.set(Math.cos(ang) * 0.068 * S, -0.13 * S, Math.sin(ang) * 0.068 * S);
    lanternGrp.add(bar);
  }
  lBarGeo.dispose();

  // 6. Optional Battle Gear (Structure Knob 2: hasBattleGear — Top Spikes, Embedded Bolts & Rear Quiver)
  if (L.hasBattleGear) {
    const spikeCount = 5;
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.024 * S, 0.135 * S, 4)));
    for (let i = 0; i < spikeCount; i++) {
      const frac = -0.40 + (i / (spikeCount - 1)) * 0.80;
      const sp = makeMesh(`crown_iron_spike_${i + 1}`, spikeGeo, matIron);
      sp.position.set(frac * L.W, L.shieldH + 0.125 * S, 0.008 * S);
      shieldGroup.add(sp);
    }
    spikeGeo.dispose();

    // Two enemy crossbow bolts embedded asymmetrically into the front right timber planks
    const boltShaftGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.34 * S, 6);
    boltShaftGeo.rotateX(Math.PI * 0.5);
    const fletchGeo = makeRoundedBox(0.004 * S, 0.036 * S, 0.075 * S, 0.001 * S, 1, 2.2);
    const boltConfigs = [
      { id: 1, x: -L.W * 0.34, y: 1.18 * S, rx: -0.18, ry: 0.16 },
      { id: 2, x: -L.W * 0.28, y: 0.72 * S, rx: -0.10, ry: -0.14 }
    ];
    for (const bc of boltConfigs) {
      const boltGrp = makeGroup(`embedded_bolt_${bc.id}`);
      boltGrp.position.set(bc.x, bc.y, L.plankD * 0.5 + 0.13 * S);
      boltGrp.rotation.set(bc.rx, bc.ry, 0);
      shieldGroup.add(boltGrp);

      boltGrp.add(makeMesh(`bolt_shaft_${bc.id}`, boltShaftGeo, matWood));
      for (let f = 0; f < 3; f++) {
        const fl = makeMesh(`bolt_fletch_${bc.id}_${f + 1}`, fletchGeo, matCloth);
        fl.position.set(0, 0, 0.12 * S);
        fl.rotation.z = (f * Math.PI * 2) / 3;
        boltGrp.add(fl);
      }
    }
    boltShaftGeo.dispose();
    fletchGeo.dispose();

    // Rear defender leather quiver mounted on rear-right cross-batten
    const quiverGrp = markNamedPart(makeGroup('rear_defender_quiver'));
    quiverGrp.position.set(-L.skidX * 0.55, L.battenLowY + 0.20 * S, -L.plankD * 0.5 - 0.095 * S);
    quiverGrp.rotation.set(0.06, 0, 0.18);
    shieldGroup.add(quiverGrp);

    const qBodyGeo = makeLatheProfile([
      [0, -0.22 * S], [0.048 * S, -0.22 * S], [0.062 * S, -0.05 * S], [0.072 * S, 0.22 * S], [0.056 * S, 0.22 * S], [0.048 * S, -0.18 * S], [0, -0.18 * S]
    ], 12);
    quiverGrp.add(makeMesh('quiver_leather_body', qBodyGeo, matLeather));
    qBodyGeo.dispose();

    const qBandGeo = new THREE.TorusGeometry(0.068 * S, 0.010 * S, 6, 14);
    qBandGeo.rotateX(Math.PI * 0.5);
    const qBand = makeMesh('quiver_brass_rim', qBandGeo, matBrass);
    qBand.position.set(0, 0.18 * S, 0);
    quiverGrp.add(qBand);
    qBandGeo.dispose();

    const qArrowGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.26 * S, 6);
    for (const [ai, ax, az] of [[1, -0.022, 0.01], [2, 0.022, 0.012], [3, 0.0, -0.022]]) {
      const qa = makeMesh(`quiver_arrow_${ai}`, qArrowGeo, matWood);
      qa.position.set(ax * S, 0.24 * S, az * S);
      quiverGrp.add(qa);
    }
    qArrowGeo.dispose();
  }
  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  const slitCenterWorld = toShieldWorld(0, L.slitBotY + L.slitH * 0.5, 0);
  const crownTopWorld = toShieldWorld(0, L.shieldH + 0.075 * S, 0);
  addSocket('interior_socket', animGroup, [0, L.skidH + 0.04 * S, L.skidRearZ + 0.18 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, crownTopWorld, [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, slitCenterWorld, [0, 0, 0], {
    accepts: ['weapon_ranged', 'vfx_muzzle']
  });

  const shieldCenterWorld = toShieldWorld(0, L.shieldH * 0.5, 0);
  addCollider({
    name: 'col_mantlet_shield',
    type: 'box',
    parentNode: animGroup,
    center: shieldCenterWorld,
    rot: [-L.tiltRad, 0, 0],
    halfExtents: [L.W * 0.52, L.shieldH * 0.52, L.plankD * 0.85],
    layer: 'prop'
  });
  addCollider({
    name: 'col_mantlet_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.rWheel * 0.55, skidMidZ],
    halfExtents: [L.skidX + (L.hasSiegeWheels ? L.wheelThick + 0.08 * S : L.skidW * 0.6), L.rWheel * 0.55, skidLen * 0.52],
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