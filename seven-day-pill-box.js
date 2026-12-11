// Asset: seven_day_pill_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// 7-compartment MON-SUN organizer with articulated flip-lid, tactile clasp, LED bar & pills

export const meta = {
  id: 'seven_day_pill_box',
  name: 'Seven-Day Pill Box',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'night_glow'],
  sceneTags: ['medical', 'pill_box', 'organizer', 'weekly', 'container', 'clinical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center compartment interior anchor for small pickups or reminder status VFX',
    top_stack: 'Top center of the closed organizer lid for stacking small tabletop props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_mint',
      options: ['clinical_mint', 'rainbow_daily', 'slate_smart']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.96,
      step: 0.04
    },
    hasPills: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Clinical Mint Organizer',
      values: { colorway: 'clinical_mint', accentColor: '', boxLength: 0.78, hasPills: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Travel Case',
      values: { colorway: 'slate_smart', accentColor: '', boxLength: 0.62, hasPills: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Rainbow Full Weekly Case',
      values: { colorway: 'rainbow_daily', accentColor: '', boxLength: 0.96, hasPills: true, openAmount: 0.85, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Smart Night Reminder',
      values: { colorway: 'slate_smart', accentColor: '#00E5FF', boxLength: 0.82, hasPills: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Rainbow Tray',
      values: { colorway: 'rainbow_daily', accentColor: '#FF9E2C', boxLength: 0.86, hasPills: false, openAmount: 0.65, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'digital_pill_timer_dock',
    'prescription_medicine_bottle',
    'pocket_first_aid_tin',
    'clinical_water_tumbler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_mint', 'rainbow_daily', 'slate_smart'], 'clinical_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxLength = clamp(options.boxLength, 0.62, 0.96, 0.78);
  const hasPills = options.hasPills !== undefined ? Boolean(options.hasPills) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxLength, hasPills, openAmount, nightMode, scale: scaleVal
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
    clinical_mint: {
      body: '#EEF5F4',
      tray: '#D7EBE7',
      rubber: '#4A5D5E',
      metal: '#B8C4D0',
      glass: '#BCE8E4',
      led: '#00E5FF',
      pillA: '#2F6FD6',
      pillB: '#FFF6E5',
      pillC: '#FF9E2C',
      days: ['#3B8C7A', '#3B8C7A', '#2F6FD6', '#3B8C7A', '#3B8C7A', '#3B8C7A', '#3B8C7A']
    },
    rainbow_daily: {
      body: '#FFF8F0',
      tray: '#F2ECE4',
      rubber: '#525964',
      metal: '#D4A24C',
      glass: '#E6F4FA',
      led: '#FF9E2C',
      pillA: '#C93B4B',
      pillB: '#FFF6E5',
      pillC: '#56A846',
      days: ['#E05263', '#F28F3B', '#E9C46A', '#56A846', '#2F8FD6', '#5C6BC0', '#AB47BC']
    },
    slate_smart: {
      body: '#3A414A',
      tray: '#525964',
      rubber: '#262B32',
      metal: '#B8C4D0',
      glass: '#8FD3F4',
      led: '#00E5FF',
      pillA: '#00B8D4',
      pillB: '#EEF5FB',
      pillC: '#FF6B6B',
      days: ['#526070', '#526070', '#00B8D4', '#526070', '#526070', '#526070', '#526070']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_mint;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const boxW = boxLength * S;
  const baseH = 0.125 * S;
  const boxD = 0.215 * S;
  const footH = 0.016 * S;
  const wallT = 0.022 * S;
  const cavityD = 0.092 * S;
  const innerW = boxW - wallT * 2;
  const innerD = boxD - wallT * 2;
  const cellW = innerW / 7;
  const dividerT = 0.008 * S;
  const lidH = 0.044 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -boxD * 0.5;
  const cavityFloorY = footH + baseH - cavityD;
  const fasciaH = 0.072 * S;
  const fasciaD = 0.018 * S;
  const lidStripD = 0.042 * S;
  const rearPlateW = boxW * 0.42;
  const rearPlateH = baseH * 0.56;
  const rPin = 0.0075 * S;
  const rRivet = 0.0065 * S;
  const rCap = 0.013 * S;
  const rTab = 0.017 * S;

  const L = strictLayout({
    S, boxW, baseH, boxD, footH, wallT, cavityD, innerW, innerD, cellW,
    dividerT, lidH, lidHingeY, lidHingeZ, cavityFloorY, fasciaH, fasciaD,
    lidStripD, rearPlateW, rearPlateH, rPin, rRivet, rCap, rTab
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const matBody = makeMat('mat_pillbox_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04
  });
  const matTray = makeMat('mat_pillbox_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.48, metalness: 0.02
  });
  const matRubber = makeMat('mat_pillbox_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_pillbox_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLidGlass = makeMat('mat_pillbox_lid_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.11, metalness: 0.08,
    transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_pillbox_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPillA = makeMat('mat_pill_cap_a', 'cloth_accent', {
    color: pal.pillA, roughness: 0.18, metalness: 0.04
  });
  const matPillB = makeMat('mat_pill_cap_b', 'primary_surface', {
    color: pal.pillB, roughness: 0.74, metalness: 0.01
  });
  const matPillC = makeMat('mat_pill_softgel', 'cloth_accent', {
    color: pal.pillC, roughness: 0.14, metalness: 0.06
  });

  const dayMats = [];
  for (let i = 0; i < 7; i++) {
    dayMats.push(makeMat(`mat_day_pad_${i + 1}`, 'secondary_trim', {
      color: pal.days[i], roughness: 0.58, metalness: 0.02
    }));
  }

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_mint;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_pillbox_body) matByName.mat_pillbox_body.color.set(p.body);
    if (matByName.mat_pillbox_tray) matByName.mat_pillbox_tray.color.set(p.tray);
    if (matByName.mat_pillbox_rubber) matByName.mat_pillbox_rubber.color.set(p.rubber);
    if (matByName.mat_pillbox_metal) matByName.mat_pillbox_metal.color.set(p.metal);
    if (matByName.mat_pillbox_lid_glass) matByName.mat_pillbox_lid_glass.color.set(p.glass);
    if (matByName.mat_pill_cap_a) matByName.mat_pill_cap_a.color.set(p.pillA);
    if (matByName.mat_pill_cap_b) matByName.mat_pill_cap_b.color.set(p.pillB);
    if (matByName.mat_pill_softgel) matByName.mat_pill_softgel.color.set(p.pillC);
    for (let i = 0; i < 7; i++) {
      const m = matByName[`mat_day_pad_${i + 1}`];
      if (m) m.color.set(p.days[i]);
    }
    if (matByName.mat_pillbox_led) {
      matByName.mat_pillbox_led.color.set(lHex);
      setDayEmissive(matByName.mat_pillbox_led, lHex, 0.22);
      setNightEmissive(matByName.mat_pillbox_led, lHex, 1.45);
    }
  });

  // 1. Primary Hollow Base Tray (Native upward-opening cavity)
  const baseGeo = makeRecessedPanel(L.boxW, L.baseH, L.boxD, L.wallT, L.cavityD, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('pillbox_base_tray', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Anti-Slip Silicone Feet & Side Grip Bumpers
  const footGeo = makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.056 * S, 0.006 * S, 2, smoothVal);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pillbox_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(
        sx * (L.boxW * 0.5 - 0.064 * S),
        (L.footH + 0.008 * S) * 0.5,
        sz * (L.boxD * 0.5 - 0.048 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const sideGripGeo = makeRoundedBox(0.016 * S, L.baseH * 0.62, L.boxD * 0.66, 0.006 * S, 2, smoothVal);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const grip = markNamedPart(makeMesh(`pillbox_side_grip_${tag}`, sideGripGeo, matRubber));
    grip.position.set(sx * (L.boxW * 0.5 + 0.003 * S), L.footH + L.baseH * 0.5, 0);
    animGroup.add(grip);

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`pillbox_side_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      riv.position.set(sx * (L.boxW * 0.5 + 0.009 * S), L.footH + L.baseH * 0.5, sz * L.boxD * 0.24);
      animGroup.add(riv);
    }
  }
  sideGripGeo.dispose();
  rivetGeo.dispose();

  // 3. Six Internal Dividers & Seven Daily Compartment Liner Pads
  const divGeo = makeRoundedBox(L.dividerT, L.cavityD - 0.008 * S, L.innerD - 0.006 * S, 0.003 * S, 1, 2.5);
  for (let i = 1; i < 7; i++) {
    const dx = -L.innerW * 0.5 + i * L.cellW;
    const div = makeMesh(`pillbox_divider_${i}`, divGeo, matTray);
    div.position.set(dx, L.cavityFloorY + (L.cavityD - 0.008 * S) * 0.5, 0);
    animGroup.add(div);
  }
  divGeo.dispose();

  const padH = 0.008 * S;
  const padGeo = makeRoundedBox(L.cellW - L.dividerT - 0.006 * S, padH, L.innerD - 0.014 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 7; i++) {
    const cx = -L.innerW * 0.5 + (i + 0.5) * L.cellW;
    const pad = makeMesh(`pillbox_cell_pad_${i + 1}`, padGeo, dayMats[i]);
    pad.position.set(cx, L.cavityFloorY + padH * 0.5 + 0.002 * S, 0);
    animGroup.add(pad);
  }
  padGeo.dispose();

  // 4. Front Smart Fascia Strip, LED Indicator Pips, Tactile Clasp & MON-SUN Decal
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.94, L.fasciaH, L.fasciaD, 0.006 * S, 2, smoothVal));
  const fasciaMesh = markNamedPart(makeMesh('pillbox_front_fascia', fasciaGeo, matTray));
  fasciaMesh.position.set(0, L.footH + L.baseH * 0.46, L.boxD * 0.5 + L.fasciaD * 0.35);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const pipGeo = makeRoundedBox(0.018 * S, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 7; i++) {
    const cx = -L.innerW * 0.5 + (i + 0.5) * L.cellW;
    const isActive = i === 2;
    const pip = makeMesh(`pillbox_day_led_${i + 1}`, pipGeo, isActive ? matLed : matRubber, false);
    pip.position.set(cx, L.footH + L.baseH * 0.24, L.boxD * 0.5 + L.fasciaD * 0.85);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.022 * S], [0.042 * S, 0.022 * S], [0.034 * S, -0.024 * S], [-0.034 * S, -0.024 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const claspCatch = markNamedPart(makeMesh('pillbox_clasp_catch', claspGeo, matMetal));
  claspCatch.position.set(0, L.lidHingeY - 0.012 * S, L.boxD * 0.5 + 0.014 * S);
  animGroup.add(claspCatch);
  claspGeo.dispose();

  const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  const matFrontDaysDecal = makeCanvasDecal('mat_pillbox_front_days', (ctx2d, w, h) => {
    ctx2d.fillStyle = colorway === 'slate_smart' ? '#252A32' : '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9FB3B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    const colW = (w - 16) / 7;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 28px sans-serif';
    for (let i = 0; i < 7; i++) {
      const x0 = 8 + i * colW;
      ctx2d.fillStyle = pal.days[i];
      ctx2d.fillRect(x0 + 3, 10, colW - 6, 14);
      ctx2d.fillStyle = colorway === 'slate_smart' ? '#EEF5FB' : '#263238';
      ctx2d.fillText(DAYS[i], x0 + colW * 0.5, h * 0.62, colW - 8);
    }
  }, { width: 512, height: 96, roughness: 0.34, metalness: 0.08 });

  mountSurfaceDecal('pillbox_front_days_decal', fasciaMesh, matFrontDaysDecal, [L.boxW * 0.88, L.fasciaH * 0.54], {
    face: '+z',
    offsetUV: [0, 0.009 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear Hinge Knuckles, Continuous Stainless Hinge Pin & Rear Spec Plate (Back 3/4 Polish)
  const knuckleW = L.boxW * 0.11;
  const baseKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(knuckleW, 0.022 * S, 0.024 * S, 0.007 * S, 2, smoothVal));
  for (const [kIdx, kx] of [[-0.36, 1], [-0.12, 2], [0.12, 3], [0.36, 4]]) {
    const kn = makeMesh(`pillbox_hinge_base_${kx}`, baseKnuckleGeo, matBody);
    kn.position.set(kIdx * L.boxW, L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(kn);
  }
  baseKnuckleGeo.dispose();

  const pinLen = L.boxW * 0.86;
  const pinGeo = makeLatheProfile([[0, 0], [L.rPin, 0], [L.rPin, pinLen], [0, pinLen]], 10);
  const hingePin = markNamedPart(makeMesh('pillbox_hinge_pin', pinGeo, matMetal));
  hingePin.rotation.z = -Math.PI * 0.5;
  hingePin.position.set(-pinLen * 0.5, L.lidHingeY, L.lidHingeZ - 0.008 * S);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const rearPlateGeo = makeRoundedBox(L.rearPlateW, L.rearPlateH, 0.012 * S, 0.004 * S, 1, 2.5);
  const rearPlateMesh = markNamedPart(makeMesh('pillbox_rear_spec_plate', rearPlateGeo, matTray));
  rearPlateMesh.position.set(0, L.footH + L.baseH * 0.46, -L.boxD * 0.5 - 0.003 * S);
  animGroup.add(rearPlateMesh);
  rearPlateGeo.dispose();

  const rearRibGeo = makeRoundedBox(0.016 * S, L.baseH * 0.52, 0.010 * S, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const rOff of [0.30, 0.36]) {
      const rib = makeMesh(`pillbox_rear_rib_${sx > 0 ? 'l' : 'r'}_${Math.round(rOff * 100)}`, rearRibGeo, matRubber);
      rib.position.set(sx * L.boxW * rOff, L.footH + L.baseH * 0.46, -L.boxD * 0.5 - 0.003 * S);
      animGroup.add(rib);
    }
  }
  rearRibGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_pillbox_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = colorway === 'slate_smart' ? '#2A3038' : '#F4F8F8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7E9096';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(20, 26, 28, 10);
    ctx2d.fillRect(29, 17, 10, 28);
    ctx2d.fillStyle = colorway === 'slate_smart' ? '#DCE6EE' : '#37474F';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('7-DAY DOSE ORGANIZER', 62, 32, w - 76);
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('BPA-FREE  |  MON-SUN', 62, 64, w - 76);
  }, { width: 320, height: 96, roughness: 0.42, metalness: 0.04 });

  mountSurfaceDecal('pillbox_rear_spec_decal', rearPlateMesh, matRearDecal, [L.rearPlateW * 0.88, L.rearPlateH * 0.78], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Sculpted Pills, Capsules & Tablets Inside All 7 Compartments
  if (hasPills) {
    const capBodyH = 0.016 * S;
    const capHalfGeo = makeLatheProfile([
      [0, 0],
      [L.rCap, 0],
      [L.rCap, capBodyH],
      [L.rCap * 0.86, capBodyH + L.rCap * 0.52],
      [L.rCap * 0.48, capBodyH + L.rCap * 0.88],
      [0, capBodyH + L.rCap]
    ], 10);
    const tabH = 0.011 * S;
    const tabGeo = makeLatheProfile([
      [0, 0],
      [L.rTab * 0.82, 0],
      [L.rTab, tabH * 0.28],
      [L.rTab, tabH * 0.72],
      [L.rTab * 0.82, tabH],
      [0, tabH]
    ], 12);
    const gelGeo = makeSmoothBlob(0.014 * S, {
      wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.45, scaleY: 0.78, scaleZ: 0.88, seed: 11
    });

    const pillBaseY = L.cavityFloorY + padH + 0.002 * S;
    for (let i = 0; i < 7; i++) {
      const cx = -L.innerW * 0.5 + (i + 0.5) * L.cellW;
      const yaw = (rand() - 0.5) * 1.1;

      // Two-tone capsule
      const capA = makeMesh(`pill_cap_a_${i + 1}`, capHalfGeo, matPillA);
      capA.position.set(cx - 0.008 * S, pillBaseY + L.rCap, -0.022 * S);
      capA.rotation.set(0, yaw, Math.PI * 0.5);
      const capB = makeMesh(`pill_cap_b_${i + 1}`, capHalfGeo, matPillB);
      capB.position.set(cx - 0.008 * S, pillBaseY + L.rCap, -0.022 * S);
      capB.rotation.set(0, yaw, -Math.PI * 0.5);
      animGroup.add(capA, capB);

      // Round pressed tablet
      const tab = makeMesh(`pill_tablet_${i + 1}`, tabGeo, matPillB);
      tab.position.set(cx + 0.010 * S, pillBaseY, 0.028 * S);
      tab.rotation.set(0.05 * (rand() - 0.5), rand() * Math.PI, 0.05 * (rand() - 0.5));
      animGroup.add(tab);

      // Amber vitamin softgel on alternating/hero days
      if (i % 2 === 0) {
        const gel = makeMesh(`pill_softgel_${i + 1}`, gelGeo, matPillC);
        gel.position.set(cx - 0.004 * S, pillBaseY + 0.011 * S, 0.032 * S);
        gel.rotation.set(0, (rand() - 0.5) * 1.4, 0);
        animGroup.add(gel);
      }
    }
    capHalfGeo.dispose();
    tabGeo.dispose();
    gelGeo.dispose();
  }

  // 7. Articulated Hinged Flip-Lid (Zeroed Rest Pose + Preview Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidFrameGeo = makeRecessedPanel(
    L.boxW + 0.008 * S, L.lidH, L.boxD + 0.008 * S,
    0.024 * S, L.lidH * 0.66, 0.010 * S, { upAxis: '-y' }
  );
  const lidFrame = markNamedPart(makeMesh('pillbox_lid_frame', lidFrameGeo, matBody));
  lidFrame.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  // Translucent inspection window set cleanly on top of lid frame
  const lidWinGeo = makeRoundedBox(L.innerW, 0.012 * S, L.innerD * 0.72, 0.005 * S, 2, smoothVal);
  const lidWindow = markNamedPart(makeMesh('pillbox_lid_window', lidWinGeo, matLidGlass, false));
  lidWindow.position.set(0, L.lidH + 0.002 * S, L.boxD * 0.44);
  lidOffset.add(lidWindow);
  lidWinGeo.dispose();

  // Top-front day label header strip (ensures Top-Down view reads clearly as MON-SUN)
  const lidStripGeo = makeRoundedBox(L.boxW * 0.94, 0.010 * S, L.lidStripD, 0.004 * S, 1, 2.5);
  const lidStripMesh = markNamedPart(makeMesh('pillbox_lid_day_strip', lidStripGeo, matTray));
  lidStripMesh.position.set(0, L.lidH + 0.003 * S, L.boxD - L.lidStripD * 0.56);
  lidOffset.add(lidStripMesh);
  lidStripGeo.dispose();

  mountSurfaceDecal('pillbox_lid_days_decal', lidStripMesh, matFrontDaysDecal, [L.boxW * 0.88, L.lidStripD * 0.78], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Lid hinge knuckles interleaving with base knuckles
  const lidKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(knuckleW, 0.022 * S, 0.024 * S, 0.007 * S, 2, smoothVal));
  for (const [kIdx, kx] of [[-0.24, 1], [0.0, 2], [0.24, 3]]) {
    const kn = makeMesh(`pillbox_hinge_lid_${kx}`, lidKnuckleGeo, matBody);
    kn.position.set(kIdx * L.boxW, 0.004 * S, -0.006 * S);
    lidOffset.add(kn);
  }
  lidKnuckleGeo.dispose();

  // Lid interior sealing ribs aligned to compartment dividers
  const lidRibGeo = makeRoundedBox(L.dividerT * 0.9, 0.010 * S, L.innerD * 0.70, 0.002 * S, 1, 2.4);
  for (let i = 1; i < 7; i++) {
    const dx = -L.innerW * 0.5 + i * L.cellW;
    const rib = makeMesh(`pillbox_lid_rib_${i}`, lidRibGeo, matTray, false);
    rib.position.set(dx, L.lidH * 0.45, L.boxD * 0.44);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  // Front ergonomic flip-tab latch
  const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.024 * S, 0.028 * S, 0.008 * S, 2, smoothVal));
  const latchTab = markNamedPart(makeMesh('pillbox_lid_latch', latchTabGeo, matMetal));
  latchTab.position.set(0, 0.014 * S, L.boxD + 0.012 * S);
  lidOffset.add(latchTab);
  latchTabGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_pillbox_body',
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