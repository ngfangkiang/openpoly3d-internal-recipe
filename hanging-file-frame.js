// Asset: hanging_file_frame | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Steel hanging file organizer frame with sliding bottom index tray & articulated active hanging folder.
export const meta = {
  id: 'hanging_file_frame',
  name: 'Hanging File Frame',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_organizer', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['office', 'desk', 'organizer', 'file_frame', 'folders', 'stationery', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top rail span center for resting folders, clipboards, or small desk accessories',
    interior_socket: 'Inside sliding bottom stationery tray for clips, tabs, or sticky notes',
    slot_1: 'Active front hanging file folder pocket for loose documents or tablets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'matte_charcoal', 'warm_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.38,
      max: 0.56,
      step: 0.02
    },
    hasHangingFolders: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Organizer',
      values: { colorway: 'brushed_steel', accentColor: '', frameDepth: 0.46, hasHangingFolders: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Frame',
      values: { colorway: 'matte_charcoal', accentColor: '', frameDepth: 0.38, hasHangingFolders: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Executive Brass File Rack',
      values: { colorway: 'warm_brass', accentColor: '', frameDepth: 0.56, hasHangingFolders: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Smart Index Night Mode',
      values: { colorway: 'matte_charcoal', accentColor: '#00E5FF', frameDepth: 0.48, hasHangingFolders: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Brass Empty Frame',
      values: { colorway: 'warm_brass', accentColor: '#FF9E2C', frameDepth: 0.50, hasHangingFolders: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'desktop_magazine_rack',
    'office_filing_cabinet',
    'ergonomic_workstation_desk',
    'desk_stationery_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'matte_charcoal', 'warm_brass'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameDepth = clamp(options.frameDepth, 0.38, 0.56, 0.46);
  const hasHangingFolders = options.hasHangingFolders !== undefined ? Boolean(options.hasHangingFolders) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameDepth, hasHangingFolders, openAmount, nightMode, scale: S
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
    brushed_steel: {
      frame: '#9AA6B4', rail: '#C8D3DF', trim: '#3D4552', tray: '#4B5563',
      folderA: '#3B8C5A', folderB: '#2F6FD6', folderC: '#D4A24C',
      paper: '#F6F3EA', rubber: '#262A30', glow: '#00E5FF'
    },
    matte_charcoal: {
      frame: '#3A414A', rail: '#B8C4D0', trim: '#232830', tray: '#2F3640',
      folderA: '#2F6FD6', folderB: '#C93B4B', folderC: '#499870',
      paper: '#F4F1E8', rubber: '#1C1F24', glow: '#00E5FF'
    },
    warm_brass: {
      frame: '#C99B49', rail: '#E0BA6A', trim: '#5A3A22', tray: '#4F3828',
      folderA: '#3D7A5A', folderB: '#B84A39', folderC: '#D6B06C',
      paper: '#FFF6E5', rubber: '#2A2420', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const frameW = 0.35 * S;
  const frameD = frameDepth * S;
  const frameH = 0.285 * S;
  const footH = 0.018 * S;
  const postW = 0.018 * S;
  const railH = 0.016 * S;
  const railW = 0.014 * S;
  const railTopY = footH + frameH - railH * 0.5;
  const railBotY = footH + 0.048 * S;
  const innerW = frameW - postW * 2.2;
  const innerD = frameD - postW * 2.2;
  const trayW = innerW - 0.014 * S;
  const trayH = 0.036 * S;
  const trayD = innerD - 0.016 * S;
  const trayStroke = 0.19 * S;
  const folderW = innerW - 0.008 * S;
  const folderH = 0.215 * S;
  const folderThick = 0.016 * S;
  const folderLift = 0.11 * S;
  const rFoot = 0.016 * S;
  const rRivet = 0.0045 * S;
  const rRod = 0.0038 * S;
  const rArch = 0.0065 * S;

  const L = strictLayout({
    S, frameW, frameD, frameH, footH, postW, railH, railW,
    railTopY, railBotY, innerW, innerD,
    trayW, trayH, trayD, trayStroke,
    folderW, folderH, folderThick, folderLift,
    rFoot, rRivet, rRod, rArch,
    smooth: roleProfile.smoothness || 2.5
  });

  const matFrame = makeMat('mat_frame_body', 'primary_surface', {
    color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matRail = makeMat('mat_frame_rail', 'metal_hardware', {
    color: pal.rail, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_frame_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.38, hdrMetalness: 0.72
  });
  const matTray = makeMat('mat_index_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.52, metalness: 0.18, hdrMetalness: 0.40, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_rubber_feet', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matFolderA = makeMat('mat_folder_a', 'cloth_accent', {
    color: pal.folderA, roughness: 0.82, metalness: 0.0, microKind: 'cloth'
  });
  const matFolderB = makeMat('mat_folder_b', 'cloth_accent', {
    color: pal.folderB, roughness: 0.82, metalness: 0.0, microKind: 'cloth'
  });
  const matFolderC = makeMat('mat_folder_c', 'cloth_accent', {
    color: pal.folderC, roughness: 0.82, metalness: 0.0, microKind: 'cloth'
  });
  const matPaper = makeMat('mat_paper_sheet', 'primary_surface', {
    color: pal.paper, roughness: 0.86, metalness: 0.0
  });
  const matTabPlastic = makeMat('mat_tab_sleeve', 'glass_clear', {
    color: '#E6F4FF', roughness: 0.14, metalness: 0.08,
    transparent: true, opacity: 0.56, depthWrite: false
  });
  const matGlow = makeMat('mat_index_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_frame_body) matByName.mat_frame_body.color.set(p.frame);
    if (matByName.mat_frame_rail) matByName.mat_frame_rail.color.set(p.rail);
    if (matByName.mat_frame_trim) matByName.mat_frame_trim.color.set(p.trim);
    if (matByName.mat_index_tray) matByName.mat_index_tray.color.set(p.tray);
    if (matByName.mat_rubber_feet) matByName.mat_rubber_feet.color.set(p.rubber);
    if (matByName.mat_folder_a) matByName.mat_folder_a.color.set(p.folderA);
    if (matByName.mat_folder_b) matByName.mat_folder_b.color.set(p.folderB);
    if (matByName.mat_folder_c) matByName.mat_folder_c.color.set(p.folderC);
    if (matByName.mat_paper_sheet) matByName.mat_paper_sheet.color.set(p.paper);
    if (matByName.mat_index_led) {
      matByName.mat_index_led.color.set(gHex);
      setDayEmissive(matByName.mat_index_led, gHex, 0.20);
      setNightEmissive(matByName.mat_index_led, gHex, 1.45);
    }
  });

  // 1. Rubber Feet, Corner Posts, Gussets & Rivets
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.65],
    [L.rFoot * 0.78, L.footH], [0, L.footH]
  ], 12);
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.frameH, L.postW, 0.0045 * S, 2, L.smooth));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.45, 0.032 * S, 0.032 * S, 0.004 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const halfPostX = L.frameW * 0.5 - L.postW * 0.5;
  const halfPostZ = L.frameD * 0.5 - L.postW * 0.5;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * halfPostX;
      const pz = sz * halfPostZ;

      const foot = makeMesh(`frame_foot_${tag}`, footGeo, matRubber);
      foot.position.set(px, 0, pz);
      animGroup.add(foot);

      const post = markNamedPart(makeMesh(`frame_post_${tag}`, postGeo, matFrame));
      post.position.set(px, L.footH + L.frameH * 0.5, pz);
      animGroup.add(post);

      const gusTop = makeMesh(`frame_gusset_top_${tag}`, gussetGeo, matTrim);
      gusTop.position.set(px - sx * 0.002 * S, L.railTopY - 0.004 * S, pz - sz * 0.004 * S);
      animGroup.add(gusTop);

      const rivTop = makeMesh(`frame_rivet_top_${tag}`, rivetGeo, matRail);
      rivTop.position.set(px + sx * (L.postW * 0.52), L.railTopY - 0.004 * S, pz);
      const rivBot = makeMesh(`frame_rivet_bot_${tag}`, rivetGeo, matRail);
      rivBot.position.set(px + sx * (L.postW * 0.52), L.railBotY, pz);
      animGroup.add(rivTop, rivBot);
    }
  }
  footGeo.dispose(); postGeo.dispose(); gussetGeo.dispose(); rivetGeo.dispose();

  // 2. Longitudinal Hanging Rails & Lower Guide Rails
  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.frameD - L.postW * 0.4, 0.0035 * S, 2, L.smooth));
  const botRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 0.9, L.railH * 0.85, L.frameD - L.postW * 0.4, 0.003 * S, 1, 2.6));
  const sideGuardGeo = makeRoundedBox(0.008 * S, 0.010 * S, L.frameD - L.postW * 1.2, 0.0025 * S, 1, 2.5);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const rx = sx * halfPostX;
    const topRail = markNamedPart(makeMesh(`rail_top_${side}`, topRailGeo, matRail));
    topRail.position.set(rx, L.railTopY, 0);
    const botRail = makeMesh(`rail_bot_${side}`, botRailGeo, matFrame);
    botRail.position.set(rx, L.railBotY, 0);
    const midRail = makeMesh(`rail_mid_${side}`, sideGuardGeo, matTrim);
    midRail.position.set(rx, (L.railTopY + L.railBotY) * 0.52, 0);
    animGroup.add(topRail, botRail, midRail);
  }
  topRailGeo.dispose(); botRailGeo.dispose(); sideGuardGeo.dispose();

  // 3. Cross-Stabilizers & Front/Rear Carry-Handle Arches
  const crossTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW - L.postW * 0.5, L.railH * 0.9, L.postW * 0.95, 0.0035 * S, 2, L.smooth));
  const crossBotGeo = makeRoundedBox(L.frameW - L.postW * 0.6, L.railH * 0.8, L.postW * 0.85, 0.003 * S, 1, 2.6);
  const archPts = [
    [-L.frameW * 0.30, 0, 0],
    [-L.frameW * 0.26, 0.032 * S, 0],
    [0, 0.042 * S, 0],
    [L.frameW * 0.26, 0.032 * S, 0],
    [L.frameW * 0.30, 0, 0]
  ];
  const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, L.rArch, 14, 8, { capEnds: true }));

  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'front' : 'rear';
    const cz = sz * halfPostZ;
    const cTop = markNamedPart(makeMesh(`crossbar_top_${tag}`, crossTopGeo, matFrame));
    cTop.position.set(0, L.railTopY - 0.006 * S, cz);
    const cBot = makeMesh(`crossbar_bot_${tag}`, crossBotGeo, matFrame);
    cBot.position.set(0, L.railBotY, cz);
    const arch = markNamedPart(makeMesh(`carry_handle_${tag}`, archGeo, matRail));
    arch.position.set(0, L.railTopY + 0.002 * S, cz);
    animGroup.add(cTop, cBot, arch);
  }
  crossTopGeo.dispose(); crossBotGeo.dispose(); archGeo.dispose();

  // Bottom center stabilizer bar
  makeStrutBetween('frame_floor_brace', [0, L.railBotY - 0.008 * S, -halfPostZ], [0, L.railBotY - 0.008 * S, halfPostZ], 0.006 * S, matTrim, {
    parent: animGroup, embed: 0.008 * S
  });

  // 4. Front Index Label Plate, Smart LED Strip & Rear Service/Spec Plate
  const plateW = L.frameW * 0.64;
  const plateH = 0.072 * S;
  const plateD = 0.016 * S;
  const plateY = L.railTopY - 0.056 * S;

  const frontPlateGeo = makeRecessedPanel(plateW, plateH, plateD, 0.010 * S, 0.006 * S, 0.003 * S, { upAxis: '+z' });
  const frontPlate = markNamedPart(makeMesh('front_index_plate', frontPlateGeo, matTrim));
  frontPlate.position.set(0, plateY, halfPostZ + 0.006 * S);
  animGroup.add(frontPlate);
  frontPlateGeo.dispose();

  // Twin vertical struts anchoring front & rear plates into top/bottom crossbars
  for (const sx of [-1, 1]) {
    const bx = sx * (plateW * 0.36);
    makeStrutBetween(`front_plate_strut_${sx > 0 ? 'l' : 'r'}`, [bx, L.railBotY, halfPostZ], [bx, L.railTopY - 0.006 * S, halfPostZ], 0.0055 * S, matFrame, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween(`rear_plate_strut_${sx > 0 ? 'l' : 'r'}`, [bx, L.railBotY, -halfPostZ], [bx, L.railTopY - 0.006 * S, -halfPostZ], 0.0055 * S, matFrame, { parent: animGroup, embed: 0.008 * S });
  }

  const matFrontDecal = makeCanvasDecal('mat_front_index_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F4EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(16, 16, w - 32, 24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARCHIVE INDEX  A-Z', w * 0.5, 34, w - 44);
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('ACTIVE FILES · 04', w * 0.5, 76, w - 40);
    ctx2d.fillStyle = '#7A828E';
    ctx2d.fillRect(28, 92, w - 56, 4);
    ctx2d.fillRect(48, 104, w - 96, 4);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02, transparent: false });

  mountSurfaceDecal('front_index_card', frontPlate, matFrontDecal, [plateW - 0.022 * S, plateH - 0.022 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.006 * S,
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const ledBar = markNamedPart(makeMesh('front_status_led', makeRoundedBox(plateW * 0.72, 0.007 * S, 0.008 * S, 0.0025 * S, 1, 2.4), matGlow, false));
  ledBar.position.set(0, plateY - plateH * 0.5 - 0.007 * S, halfPostZ + 0.008 * S);
  animGroup.add(ledBar);

  // Rear spec plate for back_34 visual richness
  const rearPlateGeo = makeRecessedPanel(plateW * 0.86, plateH * 0.82, plateD * 0.9, 0.009 * S, 0.005 * S, 0.003 * S, { upAxis: '+z' });
  const rearPlate = markNamedPart(makeMesh('rear_spec_plate', rearPlateGeo, matTrim));
  rearPlate.rotation.y = Math.PI;
  rearPlate.position.set(0, plateY, -halfPostZ - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LETTER / LEGAL RAIL', w * 0.5, 48, w - 36);
    ctx2d.fillStyle = '#9AA6B4';
    ctx2d.font = '13px monospace';
    ctx2d.fillText('MAX LOAD 15KG · REV 1.0', w * 0.5, 84, w - 36);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.25, transparent: false });

  mountSurfaceDecal('rear_spec_label', rearPlate, matRearDecal, [plateW * 0.86 - 0.020 * S, plateH * 0.82 - 0.020 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.005 * S,
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // 5. Sliding Bottom Index/Stationery Tray (Prismatic Slide)
  const trayPivotY = L.footH + L.trayH * 0.5 + 0.004 * S;
  const trayPivot = markNamedPart(mountPivotAtLocal('tray_slide_pivot', animGroup, [0, trayPivotY, halfPostZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const trayBoxGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.012 * S, L.trayH * 0.72, 0.004 * S, { upAxis: '+y' });
  const trayBox = markNamedPart(makeMesh('index_tray_box', trayBoxGeo, matTray));
  trayBox.position.set(0, 0, -L.trayD * 0.5 - 0.006 * S);
  trayBoxGeo.dispose();

  const trayPull = markNamedPart(makeMesh('index_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5)), matRail));
  trayPull.position.set(0, 0.002 * S, 0.006 * S);

  // Organized index cards & tab pack inside the tray
  const cardStackA = makeMesh('tray_index_cards_a', makeRoundedBox(0.082 * S, 0.018 * S, 0.056 * S, 0.002 * S, 1, 2.4), matPaper);
  cardStackA.position.set(-L.trayW * 0.24, -0.002 * S, -L.trayD * 0.28);
  cardStackA.rotation.y = (rand() - 0.5) * 0.08;

  const cardStackB = makeMesh('tray_tab_pack_b', makeRoundedBox(0.072 * S, 0.014 * S, 0.048 * S, 0.003 * S, 1, 2.4), matFolderC);
  cardStackB.position.set(L.trayW * 0.22, -0.004 * S, -L.trayD * 0.26);
  cardStackB.rotation.y = (rand() - 0.5) * 0.10;

  trayOff.add(trayBox, trayPull, cardStackA, cardStackB);

  // 6. Hanging File Folders + Articulated Front Active Folder
  const folderCount = 5;
  const folderMats = [matFolderA, matFolderB, matFolderC, matFolderA, matFolderB];
  const zFrontFolder = L.innerD * 0.34;
  const zBackFolder = -L.innerD * 0.34;
  const folderSpanZ = zFrontFolder - zBackFolder;
  const folderTopY = L.railTopY + L.railH * 0.5 + L.rRod * 0.8;

  const activeFolderPivot = markNamedPart(mountPivotAtLocal('folder_active_pivot', animGroup, [0, folderTopY, zFrontFolder], {
    role: 'folder_lift',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.folderLift] },
    defaultOpenRatio: openAmount
  }));
  const activeFolderOff = makeOffsetGroup(activeFolderPivot, 'folder_active_offset', { pos: [0, openAmount * L.folderLift, 0] });

  if (hasHangingFolders) {
    const rodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.014 * S, L.rRod * 1.9, L.rRod * 1.9, 0.002 * S, 1, 2.4));
    const hookGeo = makeRoundedBox(0.006 * S, 0.014 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    const pocketGeo = makeRoundedBox(L.folderW, L.folderH, L.folderThick, 0.004 * S, 2, 2.6, 1.05);
    const paperGeo = makeRoundedBox(L.folderW * 0.90, L.folderH * 0.94, L.folderThick * 0.55, 0.002 * S, 1, 2.4);
    const tabSleeveGeo = makeRoundedBox(0.056 * S, 0.026 * S, 0.006 * S, 0.0025 * S, 1, 2.4);
    const tabCardGeo = makeRoundedBox(0.048 * S, 0.019 * S, 0.003 * S, 0.001 * S, 1, 2.4);

    for (let i = 0; i < folderCount; i++) {
      const t = folderCount > 1 ? i / (folderCount - 1) : 0;
      const fz = zFrontFolder - t * folderSpanZ;
      const isHero = i === 0;
      const host = isHero ? activeFolderOff : animGroup;
      const baseY = isHero ? 0 : folderTopY;
      const baseZ = isHero ? 0 : fz;
      const fMat = folderMats[i % folderMats.length];

      const rod = makeMesh(`folder_rod_${i + 1}`, rodGeo, matRail);
      rod.position.set(0, baseY, baseZ);
      host.add(rod);

      for (const sx of [-1, 1]) {
        const hook = makeMesh(`folder_hook_${i + 1}_${sx > 0 ? 'l' : 'r'}`, hookGeo, matRail);
        hook.position.set(sx * (L.frameW * 0.5 + 0.005 * S), baseY - 0.006 * S, baseZ);
        host.add(hook);
      }

      const pocket = markNamedPart(makeMesh(`hanging_folder_${i + 1}`, pocketGeo, fMat));
      pocket.position.set(0, baseY - L.folderH * 0.5 - 0.004 * S, baseZ);
      host.add(pocket);

      const paper = makeMesh(`folder_documents_${i + 1}`, paperGeo, matPaper);
      paper.position.set((rand() - 0.5) * 0.008 * S, baseY - L.folderH * 0.45, baseZ);
      paper.rotation.z = (rand() - 0.5) * 0.035;
      host.add(paper);

      // Staggered top index tabs left-to-right across the 5 folders
      const tabX = (-0.34 + t * 0.68) * L.folderW;
      const tabSleeve = makeMesh(`folder_tab_sleeve_${i + 1}`, tabSleeveGeo, matTabPlastic, false);
      tabSleeve.position.set(tabX, baseY + 0.014 * S, baseZ + L.folderThick * 0.38);
      const tabCard = makeMesh(`folder_tab_label_${i + 1}`, tabCardGeo, isHero ? matGlow : matPaper, false);
      tabCard.position.set(tabX, baseY + 0.013 * S, baseZ + L.folderThick * 0.38);
      host.add(tabSleeve, tabCard);
    }

    rodGeo.dispose(); hookGeo.dispose(); pocketGeo.dispose();
    paperGeo.dispose(); tabSleeveGeo.dispose(); tabCardGeo.dispose();
  }

  // 7. Sockets & Analytical Physics Collider
  addSocket('tabletop_center', animGroup, [0, L.railTopY + L.railH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', trayOff, [0, 0.004 * S, -L.trayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', activeFolderOff, [0, 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_hanging_file_frame',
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