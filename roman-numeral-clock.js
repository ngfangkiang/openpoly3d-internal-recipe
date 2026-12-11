// Asset: roman_numeral_clock | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted heirloom Roman numeral mantel clock with hinged glass bezel door, articulated hands, and swinging pendulum.
export const meta = {
  id: 'roman_numeral_clock',
  name: 'Roman Numeral Mantel Clock',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'openable_bezel', 'customizable_colorway'],
  sceneTags: ['clock', 'roman_numeral', 'timepiece', 'mantel', 'vintage', 'brass', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the Roman numeral dial face for status effects or magical glow overlays',
    top_stack: 'Top center of the clock crown pediment for small candles or keepsakes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heirloom_walnut',
      options: ['heirloom_walnut', 'obsidian_bronze', 'royal_alabaster']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.48,
      max: 0.72,
      step: 0.04
    },
    hasPendulumBay: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Heirloom Walnut Mantel',
      values: { colorway: 'heirloom_walnut', accentColor: '', caseHeight: 0.58, hasPendulumBay: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Timepiece',
      values: { colorway: 'obsidian_bronze', accentColor: '', caseHeight: 0.48, hasPendulumBay: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gallery Regulator',
      values: { colorway: 'royal_alabaster', accentColor: '', caseHeight: 0.72, hasPendulumBay: true, openAmount: 0.5, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Luminous Midnight Chrono',
      values: { colorway: 'obsidian_bronze', accentColor: '#00E5FF', caseHeight: 0.60, hasPendulumBay: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Mantle Carriage Clock',
      values: { colorway: 'royal_alabaster', accentColor: '#FF9E2C', caseHeight: 0.52, hasPendulumBay: false, openAmount: 0.4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'brass_pocket_compass',
    'vintage_desk_lamp',
    'antique_hourglass_timer',
    'ornate_wooden_mantel_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heirloom_walnut', 'obsidian_bronze', 'royal_alabaster'], 'heirloom_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseHeight = clamp(options.caseHeight, 0.48, 0.72, 0.58);
  const hasPendulumBay = options.hasPendulumBay !== undefined ? Boolean(options.hasPendulumBay) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseHeight, hasPendulumBay, openAmount, nightMode, scale: scaleVal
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
    heirloom_walnut: {
      wood: '#7D4E2D', darkWood: '#52321C', brass: '#D4A24C', iron: '#383F4A',
      dialBg: '#F6EDD9', dialInk: '#261D15', glow: '#FF9E2C'
    },
    obsidian_bronze: {
      wood: '#3A3F49', darkWood: '#252930', brass: '#C98E57', iron: '#2A2F38',
      dialBg: '#EFE6D5', dialInk: '#1E222A', glow: '#00E5FF'
    },
    royal_alabaster: {
      wood: '#E5DCCB', darkWood: '#314463', brass: '#E2B652', iron: '#2E3A4D',
      dialBg: '#FFF9EE', dialInk: '#202B3D', glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.heirloom_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.036 * S;
  const plinthBotH = 0.044 * S;
  const plinthTopH = 0.032 * S;
  const plinthY = footH + plinthBotH + plinthTopH;
  const bodyH = (hasPendulumBay ? caseHeight * 0.68 : caseHeight * 0.56) * S;
  const bodyW = (hasPendulumBay ? 0.36 : 0.40) * S;
  const bodyD = 0.20 * S;
  const plinthW = bodyW + 0.095 * S;
  const plinthD = bodyD + 0.075 * S;
  const crownH = 0.046 * S;
  const archR = bodyW * 0.44;
  const bodyTopY = plinthY + bodyH;
  const dialY = hasPendulumBay ? (plinthY + bodyH * 0.64) : (plinthY + bodyH * 0.52);
  const rDial = Math.min(bodyW * 0.35, bodyH * (hasPendulumBay ? 0.29 : 0.37));
  const rBezel = rDial + 0.022 * S;
  const rBezelInner = rDial - 0.006 * S;
  const dialThick = 0.014 * S;
  const dialZ = bodyD * 0.5 + 0.008 * S;
  const dialFaceZ = dialZ + dialThick * 0.5;
  const bezelFrontZ = dialFaceZ + 0.030 * S;
  const bayH = hasPendulumBay ? Math.max(0.11 * S, (dialY - rBezel - plinthY) * 0.78) : 0;
  const bayW = bodyW * 0.46;
  const bayY = plinthY + bayH * 0.5 + 0.016 * S;
  const topDeckY = bodyTopY + crownH + archR * 0.46;
  const rFoot = 0.026 * S;
  const rCol = 0.018 * S;
  const rPendBob = Math.min(bayW * 0.24, bayH * 0.22);

  const L = strictLayout({
    S, footH, plinthBotH, plinthTopH, plinthY,
    bodyH, bodyW, bodyD, plinthW, plinthD, crownH, archR, bodyTopY,
    dialY, rDial, rBezel, rBezelInner, dialThick, dialZ, dialFaceZ, bezelFrontZ,
    bayH, bayW, bayY, topDeckY, rFoot, rCol, rPendBob,
    hasPendulumBay
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_clock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: colorway === 'royal_alabaster' ? 'stone' : 'wood'
  });
  const matDarkTrim = makeMat('mat_clock_trim', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.56, metalness: 0.08
  });
  const matBrass = makeMat('mat_clock_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_clock_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matDialPlate = makeMat('mat_clock_dial_plate', 'primary_surface', {
    color: pal.dialBg, roughness: 0.52, metalness: 0.02
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_clock_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_clock_roman_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = Math.min(w, h) * 0.485;

    const bgGrad = ctx2d.createRadialGradient(cx, cy, rad * 0.1, cx, cy, rad);
    bgGrad.addColorStop(0, '#FFFBF0');
    bgGrad.addColorStop(0.82, '#F2E5C9');
    bgGrad.addColorStop(1, '#DCC9A3');
    ctx2d.fillStyle = bgGrad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#9C7432';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.96, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#2A2018';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.91, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.85, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      const r0 = rad * (isHour ? 0.84 : 0.86);
      const r1 = rad * 0.91;
      ctx2d.strokeStyle = isHour ? '#231911' : '#5A4A38';
      ctx2d.lineWidth = isHour ? 5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();

      if (isHour) {
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx + Math.cos(a) * (rad * 0.805), cy + Math.sin(a) * (rad * 0.805), 4.5, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }

    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = '#1E1610';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const rx = cx + Math.cos(ang) * (rad * 0.66);
      const ry = cy + Math.sin(ang) * (rad * 0.66);
      ctx2d.save();
      ctx2d.translate(rx, ry);
      ctx2d.rotate(ang + Math.PI * 0.5);
      ctx2d.fillText(numerals[i], 0, 0, 74);
      ctx2d.restore();
    }

    ctx2d.strokeStyle = '#B8893D';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.45, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = 'rgba(156, 116, 50, 0.45)';
    ctx2d.lineWidth = 2;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rad * 0.14), cy + Math.sin(a) * (rad * 0.14));
      ctx2d.lineTo(cx + Math.cos(a) * (rad * 0.43), cy + Math.sin(a) * (rad * 0.43));
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#4B3A28';
    ctx2d.font = 'bold 16px Georgia, serif';
    ctx2d.fillText('CHRONOMETRE', cx, cy - rad * 0.24, rad * 0.58);
    ctx2d.font = '13px Georgia, serif';
    ctx2d.fillText('ANNO MMXXVI', cx, cy + rad * 0.27, rad * 0.52);
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.42, metalness: 0.06,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });

  const matBackPlaque = makeCanvasDecal('mat_clock_back_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2A1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2D07D';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HOROLOGIUM', w * 0.5, h * 0.36, w - 40);
    ctx2d.font = '18px Georgia, serif';
    ctx2d.fillText('NO. IV · VIII DAY', w * 0.5, h * 0.68, w - 40);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heirloom_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clock_wood) matByName.mat_clock_wood.color.set(p.wood);
    if (matByName.mat_clock_trim) matByName.mat_clock_trim.color.set(p.darkWood);
    if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.brass);
    if (matByName.mat_clock_iron) matByName.mat_clock_iron.color.set(p.iron);
    if (matByName.mat_clock_dial_plate) matByName.mat_clock_dial_plate.color.set(p.dialBg);
    if (matByName.mat_clock_glow) {
      matByName.mat_clock_glow.color.set(gHex);
      setDayEmissive(matByName.mat_clock_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_clock_glow, gHex, 1.45);
    }
    if (matByName.mat_clock_roman_dial) {
      setDayEmissive(matByName.mat_clock_roman_dial, '#000000', 0.0);
      setNightEmissive(matByName.mat_clock_roman_dial, gHex, 0.42);
    }
  });

  // 1. Stepped Plinth & 4 Lathe-Turned Brass Bun Feet
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rFoot * 0.65, 0], [L.rFoot, L.footH * 0.36],
    [L.rFoot * 0.96, L.footH * 0.68], [L.rFoot * 0.62, L.footH * 0.92],
    [L.rFoot * 0.72, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 14));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`clock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.052 * S), 0, sz * (L.plinthD * 0.5 - 0.046 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthBotGeo = makeRoundedBox(L.plinthW, L.plinthBotH, L.plinthD, 0.010 * S, { segments: 2, smoothness: smoothVal, taper: 0.96 });
  const plinthBot = markNamedPart(makeMesh('clock_plinth_base', plinthBotGeo, matDarkTrim));
  plinthBot.position.set(0, L.footH + L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = makeRoundedBox(L.plinthW - 0.036 * S, L.plinthTopH + 0.008 * S, L.plinthD - 0.032 * S, 0.009 * S, { segments: 2, smoothness: smoothVal, taper: 0.94 });
  const plinthTop = makeMesh('clock_plinth_molding', plinthTopGeo, matWood);
  plinthTop.position.set(0, L.footH + L.plinthBotH + L.plinthTopH * 0.5 - 0.002 * S, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const plinthBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.020 * S, 0.010 * S, L.plinthD - 0.018 * S, 0.003 * S, 1, 3.0));
  const plinthBand = makeMesh('clock_plinth_brass_trim', plinthBandGeo, matBrass);
  plinthBand.position.set(0, L.footH + L.plinthBotH, 0);
  animGroup.add(plinthBand);
  plinthBandGeo.dispose();

  // 2. Main Sculpted Cathedral-Arch Mantel Case Body
  const halfW = L.bodyW * 0.5;
  const casePts = [
    [-halfW, 0],
    [halfW, 0],
    [halfW * 0.98, L.bodyH * 0.86],
    [halfW * 0.84, L.bodyH * 1.0],
    [halfW * 0.52, L.bodyH + L.archR * 0.34],
    [0, L.bodyH + L.archR * 0.46],
    [-halfW * 0.52, L.bodyH + L.archR * 0.34],
    [-halfW * 0.84, L.bodyH * 1.0],
    [-halfW * 0.98, L.bodyH * 0.86]
  ];
  const caseGeo = makeBeveledExtrude(casePts, L.bodyD, 0.012 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2, smoothBevel: true
  });
  const caseMesh = markNamedPart(makeMesh('clock_case_body', caseGeo, matWood));
  caseMesh.position.set(0, L.plinthY - 0.008 * S, 0);
  animGroup.add(caseMesh);
  caseGeo.dispose();

  // Twin Fluted Corner Pilasters + Brass Capitals/Bases
  const pilasterH = L.bodyH * 0.88;
  const pilasterGeo = makeLatheProfile([
    [0, 0], [L.rCol * 1.25, 0], [L.rCol * 1.25, 0.022 * S], [L.rCol * 0.92, 0.032 * S],
    [L.rCol * 0.88, pilasterH - 0.032 * S], [L.rCol * 1.25, pilasterH - 0.022 * S],
    [L.rCol * 1.25, pilasterH], [0, pilasterH]
  ], 12);
  const capRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCol * 1.38, 0], [L.rCol * 1.38, 0.018 * S], [L.rCol * 1.08, 0.026 * S], [0, 0.026 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    const pil = makeMesh(`clock_pilaster_${sx > 0 ? 'l' : 'r'}`, pilasterGeo, matDarkTrim);
    pil.position.set(sx * (halfW + 0.006 * S), L.plinthY - 0.004 * S, L.bodyD * 0.5 - 0.022 * S);
    animGroup.add(pil);

    const botRing = makeMesh(`clock_pilaster_base_${sx > 0 ? 'l' : 'r'}`, capRingGeo, matBrass);
    botRing.position.set(sx * (halfW + 0.006 * S), L.plinthY - 0.004 * S, L.bodyD * 0.5 - 0.022 * S);
    animGroup.add(botRing);

    const topRing = makeMesh(`clock_pilaster_cap_${sx > 0 ? 'l' : 'r'}`, capRingGeo, matBrass);
    topRing.position.set(sx * (halfW + 0.006 * S), L.plinthY + pilasterH - 0.026 * S, L.bodyD * 0.5 - 0.022 * S);
    animGroup.add(topRing);
  }
  pilasterGeo.dispose();
  capRingGeo.dispose();

  // Stepped Arch Crown Molding & Brass Urn Finials (Top-Down Polish)
  const crownCapGeo = makeRoundedBox(L.bodyW + 0.044 * S, L.crownH, L.bodyD + 0.036 * S, 0.010 * S, { segments: 2, smoothness: smoothVal, taper: 1.05 });
  const crownCap = markNamedPart(makeMesh('clock_crown_cornice', crownCapGeo, matDarkTrim));
  crownCap.position.set(0, L.bodyTopY - 0.018 * S, 0);
  animGroup.add(crownCap);
  crownCapGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.012 * S], [0.011 * S, 0.022 * S],
    [0.022 * S, 0.042 * S], [0.016 * S, 0.062 * S], [0.006 * S, 0.078 * S],
    [0.009 * S, 0.088 * S], [0, 0.098 * S]
  ], 14));
  const centerFinial = markNamedPart(makeMesh('clock_center_finial', finialGeo, matBrass));
  centerFinial.position.set(0, L.bodyTopY + L.archR * 0.42, 0);
  animGroup.add(centerFinial);

  const sideFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.017 * S, 0.010 * S], [0.009 * S, 0.018 * S],
    [0.016 * S, 0.034 * S], [0.008 * S, 0.052 * S], [0, 0.064 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    const sf = makeMesh(`clock_side_finial_${sx > 0 ? 'l' : 'r'}`, sideFinialGeo, matBrass);
    sf.position.set(sx * (halfW + 0.004 * S), L.bodyTopY + 0.002 * S, 0);
    animGroup.add(sf);
  }
  finialGeo.dispose();
  sideFinialGeo.dispose();

  // 3. Roman Numeral Dial Backing Plate + 512px Circular Decal + Fixed Inner Bezel Collar
  const dialPlateGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, L.dialThick], [0, L.dialThick]
  ], 28);
  const dialPlate = markNamedPart(makeMesh('clock_dial_plate', dialPlateGeo, matDialPlate));
  dialPlate.rotation.x = Math.PI * 0.5;
  dialPlate.position.set(0, L.dialY, L.dialZ - L.dialThick * 0.5);
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  const dialDecalSize = L.rDial * 2 * 0.91;
  mountSurfaceDecal('clock_roman_dial_decal', dialPlate, matDialDecal, [dialDecalSize, dialDecalSize], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBezelInner, 0], [L.rBezel, 0], [L.rBezel + 0.008 * S, 0.010 * S],
    [L.rBezel, 0.032 * S], [L.rBezelInner, 0.032 * S], [L.rBezelInner, 0]
  ], 28));
  const bezelCollar = markNamedPart(makeMesh('clock_bezel_collar', collarGeo, matBrass));
  bezelCollar.rotation.x = Math.PI * 0.5;
  bezelCollar.position.set(0, L.dialY, L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(bezelCollar);
  collarGeo.dispose();

  // 4. Articulated Hour & Minute Hands (Zeroed Rest Pose -> 10:10 preview via makeOffsetGroup)
  const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, L.dialY, L.dialFaceZ + 0.011 * S], {
    role: 'clock_hour_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 0.00139, spinAxis: 'z' }
  }));
  const hourOffset = makeOffsetGroup(hourPivot, 'hour_hand_time_offset', { rot: [0, 0, 0.96] });
  const hourLen = L.rDial * 0.56;
  const hourHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.006 * S, -0.022 * S], [0.006 * S, -0.022 * S],
    [0.005 * S, hourLen * 0.58], [0.013 * S, hourLen * 0.72],
    [0, hourLen], [-0.013 * S, hourLen * 0.72], [-0.005 * S, hourLen * 0.58]
  ], 0.004 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 }));
  const hourHand = makeMesh('clock_hour_hand', hourHandGeo, matIron);
  hourOffset.add(hourHand);
  hourHandGeo.dispose();

  const minPivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', animGroup, [0, L.dialY, L.dialFaceZ + 0.018 * S], {
    role: 'clock_minute_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 0.01667, spinAxis: 'z' }
  }));
  const minOffset = makeOffsetGroup(minPivot, 'minute_hand_time_offset', { rot: [0, 0, -1.05] });
  const minLen = L.rDial * 0.80;
  const minHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.005 * S, -0.026 * S], [0.005 * S, -0.026 * S],
    [0.0038 * S, minLen * 0.76], [0.009 * S, minLen * 0.84],
    [0, minLen], [-0.009 * S, minLen * 0.84], [-0.0038 * S, minLen * 0.76]
  ], 0.0035 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }));
  const minHand = makeMesh('clock_minute_hand', minHandGeo, matIron);
  minOffset.add(minHand);
  minHandGeo.dispose();

  const capNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.006 * S], [0.007 * S, 0.010 * S], [0, 0.011 * S]
  ], 12));
  const capNut = makeMesh('clock_center_cap', capNutGeo, matBrass);
  capNut.rotation.x = Math.PI * 0.5;
  capNut.position.set(0, L.dialY, L.dialFaceZ + 0.018 * S);
  animGroup.add(capNut);
  capNutGeo.dispose();

  const centerGem = makeMesh('clock_center_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0))), matGlow, false);
  centerGem.position.set(0, L.dialY, L.dialFaceZ + 0.028 * S);
  animGroup.add(centerGem);

  // 5. Hinged Brass Bezel Glass Door (`door_l_pivot`, opens outward around -Y)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.rBezel, L.dialY, L.bezelFrontZ], {
    role: 'bezel_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S], [0.0075 * S, -0.018 * S], [0.0075 * S, 0.018 * S], [0, 0.018 * S]
  ], 10));
  const hingeKnuckle = makeMesh('clock_bezel_hinge_pin', hingeKnuckleGeo, matBrass);
  hingeKnuckle.position.set(0, 0, 0);
  doorLOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const bezelRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBezelInner, -0.004 * S], [L.rBezel + 0.004 * S, -0.004 * S],
    [L.rBezel + 0.006 * S, 0.006 * S], [L.rBezel - 0.004 * S, 0.015 * S],
    [L.rBezelInner, 0.013 * S], [L.rBezelInner, -0.004 * S]
  ], 28));
  const bezelDoorRing = markNamedPart(makeMesh('clock_bezel_door_ring', bezelRingGeo, matBrass));
  bezelDoorRing.rotation.x = Math.PI * 0.5;
  bezelDoorRing.position.set(L.rBezel, 0, 0);
  doorLOffset.add(bezelDoorRing);
  bezelRingGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, 0.008 * S], [L.rBezelInner * 0.55, 0.007 * S],
    [L.rBezelInner * 0.98, 0.002 * S], [L.rBezelInner * 0.98, 0.009 * S],
    [L.rBezelInner * 0.55, 0.014 * S], [0, 0.015 * S]
  ], 24);
  const glassLens = markNamedPart(makeMesh('clock_glass_lens', glassGeo, matGlass, false));
  glassLens.rotation.x = Math.PI * 0.5;
  glassLens.position.set(L.rBezel, 0, 0);
  doorLOffset.add(glassLens);
  glassGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 3.0));
  const bezelLatch = makeMesh('clock_bezel_latch', latchGeo, matBrass);
  bezelLatch.position.set(L.rBezel * 2 + 0.004 * S, 0, 0.005 * S);
  doorLOffset.add(bezelLatch);
  latchGeo.dispose();

  // 6. Optional Recessed Pendulum Bay & Swinging Brass Pendulum (Structure Knob)
  if (L.hasPendulumBay) {
    const bayDepth = 0.048 * S;
    const bayGeo = makeRecessedPanel(L.bayW, L.bayH, bayDepth, 0.016 * S, bayDepth * 0.72, 0.006 * S, { upAxis: '+z' });
    const bayFrame = markNamedPart(makeMesh('clock_pendulum_bay', bayGeo, matDarkTrim));
    bayFrame.position.set(0, L.bayY, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(bayFrame);
    bayGeo.dispose();

    const bayTrimGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW + 0.012 * S, L.bayH + 0.012 * S, 0.012 * S, 0.012 * S, 0.010 * S, 0.003 * S, { upAxis: '+z', omitBack: true }));
    const bayTrim = makeMesh('clock_pendulum_bay_trim', bayTrimGeo, matBrass);
    bayTrim.position.set(0, L.bayY, L.bodyD * 0.5 + 0.024 * S);
    animGroup.add(bayTrim);
    bayTrimGeo.dispose();

    const pendAnchorY = L.bayY + L.bayH * 0.42;
    const pendZ = L.bodyD * 0.5 + 0.012 * S;
    const pendPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, pendAnchorY, pendZ], {
      role: 'pendulum_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-18, 18] },
      idleMotion: { swayAmpDeg: 10, swayHz: 0.5 }
    }));
    const pendOffset = makeOffsetGroup(pendPivot, 'pendulum_swing_offset', { rot: [0, 0, 0.14] });
    const pendLen = L.bayH * 0.58;

    makeStrutBetween('clock_pendulum_rod', [0, 0, 0], [0, -pendLen, 0], 0.0035 * S, matBrass, {
      embedA: 0.004 * S, embedB: 0.006 * S, radialSeg: 8, parent: pendOffset
    });

    const bobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.008 * S], [L.rPendBob * 0.65, -0.006 * S], [L.rPendBob, 0],
      [L.rPendBob * 0.65, 0.006 * S], [0, 0.008 * S]
    ], 18));
    const pendBob = markNamedPart(makeMesh('clock_pendulum_bob', bobGeo, matBrass));
    pendBob.rotation.x = Math.PI * 0.5;
    pendBob.position.set(0, -pendLen, 0);
    pendOffset.add(pendBob);
    bobGeo.dispose();

    const bobGem = makeMesh('clock_pendulum_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.007 * S, 0))), matGlow, false);
    bobGem.position.set(0, -pendLen, 0.008 * S);
    pendOffset.add(bobGem);
  } else {
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.52, 0.038 * S, 0.012 * S, 0.004 * S, 1, 3.0));
    const frontPlaque = makeMesh('clock_front_nameplate', plaqueGeo, matBrass);
    frontPlaque.position.set(0, L.plinthY + 0.036 * S, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(frontPlaque);
    plaqueGeo.dispose();
  }

  // 7. Back-3/4 Polish: Rear Service Plate, Winding Keyholes, Chime Louvers & Maker Plaque
  const backPlateW = L.bodyW * 0.68;
  const backPlateH = L.bodyH * 0.66;
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(backPlateW, backPlateH, 0.012 * S, 0.004 * S, 1, 3.0));
  const backPlate = markNamedPart(makeMesh('clock_back_service_plate', backPlateGeo, matBrass));
  backPlate.position.set(0, L.plinthY + L.bodyH * 0.48, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  mountSurfaceDecal('clock_back_maker_plaque', backPlate, matBackPlaque, [backPlateW * 0.72, backPlateH * 0.28], {
    face: '-z',
    offsetUV: [0, backPlateH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const louverGeo = makeRoundedBox(backPlateW * 0.66, 0.011 * S, 0.010 * S, 0.003 * S, 1, 3.0);
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`clock_chime_louver_${i + 1}`, louverGeo, matIron);
    louver.position.set(0, L.plinthY + L.bodyH * 0.30 + i * 0.024 * S, -L.bodyD * 0.5 - 0.012 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const keyholeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.004 * S, 0], [0.012 * S, 0], [0.012 * S, 0.008 * S], [0.004 * S, 0.008 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    const kh = makeMesh(`clock_winding_arbor_${sx > 0 ? 'l' : 'r'}`, keyholeGeo, matIron);
    kh.rotation.x = -Math.PI * 0.5;
    kh.position.set(sx * backPlateW * 0.22, L.plinthY + L.bodyH * 0.48, -L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(kh);
  }
  keyholeGeo.dispose();

  const backGlowStrip = makeMesh('clock_chime_night_strip', makeRoundedBox(backPlateW * 0.54, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.5), matGlow, false);
  backGlowStrip.position.set(0, L.plinthY + L.bodyH * 0.24, -L.bodyD * 0.5 - 0.010 * S);
  animGroup.add(backGlowStrip);

  // 8. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.dialY, L.dialFaceZ], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topDeckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_clock_case',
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