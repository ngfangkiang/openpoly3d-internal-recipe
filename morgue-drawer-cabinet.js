// Asset: morgue_drawer_cabinet | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Refrigerated mortuary storage bank with hinged hero bay door, prismatic sliding stainless tray, and optional rooftop chiller.
// Rig: hinge_mechanism (door_hero_pivot + drawer_tray_pivot) | Space: bottom-only, +Z front, 1:1 meters.

export const meta = {
  id: 'morgue_drawer_cabinet',
  name: 'Morgue Drawer Cabinet',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'sliding_drawer', 'clinical_equipment'],
  sceneTags: ['hospital', 'clinic', 'morgue', 'cabinet', 'refrigerator', 'stainless', 'medical', 'drawer'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the sliding stainless tray inside the openable hero bay',
    top_stack: 'Top crown surface for placing clipboards, instruments, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_steel',
      options: ['clinical_steel', 'forensic_mint', 'vintage_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierRows: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasChillerUnit: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard 6-Bay Cold Bank',
      values: { colorway: 'clinical_steel', accentColor: '', tierRows: 3, hasChillerUnit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 4-Bay Unit',
      values: { colorway: 'forensic_mint', accentColor: '', tierRows: 2, hasChillerUnit: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Open Inspection Bank',
      values: { colorway: 'clinical_steel', accentColor: '', tierRows: 3, hasChillerUnit: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shift Cold Storage',
      values: { colorway: 'vintage_charcoal', accentColor: '#00E5FF', tierRows: 3, hasChillerUnit: true, openAmount: 0.5, nightMode: true, scale: 0.95 }
    },
    alt_silhouette: {
      label: 'Forensic 4-Bay Chiller',
      values: { colorway: 'forensic_mint', accentColor: '#3FB950', tierRows: 2, hasChillerUnit: true, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'autopsy_examination_table',
    'hospital_instrument_cart',
    'clinical_wall_medicine_cabinet',
    'medical_vitals_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_steel', 'forensic_mint', 'vintage_charcoal'], 'clinical_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierRows = clampInt(options.tierRows, 2, 3, 3);
  const hasChillerUnit = options.hasChillerUnit !== undefined ? Boolean(options.hasChillerUnit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, tierRows, hasChillerUnit, openAmount, nightMode, scale: S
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
    clinical_steel:   { body: '#C4CDD6', door: '#D6DFE8', hardware: '#6C7682', gasket: '#262B32', drape: '#E6EEF2', glow: '#00E5FF', copper: '#C87A4B' },
    forensic_mint:    { body: '#A9C7BE', door: '#C8DCD6', hardware: '#58686A', gasket: '#242D2E', drape: '#F0F5F2', glow: '#3FB950', copper: '#C48153' },
    vintage_charcoal: { body: '#4A525C', door: '#636D7A', hardware: '#B5C0CC', gasket: '#1D2126', drape: '#D8DFE6', glow: '#FF9E2C', copper: '#B86E42' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cabW = 1.66 * S;
  const cabD = 1.32 * S;
  const wallT = 0.068 * S;
  const mullionW = 0.064 * S;
  const dividerH = 0.044 * S;
  const footH = 0.048 * S;
  const plinthH = 0.11 * S;
  const bayW = (cabW - wallT * 2 - mullionW) * 0.5;
  const bayH = 0.46 * S;
  const headerH = 0.12 * S;
  const baseFloorY = footH + plinthH;
  const baysTotalH = tierRows * bayH + (tierRows - 1) * dividerH;
  const cabTopY = baseFloorY + wallT + baysTotalH + headerH;
  const chillerH = 0.28 * S;
  const chillerW = cabW * 0.72;
  const chillerD = cabD * 0.64;
  const doorThick = 0.046 * S;
  const trayW = bayW - 0.08 * S;
  const trayH = 0.072 * S;
  const trayD = cabD - wallT - 0.14 * S;
  const trayStroke = 0.68 * S;
  const heroRow = 1;
  const heroCol = 0;

  const L = strictLayout({
    S, tierRows, hasChillerUnit,
    cabW, cabD, wallT, mullionW, dividerH, footH, plinthH,
    bayW, bayH, headerH, baseFloorY, baysTotalH, cabTopY,
    chillerH, chillerW, chillerD, doorThick,
    trayW, trayH, trayD, trayStroke, heroRow, heroCol
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_morgue_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, microKind: 'panel_lines'
  });
  const matDoor = makeMat('mat_morgue_door', 'secondary_trim', {
    color: pal.door, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matHardware = makeMat('mat_morgue_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGasket = makeMat('mat_morgue_gasket', 'secondary_trim', {
    color: pal.gasket, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matDrape = makeMat('mat_morgue_drape', 'cloth_accent', {
    color: pal.drape, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matCopper = makeMat('mat_morgue_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_morgue_glass', 'glass_clear', {
    color: '#A8DDF5', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.30, depthWrite: false
  });
  const matGlow = makeMat('mat_morgue_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_steel;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_morgue_body) matByName.mat_morgue_body.color.set(p.body);
    if (matByName.mat_morgue_door) matByName.mat_morgue_door.color.set(p.door);
    if (matByName.mat_morgue_hardware) matByName.mat_morgue_hardware.color.set(p.hardware);
    if (matByName.mat_morgue_gasket) matByName.mat_morgue_gasket.color.set(p.gasket);
    if (matByName.mat_morgue_drape) matByName.mat_morgue_drape.color.set(p.drape);
    if (matByName.mat_morgue_copper) matByName.mat_morgue_copper.color.set(p.copper);
    if (matByName.mat_morgue_glow) {
      matByName.mat_morgue_glow.color.set(g);
      setDayEmissive(matByName.mat_morgue_glow, g, 0.24);
      setNightEmissive(matByName.mat_morgue_glow, g, 1.45);
    }
  });

  // 1. Sanitary Plinth & Leveling Feet
  const plinthMesh = markNamedPart(makeMesh(
    'cabinet_plinth',
    makeRoundedBox(L.cabW - 0.05 * S, L.plinthH, L.cabD - 0.05 * S, 0.014 * S, 2, smooth),
    matGasket
  ));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const footGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.044 * S, 0.016 * S], [0.026 * S, 0.024 * S], [0.024 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`cabinet_foot_${fTag}`, footGeo, matHardware);
      foot.position.set(sx * (L.cabW * 0.5 - 0.11 * S), 0, sz * (L.cabD * 0.5 - 0.11 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Insulated Structural Carcass (True Open Cavity Architecture)
  const carcassH = L.cabTopY - L.baseFloorY;
  const floorSlab = markNamedPart(makeMesh(
    'cabinet_floor_slab',
    makeRoundedBox(L.cabW, L.wallT, L.cabD, 0.014 * S, 2, smooth),
    matBody
  ));
  floorSlab.position.set(0, L.baseFloorY + L.wallT * 0.5, 0);
  animGroup.add(floorSlab);

  const headerSlab = markNamedPart(makeMesh(
    'cabinet_header_fascia',
    makeRoundedBox(L.cabW, L.headerH, L.cabD, 0.016 * S, 2, smooth),
    matBody
  ));
  headerSlab.position.set(0, L.cabTopY - L.headerH * 0.5, 0);
  animGroup.add(headerSlab);

  const sideWallH = L.baysTotalH + 0.016 * S;
  const sideWallY = L.baseFloorY + L.wallT + L.baysTotalH * 0.5;
  const sideWallGeo = makeRoundedBox(L.wallT, sideWallH, L.cabD - 0.012 * S, 0.012 * S, 2, smooth);
  for (const sgn of [-1, 1]) {
    const sw = markNamedPart(makeMesh(`cabinet_wall_${sgn > 0 ? 'l' : 'r'}`, sideWallGeo, matBody));
    sw.position.set(sgn * (L.cabW * 0.5 - L.wallT * 0.5), sideWallY, 0);
    sw.userData.aoOccluder = false;
    animGroup.add(sw);
  }
  sideWallGeo.dispose();

  const mullionMesh = markNamedPart(makeMesh(
    'cabinet_center_mullion',
    makeRoundedBox(L.mullionW, sideWallH, L.cabD - L.wallT - 0.016 * S, 0.008 * S, 1, smooth),
    matBody
  ));
  mullionMesh.position.set(0, sideWallY, 0.02 * S);
  mullionMesh.userData.aoOccluder = false;
  animGroup.add(mullionMesh);

  const rearBulkhead = markNamedPart(makeMesh(
    'cabinet_rear_bulkhead',
    makeRecessedPanel(L.cabW - 0.016 * S, carcassH - 0.02 * S, L.wallT, 0.075 * S, 0.024 * S, 0.010 * S, { upAxis: '-z' }),
    matBody
  ));
  rearBulkhead.position.set(0, L.baseFloorY + carcassH * 0.5, -L.cabD * 0.5 + L.wallT * 0.5);
  rearBulkhead.userData.aoOccluder = false;
  animGroup.add(rearBulkhead);

  // Horizontal Bay Shelf Dividers
  const shelfGeo = makeRoundedBox(L.cabW - L.wallT * 2 + 0.012 * S, L.dividerH, L.cabD - L.wallT - 0.016 * S, 0.006 * S, 1, smooth);
  for (let r = 1; r < L.tierRows; r++) {
    const sy = L.baseFloorY + L.wallT + r * L.bayH + (r - 0.5) * L.dividerH;
    const shelf = makeMesh(`cabinet_shelf_${r}`, shelfGeo, matBody);
    shelf.position.set(0, sy, 0.02 * S);
    shelf.userData.aoOccluder = false;
    animGroup.add(shelf);
  }
  shelfGeo.dispose();

  // 3. Bay Doors (Static Sealed Bays + Articulated Hero Bay & Sliding Tray)
  const colCenters = [(L.mullionW * 0.5 + L.bayW * 0.5), -(L.mullionW * 0.5 + L.bayW * 0.5)];
  const doorFrontZ = L.cabD * 0.5 + L.doorThick * 0.5 - 0.004 * S;

  const matTagDecal = makeCanvasDecal('mat_morgue_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F5F7';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(8, 8, w - 16, 18);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 12px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('COLD UNIT', w * 0.5, 21, w - 20);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('BAY 03', w * 0.5, 48, w - 20);
  }, { width: 128, height: 64, roughness: 0.45, metalness: 0.05 });

  const buildDoorHardware = (host, prefix, isLeftCol, isHero, bayIdx) => {
    const outerSgn = isLeftCol ? 1 : -1;
    const innerSgn = -outerSgn;
    const dW = L.bayW + 0.024 * S;
    const dH = L.bayH + 0.018 * S;
    const xBase = isHero ? -dW * 0.5 : 0;

    const gasket = makeMesh(`${prefix}_gasket`, makeRoundedBox(dW + 0.010 * S, dH + 0.010 * S, 0.016 * S, 0.005 * S, 1, 2.6), matGasket);
    gasket.position.set(xBase, 0, -L.doorThick * 0.5 + 0.004 * S);
    const panel = markNamedPart(makeMesh(
      `${prefix}_panel`,
      bakeConvexEdgeHighlight(makeRoundedBox(dW, dH, L.doorThick, 0.012 * S, 2, smooth)),
      matDoor
    ));
    panel.position.set(xBase, 0, 0);
    host.add(gasket, panel);

    // Cam-Latch Heavy Handle Assembly (inner side)
    const latchX = xBase + innerSgn * (dW * 0.5 - 0.085 * S);
    const latchBase = makeMesh(`${prefix}_latch_base`, bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.13 * S, 0.020 * S, 0.006 * S, 1, 2.8)), matHardware);
    latchBase.position.set(latchX, 0, L.doorThick * 0.5 + 0.008 * S);
    const latchGrip = makeMesh(`${prefix}_latch_grip`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.16 * S, 0.026 * S, 0.008 * S, 1, 2.6)), matHardware);
    latchGrip.position.set(latchX, 0, L.doorThick * 0.5 + 0.036 * S);
    const latchStemT = makeMesh(`${prefix}_latch_stem_t`, makeRoundedBox(0.022 * S, 0.022 * S, 0.030 * S, 0.004 * S, 1, 2.6), matHardware);
    latchStemT.position.set(latchX, 0.052 * S, L.doorThick * 0.5 + 0.020 * S);
    const latchStemB = makeMesh(`${prefix}_latch_stem_b`, makeRoundedBox(0.022 * S, 0.022 * S, 0.030 * S, 0.004 * S, 1, 2.6), matHardware);
    latchStemB.position.set(latchX, -0.052 * S, L.doorThick * 0.5 + 0.020 * S);
    host.add(latchBase, latchGrip, latchStemT, latchStemB);

    // Twin Heavy Barrel Hinges (outer side)
    const hingeX = xBase + outerSgn * (dW * 0.5 - 0.010 * S);
    for (const [hi, hy] of [[1, dH * 0.30], [2, -dH * 0.30]]) {
      const hingeKnuckle = makeMesh(`${prefix}_hinge_${hi}`, makeRoundedBox(0.036 * S, 0.068 * S, 0.032 * S, 0.008 * S, 1, 2.6), matHardware);
      hingeKnuckle.position.set(hingeX, hy, L.doorThick * 0.5 - 0.004 * S);
      host.add(hingeKnuckle);
    }

    // Index Card Holder Frame
    const tagFrame = makeMesh(`${prefix}_tag_frame`, makeRoundedBox(0.13 * S, 0.072 * S, 0.010 * S, 0.003 * S, 1, 2.6), matHardware);
    tagFrame.position.set(xBase + outerSgn * 0.05 * S, 0.02 * S, L.doorThick * 0.5 + 0.005 * S);
    host.add(tagFrame);
    if (isHero || bayIdx === 1) {
      mountSurfaceDecal(`${prefix}_tag_decal`, tagFrame, matTagDecal, [0.112 * S, 0.056 * S], {
        face: '+z', surfaceOffset: 0.0035 * S, parent: host
      });
    }
  };

  let drawerTrayOffset = null;
  let bayCounter = 0;

  for (let r = 0; r < L.tierRows; r++) {
    const bayCenterY = L.baseFloorY + L.wallT + r * (L.bayH + L.dividerH) + L.bayH * 0.5;
    for (let c = 0; c < 2; c++) {
      bayCounter += 1;
      const bayCenterX = colCenters[c];
      const isLeftCol = c === 0;
      const isHero = r === L.heroRow && c === L.heroCol;

      if (!isHero) {
        // Sealed bay backing plate + static door
        const doorGrp = K.makeGroup(`bay_door_r${r}_c${c}`);
        doorGrp.position.set(bayCenterX, bayCenterY, doorFrontZ);
        buildDoorHardware(doorGrp, `bay_r${r}_c${c}`, isLeftCol, false, bayCounter);
        animGroup.add(doorGrp);
      } else {
        // Hero Openable Bay: Interior Roller Rails + Chill LED + Hinged Door + Sliding Tray
        const bayInnerBotY = bayCenterY - L.bayH * 0.5;
        const railY = bayInnerBotY + 0.042 * S;
        const railGeo = makeRoundedBox(0.024 * S, 0.036 * S, L.cabD - L.wallT - 0.08 * S, 0.005 * S, 1, 2.6);
        for (const sgn of [-1, 1]) {
          const rail = makeMesh(`hero_bay_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matHardware);
          rail.position.set(bayCenterX + sgn * (L.bayW * 0.5 - 0.018 * S), railY, 0.02 * S);
          animGroup.add(rail);
        }
        railGeo.dispose();

        const bayLightBar = makeMesh('hero_bay_chill_led', makeRoundedBox(L.bayW * 0.58, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.4), matGlow, false);
        bayLightBar.position.set(bayCenterX, bayCenterY + L.bayH * 0.5 - 0.012 * S, L.cabD * 0.5 - 0.10 * S);
        animGroup.add(bayLightBar);

        // Articulated Hero Door Pivot (+X hinge swings outward via +Y rotation)
        const dW = L.bayW + 0.024 * S;
        const doorHingeX = bayCenterX + dW * 0.5;
        const doorOpenRad = Math.min(1, openAmount * 1.45) * (115 * Math.PI / 180);
        const doorPivot = markNamedPart(mountPivotAtLocal('door_hero_pivot', animGroup, [doorHingeX, bayCenterY, doorFrontZ], {
          role: 'cabinet_door',
          kind: 'rigid_pivot',
          order: 'XYZ',
          axes: ['y'],
          limitsDeg: { y: [0, 125] },
          defaultOpenRatio: openAmount
        }));
        const doorOffset = makeOffsetGroup(doorPivot, 'door_hero_offset', { rot: [0, doorOpenRad, 0] });
        buildDoorHardware(doorOffset, 'door_hero', true, true, bayCounter);

        // Articulated Prismatic Sliding Body Tray
        const trayBaseY = railY + 0.024 * S + L.trayH * 0.5;
        const trayRestZ = L.cabD * 0.5 - 0.06 * S;
        const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [bayCenterX, trayBaseY, trayRestZ], {
          role: 'drawer_slide',
          kind: 'prismatic_slide',
          axes: ['z'],
          limitsMeters: { z: [0, L.trayStroke] },
          defaultOpenRatio: openAmount
        }));
        drawerTrayOffset = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });

        const trayMesh = markNamedPart(makeMesh(
          'morgue_stainless_tray',
          makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.022 * S, L.trayH * 0.72, 0.008 * S, { upAxis: '+y' }),
          matDoor
        ));
        trayMesh.position.set(0, 0, -L.trayD * 0.5);
        drawerTrayOffset.add(trayMesh);

        const trayHandle = makeMesh('morgue_tray_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matHardware);
        trayHandle.position.set(0, 0.008 * S, 0.014 * S);
        drawerTrayOffset.add(trayHandle);

        // Folded Clinical Sterile Linen Sheet & Head Bolster inside Tray
        const linenSheet = markNamedPart(makeMesh(
          'morgue_tray_linen',
          makeRoundedBox(L.trayW - 0.09 * S, 0.048 * S, L.trayD * 0.66, 0.020 * S, 2, 2.15),
          matDrape
        ));
        linenSheet.position.set(0, 0.018 * S, -L.trayD * 0.44);
        const linenBolster = makeMesh(
          'morgue_tray_bolster',
          makeRoundedBox(L.trayW - 0.14 * S, 0.068 * S, 0.18 * S, 0.028 * S, 2, 2.1),
          matDrape
        );
        linenBolster.position.set(0, 0.032 * S, -L.trayD * 0.80);
        drawerTrayOffset.add(linenSheet, linenBolster);
      }
    }
  }

  // 4. Digital Temperature Telemetry Display (Front Header or Rooftop Chiller)
  const matTempDecal = makeCanvasDecal('mat_morgue_temp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#08131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A4C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('02.4°C', w * 0.5, 62, w - 24);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('CHILLER ACTIVE', w * 0.5, 102, w - 24);
  }, {
    width: 256, height: 128, roughness: 0.20, metalness: 0.05, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
  });

  // Front Header Status Bar + Corner Bumpers
  const headerDisplayHost = makeMesh('header_display_bezel', makeRoundedBox(0.32 * S, 0.076 * S, 0.018 * S, 0.005 * S, 1, 2.6), matGasket);
  headerDisplayHost.position.set(0, L.cabTopY - L.headerH * 0.5, L.cabD * 0.5 + 0.008 * S);
  animGroup.add(headerDisplayHost);
  mountSurfaceDecal('header_temp_readout', headerDisplayHost, matTempDecal, [0.28 * S, 0.058 * S], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
  });
  const displayGlass = makeMesh('header_display_glass', makeRoundedBox(0.29 * S, 0.062 * S, 0.005 * S, 0.002 * S, 1, 2.4), matGlass, false);
  displayGlass.position.set(0, L.cabTopY - L.headerH * 0.5, L.cabD * 0.5 + 0.023 * S);
  animGroup.add(displayGlass);

  for (const sgn of [-1, 1]) {
    const ledHousing = makeMesh(`header_led_bezel_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.036 * S, 0.016 * S, 0.006 * S, 1, 2.5), matHardware);
    ledHousing.position.set(sgn * 0.24 * S, L.cabTopY - L.headerH * 0.5, L.cabD * 0.5 + 0.007 * S);
    const ledLens = makeMesh(`header_led_lens_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.011 * S, 8, 6), matGlow, false);
    ledLens.position.set(sgn * 0.24 * S, L.cabTopY - L.headerH * 0.5, L.cabD * 0.5 + 0.016 * S);
    animGroup.add(ledHousing, ledLens);
  }

  // 5. Optional Rooftop Refrigeration Chiller Unit (Structure Knob)
  let topStackY = L.cabTopY;
  if (L.hasChillerUnit) {
    const chillerY = L.cabTopY + L.chillerH * 0.5 - 0.008 * S;
    const chillerZ = -0.08 * S;
    const chillerBox = markNamedPart(makeMesh(
      'chiller_compressor_housing',
      makeRoundedBox(L.chillerW, L.chillerH, L.chillerD, 0.020 * S, 2, smooth),
      matBody
    ));
    chillerBox.position.set(0, chillerY, chillerZ);
    animGroup.add(chillerBox);

    const fanShroud = makeMesh(
      'chiller_top_fan_shroud',
      makeRecessedPanel(L.chillerW * 0.44, 0.036 * S, L.chillerD * 0.62, 0.026 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' }),
      matGasket
    );
    fanShroud.position.set(-L.chillerW * 0.16, L.cabTopY + L.chillerH + 0.008 * S, chillerZ);
    animGroup.add(fanShroud);

    const grilleSlatGeo = makeRoundedBox(L.chillerW * 0.34, 0.010 * S, 0.024 * S, 0.003 * S, 1, 2.4);
    for (let i = -2; i <= 2; i++) {
      const slat = makeMesh(`chiller_fan_slat_${i + 3}`, grilleSlatGeo, matHardware);
      slat.position.set(-L.chillerW * 0.16, L.cabTopY + L.chillerH + 0.020 * S, chillerZ + i * 0.072 * S);
      animGroup.add(slat);
    }
    grilleSlatGeo.dispose();

    const frontIntake = makeMesh(
      'chiller_front_louver_frame',
      makeRecessedPanel(L.chillerW * 0.52, L.chillerH * 0.62, 0.024 * S, 0.020 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' }),
      matHardware
    );
    frontIntake.position.set(L.chillerW * 0.14, chillerY, chillerZ + L.chillerD * 0.5 + 0.008 * S);
    animGroup.add(frontIntake);

    const beaconBase = makeMesh('chiller_beacon_base', makeRoundedBox(0.068 * S, 0.024 * S, 0.068 * S, 0.006 * S, 1, 2.5), matGasket);
    beaconBase.position.set(L.chillerW * 0.34, L.cabTopY + L.chillerH + 0.004 * S, chillerZ + L.chillerD * 0.24);
    const beaconDome = makeMesh('chiller_beacon_dome', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
    beaconDome.position.set(L.chillerW * 0.34, L.cabTopY + L.chillerH + 0.026 * S, chillerZ + L.chillerD * 0.24);
    animGroup.add(beaconBase, beaconDome);

    topStackY = L.cabTopY + L.chillerH;
  } else {
    // Clean Recessed Sanitary Top Crown Tray
    const crownTray = markNamedPart(makeMesh(
      'cabinet_top_crown_tray',
      makeRecessedPanel(L.cabW - 0.16 * S, 0.036 * S, L.cabD - 0.16 * S, 0.036 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }),
      matDoor
    ));
    crownTray.position.set(0, L.cabTopY + 0.012 * S, 0);
    animGroup.add(crownTray);
    topStackY = L.cabTopY + 0.018 * S;
  }

  // 6. Back 3/4 Mechanical Detail (Rear Louvers, Refrigerant Piping & Power Junction Box)
  const rearZ = -L.cabD * 0.5;
  const louverGeo = makeRoundedBox(L.cabW * 0.34, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`rear_vent_slat_${i + 1}`, louverGeo, matHardware);
    lv.position.set(-L.cabW * 0.20, L.baseFloorY + 0.28 * S + i * 0.056 * S, rearZ - 0.006 * S);
    lv.rotation.x = 0.28;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const junctionBox = markNamedPart(makeMesh(
    'rear_power_junction_box',
    makeRoundedBox(0.22 * S, 0.26 * S, 0.072 * S, 0.010 * S, 1, 2.6),
    matGasket
  ));
  junctionBox.position.set(L.cabW * 0.24, L.baseFloorY + 0.34 * S, rearZ - 0.028 * S);
  animGroup.add(junctionBox);

  const pipeTopY = L.hasChillerUnit ? (L.cabTopY + L.chillerH * 0.5) : (L.cabTopY - 0.08 * S);
  const pipeTopZ = L.hasChillerUnit ? (-0.08 * S - L.chillerD * 0.5 + 0.02 * S) : (rearZ + 0.02 * S);
  const pipeA = makeMesh(
    'rear_refrigerant_pipe_a',
    makeTaperedTube([
      [L.cabW * 0.20, L.baseFloorY + 0.44 * S, rearZ - 0.028 * S],
      [L.cabW * 0.20, L.cabTopY - 0.14 * S, rearZ - 0.044 * S],
      [L.cabW * 0.16, pipeTopY, rearZ - 0.044 * S],
      [L.cabW * 0.16, pipeTopY, pipeTopZ]
    ], 0.016 * S, 16, 8),
    matCopper
  );
  const pipeB = makeMesh(
    'rear_refrigerant_pipe_b',
    makeTaperedTube([
      [L.cabW * 0.27, L.baseFloorY + 0.44 * S, rearZ - 0.028 * S],
      [L.cabW * 0.27, L.cabTopY - 0.18 * S, rearZ - 0.044 * S],
      [L.cabW * 0.23, pipeTopY - 0.04 * S, rearZ - 0.044 * S],
      [L.cabW * 0.23, pipeTopY - 0.04 * S, pipeTopZ]
    ], 0.013 * S, 16, 8),
    matCopper
  );
  animGroup.add(pipeA, pipeB);

  makeStrutBetween('rear_pipe_clamp_low', [L.cabW * 0.17, L.baseFloorY + 0.68 * S, rearZ - 0.046 * S], [L.cabW * 0.30, L.baseFloorY + 0.68 * S, rearZ - 0.046 * S], 0.008 * S, matHardware, { parent: animGroup });
  makeStrutBetween('rear_pipe_clamp_hi', [L.cabW * 0.17, L.cabTopY - 0.26 * S, rearZ - 0.046 * S], [L.cabW * 0.30, L.cabTopY - 0.26 * S, rearZ - 0.046 * S], 0.008 * S, matHardware, { parent: animGroup });

  // 7. Sockets & Analytical Colliders
  if (drawerTrayOffset) {
    addSocket('interior_socket', drawerTrayOffset, [0, 0.045 * S, -L.trayD * 0.45], [0, 0, 0], {
      accepts: ['pickup', 'prop_small', 'vfx_status']
    });
  }
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([floorSlab, headerSlab, rearBulkhead, plinthMesh], {
    name: 'col_cabinet_body',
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