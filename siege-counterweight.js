// Asset: siege_counterweight | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'siege_counterweight',
  name: 'Siege Counterweight',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trigger', 'pendulum_weight', 'customizable_colorway'],
  sceneTags: ['siege', 'counterweight', 'medieval', 'trebuchet', 'trigger', 'mechanism', 'ballast'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the open counterweight hopper cavity for additional ballast stones or relic payloads',
    top_stack: 'Top center of the overhead trunnion crossbeam for mounting siege lanterns, banners, or pulley blocks',
    slot_1: 'Front timber catch deck anchor for fuse braziers, ammo crates, or trigger signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'iron_citadel', 'gilded_imperial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hopperWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.68,
      max: 1.22,
      step: 0.06
    },
    hasStoneBallast: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAmount: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Oak Siege Counterweight',
      values: { colorway: 'royal_oak', accentColor: '', hopperWidth: 0.92, hasStoneBallast: true, swingAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unloaded Cradle',
      values: { colorway: 'iron_citadel', accentColor: '', hopperWidth: 0.68, hasStoneBallast: false, swingAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Imperial Heavy Ballast',
      values: { colorway: 'gilded_imperial', accentColor: '', hopperWidth: 1.22, hasStoneBallast: true, swingAmount: 0.4, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Night Siege Armed Trigger',
      values: { colorway: 'iron_citadel', accentColor: '#FF9E2C', hopperWidth: 0.98, hasStoneBallast: true, swingAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Siege Frame',
      values: { colorway: 'gilded_imperial', accentColor: '#00E5FF', hopperWidth: 1.10, hasStoneBallast: false, swingAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'trebuchet_throw_arm',
    'siege_boulder_rack',
    'iron_windlass_winch',
    'castle_portcullis_lever'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'iron_citadel', 'gilded_imperial'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hopperWidth = clamp(options.hopperWidth, 0.68, 1.22, 0.92);
  const hasStoneBallast = options.hasStoneBallast !== undefined ? Boolean(options.hasStoneBallast) : true;
  const swingAmount = clamp(options.swingAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, hopperWidth, hasStoneBallast, swingAmount, nightMode, scale: scaleVal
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
      wood: '#8F5E34',
      darkWood: '#633E20',
      iron: '#3A414A',
      brass: '#D4A24C',
      stone: '#7A828E',
      rope: '#C4A46C',
      leather: '#7E2B32',
      glow: '#FF9E2C'
    },
    iron_citadel: {
      wood: '#5A4638',
      darkWood: '#3D2E25',
      iron: '#323842',
      brass: '#9CA8B8',
      stone: '#626973',
      rope: '#9B8A6E',
      leather: '#2F4D7A',
      glow: '#00E5FF'
    },
    gilded_imperial: {
      wood: '#734426',
      darkWood: '#4E2D18',
      iron: '#423934',
      brass: '#E2B44B',
      stone: '#8B877E',
      rope: '#D4B67B',
      leather: '#9E2A3B',
      glow: '#FF6B35'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const hopperW = hopperWidth * S;
  const hopperH = 0.64 * S;
  const hopperD = 0.62 * S;
  const skidH = 0.11 * S;
  const skidW = 0.15 * S;
  const baseD = 1.24 * S;
  const frameHalfW = hopperW * 0.5 + 0.24 * S;
  const axleY = 1.62 * S;
  const hangDrop = 0.80 * S;
  const deckH = 0.088 * S;
  const crossbeamY = axleY + 0.17 * S;
  const winchY = axleY * 0.48;
  const winchZ = -0.22 * S;
  const leverY = axleY * 0.48;
  const leverZ = 0.22 * S;

  const L = strictLayout({
    S, smooth, hopperW, hopperH, hopperD, skidH, skidW, baseD,
    frameHalfW, axleY, hangDrop, deckH, crossbeamY,
    winchY, winchZ, leverY, leverZ
  });

  const matWood = makeMat('mat_cw_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_cw_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_cw_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
  });
  const matCogIron = makeMat('mat_cw_cog_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x', microKind: 'metal'
  });
  const matBrass = makeMat('mat_cw_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matStone = makeMat('mat_cw_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matRope = makeMat('mat_cw_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.0, aoAxis: 'radial_y', microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_cw_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.64, metalness: 0.04, microKind: 'leather'
  });
  const matEmissive = makeMat('mat_cw_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cw_wood) matByName.mat_cw_wood.color.set(p.wood);
    if (matByName.mat_cw_dark_wood) matByName.mat_cw_dark_wood.color.set(p.darkWood);
    if (matByName.mat_cw_iron) matByName.mat_cw_iron.color.set(p.iron);
    if (matByName.mat_cw_cog_iron) matByName.mat_cw_cog_iron.color.set(p.iron);
    if (matByName.mat_cw_brass) matByName.mat_cw_brass.color.set(p.brass);
    if (matByName.mat_cw_stone) matByName.mat_cw_stone.color.set(p.stone);
    if (matByName.mat_cw_rope) matByName.mat_cw_rope.color.set(p.rope);
    if (matByName.mat_cw_leather) matByName.mat_cw_leather.color.set(p.leather);
    if (matByName.mat_cw_emissive) {
      matByName.mat_cw_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_cw_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_cw_emissive, gHex, 1.45);
    }
  });

  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.baseD, 0.018 * S, { segments: 2, smoothness: L.smooth });
  const skidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.016 * S, L.skidH * 0.88, 0.075 * S, 0.010 * S, { segments: 1, smoothness: 2.8 }));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`base_skid_${tag}`, skidGeo, matDarkWood));
    skid.position.set(sx * L.frameHalfW, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`skid_iron_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, skidCapGeo, matIron);
      cap.position.set(sx * L.frameHalfW, L.skidH * 0.48, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(cap);
    }
  }
  skidGeo.dispose();
  skidCapGeo.dispose();

  const sleeperSpan = L.frameHalfW * 2 - L.skidW + 0.06 * S;
  const sleeperGeo = makeRoundedBox(sleeperSpan, L.skidH * 0.82, 0.13 * S, 0.014 * S, { segments: 2, smoothness: L.smooth });
  for (const sz of [-1, 1]) {
    const sleeper = makeMesh(`base_sleeper_${sz > 0 ? 'f' : 'b'}`, sleeperGeo, matWood);
    sleeper.position.set(0, L.skidH * 0.41, sz * (L.baseD * 0.5 - 0.16 * S));
    animGroup.add(sleeper);
  }
  sleeperGeo.dispose();

  const deckGeo = makeRoundedBox(L.frameHalfW * 1.56, L.deckH, L.baseD - 0.42 * S, 0.016 * S, { segments: 2, smoothness: L.smooth, taper: 0.96 });
  const catchDeck = markNamedPart(makeMesh('base_catch_deck', deckGeo, matStone));
  catchDeck.position.set(0, L.deckH * 0.5, 0);
  animGroup.add(catchDeck);
  deckGeo.dispose();

  const cleatPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.09 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
  const cleatPlate = makeMesh('front_anchor_plate', cleatPlateGeo, matIron);
  cleatPlate.position.set(0, L.skidH * 0.82 + 0.010 * S, L.baseD * 0.5 - 0.16 * S);
  animGroup.add(cleatPlate);
  cleatPlateGeo.dispose();

  const anchorRing = makeMesh('front_anchor_ring', new THREE.TorusGeometry(0.048 * S, 0.012 * S, 8, 16), matBrass);
  anchorRing.rotation.x = Math.PI * 0.42;
  anchorRing.position.set(0, L.skidH * 0.82 + 0.032 * S, L.baseD * 0.5 - 0.09 * S);
  animGroup.add(anchorRing);

  const brazierLathe = makeLatheProfile([
    [0, 0],
    [0.064 * S, 0],
    [0.052 * S, 0.032 * S],
    [0.072 * S, 0.105 * S],
    [0.080 * S, 0.135 * S],
    [0.066 * S, 0.135 * S],
    [0.056 * S, 0.105 * S],
    [0, 0.095 * S]
  ], 12);
  const brazier = markNamedPart(makeMesh('signal_brazier', brazierLathe, matIron));
  brazier.position.set(-L.frameHalfW, L.skidH - 0.006 * S, L.baseD * 0.5 - 0.15 * S);
  animGroup.add(brazier);
  brazierLathe.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.4, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0, seed: 19 })));
  const emberCore = makeMesh('signal_brazier_embers', emberGeo, matEmissive, false);
  emberCore.position.set(-L.frameHalfW, L.skidH + 0.115 * S, L.baseD * 0.5 - 0.15 * S);
  animGroup.add(emberCore);
  emberGeo.dispose();

  const capBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.20 * S, 0.24 * S, 0.020 * S, { segments: 2, smoothness: L.smooth }));
  const bearingStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.196 * S, 0.055 * S, 0.256 * S, 0.010 * S, { segments: 1, smoothness: 2.8 }));
  const braceBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.12 * S, 0.012 * S, { segments: 1, smoothness: 2.8 }));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.frameHalfW;

    const legF = markNamedPart(makeStrutBetween(
      `aframe_leg_${tag}_f`,
      [xPos, L.skidH * 0.65, L.baseD * 0.38],
      [xPos, L.axleY - 0.02 * S, 0.05 * S],
      [0.062 * S, 0.056 * S],
      matWood,
      { embed: 0.035 * S, radialSeg: 8, parent: animGroup }
    ));
    const legB = markNamedPart(makeStrutBetween(
      `aframe_leg_${tag}_b`,
      [xPos, L.skidH * 0.65, -L.baseD * 0.38],
      [xPos, L.axleY - 0.02 * S, -0.05 * S],
      [0.062 * S, 0.056 * S],
      matWood,
      { embed: 0.035 * S, radialSeg: 8, parent: animGroup }
    ));
    void legF; void legB;

    const midBraceZ = L.baseD * 0.24;
    makeStrutBetween(
      `aframe_brace_${tag}`,
      [xPos, L.axleY * 0.48, -midBraceZ],
      [xPos, L.axleY * 0.48, midBraceZ],
      0.044 * S,
      matDarkWood,
      { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
    );

    const capBlock = markNamedPart(makeMesh(`trunnion_cap_${tag}`, capBlockGeo, matDarkWood));
    capBlock.position.set(xPos, L.axleY, 0);
    animGroup.add(capBlock);

    const strap = makeMesh(`trunnion_strap_${tag}`, bearingStrapGeo, matIron);
    strap.position.set(xPos, L.axleY + 0.042 * S, 0);
    animGroup.add(strap);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`trunnion_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(xPos + sx * 0.098 * S, L.axleY + 0.042 * S, sz * 0.075 * S);
      animGroup.add(bolt);

      const footShoe = makeMesh(`leg_shoe_${tag}_${sz > 0 ? 'f' : 'b'}`, braceBracketGeo, matIron);
      footShoe.position.set(xPos, L.skidH + 0.04 * S, sz * L.baseD * 0.37);
      animGroup.add(footShoe);
    }
  }
  capBlockGeo.dispose();
  bearingStrapGeo.dispose();
  braceBracketGeo.dispose();

  const crossbeamGeo = makeRoundedBox(L.frameHalfW * 2 + 0.24 * S, 0.13 * S, 0.15 * S, 0.018 * S, { segments: 2, smoothness: L.smooth });
  const topCrossbeam = markNamedPart(makeMesh('top_crossbeam', crossbeamGeo, matWood));
  topCrossbeam.position.set(0, L.crossbeamY, 0);
  animGroup.add(topCrossbeam);
  crossbeamGeo.dispose();

  const topCrestCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.146 * S, 0.166 * S, 0.012 * S, { segments: 1, smoothness: 2.8 }));
  const topCollar = makeMesh('top_crossbeam_collar', topCrestCollarGeo, matIron);
  topCollar.position.set(0, L.crossbeamY, 0);
  animGroup.add(topCollar);
  topCrestCollarGeo.dispose();

  const topHoistRing = makeMesh('top_hoist_ring', new THREE.TorusGeometry(0.056 * S, 0.014 * S, 8, 16), matBrass);
  topHoistRing.position.set(0, L.crossbeamY + 0.115 * S, 0);
  animGroup.add(topHoistRing);

  const axleHalfLen = L.frameHalfW + 0.125 * S;
  const axleLathe = makeLatheProfile([
    [0, -axleHalfLen],
    [0.042 * S, -axleHalfLen],
    [0.056 * S, -axleHalfLen + 0.025 * S],
    [0.056 * S, -axleHalfLen + 0.055 * S],
    [0.044 * S, -axleHalfLen + 0.065 * S],
    [0.044 * S, axleHalfLen - 0.065 * S],
    [0.056 * S, axleHalfLen - 0.055 * S],
    [0.056 * S, axleHalfLen - 0.025 * S],
    [0.042 * S, axleHalfLen],
    [0, axleHalfLen]
  ], 14);
  const trunnionAxle = markNamedPart(makeMesh('trunnion_axle', axleLathe, matIron));
  trunnionAxle.rotation.z = Math.PI * 0.5;
  trunnionAxle.position.set(0, L.axleY, 0);
  animGroup.add(trunnionAxle);
  axleLathe.dispose();

  const winchBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.14 * S, 0.16 * S, 0.012 * S, { segments: 1, smoothness: 2.6 }));
  const winchBracket = makeMesh('winch_bracket', winchBracketGeo, matIron);
  winchBracket.position.set(L.frameHalfW + 0.055 * S, L.winchY, L.winchZ);
  animGroup.add(winchBracket);
  winchBracketGeo.dispose();

  const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', animGroup, [L.frameHalfW + 0.145 * S, L.winchY, L.winchZ], {
    role: 'windlass_drum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const drumGeo = makeLatheProfile([
    [0, -0.068 * S],
    [0.066 * S, -0.068 * S],
    [0.066 * S, -0.054 * S],
    [0.052 * S, -0.048 * S],
    [0.058 * S, -0.024 * S],
    [0.054 * S, 0],
    [0.058 * S, 0.024 * S],
    [0.052 * S, 0.048 * S],
    [0.066 * S, 0.054 * S],
    [0.066 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 14);
  const winchDrum = makeMesh('winch_rope_drum', drumGeo, matRope);
  winchDrum.rotation.z = Math.PI * 0.5;
  winchPivot.add(winchDrum);
  drumGeo.dispose();

  const cogPts = makeCogPoints(10, 0.105 * S, 0.078 * S, 0.45);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.028 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }));
  const winchCog = makeMesh('winch_ratchet_cog', cogGeo, matCogIron);
  winchCog.position.set(-0.072 * S, 0, 0);
  winchPivot.add(winchCog);
  cogGeo.dispose();

  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.17 * S, 0.032 * S, 0.007 * S, { segments: 1, smoothness: 2.6 }));
  const crankArm = makeMesh('winch_crank_arm', crankArmGeo, matIron);
  crankArm.position.set(0.076 * S, 0.072 * S, 0);
  winchPivot.add(crankArm);
  crankArmGeo.dispose();

  const handleLathe = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.024 * S, 0.03 * S],
    [0.024 * S, 0.09 * S],
    [0.018 * S, 0.115 * S],
    [0, 0.115 * S]
  ], 10);
  const crankHandle = makeMesh('winch_crank_handle', handleLathe, matDarkWood);
  crankHandle.rotation.z = -Math.PI * 0.5;
  crankHandle.position.set(0.084 * S, 0.142 * S, 0);
  winchPivot.add(crankHandle);
  handleLathe.dispose();

  const pawlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.095 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const winchPawl = makeMesh('winch_ratchet_pawl', pawlGeo, matBrass);
  winchPawl.position.set(L.frameHalfW + 0.072 * S, L.winchY + 0.105 * S, L.winchZ + 0.045 * S);
  winchPawl.rotation.x = 0.28;
  animGroup.add(winchPawl);
  pawlGeo.dispose();

  const leverHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.14 * S, 0.18 * S, 0.012 * S, { segments: 1, smoothness: 2.6 }));
  const leverHousing = makeMesh('lever_ratchet_housing', leverHousingGeo, matIron);
  leverHousing.position.set(-L.frameHalfW - 0.052 * S, L.leverY, L.leverZ);
  animGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.frameHalfW - 0.095 * S, L.leverY, L.leverZ], {
    role: 'release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: swingAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [-swingAmount * 0.68, 0, 0] });

  const leverHub = makeMesh('lever_hub_cap', new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.044 * S, 10), matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.34 * S, 0.036 * S, 0.008 * S, { segments: 1, smoothness: 2.6, taper: 0.82 }));
  const leverArm = markNamedPart(makeMesh('lever_arm', leverArmGeo, matIron));
  leverArm.position.set(-0.018 * S, 0.16 * S, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0.012 * S],
    [0.038 * S, 0.065 * S],
    [0.032 * S, 0.115 * S],
    [0, 0.132 * S]
  ], 12);
  const leverGrip = makeMesh('lever_grip_knob', gripGeo, matLeather);
  leverGrip.position.set(-0.018 * S, 0.31 * S, 0);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const leverGem = makeMesh('lever_trigger_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))), matEmissive, false);
  leverGem.position.set(-0.018 * S, 0.455 * S, 0);
  leverOffset.add(leverGem);

  const counterweightPivot = markNamedPart(mountPivotAtLocal('counterweight_pivot', animGroup, [0, L.axleY, 0], {
    role: 'pendulum_cradle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 38] },
    defaultOpenRatio: swingAmount
  }));
  const cwOffset = makeOffsetGroup(counterweightPivot, 'counterweight_swing_offset', { rot: [swingAmount * 0.56, 0, 0] });

  const hopperGeo = makeRecessedPanel(L.hopperW, L.hopperH, L.hopperD, 0.056 * S, L.hopperH * 0.68, 0.018 * S, { upAxis: '+y' });
  const hopperMesh = markNamedPart(makeMesh('counterweight_hopper', hopperGeo, matWood));
  hopperMesh.position.set(0, -L.hangDrop, 0);
  cwOffset.add(hopperMesh);
  hopperGeo.dispose();

  const collarGeo = new THREE.CylinderGeometry(0.064 * S, 0.064 * S, 0.072 * S, 12);
  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.hangDrop + L.hopperH * 0.44, 0.11 * S, 0.009 * S, { segments: 1, smoothness: 2.6 }));
  const yokeX = L.hopperW * 0.5 + 0.020 * S;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const collar = makeMesh(`yoke_collar_${tag}`, collarGeo, matBrass);
    collar.rotation.z = Math.PI * 0.5;
    collar.position.set(sx * yokeX, 0, 0);
    cwOffset.add(collar);

    const arm = markNamedPart(makeMesh(`yoke_arm_${tag}`, yokeArmGeo, matIron));
    arm.position.set(sx * yokeX, -(L.hangDrop + L.hopperH * 0.44) * 0.5 + 0.03 * S, 0);
    cwOffset.add(arm);

    makeStrutBetween(
      `yoke_stay_${tag}_f`,
      [sx * yokeX, -0.06 * S, 0],
      [sx * (L.hopperW * 0.5 - 0.01 * S), -L.hangDrop + L.hopperH * 0.36, L.hopperD * 0.34],
      0.018 * S,
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: cwOffset }
    );
    makeStrutBetween(
      `yoke_stay_${tag}_b`,
      [sx * yokeX, -0.06 * S, 0],
      [sx * (L.hopperW * 0.5 - 0.01 * S), -L.hangDrop + L.hopperH * 0.36, -L.hopperD * 0.34],
      0.018 * S,
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: cwOffset }
    );
  }
  collarGeo.dispose();
  yokeArmGeo.dispose();

  const bandFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW + 0.024 * S, 0.056 * S, 0.022 * S, 0.007 * S, { segments: 1, smoothness: 2.8 }));
  const bandSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.056 * S, L.hopperD + 0.024 * S, 0.007 * S, { segments: 1, smoothness: 2.8 }));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.hopperH + 0.016 * S, 0.054 * S, 0.010 * S, { segments: 1, smoothness: 2.8 }));

  for (const [bIdx, by] of [[1, -L.hangDrop + L.hopperH * 0.36], [2, -L.hangDrop - L.hopperH * 0.34]]) {
    for (const sz of [-1, 1]) {
      const bf = makeMesh(`hopper_band_z_${bIdx}_${sz > 0 ? 'f' : 'b'}`, bandFrontGeo, matIron);
      bf.position.set(0, by, sz * (L.hopperD * 0.5 + 0.006 * S));
      cwOffset.add(bf);
    }
    for (const sx of [-1, 1]) {
      const bs = makeMesh(`hopper_band_x_${bIdx}_${sx > 0 ? 'l' : 'r'}`, bandSideGeo, matIron);
      bs.position.set(sx * (L.hopperW * 0.5 + 0.006 * S), by, 0);
      cwOffset.add(bs);
    }
  }
  bandFrontGeo.dispose();
  bandSideGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`hopper_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matBrass);
      corner.position.set(sx * (L.hopperW * 0.5 - 0.012 * S), -L.hangDrop, sz * (L.hopperD * 0.5 - 0.012 * S));
      cwOffset.add(corner);

      for (const [rIdx, ry] of [[1, -L.hangDrop + L.hopperH * 0.36], [2, -L.hangDrop - L.hopperH * 0.34]]) {
        const rv = makeMesh(`hopper_rivet_${rIdx}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.hopperW * 0.5 - 0.012 * S), ry, sz * (L.hopperD * 0.5 + 0.018 * S));
        cwOffset.add(rv);
      }
    }
  }
  cornerPostGeo.dispose();
  rivetGeo.dispose();

  const keelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW * 0.88, 0.068 * S, L.hopperD * 0.84, 0.016 * S, { segments: 2, smoothness: L.smooth, taper: 1.12 }));
  const hopperKeel = makeMesh('hopper_iron_keel', keelGeo, matIron);
  hopperKeel.position.set(0, -L.hangDrop - L.hopperH * 0.5 - 0.026 * S, 0);
  cwOffset.add(hopperKeel);
  keelGeo.dispose();

  const bottomRing = makeMesh('hopper_bottom_shackle', new THREE.TorusGeometry(0.052 * S, 0.013 * S, 8, 16), matBrass);
  bottomRing.position.set(0, -L.hangDrop - L.hopperH * 0.5 - 0.088 * S, 0);
  cwOffset.add(bottomRing);

  const matFrontCrest = makeCanvasDecal('mat_cw_front_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2E231B',
      primaryColor: '#D4A24C',
      accentColor: '#C93B4B'
    });
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XII TON', w * 0.5, h * 0.82, w * 0.78);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('hopper_front_crest', hopperMesh, matFrontCrest, [L.hopperW * 0.44, L.hopperH * 0.52], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: cwOffset
  });

  const matBackPlaque = makeCanvasDecal('mat_cw_back_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#D4A24C';
    for (let i = 0; i < 4; i += 1) {
      ctx2d.fillRect(28 + i * 54, 28, 28, 22);
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BALLAST', w * 0.5, h * 0.58, w * 0.78);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('LOCK PIN', w * 0.5, h * 0.80, w * 0.78);
  }, { width: 256, height: 192, roughness: 0.38, metalness: 0.24 });

  mountSurfaceDecal('hopper_back_plaque', hopperMesh, matBackPlaque, [L.hopperW * 0.48, L.hopperH * 0.44], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: cwOffset
  });

  if (hasStoneBallast) {
    const innerSpanX = Math.max(0.18 * S, L.hopperW * 0.32);
    const stoneFloorY = -L.hangDrop + L.hopperH * 0.14;
    const boulderSpecs = [
      { id: 1, r: 0.175 * S, pos: [-innerSpanX * 0.72, stoneFloorY + 0.08 * S, 0.06 * S], sc: [1.12, 0.88, 0.96], seed: 11 },
      { id: 2, r: 0.185 * S, pos: [innerSpanX * 0.68, stoneFloorY + 0.10 * S, -0.05 * S], sc: [1.08, 0.94, 1.02], seed: 23 },
      { id: 3, r: 0.165 * S, pos: [0.02 * S, stoneFloorY + 0.18 * S, 0.02 * S], sc: [1.18, 0.82, 0.92], seed: 37 },
      { id: 4, r: 0.135 * S, pos: [-innerSpanX * 0.48, stoneFloorY + 0.21 * S, -0.09 * S], sc: [1.02, 0.78, 0.95], seed: 47 },
      { id: 5, r: 0.125 * S, pos: [innerSpanX * 0.44, stoneFloorY + 0.22 * S, 0.10 * S], sc: [0.98, 0.76, 1.06], seed: 61 }
    ];

    for (const b of boulderSpecs) {
      const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(b.r, {
        wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.8,
        scaleX: b.sc[0], scaleY: b.sc[1], scaleZ: b.sc[2], seed: b.seed
      })));
      const bMesh = markNamedPart(makeMesh(`ballast_stone_${b.id}`, bGeo, matStone));
      bMesh.position.set(b.pos[0], b.pos[1], b.pos[2]);
      bMesh.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI, (rand() - 0.5) * 0.16);
      cwOffset.add(bMesh);
      bGeo.dispose();
    }

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.085 * S, 0.12 * S, 0.014 * S, { segments: 1, smoothness: 2.6, taper: 0.82 }));
    const ingot1 = makeMesh('ballast_iron_ingot_1', ingotGeo, matIron);
    ingot1.position.set(-innerSpanX * 0.16, stoneFloorY + 0.27 * S, 0.12 * S);
    ingot1.rotation.set(0.08, 0.26, -0.06);
    cwOffset.add(ingot1);

    const ingot2 = makeMesh('ballast_iron_ingot_2', ingotGeo, matBrass);
    ingot2.position.set(innerSpanX * 0.18, stoneFloorY + 0.25 * S, -0.11 * S);
    ingot2.rotation.set(-0.06, -0.34, 0.07);
    cwOffset.add(ingot2);
    ingotGeo.dispose();
  }

  addSocket('interior_socket', cwOffset, [0, -L.hangDrop + L.hopperH * 0.25, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crossbeamY + 0.065 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.deckH, L.baseD * 0.22], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_siege_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(cwOffset, {
    name: 'col_counterweight_hopper',
    type: 'box',
    parentNode: cwOffset,
    layer: 'mechanism'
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