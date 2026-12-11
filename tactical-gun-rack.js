// Asset: tactical_gun_rack | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy armory weapon rack with recessed sliding ammo drawer, MOLLE pegboard, padded 3-bay cradles, and hinged overhead security bar.
// Rig: hinge_mechanism (lid_pivot overhead locking bar + drawer_ammo_pivot prismatic slide) | Sockets: slot_1~3, interior_socket, top_stack.

export const meta = {
  id: 'tactical_gun_rack',
  name: 'Tactical Gun Rack',
  pack: 'military_tactics',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'weapon_storage', 'customizable_colorway'],
  sceneTags: ['tactical', 'military', 'armory', 'weapon_rack', 'storage', 'prop', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left vertical rifle bay for primary ranged or melee weapons',
    slot_2: 'Center vertical rifle bay for primary ranged or melee weapons',
    slot_3: 'Right vertical rifle bay for primary ranged or melee weapons',
    interior_socket: 'Sliding lower ammo drawer cavity for magazines, ammo boxes, or tactical pickups',
    top_stack: 'Top steel header deck for helmets, radios, or small tactical gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'spec_ops_matte', 'desert_tan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.84,
      max: 1.36,
      step: 0.04
    },
    hasLoadedGear: {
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
      label: 'Olive Drab Armory Rack',
      values: { colorway: 'olive_drab', accentColor: '', rackWidth: 1.08, hasLoadedGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Spec-Ops Rack',
      values: { colorway: 'spec_ops_matte', accentColor: '', rackWidth: 0.84, hasLoadedGear: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Desert Tactical Locker',
      values: { colorway: 'desert_tan', accentColor: '', rackWidth: 1.36, hasLoadedGear: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Alert Armed Rack',
      values: { colorway: 'spec_ops_matte', accentColor: '#00E5FF', rackWidth: 1.12, hasLoadedGear: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Empty Inspection Rack',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', rackWidth: 1.24, hasLoadedGear: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'armory_gear_locker',
    'ballistic_helmet_stand',
    'tactical_workbench'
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
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'spec_ops_matte', 'desert_tan'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.84, 1.36, 1.08);
  const hasLoadedGear = options.hasLoadedGear !== undefined ? Boolean(options.hasLoadedGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, hasLoadedGear, openAmount, nightMode, scale: scaleVal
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
    olive_drab:     { body: '#4F5D46', frame: '#323840', hardware: '#B8C4D0', rubber: '#262A30', pouch: '#655A42', weapon: '#3A414A', accent: '#FF9E2C' },
    spec_ops_matte: { body: '#363C46', frame: '#232830', hardware: '#A5B4C4', rubber: '#1E2228', pouch: '#444B56', weapon: '#2B313A', accent: '#00E5FF' },
    desert_tan:     { body: '#9E8765', frame: '#4A433B', hardware: '#C8B99B', rubber: '#2C2824', pouch: '#7A6446', weapon: '#423D36', accent: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const footH = 0.042 * S;
  const baseH = 0.40 * S;
  const baseD = 0.56 * S;
  const baseTopY = footH + baseH;
  const frameD = 0.36 * S;
  const frameCenterZ = -(baseD - frameD) * 0.5;
  const uprightW = 0.068 * S;
  const uprightD = 0.072 * S;
  const uprightH = 1.12 * S;
  const headerH = 0.088 * S;
  const headerD = 0.44 * S;
  const headerY = baseTopY + uprightH + headerH * 0.5;
  const innerSpanW = rackW - uprightW * 2;
  const backPanelZ = frameCenterZ - frameD * 0.5 + 0.032 * S;
  const trayTopY = baseTopY + 0.034 * S;
  const barrelRailY = baseTopY + 0.72 * S;
  const drawerW = rackW - 0.11 * S;
  const drawerH = baseH - 0.10 * S;
  const drawerD = baseD - 0.11 * S;
  const drawerSlideMax = 0.26 * S;
  const barHingeY = baseTopY + 0.86 * S;
  const barHingeZ = frameCenterZ;
  const barArmLen = baseD * 0.5 - barHingeZ + 0.028 * S;
  const rBolt = 0.009 * S;

  const L = strictLayout({
    S, rackW, footH, baseH, baseD, baseTopY,
    frameD, frameCenterZ, uprightW, uprightD, uprightH,
    headerH, headerD, headerY, innerSpanW, backPanelZ,
    trayTopY, barrelRailY, drawerW, drawerH, drawerD,
    drawerSlideMax, barHingeY, barHingeZ, barArmLen, rBolt
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_rack_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.30, hdrMetalness: 0.56,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_rack_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_rack_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matPouch = makeMat('mat_rack_pouch', 'cloth_accent', {
    color: pal.pouch, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWeapon = makeMat('mat_rack_weapon', 'metal_hardware', {
    color: pal.weapon, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matEmissive = makeMat('mat_rack_status_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_rack_body) matByName.mat_rack_body.color.set(p.body);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_hardware) matByName.mat_rack_hardware.color.set(p.hardware);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_pouch) matByName.mat_rack_pouch.color.set(p.pouch);
    if (matByName.mat_rack_weapon) matByName.mat_rack_weapon.color.set(p.weapon);
    if (matByName.mat_rack_status_led) {
      matByName.mat_rack_status_led.color.set(gHex);
      setDayEmissive(matByName.mat_rack_status_led, gHex, 0.28);
      setNightEmissive(matByName.mat_rack_status_led, gHex, 1.45);
    }
  });

  // 1. Lower Cabinet Base & Rubber Feet
  const baseCabinetGeo = makeRecessedPanel(L.rackW, L.baseH, L.baseD, 0.046 * S, L.baseD * 0.80, 0.014 * S, { upAxis: '+z' });
  const baseCabinet = markNamedPart(makeMesh('rack_base_cabinet', baseCabinetGeo, matBody));
  baseCabinet.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseCabinet);
  baseCabinetGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.012 * S, 2, smoothVal));
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH + 0.012 * S, 0.044 * S, 0.008 * S, 2, smoothVal));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`rack_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.rackW * 0.5 - 0.068 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.068 * S));
      animGroup.add(foot);

      const guard = makeMesh(`rack_base_corner_${tag}`, cornerGuardGeo, matFrame);
      guard.position.set(sx * (L.rackW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(guard);

      const bolt = makeMesh(`rack_base_bolt_${tag}`, boltGeo, matHardware);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(sx * (L.rackW * 0.5 - 0.012 * S), L.footH + L.baseH - 0.04 * S, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  cornerGuardGeo.dispose();

  // 2. Sliding Lower Ammo Drawer (Prismatic Slide Pivot)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ammo_pivot', animGroup, [0, L.footH + L.baseH * 0.5, 0.02 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_ammo_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerSlideMax] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.74, 0.008 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_ammo_box', drawerBoxGeo, matFrame));
  drawerBox.position.set(0, 0, 0);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.014 * S, 0.032 * S, 0.009 * S, 2, smoothVal));
  const drawerFace = markNamedPart(makeMesh('drawer_ammo_face', drawerFaceGeo, matBody));
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const handlePts = [
    [-0.12 * S, 0.055 * S, L.drawerD * 0.5 + 0.014 * S],
    [-0.12 * S, 0.055 * S, L.drawerD * 0.5 + 0.056 * S],
    [0.12 * S, 0.055 * S, L.drawerD * 0.5 + 0.056 * S],
    [0.12 * S, 0.055 * S, L.drawerD * 0.5 + 0.014 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.012 * S, 14, 8, { profile: 'round', capEnds: true });
  const drawerHandle = makeMesh('drawer_ammo_handle', handleGeo, matHardware);
  drawerOffset.add(drawerHandle);
  handleGeo.dispose();

  const matDrawerDecal = makeCanvasDecal('mat_drawer_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(4, 4, w - 8, h - 8);
    ctx2d.strokeStyle = '#E5B53A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5B53A';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AMMO // MAGS 5.56', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.45, metalness: 0.1 });
  mountSurfaceDecal('drawer_front_stencil', drawerFace, matDrawerDecal, [0.34 * S, 0.075 * S], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: drawerOffset
  });

  if (hasLoadedGear) {
    const ammoCaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.17 * S, 0.012 * S, 2, smoothVal));
    const ammoCase = makeMesh('drawer_ammo_case', ammoCaseGeo, matPouch);
    ammoCase.position.set(-L.drawerW * 0.24, -L.drawerH * 0.04, 0.02 * S);
    drawerOffset.add(ammoCase);
    ammoCaseGeo.dispose();

    const magGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.13 * S, 0.078 * S, 0.006 * S, 1, 2.6));
    for (let mi = 0; mi < 4; mi++) {
      const mag = makeMesh(`drawer_spare_mag_${mi + 1}`, magGeo, matWeapon);
      mag.position.set(L.drawerW * 0.08 + mi * 0.056 * S, -L.drawerH * 0.05, 0.01 * S);
      mag.rotation.z = -0.08;
      drawerOffset.add(mag);
    }
    magGeo.dispose();
  }

  // 3. Upper Steel Frame: Twin Uprights, Gussets, Backplane, Rear X-Bracing & Top Header
  const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW, L.uprightH + 0.02 * S, L.uprightD, 0.012 * S, 2, smoothVal));
  const gussetPts = [
    [0, 0],
    [0.19 * S, 0],
    [0.03 * S, 0.22 * S],
    [0, 0.22 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.026 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const colX = sx * (L.rackW * 0.5 - L.uprightW * 0.5 - 0.008 * S);
    const col = markNamedPart(makeMesh(`rack_upright_${sideTag}`, uprightGeo, matFrame));
    col.position.set(colX, L.baseTopY + L.uprightH * 0.5 - 0.008 * S, L.frameCenterZ);
    animGroup.add(col);

    const gusset = makeMesh(`rack_gusset_${sideTag}`, gussetGeo, matFrame);
    gusset.position.set(colX, L.baseTopY - 0.006 * S, L.frameCenterZ + L.uprightD * 0.35);
    animGroup.add(gusset);
  }
  uprightGeo.dispose();
  gussetGeo.dispose();

  const backPanelW = L.innerSpanW + 0.024 * S;
  const backPanelH = L.uprightH - 0.04 * S;
  const backPanelGeo = makeRecessedPanel(backPanelW, backPanelH, 0.046 * S, 0.036 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' });
  const backPanel = markNamedPart(makeMesh('rack_molle_backplane', backPanelGeo, matBody));
  backPanel.position.set(0, L.baseTopY + L.uprightH * 0.5, L.backPanelZ);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  // Rear X-Bracing & Service Plate (Back-3/4 Polish)
  const braceHalfX = L.rackW * 0.5 - L.uprightW * 0.5 - 0.008 * S;
  const braceBotY = L.baseTopY + 0.08 * S;
  const braceTopY = L.baseTopY + L.uprightH - 0.08 * S;
  const braceZ = L.backPanelZ - 0.030 * S;
  makeStrutBetween('rack_rear_brace_a', [-braceHalfX, braceBotY, braceZ], [braceHalfX, braceTopY, braceZ], 0.014 * S, matFrame, { embed: 0.018 * S, parent: animGroup });
  makeStrutBetween('rack_rear_brace_b', [braceHalfX, braceBotY, braceZ], [-braceHalfX, braceTopY, braceZ], 0.014 * S, matFrame, { embed: 0.018 * S, parent: animGroup });

  const matMolleDecal = makeCanvasDecal('mat_molle_grid', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#171B20';
    for (let row = 0; row < 12; row++) {
      for (let col = 0; col < 10; col++) {
        const px = 28 + col * 46;
        const py = 54 + row * 36;
        ctx2d.fillRect(px, py, 28, 12);
      }
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARMORY RACK // UNIT-04', w * 0.5, 30, w - 40);
  }, { width: 512, height: 512, roughness: 0.62, metalness: 0.18 });
  mountSurfaceDecal('rack_molle_decal', backPanel, matMolleDecal, [backPanelW * 0.86, backPanelH * 0.86], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearPlateDecal = makeCanvasDecal('mat_rear_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5B53A';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MIL-STD-810G', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('CLASS-IV ARMORY RACK', w * 0.5, h * 0.68, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25 });
  mountSurfaceDecal('rack_rear_spec_decal', baseCabinet, matRearPlateDecal, [0.30 * S, 0.14 * S], {
    face: '-z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Top Canopy Header & Under-Canopy Lightbar (Top-Down Polish)
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.036 * S, L.headerH, L.headerD, 0.015 * S, 2, smoothVal));
  const headerMesh = markNamedPart(makeMesh('rack_top_header', headerGeo, matBody));
  headerMesh.position.set(0, L.headerY, L.frameCenterZ + 0.04 * S);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW * 0.78, 0.018 * S, L.headerD * 0.68, 0.006 * S, 1, 2.6));
  const topPlate = makeMesh('rack_top_rib_plate', topPlateGeo, matFrame);
  topPlate.position.set(0, L.headerY + L.headerH * 0.5 + 0.006 * S, L.frameCenterZ + 0.04 * S);
  animGroup.add(topPlate);
  topPlateGeo.dispose();

  const tieRingGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12);
  for (const sx of [-1, 1]) {
    const ring = makeMesh(`rack_top_tiedown_${sx > 0 ? 'l' : 'r'}`, tieRingGeo, matHardware);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(sx * (L.rackW * 0.43), L.headerY + L.headerH * 0.5 + 0.006 * S, L.frameCenterZ + 0.04 * S);
    animGroup.add(ring);
  }
  tieRingGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.innerSpanW * 0.68, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.4);
  const ledStrip = makeMesh('rack_canopy_led_strip', ledStripGeo, matEmissive, false);
  ledStrip.position.set(0, L.headerY - L.headerH * 0.5 - 0.004 * S, L.frameCenterZ + 0.14 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_header_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5B53A';
    for (let i = -2; i < 6; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 28, h);
      ctx2d.lineTo(i * 28 + 14, h);
      ctx2d.lineTo(i * 28 + 30, 0);
      ctx2d.lineTo(i * 28 + 16, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(w * 0.24, 6, w * 0.52, h - 12);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEC-A1', w * 0.5, h * 0.52, w * 0.46);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('rack_header_stencil', headerMesh, matHeaderDecal, [0.36 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Buttstock Tray & Upper Barrel Cradle Rail (3 Weapon Bays)
  const baySpacing = L.innerSpanW / 3;
  const bayXs = [-baySpacing, 0, baySpacing];

  const buttTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW + 0.01 * S, 0.036 * S, 0.26 * S, 0.008 * S, 2, smoothVal));
  const buttTray = markNamedPart(makeMesh('rack_buttstock_tray', buttTrayGeo, matRubber));
  buttTray.position.set(0, L.baseTopY + 0.016 * S, L.frameCenterZ + 0.08 * S);
  animGroup.add(buttTray);
  buttTrayGeo.dispose();

  const divRibGeo = makeRoundedBox(0.022 * S, 0.044 * S, 0.22 * S, 0.006 * S, 1, 2.4);
  for (const [dIdx, dx] of [-baySpacing * 0.5, baySpacing * 0.5].entries()) {
    const rib = makeMesh(`rack_tray_divider_${dIdx + 1}`, divRibGeo, matFrame);
    rib.position.set(dx, L.trayTopY + 0.012 * S, L.frameCenterZ + 0.08 * S);
    animGroup.add(rib);
  }
  divRibGeo.dispose();

  const cradleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW + 0.016 * S, 0.052 * S, 0.056 * S, 0.008 * S, 2, smoothVal));
  const cradleBar = markNamedPart(makeMesh('rack_barrel_rail', cradleBarGeo, matFrame));
  cradleBar.position.set(0, L.barrelRailY, L.backPanelZ + 0.042 * S);
  animGroup.add(cradleBar);
  cradleBarGeo.dispose();

  const notchPts = [
    [-0.046 * S, -0.028 * S],
    [0.046 * S, -0.028 * S],
    [0.046 * S, 0.044 * S],
    [0.022 * S, 0.044 * S],
    [0.018 * S, 0.006 * S],
    [-0.018 * S, 0.006 * S],
    [-0.022 * S, 0.044 * S],
    [-0.046 * S, 0.044 * S]
  ];
  const notchGeo = makeBeveledExtrude(notchPts, 0.042 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 });
  for (const [bi, bx] of bayXs.entries()) {
    const notch = makeMesh(`rack_barrel_cradle_${bi + 1}`, notchGeo, matRubber);
    notch.position.set(bx, L.barrelRailY, L.backPanelZ + 0.082 * S);
    animGroup.add(notch);
  }
  notchGeo.dispose();

  // 5. Hero Asymmetry: Biometric Lock Box (Right Upright -X) & Tactical MOLLE Pouch (Left Upright +X)
  const lockBoxX = -L.rackW * 0.5 - 0.028 * S;
  const lockBoxY = L.barHingeY - 0.08 * S;
  const lockBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.15 * S, 0.11 * S, 0.010 * S, 2, smoothVal));
  const lockBox = markNamedPart(makeMesh('rack_biometric_lockbox', lockBoxGeo, matFrame));
  lockBox.position.set(lockBoxX, lockBoxY, L.frameCenterZ + 0.04 * S);
  animGroup.add(lockBox);
  lockBoxGeo.dispose();

  const lockLedGeo = makeRoundedBox(0.016 * S, 0.028 * S, 0.056 * S, 0.004 * S, 1, 2.2);
  const lockLed = makeMesh('rack_lock_status_led', lockLedGeo, matEmissive, false);
  lockLed.position.set(lockBoxX - 0.028 * S, lockBoxY + 0.042 * S, L.frameCenterZ + 0.04 * S);
  animGroup.add(lockLed);
  lockLedGeo.dispose();

  const matKeypadDecal = makeCanvasDecal('mat_lock_keypad', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#4B5563';
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        ctx2d.fillRect(16 + c * 34, 20 + r * 30, 24, 20);
      }
    }
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(16, 112, 92, 10);
  }, { width: 128, height: 128, roughness: 0.35, metalness: 0.15 });
  mountSurfaceDecal('rack_keypad_decal', lockBox, matKeypadDecal, [0.072 * S, 0.078 * S], {
    face: '-x',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const sideRailX = L.rackW * 0.5 + 0.014 * S;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.34 * S, 0.046 * S, 0.005 * S, 1, 2.6));
  const sideRail = makeMesh('rack_side_acc_rail', sideRailGeo, matHardware);
  sideRail.position.set(sideRailX, L.baseTopY + 0.56 * S, L.frameCenterZ);
  animGroup.add(sideRail);
  sideRailGeo.dispose();

  if (hasLoadedGear) {
    const pouchGeo = makeRoundedBox(0.078 * S, 0.18 * S, 0.13 * S, 0.018 * S, 2, 2.2);
    const pouch = markNamedPart(makeMesh('rack_side_molle_pouch', pouchGeo, matPouch));
    pouch.position.set(sideRailX + 0.036 * S, L.baseTopY + 0.54 * S, L.frameCenterZ);
    animGroup.add(pouch);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.084 * S, 0.068 * S, 0.136 * S, 0.014 * S, 2, 2.2);
    const flap = makeMesh('rack_side_pouch_flap', flapGeo, matPouch);
    flap.position.set(sideRailX + 0.038 * S, L.baseTopY + 0.61 * S, L.frameCenterZ);
    animGroup.add(flap);
    flapGeo.dispose();

    const buckleGeo = makeRoundedBox(0.018 * S, 0.034 * S, 0.032 * S, 0.004 * S, 1, 2.5);
    const buckle = makeMesh('rack_side_pouch_buckle', buckleGeo, matHardware);
    buckle.position.set(sideRailX + 0.078 * S, L.baseTopY + 0.57 * S, L.frameCenterZ);
    animGroup.add(buckle);
    buckleGeo.dispose();
  }

  // 6. Hinged Overhead Security Locking Bar (lid_pivot at upper-rear Z <= 0)
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.034 * S, 10);
  const barHalfSpanX = L.innerSpanW * 0.5 - 0.018 * S;
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`rack_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matHardware);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(sx * (barHalfSpanX + 0.018 * S), L.barHingeY, L.barHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.barHingeY, L.barHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const securityBarPts = [
    [-barHalfSpanX, 0, 0],
    [-barHalfSpanX, 0, L.barArmLen],
    [barHalfSpanX, 0, L.barArmLen],
    [barHalfSpanX, 0, 0]
  ];
  const securityBarGeo = makeTaperedTube(securityBarPts, 0.020 * S, 20, 10, { profile: 'round', capEnds: true });
  const securityBar = markNamedPart(makeMesh('rack_security_bar', securityBarGeo, matHardware));
  lidOffset.add(securityBar);
  securityBarGeo.dispose();

  const lockPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW * 0.62, 0.044 * S, 0.046 * S, 0.010 * S, 2, smoothVal));
  const lockPad = makeMesh('rack_security_bar_pad', lockPadGeo, matRubber);
  lockPad.position.set(0, 0, L.barArmLen);
  lidOffset.add(lockPad);
  lockPadGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.076 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  const hasp = makeMesh('rack_security_hasp', haspGeo, matFrame);
  hasp.position.set(-barHalfSpanX + 0.016 * S, -0.034 * S, L.barArmLen);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 7. Stylized Loaded Tactical Carbines (When hasLoadedGear === true)
  if (hasLoadedGear) {
    const stockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.22 * S, 0.11 * S, 0.010 * S, 2, 2.4));
    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.28 * S, 0.088 * S, 0.009 * S, 2, 2.5));
    const handguardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.26 * S, 0.058 * S, 0.008 * S, 2, 2.6));
    const barrelProfile = [
      [0, 0],
      [0.012 * S, 0],
      [0.012 * S, 0.19 * S],
      [0.016 * S, 0.20 * S],
      [0.016 * S, 0.25 * S],
      [0, 0.25 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 10);
    const rifleMagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.072 * S, 0.13 * S, 0.006 * S, 1, 2.5));
    const opticGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.095 * S, 0.052 * S, 0.007 * S, 1, 2.5));
    const gripGeo = makeRoundedBox(0.032 * S, 0.078 * S, 0.042 * S, 0.006 * S, 1, 2.4);

    const rifleZ = L.backPanelZ + 0.092 * S;
    for (const [ri, rx] of bayXs.entries()) {
      const stock = makeMesh(`rack_rifle_${ri + 1}_stock`, stockGeo, matRubber);
      stock.position.set(rx, L.trayTopY + 0.106 * S, rifleZ);
      animGroup.add(stock);

      const receiver = markNamedPart(makeMesh(`rack_rifle_${ri + 1}_receiver`, receiverGeo, matWeapon));
      receiver.position.set(rx, L.trayTopY + 0.34 * S, rifleZ);
      animGroup.add(receiver);

      const handguard = makeMesh(`rack_rifle_${ri + 1}_handguard`, handguardGeo, matFrame);
      handguard.position.set(rx, L.trayTopY + 0.60 * S, rifleZ);
      animGroup.add(handguard);

      const barrel = makeMesh(`rack_rifle_${ri + 1}_barrel`, barrelGeo, matHardware);
      barrel.position.set(rx, L.trayTopY + 0.72 * S, rifleZ);
      animGroup.add(barrel);

      const rifleMag = makeMesh(`rack_rifle_${ri + 1}_mag`, rifleMagGeo, matRubber);
      rifleMag.position.set(rx, L.trayTopY + 0.40 * S, rifleZ + 0.088 * S);
      rifleMag.rotation.x = 0.24;
      animGroup.add(rifleMag);

      const grip = makeMesh(`rack_rifle_${ri + 1}_grip`, gripGeo, matRubber);
      grip.position.set(rx, L.trayTopY + 0.25 * S, rifleZ + 0.062 * S);
      grip.rotation.x = -0.35;
      animGroup.add(grip);

      const optic = makeMesh(`rack_rifle_${ri + 1}_optic`, opticGeo, ri === 1 ? matBody : matHardware);
      optic.position.set(rx, L.trayTopY + 0.37 * S, rifleZ - 0.056 * S);
      animGroup.add(optic);
    }

    stockGeo.dispose();
    receiverGeo.dispose();
    handguardGeo.dispose();
    barrelGeo.dispose();
    rifleMagGeo.dispose();
    opticGeo.dispose();
    gripGeo.dispose();
  }
  boltGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  for (const [si, sx] of bayXs.entries()) {
    addSocket(`slot_${si + 1}`, animGroup, [sx, L.trayTopY + 0.01 * S, L.backPanelZ + 0.092 * S], [0, 0, 0], {
      accepts: ['weapon_ranged', 'weapon_melee', 'tool']
    });
  }
  addSocket('interior_socket', drawerOffset, [0, -L.drawerH * 0.10, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.headerY + L.headerH * 0.5 + 0.016 * S, L.frameCenterZ + 0.04 * S], [0, 0, 0], {
    accepts: ['helmet', 'prop_small', 'pickup']
  });

  addAutoCollider(baseCabinet, {
    name: 'col_rack_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([backPanel, headerMesh], {
    name: 'col_rack_upper_frame',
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