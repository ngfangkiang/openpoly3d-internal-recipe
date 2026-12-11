// Asset: wooden_clipboard | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi tabletop wooden clipboard with articulated spring clip, layered checklist sheets,
// rear wooden easel stand, maker plaque, and optional brass pen loop, pencil, and clip-on lamp.

export const meta = {
  id: 'wooden_clipboard',
  name: 'Wooden Clipboard',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'inspectable_clue', 'customizable_colorway'],
  sceneTags: ['clipboard', 'wood', 'detective', 'office', 'notes', 'prop', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip/pickup anchor for hand-held or tabletop placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'walnut_brass', 'birch_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasAccessoryKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    clipOpen: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Oak Field Clipboard',
      values: { colorway: 'warm_oak', accentColor: '', boardWidth: 0.30, hasAccessoryKit: true, clipOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Birch Board',
      values: { colorway: 'birch_steel', accentColor: '', boardWidth: 0.24, hasAccessoryKit: false, clipOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Walnut Case Board',
      values: { colorway: 'walnut_brass', accentColor: '', boardWidth: 0.38, hasAccessoryKit: true, clipOpen: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Inspection Board',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', boardWidth: 0.32, hasAccessoryKit: true, clipOpen: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Clip Steel Board',
      values: { colorway: 'birch_steel', accentColor: '#00E5FF', boardWidth: 0.34, hasAccessoryKit: false, clipOpen: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_magnifying_glass',
    'detective_evidence_tray',
    'vintage_fountain_pen',
    'wax_sealed_dossier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'walnut_brass', 'birch_steel'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.24, 0.38, 0.30);
  const hasAccessoryKit = options.hasAccessoryKit !== undefined ? Boolean(options.hasAccessoryKit) : true;
  const clipOpen = clamp(options.clipOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasAccessoryKit, clipOpen, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    warm_oak:     { wood: '#9C6B3F', woodDark: '#6E4726', metal: '#D4A24C', paper: '#FFF6E5', pencil: '#D9822B', rubber: '#3A414A', lamp: '#FF9E2C' },
    walnut_brass: { wood: '#6E4726', woodDark: '#4A2F19', metal: '#E0AE4F', paper: '#F7ECD8', pencil: '#C93B4B', rubber: '#2E333B', lamp: '#FF9E2C' },
    birch_steel:  { wood: '#C9A477', woodDark: '#8E6B47', metal: '#B8C4D0', paper: '#FBF9F4', pencil: '#2F6FD6', rubber: '#3A414A', lamp: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 0.42 * S;
  const boardD = 0.022 * S;
  const boardTilt = 0.20;
  const boardBaseY = (boardD * 0.5) * Math.sin(boardTilt);
  const sheetW = boardW - 0.044 * S;
  const sheetH = boardH - 0.078 * S;
  const sheetThick = 0.004 * S;
  const clipW = Math.min(boardW * 0.46, 0.14 * S);
  const clipY = boardH - 0.044 * S;
  const clipZ = boardD * 0.5 + 0.016 * S;
  const anchorLocalY = boardH * 0.56;
  const anchorWorldY = boardBaseY + anchorLocalY * Math.cos(boardTilt) - (boardD * 0.5) * Math.sin(boardTilt);
  const anchorWorldZ = -anchorLocalY * Math.sin(boardTilt) - (boardD * 0.5) * Math.cos(boardTilt);
  const footZ = anchorWorldZ - 0.125 * S;
  const rRivet = 0.0075 * S;
  const rPencil = 0.0072 * S;
  const rLoop = 0.0115 * S;

  const L = strictLayout({
    S, boardW, boardH, boardD, boardTilt, boardBaseY,
    sheetW, sheetH, sheetThick, clipW, clipY, clipZ,
    anchorLocalY, anchorWorldY, anchorWorldZ, footZ,
    rRivet, rPencil, rLoop,
    hasAccessoryKit: hasAccessoryKit ? 1 : 0,
    roughWood: roleProfile ? 0.74 : 0.74
  });

  const matWood = makeMat('mat_clipboard_wood', 'wood_natural', {
    color: pal.wood, roughness: L.roughWood, metalness: 0.03
  });
  const matWoodDark = makeMat('mat_clipboard_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matMetal = makeMat('mat_clipboard_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_clipboard_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0
  });
  const matRubber = makeMat('mat_clipboard_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPencil = makeMat('mat_clipboard_pencil', 'primary_surface', {
    color: pal.pencil, roughness: 0.42, metalness: 0.04
  });
  const matEraser = makeMat('mat_clipboard_eraser', 'organic_skin', {
    color: '#F29CA3', roughness: 0.78, metalness: 0.0
  });
  const matLampLens = makeMat('mat_clipboard_lamp_lens', 'emissive_core', {
    color: lampHex, roughness: 0.12, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.15,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matChecklistDecal = makeCanvasDecal('mat_clipboard_checklist_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF9EE';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#2F3A48';
    ctx2d.fillRect(28, 34, w - 56, 54);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIELD INSPECTION LOG', w * 0.5, 62, w - 84);

    ctx2d.strokeStyle = '#C9B89A';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    const rows = [
      { y: 132, done: true,  label: '01. PERIMETER CHECK' },
      { y: 186, done: true,  label: '02. SEAL INTEGRITY' },
      { y: 240, done: true,  label: '03. EVIDENCE TAGS' },
      { y: 294, done: false, label: '04. WITNESS BRIEF' },
      { y: 348, done: false, label: '05. ARCHIVE SIGN-OFF' }
    ];

    ctx2d.textAlign = 'left';
    for (const row of rows) {
      ctx2d.strokeStyle = '#525964';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(44, row.y - 14, 28, 28);

      if (row.done) {
        ctx2d.strokeStyle = '#3B8C5A';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(48, row.y);
        ctx2d.lineTo(57, row.y + 10);
        ctx2d.lineTo(74, row.y - 12);
        ctx2d.stroke();
      }

      ctx2d.fillStyle = '#3A414A';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText(row.label, 90, row.y + 1, w - 134);

      ctx2d.strokeStyle = '#DFD1B8';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.moveTo(44, row.y + 24);
      ctx2d.lineTo(w - 44, row.y + 24);
      ctx2d.stroke();
    }

    ctx2d.save();
    ctx2d.translate(w - 126, h - 78);
    ctx2d.rotate(-0.18);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(-72, -24, 144, 48);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VERIFIED', 0, 2, 128);
    ctx2d.restore();
  }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0 });

  const matBackPlaqueDecal = makeCanvasDecal('mat_clipboard_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5A4122';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCHIVE NO. 04', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const gHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_clipboard_wood) matByName.mat_clipboard_wood.color.set(p.wood);
    if (matByName.mat_clipboard_wood_dark) matByName.mat_clipboard_wood_dark.color.set(p.woodDark);
    if (matByName.mat_clipboard_metal) matByName.mat_clipboard_metal.color.set(p.metal);
    if (matByName.mat_clipboard_paper) matByName.mat_clipboard_paper.color.set(p.paper);
    if (matByName.mat_clipboard_pencil) matByName.mat_clipboard_pencil.color.set(p.pencil);
    if (matByName.mat_clipboard_rubber) matByName.mat_clipboard_rubber.color.set(p.rubber);
    if (matByName.mat_clipboard_lamp_lens) {
      matByName.mat_clipboard_lamp_lens.color.set(gHex);
      setDayEmissive(matByName.mat_clipboard_lamp_lens, gHex, 0.15);
      setNightEmissive(matByName.mat_clipboard_lamp_lens, gHex, 1.45);
    }
  });

  const boardGroup = makeGroup('clipboard_board_tilt');
  boardGroup.position.set(0, L.boardBaseY, 0);
  boardGroup.rotation.x = -L.boardTilt;
  animGroup.add(boardGroup);

  const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.016 * S, 2, 2.35);
  const boardMesh = markNamedPart(makeMesh('clipboard_wood_board', boardGeo, matWood));
  boardMesh.position.set(0, L.boardH * 0.5, 0);
  boardGroup.add(boardMesh);
  boardGeo.dispose();

  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, L.boardD + 0.008 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [sx, xTag] of [[-1, 'r'], [1, 'l']]) {
    for (const [sy, yTag] of [[-1, 'b'], [1, 't']]) {
      const gx = sx * (L.boardW * 0.5 - 0.015 * S);
      const gy = sy > 0 ? L.boardH - 0.015 * S : 0.015 * S;
      const guard = makeMesh(`clipboard_corner_${xTag}_${yTag}`, guardGeo, matMetal);
      guard.position.set(gx, gy, 0);
      boardGroup.add(guard);

      const cornerPin = makeMesh(`clipboard_corner_pin_${xTag}_${yTag}`, rivetGeo, matMetal);
      cornerPin.scale.set(0.75, 0.75, 0.55);
      cornerPin.position.set(gx - sx * 0.006 * S, gy - sy * 0.006 * S, L.boardD * 0.5 + 0.005 * S);
      boardGroup.add(cornerPin);
    }
  }
  guardGeo.dispose();

  const sheetGeo = makeRoundedBox(L.sheetW, L.sheetH, L.sheetThick, 0.0018 * S, 1, 2.2);
  const sheetBaseY = L.boardH * 0.455;
  const sheetBottom = makeMesh('clipboard_paper_bottom', sheetGeo, matPaper);
  sheetBottom.position.set(0.002 * S, sheetBaseY - 0.002 * S, L.boardD * 0.5 + 0.0025 * S);
  sheetBottom.rotation.z = 0.022;
  boardGroup.add(sheetBottom);

  const sheetMid = makeMesh('clipboard_paper_mid', sheetGeo, matPaper);
  sheetMid.position.set(-0.002 * S, sheetBaseY, L.boardD * 0.5 + 0.0070 * S);
  sheetMid.rotation.z = -0.016;
  boardGroup.add(sheetMid);

  const sheetTop = markNamedPart(makeMesh('clipboard_paper_top', sheetGeo, matPaper));
  sheetTop.position.set(0, sheetBaseY + 0.001 * S, L.boardD * 0.5 + 0.0115 * S);
  boardGroup.add(sheetTop);
  sheetGeo.dispose();

  mountSurfaceDecal('clipboard_checklist_decal', sheetTop, matChecklistDecal, [L.sheetW * 0.90, L.sheetH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: boardGroup
  });

  const clipBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clipW, 0.044 * S, 0.010 * S, 0.004 * S, 1, 2.5));
  const clipBase = markNamedPart(makeMesh('clipboard_clip_base', clipBaseGeo, matMetal));
  clipBase.position.set(0, L.clipY, L.boardD * 0.5 + 0.007 * S);
  boardGroup.add(clipBase);
  clipBaseGeo.dispose();

  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const frontRivet = makeMesh(`clipboard_clip_rivet_${tag}`, rivetGeo, matMetal);
    frontRivet.position.set(sx * L.clipW * 0.34, L.clipY, L.boardD * 0.5 + 0.013 * S);
    boardGroup.add(frontRivet);

    const rearNut = makeMesh(`clipboard_rear_nut_${tag}`, rivetGeo, matMetal);
    rearNut.scale.set(0.9, 0.9, 0.65);
    rearNut.position.set(sx * L.clipW * 0.34, L.clipY, -L.boardD * 0.5 - 0.007 * S);
    boardGroup.add(rearNut);
  }

  const eyeLoopPts = [];
  for (let i = 0; i <= 10; i++) {
    const a = (i / 10) * Math.PI;
    eyeLoopPts.push([Math.cos(a) * 0.022 * S, L.boardH - 0.008 * S + Math.sin(a) * 0.028 * S, 0]);
  }
  const eyeLoopGeo = makeTaperedTube(eyeLoopPts, 0.0045 * S, 10, 6);
  boardGroup.add(markNamedPart(makeMesh('clipboard_hanging_eyelet', eyeLoopGeo, matMetal)));
  eyeLoopGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, L.clipW * 0.72, 10);
  const hingeBarrel = makeMesh('clipboard_clip_hinge_barrel', hingeBarrelGeo, matMetal);
  hingeBarrel.rotation.z = Math.PI * 0.5;
  hingeBarrel.position.set(0, L.clipY + 0.008 * S, L.clipZ + 0.006 * S);
  boardGroup.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const springGeo = new THREE.TorusGeometry(0.0095 * S, 0.0024 * S, 6, 12);
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const sp = makeMesh(`clipboard_clip_spring_${tag}`, springGeo, matRubber);
    sp.rotation.y = Math.PI * 0.5;
    sp.position.set(sx * L.clipW * 0.22, L.clipY + 0.008 * S, L.clipZ + 0.006 * S);
    boardGroup.add(sp);
  }
  springGeo.dispose();

  const clipPivot = markNamedPart(mountPivotAtLocal('clip_lever_pivot', boardGroup, [0, L.clipY + 0.008 * S, L.clipZ + 0.006 * S], {
    role: 'clip_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-36, 0] },
    defaultOpenRatio: clipOpen
  }));
  const clipOffset = makeOffsetGroup(clipPivot, 'clip_open_offset', { rot: [-clipOpen * 0.55, 0, 0] });

  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clipW * 0.88, 0.044 * S, 0.007 * S, 0.003 * S, 1, 2.4));
  const jawMesh = markNamedPart(makeMesh('clipboard_clip_jaw', jawGeo, matMetal));
  jawMesh.position.set(0, -0.020 * S, 0.004 * S);
  clipOffset.add(jawMesh);
  jawGeo.dispose();

  const gripStripGeo = makeRoundedBox(L.clipW * 0.82, 0.012 * S, 0.007 * S, 0.003 * S, 1, 2.4);
  const gripStrip = makeMesh('clipboard_clip_rubber_grip', gripStripGeo, matRubber);
  gripStrip.position.set(0, -0.036 * S, -0.001 * S);
  clipOffset.add(gripStrip);
  gripStripGeo.dispose();

  const thumbTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-L.clipW * 0.30, 0],
      [L.clipW * 0.30, 0],
      [L.clipW * 0.24, 0.036 * S],
      [0, 0.046 * S],
      [-L.clipW * 0.24, 0.036 * S]
    ],
    0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const thumbTab = markNamedPart(makeMesh('clipboard_clip_thumb_tab', thumbTabGeo, matMetal));
  thumbTab.position.set(0, 0.004 * S, 0.008 * S);
  thumbTab.rotation.x = 0.26;
  clipOffset.add(thumbTab);
  thumbTabGeo.dispose();

  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clipW * 0.92, 0.028 * S, 0.007 * S, 0.003 * S, 1, 2.4));
  const rearBar = makeMesh('clipboard_rear_rivet_bar', rearBarGeo, matMetal);
  rearBar.position.set(0, L.clipY, -L.boardD * 0.5 - 0.003 * S);
  boardGroup.add(rearBar);
  rearBarGeo.dispose();

  const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.052 * S, 0.007 * S, 0.003 * S, 1, 2.4));
  const backPlaqueMesh = markNamedPart(makeMesh('clipboard_back_plaque', backPlaqueGeo, matMetal));
  backPlaqueMesh.position.set(0, L.boardH * 0.24, -L.boardD * 0.5 - 0.003 * S);
  boardGroup.add(backPlaqueMesh);
  backPlaqueGeo.dispose();

  mountSurfaceDecal('clipboard_back_plaque_decal', backPlaqueMesh, matBackPlaqueDecal, [0.106 * S, 0.042 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: boardGroup
  });

  const standBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.58, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const standBracket = makeMesh('clipboard_back_stand_bracket', standBracketGeo, matMetal);
  standBracket.position.set(0, L.anchorLocalY, -L.boardD * 0.5 - 0.004 * S);
  boardGroup.add(standBracket);
  standBracketGeo.dispose();

  const easelFootGeo = makeRoundedBox(L.boardW * 0.62, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.4);
  const easelFoot = markNamedPart(makeMesh('clipboard_easel_foot', easelFootGeo, matWoodDark));
  easelFoot.position.set(0, 0.010 * S, L.footZ);
  animGroup.add(easelFoot);
  easelFootGeo.dispose();

  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const legX = sx * L.boardW * 0.23;
    makeStrutBetween(
      `clipboard_easel_leg_${tag}`,
      [legX, L.anchorWorldY, L.anchorWorldZ + 0.006 * S],
      [legX, 0.010 * S, L.footZ],
      [0.009 * S, 0.010 * S],
      matWoodDark,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
  }

  if (hasAccessoryKit) {
    const loopMountY = L.boardH * 0.56;
    const loopTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.4));
    const loopTab = makeMesh('clipboard_pen_loop_tab', loopTabGeo, matMetal);
    loopTab.position.set(L.boardW * 0.5 + 0.002 * S, loopMountY, 0);
    boardGroup.add(loopTab);
    loopTabGeo.dispose();

    const loopRingGeo = new THREE.TorusGeometry(L.rLoop, 0.0032 * S, 8, 14);
    const loopRing = makeMesh('clipboard_pen_loop_ring', loopRingGeo, matMetal);
    loopRing.rotation.x = Math.PI * 0.5;
    loopRing.position.set(L.boardW * 0.5 + 0.018 * S, loopMountY, 0);
    boardGroup.add(loopRing);
    loopRingGeo.dispose();

    const pencilGroup = makeGroup('clipboard_pencil_group');
    pencilGroup.position.set(L.boardW * 0.5 + 0.018 * S, loopMountY - 0.010 * S, 0);
    pencilGroup.rotation.z = -0.035;
    boardGroup.add(pencilGroup);

    const pencilLen = 0.21 * S;
    const pencilBodyGeo = new THREE.CylinderGeometry(L.rPencil, L.rPencil, pencilLen, 6);
    const pencilBody = markNamedPart(makeMesh('clipboard_pencil_body', pencilBodyGeo, matPencil));
    pencilGroup.add(pencilBody);
    pencilBodyGeo.dispose();

    const pencilConeGeo = makeLatheProfile([
      [0, -pencilLen * 0.5 - 0.026 * S],
      [L.rPencil * 0.26, -pencilLen * 0.5 - 0.018 * S],
      [L.rPencil, -pencilLen * 0.5],
      [0, -pencilLen * 0.5]
    ], 8);
    pencilGroup.add(makeMesh('clipboard_pencil_cone', pencilConeGeo, matWood));
    pencilConeGeo.dispose();

    const pencilLeadGeo = makeLatheProfile([
      [0, -pencilLen * 0.5 - 0.032 * S],
      [L.rPencil * 0.30, -pencilLen * 0.5 - 0.017 * S],
      [0, -pencilLen * 0.5 - 0.017 * S]
    ], 8);
    pencilGroup.add(makeMesh('clipboard_pencil_lead', pencilLeadGeo, matRubber));
    pencilLeadGeo.dispose();

    const ferruleGeo = new THREE.CylinderGeometry(L.rPencil * 1.04, L.rPencil * 1.04, 0.018 * S, 10);
    const ferrule = makeMesh('clipboard_pencil_ferrule', ferruleGeo, matMetal);
    ferrule.position.set(0, pencilLen * 0.5 + 0.008 * S, 0);
    pencilGroup.add(ferrule);
    ferruleGeo.dispose();

    const eraserGeo = makeLatheProfile([
      [0, pencilLen * 0.5 + 0.016 * S],
      [L.rPencil * 0.96, pencilLen * 0.5 + 0.016 * S],
      [L.rPencil * 0.92, pencilLen * 0.5 + 0.030 * S],
      [0, pencilLen * 0.5 + 0.032 * S]
    ], 10);
    pencilGroup.add(makeMesh('clipboard_pencil_eraser', eraserGeo, matEraser));
    eraserGeo.dispose();

    const lampX = -L.boardW * 0.5 + 0.032 * S;
    const lampClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, L.boardD + 0.012 * S, 0.005 * S, 1, 2.5));
    const lampClamp = makeMesh('clipboard_lamp_clamp', lampClampGeo, matMetal);
    lampClamp.position.set(lampX, L.boardH - 0.008 * S, 0);
    boardGroup.add(lampClamp);
    lampClampGeo.dispose();

    const neckPts = [
      [lampX, L.boardH + 0.002 * S, 0],
      [lampX + 0.006 * S, L.boardH + 0.038 * S, 0.018 * S],
      [lampX + 0.020 * S, L.boardH + 0.044 * S, 0.056 * S],
      [lampX + 0.028 * S, L.boardH + 0.026 * S, 0.072 * S]
    ];
    const neckGeo = makeTaperedTube(neckPts, [0.0055 * S, 0.0048 * S, 0.0045 * S, 0.0045 * S], 12, 8);
    boardGroup.add(makeMesh('clipboard_lamp_neck', neckGeo, matRubber));
    neckGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.020 * S, 0.030 * S, 0.006 * S, 1, 2.5));
    const lampHood = markNamedPart(makeMesh('clipboard_lamp_hood', hoodGeo, matMetal));
    lampHood.position.set(lampX + 0.032 * S, L.boardH + 0.022 * S, 0.076 * S);
    lampHood.rotation.set(0.45, 0.25, -0.15);
    boardGroup.add(lampHood);
    hoodGeo.dispose();

    const lensGeo = makeRoundedBox(0.036 * S, 0.008 * S, 0.020 * S, 0.003 * S, 1, 2.2);
    const lampLens = makeMesh('clipboard_lamp_lens', lensGeo, matLampLens, false);
    lampLens.position.set(0, -0.008 * S, 0);
    lampHood.add(lampLens);
    lensGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.boardH * 0.48, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_clipboard_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}