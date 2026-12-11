// Asset: prison_steel_door | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.0m grid-locked) | Rig: hinge_mechanism
// Style: Heavy industrial armored steel cell door with barred viewport, food slot & security rig

export const meta = {
  id: 'prison_steel_door',
  name: 'Prison Steel Door',
  pack: 'prison_escape',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'customizable_colorway'],
  sceneTags: ['prison', 'steel', 'door', 'cell', 'security', 'modular', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular wall mating point',
    snap_right: 'Right 2.0m modular wall mating point',
    wall_mount: 'Front right pier security terminal or placard mount'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cellblock_steel',
      options: ['cellblock_steel', 'maximum_security', 'rust_quarantine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.4,
      step: 0.2
    },
    doorWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.06,
      min: 0.94,
      max: 1.18,
      step: 0.06
    },
    hasSecurityRig: {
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
      label: 'Cellblock Steel Door',
      values: {
        colorway: 'cellblock_steel',
        accentColor: '',
        wallHeight: 3.0,
        doorWidth: 1.06,
        hasSecurityRig: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Low Bare Cell Door',
      values: {
        colorway: 'cellblock_steel',
        accentColor: '',
        wallHeight: 2.6,
        doorWidth: 0.94,
        hasSecurityRig: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Max-Sec Open Gate',
      values: {
        colorway: 'maximum_security',
        accentColor: '',
        wallHeight: 3.4,
        doorWidth: 1.18,
        hasSecurityRig: true,
        openAmount: 0.7,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Lockdown Alert Night',
      values: {
        colorway: 'maximum_security',
        accentColor: '#FF3B30',
        wallHeight: 3.2,
        doorWidth: 1.06,
        hasSecurityRig: true,
        openAmount: 0.3,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Quarantine Wing Hatch',
      values: {
        colorway: 'rust_quarantine',
        accentColor: '#FF9E2C',
        wallHeight: 2.8,
        doorWidth: 1.12,
        hasSecurityRig: false,
        openAmount: 0.5,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'prison_cell_bars_wall',
    'prison_bunk_bed',
    'security_keypad_terminal',
    'cellblock_corridor_floor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cellblock_steel', 'maximum_security', 'rust_quarantine'], 'cellblock_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
  const doorWidth = clamp(options.doorWidth, 0.94, 1.18, 1.06);
  const hasSecurityRig = options.hasSecurityRig !== undefined ? Boolean(options.hasSecurityRig) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, doorWidth, hasSecurityRig, openAmount, nightMode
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
    cellblock_steel: {
      concrete: '#767E87',
      trim: '#525964',
      steel: '#687686',
      iron: '#343B44',
      brushed: '#B4C0CC',
      hazard: '#D99B26',
      glow: '#FF453A'
    },
    maximum_security: {
      concrete: '#5E656E',
      trim: '#3D434D',
      steel: '#46515E',
      iron: '#262C34',
      brushed: '#A8B6C4',
      hazard: '#E07A22',
      glow: '#00E5FF'
    },
    rust_quarantine: {
      concrete: '#7D756A',
      trim: '#595047',
      steel: '#6B584C',
      iron: '#38302B',
      brushed: '#A89F96',
      hazard: '#D48A28',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cellblock_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const wallW = 2.0;
  const wallD = 0.34;
  const dadoH = 0.38;
  const corniceH = 0.20;
  const doorH = 2.04;
  const jambThick = 0.072;
  const thresholdH = 0.024;
  const leafGap = 0.012;
  const leafW = doorWidth - jambThick * 2 - leafGap * 2;
  const leafH = doorH - jambThick - thresholdH - leafGap;
  const leafD = 0.072;
  const viewW = Math.min(0.36, leafW * 0.42);
  const viewH = 0.28;
  const viewBotY = 1.38;
  const viewTopY = viewBotY + viewH;
  const sidePierW = (wallW - doorWidth) * 0.5;
  const headerH = wallHeight - corniceH - doorH;

  const L = strictLayout({
    wallW, wallH: wallHeight, wallD, dadoH, corniceH,
    doorW: doorWidth, doorH, jambThick, thresholdH,
    leafGap, leafW, leafH, leafD,
    viewW, viewH, viewBotY, viewTopY,
    sidePierW, headerH, hasSecurityRig
  });

  const matConcrete = makeMat('mat_prison_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    aoYRange: [0, L.wallH],
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_prison_trim', 'stone_mineral', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.04,
    microKind: 'stone',
    aoYRange: [0, L.wallH]
  });
  const matDoorSteel = makeMat('mat_door_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.42,
    metalness: 0.48,
    hdrMetalness: 0.84,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microKind: 'metal'
  });
  const matBrushed = makeMat('mat_brushed_steel', 'metal_hardware', {
    color: pal.brushed,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matHazard = makeMat('mat_hazard_accent', 'secondary_trim', {
    color: pal.hazard,
    roughness: 0.48,
    metalness: 0.12
  });
  const matBeaconGlow = makeMat('mat_beacon_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.6 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.6,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8ECFF',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cellblock_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_prison_concrete) matByName.mat_prison_concrete.color.set(p.concrete);
    if (matByName.mat_prison_trim) matByName.mat_prison_trim.color.set(p.trim);
    if (matByName.mat_door_steel) matByName.mat_door_steel.color.set(p.steel);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_brushed_steel) matByName.mat_brushed_steel.color.set(p.brushed);
    if (matByName.mat_hazard_accent) matByName.mat_hazard_accent.color.set(p.hazard);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_beacon_glow, gHex, 1.6);
    }
  });

  const pierH = L.wallH - L.corniceH;
  const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.010, {
    segments: 1, smoothness: 2.5, flatAxes: ['x']
  });
  const dadoGeo = makeRoundedBox(L.sidePierW - 0.016, L.dadoH, L.wallD + 0.036, 0.012, 1, 2.5);
  const bumpGeo = makeRoundedBox(L.sidePierW - 0.036, 0.065, L.wallD + 0.056, 0.010, 1, 2.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
    const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matConcrete));
    pier.position.set(pierX, pierH * 0.5, 0);
    animGroup.add(pier);

    const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
    dado.position.set(pierX, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const rail = makeMesh(`wall_bumper_${tag}`, bumpGeo, matIron);
    rail.position.set(pierX, L.dadoH + 0.045, 0);
    animGroup.add(rail);
  }
  pierGeo.dispose();
  dadoGeo.dispose();
  bumpGeo.dispose();

  const headerGeo = makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.010, {
    segments: 1, smoothness: 2.5, flatAxes: ['x']
  });
  const headerMesh = markNamedPart(makeMesh('wall_header', headerGeo, matConcrete));
  headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.014, {
    segments: 1, smoothness: 2.5, flatAxes: ['x']
  });
  const corniceMesh = markNamedPart(makeMesh('wall_cornice', corniceGeo, matTrim));
  corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const seamBandGeo = makeRoundedBox(L.wallW - 0.012, 0.036, L.wallD + 0.036, 0.008, 1, 2.6);
  const seamBand = makeMesh('wall_cornice_trim', seamBandGeo, matIron);
  seamBand.position.set(0, L.wallH - L.corniceH - 0.018, 0);
  animGroup.add(seamBand);
  seamBandGeo.dispose();

  const jambSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambThick, L.doorH - L.jambThick, L.wallD + 0.064, 0.010, 1, 2.6));
  const rebateGeo = makeRoundedBox(0.024, L.doorH - L.jambThick - L.thresholdH, 0.048, 0.004, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const jamb = markNamedPart(makeMesh(`door_jamb_${tag}`, jambSideGeo, matIron));
    jamb.position.set(sgn * (L.doorW * 0.5 - L.jambThick * 0.5), (L.doorH - L.jambThick) * 0.5, 0);
    jamb.userData.aoOccluder = false;
    animGroup.add(jamb);

    const rebate = makeMesh(`door_rebate_${tag}`, rebateGeo, matDoorSteel);
    rebate.position.set(sgn * (L.doorW * 0.5 - L.jambThick - 0.012), L.thresholdH + (L.doorH - L.jambThick - L.thresholdH) * 0.5, -0.025);
    rebate.userData.aoOccluder = false;
    animGroup.add(rebate);
  }
  jambSideGeo.dispose();
  rebateGeo.dispose();

  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.06, L.jambThick + 0.02, L.wallD + 0.072, 0.012, 1, 2.6));
  const lintelMesh = markNamedPart(makeMesh('door_lintel', lintelGeo, matIron));
  lintelMesh.position.set(0, L.doorH - L.jambThick * 0.5 + 0.01, 0);
  lintelMesh.userData.aoOccluder = false;
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.02, L.thresholdH, L.wallD + 0.048, 0.006, 1, 2.6));
  const threshMesh = markNamedPart(makeMesh('door_threshold', threshGeo, matBrushed));
  threshMesh.position.set(0, L.thresholdH * 0.5, 0);
  animGroup.add(threshMesh);
  threshGeo.dispose();

  const strikeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.22, 0.064, 0.004, 1, 2.6));
  const strikePlate = makeMesh('door_strike_plate', strikeGeo, matBrushed);
  strikePlate.position.set(L.doorW * 0.5 - L.jambThick - 0.004, 1.02, L.wallD * 0.5 - 0.042);
  animGroup.add(strikePlate);
  strikeGeo.dispose();

  const hingeYPositions = [0.36, 1.02, 1.68];
  const jambKnuckleGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.056, 8);
  const jambStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.052, 0.018, 0.004, 1, 2.6));
  const hingePivotX = -L.doorW * 0.5 + L.jambThick + L.leafGap;
  const hingePivotZ = L.wallD * 0.5 - 0.042;

  for (let i = 0; i < hingeYPositions.length; i++) {
    const hy = hingeYPositions[i];
    const kTop = makeMesh(`hinge_jamb_top_${i + 1}`, jambKnuckleGeo, matIron);
    kTop.position.set(hingePivotX - 0.012, hy + 0.048, hingePivotZ + 0.036);
    const kBot = makeMesh(`hinge_jamb_bot_${i + 1}`, jambKnuckleGeo, matIron);
    kBot.position.set(hingePivotX - 0.012, hy - 0.048, hingePivotZ + 0.036);
    const jStrap = makeMesh(`hinge_jamb_strap_${i + 1}`, jambStrapGeo, matIron);
    jStrap.position.set(hingePivotX - 0.042, hy, hingePivotZ + 0.034);
    animGroup.add(kTop, kBot, jStrap);
  }
  jambKnuckleGeo.dispose();
  jambStrapGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingePivotX, 0, hingePivotZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const leafCenterX = L.leafW * 0.5;
  const lowerPanelH = L.viewBotY - L.thresholdH - L.leafGap;
  const lowerPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW, lowerPanelH, L.leafD, 0.008, 1, 2.5));
  const lowerPanel = markNamedPart(makeMesh('door_leaf_lower', lowerPanelGeo, matDoorSteel));
  lowerPanel.position.set(leafCenterX, L.thresholdH + L.leafGap + lowerPanelH * 0.5, 0);
  doorOff.add(lowerPanel);
  lowerPanelGeo.dispose();

  const stileW = (L.leafW - L.viewW) * 0.5;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.viewH + 0.016, L.leafD, 0.008, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const stile = makeMesh(`door_leaf_stile_${sgn > 0 ? 'l' : 'r'}`, stileGeo, matDoorSteel);
    stile.position.set(leafCenterX + sgn * (L.viewW * 0.5 + stileW * 0.5), L.viewBotY + L.viewH * 0.5, 0);
    doorOff.add(stile);
  }
  stileGeo.dispose();

  const topRailH = L.thresholdH + L.leafGap + L.leafH - L.viewTopY;
  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW, topRailH, L.leafD, 0.008, 1, 2.5));
  const topRail = markNamedPart(makeMesh('door_leaf_upper', topRailGeo, matDoorSteel));
  topRail.position.set(leafCenterX, L.viewTopY + topRailH * 0.5, 0);
  doorOff.add(topRail);
  topRailGeo.dispose();

  const bezelThick = 0.028;
  const bezelHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.viewW + bezelThick * 2, bezelThick, L.leafD + 0.026, 0.006, 1, 2.6));
  const bezelVGeo = bakeConvexEdgeHighlight(makeRoundedBox(bezelThick, L.viewH, L.leafD + 0.026, 0.006, 1, 2.6));
  const bezelTop = makeMesh('viewport_bezel_top', bezelHGeo, matIron);
  bezelTop.position.set(leafCenterX, L.viewTopY + bezelThick * 0.4, 0);
  const bezelBot = makeMesh('viewport_bezel_bot', bezelHGeo, matIron);
  bezelBot.position.set(leafCenterX, L.viewBotY - bezelThick * 0.4, 0);
  const bezelL = makeMesh('viewport_bezel_l', bezelVGeo, matIron);
  bezelL.position.set(leafCenterX - L.viewW * 0.5 - bezelThick * 0.4, L.viewBotY + L.viewH * 0.5, 0);
  const bezelR = makeMesh('viewport_bezel_r', bezelVGeo, matIron);
  bezelR.position.set(leafCenterX + L.viewW * 0.5 + bezelThick * 0.4, L.viewBotY + L.viewH * 0.5, 0);
  doorOff.add(bezelTop, bezelBot, bezelL, bezelR);
  bezelHGeo.dispose();
  bezelVGeo.dispose();

  const barCount = 4;
  const barGeo = new THREE.CylinderGeometry(0.011, 0.011, L.viewH + 0.03, 8);
  for (let i = 0; i < barCount; i++) {
    const frac = (i + 1) / (barCount + 1);
    const bx = leafCenterX - L.viewW * 0.5 + frac * L.viewW;
    const bar = makeMesh(`viewport_bar_${i + 1}`, barGeo, matBrushed);
    bar.position.set(bx, L.viewBotY + L.viewH * 0.5, 0);
    doorOff.add(bar);
  }
  barGeo.dispose();

  const crossBarGeo = new THREE.CylinderGeometry(0.009, 0.009, L.viewW + 0.02, 8);
  const crossBar = makeMesh('viewport_crossbar', crossBarGeo, matIron);
  crossBar.rotation.z = Math.PI * 0.5;
  crossBar.position.set(leafCenterX, L.viewBotY + L.viewH * 0.5, -0.012);
  doorOff.add(crossBar);
  crossBarGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.04, 0.068, L.leafD + 0.022, 0.008, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.011, 8, 6);
  for (const [ri, ry] of [[1, 0.34], [2, 1.24], [3, 1.84]]) {
    const rib = makeMesh(`door_armor_rib_${ri}`, ribGeo, matIron);
    rib.position.set(leafCenterX, ry, 0);
    doorOff.add(rib);

    for (const rFrac of [0.12, 0.36, 0.64, 0.88]) {
      for (const zSgn of [-1, 1]) {
        const riv = makeMesh(`door_rivet_${ri}_${Math.round(rFrac * 100)}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrushed);
        riv.position.set(L.leafW * rFrac, ry, zSgn * (L.leafD * 0.5 + 0.013));
        doorOff.add(riv);
      }
    }
  }
  ribGeo.dispose();
  rivetGeo.dispose();

  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.04, 0.22, 0.012, 0.004, 1, 2.6));
  for (const zSgn of [-1, 1]) {
    const kick = makeMesh(`door_kickplate_${zSgn > 0 ? 'f' : 'b'}`, kickGeo, matBrushed);
    kick.position.set(leafCenterX, 0.16, zSgn * (L.leafD * 0.5 + 0.007));
    doorOff.add(kick);
  }
  kickGeo.dispose();

  const leafKnuckleGeo = new THREE.CylinderGeometry(0.023, 0.023, 0.048, 8);
  const hingePinGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.168, 8);
  const leafStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.050, 0.016, 0.004, 1, 2.6));
  for (let i = 0; i < hingeYPositions.length; i++) {
    const hy = hingeYPositions[i];
    const lk = makeMesh(`hinge_leaf_knuckle_${i + 1}`, leafKnuckleGeo, matBrushed);
    lk.position.set(-0.012, hy, 0.036);
    const pin = makeMesh(`hinge_pin_${i + 1}`, hingePinGeo, matBrushed);
    pin.position.set(-0.012, hy, 0.036);
    const ls = makeMesh(`hinge_leaf_strap_${i + 1}`, leafStrapGeo, matIron);
    ls.position.set(0.072, hy, L.leafD * 0.5 + 0.010);
    doorOff.add(lk, pin, ls);
  }
  leafKnuckleGeo.dispose();
  hingePinGeo.dispose();
  leafStrapGeo.dispose();

  const slotFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.14, L.leafD + 0.024, 0.008, 1, 2.6));
  const slotFrame = markNamedPart(makeMesh('food_slot_frame', slotFrameGeo, matIron));
  slotFrame.position.set(leafCenterX - 0.04, 0.86, 0);
  doorOff.add(slotFrame);
  slotFrameGeo.dispose();

  const slotFlapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.092, 0.018, 0.005, 1, 2.6));
  const slotFlap = makeMesh('food_slot_flap', slotFlapGeo, matDoorSteel);
  slotFlap.position.set(leafCenterX - 0.04, 0.86, L.leafD * 0.5 + 0.018);
  doorOff.add(slotFlap);
  slotFlapGeo.dispose();

  const slotLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.024, 0.016, 0.004, 1, 2.6));
  const slotLatch = makeMesh('food_slot_latch', slotLatchGeo, matBrushed);
  slotLatch.position.set(leafCenterX - 0.04, 0.916, L.leafD * 0.5 + 0.024);
  doorOff.add(slotLatch);
  slotLatchGeo.dispose();

  const lockX = L.leafW - 0.125;
  const lockBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.24, L.leafD + 0.046, 0.010, 1, 2.6));
  const lockBox = markNamedPart(makeMesh('door_lock_housing', lockBoxGeo, matIron));
  lockBox.position.set(lockX, 1.02, 0);
  doorOff.add(lockBox);
  lockBoxGeo.dispose();

  const lockCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.042, 0.016, 0.005, 1, 2.6));
  const lockCollar = makeMesh('door_lock_hazard_collar', lockCollarGeo, matHazard);
  lockCollar.position.set(lockX, 1.095, L.leafD * 0.5 + 0.026);
  doorOff.add(lockCollar);
  lockCollarGeo.dispose();

  const keyCylGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.024, 10);
  const keyCyl = makeMesh('door_key_cylinder', keyCylGeo, matBrushed);
  keyCyl.rotation.x = Math.PI * 0.5;
  keyCyl.position.set(lockX, 1.02, L.leafD * 0.5 + 0.026);
  doorOff.add(keyCyl);
  keyCylGeo.dispose();

  const deadboltGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.044, 8);
  for (const [bi, by] of [[1, 0.97], [2, 1.07]]) {
    const bolt = makeMesh(`door_deadbolt_${bi}`, deadboltGeo, matBrushed);
    bolt.rotation.z = Math.PI * 0.5;
    bolt.position.set(L.leafW + 0.006, by, 0);
    doorOff.add(bolt);
  }
  deadboltGeo.dispose();

  for (const zSgn of [-1, 1]) {
    const handlePts = [
      [lockX, 0.94, zSgn * (L.leafD * 0.5 + 0.018)],
      [lockX, 0.94, zSgn * (L.leafD * 0.5 + 0.072)],
      [lockX, 1.10, zSgn * (L.leafD * 0.5 + 0.072)],
      [lockX, 1.10, zSgn * (L.leafD * 0.5 + 0.018)]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.014, 14, 8, { profile: 'round' });
    const handleMesh = markNamedPart(makeMesh(`door_pull_handle_${zSgn > 0 ? 'f' : 'b'}`, handleGeo, matBrushed));
    doorOff.add(handleMesh);
    handleGeo.dispose();
  }

  const braceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024, -0.34], [0.024, -0.34], [0.024, 0.34], [-0.024, 0.34]],
    0.018, 0.004, { axis: 'z', cornerRadius: 0.005, bevelSegments: 1 }
  ));
  const backBrace = makeMesh('door_back_diag_brace', braceGeo, matIron);
  backBrace.position.set(leafCenterX, 0.79, -(L.leafD * 0.5 + 0.012));
  backBrace.rotation.z = 0.62;
  doorOff.add(backBrace);
  braceGeo.dispose();

  const matCellDecal = makeCanvasDecal('mat_cell_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D99B26';
    ctx2d.fillRect(0, 0, w, 22);
    ctx2d.fillRect(0, h - 22, w, 22);
    ctx2d.fillStyle = '#1E2228';
    for (let x = -32; x < w + 32; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 6, 22);
      ctx2d.lineTo(x - 12, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CELL 04', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('door_cell_stencil', lowerPanel, matCellDecal, [0.34, 0.15], {
    face: '+z',
    offsetUV: [0, -0.18],
    surfaceOffset: 0.0045,
    parent: doorOff
  });

  if (L.hasSecurityRig) {
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.08, 0.14, 0.010, 1, 2.6));
    const beaconBase = markNamedPart(makeMesh('security_beacon_base', beaconBaseGeo, matIron));
    beaconBase.position.set(0, L.doorH + 0.24, L.wallD * 0.5 + 0.055);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.10, 10);
    const beaconCore = markNamedPart(makeMesh('security_beacon_core', beaconCoreGeo, matBeaconGlow, false));
    beaconCore.position.set(0, L.doorH + 0.32, L.wallD * 0.5 + 0.075);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.12, 12);
    const beaconDome = makeMesh('security_beacon_glass', beaconDomeGeo, matGlass, false);
    beaconDome.position.set(0, L.doorH + 0.33, L.wallD * 0.5 + 0.075);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const beaconCapGeo = new THREE.CylinderGeometry(0.058, 0.058, 0.022, 12);
    const beaconCap = makeMesh('security_beacon_cap', beaconCapGeo, matIron);
    beaconCap.position.set(0, L.doorH + 0.395, L.wallD * 0.5 + 0.075);
    animGroup.add(beaconCap);
    beaconCapGeo.dispose();

    const keypadX = L.doorW * 0.5 + L.sidePierW * 0.48;
    const keypadY = 1.30;
    const keypadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.24, 0.068, 0.010, 1, 2.6));
    const keypadBox = markNamedPart(makeMesh('security_keypad_box', keypadGeo, matIron));
    keypadBox.position.set(keypadX, keypadY, L.wallD * 0.5 + 0.028);
    animGroup.add(keypadBox);
    keypadGeo.dispose();

    const keypadLedGeo = makeRoundedBox(0.088, 0.022, 0.016, 0.004, 1, 2.6);
    const keypadLed = makeMesh('security_keypad_led', keypadLedGeo, matBeaconGlow, false);
    keypadLed.position.set(keypadX, keypadY + 0.082, L.wallD * 0.5 + 0.058);
    animGroup.add(keypadLed);
    keypadLedGeo.dispose();

    const matKeypadDecal = makeCanvasDecal('mat_keypad_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E242B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#8FA3B8';
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 3; c++) {
          ctx2d.fillRect(24 + c * 32, 18 + r * 26, 22, 18);
        }
      }
      ctx2d.fillStyle = '#D99B26';
      ctx2d.font = 'bold 16px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('LOCK', w * 0.5, h - 10, w - 16);
    }, { width: 128, height: 144, roughness: 0.32, metalness: 0.15 });

    mountSurfaceDecal('security_keypad_face', keypadBox, matKeypadDecal, [0.11, 0.13], {
      face: '+z',
      offsetUV: [0, -0.032],
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    const conduitPts = [
      [0.06, L.doorH + 0.24, L.wallD * 0.5 + 0.022],
      [keypadX, L.doorH + 0.24, L.wallD * 0.5 + 0.022],
      [keypadX, keypadY + 0.10, L.wallD * 0.5 + 0.022]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.015, 16, 8, { profile: 'round' });
    const conduitMesh = markNamedPart(makeMesh('security_conduit_pipe', conduitGeo, matBrushed));
    animGroup.add(conduitMesh);
    conduitGeo.dispose();

    const backBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.18, 0.056, 0.008, 1, 2.6));
    const backBox = makeMesh('security_back_release', backBoxGeo, matIron);
    backBox.position.set(-keypadX, 1.28, -(L.wallD * 0.5 + 0.022));
    animGroup.add(backBox);
    backBoxGeo.dispose();

    const backBtnGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.020, 10);
    const backBtn = makeMesh('security_back_button', backBtnGeo, matHazard);
    backBtn.rotation.x = Math.PI * 0.5;
    backBtn.position.set(-keypadX, 1.28, -(L.wallD * 0.5 + 0.052));
    animGroup.add(backBtn);
    backBtnGeo.dispose();
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('wall_mount', animGroup, [L.doorW * 0.5 + L.sidePierW * 0.48, 1.65, L.wallD * 0.5 + 0.01], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_prison_door_wall',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}