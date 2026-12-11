// Asset: sampler_groovebox | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Tabletop sampler groovebox with 4x4 backlit silicone pads, flip-up OLED display, rotary encoders, and prismatic fader.

export const meta = {
  id: 'sampler_groovebox',
  name: 'Sampler Groovebox',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_console', 'openable_display', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'sampler', 'groovebox', 'drum_machine', 'music', 'synthesizer', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed sample cartridge and SD bay beneath the flip-up OLED display',
    top_stack: 'Top of the tiltable display hood for stacking small studio props or charms',
    slot_1: 'Rear left 6.35mm audio and MIDI I/O port bay'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_mpc',
      options: ['classic_mpc', 'midnight_cyber', 'walnut_boutique']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.62,
      max: 0.92,
      step: 0.05
    },
    hasWoodCheeks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Classic Studio MPC',
      values: { colorway: 'classic_mpc', accentColor: '', deckWidth: 0.76, hasWoodCheeks: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Road Unit',
      values: { colorway: 'midnight_cyber', accentColor: '', deckWidth: 0.62, hasWoodCheeks: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Boutique Workstation',
      values: { colorway: 'walnut_boutique', accentColor: '', deckWidth: 0.92, hasWoodCheeks: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Session',
      values: { colorway: 'midnight_cyber', accentColor: '#00E5FF', deckWidth: 0.78, hasWoodCheeks: true, openAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Rack-Ready Wide Deck',
      values: { colorway: 'walnut_boutique', accentColor: '#FF9E2C', deckWidth: 0.86, hasWoodCheeks: false, openAmount: 0.30, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'studio_monitor_speaker',
    'analog_cassette_deck',
    'modular_patch_synth',
    'retro_dj_headphones'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_mpc', 'midnight_cyber', 'walnut_boutique'], 'classic_mpc');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.62, 0.92, 0.76);
  const hasWoodCheeks = options.hasWoodCheeks !== undefined ? Boolean(options.hasWoodCheeks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasWoodCheeks, openAmount, nightMode, scale: scaleVal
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
    classic_mpc: {
      chassis: '#D8D4C8',
      trim: '#353B45',
      rubber: '#5A616C',
      wood: '#8C5832',
      metal: '#B8C4D0',
      accent: '#FF9E2C',
      screenBg: '#0E2430',
      screenFg: '#00E5FF'
    },
    midnight_cyber: {
      chassis: '#2D333E',
      trim: '#1C2028',
      rubber: '#424956',
      wood: '#4B3A30',
      metal: '#9BA8B8',
      accent: '#FF3B6B',
      screenBg: '#120E24',
      screenFg: '#00E5FF'
    },
    walnut_boutique: {
      chassis: '#4A4E57',
      trim: '#262A30',
      rubber: '#5C5852',
      wood: '#7A4928',
      metal: '#D4A24C',
      accent: '#FF9E2C',
      screenBg: '#1C160E',
      screenFg: '#FFBE4F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_mpc;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bodyW = deckWidth * S;
  const bodyD = 0.56 * S;
  const bodyH = 0.115 * S;
  const footH = 0.024 * S;
  const subH = 0.022 * S;
  const deckY = footH + subH + bodyH;
  const cheekW = hasWoodCheeks ? 0.044 * S : 0;
  const screenW = Math.min(bodyW * 0.44, 0.35 * S);
  const screenD = 0.175 * S;
  const screenH = 0.036 * S;
  const lidHingeY = deckY - 0.004 * S;
  const lidHingeZ = -bodyD * 0.5 + 0.052 * S;
  const faderTravel = 0.115 * S;
  const rFoot = 0.032 * S;
  const rKnob = 0.026 * S;
  const rJog = 0.068 * S;
  const rJack = 0.014 * S;
  const rBolt = 0.011 * S;

  const L = strictLayout({
    S, bodyW, bodyD, bodyH, footH, subH, deckY, cheekW,
    screenW, screenD, screenH, lidHingeY, lidHingeZ, faderTravel,
    rFoot, rKnob, rJog, rJack, rBolt, hasWoodCheeks
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const matChassis = makeMat('mat_groovebox_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.38
  });
  const matTrim = makeMat('mat_groovebox_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_groovebox_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matWood = makeMat('mat_groovebox_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matMetal = makeMat('mat_groovebox_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matKnobCap = makeMat('mat_groovebox_knob_cap', 'secondary_trim', {
    color: '#2B3038', roughness: 0.78, metalness: 0.06, microTexture: true, microKind: 'knurled_grip'
  });
  const matPadGlow = makeMat('mat_groovebox_pad_glow', 'emissive_core', {
    color: glowHex, roughness: 0.34, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matBtnRec = makeMat('mat_groovebox_btn_rec', 'secondary_trim', {
    color: '#C93B4B', roughness: 0.42, metalness: 0.04
  });
  const matBtnPlay = makeMat('mat_groovebox_btn_play', 'secondary_trim', {
    color: '#3B8C5A', roughness: 0.42, metalness: 0.04
  });
  const matGlass = makeMat('mat_groovebox_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });

  const matScreenDecal = makeCanvasDecal('mat_groovebox_oled', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.screenFg;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.screenFg;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('MPC-3D  BPM 124.0  SEQ 01', 26, 46, w - 52);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(24, 62);
    ctx2d.lineTo(w - 24, 62);
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.screenFg;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let i = 0; i <= 48; i++) {
      const px = 26 + ((w - 52) * i) / 48;
      const amp = Math.sin(i * 0.65) * Math.cos(i * 0.23) * 44;
      const py = 132 + amp;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    for (let s = 0; s < 16; s++) {
      const bx = 26 + s * 28.8;
      ctx2d.fillStyle = s % 4 === 0 ? glowHex : 'rgba(255,255,255,0.28)';
      ctx2d.fillRect(bx, h - 54, 20, 26);
    }
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.05, transparent: false,
    emissive: pal.screenFg, emissiveIntensity: nightMode ? 1.15 : 0.32,
    dayEmissive: pal.screenFg, dayEmissiveIntensity: 0.32,
    nightEmissive: pal.screenFg, nightEmissiveIntensity: 1.15
  });

  const matFrontBadge = makeCanvasDecal('mat_groovebox_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('POLY-BEAT 16 SAMPLER', 20, 42, w - 40);
  }, { width: 384, height: 64, roughness: 0.36, metalness: 0.22, transparent: false });

  const matRearIoDecal = makeCanvasDecal('mat_groovebox_rear_io', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('OUT L/R   IN L/R   MIDI   DC 12V', 20, 40, w - 40);
  }, { width: 512, height: 64, roughness: 0.58, metalness: 0.12, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_mpc;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_groovebox_chassis) matByName.mat_groovebox_chassis.color.set(p.chassis);
    if (matByName.mat_groovebox_trim) matByName.mat_groovebox_trim.color.set(p.trim);
    if (matByName.mat_groovebox_rubber) matByName.mat_groovebox_rubber.color.set(p.rubber);
    if (matByName.mat_groovebox_wood) matByName.mat_groovebox_wood.color.set(p.wood);
    if (matByName.mat_groovebox_metal) matByName.mat_groovebox_metal.color.set(p.metal);
    if (matByName.mat_groovebox_pad_glow) {
      matByName.mat_groovebox_pad_glow.color.set(gHex);
      setDayEmissive(matByName.mat_groovebox_pad_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_groovebox_pad_glow, gHex, 1.35);
    }
    if (matByName.mat_groovebox_oled) {
      setDayEmissive(matByName.mat_groovebox_oled, p.screenFg, 0.32);
      setNightEmissive(matByName.mat_groovebox_oled, p.screenFg, 1.15);
    }
  });

  const footProfile = [
    [0, 0],
    [L.rFoot * 0.88, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.96, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ];
  const footGeo = makeLatheProfile(footProfile, 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`groovebox_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.065 * S), 0, sz * (L.bodyD * 0.5 - 0.065 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const subPanGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW - 0.024 * S, L.subH + 0.010 * S, L.bodyD - 0.024 * S, 0.010 * S, 2, smoothVal, 1.04
  ));
  const subPan = markNamedPart(makeMesh('groovebox_sub_chassis', subPanGeo, matTrim));
  subPan.position.set(0, L.footH + L.subH * 0.5, 0);
  animGroup.add(subPan);
  subPanGeo.dispose();

  const chassisGeo = makeRecessedPanel(
    L.bodyW, L.bodyH, L.bodyD, 0.032 * S, 0.014 * S, 0.014 * S, { upAxis: '+y' }
  );
  const chassisMesh = markNamedPart(makeMesh('groovebox_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.footH + L.subH + L.bodyH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const deckSurfaceY = L.deckY - 0.014 * S;

  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW - 0.028 * S, 0.036 * S, 0.044 * S, 0.010 * S, 2, smoothVal
  ));
  const frontLip = makeMesh('groovebox_wrist_rest', frontLipGeo, matTrim);
  frontLip.position.set(0, L.footH + L.subH + 0.032 * S, L.bodyD * 0.5 + 0.008 * S);
  animGroup.add(frontLip);
  frontLipGeo.dispose();

  mountSurfaceDecal('groovebox_front_badge', frontLip, matFrontBadge, [0.24 * S, 0.026 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasWoodCheeks) {
    const cheekPts = [
      [-L.bodyD * 0.52, 0],
      [L.bodyD * 0.52, 0],
      [L.bodyD * 0.52, L.bodyH * 0.72],
      [L.bodyD * 0.36, L.bodyH * 0.96],
      [-L.bodyD * 0.44, L.bodyH * 1.18],
      [-L.bodyD * 0.52, L.bodyH * 1.08]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekW, 0.009 * S, {
      axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const boltGeo = makeLatheProfile([
      [0, 0], [L.rBolt, 0], [L.rBolt, 0.007 * S], [L.rBolt * 0.65, 0.012 * S], [0, 0.012 * S]
    ], 6);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cheek = markNamedPart(makeMesh(`groovebox_cheek_${sideTag}`, cheekGeo, matWood));
      cheek.position.set(sx * (L.bodyW * 0.5 + L.cheekW * 0.38), L.footH + L.subH * 0.75, 0);
      animGroup.add(cheek);

      for (const [bi, bz] of [[1, -L.bodyD * 0.32], [2, L.bodyD * 0.32]]) {
        const bolt = makeMesh(`groovebox_cheek_bolt_${sideTag}_${bi}`, boltGeo, matMetal);
        bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        bolt.position.set(sx * (L.bodyW * 0.5 + L.cheekW * 0.88), L.footH + L.subH + L.bodyH * 0.52, bz);
        animGroup.add(bolt);
      }
    }
    cheekGeo.dispose();
    boltGeo.dispose();

    const barPts = [
      [-L.bodyW * 0.38, L.deckY - 0.024 * S, -L.bodyD * 0.46],
      [-L.bodyW * 0.38, L.deckY - 0.024 * S, -L.bodyD * 0.56],
      [L.bodyW * 0.38, L.deckY - 0.024 * S, -L.bodyD * 0.56],
      [L.bodyW * 0.38, L.deckY - 0.024 * S, -L.bodyD * 0.46]
    ];
    const rollBarGeo = makeTaperedTube(barPts, 0.011 * S, 18, 10, { capEnds: true });
    const rollBar = markNamedPart(makeMesh('groovebox_rear_rollbar', rollBarGeo, matMetal));
    animGroup.add(rollBar);
    rollBarGeo.dispose();
  }

  const padBayW = L.bodyW * 0.48;
  const padBayD = L.bodyD * 0.56;
  const padBayX = -L.bodyW * 0.20;
  const padBayZ = L.bodyD * 0.14;
  const padBayGeo = makeRecessedPanel(padBayW, 0.018 * S, padBayD, 0.014 * S, 0.008 * S, 0.005 * S, { upAxis: '+y' });
  const padBay = markNamedPart(makeMesh('groovebox_pad_bay', padBayGeo, matTrim));
  padBay.position.set(padBayX, deckSurfaceY + 0.005 * S, padBayZ);
  animGroup.add(padBay);
  padBayGeo.dispose();

  const padGap = 0.010 * S;
  const padW = (padBayW - 0.042 * S - padGap * 3) / 4;
  const padD = (padBayD - 0.042 * S - padGap * 3) / 4;
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(padW, 0.018 * S, padD, 0.005 * S, 2, 2.5));
  const litPads = new Set(['0_0', '1_2', '2_1', '3_3']);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const px = padBayX - (padW + padGap) * 1.5 + c * (padW + padGap);
      const pz = padBayZ - (padD + padGap) * 1.5 + r * (padD + padGap);
      const isLit = litPads.has(`${r}_${c}`);
      const pad = makeMesh(`groovebox_pad_${r}_${c}`, padGeo, isLit ? matPadGlow : matRubber);
      pad.position.set(px, deckSurfaceY + 0.014 * S, pz);
      animGroup.add(pad);
    }
  }
  padGeo.dispose();

  const knobSkirtGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 1.12, 0],
    [L.rKnob * 1.05, 0.012 * S],
    [L.rKnob * 0.85, 0.016 * S],
    [0, 0.016 * S]
  ], 16);
  const knobCapGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.90, 0],
    [L.rKnob * 0.86, 0.036 * S],
    [L.rKnob * 0.76, 0.044 * S],
    [0, 0.044 * S]
  ], 16);
  const knobTickGeo = makeRoundedBox(0.0045 * S, 0.008 * S, L.rKnob * 0.72, 0.0015 * S, 1, 2.5);

  const knobStartX = L.bodyW * 0.14;
  const knobSpanX = L.bodyW * 0.28;
  for (let ki = 0; ki < 4; ki++) {
    const col = ki % 2;
    const row = Math.floor(ki / 2);
    const kx = knobStartX + col * (knobSpanX * 0.62);
    const kz = -L.bodyD * 0.12 + row * (0.095 * S);
    const skirt = makeMesh(`groovebox_knob_skirt_${ki + 1}`, knobSkirtGeo, matMetal);
    skirt.position.set(kx, deckSurfaceY - 0.002 * S, kz);
    animGroup.add(skirt);

    const cap = makeMesh(`groovebox_knob_cap_${ki + 1}`, knobCapGeo, matKnobCap);
    cap.position.set(kx, deckSurfaceY + 0.010 * S, kz);
    animGroup.add(cap);

    const tick = makeMesh(`groovebox_knob_tick_${ki + 1}`, knobTickGeo, matMetal);
    tick.position.set(kx, deckSurfaceY + 0.054 * S, kz + L.rKnob * 0.24);
    animGroup.add(tick);
  }
  knobSkirtGeo.dispose();
  knobCapGeo.dispose();
  knobTickGeo.dispose();

  const jogX = L.bodyW * 0.24;
  const jogZ = L.bodyD * 0.22;
  const jogPivot = markNamedPart(mountPivotAtLocal('jog_wheel_pivot', animGroup, [jogX, deckSurfaceY + 0.006 * S, jogZ], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const jogGeo = makeLatheProfile([
    [0, 0],
    [L.rJog, 0],
    [L.rJog, 0.022 * S],
    [L.rJog * 0.90, 0.030 * S],
    [L.rJog * 0.68, 0.024 * S],
    [0, 0.024 * S]
  ], 24);
  const jogMesh = makeMesh('groovebox_jog_wheel', jogGeo, matMetal);
  jogPivot.add(jogMesh);
  jogGeo.dispose();

  const dimpleGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.008 * S], [0.011 * S, 0.011 * S], [0, 0.011 * S]
  ], 12);
  const jogDimple = makeMesh('groovebox_jog_dimple', dimpleGeo, matTrim);
  jogDimple.position.set(L.rJog * 0.56, 0.024 * S, 0);
  jogPivot.add(jogDimple);
  dimpleGeo.dispose();

  const faderX = L.bodyW * 0.085;
  const faderZ = L.bodyD * 0.20;
  const faderTrackGeo = makeRecessedPanel(0.036 * S, 0.014 * S, L.faderTravel + 0.044 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' });
  const faderTrack = makeMesh('groovebox_fader_track', faderTrackGeo, matTrim);
  faderTrack.position.set(faderX, deckSurfaceY + 0.003 * S, faderZ);
  animGroup.add(faderTrack);
  faderTrackGeo.dispose();

  const faderPivot = markNamedPart(mountPivotAtLocal('fader_pivot', animGroup, [faderX, deckSurfaceY + 0.010 * S, faderZ], {
    role: 'fader_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.faderTravel * 0.5, L.faderTravel * 0.5] },
    defaultOpenRatio: openAmount
  }));
  const faderSlideZ = (0.5 - openAmount) * L.faderTravel * 0.85;
  const faderOffset = makeOffsetGroup(faderPivot, 'fader_slide_offset', { pos: [0, 0, faderSlideZ] });

  const faderStemGeo = makeRoundedBox(0.010 * S, 0.022 * S, 0.012 * S, 0.002 * S, 1, 2.5);
  const faderStem = makeMesh('groovebox_fader_stem', faderStemGeo, matMetal);
  faderStem.position.set(0, 0.006 * S, 0);
  faderOffset.add(faderStem);
  faderStemGeo.dispose();

  const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.018 * S, 0.024 * S, 0.005 * S, 2, 2.4));
  const faderCap = makeMesh('groovebox_fader_cap', faderCapGeo, matKnobCap);
  faderCap.position.set(0, 0.022 * S, 0);
  faderOffset.add(faderCap);
  faderCapGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.5));
  const transportBtns = [
    ['play', L.bodyW * 0.14, L.bodyD * 0.36, matBtnPlay],
    ['rec', L.bodyW * 0.20, L.bodyD * 0.36, matBtnRec],
    ['stop', L.bodyW * 0.26, L.bodyD * 0.36, matTrim],
    ['overdub', L.bodyW * 0.32, L.bodyD * 0.36, matPadGlow]
  ];
  for (const [bName, bx, bz, bMat] of transportBtns) {
    const btn = makeMesh(`groovebox_btn_${bName}`, btnGeo, bMat);
    btn.position.set(bx, deckSurfaceY + 0.008 * S, bz);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const cartBayGeo = makeRecessedPanel(L.screenW * 0.72, 0.014 * S, L.screenD * 0.56, 0.012 * S, 0.009 * S, 0.004 * S, { upAxis: '+y' });
  const cartBay = makeMesh('groovebox_cartridge_bay', cartBayGeo, matTrim);
  cartBay.position.set(-L.bodyW * 0.16, deckSurfaceY + 0.003 * S, -L.bodyD * 0.28);
  animGroup.add(cartBay);
  cartBayGeo.dispose();

  const sdCardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.012 * S, 0.052 * S, 0.003 * S, 1, 2.4));
  const sdCard = makeMesh('groovebox_sample_cartridge', sdCardGeo, matMetal);
  sdCard.position.set(-L.bodyW * 0.16, deckSurfaceY + 0.008 * S, -L.bodyD * 0.28);
  animGroup.add(sdCard);
  sdCardGeo.dispose();

  const hingeKnuckleGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.042 * S], [0, 0.042 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`groovebox_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(-L.bodyW * 0.16 + sx * (L.screenW * 0.34) + 0.021 * S, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [-L.bodyW * 0.16, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

  const screenHousingGeo = makeRecessedPanel(L.screenW, L.screenH, L.screenD, 0.022 * S, 0.010 * S, 0.008 * S, { upAxis: '+y' });
  const screenHousing = markNamedPart(makeMesh('groovebox_screen_housing', screenHousingGeo, matTrim));
  screenHousing.position.set(0, L.screenH * 0.5 + 0.004 * S, L.screenD * 0.5);
  lidOffset.add(screenHousing);
  screenHousingGeo.dispose();

  const screenInnerW = L.screenW - 0.048 * S;
  const screenInnerD = L.screenD - 0.048 * S;
  const screenPlateGeo = makeRoundedBox(screenInnerW, 0.008 * S, screenInnerD, 0.002 * S, 1, 2.5);
  const screenPlate = makeMesh('groovebox_screen_plate', screenPlateGeo, matTrim);
  screenPlate.position.set(0, L.screenH - 0.006 * S, L.screenD * 0.5);
  lidOffset.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('groovebox_oled_screen', screenPlate, matScreenDecal, [screenInnerW * 0.96, screenInnerD * 0.96], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const screenLensGeo = makeRoundedBox(screenInnerW * 0.98, 0.004 * S, screenInnerD * 0.98, 0.0015 * S, 1, 2.5);
  const screenLens = makeMesh('groovebox_screen_glass', screenLensGeo, matGlass, false);
  screenLens.position.set(0, L.screenH + 0.002 * S, L.screenD * 0.5);
  lidOffset.add(screenLens);
  screenLensGeo.dispose();

  const screenBackRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW * 0.74, 0.010 * S, 0.020 * S, 0.003 * S, 1, 2.5));
  for (let ri = 0; ri < 3; ri++) {
    const rib = makeMesh(`groovebox_screen_rib_${ri + 1}`, screenBackRibGeo, matChassis);
    rib.position.set(0, 0.002 * S, L.screenD * (0.28 + ri * 0.22));
    lidOffset.add(rib);
  }
  screenBackRibGeo.dispose();

  const rearIoBayGeo = makeRecessedPanel(L.bodyW * 0.84, L.bodyH * 0.62, 0.026 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const rearIoBay = markNamedPart(makeMesh('groovebox_rear_io_bay', rearIoBayGeo, matTrim));
  rearIoBay.position.set(0, L.footH + L.subH + L.bodyH * 0.52, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearIoBay);
  rearIoBayGeo.dispose();

  mountSurfaceDecal('groovebox_rear_io_label', rearIoBay, matRearIoDecal, [L.bodyW * 0.72, 0.022 * S], {
    face: '-z',
    offsetUV: [0, 0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const jackNutGeo = makeLatheProfile([
    [0, 0],
    [L.rJack, 0],
    [L.rJack, 0.010 * S],
    [L.rJack * 0.72, 0.016 * S],
    [0, 0.016 * S]
  ], 6);
  for (let ji = 0; ji < 4; ji++) {
    const jx = -L.bodyW * 0.30 + ji * (0.065 * S);
    const jack = makeMesh(`groovebox_rear_jack_${ji + 1}`, jackNutGeo, matMetal);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx, L.footH + L.subH + L.bodyH * 0.44, -L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(jack);
  }
  jackNutGeo.dispose();

  const midiGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0, 0.012 * S]
  ], 12);
  for (const [mi, mx] of [[1, L.bodyW * 0.08], [2, L.bodyW * 0.16]]) {
    const midi = makeMesh(`groovebox_rear_midi_${mi}`, midiGeo, matMetal);
    midi.rotation.x = -Math.PI * 0.5;
    midi.position.set(mx, L.footH + L.subH + L.bodyH * 0.44, -L.bodyD * 0.5 - 0.008 * S);
    animGroup.add(midi);
  }
  midiGeo.dispose();

  const pwrSwitchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.018 * S, 0.003 * S, 1, 2.4));
  const pwrSwitch = makeMesh('groovebox_power_switch', pwrSwitchGeo, matBtnRec);
  pwrSwitch.position.set(L.bodyW * 0.30, L.footH + L.subH + L.bodyH * 0.44, -L.bodyD * 0.5 - 0.012 * S);
  animGroup.add(pwrSwitch);
  pwrSwitchGeo.dispose();

  addSocket('interior_socket', animGroup, [-L.bodyW * 0.16, deckSurfaceY + 0.016 * S, -L.bodyD * 0.28], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.screenH + 0.006 * S, L.screenD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.26, L.footH + L.subH + L.bodyH * 0.44, -L.bodyD * 0.5 - 0.020 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_groovebox_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_groovebox_screen',
    type: 'box',
    parentNode: lidOffset,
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