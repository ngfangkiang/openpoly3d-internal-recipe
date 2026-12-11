// Asset: tactical_weapon_rack_floor | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Freestanding armored floor weapon rack with hinged locking bar, sliding ammo drawer & 3 rifle bays.

export const meta = {
  id: 'tactical_weapon_rack_floor',
  name: 'Tactical Floor Weapon Rack',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'weapon_rack', 'loadout_station', 'customizable_colorway'],
  sceneTags: ['tactical', 'military', 'armory', 'weapon_rack', 'floor', 'prop', 'loadout', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left rifle bay cradle for primary weapons (+Y barrel up, +Z front)',
    slot_2: 'Center rifle bay cradle for primary weapons (+Y barrel up, +Z front)',
    slot_3: 'Right rifle bay cradle for primary weapons (+Y barrel up, +Z front)',
    interior_socket: 'Inside lower sliding tactical ammo drawer for magazines or pickups',
    top_stack: 'Top header rail surface for stacking helmets, optics, or small tactical props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'slate_ops', 'desert_tan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.92,
      max: 1.48,
      step: 0.04
    },
    hasOverheadCanopy: {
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
      label: 'Olive Armory Rack',
      values: { colorway: 'olive_drab', accentColor: '', rackWidth: 1.18, hasOverheadCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Frame',
      values: { colorway: 'slate_ops', accentColor: '', rackWidth: 0.92, hasOverheadCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Squad Armory',
      values: { colorway: 'desert_tan', accentColor: '', rackWidth: 1.48, hasOverheadCanopy: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Active Bay',
      values: { colorway: 'slate_ops', accentColor: '#00E5FF', rackWidth: 1.24, hasOverheadCanopy: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Field Rack',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', rackWidth: 1.32, hasOverheadCanopy: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'armory_wall_pegboard',
    'military_gear_locker',
    'ballistic_helmet_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'slate_ops', 'desert_tan'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.92, 1.48, 1.18);
  const hasOverheadCanopy = options.hasOverheadCanopy !== undefined ? Boolean(options.hasOverheadCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, hasOverheadCanopy, openAmount, nightMode, scale: scaleVal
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
    olive_drab: { frame: '#4A5944', dark: '#2E343B', hardware: '#B2BEC9', rubber: '#262A30', hazard: '#D4A24C', pouch: '#5B4B38', led: '#3FB950' },
    slate_ops:  { frame: '#3C4654', dark: '#242A33', hardware: '#BDC8D4', rubber: '#1F2329', hazard: '#E07A2F', pouch: '#3A414A', led: '#00E5FF' },
    desert_tan: { frame: '#A48D6B', dark: '#3E3934', hardware: '#B8C1C9', rubber: '#2A2724', hazard: '#D98B2B', pouch: '#7B6348', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackD = 0.56 * S;
  const footH = 0.036 * S;
  const skidH = 0.054 * S;
  const skidW = 0.078 * S;
  const cabW = rackW - 0.12 * S;
  const cabH = 0.34 * S;
  const cabD = 0.44 * S;
  const cabZ = 0.02 * S;
  const deckTopY = footH + skidH + cabH;
  const drawerW = cabW - 0.096 * S;
  const drawerH = cabH - 0.096 * S;
  const drawerD = cabD * 0.72;
  const drawerSlideMax = drawerD * 0.70;
  const colW = 0.068 * S;
  const colD = 0.096 * S;
  const colX = rackW * 0.5 - colW * 0.5;
  const colZ = -0.14 * S;
  const rackH = (hasOverheadCanopy ? 1.72 : 1.56) * S;
  const headerH = 0.13 * S;
  const headerY = hasOverheadCanopy ? rackH - 0.17 * S : rackH - headerH * 0.5;
  const combY = deckTopY + 0.74 * S;
  const combZ = colZ + colD * 0.5 + 0.022 * S;
  const lockHingeY = combY + 0.038 * S;
  const lockHingeZ = combZ;
  const lockArmLen = 0.25 * S;
  const baySpacing = cabW * 0.30;
  const bayZ = 0.06 * S;
  const canopyY = rackH - 0.042 * S;
  const canopyH = 0.072 * S;
  const canopyD = 0.44 * S;
  const canopyZ = colZ + canopyD * 0.5 - colD * 0.45;
  const topStackY = hasOverheadCanopy ? canopyY + canopyH * 0.5 : headerY + headerH * 0.5;
  const topStackZ = hasOverheadCanopy ? canopyZ : colZ;

  const L = strictLayout({
    S, rackW, rackD, footH, skidH, skidW,
    cabW, cabH, cabD, cabZ, deckTopY,
    drawerW, drawerH, drawerD, drawerSlideMax,
    colW, colD, colX, colZ, rackH, headerH, headerY,
    combY, combZ, lockHingeY, lockHingeZ, lockArmLen,
    baySpacing, bayZ, canopyY, canopyH, canopyD, canopyZ,
    topStackY, topStackZ, hasOverheadCanopy
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.52, metalness: 0.34, hdrMetalness: 0.56,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDarkSteel = makeMat('mat_rack_dark_steel', 'secondary_trim', {
    color: pal.dark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82,
    microKind: 'metal', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_rack_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matHazard = makeMat('mat_rack_hazard', 'cloth_accent', {
    color: pal.hazard, roughness: 0.46, metalness: 0.14
  });
  const matPouch = makeMat('mat_rack_pouch', 'cloth_accent', {
    color: pal.pouch, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_rack_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_dark_steel) matByName.mat_rack_dark_steel.color.set(p.dark);
    if (matByName.mat_rack_hardware) matByName.mat_rack_hardware.color.set(p.hardware);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_hazard) matByName.mat_rack_hazard.color.set(p.hazard);
    if (matByName.mat_rack_pouch) matByName.mat_rack_pouch.color.set(p.pouch);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(lHex);
      setDayEmissive(matByName.mat_rack_led, lHex, 0.22);
      setNightEmissive(matByName.mat_rack_led, lHex, 1.45);
    }
  });

  // 1. Floor Leveling Feet & Stabilizer Skids
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, L.footH, 0.092 * S, 0.010 * S, 2, smooth));
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.rackD, 0.012 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`rack_skid_${sideTag}`, skidGeo, matDarkSteel));
    skid.position.set(sx * L.colX, L.footH + L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_foot_${sideTag}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * L.colX, L.footH * 0.5, sz * (L.rackD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();
  skidGeo.dispose();

  const crossRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.02 * S, L.skidH * 0.78, 0.056 * S, 0.009 * S, 2, smooth));
  for (const [tag, rz] of [['front', L.rackD * 0.5 - 0.068 * S], ['rear', -L.rackD * 0.5 + 0.068 * S]]) {
    const rail = makeMesh(`rack_cross_rail_${tag}`, crossRailGeo, matDarkSteel);
    rail.position.set(0, L.footH + L.skidH * 0.5, rz);
    animGroup.add(rail);
  }
  crossRailGeo.dispose();

  // 2. Lower Cabinet Housing (Hollow Front Drawer Bay) & Buttstock Deck
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.040 * S, L.cabD * 0.78, 0.014 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('rack_lower_cabinet', cabGeo, matFrame));
  cabMesh.position.set(0, L.footH + L.skidH + L.cabH * 0.5, L.cabZ);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const matPadGeo = makeRoundedBox(L.cabW - 0.036 * S, 0.016 * S, L.cabD - 0.044 * S, 0.005 * S, 1, 2.4);
  const matPad = markNamedPart(makeMesh('rack_buttstock_mat', matPadGeo, matRubber));
  matPad.position.set(0, L.deckTopY + 0.008 * S, L.cabZ);
  animGroup.add(matPad);
  matPadGeo.dispose();

  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.024 * S, 0.044 * S, 0.026 * S, 0.007 * S, 2, smooth));
  const frontLip = makeMesh('rack_deck_front_lip', frontLipGeo, matDarkSteel);
  frontLip.position.set(0, L.deckTopY + 0.022 * S, L.cabZ + L.cabD * 0.5 - 0.022 * S);
  animGroup.add(frontLip);
  frontLipGeo.dispose();

  const dividerPts = [
    [-0.14 * S, 0], [0.14 * S, 0], [0.12 * S, 0.068 * S], [-0.08 * S, 0.115 * S], [-0.14 * S, 0.115 * S]
  ];
  const dividerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dividerPts, 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  for (const [dIdx, dx] of [[1, -L.baySpacing * 1.5], [2, -L.baySpacing * 0.5], [3, L.baySpacing * 0.5], [4, L.baySpacing * 1.5]]) {
    const fin = makeMesh(`rack_bay_divider_${dIdx}`, dividerGeo, matDarkSteel);
    fin.position.set(dx, L.deckTopY + 0.014 * S, L.bayZ);
    animGroup.add(fin);
  }
  dividerGeo.dispose();

  const cupGeo = makeRecessedPanel(L.baySpacing * 0.68, 0.028 * S, 0.19 * S, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' });
  for (const [bIdx, bx] of [[1, -L.baySpacing], [2, 0], [3, L.baySpacing]]) {
    const cup = makeMesh(`rack_buttstock_cup_${bIdx}`, cupGeo, matRubber);
    cup.position.set(bx, L.deckTopY + 0.024 * S, L.bayZ);
    animGroup.add(cup);
  }
  cupGeo.dispose();

  // 3. Sliding Lower Tactical Ammo Drawer (Prismatic Slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bottom_pivot', animGroup, [0, L.footH + L.skidH + L.cabH * 0.5, L.cabZ + 0.04 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerSlideMax] });

  const trayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.74, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('rack_drawer_tray', trayGeo, matDarkSteel));
  trayMesh.position.set(0, 0, 0);
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.036 * S, L.drawerH + 0.028 * S, 0.028 * S, 0.009 * S, 2, smooth));
  const faceMesh = makeMesh('rack_drawer_faceplate', faceGeo, matFrame);
  faceMesh.position.set(0, 0, L.drawerD * 0.5 + 0.014 * S);
  drawerOffset.add(faceMesh);
  faceGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.36, 0.024 * S, 0.020 * S, 0.007 * S, 2, smooth));
  const handleBar = makeMesh('rack_drawer_handle', handleBarGeo, matHardware);
  handleBar.position.set(0, 0.012 * S, L.drawerD * 0.5 + 0.052 * S);
  drawerOffset.add(handleBar);
  handleBarGeo.dispose();

  const standoffGeo = makeRoundedBox(0.020 * S, 0.024 * S, 0.032 * S, 0.005 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const st = makeMesh(`rack_drawer_standoff_${sx > 0 ? 'l' : 'r'}`, standoffGeo, matHardware);
    st.position.set(sx * (L.drawerW * 0.15), 0.012 * S, L.drawerD * 0.5 + 0.036 * S);
    drawerOffset.add(st);
  }
  standoffGeo.dispose();

  const magGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.048 * S, 0.175 * S, 0.008 * S, 2, smooth));
  for (const [mIdx, mx] of [[1, -L.drawerW * 0.28], [2, 0], [3, L.drawerW * 0.28]]) {
    const mag = makeMesh(`rack_drawer_mag_${mIdx}`, magGeo, mIdx === 2 ? matHazard : matPouch);
    mag.position.set(mx, -L.drawerH * 0.14, 0);
    drawerOffset.add(mag);
  }
  magGeo.dispose();

  // 4. Heavy Upright Columns, Rear Braces, Slotted Backplate & Barrel Rest Comb
  const colH = L.rackH - L.footH - L.skidH;
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colH, L.colD, 0.012 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const col = markNamedPart(makeMesh(`rack_column_${sideTag}`, colGeo, matDarkSteel));
    col.position.set(sx * L.colX, L.footH + L.skidH + colH * 0.5, L.colZ);
    animGroup.add(col);

    makeStrutBetween(
      `rack_rear_brace_${sideTag}`,
      [sx * L.colX, L.footH + L.skidH * 0.7, -L.rackD * 0.5 + 0.05 * S],
      [sx * L.colX, L.deckTopY + 0.44 * S, L.colZ - L.colD * 0.3],
      0.022 * S,
      matDarkSteel,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }
  colGeo.dispose();

  const backH = L.headerY - L.headerH * 0.5 - L.deckTopY + 0.03 * S;
  const backW = L.rackW - L.colW * 1.4;
  const backGeo = makeRecessedPanel(backW, backH, 0.044 * S, 0.046 * S, 0.018 * S, 0.010 * S, { upAxis: '+z' });
  const backMesh = markNamedPart(makeMesh('rack_backplate', backGeo, matFrame));
  backMesh.position.set(0, L.deckTopY + backH * 0.5 - 0.01 * S, L.colZ - 0.012 * S);
  animGroup.add(backMesh);
  backGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, backH - 0.06 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  for (const [rIdx, rx] of [[1, -backW * 0.30], [2, 0], [3, backW * 0.30]]) {
    const rib = makeMesh(`rack_rear_rib_${rIdx}`, ribGeo, matDarkSteel);
    rib.position.set(rx, L.deckTopY + backH * 0.5 - 0.01 * S, L.colZ - 0.040 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const combBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(backW + 0.03 * S, 0.062 * S, 0.056 * S, 0.010 * S, 2, smooth));
  const combBar = markNamedPart(makeMesh('rack_barrel_comb_bar', combBarGeo, matDarkSteel));
  combBar.position.set(0, L.combY, L.combZ);
  animGroup.add(combBar);
  combBarGeo.dispose();

  const yokePts = [
    [-0.048 * S, -0.024 * S], [0.048 * S, -0.024 * S], [0.048 * S, 0.058 * S],
    [0.024 * S, 0.058 * S], [0.020 * S, 0.014 * S], [-0.020 * S, 0.014 * S],
    [-0.024 * S, 0.058 * S], [-0.048 * S, 0.058 * S]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.036 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  for (const [yIdx, yx] of [[1, -L.baySpacing], [2, 0], [3, L.baySpacing]]) {
    const yoke = makeMesh(`rack_barrel_yoke_${yIdx}`, yokeGeo, matRubber);
    yoke.rotation.x = Math.PI * 0.5;
    yoke.position.set(yx, L.combY, L.combZ + 0.052 * S);
    animGroup.add(yoke);
  }
  yokeGeo.dispose();

  // 5. Hinged Security Locking Bar (lid_pivot at upper-rear comb Z <= 0)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lockHingeY, L.lockHingeZ], {
    role: 'security_bar_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const knuckleGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.052 * S, 10);
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.034 * S, L.lockArmLen, 0.007 * S, 2, smooth));
  const armHalfX = L.colX - L.colW * 0.5 - 0.024 * S;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const kn = makeMesh(`rack_lock_knuckle_${sideTag}`, knuckleGeo, matHardware);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(sx * armHalfX, 0, 0);
    lidOffset.add(kn);

    const arm = makeMesh(`rack_lock_arm_${sideTag}`, armGeo, matDarkSteel);
    arm.position.set(sx * armHalfX, 0, L.lockArmLen * 0.5);
    lidOffset.add(arm);
  }
  knuckleGeo.dispose();
  armGeo.dispose();

  const lockBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(armHalfX * 2 + 0.032 * S, 0.044 * S, 0.036 * S, 0.009 * S, 2, smooth));
  const lockBar = markNamedPart(makeMesh('rack_security_lock_bar', lockBarGeo, matHazard));
  lockBar.position.set(0, 0, L.lockArmLen);
  lidOffset.add(lockBar);
  lockBarGeo.dispose();

  const latchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.064 * S, 0.052 * S, 0.010 * S, 2, smooth));
  const latchBox = makeMesh('rack_lock_biometric_housing', latchBoxGeo, matDarkSteel);
  latchBox.position.set(0, 0, L.lockArmLen + 0.008 * S);
  lidOffset.add(latchBox);
  latchBoxGeo.dispose();

  const lockLedGeo = makeRoundedBox(0.048 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const lockLed = makeMesh('rack_lock_status_led', lockLedGeo, matLed, false);
  lockLed.position.set(0, 0, L.lockArmLen + 0.036 * S);
  lidOffset.add(lockLed);
  lockLedGeo.dispose();

  // 6. Upper Header Fascia, Stencil Decals & Bolts
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.02 * S, L.headerH, L.colD + 0.028 * S, 0.014 * S, 2, smooth));
  const headerMesh = markNamedPart(makeMesh('rack_header_beam', headerGeo, matFrame));
  headerMesh.position.set(0, L.headerY, L.colZ);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const headerLedGeo = makeRoundedBox(L.rackW * 0.16, 0.020 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const headerLed = makeMesh('rack_header_status_bar', headerLedGeo, matLed, false);
  headerLed.position.set(L.rackW * 0.34, L.headerY, L.colZ + (L.colD + 0.028 * S) * 0.5 + 0.006 * S);
  animGroup.add(headerLed);
  headerLedGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_rack_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARMORY // RACK-04', w * 0.5, h * 0.52, w - 40);
  }, { width: 320, height: 80, roughness: 0.38, metalness: 0.15 });
  mountSurfaceDecal('rack_header_decal', headerMesh, matFrontStencil, [L.rackW * 0.44, L.headerH * 0.64], {
    face: '+z',
    offsetUV: [-0.06 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearStencil = makeCanvasDecal('mat_rack_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2329';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLASS-A SECURE', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#C8D2DC';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('MAX LOAD 180 KG', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 112, roughness: 0.44, metalness: 0.12 });
  mountSurfaceDecal('rack_rear_plate_decal', backMesh, matRearStencil, [backW * 0.34, 0.16 * S], {
    face: '-z',
    offsetUV: [0, 0.14 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rBolt = 0.011 * S;
  const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);
  for (const sx of [-1, 1]) {
    for (const [bIdx, by] of [[1, L.deckTopY + 0.08 * S], [2, L.combY], [3, L.headerY]]) {
      const bolt = makeMesh(`rack_bolt_${sx > 0 ? 'l' : 'r'}_${bIdx}`, boltGeo, matHardware);
      bolt.position.set(sx * L.colX, by, L.colZ + L.colD * 0.5 + 0.006 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 7. Optional Overhead Canopy Hood, Work Light & Side MOLLE Accessory Wings
  if (L.hasOverheadCanopy) {
    const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.04 * S, L.canopyH, L.canopyD, 0.014 * S, 2, smooth));
    const canopyMesh = markNamedPart(makeMesh('rack_overhead_canopy', canopyGeo, matFrame));
    canopyMesh.position.set(0, L.canopyY, L.canopyZ);
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    const lightBarGeo = makeRoundedBox(L.cabW * 0.68, 0.016 * S, 0.036 * S, 0.005 * S, 1, 2.4);
    const lightBar = markNamedPart(makeMesh('rack_canopy_worklight', lightBarGeo, matLed, false));
    lightBar.position.set(0, L.canopyY - L.canopyH * 0.5 - 0.006 * S, L.canopyZ + 0.06 * S);
    animGroup.add(lightBar);
    lightBarGeo.dispose();

    const roofRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, L.canopyD - 0.06 * S, 0.006 * S, 1, 2.5));
    const molleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.44 * S, 0.24 * S, 0.007 * S, 2, smooth));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const roofRail = makeMesh(`rack_roof_rail_${sideTag}`, roofRailGeo, matDarkSteel);
      roofRail.position.set(sx * (L.colX - 0.02 * S), L.canopyY + L.canopyH * 0.5 + 0.012 * S, L.canopyZ);
      animGroup.add(roofRail);

      makeStrutBetween(
        `rack_canopy_gusset_${sideTag}`,
        [sx * L.colX, L.headerY - 0.02 * S, L.colZ + L.colD * 0.35],
        [sx * L.colX, L.canopyY - L.canopyH * 0.4, L.canopyZ + L.canopyD * 0.36],
        0.018 * S,
        matDarkSteel,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );

      const molle = makeMesh(`rack_side_molle_${sideTag}`, molleGeo, matDarkSteel);
      molle.position.set(sx * (L.colX + L.colW * 0.5 + 0.010 * S), L.deckTopY + 0.46 * S, L.colZ + 0.04 * S);
      animGroup.add(molle);
    }
    roofRailGeo.dispose();
    molleGeo.dispose();

    // Macro asymmetric side tactical pouch mounted on right MOLLE wing (-X)
    const pouchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.18 * S, 0.13 * S, 0.014 * S, 2, smooth));
    const pouch = markNamedPart(makeMesh('rack_side_tactical_pouch', pouchGeo, matPouch));
    pouch.position.set(-(L.colX + L.colW * 0.5 + 0.052 * S), L.deckTopY + 0.45 * S, L.colZ + 0.04 * S);
    animGroup.add(pouch);
    pouchGeo.dispose();

    const strapGeo = makeRoundedBox(0.082 * S, 0.024 * S, 0.142 * S, 0.005 * S, 1, 2.4);
    for (const [sIdx, sy] of [[1, 0.045 * S], [2, -0.045 * S]]) {
      const strap = makeMesh(`rack_pouch_strap_${sIdx}`, strapGeo, matDarkSteel);
      strap.position.set(-(L.colX + L.colW * 0.5 + 0.052 * S), L.deckTopY + 0.45 * S + sy, L.colZ + 0.04 * S);
      animGroup.add(strap);
    }
    strapGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  for (const [sIdx, sx] of [[1, -L.baySpacing], [2, 0], [3, L.baySpacing]]) {
    addSocket(`slot_${sIdx}`, animGroup, [sx, L.deckTopY + 0.030 * S, L.bayZ], [0, 0, 0], {
      accepts: ['weapon_ranged', 'weapon_melee', 'tool']
    });
  }
  addSocket('interior_socket', drawerOffset, [0, -L.drawerH * 0.06, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topStackY, L.topStackZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'helmet']
  });

  addAutoCollider([cabMesh, backMesh, headerMesh], {
    name: 'col_rack_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOffset, {
    name: 'col_ammo_drawer',
    type: 'box',
    parentNode: drawerOffset,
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