// Asset: spiral_ruled_notebook | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Hinged Cover + Twin-Wire Spiral + 512px Ruled Page

export const meta = {
  id: 'spiral_ruled_notebook',
  name: 'Spiral Ruled Notebook',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['pickup_item', 'openable_cover', 'desk_stationery', 'customizable_colorway'],
  sceneTags: ['notebook', 'spiral', 'ruled', 'stationery', 'journal', 'detective', 'desk', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for equipping or placing onto desks and drawers',
    top_stack: 'Outer center of the front cover for stacking small stationery or notes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_navy',
      options: ['classic_navy', 'kraft_studio', 'crimson_journal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pageCount: {
      type: 'number',
      group: 'proportion',
      default: 120,
      min: 60,
      max: 200,
      step: 20
    },
    hasPenAndTabs: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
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
      label: 'Classic Navy Open Pad',
      values: { colorway: 'classic_navy', accentColor: '', pageCount: 120, hasPenAndTabs: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Pocket Kraft',
      values: { colorway: 'kraft_studio', accentColor: '', pageCount: 60, hasPenAndTabs: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Thick Crimson Studio Pad',
      values: { colorway: 'crimson_journal', accentColor: '', pageCount: 200, hasPenAndTabs: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Night Case Notes',
      values: { colorway: 'classic_navy', accentColor: '#00E5FF', pageCount: 140, hasPenAndTabs: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimal Thick Kraft',
      values: { colorway: 'kraft_studio', accentColor: '#FF9E2C', pageCount: 160, hasPenAndTabs: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_magnifying_glass',
    'vintage_fountain_pen',
    'desk_sticky_note_stack',
    'leather_case_folder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_navy', 'kraft_studio', 'crimson_journal'], 'classic_navy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pageCount = clampInt(options.pageCount, 60, 200, 120);
  const hasPenAndTabs = options.hasPenAndTabs !== undefined ? Boolean(options.hasPenAndTabs) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pageCount, hasPenAndTabs, openAmount, nightMode, scale: S
  });

  const PALETTES = {
    classic_navy: {
      cover: '#243B5E', coverTrim: '#1A2B45', paper: '#FAF5EA',
      wire: '#C6D0DA', brass: '#D4A24C', ribbon: '#C93B4B',
      penBody: '#2B323C', penGrip: '#1B1F26', glow: '#FF9E2C'
    },
    kraft_studio: {
      cover: '#A87C4F', coverTrim: '#7D5834', paper: '#FBF7EE',
      wire: '#3A414A', brass: '#D4A24C', ribbon: '#3B8C5A',
      penBody: '#3E4652', penGrip: '#232830', glow: '#FFF2A6'
    },
    crimson_journal: {
      cover: '#8C2D3B', coverTrim: '#631D28', paper: '#FAF4E8',
      wire: '#D6B05E', brass: '#E2B95A', ribbon: '#2F6FD6',
      penBody: '#2E262A', penGrip: '#1C171A', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_navy;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'uncommon'
  });

  const pageFrac = (pageCount - 60) / 140;
  const bookW = 0.34 * S;
  const bookD = 0.44 * S;
  const coverThick = 0.012 * S;
  const pageBlockH = (0.026 + pageFrac * 0.036) * S;
  const pageW = bookW - 0.020 * S;
  const pageD = bookD - 0.020 * S;
  const backCoverY = coverThick * 0.5;
  const pageBlockY = coverThick + pageBlockH * 0.5;
  const coverHingeX = -bookW * 0.5 - 0.004 * S;
  const coverHingeY = coverThick + pageBlockH + coverThick * 0.5 + 0.003 * S;
  const rTube = 0.0038 * S;
  const rCoil = pageBlockH * 0.5 + coverThick * 0.72;
  const coilCenterX = -bookW * 0.5 - rCoil * 0.32;
  const coilCenterY = coverThick + pageBlockH * 0.5 + 0.004 * S;
  const coilCount = 11;
  const rPen = 0.0115 * S;
  const penLen = 0.31 * S;

  const L = strictLayout({
    S, bookW, bookD, coverThick, pageBlockH, pageW, pageD,
    backCoverY, pageBlockY, coverHingeX, coverHingeY,
    rTube, rCoil, coilCenterX, coilCenterY, coilCount, rPen, penLen
  });

  const matCover = makeMat('mat_nb_cover', 'primary_surface', {
    color: pal.cover, roughness: 0.72, metalness: 0.02, microKind: 'leather', weathering: roleProfile.weatheringPreset
  });
  const matCoverTrim = makeMat('mat_nb_cover_trim', 'secondary_trim', {
    color: pal.coverTrim, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_nb_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0
  });
  const matWire = makeMat('mat_nb_wire', 'metal_hardware', {
    color: pal.wire, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_nb_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRibbon = makeMat('mat_nb_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.66, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPenBody = makeMat('mat_nb_pen_body', 'secondary_trim', {
    color: pal.penBody, roughness: 0.32, metalness: 0.24, hdrClearcoat: 0.45
  });
  const matPenGrip = makeMat('mat_nb_pen_grip', 'secondary_trim', {
    color: pal.penGrip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_nb_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_navy;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_nb_cover) matByName.mat_nb_cover.color.set(p.cover);
    if (matByName.mat_nb_cover_trim) matByName.mat_nb_cover_trim.color.set(p.coverTrim);
    if (matByName.mat_nb_paper) matByName.mat_nb_paper.color.set(p.paper);
    if (matByName.mat_nb_wire) matByName.mat_nb_wire.color.set(p.wire);
    if (matByName.mat_nb_brass) matByName.mat_nb_brass.color.set(p.brass);
    if (matByName.mat_nb_ribbon) matByName.mat_nb_ribbon.color.set(p.ribbon);
    if (matByName.mat_nb_pen_body) matByName.mat_nb_pen_body.color.set(p.penBody);
    if (matByName.mat_nb_glow) {
      matByName.mat_nb_glow.color.set(gHex);
      setDayEmissive(matByName.mat_nb_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_nb_glow, gHex, 1.45);
    }
  });

  const backCoverGeo = makeRoundedBox(L.bookW, L.coverThick, L.bookD, 0.005 * S, 2, 2.4);
  const backCover = markNamedPart(makeMesh('notebook_back_cover', backCoverGeo, matCover));
  backCover.position.set(0, L.backCoverY, 0);
  animGroup.add(backCover);
  backCoverGeo.dispose();

  const rearSpineGuard = makeMesh(
    'notebook_rear_spine_strip',
    makeRoundedBox(0.024 * S, L.coverThick + 0.003 * S, L.bookD - 0.016 * S, 0.003 * S, 1, 2.5),
    matCoverTrim
  );
  rearSpineGuard.position.set(-L.bookW * 0.5 + 0.014 * S, L.backCoverY, 0);
  animGroup.add(rearSpineGuard);

  const elasticGeo = makeTaperedTube(
    [
      [L.bookW * 0.34, L.coverThick * 0.2, -L.bookD * 0.506],
      [L.bookW * 0.34, L.coverThick + L.pageBlockH * 0.48, -L.bookD * 0.508],
      [L.bookW * 0.34, L.coverThick + L.pageBlockH + 0.004 * S, -L.bookD * 0.44],
      [L.bookW * 0.34, L.coverThick + L.pageBlockH + 0.004 * S, L.bookD * 0.44],
      [L.bookW * 0.34, L.coverThick + L.pageBlockH * 0.48, L.bookD * 0.508],
      [L.bookW * 0.34, L.coverThick * 0.2, L.bookD * 0.506]
    ],
    0.0065 * S, 20, 6, { profile: 'strap', aspect: 0.28, widthHint: [1, 0, 0] }
  );
  const elasticBand = markNamedPart(makeMesh('notebook_elastic_band', elasticGeo, matCoverTrim));
  animGroup.add(elasticBand);
  elasticGeo.dispose();

  const pageBlockGeo = makeRoundedBox(L.pageW, L.pageBlockH, L.pageD, 0.003 * S, 2, 2.6);
  const pageBlock = markNamedPart(makeMesh('notebook_page_block', pageBlockGeo, matPaper));
  pageBlock.position.set(0.005 * S, L.pageBlockY, 0);
  animGroup.add(pageBlock);
  pageBlockGeo.dispose();

  const matRuledPage = makeCanvasDecal('mat_nb_ruled_page_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF5EA';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#E8E0D0';
    for (let i = 0; i < 11; i++) {
      const py = h * (0.08 + (i / 10) * 0.84);
      ctx2d.beginPath();
      ctx2d.arc(w * 0.052, py, w * 0.016, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#BFB5A2';
      ctx2d.lineWidth = 2;
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#7FB5E8';
    ctx2d.lineWidth = 2.5;
    const topMargin = h * 0.14;
    const lineCount = 17;
    const lineStep = (h * 0.80) / lineCount;
    for (let i = 0; i <= lineCount; i++) {
      const ly = topMargin + i * lineStep;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.095, ly);
      ctx2d.lineTo(w * 0.95, ly);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#D96B78';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.185, h * 0.04);
    ctx2d.lineTo(w * 0.185, h * 0.96);
    ctx2d.stroke();

    ctx2d.fillStyle = '#2B3A4E';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('FIELD NOTES', w * 0.21, h * 0.105, w * 0.44);

    ctx2d.strokeStyle = '#7A8A9E';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(w * 0.69, h * 0.062, w * 0.24, h * 0.055);
    ctx2d.fillStyle = '#5B6B7E';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('NO. 042', w * 0.72, h * 0.098, w * 0.18);

    ctx2d.strokeStyle = '#33465E';
    ctx2d.lineWidth = 3;
    ctx2d.lineCap = 'round';
    const noteLengths = [0.62, 0.54, 0.68, 0.42, 0.0, 0.58, 0.64, 0.48, 0.36];
    for (let i = 0; i < noteLengths.length; i++) {
      if (noteLengths[i] <= 0) continue;
      const ny = topMargin + (i + 0.65) * lineStep;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.21, ny);
      ctx2d.lineTo(w * (0.21 + noteLengths[i]), ny - 1.5);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#3A5880';
    ctx2d.lineWidth = 2.5;
    ctx2d.strokeRect(w * 0.58, h * 0.63, w * 0.30, h * 0.22);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.73, h * 0.74, w * 0.065, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0, transparent: false });

  mountSurfaceDecal('notebook_ruled_page_face', pageBlock, matRuledPage, [L.pageW * 0.96, L.pageD * 0.96], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ribbonGeo = makeTaperedTube(
    [
      [0.02 * S, L.coverThick + L.pageBlockH * 0.55, L.pageD * 0.46],
      [0.024 * S, L.coverThick + L.pageBlockH * 0.38, L.bookD * 0.52],
      [0.036 * S, 0.008 * S, L.bookD * 0.57],
      [0.056 * S, 0.005 * S, L.bookD * 0.64]
    ],
    0.011 * S, 14, 6, { profile: 'ribbon', aspect: 0.22, widthHint: [1, 0, 0] }
  );
  const ribbonMesh = markNamedPart(makeMesh('notebook_ribbon_bookmark', ribbonGeo, matRibbon));
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  const ribbonTip = makeMesh(
    'notebook_ribbon_aglet',
    bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.007 * S, 0.016 * S, 0.002 * S, 1, 2.8)),
    matBrass
  );
  ribbonTip.position.set(0.058 * S, 0.005 * S, L.bookD * 0.645);
  ribbonTip.rotation.y = 0.26;
  animGroup.add(ribbonTip);

  const coilGeo = new THREE.TorusGeometry(L.rCoil, L.rTube, 8, 18);
  const coilSpan = L.bookD * 0.84;
  for (let i = 0; i < L.coilCount; i++) {
    const cz = -coilSpan * 0.5 + (i / (L.coilCount - 1)) * coilSpan;
    const coil = makeMesh(`notebook_spiral_coil_${i + 1}`, coilGeo, matWire);
    coil.position.set(L.coilCenterX, L.coilCenterY, cz);
    coil.rotation.x = 0.14;
    animGroup.add(coil);
  }
  coilGeo.dispose();

  const spineRodGeo = makeLatheProfile(
    [[0, -coilSpan * 0.52], [L.rTube * 0.72, -coilSpan * 0.52], [L.rTube * 0.72, coilSpan * 0.52], [0, coilSpan * 0.52]],
    8
  );
  const spineRod = markNamedPart(makeMesh('notebook_spiral_backbone', spineRodGeo, matWire));
  spineRod.rotation.x = Math.PI * 0.5;
  spineRod.position.set(L.coilCenterX - L.rCoil * 0.92, L.coilCenterY, 0);
  animGroup.add(spineRod);
  spineRodGeo.dispose();

  const coverPivot = markNamedPart(mountPivotAtLocal('cover_pivot', animGroup, [L.coverHingeX, L.coverHingeY, 0], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 125] },
    defaultOpenRatio: openAmount
  }));
  const coverOffset = makeOffsetGroup(coverPivot, 'cover_open_offset', { rot: [0, 0, openAmount * 2.02] });

  const frontCoverX = L.bookW * 0.5 + 0.004 * S;
  const frontCoverGeo = makeRoundedBox(L.bookW, L.coverThick, L.bookD, 0.005 * S, 2, 2.4);
  const frontCover = markNamedPart(makeMesh('notebook_front_cover', frontCoverGeo, matCover));
  frontCover.position.set(frontCoverX, 0, 0);
  coverOffset.add(frontCover);
  frontCoverGeo.dispose();

  const frontSpineStrip = makeMesh(
    'notebook_front_spine_strip',
    makeRoundedBox(0.024 * S, L.coverThick + 0.003 * S, L.bookD - 0.016 * S, 0.003 * S, 1, 2.5),
    matCoverTrim
  );
  frontSpineStrip.position.set(0.016 * S, 0, 0);
  coverOffset.add(frontSpineStrip);

  const labelPlaque = markNamedPart(makeMesh(
    'notebook_cover_label_plaque',
    makeRoundedBox(L.bookW * 0.62, 0.006 * S, L.bookD * 0.28, 0.002 * S, 1, 2.6),
    matPaper
  ));
  mountOnBounds(labelPlaque, frontCover, '+y', 0.001 * S, [0.014 * S, 0, -L.bookD * 0.14], coverOffset);

  const matCoverLabel = makeCanvasDecal('mat_nb_cover_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF5E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3A4E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#C8A050';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = '#1E2C42';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SPIRAL NOTEBOOK', w * 0.5, h * 0.38, w - 72);

    ctx2d.fillStyle = '#5C6C80';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('COLLEGE RULED · ARCHIVAL', w * 0.5, h * 0.56, w - 80);

    ctx2d.strokeStyle = '#8FA0B5';
    ctx2d.lineWidth = 2.5;
    for (const ly of [0.72, 0.84]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.16, h * ly);
      ctx2d.lineTo(w * 0.84, h * ly);
      ctx2d.stroke();
    }
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02, transparent: false });

  mountSurfaceDecal('notebook_cover_label_face', labelPlaque, matCoverLabel, [L.bookW * 0.58, L.bookD * 0.25], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: coverOffset
  });

  const clipLampBody = markNamedPart(makeMesh(
    'notebook_clip_lamp_body',
    bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.032 * S, 0.005 * S, 2, 2.5)),
    matPenBody
  ));
  clipLampBody.position.set(frontCoverX + L.bookW * 0.12, L.coverThick * 0.5 + 0.007 * S, -L.bookD * 0.5 + 0.006 * S);
  coverOffset.add(clipLampBody);

  const clipLampLens = makeMesh(
    'notebook_clip_lamp_lens',
    makeRoundedBox(0.038 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.6),
    matGlow,
    false
  );
  clipLampLens.position.set(frontCoverX + L.bookW * 0.12, L.coverThick * 0.5 + 0.006 * S, -L.bookD * 0.5 + 0.024 * S);
  coverOffset.add(clipLampLens);

  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.coverThick + 0.006 * S, 0.034 * S, 0.005 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const frontCap = makeMesh(`notebook_front_corner_${tag}`, cornerCapGeo, matBrass);
    frontCap.position.set(frontCoverX + L.bookW * 0.5 - 0.014 * S, 0, sz * (L.bookD * 0.5 - 0.014 * S));
    coverOffset.add(frontCap);

    const backCap = makeMesh(`notebook_back_corner_${tag}`, cornerCapGeo, matBrass);
    backCap.position.set(L.bookW * 0.5 - 0.014 * S, L.backCoverY, sz * (L.bookD * 0.5 - 0.014 * S));
    animGroup.add(backCap);
  }
  cornerCapGeo.dispose();

  if (hasPenAndTabs) {
    const tabColors = ['#E69F2E', '#2F9E8F', '#D9535F', '#3C78D8'];
    const tabGeo = makeRoundedBox(0.026 * S, 0.005 * S, 0.056 * S, 0.002 * S, 1, 2.6);
    for (let ti = 0; ti < 4; ti++) {
      const matTab = makeMat(`mat_nb_tab_${ti + 1}`, 'cloth_accent', {
        color: tabColors[ti], roughness: 0.58, metalness: 0.02
      });
      const tab = makeMesh(`notebook_index_tab_${ti + 1}`, tabGeo, matTab);
      const tz = -L.bookD * 0.30 + ti * (L.bookD * 0.20);
      const ty = L.coverThick + L.pageBlockH * (0.28 + ti * 0.16);
      tab.position.set(L.pageW * 0.5 + 0.012 * S, ty, tz);
      animGroup.add(tab);
    }
    tabGeo.dispose();

    const penX = L.bookW * 0.5 + 0.052 * S;
    const penZ = 0.02 * S;
    const penPivot = markNamedPart(mountPivotAtLocal('pen_rest_group', animGroup, [penX, L.rPen, penZ]));
    penPivot.rotation.y = 0.07;

    const barrelGeo = makeLatheProfile([
      [0, -L.penLen * 0.50],
      [L.rPen * 0.72, -L.penLen * 0.50],
      [L.rPen * 0.92, -L.penLen * 0.44],
      [L.rPen, -L.penLen * 0.12],
      [L.rPen, L.penLen * 0.22],
      [L.rPen * 0.76, L.penLen * 0.38],
      [0, L.penLen * 0.38]
    ], 12);
    const penBarrel = markNamedPart(makeMesh('notebook_pen_barrel', barrelGeo, matPenBody));
    penBarrel.rotation.x = Math.PI * 0.5;
    penPivot.add(penBarrel);
    barrelGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, L.penLen * 0.06],
      [L.rPen * 1.08, L.penLen * 0.06],
      [L.rPen * 1.06, L.penLen * 0.26],
      [0, L.penLen * 0.26]
    ], 12);
    const penGrip = makeMesh('notebook_pen_grip', gripGeo, matPenGrip);
    penGrip.rotation.x = Math.PI * 0.5;
    penPivot.add(penGrip);
    gripGeo.dispose();

    const tipGeo = makeLatheProfile([
      [0, L.penLen * 0.36],
      [L.rPen * 0.72, L.penLen * 0.36],
      [L.rPen * 0.18, L.penLen * 0.50],
      [0, L.penLen * 0.50]
    ], 10);
    const penTip = makeMesh('notebook_pen_tip', tipGeo, matWire);
    penTip.rotation.x = Math.PI * 0.5;
    penPivot.add(penTip);
    tipGeo.dispose();

    const clickerGeo = makeLatheProfile([
      [0, -L.penLen * 0.56],
      [L.rPen * 0.55, -L.penLen * 0.56],
      [L.rPen * 0.55, -L.penLen * 0.48],
      [0, -L.penLen * 0.48]
    ], 10);
    const penClicker = makeMesh('notebook_pen_clicker', clickerGeo, matBrass);
    penClicker.rotation.x = Math.PI * 0.5;
    penPivot.add(penClicker);
    clickerGeo.dispose();

    const penClip = makeMesh(
      'notebook_pen_clip',
      bakeConvexEdgeHighlight(makeRoundedBox(0.005 * S, 0.006 * S, L.penLen * 0.28, 0.0018 * S, 1, 2.8)),
      matBrass
    );
    penClip.position.set(0, L.rPen + 0.003 * S, -L.penLen * 0.30);
    penPivot.add(penClip);

    const penGlowRing = makeMesh(
      'notebook_pen_accent_ring',
      new THREE.TorusGeometry(L.rPen * 0.96, 0.0022 * S, 6, 14),
      matGlow,
      false
    );
    penGlowRing.position.set(0, 0, -L.penLen * 0.45);
    penPivot.add(penGlowRing);
  }

  addSocket('pickup_center', animGroup, [0, L.pageBlockY, 0], [0, 0, 0], {
    provides: 'pickup',
    accepts: ['vfx_status']
  });
  addSocket('top_stack', coverOffset, [frontCoverX, L.coverThick * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_notebook_main',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}