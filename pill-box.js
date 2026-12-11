// Asset: pill_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi clinical/smart 7-day hinged pill organizer with hollow recessed cavity,
// removable compartment dividers, two-tone capsules & scored tablets, clear lid window, and reminder LED.

export const meta = {
  id: 'pill_box',
  name: 'Stylized Pill Box',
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
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'smart_reminder_glow'],
  sceneTags: ['pill_box', 'medical', 'clinical', 'organizer', 'container', 'prop', 'pharmacy', 'capsule'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of pill organizer tray for small medical pickups or status VFX',
    top_stack: 'Top center of closed lid for stacking bottles or small desk props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_mint',
      options: ['clinical_mint', 'apothecary_coral', 'midnight_smart']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.34,
      max: 0.62,
      step: 0.02
    },
    compartmentCount: {
      type: 'number',
      group: 'structure',
      default: 7,
      min: 3,
      max: 7,
      step: 2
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
      label: 'Clinical Mint 7-Day',
      values: { colorway: 'clinical_mint', accentColor: '', boxWidth: 0.48, compartmentCount: 7, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket 3-Slot Coral',
      values: { colorway: 'apothecary_coral', accentColor: '', boxWidth: 0.34, compartmentCount: 3, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Deluxe Smart Organizer',
      values: { colorway: 'midnight_smart', accentColor: '', boxWidth: 0.62, compartmentCount: 7, openAmount: 0.6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Dose Reminder',
      values: { colorway: 'midnight_smart', accentColor: '#00E5FF', boxWidth: 0.50, compartmentCount: 5, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide 5-Day Apothecary',
      values: { colorway: 'apothecary_coral', accentColor: '#FF9E2C', boxWidth: 0.56, compartmentCount: 5, openAmount: 0.3, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'medicine_bottle',
    'first_aid_kit',
    'digital_thermometer',
    'smart_health_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_mint', 'apothecary_coral', 'midnight_smart'], 'clinical_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.34, 0.62, 0.48);
  const rawSlots = clampInt(options.compartmentCount, 3, 7, 7);
  const compartmentCount = rawSlots <= 3 ? 3 : (rawSlots <= 5 ? 5 : 7);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, compartmentCount, openAmount, nightMode, scale: scaleVal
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
    clinical_mint:    { body: '#E8F4F2', tray: '#FFFDF7', grip: '#4A9E8F', metal: '#B8C4D0', glass: '#B5E8F7', capA: '#E85D75', capB: '#FFF6E5', tablet: '#F5D76E', led: '#00E5FF', cross: '#D9485B' },
    apothecary_coral: { body: '#F7E7DC', tray: '#FFF8F0', grip: '#D96B52', metal: '#D4A24C', glass: '#C7E6F5', capA: '#2F6FD6', capB: '#FFF6E5', tablet: '#8CD790', led: '#FF9E2C', cross: '#C93B4B' },
    midnight_smart:   { body: '#363E4A', tray: '#DCE3EC', grip: '#242933', metal: '#9AA7B8', glass: '#8FD3F4', capA: '#3B8C5A', capB: '#FFF6E5', tablet: '#FF9E66', led: '#00E5FF', cross: '#00C8E0' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_mint;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.088 * S;
  const baseD = 0.165 * S;
  const footH = 0.012 * S;
  const wallT = 0.014 * S;
  const cavityDepth = baseH * 0.76;
  const cavityFloorY = footH + baseH - cavityDepth;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const lidW = baseW + 0.004 * S;
  const lidD = baseD + 0.004 * S;
  const lidH = 0.032 * S;
  const railW = 0.018 * S;
  const railD = 0.022 * S;
  const bevel = 0.006 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const slotW = innerW / compartmentCount;
  const rCap = Math.min(0.0085 * S, slotW * 0.16);
  const rTab = Math.min(0.0115 * S, slotW * 0.21);
  const rPin = 0.0065 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, cavityDepth, cavityFloorY,
    innerW, innerD, lidW, lidD, lidH, railW, railD, bevel,
    lidHingeY, lidHingeZ, compartmentCount, slotW, rCap, rTab, rPin
  });

  const smoothBody = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_pillbox_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, weathering: 'none'
  });
  const matTray = makeMat('mat_pillbox_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.54, metalness: 0.02, weathering: 'none'
  });
  const matGrip = makeMat('mat_pillbox_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_pillbox_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_pillbox_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matCapA = makeMat('mat_pill_cap_a', 'organic_skin', {
    color: pal.capA, roughness: 0.18, metalness: 0.04
  });
  const matCapB = makeMat('mat_pill_cap_b', 'primary_surface', {
    color: pal.capB, roughness: 0.20, metalness: 0.04
  });
  const matTablet = makeMat('mat_pill_tablet', 'secondary_trim', {
    color: pal.tablet, roughness: 0.78, metalness: 0.02
  });
  const matCross = makeMat('mat_pillbox_cross', 'cloth_accent', {
    color: pal.cross, roughness: 0.34, metalness: 0.08
  });
  const matLed = makeMat('mat_pillbox_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_mint;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_pillbox_body) matByName.mat_pillbox_body.color.set(p.body);
    if (matByName.mat_pillbox_tray) matByName.mat_pillbox_tray.color.set(p.tray);
    if (matByName.mat_pillbox_grip) matByName.mat_pillbox_grip.color.set(p.grip);
    if (matByName.mat_pillbox_metal) matByName.mat_pillbox_metal.color.set(p.metal);
    if (matByName.mat_pillbox_glass) matByName.mat_pillbox_glass.color.set(p.glass);
    if (matByName.mat_pill_cap_a) matByName.mat_pill_cap_a.color.set(p.capA);
    if (matByName.mat_pill_cap_b) matByName.mat_pill_cap_b.color.set(p.capB);
    if (matByName.mat_pill_tablet) matByName.mat_pill_tablet.color.set(p.tablet);
    if (matByName.mat_pillbox_cross) matByName.mat_pillbox_cross.color.set(p.cross);
    if (matByName.mat_pillbox_led) {
      matByName.mat_pillbox_led.color.set(lHex);
      setDayEmissive(matByName.mat_pillbox_led, lHex, 0.22);
      setNightEmissive(matByName.mat_pillbox_led, lHex, 1.45);
    }
  });

  // 1. Hollow Recessed Base Shell (+Y cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, L.bevel, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('pillbox_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Inner tray floor liner seated cleanly above cavity bottom
  const linerH = 0.005 * S;
  const linerGeo = makeRoundedBox(L.innerW - 0.004 * S, linerH, L.innerD - 0.004 * S, 0.002 * S, 1, 2.6);
  const linerMesh = makeMesh('pillbox_tray_liner', linerGeo, matTray);
  linerMesh.position.set(0, L.cavityFloorY + linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // 2. Non-slip Rubber Feet (floor-resting at y = 0, embedded into base underside)
  const footGeo = makeRoundedBox(0.042 * S, L.footH + 0.004 * S, 0.036 * S, 0.005 * S, 1, 2.3);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pillbox_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGrip);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), (L.footH + 0.004 * S) * 0.5, sz * (L.baseD * 0.5 - 0.030 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 3. Side Silicone Grip Bumpers + Tactile Ribs (Left & Right flanks)
  const gripGeo = makeRoundedBox(0.016 * S, L.baseH * 0.62, L.baseD * 0.72, 0.005 * S, 2, smoothBody);
  const gripRibGeo = makeRoundedBox(0.006 * S, L.baseH * 0.44, 0.009 * S, 0.002 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const grip = markNamedPart(makeMesh(`pillbox_grip_${tag}`, gripGeo, matGrip));
    grip.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(grip);

    for (const [rIdx, rz] of [[-0.032, -1], [0, 0], [0.032, 1]].map(([zOff, idx]) => [idx + 2, zOff * S])) {
      const rib = makeMesh(`pillbox_grip_rib_${tag}_${rIdx}`, gripRibGeo, matBody);
      rib.position.set(sx * (L.baseW * 0.5 + 0.011 * S), L.footH + L.baseH * 0.48, rz);
      animGroup.add(rib);
    }
  }
  gripGeo.dispose();
  gripRibGeo.dispose();

  // 4. Front Push-Button Clasp, Smart Reminder LED Bar & Embossed Medical Cross (+Z Hero Face)
  const claspPts = [
    [-0.036 * S, 0.024 * S], [0.036 * S, 0.024 * S],
    [0.032 * S, -0.022 * S], [0, -0.028 * S], [-0.032 * S, -0.022 * S]
  ];
  const claspHousingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(claspPts, 0.016 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const claspHousing = markNamedPart(makeMesh('pillbox_clasp_housing', claspHousingGeo, matMetal));
  claspHousing.position.set(0, L.footH + L.baseH * 0.58, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(claspHousing);
  claspHousingGeo.dispose();

  const btnGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.3);
  const claspBtn = markNamedPart(makeMesh('pillbox_clasp_button', btnGeo, matGrip));
  claspBtn.position.set(0, L.footH + L.baseH * 0.56, L.baseD * 0.5 + 0.014 * S);
  animGroup.add(claspBtn);
  btnGeo.dispose();

  const ledGeo = makeRoundedBox(0.036 * S, 0.0065 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('pillbox_led_bar', ledGeo, matLed, false));
  ledBar.position.set(0, L.footH + L.baseH * 0.26, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(ledBar);
  ledGeo.dispose();

  // Embossed medical cross on front-right (+X) face
  const crossX = L.baseW * 0.30;
  const crossY = L.footH + L.baseH * 0.52;
  const crossZ = L.baseD * 0.5 + 0.005 * S;
  const crossVGeo = makeRoundedBox(0.011 * S, 0.034 * S, 0.009 * S, 0.0025 * S, 1, 2.4);
  const crossHGeo = makeRoundedBox(0.034 * S, 0.011 * S, 0.008 * S, 0.0025 * S, 1, 2.4);
  const crossV = markNamedPart(makeMesh('pillbox_cross_v', crossVGeo, matCross));
  crossV.position.set(crossX, crossY, crossZ);
  animGroup.add(crossV);
  const crossH = makeMesh('pillbox_cross_h', crossHGeo, matCross);
  crossH.position.set(crossX, crossY, crossZ - 0.001 * S);
  animGroup.add(crossH);
  crossVGeo.dispose();
  crossHGeo.dispose();

  // Front-left crisp typography decal (unobstructed by centered clasp)
  const matFrontDecal = makeCanvasDecal('mat_pillbox_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24303C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#58C4B8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DAILY DOSE', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#9FE2DB';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText(`${compartmentCount}-SLOT RX`, w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.12 });
  mountSurfaceDecal('pillbox_front_label', baseMesh, matFrontDecal, [Math.min(0.105 * S, L.baseW * 0.26), 0.044 * S], {
    face: '+z',
    offsetUV: [-L.baseW * 0.28, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear Back-3/4 Polish: Twin Hinge Knuckles, Pin Caps, Recessed Spec Plate & USB-C Sync Port (-Z Face)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const pinGeo = makeLatheProfile([
    [0, -0.027 * S],
    [L.rPin * 0.85, -0.027 * S],
    [L.rPin, -0.023 * S],
    [L.rPin, 0.023 * S],
    [L.rPin * 0.85, 0.027 * S],
    [0, 0.027 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.baseW * 0.28);
    const knuckle = makeMesh(`pillbox_hinge_knuckle_${tag}`, knuckleGeo, matMetal);
    knuckle.position.set(hx, L.lidHingeY - 0.007 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`pillbox_hinge_pin_${tag}`, pinGeo, matMetal);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(pin);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  const rearPlateGeo = makeRecessedPanel(L.baseW * 0.36, L.baseH * 0.48, 0.012 * S, 0.007 * S, 0.004 * S, 0.002 * S, { upAxis: '-z' });
  const rearPlate = markNamedPart(makeMesh('pillbox_rear_plate', rearPlateGeo, matMetal));
  rearPlate.position.set(0, L.footH + L.baseH * 0.44, -L.baseD * 0.5 - 0.002 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const portGeo = makeRoundedBox(0.024 * S, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const portMesh = makeMesh('pillbox_sync_port', portGeo, matGrip);
  portMesh.position.set(0, L.footH + L.baseH * 0.44, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(portMesh);
  portGeo.dispose();

  // 6. Removable Compartment Dividers & Sculpted Pills / Two-Tone Capsules
  const divThick = 0.006 * S;
  const divH = L.cavityDepth * 0.84;
  const divGeo = makeRoundedBox(divThick, divH, L.innerD - 0.006 * S, 0.002 * S, 1, 2.5);
  for (let i = 1; i < L.compartmentCount; i++) {
    const dx = -L.innerW * 0.5 + i * L.slotW;
    const divider = makeMesh(`pillbox_divider_${i}`, divGeo, matTray);
    divider.position.set(dx, L.cavityFloorY + linerH + divH * 0.5 - 0.002 * S, 0);
    animGroup.add(divider);
  }
  divGeo.dispose();

  // Watertight half-capsule shell via makeLatheProfile (strictly closed [0, y0] .. [0, y1])
  const capHalfLen = L.rCap * 1.65;
  const capHalfPts = [[0, 0], [L.rCap, 0], [L.rCap, capHalfLen * 0.52]];
  for (let k = 1; k <= 5; k++) {
    const a = (k / 5) * (Math.PI * 0.5);
    capHalfPts.push([L.rCap * Math.cos(a), capHalfLen * 0.52 + L.rCap * Math.sin(a)]);
  }
  capHalfPts.push([0, capHalfLen * 0.52 + L.rCap]);
  const capHalfAGeo = makeLatheProfile(capHalfPts, 10);

  const capHalfBPts = [[0, -(capHalfLen * 0.52 + L.rCap)]];
  for (let k = 4; k >= 0; k--) {
    const a = (k / 5) * (Math.PI * 0.5);
    capHalfBPts.push([L.rCap * 0.98 * Math.cos(a), -(capHalfLen * 0.52 + L.rCap * 0.98 * Math.sin(a))]);
  }
  capHalfBPts.push([L.rCap * 0.98, 0.001 * S], [0, 0.001 * S]);
  const capHalfBGeo = makeLatheProfile(capHalfBPts, 10);

  const tabH = L.rTab * 0.62;
  const tabGeo = makeLatheProfile([
    [0, -tabH * 0.5],
    [L.rTab * 0.84, -tabH * 0.5],
    [L.rTab, -tabH * 0.24],
    [L.rTab, tabH * 0.24],
    [L.rTab * 0.84, tabH * 0.5],
    [0, tabH * 0.5]
  ], 12);

  const floorTopY = L.cavityFloorY + linerH;
  for (let i = 0; i < L.compartmentCount; i++) {
    const cx = -L.innerW * 0.5 + (i + 0.5) * L.slotW;
    const yawA = (rand() - 0.5) * 0.55;
    const tiltA = (rand() - 0.5) * 0.12;
    const capZ1 = -L.innerD * 0.22 + (rand() - 0.5) * 0.008 * S;
    const capGroup1 = new THREE.Group();
    capGroup1.name = `pill_capsule_${i + 1}_a`;
    capGroup1.position.set(cx + (rand() - 0.5) * (L.slotW * 0.14), floorTopY + L.rCap, capZ1);
    capGroup1.rotation.set(Math.PI * 0.5 + tiltA, yawA, 0.15);
    capGroup1.add(makeMesh(`pill_cap_${i + 1}_top`, capHalfAGeo, matCapA));
    capGroup1.add(makeMesh(`pill_cap_${i + 1}_bot`, capHalfBGeo, matCapB));
    animGroup.add(capGroup1);

    // Scored round tablet in front half of slot
    const tabZ = L.innerD * 0.22 + (rand() - 0.5) * 0.008 * S;
    const tabMesh = makeMesh(`pill_tablet_${i + 1}`, tabGeo, matTablet);
    tabMesh.position.set(cx + (rand() - 0.5) * (L.slotW * 0.16), floorTopY + tabH * 0.5, tabZ);
    tabMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
    animGroup.add(tabMesh);

    // Second stacked capsule in alternating compartments for organic fullness
    if (i % 2 === 0) {
      const capGroup2 = new THREE.Group();
      capGroup2.name = `pill_capsule_${i + 1}_b`;
      capGroup2.position.set(cx, floorTopY + L.rCap * 2.55, capZ1 + 0.010 * S);
      capGroup2.rotation.set(Math.PI * 0.5 + 0.14, -yawA * 0.8 + 0.35, -0.18);
      capGroup2.add(makeMesh(`pill_cap2_${i + 1}_top`, capHalfAGeo, matCapA));
      capGroup2.add(makeMesh(`pill_cap2_${i + 1}_bot`, capHalfBGeo, matCapB));
      animGroup.add(capGroup2);
    }
  }
  capHalfAGeo.dispose();
  capHalfBGeo.dispose();
  tabGeo.dispose();

  // 7. Articulated Hinged Lid (Zeroed Rest Pose on lid_pivot; preview openAngle in lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  // Perimeter lid frame (hollow underneath so interior pills never clip when closed)
  const fbRailGeo = makeRoundedBox(L.lidW, L.lidH, L.railD, L.bevel * 0.8, 2, smoothBody);
  const lidFrontRail = markNamedPart(makeMesh('pillbox_lid_front_rail', fbRailGeo, matBody));
  lidFrontRail.position.set(0, L.lidH * 0.5, L.lidD - L.railD * 0.5);
  lidOffset.add(lidFrontRail);

  const lidRearRail = makeMesh('pillbox_lid_rear_rail', fbRailGeo, matBody);
  lidRearRail.position.set(0, L.lidH * 0.5, L.railD * 0.5);
  lidOffset.add(lidRearRail);
  fbRailGeo.dispose();

  // Left/right rails inset in height by 0.004 * S to guarantee zero coplanar Z-fighting with front/rear rails
  const sideRailGeo = makeRoundedBox(L.railW, L.lidH - 0.004 * S, L.lidD - L.railD * 2 + 0.008 * S, L.bevel * 0.6, 1, smoothBody);
  for (const sx of [-1, 1]) {
    const sideRail = makeMesh(`pillbox_lid_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matBody);
    sideRail.position.set(sx * (L.lidW * 0.5 - L.railW * 0.5), L.lidH * 0.5, L.lidD * 0.5);
    lidOffset.add(sideRail);
  }
  sideRailGeo.dispose();

  // Translucent top viewing window inset cleanly at upper rim of lid frame
  const winW = L.lidW - L.railW * 2 + 0.008 * S;
  const winD = L.lidD - L.railD * 2 + 0.008 * S;
  const winThick = 0.009 * S;
  const winGeo = makeRoundedBox(winW, winThick, winD, 0.003 * S, 2, 2.4);
  const lidWindow = markNamedPart(makeMesh('pillbox_lid_window', winGeo, matGlass, false));
  lidWindow.position.set(0, L.lidH - winThick * 0.5 - 0.002 * S, L.lidD * 0.5);
  lidOffset.add(lidWindow);
  winGeo.dispose();

  // Lid front metallic catch tongue + twin rear hinge ears + top grip ribs
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const lidCatch = markNamedPart(makeMesh('pillbox_lid_catch', catchGeo, matMetal));
  lidCatch.position.set(0, 0.002 * S, L.lidD + 0.003 * S);
  lidOffset.add(lidCatch);
  catchGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`pillbox_lid_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matMetal);
    ear.position.set(sx * (L.baseW * 0.28), 0.007 * S, -0.004 * S);
    lidOffset.add(ear);
  }
  earGeo.dispose();

  // Day-of-week index strip decal mounted on lid front rail (+Y face)
  const dayLabels = L.compartmentCount === 7
    ? ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
    : (L.compartmentCount === 5 ? ['MON', 'TUE', 'WED', 'THU', 'FRI'] : ['AM', 'NOON', 'PM']);
  const matDayDecal = makeCanvasDecal('mat_pillbox_day_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3542';
    ctx2d.fillRect(0, 0, w, h);
    const cellW = w / dayLabels.length;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < dayLabels.length; i++) {
      if (i > 0) {
        ctx2d.strokeStyle = '#526275';
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.moveTo(i * cellW, 10);
        ctx2d.lineTo(i * cellW, h - 10);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = i % 2 === 0 ? '#FFFFFF' : '#9FE2DB';
      ctx2d.fillText(dayLabels[i], (i + 0.5) * cellW, h * 0.52, cellW - 10);
    }
  }, { width: 512, height: 64, roughness: 0.36, metalness: 0.10 });
  mountSurfaceDecal('pillbox_day_strip', lidFrontRail, matDayDecal, [L.innerW * 0.94, L.railD * 0.64], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, floorTopY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.lidD * 0.5], [0, 0, 0], {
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