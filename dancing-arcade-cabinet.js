// Asset: dancing_arcade_cabinet | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Upright rhythm-dance arcade cabinet with recessed CRT/LCD display, arched neon marquee,
// openable front coin/service bay (door_l_pivot), and modular solo/twin dance stage with chrome safety bars.

export const meta = {
  id: 'dancing_arcade_cabinet',
  name: 'Dancing Arcade Cabinet',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'interactive_machine', 'openable_service_door', 'customizable_colorway'],
  sceneTags: ['arcade', 'dancing', 'rhythm', 'retro_tech', 'neon', 'game', 'cabinet', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hinged coin/service bay for token boxes or repair pickups',
    top_stack: 'Top crown of the marquee header for plushies, trophies, or signage',
    slot_1: 'Right side of the control console deck for drink cups or arcade cards',
    seat_point_1: 'Center of Player 1 dance pad facing the cabinet screen',
    seat_point_2: 'Center of Player 2 dance pad facing the cabinet screen (when twin pads enabled)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_cyber',
      options: ['neon_cyber', 'retro_arcade', 'pastel_pop']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hasTwinPads: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSafetyBars: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    serviceDoorOpen: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Neon Twin Versus',
      values: { colorway: 'neon_cyber', accentColor: '', hasTwinPads: true, hasSafetyBars: true, serviceDoorOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Classic',
      values: { colorway: 'retro_arcade', accentColor: '', hasTwinPads: false, hasSafetyBars: false, serviceDoorOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Pop Deluxe',
      values: { colorway: 'pastel_pop', accentColor: '#FF3B6B', hasTwinPads: true, hasSafetyBars: true, serviceDoorOpen: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Arcade Glow',
      values: { colorway: 'neon_cyber', accentColor: '#00E5FF', hasTwinPads: true, hasSafetyBars: true, serviceDoorOpen: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Solo Pro Bar Edition',
      values: { colorway: 'retro_arcade', accentColor: '#FF9E2C', hasTwinPads: false, hasSafetyBars: true, serviceDoorOpen: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arcade_token_changer',
    'retro_claw_machine',
    'neon_arcade_stool',
    'arcade_prize_counter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_cyber', 'retro_arcade', 'pastel_pop'], 'neon_cyber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hasTwinPads = options.hasTwinPads !== undefined ? Boolean(options.hasTwinPads) : true;
  const hasSafetyBars = options.hasSafetyBars !== undefined ? Boolean(options.hasSafetyBars) : true;
  const serviceDoorOpen = clamp(options.serviceDoorOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, hasTwinPads, hasSafetyBars, serviceDoorOpen, nightMode, scale: scaleVal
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
    neon_cyber: {
      body: '#262C3D',
      sideStripe: '#1D2230',
      trim: '#353C4B',
      steel: '#B8C4D0',
      darkMetal: '#2E3440',
      neonA: '#00E5FF',
      neonB: '#FF3B6B',
      btnGreen: '#2FE67A'
    },
    retro_arcade: {
      body: '#2C498C',
      sideStripe: '#C93B4B',
      trim: '#333842',
      steel: '#C4CCD4',
      darkMetal: '#343A44',
      neonA: '#FF9E2C',
      neonB: '#00E5FF',
      btnGreen: '#43D96B'
    },
    pastel_pop: {
      body: '#F2EEF7',
      sideStripe: '#5E4B9E',
      trim: '#4A475C',
      steel: '#D0D7E2',
      darkMetal: '#3E3B4D',
      neonA: '#FF5FA2',
      neonB: '#2EE6D6',
      btnGreen: '#7CE650'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_cyber;
  const neonAHex = resolveHex(accentColor, pal.neonA);

  const S = scaleVal;
  const cabW = (hasTwinPads ? 1.48 : 0.94) * S;
  const cabD = 0.74 * S;
  const footH = 0.045 * S;
  const lowerH = 0.88 * S;
  const consoleY = footH + lowerH;
  const consoleH = 0.14 * S;
  const consoleProtrude = 0.14 * S;
  const monitorY = consoleY + consoleH;
  const monitorH = 0.64 * S;
  const marqueeY = monitorY + monitorH;
  const marqueeH = 0.34 * S;
  const totalH = marqueeY + marqueeH;
  const cabCenterZ = -0.52 * S;
  const cabFrontZ = cabCenterZ + cabD * 0.5;
  const cabRearZ = cabCenterZ - cabD * 0.5;

  const stageW = (hasTwinPads ? 1.64 : 0.92) * S;
  const stageD = 0.98 * S;
  const stageH = 0.115 * S;
  const stageCenterZ = cabFrontZ + 0.05 * S + stageD * 0.5;
  const stageRearZ = stageCenterZ - stageD * 0.5;
  const stageFrontZ = stageCenterZ + stageD * 0.5;
  const padSize = 0.72 * S;
  const padSpacingX = hasTwinPads ? 0.395 * S : 0.0;

  const doorBayW = 0.42 * S;
  const doorBayH = 0.48 * S;
  const doorBayD = 0.16 * S;
  const doorBayY = footH + 0.44 * S;
  const doorThick = 0.024 * S;

  const barHeight = 0.94 * S;
  const barZ = stageFrontZ - 0.075 * S;

  const L = strictLayout({
    S, hasTwinPads, hasSafetyBars,
    cabW, cabD, footH, lowerH, consoleY, consoleH, consoleProtrude,
    monitorY, monitorH, marqueeY, marqueeH, totalH,
    cabCenterZ, cabFrontZ, cabRearZ,
    stageW, stageD, stageH, stageCenterZ, stageRearZ, stageFrontZ,
    padSize, padSpacingX,
    doorBayW, doorBayH, doorBayD, doorBayY, doorThick,
    barHeight, barZ
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matBody = makeMat('mat_cab_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matSideStripe = makeMat('mat_cab_stripe', 'cloth_accent', {
    color: pal.sideStripe, roughness: 0.54, metalness: 0.06
  });
  const matTrim = makeMat('mat_cab_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_stage_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'panel_lines'
  });
  const matDarkMetal = makeMat('mat_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matNeonA = makeMat('mat_neon_primary', 'emissive_core', {
    color: neonAHex, roughness: 0.18, metalness: 0.08,
    emissive: neonAHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: neonAHex, dayEmissiveIntensity: 0.22,
    nightEmissive: neonAHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matNeonB = makeMat('mat_neon_secondary', 'emissive_core', {
    color: pal.neonB, roughness: 0.18, metalness: 0.08,
    emissive: pal.neonB, emissiveIntensity: nightMode ? 1.25 : 0.20,
    dayEmissive: pal.neonB, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.neonB, nightEmissiveIntensity: 1.25
  });
  const matBtnGreen = makeMat('mat_btn_start', 'emissive_core', {
    color: pal.btnGreen, roughness: 0.20, metalness: 0.05,
    emissive: pal.btnGreen, emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: pal.btnGreen, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.btnGreen, nightEmissiveIntensity: 1.15
  });

  const matScreenDecal = makeCanvasDecal('mat_screen_decal', (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#0D132B');
    grad.addColorStop(0.55, '#1A1138');
    grad.addColorStop(1, '#0A1E33');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(0, 229, 255, 0.28)';
    ctx.lineWidth = 2;
    for (let gx = 40; gx < w; gx += 48) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
    }
    for (let gy = 36; gy < h; gy += 40) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
    }

    ctx.fillStyle = '#0B1020';
    ctx.fillRect(26, 20, w - 52, 26);
    ctx.fillStyle = '#00E5FF';
    ctx.fillRect(30, 24, (w - 60) * 0.42, 18);
    ctx.fillStyle = '#FF3B6B';
    ctx.fillRect(w * 0.52, 24, (w - 60) * 0.42, 18);

    const drawArrow = (cx, cy, r, ang, col) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ang);
      ctx.fillStyle = col;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.85, 0);
      ctx.lineTo(r * 0.35, 0);
      ctx.lineTo(r * 0.35, r * 0.85);
      ctx.lineTo(-r * 0.35, r * 0.85);
      ctx.lineTo(-r * 0.35, 0);
      ctx.lineTo(-r * 0.85, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };

    const lanes = [w * 0.16, w * 0.27, w * 0.38, w * 0.49, w * 0.62, w * 0.73, w * 0.84];
    const angs = [-Math.PI / 2, Math.PI, 0, Math.PI / 2, -Math.PI / 2, 0, Math.PI / 2];
    const cols = ['#FF3B6B', '#00E5FF', '#00E5FF', '#FF3B6B', '#FF9E2C', '#2FE67A', '#FF3B6B'];
    for (let i = 0; i < lanes.length; i++) {
      drawArrow(lanes[i], 88, 18, angs[i], 'rgba(255,255,255,0.22)');
      drawArrow(lanes[i], 145 + (i % 3) * 44, 19, angs[i], cols[i]);
    }

    ctx.fillStyle = '#FFF6E5';
    ctx.font = 'bold 34px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PERFECT  999', w * 0.5, h * 0.62, w - 64);

    ctx.fillStyle = '#00E5FF';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('BPM 175  •  STAGE FINAL', w * 0.5, h - 24, w - 64);
  }, {
    width: 512, height: 320, transparent: false, roughness: 0.22, metalness: 0.04,
    dayEmissive: '#1D3354', dayEmissiveIntensity: 0.26,
    nightEmissive: '#6CEEFF', nightEmissiveIntensity: 0.78
  });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#1B0E3B');
    grad.addColorStop(0.5, '#3E145E');
    grad.addColorStop(1, '#10274A');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#00E5FF';
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    ctx.strokeStyle = '#FF3B6B';
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 20, w - 40, h - 40);

    ctx.fillStyle = '#FFF6E5';
    ctx.font = '900 54px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('GROOVE STEP DX', w * 0.5, h * 0.58, w - 72);

    ctx.fillStyle = '#FFD166';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('SUPER RHYTHM STAGE', w * 0.5, h * 0.82, w - 80);
  }, {
    width: 512, height: 160, transparent: false, roughness: 0.24, metalness: 0.06,
    dayEmissive: '#281C44', dayEmissiveIntensity: 0.24,
    nightEmissive: '#FF8AD4', nightEmissiveIntensity: 0.82
  });

  const matArrowDecalA = makeCanvasDecal('mat_arrow_decal_a', (ctx, w, h) => {
    ctx.fillStyle = '#0D2638';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#00E5FF';
    ctx.lineWidth = 14;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.fillStyle = '#00E5FF';
    ctx.beginPath();
    ctx.moveTo(w * 0.5, 36);
    ctx.lineTo(w - 42, h * 0.52);
    ctx.lineTo(w * 0.66, h * 0.52);
    ctx.lineTo(w * 0.66, h - 40);
    ctx.lineTo(w * 0.34, h - 40);
    ctx.lineTo(w * 0.34, h * 0.52);
    ctx.lineTo(42, h * 0.52);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 6;
    ctx.stroke();
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.20, metalness: 0.08,
    dayEmissive: '#005A70', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });

  const matArrowDecalB = makeCanvasDecal('mat_arrow_decal_b', (ctx, w, h) => {
    ctx.fillStyle = '#380E22';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#FF3B6B';
    ctx.lineWidth = 14;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.fillStyle = '#FF3B6B';
    ctx.beginPath();
    ctx.moveTo(w * 0.5, 36);
    ctx.lineTo(w - 42, h * 0.52);
    ctx.lineTo(w * 0.66, h * 0.52);
    ctx.lineTo(w * 0.66, h - 40);
    ctx.lineTo(w * 0.34, h - 40);
    ctx.lineTo(w * 0.34, h * 0.52);
    ctx.lineTo(42, h * 0.52);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 6;
    ctx.stroke();
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.20, metalness: 0.08,
    dayEmissive: '#66142A', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FF3B6B', nightEmissiveIntensity: 0.92
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_cyber;
    const nA = rHex(applied.accentColor, p.neonA);
    if (matByName.mat_cab_body) matByName.mat_cab_body.color.set(p.body);
    if (matByName.mat_cab_stripe) matByName.mat_cab_stripe.color.set(p.sideStripe);
    if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
    if (matByName.mat_stage_steel) matByName.mat_stage_steel.color.set(p.steel);
    if (matByName.mat_dark_metal) matByName.mat_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_neon_primary) {
      matByName.mat_neon_primary.color.set(nA);
      setDayEmissive(matByName.mat_neon_primary, nA, 0.22);
      setNightEmissive(matByName.mat_neon_primary, nA, 1.35);
    }
    if (matByName.mat_neon_secondary) {
      matByName.mat_neon_secondary.color.set(p.neonB);
      setDayEmissive(matByName.mat_neon_secondary, p.neonB, 0.20);
      setNightEmissive(matByName.mat_neon_secondary, p.neonB, 1.25);
    }
    if (matByName.mat_btn_start) {
      matByName.mat_btn_start.color.set(p.btnGreen);
      setDayEmissive(matByName.mat_btn_start, p.btnGreen, 0.18);
      setNightEmissive(matByName.mat_btn_start, p.btnGreen, 1.15);
    }
    if (matByName.mat_screen_decal) {
      setDayEmissive(matByName.mat_screen_decal, '#1D3354', 0.26);
      setNightEmissive(matByName.mat_screen_decal, '#6CEEFF', 0.78);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, '#281C44', 0.24);
      setNightEmissive(matByName.mat_marquee_decal, '#FF8AD4', 0.82);
    }
    if (matByName.mat_arrow_decal_a) {
      setDayEmissive(matByName.mat_arrow_decal_a, '#005A70', 0.22);
      setNightEmissive(matByName.mat_arrow_decal_a, nA, 0.92);
    }
    if (matByName.mat_arrow_decal_b) {
      setDayEmissive(matByName.mat_arrow_decal_b, '#66142A', 0.22);
      setNightEmissive(matByName.mat_arrow_decal_b, p.neonB, 0.92);
    }
  });

  // 1. Cabinet Base Feet & Main Lower Housing
  const rFoot = 0.048 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 0.96, L.footH * 0.55], [rFoot * 0.78, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cab_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.cabW * 0.5 - 0.10 * S), 0, L.cabCenterZ + sz * (L.cabD * 0.5 - 0.10 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const lowerGeo = makeRoundedBox(L.cabW - 0.08 * S, L.lowerH, L.cabD - 0.04 * S, 0.024 * S, 2, smoothVal);
  const lowerMesh = markNamedPart(makeMesh('cabinet_lower_body', lowerGeo, matBody));
  lowerMesh.position.set(0, L.footH + L.lowerH * 0.5, L.cabCenterZ);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  // Sculpted Arcade Side Cheeks (Left & Right swept profile)
  const cheekPts = [
    [-L.cabD * 0.5, L.footH],
    [L.cabD * 0.5, L.footH],
    [L.cabD * 0.5 + L.consoleProtrude, L.consoleY],
    [L.cabD * 0.5 + L.consoleProtrude * 0.85, L.monitorY],
    [L.cabD * 0.42, L.marqueeY - 0.04 * S],
    [L.cabD * 0.5 + 0.08 * S, L.marqueeY + 0.06 * S],
    [L.cabD * 0.44, L.totalH],
    [-L.cabD * 0.44, L.totalH - 0.04 * S],
    [-L.cabD * 0.5, L.marqueeY],
    [-L.cabD * 0.5, L.footH]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.056 * S, 0.014 * S, {
    axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const stripeGeo = makeRoundedBox(0.016 * S, L.totalH * 0.72, 0.065 * S, 0.006 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`cabinet_side_cheek_${tag}`, cheekGeo, matBody));
    cheek.position.set(sx * (L.cabW * 0.5 - 0.026 * S), 0, L.cabCenterZ);
    animGroup.add(cheek);

    const stripe = makeMesh(`cabinet_side_stripe_${tag}`, stripeGeo, matSideStripe);
    stripe.position.set(sx * (L.cabW * 0.5 + 0.008 * S), L.footH + L.totalH * 0.42, L.cabCenterZ + 0.06 * S);
    animGroup.add(stripe);

    const sideNeonGeo = makeRoundedBox(0.014 * S, L.monitorH + 0.28 * S, 0.022 * S, 0.005 * S, 1, 2.4);
    const sideNeon = makeMesh(`cabinet_side_neon_${tag}`, sideNeonGeo, sx > 0 ? matNeonA : matNeonB, false);
    sideNeon.position.set(sx * (L.cabW * 0.5 + 0.012 * S), L.monitorY + L.monitorH * 0.45, L.cabFrontZ - 0.02 * S);
    animGroup.add(sideNeon);
    sideNeonGeo.dispose();
  }
  cheekGeo.dispose();
  stripeGeo.dispose();

  // 2. Recessed Coin / Service Bay + Articulated Door (door_l_pivot)
  const bayGeo = makeRecessedPanel(L.doorBayW, L.doorBayH, L.doorBayD, 0.032 * S, L.doorBayD * 0.78, 0.010 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('service_coin_bay', bayGeo, matDarkMetal));
  bayMesh.position.set(0, L.doorBayY, L.cabFrontZ - 0.02 * S);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const coinBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorBayW * 0.62, L.doorBayH * 0.48, 0.085 * S, 0.010 * S, 1, 2.8));
  const coinBox = makeMesh('interior_coin_box', coinBoxGeo, matSteel);
  coinBox.position.set(0, L.doorBayY - L.doorBayH * 0.16, L.cabFrontZ - 0.035 * S);
  animGroup.add(coinBox);
  coinBoxGeo.dispose();

  const doorW = L.doorBayW - 0.056 * S;
  const doorH = L.doorBayH - 0.056 * S;
  const doorFrontZ = L.cabFrontZ - 0.02 * S + L.doorBayD * 0.5 + 0.006 * S;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-doorW * 0.5, L.doorBayY, doorFrontZ], {
    role: 'service_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: serviceDoorOpen
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -serviceDoorOpen * 1.55, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, L.doorThick, 0.008 * S, 1, 2.8));
  const doorPanel = markNamedPart(makeMesh('service_coin_door', doorPanelGeo, matDarkMetal));
  doorPanel.position.set(doorW * 0.5, 0, L.doorThick * 0.5);
  doorLOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const coinSlotGeo = makeRoundedBox(0.058 * S, 0.072 * S, 0.018 * S, 0.005 * S, 1, 2.6);
  const coinReturnGeo = makeRoundedBox(0.052 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.6);
  for (const [idx, ox] of [[1, 0.30], [2, 0.70]]) {
    const slot = makeMesh(`coin_slot_${idx}`, coinSlotGeo, matNeonB, false);
    slot.position.set(doorW * ox, doorH * 0.18, L.doorThick + 0.008 * S);
    doorLOffset.add(slot);

    const ret = makeMesh(`coin_return_${idx}`, coinReturnGeo, matSteel);
    ret.position.set(doorW * ox, -doorH * 0.20, L.doorThick + 0.007 * S);
    doorLOffset.add(ret);
  }
  coinSlotGeo.dispose();
  coinReturnGeo.dispose();

  const lockCyl = makeMesh('service_door_lock', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 10), matSteel);
  lockCyl.rotation.x = Math.PI / 2;
  lockCyl.position.set(doorW * 0.88, 0, L.doorThick + 0.008 * S);
  doorLOffset.add(lockCyl);

  // Lower Front Bass Subwoofers (flanking the service bay when twin pads active)
  if (L.hasTwinPads) {
    const rSub = 0.145 * S;
    const subRingGeo = new THREE.TorusGeometry(rSub, 0.018 * S, 8, 18);
    const subConeGeo = makeLatheProfile([
      [0, 0], [rSub * 0.32, 0.014 * S], [rSub * 0.92, -0.022 * S], [rSub, 0], [0, 0]
    ], 16);
    for (const sx of [-1, 1]) {
      const subX = sx * (L.cabW * 0.32);
      const subRing = makeMesh(`lower_sub_ring_${sx > 0 ? 'l' : 'r'}`, subRingGeo, matSteel);
      subRing.position.set(subX, L.doorBayY, L.cabFrontZ + 0.006 * S);
      animGroup.add(subRing);

      const subCone = makeMesh(`lower_sub_cone_${sx > 0 ? 'l' : 'r'}`, subConeGeo, matTrim);
      subCone.rotation.x = Math.PI / 2;
      subCone.position.set(subX, L.doorBayY, L.cabFrontZ + 0.002 * S);
      animGroup.add(subCone);
    }
    subRingGeo.dispose();
    subConeGeo.dispose();
  }

  // 3. Control Console Deck + Selector Buttons + Card Reader
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.06 * S, L.consoleH, L.cabD + L.consoleProtrude, 0.020 * S, 2, smoothVal));
  const consoleMesh = markNamedPart(makeMesh('control_console_deck', consoleGeo, matTrim));
  consoleMesh.position.set(0, L.consoleY + L.consoleH * 0.5, L.cabCenterZ + L.consoleProtrude * 0.48);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const rBtn = 0.024 * S;
  const startBtnGeo = new THREE.CylinderGeometry(rBtn, rBtn * 1.12, 0.022 * S, 12);
  const selBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.020 * S, 0.044 * S, 0.006 * S, 1, 2.5));
  const playerOffsets = L.hasTwinPads ? [-0.30 * S, 0.30 * S] : [0];
  for (const [pIdx, px] of playerOffsets.entries()) {
    const startBtn = makeMesh(`console_start_btn_p${pIdx + 1}`, startBtnGeo, matBtnGreen, false);
    startBtn.position.set(px, L.monitorY + 0.008 * S, L.cabFrontZ + L.consoleProtrude * 0.52);
    animGroup.add(startBtn);

    for (const [bIdx, bx] of [[-0.075 * S, 'l'], [0.075 * S, 'r']]) {
      const selBtn = makeMesh(`console_arrow_btn_p${pIdx + 1}_${bx}`, selBtnGeo, pIdx === 0 ? matNeonA : matNeonB, false);
      selBtn.position.set(px + bIdx, L.monitorY + 0.008 * S, L.cabFrontZ + L.consoleProtrude * 0.52);
      animGroup.add(selBtn);
    }
  }
  startBtnGeo.dispose();
  selBtnGeo.dispose();

  // Asymmetric NFC/Arcade Card Reader on right console shoulder
  const readerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.13 * S, 0.008 * S, 1, 2.6));
  const readerMesh = markNamedPart(makeMesh('console_card_reader', readerGeo, matDarkMetal));
  readerMesh.position.set(L.cabW * 0.38, L.monitorY + 0.018 * S, L.cabFrontZ + L.consoleProtrude * 0.35);
  animGroup.add(readerMesh);
  readerGeo.dispose();

  const readerStripGeo = makeRoundedBox(0.082 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.2);
  const readerStrip = makeMesh('console_card_reader_led', readerStripGeo, matNeonA, false);
  readerStrip.position.set(L.cabW * 0.38, L.monitorY + 0.038 * S, L.cabFrontZ + L.consoleProtrude * 0.35 + 0.03 * S);
  animGroup.add(readerStrip);
  readerStripGeo.dispose();

  // 4. Recessed Monitor Housing + Rhythm Screen Decal + Protective Glass
  const monW = L.cabW - 0.12 * S;
  const monD = L.cabD - 0.08 * S;
  const monGeo = makeRecessedPanel(monW, L.monitorH, monD, 0.068 * S, 0.10 * S, 0.018 * S, { upAxis: '+z' });
  const monMesh = markNamedPart(makeMesh('monitor_recessed_bay', monGeo, matBody));
  monMesh.position.set(0, L.monitorY + L.monitorH * 0.5, L.cabCenterZ - 0.02 * S);
  animGroup.add(monMesh);
  monGeo.dispose();

  const screenW = monW - 0.15 * S;
  const screenH = L.monitorH - 0.15 * S;
  const screenPlateGeo = makeRoundedBox(screenW, screenH, 0.024 * S, 0.006 * S, 1, 2.4);
  const screenPlate = markNamedPart(makeMesh('monitor_screen_panel', screenPlateGeo, matDarkMetal));
  const monFrontZ = (L.cabCenterZ - 0.02 * S) + monD * 0.5;
  screenPlate.position.set(0, L.monitorY + L.monitorH * 0.5, monFrontZ - 0.072 * S);
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('monitor_screen_graphic', screenPlate, matScreenDecal, [screenW * 0.96, screenH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(screenW + 0.02 * S, screenH + 0.02 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const glassPane = markNamedPart(makeMesh('monitor_glass_shield', glassGeo, matGlass, false));
  glassPane.position.set(0, L.monitorY + L.monitorH * 0.5, monFrontZ - 0.024 * S);
  animGroup.add(glassPane);
  glassGeo.dispose();

  // 5. Overhead Arched Marquee Lightbox + Stereo Speaker Pods
  const marqW = L.cabW + 0.04 * S;
  const marqD = L.cabD * 0.84;
  const marqGeo = bakeConvexEdgeHighlight(makeRoundedBox(marqW, L.marqueeH, marqD, 0.028 * S, 2, smoothVal, 0.94));
  const marqMesh = markNamedPart(makeMesh('marquee_header_box', marqGeo, matBody));
  marqMesh.position.set(0, L.marqueeY + L.marqueeH * 0.5, L.cabCenterZ + 0.04 * S);
  animGroup.add(marqMesh);
  marqGeo.dispose();

  const marqSignW = marqW * 0.72;
  const marqSignH = L.marqueeH * 0.66;
  const marqSignGeo = makeRoundedBox(marqSignW, marqSignH, 0.024 * S, 0.008 * S, 1, 2.4);
  const marqSignPlate = markNamedPart(makeMesh('marquee_sign_plate', marqSignGeo, matDarkMetal));
  marqSignPlate.position.set(0, L.marqueeY + L.marqueeH * 0.5, L.cabCenterZ + 0.04 * S + marqD * 0.5 + 0.008 * S);
  animGroup.add(marqSignPlate);
  marqSignGeo.dispose();

  mountSurfaceDecal('marquee_title_graphic', marqSignPlate, matMarqueeDecal, [marqSignW * 0.96, marqSignH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Top Marquee Neon Crown Bar & Twin Stereo Speaker Pods
  const crownGeo = makeRoundedBox(marqW * 0.84, 0.032 * S, 0.042 * S, 0.010 * S, 1, 2.4);
  const crownBar = makeMesh('marquee_neon_crown', crownGeo, matNeonA, false);
  crownBar.position.set(0, L.totalH + 0.014 * S, L.cabCenterZ + 0.08 * S + marqD * 0.36);
  animGroup.add(crownBar);
  crownGeo.dispose();

  const spkPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.30 * S, 0.24 * S, 0.022 * S, 2, 2.4));
  const rWoofer = 0.068 * S;
  const rTweeter = 0.036 * S;
  const wooferRingGeo = new THREE.TorusGeometry(rWoofer, 0.012 * S, 8, 16);
  const tweeterRingGeo = new THREE.TorusGeometry(rTweeter, 0.008 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const spkX = sx * (marqW * 0.5 + 0.075 * S);
    const spkY = L.marqueeY + L.marqueeH * 0.46;
    const spkZ = L.cabCenterZ + 0.14 * S;

    const pod = markNamedPart(makeMesh(`speaker_pod_${tag}`, spkPodGeo, matDarkMetal));
    pod.position.set(spkX, spkY, spkZ);
    pod.rotation.y = -sx * 0.22;
    animGroup.add(pod);

    const wRing = makeMesh(`speaker_woofer_${tag}`, wooferRingGeo, sx > 0 ? matNeonA : matNeonB, false);
    wRing.position.set(spkX - sx * 0.016 * S, spkY - 0.05 * S, spkZ + 0.122 * S);
    wRing.rotation.y = -sx * 0.22;
    animGroup.add(wRing);

    const tRing = makeMesh(`speaker_tweeter_${tag}`, tweeterRingGeo, matSteel);
    tRing.position.set(spkX - sx * 0.016 * S, spkY + 0.075 * S, spkZ + 0.122 * S);
    tRing.rotation.y = -sx * 0.22;
    animGroup.add(tRing);
  }
  spkPodGeo.dispose();
  wooferRingGeo.dispose();
  tweeterRingGeo.dispose();

  // 6. Back-3/4 Polish: Rear Service Hatch, Ventilation Louvers & Power Conduit
  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.66, L.lowerH * 0.72, 0.024 * S, 0.010 * S, 1, 2.6));
  const rearHatch = markNamedPart(makeMesh('rear_service_hatch', rearHatchGeo, matDarkMetal));
  rearHatch.position.set(0, L.footH + L.lowerH * 0.50, L.cabRearZ - 0.004 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.52, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`rear_vent_louver_${i + 1}`, louverGeo, matTrim);
    louver.position.set(0, L.monitorY + 0.16 * S + i * 0.11 * S, L.cabRearZ - 0.004 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const pwrBoxGeo = makeRoundedBox(0.16 * S, 0.14 * S, 0.06 * S, 0.010 * S, 1, 2.6);
  const pwrBox = makeMesh('rear_power_box', pwrBoxGeo, matSteel);
  pwrBox.position.set(-L.cabW * 0.26, L.footH + 0.14 * S, L.cabRearZ - 0.024 * S);
  animGroup.add(pwrBox);
  pwrBoxGeo.dispose();

  // 7. Cable Bridge & Extended Dance Stage Platform
  const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.76, L.stageH * 0.72, 0.18 * S, 0.014 * S, 1, 2.6));
  const bridgeMesh = markNamedPart(makeMesh('stage_cable_bridge', bridgeGeo, matTrim));
  bridgeMesh.position.set(0, L.stageH * 0.36, L.cabFrontZ + 0.02 * S);
  animGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  const stageDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stageW, L.stageH, L.stageD, 0.020 * S, 2, smoothVal));
  const stageDeck = markNamedPart(makeMesh('dance_stage_platform', stageDeckGeo, matSteel));
  stageDeck.position.set(0, L.stageH * 0.5, L.stageCenterZ);
  animGroup.add(stageDeck);
  stageDeckGeo.dispose();

  // Stage Side Neon Edge Strips & Corner Bumpers
  const stageNeonGeo = makeRoundedBox(0.018 * S, 0.026 * S, L.stageD * 0.78, 0.006 * S, 1, 2.4);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.stageH + 0.010 * S, 0.11 * S, 0.016 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const sNeon = makeMesh(`stage_side_neon_${sx > 0 ? 'l' : 'r'}`, stageNeonGeo, sx > 0 ? matNeonA : matNeonB, false);
    sNeon.position.set(sx * (L.stageW * 0.5 + 0.006 * S), L.stageH * 0.52, L.stageCenterZ);
    animGroup.add(sNeon);

    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`stage_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.stageW * 0.5 - 0.036 * S), L.stageH * 0.5 + 0.004 * S, L.stageCenterZ + sz * (L.stageD * 0.5 - 0.036 * S));
      animGroup.add(bumper);
    }
  }
  stageNeonGeo.dispose();
  bumperGeo.dispose();

  // Dance Pad Grid (1 Pad for Solo, 2 Pads for Twin Versus)
  const padCentersX = L.hasTwinPads ? [-L.padSpacingX, L.padSpacingX] : [0];
  const tileSize = L.padSize * 0.305;
  const tileStep = L.padSize * 0.325;
  const tileH = 0.014 * S;
  const arrowTileGeo = bakeConvexEdgeHighlight(makeRoundedBox(tileSize, tileH, tileSize, 0.005 * S, 1, 2.4));
  const cornerTileGeo = bakeConvexEdgeHighlight(makeRoundedBox(tileSize * 0.96, tileH * 0.85, tileSize * 0.96, 0.005 * S, 1, 2.6));
  const padRimGeo = makeRoundedBox(L.padSize + 0.036 * S, 0.012 * S, L.padSize + 0.036 * S, 0.006 * S, 1, 2.6);

  const arrowDirs = [
    ['up', 0, -tileStep, 0, true],
    ['down', 0, tileStep, Math.PI, true],
    ['left', -tileStep, 0, Math.PI / 2, false],
    ['right', tileStep, 0, -Math.PI / 2, false]
  ];
  const cornerOffsets = [[-tileStep, -tileStep], [tileStep, -tileStep], [-tileStep, tileStep], [tileStep, tileStep]];

  for (const [pIdx, pcx] of padCentersX.entries()) {
    const pTag = `p${pIdx + 1}`;
    const rim = makeMesh(`dance_pad_rim_${pTag}`, padRimGeo, matDarkMetal);
    rim.position.set(pcx, L.stageH + 0.002 * S, L.stageCenterZ - 0.03 * S);
    animGroup.add(rim);

    const centerTile = makeMesh(`dance_pad_center_${pTag}`, cornerTileGeo, matDarkMetal);
    centerTile.position.set(pcx, L.stageH + 0.009 * S, L.stageCenterZ - 0.03 * S);
    animGroup.add(centerTile);

    for (const [cIdx, [cx, cz]] of cornerOffsets.entries()) {
      const cTile = makeMesh(`dance_pad_corner_${pTag}_${cIdx + 1}`, cornerTileGeo, matSteel);
      cTile.position.set(pcx + cx, L.stageH + 0.009 * S, L.stageCenterZ - 0.03 * S + cz);
      animGroup.add(cTile);
    }

    for (const [dirName, ax, az, rollRad, useA] of arrowDirs) {
      const aTile = markNamedPart(makeMesh(`dance_arrow_${pTag}_${dirName}`, arrowTileGeo, matDarkMetal));
      aTile.position.set(pcx + ax, L.stageH + 0.010 * S, L.stageCenterZ - 0.03 * S + az);
      animGroup.add(aTile);

      mountSurfaceDecal(`dance_arrow_decal_${pTag}_${dirName}`, aTile, useA ? matArrowDecalA : matArrowDecalB, [tileSize * 0.90, tileSize * 0.90], {
        face: '+y',
        rollDeg: THREE.MathUtils.radToDeg(rollRad),
        surfaceOffset: 0.004 * S,
        parent: animGroup
      });
    }
  }
  arrowTileGeo.dispose();
  cornerTileGeo.dispose();
  padRimGeo.dispose();

  // 8. Rear Chrome Safety Grab Bars (when hasSafetyBars enabled)
  if (L.hasSafetyBars) {
    const rTube = 0.021 * S;
    const barHalfW = L.padSize * 0.34;
    const flangeGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.046 * S, 0.016 * S], [0.030 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const gripGeo = makeRoundedBox(barHalfW * 1.15, rTube * 2.55, rTube * 2.55, rTube * 0.85, 1, 2.4);

    for (const [pIdx, pcx] of padCentersX.entries()) {
      const pTag = `p${pIdx + 1}`;
      const barPts = [
        [pcx - barHalfW, L.stageH - 0.015 * S, L.barZ],
        [pcx - barHalfW, L.barHeight - 0.10 * S, L.barZ],
        [pcx - barHalfW * 0.82, L.barHeight, L.barZ],
        [pcx, L.barHeight, L.barZ],
        [pcx + barHalfW * 0.82, L.barHeight, L.barZ],
        [pcx + barHalfW, L.barHeight - 0.10 * S, L.barZ],
        [pcx + barHalfW, L.stageH - 0.015 * S, L.barZ]
      ];
      const barGeo = makeTaperedTube(barPts, rTube, 26, 10, { profile: 'round' });
      const barMesh = markNamedPart(makeMesh(`safety_grab_bar_${pTag}`, barGeo, matSteel));
      animGroup.add(barMesh);
      barGeo.dispose();

      const grip = makeMesh(`safety_bar_grip_${pTag}`, gripGeo, matTrim);
      grip.position.set(pcx, L.barHeight, L.barZ);
      animGroup.add(grip);

      for (const sx of [-1, 1]) {
        const flange = makeMesh(`safety_bar_flange_${pTag}_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matDarkMetal);
        flange.position.set(pcx + sx * barHalfW, L.stageH - 0.004 * S, L.barZ);
        animGroup.add(flange);
      }
    }
    flangeGeo.dispose();
    gripGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.doorBayY, L.cabFrontZ - 0.03 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, L.cabCenterZ + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.cabW * 0.36, L.monitorY, L.cabFrontZ + L.consoleProtrude * 0.38], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  for (const [pIdx, pcx] of padCentersX.entries()) {
    addSocket(`seat_point_${pIdx + 1}`, animGroup, [pcx, L.stageH + 0.014 * S, L.stageCenterZ - 0.03 * S], [0, Math.PI, 0], {
      accepts: ['character_rider', 'vfx_status']
    });
  }

  addCollider({
    name: 'col_cabinet_tower',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.totalH * 0.5, L.cabCenterZ + 0.02 * S],
    halfExtents: [L.cabW * 0.52, L.totalH * 0.5, (L.cabD + L.consoleProtrude) * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_dance_stage',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.stageH * 0.5 + 0.008 * S, L.stageCenterZ],
    halfExtents: [L.stageW * 0.5, L.stageH * 0.5 + 0.008 * S, L.stageD * 0.5],
    layer: 'prop'
  });
  if (L.hasSafetyBars) {
    addCollider({
      name: 'col_safety_bars',
      type: 'box',
      parentNode: animGroup,
      center: [0, (L.stageH + L.barHeight) * 0.5, L.barZ],
      halfExtents: [L.stageW * 0.44, (L.barHeight - L.stageH) * 0.5 + 0.02 * S, 0.05 * S],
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