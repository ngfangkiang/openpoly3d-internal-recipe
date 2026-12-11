// Asset: microwave_turntable | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Countertop microwave oven with hollow enamel cavity, hinged glass door (door_l_pivot),
// and centered spinning glass turntable (rotor_pivot) + optional ceramic food bowl & LED console.

export const meta = {
  id: 'microwave_turntable',
  name: 'Microwave Turntable Oven',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'countertop',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_countertop', 'openable_door', 'rotary_turntable', 'customizable_colorway'],
  sceneTags: ['kitchen', 'microwave', 'turntable', 'appliance', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of spinning glass turntable for bowls, mugs, or food pickups',
    top_stack: 'Top center of microwave housing for stacking cookbooks, spice jars, or mugs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_retro',
      options: ['mint_retro', 'stainless_pro', 'cream_cafe', 'midnight_cyber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    dialCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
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
    }
  },
  presets: {
    default_hero: {
      label: 'Mint Retro Microwave',
      values: { colorway: 'mint_retro', accentColor: '', cabinetWidth: 0.56, dialCount: 2, hasFoodBowl: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cafe Unit',
      values: { colorway: 'cream_cafe', accentColor: '', cabinetWidth: 0.44, dialCount: 1, hasFoodBowl: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Pro Chef Stainless Open',
      values: { colorway: 'stainless_pro', accentColor: '', cabinetWidth: 0.72, dialCount: 3, hasFoodBowl: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Heating Glow',
      values: { colorway: 'midnight_cyber', accentColor: '#00E5FF', cabinetWidth: 0.60, dialCount: 2, hasFoodBowl: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Empty Cream Open',
      values: { colorway: 'cream_cafe', accentColor: '#FF9E2C', cabinetWidth: 0.64, dialCount: 3, hasFoodBowl: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'retro_pop_up_toaster',
    'ceramic_ramen_bowl',
    'electric_kettle_dock',
    'kitchen_counter_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, attachCenteredSpinMesh,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_retro', 'stainless_pro', 'cream_cafe', 'midnight_cyber'], 'mint_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.44, 0.72, 0.56);
  const dialCount = clampInt(options.dialCount, 1, 3, 2);
  const hasFoodBowl = options.hasFoodBowl !== undefined ? Boolean(options.hasFoodBowl) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, dialCount, hasFoodBowl, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    mint_retro:     { body: '#78C2B0', trim: '#2E353D', chrome: '#CFD8E2', liner: '#E9EEF2', bowl: '#D9534F', led: '#00E5FF', lamp: '#FF9E2C' },
    stainless_pro:  { body: '#9FAAB6', trim: '#272C33', chrome: '#DDE5EE', liner: '#DCE2E8', bowl: '#2F6FD6', led: '#00E5FF', lamp: '#FFB347' },
    cream_cafe:     { body: '#EFE5D1', trim: '#4A3C31', chrome: '#D4A24C', liner: '#F4F1EA', bowl: '#3B8C5A', led: '#FF9E2C', lamp: '#FFAA3B' },
    midnight_cyber: { body: '#2C3340', trim: '#1B1F27', chrome: '#9BA8B8', liner: '#5A6370', bowl: '#C93B4B', led: '#00E5FF', lamp: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_retro;
  const ledHex = resolveHex(accentColor, pal.led);
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = 1.0;
  const totalW = cabinetWidth * S;
  const bodyH = 0.31 * S;
  const bodyD = 0.38 * S;
  const footH = 0.022 * S;
  const chamberW = totalW * 0.73;
  const panelW = totalW - chamberW;
  const chamberCenterX = -totalW * 0.5 + chamberW * 0.5;
  const seamX = chamberCenterX + chamberW * 0.5;
  const panelCenterX = seamX + panelW * 0.5;
  const wallT = 0.028 * S;
  const cavInnerW = chamberW - wallT * 2;
  const cavInnerH = bodyH - wallT * 2;
  const cavDepth = bodyD - 0.046 * S;
  const cavFloorY = footH + wallT;
  const cavCeilY = footH + bodyH - wallT;
  const cavCenterZ = bodyD * 0.5 - cavDepth * 0.5;
  const rollerH = 0.015 * S;
  const turntableY = cavFloorY + rollerH;
  const rPlatter = Math.min(cavInnerW, cavDepth) * 0.42;
  const platterTopLocalY = 0.009 * S;
  const doorThick = 0.028 * S;
  const doorW = chamberW - 0.008 * S;
  const doorH = bodyH - 0.008 * S;
  const doorHingeX = chamberCenterX - chamberW * 0.5 + 0.004 * S;
  const frameW = 0.034 * S;

  const L = strictLayout({
    S, totalW, bodyH, bodyD, footH, chamberW, panelW,
    chamberCenterX, seamX, panelCenterX, wallT,
    cavInnerW, cavInnerH, cavDepth, cavFloorY, cavCeilY, cavCenterZ,
    rollerH, turntableY, rPlatter, platterTopLocalY,
    doorThick, doorW, doorH, doorHingeX, frameW,
    dialCount, hasFoodBowl
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_mw_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, hdrClearcoat: 0.38, hdrClearcoatRoughness: 0.18
  });
  const matTrim = makeMat('mat_mw_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.03, microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_mw_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLiner = makeMat('mat_mw_liner', 'primary_surface', {
    color: pal.liner, roughness: 0.48, metalness: 0.04
  });
  const matGlassDoor = makeMat('mat_mw_door_glass', 'glass_clear', {
    color: '#6E8898', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlassPlate = makeMat('mat_mw_turntable_glass', 'glass_clear', {
    color: '#AEE4F8', roughness: 0.09, metalness: 0.10,
    transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
  });
  const matLamp = makeMat('mat_mw_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.16, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.15,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_mw_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matBowl = makeMat('mat_mw_bowl', 'cloth_accent', {
    color: pal.bowl, roughness: 0.36, metalness: 0.04
  });
  const matSoup = makeMat('mat_mw_soup', 'organic_skin', {
    color: '#E89B42', roughness: 0.56, metalness: 0.02
  });
  const matWood = makeMat('mat_mw_chopsticks', 'wood_natural', {
    color: '#9C6B3F', roughness: 0.74, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_retro;
    const nextLed = rHex(applied.accentColor, p.led);
    const nextLamp = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_mw_body) matByName.mat_mw_body.color.set(p.body);
    if (matByName.mat_mw_trim) matByName.mat_mw_trim.color.set(p.trim);
    if (matByName.mat_mw_chrome) matByName.mat_mw_chrome.color.set(p.chrome);
    if (matByName.mat_mw_liner) matByName.mat_mw_liner.color.set(p.liner);
    if (matByName.mat_mw_bowl) matByName.mat_mw_bowl.color.set(p.bowl);
    if (matByName.mat_mw_lamp) {
      matByName.mat_mw_lamp.color.set(nextLamp);
      setDayEmissive(matByName.mat_mw_lamp, nextLamp, 0.15);
      setNightEmissive(matByName.mat_mw_lamp, nextLamp, 1.45);
    }
    if (matByName.mat_mw_led) {
      matByName.mat_mw_led.color.set(nextLed);
      setDayEmissive(matByName.mat_mw_led, nextLed, 0.22);
      setNightEmissive(matByName.mat_mw_led, nextLed, 1.35);
    }
  });

  // ---- Primary Housing: Hollow Oven Chamber + Flush Control Console ----
  const chamberGeo = makeRecessedPanel(L.chamberW, L.bodyH, L.bodyD, L.wallT, L.cavDepth, 0.012 * S, { upAxis: '+z' });
  const chamberMesh = markNamedPart(makeMesh('microwave_chamber', chamberGeo, matBody));
  chamberMesh.position.set(L.chamberCenterX, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  const panelGeo = makeRoundedBox(L.panelW, L.bodyH - 0.006 * S, L.bodyD - 0.008 * S, 0.014 * S, 2, smooth);
  const panelMesh = markNamedPart(makeMesh('microwave_control_console', panelGeo, matBody));
  panelMesh.position.set(L.panelCenterX, L.footH + L.bodyH * 0.5, -0.004 * S);
  animGroup.add(panelMesh);
  panelGeo.dispose();

  const seamTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.bodyH + 0.004 * S, L.bodyD + 0.004 * S, 0.004 * S, 1, 2.6));
  const seamTrim = makeMesh('microwave_seam_trim', seamTrimGeo, matChrome);
  seamTrim.position.set(L.seamX, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(seamTrim);
  seamTrimGeo.dispose();

  // ---- 4 Rubber Feet ----
  const rFoot = 0.024 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.88, 0], [rFoot, L.footH * 0.45], [rFoot * 0.82, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const [fxIdx, fx] of [[-L.totalW * 0.5 + 0.055 * S], [L.totalW * 0.5 - 0.055 * S]].map((v, i) => [i, v[0]])) {
    for (const [fzIdx, fz] of [[-L.bodyD * 0.5 + 0.055 * S], [L.bodyD * 0.5 - 0.055 * S]].map((v, i) => [i, v[0]])) {
      const foot = makeMesh(`mw_foot_${fxIdx}_${fzIdx}`, footGeo, matTrim);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // ---- Interior Cavity Liner Floor, Waveguide Cover & Ceiling Dome Lamp ----
  const linerFloorGeo = makeRoundedBox(L.cavInnerW - 0.012 * S, 0.008 * S, L.cavDepth - 0.012 * S, 0.003 * S, 1, 2.5);
  const linerFloor = makeMesh('cavity_enamel_floor', linerFloorGeo, matLiner);
  linerFloor.position.set(L.chamberCenterX, L.cavFloorY + 0.001 * S, L.cavCenterZ);
  animGroup.add(linerFloor);
  linerFloorGeo.dispose();

  const waveguideGeo = makeRoundedBox(0.008 * S, 0.088 * S, 0.072 * S, 0.002 * S, 1, 2.5);
  const waveguide = makeMesh('cavity_waveguide_cover', waveguideGeo, matLiner);
  waveguide.position.set(L.chamberCenterX + L.cavInnerW * 0.5 - 0.004 * S, L.footH + L.bodyH * 0.52, L.cavCenterZ + 0.01 * S);
  animGroup.add(waveguide);
  waveguideGeo.dispose();

  const lampBezelGeo = makeRoundedBox(0.076 * S, 0.012 * S, 0.052 * S, 0.004 * S, 1, 2.4);
  const lampBezel = makeMesh('cavity_lamp_bezel', lampBezelGeo, matChrome);
  lampBezel.position.set(L.chamberCenterX, L.cavCeilY - 0.004 * S, L.cavCenterZ + 0.02 * S);
  animGroup.add(lampBezel);
  lampBezelGeo.dispose();

  const lampLensGeo = makeRoundedBox(0.058 * S, 0.010 * S, 0.036 * S, 0.004 * S, 1, 2.4);
  const lampLens = markNamedPart(makeMesh('cavity_dome_lamp', lampLensGeo, matLamp, false));
  lampLens.position.set(L.chamberCenterX, L.cavCeilY - 0.008 * S, L.cavCenterZ + 0.02 * S);
  animGroup.add(lampLens);
  lampLensGeo.dispose();

  // ---- Drive Coupler Hub & Roller Ring on Cavity Floor ----
  const rCoupler = 0.020 * S;
  const couplerGeo = makeLatheProfile([
    [0, 0], [rCoupler, 0], [rCoupler, 0.008 * S], [rCoupler * 0.55, L.rollerH + 0.003 * S], [0, L.rollerH + 0.003 * S]
  ], 14);
  const coupler = markNamedPart(makeMesh('turntable_drive_coupler', couplerGeo, matTrim));
  coupler.position.set(L.chamberCenterX, L.cavFloorY + 0.003 * S, L.cavCenterZ);
  animGroup.add(coupler);
  couplerGeo.dispose();

  const rRollerRing = L.rPlatter * 0.68;
  const rollerRingGeo = new THREE.TorusGeometry(rRollerRing, 0.0045 * S, 8, 24);
  rollerRingGeo.rotateX(Math.PI / 2);
  const rollerRing = makeMesh('turntable_roller_ring', rollerRingGeo, matTrim);
  rollerRing.position.set(L.chamberCenterX, L.cavFloorY + 0.008 * S, L.cavCenterZ);
  animGroup.add(rollerRing);
  rollerRingGeo.dispose();

  const rWheel = 0.0075 * S;
  const rollerWheelGeo = new THREE.CylinderGeometry(rWheel, rWheel, 0.007 * S, 10);
  rollerWheelGeo.rotateZ(Math.PI / 2);
  for (let wi = 0; wi < 3; wi++) {
    const ang = (wi * Math.PI * 2) / 3 + Math.PI / 6;
    const rw = makeMesh(`turntable_roller_wheel_${wi + 1}`, rollerWheelGeo, matLiner);
    rw.position.set(
      L.chamberCenterX + Math.cos(ang) * rRollerRing,
      L.cavFloorY + 0.009 * S,
      L.cavCenterZ + Math.sin(ang) * rRollerRing
    );
    rw.rotation.y = -ang;
    animGroup.add(rw);
  }
  rollerWheelGeo.dispose();

  // ---- Spinning Glass Turntable (rotor_pivot) ----
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.chamberCenterX, L.turntableY, L.cavCenterZ], {
    role: 'turntable_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y' }
  }));

  const platterGeo = makeLatheProfile([
    [0, -0.002 * S],
    [L.rPlatter * 0.72, -0.001 * S],
    [L.rPlatter * 0.86, 0.002 * S],
    [L.rPlatter, 0.015 * S],
    [L.rPlatter * 0.96, 0.019 * S],
    [L.rPlatter * 0.86, 0.010 * S],
    [L.rPlatter * 0.72, L.platterTopLocalY],
    [0, L.platterTopLocalY]
  ], 28);
  const platterMesh = markNamedPart(makeMesh('turntable_glass_platter', platterGeo, matGlassPlate, false));
  attachCenteredSpinMesh(rotorPivot, platterMesh, 'y', { autoRecenter: false });
  platterGeo.dispose();

  const platterRimGeo = new THREE.TorusGeometry(L.rPlatter * 0.97, 0.003 * S, 8, 28);
  platterRimGeo.rotateX(Math.PI / 2);
  const platterRim = makeMesh('turntable_rim_ring', platterRimGeo, matChrome, false);
  platterRim.position.set(0, 0.016 * S, 0);
  rotorPivot.add(platterRim);
  platterRimGeo.dispose();

  if (L.hasFoodBowl) {
    const rBowl = L.rPlatter * 0.56;
    const bowlH = 0.068 * S;
    const bowlGeo = makeLatheProfile([
      [0, 0],
      [rBowl * 0.56, 0],
      [rBowl * 0.62, 0.010 * S],
      [rBowl * 0.92, bowlH * 0.55],
      [rBowl, bowlH],
      [rBowl * 0.91, bowlH],
      [rBowl * 0.82, bowlH * 0.58],
      [rBowl * 0.48, 0.014 * S],
      [0, 0.014 * S]
    ], 22);
    const bowlMesh = markNamedPart(makeMesh('turntable_food_bowl', bowlGeo, matBowl));
    bowlMesh.position.set(0, L.platterTopLocalY - 0.002 * S, 0);
    rotorPivot.add(bowlMesh);
    bowlGeo.dispose();

    const soupGeo = makeSmoothBlob(rBowl * 0.82, {
      wSeg: 14, hSeg: 8, amp: 0.05, freq: 3.2, scaleX: 1.0, scaleY: 0.16, scaleZ: 1.0, seed: 19
    });
    const soupMesh = makeMesh('turntable_soup_surface', soupGeo, matSoup);
    soupMesh.position.set(0, L.platterTopLocalY + bowlH * 0.72, 0);
    rotorPivot.add(soupMesh);
    soupGeo.dispose();

    const stickGeo = makeTaperedTube(
      [[-rBowl * 1.05, 0, -0.014 * S], [rBowl * 1.05, 0, 0.016 * S]],
      [0.0038 * S, 0.0022 * S], 6, 8
    );
    const stick1 = makeMesh('turntable_chopstick_1', stickGeo, matWood);
    stick1.position.set(0, L.platterTopLocalY + bowlH + 0.002 * S, -0.008 * S);
    rotorPivot.add(stick1);
    const stick2 = makeMesh('turntable_chopstick_2', stickGeo, matWood);
    stick2.position.set(0, L.platterTopLocalY + bowlH + 0.002 * S, 0.010 * S);
    stick2.rotation.y = 0.08;
    rotorPivot.add(stick2);
    stickGeo.dispose();
  }

  // ---- Control Console: Recessed Digital LED Display, Rotary Dials & Release Button ----
  const screenW = L.panelW * 0.78;
  const screenH = 0.056 * S;
  const screenBezelGeo = makeRecessedPanel(screenW, screenH, 0.016 * S, 0.007 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('console_led_bezel', screenBezelGeo, matTrim));
  screenBezel.position.set(L.panelCenterX, L.footH + L.bodyH * 0.82, L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const matDisplayDecal = makeCanvasDecal('mat_mw_led_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1219';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3342';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 92px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('01:30', w * 0.5, h * 0.44, w - 40);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('HIGH · 900W', w * 0.5, h * 0.80, w - 40);
  }, {
    width: 384, height: 192, transparent: false, roughness: 0.16, metalness: 0.05,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('console_led_screen', screenBezel, matDisplayDecal, [screenW - 0.014 * S, screenH - 0.014 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.006 * S, surfaceOffset: 0.002 * S, parent: animGroup
  });

  const statusLedGeo = new THREE.SphereGeometry(0.0055 * S, 10, 8);
  const statusLed = makeMesh('console_status_led', statusLedGeo, matLed, false);
  statusLed.position.set(L.panelCenterX + screenW * 0.36, L.footH + L.bodyH * 0.69, L.bodyD * 0.5 - 0.003 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const rDial = Math.min(L.panelW * 0.27, 0.032 * S);
  const dialGeo = makeLatheProfile([
    [0, 0], [rDial * 1.06, 0], [rDial * 1.06, 0.005 * S],
    [rDial, 0.007 * S], [rDial * 0.92, 0.022 * S], [rDial * 0.82, 0.025 * S], [0, 0.025 * S]
  ], 18);
  dialGeo.rotateX(Math.PI / 2);
  const dialFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, rDial * 0.9, 0.012 * S, 0.002 * S, 1, 2.4));

  const dialSpanTop = L.footH + L.bodyH * 0.62;
  const dialSpanBot = L.footH + L.bodyH * 0.28;
  for (let di = 0; di < L.dialCount; di++) {
    const t = L.dialCount === 1 ? 0.5 : di / (L.dialCount - 1);
    const dy = dialSpanTop + (dialSpanBot - dialSpanTop) * t;
    const dialMesh = markNamedPart(makeMesh(`console_dial_${di + 1}`, dialGeo, matChrome));
    dialMesh.position.set(L.panelCenterX, dy, L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(dialMesh);

    const fin = makeMesh(`console_dial_fin_${di + 1}`, dialFinGeo, matTrim);
    fin.position.set(L.panelCenterX, dy + rDial * 0.16, L.bodyD * 0.5 + 0.018 * S);
    fin.rotation.z = (di - 0.5) * 0.55;
    animGroup.add(fin);
  }
  dialGeo.dispose();
  dialFinGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW * 0.72, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const releaseBtn = markNamedPart(makeMesh('console_door_release_btn', btnGeo, matChrome));
  releaseBtn.position.set(L.panelCenterX, L.footH + 0.038 * S, L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(releaseBtn);
  btnGeo.dispose();

  // ---- Articulated Front Glass Door (door_l_pivot) ----
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.footH + L.bodyH * 0.5, L.bodyD * 0.5], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const railHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.frameW, L.doorThick, 0.008 * S, 2, smooth));
  const doorTopRail = makeMesh('door_rail_top', railHorizGeo, matBody);
  doorTopRail.position.set(L.doorW * 0.5, L.doorH * 0.5 - L.frameW * 0.5, L.doorThick * 0.5 + 0.003 * S);
  doorOffset.add(doorTopRail);

  const doorBotRail = makeMesh('door_rail_bot', railHorizGeo, matBody);
  doorBotRail.position.set(L.doorW * 0.5, -L.doorH * 0.5 + L.frameW * 0.5, L.doorThick * 0.5 + 0.003 * S);
  doorOffset.add(doorBotRail);
  railHorizGeo.dispose();

  const innerH = L.doorH - L.frameW * 2;
  const railVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, innerH + 0.006 * S, L.doorThick - 0.004 * S, 0.007 * S, 2, smooth));
  const doorLeftRail = makeMesh('door_rail_hinge', railVertGeo, matBody);
  doorLeftRail.position.set(L.frameW * 0.5, 0, L.doorThick * 0.5 + 0.003 * S);
  doorOffset.add(doorLeftRail);

  const doorRightRail = makeMesh('door_rail_latch', railVertGeo, matBody);
  doorRightRail.position.set(L.doorW - L.frameW * 0.5, 0, L.doorThick * 0.5 + 0.003 * S);
  doorOffset.add(doorRightRail);
  railVertGeo.dispose();

  const innerW = L.doorW - L.frameW * 2;
  const glassGeo = makeRoundedBox(innerW + 0.012 * S, innerH + 0.012 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const doorGlass = markNamedPart(makeMesh('door_viewing_glass', glassGeo, matGlassDoor, false));
  doorGlass.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5 + 0.003 * S);
  doorOffset.add(doorGlass);
  glassGeo.dispose();

  const trimBezelGeo = makeRecessedPanel(innerW + 0.016 * S, innerH + 0.016 * S, 0.010 * S, 0.009 * S, 0.008 * S, 0.002 * S, { upAxis: '+z', omitBack: true });
  const doorInnerBezel = makeMesh('door_window_bezel', trimBezelGeo, matTrim);
  doorInnerBezel.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5 + 0.006 * S);
  doorOffset.add(doorInnerBezel);
  trimBezelGeo.dispose();

  // ---- Door Pull Handle, Safety Latch Hooks & Hinge Knuckles ----
  const handleH = L.doorH * 0.58;
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, handleH, 0.018 * S, 0.007 * S, 2, 2.4));
  const handleBar = markNamedPart(makeMesh('door_pull_handle', handleBarGeo, matChrome));
  handleBar.position.set(L.doorW - L.frameW * 0.48, 0, L.doorThick + 0.032 * S);
  doorOffset.add(handleBar);
  handleBarGeo.dispose();

  const standoffGeo = makeRoundedBox(0.016 * S, 0.020 * S, 0.036 * S, 0.005 * S, 1, 2.4);
  for (const [si, sy] of [[1, handleH * 0.38], [2, -handleH * 0.38]]) {
    const st = makeMesh(`door_handle_standoff_${si}`, standoffGeo, matChrome);
    st.position.set(L.doorW - L.frameW * 0.48, sy, L.doorThick + 0.014 * S);
    doorOffset.add(st);
  }
  standoffGeo.dispose();

  const latchGeo = makeRoundedBox(0.010 * S, 0.022 * S, 0.020 * S, 0.003 * S, 1, 2.4);
  for (const [li, ly] of [[1, L.doorH * 0.24], [2, -L.doorH * 0.24]]) {
    const latch = makeMesh(`door_safety_latch_${li}`, latchGeo, matTrim);
    latch.position.set(L.doorW - 0.014 * S, ly, -0.006 * S);
    doorOffset.add(latch);
  }
  latchGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.026 * S, 10);
  for (const [ki, ky] of [[1, L.doorH * 0.38], [2, -L.doorH * 0.38]]) {
    const kn = makeMesh(`door_hinge_knuckle_${ki}`, knuckleGeo, matChrome);
    kn.position.set(0.002 * S, ky, 0.003 * S);
    doorOffset.add(kn);
  }
  knuckleGeo.dispose();

  // ---- Top-Down Ventilation Louvers & Back-3/4 Exhaust Grille + Power Cord ----
  const topVentTrayGeo = makeRecessedPanel(L.chamberW * 0.56, 0.010 * S, 0.088 * S, 0.008 * S, 0.006 * S, 0.002 * S, { upAxis: '+y' });
  const topVentTray = makeMesh('top_vent_tray', topVentTrayGeo, matTrim);
  topVentTray.position.set(L.chamberCenterX, L.footH + L.bodyH + 0.001 * S, -L.bodyD * 0.16);
  animGroup.add(topVentTray);
  topVentTrayGeo.dispose();

  const slatGeo = makeRoundedBox(L.chamberW * 0.50, 0.005 * S, 0.008 * S, 0.0015 * S, 1, 2.4);
  for (let vi = 0; vi < 4; vi++) {
    const slat = makeMesh(`top_vent_slat_${vi + 1}`, slatGeo, matChrome);
    slat.position.set(L.chamberCenterX, L.footH + L.bodyH + 0.003 * S, -L.bodyD * 0.16 + (vi - 1.5) * 0.016 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const rRearFan = 0.064 * S;
  const rearFanGeo = makeLatheProfile([
    [0, 0], [rRearFan, 0], [rRearFan, 0.012 * S], [rRearFan * 0.86, 0.014 * S], [0, 0.014 * S]
  ], 18);
  rearFanGeo.rotateX(-Math.PI / 2);
  const rearFan = markNamedPart(makeMesh('rear_exhaust_housing', rearFanGeo, matTrim));
  rearFan.position.set(L.chamberCenterX + 0.02 * S, L.footH + L.bodyH * 0.52, -L.bodyD * 0.5);
  animGroup.add(rearFan);
  rearFanGeo.dispose();

  const cordGeo = makeTaperedTube([
    [L.panelCenterX, L.footH + 0.055 * S, -L.bodyD * 0.5 + 0.010 * S],
    [L.panelCenterX, L.footH + 0.052 * S, -L.bodyD * 0.5 - 0.026 * S],
    [L.panelCenterX - 0.032 * S, L.footH + 0.028 * S, -L.bodyD * 0.5 - 0.038 * S],
    [L.panelCenterX - 0.075 * S, L.footH + 0.012 * S, -L.bodyD * 0.5 - 0.024 * S]
  ], 0.0065 * S, 14, 8);
  const powerCord = makeMesh('rear_power_cord', cordGeo, matTrim);
  animGroup.add(powerCord);
  cordGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_mw_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D8DEE6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E353D';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL MW-900T', 18, 42, w - 36);
    ctx2d.font = '20px monospace';
    ctx2d.fillText('230V ~ 50Hz  900W', 18, 78, w - 36);
    ctx2d.fillText('TURNTABLE 2450MHz', 18, 108, w - 36);
  }, { width: 256, height: 128, transparent: false, roughness: 0.45, metalness: 0.25 });
  mountSurfaceDecal('rear_spec_plate', chamberMesh, matRearPlate, [0.13 * S, 0.065 * S], {
    face: '-z', offsetUV: [-0.08 * S, -0.04 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // ---- Sockets & Colliders ----
  addSocket('interior_socket', rotorPivot, [0, L.platterTopLocalY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.footH + L.bodyH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([chamberMesh, panelMesh], {
    name: 'col_microwave_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_microwave_door',
    type: 'box',
    parentNode: doorOffset,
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