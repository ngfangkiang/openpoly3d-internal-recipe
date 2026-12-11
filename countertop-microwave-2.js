// Asset: countertop_microwave | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'countertop_microwave',
  name: 'Countertop Microwave Oven',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_container', 'kitchen_appliance', 'customizable_colorway'],
  sceneTags: ['microwave', 'kitchen', 'appliance', 'retro_tech', 'prop', 'countertop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the glass turntable inside the microwave cavity for bowls, mugs, or plates',
    top_stack: 'Flat top casing deck for stacking spice jars, cookbooks, or small kitchen props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_retro',
      options: ['cream_retro', 'brushed_steel', 'mint_pastel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.44,
      max: 0.64,
      step: 0.04
    },
    hasFoodBowl: {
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
      label: 'Cream Retro Microwave',
      values: { colorway: 'cream_retro', accentColor: '', bodyWidth: 0.54, hasFoodBowl: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Dorm Unit',
      values: { colorway: 'mint_pastel', accentColor: '', bodyWidth: 0.44, hasFoodBowl: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Steel Family Oven',
      values: { colorway: 'brushed_steel', accentColor: '', bodyWidth: 0.64, hasFoodBowl: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Midnight Reheat Mode',
      values: { colorway: 'brushed_steel', accentColor: '#00E5FF', bodyWidth: 0.56, hasFoodBowl: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Empty Retro Unit',
      values: { colorway: 'cream_retro', accentColor: '#FF9E2C', bodyWidth: 0.50, hasFoodBowl: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_pop_toaster',
    'electric_kettle_pro',
    'espresso_coffee_maker',
    'countertop_blender'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_retro', 'brushed_steel', 'mint_pastel'], 'cream_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.44, 0.64, 0.54);
  const hasFoodBowl = options.hasFoodBowl !== undefined ? Boolean(options.hasFoodBowl) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasFoodBowl, openAmount, nightMode, scale: scaleVal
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
    cream_retro:   { body: '#F2E7D3', bezel: '#2C313A', chrome: '#CFD7E0', cavity: '#ECE8E0', bowl: '#C94C3B', led: '#00E5FF', lamp: '#FF9E2C', bodyRough: 0.40, bodyMetal: 0.06, bodyHdrMetal: 0.12 },
    brushed_steel: { body: '#B5C0CC', bezel: '#232830', chrome: '#D9E2EC', cavity: '#E2E6EB', bowl: '#2F6FD6', led: '#00E5FF', lamp: '#FFB347', bodyRough: 0.28, bodyMetal: 0.54, bodyHdrMetal: 0.88 },
    mint_pastel:   { body: '#9ED4C4', bezel: '#2A3338', chrome: '#D5DEE6', cavity: '#F0EFEA', bowl: '#E68A3E', led: '#3FB950', lamp: '#FF9E2C', bodyRough: 0.42, bodyMetal: 0.05, bodyHdrMetal: 0.10 }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_retro;
  const ledHex = resolveHex(accentColor, pal.led);
  const lampHex = pal.lamp;

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const bodyW = bodyWidth * S;
  const bodyH = 0.32 * S;
  const bodyD = 0.38 * S;
  const footH = 0.024 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const frontZ = bodyD * 0.5;
  const backZ = -bodyD * 0.5;
  const shellT = 0.020 * S;

  const cavityOuterW = bodyW * 0.72;
  const ctrlW = bodyW - cavityOuterW;
  const cavityCenterX = -bodyW * 0.5 + cavityOuterW * 0.5 + 0.008 * S;
  const ctrlCenterX = bodyW * 0.5 - ctrlW * 0.5 - 0.006 * S;

  const cavityBoxW = cavityOuterW - 0.018 * S;
  const cavityBoxH = bodyH - 0.032 * S;
  const cavityBoxD = bodyD - 0.032 * S;
  const cavityWallT = 0.022 * S;
  const cavityDepth = cavityBoxD - 0.028 * S;
  const cavityFloorY = bodyCenterY - cavityBoxH * 0.5 + cavityWallT;
  const cavityCeilY = bodyCenterY + cavityBoxH * 0.5 - cavityWallT;

  const doorW = cavityOuterW - 0.010 * S;
  const doorH = bodyH - 0.026 * S;
  const doorD = 0.030 * S;
  const doorHingeX = -bodyW * 0.5 + 0.012 * S;
  const doorFrameBar = 0.036 * S;
  const winW = doorW - doorFrameBar * 2;
  const winH = doorH - doorFrameBar * 2;

  const rFoot = 0.024 * S;
  const rTurntable = Math.min(cavityBoxW - cavityWallT * 2, cavityDepth) * 0.41;
  const rBowl = rTurntable * 0.56;
  const rDial = Math.min(ctrlW * 0.28, 0.032 * S);
  const rVent = 0.058 * S;

  const L = strictLayout({
    S, smooth, bodyW, bodyH, bodyD, footH, bodyCenterY, frontZ, backZ, shellT,
    cavityOuterW, ctrlW, cavityCenterX, ctrlCenterX,
    cavityBoxW, cavityBoxH, cavityBoxD, cavityWallT, cavityDepth, cavityFloorY, cavityCeilY,
    doorW, doorH, doorD, doorHingeX, doorFrameBar, winW, winH,
    rFoot, rTurntable, rBowl, rDial, rVent
  });

  const matBody = makeMat('mat_microwave_body', 'primary_surface', {
    color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal, hdrMetalness: pal.bodyHdrMetal,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.18
  });
  const matCavity = makeMat('mat_microwave_cavity', 'secondary_trim', {
    color: pal.cavity, roughness: 0.46, metalness: 0.04
  });
  const matBezel = makeMat('mat_microwave_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.25
  });
  const matChrome = makeMat('mat_microwave_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matKnurl = makeMat('mat_microwave_knurl', 'metal_hardware', {
    color: '#A8B3C0', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.35
  });
  const matGlass = makeMat('mat_microwave_glass', 'glass_clear', {
    color: '#2B3A4A', roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matTurntableGlass = makeMat('mat_turntable_glass', 'glass_clear', {
    color: '#B8DCEB', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.48, depthWrite: false
  });
  const matLamp = makeMat('mat_microwave_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.16, metalness: 0.08,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.50 : 0.12,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.12,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.50
  });
  const matLedDot = makeMat('mat_microwave_led_dot', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBowl = makeMat('mat_bowl_ceramic', 'secondary_trim', {
    color: pal.bowl, roughness: 0.36, metalness: 0.04
  });
  const matBroth = makeMat('mat_bowl_broth', 'organic_skin', {
    color: '#E5A93C', roughness: 0.18, metalness: 0.04
  });
  const matGarnish = makeMat('mat_bowl_garnish', 'cloth_accent', {
    color: '#4DA656', roughness: 0.62, metalness: 0.02
  });

  const matDisplayDecal = makeCanvasDecal('mat_microwave_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#243447';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('01:30', w * 0.5, h * 0.44, w - 28);
    ctx2d.fillStyle = '#9FB7CC';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('HIGH  900W  AUTO', w * 0.5, h * 0.80, w - 28);
  }, {
    width: 256, height: 128, roughness: 0.16, metalness: 0.10, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matRatingDecal = makeCanvasDecal('mat_microwave_rating_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D8DEE6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A323D';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL MW-900R', 16, 34, w - 32);
    ctx2d.font = '15px monospace';
    ctx2d.fillText('230V ~ 50Hz   900W', 16, 66, w - 32);
    ctx2d.fillText('FREQ: 2450 MHz', 16, 92, w - 32);
    ctx2d.fillStyle = '#B83B2E';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('DO NOT REMOVE COVER', 16, 114, w - 32);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.15, transparent: false });

  const matBrandDecal = makeCanvasDecal('mat_microwave_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(4, 8, w - 8, h - 16);
    ctx2d.strokeStyle = '#CFD7E0';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 10, w - 12, h - 20);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VOLTA', w * 0.5, h * 0.5, w - 24);
  }, { width: 160, height: 48, roughness: 0.28, metalness: 0.45 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_retro;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_microwave_body) {
      matByName.mat_microwave_body.color.set(p.body);
      setBasePbr(matByName.mat_microwave_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
    }
    if (matByName.mat_microwave_bezel) matByName.mat_microwave_bezel.color.set(p.bezel);
    if (matByName.mat_microwave_chrome) matByName.mat_microwave_chrome.color.set(p.chrome);
    if (matByName.mat_microwave_cavity) matByName.mat_microwave_cavity.color.set(p.cavity);
    if (matByName.mat_bowl_ceramic) matByName.mat_bowl_ceramic.color.set(p.bowl);
    if (matByName.mat_microwave_lamp) {
      matByName.mat_microwave_lamp.color.set(p.lamp);
      setDayEmissive(matByName.mat_microwave_lamp, p.lamp, 0.12);
      setNightEmissive(matByName.mat_microwave_lamp, p.lamp, 1.50);
    }
    if (matByName.mat_microwave_led_dot) {
      matByName.mat_microwave_led_dot.color.set(lHex);
      setDayEmissive(matByName.mat_microwave_led_dot, lHex, 0.25);
      setNightEmissive(matByName.mat_microwave_led_dot, lHex, 1.45);
    }
    if (matByName.mat_microwave_display_decal) {
      setDayEmissive(matByName.mat_microwave_display_decal, lHex, 0.28);
      setNightEmissive(matByName.mat_microwave_display_decal, lHex, 1.15);
    }
  });

  // 1. Rubber Feet
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.86, L.footH],
    [0, L.footH]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`microwave_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBezel);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.055 * S), 0, sz * (L.bodyD * 0.5 - 0.055 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Outer Casing Shell (Non-coplanar top, bottom, sides, rear)
  const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.shellT, L.bodyD, 0.009 * S, 2, L.smooth));
  const topDeck = markNamedPart(makeMesh('microwave_top_deck', topDeckGeo, matBody));
  topDeck.position.set(0, L.footH + L.bodyH - L.shellT * 0.5, 0);
  animGroup.add(topDeck);
  topDeckGeo.dispose();

  const botPanGeo = makeRoundedBox(L.bodyW - 0.008 * S, L.shellT, L.bodyD - 0.008 * S, 0.008 * S, 2, L.smooth);
  const botPan = markNamedPart(makeMesh('microwave_bottom_pan', botPanGeo, matBody));
  botPan.position.set(0, L.footH + L.shellT * 0.5, 0);
  animGroup.add(botPan);
  botPanGeo.dispose();

  const sidePanelH = L.bodyH - L.shellT * 1.4;
  const sidePanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shellT, sidePanelH, L.bodyD - 0.014 * S, 0.007 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const side = markNamedPart(makeMesh(`microwave_side_${sx > 0 ? 'r' : 'l'}`, sidePanelGeo, matBody));
    side.position.set(sx * (L.bodyW * 0.5 - L.shellT * 0.5), L.bodyCenterY, -0.002 * S);
    animGroup.add(side);
  }
  sidePanelGeo.dispose();

  const rearPanelGeo = makeRoundedBox(L.bodyW - L.shellT * 1.6, L.bodyH - L.shellT * 1.6, L.shellT, 0.006 * S, 2, L.smooth);
  const rearPanel = markNamedPart(makeMesh('microwave_rear_panel', rearPanelGeo, matBody));
  rearPanel.position.set(0, L.bodyCenterY, L.backZ + L.shellT * 0.5);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  // Top-down & left-side cooling vent louvers
  const topVentRecessGeo = makeRecessedPanel(L.bodyW * 0.44, 0.014 * S, 0.095 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' });
  const topVentRecess = makeMesh('microwave_top_vent_bay', topVentRecessGeo, matBezel);
  topVentRecess.position.set(-0.04 * S, L.footH + L.bodyH - 0.003 * S, -L.bodyD * 0.22);
  animGroup.add(topVentRecess);
  topVentRecessGeo.dispose();

  const topSlatGeo = makeRoundedBox(L.bodyW * 0.39, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`microwave_top_slat_${i + 1}`, topSlatGeo, matBody);
    slat.position.set(-0.04 * S, L.footH + L.bodyH + 0.002 * S, -L.bodyD * 0.22 + (i - 1.5) * 0.017 * S);
    animGroup.add(slat);
  }
  topSlatGeo.dispose();

  const sideVentSlatGeo = makeRoundedBox(0.008 * S, 0.007 * S, 0.14 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 5; i++) {
    const sv = makeMesh(`microwave_side_vent_${i + 1}`, sideVentSlatGeo, matBezel);
    sv.position.set(-L.bodyW * 0.5 - 0.001 * S, L.bodyCenterY + (i - 2) * 0.022 * S, -0.02 * S);
    animGroup.add(sv);
  }
  sideVentSlatGeo.dispose();

  // 3. True Hollow Interior Cavity
  const cavityGeo = makeRecessedPanel(
    L.cavityBoxW, L.cavityBoxH, L.cavityBoxD,
    L.cavityWallT, L.cavityDepth, 0.008 * S, { upAxis: '+z' }
  );
  const cavityMesh = markNamedPart(makeMesh('microwave_cavity', cavityGeo, matCavity));
  cavityMesh.position.set(L.cavityCenterX, L.bodyCenterY, 0.004 * S);
  animGroup.add(cavityMesh);
  cavityGeo.dispose();

  // Interior ceiling lamp diffuser
  const lampHousingGeo = makeRoundedBox(0.072 * S, 0.012 * S, 0.046 * S, 0.004 * S, 1, 2.4);
  const lampMesh = markNamedPart(makeMesh('microwave_cavity_lamp', lampHousingGeo, matLamp, false));
  lampMesh.position.set(L.cavityCenterX + L.cavityBoxW * 0.16, L.cavityCeilY - 0.004 * S, 0.02 * S);
  animGroup.add(lampMesh);
  lampHousingGeo.dispose();

  // Interior waveguide mica cover on inner right cavity wall
  const micaGeo = makeRoundedBox(0.006 * S, 0.078 * S, 0.064 * S, 0.002 * S, 1, 2.6);
  const micaPlate = makeMesh('microwave_waveguide_cover', micaGeo, matChrome);
  micaPlate.position.set(L.cavityCenterX + L.cavityBoxW * 0.5 - L.cavityWallT - 0.002 * S, L.bodyCenterY + 0.01 * S, 0.01 * S);
  animGroup.add(micaPlate);
  micaGeo.dispose();

  // 4. Spinning Glass Turntable & Optional Food Bowl
  const turntablePivot = markNamedPart(mountPivotAtLocal(
    'turntable_pivot', animGroup, [L.cavityCenterX, L.cavityFloorY + 0.004 * S, 0.015 * S],
    {
      role: 'turntable_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 6, spinAxis: 'y' }
    }
  ));

  const rollerRingGeo = new THREE.TorusGeometry(L.rTurntable * 0.62, 0.005 * S, 8, 20);
  const rollerRing = makeMesh('turntable_roller_ring', rollerRingGeo, matBezel);
  rollerRing.rotation.x = Math.PI / 2;
  rollerRing.position.set(0, 0.004 * S, 0);
  turntablePivot.add(rollerRing);
  rollerRingGeo.dispose();

  const platterGeo = makeLatheProfile([
    [0, 0.005 * S],
    [L.rTurntable * 0.86, 0.005 * S],
    [L.rTurntable, 0.015 * S],
    [L.rTurntable * 0.96, 0.018 * S],
    [L.rTurntable * 0.82, 0.011 * S],
    [0, 0.011 * S]
  ], 24);
  const platterMesh = markNamedPart(makeMesh('turntable_platter', platterGeo, matTurntableGlass, false));
  turntablePivot.add(platterMesh);
  platterGeo.dispose();

  if (hasFoodBowl) {
    const bowlH = 0.072 * S;
    const bowlGeo = makeLatheProfile([
      [0, 0.010 * S],
      [L.rBowl * 0.56, 0.010 * S],
      [L.rBowl * 0.62, 0.020 * S],
      [L.rBowl * 0.94, 0.048 * S],
      [L.rBowl, bowlH + 0.010 * S],
      [L.rBowl * 0.88, bowlH + 0.010 * S],
      [L.rBowl * 0.80, 0.036 * S],
      [L.rBowl * 0.45, 0.020 * S],
      [0, 0.020 * S]
    ], 20);
    const bowlMesh = markNamedPart(makeMesh('interior_soup_bowl', bowlGeo, matBowl));
    turntablePivot.add(bowlMesh);
    bowlGeo.dispose();

    const brothGeo = makeLatheProfile([
      [0, 0.056 * S],
      [L.rBowl * 0.84, 0.056 * S],
      [L.rBowl * 0.84, 0.062 * S],
      [0, 0.062 * S]
    ], 18);
    const brothMesh = makeMesh('interior_bowl_broth', brothGeo, matBroth);
    turntablePivot.add(brothMesh);
    brothGeo.dispose();

    const garnishGeo = new THREE.TorusGeometry(0.011 * S, 0.0035 * S, 6, 12);
    for (const [gi, gx, gz] of [[1, -0.018, 0.012], [2, 0.020, -0.010], [3, 0.002, 0.022]]) {
      const garn = makeMesh(`interior_bowl_garnish_${gi}`, garnishGeo, matGarnish, false);
      garn.rotation.x = Math.PI / 2;
      garn.position.set(gx * S, 0.063 * S, gz * S);
      turntablePivot.add(garn);
    }
    garnishGeo.dispose();
  }

  // 5. Right-Side Control Panel Housing, LED Screen, Keypad & Rotary Dial
  const ctrlHousingGeo = makeRoundedBox(L.ctrlW - 0.016 * S, L.bodyH - 0.030 * S, L.bodyD - 0.030 * S, 0.007 * S, 2, L.smooth);
  const ctrlHousing = markNamedPart(makeMesh('microwave_control_housing', ctrlHousingGeo, matBezel));
  ctrlHousing.position.set(L.ctrlCenterX, L.bodyCenterY, 0.003 * S);
  animGroup.add(ctrlHousing);
  ctrlHousingGeo.dispose();

  const faceplateW = L.ctrlW - 0.018 * S;
  const faceplateH = L.bodyH - 0.032 * S;
  const faceplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(faceplateW, faceplateH, 0.016 * S, 0.006 * S, 2, L.smooth));
  const faceplateMesh = markNamedPart(makeMesh('control_faceplate', faceplateGeo, matBezel));
  faceplateMesh.position.set(L.ctrlCenterX, L.bodyCenterY, L.frontZ - 0.004 * S);
  animGroup.add(faceplateMesh);
  faceplateGeo.dispose();

  // Recessed LED Clock Screen
  const screenW = faceplateW * 0.78;
  const screenH = 0.056 * S;
  const screenY = L.bodyCenterY + faceplateH * 0.31;
  const screenBezelGeo = makeRecessedPanel(screenW, screenH, 0.014 * S, 0.006 * S, 0.007 * S, 0.002 * S, { upAxis: '+z' });
  const screenBezel = makeMesh('control_display_bezel', screenBezelGeo, matChrome);
  screenBezel.position.set(L.ctrlCenterX, screenY, L.frontZ + 0.004 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  mountSurfaceDecal('control_display_screen', screenBezel, matDisplayDecal, [screenW - 0.014 * S, screenH - 0.014 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.006 * S,
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  // Status LED dot beside screen
  const ledDotGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const ledDot = makeMesh('control_status_led', ledDotGeo, matLedDot, false);
  ledDot.position.set(L.ctrlCenterX + screenW * 0.42, screenY - screenH * 0.5 - 0.013 * S, L.frontZ + 0.006 * S);
  animGroup.add(ledDot);
  ledDotGeo.dispose();

  // 3x2 Tactile Preset Keypad Buttons
  const btnW = faceplateW * 0.23;
  const btnH = 0.017 * S;
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(btnW, btnH, 0.010 * S, 0.003 * S, 1, 2.4));
  const keypadCenterY = L.bodyCenterY + 0.014 * S;
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const btn = makeMesh(`control_btn_${row}_${col}`, btnGeo, matChrome);
      btn.position.set(
        L.ctrlCenterX + (col - 1) * (btnW + 0.006 * S),
        keypadCenterY + (0.5 - row) * (btnH + 0.008 * S),
        L.frontZ + 0.006 * S
      );
      animGroup.add(btn);
    }
  }
  btnGeo.dispose();

  // Rotary Time/Power Dial on Zeroed Pivot
  const dialY = L.bodyCenterY - faceplateH * 0.19;
  const dialPivot = markNamedPart(mountPivotAtLocal(
    'dial_pivot', animGroup, [L.ctrlCenterX, dialY, L.frontZ + 0.004 * S],
    { role: 'timer_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] } }
  ));

  const dialCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 1.14, 0],
    [L.rDial * 1.14, 0.006 * S],
    [L.rDial * 0.96, 0.009 * S],
    [0, 0.009 * S]
  ], 18);
  const dialCollar = makeMesh('control_dial_collar', dialCollarGeo, matChrome);
  dialCollar.rotation.x = Math.PI / 2;
  dialPivot.add(dialCollar);
  dialCollarGeo.dispose();

  const dialKnobGeo = makeLatheProfile([
    [0, 0.005 * S],
    [L.rDial, 0.005 * S],
    [L.rDial, 0.025 * S],
    [L.rDial * 0.88, 0.029 * S],
    [0, 0.029 * S]
  ], 18);
  const dialKnob = markNamedPart(makeMesh('control_dial_knob', dialKnobGeo, matKnurl));
  dialKnob.rotation.x = Math.PI / 2;
  dialPivot.add(dialKnob);
  dialKnobGeo.dispose();

  const dialMarkerGeo = makeRoundedBox(0.005 * S, L.rDial * 0.65, 0.005 * S, 0.0015 * S, 1, 2.5);
  const dialMarker = makeMesh('control_dial_marker', dialMarkerGeo, matBezel);
  dialMarker.position.set(0, L.rDial * 0.42, 0.029 * S);
  dialPivot.add(dialMarker);
  dialMarkerGeo.dispose();

  // Lower Door-Release / Quick-Start Button
  const releaseBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(faceplateW * 0.72, 0.030 * S, 0.014 * S, 0.006 * S, 1, 2.4));
  const releaseBtn = markNamedPart(makeMesh('control_release_button', releaseBtnGeo, matChrome));
  releaseBtn.position.set(L.ctrlCenterX, L.bodyCenterY - faceplateH * 0.39, L.frontZ + 0.006 * S);
  animGroup.add(releaseBtn);
  releaseBtnGeo.dispose();

  // 6. Articulated Hinged Door (Left -X Hinge, swings outward toward +Z via negative Y rotation)
  const doorPivot = markNamedPart(mountPivotAtLocal(
    'door_l_pivot', animGroup, [L.doorHingeX, L.bodyCenterY, L.frontZ + 0.003 * S],
    {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-110, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  // Visible Hinge Knuckles bridging left casing into door
  const knuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.026 * S, 10);
  for (const sy of [-1, 1]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${sy > 0 ? 'top' : 'bot'}`, knuckleGeo, matChrome);
    knuckle.position.set(L.doorHingeX, L.bodyCenterY + sy * (L.doorH * 0.36), L.frontZ - 0.003 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 4-Bar Open-Window Door Frame (zero Z-fighting with window glass)
  const barTopBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorFrameBar, L.doorD, 0.007 * S, 2, L.smooth));
  const barTop = markNamedPart(makeMesh('door_frame_top', barTopBotGeo, matBody));
  barTop.position.set(L.doorW * 0.5, L.doorH * 0.5 - L.doorFrameBar * 0.5, L.doorD * 0.5);
  doorOffset.add(barTop);

  const barBot = markNamedPart(makeMesh('door_frame_bot', barTopBotGeo, matBody));
  barBot.position.set(L.doorW * 0.5, -L.doorH * 0.5 + L.doorFrameBar * 0.5, L.doorD * 0.5);
  doorOffset.add(barBot);
  barTopBotGeo.dispose();

  const sideStileH = L.winH + 0.006 * S;
  const barSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorFrameBar, sideStileH, L.doorD - 0.004 * S, 0.006 * S, 2, L.smooth));
  const barLeft = makeMesh('door_frame_left', barSideGeo, matBody);
  barLeft.position.set(L.doorFrameBar * 0.5, 0, L.doorD * 0.5);
  doorOffset.add(barLeft);

  const barRight = makeMesh('door_frame_right', barSideGeo, matBody);
  barRight.position.set(L.doorW - L.doorFrameBar * 0.5, 0, L.doorD * 0.5);
  doorOffset.add(barRight);
  barSideGeo.dispose();

  // Inner dark window trim ring (stepped cleanly in Z)
  const trimTopBotGeo = makeRoundedBox(L.winW + 0.012 * S, 0.010 * S, L.doorD - 0.010 * S, 0.003 * S, 1, 2.5);
  for (const sy of [-1, 1]) {
    const tr = makeMesh(`door_win_trim_${sy > 0 ? 'top' : 'bot'}`, trimTopBotGeo, matBezel);
    tr.position.set(L.doorW * 0.5, sy * (L.winH * 0.5 - 0.003 * S), L.doorD * 0.5);
    doorOffset.add(tr);
  }
  trimTopBotGeo.dispose();

  // Tinted Viewing Glass Pane
  const glassGeo = makeRoundedBox(L.winW + 0.004 * S, L.winH + 0.004 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  const glassMesh = markNamedPart(makeMesh('door_window_glass', glassGeo, matGlass, false));
  glassMesh.position.set(L.doorW * 0.5, 0, L.doorD * 0.52);
  doorOffset.add(glassMesh);
  glassGeo.dispose();

  // Brand Badge Decal on top door bar
  mountSurfaceDecal('door_brand_badge', barTop, matBrandDecal, [0.088 * S, 0.022 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // Chunky Retro-Modern Chrome Pull Handle
  const handleX = L.doorW - L.doorFrameBar * 0.5;
  const handleHalfH = L.doorH * 0.30;
  const handlePts = [
    [handleX, handleHalfH, L.doorD - 0.006 * S],
    [handleX, handleHalfH, L.doorD + 0.036 * S],
    [handleX, handleHalfH * 0.65, L.doorD + 0.044 * S],
    [handleX, -handleHalfH * 0.65, L.doorD + 0.044 * S],
    [handleX, -handleHalfH, L.doorD + 0.036 * S],
    [handleX, -handleHalfH, L.doorD - 0.006 * S]
  ];
  const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, 0.010 * S, 20, 10, {
    profile: 'round', capEnds: true
  }));
  const handleMesh = markNamedPart(makeMesh('door_pull_handle', handleGeo, matChrome));
  doorOffset.add(handleMesh);
  handleGeo.dispose();

  // Inner Door Safety Latch Hooks (visible when open)
  const latchGeo = makeRoundedBox(0.012 * S, 0.016 * S, 0.018 * S, 0.003 * S, 1, 2.5);
  for (const sy of [-1, 1]) {
    const latch = makeMesh(`door_safety_latch_${sy > 0 ? 'top' : 'bot'}`, latchGeo, matBezel);
    latch.position.set(L.doorW - 0.016 * S, sy * (L.doorH * 0.24), -0.006 * S);
    doorOffset.add(latch);
  }
  latchGeo.dispose();

  // 7. Back-3/4 Polish (Exhaust Fan Grille, Transformer Housing, Bumpers, Power Cord & Rating Plate)
  const rearBumpGeo = makeRoundedBox(L.bodyW * 0.34, L.bodyH * 0.56, 0.028 * S, 0.007 * S, 2, L.smooth);
  const rearBump = markNamedPart(makeMesh('rear_transformer_housing', rearBumpGeo, matBody));
  rearBump.position.set(L.bodyW * 0.22, L.bodyCenterY - 0.01 * S, L.backZ - 0.010 * S);
  animGroup.add(rearBump);
  rearBumpGeo.dispose();

  const ventRimGeo = new THREE.TorusGeometry(L.rVent, 0.006 * S, 8, 20);
  const ventRim = makeMesh('rear_exhaust_rim', ventRimGeo, matBezel);
  ventRim.position.set(-L.bodyW * 0.20, L.bodyCenterY + 0.01 * S, L.backZ - 0.003 * S);
  animGroup.add(ventRim);
  ventRimGeo.dispose();

  const ventInnerGeo = new THREE.TorusGeometry(L.rVent * 0.55, 0.004 * S, 6, 16);
  const ventInner = makeMesh('rear_exhaust_inner', ventInnerGeo, matBezel);
  ventInner.position.set(-L.bodyW * 0.20, L.bodyCenterY + 0.01 * S, L.backZ - 0.003 * S);
  animGroup.add(ventInner);
  ventInnerGeo.dispose();

  const rearBumperGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.020 * S, 0.006 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`rear_wall_bumper_${sx > 0 ? 'r' : 'l'}`, rearBumperGeo, matBezel);
    bumper.position.set(sx * (L.bodyW * 0.40), L.footH + L.bodyH * 0.80, L.backZ - 0.006 * S);
    animGroup.add(bumper);
  }
  rearBumperGeo.dispose();

  const cordPts = [
    [L.bodyW * 0.32, L.footH + 0.055 * S, L.backZ + 0.005 * S],
    [L.bodyW * 0.32, L.footH + 0.050 * S, L.backZ - 0.042 * S],
    [L.bodyW * 0.27, L.footH + 0.022 * S, L.backZ - 0.058 * S],
    [L.bodyW * 0.22, L.footH + 0.012 * S, L.backZ - 0.036 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.006 * S, 14, 8, { profile: 'round', capEnds: true });
  const cordMesh = makeMesh('rear_power_cord', cordGeo, matBezel);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  mountSurfaceDecal('rear_rating_plate', rearBump, matRatingDecal, [L.bodyW * 0.26, 0.072 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', turntablePivot, [0, 0.014 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.footH + L.bodyH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_microwave_body',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.bodyCenterY, 0],
    halfExtents: [L.bodyW * 0.5, L.bodyH * 0.5, L.bodyD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_microwave_door',
    type: 'box',
    parentNode: doorOffset,
    center: [L.doorW * 0.5, 0, L.doorD * 0.5],
    halfExtents: [L.doorW * 0.5, L.doorH * 0.5, L.doorD * 0.5],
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