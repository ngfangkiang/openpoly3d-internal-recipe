// Asset: stainless_range_hood | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'stainless_range_hood',
  name: 'Stainless Range Hood',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['kitchen_appliance', 'ventilation_hood', 'sliding_visor', 'task_lighting', 'customizable_colorway'],
  sceneTags: ['kitchen', 'appliance', 'range_hood', 'stainless', 'interior', 'ventilation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top 150mm exhaust duct collar for ceiling ventilation pipe attachment',
    interior_socket: 'Underside intake zone for steam or cooking vapor VFX emitters',
    slot_1: 'Front visor handle anchor for clip-on kitchen timers or hanging tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'matte_obsidian', 'copper_bistro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoodWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.60,
      max: 1.20,
      step: 0.15
    },
    hasPotRail: {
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
      step: 0.2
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: '36" Brushed Pro Hood',
      values: { colorway: 'brushed_steel', accentColor: '', hoodWidth: 0.90, hasPotRail: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: '24" Compact Obsidian',
      values: { colorway: 'matte_obsidian', accentColor: '', hoodWidth: 0.60, hasPotRail: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: '48" Copper Chef Range',
      values: { colorway: 'copper_bistro', accentColor: '', hoodWidth: 1.20, hasPotRail: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Cooking Mode',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', hoodWidth: 0.90, hasPotRail: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist Steel Canopy',
      values: { colorway: 'brushed_steel', accentColor: '#FF9E2C', hoodWidth: 1.05, hasPotRail: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gas_cooking_range',
    'kitchen_island_counter',
    'stainless_prep_sink',
    'hanging_copper_pot_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'matte_obsidian', 'copper_bistro'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoodWidth = clamp(options.hoodWidth, 0.60, 1.20, 0.90);
  const hasPotRail = options.hasPotRail !== undefined ? Boolean(options.hasPotRail) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, hoodWidth, hasPotRail, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    brushed_steel:  { steel: '#C2CDD6', baffle: '#AAB5C0', trim: '#DDE5EC', dark: '#2E343D', glass: '#8FD3F4', led: '#FFF2CC' },
    matte_obsidian: { steel: '#343A44', baffle: '#555E6B', trim: '#9DA8B6', dark: '#1E2229', glass: '#7BC5E8', led: '#E2F6FF' },
    copper_bistro:  { steel: '#B86E48', baffle: '#C5A086', trim: '#D9A74E', dark: '#302723', glass: '#9ED8F0', led: '#FFE2A8' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const hoodW = hoodWidth * S;
  const hoodD = 0.52 * S;
  const fasciaH = 0.115 * S;
  const canopyH = 0.23 * S;
  const canopyTopY = fasciaH + canopyH;
  const chimneyW = clamp(hoodW * 0.36, 0.26 * S, 0.38 * S, 0.32 * S);
  const chimneyD = 0.28 * S;
  const chimneyLowH = 0.38 * S;
  const chimneyUpH = 0.36 * S;
  const chimneyZ = -hoodD * 0.5 + chimneyD * 0.5 + 0.024 * S;
  const totalH = canopyTopY + chimneyLowH + chimneyUpH;
  const baffleCount = hoodWidth <= 0.70 ? 2 : (hoodWidth <= 1.05 ? 3 : 4);
  const visorW = hoodW - 0.08 * S;
  const visorD = 0.17 * S;
  const visorStroke = 0.16 * S;
  const rDuct = 0.075 * S;
  const rLed = 0.032 * S;
  const rRivet = 0.0085 * S;
  const rRail = 0.009 * S;

  const L = strictLayout({
    S, hoodW, hoodD, fasciaH, canopyH, canopyTopY,
    chimneyW, chimneyD, chimneyLowH, chimneyUpH, chimneyZ, totalH,
    baffleCount, visorW, visorD, visorStroke, rDuct, rLed, rRivet, rRail,
    hasPotRail
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const matSteel = makeMat('mat_hood_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBaffle = makeMat('mat_hood_baffle', 'metal_hardware', {
    color: pal.baffle, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matTrim = makeMat('mat_hood_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDark = makeMat('mat_hood_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.82, metalness: 0.06, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_hood_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matLed = makeMat('mat_hood_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matControlDecal = makeCanvasDecal('mat_hood_control_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141920';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B5768';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);

    ctx2d.fillStyle = '#0D1218';
    ctx2d.fillRect(w * 0.34, 14, w * 0.32, h - 28);
    ctx2d.strokeStyle = '#2B394A';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(w * 0.34, 14, w * 0.32, h - 28);

    ctx2d.fillStyle = '#4CE0FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FAN 03', w * 0.5, h * 0.5, w * 0.28);

    const labels = ['PWR', 'LOW', 'HI', 'LED'];
    const xs = [w * 0.11, w * 0.23, w * 0.77, w * 0.89];
    for (let i = 0; i < labels.length; i++) {
      ctx2d.strokeStyle = i === 2 ? '#4CE0FF' : '#7E8C9E';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.arc(xs[i], h * 0.44, 18, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = i === 2 ? '#4CE0FF' : '#C8D4E0';
      ctx2d.font = 'bold 15px sans-serif';
      ctx2d.fillText(labels[i], xs[i], h * 0.80, 44);
    }
  }, {
    width: 512, height: 128, transparent: false, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_hood_steel) matByName.mat_hood_steel.color.set(p.steel);
    if (matByName.mat_hood_baffle) matByName.mat_hood_baffle.color.set(p.baffle);
    if (matByName.mat_hood_trim) matByName.mat_hood_trim.color.set(p.trim);
    if (matByName.mat_hood_dark) matByName.mat_hood_dark.color.set(p.dark);
    if (matByName.mat_hood_glass) matByName.mat_hood_glass.color.set(p.glass);
    if (matByName.mat_hood_led) {
      matByName.mat_hood_led.color.set(gHex);
      setDayEmissive(matByName.mat_hood_led, gHex, 0.20);
      setNightEmissive(matByName.mat_hood_led, gHex, 1.65);
    }
    if (matByName.mat_hood_control_decal) {
      setDayEmissive(matByName.mat_hood_control_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_hood_control_decal, gHex, 0.95);
    }
  });

  const skirtGeo = makeRecessedPanel(L.hoodW, L.fasciaH, L.hoodD, 0.036 * S, L.fasciaH * 0.72, 0.012 * S, { upAxis: '-y' });
  const skirtMesh = markNamedPart(makeMesh('hood_lower_skirt', skirtGeo, matSteel));
  skirtMesh.position.set(0, L.fasciaH * 0.5, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const plenumBack = makeMesh('hood_intake_plenum', makeRoundedBox(L.hoodW - 0.08 * S, 0.018 * S, L.hoodD - 0.08 * S, 0.005 * S, 1, 2.5), matDark);
  plenumBack.position.set(0, L.fasciaH * 0.80, 0);
  animGroup.add(plenumBack);

  const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.hoodW - 0.016 * S, L.canopyH, L.hoodD - 0.016 * S, 0.016 * S,
    { segments: 2, smoothness: smoothVal, taper: 0.46, taperAnchor: 'bottom' }
  ));
  const canopyMesh = markNamedPart(makeMesh('hood_pyramid_canopy', canopyGeo, matSteel));
  canopyMesh.position.set(0, L.fasciaH + L.canopyH * 0.5 - 0.008 * S, 0);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chimneyW + 0.028 * S, 0.034 * S, L.chimneyD + 0.028 * S, 0.010 * S, 2, smoothVal));
  const collarMesh = markNamedPart(makeMesh('hood_chimney_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.canopyTopY - 0.006 * S, L.chimneyZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const chimLowGeo = makeRoundedBox(L.chimneyW, L.chimneyLowH, L.chimneyD, 0.012 * S, 2, smoothVal);
  const chimLowMesh = markNamedPart(makeMesh('hood_chimney_lower', chimLowGeo, matSteel));
  chimLowMesh.position.set(0, L.canopyTopY + L.chimneyLowH * 0.5 - 0.010 * S, L.chimneyZ);
  animGroup.add(chimLowMesh);
  chimLowGeo.dispose();

  const chimUpW = L.chimneyW - 0.018 * S;
  const chimUpD = L.chimneyD - 0.018 * S;
  const chimUpGeo = makeRoundedBox(chimUpW, L.chimneyUpH, chimUpD, 0.010 * S, 2, smoothVal);
  const chimUpMesh = markNamedPart(makeMesh('hood_chimney_upper', chimUpGeo, matSteel));
  chimUpMesh.position.set(0, L.canopyTopY + L.chimneyLowH + L.chimneyUpH * 0.5 - 0.018 * S, L.chimneyZ);
  animGroup.add(chimUpMesh);
  chimUpGeo.dispose();

  const seamBand = makeMesh('hood_chimney_seam_band', bakeConvexEdgeHighlight(makeRoundedBox(L.chimneyW + 0.012 * S, 0.018 * S, L.chimneyD + 0.012 * S, 0.005 * S, 1, 2.6)), matTrim);
  seamBand.position.set(0, L.canopyTopY + L.chimneyLowH - 0.014 * S, L.chimneyZ);
  animGroup.add(seamBand);

  const ceilFlange = markNamedPart(makeMesh('hood_ceiling_flange', bakeConvexEdgeHighlight(makeRoundedBox(chimUpW + 0.036 * S, 0.024 * S, chimUpD + 0.036 * S, 0.008 * S, 2, 2.5)), matTrim));
  ceilFlange.position.set(0, L.totalH - 0.022 * S, L.chimneyZ);
  animGroup.add(ceilFlange);

  const louverY = L.totalH - 0.13 * S;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const louverRecess = makeMesh(`hood_chimney_vent_${tag}`, makeRecessedPanel(0.018 * S, 0.11 * S, 0.13 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matDark);
    louverRecess.position.set(sgn * (chimUpW * 0.5 + 0.004 * S), louverY, L.chimneyZ);
    animGroup.add(louverRecess);
    for (let li = 0; li < 3; li++) {
      const slat = makeMesh(`hood_vent_slat_${tag}_${li + 1}`, makeRoundedBox(0.010 * S, 0.008 * S, 0.105 * S, 0.002 * S, 1, 2.5), matTrim);
      slat.position.set(sgn * (chimUpW * 0.5 + 0.008 * S), louverY + (li - 1) * 0.028 * S, L.chimneyZ);
      animGroup.add(slat);
    }
  }

  const ductCollarGeo = makeLatheProfile([
    [L.rDuct * 1.18, 0], [L.rDuct * 1.18, 0.014 * S], [L.rDuct, 0.014 * S],
    [L.rDuct, 0.058 * S], [L.rDuct * 0.88, 0.058 * S], [L.rDuct * 0.88, 0.010 * S], [0, 0.010 * S], [0, 0]
  ], 16);
  const ductCollar = markNamedPart(makeMesh('hood_top_duct_collar', ductCollarGeo, matDark));
  ductCollar.position.set(0, L.totalH - 0.012 * S, L.chimneyZ);
  animGroup.add(ductCollar);
  ductCollarGeo.dispose();

  const ductFlapper = makeMesh('hood_duct_damper_disc', makeRoundedBox(L.rDuct * 1.55, 0.008 * S, L.rDuct * 0.72, 0.003 * S, 1, 2.5), matTrim);
  ductFlapper.position.set(0, L.totalH + 0.020 * S, L.chimneyZ);
  ductFlapper.rotation.x = 0.25 + openAmount * 0.55;
  animGroup.add(ductFlapper);

  const innerW = L.hoodW - 0.095 * S;
  const baffleGap = 0.012 * S;
  const singleBaffleW = (innerW - baffleGap * (L.baffleCount - 1)) / L.baffleCount;
  const baffleD = L.hoodD * 0.56;
  const baffleY = L.fasciaH * 0.34;
  const baffleZ = 0.03 * S;
  const baffleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(singleBaffleW, 0.022 * S, baffleD, 0.006 * S, 1, 2.6));
  const baffleRibGeo = makeRoundedBox(0.018 * S, 0.014 * S, baffleD - 0.036 * S, 0.004 * S, 1, 2.5);
  const baffleHandleGeo = makeRoundedBox(0.048 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5);

  for (let i = 0; i < L.baffleCount; i++) {
    const bx = -innerW * 0.5 + singleBaffleW * 0.5 + i * (singleBaffleW + baffleGap);
    const bFrame = markNamedPart(makeMesh(`hood_baffle_filter_${i + 1}`, baffleFrameGeo, matBaffle));
    bFrame.position.set(bx, baffleY, baffleZ);
    bFrame.rotation.x = -0.06;
    animGroup.add(bFrame);

    for (let ri = -1; ri <= 1; ri++) {
      const rib = makeMesh(`hood_baffle_rib_${i + 1}_${ri + 2}`, baffleRibGeo, matSteel);
      rib.position.set(bx + ri * (singleBaffleW * 0.24), baffleY - 0.008 * S, baffleZ);
      rib.rotation.x = -0.06;
      animGroup.add(rib);
    }

    const handle = makeMesh(`hood_baffle_handle_${i + 1}`, baffleHandleGeo, matTrim);
    handle.position.set(bx, baffleY - 0.016 * S, baffleZ + baffleD * 0.34);
    animGroup.add(handle);
  }
  baffleFrameGeo.dispose(); baffleRibGeo.dispose(); baffleHandleGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0], [L.rLed * 1.18, 0], [L.rLed * 1.18, 0.014 * S], [L.rLed * 0.92, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const ledLensGeo = makeLatheProfile([[0, 0], [L.rLed * 0.84, 0], [L.rLed * 0.80, 0.008 * S], [0, 0.010 * S]], 14);
  const ledOffsetX = L.hoodW * 0.32;
  const ledZ = -L.hoodD * 0.32;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bezel = markNamedPart(makeMesh(`hood_led_bezel_${tag}`, ledBezelGeo, matTrim));
    bezel.position.set(sgn * ledOffsetX, L.fasciaH * 0.42, ledZ);
    const lens = makeMesh(`hood_led_lens_${tag}`, ledLensGeo, matLed, false);
    lens.position.set(sgn * ledOffsetX, L.fasciaH * 0.40, ledZ);
    lens.rotation.x = Math.PI;
    animGroup.add(bezel, lens);
  }
  ledBezelGeo.dispose(); ledLensGeo.dispose();

  const ctrlW = Math.min(L.hoodW * 0.46, 0.34 * S);
  const ctrlH = L.fasciaH * 0.58;
  const ctrlBezel = markNamedPart(makeMesh('hood_control_bezel', bakeConvexEdgeHighlight(makeRoundedBox(ctrlW, ctrlH, 0.018 * S, 0.006 * S, 2, 2.5)), matDark));
  ctrlBezel.position.set(0, L.fasciaH * 0.52, L.hoodD * 0.5 + 0.006 * S);
  animGroup.add(ctrlBezel);

  mountSurfaceDecal('hood_control_display', ctrlBezel, matControlDecal, [ctrlW * 0.92, ctrlH * 0.84], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const btnGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.010 * S, 0.004 * S, 1, 2.5);
  for (const [bi, bx] of [[1, -ctrlW * 0.5 - 0.028 * S], [2, -ctrlW * 0.5 - 0.056 * S], [3, ctrlW * 0.5 + 0.028 * S], [4, ctrlW * 0.5 + 0.056 * S]]) {
    const btn = makeMesh(`hood_tactile_btn_${bi}`, btnGeo, matTrim);
    btn.position.set(bx, L.fasciaH * 0.52, L.hoodD * 0.5 + 0.006 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const rearPlate = markNamedPart(makeMesh('hood_rear_mount_plate', makeRecessedPanel(L.hoodW * 0.82, L.fasciaH + L.canopyH * 0.62, 0.018 * S, 0.024 * S, 0.008 * S, 0.004 * S), matDark));
  rearPlate.rotation.y = Math.PI;
  rearPlate.position.set(0, (L.fasciaH + L.canopyH * 0.62) * 0.5 + 0.01 * S, -L.hoodD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);

  const cleatGeo = makeRoundedBox(L.chimneyW + 0.14 * S, 0.028 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  for (const [ci, cy] of [[1, L.canopyTopY + 0.12 * S], [2, L.totalH - 0.10 * S]]) {
    const cleat = makeMesh(`hood_rear_wall_cleat_${ci}`, cleatGeo, matTrim);
    cleat.position.set(0, cy, -L.hoodD * 0.5 + 0.014 * S);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const jBox = makeMesh('hood_rear_junction_box', makeRoundedBox(0.095 * S, 0.075 * S, 0.036 * S, 0.006 * S, 1, 2.5), matDark);
  jBox.position.set(L.chimneyW * 0.22, L.canopyTopY + 0.24 * S, -L.hoodD * 0.5 + 0.024 * S);
  animGroup.add(jBox);

  const cordGeo = makeTaperedTube([
    [L.chimneyW * 0.22, L.canopyTopY + 0.22 * S, -L.hoodD * 0.5 + 0.016 * S],
    [L.chimneyW * 0.26, L.canopyTopY + 0.14 * S, -L.hoodD * 0.5 + 0.006 * S],
    [L.chimneyW * 0.18, L.canopyTopY + 0.08 * S, -L.hoodD * 0.5 + 0.008 * S],
    [L.chimneyW * 0.12, L.canopyTopY + 0.12 * S, -L.hoodD * 0.5 + 0.014 * S]
  ], 0.006 * S, 12, 8);
  animGroup.add(makeMesh('hood_rear_power_cord', cordGeo, matDark));
  cordGeo.dispose();

  const drawerVisorPivot = markNamedPart(mountPivotAtLocal('drawer_visor_pivot', animGroup, [0, 0.022 * S, L.hoodD * 0.5 - 0.04 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.visorStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerVisorOff = makeOffsetGroup(drawerVisorPivot, 'drawer_visor_offset', { pos: [0, 0, openAmount * L.visorStroke] });

  const visorGlass = markNamedPart(makeMesh('hood_visor_glass', makeRoundedBox(L.visorW, 0.012 * S, L.visorD, 0.004 * S, 1, 2.6), matGlass, false));
  visorGlass.position.set(0, 0, -L.visorD * 0.35);
  drawerVisorOff.add(visorGlass);

  const visorBar = markNamedPart(makeMesh('hood_visor_handle_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.visorW + 0.018 * S, 0.022 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matTrim));
  visorBar.position.set(0, 0, L.visorD * 0.18);
  drawerVisorOff.add(visorBar);

  for (const sgn of [-1, 1]) {
    const rail = makeMesh(`hood_visor_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, 0.016 * S, L.visorD + 0.06 * S, 0.004 * S, 1, 2.5), matBaffle);
    rail.position.set(sgn * (L.visorW * 0.5 - 0.010 * S), 0.002 * S, -L.visorD * 0.42);
    drawerVisorOff.add(rail);
  }

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.chimneyW * 0.5 + 0.008 * S, L.canopyTopY + 0.08 * S, L.chimneyZ + 0.04 * S], {
    role: 'damper_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [(-0.45 + openAmount * 0.90), 0, 0] });

  const leverBossGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]], 12);
  const leverBoss = makeMesh('hood_damper_boss', leverBossGeo, matTrim);
  leverBoss.rotation.z = -Math.PI * 0.5;
  leverBoss.position.set(-0.006 * S, 0, 0);
  leverOff.add(leverBoss);
  leverBossGeo.dispose();

  makeStrutBetween('hood_damper_arm', [0.014 * S, 0, 0], [0.022 * S, 0.052 * S, 0.028 * S], 0.006 * S, matTrim, { parent: leverOff, embed: 0.008 * S });
  const leverKnob = makeMesh('hood_damper_knob', new THREE.SphereGeometry(0.014 * S, 10, 8), matDark);
  leverKnob.position.set(0.022 * S, 0.056 * S, 0.030 * S);
  leverOff.add(leverKnob);

  if (L.hasPotRail) {
    const railY = L.fasciaH * 0.50;
    const railZ = L.hoodD * 0.5 + 0.048 * S;
    const railHalfW = L.hoodW * 0.5 - 0.035 * S;

    const frontRailGeo = makeTaperedTube([
      [-railHalfW - 0.032 * S, railY, -L.hoodD * 0.34],
      [-railHalfW - 0.032 * S, railY, railZ - 0.02 * S],
      [-railHalfW, railY, railZ],
      [railHalfW, railY, railZ],
      [railHalfW + 0.032 * S, railY, railZ - 0.02 * S],
      [railHalfW + 0.032 * S, railY, -L.hoodD * 0.34]
    ], L.rRail, 28, 10);
    animGroup.add(markNamedPart(makeMesh('hood_utensil_rail', frontRailGeo, matTrim)));
    frontRailGeo.dispose();

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      makeStrutBetween(`hood_rail_post_front_${tag}`, [sgn * (railHalfW - 0.06 * S), railY, L.hoodD * 0.5 - 0.008 * S], [sgn * (railHalfW - 0.06 * S), railY, railZ], 0.008 * S, matTrim, { parent: animGroup, embed: 0.008 * S });
      makeStrutBetween(`hood_rail_post_side_${tag}`, [sgn * (L.hoodW * 0.5 - 0.008 * S), railY, -L.hoodD * 0.24], [sgn * (railHalfW + 0.032 * S), railY, -L.hoodD * 0.24], 0.008 * S, matTrim, { parent: animGroup, embed: 0.008 * S });

      const hookGeo = makeTaperedTube([
        [sgn * (railHalfW + 0.032 * S), railY + 0.004 * S, 0.04 * S],
        [sgn * (railHalfW + 0.042 * S), railY - 0.022 * S, 0.04 * S],
        [sgn * (railHalfW + 0.030 * S), railY - 0.056 * S, 0.04 * S],
        [sgn * (railHalfW + 0.046 * S), railY - 0.066 * S, 0.04 * S]
      ], 0.0045 * S, 12, 8);
      animGroup.add(makeMesh(`hood_utensil_hook_${tag}`, hookGeo, matTrim));
      hookGeo.dispose();
    }

    const crownTrim = makeMesh('hood_canopy_crown_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.016 * S, 0.020 * S, L.hoodD + 0.016 * S, 0.006 * S, 2, 2.5)), matTrim);
    crownTrim.position.set(0, L.fasciaH - 0.006 * S, 0);
    animGroup.add(crownTrim);

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
      const rv = makeMesh(`hood_corner_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
      rv.position.set(sx * (L.hoodW * 0.5 - 0.045 * S), L.fasciaH * 0.52, L.hoodD * 0.5 + 0.006 * S);
      animGroup.add(rv);
    }
    rivetGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.totalH + 0.045 * S, L.chimneyZ], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, 0.018 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', drawerVisorOff, [0, 0, L.visorD * 0.18 + 0.016 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addCollider({
    name: 'col_hood_canopy',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.canopyTopY * 0.5, 0],
    halfExtents: [L.hoodW * 0.5, L.canopyTopY * 0.5, L.hoodD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hood_chimney',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.canopyTopY + (L.chimneyLowH + L.chimneyUpH) * 0.5, L.chimneyZ],
    halfExtents: [L.chimneyW * 0.5, (L.chimneyLowH + L.chimneyUpH) * 0.5, L.chimneyD * 0.5],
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