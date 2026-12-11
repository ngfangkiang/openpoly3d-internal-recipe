// Asset: checkpoint_flag | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'checkpoint_flag',
  name: 'Checkpoint Flag',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'checkpoint_trigger', 'animated_hoist', 'customizable_colorway'],
  sceneTags: ['checkpoint', 'flag', 'trigger', 'gameplay', 'beacon', 'platformer'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the beacon spire for floating status icons or celebration VFX',
    interior_socket: 'Center of the hoisted flag banner for trailing ribbon or sparkle VFX',
    slot_1: 'Front stone plinth ledge for small offerings, keys, or pickup tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_hero',
      options: ['crimson_hero', 'azure_rally', 'emerald_trail']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.75,
      min: 2.20,
      max: 3.40,
      step: 0.15
    },
    hasGuardLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.8,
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
      label: 'Crimson Hero Checkpoint',
      values: { colorway: 'crimson_hero', accentColor: '', poleHeight: 2.75, hasGuardLantern: true, openAmount: 0.8, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Unclaimed Trail Marker',
      values: { colorway: 'emerald_trail', accentColor: '', poleHeight: 2.20, hasGuardLantern: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Azure Rally Mast',
      values: { colorway: 'azure_rally', accentColor: '', poleHeight: 3.40, hasGuardLantern: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Activated Night Beacon',
      values: { colorway: 'azure_rally', accentColor: '#00E5FF', poleHeight: 2.90, hasGuardLantern: true, openAmount: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Stripped Outpost Flag',
      values: { colorway: 'crimson_hero', accentColor: '#FF9E2C', poleHeight: 3.10, hasGuardLantern: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'floor_pressure_plate',
    'wall_activation_lever',
    'respawn_portal_pad',
    'finish_line_archway'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_hero', 'azure_rally', 'emerald_trail'], 'crimson_hero');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.20, 3.40, 2.75);
  const hasGuardLantern = options.hasGuardLantern !== undefined ? Boolean(options.hasGuardLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.8);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasGuardLantern, openAmount, nightMode, scale: scaleVal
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
    crimson_hero:  { cloth: '#C93B4B', trim: '#D4A24C', stone: '#7A828E', iron: '#3A414A', wood: '#9C6B3F', beacon: '#FF9E2C' },
    azure_rally:   { cloth: '#2F6FD6', trim: '#DCE4EE', stone: '#747D8A', iron: '#343C47', wood: '#875C38', beacon: '#00E5FF' },
    emerald_trail: { cloth: '#3B8C5A', trim: '#D4A24C', stone: '#838982', iron: '#3D4245', wood: '#9C6B3F', beacon: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_hero;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const isActivated = openAmount >= 0.5;

  const S = scaleVal;
  const plinthBotH = 0.14 * S;
  const plinthTopH = 0.12 * S;
  const plinthTopY = plinthBotH + plinthTopH;
  const rPlinthBot = 0.48 * S;
  const rPlinthTop = 0.36 * S;
  const collarH = 0.22 * S;
  const poleH = poleHeight * S;
  const poleTopY = plinthTopY + poleH;
  const rPoleBot = 0.068 * S;
  const rPoleTop = 0.044 * S;
  const flagW = 0.96 * S;
  const flagH = 0.56 * S;
  const hoistMinY = plinthTopY + collarH + flagH + 0.18 * S;
  const hoistMaxY = poleTopY - 0.18 * S;
  const hoistTravel = Math.max(0.42 * S, hoistMaxY - hoistMinY);
  const finialBaseY = poleTopY;
  const finialCageH = 0.34 * S;
  const finialTopY = finialBaseY + finialCageH + 0.18 * S;
  const rRivet = 0.015 * S;
  const rCrystal = 0.088 * S;
  const consoleW = 0.24 * S;
  const consoleH = 0.20 * S;
  const consoleD = 0.11 * S;
  const consoleY = plinthBotH + plinthTopH * 0.52;
  const consoleZ = rPlinthTop * 0.92;
  const lanternArmY = plinthTopY + poleH * 0.64;
  const lanternOutX = -0.44 * S;

  const L = strictLayout({
    S, plinthBotH, plinthTopH, plinthTopY, rPlinthBot, rPlinthTop, collarH,
    poleH, poleTopY, rPoleBot, rPoleTop, flagW, flagH,
    hoistMinY, hoistMaxY, hoistTravel, finialBaseY, finialCageH, finialTopY,
    rRivet, rCrystal, consoleW, consoleH, consoleD, consoleY, consoleZ,
    lanternArmY, lanternOutX, hasGuardLantern
  });

  const dayGlow = isActivated ? 0.42 : 0.14;
  const nightGlow = isActivated ? 1.55 : 0.85;

  const matStone = makeMat('mat_cp_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_cp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_cp_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_cp_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matCloth = makeMat('mat_cp_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matRope = makeMat('mat_cp_rope', 'cloth_accent', {
    color: '#D8C39E', roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_cp_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_cp_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.16,
    emissive: beaconHex, emissiveIntensity: nightMode ? nightGlow : dayGlow,
    dayEmissive: beaconHex, dayEmissiveIntensity: dayGlow,
    nightEmissive: beaconHex, nightEmissiveIntensity: nightGlow,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_hero;
    const bHex = rHex(applied.accentColor, p.beacon);
    const active = Number(applied.openAmount) >= 0.5;
    if (matByName.mat_cp_stone) matByName.mat_cp_stone.color.set(p.stone);
    if (matByName.mat_cp_wood) matByName.mat_cp_wood.color.set(p.wood);
    if (matByName.mat_cp_iron) matByName.mat_cp_iron.color.set(p.iron);
    if (matByName.mat_cp_brass) matByName.mat_cp_brass.color.set(p.trim);
    if (matByName.mat_cp_cloth) matByName.mat_cp_cloth.color.set(p.cloth);
    if (matByName.mat_cp_beacon) {
      matByName.mat_cp_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_cp_beacon, bHex, active ? 0.42 : 0.14);
      setNightEmissive(matByName.mat_cp_beacon, bHex, active ? 1.55 : 0.85);
    }
  });

  // 1. Stepped Octagonal Stone Plinth
  const plinthBotGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthBotH * 0.78],
    [L.rPlinthBot - 0.032 * S, L.plinthBotH],
    [0, L.plinthBotH]
  ], 8)));
  const plinthBot = markNamedPart(makeMesh('plinth_base', plinthBotGeo, matStone));
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthBotH - 0.012 * S],
    [L.rPlinthTop + 0.018 * S, L.plinthBotH - 0.012 * S],
    [L.rPlinthTop, L.plinthTopY - 0.022 * S],
    [L.rPlinthTop - 0.028 * S, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const plinthTop = markNamedPart(makeMesh('plinth_tier', plinthTopGeo, matStone));
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  // Glowing inlay rune ring embedded cleanly atop the plinth tier
  const runeRingGeo = new THREE.TorusGeometry(L.rPlinthTop * 0.68, 0.014 * S, 8, 24);
  const runeRing = markNamedPart(makeMesh('plinth_rune_ring', runeRingGeo, matBeacon, false));
  runeRing.rotation.x = Math.PI * 0.5;
  runeRing.position.set(0, L.plinthTopY + 0.004 * S, 0);
  animGroup.add(runeRing);
  runeRingGeo.dispose();

  // 2. Forged-Iron Pole Collar, 4 Buttress Gussets & Domed Brass Rivets
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthTopY - 0.018 * S],
    [L.rPoleBot * 2.15, L.plinthTopY - 0.018 * S],
    [L.rPoleBot * 2.10, L.plinthTopY + 0.042 * S],
    [L.rPoleBot * 1.62, L.plinthTopY + 0.075 * S],
    [L.rPoleBot * 1.45, L.plinthTopY + L.collarH - 0.025 * S],
    [L.rPoleBot * 1.65, L.plinthTopY + L.collarH],
    [L.rPoleBot * 1.15, L.plinthTopY + L.collarH + 0.018 * S],
    [0, L.plinthTopY + L.collarH + 0.018 * S]
  ], 12));
  const poleCollar = markNamedPart(makeMesh('pole_collar', collarGeo, matIron));
  animGroup.add(poleCollar);
  collarGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.14 * S, 0],
    [0.12 * S, 0.045 * S],
    [0.035 * S, 0.20 * S],
    [0, 0.22 * S]
  ], 0.036 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const gusset = makeMesh(`collar_buttress_${i + 1}`, buttressGeo, matBrass);
    gusset.position.set(Math.cos(ang) * (L.rPoleBot * 1.15), L.plinthTopY - 0.010 * S, -Math.sin(ang) * (L.rPoleBot * 1.15));
    gusset.rotation.y = ang;
    animGroup.add(gusset);

    const rAnchor = L.rPlinthTop * 0.80;
    const rivet = makeMesh(`plinth_bolt_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * rAnchor, L.plinthTopY + 0.005 * S, -Math.sin(ang) * rAnchor);
    animGroup.add(rivet);
  }
  buttressGeo.dispose();

  // 3. Front Interactive Trigger Console + Hinged Activation Lever (Zeroed Rest Pose)
  const consoleGeo = makeRecessedPanel(L.consoleW, L.consoleH, L.consoleD, 0.026 * S, 0.036 * S, 0.010 * S, { face: '+z' });
  const triggerConsole = markNamedPart(makeMesh('trigger_console', consoleGeo, matIron));
  triggerConsole.position.set(0, L.consoleY, L.consoleZ);
  animGroup.add(triggerConsole);
  consoleGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_cp_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    const sq = 22;
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 8; c++) {
        ctx2d.fillStyle = (r + c) % 2 === 0 ? '#F4F7FA' : '#1C2026';
        ctx2d.fillRect(38 + c * sq, 26 + r * sq, sq, sq);
      }
    }
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHECKPOINT', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.028 * S, 0.008 * S, 2, 2.5));
  const frontPlaque = markNamedPart(makeMesh('checkpoint_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, L.plinthTopY + L.collarH + 0.12 * S, L.rPoleBot + 0.020 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  mountSurfaceDecal('checkpoint_plaque_decal', frontPlaque, matBadgeDecal, [0.28 * S, 0.115 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Lever pivot mounted in the recessed front console
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.consoleY, L.consoleZ + L.consoleD * 0.28], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: openAmount
  }));
  const leverPreviewX = (0.5 - openAmount) * 1.15;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [leverPreviewX, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.072 * S, 10);
  const leverHub = makeMesh('lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.012 * S, 0.12 * S],
    [0.032 * S, 0.145 * S],
    [0.032 * S, 0.175 * S],
    [0, 0.19 * S]
  ], 10);
  const leverHandle = markNamedPart(makeMesh('lever_handle', leverArmGeo, matBeacon, false));
  leverHandle.rotation.x = Math.PI * 0.5;
  leverOffset.add(leverHandle);
  leverArmGeo.dispose();

  // 4. Sculpted Tapered Flagpole Mast & Mid-Bands
  const poleGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.02 * S],
    [L.rPoleBot, L.plinthTopY - 0.02 * S],
    [L.rPoleBot * 0.96, L.plinthTopY + L.poleH * 0.35],
    [L.rPoleBot * 1.12, L.plinthTopY + L.poleH * 0.365],
    [L.rPoleBot * 0.88, L.plinthTopY + L.poleH * 0.38],
    [L.rPoleTop * 1.08, L.plinthTopY + L.poleH * 0.72],
    [L.rPoleTop * 1.24, L.plinthTopY + L.poleH * 0.735],
    [L.rPoleTop * 1.02, L.plinthTopY + L.poleH * 0.75],
    [L.rPoleTop, L.poleTopY + 0.02 * S],
    [0, L.poleTopY + 0.02 * S]
  ], 14);
  const flagPole = markNamedPart(makeMesh('flag_pole', poleGeo, matWood));
  animGroup.add(flagPole);
  poleGeo.dispose();

  // Brass reinforcement bands at mid-mast & top mast
  const bandGeo = new THREE.TorusGeometry(L.rPoleBot * 0.95, 0.014 * S, 8, 16);
  for (const [idx, frac] of [[1, 0.365], [2, 0.735], [3, 0.965]]) {
    const band = makeMesh(`pole_band_${idx}`, bandGeo, matBrass);
    band.rotation.x = Math.PI * 0.5;
    band.scale.setScalar(1.0 - frac * 0.24);
    band.position.set(0, L.plinthTopY + L.poleH * frac, 0);
    animGroup.add(band);
  }
  bandGeo.dispose();

  // Rope pulley housing & halyard rope along +X side of the mast
  const pulleyBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.065 * S, 0.048 * S, 0.008 * S, 1, 2.5));
  const pulleyBracket = makeMesh('pulley_bracket', pulleyBracketGeo, matIron);
  pulleyBracket.position.set(L.rPoleTop + 0.032 * S, L.poleTopY - 0.10 * S, 0);
  animGroup.add(pulleyBracket);
  pulleyBracketGeo.dispose();

  const pulleyWheelGeo = new THREE.TorusGeometry(0.028 * S, 0.009 * S, 8, 14);
  const pulleyWheel = makeMesh('pulley_wheel', pulleyWheelGeo, matBrass);
  pulleyWheel.position.set(L.rPoleTop + 0.056 * S, L.poleTopY - 0.10 * S, 0);
  animGroup.add(pulleyWheel);
  pulleyWheelGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.028 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  const ropeCleat = makeMesh('rope_cleat', cleatGeo, matBrass);
  ropeCleat.position.set(L.rPoleBot + 0.020 * S, L.plinthTopY + L.collarH + 0.32 * S, 0);
  animGroup.add(ropeCleat);
  cleatGeo.dispose();

  const ropeX = L.rPoleBot + 0.032 * S;
  const halyardGeo = makeTaperedTube([
    [ropeX, L.plinthTopY + L.collarH + 0.30 * S, 0],
    [ropeX + 0.012 * S, L.plinthTopY + L.poleH * 0.55, 0.008 * S],
    [L.rPoleTop + 0.056 * S, L.poleTopY - 0.10 * S, 0]
  ], 0.009 * S, 10, 6);
  const halyardMesh = makeMesh('halyard_rope', halyardGeo, matRope);
  animGroup.add(halyardMesh);
  halyardGeo.dispose();

  // 5. Prismatic Hoist Pivot + Skinned Waving Checkpoint Flag Banner
  const flagHoistPivot = markNamedPart(mountPivotAtLocal('flag_hoist_pivot', animGroup, [0, L.hoistMinY, 0], {
    role: 'flag_hoist',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.hoistTravel] },
    defaultOpenRatio: openAmount
  }));
  const flagHoistOffset = makeOffsetGroup(flagHoistPivot, 'flag_hoist_offset', { pos: [0, openAmount * L.hoistTravel, 0] });

  const hoistCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.055 * S],
    [L.rPoleBot * 1.25, -0.055 * S],
    [L.rPoleBot * 1.32, 0],
    [L.rPoleBot * 1.25, 0.055 * S],
    [0, 0.055 * S]
  ], 12));
  const hoistCollar = markNamedPart(makeMesh('flag_hoist_collar', hoistCollarGeo, matBrass));
  flagHoistOffset.add(hoistCollar);
  hoistCollarGeo.dispose();

  // Horizontal spreader cross-arm carrying the top of the flag
  const crossArmLen = L.flagW + 0.12 * S;
  const crossArmGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.018 * S, crossArmLen - 0.055 * S],
    [0.032 * S, crossArmLen - 0.032 * S],
    [0.026 * S, crossArmLen - 0.010 * S],
    [0, crossArmLen]
  ], 10);
  const crossArm = markNamedPart(makeMesh('flag_cross_arm', crossArmGeo, matBrass));
  crossArm.rotation.z = -Math.PI * 0.5;
  crossArm.position.set(L.rPoleBot * 0.65, 0.012 * S, 0);
  flagHoistOffset.add(crossArm);
  crossArmGeo.dispose();

  // Brass grommet rings suspending the flag from the cross-arm
  const grommetGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 12);
  for (const [gi, gx] of [[1, 0.14], [2, 0.50], [3, 0.86]]) {
    const ring = makeMesh(`flag_grommet_${gi}`, grommetGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(L.rPoleBot + gx * L.flagW, -0.010 * S, 0);
    flagHoistOffset.add(ring);
  }
  grommetGeo.dispose();

  // Skinned waving banner cloth (3-bone X-axis chain pinned at mast)
  const flagSheetGeo = makeSubdividedSheet(L.flagW, L.flagH, 0.014 * S, {
    segX: 12,
    segY: 6,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.86,
    curveZ: 0.048 * S,
    pleatAmp: 0.022 * S,
    pleatCount: 2.5,
    centered: false
  });
  flagSheetGeo.translate(L.rPoleBot + L.flagW * 0.5 + 0.012 * S, -0.022 * S, 0);
  const flagRig = bindAutoSkinByAxis('flag_banner', flagSheetGeo, matCloth, {
    boneCount: 3,
    bonePrefix: 'flag',
    axis: 'x',
    pinRoot: true,
    parent: flagHoistOffset
  });
  flagRig.mesh.receiveShadow = false;
  markNamedPart(flagRig.mesh);
  flagSheetGeo.dispose();

  // Golden embroidered chevron bar near the hoist mast on the flag header
  const headerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flagW * 0.96, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  const headerTrim = makeMesh('flag_header_trim', headerTrimGeo, matBrass);
  headerTrim.position.set(L.rPoleBot + L.flagW * 0.5 + 0.012 * S, -0.028 * S, 0);
  flagHoistOffset.add(headerTrim);
  headerTrimGeo.dispose();

  // 6. Top Finial Lantern Cage & Rotating Beacon Crystal (core_pivot)
  const finialBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.finialBaseY - 0.015 * S],
    [L.rPoleTop * 1.95, L.finialBaseY - 0.015 * S],
    [L.rPoleTop * 2.25, L.finialBaseY + 0.028 * S],
    [L.rPoleTop * 1.65, L.finialBaseY + 0.055 * S],
    [0, L.finialBaseY + 0.055 * S]
  ], 12));
  const finialBase = markNamedPart(makeMesh('finial_base', finialBaseGeo, matBrass));
  animGroup.add(finialBase);
  finialBaseGeo.dispose();

  const finialCrownY = L.finialBaseY + L.finialCageH;
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI * 0.5 + Math.PI * 0.25;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const ribGeo = makeTaperedTube([
      [ca * 0.072 * S, L.finialBaseY + 0.030 * S, sa * 0.072 * S],
      [ca * 0.135 * S, L.finialBaseY + L.finialCageH * 0.50, sa * 0.135 * S],
      [ca * 0.058 * S, finialCrownY + 0.012 * S, sa * 0.058 * S]
    ], 0.012 * S, 10, 6);
    const rib = makeMesh(`finial_cage_rib_${i + 1}`, ribGeo, matIron);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  const finialCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, finialCrownY - 0.012 * S],
    [0.095 * S, finialCrownY - 0.012 * S],
    [0.075 * S, finialCrownY + 0.040 * S],
    [0.026 * S, finialCrownY + 0.105 * S],
    [0.014 * S, finialCrownY + 0.165 * S],
    [0, L.finialTopY]
  ], 10));
  const finialCap = markNamedPart(makeMesh('finial_spire_cap', finialCapGeo, matBrass));
  animGroup.add(finialCap);
  finialCapGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.finialBaseY + L.finialCageH * 0.52, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.9 }
  }));
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
  crystalGeo.scale(0.82, 1.32, 0.82);
  const beaconCrystal = markNamedPart(makeMesh('beacon_crystal', crystalGeo, matBeacon, false));
  corePivot.add(beaconCrystal);
  crystalGeo.dispose();

  // 7. Optional Cantilevered Guard Lantern (-X Hero Asymmetry)
  if (L.hasGuardLantern) {
    const armCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.lanternArmY - 0.042 * S],
      [L.rPoleBot * 1.15, L.lanternArmY - 0.042 * S],
      [L.rPoleBot * 1.22, L.lanternArmY],
      [L.rPoleBot * 1.15, L.lanternArmY + 0.042 * S],
      [0, L.lanternArmY + 0.042 * S]
    ], 12));
    const armCollar = makeMesh('lantern_arm_collar', armCollarGeo, matIron);
    animGroup.add(armCollar);
    armCollarGeo.dispose();

    const armBeam = makeStrutBetween(
      'lantern_arm_beam',
      [-L.rPoleBot * 0.65, L.lanternArmY, 0],
      [L.lanternOutX - 0.02 * S, L.lanternArmY + 0.02 * S, 0],
      [0.018 * S, 0.014 * S],
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(armBeam);

    makeStrutBetween(
      'lantern_arm_brace',
      [-L.rPoleBot * 0.65, L.lanternArmY - 0.24 * S, 0],
      [L.lanternOutX * 0.56, L.lanternArmY + 0.005 * S, 0],
      0.012 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    const lanternHookY = L.lanternArmY + 0.015 * S;
    const lanternTopY = lanternHookY - 0.11 * S;
    makeStrutBetween(
      'lantern_chain',
      [L.lanternOutX, lanternHookY, 0],
      [L.lanternOutX, lanternTopY, 0],
      0.009 * S,
      matBrass,
      { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
    );

    const tiltZ = (rand() - 0.5) * 0.06;
    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.09 * S],
      [0.032 * S, 0.072 * S],
      [0.105 * S, 0.020 * S],
      [0.112 * S, 0],
      [0, 0]
    ], 8));
    const lanternCap = markNamedPart(makeMesh('guard_lantern_cap', lanternCapGeo, matIron));
    lanternCap.position.set(L.lanternOutX, lanternTopY - 0.075 * S, 0);
    lanternCap.rotation.z = tiltZ;
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
      [0, -0.155 * S],
      [0.068 * S, -0.155 * S],
      [0.088 * S, -0.075 * S],
      [0.082 * S, 0.008 * S],
      [0, 0.008 * S]
    ], 8);
    const lanternGlass = makeMesh('guard_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternCap.add(lanternGlass);
    lanternGlassGeo.dispose();

    const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0));
    const lanternCore = makeMesh('guard_lantern_core', lanternCoreGeo, matBeacon, false);
    lanternCore.position.set(0, -0.078 * S, 0);
    lanternCap.add(lanternCore);
    lanternCoreGeo.dispose();

    const lanternBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.195 * S],
      [0.035 * S, -0.175 * S],
      [0.088 * S, -0.150 * S],
      [0, -0.150 * S]
    ], 8));
    const lanternBot = makeMesh('guard_lantern_base', lanternBotGeo, matBrass);
    lanternCap.add(lanternBot);
    lanternBotGeo.dispose();
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('interior_socket', flagHoistOffset, [L.rPoleBot + L.flagW * 0.5, -L.flagH * 0.5, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY, L.rPlinthTop * 0.62], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addCollider({
    name: 'col_checkpoint_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY * 0.5, 0],
    halfExtents: [L.rPlinthBot, L.plinthTopY * 0.5, L.rPlinthBot],
    layer: 'prop'
  });
  addCollider({
    name: 'col_checkpoint_pole',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.plinthTopY + L.poleH * 0.52, 0],
    radius: L.rPoleBot * 1.45,
    height: L.poleH + L.finialCageH,
    axis: 'y',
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