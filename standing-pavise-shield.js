// Asset: standing_pavise_shield | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Deployable medieval siege pavise with articulated embrasure shutters, folding rear kick-prop, and optional crossbow bolt kit.

export const meta = {
  id: 'standing_pavise_shield',
  name: 'Standing Pavise Shield',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tactical_cover', 'openable_embrasure', 'customizable_colorway'],
  sceneTags: ['medieval', 'dungeon', 'pavise', 'shield', 'siege', 'fortification', 'cover', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crest of pavise for mounting a signal pennant, torch, or tactical marker',
    interior_socket: 'Recessed crossbow embrasure sill for resting ranged weapons or sight VFX',
    slot_1: 'Rear-left batten hook for hanging spare quivers, pouches, or siege tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_heraldry',
      options: ['royal_heraldry', 'iron_siege', 'ranger_timber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.15,
      max: 1.75,
      step: 0.05
    },
    hasFieldKit: {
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
      label: 'Royal Siege Pavise',
      values: { colorway: 'royal_heraldry', accentColor: '', shieldHeight: 1.48, hasFieldKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Skirmish Pavise',
      values: { colorway: 'ranger_timber', accentColor: '', shieldHeight: 1.18, hasFieldKit: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Siege Mantlet',
      values: { colorway: 'iron_siege', accentColor: '', shieldHeight: 1.72, hasFieldKit: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Pavise',
      values: { colorway: 'iron_siege', accentColor: '#FF9E2C', shieldHeight: 1.52, hasFieldKit: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Parade Pavise',
      values: { colorway: 'royal_heraldry', accentColor: '#00E5FF', shieldHeight: 1.60, hasFieldKit: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_barricade_cheval',
    'medieval_weapon_rack',
    'heavy_siege_crossbow',
    'iron_camp_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_heraldry', 'iron_siege', 'ranger_timber'], 'royal_heraldry');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldHeight = clamp(options.shieldHeight, 1.15, 1.75, 1.48);
  const hasFieldKit = options.hasFieldKit !== undefined ? Boolean(options.hasFieldKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldHeight, hasFieldKit, openAmount, nightMode, scale: scaleVal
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
    royal_heraldry: {
      wood: '#8B5A32', face: '#2F5DA8', iron: '#3A414A', brass: '#D4A24C',
      leather: '#5A3A22', fletch: '#C93B4B', glow: '#FF9E2C', crestBg: '#1E3C72', crestFg: '#E6B84C'
    },
    iron_siege: {
      wood: '#5C4636', face: '#48505C', iron: '#2D333B', brass: '#B89552',
      leather: '#432D1E', fletch: '#D97236', glow: '#FF9E2C', crestBg: '#2B313B', crestFg: '#D4A24C'
    },
    ranger_timber: {
      wood: '#9C6B3F', face: '#3B7A54', iron: '#434B54', brass: '#C99A49',
      leather: '#6A4326', fletch: '#E6D8B8', glow: '#7EE081', crestBg: '#255238', crestFg: '#E2C285'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_heraldry;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = shieldHeight * S;
  const W = clamp(shieldHeight * 0.46, 0.56, 0.76, 0.68) * S;
  const D = 0.050 * S;
  const spikeH = 0.11 * S;
  const boardBotY = spikeH;
  const boardCenterY = boardBotY + H * 0.5;
  const rimThick = 0.030 * S;
  const embrasureW = W * 0.38;
  const embrasureH = 0.145 * S;
  const embrasureY = boardBotY + H * 0.76;
  const embrasureD = 0.042 * S;
  const embrasureZ = D * 0.5 + 0.018 * S;
  const embrasureFrontZ = embrasureZ + embrasureD * 0.5;
  const propHingeY = boardBotY + H * 0.62;
  const propHingeZ = -D * 0.5 - 0.032 * S;
  const propFootZ = -0.58 * S;
  const propDy = propHingeY;
  const propDz = propHingeZ - propFootZ;
  const propLen = Math.hypot(propDy, propDz);
  const propDeployAng = Math.atan2(propDz, propDy);
  const shoeH = 0.036 * S;
  const rRivet = 0.011 * S;
  const rSpike = 0.024 * S;
  const rBolt = 0.008 * S;
  const rLantern = 0.052 * S;

  const L = strictLayout({
    S, H, W, D, spikeH, boardBotY, boardCenterY, rimThick,
    embrasureW, embrasureH, embrasureY, embrasureD, embrasureZ, embrasureFrontZ,
    propHingeY, propHingeZ, propFootZ, propDy, propDz, propLen, propDeployAng, shoeH,
    rRivet, rSpike, rBolt, rLantern, hasFieldKit
  });

  const matWood = makeMat('mat_pavise_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matFace = makeMat('mat_pavise_face', 'primary_surface', {
    color: pal.face, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_pavise_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_pavise_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_pavise_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
  });
  const matFletch = makeMat('mat_pavise_fletch', 'cloth_accent', {
    color: pal.fletch, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_pavise_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_pavise_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_heraldry;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pavise_wood) matByName.mat_pavise_wood.color.set(p.wood);
    if (matByName.mat_pavise_face) matByName.mat_pavise_face.color.set(p.face);
    if (matByName.mat_pavise_iron) matByName.mat_pavise_iron.color.set(p.iron);
    if (matByName.mat_pavise_brass) matByName.mat_pavise_brass.color.set(p.brass);
    if (matByName.mat_pavise_leather) matByName.mat_pavise_leather.color.set(p.leather);
    if (matByName.mat_pavise_fletch) matByName.mat_pavise_fletch.color.set(p.fletch);
    if (matByName.mat_pavise_glow) {
      matByName.mat_pavise_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pavise_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_pavise_glow, gHex, 1.45);
    }
  });

  // 1. Primary Pavise Shield Board (tapered arched medieval silhouette)
  const hwTop = L.W * 0.48;
  const hwMid = L.W * 0.50;
  const hwBot = L.W * 0.42;
  const hh = L.H * 0.5;
  const boardPts = [
    [-hwBot, -hh],
    [hwBot, -hh],
    [hwMid, hh * 0.15],
    [hwTop, hh * 0.86],
    [hwTop * 0.55, hh],
    [-hwTop * 0.55, hh],
    [-hwTop, hh * 0.86],
    [-hwMid, hh * 0.15]
  ];
  const boardGeo = makeBeveledExtrude(boardPts, L.D, 0.012 * S, {
    axis: 'z', cornerRadius: 0.032 * S, bevelSegments: 2
  });
  const boardMesh = markNamedPart(makeMesh('pavise_board', boardGeo, matWood));
  boardMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  // Front painted linen-gesso facing panel (stepped proud of wood board)
  const faceScale = 0.87;
  const facePts = boardPts.map(([x, y]) => [x * faceScale, y * 0.91]);
  const faceGeo = makeBeveledExtrude(facePts, 0.014 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 1
  });
  const faceMesh = markNamedPart(makeMesh('pavise_front_face', faceGeo, matFace));
  faceMesh.position.set(0, L.boardCenterY, L.D * 0.5 + 0.003 * S);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  // Heraldic crest decal on unobstructed central front field
  const matHeraldryDecal = makeCanvasDecal('mat_pavise_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.crestBg,
      primaryColor: pal.crestFg,
      accentColor: pal.fletch,
      transparentBg: false
    });
    ctx2d.strokeStyle = pal.crestFg;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
  }, { width: 512, height: 512, roughness: 0.52, metalness: 0.12 });
  mountSurfaceDecal('pavise_heraldry_crest', faceMesh, matHeraldryDecal, [L.W * 0.54, L.H * 0.40], {
    face: '+z',
    offsetUV: [0, -L.H * 0.10],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Forged-Iron Rim Frame, Straps, Keel Spine & Ground Spikes
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.68, L.rimThick * 1.15, L.D + 0.022 * S, 0.008 * S, 2, 2.5));
  const topCap = markNamedPart(makeMesh('pavise_top_rim', topCapGeo, matIron));
  topCap.position.set(0, L.boardBotY + L.H + L.rimThick * 0.15, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const botShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.88, L.rimThick * 1.45, L.D + 0.026 * S, 0.009 * S, 2, 2.6));
  const botShoe = markNamedPart(makeMesh('pavise_bottom_shoe', botShoeGeo, matIron));
  botShoe.position.set(0, L.boardBotY + L.rimThick * 0.20, 0);
  animGroup.add(botShoe);
  botShoeGeo.dispose();

  // Left & Right side iron edge bindings (angled slightly to hug tapered sides)
  const sideBarLen = L.H * 0.84;
  const sideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rimThick, sideBarLen, L.D + 0.020 * S, 0.008 * S, 2, 2.5));
  const sideTilt = Math.atan2(hwTop - hwBot, L.H * 0.86);
  for (const sx of [-1, 1]) {
    const sideBar = makeMesh(`pavise_side_rim_${sx > 0 ? 'l' : 'r'}`, sideBarGeo, matIron);
    sideBar.position.set(sx * (L.W * 0.465), L.boardCenterY - 0.02 * S, 0);
    sideBar.rotation.z = -sx * sideTilt;
    animGroup.add(sideBar);
  }
  sideBarGeo.dispose();

  // Horizontal front forged-iron reinforcement straps (above & below heraldic decal)
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.90, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const strapYFracs = [0.14, 0.62];
  for (const [si, yf] of strapYFracs.entries()) {
    const strap = makeMesh(`pavise_front_strap_${si + 1}`, strapGeo, matIron);
    strap.position.set(0, L.boardBotY + L.H * yf, L.D * 0.5 + 0.014 * S);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  // Lower & Upper central dorsal keel bosses (iconic pavise spine framing the heraldry)
  const lowerKeelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.038 * S, -0.09 * S], [0.038 * S, -0.09 * S], [0.024 * S, 0.09 * S], [-0.024 * S, 0.09 * S]],
    0.026 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lowerKeel = markNamedPart(makeMesh('pavise_lower_keel', lowerKeelGeo, matBrass));
  lowerKeel.position.set(0, L.boardBotY + L.H * 0.14, L.D * 0.5 + 0.022 * S);
  animGroup.add(lowerKeel);
  lowerKeelGeo.dispose();

  const crownCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, -0.045 * S], [0.068 * S, -0.045 * S], [0.042 * S, 0.055 * S], [0, 0.085 * S], [-0.042 * S, 0.055 * S]],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const crownCrest = markNamedPart(makeMesh('pavise_crown_finial', crownCrestGeo, matBrass));
  crownCrest.position.set(0, L.boardBotY + L.H * 0.92, L.D * 0.5 + 0.018 * S);
  animGroup.add(crownCrest);
  crownCrestGeo.dispose();

  // Chunky 1.5x domed brass rivets along perimeter and straps
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rivetCoords = [
    [-L.W * 0.38, L.boardBotY + L.H * 0.14], [L.W * 0.38, L.boardBotY + L.H * 0.14],
    [-L.W * 0.18, L.boardBotY + L.H * 0.14], [L.W * 0.18, L.boardBotY + L.H * 0.14],
    [-L.W * 0.40, L.boardBotY + L.H * 0.62], [L.W * 0.40, L.boardBotY + L.H * 0.62],
    [-L.W * 0.20, L.boardBotY + L.H * 0.62], [L.W * 0.20, L.boardBotY + L.H * 0.62],
    [-L.W * 0.36, L.boardBotY + L.H * 0.88], [L.W * 0.36, L.boardBotY + L.H * 0.88]
  ];
  for (const [ri, [rx, ry]] of rivetCoords.entries()) {
    const rv = makeMesh(`pavise_rivet_${ri + 1}`, rivetGeo, matBrass);
    rv.position.set(rx, ry, L.D * 0.5 + 0.024 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Twin forged-iron ground spikes planting firmly at y = 0
  const spikeProfile = [
    [0, 0],
    [L.rSpike * 0.18, L.spikeH * 0.14],
    [L.rSpike * 0.72, L.spikeH * 0.65],
    [L.rSpike * 1.15, L.spikeH * 0.88],
    [L.rSpike * 1.15, L.spikeH + 0.025 * S],
    [0, L.spikeH + 0.025 * S]
  ];
  const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(spikeProfile, 6)));
  for (const sx of [-1, 1]) {
    const spike = markNamedPart(makeMesh(`pavise_ground_spike_${sx > 0 ? 'l' : 'r'}`, spikeGeo, matIron));
    spike.position.set(sx * L.W * 0.28, 0, 0);
    animGroup.add(spike);
  }
  spikeGeo.dispose();

  // 3. Recessed Crossbow Embrasure & Twin Articulated Armored Shutters (door_l_pivot / door_r_pivot)
  const embrasureGeo = makeRecessedPanel(L.embrasureW, L.embrasureH, L.embrasureD, 0.024 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' });
  const embrasureMesh = markNamedPart(makeMesh('pavise_embrasure_frame', embrasureGeo, matIron));
  embrasureMesh.position.set(0, L.embrasureY, L.embrasureZ);
  animGroup.add(embrasureMesh);
  embrasureGeo.dispose();

  const restBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.embrasureW - 0.042 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.5));
  const restBar = makeMesh('pavise_crossbow_sill', restBarGeo, matBrass);
  restBar.position.set(0, L.embrasureY - L.embrasureH * 0.24, L.embrasureZ + 0.004 * S);
  animGroup.add(restBar);
  restBarGeo.dispose();

  const sightGem = makeMesh('pavise_sight_bead', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0))), matGlow, false);
  sightGem.position.set(0, L.embrasureY - L.embrasureH * 0.04, L.embrasureZ + 0.006 * S);
  animGroup.add(sightGem);

  const shutterW = L.embrasureW * 0.46;
  const shutterH = L.embrasureH - 0.016 * S;
  const shutterD = 0.016 * S;
  const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(shutterW, shutterH, shutterD, 0.004 * S, 1, 2.6));
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.036 * S, 8);
  const handleKnobGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  // Left shutter (-X viewer-left, hinges on -X edge, opens outward via negative Y rotation)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.embrasureW * 0.48, L.embrasureY, L.embrasureFrontZ + 0.006 * S], {
    role: 'shutter_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });
  const shutterL = makeMesh('pavise_shutter_l', shutterGeo, matIron);
  shutterL.position.set(shutterW * 0.5, 0, shutterD * 0.5);
  doorLOffset.add(shutterL);
  const knobL = makeMesh('pavise_shutter_knob_l', handleKnobGeo, matBrass);
  knobL.position.set(shutterW * 0.80, 0, shutterD + 0.008 * S);
  doorLOffset.add(knobL);

  // Right shutter (+X viewer-right, hinges on +X edge, opens outward via positive Y rotation)
  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.embrasureW * 0.48, L.embrasureY, L.embrasureFrontZ + 0.006 * S], {
    role: 'shutter_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 115] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openAmount * 1.65, 0] });
  const shutterR = makeMesh('pavise_shutter_r', shutterGeo, matIron);
  shutterR.position.set(-shutterW * 0.5, 0, shutterD * 0.5);
  doorROffset.add(shutterR);
  const knobR = makeMesh('pavise_shutter_knob_r', handleKnobGeo, matBrass);
  knobR.position.set(-shutterW * 0.80, 0, shutterD + 0.008 * S);
  doorROffset.add(knobR);

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const barrel = makeMesh(`pavise_shutter_hinge_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, hingeBarrelGeo, matBrass);
      barrel.position.set(sx * L.embrasureW * 0.48, L.embrasureY + sy * shutterH * 0.30, L.embrasureFrontZ + 0.006 * S);
      animGroup.add(barrel);
    }
  }
  shutterGeo.dispose(); hingeBarrelGeo.dispose(); handleKnobGeo.dispose();

  // 4. Rear Structural Battens, Leather Carry Straps & Folding Kick-Prop Strut (Back-3/4 Polish)
  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.80, 0.056 * S, 0.028 * S, 0.007 * S, 1, 2.6));
  const battenYFracs = [0.22, 0.54, 0.82];
  for (const [bi, yf] of battenYFracs.entries()) {
    const batten = makeMesh(`pavise_rear_batten_${bi + 1}`, battenGeo, matWood);
    batten.position.set(0, L.boardBotY + L.H * yf, -L.D * 0.5 - 0.012 * S);
    animGroup.add(batten);
  }
  battenGeo.dispose();

  // Twin leather arm-carry grip straps on mid-upper rear face
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const strapX = sx * L.W * 0.22;
    const strapTopY = L.boardBotY + L.H * 0.54;
    const strapBotY = L.boardBotY + L.H * 0.34;
    const strapPts = [
      [strapX, strapTopY, -L.D * 0.5 - 0.018 * S],
      [strapX, (strapTopY + strapBotY) * 0.5, -L.D * 0.5 - 0.078 * S],
      [strapX, strapBotY, -L.D * 0.5 - 0.018 * S]
    ];
    const carryStrapGeo = makeTaperedTube(strapPts, 0.015 * S, 10, 6, {
      profile: 'strap', aspect: 0.42, normalHint: [0, 0, -1]
    });
    const carryStrap = makeMesh(`pavise_carry_strap_${sx > 0 ? 'l' : 'r'}`, carryStrapGeo, matLeather);
    animGroup.add(carryStrap);
    carryStrapGeo.dispose();

    const buckle = makeMesh(`pavise_strap_buckle_${sx > 0 ? 'l' : 'r'}`, buckleGeo, matBrass);
    buckle.position.set(strapX, strapTopY, -L.D * 0.5 - 0.028 * S);
    animGroup.add(buckle);
  }
  buckleGeo.dispose();

  // Rear forged-iron hinge clevis & articulated folding kick-prop strut
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.095 * S, 0.056 * S, 0.008 * S, 1, 2.6));
  const clevis = markNamedPart(makeMesh('pavise_prop_clevis', clevisGeo, matIron));
  clevis.position.set(0, L.propHingeY, -L.D * 0.5 - 0.020 * S);
  animGroup.add(clevis);
  clevisGeo.dispose();

  const propStrutPivot = markNamedPart(mountPivotAtLocal('prop_strut_pivot', animGroup, [0, L.propHingeY, L.propHingeZ], {
    role: 'prop_kickstand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 12] }
  }));
  const propStrutOffset = makeOffsetGroup(propStrutPivot, 'prop_strut_offset', { rot: [L.propDeployAng, 0, 0] });

  const poleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.propLen - L.shoeH * 0.5, 0.048 * S, 0.010 * S, 2, 2.5));
  const poleMesh = markNamedPart(makeMesh('pavise_prop_pole', poleGeo, matWood));
  poleMesh.position.set(0, -(L.propLen - L.shoeH * 0.5) * 0.5, 0);
  propStrutOffset.add(poleMesh);
  poleGeo.dispose();

  const poleCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.052 * S, 0.058 * S, 0.008 * S, 1, 2.6));
  const poleCollarTop = makeMesh('pavise_prop_collar_top', poleCollarGeo, matIron);
  poleCollarTop.position.set(0, -0.045 * S, 0);
  propStrutOffset.add(poleCollarTop);
  const poleCollarMid = makeMesh('pavise_prop_collar_mid', poleCollarGeo, matIron);
  poleCollarMid.position.set(0, -L.propLen * 0.56, 0);
  propStrutOffset.add(poleCollarMid);
  poleCollarGeo.dispose();

  // Ground-flat iron foot shoe at bottom of prop strut (bottom face at exact y = 0)
  const propFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, L.shoeH, 0.115 * S, 0.008 * S, 1, 2.6));
  const propFoot = markNamedPart(makeMesh('pavise_prop_foot', propFootGeo, matIron));
  propFoot.position.set(0, -L.propLen + L.shoeH * 0.5 * Math.cos(L.propDeployAng), L.shoeH * 0.5 * Math.sin(L.propDeployAng));
  propFoot.rotation.x = -L.propDeployAng;
  propStrutOffset.add(propFoot);
  propFootGeo.dispose();

  // Forged-iron folding stay bar bridging lower rear batten to deployed prop strut
  const stayAttachY = L.propHingeY - L.propDy * 0.56;
  const stayAttachZ = L.propHingeZ - L.propDz * 0.56;
  makeStrutBetween(
    'pavise_prop_stay',
    [0, L.boardBotY + L.H * 0.22, -L.D * 0.5 - 0.022 * S],
    [0, stayAttachY, stayAttachZ],
    0.011 * S,
    matIron,
    { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
  );

  // 5. Optional Rear Field Kit: Crossbow Bolt Quiver + 3 Bolts + Hanging Siege Lantern (Asymmetry & Night Glow)
  if (L.hasFieldKit) {
    const qX = -L.W * 0.26;
    const qY = L.boardBotY + L.H * 0.36;
    const qZ = -L.D * 0.5 - 0.072 * S;
    const qH = 0.32 * S;
    const qProfile = [
      [0, 0],
      [0.044 * S, 0.008 * S],
      [0.052 * S, qH * 0.45],
      [0.062 * S, qH * 0.92],
      [0.068 * S, qH],
      [0.054 * S, qH],
      [0.046 * S, qH * 0.20],
      [0, qH * 0.12]
    ];
    const quiverGeo = makeLatheProfile(qProfile, 12);
    const quiver = markNamedPart(makeMesh('pavise_bolt_quiver', quiverGeo, matLeather));
    quiver.position.set(qX, qY - qH * 0.45, qZ);
    quiver.rotation.z = 0.14;
    animGroup.add(quiver);
    quiverGeo.dispose();

    const qBandGeo = new THREE.TorusGeometry(0.056 * S, 0.009 * S, 6, 12);
    const qBand = makeMesh('pavise_quiver_rim', qBandGeo, matBrass);
    qBand.rotation.x = Math.PI * 0.5;
    qBand.position.set(qX - 0.022 * S, qY + qH * 0.50, qZ);
    qBand.rotation.y = 0.14;
    animGroup.add(qBand);
    qBandGeo.dispose();

    makeStrutBetween(
      'pavise_quiver_bracket',
      [qX + 0.015 * S, qY, -L.D * 0.5 - 0.016 * S],
      [qX, qY, qZ + 0.015 * S],
      0.012 * S,
      matIron,
      { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
    );

    const boltShaftGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.28 * S, 6);
    const boltFletchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.068 * S, 0.007 * S, 0.002 * S, 1, 2.4));
    for (const [bi, bx, bz, rotZ] of [[1, -0.018, 0.010, 0.08], [2, 0.012, -0.012, 0.18], [3, -0.004, -0.016, 0.13]]) {
      const bShaft = makeMesh(`pavise_bolt_shaft_${bi}`, boltShaftGeo, matWood);
      bShaft.position.set(qX - 0.022 * S + bx * S, qY + qH * 0.56, qZ + bz * S);
      bShaft.rotation.z = rotZ;
      animGroup.add(bShaft);

      const bFletch = makeMesh(`pavise_bolt_fletch_${bi}`, boltFletchGeo, matFletch);
      bFletch.position.set(qX - 0.034 * S + bx * S, qY + qH * 0.82, qZ + bz * S);
      bFletch.rotation.set(0, bi * 0.9, rotZ);
      animGroup.add(bFletch);
    }
    boltShaftGeo.dispose(); boltFletchGeo.dispose();

    // Rear-right forged-iron hook & hooded siege lantern (focal warm amber night glow)
    const lanX = L.W * 0.28;
    const lanHookY = L.boardBotY + L.H * 0.82;
    const lanZ = -L.D * 0.5 - 0.115 * S;
    makeStrutBetween(
      'pavise_lantern_arm',
      [lanX, lanHookY, -L.D * 0.5 - 0.016 * S],
      [lanX, lanHookY + 0.018 * S, lanZ],
      0.010 * S,
      matIron,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
    const lanBodyY = lanHookY - 0.095 * S;
    makeStrutBetween(
      'pavise_lantern_bail',
      [lanX, lanHookY + 0.016 * S, lanZ],
      [lanX, lanBodyY + 0.068 * S, lanZ],
      0.006 * S,
      matIron,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );

    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.92, 0.028 * S], [L.rLantern * 0.34, 0.056 * S], [0, 0.062 * S]
    ], 8));
    const lanCap = markNamedPart(makeMesh('pavise_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanBodyY + 0.044 * S, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rLantern * 0.90, 0], [L.rLantern * 1.08, 0.024 * S], [0, 0.024 * S]
    ], 8));
    const lanBase = makeMesh('pavise_lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(lanX, lanBodyY - 0.066 * S, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.84, L.rLantern * 0.78, 0.090 * S, 8);
    const lanGlass = makeMesh('pavise_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanBodyY, lanZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.42, 0));
    const lanCore = markNamedPart(makeMesh('pavise_lantern_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(lanX, lanBodyY - 0.004 * S, lanZ);
    lanCore.scale.set(0.85, 1.35, 0.85);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.boardBotY + L.H + L.rimThick * 0.75, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.embrasureY - L.embrasureH * 0.14, L.embrasureZ + 0.006 * S], [0, 0, 0], {
    accepts: ['weapon_ranged', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.W * 0.26, L.boardBotY + L.H * 0.54, -L.D * 0.5 - 0.042 * S], [0, Math.PI, 0], {
    accepts: ['ammo_quiver', 'pickup', 'prop_small']
  });

  addCollider({
    name: 'col_pavise_board',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.boardBotY + L.H) * 0.5, 0],
    halfExtents: [L.W * 0.50, (L.boardBotY + L.H) * 0.5, L.D * 0.5 + 0.032 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_pavise_strut',
    type: 'box',
    parentNode: propStrutOffset,
    center: [0, -L.propLen * 0.5, 0],
    halfExtents: [0.046 * S, L.propLen * 0.5, 0.046 * S],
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