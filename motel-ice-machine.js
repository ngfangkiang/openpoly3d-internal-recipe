// Asset: motel_ice_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated top service lid + front ice push-lever with recessed alcove & backlit ICE marquee.

export const meta = {
  id: 'motel_ice_machine',
  name: 'Motel Ice Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_dispenser', 'customizable_colorway'],
  sceneTags: ['motel', 'retro', 'ice_machine', 'appliance', 'corridor', 'prop', 'vending'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of dispensing alcove drip grate for ice buckets or cups',
    top_stack: 'Top center of closed service lid for small motel props or signs',
    pipe_inlet: 'Rear brass water supply inlet port for plumbing hookups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_chrome',
      options: ['classic_chrome', 'retro_teal', 'roadside_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    machineWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.68,
      max: 0.96,
      step: 0.04
    },
    hasIceBucket: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Chrome Dispenser',
      values: { colorway: 'classic_chrome', accentColor: '', machineWidth: 0.80, hasIceBucket: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Retro Teal',
      values: { colorway: 'retro_teal', accentColor: '', machineWidth: 0.68, hasIceBucket: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Roadside Unit',
      values: { colorway: 'roadside_amber', accentColor: '', machineWidth: 0.96, hasIceBucket: true, openAmount: 0.5, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Corridor Glow',
      values: { colorway: 'retro_teal', accentColor: '#00E5FF', machineWidth: 0.84, hasIceBucket: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Service Hatch',
      values: { colorway: 'roadside_amber', accentColor: '#FF9E2C', machineWidth: 0.88, hasIceBucket: false, openAmount: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_soda_vending_machine',
    'motel_neon_vacancy_sign',
    'plastic_ice_bucket',
    'motel_payphone_booth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_chrome', 'retro_teal', 'roadside_amber'], 'classic_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const machineWidth = clamp(options.machineWidth, 0.68, 0.96, 0.80);
  const hasIceBucket = options.hasIceBucket !== undefined ? Boolean(options.hasIceBucket) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, machineWidth, hasIceBucket, openAmount, nightMode, scale: scaleVal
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
    classic_chrome: {
      body: '#C2CCD6',
      chrome: '#D6E0EA',
      dark: '#38404B',
      copper: '#B87742',
      bucket: '#E8EDF2',
      glow: '#00E5FF',
      signBg: '#103B66',
      signText: '#EAF8FF',
      signAccent: '#48D1FF'
    },
    retro_teal: {
      body: '#4B8E8D',
      chrome: '#D4DFE8',
      dark: '#2F3942',
      copper: '#C28246',
      bucket: '#F4EDE1',
      glow: '#38F2FF',
      signBg: '#124652',
      signText: '#FFF8EA',
      signAccent: '#FF7E5F'
    },
    roadside_amber: {
      body: '#C98A4B',
      chrome: '#D2D8DE',
      dark: '#3B3430',
      copper: '#A86432',
      bucket: '#EFE6D5',
      glow: '#FF9E2C',
      signBg: '#5C2418',
      signText: '#FFF4DC',
      signAccent: '#FFB84D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_chrome;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = machineWidth * S;
  const baseD = 0.66 * S;
  const footH = 0.10 * S;
  const skirtH = 0.44 * S;
  const alcoveH = 0.56 * S;
  const headH = 0.48 * S;
  const lidH = 0.065 * S;
  const skirtTopY = footH + skirtH;
  const alcoveTopY = skirtTopY + alcoveH;
  const headTopY = alcoveTopY + headH;
  const alcoveW = baseW - 0.014 * S;
  const alcoveD = baseD - 0.014 * S;
  const alcoveBorder = 0.095 * S;
  const alcoveRecess = 0.24 * S;
  const alcoveBackZ = alcoveD * 0.5 - alcoveRecess;
  const headW = baseW + 0.012 * S;
  const headD = baseD + 0.012 * S;
  const lidHingeZ = -headD * 0.44;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseD, footH, skirtH, alcoveH, headH, lidH,
    skirtTopY, alcoveTopY, headTopY,
    alcoveW, alcoveD, alcoveBorder, alcoveRecess, alcoveBackZ,
    headW, headD, lidHingeZ, smoothness
  });

  const matBody = makeMat('mat_ice_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.78,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matChrome = makeMat('mat_ice_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_ice_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.06, microKind: 'rubber'
  });
  const matCopper = makeMat('mat_ice_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBucket = makeMat('mat_ice_bucket', 'cloth_accent', {
    color: pal.bucket, roughness: 0.46, metalness: 0.04
  });
  const matIce = makeMat('mat_ice_cubes', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.14, metalness: 0.08,
    transparent: true, opacity: 0.82, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_ice_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matStatusGreen = makeMat('mat_ice_status_ok', 'emissive_core', {
    color: '#3FB950', roughness: 0.16, metalness: 0.10,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.30 : 0.35,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.35,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.30
  });

  const matMarquee = makeCanvasDecal('mat_ice_marquee_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, pal.signBg);
    grad.addColorStop(1, '#09223B');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.signAccent;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    for (const sx of [78, w - 78]) {
      ctx2d.strokeStyle = pal.signAccent;
      ctx2d.lineWidth = 5;
      for (let a = 0; a < 3; a++) {
        const ang = (a * Math.PI) / 3;
        ctx2d.beginPath();
        ctx2d.moveTo(sx - Math.cos(ang) * 26, h * 0.44 - Math.sin(ang) * 26);
        ctx2d.lineTo(sx + Math.cos(ang) * 26, h * 0.44 + Math.sin(ang) * 26);
        ctx2d.stroke();
      }
    }

    ctx2d.fillStyle = pal.signText;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = '900 112px sans-serif';
    ctx2d.fillText('ICE', w * 0.5, h * 0.44, w - 210);

    ctx2d.fillStyle = pal.signAccent;
    ctx2d.font = '700 24px sans-serif';
    ctx2d.fillText('FREE FOR MOTEL GUESTS', w * 0.5, h * 0.80, w - 90);
  }, {
    width: 512, height: 256, roughness: 0.20, metalness: 0.08,
    transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matPushDecal = makeCanvasDecal('mat_ice_push_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#25313D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BD8F2';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2FAFF';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = '800 44px sans-serif';
    ctx2d.fillText('PUSH', w * 0.5, h * 0.42, w - 32);
    ctx2d.fillStyle = '#7ED9FF';
    ctx2d.font = '700 22px sans-serif';
    ctx2d.fillText('FOR ICE', w * 0.5, h * 0.76, w - 32);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.15, transparent: false });

  const matSpecPlate = makeCanvasDecal('mat_ice_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B4BEC8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2D343C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = '700 24px monospace';
    ctx2d.fillText('MODEL: RD-1984', 22, 36, w - 44);
    ctx2d.font = '600 18px monospace';
    ctx2d.fillText('115V 60HZ 8.5A', 22, 68, w - 44);
    ctx2d.fillText('REFRIG: R-134A', 22, 96, w - 44);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.42, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_chrome;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ice_body) matByName.mat_ice_body.color.set(p.body);
    if (matByName.mat_ice_chrome) matByName.mat_ice_chrome.color.set(p.chrome);
    if (matByName.mat_ice_dark) matByName.mat_ice_dark.color.set(p.dark);
    if (matByName.mat_ice_copper) matByName.mat_ice_copper.color.set(p.copper);
    if (matByName.mat_ice_bucket) matByName.mat_ice_bucket.color.set(p.bucket);
    if (matByName.mat_ice_glow) {
      matByName.mat_ice_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ice_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_ice_glow, gHex, 1.55);
    }
    if (matByName.mat_ice_status_ok) {
      setDayEmissive(matByName.mat_ice_status_ok, '#3FB950', 0.35);
      setNightEmissive(matByName.mat_ice_status_ok, '#3FB950', 1.30);
    }
    if (matByName.mat_ice_marquee_decal) {
      setDayEmissive(matByName.mat_ice_marquee_decal, gHex, 0.14);
      setNightEmissive(matByName.mat_ice_marquee_decal, gHex, 0.95);
    }
  });

  // 1. Leveling Feet (4 corner rubber-padded stainless legs)
  const legGeo = makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.044 * S, 0.022 * S],
    [0.032 * S, 0.032 * S],
    [0.028 * S, L.footH + 0.014 * S],
    [0, L.footH + 0.014 * S]
  ], 14);
  const footPadGeo = makeLatheProfile([
    [0, 0],
    [0.046 * S, 0],
    [0.046 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.baseW * 0.5 - 0.085 * S);
      const fz = sz * (L.baseD * 0.5 - 0.085 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const leg = makeMesh(`machine_leg_${tag}`, legGeo, matChrome);
      leg.position.set(fx, 0, fz);
      animGroup.add(leg);
      const pad = makeMesh(`machine_foot_pad_${tag}`, footPadGeo, matDark);
      pad.position.set(fx, 0, fz);
      animGroup.add(pad);
    }
  }
  legGeo.dispose();
  footPadGeo.dispose();

  // 2. Lower Compressor Skirt Cabinet + Front Condenser Louvers
  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.skirtH, L.baseD, 0.026 * S, 2, L.smoothness));
  const skirtMesh = markNamedPart(makeMesh('cabinet_lower_skirt', skirtGeo, matBody));
  skirtMesh.position.set(0, L.footH + L.skirtH * 0.5, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const kickPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.08 * S, 0.24 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const kickPlate = markNamedPart(makeMesh('front_louver_panel', kickPlateGeo, matDark));
  kickPlate.position.set(0, L.footH + 0.19 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(kickPlate);
  kickPlateGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  for (let i = 0; i < 5; i++) {
    const slat = makeMesh(`front_louver_slat_${i + 1}`, louverGeo, matChrome);
    slat.position.set(0, L.footH + 0.115 * S + i * 0.038 * S, L.baseD * 0.5 + 0.018 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  // 3. Middle Recessed Dispensing Alcove (True hollow +Z bay)
  const alcoveGeo = makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, L.alcoveBorder, L.alcoveRecess, 0.018 * S, { upAxis: '+z' });
  const alcoveMesh = markNamedPart(makeMesh('dispensing_alcove_bay', alcoveGeo, matBody));
  alcoveMesh.position.set(0, L.skirtTopY + L.alcoveH * 0.5, 0);
  animGroup.add(alcoveMesh);
  alcoveGeo.dispose();

  // Dark inner backplate & drip tray basin inside alcove
  const innerW = L.alcoveW - L.alcoveBorder * 2 - 0.012 * S;
  const innerH = L.alcoveH - L.alcoveBorder * 2 - 0.012 * S;
  const backLinerGeo = makeRoundedBox(innerW, innerH, 0.018 * S, 0.006 * S, 1, 2.4);
  const backLiner = makeMesh('alcove_back_liner', backLinerGeo, matDark);
  backLiner.position.set(0, L.skirtTopY + L.alcoveH * 0.5, L.alcoveBackZ + 0.010 * S);
  animGroup.add(backLiner);
  backLinerGeo.dispose();

  const dripTrayH = 0.032 * S;
  const dripTrayD = L.alcoveRecess - 0.022 * S;
  const dripTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW - 0.010 * S, dripTrayH, dripTrayD, 0.008 * S, 1, 2.6));
  const dripTray = markNamedPart(makeMesh('alcove_drip_tray', dripTrayGeo, matChrome));
  dripTray.position.set(0, L.skirtTopY + L.alcoveBorder + dripTrayH * 0.5 - 0.006 * S, L.alcoveBackZ + dripTrayD * 0.5 + 0.016 * S);
  animGroup.add(dripTray);
  dripTrayGeo.dispose();

  const grateBarGeo = makeRoundedBox(innerW - 0.045 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  const dripTopY = L.skirtTopY + L.alcoveBorder + dripTrayH - 0.006 * S;
  for (let g = 0; g < 6; g++) {
    const bar = makeMesh(`drip_grate_bar_${g + 1}`, grateBarGeo, matDark);
    const gz = L.alcoveBackZ + 0.040 * S + g * ((dripTrayD - 0.050 * S) / 5);
    bar.position.set(0, dripTopY + 0.003 * S, gz);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  // Alcove overhead LED light strip & stainless ice chute nozzle
  const ledStripGeo = makeRoundedBox(innerW * 0.68, 0.016 * S, 0.028 * S, 0.005 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('alcove_led_bar', ledStripGeo, matGlow, false));
  ledStrip.position.set(0, L.alcoveTopY - L.alcoveBorder - 0.006 * S, L.alcoveBackZ + L.alcoveRecess * 0.64);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const chuteLen = 0.115 * S;
  const chuteGeo = makeLatheProfile([
    [0, 0],
    [0.038 * S, 0],
    [0.044 * S, 0.018 * S],
    [0.056 * S, chuteLen * 0.72],
    [0.068 * S, chuteLen],
    [0, chuteLen]
  ], 16);
  const chuteMesh = markNamedPart(makeMesh('ice_dispense_chute', chuteGeo, matChrome));
  chuteMesh.position.set(0, L.alcoveTopY - L.alcoveBorder - chuteLen + 0.014 * S, L.alcoveBackZ + L.alcoveRecess * 0.48);
  animGroup.add(chuteMesh);
  chuteGeo.dispose();

  // Articulated Push-for-Ice Lever Paddle (lever_pivot -> lever_press_offset)
  const leverHingeY = L.alcoveTopY - L.alcoveBorder - 0.075 * S;
  const leverHingeZ = L.alcoveBackZ + 0.052 * S;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, leverHingeY, leverHingeZ], {
    role: 'dispenser_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 28] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [openAmount * 0.42, 0, 0] });

  const paddleW = Math.min(0.22 * S, innerW * 0.44);
  const paddleH = 0.18 * S;
  const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(paddleW, paddleH, 0.022 * S, 0.008 * S, 1, 2.8));
  const paddleMesh = markNamedPart(makeMesh('push_ice_paddle', paddleGeo, matChrome));
  paddleMesh.position.set(0, -paddleH * 0.5 - 0.012 * S, 0.010 * S);
  leverOffset.add(paddleMesh);
  paddleGeo.dispose();

  const leverBarGeo = makeRoundedBox(paddleW * 0.72, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.4);
  const leverBar = makeMesh('lever_hinge_bracket', leverBarGeo, matDark);
  leverBar.position.set(0, 0, -0.006 * S);
  leverOffset.add(leverBar);
  leverBarGeo.dispose();

  mountSurfaceDecal('push_paddle_label', paddleMesh, matPushDecal, [paddleW * 0.80, paddleH * 0.62], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: leverOffset
  });

  // 4. Upper Ice-Maker Head Unit (Hollow +Y top hopper for hinged service lid)
  const headGeo = makeRecessedPanel(L.headW, L.headH, L.headD, 0.068 * S, L.headH * 0.46, 0.022 * S, { upAxis: '+y' });
  const headMesh = markNamedPart(makeMesh('ice_maker_head_unit', headGeo, matBody));
  headMesh.position.set(0, L.alcoveTopY + L.headH * 0.5, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Frosted ice pile inside top hopper (revealed when lid_pivot opens)
  const hopperIceGeo = makeFaceted(new THREE.IcosahedronGeometry(0.044 * S, 0));
  for (let ic = 0; ic < 7; ic++) {
    const ix = (rand() - 0.5) * (L.headW - 0.24 * S);
    const iz = (rand() - 0.5) * (L.headD - 0.24 * S);
    const cube = makeMesh(`hopper_ice_cube_${ic + 1}`, hopperIceGeo, matIce, false);
    cube.position.set(ix, L.headTopY - 0.14 * S + rand() * 0.04 * S, iz);
    cube.rotation.set(rand() * 2.2, rand() * 2.2, rand() * 2.2);
    animGroup.add(cube);
  }
  hopperIceGeo.dispose();

  // Front Illuminated "ICE" Marquee Bezel & Faceplate
  const marqueeW = L.headW - 0.14 * S;
  const marqueeH = L.headH * 0.60;
  const marqueeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(marqueeW + 0.036 * S, marqueeH + 0.036 * S, 0.038 * S, 0.012 * S, 2, 2.5));
  const marqueeFrame = markNamedPart(makeMesh('ice_marquee_bezel', marqueeFrameGeo, matChrome));
  marqueeFrame.position.set(0, L.alcoveTopY + L.headH * 0.54, L.headD * 0.5 + 0.012 * S);
  animGroup.add(marqueeFrame);
  marqueeFrameGeo.dispose();

  mountSurfaceDecal('ice_marquee_sign', marqueeFrame, matMarquee, [marqueeW, marqueeH], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front Status Control Panel & Indicator LEDs
  const ctrlW = 0.15 * S;
  const ctrlH = 0.052 * S;
  const ctrlGeo = bakeConvexEdgeHighlight(makeRoundedBox(ctrlW, ctrlH, 0.020 * S, 0.006 * S, 1, 2.6));
  const ctrlPanel = markNamedPart(makeMesh('front_status_panel', ctrlGeo, matDark));
  ctrlPanel.position.set(L.headW * 0.5 - 0.15 * S, L.alcoveTopY + 0.068 * S, L.headD * 0.5 + 0.008 * S);
  animGroup.add(ctrlPanel);
  ctrlGeo.dispose();

  const rLed = 0.011 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 8, 6);
  const ledPower = makeMesh('status_led_power', ledGeo, matStatusGreen, false);
  ledPower.position.set(L.headW * 0.5 - 0.185 * S, L.alcoveTopY + 0.068 * S, L.headD * 0.5 + 0.018 * S);
  animGroup.add(ledPower);

  const ledChill = makeMesh('status_led_chill', ledGeo, matGlow, false);
  ledChill.position.set(L.headW * 0.5 - 0.145 * S, L.alcoveTopY + 0.068 * S, L.headD * 0.5 + 0.018 * S);
  animGroup.add(ledChill);
  ledGeo.dispose();

  const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.026 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  const powerSwitch = makeMesh('front_power_switch', switchGeo, matChrome);
  powerSwitch.position.set(L.headW * 0.5 - 0.105 * S, L.alcoveTopY + 0.068 * S, L.headD * 0.5 + 0.018 * S);
  animGroup.add(powerSwitch);
  switchGeo.dispose();

  // Vertical Chrome Side Trim Strips & Chunky Corner Rivets
  const trimStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.skirtH + L.alcoveH + L.headH - 0.06 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`chrome_trim_strip_${sx > 0 ? 'l' : 'r'}`, trimStripGeo, matChrome);
    strip.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + (L.skirtH + L.alcoveH + L.headH) * 0.5, L.baseD * 0.5 - 0.022 * S);
    animGroup.add(strip);

    for (const [ryIdx, ry] of [[1, L.footH + 0.12 * S], [2, L.skirtTopY + 0.04 * S], [3, L.alcoveTopY + 0.04 * S], [4, L.headTopY - 0.05 * S]]) {
      const rv = makeMesh(`trim_rivet_${sx > 0 ? 'l' : 'r'}_${ryIdx}`, rivetGeo, matChrome);
      rv.position.set(sx * (L.baseW * 0.5 + 0.014 * S), ry, L.baseD * 0.5 - 0.010 * S);
      animGroup.add(rv);
    }
  }
  trimStripGeo.dispose();
  rivetGeo.dispose();

  // 5. Top Hinged Ice-Bin Service Lid (lid_pivot at upper-rear rim -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.headTopY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW + 0.016 * S, L.lidH, L.headD + 0.016 * S, 0.018 * S, 2, L.smoothness));
  const lidMesh = markNamedPart(makeMesh('top_service_lid', lidGeo, matChrome));
  lidMesh.position.set(0, L.lidH * 0.5, -L.lidHingeZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW - 0.12 * S, 0.020 * S, L.headD - 0.14 * S, 0.008 * S, 1, 2.6));
  const lidCap = makeMesh('top_lid_crown_plate', lidCapGeo, matBody);
  lidCap.position.set(0, L.lidH + 0.008 * S, -L.lidHingeZ);
  lidOffset.add(lidCap);
  lidCapGeo.dispose();

  const lidHandlePts = [
    [-0.085 * S, L.lidH * 0.5, -L.lidHingeZ + L.headD * 0.5],
    [-0.085 * S, L.lidH * 0.5, -L.lidHingeZ + L.headD * 0.5 + 0.044 * S],
    [0.085 * S, L.lidH * 0.5, -L.lidHingeZ + L.headD * 0.5 + 0.044 * S],
    [0.085 * S, L.lidH * 0.5, -L.lidHingeZ + L.headD * 0.5]
  ];
  const lidHandleGeo = makeTaperedTube(lidHandlePts, 0.011 * S, 16, 8);
  const lidHandle = markNamedPart(makeMesh('top_lid_handle', lidHandleGeo, matDark));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // Rear barrel hinge knuckles on top rim
  const hingePinGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.075 * S, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const hPin = makeMesh(`rear_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matDark);
    hPin.position.set(sx * (L.headW * 0.30), L.headTopY + 0.004 * S, -L.headD * 0.5 - 0.006 * S);
    animGroup.add(hPin);
  }
  hingePinGeo.dispose();

  // 6. Conditional Structure: Motel Ice Bucket + Ice Cubes & Side Cup Dispenser
  if (hasIceBucket) {
    const rBucketBot = 0.072 * S;
    const rBucketTop = 0.094 * S;
    const bucketH = 0.175 * S;
    const bucketGeo = makeLatheProfile([
      [0, 0],
      [rBucketBot, 0],
      [rBucketTop, bucketH - 0.012 * S],
      [rBucketTop + 0.008 * S, bucketH],
      [rBucketTop - 0.012 * S, bucketH],
      [rBucketBot - 0.010 * S, 0.018 * S],
      [0, 0.018 * S]
    ], 18);
    const bucketX = 0.02 * S;
    const bucketZ = L.alcoveBackZ + L.alcoveRecess * 0.54;
    const bucketMesh = markNamedPart(makeMesh('motel_ice_bucket', bucketGeo, matBucket));
    bucketMesh.position.set(bucketX, dripTopY + 0.004 * S, bucketZ);
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    const bailPts = [
      [bucketX - rBucketTop - 0.004 * S, dripTopY + bucketH * 0.78, bucketZ],
      [bucketX - rBucketTop - 0.012 * S, dripTopY + bucketH * 0.62, bucketZ + rBucketTop * 0.92],
      [bucketX, dripTopY + bucketH * 0.54, bucketZ + rBucketTop * 1.15],
      [bucketX + rBucketTop + 0.012 * S, dripTopY + bucketH * 0.62, bucketZ + rBucketTop * 0.92],
      [bucketX + rBucketTop + 0.004 * S, dripTopY + bucketH * 0.78, bucketZ]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.006 * S, 14, 8);
    const bailMesh = makeMesh('ice_bucket_handle', bailGeo, matChrome);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const cubeGeo = makeFaceted(new THREE.BoxGeometry(0.032 * S, 0.028 * S, 0.030 * S));
    const cubeOffsets = [
      [-0.032, 0.155, -0.020], [0.028, 0.158, -0.018], [0.0, 0.165, 0.024],
      [-0.024, 0.172, 0.016], [0.022, 0.174, 0.012], [0.0, 0.184, -0.004]
    ];
    for (const [idx, co] of cubeOffsets.entries()) {
      const icMesh = makeMesh(`bucket_ice_cube_${idx + 1}`, cubeGeo, matIce, false);
      icMesh.position.set(bucketX + co[0] * S, dripTopY + co[1] * S, bucketZ + co[2] * S);
      icMesh.rotation.set(0.35 * idx, 0.85 * idx, 0.25 * idx);
      animGroup.add(icMesh);
    }
    cubeGeo.dispose();

    // Macro asymmetric side-mounted paper cup dispenser tube on -X flank
    const cupTubeH = 0.44 * S;
    const rCup = 0.044 * S;
    const cupX = -L.baseW * 0.5 - rCup - 0.024 * S;
    const cupY = L.skirtTopY + L.alcoveH * 0.52;
    const cupZ = 0.08 * S;
    const cupTubeGeo = makeLatheProfile([
      [0, 0],
      [rCup * 0.84, 0],
      [rCup, 0.028 * S],
      [rCup, cupTubeH - 0.024 * S],
      [rCup * 1.12, cupTubeH],
      [0, cupTubeH]
    ], 16);
    const cupTube = markNamedPart(makeMesh('side_cup_dispenser', cupTubeGeo, matChrome));
    cupTube.position.set(cupX, cupY - cupTubeH * 0.5, cupZ);
    animGroup.add(cupTube);
    cupTubeGeo.dispose();

    for (const [bIdx, by] of [[1, cupY + 0.12 * S], [2, cupY - 0.12 * S]]) {
      makeStrutBetween(
        `cup_dispenser_bracket_${bIdx}`,
        [-L.baseW * 0.5 + 0.015 * S, by, cupZ],
        [cupX + rCup * 0.4, by, cupZ],
        0.014 * S,
        matDark,
        { parent: animGroup }
      );
    }
  }

  // 7. Rear Back-3/4 Polish: Condenser Coil, Compressor Canister, Power Cord & Water Valve
  const rearZ = -L.baseD * 0.5;
  const coilFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.68, L.alcoveH * 0.82, 0.024 * S, 0.008 * S, 1, 2.4));
  const coilFrame = markNamedPart(makeMesh('rear_condenser_plate', coilFrameGeo, matDark));
  coilFrame.position.set(0, L.skirtTopY + L.alcoveH * 0.50, rearZ - 0.008 * S);
  animGroup.add(coilFrame);
  coilFrameGeo.dispose();

  const coilPts = [];
  const coilHalfW = L.baseW * 0.28;
  for (let row = 0; row < 5; row++) {
    const cy = L.skirtTopY + 0.10 * S + row * 0.095 * S;
    const xStart = row % 2 === 0 ? -coilHalfW : coilHalfW;
    const xEnd = -xStart;
    coilPts.push([xStart, cy, rearZ - 0.028 * S]);
    coilPts.push([xEnd, cy, rearZ - 0.028 * S]);
  }
  const coilGeo = makeTaperedTube(coilPts, 0.009 * S, 36, 8);
  const coilMesh = markNamedPart(makeMesh('rear_condenser_coil', coilGeo, matCopper));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  const rComp = 0.088 * S;
  const compGeo = makeLatheProfile([
    [0, 0],
    [rComp, 0],
    [rComp, 0.18 * S],
    [rComp * 0.72, 0.22 * S],
    [0, 0.22 * S]
  ], 16);
  const compMesh = markNamedPart(makeMesh('rear_compressor_unit', compGeo, matDark));
  compMesh.position.set(-L.baseW * 0.20, L.footH + 0.05 * S, rearZ - 0.045 * S);
  animGroup.add(compMesh);
  compGeo.dispose();

  const valveGeo = makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.020 * S, 0.042 * S],
    [0.026 * S, 0.052 * S],
    [0.018 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 12);
  valveGeo.rotateX(-Math.PI * 0.5);
  const valveMesh = markNamedPart(makeMesh('rear_water_inlet_valve', valveGeo, matCopper));
  valveMesh.position.set(L.baseW * 0.24, L.footH + 0.16 * S, rearZ + 0.010 * S);
  animGroup.add(valveMesh);
  valveGeo.dispose();

  const cordPts = [
    [L.baseW * 0.12, L.footH + 0.22 * S, rearZ + 0.010 * S],
    [L.baseW * 0.14, L.footH + 0.14 * S, rearZ - 0.065 * S],
    [L.baseW * 0.04, L.footH + 0.04 * S, rearZ - 0.055 * S],
    [L.baseW * 0.16, L.footH + 0.02 * S, rearZ - 0.032 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.008 * S, 16, 8);
  const cordMesh = makeMesh('rear_power_cord', cordGeo, matDark);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', headMesh, matSpecPlate, [0.22 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, dripTopY + 0.006 * S, L.alcoveBackZ + L.alcoveRecess * 0.52], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.020 * S, -L.lidHingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_inlet', animGroup, [L.baseW * 0.24, L.footH + 0.16 * S, rearZ - 0.058 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_ice_machine_body',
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