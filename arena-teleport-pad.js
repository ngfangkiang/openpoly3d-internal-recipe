// Asset: arena_teleport_pad | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'arena_teleport_pad',
  name: 'Arena Teleport Pad',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gameplay_trigger', 'teleport_pad', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['arena', 'teleport', 'pad', 'portal', 'trigger', 'gameplay', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center standing deck for characters, relics, or warp pickups',
    vfx_origin: 'Center emitter origin for vertical teleport beams or warp bursts',
    slot_1: 'Front-left perimeter mount for arena status beacons or relays',
    slot_2: 'Front-right perimeter mount for arena status beacons or relays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_arena',
      options: ['cyber_arena', 'solar_colosseum', 'void_citadel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    pylonCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasPortalArch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggered: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Cyber Arena Pad',
      values: { colorway: 'cyber_arena', accentColor: '', padRadius: 1.05, pylonCount: 4, hasPortalArch: true, triggered: false, nightMode: false }
    },
    compact_min: {
      label: 'Compact Relay Pad',
      values: { colorway: 'solar_colosseum', accentColor: '', padRadius: 0.85, pylonCount: 3, hasPortalArch: false, triggered: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Void Warp Gate',
      values: { colorway: 'void_citadel', accentColor: '', padRadius: 1.35, pylonCount: 6, hasPortalArch: true, triggered: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Active Surge',
      values: { colorway: 'cyber_arena', accentColor: '#00E5FF', padRadius: 1.10, pylonCount: 4, hasPortalArch: true, triggered: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Colosseum Pad',
      values: { colorway: 'solar_colosseum', accentColor: '#FF9E2C', padRadius: 1.20, pylonCount: 5, hasPortalArch: false, triggered: true, nightMode: false }
    }
  },
  relatedAssets: [
    'arena_jump_pad',
    'arena_capture_beacon',
    'arena_shield_pylon',
    'arena_respawn_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeShockwaveRingGeo, makeFaceted, bakeConvexEdgeHighlight,
    makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
    registerMaterialEffect, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_arena', 'solar_colosseum', 'void_citadel'], 'cyber_arena');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padRadius = clamp(options.padRadius, 0.85, 1.35, 1.05);
  const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
  const hasPortalArch = options.hasPortalArch !== undefined ? Boolean(options.hasPortalArch) : true;
  const triggered = Boolean(options.triggered);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, padRadius, pylonCount, hasPortalArch, triggered, nightMode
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
    cyber_arena: {
      stone: '#48505C',
      chassis: '#CBD4DF',
      frame: '#2B313B',
      metal: '#B8C4D0',
      glow: '#00E5FF',
      ramp: ['#FFFFFF', '#99F6FF', '#0095FF', '#12214A'],
      decalBg: '#1C232E',
      decalTrim: '#D4A24C'
    },
    solar_colosseum: {
      stone: '#6D655A',
      chassis: '#E8DEC8',
      frame: '#3B342E',
      metal: '#D4A24C',
      glow: '#FF9E2C',
      ramp: ['#FFFFFF', '#FFF0A8', '#FF9E2C', '#5C2C08'],
      decalBg: '#2B241D',
      decalTrim: '#E6B84C'
    },
    void_citadel: {
      stone: '#383444',
      chassis: '#5A556E',
      frame: '#211E2B',
      metal: '#9CA6B8',
      glow: '#FF3B6B',
      ramp: ['#FFFFFF', '#FF9EC2', '#FF3B6B', '#380929'],
      decalBg: '#1B1626',
      decalTrim: '#B889E6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_arena;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = padRadius / 1.05;
  const rPlinth = padRadius;
  const plinthH = 0.16 * S;
  const rDeck = rPlinth * 0.68;
  const deckH = 0.055 * S;
  const deckY = plinthH + deckH;
  const rPylonRing = rPlinth * 0.85;
  const pylonH = 0.56 * S;
  const rArch = rPlinth * 1.06;
  const archH = 1.88 * S;
  const archZ = -rPlinth * 0.34;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, rPlinth, plinthH, rDeck, deckH, deckY,
    rPylonRing, pylonH, rArch, archH, archZ, smoothVal
  });

  const dayCoreInt = triggered ? 0.95 : 0.42;
  const nightCoreInt = triggered ? 1.80 : 1.25;
  const dayHoloInt = triggered ? 0.90 : 0.48;
  const nightHoloInt = triggered ? 1.65 : 1.15;

  const matStone = makeMat('mat_pad_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matChassis = makeMat('mat_pad_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_pad_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.70, metalness: 0.18,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matCore = makeMat('mat_pad_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? nightCoreInt : dayCoreInt,
    dayEmissive: glowHex, dayEmissiveIntensity: dayCoreInt,
    nightEmissive: glowHex, nightEmissiveIntensity: nightCoreInt,
    nightUseAccent: true
  });

  const texHolo = makeVfxAlphaGradient('arcane_glyph_band', {
    size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp
  });
  const matHolo = makeMat('mat_pad_holo', 'emissive_core', {
    color: '#FFFFFF', map: texHolo, alphaTest: 0.35, side: THREE.DoubleSide,
    roughness: 0.18, metalness: 0.0,
    emissive: glowHex, emissiveIntensity: nightMode ? nightHoloInt : dayHoloInt,
    dayEmissive: glowHex, dayEmissiveIntensity: dayHoloInt,
    nightEmissive: glowHex, nightEmissiveIntensity: nightHoloInt,
    nightUseAccent: true
  });
  registerMaterialEffect(matHolo, {
    scrollUV: [triggered ? 0.55 : 0.28, 0],
    pulseHz: triggered ? 2.0 : 1.1,
    pulseAmpRange: [0.75, 1.32]
  });

  const matPadDecal = makeCanvasDecal('mat_pad_deck_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.decalTrim;
    ctx2d.lineWidth = 5;
    ctx2d.setLineDash([18, 12]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.33, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(a) * w * 0.25, cy + Math.sin(a) * h * 0.25);
      ctx2d.rotate(a + Math.PI * 0.5);
      ctx2d.fillStyle = i % 2 === 0 ? glowHex : pal.decalTrim;
      ctx2d.beginPath();
      ctx2d.moveTo(0, -14);
      ctx2d.lineTo(10, 10);
      ctx2d.lineTo(-10, 10);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }

    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WARP-01', cx, cy + h * 0.37, w * 0.44);
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.38, metalness: 0.16,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matManifoldDecal = makeCanvasDecal('mat_pad_manifold_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E28';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalTrim;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(20, 22, w * 0.52, 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TP-SYNC OK', 20, h * 0.68, w - 40);
  }, {
    width: 256, height: 128, transparent: false,
    roughness: 0.30, metalness: 0.20,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.90 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.90,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_arena;
    const gHex = rHex(applied.accentColor, p.glow);
    const isTrig = Boolean(applied.triggered);
    if (matByName.mat_pad_stone) matByName.mat_pad_stone.color.set(p.stone);
    if (matByName.mat_pad_chassis) matByName.mat_pad_chassis.color.set(p.chassis);
    if (matByName.mat_pad_frame) matByName.mat_pad_frame.color.set(p.frame);
    if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
    if (matByName.mat_pad_core) {
      matByName.mat_pad_core.color.set(gHex);
      setDayEmissive(matByName.mat_pad_core, gHex, isTrig ? 0.95 : 0.42);
      setNightEmissive(matByName.mat_pad_core, gHex, isTrig ? 1.80 : 1.25);
    }
    if (matByName.mat_pad_holo) {
      setDayEmissive(matByName.mat_pad_holo, gHex, isTrig ? 0.90 : 0.48);
      setNightEmissive(matByName.mat_pad_holo, gHex, isTrig ? 1.65 : 1.15);
    }
    if (matByName.mat_pad_deck_decal) {
      setDayEmissive(matByName.mat_pad_deck_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_pad_deck_decal, gHex, 0.85);
    }
    if (matByName.mat_pad_manifold_decal) {
      setDayEmissive(matByName.mat_pad_manifold_decal, gHex, 0.24);
      setNightEmissive(matByName.mat_pad_manifold_decal, gHex, 0.90);
    }
  });

  // 1. Primary Massing: Stepped Arena Plinth & Collar Skirt
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 1.04, 0],
    [L.rPlinth * 1.04, L.plinthH * 0.28],
    [L.rPlinth * 0.98, L.plinthH * 0.42],
    [L.rPlinth * 0.98, L.plinthH * 0.78],
    [L.rPlinth * 0.91, L.plinthH],
    [0, L.plinthH]
  ], 24);
  const plinthMesh = markNamedPart(makeMesh('pad_plinth_base', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = makeLatheProfile([
    [L.rDeck * 1.01, L.plinthH - 0.012 * S],
    [L.rDeck * 1.12, L.plinthH - 0.012 * S],
    [L.rDeck * 1.14, L.plinthH + 0.036 * S],
    [L.rDeck * 1.04, L.plinthH + 0.044 * S],
    [L.rDeck * 1.01, L.plinthH + 0.022 * S],
    [L.rDeck * 1.01, L.plinthH - 0.012 * S]
  ], 24);
  const collarMesh = markNamedPart(makeMesh('pad_deck_collar', collarGeo, matFrame));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Outer armored bumper pads around the plinth perimeter
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.095 * S, 0.14 * S, 0.018 * S, 2, L.smoothVal, 0.90));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let b = 0; b < 8; b++) {
    const ang = (b / 8) * Math.PI * 2 + Math.PI / 8;
    const bx = Math.sin(ang) * L.rPlinth * 0.97;
    const bz = Math.cos(ang) * L.rPlinth * 0.97;
    const bumper = makeMesh(`pad_bumper_${b + 1}`, bumperGeo, matChassis);
    bumper.position.set(bx, 0.056 * S, bz);
    bumper.rotation.y = ang;
    animGroup.add(bumper);

    const bolt = makeMesh(`pad_bumper_bolt_${b + 1}`, rivetGeo, matMetal);
    bolt.position.set(Math.sin(ang) * (L.rPlinth * 1.03), 0.062 * S, Math.cos(ang) * (L.rPlinth * 1.03));
    animGroup.add(bolt);
  }
  bumperGeo.dispose();

  // 2. Front Entry Ramp (+Z) & Rear Power Manifold (-Z) for directional clarity and back-3/4 detail
  const rampW = 0.64 * S;
  const rampLen = 0.34 * S;
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [rampLen, 0],
    [rampLen, 0.022 * S],
    [0.03 * S, L.plinthH + 0.008 * S],
    [0, L.plinthH + 0.008 * S]
  ], rampW, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const rampMesh = markNamedPart(makeMesh('pad_front_ramp', rampGeo, matFrame));
  rampMesh.position.set(0, 0, L.rPlinth * 0.88);
  animGroup.add(rampMesh);
  rampGeo.dispose();

  const treadGeo = makeRoundedBox(rampW * 0.78, 0.014 * S, 0.032 * S, 0.005 * S, 1, 2.6);
  for (let t = 0; t < 3; t++) {
    const frac = (t + 0.5) / 3;
    const tread = makeMesh(`pad_ramp_tread_${t + 1}`, treadGeo, t === 1 ? matCore : matMetal, t !== 1);
    tread.position.set(0, (1 - frac) * (L.plinthH * 0.86) + 0.024 * S, L.rPlinth * 0.90 + frac * rampLen * 0.82);
    tread.rotation.x = Math.atan2(L.plinthH, rampLen);
    animGroup.add(tread);
  }
  treadGeo.dispose();

  const manifoldW = 0.52 * S;
  const manifoldH = 0.28 * S;
  const manifoldD = 0.22 * S;
  const manifoldGeo = makeRecessedPanel(manifoldW, manifoldH, manifoldD, 0.042 * S, 0.036 * S, 0.014 * S, { upAxis: '-z' });
  const manifoldMesh = markNamedPart(makeMesh('pad_rear_manifold', manifoldGeo, matChassis));
  manifoldMesh.position.set(0, L.plinthH * 0.5 + manifoldH * 0.32, -(L.rPlinth * 0.94));
  animGroup.add(manifoldMesh);
  manifoldGeo.dispose();

  mountSurfaceDecal('pad_rear_telemetry', manifoldMesh, matManifoldDecal, [manifoldW * 0.70, manifoldH * 0.48], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.036 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Asymmetric power relay canister on back-right for hero silhouette interest
  const canisterGeo = makeLatheProfile([
    [0, 0], [0.075 * S, 0], [0.082 * S, 0.03 * S], [0.082 * S, 0.22 * S],
    [0.068 * S, 0.26 * S], [0.032 * S, 0.28 * S], [0, 0.28 * S]
  ], 14);
  const canister = markNamedPart(makeMesh('pad_aux_canister', canisterGeo, matMetal));
  canister.position.set(-manifoldW * 0.56, L.plinthH * 0.35, -(L.rPlinth * 0.92));
  animGroup.add(canister);
  canisterGeo.dispose();

  const cableGeo = makeTaperedTube([
    [-manifoldW * 0.56, L.plinthH * 0.35 + 0.25 * S, -(L.rPlinth * 0.92)],
    [-manifoldW * 0.38, L.plinthH * 0.35 + 0.30 * S, -(L.rPlinth * 0.90)],
    [-manifoldW * 0.22, L.plinthH * 0.5 + manifoldH * 0.48, -(L.rPlinth * 0.88)]
  ], [0.022 * S, 0.020 * S, 0.022 * S], 10, 8);
  animGroup.add(makeMesh('pad_aux_cable', cableGeo, matFrame));
  cableGeo.dispose();

  // 3. Center Interactive Pressure Plate (prismatic_slide) + Circular Decal + Lens Dome
  const padPlatePivot = markNamedPart(mountPivotAtLocal('pad_plate_pivot', animGroup, [0, L.plinthH, 0], {
    role: 'pressure_plate',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.035 * S, 0] },
    defaultOpenRatio: triggered ? 0.65 : 0.0
  }));
  const padPlateOffset = makeOffsetGroup(padPlatePivot, 'pad_plate_offset', {
    pos: [0, triggered ? -0.022 * S : 0, 0]
  });

  const deckGeo = makeLatheProfile([
    [0, -0.015 * S],
    [L.rDeck * 0.98, -0.015 * S],
    [L.rDeck, 0.012 * S],
    [L.rDeck * 0.96, L.deckH],
    [0, L.deckH]
  ], 28);
  const deckMesh = markNamedPart(makeMesh('pad_standing_deck', deckGeo, matChassis));
  padPlateOffset.add(deckMesh);
  deckGeo.dispose();

  const decalDia = L.rDeck * 1.72;
  mountSurfaceDecal('pad_deck_rune', deckMesh, matPadDecal, [decalDia, decalDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: padPlateOffset
  });

  const bezelGeo = makeLatheProfile([
    [0.14 * S, L.deckH - 0.008 * S],
    [0.24 * S, L.deckH - 0.008 * S],
    [0.23 * S, L.deckH + 0.024 * S],
    [0.16 * S, L.deckH + 0.028 * S],
    [0.14 * S, L.deckH + 0.010 * S],
    [0.14 * S, L.deckH - 0.008 * S]
  ], 20);
  padPlateOffset.add(makeMesh('pad_center_bezel', bezelGeo, matMetal));
  bezelGeo.dispose();

  const innerEmitterGeo = makeLatheProfile([
    [0, L.deckH - 0.006 * S],
    [0.15 * S, L.deckH - 0.006 * S],
    [0.13 * S, L.deckH + 0.022 * S],
    [0, L.deckH + 0.032 * S]
  ], 18);
  padPlateOffset.add(makeMesh('pad_center_emitter', innerEmitterGeo, matCore, false));
  innerEmitterGeo.dispose();

  const lensGeo = new THREE.SphereGeometry(0.175 * S, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.48);
  const lensMesh = markNamedPart(makeMesh('pad_center_lens', lensGeo, matGlass, false));
  lensMesh.position.set(0, L.deckH + 0.004 * S, 0);
  padPlateOffset.add(lensMesh);
  lensGeo.dispose();

  // 4. Perimeter Emitter Pylons (3..6, driven by pylonCount)
  const pylonFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.08 * S, 0.22 * S, 0.016 * S, 2, L.smoothVal));
  const pylonBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, L.pylonH, 0.165 * S, 0.022 * S, 2, L.smoothVal, 0.72));
  const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, 0.14 * S, 0.016 * S, 2, L.smoothVal));
  const pylonCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));

  for (let i = 0; i < pylonCount; i++) {
    const ang = (i + 0.5) * ((Math.PI * 2) / pylonCount);
    const px = Math.sin(ang) * L.rPylonRing;
    const pz = Math.cos(ang) * L.rPylonRing;

    const foot = makeMesh(`pad_pylon_foot_${i + 1}`, pylonFootGeo, matFrame);
    foot.position.set(px, L.plinthH + 0.022 * S, pz);
    foot.rotation.y = ang;
    animGroup.add(foot);

    const body = markNamedPart(makeMesh(`pad_pylon_body_${i + 1}`, pylonBodyGeo, matChassis));
    body.position.set(px, L.plinthH + 0.04 * S + L.pylonH * 0.5, pz);
    body.rotation.y = ang;
    animGroup.add(body);

    const cap = makeMesh(`pad_pylon_cap_${i + 1}`, pylonCapGeo, matMetal);
    cap.position.set(px * 0.96, L.plinthH + 0.05 * S + L.pylonH, pz * 0.96);
    cap.rotation.y = ang;
    animGroup.add(cap);

    const crystal = makeMesh(`pad_pylon_crystal_${i + 1}`, pylonCrystalGeo, matCore, false);
    crystal.position.set(px * 0.89, L.plinthH + 0.05 * S + L.pylonH + 0.02 * S, pz * 0.89);
    crystal.rotation.set(0.25, ang, 0.25);
    animGroup.add(crystal);

    const conduitGeo = makeTaperedTube([
      [px * 0.98, L.plinthH + L.pylonH * 0.62, pz * 0.98],
      [px * 0.86, L.plinthH + L.pylonH * 0.34, pz * 0.86],
      [px * 0.81, L.plinthH - 0.01 * S, pz * 0.81]
    ], [0.022 * S, 0.020 * S, 0.024 * S], 10, 8);
    animGroup.add(makeMesh(`pad_pylon_conduit_${i + 1}`, conduitGeo, matMetal));
    conduitGeo.dispose();
  }
  pylonFootGeo.dispose();
  pylonBodyGeo.dispose();
  pylonCapGeo.dispose();
  pylonCrystalGeo.dispose();
  rivetGeo.dispose();

  // 5. Optional Overhead Arena Portal Arch (hasPortalArch)
  let archColliderTargets = [];
  if (hasPortalArch) {
    const legHalfX = L.rArch * 0.90;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.26 * S, 0.36 * S, 0.024 * S, 2, L.smoothVal, 0.84));
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.archH * 0.66, 0.22 * S, 0.026 * S, 2, L.smoothVal, 0.82));

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const buttress = makeMesh(`pad_arch_buttress_${side}`, buttressGeo, matStone);
      buttress.position.set(sx * legHalfX, 0.13 * S, L.archZ);
      animGroup.add(buttress);
      archColliderTargets.push(buttress);

      const bridge = makeStrutBetween(
        `pad_arch_bridge_${side}`,
        [sx * legHalfX, 0.08 * S, L.archZ],
        [sx * L.rPlinth * 0.86, 0.08 * S, L.archZ * 0.85],
        [0.065 * S, 0.065 * S],
        matFrame,
        { embed: 0.025 * S, parent: animGroup }
      );
      archColliderTargets.push(bridge);

      const pillar = markNamedPart(makeMesh(`pad_arch_pillar_${side}`, pillarGeo, matChassis));
      pillar.position.set(sx * legHalfX, 0.22 * S + L.archH * 0.33, L.archZ);
      animGroup.add(pillar);
      archColliderTargets.push(pillar);

      const stripGeo = makeRoundedBox(0.032 * S, L.archH * 0.44, 0.042 * S, 0.008 * S, 1, 2.4);
      const strip = makeMesh(`pad_arch_strip_${side}`, stripGeo, matCore, false);
      strip.position.set(sx * (legHalfX - 0.088 * S), 0.26 * S + L.archH * 0.34, L.archZ);
      animGroup.add(strip);
      stripGeo.dispose();
    }
    buttressGeo.dispose();
    pillarGeo.dispose();

    const archSpanPts = [];
    const spanSteps = 12;
    const archSpringY = 0.22 * S + L.archH * 0.62;
    const archPeakY = L.archH;
    for (let k = 0; k <= spanSteps; k++) {
      const u = k / spanSteps;
      const theta = Math.PI * (1 - u);
      const ax = Math.cos(theta) * legHalfX;
      const ay = archSpringY + Math.sin(theta) * (archPeakY - archSpringY);
      archSpanPts.push([ax, ay, L.archZ]);
    }
    const archBeamGeo = makeTaperedTube(archSpanPts, 0.105 * S, 20, 10, { profile: 'rect', aspect: 1.15, normalHint: [0, 0, 1] });
    const archBeam = markNamedPart(makeMesh('pad_arch_crown_beam', archBeamGeo, matChassis));
    animGroup.add(archBeam);
    archColliderTargets.push(archBeam);
    archBeamGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.24 * S, 0.28 * S, 0.028 * S, 2, L.smoothVal, 0.88));
    const keystone = markNamedPart(makeMesh('pad_arch_keystone', keystoneGeo, matFrame));
    keystone.position.set(0, archPeakY, L.archZ);
    animGroup.add(keystone);
    archColliderTargets.push(keystone);
    keystoneGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0)));
    const crownGem = makeMesh('pad_arch_crown_gem', crownGemGeo, matCore, false);
    crownGem.position.set(0, archPeakY - 0.02 * S, L.archZ + 0.135 * S);
    animGroup.add(crownGem);
    crownGemGeo.dispose();

    // Asymmetric telemetry antenna on upper-left arch shoulder
    const mast = makeStrutBetween(
      'pad_arch_antenna_mast',
      [legHalfX * 0.56, archSpringY + (archPeakY - archSpringY) * 0.78, L.archZ],
      [legHalfX * 0.62, archPeakY + 0.28 * S, L.archZ],
      [0.020 * S, 0.011 * S],
      matMetal,
      { embed: 0.025 * S, parent: animGroup }
    );
    archColliderTargets.push(mast);
    const beaconTip = makeMesh('pad_arch_antenna_tip', new THREE.SphereGeometry(0.032 * S, 10, 8), matCore, false);
    beaconTip.position.set(legHalfX * 0.62, archPeakY + 0.29 * S, L.archZ);
    animGroup.add(beaconTip);
  }

  // 6. Spinning Holographic Ring & Floating Energy Core (glTF-safe MASK + opaque core)
  const ringPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.deckY + (triggered ? 0.34 : 0.16) * S, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: triggered ? 30 : 14, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.85 }
  }));

  for (let a = 0; a < 3; a++) {
    const arcGeo = makeShockwaveRingGeo(L.rDeck * 0.78, L.rDeck * 0.96, 0.11 * S, {
      arcDeg: 96, startDeg: a * 120, waveCount: 2
    });
    const arcMesh = makeMesh(`pad_holo_arc_${a + 1}`, arcGeo, matHolo, false);
    arcMesh.userData.allowFloat = true;
    ringPivot.add(arcMesh);
    arcGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.deckY + (triggered ? 0.68 : 0.44) * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: triggered ? -36 : -18, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 1.1 }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.115 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('pad_warp_crystal', coreCrystalGeo, matCore, false));
  coreCrystal.scale.set(0.85, 1.35, 0.85);
  coreCrystal.userData.allowFloat = true;
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const gimbalGeo = new THREE.TorusGeometry(0.185 * S, 0.014 * S, 8, 20);
  const gimbalA = makeMesh('pad_core_gimbal_a', gimbalGeo, matMetal, false);
  gimbalA.rotation.set(0.55, 0.2, 0.35);
  gimbalA.userData.allowFloat = true;
  corePivot.add(gimbalA);

  const gimbalB = makeMesh('pad_core_gimbal_b', gimbalGeo, matMetal, false);
  gimbalB.rotation.set(-0.65, 0.85, -0.30);
  gimbalB.userData.allowFloat = true;
  corePivot.add(gimbalB);
  gimbalGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', padPlateOffset, [0, L.deckH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'character_rider']
  });
  addSocket('vfx_origin', animGroup, [0, L.deckY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [L.rPlinth * 0.72, L.plinthH, L.rPlinth * 0.56], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.rPlinth * 0.72, L.plinthH, L.rPlinth * 0.56], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, collarMesh, rampMesh, manifoldMesh, deckMesh], {
    name: 'col_pad_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasPortalArch && archColliderTargets.length > 0) {
    addAutoCollider(archColliderTargets, {
      name: 'col_pad_portal_arch',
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