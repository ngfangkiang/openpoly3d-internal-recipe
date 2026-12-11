// Asset: smart_air_cleaner | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted Scandinavian-tech HEPA air purifier with motorized exhaust louver, spinning fan hub, OLED AQI display, and slide-out rear filter cartridge.
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'smart_air_cleaner',
  name: 'Smart HEPA Air Cleaner',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'air_purifier', 'openable_filter_bay', 'customizable_colorway'],
  sceneTags: ['interior', 'appliance', 'air_cleaner', 'purifier', 'hepa', 'smart_home', 'modern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the exhaust deflector louver for small aroma pods or lightweight props',
    interior_socket: 'Inside the slide-out HEPA cartridge bay for filter or scent module attachments',
    vfx_exhaust: 'Clean-air upward exhaust outlet for purified mist or ionizer VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_pearl',
      options: ['nordic_pearl', 'graphite_pro', 'sage_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.52,
      max: 0.86,
      step: 0.04
    },
    hasCarryHandle: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Pearl Purifier',
      values: { colorway: 'nordic_pearl', accentColor: '', towerHeight: 0.68, hasCarryHandle: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desktop Sage',
      values: { colorway: 'sage_ceramic', accentColor: '', towerHeight: 0.52, hasCarryHandle: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Tower Filter Service',
      values: { colorway: 'graphite_pro', accentColor: '', towerHeight: 0.86, hasCarryHandle: true, openAmount: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Whisper Mode',
      values: { colorway: 'graphite_pro', accentColor: '#00E5FF', towerHeight: 0.72, hasCarryHandle: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Handleless Ceramic',
      values: { colorway: 'sage_ceramic', accentColor: '#3FB950', towerHeight: 0.80, hasCarryHandle: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'smart_humidifier_tower',
    'nordic_side_table',
    'indoor_fiddle_leaf_planter',
    'minimalist_floor_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_pearl', 'graphite_pro', 'sage_ceramic'], 'nordic_pearl');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towerHeight = clamp(options.towerHeight, 0.52, 0.86, 0.68);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, towerHeight, hasCarryHandle, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    nordic_pearl: { shell: '#EEF2F6', trim: '#39414C', hardware: '#C8A464', rubber: '#2B3038', filter: '#F4F1EA', strap: '#8B5E3C', glow: '#00E5FF' },
    graphite_pro: { shell: '#3E4652', trim: '#222730', hardware: '#B8C4D0', rubber: '#1C2026', filter: '#E8ECF0', strap: '#353C46', glow: '#3FB950' },
    sage_ceramic: { shell: '#9BB0A5', trim: '#333D39', hardware: '#D4A24C', rubber: '#262D2A', filter: '#F2EFE6', strap: '#7A5438', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_pearl;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = towerHeight * S;
  const footH = 0.042 * S;
  const plinthH = 0.056 * S;
  const collarH = 0.022 * S;
  const topH = 0.082 * S;
  const bodyH = Math.max(0.28 * S, totalH - footH - plinthH - collarH - topH);
  const baseW = 0.34 * S;
  const baseD = 0.30 * S;
  const bodyW = 0.328 * S;
  const bodyD = 0.286 * S;
  const wallBorder = 0.036 * S;
  const bayDepth = bodyD * 0.56;
  const topW = 0.312 * S;
  const topD = 0.272 * S;
  const bodyBotY = footH + plinthH;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const collarY = bodyBotY + bodyH + collarH * 0.5;
  const topBotY = bodyBotY + bodyH + collarH;
  const topY = topBotY + topH;
  const grilleW = bodyW * 0.74;
  const grilleH = bodyH * 0.54;
  const grilleD = 0.026 * S;
  const dispW = bodyW * 0.62;
  const dispH = 0.072 * S;
  const lidW = topW * 0.72;
  const lidLen = topD * 0.56;
  const lidThick = 0.016 * S;
  const filterW = bodyW - wallBorder * 2 - 0.016 * S;
  const filterH = bodyH - wallBorder * 2 - 0.016 * S;
  const filterD = bayDepth - 0.024 * S;
  const filterStroke = Math.min(0.20 * S, filterD * 0.92);

  const L = strictLayout({
    S, totalH, footH, plinthH, collarH, topH, bodyH,
    baseW, baseD, bodyW, bodyD, wallBorder, bayDepth,
    topW, topD, bodyBotY, bodyCenterY, collarY, topBotY, topY,
    grilleW, grilleH, grilleD, dispW, dispH,
    lidW, lidLen, lidThick, filterW, filterH, filterD, filterStroke,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
  });

  const matShell = makeMat('mat_cleaner_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_cleaner_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'panel_lines'
  });
  const matHardware = makeMat('mat_cleaner_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_cleaner_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matFilter = makeMat('mat_cleaner_filter', 'cloth_accent', {
    color: pal.filter, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matStrap = makeMat('mat_cleaner_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.74, metalness: 0.02, microKind: 'leather'
  });
  const matGlass = makeMat('mat_cleaner_glass', 'glass_clear', {
    color: '#A8D8EE', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_cleaner_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_cleaner_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#253548';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(98, h * 0.5, 58, Math.PI * 0.75, Math.PI * 2.15);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E8F6FF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('012', 98, h * 0.56, 92);

    ctx2d.fillStyle = '#8FA6BC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('PM2.5', 98, h * 0.78, 92);

    ctx2d.textAlign = 'left';
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('AIR GOOD', 190, h * 0.40, 290);

    ctx2d.fillStyle = '#C8D8E6';
    ctx2d.font = '22px sans-serif';
    ctx2d.fillText('HEPA-13  96%', 190, h * 0.64, 290);

    ctx2d.fillStyle = '#738A9E';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('MODE: AUTO   24 dB', 190, h * 0.84, 290);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.05, transparent: false,
    dayEmissive: '#385A72', dayEmissiveIntensity: 0.35,
    nightEmissive: '#6ED4FF', nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_pearl;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cleaner_shell) matByName.mat_cleaner_shell.color.set(p.shell);
    if (matByName.mat_cleaner_trim) matByName.mat_cleaner_trim.color.set(p.trim);
    if (matByName.mat_cleaner_hardware) matByName.mat_cleaner_hardware.color.set(p.hardware);
    if (matByName.mat_cleaner_rubber) matByName.mat_cleaner_rubber.color.set(p.rubber);
    if (matByName.mat_cleaner_filter) matByName.mat_cleaner_filter.color.set(p.filter);
    if (matByName.mat_cleaner_strap) matByName.mat_cleaner_strap.color.set(p.strap);
    if (matByName.mat_cleaner_glow) {
      matByName.mat_cleaner_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cleaner_glow, gHex, 0.35);
      setNightEmissive(matByName.mat_cleaner_glow, gHex, 1.45);
    }
    if (matByName.mat_cleaner_oled_decal) {
      setDayEmissive(matByName.mat_cleaner_oled_decal, '#385A72', 0.35);
      setNightEmissive(matByName.mat_cleaner_oled_decal, '#6ED4FF', 0.85);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.012 * S], [0.028 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
  ], 12);
  const footRingGeo = makeLatheProfile([
    [0, 0.012 * S], [0.026 * S, 0.012 * S], [0.029 * S, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.baseW * 0.5 - 0.056 * S);
      const fz = sz * (L.baseD * 0.5 - 0.052 * S);
      const foot = markNamedPart(makeMesh(`cleaner_foot_${tag}`, footGeo, matRubber));
      foot.position.set(fx, 0, fz);
      const ferrule = makeMesh(`cleaner_foot_ferrule_${tag}`, footRingGeo, matHardware);
      ferrule.position.set(fx, 0, fz);
      animGroup.add(foot, ferrule);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  const plinthMesh = markNamedPart(makeMesh(
    'cleaner_base_plinth',
    makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.024 * S, 2, L.smoothness),
    matTrim
  ));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const bodyMesh = markNamedPart(makeMesh(
    'cleaner_main_chassis',
    makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallBorder, L.bayDepth, 0.020 * S, { upAxis: '-z' }),
    matShell
  ));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);

  const collarMesh = markNamedPart(makeMesh(
    'cleaner_accent_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.010 * S, L.collarH, L.bodyD + 0.010 * S, 0.008 * S, 2, 2.5)),
    matHardware
  ));
  collarMesh.position.set(0, L.collarY, 0);
  animGroup.add(collarMesh);

  const topPlenum = markNamedPart(makeMesh(
    'cleaner_exhaust_plenum',
    makeRecessedPanel(L.topW, L.topH, L.topD, 0.030 * S, L.topH * 0.68, 0.016 * S, { upAxis: '+y' }),
    matShell
  ));
  topPlenum.position.set(0, L.topBotY + L.topH * 0.5, 0);
  animGroup.add(topPlenum);

  const plenumFloor = makeMesh(
    'cleaner_plenum_core',
    makeRoundedBox(L.topW - 0.068 * S, 0.014 * S, L.topD - 0.068 * S, 0.004 * S, 1, 2.5),
    matTrim
  );
  plenumFloor.position.set(0, L.topBotY + L.topH * 0.34, 0);
  animGroup.add(plenumFloor);

  const grilleY = L.bodyBotY + L.grilleH * 0.5 + 0.036 * S;
  const grilleBezel = markNamedPart(makeMesh(
    'cleaner_front_intake_bezel',
    makeRecessedPanel(L.grilleW, L.grilleH, L.grilleD, 0.018 * S, L.grilleD * 0.72, 0.008 * S, { upAxis: '+z' }),
    matTrim
  ));
  grilleBezel.position.set(0, grilleY, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(grilleBezel);

  const slatCount = 7;
  const slatW = L.grilleW - 0.044 * S;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  for (let i = 0; i < slatCount; i++) {
    const frac = (i + 0.5) / slatCount - 0.5;
    const slat = makeMesh(`cleaner_intake_slat_${i + 1}`, slatGeo, matShell);
    slat.position.set(0, grilleY + frac * (L.grilleH - 0.048 * S), L.bodyD * 0.5 + 0.012 * S);
    slat.rotation.x = 0.22;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const sideVentH = L.bodyH * 0.48;
  const sideVentZ = L.bodyD * 0.52;
  const sideVentD = 0.020 * S;
  const sideLouverGeo = makeRoundedBox(0.010 * S, sideVentH - 0.042 * S, 0.008 * S, 0.002 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideBezel = markNamedPart(makeMesh(
      `cleaner_side_intake_${tag}`,
      makeRecessedPanel(sideVentD, sideVentH, sideVentZ, 0.014 * S, sideVentD * 0.68, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
      matTrim
    ));
    sideBezel.position.set(sgn * (L.bodyW * 0.5 + 0.004 * S), grilleY, 0.010 * S);
    animGroup.add(sideBezel);

    for (let j = -1; j <= 1; j++) {
      const louver = makeMesh(`cleaner_side_louver_${tag}_${j + 2}`, sideLouverGeo, matHardware);
      louver.position.set(sgn * (L.bodyW * 0.5 + 0.009 * S), grilleY, 0.010 * S + j * (sideVentZ * 0.24));
      animGroup.add(louver);
    }
  }
  sideLouverGeo.dispose();

  const dispY = L.bodyBotY + L.bodyH - 0.088 * S;
  const displayBezel = markNamedPart(makeMesh(
    'cleaner_display_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(L.dispW + 0.022 * S, L.dispH + 0.020 * S, 0.024 * S, 0.008 * S, 2, 2.5)),
    matTrim
  ));
  displayBezel.position.set(0, dispY, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(displayBezel);

  mountSurfaceDecal('cleaner_aqi_oled_decal', displayBezel, matDisplayDecal, [L.dispW, L.dispH], {
    face: '+z', surfaceOffset: 0.0042 * S, parent: animGroup
  });

  const displayGlass = makeMesh(
    'cleaner_display_glass',
    makeRoundedBox(L.dispW + 0.004 * S, L.dispH + 0.004 * S, 0.004 * S, 0.002 * S, 1, 2.6),
    matGlass, false
  );
  displayGlass.position.set(0, dispY, L.bodyD * 0.5 + 0.023 * S);
  animGroup.add(displayGlass);

  const aqiLedBar = markNamedPart(makeMesh(
    'cleaner_aqi_led_strip',
    makeRoundedBox(L.dispW * 0.72, 0.009 * S, 0.010 * S, 0.004 * S, 1, 2.4),
    matGlow, false
  ));
  aqiLedBar.position.set(0, dispY + L.dispH * 0.5 + 0.018 * S, L.bodyD * 0.5 + 0.008 * S);
  animGroup.add(aqiLedBar);

  const rButton = 0.011 * S;
  const btnGeo = makeLatheProfile([[0, 0], [rButton, 0], [rButton, 0.008 * S], [0, 0.008 * S]], 12);
  for (const [bIdx, bx] of [[1, -0.048 * S], [2, 0], [3, 0.048 * S]]) {
    const btn = makeMesh(`cleaner_touch_btn_${bIdx}`, btnGeo, bIdx === 2 ? matGlow : matHardware, bIdx !== 2);
    btn.rotation.x = Math.PI * 0.5;
    btn.position.set(bx, dispY - L.dispH * 0.5 - 0.022 * S, L.bodyD * 0.5 + 0.002 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const fanPivot = markNamedPart(mountPivotAtLocal('fan_rotor_pivot', animGroup, [0, L.topBotY + L.topH * 0.48, 0], {
    role: 'fan_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 120, spinAxis: 'y' }
  }));

  const rFanHub = 0.028 * S;
  const fanHubGeo = makeLatheProfile([[0, -0.012 * S], [rFanHub, -0.012 * S], [rFanHub * 0.92, 0.016 * S], [0, 0.020 * S]], 12);
  const fanHub = makeMesh('cleaner_fan_hub', fanHubGeo, matHardware);
  fanPivot.add(fanHub);
  fanHubGeo.dispose();

  const bladeLen = Math.min(L.topW, L.topD) * 0.34;
  const bladeGeo = makeRoundedBox(bladeLen, 0.005 * S, 0.028 * S, 0.002 * S, 1, 2.4);
  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2;
    const blade = makeMesh(`cleaner_fan_blade_${b + 1}`, bladeGeo, matTrim);
    blade.position.set(Math.cos(ang) * (rFanHub + bladeLen * 0.42), 0.002 * S, Math.sin(ang) * (rFanHub + bladeLen * 0.42));
    blade.rotation.y = -ang;
    blade.rotation.x = 0.36;
    fanPivot.add(blade);
  }
  bladeGeo.dispose();

  const guardRingGeo1 = new THREE.TorusGeometry(Math.min(L.topW, L.topD) * 0.36, 0.0045 * S, 8, 20);
  const guardRing1 = makeMesh('cleaner_exhaust_ring_outer', guardRingGeo1, matHardware);
  guardRing1.rotation.x = Math.PI * 0.5;
  guardRing1.position.set(0, L.topY - 0.016 * S, 0);
  const guardRingGeo2 = new THREE.TorusGeometry(Math.min(L.topW, L.topD) * 0.20, 0.004 * S, 8, 16);
  const guardRing2 = makeMesh('cleaner_exhaust_ring_inner', guardRingGeo2, matHardware);
  guardRing2.rotation.x = Math.PI * 0.5;
  guardRing2.position.set(0, L.topY - 0.016 * S, 0);
  animGroup.add(guardRing1, guardRing2);
  guardRingGeo1.dispose();
  guardRingGeo2.dispose();

  const lidHingeZ = -L.topD * 0.30;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.topY - 0.004 * S, lidHingeZ], {
    role: 'exhaust_louver_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-60, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.92, 0, 0] });

  const lidPanel = markNamedPart(makeMesh(
    'cleaner_top_louver_lid',
    bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidLen, 0.006 * S, 2, 2.4)),
    matShell
  ));
  lidPanel.position.set(0, L.lidThick * 0.5, L.lidLen * 0.5 + 0.008 * S);
  lidOffset.add(lidPanel);

  const knuckleGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(`cleaner_lid_hinge_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matHardware);
    knuckle.position.set(sgn * (L.lidW * 0.34), 0.004 * S, 0.004 * S);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  const filterPivot = markNamedPart(mountPivotAtLocal('drawer_filter_pivot', animGroup, [0, L.bodyCenterY, -L.bodyD * 0.5 + 0.010 * S], {
    role: 'hepa_filter_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, -1],
    limitsMeters: { z: [-L.filterStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const filterOffset = makeOffsetGroup(filterPivot, 'drawer_filter_offset', { pos: [0, 0, -openAmount * L.filterStroke] });

  const filterDoor = markNamedPart(makeMesh(
    'drawer_filter_door',
    bakeConvexEdgeHighlight(makeRoundedBox(L.filterW, L.filterH, 0.018 * S, 0.008 * S, 2, 2.5)),
    matShell
  ));
  filterDoor.position.set(0, 0, -0.004 * S);
  filterOffset.add(filterDoor);

  const filterPull = makeMesh(
    'drawer_filter_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.6)),
    matHardware
  );
  filterPull.position.set(0, L.filterH * 0.34, -0.016 * S);
  filterOffset.add(filterPull);

  const filterFrame = markNamedPart(makeMesh(
    'drawer_filter_cartridge_frame',
    makeRoundedBox(L.filterW - 0.016 * S, L.filterH - 0.018 * S, L.filterD, 0.008 * S, 1, 2.5),
    matTrim
  ));
  filterFrame.position.set(0, 0, L.filterD * 0.5 + 0.004 * S);
  filterOffset.add(filterFrame);

  const pleatCount = 6;
  const pleatGeo = makeRoundedBox(L.filterW - 0.036 * S, 0.018 * S, L.filterD - 0.024 * S, 0.004 * S, 1, 2.4);
  for (let p = 0; p < pleatCount; p++) {
    const frac = (p + 0.5) / pleatCount - 0.5;
    const pleat = makeMesh(`drawer_filter_pleat_${p + 1}`, pleatGeo, matFilter);
    pleat.position.set(0, frac * (L.filterH - 0.052 * S), L.filterD * 0.5 + 0.004 * S);
    filterOffset.add(pleat);
  }
  pleatGeo.dispose();

  const sensorVent = makeMesh(
    'cleaner_rear_pm_sensor',
    makeRecessedPanel(0.054 * S, 0.044 * S, 0.012 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' }),
    matTrim
  );
  sensorVent.position.set(0, -L.filterH * 0.24, -0.014 * S);
  filterOffset.add(sensorVent);

  const powerPort = markNamedPart(makeMesh(
    'cleaner_rear_power_port',
    makeRecessedPanel(0.056 * S, 0.034 * S, 0.016 * S, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }),
    matRubber
  ));
  powerPort.position.set(0, L.footH + L.plinthH * 0.5, -L.baseD * 0.5 - 0.002 * S);
  const specPlate = makeMesh(
    'cleaner_rear_spec_plate',
    makeRoundedBox(0.092 * S, 0.026 * S, 0.006 * S, 0.002 * S, 1, 2.6),
    matHardware
  );
  specPlate.position.set(-L.baseW * 0.24, L.footH + L.plinthH * 0.5, -L.baseD * 0.5 - 0.002 * S);
  animGroup.add(powerPort, specPlate);

  if (hasCarryHandle) {
    const bossY = L.topBotY + L.topH * 0.55;
    const bossX = L.topW * 0.5 + 0.012 * S;
    const bossGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.022 * S, 0.018 * S], [0, 0.020 * S]], 12);
    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const boss = markNamedPart(makeMesh(`cleaner_handle_boss_${tag}`, bossGeo, matHardware));
      boss.rotation.z = -sgn * Math.PI * 0.5;
      boss.position.set(sgn * (L.topW * 0.5 - 0.002 * S), bossY, 0.036 * S);
      const rivet = makeMesh(`cleaner_handle_rivet_${tag}`, rivetGeo, matTrim);
      rivet.position.set(sgn * (bossX + 0.008 * S), bossY, 0.036 * S);
      animGroup.add(boss, rivet);
    }
    bossGeo.dispose();
    rivetGeo.dispose();

    const archTopY = L.topY + 0.175 * S;
    const handlePts = [
      [-bossX, bossY, 0.036 * S],
      [-bossX - 0.012 * S, L.topY + 0.08 * S, 0.036 * S],
      [-L.topW * 0.34, archTopY, 0.036 * S],
      [0, archTopY + 0.012 * S, 0.036 * S],
      [L.topW * 0.34, archTopY, 0.036 * S],
      [bossX + 0.012 * S, L.topY + 0.08 * S, 0.036 * S],
      [bossX, bossY, 0.036 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 20, 8, {
      profile: 'strap', aspect: 1.5, normalHint: [0, 0, 1]
    });
    const handleMesh = markNamedPart(makeMesh('cleaner_carry_handle', handleGeo, matStrap));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }

  addSocket('top_stack', lidOffset, [0, L.lidThick, L.lidLen * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', filterOffset, [0, 0, L.filterD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('vfx_exhaust', animGroup, [0, L.topY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_air_cleaner_body',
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