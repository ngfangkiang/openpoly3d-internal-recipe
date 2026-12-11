// Asset: sheet_music_stand | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (zeroed lid_pivot desk tilt)
// Features: Tripod base w/ braces, telescoping clutch column, framed music desk, 512px score decal, baton & clip-on lamp.

export const meta = {
  id: 'sheet_music_stand',
  name: 'Sheet Music Stand',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'adjustable_tilt', 'stage_fixture', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'orchestra', 'stand', 'sheet_music', 'concert', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the tilted music desk for placing sheet music binders, tablets, or scores',
    top_stack: 'Top rim of the music desk for attaching clip-on stand lights or page clips',
    slot_1: 'Front accessory ledge for resting a baton, pencil, rosin, or small metronome'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'concert_ebony',
      options: ['concert_ebony', 'mahogany_brass', 'studio_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.38,
      step: 0.05
    },
    hasSheetMusic: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasClipLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Concert Orchestra Stand',
      values: {
        colorway: 'concert_ebony',
        accentColor: '',
        standHeight: 1.12,
        hasSheetMusic: true,
        hasClipLamp: true,
        openAmount: 0.35,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Practice Stand',
      values: {
        colorway: 'studio_silver',
        accentColor: '',
        standHeight: 0.85,
        hasSheetMusic: false,
        hasClipLamp: false,
        openAmount: 0.15,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Conductor Stand',
      values: {
        colorway: 'mahogany_brass',
        accentColor: '',
        standHeight: 1.38,
        hasSheetMusic: true,
        hasClipLamp: true,
        openAmount: 0.70,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Orchestra Pit Night',
      values: {
        colorway: 'concert_ebony',
        accentColor: '#FF9E2C',
        standHeight: 1.18,
        hasSheetMusic: true,
        hasClipLamp: true,
        openAmount: 0.50,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Daylight Conservatory Stand',
      values: {
        colorway: 'mahogany_brass',
        accentColor: '#C93B4B',
        standHeight: 1.04,
        hasSheetMusic: true,
        hasClipLamp: false,
        openAmount: 0.25,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'orchestra_conductor_podium',
    'concert_cello_chair',
    'stage_microphone_stand',
    'vintage_metronome'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['concert_ebony', 'mahogany_brass', 'studio_silver'], 'concert_ebony');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.85, 1.38, 1.12);
  const hasSheetMusic = options.hasSheetMusic !== undefined ? Boolean(options.hasSheetMusic) : true;
  const hasClipLamp = options.hasClipLamp !== undefined ? Boolean(options.hasClipLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasSheetMusic, hasClipLamp, openAmount, nightMode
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
    concert_ebony:  { desk: '#2B3038', frame: '#23272F', metal: '#D4A24C', chrome: '#B8C4D0', rubber: '#1F2228', paper: '#FBF5E6', ribbon: '#C93B4B', glow: '#FF9E2C' },
    mahogany_brass: { desk: '#6E3F24', frame: '#362720', metal: '#DFB054', chrome: '#C8A55C', rubber: '#26211F', paper: '#FFF6E5', ribbon: '#8F2D3A', glow: '#FFB84D' },
    studio_silver:  { desk: '#4B5461', frame: '#8E9AA8', metal: '#C4CFD9', chrome: '#DCE4EC', rubber: '#252930', paper: '#F5F7FA', ribbon: '#2F6FD6', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.concert_ebony;
  const glowHex = resolveHex(accentColor, pal.glow);
  const ribbonHex = resolveHex(accentColor, pal.ribbon);

  const S = 1.0;
  const hingeY = standHeight - 0.16 * S;
  const clutchY = clamp(standHeight * 0.50, 0.44, 0.68, 0.56);
  const hubTopY = 0.195 * S;
  const hubBotY = 0.065 * S;
  const tripodRadius = 0.285 * S;
  const deskW = 0.50 * S;
  const deskH = 0.35 * S;
  const deskThick = 0.020 * S;
  const ledgeD = 0.064 * S;
  const rOuter = 0.019 * S;
  const rInner = 0.0135 * S;
  const rClutch = 0.030 * S;
  const rFoot = 0.028 * S;
  const rHub = 0.040 * S;
  const tiltRad = -(0.24 + openAmount * 0.78);

  const L = strictLayout({
    S, standHeight, hingeY, clutchY, hubTopY, hubBotY, tripodRadius,
    deskW, deskH, deskThick, ledgeD, rOuter, rInner, rClutch, rFoot, rHub, tiltRad
  });

  const isWoodDesk = colorway === 'mahogany_brass';
  const matDesk = makeMat('mat_stand_desk', isWoodDesk ? 'wood_natural' : 'primary_surface', {
    color: pal.desk,
    roughness: isWoodDesk ? 0.72 : 0.62,
    metalness: isWoodDesk ? 0.03 : 0.18,
    microKind: isWoodDesk ? 'wood' : 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_stand_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.46,
    metalness: 0.38,
    hdrMetalness: 0.76
  });
  const matMetal = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_stand_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matPaper = makeMat('mat_sheet_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.86,
    metalness: 0.0
  });
  const matRibbon = makeMat('mat_sheet_ribbon', 'cloth_accent', {
    color: ribbonHex,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matCork = makeMat('mat_baton_cork', 'wood_natural', {
    color: '#C79A6B',
    roughness: 0.82,
    metalness: 0.01,
    microKind: 'cork'
  });
  const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.concert_ebony;
    const gHex = rHex(applied.accentColor, p.glow);
    const rCol = rHex(applied.accentColor, p.ribbon);
    if (matByName.mat_stand_desk) matByName.mat_stand_desk.color.set(p.desk);
    if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.metal);
    if (matByName.mat_stand_chrome) matByName.mat_stand_chrome.color.set(p.chrome);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_sheet_paper) matByName.mat_sheet_paper.color.set(p.paper);
    if (matByName.mat_sheet_ribbon) matByName.mat_sheet_ribbon.color.set(rCol);
    if (matByName.mat_stand_glow) {
      matByName.mat_stand_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stand_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_stand_glow, gHex, 1.65);
    }
  });

  // ---- 1. Tripod Base, Legs, Rubber Feet & Braces ----
  const hubGeo = makeLatheProfile([
    [0, 0.044 * S],
    [0.018 * S, 0.048 * S],
    [0.028 * S, L.hubBotY],
    [L.rHub, 0.095 * S],
    [L.rHub * 1.04, 0.145 * S],
    [0.032 * S, 0.175 * S],
    [0.026 * S, L.hubTopY],
    [0, L.hubTopY]
  ], 14);
  const tripodHub = markNamedPart(makeMesh('stand_tripod_hub', hubGeo, matFrame));
  animGroup.add(tripodHub);
  hubGeo.dispose();

  const hubCollarGeo = makeLatheProfile([
    [0, 0.172 * S],
    [0.030 * S, 0.176 * S],
    [0.030 * S, 0.204 * S],
    [0.022 * S, 0.210 * S],
    [0, 0.210 * S]
  ], 14);
  const hubCollar = makeMesh('stand_hub_collar', hubCollarGeo, matMetal);
  animGroup.add(hubCollar);
  hubCollarGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.96, 0.016 * S],
    [L.rFoot * 0.68, 0.030 * S],
    [0, 0.032 * S]
  ], 12);
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
  const legTags = ['rear', 'fl', 'fr'];
  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const tag = legTags[i];
    const dx = Math.sin(ang);
    const dz = Math.cos(ang);

    const legPts = [
      [dx * 0.018 * S, 0.148 * S, dz * 0.018 * S],
      [dx * (L.tripodRadius * 0.45), 0.118 * S, dz * (L.tripodRadius * 0.45)],
      [dx * (L.tripodRadius * 0.82), 0.056 * S, dz * (L.tripodRadius * 0.82)],
      [dx * L.tripodRadius, 0.022 * S, dz * L.tripodRadius]
    ];
    const legGeo = makeTaperedTube(legPts, [0.015 * S, 0.014 * S, 0.0125 * S, 0.0115 * S], 10, 8, {
      profile: 'rect',
      aspect: 1.25,
      normalHint: [0, 1, 0]
    });
    const legMesh = markNamedPart(makeMesh(`stand_tripod_leg_${tag}`, legGeo, matFrame));
    animGroup.add(legMesh);
    legGeo.dispose();

    const foot = makeMesh(`stand_foot_pad_${tag}`, footGeo, matRubber);
    foot.position.set(dx * L.tripodRadius, 0, dz * L.tripodRadius);
    animGroup.add(foot);

    makeStrutBetween(
      `stand_leg_brace_${tag}`,
      [dx * 0.016 * S, 0.070 * S, dz * 0.016 * S],
      [dx * (L.tripodRadius * 0.56), 0.098 * S, dz * (L.tripodRadius * 0.56)],
      0.0075 * S,
      matMetal,
      { parent: animGroup, embed: 0.012 * S }
    );

    const rivet = makeMesh(`stand_leg_rivet_${tag}`, rivetGeo, matMetal);
    rivet.position.set(dx * (L.tripodRadius * 0.56), 0.106 * S, dz * (L.tripodRadius * 0.56));
    animGroup.add(rivet);
  }
  footGeo.dispose();
  rivetGeo.dispose();

  // ---- 2. Telescoping Column, Clutch Collar & Top Yoke ----
  const lowerShaftGeo = makeLatheProfile([
    [0, 0.175 * S],
    [L.rOuter, 0.175 * S],
    [L.rOuter, L.clutchY + 0.015 * S],
    [0, L.clutchY + 0.015 * S]
  ], 14);
  const lowerShaft = markNamedPart(makeMesh('stand_lower_shaft', lowerShaftGeo, matFrame));
  animGroup.add(lowerShaft);
  lowerShaftGeo.dispose();

  const clutchGeo = makeLatheProfile([
    [0, L.clutchY - 0.032 * S],
    [L.rOuter * 1.15, L.clutchY - 0.030 * S],
    [L.rClutch, L.clutchY - 0.018 * S],
    [L.rClutch, L.clutchY + 0.022 * S],
    [L.rClutch * 0.86, L.clutchY + 0.038 * S],
    [L.rInner * 1.25, L.clutchY + 0.044 * S],
    [0, L.clutchY + 0.044 * S]
  ], 14);
  const clutchMesh = markNamedPart(makeMesh('stand_height_clutch', clutchGeo, matFrame));
  animGroup.add(clutchMesh);
  clutchGeo.dispose();

  const clutchRingGeo = makeLatheProfile([
    [0, L.clutchY + 0.022 * S],
    [L.rClutch * 1.05, L.clutchY + 0.024 * S],
    [L.rClutch * 1.05, L.clutchY + 0.036 * S],
    [0, L.clutchY + 0.038 * S]
  ], 14);
  const clutchRing = makeMesh('stand_clutch_ring', clutchRingGeo, matMetal);
  animGroup.add(clutchRing);
  clutchRingGeo.dispose();

  // Rear tension wing-knob on height clutch
  makeStrutBetween('stand_clutch_stem', [0, L.clutchY, -L.rClutch * 0.6], [0, L.clutchY, -L.rClutch - 0.030 * S], 0.0065 * S, matMetal, { parent: animGroup, embed: 0.008 * S });
  const clutchKnob = markNamedPart(makeMesh('stand_clutch_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.018 * S, 0.007 * S, 2, 2.5)), matMetal));
  clutchKnob.position.set(0, L.clutchY, -L.rClutch - 0.032 * S);
  animGroup.add(clutchKnob);

  // Rear cable routing clip on lower shaft for back-3/4 detail
  const cableClip = makeMesh('stand_rear_cable_clip', makeRoundedBox(0.028 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.6), matRubber);
  cableClip.position.set(0, L.clutchY * 0.62, -L.rOuter - 0.008 * S);
  animGroup.add(cableClip);

  // Upper telescoping chrome shaft
  const upperShaftGeo = makeLatheProfile([
    [0, L.clutchY + 0.010 * S],
    [L.rInner, L.clutchY + 0.010 * S],
    [L.rInner, L.hingeY - 0.012 * S],
    [0, L.hingeY - 0.012 * S]
  ], 14);
  const upperShaft = markNamedPart(makeMesh('stand_upper_shaft', upperShaftGeo, matChrome));
  animGroup.add(upperShaft);
  upperShaftGeo.dispose();

  // Top yoke clevis housing at hingeY
  const yokeBase = markNamedPart(makeMesh('stand_top_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.048 * S, 0.010 * S, 2, 2.5)), matFrame));
  yokeBase.position.set(0, L.hingeY - 0.016 * S, -0.010 * S);
  animGroup.add(yokeBase);

  const tiltKnob = makeMesh('stand_tilt_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.044 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matMetal);
  tiltKnob.position.set(0.046 * S, L.hingeY, -0.018 * S);
  animGroup.add(tiltKnob);

  makeStrutBetween('stand_hinge_bolt', [-0.042 * S, L.hingeY, -0.018 * S], [0.046 * S, L.hingeY, -0.018 * S], 0.0085 * S, matMetal, { parent: animGroup, embed: 0.006 * S });

  // ---- 3. Tilting Music Desk (Zeroed lid_pivot -> lid_tilt_offset) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, -0.018 * S], {
    role: 'desk_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 25] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  // Rear mounting boss & twin reinforcement V-ribs on -Z side of desk
  const deskMountBoss = makeMesh('desk_rear_boss', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.036 * S, 0.010 * S, 2, 2.5)), matFrame);
  deskMountBoss.position.set(0, 0.010 * S, 0.008 * S);
  lidOffset.add(deskMountBoss);

  const deskCenterY = 0.068 * S;
  const deskZ = 0.030 * S;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `desk_rear_rib_${tag}`,
      [sgn * 0.026 * S, 0.012 * S, 0.012 * S],
      [sgn * (L.deskW * 0.36), deskCenterY + L.deskH * 0.28, deskZ - 0.004 * S],
      0.008 * S,
      matFrame,
      { parent: lidOffset, embed: 0.008 * S }
    );
  }

  // Primary framed music desk plate (recessed +Z face for crisp lip & zero Z-fighting)
  const deskPlateGeo = makeRecessedPanel(L.deskW, L.deskH, L.deskThick, 0.022 * S, 0.007 * S, 0.007 * S, { upAxis: '+z' });
  const deskPlate = markNamedPart(makeMesh('desk_bookplate', deskPlateGeo, matDesk));
  deskPlate.position.set(0, deskCenterY, deskZ);
  lidOffset.add(deskPlate);
  deskPlateGeo.dispose();

  // Rear brass nameplate badge on -Z back of desk
  const rearBadge = makeMesh('desk_rear_badge', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.034 * S, 0.008 * S, 0.003 * S, 1, 2.6)), matMetal);
  rearBadge.position.set(0, deskCenterY + 0.095 * S, deskZ - L.deskThick * 0.5 - 0.004 * S);
  lidOffset.add(rearBadge);

  // Brass corner accent brackets on desk frame
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.038 * S, L.deskThick + 0.008 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const corner = makeMesh(`desk_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerGeo, matMetal);
      corner.position.set(sx * (L.deskW * 0.5 - 0.012 * S), deskCenterY + sy * (L.deskH * 0.5 - 0.012 * S), deskZ);
      lidOffset.add(corner);
    }
  }
  cornerGeo.dispose();

  // Deep lower book ledge & raised front lip
  const ledgeY = deskCenterY - L.deskH * 0.5 + 0.009 * S;
  const ledgeMesh = markNamedPart(makeMesh('desk_book_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.006 * S, 0.018 * S, L.ledgeD, 0.006 * S, 2, 2.5)), matDesk));
  ledgeMesh.position.set(0, ledgeY, deskZ + L.ledgeD * 0.5 - 0.004 * S);
  lidOffset.add(ledgeMesh);

  const ledgeLip = makeMesh('desk_ledge_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.004 * S, 0.020 * S, 0.010 * S, 0.004 * S, 1, 2.6)), matMetal);
  ledgeLip.position.set(0, ledgeY + 0.011 * S, deskZ + L.ledgeD - 0.008 * S);
  lidOffset.add(ledgeLip);

  // Secondary under-ledge accessory trough (conductor's pencil/rosin shelf)
  const auxShelfY = ledgeY - 0.048 * S;
  const auxShelf = markNamedPart(makeMesh('desk_accessory_tray', makeRoundedBox(L.deskW * 0.62, 0.012 * S, 0.046 * S, 0.004 * S, 1, 2.6), matFrame));
  auxShelf.position.set(0, auxShelfY, deskZ + 0.024 * S);
  lidOffset.add(auxShelf);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `desk_tray_bracket_${tag}`,
      [sgn * (L.deskW * 0.26), ledgeY - 0.002 * S, deskZ + 0.016 * S],
      [sgn * (L.deskW * 0.26), auxShelfY, deskZ + 0.016 * S],
      0.006 * S,
      matMetal,
      { parent: lidOffset, embed: 0.006 * S }
    );

    // Spring-loaded brass page-holder fingers
    const fingerPts = [
      [sgn * (L.deskW * 0.36), ledgeY + 0.008 * S, deskZ + L.ledgeD - 0.016 * S],
      [sgn * (L.deskW * 0.36), ledgeY + 0.042 * S, deskZ + L.ledgeD - 0.014 * S],
      [sgn * (L.deskW * 0.34), ledgeY + 0.068 * S, deskZ + 0.022 * S]
    ];
    const fingerGeo = makeTaperedTube(fingerPts, [0.0045 * S, 0.0042 * S, 0.0038 * S], 8, 6);
    const finger = makeMesh(`desk_page_clip_${tag}`, fingerGeo, matMetal);
    lidOffset.add(finger);
    fingerGeo.dispose();
  }

  // ---- 4. Optional Sheet Music Score & Conductor's Baton ----
  if (hasSheetMusic) {
    const pageW = L.deskW * 0.42;
    const pageH = L.deskH * 0.84;
    const pageThick = 0.007 * S;
    const pageY = ledgeY + 0.012 * S + pageH * 0.5;
    const pageZ = deskZ + L.deskThick * 0.5 + 0.006 * S;

    const scoreDecalMat = makeCanvasDecal('mat_sheet_music_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FBF5E6';
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.strokeStyle = '#D8C9AA';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);

      ctx2d.fillStyle = '#2A231D';
      ctx2d.font = 'bold 26px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SYMPHONY NO. 9', w * 0.5, 62, w - 72);
      ctx2d.font = 'italic 16px serif';
      ctx2d.fillText('Allegro ma non troppo', w * 0.5, 86, w - 84);

      const staffTops = [118, 206, 294, 382];
      const leftX = 42;
      const rightX = w - 42;
      for (let sIdx = 0; sIdx < staffTops.length; sIdx++) {
        const y0 = staffTops[sIdx];
        ctx2d.strokeStyle = '#3B342C';
        ctx2d.lineWidth = 2;
        for (let l = 0; l < 5; l++) {
          const ly = y0 + l * 10;
          ctx2d.beginPath();
          ctx2d.moveTo(leftX, ly);
          ctx2d.lineTo(rightX, ly);
          ctx2d.stroke();
        }
        // Barlines
        for (const bx of [leftX, w * 0.52, rightX]) {
          ctx2d.beginPath();
          ctx2d.moveTo(bx, y0);
          ctx2d.lineTo(bx, y0 + 40);
          ctx2d.stroke();
        }
        // Stylized clef loop
        ctx2d.strokeStyle = '#1D1814';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(leftX + 20, y0 + 22, 11, 0, Math.PI * 1.75);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(leftX + 20, y0 - 8);
        ctx2d.lineTo(leftX + 20, y0 + 48);
        ctx2d.stroke();

        // Musical notes & beams
        ctx2d.fillStyle = '#1D1814';
        const noteCount = 7;
        for (let n = 0; n < noteCount; n++) {
          const nx = leftX + 58 + n * 54;
          const stepOffset = ((n * 3 + sIdx * 2) % 5) * 8;
          const ny = y0 + 36 - stepOffset;
          ctx2d.beginPath();
          ctx2d.ellipse(nx, ny, 7, 5, -0.3, 0, Math.PI * 2);
          ctx2d.fill();
          ctx2d.lineWidth = 2.5;
          ctx2d.beginPath();
          ctx2d.moveTo(nx + 6, ny);
          ctx2d.lineTo(nx + 6, ny - 26);
          ctx2d.stroke();
          if (n % 2 === 0 && n + 1 < noteCount) {
            const nextStep = (((n + 1) * 3 + sIdx * 2) % 5) * 8;
            const ny2 = y0 + 36 - nextStep;
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(nx + 6, ny - 25);
            ctx2d.lineTo(nx + 60, ny2 - 25);
            ctx2d.stroke();
          }
        }
      }
    }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0 });

    const pageGeo = makeRoundedBox(pageW, pageH, pageThick, 0.002 * S, 1, 2.8);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const pageMesh = markNamedPart(makeMesh(`sheet_music_page_${tag}`, pageGeo, matPaper));
      pageMesh.position.set(sgn * (pageW * 0.5 + 0.003 * S), pageY, pageZ + 0.004 * S);
      pageMesh.rotation.y = -sgn * 0.06;
      lidOffset.add(pageMesh);

      mountSurfaceDecal(`sheet_music_score_${tag}`, pageMesh, scoreDecalMat, [pageW * 0.94, pageH * 0.94], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: pageMesh
      });
    }
    pageGeo.dispose();

    // Crimson ribbon bookmark draping cleanly over lower ledge
    const ribbonPts = [
      [0, pageY + pageH * 0.42, pageZ + 0.008 * S],
      [0.006 * S, pageY - pageH * 0.15, pageZ + 0.012 * S],
      [0.012 * S, ledgeY + 0.016 * S, deskZ + L.ledgeD - 0.004 * S],
      [0.016 * S, ledgeY - 0.048 * S, deskZ + L.ledgeD + 0.006 * S]
    ];
    const ribbonGeo = makeTaperedTube(ribbonPts, [0.006 * S, 0.007 * S, 0.008 * S, 0.009 * S], 10, 6, {
      profile: 'ribbon',
      aspect: 0.25,
      normalHint: [0, 0, 1]
    });
    const ribbonMesh = makeMesh('sheet_bookmark_ribbon', ribbonGeo, matRibbon);
    lidOffset.add(ribbonMesh);
    ribbonGeo.dispose();

    // Conductor's baton resting in front ledge groove
    const batonHandleGeo = makeLatheProfile([
      [0, -0.042 * S],
      [0.0065 * S, -0.038 * S],
      [0.0085 * S, -0.018 * S],
      [0.0055 * S, 0.010 * S],
      [0, 0.012 * S]
    ], 10);
    const batonHandle = markNamedPart(makeMesh('conductor_baton_handle', batonHandleGeo, matCork));
    batonHandle.rotation.z = -Math.PI * 0.5;
    batonHandle.position.set(-0.085 * S, ledgeY + 0.016 * S, deskZ + L.ledgeD * 0.62);
    lidOffset.add(batonHandle);
    batonHandleGeo.dispose();

    const batonShaftGeo = makeLatheProfile([
      [0, 0],
      [0.0042 * S, 0],
      [0.0022 * S, 0.23 * S],
      [0, 0.235 * S]
    ], 8);
    const batonShaft = makeMesh('conductor_baton_shaft', batonShaftGeo, matPaper);
    batonShaft.rotation.z = -Math.PI * 0.5;
    batonShaft.position.set(-0.080 * S, ledgeY + 0.016 * S, deskZ + L.ledgeD * 0.62);
    lidOffset.add(batonShaft);
    batonShaftGeo.dispose();
  }

  // ---- 5. Optional Clip-On Orchestral Stand Light ----
  if (hasClipLamp) {
    const topRimY = deskCenterY + L.deskH * 0.5;
    const lampClip = markNamedPart(makeMesh('lamp_clip_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.044 * S, 0.008 * S, 2, 2.5)), matFrame));
    lampClip.position.set(0, topRimY - 0.006 * S, deskZ);
    lidOffset.add(lampClip);

    const lampClipPad = makeMesh('lamp_clip_pad', makeRoundedBox(0.048 * S, 0.014 * S, 0.050 * S, 0.004 * S, 1, 2.6), matMetal);
    lampClipPad.position.set(0, topRimY + 0.010 * S, deskZ);
    lidOffset.add(lampClipPad);

    const goosePts = [
      [0, topRimY + 0.008 * S, deskZ],
      [0, topRimY + 0.085 * S, deskZ - 0.012 * S],
      [0, topRimY + 0.132 * S, deskZ + 0.042 * S],
      [0, topRimY + 0.118 * S, deskZ + 0.112 * S]
    ];
    const gooseGeo = makeTaperedTube(goosePts, [0.0085 * S, 0.0075 * S, 0.007 * S, 0.0075 * S], 12, 8);
    const gooseMesh = markNamedPart(makeMesh('lamp_gooseneck', gooseGeo, matChrome));
    lidOffset.add(gooseMesh);
    gooseGeo.dispose();

    const lampHood = markNamedPart(makeMesh('lamp_led_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.026 * S, 0.044 * S, 0.009 * S, 2, 2.4)), matFrame));
    lampHood.position.set(0, topRimY + 0.114 * S, deskZ + 0.124 * S);
    lampHood.rotation.x = 0.28;
    lidOffset.add(lampHood);

    const lampDiffuser = markNamedPart(makeMesh('lamp_led_diffuser', makeRoundedBox(0.195 * S, 0.010 * S, 0.028 * S, 0.004 * S, 1, 2.6), matGlow, false));
    lampDiffuser.position.set(0, topRimY + 0.101 * S, deskZ + 0.120 * S);
    lampDiffuser.rotation.x = 0.28;
    lidOffset.add(lampDiffuser);
  }

  // ---- 6. Standard Sockets & Analytical Colliders ----
  addSocket('tabletop_center', lidOffset, [0, deskCenterY, deskZ + L.deskThick * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('top_stack', lidOffset, [0, deskCenterY + L.deskH * 0.5 + 0.008 * S, deskZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [L.deskW * 0.28, ledgeY + 0.014 * S, deskZ + L.ledgeD * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider([tripodHub, lowerShaft, upperShaft], {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_stand_desk',
    type: 'box',
    parentNode: lidOffset,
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