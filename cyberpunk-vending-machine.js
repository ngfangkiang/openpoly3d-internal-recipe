// Asset: cyberpunk_vending_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'cyberpunk_vending_machine',
  name: 'Cyberpunk Vending Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'openable_container',
    'vending_dispenser',
    'illuminated_signage',
    'customizable_colorway'
  ],
  sceneTags: ['cyberpunk', 'vending_machine', 'neon', 'scifi', 'street', 'prop', 'retro_tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower dispense bay for vended cyber-drinks or pickup items',
    top_stack: 'Top surface deck for stacking small props, crates, or rooftop beacons',
    slot_1: 'Middle display bay shelf anchor for featured collectible cans'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neo_tokyo_cyan',
      options: ['neo_tokyo_cyan', 'arasaka_crimson', 'acid_synth_lime']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.75,
      max: 2.35,
      step: 0.05
    },
    hasHoloHeader: {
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
      label: 'Neo-Tokyo Cyan Kiosk',
      values: {
        colorway: 'neo_tokyo_cyan',
        accentColor: '',
        cabinetHeight: 2.05,
        hasHoloHeader: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Alley Dispenser',
      values: {
        colorway: 'arasaka_crimson',
        accentColor: '',
        cabinetHeight: 1.75,
        hasHoloHeader: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Mega Synth Beverage Tower',
      values: {
        colorway: 'acid_synth_lime',
        accentColor: '',
        cabinetHeight: 2.35,
        hasHoloHeader: true,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Midnight Neon Mode',
      values: {
        colorway: 'neo_tokyo_cyan',
        accentColor: '#FF3B6B',
        cabinetHeight: 2.10,
        hasHoloHeader: true,
        openAmount: 0.5,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Crimson Street Unit',
      values: {
        colorway: 'arasaka_crimson',
        accentColor: '#00E5FF',
        cabinetHeight: 1.95,
        hasHoloHeader: false,
        openAmount: 0.8,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'cyberpunk_neon_ramen_sign',
    'cyberpunk_street_trash_bin',
    'cyberpunk_holo_kiosk_terminal',
    'cyberpunk_energy_drink_can'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neo_tokyo_cyan', 'arasaka_crimson', 'acid_synth_lime'], 'neo_tokyo_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetHeight = clamp(options.cabinetHeight, 1.75, 2.35, 2.05);
  const hasHoloHeader = options.hasHoloHeader !== undefined ? Boolean(options.hasHoloHeader) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetHeight, hasHoloHeader, openAmount, nightMode, scale: scaleVal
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
    neo_tokyo_cyan: {
      primary: '#2A3346',
      trim: '#1C2029',
      metal: '#8F9AA8',
      stripe: '#2F6FD6',
      neonPrimary: '#00E5FF',
      neonSecondary: '#FF3B6B',
      canA: '#00E5FF',
      canB: '#FF3B6B',
      canC: '#FF9E2C'
    },
    arasaka_crimson: {
      primary: '#4A242B',
      trim: '#1D1E24',
      metal: '#969DA8',
      stripe: '#C93B4B',
      neonPrimary: '#FF3B6B',
      neonSecondary: '#FF9E2C',
      canA: '#FF3B6B',
      canB: '#E2C285',
      canC: '#00E5FF'
    },
    acid_synth_lime: {
      primary: '#283B36',
      trim: '#1B2220',
      metal: '#94A39C',
      stripe: '#3B8C5A',
      neonPrimary: '#56F06A',
      neonSecondary: '#FF9E2C',
      canA: '#56F06A',
      canB: '#FF9E2C',
      canC: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.neo_tokyo_cyan;
  const neonHex = resolveHex(accentColor, pal.neonPrimary);

  const S = scaleVal;
  const cabW = 1.08 * S;
  const cabH = cabinetHeight * S;
  const cabD = 0.78 * S;
  const footH = 0.085 * S;
  const plinthH = 0.065 * S;
  const bodyBotY = footH + plinthH;
  const bodyH = cabH - bodyBotY;
  const bodyTopY = cabH;

  const rearCoreD = 0.54 * S;
  const rearCoreZ = -cabD * 0.5 + rearCoreD * 0.5;
  const fasciaD = 0.26 * S;
  const fasciaZ = cabD * 0.5 - fasciaD * 0.5;

  const dispW = cabW * 0.60;
  const dispH = bodyH * 0.54;
  const dispX = -cabW * 0.175;
  const dispY = bodyTopY - 0.10 * S - dispH * 0.5;

  const ctrlW = cabW * 0.28;
  const ctrlH = dispH;
  const ctrlX = cabW * 0.315;
  const ctrlY = dispY;

  const bayW = cabW * 0.66;
  const bayH = bodyH * 0.25;
  const bayX = -cabW * 0.10;
  const bayY = bodyBotY + 0.09 * S + bayH * 0.5;
  const bayRecessD = 0.20 * S;

  const doorHingeX = bayX - bayW * 0.5 + 0.044 * S;
  const doorHingeZ = cabD * 0.5 + 0.008 * S;
  const doorW = bayW - 0.088 * S;
  const doorH = bayH - 0.084 * S;

  const marqueeW = cabW * 0.88;
  const marqueeH = 0.34 * S;
  const marqueeD = 0.16 * S;
  const marqueeY = bodyTopY + 0.11 * S + marqueeH * 0.5;
  const marqueeTopY = marqueeY + marqueeH * 0.5 + 0.02 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, footH, plinthH, bodyBotY, bodyH, bodyTopY,
    rearCoreD, rearCoreZ, fasciaD, fasciaZ,
    dispW, dispH, dispX, dispY,
    ctrlW, ctrlH, ctrlX, ctrlY,
    bayW, bayH, bayX, bayY, bayRecessD,
    doorHingeX, doorHingeZ, doorW, doorH,
    marqueeW, marqueeH, marqueeD, marqueeY, marqueeTopY,
    hasHoloHeader
  });

  const smoothVal = roleProfile.smoothness || 2.45;

  const matPrimary = makeMat('mat_cab_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_cab_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_cab_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matStripe = makeMat('mat_cab_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.44, metalness: 0.12
  });
  const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
    color: '#A8E6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matNeonPrimary = makeMat('mat_neon_primary', 'emissive_core', {
    color: neonHex, roughness: 0.14, metalness: 0.08,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.32,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matNeonSecondary = makeMat('mat_neon_secondary', 'emissive_core', {
    color: pal.neonSecondary, roughness: 0.16, metalness: 0.08,
    emissive: pal.neonSecondary, emissiveIntensity: nightMode ? 1.30 : 0.24,
    dayEmissive: pal.neonSecondary, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.neonSecondary, nightEmissiveIntensity: 1.30
  });
  const matCanA = makeMat('mat_can_a', 'metal_hardware', { color: pal.canA, roughness: 0.22, metalness: 0.48, hdrMetalness: 0.84 });
  const matCanB = makeMat('mat_can_b', 'metal_hardware', { color: pal.canB, roughness: 0.22, metalness: 0.48, hdrMetalness: 0.84 });
  const matCanC = makeMat('mat_can_c', 'metal_hardware', { color: pal.canC, roughness: 0.22, metalness: 0.48, hdrMetalness: 0.84 });

  const matScreenDecal = makeCanvasDecal('mat_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1320';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = neonHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = neonHex;
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SYNTH-OS', w * 0.5, 76, w - 48);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(28, 104, w - 56, 10);
    const items = ['A1 CYBER COLA', 'B2 RAMEN SHOT', 'C3 NEON TEA', 'D4 VOLT SODA'];
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    items.forEach((label, idx) => {
      const yy = 166 + idx * 72;
      ctx2d.fillStyle = '#16253B';
      ctx2d.fillRect(28, yy - 34, w - 56, 52);
      ctx2d.strokeStyle = idx === 0 ? neonHex : '#355070';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(28, yy - 34, w - 56, 52);
      ctx2d.fillStyle = '#E6F7FF';
      ctx2d.fillText(label, 42, yy, w - 88);
    });
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP CRED-CHIP', w * 0.5, h - 38, w - 48);
  }, {
    width: 256, height: 512, roughness: 0.16, metalness: 0.05, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
      bgColor: '#0E1422', primaryColor: neonHex, accentColor: pal.neonSecondary
    });
    ctx2d.fillStyle = 'rgba(10, 14, 24, 0.72)';
    ctx2d.fillRect(24, 28, w - 48, h - 56);
    ctx2d.strokeStyle = neonHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(24, 28, w - 48, h - 56);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CYBER DRINKS', w * 0.5, h * 0.54, w - 80);
    ctx2d.fillStyle = pal.neonSecondary;
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('OPEN 24H // COLD SYNTH', w * 0.5, h * 0.78, w - 80);
  }, {
    width: 512, height: 192, roughness: 0.18, metalness: 0.08, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matHazardDecal = makeCanvasDecal('mat_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let i = -h; i < w + h; i += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 18, 0);
      ctx2d.lineTo(i - 22, 42);
      ctx2d.lineTo(i - 40, 42);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 36px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.56, w - 32);
    ctx2d.fillStyle = '#D8E0EA';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('SERVICE ACCESS 480V', w * 0.5, h * 0.80, w - 32);
  }, { width: 256, height: 160, roughness: 0.48, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neo_tokyo_cyan;
    const nHex = rHex(applied.accentColor, p.neonPrimary);
    if (matByName.mat_cab_primary) matByName.mat_cab_primary.color.set(p.primary);
    if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
    if (matByName.mat_cab_metal) matByName.mat_cab_metal.color.set(p.metal);
    if (matByName.mat_cab_stripe) matByName.mat_cab_stripe.color.set(p.stripe);
    if (matByName.mat_can_a) matByName.mat_can_a.color.set(p.canA);
    if (matByName.mat_can_b) matByName.mat_can_b.color.set(p.canB);
    if (matByName.mat_can_c) matByName.mat_can_c.color.set(p.canC);
    if (matByName.mat_neon_primary) {
      matByName.mat_neon_primary.color.set(nHex);
      setDayEmissive(matByName.mat_neon_primary, nHex, 0.32);
      setNightEmissive(matByName.mat_neon_primary, nHex, 1.55);
    }
    if (matByName.mat_neon_secondary) {
      matByName.mat_neon_secondary.color.set(p.neonSecondary);
      setDayEmissive(matByName.mat_neon_secondary, p.neonSecondary, 0.24);
      setNightEmissive(matByName.mat_neon_secondary, p.neonSecondary, 1.30);
    }
    if (matByName.mat_screen_decal) {
      setDayEmissive(matByName.mat_screen_decal, '#FFFFFF', 0.25);
      setNightEmissive(matByName.mat_screen_decal, '#FFFFFF', 0.95);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, '#FFFFFF', 0.28);
      setNightEmissive(matByName.mat_marquee_decal, '#FFFFFF', 1.15);
    }
  });

  // 1. Leveling feet & recessed toe-kick plinth
  const rFoot = 0.062 * S;
  const footGeo = makeLatheProfile([
    [0, 0],
    [rFoot, 0],
    [rFoot * 1.04, L.footH * 0.35],
    [rFoot * 0.72, L.footH * 0.55],
    [rFoot * 0.62, L.footH + 0.02 * S],
    [0, L.footH + 0.02 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`vending_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.cabW * 0.5 - 0.12 * S), 0, sz * (L.cabD * 0.5 - 0.12 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.08 * S, L.plinthH + 0.02 * S, L.cabD - 0.08 * S, 0.014 * S, 2, smoothVal));
  const plinthMesh = markNamedPart(makeMesh('vending_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 + 0.005 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Main rear core chassis + front fascia collar
  const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.bodyH, L.rearCoreD, 0.028 * S, 2, smoothVal));
  const coreMesh = markNamedPart(makeMesh('vending_chassis_core', coreGeo, matPrimary));
  coreMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, L.rearCoreZ);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const fasciaBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.024 * S, L.bodyH - 0.024 * S, 0.08 * S, 0.020 * S, 2, smoothVal));
  const fasciaBack = makeMesh('vending_fascia_collar', fasciaBackGeo, matTrim);
  fasciaBack.position.set(0, L.bodyBotY + L.bodyH * 0.5, L.rearCoreZ + L.rearCoreD * 0.5 + 0.02 * S);
  animGroup.add(fasciaBack);
  fasciaBackGeo.dispose();

  // Brand color accent stripe along lower-right & top brow
  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.04 * S, 0.075 * S, L.fasciaD - 0.015 * S, 0.014 * S, 2, smoothVal));
  const browMesh = markNamedPart(makeMesh('vending_front_brow', browGeo, matStripe));
  browMesh.position.set(0, L.bodyTopY - 0.052 * S, L.fasciaZ);
  animGroup.add(browMesh);
  browGeo.dispose();

  // Corner bumper rails (4 corners, proud of main chassis)
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.bodyH - 0.04 * S, 0.058 * S, 0.014 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`vending_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
      bumper.position.set(
        sx * (L.cabW * 0.5 - 0.016 * S),
        L.bodyBotY + L.bodyH * 0.5,
        sz > 0 ? (L.cabD * 0.5 - 0.032 * S) : (-L.cabD * 0.5 + 0.016 * S)
      );
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // Twin vertical front neon edge tubes (localized <= 10% accent)
  const neonTubeGeo = makeRoundedBox(0.018 * S, L.bodyH * 0.86, 0.018 * S, 0.007 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const tube = makeMesh(`vending_neon_strip_${sx > 0 ? 'l' : 'r'}`, neonTubeGeo, matNeonPrimary, false);
    tube.position.set(sx * (L.cabW * 0.5 - 0.014 * S), L.bodyBotY + L.bodyH * 0.5, L.cabD * 0.5 - 0.002 * S);
    animGroup.add(tube);
  }
  neonTubeGeo.dispose();

  // 3. Recessed Front Display Window Bay + Shelves + Cans + Glass
  const dispBayGeo = makeRecessedPanel(L.dispW, L.dispH, L.fasciaD, 0.042 * S, 0.20 * S, 0.014 * S, { upAxis: '+z' });
  const dispBay = markNamedPart(makeMesh('vending_display_bay', dispBayGeo, matTrim));
  dispBay.position.set(L.dispX, L.dispY, L.fasciaZ);
  animGroup.add(dispBay);
  dispBayGeo.dispose();

  const innerW = L.dispW - 0.095 * S;
  const innerH = L.dispH - 0.095 * S;
  const shelfGeo = makeRoundedBox(innerW - 0.01 * S, 0.018 * S, 0.16 * S, 0.005 * S, 1, 2.4);
  const shelfLedGeo = makeRoundedBox(innerW - 0.02 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.2);

  const rCan = 0.032 * S;
  const canH = 0.115 * S;
  const canGeo = makeLatheProfile([
    [0, 0],
    [rCan * 0.86, 0],
    [rCan, 0.012 * S],
    [rCan, canH - 0.016 * S],
    [rCan * 0.82, canH - 0.004 * S],
    [rCan * 0.82, canH],
    [0, canH]
  ], 10);
  const canMats = [matCanA, matCanB, matCanC];

  for (let row = 0; row < 3; row++) {
    const shelfY = L.dispY - innerH * 0.44 + row * (innerH * 0.31);
    const shelf = makeMesh(`vending_shelf_${row + 1}`, shelfGeo, matMetal);
    shelf.position.set(L.dispX, shelfY, L.fasciaZ + 0.015 * S);
    animGroup.add(shelf);

    const ledStrip = makeMesh(`vending_shelf_led_${row + 1}`, shelfLedGeo, row === 1 ? matNeonSecondary : matNeonPrimary, false);
    ledStrip.position.set(L.dispX, shelfY - 0.002 * S, L.fasciaZ + 0.096 * S);
    animGroup.add(ledStrip);

    for (let col = 0; col < 4; col++) {
      const cx = L.dispX - innerW * 0.36 + col * (innerW * 0.24);
      const cz = L.fasciaZ + 0.02 * S + (rand() - 0.5) * 0.018 * S;
      const can = makeMesh(`vending_can_${row + 1}_${col + 1}`, canGeo, canMats[(row + col) % 3]);
      can.position.set(cx, shelfY + 0.009 * S, cz);
      can.rotation.y = (rand() - 0.5) * 0.4;
      animGroup.add(can);
    }
  }
  shelfGeo.dispose();
  shelfLedGeo.dispose();

  const glassGeo = makeRoundedBox(innerW + 0.006 * S, innerH + 0.006 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const glassPane = markNamedPart(makeMesh('vending_display_glass', glassGeo, matGlass, false));
  glassPane.position.set(L.dispX, L.dispY, L.cabD * 0.5 - 0.018 * S);
  animGroup.add(glassPane);
  glassGeo.dispose();

  // 4. Right Control Column (Touchscreen + Keypad + NFC + Coin Slot)
  const ctrlPanelGeo = makeRecessedPanel(L.ctrlW, L.ctrlH, L.fasciaD, 0.032 * S, 0.045 * S, 0.012 * S, { upAxis: '+z' });
  const ctrlPanel = markNamedPart(makeMesh('vending_control_column', ctrlPanelGeo, matPrimary));
  ctrlPanel.position.set(L.ctrlX, L.ctrlY, L.fasciaZ);
  animGroup.add(ctrlPanel);
  ctrlPanelGeo.dispose();

  mountSurfaceDecal('vending_touchscreen_ui', ctrlPanel, matScreenDecal, [L.ctrlW - 0.075 * S, L.ctrlH * 0.48], {
    face: '+z',
    offsetUV: [0, L.ctrlH * 0.18],
    insideRecess: true,
    recessDepth: 0.045 * S,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const btnGeo = makeRoundedBox(0.030 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.2);
  for (let br = 0; br < 2; br++) {
    for (let bc = 0; bc < 3; bc++) {
      const btn = makeMesh(`vending_keypad_btn_${br}_${bc}`, btnGeo, (br === 0 && bc === 2) ? matNeonSecondary : matMetal, false);
      btn.position.set(
        L.ctrlX + (bc - 1) * 0.044 * S,
        L.ctrlY - L.ctrlH * 0.14 - br * 0.036 * S,
        L.cabD * 0.5 - 0.036 * S
      );
      animGroup.add(btn);
    }
  }
  btnGeo.dispose();

  const nfcPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.075 * S, 0.022 * S, 0.008 * S, 1, 2.4));
  const nfcPad = makeMesh('vending_nfc_reader', nfcPadGeo, matTrim);
  nfcPad.position.set(L.ctrlX, L.ctrlY - L.ctrlH * 0.30, L.cabD * 0.5 - 0.030 * S);
  animGroup.add(nfcPad);
  nfcPadGeo.dispose();

  const nfcRing = makeMesh('vending_nfc_glow', new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 14), matNeonPrimary, false);
  nfcRing.position.set(L.ctrlX, L.ctrlY - L.ctrlH * 0.30, L.cabD * 0.5 - 0.017 * S);
  animGroup.add(nfcRing);

  const coinBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.078 * S, 0.020 * S, 0.006 * S, 1, 2.4));
  const coinBezel = makeMesh('vending_coin_slot', coinBezelGeo, matMetal);
  coinBezel.position.set(L.ctrlX, L.bayY + 0.04 * S, L.cabD * 0.5 - 0.014 * S);
  animGroup.add(coinBezel);
  coinBezelGeo.dispose();

  // 5. Lower Hollow Dispense Bay + Hinged Door (door_l_pivot) + Vended Can
  const dispensesGeo = makeRecessedPanel(L.bayW, L.bayH, L.fasciaD, 0.042 * S, L.bayRecessD, 0.012 * S, { upAxis: '+z' });
  const dispenseBay = markNamedPart(makeMesh('vending_dispense_bay', dispensesGeo, matTrim));
  dispenseBay.position.set(L.bayX, L.bayY, L.fasciaZ);
  animGroup.add(dispenseBay);
  dispensesGeo.dispose();

  const vendedCan = markNamedPart(makeMesh('vending_dispensed_can', canGeo, matCanA));
  vendedCan.position.set(L.bayX + 0.04 * S, L.bayY - L.bayH * 0.5 + 0.042 * S + rCan, L.fasciaZ + 0.02 * S);
  vendedCan.rotation.set(0, 0.25, Math.PI * 0.5);
  animGroup.add(vendedCan);
  canGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.bayY, L.doorHingeZ], {
    role: 'dispense_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorFrameGeo = makeRecessedPanel(L.doorW, L.doorH, 0.028 * S, 0.026 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const doorFrame = markNamedPart(makeMesh('vending_dispense_door', doorFrameGeo, matMetal));
  doorFrame.position.set(L.doorW * 0.5, 0, 0.008 * S);
  doorLOffset.add(doorFrame);
  doorFrameGeo.dispose();

  const doorGlassGeo = makeRoundedBox(L.doorW - 0.058 * S, L.doorH - 0.058 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const doorGlass = makeMesh('vending_dispense_door_glass', doorGlassGeo, matGlass, false);
  doorGlass.position.set(L.doorW * 0.5, 0, 0.010 * S);
  doorLOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.doorH * 0.48, 0.026 * S, 0.006 * S, 1, 2.4));
  const doorHandle = makeMesh('vending_dispense_handle', handleGeo, matStripe);
  doorHandle.position.set(L.doorW - 0.028 * S, 0, 0.026 * S);
  doorLOffset.add(doorHandle);
  handleGeo.dispose();

  // 6. Top Deck Polish (Stepped Roof Cap + Lifting Lugs + Beacon)
  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.06 * S, 0.036 * S, L.cabD - 0.06 * S, 0.012 * S, 2, smoothVal));
  const roofCap = markNamedPart(makeMesh('vending_roof_cap', roofCapGeo, matTrim));
  roofCap.position.set(0, L.bodyTopY + 0.010 * S, 0);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  const lugGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`vending_roof_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
    lug.position.set(sx * (L.cabW * 0.42), L.bodyTopY + 0.032 * S, -L.cabD * 0.34);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // 7. Back-3/4 Polish (Service Hatch + Louvers + Power Conduit + Caution Decal)
  const rearHatchW = L.cabW * 0.62;
  const rearHatchH = L.bodyH * 0.34;
  const rearHatchGeo = makeRecessedPanel(rearHatchW, rearHatchH, 0.045 * S, 0.030 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('vending_rear_service_hatch', rearHatchGeo, matTrim));
  rearHatch.position.set(0, L.bodyBotY + L.bodyH * 0.30, -L.cabD * 0.5 - 0.008 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  mountSurfaceDecal('vending_rear_hazard_decal', rearHatch, matHazardDecal, [rearHatchW * 0.68, rearHatchH * 0.48], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.022 * S,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.68, 0.032 * S, 0.028 * S, 0.006 * S, 1, 2.4));
  for (let lv = 0; lv < 4; lv++) {
    const louver = makeMesh(`vending_rear_louver_${lv + 1}`, louverGeo, matMetal);
    louver.position.set(0, L.bodyTopY - 0.24 * S - lv * 0.072 * S, -L.cabD * 0.5 - 0.006 * S);
    louver.rotation.x = 0.24;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rPipe = 0.018 * S;
  const rearConduitGeo = makeTaperedTube([
    [L.cabW * 0.34, L.bodyBotY + L.bodyH * 0.52, -L.cabD * 0.5 + 0.02 * S],
    [L.cabW * 0.34, L.bodyBotY + L.bodyH * 0.48, -L.cabD * 0.5 - 0.055 * S],
    [L.cabW * 0.34, L.bodyBotY + 0.14 * S, -L.cabD * 0.5 - 0.055 * S],
    [L.cabW * 0.34, L.bodyBotY + 0.10 * S, -L.cabD * 0.5 + 0.02 * S]
  ], rPipe, 14, 8);
  const rearConduit = makeMesh('vending_rear_conduit', rearConduitGeo, matMetal);
  animGroup.add(rearConduit);
  rearConduitGeo.dispose();

  // Side armored rail on +X side
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.068 * S, L.cabD * 0.72, 0.010 * S, 1, 2.4));
  const sideRail = makeMesh('vending_side_rail_l', sideRailGeo, matStripe);
  sideRail.position.set(L.cabW * 0.5 + 0.008 * S, L.bodyBotY + L.bodyH * 0.46, -0.02 * S);
  animGroup.add(sideRail);
  sideRailGeo.dispose();

  // 8. Structure Knob: Rooftop Holographic Neon Marquee + Side AC Condenser
  let holoGroup = null;
  if (L.hasHoloHeader) {
    holoGroup = markNamedPart(K.makeGroup('vending_holo_assembly'));
    animGroup.add(holoGroup);

    const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW, L.marqueeH, L.marqueeD, 0.022 * S, 2, smoothVal));
    const marqueeBox = markNamedPart(makeMesh('vending_holo_marquee', marqueeGeo, matTrim));
    marqueeBox.position.set(0, L.marqueeY, L.cabD * 0.14);
    holoGroup.add(marqueeBox);
    marqueeGeo.dispose();

    mountSurfaceDecal('vending_marquee_sign_decal', marqueeBox, matMarqueeDecal, [L.marqueeW - 0.06 * S, L.marqueeH - 0.06 * S], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      parent: holoGroup
    });

    const marqueeNeonGeo = makeRoundedBox(L.marqueeW + 0.014 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.2);
    for (const sy of [-1, 1]) {
      const bar = makeMesh(`vending_marquee_neon_${sy > 0 ? 'top' : 'bot'}`, marqueeNeonGeo, sy > 0 ? matNeonPrimary : matNeonSecondary, false);
      bar.position.set(0, L.marqueeY + sy * (L.marqueeH * 0.5 - 0.008 * S), L.cabD * 0.14 + L.marqueeD * 0.5 + 0.004 * S);
      holoGroup.add(bar);
    }
    marqueeNeonGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `vending_marquee_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.marqueeW * 0.34), L.bodyTopY + 0.01 * S, L.cabD * 0.14],
        [sx * (L.marqueeW * 0.34), L.marqueeY - L.marqueeH * 0.5 + 0.01 * S, L.cabD * 0.14],
        0.026 * S, matMetal, { embed: 0.025 * S, parent: holoGroup }
      );
    }

    // Asymmetric right-side (-X) AC Condenser Unit + Coolant Pipes
    const acW = 0.14 * S;
    const acH = 0.42 * S;
    const acD = 0.36 * S;
    const acY = L.bodyBotY + L.bodyH * 0.64;
    const acGeo = makeRecessedPanel(acW, acH, acD, 0.032 * S, 0.055 * S, 0.010 * S, { upAxis: '-x' });
    const acUnit = markNamedPart(makeMesh('vending_side_ac_unit', acGeo, matMetal));
    acUnit.position.set(-L.cabW * 0.5 - acW * 0.5 + 0.018 * S, acY, -0.06 * S);
    holoGroup.add(acUnit);
    acGeo.dispose();

    const rFan = 0.11 * S;
    const fanHubGeo = makeLatheProfile([[0, 0], [rFan * 0.35, 0], [rFan * 0.35, 0.025 * S], [0, 0.025 * S]], 10);
    const fanHub = makeMesh('vending_ac_fan_hub', fanHubGeo, matTrim);
    fanHub.rotation.z = Math.PI * 0.5;
    fanHub.position.set(-L.cabW * 0.5 - acW + 0.055 * S, acY, -0.06 * S);
    holoGroup.add(fanHub);
    fanHubGeo.dispose();

    const acPipeGeo = makeTaperedTube([
      [-L.cabW * 0.5 - 0.04 * S, acY - acH * 0.5 + 0.02 * S, -0.14 * S],
      [-L.cabW * 0.5 - 0.055 * S, acY - acH * 0.5 - 0.14 * S, -0.14 * S],
      [-L.cabW * 0.5 + 0.02 * S, acY - acH * 0.5 - 0.18 * S, -0.14 * S]
    ], rPipe * 0.85, 12, 8);
    const acPipe = makeMesh('vending_ac_coolant_pipe', acPipeGeo, matTrim);
    holoGroup.add(acPipe);
    acPipeGeo.dispose();

    // Small status antenna beacon on top-right
    const antPts = [[-0.012 * S, 0], [0.012 * S, 0], [0.008 * S, 0.14 * S], [-0.008 * S, 0.14 * S]];
    const antGeo = makeBeveledExtrude(antPts, 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    const antMast = makeMesh('vending_roof_antenna', antGeo, matMetal);
    antMast.position.set(-L.cabW * 0.38, L.bodyTopY + 0.02 * S, -L.cabD * 0.24);
    holoGroup.add(antMast);
    antGeo.dispose();

    const beaconOrb = makeMesh('vending_roof_beacon', new THREE.SphereGeometry(0.020 * S, 10, 8), matNeonSecondary, false);
    beaconOrb.position.set(-L.cabW * 0.38, L.bodyTopY + 0.175 * S, -L.cabD * 0.24);
    holoGroup.add(beaconOrb);
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.bayX, L.bayY - L.bayH * 0.22, L.fasciaZ + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasHoloHeader ? L.marqueeTopY : L.bodyTopY + 0.028 * S, L.hasHoloHeader ? L.cabD * 0.14 : 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.dispX, L.dispY, L.fasciaZ + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(coreMesh, {
    name: 'col_vending_cabinet',
    type: 'box',
    parentNode: animGroup,
    pad: 0.02 * S,
    layer: 'prop'
  });
  if (holoGroup) {
    addAutoCollider(holoGroup, {
      name: 'col_vending_holo_header',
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