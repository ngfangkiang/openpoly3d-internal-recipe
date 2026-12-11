// Asset: bouncing_pinball_bumper | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'bouncing_pinball_bumper',
  name: 'Bouncing Pinball Bumper',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trigger', 'bouncy_obstacle', 'emissive_night', 'customizable_colorway'],
  sceneTags: ['pinball', 'arcade', 'bumper', 'minigame', 'obstacle', 'bouncy', 'neon', 'retro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the mushroom bumper cap for stacking trophies, star pickups, or multiplier badges',
    vfx_impact: 'Front perimeter bounce ring impact point for spark burst or shockwave VFX',
    slot_1: 'Front switch-box deck slot for small arcade props or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_arcade',
      options: ['retro_arcade', 'cyber_neon', 'candy_pop']
    },
    bumperDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.18,
      step: 0.02
    },
    coilFinCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasGuardRails: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bounceState: {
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Retro Arcade Bumper',
      values: { colorway: 'retro_arcade', bumperDiameter: 0.92, coilFinCount: 6, hasGuardRails: true, bounceState: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mini Bumper',
      values: { colorway: 'candy_pop', bumperDiameter: 0.74, coilFinCount: 4, hasGuardRails: false, bounceState: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Champion Bumper',
      values: { colorway: 'retro_arcade', bumperDiameter: 1.16, coilFinCount: 8, hasGuardRails: true, bounceState: 0.3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cyber Neon Pop Triggered',
      values: { colorway: 'cyber_neon', bumperDiameter: 0.96, coilFinCount: 6, hasGuardRails: true, bounceState: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Candy Pop Open-Rim',
      values: { colorway: 'candy_pop', bumperDiameter: 1.04, coilFinCount: 8, hasGuardRails: false, bounceState: 0.5, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'pinball_flipper_paddle',
    'arcade_score_gate',
    'spring_plunger_launcher',
    'neon_target_drop_bank'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_arcade', 'cyber_neon', 'candy_pop'], 'retro_arcade');
  const bumperDiameter = clamp(options.bumperDiameter, 0.72, 1.18, 0.92);
  const coilFinCount = clampInt(options.coilFinCount, 4, 8, 6);
  const hasGuardRails = options.hasGuardRails !== undefined ? Boolean(options.hasGuardRails) : true;
  const bounceState = clamp(options.bounceState, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, bumperDiameter, coilFinCount, hasGuardRails, bounceState, nightMode, scale: scaleVal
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
    retro_arcade: {
      cap: '#E03448',
      base: '#2C3444',
      rubber: '#F5F0E6',
      chrome: '#C8D4E0',
      brass: '#E6B44C',
      glass: '#8FD3F4',
      emissive: '#FF9E2C',
      emissiveAlt: '#00E5FF',
      decalBg: '#FFF4DC',
      decalRing: '#E03448',
      decalText: '#252B38'
    },
    cyber_neon: {
      cap: '#2D3A72',
      base: '#1F2430',
      rubber: '#3CE0D8',
      chrome: '#B8C8DC',
      brass: '#FF4FA3',
      glass: '#7CE8FF',
      emissive: '#00E5FF',
      emissiveAlt: '#FF3B6B',
      decalBg: '#161D36',
      decalRing: '#00E5FF',
      decalText: '#FFF6E5'
    },
    candy_pop: {
      cap: '#FF6B9D',
      base: '#4A3F6B',
      rubber: '#FFF4CC',
      chrome: '#D4DCE6',
      brass: '#FFD15C',
      glass: '#B8F2FF',
      emissive: '#FF9E2C',
      emissiveAlt: '#56E39F',
      decalBg: '#FFF8EC',
      decalRing: '#FF6B9D',
      decalText: '#4A3F6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_arcade;

  const S = scaleVal;
  const rCap = bumperDiameter * 0.5 * S;
  const rPlinth = rCap * 0.92;
  const rSkirt = rCap * 0.88;
  const rRubber = rCap * 0.94;
  const rGlass = rCap * 0.54;
  const rColumn = rCap * 0.22;
  const plinthH = 0.145 * S;
  const ringRestY = 0.255 * S;
  const capRestY = 0.435 * S;
  const capH = 0.165 * S;
  const decalDiam = rCap * 0.94;
  const switchBoxW = rPlinth * 0.72;
  const switchBoxH = plinthH * 0.92;
  const switchBoxD = 0.15 * S;
  const switchBoxZ = rPlinth - 0.03 * S + switchBoxD * 0.5;
  const leverX = switchBoxW * 0.26;
  const leverY = switchBoxH * 0.68;
  const leverZ = switchBoxZ + switchBoxD * 0.44;
  const railRadius = rCap * 1.14;
  const L = strictLayout({
    S, rCap, rPlinth, rSkirt, rRubber, rGlass, rColumn,
    plinthH, ringRestY, capRestY, capH, decalDiam,
    switchBoxW, switchBoxH, switchBoxD, switchBoxZ,
    leverX, leverY, leverZ, railRadius,
    coilFinCount, hasGuardRails: hasGuardRails ? 1 : 0
  });

  const matCap = makeMat('mat_bumper_cap', 'primary_surface', {
    color: pal.cap,
    roughness: 0.36,
    metalness: 0.06,
    clearcoat: 0.45,
    clearcoatRoughness: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matBase = makeMat('mat_bumper_base', 'secondary_trim', {
    color: pal.base,
    roughness: 0.78,
    metalness: 0.08,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.35
  });
  const matRubber = makeMat('mat_bumper_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.70,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.42
  });
  const matChrome = makeMat('mat_bumper_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_bumper_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_bumper_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_bumper_emissive', 'emissive_core', {
    color: pal.emissive,
    roughness: 0.14,
    metalness: 0.10,
    emissive: pal.emissive,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: pal.emissive,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.emissive,
    nightEmissiveIntensity: 1.55
  });
  const matLed = makeMat('mat_bumper_led', 'emissive_core', {
    color: pal.emissiveAlt,
    roughness: 0.12,
    metalness: 0.10,
    emissive: pal.emissiveAlt,
    emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: pal.emissiveAlt,
    dayEmissiveIntensity: 0.25,
    nightEmissive: pal.emissiveAlt,
    nightEmissiveIntensity: 1.45
  });

  const matScoreDecal = makeCanvasDecal('mat_bumper_score_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.decalRing;
    ctx2d.lineWidth = w * 0.055;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.emissive;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const sx = cx + Math.cos(a) * rOuter * 0.72;
      const sy = cy + Math.sin(a) * rOuter * 0.72;
      ctx2d.beginPath();
      ctx2d.arc(sx, sy, w * 0.022, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = pal.decalRing;
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI * 0.5;
      const rad = i % 2 === 0 ? rOuter * 0.58 : rOuter * 0.42;
      const px = cx + Math.cos(a) * rad;
      const py = cy + Math.sin(a) * rad;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.36, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.decalText;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = `900 ${Math.round(w * 0.175)}px sans-serif`;
    ctx2d.fillText('1000', cx, cy - h * 0.04, w * 0.56);
    ctx2d.font = `800 ${Math.round(w * 0.075)}px sans-serif`;
    ctx2d.fillStyle = pal.decalRing;
    ctx2d.fillText('POP!', cx, cy + h * 0.13, w * 0.46);
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.08,
    dayEmissive: pal.emissive,
    dayEmissiveIntensity: 0.08,
    nightEmissive: pal.emissive,
    nightEmissiveIntensity: 0.65
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_arcade;
    if (matByName.mat_bumper_cap) matByName.mat_bumper_cap.color.set(p.cap);
    if (matByName.mat_bumper_base) matByName.mat_bumper_base.color.set(p.base);
    if (matByName.mat_bumper_rubber) matByName.mat_bumper_rubber.color.set(p.rubber);
    if (matByName.mat_bumper_chrome) matByName.mat_bumper_chrome.color.set(p.chrome);
    if (matByName.mat_bumper_brass) matByName.mat_bumper_brass.color.set(p.brass);
    if (matByName.mat_bumper_glass) matByName.mat_bumper_glass.color.set(p.glass);
    if (matByName.mat_bumper_emissive) {
      matByName.mat_bumper_emissive.color.set(p.emissive);
      setDayEmissive(matByName.mat_bumper_emissive, p.emissive, 0.22);
      setNightEmissive(matByName.mat_bumper_emissive, p.emissive, 1.55);
    }
    if (matByName.mat_bumper_led) {
      matByName.mat_bumper_led.color.set(p.emissiveAlt);
      setDayEmissive(matByName.mat_bumper_led, p.emissiveAlt, 0.25);
      setNightEmissive(matByName.mat_bumper_led, p.emissiveAlt, 1.45);
    }
    if (matByName.mat_bumper_score_decal) {
      setDayEmissive(matByName.mat_bumper_score_decal, p.emissive, 0.08);
      setNightEmissive(matByName.mat_bumper_score_decal, p.emissive, 0.65);
    }
  });

  // ---- Tier 1: Playfield Plinth, Mounting Feet, Front Switch Box & Rear Power Conduit ----
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, 0.032 * S],
    [L.rPlinth * 0.94, 0.052 * S],
    [L.rPlinth * 0.86, 0.068 * S],
    [L.rPlinth * 0.84, L.plinthH - 0.022 * S],
    [L.rPlinth * 0.76, L.plinthH],
    [0, L.plinthH]
  ], 28);
  const plinthMesh = markNamedPart(makeMesh('bumper_plinth_base', plinthGeo, matBase));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.048 * S],
    [L.rPlinth * 0.885, 0.048 * S],
    [L.rPlinth * 0.885, 0.082 * S],
    [L.rPlinth * 0.82, 0.092 * S],
    [0, 0.092 * S]
  ], 28));
  const plinthCollar = makeMesh('bumper_plinth_collar', plinthCollarGeo, matChrome);
  animGroup.add(plinthCollar);
  plinthCollarGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.13 * S, 0.014 * S, 2, 2.5));
  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.024 * S, 6)));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const fx = Math.cos(ang) * (L.rPlinth * 0.96);
    const fz = Math.sin(ang) * (L.rPlinth * 0.96);
    const pad = makeMesh(`bumper_foot_pad_${i + 1}`, footPadGeo, matChrome);
    pad.position.set(fx, 0.021 * S, fz);
    pad.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(pad);

    const bolt = makeMesh(`bumper_foot_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * (L.rPlinth * 1.01), 0.046 * S, Math.sin(ang) * (L.rPlinth * 1.01));
    animGroup.add(bolt);
  }
  footPadGeo.dispose();
  boltGeo.dispose();

  const switchBoxGeo = makeRecessedPanel(L.switchBoxW, L.switchBoxH, L.switchBoxD, 0.024 * S, 0.028 * S, 0.012 * S, { upAxis: '+z' });
  const switchBox = markNamedPart(makeMesh('bumper_switch_box', switchBoxGeo, matBase));
  switchBox.position.set(0, L.switchBoxH * 0.5, L.switchBoxZ);
  animGroup.add(switchBox);
  switchBoxGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const [idx, lx] of [[-L.switchBoxW * 0.28, -1], [-L.switchBoxW * 0.12, 1]].entries()) {
    const led = makeMesh(`bumper_status_led_${idx + 1}`, ledGeo, idx === 0 ? matLed : matEmissive, false);
    led.position.set(lx[0], L.switchBoxH * 0.58, L.switchBoxZ + L.switchBoxD * 0.5 - 0.014 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  const rearConduitGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPlinth * 0.52, L.plinthH * 0.82, 0.12 * S, 0.018 * S, 2, 2.4));
  const rearConduit = markNamedPart(makeMesh('bumper_rear_conduit', rearConduitGeo, matChrome));
  rearConduit.position.set(0, L.plinthH * 0.41, -(L.rPlinth - 0.02 * S));
  animGroup.add(rearConduit);
  rearConduitGeo.dispose();

  const cableGeo = makeTaperedTube([
    [-L.rPlinth * 0.14, L.plinthH * 0.55, -(L.rPlinth + 0.025 * S)],
    [-L.rPlinth * 0.06, L.plinthH * 0.72, -(L.rPlinth + 0.065 * S)],
    [L.rPlinth * 0.06, L.plinthH * 0.72, -(L.rPlinth + 0.065 * S)],
    [L.rPlinth * 0.14, L.plinthH * 0.55, -(L.rPlinth + 0.025 * S)]
  ], 0.016 * S, 12, 8);
  const rearCable = makeMesh('bumper_rear_cable', cableGeo, matBrass);
  animGroup.add(rearCable);
  cableGeo.dispose();

  // ---- Front Mechanical Kick / Test Lever (hinge_mechanism baseline rigid pivot) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] },
    defaultOpenRatio: bounceState
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_kick_offset', { rot: [-bounceState * 0.42, 0, 0] });
  const leverStem = makeStrutBetween('bumper_lever_stem', [0, 0, -0.012 * S], [0, 0.032 * S, 0.068 * S], [0.010 * S, 0.008 * S], matChrome, { parent: leverOffset, radialSeg: 8 });
  const leverKnobGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
  const leverKnob = markNamedPart(makeMesh('bumper_lever_knob', leverKnobGeo, matCap));
  leverKnob.position.set(0, 0.034 * S, 0.072 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // ---- Tier 2: Solenoid Column, Glass Light-Chamber & Spinning Energy Core ----
  const colTopY = L.capRestY + 0.095 * S;
  const columnGeo = makeLatheProfile([
    [0, L.plinthH * 0.6],
    [L.rColumn * 1.15, L.plinthH * 0.6],
    [L.rColumn, L.plinthH + 0.04 * S],
    [L.rColumn * 0.88, L.capRestY - 0.02 * S],
    [L.rColumn * 0.72, colTopY],
    [0, colTopY]
  ], 18);
  const columnMesh = markNamedPart(makeMesh('bumper_solenoid_column', columnGeo, matChrome));
  animGroup.add(columnMesh);
  columnGeo.dispose();

  const glassBotY = L.plinthH - 0.018 * S;
  const glassTopY = L.capRestY + 0.032 * S;
  const glassGeo = makeLatheProfile([
    [0, glassBotY],
    [L.rGlass * 0.94, glassBotY],
    [L.rGlass, glassBotY + 0.04 * S],
    [L.rGlass * 0.96, (glassBotY + glassTopY) * 0.5],
    [L.rGlass * 1.02, glassTopY - 0.03 * S],
    [L.rGlass * 0.88, glassTopY],
    [0, glassTopY]
  ], 24);
  const glassMesh = markNamedPart(makeMesh('bumper_light_chamber_glass', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const coreY = (L.plinthH + L.capRestY) * 0.5 + 0.015 * S;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'y' }
  }));
  const coreBulbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGlass * 0.58, 0)));
  const coreBulb = makeMesh('bumper_core_crystal', coreBulbGeo, matEmissive, false);
  coreBulb.scale.set(1.0, 1.35, 1.0);
  corePivot.add(coreBulb);
  coreBulbGeo.dispose();

  const finCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.045 * S], [L.rGlass * 0.76, -0.018 * S], [L.rGlass * 0.82, 0.018 * S], [0, 0.045 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const vane = makeMesh(`bumper_core_vane_${i + 1}`, finCoreGeo, matBrass, false);
    vane.rotation.y = (i / 4) * Math.PI * 2;
    corePivot.add(vane);
  }
  finCoreGeo.dispose();

  // ---- Tier 3: Kinetic Bounce Skirt & Silicone Bumper Ring (prismatic_slide Y) ----
  const ringPivot = markNamedPart(mountPivotAtLocal('bumper_ring_pivot', animGroup, [0, L.ringRestY, 0], {
    role: 'bumper_skirt_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-0.065 * S, 0.035 * S] },
    defaultOpenRatio: bounceState
  }));
  const ringOffset = makeOffsetGroup(ringPivot, 'bumper_ring_offset', {
    rot: [0, 0, 0],
    pos: [0, -bounceState * 0.048 * S, 0]
  });

  const skirtGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.052 * S],
    [L.rSkirt * 0.62, -0.052 * S],
    [L.rSkirt * 0.94, -0.034 * S],
    [L.rSkirt, 0.005 * S],
    [L.rSkirt * 0.84, 0.042 * S],
    [L.rGlass * 1.04, 0.046 * S],
    [0, 0.046 * S]
  ], 28));
  const skirtMesh = markNamedPart(makeMesh('bumper_chrome_skirt', skirtGeo, matChrome));
  ringOffset.add(skirtMesh);
  skirtGeo.dispose();

  const rubberGeo = makeLatheProfile([
    [L.rSkirt * 0.90, -0.042 * S],
    [L.rRubber * 0.98, -0.034 * S],
    [L.rRubber, -0.004 * S],
    [L.rRubber * 0.99, 0.024 * S],
    [L.rSkirt * 0.86, 0.036 * S],
    [L.rSkirt * 0.86, -0.042 * S]
  ], 32);
  const rubberMesh = markNamedPart(makeMesh('bumper_rubber_ring', rubberGeo, matRubber));
  ringOffset.add(rubberMesh);
  rubberGeo.dispose();

  const haloGeo = new THREE.TorusGeometry(L.rRubber * 0.93, 0.016 * S, 10, 28);
  const haloMesh = markNamedPart(makeMesh('bumper_neon_halo', haloGeo, matEmissive, false));
  haloMesh.rotation.x = Math.PI * 0.5;
  haloMesh.position.set(0, 0.038 * S, 0);
  ringOffset.add(haloMesh);
  haloGeo.dispose();

  const finRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.072 * S], [0.068 * S, -0.048 * S], [0.058 * S, 0.046 * S], [0, 0.056 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const springCollarGeo = new THREE.TorusGeometry(0.024 * S, 0.008 * S, 8, 12);
  for (let i = 0; i < L.coilFinCount; i++) {
    const ang = (i / L.coilFinCount) * Math.PI * 2 + Math.PI / L.coilFinCount;
    const rx = Math.cos(ang) * (L.rPlinth * 0.68);
    const rz = Math.sin(ang) * (L.rPlinth * 0.68);
    const fin = makeMesh(`bumper_shock_fin_${i + 1}`, finRibGeo, matBrass);
    fin.position.set(rx, -0.022 * S, rz);
    fin.rotation.y = -ang;
    ringOffset.add(fin);

    const pin = makeStrutBetween(
      `bumper_guide_pin_${i + 1}`,
      [rx, -0.03 * S, rz],
      [rx, -(L.ringRestY - L.plinthH * 0.45), rz],
      0.014 * S,
      matChrome,
      { parent: ringOffset, radialSeg: 8 }
    );
    const coil = makeMesh(`bumper_coil_ring_${i + 1}`, springCollarGeo, matBrass);
    coil.rotation.x = Math.PI * 0.5;
    coil.position.set(rx, -0.075 * S, rz);
    ringOffset.add(coil);
    void pin;
  }
  finRibGeo.dispose();
  springCollarGeo.dispose();

  // ---- Tier 4: Hero Pop-Cap Mushroom Dome (prismatic_slide Y) + Circular Score Decal ----
  const capPivot = markNamedPart(mountPivotAtLocal('bumper_cap_pivot', animGroup, [0, L.capRestY, 0], {
    role: 'bumper_cap_pop',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-0.045 * S, 0.068 * S] },
    defaultOpenRatio: bounceState
  }));
  const capOffset = makeOffsetGroup(capPivot, 'bumper_cap_offset', {
    rot: [0, 0, 0],
    pos: [0, bounceState * 0.052 * S, 0]
  });

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rGlass * 0.92, 0],
    [L.rCap * 0.96, 0.016 * S],
    [L.rCap, 0.048 * S],
    [L.rCap * 0.94, 0.095 * S],
    [L.rCap * 0.74, 0.142 * S],
    [L.rCap * 0.56, L.capH],
    [0, L.capH]
  ], 32);
  const capMesh = markNamedPart(makeMesh('bumper_mushroom_cap', capGeo, matCap));
  capOffset.add(capMesh);
  capGeo.dispose();

  const capBezelGeo = new THREE.TorusGeometry(L.rCap * 0.55, 0.015 * S, 10, 28);
  const capBezel = markNamedPart(makeMesh('bumper_cap_bezel', capBezelGeo, matChrome));
  capBezel.rotation.x = Math.PI * 0.5;
  capBezel.position.set(0, L.capH - 0.002 * S, 0);
  capOffset.add(capBezel);
  capBezelGeo.dispose();

  const capRivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (let i = 0; i < L.coilFinCount; i++) {
    const ang = (i / L.coilFinCount) * Math.PI * 2;
    const rivet = makeMesh(`bumper_cap_rivet_${i + 1}`, capRivetGeo, matBrass);
    rivet.position.set(
      Math.cos(ang) * (L.rCap * 0.80),
      0.125 * S,
      Math.sin(ang) * (L.rCap * 0.80)
    );
    capOffset.add(rivet);
  }
  capRivetGeo.dispose();

  mountSurfaceDecal('bumper_score_badge', capMesh, matScoreDecal, [L.decalDiam, L.decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: capOffset
  });

  // ---- Tier 5: Optional Chrome Wire-Form Rebound Guard Rails ----
  if (hasGuardRails) {
    const postGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.036 * S, 0.032 * S],
      [0.024 * S, 0.048 * S],
      [0.024 * S, 0.28 * S],
      [0.032 * S, 0.305 * S],
      [0.018 * S, 0.325 * S],
      [0, 0.325 * S]
    ], 14));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.044 * S, 0.088 * S, 0.012 * S, 2, 2.5));

    for (const side of [-1, 1]) {
      const tag = side > 0 ? 'l' : 'r';
      const arcAngles = [-0.62, -0.22, 0.22, 0.62];
      const railPts = arcAngles.map((a) => [
        side * Math.cos(a) * L.railRadius,
        0.24 * S + Math.cos(a * 1.8) * 0.035 * S,
        Math.sin(a) * L.railRadius
      ]);
      const railGeo = makeTaperedTube(railPts, 0.015 * S, 16, 10);
      const railMesh = markNamedPart(makeMesh(`bumper_guard_rail_${tag}`, railGeo, matChrome));
      animGroup.add(railMesh);
      railGeo.dispose();

      const lowRailPts = arcAngles.map((a) => [
        side * Math.cos(a) * L.railRadius,
        0.13 * S,
        Math.sin(a) * L.railRadius
      ]);
      const lowRailGeo = makeTaperedTube(lowRailPts, 0.011 * S, 14, 8);
      const lowRailMesh = makeMesh(`bumper_guard_subrail_${tag}`, lowRailGeo, matBrass);
      animGroup.add(lowRailMesh);
      lowRailGeo.dispose();

      for (const [pIdx, a] of [[-0.62, 'b'], [0.62, 'f']].entries()) {
        const px = side * Math.cos(a[0]) * L.railRadius;
        const pz = Math.sin(a[0]) * L.railRadius;
        const post = makeMesh(`bumper_rail_post_${tag}_${a[1]}`, postGeo, matChrome);
        post.position.set(px, 0, pz);
        animGroup.add(post);

        const brk = makeMesh(`bumper_rail_bracket_${tag}_${pIdx + 1}`, bracketGeo, matBase);
        brk.position.set(px * 0.86, 0.022 * S, pz * 0.86);
        brk.rotation.y = -Math.atan2(pz, px);
        animGroup.add(brk);
      }
    }
    postGeo.dispose();
    bracketGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('top_stack', capOffset, [0, L.capH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_impact', ringOffset, [0, 0, L.rRubber + 0.014 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.switchBoxH + 0.006 * S, L.switchBoxZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_bumper_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_bumper_cap',
    type: 'sphere',
    parentNode: capOffset,
    center: [0, L.capH * 0.5, 0],
    radius: L.rCap,
    layer: 'mechanism'
  });

  void leverStem;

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