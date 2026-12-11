// Asset: blueprint_scroll_pedestal | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Sculpted architect lectern pedestal with hinged blueprint desk, sliding drawer, side scroll rack, and brass lamp.

export const meta = {
  id: 'blueprint_scroll_pedestal',
  name: 'Blueprint Scroll Pedestal',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'blueprint', 'scroll', 'pedestal', 'lectern', 'workshop', 'architect'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Velvet-lined drafting tray inside the pedestal crown under the hinged lectern lid',
    top_stack: 'Center of the unrolled blueprint desk surface for magnifying glasses, compasses, or small props',
    slot_1: 'Interior of the pull-out front drafting drawer for tools or rolled schematics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'guild_oak',
      options: ['guild_oak', 'arcane_slate', 'brass_workshop']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.02,
      min: 0.85,
      max: 1.25,
      step: 0.05
    },
    hasArchitectLamp: {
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
      label: 'Guild Architect Pedestal',
      values: { colorway: 'guild_oak', accentColor: '', pedestalHeight: 1.02, hasArchitectLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Lectern',
      values: { colorway: 'brass_workshop', accentColor: '', pedestalHeight: 0.85, hasArchitectLamp: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Master Drafting Stand',
      values: { colorway: 'guild_oak', accentColor: '', pedestalHeight: 1.25, hasArchitectLamp: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Arcane Night Blueprint Stand',
      values: { colorway: 'arcane_slate', accentColor: '#00E5FF', pedestalHeight: 1.05, hasArchitectLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Archive Pedestal',
      values: { colorway: 'arcane_slate', accentColor: '#FF9E2C', pedestalHeight: 1.12, hasArchitectLamp: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'architect_drafting_table',
    'brass_scroll_tube_rack',
    'artisan_compass_case',
    'workshop_blueprint_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['guild_oak', 'arcane_slate', 'brass_workshop'], 'guild_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.85, 1.25, 1.02);
  const hasArchitectLamp = options.hasArchitectLamp !== undefined ? Boolean(options.hasArchitectLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasArchitectLamp, openAmount, nightMode, scale: scaleVal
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
    guild_oak:      { wood: '#8E5C34', stone: '#78808C', brass: '#D4A24C', iron: '#3B424D', velvet: '#8C2D3B', paper: '#F3E8D0', blueprint: '#1D4F91', glow: '#FF9E2C' },
    arcane_slate:   { wood: '#4D5566', stone: '#5B6475', brass: '#C6B07B', iron: '#2C323D', velvet: '#2E4372', paper: '#E8EEF5', blueprint: '#133C6B', glow: '#00E5FF' },
    brass_workshop: { wood: '#6E4528', stone: '#686D75', brass: '#E2B24E', iron: '#353A42', velvet: '#3A6B4C', paper: '#F5EAD6', blueprint: '#1A5276', glow: '#FFB833' }
  };
  const pal = PALETTES[colorway] || PALETTES.guild_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);
  const totalH = pedestalHeight * S;
  const footH = 0.034 * S;
  const plinthBotW = 0.66 * S;
  const plinthBotH = 0.078 * S;
  const plinthBotD = 0.56 * S;
  const plinthTopW = 0.54 * S;
  const plinthTopH = 0.056 * S;
  const plinthTopD = 0.44 * S;
  const plinthTopY = footH + plinthBotH + plinthTopH - 0.016 * S;

  const crownW = 0.60 * S;
  const crownH = 0.14 * S;
  const crownD = 0.46 * S;
  const colW = 0.42 * S;
  const colD = 0.36 * S;
  const colH = Math.max(0.40 * S, totalH - plinthTopY - crownH - 0.04 * S);
  const colBotY = plinthTopY - 0.010 * S;
  const colTopY = colBotY + colH;
  const crownBotY = colTopY - 0.010 * S;
  const crownTopY = crownBotY + crownH;

  const lidHingeY = crownTopY;
  const lidHingeZ = -crownD * 0.5;
  const lidFrameH = 0.032 * S;
  const deskW = 0.66 * S;
  const deskH = 0.028 * S;
  const deskD = 0.50 * S;
  const deskTiltRad = 0.26;
  const deskCenterY = lidFrameH + deskD * 0.5 * Math.sin(deskTiltRad) + deskH * 0.5 * Math.cos(deskTiltRad) + 0.010 * S;

  const sheetW = deskW * 0.78;
  const sheetH = 0.008 * S;
  const sheetD = deskD * 0.76;
  const rScroll = 0.028 * S;
  const drawerW = colW - 0.106 * S;
  const drawerH = 0.125 * S;
  const drawerD = 0.20 * S;
  const drawerY = colTopY - 0.046 * S - drawerH * 0.5 - 0.012 * S;
  const drawerZ = colD * 0.5 - drawerD * 0.5 - 0.006 * S;

  const L = strictLayout({
    S, smooth, totalH, footH,
    plinthBotW, plinthBotH, plinthBotD, plinthTopW, plinthTopH, plinthTopD, plinthTopY,
    colW, colH, colD, colBotY, colTopY,
    crownW, crownH, crownD, crownBotY, crownTopY,
    lidHingeY, lidHingeZ, lidFrameH,
    deskW, deskH, deskD, deskTiltRad, deskCenterY,
    sheetW, sheetH, sheetD, rScroll,
    drawerW, drawerH, drawerD, drawerY, drawerZ,
    hasArchitectLamp
  });

  const matWood = makeMat('mat_pedestal_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_pedestal_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_pedestal_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_pedestal_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matVelvet = makeMat('mat_pedestal_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_scroll_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.78, metalness: 0.0
  });
  const matGlass = makeMat('mat_inkwell_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.62, depthWrite: false
  });
  const matGlow = makeMat('mat_pedestal_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matBlueprintDecal = makeCanvasDecal('mat_blueprint_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.blueprint;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(145, 215, 255, 0.22)';
    ctx2d.lineWidth = 1.5;
    for (let x = 24; x < w; x += 24) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 12); ctx2d.lineTo(x, h - 12); ctx2d.stroke();
    }
    for (let y = 24; y < h; y += 24) {
      ctx2d.beginPath(); ctx2d.moveTo(12, y); ctx2d.lineTo(w - 12, y); ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#E8F7FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.lineWidth = 1.5;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    // Architectural turret elevation diagram (left-center)
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 2.5;
    ctx2d.strokeRect(66, 148, 124, 150);
    ctx2d.beginPath();
    ctx2d.moveTo(52, 148); ctx2d.lineTo(128, 66); ctx2d.lineTo(204, 148);
    ctx2d.closePath(); ctx2d.stroke();
    ctx2d.beginPath(); ctx2d.arc(128, 198, 28, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.beginPath(); ctx2d.moveTo(128, 52); ctx2d.lineTo(128, 312); ctx2d.stroke();

    // Mechanical gear schematic (right)
    const gx = 342; const gy = 148;
    ctx2d.beginPath(); ctx2d.arc(gx, gy, 56, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.beginPath(); ctx2d.arc(gx, gy, 34, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.beginPath(); ctx2d.arc(gx, gy, 12, 0, Math.PI * 2); ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(gx + Math.cos(a) * 56, gy + Math.sin(a) * 56);
      ctx2d.lineTo(gx + Math.cos(a) * 70, gy + Math.sin(a) * 70);
      ctx2d.stroke();
    }

    // Callout lines & title block
    ctx2d.strokeStyle = '#7CE8FF';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(256, 250, 220, 96);
    ctx2d.beginPath(); ctx2d.moveTo(256, 286); ctx2d.lineTo(476, 286); ctx2d.stroke();
    ctx2d.fillStyle = '#E8F7FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('BLUEPRINT MK-IV', 268, 275, 196);
    ctx2d.font = '15px monospace';
    ctx2d.fillText('SCALE 1:24  REV 04', 268, 312, 196);
    ctx2d.fillText('GUILD ARCHIVE NO. 7', 268, 334, 196);
  }, {
    width: 512, height: 384, roughness: 0.62, metalness: 0.04,
    emissive: '#38BDF8', emissiveIntensity: nightMode ? 0.68 : 0.06,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.06,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.68,
    nightUseAccent: false
  });

  const matPlaqueDecal = makeCanvasDecal('mat_pedestal_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B24E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6D77E';
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BLUEPRINT', w * 0.5, h * 0.62, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.32 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.guild_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pedestal_wood) matByName.mat_pedestal_wood.color.set(p.wood);
    if (matByName.mat_pedestal_stone) matByName.mat_pedestal_stone.color.set(p.stone);
    if (matByName.mat_pedestal_brass) matByName.mat_pedestal_brass.color.set(p.brass);
    if (matByName.mat_pedestal_iron) matByName.mat_pedestal_iron.color.set(p.iron);
    if (matByName.mat_pedestal_velvet) matByName.mat_pedestal_velvet.color.set(p.velvet);
    if (matByName.mat_scroll_paper) matByName.mat_scroll_paper.color.set(p.paper);
    if (matByName.mat_pedestal_glow) {
      matByName.mat_pedestal_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pedestal_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_pedestal_glow, gHex, 1.55);
    }
    if (matByName.mat_blueprint_decal) {
      setDayEmissive(matByName.mat_blueprint_decal, '#38BDF8', 0.06);
      setNightEmissive(matByName.mat_blueprint_decal, gHex, 0.68);
    }
  });

  // 1. Stepped Plinth & Corner Feet
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.footH, 0.105 * S, 0.012 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pedestal_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthBotW * 0.5 - 0.058 * S), L.footH * 0.5, sz * (L.plinthBotD * 0.5 - 0.058 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthBotGeo = makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotD, 0.018 * S, { segments: 2, smoothness: L.smooth, taper: 0.94 });
  const plinthBot = markNamedPart(makeMesh('pedestal_plinth_base', plinthBotGeo, matStone));
  plinthBot.position.set(0, L.footH + L.plinthBotH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.014 * S, { segments: 2, smoothness: L.smooth, taper: 0.92 });
  const plinthTop = markNamedPart(makeMesh('pedestal_plinth_step', plinthTopGeo, matWood));
  plinthTop.position.set(0, L.footH + L.plinthBotH + L.plinthTopH * 0.5 - 0.016 * S, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  mountSurfaceDecal('pedestal_front_plaque', plinthBot, matPlaqueDecal, [0.22 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Pedestal Column with Recessed Front Cubby & Sculpted Side Buttresses
  const colGeo = makeRecessedPanel(L.colW, L.colH, L.colD, 0.045 * S, L.colD * 0.62, 0.014 * S, { upAxis: '+z' });
  const colMesh = markNamedPart(makeMesh('pedestal_column', colGeo, matWood));
  colMesh.position.set(0, L.colBotY + L.colH * 0.5, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.068 * S, 0], [0.050 * S, L.colH * 0.35], [0.022 * S, L.colH * 0.92], [0, L.colH * 0.92]],
    0.048 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  for (const sx of [-1, 1]) {
    const buttress = makeMesh(`pedestal_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matStone);
    buttress.scale.set(1, 1, 1);
    buttress.rotation.y = sx > 0 ? 0 : Math.PI;
    buttress.position.set(sx * (L.colW * 0.5 - 0.008 * S), L.colBotY + 0.008 * S, 0);
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  // Back-3/4 architectural detail: brass inspection hatch + twin rivets
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW * 0.62, L.colH * 0.52, 0.022 * S, 0.008 * S, 2, L.smooth));
  const backPlate = markNamedPart(makeMesh('pedestal_back_hatch', backPlateGeo, matIron));
  backPlate.position.set(0, L.colBotY + L.colH * 0.50, -L.colD * 0.5 - 0.006 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const backHandleGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 12);
  const backHandle = makeMesh('pedestal_back_ring', backHandleGeo, matBrass);
  backHandle.position.set(0, L.colBotY + L.colH * 0.50, -L.colD * 0.5 - 0.020 * S);
  animGroup.add(backHandle);
  backHandleGeo.dispose();

  // Shelf divider & stored spare scrolls inside lower front cubby
  const shelfY = L.drawerY - L.drawerH * 0.5 - 0.018 * S;
  const shelfGeo = makeRoundedBox(L.colW - 0.098 * S, 0.020 * S, L.colD * 0.56, 0.005 * S, 1, 2.5);
  const shelfMesh = makeMesh('pedestal_cubby_shelf', shelfGeo, matWood);
  shelfMesh.position.set(0, shelfY, L.colD * 0.14);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const rCubbyTube = 0.026 * S;
  const cubbyTubeGeo = makeLatheProfile(
    [[0, -0.09 * S], [rCubbyTube, -0.09 * S], [rCubbyTube, 0.09 * S], [0, 0.09 * S]],
    14
  );
  const cubbyBandGeo = new THREE.TorusGeometry(rCubbyTube + 0.002 * S, 0.004 * S, 6, 14);
  for (const [idx, tx] of [[1, -0.068 * S], [2, 0.005 * S], [3, 0.075 * S]]) {
    const tMesh = makeMesh(`cubby_scroll_${idx}`, cubbyTubeGeo, matPaper);
    tMesh.rotation.set(Math.PI * 0.5 + (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.06, 0);
    tMesh.position.set(tx, L.colBotY + 0.046 * S + rCubbyTube, L.colD * 0.18);
    animGroup.add(tMesh);

    const bMesh = makeMesh(`cubby_scroll_band_${idx}`, cubbyBandGeo, matVelvet);
    bMesh.position.set(tx, L.colBotY + 0.046 * S + rCubbyTube, L.colD * 0.22);
    animGroup.add(bMesh);
  }
  cubbyTubeGeo.dispose(); cubbyBandGeo.dispose();

  // 3. Prismatic Sliding Drafting Drawer
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_pivot', animGroup, [0, L.drawerY, L.drawerZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.20 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * 0.18 * S]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drafting_drawer_box', drawerBoxGeo, matWood));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.026 * S, 0.007 * S, 2, L.smooth));
  const drawerPull = makeMesh('drafting_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0, L.drawerD * 0.5 + 0.012 * S);
  drawerOffset.add(drawerPull);
  drawerPullGeo.dispose();

  // 4. Hollow Upper Crown Tray & Drafting Tools
  const crownGeo = makeRecessedPanel(L.crownW, L.crownH, L.crownD, 0.044 * S, L.crownH * 0.68, 0.014 * S, { upAxis: '+y' });
  const crownMesh = markNamedPart(makeMesh('pedestal_crown', crownGeo, matWood));
  crownMesh.position.set(0, L.crownBotY + L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const collarTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW + 0.026 * S, 0.028 * S, L.crownD + 0.026 * S, 0.009 * S, 2, L.smooth));
  const collarTrim = makeMesh('pedestal_crown_collar', collarTrimGeo, matBrass);
  collarTrim.position.set(0, L.crownBotY + 0.016 * S, 0);
  animGroup.add(collarTrim);
  collarTrimGeo.dispose();

  // Front escutcheon lock plate & glowing focal affordance gem
  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.056 * S, 0.044 * S], [0.056 * S, 0.044 * S], [0.044 * S, -0.044 * S], [0, -0.068 * S], [-0.044 * S, -0.044 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const escutcheon = markNamedPart(makeMesh('pedestal_lock_plate', escutcheonGeo, matBrass));
  escutcheon.position.set(0, L.crownBotY + L.crownH * 0.52, L.crownD * 0.5 + 0.006 * S);
  animGroup.add(escutcheon);
  escutcheonGeo.dispose();

  const statusGem = makeMesh('pedestal_status_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matGlow, false);
  statusGem.position.set(0, L.crownBotY + L.crownH * 0.52, L.crownD * 0.5 + 0.020 * S);
  animGroup.add(statusGem);

  // Corner brass rivets on crown
  const rRivet = 0.009 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`crown_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.crownW * 0.5 - 0.028 * S), L.crownBotY + L.crownH * 0.62, sz * (L.crownD * 0.5 + 0.004 * S));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // Velvet liner & interior drafting tools inside crown cavity
  const trayFloorY = L.crownBotY + L.crownH * 0.32;
  const velvetGeo = makeRoundedBox(L.crownW - 0.104 * S, 0.012 * S, L.crownD - 0.104 * S, 0.004 * S, 1, 2.5);
  const velvetMesh = makeMesh('crown_velvet_liner', velvetGeo, matVelvet);
  velvetMesh.position.set(0, trayFloorY + 0.006 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const inkwellGeo = makeLatheProfile(
    [[0, 0], [0.026 * S, 0], [0.028 * S, 0.036 * S], [0.014 * S, 0.048 * S], [0.016 * S, 0.060 * S], [0, 0.060 * S]],
    14
  );
  const inkwell = makeMesh('tray_inkwell', inkwellGeo, matGlass);
  inkwell.position.set(0.14 * S, trayFloorY + 0.010 * S, 0.06 * S);
  animGroup.add(inkwell);
  inkwellGeo.dispose();

  const compassLegA = makeStrutBetween('tray_compass_a', [-0.14 * S, trayFloorY + 0.020 * S, -0.07 * S], [-0.05 * S, trayFloorY + 0.020 * S, 0.08 * S], 0.006 * S, matBrass, { parent: animGroup });
  const compassLegB = makeStrutBetween('tray_compass_b', [-0.14 * S, trayFloorY + 0.020 * S, -0.07 * S], [-0.15 * S, trayFloorY + 0.020 * S, 0.09 * S], 0.006 * S, matBrass, { parent: animGroup });
  compassLegA.castShadow = true;
  compassLegB.castShadow = true;

  // 5. Right-Side Scroll Quiver Rack (Hero Asymmetry on +X)
  const rackX = L.colW * 0.5 + 0.072 * S;
  const rackTopY = L.colBotY + L.colH * 0.72;
  const rackBotY = L.colBotY + L.colH * 0.24;
  for (const [bIdx, by] of [[1, rackBotY], [2, rackTopY]]) {
    makeStrutBetween(`rack_arm_${bIdx}`, [L.colW * 0.5 - 0.015 * S, by, 0], [rackX, by, 0], 0.011 * S, matIron, { parent: animGroup });
    const hoop = makeMesh(`rack_hoop_${bIdx}`, new THREE.TorusGeometry(0.054 * S, 0.009 * S, 8, 16), matBrass);
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(rackX, by, 0);
    animGroup.add(hoop);
  }
  const rRackTube = 0.021 * S;
  const rackTubeGeo = makeLatheProfile(
    [[0, -0.22 * S], [rRackTube, -0.22 * S], [rRackTube, 0.22 * S], [0, 0.22 * S]],
    14
  );
  const rackCapGeo = makeLatheProfile(
    [[0, -0.012 * S], [rRackTube * 1.15, -0.010 * S], [rRackTube * 1.15, 0.012 * S], [0, 0.016 * S]],
    12
  );
  for (const [ti, ox, oz] of [[1, -0.022 * S, 0.016 * S], [2, 0.022 * S, -0.016 * S]]) {
    const rTube = makeMesh(`side_scroll_tube_${ti}`, rackTubeGeo, matPaper);
    rTube.position.set(rackX + ox, (rackTopY + rackBotY) * 0.5 + 0.03 * S, oz);
    rTube.rotation.set((rand() - 0.5) * 0.05, 0, (rand() - 0.5) * 0.06);
    animGroup.add(rTube);

    const rCap = makeMesh(`side_scroll_cap_${ti}`, rackCapGeo, matBrass);
    rCap.position.set(rackX + ox, (rackTopY + rackBotY) * 0.5 + 0.25 * S, oz);
    animGroup.add(rCap);
  }
  rackTubeGeo.dispose(); rackCapGeo.dispose();

  // 6. Optional Gooseneck Architect Lamp (Left-Rear -X, Strictly Outside Lid Hinge Sweep)
  if (hasArchitectLamp) {
    const lampBaseX = -(L.deskW * 0.5 + 0.052 * S);
    const lampBaseY = L.crownBotY + L.crownH * 0.65;
    const lampBaseZ = L.lidHingeZ - 0.018 * S;

    makeStrutBetween('lamp_mount_arm', [-(L.crownW * 0.5 - 0.016 * S), lampBaseY, lampBaseZ], [lampBaseX, lampBaseY, lampBaseZ], 0.015 * S, matIron, { parent: animGroup });
    const lampBaseBoss = makeMesh('lamp_base_boss', makeLatheProfile([[0, -0.022 * S], [0.028 * S, -0.022 * S], [0.024 * S, 0.024 * S], [0, 0.026 * S]], 12), matBrass);
    lampBaseBoss.position.set(lampBaseX, lampBaseY, lampBaseZ);
    animGroup.add(lampBaseBoss);

    const neckPts = [
      [lampBaseX, lampBaseY + 0.016 * S, lampBaseZ],
      [lampBaseX - 0.02 * S, lampBaseY + 0.24 * S, lampBaseZ - 0.02 * S],
      [lampBaseX + 0.02 * S, lampBaseY + 0.44 * S, lampBaseZ + 0.06 * S],
      [lampBaseX + 0.16 * S, lampBaseY + 0.48 * S, lampBaseZ + 0.18 * S]
    ];
    const neckGeo = makeTaperedTube(neckPts, [0.013 * S, 0.011 * S, 0.010 * S, 0.010 * S], 16, 10);
    const lampNeck = markNamedPart(makeMesh('architect_lamp_neck', neckGeo, matBrass));
    animGroup.add(lampNeck);
    neckGeo.dispose();

    const shadeGroup = makeGroup('architect_lamp_head');
    shadeGroup.position.set(lampBaseX + 0.17 * S, lampBaseY + 0.47 * S, lampBaseZ + 0.19 * S);
    shadeGroup.rotation.set(0.32, 0.28, -0.22);
    animGroup.add(shadeGroup);

    const shadeGeo = makeLatheProfile(
      [[0, 0.045 * S], [0.022 * S, 0.042 * S], [0.056 * S, 0.012 * S], [0.088 * S, -0.048 * S], [0.078 * S, -0.050 * S], [0.046 * S, 0.006 * S], [0, 0.028 * S]],
      18
    );
    const shadeMesh = markNamedPart(makeMesh('architect_lamp_shade', shadeGeo, matIron));
    shadeGroup.add(shadeMesh);
    shadeGeo.dispose();

    const rBulb = 0.026 * S;
    const bulbMesh = makeMesh('architect_lamp_bulb', new THREE.SphereGeometry(rBulb, 12, 10), matGlow, false);
    bulbMesh.position.set(0, -0.018 * S, 0);
    shadeGroup.add(bulbMesh);
  }

  // 7. Hinged Lectern Lid & Unrolled Blueprint Scroll Assembly
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.05, 0, 0] });

  // Rear brass hinge barrels
  const hingeBarrelGeo = makeLatheProfile([[0, -0.036 * S], [0.013 * S, -0.036 * S], [0.013 * S, 0.036 * S], [0, 0.036 * S]], 10);
  for (const sx of [-1, 1]) {
    const hb = makeMesh(`lid_hinge_barrel_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matBrass);
    hb.rotation.z = Math.PI * 0.5;
    hb.position.set(sx * (L.crownW * 0.34), 0, 0);
    lidOffset.add(hb);
  }
  hingeBarrelGeo.dispose();

  // Flat sealing lid frame
  const lidFrameGeo = makeRoundedBox(L.crownW + 0.024 * S, L.lidFrameH, L.crownD + 0.024 * S, 0.010 * S, 2, L.smooth);
  const lidFrame = markNamedPart(makeMesh('lectern_lid_frame', lidFrameGeo, matWood));
  lidFrame.position.set(0, L.lidFrameH * 0.5, L.crownD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  // Sculpted side wedge cheeks bridging lidFrame to tilted lectern desk
  const rearRise = L.deskD * Math.sin(L.deskTiltRad);
  const cheekGeo = makeBeveledExtrude(
    [[-L.crownD * 0.42, 0], [L.crownD * 0.42, 0], [L.crownD * 0.42, 0.016 * S], [-L.crownD * 0.42, rearRise + 0.016 * S]],
    0.032 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`lectern_cradle_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood);
    cheek.position.set(sx * (L.crownW * 0.38), L.lidFrameH - 0.004 * S, L.crownD * 0.5);
    lidOffset.add(cheek);
  }
  cheekGeo.dispose();

  // Tilted Lectern Desk Group
  const deskSlopeGroup = makeGroup('lectern_desk_slope');
  deskSlopeGroup.position.set(0, L.deskCenterY, L.crownD * 0.5);
  deskSlopeGroup.rotation.x = L.deskTiltRad;
  lidOffset.add(deskSlopeGroup);

  const deskGeo = makeRoundedBox(L.deskW, L.deskH, L.deskD, 0.012 * S, 2, L.smooth);
  const deskMesh = markNamedPart(makeMesh('lectern_desk_board', deskGeo, matWood));
  deskSlopeGroup.add(deskMesh);
  deskGeo.dispose();

  // Raised front scroll catch lip & side brass guard rails
  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.008 * S, 0.034 * S, 0.026 * S, 0.007 * S, 2, L.smooth));
  const lipMesh = markNamedPart(makeMesh('lectern_front_lip', lipGeo, matBrass));
  lipMesh.position.set(0, L.deskH * 0.5 + 0.011 * S, L.deskD * 0.5 - 0.014 * S);
  deskSlopeGroup.add(lipMesh);
  lipGeo.dispose();

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, L.deskD - 0.03 * S, 0.006 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`lectern_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matBrass);
    rail.position.set(sx * (L.deskW * 0.5 - 0.012 * S), L.deskH * 0.5 + 0.006 * S, -0.008 * S);
    deskSlopeGroup.add(rail);
  }
  sideRailGeo.dispose();

  // Unrolled Blueprint Parchment Sheet + High-Res Blueprint Decal
  const sheetGeo = makeRoundedBox(L.sheetW, L.sheetH, L.sheetD, 0.003 * S, 1, 2.4);
  const sheetMesh = markNamedPart(makeMesh('blueprint_scroll_sheet', sheetGeo, matPaper));
  sheetMesh.position.set(0, L.deskH * 0.5 + L.sheetH * 0.5 + 0.002 * S, -0.006 * S);
  deskSlopeGroup.add(sheetMesh);
  sheetGeo.dispose();

  mountSurfaceDecal('blueprint_diagram_decal', sheetMesh, matBlueprintDecal, [L.sheetW * 0.94, L.sheetD * 0.90], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: deskSlopeGroup
  });

  // Top & Bottom Rolled Blueprint Scroll Cylinders with Turned Brass Finials & Retaining Clasps
  const scrollHalfLen = L.sheetW * 0.51;
  const scrollBodyGeo = makeLatheProfile(
    [[0, -scrollHalfLen], [L.rScroll, -scrollHalfLen], [L.rScroll, scrollHalfLen], [0, scrollHalfLen]],
    16
  );
  const rFinial = L.rScroll * 1.18;
  const finialGeo = makeLatheProfile(
    [[0, 0], [L.rScroll * 0.85, 0], [rFinial, 0.014 * S], [rFinial * 0.72, 0.032 * S], [rFinial * 0.95, 0.046 * S], [0, 0.056 * S]],
    14
  );
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.044 * S, 0.005 * S, 1, 2.6));

  for (const [tag, sz] of [['top', -1], ['bot', 1]]) {
    const zRoll = -0.006 * S + sz * (L.sheetD * 0.5 + L.rScroll * 0.42);
    const yRoll = L.deskH * 0.5 + L.rScroll + 0.002 * S;
    const roll = markNamedPart(makeMesh(`blueprint_scroll_roll_${tag}`, scrollBodyGeo, matPaper));
    roll.rotation.z = Math.PI * 0.5;
    roll.position.set(0, yRoll, zRoll);
    deskSlopeGroup.add(roll);

    for (const sx of [-1, 1]) {
      const fin = makeMesh(`scroll_finial_${tag}_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      fin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      fin.position.set(sx * scrollHalfLen, yRoll, zRoll);
      deskSlopeGroup.add(fin);

      const clasp = makeMesh(`scroll_clasp_${tag}_${sx > 0 ? 'l' : 'r'}`, claspGeo, matIron);
      clasp.position.set(sx * (L.sheetW * 0.34), L.deskH * 0.5 + 0.012 * S, zRoll - sz * 0.016 * S);
      deskSlopeGroup.add(clasp);
    }
  }
  scrollBodyGeo.dispose(); finialGeo.dispose(); claspGeo.dispose();

  // Brass cylindrical paperweight resting on top-right corner of the blueprint
  const weightGeo = makeLatheProfile(
    [[0, 0], [0.024 * S, 0], [0.024 * S, 0.014 * S], [0.012 * S, 0.022 * S], [0.014 * S, 0.032 * S], [0, 0.036 * S]],
    14
  );
  const weightMesh = makeMesh('blueprint_brass_weight', weightGeo, matBrass);
  weightMesh.position.set(L.sheetW * 0.36, L.deskH * 0.5 + L.sheetH + 0.001 * S, -L.sheetD * 0.30);
  deskSlopeGroup.add(weightMesh);
  weightGeo.dispose();

  // 8. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, trayFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome', 'vfx_status']
  });
  addSocket('top_stack', deskSlopeGroup, [0, L.deskH * 0.5 + L.sheetH + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('slot_1', drawerOffset, [0, 0.005 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_pedestal_body',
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