// Asset: hospital_first_aid_cabinet | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Clinical Lab Pro freestanding first aid cabinet with twin glazed doors, trauma drawer & stocked supplies

export const meta = {
  id: 'hospital_first_aid_cabinet',
  name: 'Hospital First Aid Cabinet',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['storage_cabinet', 'openable_door', 'openable_drawer', 'medical_station', 'surface_placement'],
  sceneTags: ['hospital', 'clinic', 'medical', 'first_aid', 'cabinet', 'furniture', 'emergency'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top tray surface for defibrillator, sanitizer dispenser, or chart binder',
    interior_socket: 'Upper main shelf center for medkits, vials, or pickup items',
    slot_1: 'Inside pull-out trauma drawer for bandages, syringes, or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'trauma_red', 'surgical_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.66,
      max: 0.96,
      step: 0.06
    },
    hasMedicalSupplies: {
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
      step: 0.2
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
      label: 'Clinical White Cabinet',
      values: { colorway: 'clinical_white', accentColor: '', widthSpan: 0.78, hasMedicalSupplies: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Clinic Unit',
      values: { colorway: 'surgical_mint', accentColor: '', widthSpan: 0.66, hasMedicalSupplies: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Open Trauma Station',
      values: { colorway: 'trauma_red', accentColor: '', widthSpan: 0.96, hasMedicalSupplies: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shift ER Cabinet',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', widthSpan: 0.84, hasMedicalSupplies: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Surgical Storage',
      values: { colorway: 'surgical_mint', accentColor: '#FF3B6B', widthSpan: 0.90, hasMedicalSupplies: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_crash_cart',
    'clinic_exam_table',
    'iv_drip_stand',
    'wall_defibrillator_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'trauma_red', 'surgical_mint'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.66, 0.96, 0.78);
  const hasMedicalSupplies = options.hasMedicalSupplies !== undefined ? Boolean(options.hasMedicalSupplies) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasMedicalSupplies, openAmount, nightMode, scale: S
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
    clinical_white: { body: '#EDF2F6', trim: '#D63646', steel: '#B8C4D0', rubber: '#373F4A', interior: '#DCE5EC', glow: '#00E5FF', crossBg: '#D63646' },
    trauma_red:     { body: '#C93B4B', trim: '#FFF6E5', steel: '#C2CDD8', rubber: '#2E333B', interior: '#E8EDF2', glow: '#FF9E2C', crossBg: '#FFF6E5' },
    surgical_mint:  { body: '#CFE6DF', trim: '#257A6E', steel: '#B6C3CE', rubber: '#3A444C', interior: '#E4F0EC', glow: '#00E5FF', crossBg: '#D63646' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cabW = widthSpan * S;
  const cabD = 0.42 * S;
  const footH = 0.068 * S;
  const plinthH = 0.082 * S;
  const lowerH = 0.34 * S;
  const drawerBayH = 0.19 * S;
  const upperH = 0.66 * S;
  const capH = 0.048 * S;
  const wallT = 0.036 * S;
  const plinthTopY = footH + plinthH;
  const lowerTopY = plinthTopY + lowerH;
  const drawerBayTopY = lowerTopY + drawerBayH;
  const upperTopY = drawerBayTopY + upperH;
  const topSurfaceY = upperTopY + capH;
  const drawerW = cabW - wallT * 2 - 0.022 * S;
  const drawerH = drawerBayH - 0.036 * S;
  const drawerD = cabD - 0.075 * S;
  const drawerStroke = 0.24 * S;
  const doorW = (cabW - 0.028 * S) * 0.5;
  const doorH = upperH - 0.024 * S;
  const doorT = 0.024 * S;
  const doorHingeX = cabW * 0.5 - 0.012 * S;
  const doorHingeY = drawerBayTopY + upperH * 0.5;
  const doorHingeZ = cabD * 0.5 + 0.008 * S;
  const shelf1Y = drawerBayTopY + upperH * 0.35;
  const shelf2Y = drawerBayTopY + upperH * 0.67;

  const L = strictLayout({
    S, cabW, cabD, footH, plinthH, lowerH, drawerBayH, upperH, capH, wallT,
    plinthTopY, lowerTopY, drawerBayTopY, upperTopY, topSurfaceY,
    drawerW, drawerH, drawerD, drawerStroke,
    doorW, doorH, doorT, doorHingeX, doorHingeY, doorHingeZ, shelf1Y, shelf2Y
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_cab_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.08, microKind: 'panel_lines'
  });
  const matInterior = makeMat('mat_cab_interior', 'primary_surface', {
    color: pal.interior, roughness: 0.44, metalness: 0.06
  });
  const matTrim = makeMat('mat_cab_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.06
  });
  const matSteel = makeMat('mat_cab_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_cab_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGauze = makeMat('mat_med_gauze', 'cloth_accent', {
    color: '#F7F3EA', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBottleAmber = makeMat('mat_med_amber', 'secondary_trim', {
    color: '#C86D24', roughness: 0.16, metalness: 0.08
  });
  const matBottleBlue = makeMat('mat_med_blue', 'secondary_trim', {
    color: '#2F6FD6', roughness: 0.20, metalness: 0.06
  });
  const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
    color: '#A9DFF7', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_cab_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matHeaderDecal = makeCanvasDecal('mat_cab_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2936';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D63646';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D63646';
    ctx2d.fillRect(28, h * 0.5 - 30, 60, 60);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(50, h * 0.5 - 20, 16, 40);
    ctx2d.fillRect(38, h * 0.5 - 8, 40, 16);
    ctx2d.fillStyle = '#F4F8FB';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIRST AID', 108, h * 0.39, w - 130);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('EMERGENCY MEDICAL STATION', 108, h * 0.72, w - 130);
  }, { width: 512, height: 128, roughness: 0.30, metalness: 0.10 });

  const matRearSpecDecal = makeCanvasDecal('mat_cab_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EAEFF4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#374151';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D63646';
    ctx2d.fillRect(14, 14, w - 28, 44);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLINICAL INSPECTION', w * 0.5, 36, w - 40);
    ctx2d.fillStyle = '#1F2937';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('UNIT: FA-402B', 24, 92, w - 48);
    ctx2d.fillText('CLASS: ER-STERILE', 24, 128, w - 48);
    ctx2d.fillText('CHECK: MONTHLY', 24, 164, w - 48);
    ctx2d.fillStyle = '#257A6E';
    ctx2d.fillRect(24, 196, w - 48, 32);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CERTIFIED READY', w * 0.5, 212, w - 60);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cab_body) matByName.mat_cab_body.color.set(p.body);
    if (matByName.mat_cab_interior) matByName.mat_cab_interior.color.set(p.interior);
    if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
    if (matByName.mat_cab_steel) matByName.mat_cab_steel.color.set(p.steel);
    if (matByName.mat_cab_rubber) matByName.mat_cab_rubber.color.set(p.rubber);
    if (matByName.mat_cab_glow) {
      matByName.mat_cab_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cab_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cab_glow, gHex, 1.45);
    }
  });

  // 1. Leveling Feet & Plinth Base
  const footGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.014 * S],
    [0.016 * S, 0.020 * S], [0.015 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  const padGeo = makeLatheProfile([
    [0, 0], [0.031 * S, 0], [0.031 * S, 0.011 * S], [0, 0.011 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.cabW * 0.5 - 0.068 * S);
      const fz = sz * (L.cabD * 0.5 - 0.062 * S);
      const foot = makeMesh(`cabinet_foot_${tag}`, footGeo, matSteel);
      foot.position.set(fx, 0, fz);
      const pad = makeMesh(`cabinet_foot_pad_${tag}`, padGeo, matRubber);
      pad.position.set(fx, 0, fz);
      animGroup.add(foot, pad);
    }
  }
  footGeo.dispose(); padGeo.dispose();

  const plinthMesh = markNamedPart(makeMesh(
    'cabinet_plinth',
    makeRoundedBox(L.cabW - 0.028 * S, L.plinthH, L.cabD - 0.028 * S, 0.010 * S, 2, smoothVal),
    matRubber
  ));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  // 2. Lower Bulk Compartment & Rubber Corner Bumpers
  const lowerBody = markNamedPart(makeMesh(
    'cabinet_lower_body',
    makeRecessedPanel(L.cabW, L.lowerH, L.cabD, 0.044 * S, 0.022 * S, 0.012 * S, { upAxis: '+z' }),
    matBody
  ));
  lowerBody.position.set(0, L.plinthTopY + L.lowerH * 0.5, 0);
  animGroup.add(lowerBody);

  const lowerTrimStrip = makeMesh(
    'cabinet_lower_trim_strip',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.095 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.6)),
    matTrim
  );
  lowerTrimStrip.position.set(0, L.plinthTopY + L.lowerH * 0.80, L.cabD * 0.5 - 0.012 * S);
  animGroup.add(lowerTrimStrip);

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.lowerH * 0.82, 0.036 * S, 0.009 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`cabinet_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.cabW * 0.5 - 0.008 * S), L.plinthTopY + L.lowerH * 0.48, sz * (L.cabD * 0.5 - 0.008 * S));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // 3. Middle Recessed Trauma Drawer Bay & Articulated Prismatic Drawer
  const drawerBay = markNamedPart(makeMesh(
    'cabinet_drawer_bay',
    makeRecessedPanel(L.cabW, L.drawerBayH, L.cabD, L.wallT, L.cabD - 0.045 * S, 0.010 * S, { upAxis: '+z' }),
    matBody
  ));
  drawerBay.position.set(0, L.lowerTopY + L.drawerBayH * 0.5, 0);
  animGroup.add(drawerBay);

  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_trauma_pivot',
    animGroup,
    [0, L.lowerTopY + L.drawerBayH * 0.5, L.cabD * 0.5 - 0.012 * S],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerStroke] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_trauma_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh(
    'trauma_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
    matInterior
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);

  const drawerFace = makeMesh(
    'trauma_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.008 * S, 0.022 * S, 0.007 * S, 2, smoothVal)),
    matBody
  );
  drawerFace.position.set(0, 0, 0.008 * S);

  const drawerPull = makeMesh(
    'trauma_drawer_handle',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.34, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.6)),
    matSteel
  );
  drawerPull.position.set(0, 0.010 * S, 0.028 * S);

  const drawerAccent = makeMesh(
    'trauma_drawer_label',
    makeRoundedBox(L.drawerW * 0.22, 0.020 * S, 0.010 * S, 0.003 * S, 1, 2.6),
    matTrim
  );
  drawerAccent.position.set(0, -0.028 * S, 0.019 * S);
  drawerOff.add(drawerBox, drawerFace, drawerPull, drawerAccent);

  // 4. Upper Main Hollow Cavity & Interior Shelves
  const upperCarcass = markNamedPart(makeMesh(
    'cabinet_upper_carcass',
    makeRecessedPanel(L.cabW, L.upperH, L.cabD, L.wallT, L.cabD - 0.044 * S, 0.012 * S, { upAxis: '+z' }),
    matBody
  ));
  upperCarcass.position.set(0, L.drawerBayTopY + L.upperH * 0.5, 0);
  animGroup.add(upperCarcass);

  const innerW = L.cabW - L.wallT * 2 - 0.016 * S;
  const innerD = L.cabD - 0.068 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW, 0.016 * S, innerD, 0.004 * S, 1, 2.6));
  const shelfLipGeo = makeRoundedBox(innerW, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.6);
  for (const [si, sy] of [[1, L.shelf1Y], [2, L.shelf2Y]]) {
    const shelf = markNamedPart(makeMesh(`cabinet_shelf_${si}`, shelfGeo, matSteel));
    shelf.position.set(0, sy, -0.012 * S);
    const lip = makeMesh(`cabinet_shelf_lip_${si}`, shelfLipGeo, matSteel);
    lip.position.set(0, sy + 0.012 * S, innerD * 0.5 - 0.018 * S);
    animGroup.add(shelf, lip);
  }
  shelfGeo.dispose(); shelfLipGeo.dispose();

  const interiorLightBar = makeMesh(
    'cabinet_interior_led',
    makeRoundedBox(innerW * 0.72, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.5),
    matGlow,
    false
  );
  interiorLightBar.position.set(0, L.upperTopY - L.wallT - 0.006 * S, 0.05 * S);
  animGroup.add(interiorLightBar);

  // 5. Stepped Top Cap, Header Plaque & Status LED Strip
  const topCap = markNamedPart(makeMesh(
    'cabinet_top_cap',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.020 * S, L.capH, L.cabD + 0.020 * S, 0.012 * S, 2, smoothVal)),
    matBody
  ));
  topCap.position.set(0, L.upperTopY + L.capH * 0.5, 0);
  animGroup.add(topCap);

  const topTrayMat = makeMesh(
    'cabinet_top_rubber_mat',
    makeRoundedBox(L.cabW - 0.06 * S, 0.008 * S, L.cabD - 0.06 * S, 0.004 * S, 1, 2.6),
    matRubber
  );
  topTrayMat.position.set(0, L.topSurfaceY + 0.004 * S, 0);
  animGroup.add(topTrayMat);

  const headerPlaque = markNamedPart(makeMesh(
    'cabinet_header_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.78, 0.072 * S, 0.022 * S, 0.006 * S, 1, 2.6)),
    matRubber
  ));
  headerPlaque.position.set(0, L.topSurfaceY + 0.036 * S, L.cabD * 0.5 - 0.028 * S);
  animGroup.add(headerPlaque);

  mountSurfaceDecal('cabinet_header_sign_decal', headerPlaque, matHeaderDecal, [L.cabW * 0.72, 0.058 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const statusLedStrip = makeMesh(
    'cabinet_status_led_bar',
    makeRoundedBox(L.cabW * 0.42, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5),
    matGlow,
    false
  );
  statusLedStrip.position.set(0, L.upperTopY + L.capH * 0.5, L.cabD * 0.5 + 0.011 * S);
  animGroup.add(statusLedStrip);

  // 6. Articulated Twin Glazed Front Doors (Outward Swing, Zeroed Pivots)
  const rHinge = 0.010 * S;
  const hingeKnuckleGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.042 * S, 8);
  const frameOuter = [
    [-L.doorW * 0.5, -L.doorH * 0.5], [L.doorW * 0.5, -L.doorH * 0.5],
    [L.doorW * 0.5, L.doorH * 0.5], [-L.doorW * 0.5, L.doorH * 0.5]
  ];
  const winW = L.doorW * 0.66;
  const winH = L.doorH * 0.72;
  const frameHole = [
    [-winW * 0.5, -winH * 0.5], [-winW * 0.5, winH * 0.5],
    [winW * 0.5, winH * 0.5], [winW * 0.5, -winH * 0.5]
  ];
  const doorFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frameOuter, L.doorT, 0.005 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1, holes: [frameHole]
  }));
  const doorGlassGeo = makeRoundedBox(winW + 0.014 * S, winH + 0.014 * S, 0.006 * S, 0.002 * S, 1, 2.6);
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.13 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const standoffGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.022 * S, 0.003 * S, 1, 2.6);

  for (const side of ['l', 'r']) {
    const isLeft = side === 'l';
    const sgn = isLeft ? 1 : -1;
    const pivotName = `door_${side}_pivot`;
    const limitsY = isLeft ? [0, 110] : [-110, 0];
    const openRad = isLeft ? openAmount * 1.55 : -openAmount * 1.55;

    const dPivot = markNamedPart(mountPivotAtLocal(
      pivotName,
      animGroup,
      [sgn * L.doorHingeX, L.doorHingeY, L.doorHingeZ],
      {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: limitsY },
        defaultOpenRatio: openAmount
      }
    ));
    const dOff = makeOffsetGroup(dPivot, `door_${side}_offset`, { rot: [0, openRad, 0] });

    const panelCenterX = -sgn * (L.doorW * 0.5);
    const frameMesh = markNamedPart(makeMesh(`cabinet_door_${side}_frame`, doorFrameGeo, matBody));
    frameMesh.position.set(panelCenterX, 0, 0);
    const glassMesh = makeMesh(`cabinet_door_${side}_glass`, doorGlassGeo, matGlass, false);
    glassMesh.position.set(panelCenterX, 0, -0.002 * S);

    const handleX = -sgn * (L.doorW - 0.036 * S);
    const handleBar = makeMesh(`cabinet_door_${side}_handle`, handleBarGeo, matSteel);
    handleBar.position.set(handleX, -0.02 * S, L.doorT * 0.5 + 0.020 * S);
    for (const sy of [-0.048 * S, 0.048 * S]) {
      const stand = makeMesh(`cabinet_door_${side}_stand_${sy > 0 ? 't' : 'b'}`, standoffGeo, matSteel);
      stand.position.set(handleX, -0.02 * S + sy, L.doorT * 0.5 + 0.008 * S);
      dOff.add(stand);
    }

    for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
      const knuckle = makeMesh(`cabinet_hinge_${side}_${hy > 0 ? 't' : 'b'}`, hingeKnuckleGeo, matSteel);
      knuckle.position.set(0, hy, -0.004 * S);
      dOff.add(knuckle);
    }

    if (isLeft) {
      const crossV = makeMesh('cabinet_cross_v', makeRoundedBox(0.030 * S, 0.096 * S, 0.012 * S, 0.004 * S, 1, 2.6), matTrim);
      const crossH = makeMesh('cabinet_cross_h', makeRoundedBox(0.096 * S, 0.030 * S, 0.012 * S, 0.004 * S, 1, 2.6), matTrim);
      crossV.position.set(panelCenterX, 0.04 * S, L.doorT * 0.5 + 0.004 * S);
      crossH.position.set(panelCenterX, 0.04 * S, L.doorT * 0.5 + 0.005 * S);
      dOff.add(crossV, crossH);
    } else {
      const lockBezel = makeMesh('cabinet_lock_keypad', bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.072 * S, 0.016 * S, 0.005 * S, 1, 2.6)), matRubber);
      lockBezel.position.set(handleX - 0.006 * S, 0.095 * S, L.doorT * 0.5 + 0.006 * S);
      const lockLed = makeMesh('cabinet_lock_led', new THREE.SphereGeometry(0.007 * S, 8, 6), matGlow, false);
      lockLed.position.set(handleX - 0.006 * S, 0.114 * S, L.doorT * 0.5 + 0.015 * S);
      dOff.add(lockBezel, lockLed);
    }

    dOff.add(frameMesh, glassMesh, handleBar);
  }
  doorFrameGeo.dispose(); doorGlassGeo.dispose(); handleBarGeo.dispose(); standoffGeo.dispose(); hingeKnuckleGeo.dispose();

  // 7. Rear Service Panel, Louver Vents & Anti-Tip Brackets (Back 3/4 Polish)
  const rearServicePanel = markNamedPart(makeMesh(
    'cabinet_rear_service_panel',
    makeRecessedPanel(L.cabW * 0.72, L.upperH * 0.76, 0.022 * S, 0.028 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
    matBody
  ));
  rearServicePanel.position.set(0, L.drawerBayTopY + L.upperH * 0.5, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(rearServicePanel);

  const louverGeo = makeRoundedBox(L.cabW * 0.48, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`cabinet_rear_louver_${li + 1}`, louverGeo, matSteel);
    louver.position.set(0, L.plinthTopY + 0.10 * S + li * 0.046 * S, -L.cabD * 0.5 - 0.006 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const cableChannel = makeMesh(
    'cabinet_rear_cable_channel',
    makeRoundedBox(0.044 * S, L.upperH * 0.85, 0.022 * S, 0.006 * S, 1, 2.6),
    matRubber
  );
  cableChannel.position.set(L.cabW * 0.34, L.lowerTopY + L.upperH * 0.45, -L.cabD * 0.5 - 0.008 * S);
  animGroup.add(cableChannel);

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.032 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const bracket = makeMesh(`cabinet_wall_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matSteel);
    bracket.position.set(sx * (L.cabW * 0.36), L.upperTopY - 0.02 * S, -L.cabD * 0.5 - 0.012 * S);
    animGroup.add(bracket);
  }
  bracketGeo.dispose();

  mountSurfaceDecal('cabinet_rear_spec_decal', rearServicePanel, matRearSpecDecal, [0.16 * S, 0.16 * S], {
    face: '-z',
    offsetUV: [-0.08 * S, 0.04 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 8. Stocked Medical Supplies, Side Glove Dispenser & Top Beacon (Structure Knob)
  if (hasMedicalSupplies) {
    const bottleGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.030 * S, 0.088 * S],
      [0.018 * S, 0.106 * S], [0.018 * S, 0.122 * S], [0, 0.122 * S]
    ], 12);
    const capGeo = makeLatheProfile([
      [0, 0], [0.021 * S, 0], [0.021 * S, 0.022 * S], [0, 0.022 * S]
    ], 10);
    const gauzeGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.032 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);

    // Shelf 2 (Top shelf): Medicine bottles + Gauze rolls
    for (const [bi, bx, bz, matB] of [
      [1, -innerW * 0.32, -0.02 * S, matBottleAmber],
      [2, -innerW * 0.16, 0.02 * S, matBottleBlue],
      [3, -innerW * 0.02, -0.03 * S, matBottleAmber]
    ]) {
      const bottle = makeMesh(`med_bottle_${bi}`, bottleGeo, matB);
      bottle.position.set(bx, L.shelf2Y + 0.008 * S, bz);
      const bCap = makeMesh(`med_bottle_cap_${bi}`, capGeo, matBody);
      bCap.position.set(bx, L.shelf2Y + 0.126 * S, bz);
      animGroup.add(bottle, bCap);
    }

    for (const [gi, gx, gy, gz] of [
      [1, innerW * 0.18, 0.008 * S, 0.01 * S],
      [2, innerW * 0.30, 0.008 * S, -0.02 * S],
      [3, innerW * 0.24, 0.064 * S, -0.005 * S]
    ]) {
      const gauze = makeMesh(`med_gauze_roll_${gi}`, gauzeGeo, matGauze);
      gauze.position.set(gx, L.shelf2Y + gy, gz);
      gauze.rotation.y = (rand() - 0.5) * 0.4;
      animGroup.add(gauze);
    }

    // Shelf 1 (Mid shelf): Trauma Kit Box + Vials
    const kitW = innerW * 0.42;
    const kitBox = markNamedPart(makeMesh(
      'med_trauma_kit_box',
      bakeConvexEdgeHighlight(makeRoundedBox(kitW, 0.115 * S, 0.16 * S, 0.012 * S, 2, 2.4)),
      matTrim
    ));
    kitBox.position.set(-innerW * 0.20, L.shelf1Y + 0.065 * S, 0.01 * S);
    kitBox.rotation.y = 0.05;
    const kitHandle = makeMesh('med_trauma_kit_handle', makeRoundedBox(0.072 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.6), matBody);
    kitHandle.position.set(-innerW * 0.20, L.shelf1Y + 0.128 * S, 0.01 * S);
    kitHandle.rotation.y = 0.05;
    animGroup.add(kitBox, kitHandle);

    const vialGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.016 * S, 0.068 * S], [0.011 * S, 0.082 * S], [0, 0.082 * S]
    ], 10);
    for (const [vi, vx, vz] of [
      [1, innerW * 0.14, 0.02 * S],
      [2, innerW * 0.24, -0.02 * S],
      [3, innerW * 0.33, 0.01 * S]
    ]) {
      const vial = makeMesh(`med_serum_vial_${vi}`, vialGeo, matBottleBlue);
      vial.position.set(vx, L.shelf1Y + 0.008 * S, vz);
      animGroup.add(vial);
    }

    // Drawer interior packs
    for (const [pi, px] of [[1, -L.drawerW * 0.24], [2, L.drawerW * 0.22]]) {
      const pack = makeMesh(`drawer_bandage_pack_${pi}`, makeRoundedBox(L.drawerW * 0.36, 0.044 * S, L.drawerD * 0.56, 0.008 * S, 1, 2.5), matGauze);
      pack.position.set(px, -0.018 * S, -L.drawerD * 0.48);
      pack.rotation.y = (pi === 1 ? 0.04 : -0.05);
      drawerOff.add(pack);
    }

    // Hero Asymmetric Accents: Top-Right Emergency Beacon + Right-Side Glove Dispenser
    const beaconBase = makeMesh(
      'cabinet_beacon_base',
      makeLatheProfile([[0, 0], [0.056 * S, 0], [0.048 * S, 0.028 * S], [0, 0.028 * S]], 14),
      matRubber
    );
    beaconBase.position.set(-L.cabW * 0.34, L.topSurfaceY, -0.06 * S);
    const beaconDome = markNamedPart(makeMesh(
      'cabinet_beacon_dome',
      makeLatheProfile([[0, 0], [0.042 * S, 0], [0.040 * S, 0.036 * S], [0.026 * S, 0.058 * S], [0, 0.066 * S]], 14),
      matGlow,
      false
    ));
    beaconDome.position.set(-L.cabW * 0.34, L.topSurfaceY + 0.024 * S, -0.06 * S);
    animGroup.add(beaconBase, beaconDome);

    const gloveDispenser = markNamedPart(makeMesh(
      'cabinet_side_glove_dispenser',
      makeRecessedPanel(0.088 * S, 0.22 * S, 0.14 * S, 0.016 * S, 0.020 * S, 0.006 * S, { upAxis: '-x' }),
      matSteel
    ));
    gloveDispenser.position.set(-L.cabW * 0.5 - 0.036 * S, L.drawerBayTopY + L.upperH * 0.48, 0.02 * S);
    const gloveBoxInsert = makeMesh(
      'cabinet_glove_box_insert',
      makeRoundedBox(0.064 * S, 0.18 * S, 0.102 * S, 0.006 * S, 1, 2.6),
      matBottleBlue
    );
    gloveBoxInsert.position.set(-L.cabW * 0.5 - 0.032 * S, L.drawerBayTopY + L.upperH * 0.48, 0.02 * S);
    animGroup.add(gloveDispenser, gloveBoxInsert);

    bottleGeo.dispose(); capGeo.dispose(); gauzeGeo.dispose(); vialGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.topSurfaceY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.shelf1Y + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', drawerOff, [0, -0.015 * S, -L.drawerD * 0.46], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_first_aid_cabinet',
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