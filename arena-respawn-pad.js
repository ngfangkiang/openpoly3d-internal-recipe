// Asset: arena_respawn_pad | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Stylized esports arena respawn pad with articulated elevator platen, override lever, counter-rotating emitter ring & optional holo gantry.

export const meta = {
  id: 'arena_respawn_pad',
  name: 'Arena Respawn Pad',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'spawn_point', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['arena', 'respawn', 'pad', 'trigger', 'esports', 'scifi', 'teleporter'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center surface of the respawn platen for spawning characters, pickups, or status VFX',
    interior_socket: 'Recessed central emitter well for core energy or holographic beam VFX',
    slot_1: 'Rear power conduit port for linking arena floor cables or energy pipes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'esports_cyan',
      options: ['esports_cyan', 'crimson_blitz', 'solar_vanguard']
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
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    pylonCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 2
    },
    hasHoloArch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    activeState: {
      type: 'number',
      group: 'state',
      default: 0.5,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Esports Cyan Pad',
      values: { colorway: 'esports_cyan', accentColor: '', padRadius: 1.05, pylonCount: 4, hasHoloArch: true, activeState: 0.5, nightMode: false }
    },
    compact_min: {
      label: 'Compact Low-Profile Pad',
      values: { colorway: 'solar_vanguard', accentColor: '', padRadius: 0.80, pylonCount: 0, hasHoloArch: false, activeState: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Crimson Arena Pad',
      values: { colorway: 'crimson_blitz', accentColor: '', padRadius: 1.35, pylonCount: 6, hasHoloArch: true, activeState: 1.0, nightMode: false }
    },
    night_or_state: {
      label: 'Overcharged Night Pad',
      values: { colorway: 'esports_cyan', accentColor: '#00E5FF', padRadius: 1.15, pylonCount: 4, hasHoloArch: true, activeState: 1.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Six-Pylon Ring',
      values: { colorway: 'solar_vanguard', accentColor: '#FF9E2C', padRadius: 1.10, pylonCount: 6, hasHoloArch: false, activeState: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'arena_jump_pad',
    'tactical_supply_terminal',
    'energy_barrier_pylon',
    'checkpoint_beacon_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeShockwaveRingGeo, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, makeVfxAlphaGradient,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['esports_cyan', 'crimson_blitz', 'solar_vanguard'], 'esports_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padRadius = clamp(options.padRadius, 0.80, 1.35, 1.05);
  const pylonCountRaw = clampInt(options.pylonCount, 0, 6, 4);
  const pylonCount = pylonCountRaw - (pylonCountRaw % 2);
  const hasHoloArch = options.hasHoloArch !== undefined ? Boolean(options.hasHoloArch) : true;
  const activeState = clamp(options.activeState, 0.0, 1.0, 0.5);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, padRadius, pylonCount, hasHoloArch, activeState, nightMode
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
    esports_cyan:   { chassis: '#475160', armor: '#2B5B84', rubber: '#262B33', metal: '#B4C0CE', brass: '#D4A24C', glow: '#00E5FF', ramp: ['#FFFFFF', '#99F6FF', '#00B8FF', '#0A3B5C'] },
    crimson_blitz:  { chassis: '#4A464E', armor: '#9E2A3B', rubber: '#252329', metal: '#B8C0CA', brass: '#DFAA4E', glow: '#FF3B6B', ramp: ['#FFFFFF', '#FFA8C0', '#FF3B6B', '#5E0B22'] },
    solar_vanguard: { chassis: '#50565E', armor: '#C97A2B', rubber: '#282C30', metal: '#BAC4CE', brass: '#E2B454', glow: '#FF9E2C', ramp: ['#FFFFFF', '#FFE49E', '#FF9E2C', '#5E3208'] }
  };
  const pal = PALETTES[colorway] || PALETTES.esports_cyan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = padRadius / 1.05;
  const rBase = padRadius;
  const baseH = 0.14 * S;
  const footH = 0.024 * S;
  const shroudH = 0.055 * S;
  const rShroud = rBase * 0.84;
  const rPlaten = rBase * 0.68;
  const platenH = 0.056 * S;
  const platenRestY = footH + baseH + 0.014 * S;
  const rRingInner = rPlaten * 0.56;
  const rRingOuter = rPlaten * 0.74;
  const rCore = 0.085 * S;
  const archH = 1.18 * S;
  const consoleX = rBase * 0.56;
  const consoleZ = rBase * 0.66;
  const L = strictLayout({
    S, rBase, baseH, footH, shroudH, rShroud, rPlaten, platenH, platenRestY,
    rRingInner, rRingOuter, rCore, archH, consoleX, consoleZ
  });

  const matChassis = makeMat('mat_pad_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.78,
    metalness: 0.06,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matArmor = makeMat('mat_pad_armor', 'secondary_trim', {
    color: pal.armor,
    roughness: 0.44,
    metalness: 0.12,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_pad_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_pad_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
    color: '#A8E6FF',
    roughness: 0.10,
    metalness: 0.18,
    transparent: true,
    opacity: 0.40,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_pad_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.35 + activeState * 0.45,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.35 + activeState * 0.45,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  registerMaterialEffect(matEmissive, { pulseHz: 1.2, pulseAmpRange: [0.78, 1.28] });

  const holoTex = makeVfxAlphaGradient('rune_ring', {
    size: 256,
    steps: 4,
    wrap: 'repeat',
    colorRamp: pal.ramp
  });
  const matHolo = makeMat('mat_pad_holo', 'emissive_core', {
    color: '#FFFFFF',
    map: holoTex,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.18,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.45 + activeState * 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.45 + activeState * 0.35,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matHolo, { scrollUV: [0.18, 0], pulseHz: 1.4, pulseAmpRange: [0.8, 1.25] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.esports_cyan;
    const gHex = rHex(applied.accentColor, p.glow);
    const act = clamp(applied.activeState, 0, 1, 0.5);
    if (matByName.mat_pad_chassis) matByName.mat_pad_chassis.color.set(p.chassis);
    if (matByName.mat_pad_armor) matByName.mat_pad_armor.color.set(p.armor);
    if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubber);
    if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
    if (matByName.mat_pad_brass) matByName.mat_pad_brass.color.set(p.brass);
    if (matByName.mat_pad_emissive) {
      matByName.mat_pad_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_pad_emissive, gHex, 0.35 + act * 0.45);
      setNightEmissive(matByName.mat_pad_emissive, gHex, 1.65);
    }
    if (matByName.mat_pad_holo) {
      setDayEmissive(matByName.mat_pad_holo, gHex, 0.45 + act * 0.35);
      setNightEmissive(matByName.mat_pad_holo, gHex, 1.45);
    }
  });

  // ---- Primary Massing: Octagonal Heavy Plinth, Rubber Bumpers & Outer Shroud ----
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rBase, Math.sin(a) * L.rBase]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.022 * S, {
    axis: 'y',
    cornerRadius: 0.06 * S,
    cornerSegments: 2,
    bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('pad_base_plinth', plinthGeo, matChassis));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bumperGeo = makeRoundedBox(0.18 * S, L.footH + 0.042 * S, 0.14 * S, 0.016 * S, 2, 2.3);
  const rivetGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.014 * S, 8);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const bx = Math.cos(a) * (L.rBase - 0.04 * S);
    const bz = Math.sin(a) * (L.rBase - 0.04 * S);
    const bumper = makeMesh(`pad_bumper_${i + 1}`, bumperGeo, matRubber);
    bumper.position.set(bx, (L.footH + 0.042 * S) * 0.5, bz);
    bumper.rotation.y = -a + Math.PI * 0.5;
    animGroup.add(bumper);

    const rivet = makeMesh(`pad_rim_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(a) * (L.rBase * 0.89), L.footH + L.baseH + 0.004 * S, Math.sin(a) * (L.rBase * 0.89));
    animGroup.add(rivet);
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  const shroudPts = [
    [0, 0],
    [L.rShroud, 0],
    [L.rShroud, L.shroudH * 0.55],
    [L.rShroud - 0.032 * S, L.shroudH],
    [L.rPlaten + 0.032 * S, L.shroudH],
    [L.rPlaten + 0.018 * S, L.shroudH * 0.30],
    [0, L.shroudH * 0.30]
  ];
  const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile(shroudPts, 24, null, 38));
  const shroudMesh = markNamedPart(makeMesh('pad_outer_shroud', shroudGeo, matArmor));
  shroudMesh.position.set(0, L.footH + L.baseH - 0.008 * S, 0);
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  // ---- Front (+Z) & Rear (-Z) Entry Ramps with Recessed Tread Bars ----
  const rampW = 0.58 * S;
  const rampD = 0.30 * S;
  const rampH = L.footH + L.baseH - 0.012 * S;
  const rampProfile = [
    [-rampD * 0.5, 0],
    [rampD * 0.5, 0],
    [rampD * 0.5, 0.022 * S],
    [-rampD * 0.38, rampH],
    [-rampD * 0.5, rampH]
  ];
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampProfile, rampW, 0.012 * S, {
    axis: 'x',
    cornerRadius: 0.012 * S,
    bevelSegments: 2
  }));
  const treadGeo = makeRoundedBox(rampW * 0.78, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.4);

  for (const [tag, dirZ] of [['front', 1], ['rear', -1]]) {
    const ramp = markNamedPart(makeMesh(`pad_ramp_${tag}`, rampGeo, matArmor));
    ramp.position.set(0, 0, dirZ * (L.rBase * 0.90 + rampD * 0.32));
    if (dirZ < 0) ramp.rotation.y = Math.PI;
    animGroup.add(ramp);

    for (let t = 0; t < 3; t++) {
      const frac = 0.24 + t * 0.24;
      const tread = makeMesh(`pad_ramp_${tag}_tread_${t + 1}`, treadGeo, matRubber);
      tread.position.set(
        0,
        rampH * (1 - frac) + 0.014 * S,
        dirZ * (L.rBase * 0.90 + rampD * (frac - 0.16))
      );
      tread.rotation.x = dirZ * Math.atan2(rampH - 0.022 * S, rampD * 0.88);
      animGroup.add(tread);
    }
  }
  rampGeo.dispose();
  treadGeo.dispose();

  // ---- Articulated Platen (Prismatic Slide) + Deck Decal + Emitter Ring + Core ----
  const platenPivot = markNamedPart(mountPivotAtLocal('pad_platen_pivot', animGroup, [0, L.platenRestY, 0], {
    role: 'platen_elevator',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.03 * S, 0.05 * S] },
    defaultOpenRatio: activeState
  }));
  const platenOffset = makeOffsetGroup(platenPivot, 'pad_platen_offset', {
    pos: [0, (activeState - 0.3) * 0.045 * S, 0]
  });

  const platenPts = [
    [0, -0.028 * S],
    [L.rPlaten * 0.92, -0.028 * S],
    [L.rPlaten, 0],
    [L.rPlaten, L.platenH * 0.72],
    [L.rPlaten - 0.024 * S, L.platenH],
    [L.rCore + 0.042 * S, L.platenH],
    [L.rCore + 0.022 * S, L.platenH * 0.25],
    [0, L.platenH * 0.25]
  ];
  const platenGeo = bakeConvexEdgeHighlight(makeLatheProfile(platenPts, 28, null, 38));
  const platenDeck = markNamedPart(makeMesh('pad_platen_deck', platenGeo, matChassis));
  platenOffset.add(platenDeck);
  platenGeo.dispose();

  const matDeckDecal = makeCanvasDecal('mat_pad_deck_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E242D';
    ctx2d.lineWidth = 22;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.setLineDash([34, 18]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.27, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let k = 0; k < 4; k++) {
      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(k * Math.PI * 0.5);
      ctx2d.fillStyle = '#E6EEF7';
      ctx2d.beginPath();
      ctx2d.moveTo(0, -w * 0.37);
      ctx2d.lineTo(18, -w * 0.31);
      ctx2d.lineTo(-18, -w * 0.31);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }

    ctx2d.fillStyle = '#E6EEF7';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RESPAWN', cx, cy + w * 0.34, w * 0.38);
  }, { size: 512, clipCircle: true, roughness: 0.38, metalness: 0.15 });

  mountSurfaceDecal('pad_deck_decal', platenDeck, matDeckDecal, [L.rPlaten * 1.66, L.rPlaten * 1.66], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: platenOffset
  });

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.068 * S, 0.006 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI * 0.5 + Math.PI * 0.25;
    const lug = makeMesh(`pad_brass_contact_${i + 1}`, lugGeo, matBrass);
    lug.position.set(Math.cos(a) * (L.rPlaten * 0.88), L.platenH + 0.006 * S, Math.sin(a) * (L.rPlaten * 0.88));
    lug.rotation.y = -a + Math.PI * 0.5;
    platenOffset.add(lug);
  }
  lugGeo.dispose();

  // ---- Rotating Inner Emitter Ring ----
  const ringPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', platenOffset, [0, L.platenH + 0.006 * S, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 20, spinAxis: 'y' }
  }));

  const arcFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.020 * S, 0.052 * S, 0.006 * S, 1, 2.4));
  const arcGlowGeo = makeRoundedBox(0.16 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI * 0.5;
    const rMid = (L.rRingInner + L.rRingOuter) * 0.5;
    const frame = makeMesh(`pad_emitter_seg_${i + 1}`, arcFrameGeo, matMetal);
    frame.position.set(Math.cos(a) * rMid, 0.008 * S, Math.sin(a) * rMid);
    frame.rotation.y = -a + Math.PI * 0.5;
    ringPivot.add(frame);

    const glowStrip = makeMesh(`pad_emitter_glow_${i + 1}`, arcGlowGeo, matEmissive, false);
    glowStrip.position.set(Math.cos(a) * rMid, 0.018 * S, Math.sin(a) * rMid);
    glowStrip.rotation.y = -a + Math.PI * 0.5;
    ringPivot.add(glowStrip);
  }
  arcFrameGeo.dispose();
  arcGlowGeo.dispose();

  // ---- Central Energy Core & Protective Armored Lens ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', platenOffset, [0, L.platenH * 0.58, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.9 }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.62, 0)));
  const coreCrystal = markNamedPart(makeMesh('pad_core_crystal', coreGeo, matEmissive, false));
  coreCrystal.position.set(0, 0.012 * S, 0);
  coreCrystal.scale.set(1, 0.72, 1);
  coreCrystal.userData.allowFloat = true;
  corePivot.add(coreCrystal);
  coreGeo.dispose();

  const lensPts = [
    [0, 0.028 * S],
    [L.rCore * 0.55, 0.024 * S],
    [L.rCore * 0.96, 0.010 * S],
    [L.rCore * 1.12, -0.012 * S],
    [0, -0.012 * S]
  ];
  const lensGeo = makeLatheProfile(lensPts, 20, null, 45);
  const coreLens = markNamedPart(makeMesh('pad_core_lens', lensGeo, matGlass, false));
  coreLens.position.set(0, L.platenH - 0.004 * S, 0);
  platenOffset.add(coreLens);
  lensGeo.dispose();

  if (activeState > 0.05) {
    const holoGeo = makeShockwaveRingGeo(L.rPlaten * 0.52, L.rPlaten * 0.82, 0.035 * S, {
      radialSeg: 28,
      ringSeg: 2,
      waveCount: 4,
      waveAmp: 0.008 * S,
      vfxFadeEnds: false
    });
    const holoRing = markNamedPart(makeMesh('pad_holo_ring', holoGeo, matHolo, false));
    holoRing.position.set(0, 0.075 * S + activeState * 0.055 * S, 0);
    holoRing.userData.allowFloat = true;
    ringPivot.add(holoRing);
    holoGeo.dispose();
  }

  // ---- Front-Right Tactical Override Console & Kinetic Lever (Hero Asymmetry) ----
  const consoleGroup = makeGroup('pad_console_assembly');
  consoleGroup.position.set(L.consoleX, 0, L.consoleZ);
  consoleGroup.rotation.y = 0.42;
  animGroup.add(consoleGroup);

  const standGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.38 * S, 0.16 * S, 0.018 * S, 2, 2.3, 0.84));
  const standMesh = markNamedPart(makeMesh('pad_console_stand', standGeo, matChassis));
  standMesh.position.set(0, 0.19 * S, 0);
  consoleGroup.add(standMesh);
  standGeo.dispose();

  const headGeo = makeRecessedPanel(0.26 * S, 0.19 * S, 0.11 * S, 0.026 * S, 0.022 * S, 0.010 * S, { upAxis: '+z' });
  const consoleHead = markNamedPart(makeMesh('pad_console_head', headGeo, matArmor));
  consoleHead.position.set(0, 0.42 * S, 0.02 * S);
  consoleHead.rotation.x = -0.34;
  consoleGroup.add(consoleHead);
  headGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_pad_console_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111A24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PAD READY', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(28, h * 0.58, (w - 56) * Math.max(0.2, activeState), 24);
    ctx2d.strokeStyle = '#8FA6BC';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, h * 0.58, w - 56, 24);
  }, { width: 256, height: 160, transparent: false, roughness: 0.16, metalness: 0.10, emissive: glowHex, emissiveIntensity: 0.45 });

  mountSurfaceDecal('pad_console_screen', consoleHead, matScreenDecal, [0.19 * S, 0.12 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.022 * S,
    surfaceOffset: 0.004 * S,
    parent: consoleHead
  });

  makeStrutBetween('pad_console_conduit_l', [L.consoleX - 0.06 * S, 0.14 * S, L.consoleZ - 0.05 * S], [L.rBase * 0.52, L.footH + L.baseH * 0.5, L.rBase * 0.46], 0.022 * S, matMetal, { embed: 0.02 * S, parent: animGroup });
  makeStrutBetween('pad_console_conduit_r', [L.consoleX + 0.06 * S, 0.10 * S, L.consoleZ - 0.04 * S], [L.rBase * 0.62, L.footH + L.baseH * 0.4, L.rBase * 0.42], 0.018 * S, matBrass, { embed: 0.02 * S, parent: animGroup });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', consoleGroup, [0.135 * S, 0.34 * S, 0.01 * S], {
    role: 'override_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: activeState
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', {
    rot: [(activeState - 0.5) * 1.15, 0, 0]
  });
  const leverHub = makeMesh('pad_lever_hub', new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.036 * S, 10), matMetal);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);

  const leverArmGeo = makeTaperedTube([[0.012 * S, 0, 0], [0.024 * S, 0.12 * S, 0.02 * S]], [0.012 * S, 0.010 * S], 6, 8);
  leverOffset.add(makeMesh('pad_lever_arm', leverArmGeo, matMetal));
  leverArmGeo.dispose();

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.3));
  const leverGrip = markNamedPart(makeMesh('pad_lever_grip', leverGripGeo, matEmissive, false));
  leverGrip.position.set(0.030 * S, 0.13 * S, 0.022 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // ---- Back-3/4 Detail: Rear Power Junction, Cooling Fins & Armored Cables ----
  const powerBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.22 * S, 0.18 * S, 0.018 * S, 2, 2.4));
  const powerBox = markNamedPart(makeMesh('pad_rear_power_box', powerBoxGeo, matChassis));
  powerBox.position.set(0, L.footH + 0.11 * S, -L.rBase * 0.84);
  animGroup.add(powerBox);
  powerBoxGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.15 * S, 0.042 * S, 0.004 * S, 1, 2.5));
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`pad_cooling_fin_${f + 1}`, finGeo, matBrass);
    fin.position.set((-0.12 + f * 0.08) * S, L.footH + 0.12 * S, -L.rBase * 0.84 - 0.095 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  for (const sx of [-1, 1]) {
    const cableGeo = makeTaperedTube([
      [sx * 0.16 * S, L.footH + 0.14 * S, -L.rBase * 0.80],
      [sx * 0.28 * S, L.footH + 0.18 * S, -L.rBase * 0.72],
      [sx * 0.34 * S, L.footH + 0.10 * S, -L.rBase * 0.58]
    ], 0.022 * S, 10, 8);
    animGroup.add(makeMesh(`pad_power_cable_${sx > 0 ? 'l' : 'r'}`, cableGeo, matRubber));
    cableGeo.dispose();
  }

  // ---- Conditional Structure 1: Perimeter Emitter Pylons (0 / 2 / 4 / 6) ----
  if (pylonCount > 0) {
    const pylonAngles =
      pylonCount === 2 ? [0.12, Math.PI - 0.12] :
      pylonCount === 4 ? [0.22, Math.PI * 0.76, Math.PI * 1.24, Math.PI * 1.78] :
      [0.08, Math.PI * 0.38, Math.PI * 0.76, Math.PI * 1.24, Math.PI * 1.62, Math.PI * 1.92];

    const pylonFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.045 * S, 0.14 * S, 0.010 * S, 1, 2.4));
    const pylonBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.34 * S, 0.092 * S, 0.014 * S, 2, 2.3, 0.72));
    const pylonCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.032 * S, 0.105 * S, 0.006 * S, 1, 2.4));
    const pylonTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));

    for (let i = 0; i < pylonAngles.length; i++) {
      const a = pylonAngles[i];
      const px = Math.cos(a) * (L.rBase * 0.84);
      const pz = Math.sin(a) * (L.rBase * 0.84);
      const pGroup = makeGroup(`pad_pylon_${i + 1}`);
      pGroup.position.set(px, L.footH + L.baseH - 0.012 * S, pz);
      pGroup.rotation.y = -a;
      animGroup.add(pGroup);

      const foot = makeMesh(`pad_pylon_foot_${i + 1}`, pylonFootGeo, matMetal);
      foot.position.set(0, 0.022 * S, 0);
      pGroup.add(foot);

      const body = makeMesh(`pad_pylon_body_${i + 1}`, pylonBodyGeo, matArmor);
      body.position.set(0.022 * S, 0.19 * S, 0);
      body.rotation.z = 0.16;
      pGroup.add(body);

      const collar = makeMesh(`pad_pylon_collar_${i + 1}`, pylonCollarGeo, matBrass);
      collar.position.set(0.044 * S, 0.34 * S, 0);
      collar.rotation.z = 0.16;
      pGroup.add(collar);

      const tip = makeMesh(`pad_pylon_tip_${i + 1}`, pylonTipGeo, matEmissive, false);
      tip.position.set(0.054 * S, 0.40 * S, 0);
      pGroup.add(tip);

      makeStrutBetween(`pad_pylon_brace_${i + 1}`, [0.06 * S, 0.02 * S, 0], [0.025 * S, 0.24 * S, 0], 0.014 * S, matMetal, { embed: 0.015 * S, parent: pGroup });
    }
    pylonFootGeo.dispose();
    pylonBodyGeo.dispose();
    pylonCollarGeo.dispose();
    pylonTipGeo.dispose();
  }

  // ---- Conditional Structure 2: Rear Cantilevered Holo Gantry Arch ----
  const archGroup = makeGroup('pad_holo_arch_group');
  if (hasHoloArch) {
    animGroup.add(archGroup);
    for (const sx of [-1, 1]) {
      const ribPts = [
        [sx * L.rBase * 0.72, L.footH + L.baseH * 0.65, -L.rBase * 0.42],
        [sx * L.rBase * 0.80, L.archH * 0.48, -L.rBase * 0.48],
        [sx * L.rBase * 0.62, L.archH * 0.88, -L.rBase * 0.32],
        [sx * 0.20 * S, L.archH, -L.rBase * 0.16]
      ];
      const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, [0.068 * S, 0.056 * S, 0.048 * S, 0.042 * S], 14, 8, {
        profile: 'rect',
        aspect: 1.35,
        normalHint: [0, 0, 1]
      }));
      archGroup.add(markNamedPart(makeMesh(`pad_arch_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matArmor)));
      ribGeo.dispose();

      makeStrutBetween(
        `pad_arch_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.rBase * 0.76, L.archH * 0.36, -L.rBase * 0.46],
        [sx * L.rBase * 0.52, L.footH + L.baseH * 0.85, -L.rBase * 0.64],
        0.020 * S,
        matMetal,
        { embed: 0.02 * S, parent: archGroup }
      );
    }

    const crownGeo = makeRecessedPanel(0.50 * S, 0.15 * S, 0.22 * S, 0.028 * S, 0.024 * S, 0.012 * S, { upAxis: '-y' });
    const crownPod = markNamedPart(makeMesh('pad_arch_crown', crownGeo, matChassis));
    crownPod.position.set(0, L.archH, -L.rBase * 0.16);
    archGroup.add(crownPod);
    crownGeo.dispose();

    const crownBeaconGeo = makeRoundedBox(0.36 * S, 0.026 * S, 0.08 * S, 0.008 * S, 1, 2.2);
    const crownBeacon = makeMesh('pad_arch_beacon', crownBeaconGeo, matEmissive, false);
    crownBeacon.position.set(0, L.archH - 0.068 * S, -L.rBase * 0.16);
    archGroup.add(crownBeacon);
    crownBeaconGeo.dispose();

    const antGeo = makeTaperedTube([
      [0.22 * S, L.archH + 0.06 * S, -L.rBase * 0.18],
      [0.25 * S, L.archH + 0.32 * S, -L.rBase * 0.24]
    ], [0.012 * S, 0.005 * S], 6, 8);
    archGroup.add(makeMesh('pad_arch_antenna', antGeo, matMetal));
    antGeo.dispose();

    const antTip = makeMesh('pad_arch_antenna_tip', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0))), matEmissive, false);
    antTip.position.set(0.25 * S, L.archH + 0.33 * S, -L.rBase * 0.24);
    archGroup.add(antTip);
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('top_stack', platenOffset, [0, L.platenH, 0], [0, 0, 0], {
    accepts: ['character_rider', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', platenOffset, [0, L.platenH * 0.45, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.footH + 0.11 * S, -L.rBase * 0.94], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([plinthMesh, shroudMesh, platenDeck], {
    name: 'col_pad_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(consoleGroup, {
    name: 'col_pad_console',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  if (hasHoloArch) {
    addAutoCollider(archGroup, {
      name: 'col_pad_arch',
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