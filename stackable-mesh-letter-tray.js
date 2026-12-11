// Asset: stackable_mesh_letter_tray | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Multi-tier powder-coated steel mesh letter tray with staggered prismatic_slide trays, tubular side sled frames, index label holders, and optional A4 document stacks.

export const meta = {
  id: 'stackable_mesh_letter_tray',
  name: 'Stackable Mesh Letter Tray',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['desk_organizer', 'sliding_tray', 'stackable_storage', 'customizable_colorway'],
  sceneTags: ['office', 'desk', 'organizer', 'letter_tray', 'mesh', 'documents', 'stationery', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top tray deck for stacking additional letter trays, pen cups, or small desk accessories',
    slot_1: 'Bottom fixed tray interior bed for folders, A4 documents, or small desk pickups',
    slot_2: 'Upper sliding tray interior bed moving with the pull-out mesh tray'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_graphite',
      options: ['matte_graphite', 'arctic_silver', 'sage_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasPaperFiles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.30,
      min: 0.0,
      max: 1.0,
      step: 0.15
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
      min: 0.80,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: '3-Tier Graphite Organizer',
      values: { colorway: 'matte_graphite', accentColor: '', tierCount: 3, hasPaperFiles: true, openAmount: 0.30, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Tier Empty Tray',
      values: { colorway: 'arctic_silver', accentColor: '', tierCount: 2, hasPaperFiles: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: '4-Tier Studio Cascading Rack',
      values: { colorway: 'sage_studio', accentColor: '', tierCount: 4, hasPaperFiles: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Illuminated Desk Tray',
      values: { colorway: 'matte_graphite', accentColor: '#00E5FF', tierCount: 3, hasPaperFiles: true, openAmount: 0.60, nightMode: true, scale: 1.10 }
    },
    alt_silhouette: {
      label: 'Tall Empty 4-Tier Silver Rack',
      values: { colorway: 'arctic_silver', accentColor: '#FF9E2C', tierCount: 4, hasPaperFiles: false, openAmount: 0.15, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'mesh_pen_cup_caddy',
    'desktop_monitor_riser',
    'articulated_task_lamp',
    'magazine_file_holder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_graphite', 'arctic_silver', 'sage_studio'], 'matte_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierCount = clampInt(options.tierCount, 2, 4, 3);
  const hasPaperFiles = options.hasPaperFiles !== undefined ? Boolean(options.hasPaperFiles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.30);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.40, 1.0);

  setAppliedOptions({ colorway, accentColor, tierCount, hasPaperFiles, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    matte_graphite: {
      mesh: '#363D47', rail: '#B4C0CC', foot: '#22262C', clip: '#D4A24C',
      paper: '#F6F1E6', folderA: '#C94B3B', folderB: '#2F6FD6', folderC: '#E2A03B', glow: '#00E5FF'
    },
    arctic_silver: {
      mesh: '#C5CFD9', rail: '#454E5B', foot: '#2B3038', clip: '#B8C4D0',
      paper: '#F8F5EE', folderA: '#2A8C82', folderB: '#3662B8', folderC: '#D97B38', glow: '#FF9E2C'
    },
    sage_studio: {
      mesh: '#698272', rail: '#CFA863', foot: '#2B2926', clip: '#D8B168',
      paper: '#F7F0E2', folderA: '#C65B45', folderB: '#3A5878', folderC: '#D69F42', glow: '#FFB84D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_graphite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const trayW = 0.36 * S;
  const trayD = 0.275 * S;
  const trayWallH = 0.052 * S;
  const trayFrontLipH = 0.022 * S;
  const trayFloorH = 0.010 * S;
  const wallThick = 0.010 * S;
  const footH = 0.016 * S;
  const baseY = footH + 0.014 * S;
  const tierPitch = 0.088 * S;
  const frameX = trayW * 0.5 + 0.016 * S;
  const frameFrontZ = trayD * 0.5 - 0.026 * S;
  const frameRearZ = -trayD * 0.5 + 0.016 * S;
  const topFrameY = baseY + (tierCount - 1) * tierPitch + trayWallH + 0.024 * S;
  const slideStroke = 0.145 * S;
  const rTube = 0.0085 * S;
  const rFootBot = 0.016 * S;
  const rFootTop = 0.012 * S;
  const rBolt = 0.0065 * S;

  const L = strictLayout({
    S, tierCount, hasPaperFiles, trayW, trayD, trayWallH, trayFrontLipH, trayFloorH,
    wallThick, footH, baseY, tierPitch, frameX, frameFrontZ, frameRearZ, topFrameY,
    slideStroke, rTube, rFootBot, rFootTop, rBolt
  });

  const smooth = roleProfile ? roleProfile.smoothness : 2.55;
  const matMesh = makeMat('mat_tray_mesh', 'primary_surface', {
    color: pal.mesh, roughness: 0.46, metalness: 0.42, hdrMetalness: 0.72,
    microTexture: true, microKind: 'carbon_weave', normalScale: 0.65, weathering: 'subtle'
  });
  const matRail = makeMat('mat_tray_rail', 'metal_hardware', {
    color: pal.rail, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, weathering: 'none'
  });
  const matFoot = makeMat('mat_tray_foot', 'secondary_trim', {
    color: pal.foot, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matClip = makeMat('mat_tray_clip', 'metal_hardware', {
    color: pal.clip, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPaper = makeMat('mat_tray_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.84, metalness: 0.0
  });
  const matFolderA = makeMat('mat_folder_a', 'cloth_accent', {
    color: pal.folderA, roughness: 0.72, metalness: 0.02
  });
  const matFolderB = makeMat('mat_folder_b', 'cloth_accent', {
    color: pal.folderB, roughness: 0.72, metalness: 0.02
  });
  const matFolderC = makeMat('mat_folder_c', 'cloth_accent', {
    color: pal.folderC, roughness: 0.72, metalness: 0.02
  });
  const matGlow = makeMat('mat_tray_status_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_graphite;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tray_mesh) matByName.mat_tray_mesh.color.set(p.mesh);
    if (matByName.mat_tray_rail) matByName.mat_tray_rail.color.set(p.rail);
    if (matByName.mat_tray_foot) matByName.mat_tray_foot.color.set(p.foot);
    if (matByName.mat_tray_clip) matByName.mat_tray_clip.color.set(p.clip);
    if (matByName.mat_tray_paper) matByName.mat_tray_paper.color.set(p.paper);
    if (matByName.mat_folder_a) matByName.mat_folder_a.color.set(p.folderA);
    if (matByName.mat_folder_b) matByName.mat_folder_b.color.set(p.folderB);
    if (matByName.mat_folder_c) matByName.mat_folder_c.color.set(p.folderC);
    if (matByName.mat_tray_status_led) {
      matByName.mat_tray_status_led.color.set(gHex);
      setDayEmissive(matByName.mat_tray_status_led, gHex, 0.18);
      setNightEmissive(matByName.mat_tray_status_led, gHex, 1.45);
    }
  });

  // 1. Four non-slip rubber feet + tubular side sled frames
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFootBot, 0], [L.rFootBot, L.footH * 0.48], [L.rFootTop, L.footH], [0, L.footH]
  ], 10);
  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.008 * S], [L.rBolt * 0.72, 0.011 * S], [0, 0.011 * S]
  ], 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const fx = sx * L.frameX;

    for (const sz of [-1, 1]) {
      const fz = sz > 0 ? L.frameFrontZ : L.frameRearZ;
      const foot = makeMesh(`tray_foot_${sideTag}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFoot);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
    }

    const sledPts = [
      [fx, L.footH + 0.006 * S, L.frameFrontZ + 0.010 * S],
      [fx, L.footH + 0.006 * S, L.frameRearZ - 0.008 * S],
      [fx, L.topFrameY, L.frameRearZ - 0.008 * S],
      [fx, L.topFrameY + 0.018 * S, L.frameRearZ + 0.036 * S],
      [fx, L.topFrameY + 0.018 * S, L.frameFrontZ - 0.036 * S],
      [fx, L.topFrameY, L.frameFrontZ + 0.004 * S],
      [fx, L.footH + 0.006 * S, L.frameFrontZ + 0.004 * S]
    ];
    const sledGeo = makeTaperedTube(sledPts, L.rTube, 28, 8, { profile: 'round', closed: true });
    const sledMesh = markNamedPart(makeMesh(`tray_side_frame_${sideTag}`, sledGeo, matRail));
    animGroup.add(sledMesh);
    sledGeo.dispose();
  }
  footGeo.dispose();

  // 2. Rear structural tie-bars, X-brace struts & recessed industrial backplate (BACK 3/4 polish)
  const rearZ = L.frameRearZ - 0.008 * S;
  const lowBarY = L.baseY + 0.014 * S;
  const highBarY = L.topFrameY - 0.016 * S;
  makeStrutBetween('tray_rear_tie_low', [-L.frameX, lowBarY, rearZ], [L.frameX, lowBarY, rearZ], L.rTube * 0.85, matRail, { parent: animGroup, embed: 0.010 * S });
  makeStrutBetween('tray_rear_tie_high', [-L.frameX, highBarY, rearZ], [L.frameX, highBarY, rearZ], L.rTube * 0.85, matRail, { parent: animGroup, embed: 0.010 * S });
  makeStrutBetween('tray_rear_xbrace_a', [-L.frameX + 0.012 * S, lowBarY, rearZ], [L.frameX - 0.012 * S, highBarY, rearZ], L.rTube * 0.58, matMesh, { parent: animGroup, embed: 0.008 * S });
  makeStrutBetween('tray_rear_xbrace_b', [L.frameX - 0.012 * S, lowBarY, rearZ], [-L.frameX + 0.012 * S, highBarY, rearZ], L.rTube * 0.58, matMesh, { parent: animGroup, embed: 0.008 * S });

  const rearPlateW = 0.115 * S;
  const rearPlateH = 0.036 * S;
  const rearPlateD = 0.012 * S;
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(rearPlateW, rearPlateH, rearPlateD, 0.008 * S, 0.004 * S, 0.003 * S, { upAxis: '-z' }));
  const rearPlate = markNamedPart(makeMesh('tray_rear_spec_plate', rearPlateGeo, matRail));
  rearPlate.position.set(0, (lowBarY + highBarY) * 0.5, rearZ - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22272F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MESH-SYS // A4', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#9BA7B4';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('STACKABLE SERIES', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('tray_rear_spec_decal', rearPlate, matRearSpecDecal, [rearPlateW * 0.84, rearPlateH * 0.74], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Compact desk status LED bezel on front-right lower upright (<= 2% surface area)
  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.028 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const ledBezel = makeMesh('tray_status_led_bezel', ledBezelGeo, matFoot);
  ledBezel.position.set(-L.frameX, L.baseY + 0.018 * S, L.frameFrontZ + 0.010 * S);
  const ledLensGeo = makeRoundedBox(0.010 * S, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const ledLens = markNamedPart(makeMesh('tray_status_led_lens', ledLensGeo, matGlow, false));
  ledLens.position.set(-L.frameX, L.baseY + 0.018 * S, L.frameFrontZ + 0.017 * S);
  animGroup.add(ledBezel, ledLens);
  ledBezelGeo.dispose();
  ledLensGeo.dispose();

  // 3. Shared procedural tray geometry builders
  const halfD = L.trayD * 0.5;
  const sideWallPts = [
    [-halfD, 0],
    [halfD, 0],
    [halfD, L.trayFrontLipH],
    [halfD * 0.44, L.trayWallH],
    [-halfD, L.trayWallH]
  ];
  const sideWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideWallPts, L.wallThick, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const trayDeckGeo = makeRoundedBox(L.trayW - L.wallThick * 1.2, L.trayFloorH, L.trayD - L.wallThick * 1.2, 0.004 * S, 2, smooth);
  const rearWallGeo = makeRoundedBox(L.trayW - L.wallThick * 2.1, L.trayWallH - 0.003 * S, L.wallThick, 0.003 * S, 1, smooth);
  const frontTabW = L.trayW * 0.22;
  const frontTabGeo = makeRoundedBox(frontTabW, L.trayFrontLipH, L.wallThick, 0.003 * S, 1, smooth);
  const guideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, L.trayD - 0.018 * S, 0.003 * S, 1, 2.8));

  const rimHalfW = L.trayW * 0.5 - L.wallThick * 0.5;
  const rimPts = [
    [-rimHalfW, L.trayFrontLipH, halfD - 0.004 * S],
    [-rimHalfW, L.trayWallH, halfD * 0.44],
    [-rimHalfW, L.trayWallH, -halfD + 0.004 * S],
    [rimHalfW, L.trayWallH, -halfD + 0.004 * S],
    [rimHalfW, L.trayWallH, halfD * 0.44],
    [rimHalfW, L.trayFrontLipH, halfD - 0.004 * S]
  ];
  const rimGeo = makeTaperedTube(rimPts, 0.0052 * S, 24, 6, { profile: 'round', capEnds: true });

  const matMeshPattern = makeCanvasDecal('mat_mesh_perforation', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(20, 24, 30, 0.42)';
    ctx2d.lineWidth = 3;
    const step = 18;
    for (let x = -h; x < w + h; x += step) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x + h, h); ctx2d.stroke();
      ctx2d.beginPath(); ctx2d.moveTo(x + h, 0); ctx2d.lineTo(x, h); ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.35, transparent: true });

  const matMemoDecal = makeCanvasDecal('mat_memo_sheet_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(22, 22, w - 44, 28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PROJECT BRIEF // Q4', 32, 36, w - 64);
    ctx2d.fillStyle = '#B8C0CA';
    for (let li = 0; li < 6; li++) {
      const ly = 72 + li * 22;
      ctx2d.fillRect(24, ly, li === 5 ? w * 0.52 : w - 48, 7);
    }
    ctx2d.fillStyle = '#E2A03B';
    ctx2d.fillRect(28, 212, 26, 26);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(66, 198, 26, 40);
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.fillRect(104, 184, 26, 54);
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.0, transparent: false });

  const tierLabels = ['ARCHIVE', 'INBOX', 'PRIORITY', 'REVIEW'];
  const folderMats = [matFolderB, matFolderA, matFolderC, matFolderB];
  const slideFracs = [0.0, 0.55, 1.0, 0.40];
  const labelW = 0.088 * S;
  const labelH = 0.019 * S;
  const labelD = 0.008 * S;
  const labelPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(labelW, labelH, labelD, 0.0025 * S, 1, 2.8));

  let topTrayHost = animGroup;
  let slot2Host = animGroup;

  // 4. Build stacked mesh tray tiers (Tier 0 fixed, Tiers 1..N-1 prismatic_slide)
  for (let i = 0; i < L.tierCount; i++) {
    const ty = L.baseY + i * L.tierPitch;

    // Guide rails + hex bolts on left & right uprights
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const rail = makeMesh(`tray_guide_rail_${i}_${sideTag}`, guideRailGeo, matRail);
      rail.position.set(sx * (L.frameX - 0.011 * S), ty + 0.005 * S, 0);
      animGroup.add(rail);

      for (const sz of [-1, 1]) {
        const bolt = makeMesh(`tray_rail_bolt_${i}_${sideTag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matClip);
        bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        bolt.position.set(sx * (L.frameX + 0.004 * S), ty + 0.005 * S, sz > 0 ? L.frameFrontZ : L.frameRearZ);
        animGroup.add(bolt);
      }
    }

    let trayHost = animGroup;
    let localBaseY = ty;

    if (i > 0) {
      const slideRatio = openAmount * (slideFracs[i] || 0.7);
      const slidePivot = markNamedPart(mountPivotAtLocal(`tray_slide_${i}_pivot`, animGroup, [0, ty, 0], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.slideStroke] },
        defaultOpenRatio: slideRatio
      }));
      trayHost = makeOffsetGroup(slidePivot, `tray_slide_${i}_offset`, { pos: [0, 0, slideRatio * L.slideStroke] });
      localBaseY = 0;
      if (i === 1) slot2Host = trayHost;
    }
    if (i === L.tierCount - 1) topTrayHost = trayHost;

    // Mesh tray floor deck + perforated mesh decal
    const deckMesh = markNamedPart(makeMesh(`tray_tier_${i}_deck`, trayDeckGeo, matMesh));
    deckMesh.position.set(0, localBaseY + L.trayFloorH * 0.5, 0);
    trayHost.add(deckMesh);

    mountSurfaceDecal(`tray_tier_${i}_mesh_grid`, deckMesh, matMeshPattern, [L.trayW * 0.88, L.trayD * 0.86], {
      face: '+y', surfaceOffset: 0.0045 * S, parent: trayHost
    });

    // Side walls (left & right), rear wall, front corner tabs, tubular rolled rim
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const sw = makeMesh(`tray_tier_${i}_wall_${sideTag}`, sideWallGeo, matMesh);
      sw.position.set(sx * (L.trayW * 0.5 - L.wallThick * 0.5), localBaseY, 0);
      trayHost.add(sw);

      const fTab = makeMesh(`tray_tier_${i}_front_tab_${sideTag}`, frontTabGeo, matMesh);
      fTab.position.set(sx * (L.trayW * 0.5 - frontTabW * 0.5 - L.wallThick * 0.4), localBaseY + L.trayFrontLipH * 0.5, halfD - L.wallThick * 0.5);
      trayHost.add(fTab);
    }

    const rearWall = makeMesh(`tray_tier_${i}_rear_wall`, rearWallGeo, matMesh);
    rearWall.position.set(0, localBaseY + (L.trayWallH - 0.003 * S) * 0.5 + 0.0015 * S, -halfD + L.wallThick * 0.5);
    const rimMesh = makeMesh(`tray_tier_${i}_rim`, rimGeo, matRail);
    rimMesh.position.set(0, localBaseY, 0);
    trayHost.add(rearWall, rimMesh);

    // Front label holder plate + crisp index tag decal
    const labelPlate = makeMesh(`tray_tier_${i}_label_holder`, labelPlateGeo, matClip);
    labelPlate.position.set(L.trayW * 0.5 - frontTabW * 0.55, localBaseY + L.trayFrontLipH * 0.52, halfD + labelD * 0.5 + 0.001 * S);
    trayHost.add(labelPlate);

    const tagText = tierLabels[i % tierLabels.length];
    const matLabelDecal = makeCanvasDecal(`mat_tray_label_${i}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F4EC';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#363D47';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#22272F';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(tagText, w * 0.5, h * 0.52, w - 24);
    }, { width: 192, height: 48, roughness: 0.62, metalness: 0.0 });
    mountSurfaceDecal(`tray_tier_${i}_label_tag`, labelPlate, matLabelDecal, [labelW * 0.86, labelH * 0.76], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: trayHost
    });

    // Optional A4 paper stacks, tabbed folders & binder clip
    if (L.hasPaperFiles) {
      const paperW = L.trayW - 0.052 * S;
      const paperD = L.trayD - 0.044 * S;
      const folderH = 0.008 * S;
      const stackH = (0.011 + (i % 2) * 0.004) * S;
      const twistY = (rand() - 0.5) * 0.055;

      const folderMesh = makeMesh(`tray_tier_${i}_folder`, makeRoundedBox(paperW + 0.008 * S, folderH, paperD + 0.006 * S, 0.002 * S, 1, 2.6), folderMats[i % folderMats.length]);
      folderMesh.position.set(0, localBaseY + L.trayFloorH + folderH * 0.5 + 0.001 * S, -0.004 * S);
      folderMesh.rotation.y = twistY * 0.5;
      trayHost.add(folderMesh);

      const tabX = (-0.28 + (i % 3) * 0.28) * paperW;
      const folderTab = makeMesh(`tray_tier_${i}_folder_tab`, makeRoundedBox(0.068 * S, folderH * 0.9, 0.018 * S, 0.002 * S, 1, 2.4), folderMats[i % folderMats.length]);
      folderTab.position.set(tabX, localBaseY + L.trayFloorH + folderH * 0.5 + 0.001 * S, paperD * 0.5 + 0.005 * S);
      trayHost.add(folderTab);

      const paperStack = makeMesh(`tray_tier_${i}_paper_stack`, makeRoundedBox(paperW, stackH, paperD, 0.002 * S, 1, 2.6), matPaper);
      paperStack.position.set((rand() - 0.5) * 0.008 * S, localBaseY + L.trayFloorH + folderH + stackH * 0.5 + 0.002 * S, -0.002 * S);
      paperStack.rotation.y = twistY;
      trayHost.add(paperStack);

      if (i === L.tierCount - 1) {
        mountSurfaceDecal('tray_top_memo_decal', paperStack, matMemoDecal, [paperW * 0.88, paperD * 0.86], {
          face: '+y', surfaceOffset: 0.0045 * S, parent: trayHost
        });
        const clipBody = makeMesh('tray_top_binder_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.6)), matClip);
        clipBody.position.set(-paperW * 0.34, localBaseY + L.trayFloorH + folderH + stackH + 0.006 * S, paperD * 0.44);
        clipBody.rotation.y = twistY;
        trayHost.add(clipBody);
      }
    }
  }

  boltGeo.dispose();
  sideWallGeo.dispose();
  trayDeckGeo.dispose();
  rearWallGeo.dispose();
  frontTabGeo.dispose();
  guideRailGeo.dispose();
  rimGeo.dispose();
  labelPlateGeo.dispose();

  // 5. Sockets & Analytical Physics Collider
  addSocket('top_stack', topTrayHost, [0, L.trayFloorH + 0.026 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.baseY + L.trayFloorH + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', slot2Host, [0, L.trayFloorH + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_letter_tray_body',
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