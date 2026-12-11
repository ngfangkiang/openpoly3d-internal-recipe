// Asset: weekly_pill_case | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted G2 rounded weekly pill organizer with hollow recessed compartments, translucent hinged lid, push-latch & glossy pills.
// Rig: hinge_mechanism (lid_pivot, Zeroed Rest Pose) | Sockets: interior_socket, top_stack.

export const meta = {
  id: 'weekly_pill_case',
  name: 'Weekly Pill Case',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'medical_organizer', 'customizable_colorway'],
  sceneTags: ['pill_case', 'medical', 'organizer', 'travel', 'first_aid', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pill case compartment tray for small pickups or status VFX',
    top_stack: 'Top center of closed lid for stacking small pouches or travel props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_mint',
      options: ['clinical_mint', 'coral_travel', 'slate_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.84,
      min: 0.64,
      max: 1.04,
      step: 0.10
    },
    compartmentCount: {
      type: 'integer',
      group: 'structure',
      default: 7,
      min: 4,
      max: 7,
      step: 1
    },
    hasPills: {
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
      label: 'Clinical Mint 7-Day',
      values: { colorway: 'clinical_mint', accentColor: '', caseWidth: 0.84, compartmentCount: 7, hasPills: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty 4-Slot',
      values: { colorway: 'slate_pro', accentColor: '', caseWidth: 0.64, compartmentCount: 4, hasPills: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Open Travel Kit',
      values: { colorway: 'coral_travel', accentColor: '', caseWidth: 1.04, compartmentCount: 7, hasPills: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Reminder Case',
      values: { colorway: 'slate_pro', accentColor: '#00E5FF', caseWidth: 0.84, compartmentCount: 6, hasPills: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Mid-Size Empty Organizer',
      values: { colorway: 'coral_travel', accentColor: '#FF9E2C', caseWidth: 0.94, compartmentCount: 5, hasPills: false, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'travel_first_aid_pouch',
    'insulated_water_flask',
    'pocket_hand_sanitizer',
    'digital_thermometer_prop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_mint', 'coral_travel', 'slate_pro'], 'clinical_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.64, 1.04, 0.84);
  const compartmentCount = clampInt(options.compartmentCount, 4, 7, 7);
  const hasPills = options.hasPills !== undefined ? Boolean(options.hasPills) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, caseWidth, compartmentCount, hasPills, openAmount, nightMode
  });

  const PALETTES = {
    clinical_mint: { body: '#EBF4F2', rubber: '#3A8B7E', metal: '#B8C4D0', glass: '#AEE4EE', pillA: '#2F6FD6', pillB: '#FFF6E5', led: '#00E5FF' },
    coral_travel:  { body: '#FFF4EC', rubber: '#D95D4E', metal: '#D4A24C', glass: '#F4D8C6', pillA: '#FF9E2C', pillB: '#FFF6E5', led: '#FF9E2C' },
    slate_pro:     { body: '#3B424D', rubber: '#232830', metal: '#B8C4D0', glass: '#8FD3F4', pillA: '#C93B4B', pillB: '#EEF5FB', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_mint;
  const ledHex = resolveHex(accentColor, pal.led);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = 1.0;
  const caseW = caseWidth * S;
  const caseH = 0.20 * S;
  const caseD = 0.42 * S;
  const footH = 0.022 * S;
  const wallT = 0.032 * S;
  const lidH = 0.092 * S;
  const recessDepth = caseH * 0.76;
  const floorY = footH + caseH - recessDepth;
  const lidHingeY = footH + caseH;
  const lidHingeZ = -caseD * 0.5;
  const innerW = caseW - 2 * wallT;
  const innerD = caseD - 2 * wallT;
  const slotW = innerW / compartmentCount;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.6, 2.45);

  const L = strictLayout({
    S, caseW, caseH, caseD, footH, wallT, lidH, recessDepth,
    floorY, lidHingeY, lidHingeZ, innerW, innerD, slotW, smooth,
    compartmentCount, hasPills
  });

  const matBody = makeMat('mat_pillcase_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.45
  });
  const matRubber = makeMat('mat_pillcase_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_pillcase_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_pillcase_lid_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matPillA = makeMat('mat_pill_cap_a', 'cloth_accent', {
    color: pal.pillA, roughness: 0.16, metalness: 0.04, hdrClearcoat: 0.80
  });
  const matPillB = makeMat('mat_pill_cap_b', 'organic_skin', {
    color: pal.pillB, roughness: 0.48, metalness: 0.02
  });
  const matLed = makeMat('mat_pillcase_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_mint;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_pillcase_body) matByName.mat_pillcase_body.color.set(p.body);
    if (matByName.mat_pillcase_rubber) matByName.mat_pillcase_rubber.color.set(p.rubber);
    if (matByName.mat_pillcase_metal) matByName.mat_pillcase_metal.color.set(p.metal);
    if (matByName.mat_pillcase_lid_glass) matByName.mat_pillcase_lid_glass.color.set(p.glass);
    if (matByName.mat_pill_cap_a) matByName.mat_pill_cap_a.color.set(p.pillA);
    if (matByName.mat_pill_cap_b) matByName.mat_pill_cap_b.color.set(p.pillB);
    if (matByName.mat_pillcase_led) {
      matByName.mat_pillcase_led.color.set(gHex);
      setDayEmissive(matByName.mat_pillcase_led, gHex, 0.22);
      setNightEmissive(matByName.mat_pillcase_led, gHex, 1.40);
    }
  });

  const baseGeo = makeRecessedPanel(L.caseW, L.caseH, L.caseD, L.wallT, L.recessDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('pillcase_base_tray', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.caseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeRoundedBox(0.095 * S, L.footH + 0.010 * S, 0.085 * S, 0.010 * S, 2, L.smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pillcase_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.caseW * 0.5 - 0.085 * S), (L.footH + 0.010 * S) * 0.5, sz * (L.caseD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const bumperY = L.footH + 0.044 * S;
  const bumperFBGeo = makeRoundedBox(L.caseW + 0.018 * S, 0.032 * S, 0.016 * S, 0.006 * S, 2, L.smooth);
  const bumperLRGeo = makeRoundedBox(0.016 * S, 0.032 * S, L.caseD - 0.012 * S, 0.006 * S, 2, L.smooth);
  for (const sz of [-1, 1]) {
    const bandFB = makeMesh(`pillcase_bumper_${sz > 0 ? 'f' : 'b'}`, bumperFBGeo, matRubber);
    bandFB.position.set(0, bumperY, sz * (L.caseD * 0.5 + 0.004 * S));
    animGroup.add(bandFB);
  }
  for (const sx of [-1, 1]) {
    const bandLR = makeMesh(`pillcase_bumper_${sx > 0 ? 'l' : 'r'}`, bumperLRGeo, matRubber);
    bandLR.position.set(sx * (L.caseW * 0.5 + 0.004 * S), bumperY, 0);
    animGroup.add(bandLR);
  }
  bumperFBGeo.dispose();
  bumperLRGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.056 * S, 0.056 * S, 0.008 * S, 2, L.smooth));
  const loopGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const boss = makeMesh(`pillcase_side_boss_${tag}`, bossGeo, matRubber);
    boss.position.set(sx * (L.caseW * 0.5 + 0.004 * S), L.footH + L.caseH * 0.60, 0);
    const loop = makeMesh(`pillcase_lanyard_loop_${tag}`, loopGeo, matMetal);
    loop.rotation.y = Math.PI * 0.5;
    loop.position.set(sx * (L.caseW * 0.5 + 0.020 * S), L.footH + L.caseH * 0.60, 0);
    animGroup.add(boss, loop);
  }
  bossGeo.dispose();
  loopGeo.dispose();

  const latchHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.082 * S, 0.026 * S, 0.009 * S, 2, L.smooth));
  const latchHousing = markNamedPart(makeMesh('pillcase_latch_housing', latchHousingGeo, matRubber));
  latchHousing.position.set(0, L.footH + L.caseH * 0.62, L.caseD * 0.5 + 0.008 * S);
  const latchBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.044 * S, 0.024 * S, 0.008 * S, 2, L.smooth));
  const latchBtn = markNamedPart(makeMesh('pillcase_latch_button', latchBtnGeo, matMetal));
  latchBtn.position.set(0, L.footH + L.caseH * 0.62, L.caseD * 0.5 + 0.018 * S);
  const ledBarGeo = makeRoundedBox(0.072 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('pillcase_led_bar', ledBarGeo, matLed, false));
  ledBar.position.set(L.caseW * 0.28, L.footH + L.caseH * 0.66, L.caseD * 0.5 + 0.005 * S);
  animGroup.add(latchHousing, latchBtn, ledBar);
  latchHousingGeo.dispose();
  latchBtnGeo.dispose();
  ledBarGeo.dispose();

  const rearRibGeo = makeRoundedBox(L.caseW * 0.56, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (let ri = 0; ri < 3; ri++) {
    const rib = makeMesh(`pillcase_rear_grip_${ri + 1}`, rearRibGeo, matRubber);
    rib.position.set(0, L.footH + 0.078 * S + ri * 0.028 * S, -L.caseD * 0.5 - 0.004 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const rPin = 0.010 * S;
  const pinGeo = makeLatheProfile([[0, -0.055 * S], [rPin, -0.055 * S], [rPin, 0.055 * S], [0, 0.055 * S]], 10);
  const baseKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.036 * S, 0.034 * S, 0.008 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.caseW * 0.30);
    const knuckle = makeMesh(`pillcase_hinge_base_${tag}`, baseKnuckleGeo, matRubber);
    knuckle.position.set(hx, L.lidHingeY - 0.014 * S, L.lidHingeZ - 0.008 * S);
    const pin = makeMesh(`pillcase_hinge_pin_${tag}`, pinGeo, matMetal);
    pin.rotation.z = -Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(knuckle, pin);
  }
  pinGeo.dispose();
  baseKnuckleGeo.dispose();

  const matFrontBadge = makeCanvasDecal('mat_pillcase_front_badge', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1B2A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6BD4C4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E04F5F';
    ctx2d.fillRect(28, h * 0.5 - 10, 44, 20);
    ctx2d.fillRect(40, h * 0.5 - 22, 20, 44);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`${compartmentCount}-DAY RX`, 88, h * 0.52, w - 108);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.12 });
  mountSurfaceDecal('pillcase_front_badge', baseMesh, matFrontBadge, [0.165 * S, 0.058 * S], {
    face: '+z',
    offsetUV: [-L.caseW * 0.27, 0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const dividerH = L.recessDepth - 0.012 * S;
  const dividerGeo = makeRoundedBox(0.014 * S, dividerH, L.innerD - 0.006 * S, 0.004 * S, 1, 2.4);
  for (let di = 1; di < compartmentCount; di++) {
    const dx = -L.innerW * 0.5 + di * L.slotW;
    const divMesh = makeMesh(`pillcase_divider_${di}`, dividerGeo, matBody);
    divMesh.position.set(dx, L.floorY + dividerH * 0.5, 0);
    animGroup.add(divMesh);
  }
  dividerGeo.dispose();

  const pipGeo = makeRoundedBox(0.020 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  for (let si = 0; si < compartmentCount; si++) {
    const sx = -L.innerW * 0.5 + (si + 0.5) * L.slotW;
    const pip = makeMesh(`pillcase_slot_pip_${si + 1}`, pipGeo, matRubber);
    pip.position.set(sx, L.lidHingeY + 0.003 * S, L.caseD * 0.5 - L.wallT * 0.5);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  if (hasPills) {
    const rCap = Math.min(0.022 * S, L.slotW * 0.22);
    const capHalfLen = Math.min(0.032 * S, L.slotW * 0.30);
    const capHalfGeo = makeLatheProfile([
      [0, 0],
      [rCap, 0],
      [rCap, capHalfLen * 0.62],
      [rCap * 0.78, capHalfLen * 0.88],
      [0, capHalfLen]
    ], 10);
    const rTab = Math.min(0.025 * S, L.slotW * 0.26);
    const tabH = 0.016 * S;
    const tabGeo = makeLatheProfile([
      [0, 0],
      [rTab * 0.82, 0],
      [rTab, tabH * 0.28],
      [rTab, tabH * 0.72],
      [rTab * 0.82, tabH],
      [0, tabH]
    ], 12);

    for (let si = 0; si < compartmentCount; si++) {
      const slotCenterX = -L.innerW * 0.5 + (si + 0.5) * L.slotW;
      const yawJitter = (rand() - 0.5) * 0.45;

      const capA = makeMesh(`pill_cap_a_${si + 1}`, capHalfGeo, matPillA);
      capA.rotation.set(Math.PI * 0.5, 0, yawJitter);
      capA.position.set(slotCenterX, L.floorY + rCap + 0.001 * S, -0.042 * S);

      const capB = makeMesh(`pill_cap_b_${si + 1}`, capHalfGeo, matPillB);
      capB.rotation.set(-Math.PI * 0.5, 0, -yawJitter);
      capB.position.set(slotCenterX, L.floorY + rCap + 0.001 * S, -0.042 * S);

      const tab = makeMesh(`pill_tablet_${si + 1}`, tabGeo, matPillB);
      tab.position.set(slotCenterX + (rand() - 0.5) * L.slotW * 0.14, L.floorY + 0.001 * S, 0.068 * S);
      tab.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);

      animGroup.add(capA, capB, tab);
    }
    capHalfGeo.dispose();
    tabGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.78, 0, 0] });

  const frameRimW = 0.048 * S;
  const lidFrontBarGeo = makeRoundedBox(L.caseW, L.lidH, frameRimW, 0.014 * S, 2, L.smooth);
  const lidBackBarGeo = makeRoundedBox(L.caseW, L.lidH, frameRimW, 0.014 * S, 2, L.smooth);
  const lidSideBarGeo = makeRoundedBox(frameRimW, L.lidH, L.caseD - frameRimW * 1.7, 0.014 * S, 2, L.smooth);

  const lidFrontBar = markNamedPart(makeMesh('pillcase_lid_frame_f', lidFrontBarGeo, matBody));
  lidFrontBar.position.set(0, L.lidH * 0.5, L.caseD - frameRimW * 0.5);
  const lidBackBar = makeMesh('pillcase_lid_frame_b', lidBackBarGeo, matBody);
  lidBackBar.position.set(0, L.lidH * 0.5, frameRimW * 0.5);
  lidOffset.add(lidFrontBar, lidBackBar);

  for (const sx of [-1, 1]) {
    const sideBar = makeMesh(`pillcase_lid_frame_${sx > 0 ? 'l' : 'r'}`, lidSideBarGeo, matBody);
    sideBar.position.set(sx * (L.caseW * 0.5 - frameRimW * 0.5), L.lidH * 0.5, L.caseD * 0.5);
    lidOffset.add(sideBar);
  }
  lidFrontBarGeo.dispose();
  lidBackBarGeo.dispose();
  lidSideBarGeo.dispose();

  const winW = L.caseW - frameRimW * 1.82;
  const winD = L.caseD - frameRimW * 1.82;
  const winGeo = makeRoundedBox(winW, 0.016 * S, winD, 0.006 * S, 2, 2.5);
  const winMesh = markNamedPart(makeMesh('pillcase_lid_window', winGeo, matGlass, false));
  winMesh.position.set(0, L.lidH - 0.016 * S, L.caseD * 0.5);
  lidOffset.add(winMesh);
  winGeo.dispose();

  const claspLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.022 * S, 0.007 * S, 2, L.smooth));
  const claspLip = markNamedPart(makeMesh('pillcase_lid_clasp', claspLipGeo, matMetal));
  claspLip.position.set(0, 0.022 * S, L.caseD + 0.008 * S);
  lidOffset.add(claspLip);
  claspLipGeo.dispose();

  const lidLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.032 * S, 0.008 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`pillcase_lid_hinge_lug_${sx > 0 ? 'l' : 'r'}`, lidLugGeo, matBody);
    lug.position.set(sx * (L.caseW * 0.30), 0.016 * S, -0.006 * S);
    lidOffset.add(lug);
  }
  lidLugGeo.dispose();

  const DAY_LABELS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].slice(0, compartmentCount);
  const matTopDays = makeCanvasDecal('mat_pillcase_days_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2A32';
    ctx2d.fillRect(0, 0, w, h);
    const colW = w / DAY_LABELS.length;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < DAY_LABELS.length; i++) {
      const cx = (i + 0.5) * colW;
      ctx2d.fillStyle = i % 2 === 0 ? '#FFFFFF' : '#8FD3F4';
      ctx2d.fillText(DAY_LABELS[i], cx, h * 0.52, colW - 10);
      if (i > 0) {
        ctx2d.fillStyle = '#4A5B68';
        ctx2d.fillRect(i * colW - 1, 14, 2, h - 28);
      }
    }
  }, { width: 512, height: 64, roughness: 0.30, metalness: 0.10 });
  mountSurfaceDecal('pillcase_lid_days_strip', lidFrontBar, matTopDays, [L.innerW * 0.96, frameRimW * 0.68], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.floorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_pillcase_body',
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