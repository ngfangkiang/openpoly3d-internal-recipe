// Asset: stylized_wave_oven | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Countertop wave oven with true recessed cavity, hinged windowed door, rotary turntable, LED panel & rear exhaust.

export const meta = {
  id: 'stylized_wave_oven',
  name: 'Stylized Wave Oven',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'cooking_appliance', 'customizable_colorway'],
  sceneTags: ['kitchen', 'microwave', 'wave_oven', 'appliance', 'retro_tech', 'prop', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the rotating glass turntable inside the wave oven cavity for bowls, mugs, or food dishes',
    top_stack: 'Top center of the wave oven casing for stacking cookbooks, spice jars, or small kitchen props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_retro',
      options: ['mint_retro', 'cream_classic', 'obsidian_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ovenWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.68,
      step: 0.02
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mint Retro Wave Oven',
      values: { colorway: 'mint_retro', accentColor: '', ovenWidth: 0.56, hasFoodBowl: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dorm Wave Oven',
      values: { colorway: 'cream_classic', accentColor: '', ovenWidth: 0.46, hasFoodBowl: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Chef Wide Wave Oven',
      values: { colorway: 'obsidian_pro', accentColor: '', ovenWidth: 0.68, hasFoodBowl: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Reheat Mode',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', ovenWidth: 0.58, hasFoodBowl: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Retro Oven',
      values: { colorway: 'cream_classic', accentColor: '#FF9E2C', ovenWidth: 0.64, hasFoodBowl: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_pop_up_toaster',
    'vintage_drip_coffee_maker',
    'ceramic_ramen_bowl',
    'kitchen_counter_timer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_retro', 'cream_classic', 'obsidian_pro'], 'mint_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ovenWidth = clamp(options.ovenWidth, 0.46, 0.68, 0.56);
  const hasFoodBowl = options.hasFoodBowl !== undefined ? Boolean(options.hasFoodBowl) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, ovenWidth, hasFoodBowl, openAmount, nightMode, scale: scaleVal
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
    mint_retro:    { body: '#7EC8B8', trim: '#39424B', chrome: '#D4DCE4', cavity: '#EDF1F4', bowl: '#D96B43', glow: '#FF9E2C', led: '#00E5FF' },
    cream_classic: { body: '#F2E8D5', trim: '#56473C', chrome: '#D4A24C', cavity: '#F6F2EA', bowl: '#3B78A8', glow: '#FF9E2C', led: '#FFB347' },
    obsidian_pro:  { body: '#2F3540', trim: '#1F242C', chrome: '#B8C4D0', cavity: '#D8DFE6', bowl: '#C93B4B', glow: '#FFAE42', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_retro;
  const glowHex = resolveHex(accentColor, pal.glow);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = ovenWidth * S;
  const bodyH = 0.34 * S;
  const bodyD = 0.40 * S;
  const footH = 0.024 * S;
  const ctrlW = Math.max(0.118 * S, bodyW * 0.24);
  const cavityW = bodyW - ctrlW;
  const splitX = -bodyW * 0.5 + cavityW;
  const cavityCenterX = -bodyW * 0.5 + cavityW * 0.5;
  const ctrlCenterX = splitX + ctrlW * 0.5;
  const bodyCenterY = footH + bodyH * 0.5;
  const wallT = 0.026 * S;
  const cavityDepth = bodyD - 0.056 * S;
  const cavityFloorY = footH + wallT;
  const cavityCenterZ = bodyD * 0.5 - cavityDepth * 0.5;
  const doorW = cavityW - 0.012 * S;
  const doorH = bodyH - 0.016 * S;
  const doorThick = 0.026 * S;
  const doorHingeX = -bodyW * 0.5 + 0.008 * S;
  const doorHingeZ = bodyD * 0.5 + 0.006 * S;
  const rTurntable = Math.min((cavityW - wallT * 2.4) * 0.44, (cavityDepth - 0.03 * S) * 0.44);
  const rDial = Math.min(ctrlW * 0.27, 0.030 * S);
  const rFoot = 0.024 * S;
  const rFan = 0.068 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, ctrlW, cavityW, splitX,
    cavityCenterX, ctrlCenterX, bodyCenterY, wallT, cavityDepth,
    cavityFloorY, cavityCenterZ, doorW, doorH, doorThick,
    doorHingeX, doorHingeZ, rTurntable, rDial, rFoot, rFan,
    hasFoodBowl
  });

  const smoothVal = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.6, 2.35) : 2.35;

  const matBody = makeMat('mat_oven_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.08, clearcoat: 0.25, clearcoatRoughness: 0.28
  });
  const matTrim = makeMat('mat_oven_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.06, microKind: 'panel_lines'
  });
  const matChrome = makeMat('mat_oven_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_oven_rubber', 'secondary_trim', {
    color: '#252A30', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCavity = makeMat('mat_oven_cavity', 'secondary_trim', {
    color: pal.cavity, roughness: 0.54, metalness: 0.04
  });
  const matGlass = makeMat('mat_oven_glass', 'glass_clear', {
    color: '#9ED8EE', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLamp = makeMat('mat_oven_lamp', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matBowl = makeMat('mat_food_bowl', 'primary_surface', {
    color: pal.bowl, roughness: 0.42, metalness: 0.04
  });
  const matSoup = makeMat('mat_food_soup', 'organic_skin', {
    color: '#D98A32', roughness: 0.20, metalness: 0.02
  });
  const matGarnish = makeMat('mat_food_garnish', 'cloth_accent', {
    color: '#56A846', roughness: 0.64, metalness: 0.02
  });

  const matLedDecal = makeCanvasDecal('mat_led_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1117';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#243442';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 92px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('02:30', w * 0.5, h * 0.44, w - 48);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('WAVE · 900W', w * 0.5, h * 0.80, w - 48);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.10, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matSpecDecal = makeCanvasDecal('mat_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#DCE2E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1D232A';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WAVE OVEN WV-900', w * 0.5, h * 0.34, w - 32);
    ctx2d.font = '22px monospace';
    ctx2d.fillText('230V ~ 50Hz · 900W', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.15, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_retro;
    const gHex = rHex(applied.accentColor, p.glow);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_oven_body) matByName.mat_oven_body.color.set(p.body);
    if (matByName.mat_oven_trim) matByName.mat_oven_trim.color.set(p.trim);
    if (matByName.mat_oven_chrome) matByName.mat_oven_chrome.color.set(p.chrome);
    if (matByName.mat_oven_cavity) matByName.mat_oven_cavity.color.set(p.cavity);
    if (matByName.mat_food_bowl) matByName.mat_food_bowl.color.set(p.bowl);
    if (matByName.mat_oven_lamp) {
      matByName.mat_oven_lamp.color.set(gHex);
      setDayEmissive(matByName.mat_oven_lamp, gHex, 0.14);
      setNightEmissive(matByName.mat_oven_lamp, gHex, 1.40);
    }
    if (matByName.mat_led_decal) {
      setDayEmissive(matByName.mat_led_decal, lHex, 0.35);
      setNightEmissive(matByName.mat_led_decal, lHex, 1.25);
    }
  });

  // 1. Primary Hollow Cooking Cavity Shell (Left side, +Z open recess)
  const cavityGeo = makeRecessedPanel(
    L.cavityW, L.bodyH, L.bodyD, L.wallT, L.cavityDepth, 0.014 * S, { face: '+z' }
  );
  const cavityShell = markNamedPart(makeMesh('oven_cavity_shell', cavityGeo, matBody));
  cavityShell.position.set(L.cavityCenterX, L.bodyCenterY, 0);
  animGroup.add(cavityShell);
  cavityGeo.dispose();

  // Interior ceramic enamel liner plates (inset cleanly inside cavity recess)
  const linerBackGeo = makeRoundedBox(L.cavityW - L.wallT * 2.35, L.bodyH - L.wallT * 2.35, 0.008 * S, 0.003 * S, 1, 2.5);
  const linerBack = makeMesh('cavity_liner_back', linerBackGeo, matCavity);
  linerBack.position.set(L.cavityCenterX, L.bodyCenterY, L.bodyD * 0.5 - L.cavityDepth + 0.006 * S);
  animGroup.add(linerBack);
  linerBackGeo.dispose();

  const linerFloorGeo = makeRoundedBox(L.cavityW - L.wallT * 2.35, 0.008 * S, L.cavityDepth - 0.020 * S, 0.003 * S, 1, 2.5);
  const linerFloor = makeMesh('cavity_liner_floor', linerFloorGeo, matCavity);
  linerFloor.position.set(L.cavityCenterX, L.cavityFloorY + 0.004 * S, L.cavityCenterZ + 0.004 * S);
  animGroup.add(linerFloor);
  linerFloorGeo.dispose();

  const waveGuideGeo = makeRoundedBox(0.008 * S, 0.092 * S, 0.115 * S, 0.003 * S, 1, 2.4);
  const waveGuide = makeMesh('cavity_waveguide_plate', waveGuideGeo, matTrim);
  waveGuide.position.set(L.splitX - L.wallT - 0.005 * S, L.bodyCenterY + 0.012 * S, L.cavityCenterZ);
  animGroup.add(waveGuide);
  waveGuideGeo.dispose();

  // Interior ceiling lamp housing + warm glowing lens
  const lampHousingGeo = makeRoundedBox(0.088 * S, 0.014 * S, 0.068 * S, 0.004 * S, 1, 2.5);
  const lampHousing = makeMesh('cavity_lamp_housing', lampHousingGeo, matTrim);
  lampHousing.position.set(L.cavityCenterX, L.footH + L.bodyH - L.wallT - 0.007 * S, L.cavityCenterZ);
  animGroup.add(lampHousing);
  lampHousingGeo.dispose();

  const lampLensGeo = makeRoundedBox(0.068 * S, 0.008 * S, 0.048 * S, 0.003 * S, 1, 2.4);
  const lampLens = markNamedPart(makeMesh('cavity_lamp_lens', lampLensGeo, matLamp, false));
  lampLens.position.set(L.cavityCenterX, L.footH + L.bodyH - L.wallT - 0.015 * S, L.cavityCenterZ);
  animGroup.add(lampLens);
  lampLensGeo.dispose();

  // 2. Right Control Column Housing (inset 8mm on top/bottom/front/back to prevent coplanar Z-fighting)
  const ctrlInset = 0.008 * S;
  const ctrlHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.ctrlW + 0.008 * S, L.bodyH - ctrlInset * 2, L.bodyD - ctrlInset * 2, 0.014 * S, 2, smoothVal
  ));
  const ctrlHousing = markNamedPart(makeMesh('control_housing', ctrlHousingGeo, matBody));
  ctrlHousing.position.set(L.ctrlCenterX - 0.004 * S, L.bodyCenterY, 0);
  animGroup.add(ctrlHousing);
  ctrlHousingGeo.dispose();

  // Recessed dark control fascia panel on +Z
  const fasciaW = L.ctrlW - 0.018 * S;
  const fasciaH = L.bodyH - 0.036 * S;
  const fasciaD = 0.018 * S;
  const fasciaGeo = makeRecessedPanel(fasciaW, fasciaH, fasciaD, 0.008 * S, 0.006 * S, 0.004 * S, { face: '+z' });
  const fasciaMesh = markNamedPart(makeMesh('control_fascia', fasciaGeo, matTrim));
  fasciaMesh.position.set(L.ctrlCenterX, L.bodyCenterY, L.bodyD * 0.5 - ctrlInset + 0.005 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  // LED Digital Clock Display mounted on fascia
  const screenW = fasciaW - 0.022 * S;
  const screenH = 0.048 * S;
  const screenFrameGeo = makeRoundedBox(screenW + 0.008 * S, screenH + 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  const screenFrame = makeMesh('led_screen_bezel', screenFrameGeo, matChrome);
  screenFrame.position.set(L.ctrlCenterX, L.bodyCenterY + fasciaH * 0.32, L.bodyD * 0.5 - ctrlInset + 0.012 * S);
  animGroup.add(screenFrame);
  screenFrameGeo.dispose();

  mountSurfaceDecal('led_display_decal', screenFrame, matLedDecal, [screenW, screenH], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Articulated Rotary Timer Dial (dial_pivot)
  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [
    L.ctrlCenterX, L.bodyCenterY + fasciaH * 0.04, L.bodyD * 0.5 - ctrlInset + 0.013 * S
  ], {
    role: 'timer_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));

  const dialRingGeo = makeLatheProfile([
    [0, 0], [L.rDial * 1.12, 0.005 * S], [L.rDial * 0.96, 0.007 * S], [0, 0.007 * S]
  ], 18);
  const dialRing = makeMesh('dial_status_ring', dialRingGeo, matLamp, false);
  dialRing.rotation.x = Math.PI * 0.5;
  dialPivot.add(dialRing);
  dialRingGeo.dispose();

  const dialKnobGeo = makeLatheProfile([
    [0, 0.004 * S], [L.rDial, 0.004 * S], [L.rDial * 0.94, 0.022 * S],
    [L.rDial * 0.80, 0.026 * S], [0, 0.026 * S]
  ], 18);
  const dialKnob = makeMesh('dial_knob', dialKnobGeo, matChrome);
  dialKnob.rotation.x = Math.PI * 0.5;
  dialPivot.add(dialKnob);
  dialKnobGeo.dispose();

  const dialNotchGeo = makeRoundedBox(0.005 * S, L.rDial * 0.52, 0.006 * S, 0.002 * S, 1, 2.4);
  const dialNotch = makeMesh('dial_indicator_notch', dialNotchGeo, matTrim);
  dialNotch.position.set(0, L.rDial * 0.34, 0.025 * S);
  dialPivot.add(dialNotch);
  dialNotchGeo.dispose();

  // Tactile Keypad Buttons (2x2 grid below dial)
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.015 * S, 0.010 * S, 0.004 * S, 1, 2.4));
  const btnXOff = fasciaW * 0.21;
  const btnYs = [L.bodyCenterY - fasciaH * 0.14, L.bodyCenterY - fasciaH * 0.23];
  for (const [rIdx, by] of btnYs.entries()) {
    for (const [cIdx, bx] of [-btnXOff, btnXOff].entries()) {
      const btn = makeMesh(`keypad_btn_${rIdx + 1}_${cIdx + 1}`, btnGeo, matChrome);
      btn.position.set(L.ctrlCenterX + bx, by, L.bodyD * 0.5 - ctrlInset + 0.014 * S);
      animGroup.add(btn);
    }
  }
  btnGeo.dispose();

  // Chunky Door-Release Push Button at bottom of control panel
  const releaseBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW * 0.72, 0.032 * S, 0.018 * S, 0.006 * S, 1, 2.4));
  const releaseBtn = markNamedPart(makeMesh('door_release_button', releaseBtnGeo, matChrome));
  releaseBtn.position.set(L.ctrlCenterX, L.bodyCenterY - fasciaH * 0.38, L.bodyD * 0.5 - ctrlInset + 0.016 * S);
  animGroup.add(releaseBtn);
  releaseBtnGeo.dispose();

  // 3. Rotary Glass Turntable Assembly inside Cavity (turntable_pivot)
  const turntablePivot = markNamedPart(mountPivotAtLocal('turntable_pivot', animGroup, [
    L.cavityCenterX, L.cavityFloorY + 0.008 * S, L.cavityCenterZ
  ], {
    role: 'turntable_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y' }
  }));

  const couplerGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.018 * S, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const coupler = makeMesh('turntable_coupler', couplerGeo, matTrim);
  turntablePivot.add(coupler);
  couplerGeo.dispose();

  const rollerRingGeo = new THREE.TorusGeometry(L.rTurntable * 0.62, 0.005 * S, 6, 18);
  const rollerRing = makeMesh('turntable_roller_ring', rollerRingGeo, matTrim);
  rollerRing.rotation.x = Math.PI * 0.5;
  rollerRing.position.set(0, 0.007 * S, 0);
  turntablePivot.add(rollerRing);
  rollerRingGeo.dispose();

  const platterGeo = makeLatheProfile([
    [0, 0.010 * S], [L.rTurntable * 0.86, 0.010 * S], [L.rTurntable, 0.019 * S],
    [L.rTurntable * 0.96, 0.022 * S], [L.rTurntable * 0.84, 0.015 * S], [0, 0.015 * S]
  ], 24);
  const platterMesh = markNamedPart(makeMesh('turntable_glass_platter', platterGeo, matGlass, false));
  turntablePivot.add(platterMesh);
  platterGeo.dispose();

  // Optional Structure Prop: Ceramic Soup Bowl with Garnish on Turntable
  if (L.hasFoodBowl) {
    const rBowl = L.rTurntable * 0.58;
    const bowlH = 0.068 * S;
    const bowlGeo = makeLatheProfile([
      [0, 0.015 * S], [rBowl * 0.62, 0.015 * S], [rBowl * 0.68, 0.024 * S],
      [rBowl * 0.96, 0.015 * S + bowlH * 0.68], [rBowl, 0.015 * S + bowlH],
      [rBowl * 0.89, 0.015 * S + bowlH], [rBowl * 0.84, 0.015 * S + bowlH * 0.64],
      [rBowl * 0.52, 0.026 * S], [0, 0.026 * S]
    ], 22);
    const bowlMesh = markNamedPart(makeMesh('interior_food_bowl', bowlGeo, matBowl));
    turntablePivot.add(bowlMesh);
    bowlGeo.dispose();

    const soupGeo = makeLatheProfile([
      [0, 0.015 * S + bowlH * 0.66], [rBowl * 0.85, 0.015 * S + bowlH * 0.66],
      [rBowl * 0.85, 0.015 * S + bowlH * 0.74], [0, 0.015 * S + bowlH * 0.74]
    ], 18);
    const soupMesh = makeMesh('interior_food_soup', soupGeo, matSoup, false);
    turntablePivot.add(soupMesh);
    soupGeo.dispose();

    const garnishGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.2);
    for (const [gi, gx, gz] of [[1, -0.022, 0.014], [2, 0.020, -0.012], [3, 0.004, 0.022]]) {
      const garnish = makeMesh(`interior_food_garnish_${gi}`, garnishGeo, matGarnish, false);
      garnish.position.set(gx * S, 0.015 * S + bowlH * 0.76, gz * S);
      garnish.rotation.y = gi * 0.8;
      turntablePivot.add(garnish);
    }
    garnishGeo.dispose();
  }

  // 4. Articulated Left-Hinged Windowed Door (door_l_pivot)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    L.doorHingeX, L.bodyCenterY, L.doorHingeZ
  ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const frameBorder = 0.042 * S;
  const winW = L.doorW - frameBorder * 2.25;
  const winH = L.doorH - frameBorder * 2.0;
  const winCenterX = L.doorW * 0.48;
  const outerPts = [
    [0, -L.doorH * 0.5], [L.doorW, -L.doorH * 0.5],
    [L.doorW, L.doorH * 0.5], [0, L.doorH * 0.5]
  ];
  const holePts = [
    [winCenterX - winW * 0.5, -winH * 0.5],
    [winCenterX - winW * 0.5, winH * 0.5],
    [winCenterX + winW * 0.5, winH * 0.5],
    [winCenterX + winW * 0.5, -winH * 0.5]
  ];
  const doorFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.doorThick, 0.006 * S, {
    axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2, holes: [holePts]
  }));
  const doorFrame = markNamedPart(makeMesh('oven_door_frame', doorFrameGeo, matBody));
  doorFrame.position.set(0, 0, L.doorThick * 0.5);
  doorOffset.add(doorFrame);
  doorFrameGeo.dispose();

  // Inner dark window trim frame (protruding slightly around window opening)
  const bezelOuter = [
    [winCenterX - winW * 0.5 - 0.010 * S, -winH * 0.5 - 0.010 * S],
    [winCenterX + winW * 0.5 + 0.010 * S, -winH * 0.5 - 0.010 * S],
    [winCenterX + winW * 0.5 + 0.010 * S, winH * 0.5 + 0.010 * S],
    [winCenterX - winW * 0.5 - 0.010 * S, winH * 0.5 + 0.010 * S]
  ];
  const bezelGeo = makeBeveledExtrude(bezelOuter, 0.010 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 1, holes: [holePts]
  });
  const doorBezel = makeMesh('door_window_bezel', bezelGeo, matTrim);
  doorBezel.position.set(0, 0, L.doorThick + 0.002 * S);
  doorOffset.add(doorBezel);
  bezelGeo.dispose();

  // Clear viewing glass pane inside door aperture
  const glassGeo = makeRoundedBox(winW + 0.006 * S, winH + 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const doorGlass = markNamedPart(makeMesh('oven_door_glass', glassGeo, matGlass, false));
  doorGlass.position.set(winCenterX, 0, L.doorThick * 0.5);
  doorOffset.add(doorGlass);
  glassGeo.dispose();

  // Retro Sculpted Chrome Pull Handle on right side of door
  const handleX = L.doorW - 0.026 * S;
  const handleHalfH = L.doorH * 0.28;
  const handleOutZ = L.doorThick + 0.044 * S;
  const handlePts = [
    [handleX, -handleHalfH, L.doorThick - 0.004 * S],
    [handleX, -handleHalfH, handleOutZ],
    [handleX, -handleHalfH * 0.65, handleOutZ + 0.004 * S],
    [handleX, handleHalfH * 0.65, handleOutZ + 0.004 * S],
    [handleX, handleHalfH, handleOutZ],
    [handleX, handleHalfH, L.doorThick - 0.004 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.010 * S, 18, 10, { capEnds: true });
  const doorHandle = markNamedPart(makeMesh('door_pull_handle', handleGeo, matChrome));
  doorOffset.add(doorHandle);
  handleGeo.dispose();

  const mountGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.013 * S, 0.008 * S], [0, 0.008 * S]
  ], 12);
  for (const [mIdx, hy] of [-handleHalfH, handleHalfH].entries()) {
    const esc = makeMesh(`door_handle_mount_${mIdx + 1}`, mountGeo, matChrome);
    esc.rotation.x = Math.PI * 0.5;
    esc.position.set(handleX, hy, L.doorThick - 0.002 * S);
    doorOffset.add(esc);
  }
  mountGeo.dispose();

  // Visible Hinge Knuckles anchoring door_l_pivot to cavity_shell
  const hingeGeo = makeLatheProfile([
    [0, -0.016 * S], [0.009 * S, -0.016 * S], [0.009 * S, 0.016 * S], [0, 0.016 * S]
  ], 10);
  for (const [hIdx, hy] of [-L.doorH * 0.34, L.doorH * 0.34].entries()) {
    const knuckle = makeMesh(`door_hinge_knuckle_${hIdx + 1}`, hingeGeo, matChrome);
    knuckle.position.set(L.doorHingeX, L.bodyCenterY + hy, L.doorHingeZ - 0.002 * S);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  // 5. Top-Down, Side & Back-3/4 Polish (Vents, Feet, Rear Exhaust & Power Cord)
  const topVentW = L.cavityW * 0.56;
  const topVentD = L.bodyD * 0.44;
  const topVentGeo = makeRecessedPanel(topVentW, 0.012 * S, topVentD, 0.010 * S, 0.006 * S, 0.003 * S, { face: '+y' });
  const topVent = markNamedPart(makeMesh('top_vent_panel', topVentGeo, matTrim));
  topVent.position.set(L.cavityCenterX, L.footH + L.bodyH + 0.003 * S, -L.bodyD * 0.10);
  animGroup.add(topVent);
  topVentGeo.dispose();

  const slatGeo = makeRoundedBox(topVentW - 0.026 * S, 0.005 * S, 0.012 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 5; i++) {
    const slat = makeMesh(`top_vent_slat_${i + 1}`, slatGeo, matChrome);
    const sz = -L.bodyD * 0.10 + (-0.056 + i * 0.028) * S;
    slat.position.set(L.cavityCenterX, L.footH + L.bodyH + 0.006 * S, sz);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Left Side Cooling Louver Panel (-X)
  const sideVentGeo = makeRecessedPanel(0.012 * S, L.bodyH * 0.46, L.bodyD * 0.48, 0.010 * S, 0.006 * S, 0.003 * S, { face: '-x' });
  const sideVent = makeMesh('side_vent_panel', sideVentGeo, matTrim);
  sideVent.position.set(-L.bodyW * 0.5 - 0.003 * S, L.bodyCenterY + 0.012 * S, -L.bodyD * 0.06);
  animGroup.add(sideVent);
  sideVentGeo.dispose();

  // Rear Magnetron Exhaust Housing & Fan Grille (-Z)
  const rearBoxW = L.bodyW * 0.62;
  const rearBoxH = L.bodyH * 0.68;
  const rearBoxD = 0.024 * S;
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearBoxW, rearBoxH, rearBoxD, 0.008 * S, 1, 2.5));
  const rearBox = markNamedPart(makeMesh('rear_exhaust_housing', rearBoxGeo, matTrim));
  rearBox.position.set(-L.bodyW * 0.08, L.bodyCenterY, -L.bodyD * 0.5 - rearBoxD * 0.35);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const fanRingGeo = new THREE.TorusGeometry(L.rFan, 0.007 * S, 8, 20);
  const fanRing = makeMesh('rear_fan_ring', fanRingGeo, matChrome);
  fanRing.position.set(L.cavityCenterX - 0.02 * S, L.bodyCenterY, -L.bodyD * 0.5 - rearBoxD * 0.85);
  animGroup.add(fanRing);
  fanRingGeo.dispose();

  const fanBarGeo = makeRoundedBox(L.rFan * 1.92, 0.007 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  for (let b = 0; b < 3; b++) {
    const bar = makeMesh(`rear_fan_bar_${b + 1}`, fanBarGeo, matChrome);
    bar.position.set(L.cavityCenterX - 0.02 * S, L.bodyCenterY, -L.bodyD * 0.5 - rearBoxD * 0.85);
    bar.rotation.z = (b * Math.PI) / 3;
    animGroup.add(bar);
  }
  fanBarGeo.dispose();

  // Rear Spec Rating Nameplate Decal
  mountSurfaceDecal('rear_spec_decal', rearBox, matSpecDecal, [0.115 * S, 0.058 * S], {
    face: '-z',
    offsetUV: [-0.075 * S, 0.042 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Molded Strain-Relief Grommet & Tucked Power Cord (-Z right)
  const grommetGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.011 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const grommet = makeMesh('rear_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(L.ctrlCenterX, L.footH + 0.068 * S, -L.bodyD * 0.5 + ctrlInset - 0.002 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordPts = [
    [L.ctrlCenterX, L.footH + 0.068 * S, -L.bodyD * 0.5 + ctrlInset - 0.012 * S],
    [L.ctrlCenterX + 0.008 * S, L.footH + 0.056 * S, -L.bodyD * 0.5 - 0.036 * S],
    [L.ctrlCenterX - 0.028 * S, L.footH + 0.026 * S, -L.bodyD * 0.5 - 0.042 * S],
    [L.ctrlCenterX - 0.064 * S, L.footH + 0.032 * S, -L.bodyD * 0.5 - 0.032 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.006 * S, 14, 8, { capEnds: true });
  const powerCord = makeMesh('rear_power_cord', cordGeo, matRubber);
  animGroup.add(powerCord);
  cordGeo.dispose();

  // 4 Anti-Slip Rubber Feet resting cleanly at y = 0
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.92, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  const footInsetX = L.bodyW * 0.5 - 0.052 * S;
  const footInsetZ = L.bodyD * 0.5 - 0.052 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`oven_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * footInsetX, 0, sz * footInsetZ);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('interior_socket', turntablePivot, [0, 0.022 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.footH + L.bodyH + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_wave_oven_body',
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