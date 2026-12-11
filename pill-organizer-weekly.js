// Asset: pill_organizer_weekly | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical weekly 7-day pill organizer with articulated flip-top lid, color-coded day bays, sculpted pills & optional smart reminder dock.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'pill_organizer_weekly',
  name: 'Weekly Pill Organizer',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.22,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_container', 'medical_prop', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'pill', 'organizer', 'weekly', 'health', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside center compartment cavity for small medical pickups or status VFX',
    top_stack: 'Top center of closed lid assembly for stacking lightweight clinic props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rainbow_clinic',
      options: ['rainbow_clinic', 'nordic_pastel', 'slate_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    organizerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.36,
      step: 0.02
    },
    hasSmartDock: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Clinical Rainbow Smart Case',
      values: {
        colorway: 'rainbow_clinic',
        accentColor: '',
        organizerWidth: 0.28,
        hasSmartDock: true,
        hasPills: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Empty Travel Case',
      values: {
        colorway: 'slate_pro',
        accentColor: '',
        organizerWidth: 0.22,
        hasSmartDock: false,
        hasPills: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Wide Open Full Week Case',
      values: {
        colorway: 'rainbow_clinic',
        accentColor: '',
        organizerWidth: 0.36,
        hasSmartDock: true,
        hasPills: true,
        openAmount: 0.7,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Dose Reminder Alert',
      values: {
        colorway: 'slate_pro',
        accentColor: '#00E5FF',
        organizerWidth: 0.30,
        hasSmartDock: true,
        hasPills: true,
        openAmount: 0.4,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Portable Filled Travel Strip',
      values: {
        colorway: 'nordic_pastel',
        accentColor: '#FF9E2C',
        organizerWidth: 0.32,
        hasSmartDock: false,
        hasPills: true,
        openAmount: 0.5,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'clinic_medicine_bottle',
    'digital_thermometer_case',
    'first_aid_wall_kit',
    'hospital_bedside_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rainbow_clinic', 'nordic_pastel', 'slate_pro'], 'rainbow_clinic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const organizerWidth = clamp(options.organizerWidth, 0.22, 0.36, 0.28);
  const hasSmartDock = options.hasSmartDock !== undefined ? Boolean(options.hasSmartDock) : true;
  const hasPills = options.hasPills !== undefined ? Boolean(options.hasPills) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, organizerWidth, hasSmartDock, hasPills, openAmount, nightMode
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
    rainbow_clinic: {
      shell: '#F3F6FA',
      dock: '#DCE4EE',
      steel: '#B8C4D0',
      rubber: '#3A414A',
      glass: '#D9F1FC',
      led: '#00E5FF',
      days: ['#E05263', '#F28F3B', '#EBC334', '#4CAF70', '#3C8DAD', '#5B6DCD', '#9B5DE5']
    },
    nordic_pastel: {
      shell: '#FAF6F0',
      dock: '#E5DDD2',
      steel: '#C8B8A2',
      rubber: '#525964',
      glass: '#E9F4F0',
      led: '#FF9E2C',
      days: ['#E8998D', '#F2B880', '#EEDB8B', '#9CC5A1', '#88B8C9', '#9BA4D9', '#C7A2CB']
    },
    slate_pro: {
      shell: '#38404B',
      dock: '#272D36',
      steel: '#B8C4D0',
      rubber: '#1E2229',
      glass: '#A4D4EC',
      led: '#00E5FF',
      days: ['#D64550', '#DE7C3E', '#D4A24C', '#3B8C5A', '#2F6FD6', '#5664B8', '#8A56AC']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rainbow_clinic;
  const ledHex = resolveHex(accentColor, pal.led);

  const dayCount = 7;
  const footH = 0.004;
  const dockH = hasSmartDock ? 0.022 : 0.0;
  const dockPadX = 0.016;
  const dockFrontLip = 0.026;
  const dockRearPad = 0.010;
  const caseW = organizerWidth;
  const caseD = 0.092;
  const caseH = 0.036;
  const wallT = 0.007;
  const cavityDepth = 0.027;
  const dockW = caseW + dockPadX * 2;
  const dockD = caseD + dockFrontLip + dockRearPad;
  const caseOffsetZ = hasSmartDock ? (dockRearPad - dockFrontLip) * 0.5 : 0.0;
  const caseBottomY = hasSmartDock ? footH + dockH - 0.004 : footH;
  const cavityFloorY = caseBottomY + (caseH - cavityDepth);
  const lidHingeY = caseBottomY + caseH;
  const lidHingeZ = caseOffsetZ - caseD * 0.5;
  const innerW = caseW - wallT * 2;
  const innerD = caseD - wallT * 2;
  const dividerT = 0.0036;
  const slotPitch = innerW / dayCount;
  const slotClearW = slotPitch - dividerT;
  const lidThick = 0.009;
  const rPin = 0.0028;

  const L = strictLayout({
    dayCount, footH, dockH, dockPadX, dockFrontLip, dockRearPad,
    caseW, caseD, caseH, wallT, cavityDepth, dockW, dockD,
    caseOffsetZ, caseBottomY, cavityFloorY, lidHingeY, lidHingeZ,
    innerW, innerD, dividerT, slotPitch, slotClearW, lidThick, rPin
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.40, metalness: 0.04
  });
  const matDock = makeMat('mat_dock_body', 'secondary_trim', {
    color: pal.dock, roughness: 0.64, metalness: 0.05, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_rubber_foot', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.0, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_hinge_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lid_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
  });
  const matLed = makeMat('mat_led_glow', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const dayMats = [];
  for (let i = 0; i < L.dayCount; i++) {
    dayMats.push(makeMat(`mat_day_band_${i}`, 'cloth_accent', {
      color: pal.days[i], roughness: 0.44, metalness: 0.04
    }));
  }

  const matPillWhite = makeMat('mat_pill_white', 'primary_surface', { color: '#F8F9FB', roughness: 0.76, metalness: 0.0 });
  const matPillCapA = makeMat('mat_pill_cap_a', 'cloth_accent', { color: '#D64550', roughness: 0.18, metalness: 0.06 });
  const matPillCapB = makeMat('mat_pill_cap_b', 'cloth_accent', { color: '#2F6FD6', roughness: 0.18, metalness: 0.06 });
  const matPillGel = makeMat('mat_pill_gel', 'organic_skin', { color: '#F2A93B', roughness: 0.14, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rainbow_clinic;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_dock_body) matByName.mat_dock_body.color.set(p.dock);
    if (matByName.mat_hinge_steel) matByName.mat_hinge_steel.color.set(p.steel);
    if (matByName.mat_rubber_foot) matByName.mat_rubber_foot.color.set(p.rubber);
    if (matByName.mat_lid_glass) matByName.mat_lid_glass.color.set(p.glass);
    for (let i = 0; i < 7; i++) {
      if (matByName[`mat_day_band_${i}`]) matByName[`mat_day_band_${i}`].color.set(p.days[i]);
    }
    if (matByName.mat_led_glow) {
      matByName.mat_led_glow.color.set(gHex);
      setDayEmissive(matByName.mat_led_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_led_glow, gHex, 1.45);
    }
  });

  // 1. Non-slip rubber feet (on dock or directly under standalone case)
  const footSpanX = hasSmartDock ? L.dockW * 0.5 - 0.022 : L.caseW * 0.5 - 0.020;
  const footSpanZ = hasSmartDock ? L.dockD * 0.5 - 0.018 : L.caseD * 0.5 - 0.016;
  const footGeo = makeLatheProfile([[0, 0], [0.0085, 0], [0.0095, L.footH], [0, L.footH]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      f.position.set(sx * footSpanX, 0, sz * footSpanZ);
      animGroup.add(f);
    }
  }
  footGeo.dispose();

  // 2. Optional Smart Reminder Dock (with OLED schedule screen, snooze button, LED bar & rear USB-C bay)
  if (hasSmartDock) {
    const dockGeo = bakeConvexEdgeHighlight(
      makeRecessedPanel(L.dockW, L.dockH, L.dockD, 0.014, 0.006, 0.004, { upAxis: '+y' })
    );
    const dockMesh = markNamedPart(makeMesh('smart_reminder_dock', dockGeo, matDock));
    dockMesh.position.set(0, L.footH + L.dockH * 0.5, 0);
    animGroup.add(dockMesh);
    dockGeo.dispose();

    const bezelW = Math.min(0.115, L.caseW * 0.42);
    const bezelH = 0.013;
    const screenBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(bezelW, bezelH, 0.005, 0.0018, 2, smooth));
    const screenBezel = markNamedPart(makeMesh('dock_screen_bezel', screenBezelGeo, matRubber));
    mountOnBounds(screenBezel, dockMesh, '+z', 0.0015, [0, 0, 0], animGroup);
    screenBezelGeo.dispose();

    const matScreenDecal = makeCanvasDecal('mat_dock_oled_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0B131E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E3A52';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 54px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('08:00 AM', 18, h * 0.48, w * 0.56);
      ctx2d.fillStyle = '#56E39F';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'right';
      ctx2d.fillText('WED DOSE', w - 18, h * 0.48, w * 0.36);
    }, {
      width: 512, height: 128, roughness: 0.14, metalness: 0.05,
      transparent: false,
      dayEmissive: '#8CEEFF', dayEmissiveIntensity: 0.32,
      nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('dock_oled_screen', screenBezel, matScreenDecal, [bezelW * 0.90, bezelH * 0.78], {
      face: '+z', surfaceOffset: 0.0018, parent: animGroup
    });

    const ledStripGeo = makeRoundedBox(L.caseW * 0.18, 0.0042, 0.0038, 0.0014, 1, 2.5);
    const ledStrip = markNamedPart(makeMesh('dock_led_indicator', ledStripGeo, matLed, false));
    ledStrip.position.set(-L.dockW * 0.34, L.footH + L.dockH * 0.52, L.dockD * 0.5 + 0.0005);
    animGroup.add(ledStrip);
    ledStripGeo.dispose();

    const rBtn = 0.0068;
    const btnGeo = makeLatheProfile([[0, 0], [rBtn, 0], [rBtn, 0.0045], [rBtn * 0.82, 0.0058], [0, 0.0058]], 14);
    const snoozeBtn = markNamedPart(makeMesh('dock_snooze_button', btnGeo, matSteel));
    snoozeBtn.position.set(L.dockW * 0.36, L.footH + L.dockH - 0.001, L.dockD * 0.5 - 0.013);
    animGroup.add(snoozeBtn);
    btnGeo.dispose();

    const rearBayGeo = makeRecessedPanel(0.052, 0.013, 0.006, 0.003, 0.0035, 0.0012, { upAxis: '-z' });
    const rearBay = markNamedPart(makeMesh('dock_rear_service_bay', rearBayGeo, matRubber));
    rearBay.position.set(0, L.footH + L.dockH * 0.5, -L.dockD * 0.5 + 0.001);
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const usbRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015, 0.0065, 0.004, 0.0018, 1, 2.4));
    const usbRim = makeMesh('dock_usbc_port_bezel', usbRimGeo, matSteel);
    usbRim.position.set(0, L.footH + L.dockH * 0.5, -L.dockD * 0.5 - 0.0005);
    animGroup.add(usbRim);
    usbRimGeo.dispose();

    const louverGeo = makeRoundedBox(0.024, 0.0024, 0.0028, 0.0008, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (const dy of [-0.0032, 0.0032]) {
        const vent = makeMesh(`dock_rear_vent_${sx > 0 ? 'l' : 'r'}_${dy > 0 ? 't' : 'b'}`, louverGeo, matRubber);
        vent.position.set(sx * (L.dockW * 0.30), L.footH + L.dockH * 0.5 + dy, -L.dockD * 0.5 - 0.0002);
        animGroup.add(vent);
      }
    }
    louverGeo.dispose();
  }

  // 3. Main 7-Bay Organizer Body (native upward-opening hollow cavity)
  const caseGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.caseW, L.caseH, L.caseD, L.wallT, L.cavityDepth, 0.0045, { upAxis: '+y' })
  );
  const caseMesh = markNamedPart(makeMesh('organizer_base_body', caseGeo, matShell));
  caseMesh.position.set(0, L.caseBottomY + L.caseH * 0.5, L.caseOffsetZ);
  animGroup.add(caseMesh);
  caseGeo.dispose();

  // Internal 6 divider walls creating 7 distinct daily compartments
  const divH = L.cavityDepth - 0.002;
  const divGeo = makeRoundedBox(L.dividerT, divH, L.innerD + 0.004, 0.0012, 1, 2.4);
  for (let d = 1; d < L.dayCount; d++) {
    const dx = -L.innerW * 0.5 + d * L.slotPitch;
    const div = makeMesh(`compartment_divider_${d}`, divGeo, matShell);
    div.position.set(dx, L.cavityFloorY + divH * 0.5, L.caseOffsetZ);
    animGroup.add(div);
  }
  divGeo.dispose();

  // Front color-coded day badge trim bars & rear hinge knuckles
  const badgeW = L.slotClearW * 0.84;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, 0.011, 0.0038, 0.0014, 1, 2.4));
  const knuckleW = L.slotClearW * 0.42;
  const knuckleGeo = makeLatheProfile([
    [0, -knuckleW * 0.5], [0.0046, -knuckleW * 0.5], [0.0046, knuckleW * 0.5], [0, knuckleW * 0.5]
  ], 10);

  for (let i = 0; i < L.dayCount; i++) {
    const cx = -L.innerW * 0.5 + (i + 0.5) * L.slotPitch;
    const badge = makeMesh(`day_front_badge_${i + 1}`, badgeGeo, dayMats[i]);
    badge.position.set(cx, L.caseBottomY + L.caseH * 0.46, L.caseOffsetZ + L.caseD * 0.5 + 0.0012);
    animGroup.add(badge);

    const knuckle = makeMesh(`rear_hinge_knuckle_${i + 1}`, knuckleGeo, matShell);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(cx, L.lidHingeY - 0.0025, L.lidHingeZ - 0.0022);
    animGroup.add(knuckle);
  }
  badgeGeo.dispose();
  knuckleGeo.dispose();

  const pinLen = L.caseW - 0.014;
  const hingePinGeo = makeLatheProfile([
    [0, -pinLen * 0.5], [L.rPin, -pinLen * 0.5], [L.rPin, pinLen * 0.5], [0, pinLen * 0.5]
  ], 10);
  const hingePin = markNamedPart(makeMesh('rear_hinge_steel_pin', hingePinGeo, matSteel));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY - 0.0025, L.lidHingeZ - 0.0022);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // 4. Sculpted Interior Pills (Capsules, Scored Tablets & Softgels — zero CapsuleGeometry)
  if (hasPills) {
    const rCap = 0.0038;
    const halfCapGeo = makeLatheProfile([
      [0, 0], [rCap, 0], [rCap, 0.0052], [rCap * 0.85, 0.0074], [rCap * 0.48, 0.0088], [0, 0.0092]
    ], 10);
    const rTab = 0.0056;
    const tabGeo = makeLatheProfile([
      [0, 0], [rTab * 0.88, 0], [rTab, 0.0010], [rTab, 0.0030], [rTab * 0.88, 0.0040], [0, 0.0040]
    ], 12);
    const gelGeo = makeSmoothBlob(0.0046, {
      wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 0.92, scaleY: 0.68, scaleZ: 1.48, seed: 11
    });

    for (let i = 0; i < L.dayCount; i++) {
      const cx = -L.innerW * 0.5 + (i + 0.5) * L.slotPitch;
      const capMat = i % 2 === 0 ? matPillCapA : matPillCapB;
      const yawA = (rand() - 0.5) * 0.55;
      const yawB = (rand() - 0.5) * 0.65;

      // Two-tone capsule resting cleanly on bay floor
      const capZ = L.caseOffsetZ - L.innerD * 0.20;
      const capA = makeMesh(`pill_capsule_top_${i + 1}`, halfCapGeo, capMat);
      capA.position.set(cx - 0.002, L.cavityFloorY + rCap, capZ);
      capA.rotation.set(0, yawA, Math.PI * 0.5);
      const capB = makeMesh(`pill_capsule_bot_${i + 1}`, halfCapGeo, matPillWhite);
      capB.position.set(cx - 0.002, L.cavityFloorY + rCap, capZ);
      capB.rotation.set(0, yawA, -Math.PI * 0.5);
      animGroup.add(capA, capB);

      // Round white tablet in front half of bay
      const tab = makeMesh(`pill_tablet_${i + 1}`, tabGeo, matPillWhite);
      tab.position.set(cx + (i % 2 === 0 ? 0.002 : -0.002), L.cavityFloorY, L.caseOffsetZ + L.innerD * 0.22);
      tab.rotation.y = yawB;
      animGroup.add(tab);

      // Golden oval softgel nestled beside tablet
      const gel = makeMesh(`pill_softgel_${i + 1}`, gelGeo, matPillGel);
      gel.position.set(cx + (i % 2 === 0 ? -0.004 : 0.004), L.cavityFloorY + 0.0032, L.caseOffsetZ + L.innerD * 0.01);
      gel.rotation.set(0, 0.35 + yawB * 0.5, 0);
      animGroup.add(gel);
    }
    halfCapGeo.dispose();
    tabGeo.dispose();
    gelGeo.dispose();
  }

  // 5. Articulated Flip-Top Lid Assembly (Zeroed Rest Pose at upper-rear hinge rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.006, 0.0065, 0.012, 0.0022, 1, 2.5));
  const lidSpine = markNamedPart(makeMesh('lid_hinge_spine', spineGeo, matShell));
  lidSpine.position.set(0, 0.0035, 0.005);
  lidOffset.add(lidSpine);
  spineGeo.dispose();

  const dayLetters = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const dayCapW = L.slotPitch - 0.0022;
  const capGeo = makeRoundedBox(dayCapW, L.lidThick, L.caseD - 0.008, 0.0036, 2, 2.35);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(dayCapW * 0.52, 0.0055, 0.010, 0.0020, 1, 2.4));

  for (let i = 0; i < L.dayCount; i++) {
    const cx = -L.innerW * 0.5 + (i + 0.5) * L.slotPitch;
    const capMesh = markNamedPart(makeMesh(`day_lid_cap_${i + 1}`, capGeo, matGlass));
    capMesh.position.set(cx, L.lidThick * 0.5 + 0.0005, L.caseD * 0.5 + 0.002);
    lidOffset.add(capMesh);

    const claspMesh = makeMesh(`day_lid_clasp_${i + 1}`, claspGeo, dayMats[i]);
    claspMesh.position.set(cx, 0.0022, L.caseD + 0.0035);
    lidOffset.add(claspMesh);

    const letter = dayLetters[i];
    const badgeColor = pal.days[i];
    const decalMat = makeCanvasDecal(`mat_day_letter_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = badgeColor;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.44, w * 0.34, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 104px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(letter, w * 0.5, h * 0.46, w * 0.58);
      // Tactile Braille-inspired orientation dots at bottom edge
      ctx2d.fillStyle = '#1E2733';
      for (let b = 0; b < 3; b++) {
        ctx2d.beginPath();
        ctx2d.arc(w * (0.34 + b * 0.16), h * 0.87, 7, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.05 });

    const decalSize = Math.min(dayCapW * 0.78, 0.032);
    mountSurfaceDecal(`day_lid_label_${i + 1}`, capMesh, decalMat, [decalSize, decalSize], {
      face: '+y',
      surfaceOffset: 0.0014,
      parent: lidOffset
    });
  }
  capGeo.dispose();
  claspGeo.dispose();

  // 6. Standard Hinge-Mechanism Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.010, L.caseOffsetZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.001, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pill_organizer_body',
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