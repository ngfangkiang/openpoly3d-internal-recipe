// Asset: spacesuit_locker_bay | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Twin-bay EVA airlock spacesuit locker with armored viewport doors, prismatic gear drawer,
// hanging spacesuit + helmet + O2 canisters, and optional overhead telemetry console.

export const meta = {
  id: 'spacesuit_locker_bay',
  name: 'Spacesuit Locker Bay',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'openable_cabinet',
    'openable_drawer',
    'eva_suit_storage',
    'customizable_colorway'
  ],
  sceneTags: [
    'spacesuit',
    'locker',
    'bay',
    'scifi',
    'eva',
    'airlock',
    'cabinet',
    'storage',
    'astronaut'
  ],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Left EVA bay interior hanger anchor for spacesuit torso or gear',
    slot_1: 'Right bay upper shelf anchor for EVA helmet or sensor pack',
    slot_2: 'Lower sliding drawer interior anchor for boots, tools, or kits',
    top_stack: 'Upper header deck center for stacking cargo crates or beacon units'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'mars_amber', 'deep_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bayWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.28,
      max: 1.84,
      step: 0.08
    },
    hasEvaSuit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOverheadConsole: {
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
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital EVA Locker Bay',
      values: {
        colorway: 'orbital_white',
        accentColor: '',
        bayWidth: 1.56,
        hasEvaSuit: true,
        hasOverheadConsole: true,
        openAmount: 0.35,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Sealed Empty Bay',
      values: {
        colorway: 'deep_slate',
        accentColor: '',
        bayWidth: 1.28,
        hasEvaSuit: false,
        hasOverheadConsole: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Wide Mars Colony Bay',
      values: {
        colorway: 'mars_amber',
        accentColor: '',
        bayWidth: 1.84,
        hasEvaSuit: true,
        hasOverheadConsole: true,
        openAmount: 0.85,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Airlock Night Standby',
      values: {
        colorway: 'deep_slate',
        accentColor: '#00E5FF',
        bayWidth: 1.64,
        hasEvaSuit: true,
        hasOverheadConsole: true,
        openAmount: 0.55,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Low-Profile Suit Bay',
      values: {
        colorway: 'orbital_white',
        accentColor: '#FF9E2C',
        bayWidth: 1.44,
        hasEvaSuit: true,
        hasOverheadConsole: false,
        openAmount: 0.25,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'eva_airlock_bulkhead_door',
    'pressurized_o2_supply_cart',
    'astronaut_helmet_workbench',
    'orbital_status_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeHelmetShell, makeHelmetVisor, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'mars_amber', 'deep_slate'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bayWidth = clamp(options.bayWidth, 1.28, 1.84, 1.56);
  const hasEvaSuit = options.hasEvaSuit !== undefined ? Boolean(options.hasEvaSuit) : true;
  const hasOverheadConsole = options.hasOverheadConsole !== undefined ? Boolean(options.hasOverheadConsole) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bayWidth, hasEvaSuit, hasOverheadConsole, openAmount, nightMode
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
    orbital_white: {
      hull: '#E2E9F0',
      frame: '#3A4452',
      steel: '#B8C4D0',
      rubber: '#282D35',
      suit: '#EEF3F7',
      suitTrim: '#E26A2C',
      tank: '#2F6FD6',
      visor: '#D9A238',
      glow: '#00E5FF'
    },
    mars_amber: {
      hull: '#D8C7AE',
      frame: '#333840',
      steel: '#C8A86A',
      rubber: '#2B2724',
      suit: '#EDE4D6',
      suitTrim: '#C9442B',
      tank: '#3B8C5A',
      visor: '#E6A835',
      glow: '#FF9E2C'
    },
    deep_slate: {
      hull: '#4B5666',
      frame: '#252B34',
      steel: '#BCC6D2',
      rubber: '#1E2229',
      suit: '#DCE4EC',
      suitTrim: '#2F6FD6',
      tank: '#D4A24C',
      visor: '#58C4E8',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const cabW = bayWidth * S;
  const cabD = 0.74 * S;
  const footH = 0.045 * S;
  const plinthH = 0.10 * S;
  const drawerBayH = 0.28 * S;
  const lockerY0 = footH + plinthH + drawerBayH;
  const lockerH = 1.44 * S;
  const headerH = 0.16 * S;
  const topDeckY = lockerY0 + lockerH + headerH;
  const sideWallW = 0.056 * S;
  const centerPierW = 0.076 * S;
  const singleBayW = (cabW - sideWallW * 2 - centerPierW) * 0.5;
  const bayCenterX = centerPierW * 0.5 + singleBayW * 0.5;
  const bayDepth = cabD - 0.05 * S;
  const doorThick = 0.036 * S;
  const doorW = singleBayW + 0.018 * S;
  const doorH = lockerH - 0.024 * S;
  const doorHingeX = cabW * 0.5 - sideWallW * 0.55;
  const doorHingeZ = cabD * 0.5 + 0.008 * S;
  const drawerW = cabW - sideWallW * 2 - 0.06 * S;
  const drawerH = drawerBayH - 0.048 * S;
  const drawerD = cabD - 0.14 * S;
  const drawerStroke = 0.34 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const L = strictLayout({
    S, cabW, cabD, footH, plinthH, drawerBayH, lockerY0, lockerH, headerH, topDeckY,
    sideWallW, centerPierW, singleBayW, bayCenterX, bayDepth,
    doorThick, doorW, doorH, doorHingeX, doorHingeZ,
    drawerW, drawerH, drawerD, drawerStroke, smooth,
    hasEvaSuit, hasOverheadConsole
  });

  const matHull = makeMat('mat_locker_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_locker_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.52, metalness: 0.28, hdrMetalness: 0.56, microKind: 'metal'
  });
  const matSteel = makeMat('mat_locker_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_locker_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSuit = makeMat('mat_eva_suit', 'cloth_accent', {
    color: pal.suit, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matSuitTrim = makeMat('mat_eva_trim', 'cloth_accent', {
    color: pal.suitTrim, roughness: 0.64, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matTank = makeMat('mat_o2_tank', 'metal_hardware', {
    color: pal.tank, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.82
  });
  const matGlass = makeMat('mat_locker_glass', 'glass_clear', {
    color: '#A6DCF2', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matVisor = makeMat('mat_eva_visor', 'glass_clear', {
    color: pal.visor, roughness: 0.08, metalness: 0.48, hdrMetalness: 0.88
  });
  const matGlow = makeMat('mat_locker_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_locker_hull) matByName.mat_locker_hull.color.set(p.hull);
    if (matByName.mat_locker_frame) matByName.mat_locker_frame.color.set(p.frame);
    if (matByName.mat_locker_steel) matByName.mat_locker_steel.color.set(p.steel);
    if (matByName.mat_locker_rubber) matByName.mat_locker_rubber.color.set(p.rubber);
    if (matByName.mat_eva_suit) matByName.mat_eva_suit.color.set(p.suit);
    if (matByName.mat_eva_trim) matByName.mat_eva_trim.color.set(p.suitTrim);
    if (matByName.mat_o2_tank) matByName.mat_o2_tank.color.set(p.tank);
    if (matByName.mat_eva_visor) matByName.mat_eva_visor.color.set(p.visor);
    if (matByName.mat_locker_glow) {
      matByName.mat_locker_glow.color.set(gHex);
      setDayEmissive(matByName.mat_locker_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_locker_glow, gHex, 1.55);
    }
  });

  // ---- 1. Base Plinth, Feet & Lower Drawer Housing ----
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.footH, 0.15 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`locker_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.11 * S), L.footH * 0.5, sz * (L.cabD * 0.5 - 0.11 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthMesh = markNamedPart(makeMesh(
    'locker_base_plinth',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.02 * S, L.plinthH, L.cabD + 0.03 * S, 0.016 * S, 2, L.smooth)),
    matFrame
  ));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0.008 * S);
  animGroup.add(plinthMesh);

  const drawerHousing = markNamedPart(makeMesh(
    'locker_drawer_housing',
    makeRecessedPanel(L.cabW, L.drawerBayH, L.cabD, 0.045 * S, L.cabD - 0.08 * S, 0.012 * S, { upAxis: '+z' }),
    matFrame
  ));
  drawerHousing.position.set(0, L.footH + L.plinthH + L.drawerBayH * 0.5, 0);
  animGroup.add(drawerHousing);

  // ---- 2. Twin Recessed Locker Bays, Outer Cheeks & Center Pier ----
  const bayGeo = makeRecessedPanel(
    L.singleBayW + 0.052 * S, L.lockerH, L.bayDepth,
    0.034 * S, L.bayDepth - 0.085 * S, 0.012 * S, { upAxis: '+z' }
  );
  const bayL = markNamedPart(makeMesh('locker_bay_left', bayGeo, matHull));
  bayL.position.set(L.bayCenterX, L.lockerY0 + L.lockerH * 0.5, -0.012 * S);
  const bayR = markNamedPart(makeMesh('locker_bay_right', bayGeo, matHull));
  bayR.position.set(-L.bayCenterX, L.lockerY0 + L.lockerH * 0.5, -0.012 * S);
  animGroup.add(bayL, bayR);
  bayGeo.dispose();

  const centerPier = markNamedPart(makeMesh(
    'locker_center_pier',
    bakeConvexEdgeHighlight(makeRoundedBox(L.centerPierW, L.lockerH + 0.016 * S, L.cabD - 0.01 * S, 0.012 * S, 2, L.smooth)),
    matFrame
  ));
  centerPier.position.set(0, L.lockerY0 + L.lockerH * 0.5, 0);
  animGroup.add(centerPier);

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sideWallW + 0.014 * S, L.lockerH + 0.02 * S, L.cabD, 0.016 * S, 2, L.smooth));
  const ribGeo = makeRoundedBox(0.022 * S, L.lockerH * 0.84, 0.075 * S, 0.008 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`locker_side_cheek_${tag}`, cheekGeo, matHull));
    cheek.position.set(sx * (L.cabW * 0.5 - L.sideWallW * 0.5 + 0.004 * S), L.lockerY0 + L.lockerH * 0.5, 0);
    animGroup.add(cheek);

    for (const sz of [-1, 1]) {
      const rib = makeMesh(`locker_side_rib_${tag}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matFrame);
      rib.position.set(sx * (L.cabW * 0.5 + 0.012 * S), L.lockerY0 + L.lockerH * 0.5, sz * (L.cabD * 0.28));
      animGroup.add(rib);
    }

    makeStrutBetween(
      `locker_side_grab_${tag}`,
      [sx * (L.cabW * 0.5 + 0.036 * S), L.lockerY0 + L.lockerH * 0.42, 0.08 * S],
      [sx * (L.cabW * 0.5 + 0.036 * S), L.lockerY0 + L.lockerH * 0.62, 0.08 * S],
      0.011 * S, matSteel, { parent: animGroup, embed: 0.004 * S }
    );
    for (const hy of [L.lockerY0 + L.lockerH * 0.42, L.lockerY0 + L.lockerH * 0.62]) {
      makeStrutBetween(
        `locker_grab_standoff_${tag}_${hy > 1.2 ? 'top' : 'bot'}`,
        [sx * (L.cabW * 0.5 - 0.008 * S), hy, 0.08 * S],
        [sx * (L.cabW * 0.5 + 0.038 * S), hy, 0.08 * S],
        0.010 * S, matSteel, { parent: animGroup }
      );
    }
  }
  cheekGeo.dispose();
  ribGeo.dispose();

  // Asymmetric Side Airlock Umbilical Manifold + Circular Pressure Gauge (-X Side)
  const sidePanelX = -L.cabW * 0.5 - 0.022 * S;
  const umbBox = markNamedPart(makeMesh(
    'locker_side_umbilical_box',
    bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.34 * S, 0.24 * S, 0.012 * S, 2, 2.5)),
    matFrame
  ));
  umbBox.position.set(sidePanelX, L.lockerY0 + L.lockerH * 0.72, -0.04 * S);
  animGroup.add(umbBox);

  const rGauge = 0.058 * S;
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [rGauge, 0], [rGauge, 0.026 * S], [rGauge * 0.86, 0.032 * S], [0, 0.032 * S]
  ], 16);
  const gaugeBezel = makeMesh('locker_side_pressure_gauge', gaugeBezelGeo, matSteel);
  gaugeBezel.rotation.z = Math.PI * 0.5;
  gaugeBezel.position.set(sidePanelX - 0.024 * S, L.lockerY0 + L.lockerH * 0.78, -0.04 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_locker_gauge_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#151B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9FB2C6';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, Math.PI * 1.15, Math.PI * 1.95);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF5544';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8F0F8';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('kPa', w * 0.5, h * 0.78, w * 0.55);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.1,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('locker_side_gauge_face', gaugeBezel, matGaugeDial, [rGauge * 1.66, rGauge * 1.66], {
    face: '-x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // ---- 3. Header Deck & Top-Down Details ----
  const headerMesh = markNamedPart(makeMesh(
    'locker_top_header',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, L.headerH, L.cabD + 0.024 * S, 0.022 * S, 2, L.smooth)),
    matHull
  ));
  headerMesh.position.set(0, L.lockerY0 + L.lockerH + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);

  const headerTrim = makeMesh(
    'locker_header_front_band',
    makeRoundedBox(L.cabW - 0.08 * S, 0.042 * S, 0.024 * S, 0.008 * S, 1, 2.6),
    matFrame
  );
  headerTrim.position.set(0, L.lockerY0 + L.lockerH + L.headerH * 0.5, L.cabD * 0.5 + 0.012 * S);
  animGroup.add(headerTrim);

  const topDuct = makeMesh(
    'locker_top_duct_box',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.42, 0.052 * S, L.cabD * 0.38, 0.012 * S, 1, 2.6)),
    matFrame
  );
  topDuct.position.set(0, L.topDeckY + 0.022 * S, -L.cabD * 0.18);
  animGroup.add(topDuct);

  const rLug = 0.024 * S;
  const lugGeo = new THREE.TorusGeometry(rLug, 0.007 * S, 8, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`locker_lift_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matSteel);
      lug.position.set(sx * (L.cabW * 0.5 - 0.10 * S), L.topDeckY + 0.018 * S, sz * (L.cabD * 0.5 - 0.10 * S));
      animGroup.add(lug);
    }
  }
  lugGeo.dispose();

  // ---- 4. Back-3/4 Mechanical Service Panel, Manifold Conduits & Louvers ----
  const rearHatch = markNamedPart(makeMesh(
    'locker_rear_service_hatch',
    makeRecessedPanel(L.cabW * 0.62, L.lockerH * 0.58, 0.042 * S, 0.036 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }),
    matFrame
  ));
  rearHatch.position.set(0, L.lockerY0 + L.lockerH * 0.56, -L.cabD * 0.5 - 0.008 * S);
  animGroup.add(rearHatch);

  const ventSlatGeo = makeRoundedBox(L.cabW * 0.54, 0.022 * S, 0.036 * S, 0.005 * S, 1, 2.6);
  for (let v = 0; v < 5; v++) {
    const slat = makeMesh(`locker_rear_vent_${v + 1}`, ventSlatGeo, matSteel);
    slat.position.set(0, L.lockerY0 + 0.12 * S + v * 0.044 * S, -L.cabD * 0.5 - 0.012 * S);
    slat.rotation.x = 0.35;
    animGroup.add(slat);
  }
  ventSlatGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pipeX = sx * (L.cabW * 0.38);
    const pipeGeo = makeTaperedTube([
      [pipeX, L.footH + 0.16 * S, -L.cabD * 0.5 + 0.02 * S],
      [pipeX, L.footH + 0.22 * S, -L.cabD * 0.5 - 0.052 * S],
      [pipeX, L.topDeckY - 0.10 * S, -L.cabD * 0.5 - 0.052 * S],
      [pipeX, L.topDeckY - 0.06 * S, -L.cabD * 0.5 + 0.02 * S]
    ], 0.024 * S, 14, 10, { capEnds: true });
    animGroup.add(makeMesh(`locker_rear_conduit_${tag}`, pipeGeo, matSteel));
    pipeGeo.dispose();

    for (const cy of [L.lockerY0 + 0.28 * S, L.lockerY0 + 1.08 * S]) {
      const clampBracket = makeMesh(
        `locker_rear_clamp_${tag}_${cy > 1.0 ? 'up' : 'low'}`,
        makeRoundedBox(0.072 * S, 0.036 * S, 0.062 * S, 0.008 * S, 1, 2.6),
        matFrame
      );
      clampBracket.position.set(pipeX, cy, -L.cabD * 0.5 - 0.032 * S);
      animGroup.add(clampBracket);
    }
  }

  // ---- 5. Bay Interior Fittings, Lighting & Optional EVA Spacesuit + Helmet + O2 ----
  const bayLightGeo = makeRoundedBox(L.singleBayW * 0.62, 0.018 * S, 0.042 * S, 0.006 * S, 1, 2.6);
  const grateGeo = makeRoundedBox(L.singleBayW * 0.84, 0.022 * S, L.bayDepth * 0.72, 0.006 * S, 1, 2.6);
  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bx = sgn * L.bayCenterX;
    const bayLight = makeMesh(`locker_bay_light_${tag}`, bayLightGeo, matGlow, false);
    bayLight.position.set(bx, L.lockerY0 + L.lockerH - 0.044 * S, 0.04 * S);
    const grate = makeMesh(`locker_boot_grate_${tag}`, grateGeo, matRubber);
    grate.position.set(bx, L.lockerY0 + 0.046 * S, 0);
    animGroup.add(bayLight, grate);

    makeStrutBetween(
      `locker_hanger_bar_${tag}`,
      [bx - L.singleBayW * 0.45, L.lockerY0 + L.lockerH - 0.12 * S, -0.02 * S],
      [bx + L.singleBayW * 0.45, L.lockerY0 + L.lockerH - 0.12 * S, -0.02 * S],
      0.014 * S, matSteel, { parent: animGroup, embed: 0.015 * S }
    );
  }
  bayLightGeo.dispose();
  grateGeo.dispose();

  // Right Bay Helmet Shelf (Always Present for Socket Anchor)
  const shelfY = L.lockerY0 + L.lockerH * 0.66;
  const helmetShelf = markNamedPart(makeMesh(
    'locker_helmet_shelf',
    bakeConvexEdgeHighlight(makeRoundedBox(L.singleBayW * 0.90, 0.030 * S, L.bayDepth * 0.76, 0.008 * S, 1, 2.6)),
    matFrame
  ));
  helmetShelf.position.set(-L.bayCenterX, shelfY, -0.02 * S);
  animGroup.add(helmetShelf);

  if (L.hasEvaSuit) {
    // Left Bay (+X): Hanging Sculpted EVA Spacesuit
    const suitGroup = markNamedPart(makeGroup('eva_spacesuit_assembly'));
    suitGroup.position.set(L.bayCenterX, L.lockerY0 + 0.06 * S, -0.01 * S);
    animGroup.add(suitGroup);

    const suitScale = clamp(L.singleBayW / 0.67, 0.82, 1.08, 1.0);
    const torsoW = 0.34 * suitScale;
    const torsoH = 0.44 * S;
    const torsoD = 0.22 * S;
    const torsoY = 0.86 * S;

    const hangerHook = makeMesh(
      'eva_suit_hanger_yoke',
      makeRoundedBox(torsoW * 0.96, 0.036 * S, 0.08 * S, 0.012 * S, 1, 2.5),
      matSteel
    );
    hangerHook.position.set(0, 1.24 * S, -0.01 * S);
    suitGroup.add(hangerHook);
    makeStrutBetween('eva_suit_hanger_stem', [0, 1.24 * S, -0.01 * S], [0, torsoY + torsoH * 0.48, 0], 0.016 * S, matSteel, { parent: suitGroup });

    const hutMesh = markNamedPart(makeMesh(
      'eva_suit_torso',
      bakeConvexEdgeHighlight(makeRoundedBox(torsoW, torsoH, torsoD, 0.055 * suitScale, 2, 2.35, 1.08)),
      matSuit
    ));
    hutMesh.position.set(0, torsoY, 0.01 * S);
    suitGroup.add(hutMesh);

    const neckRing = makeMesh('eva_suit_neck_ring', new THREE.TorusGeometry(0.095 * suitScale, 0.018 * S, 8, 16), matSteel);
    neckRing.rotation.x = Math.PI * 0.5;
    neckRing.position.set(0, torsoY + torsoH * 0.5 + 0.008 * S, 0.01 * S);
    suitGroup.add(neckRing);

    const dcmBox = makeMesh(
      'eva_suit_chest_dcm',
      bakeConvexEdgeHighlight(makeRoundedBox(0.16 * suitScale, 0.13 * S, 0.065 * S, 0.012 * S, 1, 2.5)),
      matFrame
    );
    dcmBox.position.set(0, torsoY + 0.04 * S, torsoD * 0.5 + 0.025 * S);
    suitGroup.add(dcmBox);

    const dcmLed = makeMesh('eva_suit_dcm_led', makeRoundedBox(0.06 * suitScale, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlow, false);
    dcmLed.position.set(0, torsoY + 0.072 * S, torsoD * 0.5 + 0.056 * S);
    suitGroup.add(dcmLed);

    const plssPack = makeMesh(
      'eva_suit_plss_backpack',
      bakeConvexEdgeHighlight(makeRoundedBox(torsoW * 0.84, torsoH * 0.94, 0.13 * S, 0.024 * S, 2, 2.45)),
      matHull
    );
    plssPack.position.set(0, torsoY + 0.02 * S, -torsoD * 0.5 - 0.055 * S);
    suitGroup.add(plssPack);

    const waistRing = makeMesh('eva_suit_waist_belt', makeRoundedBox(torsoW * 0.92, 0.058 * S, torsoD * 0.98, 0.016 * S, 1, 2.4), matSuitTrim);
    waistRing.position.set(0, torsoY - torsoH * 0.5, 0.01 * S);
    suitGroup.add(waistRing);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const armX = sx * (torsoW * 0.5 + 0.036 * suitScale);
      const armGeo = makeTaperedTube([
        [sx * (torsoW * 0.42), torsoY + 0.13 * S, 0.01 * S],
        [armX, torsoY - 0.04 * S, 0.02 * S],
        [armX * 1.03, torsoY - 0.28 * S, 0.03 * S]
      ], [0.058 * suitScale, 0.052 * suitScale, 0.046 * suitScale], 10, 10, { capEnds: true });
      suitGroup.add(makeMesh(`eva_suit_arm_${tag}`, armGeo, matSuit));
      armGeo.dispose();

      const cuff = makeMesh(`eva_suit_cuff_${tag}`, new THREE.TorusGeometry(0.046 * suitScale, 0.011 * S, 8, 12), matSuitTrim);
      cuff.rotation.x = Math.PI * 0.5;
      cuff.position.set(armX * 1.03, torsoY - 0.28 * S, 0.03 * S);
      suitGroup.add(cuff);

      const legX = sx * (0.088 * suitScale);
      const legGeo = makeTaperedTube([
        [legX, torsoY - torsoH * 0.48, 0.01 * S],
        [legX, 0.36 * S, 0.01 * S],
        [legX, 0.12 * S, 0.01 * S]
      ], [0.072 * suitScale, 0.064 * suitScale, 0.058 * suitScale], 10, 10, { capEnds: true });
      suitGroup.add(makeMesh(`eva_suit_leg_${tag}`, legGeo, matSuit));
      legGeo.dispose();

      const boot = makeMesh(
        `eva_suit_boot_${tag}`,
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * suitScale, 0.11 * S, 0.19 * S, 0.024 * S, 2, 2.35)),
        matRubber
      );
      boot.position.set(legX, 0.065 * S, 0.04 * S);
      suitGroup.add(boot);
    }

    // Right Bay (-X): EVA Helmet on Upper Shelf + Twin O2 Canisters Below
    const helmCradle = makeMesh('eva_helmet_cradle', new THREE.TorusGeometry(0.105 * S, 0.018 * S, 8, 16), matRubber);
    helmCradle.rotation.x = Math.PI * 0.5;
    helmCradle.position.set(-L.bayCenterX, shelfY + 0.028 * S, 0.01 * S);
    animGroup.add(helmCradle);

    const helmH = 0.27 * S;
    const helmCfg = {
      style: 'eva_helmet',
      expand: 0.022 * S,
      wallThick: 0.016 * S,
      faceOpenHalfWDeg: 60,
      faceTopElevDeg: 38,
      faceBotElevDeg: -34
    };
    const helmShellGeo = makeHelmetShell(helmH, helmCfg);
    const helmShell = markNamedPart(makeMesh('eva_helmet_shell', helmShellGeo, matSuit));
    helmShell.position.set(-L.bayCenterX, shelfY + 0.028 * S + helmH * 0.48, 0.01 * S);
    animGroup.add(helmShell);
    helmShellGeo.dispose();

    const helmVisorGeo = makeHelmetVisor(helmH, { ...helmCfg, visorStyle: 'eva_dome' });
    const helmVisor = markNamedPart(makeMesh('eva_helmet_visor', helmVisorGeo, matVisor));
    helmVisor.position.copy(helmShell.position);
    animGroup.add(helmVisor);
    helmVisorGeo.dispose();

    // Twin O2 Life-Support Tanks on Lower Right Bay Rack
    const rTank = 0.072 * S;
    const tankH = 0.56 * S;
    const tankGeo = makeLatheProfile([
      [0, 0], [rTank * 0.92, 0], [rTank, 0.03 * S], [rTank, tankH - 0.09 * S],
      [rTank * 0.65, tankH - 0.03 * S], [rTank * 0.30, tankH], [0, tankH]
    ], 14);
    const valveGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.026 * S, 0.055 * S], [0.036 * S, 0.068 * S], [0, 0.075 * S]
    ], 10);
    for (const [ti, dx] of [[-1, -0.095 * S], [1, 0.095 * S]]) {
      const tx = -L.bayCenterX + dx;
      const tank = markNamedPart(makeMesh(`eva_o2_tank_${ti < 0 ? 'l' : 'r'}`, tankGeo, matTank));
      tank.position.set(tx, L.lockerY0 + 0.06 * S, -0.06 * S);
      const valve = makeMesh(`eva_o2_valve_${ti < 0 ? 'l' : 'r'}`, valveGeo, matSteel);
      valve.position.set(tx, L.lockerY0 + 0.06 * S + tankH - 0.008 * S, -0.06 * S);
      animGroup.add(tank, valve);
    }
    tankGeo.dispose();
    valveGeo.dispose();

    const tankClamp = makeMesh(
      'eva_o2_tank_clamp',
      makeRoundedBox(0.32 * S, 0.042 * S, 0.05 * S, 0.008 * S, 1, 2.6),
      matFrame
    );
    tankClamp.position.set(-L.bayCenterX, L.lockerY0 + 0.36 * S, -0.02 * S);
    animGroup.add(tankClamp);

    const hoseGeo = makeTaperedTube([
      [-L.bayCenterX - 0.095 * S, L.lockerY0 + 0.06 * S + tankH + 0.04 * S, -0.06 * S],
      [-L.bayCenterX, L.lockerY0 + 0.06 * S + tankH + 0.12 * S, 0.04 * S],
      [-L.bayCenterX + 0.095 * S, L.lockerY0 + 0.06 * S + tankH + 0.04 * S, -0.06 * S]
    ], 0.014 * S, 12, 8, { capEnds: true });
    animGroup.add(makeMesh('eva_o2_umbilical_hose', hoseGeo, matRubber));
    hoseGeo.dispose();
  }

  // ---- 6. Articulated Outward-Swinging Armored Viewport Doors (door_l_pivot & door_r_pivot) ----
  const makeDoorStencil = (name, codeText, subText) => makeCanvasDecal(name, (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A835';
    ctx2d.fillRect(0, 0, 18, h);
    ctx2d.fillStyle = '#EDF3F8';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText(codeText, 30, 52, w - 44);
    ctx2d.fillStyle = '#9CB0C4';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText(subText, 30, 88, w - 44);
  }, { width: 256, height: 112, roughness: 0.38, metalness: 0.15 });

  const matStencilL = makeDoorStencil('mat_door_stencil_l', 'BAY-01', 'EVA SUIT LOCK');
  const matStencilR = makeDoorStencil('mat_door_stencil_r', 'BAY-02', 'HELMET / O2');

  for (const sgn of [1, -1]) {
    const isLeft = sgn > 0;
    const tag = isLeft ? 'l' : 'r';
    const openRatio = isLeft ? openAmount : openAmount * 0.65;
    const openRad = isLeft ? openRatio * 1.38 : -openRatio * 1.38;

    const doorPivot = markNamedPart(mountPivotAtLocal(
      `door_${tag}_pivot`,
      animGroup,
      [sgn * L.doorHingeX, L.lockerY0 + L.lockerH * 0.5, L.doorHingeZ],
      {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: isLeft ? { y: [0, 110] } : { y: [-110, 0] },
        defaultOpenRatio: openRatio
      }
    ));
    const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openRad, 0] });

    // Panel extends inward from hinge toward center (-sgn * X)
    const dirX = -sgn;
    const centerX = dirX * L.doorW * 0.5;
    const railW = 0.072 * S;
    const topRailH = 0.14 * S;
    const botRailH = 0.34 * S;
    const winW = L.doorW - railW * 2;
    const winH = L.doorH - topRailH - botRailH;
    const winCenterY = (botRailH - topRailH) * 0.5;

    const topRail = makeMesh(
      `door_${tag}_rail_top`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, topRailH, L.doorThick, 0.008 * S, 1, 2.5)),
      matHull
    );
    topRail.position.set(centerX, L.doorH * 0.5 - topRailH * 0.5, 0);

    const botRail = markNamedPart(makeMesh(
      `door_${tag}_panel_bot`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, botRailH, L.doorThick, 0.008 * S, 1, 2.5)),
      matHull
    ));
    botRail.position.set(centerX, -L.doorH * 0.5 + botRailH * 0.5, 0);

    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, winH + 0.012 * S, L.doorThick, 0.008 * S, 1, 2.5));
    const outerStile = makeMesh(`door_${tag}_stile_outer`, stileGeo, matHull);
    outerStile.position.set(dirX * railW * 0.5, winCenterY, 0);
    const innerStile = makeMesh(`door_${tag}_stile_inner`, stileGeo, matHull);
    innerStile.position.set(dirX * (L.doorW - railW * 0.5), winCenterY, 0);
    stileGeo.dispose();

    const glassPane = makeMesh(
      `door_${tag}_viewport_glass`,
      makeRoundedBox(winW + 0.012 * S, winH + 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5),
      matGlass, false
    );
    glassPane.position.set(centerX, winCenterY, 0);

    const midMullion = makeMesh(
      `door_${tag}_mullion`,
      makeRoundedBox(winW + 0.01 * S, 0.032 * S, L.doorThick * 0.72, 0.006 * S, 1, 2.6),
      matFrame
    );
    midMullion.position.set(centerX, winCenterY - winH * 0.14, 0.004 * S);

    const latchBar = makeMesh(
      `door_${tag}_latch_handle`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.24 * S, 0.034 * S, 0.008 * S, 1, 2.6)),
      matSteel
    );
    latchBar.position.set(dirX * (L.doorW - railW * 0.52), winCenterY - 0.12 * S, L.doorThick * 0.5 + 0.018 * S);

    const statusLed = makeMesh(
      `door_${tag}_status_led`,
      makeRoundedBox(0.09 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.6),
      matGlow, false
    );
    statusLed.position.set(centerX, L.doorH * 0.5 - topRailH * 0.5, L.doorThick * 0.5 + 0.005 * S);

    doorOff.add(topRail, botRail, outerStile, innerStile, glassPane, midMullion, latchBar, statusLed);

    mountSurfaceDecal(
      `door_${tag}_stencil_decal`,
      botRail,
      isLeft ? matStencilL : matStencilR,
      [L.doorW * 0.56, botRailH * 0.52],
      { face: '+z', surfaceOffset: 0.0045 * S, parent: doorOff }
    );

    // Dual Hinge Knuckles
    const knuckleGeo = makeLatheProfile([[0, -0.042 * S], [0.016 * S, -0.042 * S], [0.016 * S, 0.042 * S], [0, 0.042 * S]], 10);
    for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
      const knuckle = makeMesh(`door_${tag}_hinge_${hy > 0 ? 'top' : 'bot'}`, knuckleGeo, matSteel);
      knuckle.position.set(0, hy, 0.004 * S);
      doorOff.add(knuckle);
    }
    knuckleGeo.dispose();

    addAutoCollider(doorOff, {
      name: `col_door_${tag}`,
      type: 'box',
      parentNode: doorOff,
      layer: 'prop'
    });
  }

  // ---- 7. Lower Sliding Gear & Boot Drawer (prismatic_slide) ----
  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_gear_pivot',
    animGroup,
    [0, L.footH + L.plinthH + L.drawerBayH * 0.5, L.cabD * 0.5 - 0.036 * S],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerStroke] },
      defaultOpenRatio: openAmount * 0.7
    }
  ));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_gear_slide_offset', {
    pos: [0, 0, openAmount * 0.7 * L.drawerStroke]
  });

  const drawerBox = markNamedPart(makeMesh(
    'locker_gear_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.76, 0.008 * S, { upAxis: '+y' }),
    matFrame
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);

  const drawerFront = markNamedPart(makeMesh(
    'locker_gear_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.014 * S, 0.030 * S, 0.010 * S, 2, L.smooth)),
    matHull
  ));
  drawerFront.position.set(0, 0, 0.014 * S);

  const drawerPull = makeMesh(
    'locker_gear_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.34, 0.026 * S, 0.032 * S, 0.008 * S, 1, 2.6)),
    matSteel
  );
  drawerPull.position.set(0, 0.032 * S, 0.038 * S);

  const matHazardDecal = makeCanvasDecal('mat_drawer_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6A835';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#20242C';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 22, h);
      ctx2d.lineTo(x + 22 + h, 0);
      ctx2d.lineTo(x + h, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 256, height: 32, roughness: 0.48, metalness: 0.08 });

  drawerOff.add(drawerBox, drawerFront, drawerPull);
  mountSurfaceDecal('locker_drawer_hazard_stripe', drawerFront, matHazardDecal, [L.drawerW * 0.82, 0.034 * S], {
    face: '+z', offsetUV: [0, -0.058 * S], surfaceOffset: 0.0045 * S, parent: drawerOff
  });

  addAutoCollider(drawerOff, {
    name: 'col_drawer_gear',
    type: 'box',
    parentNode: drawerOff,
    layer: 'prop'
  });

  // ---- 8. Optional Overhead Airlock Telemetry Console ----
  if (L.hasOverheadConsole) {
    const consoleW = L.cabW * 0.72;
    const consoleH = 0.22 * S;
    const consoleD = 0.24 * S;
    const consoleY = L.topDeckY + consoleH * 0.5 - 0.012 * S;

    const consoleBody = markNamedPart(makeMesh(
      'locker_overhead_console',
      bakeConvexEdgeHighlight(makeRoundedBox(consoleW, consoleH, consoleD, 0.022 * S, 2, L.smooth)),
      matFrame
    ));
    consoleBody.position.set(0, consoleY, L.cabD * 0.5 - consoleD * 0.5 - 0.02 * S);
    animGroup.add(consoleBody);

    const screenBezel = makeMesh(
      'locker_console_bezel',
      makeRecessedPanel(consoleW * 0.62, consoleH * 0.74, 0.036 * S, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
      matSteel
    );
    screenBezel.position.set(0, consoleY, L.cabD * 0.5 - 0.016 * S);
    animGroup.add(screenBezel);

    const matScreen = makeCanvasDecal('mat_locker_telemetry_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0B1622';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 34px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('EVA AIRLOCK BAY // READY', 28, 56, w - 56);
      ctx2d.fillStyle = '#3FB950';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.fillText('O2 PRESS: 98.4%   SEAL: OK', 28, 106, w - 56);
      ctx2d.strokeStyle = '#3FB950';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      for (let i = 0; i <= 16; i++) {
        const px = 28 + (i / 16) * (w - 56);
        const py = 160 + Math.sin(i * 1.1) * 18;
        if (i === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.stroke();
    }, {
      width: 512, height: 224, transparent: false, roughness: 0.14, metalness: 0.05,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.35
    });
    mountSurfaceDecal('locker_telemetry_display', screenBezel, matScreen, [consoleW * 0.55, consoleH * 0.58], {
      face: '+z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    for (const sx of [-1, 1]) {
      const beacon = makeMesh(
        `locker_console_beacon_${sx > 0 ? 'l' : 'r'}`,
        makeRoundedBox(0.08 * S, 0.048 * S, 0.022 * S, 0.008 * S, 1, 2.5),
        matGlow, false
      );
      beacon.position.set(sx * (consoleW * 0.40), consoleY, L.cabD * 0.5 - 0.012 * S);
      animGroup.add(beacon);
    }
  }

  // ---- 9. Sockets & Primary Collider ----
  addSocket('interior_socket', animGroup, [L.bayCenterX, L.lockerY0 + L.lockerH * 0.58, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.bayCenterX, shelfY + 0.03 * S, 0.01 * S], [0, 0, 0], {
    accepts: ['helmet', 'prop_small', 'pickup']
  });
  addSocket('slot_2', drawerOff, [0, -0.02 * S, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('top_stack', animGroup, [0, L.topDeckY + (L.hasOverheadConsole ? 0.21 * S : 0.0), -0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, drawerHousing, bayL, bayR, headerMesh], {
    name: 'col_locker_body',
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