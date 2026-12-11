// Asset: street_newspaper_stand | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Stylized sidewalk newspaper stand with hinged lower service door, tiered press racks, striped awning & backlit marquee
export const meta = {
  id: 'street_newspaper_stand',
  name: 'Street Newspaper Stand',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['city', 'street', 'newsstand', 'newspaper', 'kiosk', 'signage', 'sidewalk', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower service cabinet behind the hinged door for bundled stock or pickups',
    slot_1: 'Front-left counter ledge for small street props, coffee cup, or coin tray',
    slot_2: 'Front-right counter ledge for small props or flyers',
    top_stack: 'Top center of marquee header for rooftop props or street birds'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_green',
      options: ['classic_green', 'paris_bordeaux', 'metro_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.05,
      max: 1.75,
      step: 0.05
    },
    stackCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSideRack: {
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
      label: 'Classic Green Newsstand',
      values: { colorway: 'classic_green', accentColor: '', standWidth: 1.38, stackCount: 3, hasSideRack: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Metro Corner Stand',
      values: { colorway: 'metro_cobalt', accentColor: '', standWidth: 1.05, stackCount: 2, hasSideRack: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Boulevard Kiosk',
      values: { colorway: 'paris_bordeaux', accentColor: '', standWidth: 1.75, stackCount: 4, hasSideRack: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Late Edition Lit Stand',
      values: { colorway: 'classic_green', accentColor: '#FF9E2C', standWidth: 1.45, stackCount: 3, hasSideRack: true, openAmount: 0.2, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Stock Broadsheet Stand',
      values: { colorway: 'paris_bordeaux', accentColor: '#00E5FF', standWidth: 1.25, stackCount: 4, hasSideRack: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'sidewalk_mailbox_pillar',
    'vintage_street_lamp',
    'wooden_park_bench',
    'city_bus_stop_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_green', 'paris_bordeaux', 'metro_cobalt'], 'classic_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standWidth = clamp(options.standWidth, 1.05, 1.75, 1.38);
  const stackCount = clampInt(options.stackCount, 2, 4, 3);
  const hasSideRack = options.hasSideRack !== undefined ? Boolean(options.hasSideRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standWidth, stackCount, hasSideRack, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_green: {
      body: '#2F664A',
      wood: '#9C6B3F',
      awningA: '#C93B4B',
      awningB: '#FFF4E0',
      iron: '#363D47',
      brass: '#D4A24C',
      glow: '#FF9E2C',
      paper: '#F4ECE0',
      magA: '#2F6FD6',
      magB: '#E06B3B'
    },
    paris_bordeaux: {
      body: '#7A2838',
      wood: '#7C4F2B',
      awningA: '#2E5A44',
      awningB: '#FFF3DC',
      iron: '#32363E',
      brass: '#DFB15B',
      glow: '#FFB347',
      paper: '#F5EDE2',
      magA: '#D64550',
      magB: '#3B8C5A'
    },
    metro_cobalt: {
      body: '#2C568A',
      wood: '#8D613A',
      awningA: '#D97B29',
      awningB: '#F2F6FA',
      iron: '#39414C',
      brass: '#C9B36B',
      glow: '#00E5FF',
      paper: '#EFF2F5',
      magA: '#E8A838',
      magB: '#C93B4B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.036;
  const plinthH = 0.082;
  const cabH = 0.78;
  const baseW = standWidth;
  const baseD = 0.72;
  const frameBorder = 0.068;
  const recessDepth = 0.24;
  const counterY = footH + plinthH + cabH;
  const counterThick = 0.058;
  const counterTopY = counterY + counterThick;
  const postW = 0.064;
  const postH = 0.96;
  const postTopY = counterTopY + postH;
  const backZ = -baseD * 0.5 + postW * 0.5 + 0.008;
  const awningW = baseW + 0.16;
  const awningD = baseD + 0.34;
  const awningSlopeRad = 0.26;
  const awningRearY = postTopY + 0.02;
  const marqueeW = baseW * 0.88;
  const marqueeH = 0.26;
  const marqueeD = 0.14;
  const marqueeY = postTopY + marqueeH * 0.5 + 0.055;
  const doorW = baseW - frameBorder * 2 - 0.024;
  const doorH = cabH - frameBorder * 2 - 0.024;
  const doorThick = 0.028;
  const doorHingeX = -doorW * 0.5;
  const doorHingeY = footH + plinthH + cabH * 0.5;
  const doorHingeZ = baseD * 0.5 + 0.008;

  const L = strictLayout({
    footH, plinthH, cabH, baseW, baseD, frameBorder, recessDepth,
    counterY, counterThick, counterTopY, postW, postH, postTopY, backZ,
    awningW, awningD, awningSlopeRad, awningRearY,
    marqueeW, marqueeH, marqueeD, marqueeY,
    doorW, doorH, doorThick, doorHingeX, doorHingeY, doorHingeZ,
    stackCount
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const matBody = makeMat('mat_stand_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.06, microTexture: true, microKind: 'panel_lines'
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_stand_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAwningA = makeMat('mat_stand_awning_a', 'cloth_accent', {
    color: pal.awningA, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matAwningB = makeMat('mat_stand_awning_b', 'cloth_accent', {
    color: pal.awningB, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_stand_paper', 'stone_mineral', {
    color: pal.paper, roughness: 0.88, metalness: 0.0
  });
  const matChalk = makeMat('mat_stand_chalk', 'secondary_trim', {
    color: '#252B31', roughness: 0.86, metalness: 0.02
  });
  const matGlass = makeMat('mat_stand_glass', 'glass_clear', {
    color: '#A8DDF5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matBulb = makeMat('mat_stand_bulb', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
    dayEmissive: '#FFF0C8', dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matMarqueeDecal = makeCanvasDecal('mat_stand_marquee_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7E6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8333E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#1E242E';
    ctx2d.font = 'bold 58px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DAILY NEWS', w * 0.5, h * 0.52, w - 72);
  }, {
    width: 512, height: 128, roughness: 0.24, metalness: 0.02, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: '#FFF5DC', dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matPaperDecal = makeCanvasDecal('mat_stand_paper_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3EAD8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(14, 14, w - 28, 34);
    ctx2d.fillStyle = '#FFF8EC';
    ctx2d.font = 'bold 22px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THE DAILY PRESS', w * 0.5, 31, w - 40);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(14, 56, w - 28, 12);
    ctx2d.fillStyle = '#4A5564';
    ctx2d.fillRect(16, 78, w * 0.44, 68);
    ctx2d.fillStyle = '#333A45';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(w * 0.54, 80 + i * 11, w * 0.38, 5);
    }
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(16, 158 + i * 13, w - 32, 6);
    }
  }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0, transparent: false });

  const matDoorDecal = makeCanvasDecal('mat_stand_door_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB15B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CITY PRESS', w * 0.5, h * 0.42, w - 44);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#DFB15B';
    ctx2d.fillText('MORNING & EVENING', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });

  const matBackPlateDecal = makeCanvasDecal('mat_stand_back_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8A252';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8D8B5';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DIST. NO. 04', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.40, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_body) matByName.mat_stand_body.color.set(p.body);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_stand_awning_a) matByName.mat_stand_awning_a.color.set(p.awningA);
    if (matByName.mat_stand_awning_b) matByName.mat_stand_awning_b.color.set(p.awningB);
    if (matByName.mat_stand_paper) matByName.mat_stand_paper.color.set(p.paper);
    if (matByName.mat_stand_bulb) {
      setDayEmissive(matByName.mat_stand_bulb, '#FFF0C8', 0.14);
      setNightEmissive(matByName.mat_stand_bulb, gHex, 1.55);
    }
    if (matByName.mat_stand_marquee_sign) {
      setDayEmissive(matByName.mat_stand_marquee_sign, '#FFF5DC', 0.12);
      setNightEmissive(matByName.mat_stand_marquee_sign, gHex, 1.15);
    }
  });

  // 1. Plinth & leveling feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.056, L.plinthH, L.baseD + 0.056, 0.014, 2, smooth, 0.96));
  const plinthMesh = markNamedPart(makeMesh('stand_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.11, L.footH + 0.008, 0.11, 0.014, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.055), (L.footH + 0.008) * 0.5, sz * (L.baseD * 0.5 - 0.055));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Lower recessed cabinet body (true hollow +Z bay for hinged door)
  const cabGeo = makeRecessedPanel(L.baseW, L.cabH, L.baseD, L.frameBorder, L.recessDepth, 0.014, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('stand_cabinet_body', cabGeo, matBody));
  cabMesh.position.set(0, L.footH + L.plinthH + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Corner brass trim guards & rivets on lower cabinet
  const trimStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.cabH - 0.02, 0.036, 0.008, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const guard = makeMesh(`cab_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, trimStripGeo, matBrass);
      guard.position.set(sx * (L.baseW * 0.5 - 0.008), L.footH + L.plinthH + L.cabH * 0.5, sz * (L.baseD * 0.5 - 0.008));
      animGroup.add(guard);
      for (const ry of [0.16, 0.84]) {
        const riv = makeMesh(`cab_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.baseW * 0.5 + 0.006), L.footH + L.plinthH + L.cabH * ry, sz * (L.baseD * 0.5 + 0.006));
        animGroup.add(riv);
      }
    }
  }
  trimStripGeo.dispose();
  rivetGeo.dispose();

  // Interior spare newspaper bundles inside lower bay
  const innerFloorY = L.footH + L.plinthH + L.frameBorder;
  const innerBundleGeo = makeRoundedBox(0.32, 0.11, 0.20, 0.012, 1, 2.2);
  const twineGeo = makeRoundedBox(0.33, 0.118, 0.022, 0.004, 1, 2.2);
  const innerCount = Math.min(2, L.stackCount);
  for (let i = 0; i < innerCount; i++) {
    const bx = innerCount === 1 ? 0 : (i === 0 ? -0.20 : 0.20);
    for (let layer = 0; layer < 2; layer++) {
      const bundle = makeMesh(`stock_bundle_${i + 1}_${layer + 1}`, innerBundleGeo, matPaper);
      bundle.position.set(bx, innerFloorY + 0.055 + layer * 0.112, L.baseD * 0.5 - L.recessDepth + 0.115);
      bundle.rotation.y = (rand() - 0.5) * 0.08;
      animGroup.add(bundle);
      const twine = makeMesh(`stock_twine_${i + 1}_${layer + 1}`, twineGeo, matWood);
      twine.position.copy(bundle.position);
      twine.rotation.copy(bundle.rotation);
      animGroup.add(twine);
    }
  }
  innerBundleGeo.dispose();
  twineGeo.dispose();

  // Back-face recessed service vent panel + metallic distribution plate (back_34 detail)
  const backPanelW = L.baseW * 0.68;
  const backPanelH = L.cabH * 0.56;
  const backVentGeo = makeRecessedPanel(backPanelW, backPanelH, 0.036, 0.028, 0.020, 0.006, { upAxis: '-z' });
  const backVent = markNamedPart(makeMesh('stand_back_vent', backVentGeo, matIron));
  backVent.position.set(0, L.footH + L.plinthH + L.cabH * 0.46, -L.baseD * 0.5 - 0.012);
  animGroup.add(backVent);
  backVentGeo.dispose();

  const louverGeo = makeRoundedBox(backPanelW - 0.07, 0.018, 0.014, 0.004, 1, 2.4);
  for (let li = 0; li < 4; li++) {
    const lv = makeMesh(`back_louver_${li + 1}`, louverGeo, matIron);
    lv.position.set(0, L.footH + L.plinthH + L.cabH * (0.31 + li * 0.095), -L.baseD * 0.5 - 0.016);
    lv.rotation.x = 0.28;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const backPlateGeo = makeRoundedBox(0.28, 0.10, 0.014, 0.004, 1, 2.4);
  const backPlate = makeMesh('stand_back_plate', backPlateGeo, matIron);
  backPlate.position.set(0, L.footH + L.plinthH + L.cabH * 0.84, -L.baseD * 0.5 - 0.007);
  animGroup.add(backPlate);
  backPlateGeo.dispose();
  mountSurfaceDecal('stand_back_plate_decal', backPlate, matBackPlateDecal, [0.25, 0.082], {
    face: '-z', surfaceOffset: 0.004, parent: animGroup
  });

  // 3. Hinged front lower service door (door_l_pivot)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'cabinet_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.55, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.010, 2, smooth));
  const doorMesh = markNamedPart(makeMesh('stand_service_door', doorGeo, matBody));
  doorMesh.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const doorFrameGeo = makeRoundedBox(L.doorW - 0.08, L.doorH - 0.08, 0.012, 0.006, 1, 2.4);
  const doorInset = makeMesh('stand_door_panel_trim', doorFrameGeo, matWood);
  doorInset.position.set(L.doorW * 0.5, 0, L.doorThick + 0.004);
  doorOffset.add(doorInset);
  doorFrameGeo.dispose();

  mountSurfaceDecal('stand_door_crest', doorInset, matDoorDecal, [Math.min(0.46, L.doorW * 0.58), 0.22], {
    face: '+z', surfaceOffset: 0.0045, parent: doorOffset
  });

  const handleGeo = makeRoundedBox(0.022, 0.14, 0.036, 0.008, 1, 2.6);
  const doorHandle = markNamedPart(makeMesh('stand_door_handle', handleGeo, matBrass));
  doorHandle.position.set(L.doorW - 0.065, 0.02, L.doorThick + 0.022);
  doorOffset.add(doorHandle);
  handleGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.056, 8);
  for (const hy of [-L.doorH * 0.30, L.doorH * 0.30]) {
    const barrel = makeMesh(`door_hinge_${hy > 0 ? 't' : 'b'}`, hingeBarrelGeo, matBrass);
    barrel.position.set(0, hy, 0);
    doorPivot.add(barrel);
  }
  hingeBarrelGeo.dispose();

  // 4. Countertop ledge & tiered newspaper display rack
  const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.088, L.counterThick, L.baseD + 0.10, 0.016, 2, smooth));
  const counterMesh = markNamedPart(makeMesh('stand_countertop', counterGeo, matWood));
  counterMesh.position.set(0, L.counterY + L.counterThick * 0.5, 0.024);
  animGroup.add(counterMesh);
  counterGeo.dispose();

  // Rear structural posts & slatted backboard
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.012, 2, smooth));
  for (const sx of [-1, 1]) {
    const post = markNamedPart(makeMesh(`stand_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matIron));
    post.position.set(sx * (L.baseW * 0.5 - L.postW * 0.5 - 0.01), L.counterTopY + L.postH * 0.5 - 0.01, L.backZ);
    animGroup.add(post);
  }
  postGeo.dispose();

  const backBoardW = L.baseW - L.postW * 2 - 0.02;
  const backBoardGeo = makeRoundedBox(backBoardW, L.postH - 0.06, 0.036, 0.008, 1, 2.4);
  const backBoard = markNamedPart(makeMesh('stand_backboard', backBoardGeo, matBody));
  backBoard.position.set(0, L.counterTopY + (L.postH - 0.06) * 0.5 - 0.008, L.backZ);
  animGroup.add(backBoard);
  backBoardGeo.dispose();

  // Sloped display side cheeks & 2 tiered newspaper shelves
  const cheekPts = [
    [-0.24, 0.0],
    [0.24, 0.0],
    [0.24, 0.12],
    [-0.18, 0.44],
    [-0.24, 0.44]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.032, 0.006, { axis: 'x', cornerRadius: 0.012, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`rack_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood);
    cheek.position.set(sx * (L.baseW * 0.5 - 0.055), L.counterTopY - 0.006, -0.02);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const rackInnerW = L.baseW - 0.14;
  const shelfGeo = makeRoundedBox(rackInnerW, 0.026, 0.28, 0.006, 1, 2.4);
  const lipBarGeo = new THREE.CylinderGeometry(0.009, 0.009, rackInnerW + 0.02, 8);
  lipBarGeo.rotateZ(Math.PI / 2);

  const tiers = [
    { y: L.counterTopY + 0.085, z: 0.095, tilt: 0.42 },
    { y: L.counterTopY + 0.305, z: -0.115, tilt: 0.48 }
  ];

  const colW = (rackInnerW - 0.06) / L.stackCount;
  const paperW = Math.min(0.28, colW * 0.84);
  const paperH = 0.048;
  const paperD = 0.22;
  const paperGeo = makeRoundedBox(paperW, paperH, paperD, 0.008, 1, 2.2);
  const clipGeo = makeRoundedBox(paperW * 0.42, 0.016, 0.026, 0.005, 1, 2.4);
  const dividerGeo = makeRoundedBox(0.016, 0.075, 0.25, 0.004, 1, 2.4);

  tiers.forEach((tier, ti) => {
    const shelf = markNamedPart(makeMesh(`rack_shelf_${ti + 1}`, shelfGeo, matWood));
    shelf.position.set(0, tier.y, tier.z);
    shelf.rotation.x = tier.tilt;
    animGroup.add(shelf);

    const lipBar = makeMesh(`rack_lip_bar_${ti + 1}`, lipBarGeo, matBrass);
    lipBar.position.set(0, tier.y - Math.sin(tier.tilt) * 0.125 + 0.026, tier.z + Math.cos(tier.tilt) * 0.125 + 0.012);
    animGroup.add(lipBar);

    for (let ci = 0; ci < L.stackCount; ci++) {
      const cx = -rackInnerW * 0.5 + 0.03 + colW * (ci + 0.5);
      const stack = makeMesh(`newspaper_stack_t${ti + 1}_c${ci + 1}`, paperGeo, matPaper);
      const ny = Math.cos(tier.tilt) * (0.013 + paperH * 0.5 - 0.004);
      const nz = Math.sin(tier.tilt) * (0.013 + paperH * 0.5 - 0.004);
      stack.position.set(cx, tier.y + ny, tier.z + nz);
      stack.rotation.set(tier.tilt, (rand() - 0.5) * 0.05, 0);
      animGroup.add(stack);

      mountSurfaceDecal(`paper_front_t${ti + 1}_c${ci + 1}`, stack, matPaperDecal, [paperW * 0.88, paperD * 0.86], {
        face: '+y', surfaceOffset: 0.0035, parent: stack
      });

      if (ti === 0) {
        const clip = makeMesh(`paper_weight_c${ci + 1}`, clipGeo, matBrass);
        clip.position.set(0, paperH * 0.5 + 0.006, paperD * 0.26);
        stack.add(clip);
      }

      if (ci < L.stackCount - 1) {
        const divX = -rackInnerW * 0.5 + 0.03 + colW * (ci + 1);
        const div = makeMesh(`rack_divider_t${ti + 1}_${ci + 1}`, dividerGeo, matBrass);
        div.position.set(divX, tier.y + Math.cos(tier.tilt) * 0.038, tier.z + Math.sin(tier.tilt) * 0.038);
        div.rotation.x = tier.tilt;
        animGroup.add(div);
      }
    }
  });
  shelfGeo.dispose();
  lipBarGeo.dispose();
  paperGeo.dispose();
  clipGeo.dispose();
  dividerGeo.dispose();

  // 5. Optional asymmetric side magazine rack (-X) & chalk promo board (+X)
  if (hasSideRack) {
    const sideX = -L.baseW * 0.5 - 0.055;
    const rackBackGeo = makeRoundedBox(0.024, 0.52, 0.36, 0.006, 1, 2.4);
    const sideRackBack = markNamedPart(makeMesh('side_mag_rack_frame', rackBackGeo, matIron));
    sideRackBack.position.set(-L.baseW * 0.5 - 0.010, L.footH + L.plinthH + L.cabH * 0.56, 0.02);
    animGroup.add(sideRackBack);
    rackBackGeo.dispose();

    const pocketGeo = makeRoundedBox(0.088, 0.14, 0.34, 0.008, 1, 2.4);
    const magGeo = makeRoundedBox(0.022, 0.24, 0.19, 0.005, 1, 2.2);
    for (let pi = 0; pi < 2; pi++) {
      const py = L.footH + L.plinthH + L.cabH * (0.40 + pi * 0.30);
      const pocket = makeMesh(`side_mag_pocket_${pi + 1}`, pocketGeo, matIron);
      pocket.position.set(sideX, py, 0.02);
      animGroup.add(pocket);

      const mag = makeMesh(`side_magazine_${pi + 1}`, magGeo, pi === 0 ? matAwningA : matAwningB);
      mag.position.set(sideX - 0.012, py + 0.095, 0.02 + (pi === 0 ? -0.04 : 0.04));
      mag.rotation.z = 0.14;
      animGroup.add(mag);
    }
    pocketGeo.dispose();
    magGeo.dispose();

    // Right (+X) cast-iron coin-drop box & chalk promo board
    const coinBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.20, 0.14, 0.012, 1, 2.6));
    const coinBox = markNamedPart(makeMesh('side_coin_box', coinBoxGeo, matBrass));
    coinBox.position.set(L.baseW * 0.5 + 0.042, L.counterY - 0.14, 0.12);
    animGroup.add(coinBox);
    coinBoxGeo.dispose();

    const chalkFrameGeo = makeRecessedPanel(0.036, 0.42, 0.32, 0.024, 0.016, 0.006, { upAxis: '+x' });
    const chalkBoard = markNamedPart(makeMesh('side_promo_board', chalkFrameGeo, matWood));
    chalkBoard.position.set(L.baseW * 0.5 + 0.014, L.footH + L.plinthH + L.cabH * 0.48, -0.09);
    animGroup.add(chalkBoard);
    chalkFrameGeo.dispose();

    const chalkFaceGeo = makeRoundedBox(0.008, 0.36, 0.26, 0.002, 1, 2.2);
    const chalkFace = makeMesh('side_promo_slate', chalkFaceGeo, matChalk);
    chalkFace.position.set(L.baseW * 0.5 + 0.022, L.footH + L.plinthH + L.cabH * 0.48, -0.09);
    animGroup.add(chalkFace);
    chalkFaceGeo.dispose();
  }

  // 6. Overhead header beam, sloped striped awning & diagonal stays
  const headerBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.04, 0.088, 0.092, 0.014, 2, smooth));
  const headerBeam = markNamedPart(makeMesh('stand_header_beam', headerBeamGeo, matIron));
  headerBeam.position.set(0, L.postTopY - 0.01, L.backZ);
  animGroup.add(headerBeam);
  headerBeamGeo.dispose();

  const awningCenterZ = L.backZ + L.awningD * 0.44;
  const awningCenterY = L.awningRearY - Math.sin(L.awningSlopeRad) * (L.awningD * 0.44);
  const awningDeckGeo = makeRoundedBox(L.awningW, 0.042, L.awningD, 0.012, 2, smooth);
  const awningDeck = markNamedPart(makeMesh('stand_awning_deck', awningDeckGeo, matIron));
  awningDeck.position.set(0, awningCenterY, awningCenterZ);
  awningDeck.rotation.x = L.awningSlopeRad;
  animGroup.add(awningDeck);
  awningDeckGeo.dispose();

  const stripeCount = 7;
  const stripeW = (L.awningW - 0.02) / stripeCount;
  const stripeGeo = makeRoundedBox(stripeW - 0.004, 0.024, L.awningD + 0.01, 0.008, 1, 2.2);
  const valanceGeo = makeRoundedBox(stripeW - 0.006, 0.11, 0.024, 0.010, 1, 2.4);
  const frontEaveY = awningCenterY - Math.sin(L.awningSlopeRad) * (L.awningD * 0.5);
  const frontEaveZ = awningCenterZ + Math.cos(L.awningSlopeRad) * (L.awningD * 0.5);

  for (let si = 0; si < stripeCount; si++) {
    const sx = -L.awningW * 0.5 + 0.01 + stripeW * (si + 0.5);
    const matStripe = si % 2 === 0 ? matAwningA : matAwningB;

    const stripe = makeMesh(`awning_stripe_${si + 1}`, stripeGeo, matStripe);
    stripe.position.set(sx, awningCenterY + Math.cos(L.awningSlopeRad) * 0.026, awningCenterZ + Math.sin(L.awningSlopeRad) * 0.026);
    stripe.rotation.x = L.awningSlopeRad;
    animGroup.add(stripe);

    const valance = makeMesh(`awning_valance_${si + 1}`, valanceGeo, matStripe);
    valance.position.set(sx, frontEaveY - 0.048, frontEaveZ - 0.006);
    animGroup.add(valance);
  }
  stripeGeo.dispose();
  valanceGeo.dispose();

  // Diagonal mechanical support struts from rear posts to awning front underside
  for (const sx of [-1, 1]) {
    const postX = sx * (L.baseW * 0.5 - L.postW * 0.5 - 0.01);
    makeStrutBetween(
      `awning_strut_${sx > 0 ? 'l' : 'r'}`,
      [postX, L.postTopY - 0.42, L.backZ + 0.01],
      [postX, frontEaveY + 0.015, frontEaveZ - 0.08],
      0.015,
      matBrass,
      { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
  }

  // Twin under-awning bell lamps (lathe shade + glowing bulb)
  const shadeProfile = [
    [0.0, 0.07], [0.018, 0.07], [0.024, 0.045], [0.058, 0.005], [0.062, 0.0], [0.052, 0.0], [0.018, 0.04], [0.0, 0.055]
  ];
  const shadeGeo = makeLatheProfile(shadeProfile, 12);
  const bulbGeo = new THREE.SphereGeometry(0.026, 10, 8);
  for (const sx of [-1, 1]) {
    const lx = sx * (L.baseW * 0.28);
    const ly = awningCenterY - 0.055;
    const lz = awningCenterZ + 0.06;
    const shade = markNamedPart(makeMesh(`awning_lamp_shade_${sx > 0 ? 'l' : 'r'}`, shadeGeo, matBrass));
    shade.position.set(lx, ly, lz);
    animGroup.add(shade);

    const bulb = makeMesh(`awning_lamp_bulb_${sx > 0 ? 'l' : 'r'}`, bulbGeo, matBulb, false);
    bulb.position.set(lx, ly + 0.005, lz);
    animGroup.add(bulb);
  }
  shadeGeo.dispose();
  bulbGeo.dispose();

  // 7. Crowned backlit marquee header signboard
  const marqueeGeo = makeRecessedPanel(L.marqueeW, L.marqueeH, L.marqueeD, 0.028, 0.034, 0.012, { upAxis: '+z' });
  const marqueeBox = markNamedPart(makeMesh('stand_marquee_box', marqueeGeo, matIron));
  marqueeBox.position.set(0, L.marqueeY, L.backZ + 0.04);
  animGroup.add(marqueeBox);
  marqueeGeo.dispose();

  // Twin mounting brackets bridging header beam to marquee box
  const riserGeo = makeRoundedBox(0.052, 0.08, 0.068, 0.008, 1, 2.4);
  for (const sx of [-1, 1]) {
    const riser = makeMesh(`marquee_mount_${sx > 0 ? 'l' : 'r'}`, riserGeo, matBrass);
    riser.position.set(sx * (L.marqueeW * 0.34), L.postTopY + 0.036, L.backZ + 0.02);
    animGroup.add(riser);
  }
  riserGeo.dispose();

  const signBackGeo = makeRoundedBox(L.marqueeW - 0.064, L.marqueeH - 0.064, 0.012, 0.004, 1, 2.2);
  const signBack = makeMesh('stand_marquee_face', signBackGeo, matPaper, false);
  signBack.position.set(0, L.marqueeY, L.backZ + 0.04 + L.marqueeD * 0.5 - 0.030);
  animGroup.add(signBack);
  signBackGeo.dispose();

  mountSurfaceDecal('stand_marquee_decal', signBack, matMarqueeDecal, [L.marqueeW - 0.072, L.marqueeH - 0.072], {
    face: '+z', surfaceOffset: 0.0035, parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.marqueeW - 0.062, L.marqueeH - 0.062, 0.008, 0.002, 1, 2.2);
  const marqueeGlass = markNamedPart(makeMesh('stand_marquee_glass', glassGeo, matGlass, false));
  marqueeGlass.position.set(0, L.marqueeY, L.backZ + 0.04 + L.marqueeD * 0.5 - 0.010);
  animGroup.add(marqueeGlass);
  glassGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, innerFloorY + 0.14, L.baseD * 0.5 - L.recessDepth * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.36, L.counterTopY, L.baseD * 0.5 - 0.04], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.36, L.counterTopY, L.baseD * 0.5 - 0.04], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.marqueeY + L.marqueeH * 0.5, L.backZ + 0.04], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, cabMesh, counterMesh], {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([awningDeck, marqueeBox], {
    name: 'col_stand_canopy',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorMesh, {
    name: 'col_stand_door',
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