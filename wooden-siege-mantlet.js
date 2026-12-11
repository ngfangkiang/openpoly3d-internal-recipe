// Asset: wooden_siege_mantlet | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Portable wheeled medieval siege cover with twin hinged embrasure shutters, sloped roof eave, and rear archer station.
export const meta = {
  id: 'wooden_siege_mantlet',
  name: 'Wooden Siege Mantlet',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cover_barrier', 'openable_shutter', 'customizable_colorway'],
  sceneTags: ['medieval', 'siege', 'mantlet', 'barricade', 'wood', 'fortification', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Rear sheltered ammo shelf behind the firing port for quivers, potions, or supplies',
    top_stack: 'Top timber ridge of the sloped arrow-deflector roof for pennants or warning braziers',
    slot_1: 'Rear crossbeam side hook for hanging a shield, torch, or repair mallet'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'iron_fortress', 'ash_raider']
    },
    mantletWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.62,
      min: 1.35,
      max: 1.95,
      step: 0.05
    },
    hasIronPlating: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSiegeGear: {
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
      label: 'Royal Siege Mantlet',
      values: { colorway: 'royal_oak', mantletWidth: 1.62, hasIronPlating: true, hasSiegeGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Field Mantlet',
      values: { colorway: 'ash_raider', mantletWidth: 1.35, hasIronPlating: false, hasSiegeGear: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Fortress Mantlet',
      values: { colorway: 'iron_fortress', mantletWidth: 1.95, hasIronPlating: true, hasSiegeGear: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Watch Mantlet',
      values: { colorway: 'iron_fortress', mantletWidth: 1.65, hasIronPlating: true, hasSiegeGear: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Raider Open-Port Mantlet',
      values: { colorway: 'ash_raider', mantletWidth: 1.80, hasIronPlating: false, hasSiegeGear: true, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_battering_ram',
    'medieval_cheval_de_frise',
    'siege_arrow_quiver_rack',
    'iron_camp_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'iron_fortress', 'ash_raider'], 'royal_oak');
  const mantletWidth = clamp(options.mantletWidth, 1.35, 1.95, 1.62);
  const hasIronPlating = options.hasIronPlating !== undefined ? Boolean(options.hasIronPlating) : true;
  const hasSiegeGear = options.hasSiegeGear !== undefined ? Boolean(options.hasSiegeGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, mantletWidth, hasIronPlating, hasSiegeGear, openAmount, nightMode, scale: scaleVal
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
    royal_oak: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      iron: '#3E4652',
      brass: '#D4A24C',
      leather: '#5A3A22',
      cloth: '#C93B4B',
      crestBg: '#2F4878',
      glow: '#FF9E2C'
    },
    iron_fortress: {
      wood: '#7A5638',
      darkWood: '#4E3624',
      iron: '#333A44',
      brass: '#B8C4D0',
      leather: '#463122',
      cloth: '#2F6FD6',
      crestBg: '#3A414A',
      glow: '#00E5FF'
    },
    ash_raider: {
      wood: '#88684B',
      darkWood: '#594230',
      iron: '#453F3A',
      brass: '#C99549',
      leather: '#664026',
      cloth: '#3B8C5A',
      crestBg: '#5C2C24',
      glow: '#FF7B29'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;

  const S = scaleVal;
  const shieldW = mantletWidth * S;
  const shieldBotY = 0.14 * S;
  const shieldTopY = 1.94 * S;
  const shieldH = shieldTopY - shieldBotY;
  const plankD = 0.088 * S;
  const shieldZ = 0.24 * S;
  const shieldFrontZ = shieldZ + plankD * 0.5;
  const shieldBackZ = shieldZ - plankD * 0.5;
  const portW = 0.44 * S;
  const portH = 0.34 * S;
  const portCenterY = 1.24 * S;
  const portBotY = portCenterY - portH * 0.5;
  const portTopY = portCenterY + portH * 0.5;
  const rWheel = 0.27 * S;
  const wheelThick = 0.095 * S;
  const axleZ = 0.08 * S;
  const wheelX = shieldW * 0.5 + wheelThick * 0.5 + 0.055 * S;
  const rearSkidZ = -0.82 * S;
  const skidX = shieldW * 0.36;
  const padH = 0.045 * S;
  const shelfY = 0.68 * S;
  const handleY = 1.02 * S;
  const roofH = 0.075 * S;
  const roofD = 0.56 * S;
  const roofPitchRad = 0.30;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const L = strictLayout({
    S, shieldW, shieldBotY, shieldTopY, shieldH, plankD,
    shieldZ, shieldFrontZ, shieldBackZ,
    portW, portH, portCenterY, portBotY, portTopY,
    rWheel, wheelThick, axleZ, wheelX,
    rearSkidZ, skidX, padH, shelfY, handleY,
    roofH, roofD, roofPitchRad, smooth
  });

  const matWood = makeMat('mat_mantlet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_mantlet_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_mantlet_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matWheelIron = makeMat('mat_mantlet_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84,
    aoAxis: 'radial_y'
  });
  const matWheelWood = makeMat('mat_mantlet_wheel_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02,
    aoAxis: 'radial_y', microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_mantlet_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_mantlet_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matCloth = makeMat('mat_mantlet_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLanternGlow = makeMat('mat_mantlet_lantern_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    if (matByName.mat_mantlet_wood) matByName.mat_mantlet_wood.color.set(p.wood);
    if (matByName.mat_mantlet_dark_wood) matByName.mat_mantlet_dark_wood.color.set(p.darkWood);
    if (matByName.mat_mantlet_wheel_wood) matByName.mat_mantlet_wheel_wood.color.set(p.darkWood);
    if (matByName.mat_mantlet_iron) matByName.mat_mantlet_iron.color.set(p.iron);
    if (matByName.mat_mantlet_wheel_iron) matByName.mat_mantlet_wheel_iron.color.set(p.iron);
    if (matByName.mat_mantlet_brass) matByName.mat_mantlet_brass.color.set(p.brass);
    if (matByName.mat_mantlet_leather) matByName.mat_mantlet_leather.color.set(p.leather);
    if (matByName.mat_mantlet_cloth) matByName.mat_mantlet_cloth.color.set(p.cloth);
    if (matByName.mat_mantlet_lantern_glow) {
      matByName.mat_mantlet_lantern_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_mantlet_lantern_glow, p.glow, 0.18);
      setNightEmissive(matByName.mat_mantlet_lantern_glow, p.glow, 1.45);
    }
  });

  // 1. Primary Shield Wall: vertical hand-hewn oak planks framing a true hollow embrasure port
  const lowerH = L.portBotY - L.shieldBotY;
  const upperH = L.shieldTopY - L.portTopY;
  const plankCount = 7;
  const plankW = L.shieldW / plankCount;
  const lowerPlankGeo = makeRoundedBox(plankW - 0.008 * S, lowerH, L.plankD, 0.014 * S, 2, L.smooth);
  const upperPlankGeo = makeRoundedBox(plankW - 0.008 * S, upperH, L.plankD, 0.014 * S, 2, L.smooth);

  for (let i = 0; i < plankCount; i++) {
    const px = -L.shieldW * 0.5 + (i + 0.5) * plankW;
    const zJitter = (rand() - 0.5) * 0.006 * S;
    const tiltZ = (rand() - 0.5) * 0.018;
    const useDark = i % 3 === 1;

    const loPlank = makeMesh(`shield_plank_lower_${i + 1}`, lowerPlankGeo, useDark ? matDarkWood : matWood);
    loPlank.position.set(px, L.shieldBotY + lowerH * 0.5, L.shieldZ + zJitter);
    loPlank.rotation.z = tiltZ;
    animGroup.add(loPlank);

    const hiPlank = makeMesh(`shield_plank_upper_${i + 1}`, upperPlankGeo, useDark ? matDarkWood : matWood);
    hiPlank.position.set(px, L.portTopY + upperH * 0.5, L.shieldZ - zJitter);
    hiPlank.rotation.z = -tiltZ * 0.7;
    animGroup.add(hiPlank);
  }
  lowerPlankGeo.dispose();
  upperPlankGeo.dispose();

  const pierW = (L.shieldW - L.portW) * 0.5;
  const pierSubCount = 2;
  const pierPlankW = pierW / pierSubCount;
  const pierPlankGeo = makeRoundedBox(pierPlankW - 0.007 * S, L.portH + 0.014 * S, L.plankD, 0.013 * S, 2, L.smooth);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (let j = 0; j < pierSubCount; j++) {
      const px = sx * (L.portW * 0.5 + (j + 0.5) * pierPlankW);
      const pier = makeMesh(`shield_pier_${tag}_${j + 1}`, pierPlankGeo, j === 0 ? matDarkWood : matWood);
      pier.position.set(px, L.portCenterY, L.shieldZ);
      animGroup.add(pier);
    }
  }
  pierPlankGeo.dispose();

  // Horizontal front/rear timber battens stepped proud of planks
  const battenH = 0.105 * S;
  const battenD = 0.048 * S;
  const battenGeo = makeRoundedBox(L.shieldW + 0.03 * S, battenH, battenD, 0.012 * S, 2, L.smooth);
  const battenYs = [L.shieldBotY + 0.14 * S, L.portBotY - 0.085 * S, L.portTopY + 0.085 * S, L.shieldTopY - 0.11 * S];
  for (let bi = 0; bi < battenYs.length; bi++) {
    const by = battenYs[bi];
    const bFront = makeMesh(`shield_batten_front_${bi + 1}`, battenGeo, matDarkWood);
    bFront.position.set(0, by, L.shieldFrontZ + battenD * 0.42);
    animGroup.add(bFront);

    const bRear = makeMesh(`shield_batten_rear_${bi + 1}`, battenGeo, matDarkWood);
    bRear.position.set(0, by, L.shieldBackZ - battenD * 0.42);
    animGroup.add(bRear);
  }
  battenGeo.dispose();

  // Vertical outer timber stiles
  const stileW = 0.095 * S;
  const stileGeo = makeRoundedBox(stileW, L.shieldH + 0.04 * S, L.plankD + 0.048 * S, 0.014 * S, 2, L.smooth);
  for (const sx of [-1, 1]) {
    const stile = markNamedPart(makeMesh(`shield_stile_${sx > 0 ? 'l' : 'r'}`, stileGeo, matDarkWood));
    stile.position.set(sx * (L.shieldW * 0.5 + stileW * 0.28), L.shieldBotY + L.shieldH * 0.5, L.shieldZ);
    animGroup.add(stile);
  }
  stileGeo.dispose();

  // 2. Sloped Arrow-Deflector Eave Roof & Carved Corbel Brackets
  const roofPivotY = L.shieldTopY + 0.03 * S;
  const roofGeo = makeRoundedBox(L.shieldW + 0.22 * S, L.roofH, L.roofD, 0.016 * S, 2, L.smooth);
  const roofMesh = markNamedPart(makeMesh('mantlet_eave_roof', roofGeo, matWood));
  roofMesh.position.set(0, roofPivotY, L.shieldZ + 0.03 * S);
  roofMesh.rotation.x = L.roofPitchRad;
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ridgeBeamGeo = makeRoundedBox(L.shieldW + 0.26 * S, 0.055 * S, 0.075 * S, 0.012 * S, 2, L.smooth);
  const ridgeBeam = makeMesh('mantlet_roof_ridge', ridgeBeamGeo, matDarkWood);
  ridgeBeam.position.set(0, roofPivotY + 0.088 * S, L.shieldZ - L.roofD * 0.36);
  animGroup.add(ridgeBeam);
  ridgeBeamGeo.dispose();

  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.04 * S, 0], [0.22 * S, 0], [0.22 * S, -0.04 * S], [0.04 * S, -0.20 * S], [-0.04 * S, -0.20 * S]],
    0.056 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  for (const [ci, cx] of [[-L.shieldW * 0.36, 'r'], [0, 'c'], [L.shieldW * 0.36, 'l']].entries()) {
    const corbel = makeMesh(`mantlet_roof_corbel_${cx[1]}`, corbelGeo, matDarkWood);
    corbel.position.set(cx[0], L.shieldTopY - 0.01 * S, L.shieldFrontZ - 0.01 * S);
    animGroup.add(corbel);
    void ci;
  }
  corbelGeo.dispose();

  // 3. Forged Iron Embrasure Frame & Articulated Twin Loophole Shutters
  const frameThick = 0.042 * S;
  const frameDepth = L.plankD + 0.032 * S;
  const frameHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portW + frameThick * 2, frameThick, frameDepth, 0.008 * S, 1, 3.0));
  const frameVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameThick, L.portH + 0.012 * S, frameDepth, 0.008 * S, 1, 3.0));
  for (const sy of [-1, 1]) {
    const bar = makeMesh(`embrasure_frame_${sy > 0 ? 'top' : 'bot'}`, frameHorizGeo, matIron);
    bar.position.set(0, L.portCenterY + sy * (L.portH * 0.5 + frameThick * 0.42), L.shieldZ);
    animGroup.add(bar);
  }
  for (const sx of [-1, 1]) {
    const jamb = makeMesh(`embrasure_frame_${sx > 0 ? 'l' : 'r'}`, frameVertGeo, matIron);
    jamb.position.set(sx * (L.portW * 0.5 + frameThick * 0.42), L.portCenterY, L.shieldZ);
    animGroup.add(jamb);
  }
  frameHorizGeo.dispose();
  frameVertGeo.dispose();

  const leafW = L.portW * 0.5 - 0.006 * S;
  const leafH = L.portH - 0.008 * S;
  const leafD = 0.036 * S;
  const shutterLeafGeo = makeRoundedBox(leafW, leafH, leafD, 0.008 * S, 2, L.smooth);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.86, 0.034 * S, 0.014 * S, 0.004 * S, 1, 3.0));
  const knuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.052 * S, 8);
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.026 * S, 0.005 * S, 1, 3.0));

  for (const sx of [1, -1]) {
    const side = sx > 0 ? 'l' : 'r';
    const hingeX = sx * (L.portW * 0.5 + 0.006 * S);
    const hingeZ = L.shieldFrontZ + 0.018 * S;
    const pivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, L.portCenterY, hingeZ], {
      role: 'shutter_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sx > 0 ? { y: [0, 115] } : { y: [-115, 0] },
      defaultOpenRatio: openAmount
    }));
    const openOffset = makeOffsetGroup(pivot, `door_${side}_open_offset`, {
      rot: [0, sx * openAmount * 1.65, 0]
    });

    const leaf = makeMesh(`shutter_leaf_${side}`, shutterLeafGeo, matWood);
    leaf.position.set(-sx * (leafW * 0.5 + 0.004 * S), 0, leafD * 0.5);
    openOffset.add(leaf);

    for (const sy of [-1, 1]) {
      const strap = makeMesh(`shutter_strap_${side}_${sy > 0 ? 't' : 'b'}`, strapGeo, matIron);
      strap.position.set(-sx * (leafW * 0.48), sy * leafH * 0.28, leafD + 0.004 * S);
      openOffset.add(strap);

      const knuckle = makeMesh(`shutter_knuckle_${side}_${sy > 0 ? 't' : 'b'}`, knuckleGeo, matBrass);
      knuckle.position.set(0, sy * leafH * 0.28, 0.004 * S);
      openOffset.add(knuckle);
    }

    const latch = makeMesh(`shutter_latch_${side}`, latchGeo, matBrass);
    latch.position.set(-sx * (leafW - 0.024 * S), 0, leafD + 0.012 * S);
    openOffset.add(latch);
  }
  shutterLeafGeo.dispose();
  strapGeo.dispose();
  knuckleGeo.dispose();
  latchGeo.dispose();

  // 4. Heraldic Escutcheon Plaque & Front Crest Decal (unobstructed lower-front center)
  const plaqueW = 0.44 * S;
  const plaqueH = 0.46 * S;
  const plaqueD = 0.032 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.012 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('mantlet_crest_plaque', plaqueGeo, matDarkWood));
  plaqueMesh.position.set(0, 0.62 * S, L.shieldFrontZ + 0.028 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_mantlet_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.crestBg,
      primaryColor: pal.brass,
      accentColor: pal.cloth
    });
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.16 });
  mountSurfaceDecal('mantlet_heraldry_decal', plaqueMesh, matCrestDecal, [plaqueW * 0.84, plaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear A-Frame Push Chassis, Ground Skids, Axle & Ammo Shelf
  const skidLen = L.shieldZ - L.rearSkidZ + 0.08 * S;
  const skidGeo = makeRoundedBox(0.11 * S, 0.10 * S, skidLen, 0.014 * S, 2, L.smooth);
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.padH, 0.24 * S, 0.010 * S, 1, 3.0));
  const rearPostGeo = makeRoundedBox(0.085 * S, 0.66 * S, 0.085 * S, 0.012 * S, 2, L.smooth);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * L.skidX;

    const skid = markNamedPart(makeMesh(`chassis_skid_${tag}`, skidGeo, matDarkWood));
    skid.position.set(bx, L.padH + 0.048 * S, (L.shieldZ + L.rearSkidZ) * 0.5);
    animGroup.add(skid);

    const pad = makeMesh(`chassis_foot_pad_${tag}`, footPadGeo, matIron);
    pad.position.set(bx, L.padH * 0.5, L.rearSkidZ + 0.08 * S);
    animGroup.add(pad);

    const post = makeMesh(`chassis_rear_post_${tag}`, rearPostGeo, matDarkWood);
    post.position.set(bx, L.padH + 0.36 * S, L.rearSkidZ + 0.26 * S);
    animGroup.add(post);

    // Diagonal A-frame bracing strut from rear skid to upper shield crossbeam
    makeStrutBetween(
      `chassis_brace_${tag}`,
      [bx, L.padH + 0.07 * S, L.rearSkidZ + 0.10 * S],
      [bx, L.portTopY + 0.10 * S, L.shieldBackZ - 0.02 * S],
      [0.044 * S, 0.040 * S],
      matWood,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );

    // Lower front vertical tie connecting skid up into lower shield
    makeStrutBetween(
      `chassis_front_strut_${tag}`,
      [bx, L.padH + 0.06 * S, L.axleZ],
      [bx, L.shieldBotY + 0.20 * S, L.shieldBackZ - 0.01 * S],
      [0.042 * S, 0.042 * S],
      matDarkWood,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );

    // Curved rear push handle with leather grip wrap
    const handlePts = [
      [bx, L.handleY - 0.14 * S, L.rearSkidZ + 0.28 * S],
      [bx, L.handleY - 0.02 * S, L.rearSkidZ + 0.06 * S],
      [bx, L.handleY, L.rearSkidZ - 0.22 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.028 * S, 0.025 * S, 0.022 * S], 10, 8);
    const handle = makeMesh(`push_handle_${tag}`, handleGeo, matWood);
    animGroup.add(handle);
    handleGeo.dispose();

    const gripGeo = makeRoundedBox(0.056 * S, 0.056 * S, 0.18 * S, 0.018 * S, 2, 2.2);
    const grip = makeMesh(`push_grip_${tag}`, gripGeo, matLeather);
    grip.position.set(bx, L.handleY, L.rearSkidZ - 0.13 * S);
    animGroup.add(grip);
    gripGeo.dispose();
  }
  skidGeo.dispose();
  footPadGeo.dispose();
  rearPostGeo.dispose();

  // Rear tie-beam & archer ammo shelf
  const rearTieGeo = makeRoundedBox(L.skidX * 2 + 0.16 * S, 0.08 * S, 0.09 * S, 0.012 * S, 2, L.smooth);
  const rearTie = makeMesh('chassis_rear_tie', rearTieGeo, matDarkWood);
  rearTie.position.set(0, L.padH + 0.06 * S, L.rearSkidZ + 0.14 * S);
  animGroup.add(rearTie);
  rearTieGeo.dispose();

  const shelfW = L.skidX * 2 - 0.08 * S;
  const shelfGeo = makeRoundedBox(shelfW, 0.048 * S, 0.30 * S, 0.010 * S, 2, L.smooth);
  const shelfMesh = markNamedPart(makeMesh('rear_ammo_shelf', shelfGeo, matWood));
  shelfMesh.position.set(0, L.shelfY, L.rearSkidZ + 0.34 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  // 6. Heavy Axle Beam & Rolling Iron-Banded Wooden Siege Wheels
  const axleLen = L.wheelX * 2 + L.wheelThick + 0.08 * S;
  const axleGeo = new THREE.CylinderGeometry(0.044 * S, 0.044 * S, axleLen, 10);
  const axleMesh = markNamedPart(makeMesh('siege_axle_beam', axleGeo, matDarkWood));
  axleMesh.rotation.z = Math.PI * 0.5;
  axleMesh.position.set(0, L.rWheel, L.axleZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const wheelHubGeo = makeLatheProfile([
    [0, -L.wheelThick * 0.72],
    [0.068 * S, -L.wheelThick * 0.72],
    [0.082 * S, -L.wheelThick * 0.35],
    [0.082 * S, L.wheelThick * 0.35],
    [0.068 * S, L.wheelThick * 0.72],
    [0, L.wheelThick * 0.72]
  ], 14);
  const tireBandGeo = new THREE.TorusGeometry(L.rWheel - 0.018 * S, 0.022 * S, 8, 22);
  const felloeGeo = new THREE.TorusGeometry(L.rWheel - 0.050 * S, 0.032 * S, 8, 22);
  const spokeGeo = makeRoundedBox(0.038 * S, (L.rWheel - 0.065 * S) * 2, 0.034 * S, 0.008 * S, 1, 2.4);
  const capGeo = new THREE.CylinderGeometry(0.032 * S, 0.038 * S, 0.034 * S, 8);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, animGroup, [sx * L.wheelX, L.rWheel, L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const hub = makeMesh(`wheel_hub_${side}`, wheelHubGeo, matWheelWood);
    hub.rotation.z = Math.PI * 0.5;
    wPivot.add(hub);

    const tire = makeMesh(`wheel_tire_${side}`, tireBandGeo, matWheelIron);
    tire.rotation.y = Math.PI * 0.5;
    wPivot.add(tire);

    const felloe = makeMesh(`wheel_felloe_${side}`, felloeGeo, matWheelWood);
    felloe.rotation.y = Math.PI * 0.5;
    wPivot.add(felloe);

    for (let si = 0; si < 3; si++) {
      const spoke = makeMesh(`wheel_spoke_${side}_${si + 1}`, spokeGeo, matWheelWood);
      spoke.rotation.x = (si * Math.PI) / 3;
      wPivot.add(spoke);
    }

    const cap = makeMesh(`wheel_cap_${side}`, capGeo, matBrass);
    cap.rotation.z = Math.PI * 0.5;
    cap.position.set(sx * (L.wheelThick * 0.78), 0, 0);
    wPivot.add(cap);
  }
  wheelHubGeo.dispose();
  tireBandGeo.dispose();
  felloeGeo.dispose();
  spokeGeo.dispose();
  capGeo.dispose();

  // 7. Optional Heavy Iron Plating & Lower Ram Spikes (Structure Knob #1)
  if (hasIronPlating) {
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW - 0.06 * S, 0.064 * S, 0.018 * S, 0.005 * S, 1, 3.0));
    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const [pi, py] of [L.shieldBotY + 0.14 * S, L.portTopY + 0.085 * S, L.shieldTopY - 0.11 * S].entries()) {
      const plate = markNamedPart(makeMesh(`iron_band_front_${pi + 1}`, plateGeo, matIron));
      plate.position.set(0, py, L.shieldFrontZ + battenD + 0.006 * S);
      animGroup.add(plate);

      for (const rx of [-0.42, -0.21, 0, 0.21, 0.42]) {
        const rivet = makeMesh(`iron_rivet_${pi + 1}_${Math.round((rx + 0.5) * 10)}`, rivetGeo, matBrass);
        rivet.position.set(rx * L.shieldW, py, L.shieldFrontZ + battenD + 0.018 * S);
        animGroup.add(rivet);
      }
    }
    plateGeo.dispose();
    rivetGeo.dispose();

    // Lower iron ram spikes along bottom apron
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.032 * S, 0.14 * S, 4)));
    for (let si = 0; si < 5; si++) {
      const spX = -L.shieldW * 0.38 + (si / 4) * L.shieldW * 0.76;
      const spike = makeMesh(`front_ram_spike_${si + 1}`, spikeGeo, matIron);
      spike.rotation.x = Math.PI * 0.5;
      spike.position.set(spX, L.shieldBotY + 0.065 * S, L.shieldFrontZ + 0.075 * S);
      animGroup.add(spike);
    }
    spikeGeo.dispose();
  }

  // 8. Optional Siege Gear: Asymmetric Rear Lantern, Bolt Quiver & Embedded Arrows (Structure Knob #2)
  if (hasSiegeGear) {
    // Left rear iron lantern bracket + glowing lantern
    const lanternX = L.skidX + 0.02 * S;
    const lanternZ = L.shieldBackZ - 0.24 * S;
    const hookY = L.portTopY + 0.06 * S;
    makeStrutBetween(
      'lantern_bracket_arm',
      [lanternX, hookY, L.shieldBackZ - 0.02 * S],
      [lanternX, hookY + 0.04 * S, lanternZ],
      [0.016 * S, 0.014 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      'lantern_chain',
      [lanternX, hookY + 0.03 * S, lanternZ],
      [lanternX, hookY - 0.14 * S, lanternZ],
      [0.010 * S, 0.010 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    const lanternCapGeo = makeLatheProfile([
      [0, 0.07 * S],
      [0.025 * S, 0.07 * S],
      [0.088 * S, 0.02 * S],
      [0.092 * S, 0],
      [0, 0]
    ], 8);
    const lanternCap = makeMesh('siege_lantern_cap', lanternCapGeo, matIron);
    lanternCap.position.set(lanternX, hookY - 0.15 * S, lanternZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternCoreGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.018 * S, 1, 2.4);
    const lanternCore = markNamedPart(makeMesh('siege_lantern_core', lanternCoreGeo, matLanternGlow, false));
    lanternCore.position.set(lanternX, hookY - 0.22 * S, lanternZ);
    animGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    const lanternBaseGeo = makeRoundedBox(0.14 * S, 0.035 * S, 0.14 * S, 0.008 * S, 1, 2.8);
    const lanternBase = makeMesh('siege_lantern_base', lanternBaseGeo, matIron);
    lanternBase.position.set(lanternX, hookY - 0.305 * S, lanternZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    // Right rear leather bolt quiver on ammo shelf
    const qx = -L.skidX * 0.56;
    const qz = L.rearSkidZ + 0.35 * S;
    const quiverGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.082 * S, 0.22 * S],
      [0.092 * S, 0.36 * S],
      [0.074 * S, 0.36 * S],
      [0.062 * S, 0.06 * S],
      [0, 0.06 * S]
    ], 12);
    const quiver = markNamedPart(makeMesh('rear_bolt_quiver', quiverGeo, matLeather));
    quiver.position.set(qx, L.shelfY + 0.02 * S, qz);
    quiver.rotation.z = 0.14;
    animGroup.add(quiver);
    quiverGeo.dispose();

    const fletchGeo = makeRoundedBox(0.036 * S, 0.075 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    for (let bi = 0; bi < 3; bi++) {
      const ang = (bi * Math.PI * 2) / 3 + 0.4;
      const bx = qx - 0.04 * S + Math.cos(ang) * 0.032 * S;
      const bz = qz + Math.sin(ang) * 0.032 * S;
      makeStrutBetween(
        `quiver_bolt_${bi + 1}`,
        [bx, L.shelfY + 0.18 * S, bz],
        [bx - 0.03 * S, L.shelfY + 0.48 * S, bz],
        [0.008 * S, 0.008 * S],
        matWood,
        { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
      );
      const fletch = makeMesh(`quiver_fletch_${bi + 1}`, fletchGeo, matCloth);
      fletch.position.set(bx - 0.028 * S, L.shelfY + 0.45 * S, bz);
      fletch.rotation.y = ang;
      animGroup.add(fletch);
    }

    // Two embedded enemy arrows stuck into the upper-right front planks
    for (let ai = 0; ai < 2; ai++) {
      const ax = -L.shieldW * (0.28 + ai * 0.10);
      const ay = L.portTopY + (0.18 + ai * 0.12) * S;
      const tipPos = [ax, ay, L.shieldFrontZ - 0.02 * S];
      const tailPos = [ax - (0.08 + ai * 0.04) * S, ay + (0.09 + ai * 0.03) * S, L.shieldFrontZ + 0.34 * S];
      makeStrutBetween(`embedded_arrow_${ai + 1}`, tipPos, tailPos, [0.009 * S, 0.008 * S], matDarkWood, {
        embed: 0.015 * S, radialSeg: 6, parent: animGroup
      });
      const afletch = makeMesh(`embedded_fletch_${ai + 1}`, fletchGeo, matCloth);
      afletch.position.set(tailPos[0], tailPos[1], tailPos[2] - 0.03 * S);
      afletch.rotation.set(0.28, 0.3 * ai, 0.4);
      animGroup.add(afletch);
    }
    fletchGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.shelfY + 0.03 * S, L.rearSkidZ + 0.34 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, roofPivotY + 0.115 * S, L.shieldZ - L.roofD * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.skidX, L.handleY - 0.08 * S, L.rearSkidZ + 0.26 * S], [0, Math.PI, 0], {
    accepts: ['tool', 'shield', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_mantlet_body',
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