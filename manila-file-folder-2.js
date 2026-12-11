// Asset: manila_file_folder | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Stylized tactile manila dossier with integrated index tab, hinged cover, layered docs & evidence kit.

export const meta = {
  id: 'manila_file_folder',
  name: 'Manila File Folder',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'inspectable_dossier', 'openable_cover', 'customizable_colorway'],
  sceneTags: ['manila', 'folder', 'dossier', 'file', 'detective', 'office', 'pickup', 'evidence', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of the manila file folder for hand pickup or inventory mounting',
    top_stack: 'Top surface of the front cover for stacking notes, pens, or small evidence props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_manila',
      options: ['classic_manila', 'confidential_kraft', 'archive_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    paperStackThickness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.5,
      max: 1.6,
      step: 0.1
    },
    hasEvidenceKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.12,
      min: 0.0,
      max: 1.0,
      step: 0.08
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
      label: 'Classic Case Dossier',
      values: { colorway: 'classic_manila', accentColor: '', paperStackThickness: 1.0, hasEvidenceKit: true, openAmount: 0.12, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Archive Folder',
      values: { colorway: 'archive_sage', accentColor: '', paperStackThickness: 0.5, hasEvidenceKit: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Thick Confidential Dossier',
      values: { colorway: 'confidential_kraft', accentColor: '', paperStackThickness: 1.6, hasEvidenceKit: true, openAmount: 0.48, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Forensic UV Case File',
      values: { colorway: 'confidential_kraft', accentColor: '#00E5FF', paperStackThickness: 1.1, hasEvidenceKit: true, openAmount: 0.36, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Desk File',
      values: { colorway: 'classic_manila', accentColor: '#FF9E2C', paperStackThickness: 0.8, hasEvidenceKit: false, openAmount: 0.64, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'detective_magnifying_glass',
    'evidence_numbered_markers',
    'vintage_desk_bankers_lamp',
    'red_confidential_rubber_stamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_manila', 'confidential_kraft', 'archive_sage'], 'classic_manila');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const paperStackThickness = clamp(options.paperStackThickness, 0.5, 1.6, 1.0);
  const hasEvidenceKit = options.hasEvidenceKit !== undefined ? Boolean(options.hasEvidenceKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.12);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, paperStackThickness, hasEvidenceKit, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_manila:     { card: '#E2C084', inner: '#ECD09A', brass: '#D4A24C', seal: '#C93B4B', stickyA: '#FFE066', stickyB: '#FF8A80', stickyC: '#7ED6DF', glow: '#FF9E2C' },
    confidential_kraft: { card: '#B88958', inner: '#C99C6B', brass: '#C7923E', seal: '#B82E3D', stickyA: '#FF9E2C', stickyB: '#E85D75', stickyC: '#5CD6C8', glow: '#00E5FF' },
    archive_sage:       { card: '#9BB199', inner: '#B0C4AE', brass: '#D4A24C', seal: '#8C3B4A', stickyA: '#F6E58D', stickyB: '#BADC58', stickyC: '#7ED6DF', glow: '#56E39F' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_manila;
  const accentHex = resolveHex(accentColor, pal.seal);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const folderW = 0.42 * S;
  const folderD = 0.30 * S;
  const tabProtrude = 0.036 * S;
  const coverThick = 0.009 * S;
  const stackH = 0.026 * paperStackThickness * S;
  const spineH = coverThick * 2 + stackH + 0.004 * S;
  const lidHingeY = coverThick + stackH + coverThick * 0.5;
  const lidHingeZ = -folderD * 0.5;
  const rGrommet = 0.0085 * S;
  const rSeal = 0.017 * S;
  const rClipWire = 0.0022 * S;

  const L = strictLayout({
    S, folderW, folderD, tabProtrude, coverThick, stackH, spineH,
    lidHingeY, lidHingeZ, rGrommet, rSeal, rClipWire
  });

  const matCard = makeMat('mat_folder_cardstock', 'primary_surface', {
    color: pal.card, roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matInner = makeMat('mat_folder_inner', 'secondary_trim', {
    color: pal.inner, roughness: 0.82, metalness: 0.0
  });
  const matPaper = makeMat('mat_paper_sheet', 'cloth_accent', {
    color: '#F7F2E6', roughness: 0.84, metalness: 0.0
  });
  const matPaperTint = makeMat('mat_paper_tint', 'secondary_trim', {
    color: '#E5ECF2', roughness: 0.82, metalness: 0.0
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_clip', 'metal_hardware', {
    color: '#C2CCD6', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSeal = makeMat('mat_wax_seal', 'organic_skin', {
    color: accentHex, roughness: 0.16, metalness: 0.06
  });
  const matStickyA = makeMat('mat_sticky_a', 'cloth_accent', { color: pal.stickyA, roughness: 0.72, metalness: 0.0 });
  const matStickyB = makeMat('mat_sticky_b', 'cloth_accent', { color: pal.stickyB, roughness: 0.72, metalness: 0.0 });
  const matStickyC = makeMat('mat_sticky_c', 'cloth_accent', { color: pal.stickyC, roughness: 0.72, metalness: 0.0 });
  const matUvGlow = makeMat('mat_uv_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_manila;
    const sHex = rHex(applied.accentColor, p.seal);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_folder_cardstock) matByName.mat_folder_cardstock.color.set(p.card);
    if (matByName.mat_folder_inner) matByName.mat_folder_inner.color.set(p.inner);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(sHex);
    if (matByName.mat_sticky_a) matByName.mat_sticky_a.color.set(p.stickyA);
    if (matByName.mat_sticky_b) matByName.mat_sticky_b.color.set(p.stickyB);
    if (matByName.mat_sticky_c) matByName.mat_sticky_c.color.set(p.stickyC);
    if (matByName.mat_uv_glow) {
      matByName.mat_uv_glow.color.set(gHex);
      setDayEmissive(matByName.mat_uv_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_uv_glow, gHex, 1.35);
    }
  });

  // Back cover with integrated protruding right-cut manila index tab (+Z front edge via -90° X rot)
  const hw = L.folderW * 0.5;
  const hd = L.folderD * 0.5;
  const tabX0 = 0.018 * S;
  const tabX1 = 0.178 * S;
  const tabChamfer = 0.014 * S;
  const backProfile = [
    [-hw, hd],
    [hw, hd],
    [hw, -hd],
    [tabX1, -hd],
    [tabX1 - tabChamfer, -hd - L.tabProtrude],
    [tabX0 + tabChamfer, -hd - L.tabProtrude],
    [tabX0, -hd],
    [-hw, -hd]
  ];
  const backGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backProfile, L.coverThick, 0.0025 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const backCover = markNamedPart(makeMesh('folder_back_cover', backGeo, matCard));
  backCover.rotation.x = -Math.PI * 0.5;
  backCover.position.set(0, L.coverThick * 0.5, 0);
  animGroup.add(backCover);
  backGeo.dispose();

  const matTabDecal = makeCanvasDecal('mat_folder_tab_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF9EC';
    ctx2d.fillRect(4, 4, w - 8, h - 8);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CASE 042-A', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.74, metalness: 0.0 });
  const tabLabelPlateGeo = makeRoundedBox(0.118 * S, 0.002 * S, 0.022 * S, 0.0008 * S, 1, 2.2);
  const tabLabelPlate = makeMesh('folder_tab_label_plate', tabLabelPlateGeo, matPaper);
  tabLabelPlate.position.set((tabX0 + tabX1) * 0.5, L.coverThick + 0.0012 * S, hd + L.tabProtrude * 0.48);
  animGroup.add(tabLabelPlate);
  tabLabelPlateGeo.dispose();
  mountSurfaceDecal('folder_tab_label_decal', tabLabelPlate, matTabDecal, [0.112 * S, 0.019 * S], {
    face: '+y', surfaceOffset: 0.0015 * S, parent: animGroup
  });

  // Folded -Z spine + embossed crease ribs + brass spine grommets (back_34 detail)
  const spineGeo = makeRoundedBox(L.folderW + 0.006 * S, L.spineH, 0.022 * S, 0.008 * S, 2, 2.2);
  const spineMesh = markNamedPart(makeMesh('folder_folded_spine', spineGeo, matCard));
  spineMesh.position.set(0, L.spineH * 0.5, -hd - 0.004 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const ribGeo = makeRoundedBox(L.folderW * 0.94, 0.003 * S, 0.004 * S, 0.001 * S, 1, 2.2);
  for (const [ri, ryFrac] of [[1, 0.28], [2, 0.50], [3, 0.72]]) {
    const rib = makeMesh(`folder_spine_crease_${ri}`, ribGeo, matInner);
    rib.position.set(0, L.spineH * ryFrac, -hd - 0.014 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const gromGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rGrommet * 0.48, 0], [L.rGrommet, 0], [L.rGrommet, 0.004 * S], [L.rGrommet * 0.48, 0.004 * S]
  ], 12));
  for (const [gi, gx] of [[1, -L.folderW * 0.34], [2, L.folderW * 0.34]]) {
    const grom = makeMesh(`folder_spine_grommet_${gi}`, gromGeo, matBrass);
    grom.rotation.x = -Math.PI * 0.5;
    grom.position.set(gx, L.spineH * 0.5, -hd - 0.014 * S);
    animGroup.add(grom);
  }
  gromGeo.dispose();

  // Internal layered document stack
  const baseStackH = L.stackH * 0.62;
  const midSheetH = L.stackH * 0.19;
  const topSheetH = L.stackH * 0.19;

  const docBaseGeo = makeRoundedBox(L.folderW * 0.89, baseStackH, L.folderD * 0.89, 0.002 * S, 1, 2.2);
  const docBase = markNamedPart(makeMesh('doc_stack_base', docBaseGeo, matPaper));
  docBase.position.set(-0.004 * S, L.coverThick + baseStackH * 0.5, 0.002 * S);
  docBase.rotation.y = 0.014;
  animGroup.add(docBase);
  docBaseGeo.dispose();

  const docMidGeo = makeRoundedBox(L.folderW * 0.88, midSheetH, L.folderD * 0.88, 0.0015 * S, 1, 2.2);
  const docMid = makeMesh('doc_sheet_carbon', docMidGeo, matPaperTint);
  docMid.position.set(0.008 * S, L.coverThick + baseStackH + midSheetH * 0.5, 0.008 * S);
  docMid.rotation.y = -0.022;
  animGroup.add(docMid);
  docMidGeo.dispose();

  const docTopGeo = makeRoundedBox(L.folderW * 0.87, topSheetH, L.folderD * 0.87, 0.0015 * S, 1, 2.2);
  const docTop = markNamedPart(makeMesh('doc_sheet_top', docTopGeo, matPaper));
  docTop.position.set(-0.002 * S, L.coverThick + baseStackH + midSheetH + topSheetH * 0.5, 0.004 * S);
  docTop.rotation.y = 0.008;
  animGroup.add(docTop);
  docTopGeo.dispose();

  const matReportDecal = makeCanvasDecal('mat_doc_report_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F2E6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B303A';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('INCIDENT DOSSIER #042', 36, 62, w - 72);
    ctx2d.fillStyle = '#8A94A6';
    ctx2d.fillRect(36, 78, w - 72, 4);
    ctx2d.fillStyle = '#4B5260';
    for (let i = 0; i < 9; i++) {
      const lw = i % 3 === 2 ? w * 0.52 : w - 88;
      ctx2d.fillRect(36, 108 + i * 32, lw, 10);
    }
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(140, 168, 170, 18);
    ctx2d.fillRect(72, 264, 210, 18);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(w - 208, h - 118, 168, 56);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VERIFIED', w - 124, h - 82, 150);
  }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0 });
  mountSurfaceDecal('doc_report_text_decal', docTop, matReportDecal, [L.folderW * 0.80, L.folderD * 0.78], {
    face: '+y', surfaceOffset: 0.0018 * S, parent: docTop
  });

  // Brass 2-prong file fastener pinning the document stack
  const fastY = L.coverThick + L.stackH + 0.0022 * S;
  const fastBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.004 * S, 0.012 * S, 0.0015 * S, 1, 2.4));
  const fastBar = markNamedPart(makeMesh('doc_brass_fastener', fastBarGeo, matBrass));
  fastBar.position.set(0, fastY, -hd * 0.64);
  animGroup.add(fastBar);
  fastBarGeo.dispose();

  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.003 * S, 0.008 * S, 0.001 * S, 1, 2.2));
  for (const [pi, px] of [[1, -0.028 * S], [2, 0.028 * S]]) {
    const prong = makeMesh(`doc_fastener_prong_${pi}`, prongGeo, matSteel);
    prong.position.set(px, fastY + 0.0028 * S, -hd * 0.64);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  // Hinged front cover (Zeroed Rest Pose lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const frontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.folderW, L.coverThick, L.folderD, 0.004 * S, 2, 2.4));
  const frontCover = markNamedPart(makeMesh('folder_front_cover', frontGeo, matCard));
  frontCover.position.set(0, 0, hd);
  lidOffset.add(frontCover);
  frontGeo.dispose();

  const matCoverDecal = makeCanvasDecal('mat_folder_cover_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(72, 54, 34, 0.45)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#3B2F22';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('CASE FILE // 042', 48, 86, w - 96);
    ctx2d.fillStyle = 'rgba(72, 54, 34, 0.45)';
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(48, 128 + i * 44, w - 96, 3);
    }
    ctx2d.save();
    ctx2d.translate(w * 0.56, h * 0.68);
    ctx2d.rotate(-0.22);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(-142, -38, 284, 76);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 36px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CONFIDENTIAL', 0, 2, 260);
    ctx2d.restore();
  }, { width: 512, height: 384, roughness: 0.78, metalness: 0.0 });
  mountSurfaceDecal('folder_front_cover_decal', frontCover, matCoverDecal, [L.folderW * 0.82, L.folderD * 0.76], {
    face: '+y', surfaceOffset: 0.0022 * S, parent: lidOffset
  });

  // Brass corner protectors on front cover +Z corners
  const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.038 * S, 0], [0, 0.038 * S]],
    L.coverThick + 0.004 * S, 0.0018 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const [ci, sx, rotZ] of [['l', -1, 0], ['r', 1, Math.PI * 0.5]]) {
    const corner = makeMesh(`folder_brass_corner_${ci}`, cornerGeo, matBrass);
    corner.rotation.set(-Math.PI * 0.5, 0, rotZ);
    corner.position.set(sx * (hw + 0.002 * S), 0, L.folderD + 0.002 * S);
    lidOffset.add(corner);
  }
  cornerGeo.dispose();

  // Steel paperclip clipped onto front-left edge of front cover
  const clipPts = [
    [-hw * 0.72, L.coverThick * 0.5 + 0.004 * S, L.folderD * 0.76],
    [-hw * 0.72, L.coverThick * 0.5 + 0.004 * S, L.folderD + 0.006 * S],
    [-hw * 0.65, L.coverThick * 0.5 + 0.004 * S, L.folderD + 0.008 * S],
    [-hw * 0.65, L.coverThick * 0.5 + 0.004 * S, L.folderD * 0.72],
    [-hw * 0.69, L.coverThick * 0.5 + 0.004 * S, L.folderD * 0.70],
    [-hw * 0.69, L.coverThick * 0.5 + 0.004 * S, L.folderD * 0.94]
  ];
  const clipGeo = makeTaperedTube(clipPts, L.rClipWire, 20, 8, { profile: 'round' });
  const paperclip = markNamedPart(makeMesh('folder_steel_paperclip', clipGeo, matSteel));
  lidOffset.add(paperclip);
  clipGeo.dispose();

  // Localized forensic UV tag badge on upper-left of front cover
  const tagFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.005 * S, 0.022 * S, 0.002 * S, 1, 2.4));
  const tagFrame = makeMesh('folder_uv_tag_frame', tagFrameGeo, matBrass);
  tagFrame.position.set(-hw * 0.58, L.coverThick * 0.5 + 0.0025 * S, L.folderD * 0.16);
  lidOffset.add(tagFrame);
  tagFrameGeo.dispose();

  const tagGlowGeo = makeRoundedBox(0.044 * S, 0.0025 * S, 0.010 * S, 0.001 * S, 1, 2.2);
  const tagGlow = makeMesh('folder_uv_tag_strip', tagGlowGeo, matUvGlow, false);
  tagGlow.position.set(-hw * 0.58, L.coverThick * 0.5 + 0.0052 * S, L.folderD * 0.16);
  lidOffset.add(tagGlow);
  tagGlowGeo.dispose();

  // Optional evidence kit (sticky flags, tilted polaroid clue photo, brass/wax button clasp)
  if (hasEvidenceKit) {
    const flagGeo = makeRoundedBox(0.042 * S, 0.0022 * S, 0.028 * S, 0.0008 * S, 1, 2.2);
    const flagDefs = [
      [1, matStickyA, -0.068 * S, L.coverThick + baseStackH * 0.45, 0.05],
      [2, matStickyB, -0.012 * S, L.coverThick + baseStackH * 0.85, -0.04],
      [3, matStickyC, 0.048 * S, L.coverThick + baseStackH + midSheetH * 0.65, 0.03]
    ];
    for (const [fi, fMat, fz, fy, fRot] of flagDefs) {
      const flag = makeMesh(`folder_sticky_flag_${fi}`, flagGeo, fMat);
      flag.position.set(hw + 0.008 * S, fy, fz);
      flag.rotation.y = fRot;
      animGroup.add(flag);
    }
    flagGeo.dispose();

    const photoW = 0.105 * S;
    const photoD = 0.122 * S;
    const photoGeo = makeRoundedBox(photoW, 0.003 * S, photoD, 0.001 * S, 1, 2.2);
    const photoCard = markNamedPart(makeMesh('evidence_polaroid_photo', photoGeo, matPaper));
    photoCard.position.set(-hw * 0.36, L.coverThick + L.stackH + 0.002 * S, hd * 0.32);
    photoCard.rotation.y = 0.18;
    animGroup.add(photoCard);
    photoGeo.dispose();

    const matPhotoDecal = makeCanvasDecal('mat_evidence_photo_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F4EC';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#252C38';
      ctx2d.fillRect(18, 18, w - 36, h - 68);
      ctx2d.fillStyle = '#E8B84B';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.40, 38, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#FF3B6B';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.40, 52, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#3A414A';
      ctx2d.font = 'bold 18px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('EXHIBIT B', w * 0.5, h - 22, w - 36);
    }, { width: 256, height: 256, roughness: 0.18, metalness: 0.05 });
    mountSurfaceDecal('evidence_photo_image', photoCard, matPhotoDecal, [photoW * 0.92, photoD * 0.92], {
      face: '+y', surfaceOffset: 0.0018 * S, parent: photoCard
    });

    const sealGeo = makeLatheProfile([
      [0, 0], [L.rSeal, 0], [L.rSeal * 0.96, 0.005 * S], [L.rSeal * 0.72, 0.0065 * S], [0, 0.006 * S]
    ], 16);
    const claspSeal = markNamedPart(makeMesh('folder_wax_clasp_seal', sealGeo, matSeal));
    claspSeal.position.set(hw * 0.54, L.coverThick * 0.5 + 0.001 * S, L.folderD * 0.80);
    lidOffset.add(claspSeal);
    sealGeo.dispose();

    const rivetGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.004 * S, 10));
    const claspRivet = makeMesh('folder_clasp_rivet', rivetGeo, matBrass);
    claspRivet.position.set(hw * 0.54, L.coverThick * 0.5 + 0.0075 * S, L.folderD * 0.80);
    lidOffset.add(claspRivet);
    rivetGeo.dispose();

    const twinePts = [
      [hw * 0.54, L.coverThick * 0.5 + 0.0045 * S, L.folderD * 0.80],
      [hw * 0.62, L.coverThick * 0.5 + 0.0045 * S, L.folderD * 0.92],
      [hw * 0.54, L.coverThick * 0.5 + 0.0045 * S, L.folderD + 0.005 * S],
      [hw * 0.46, L.coverThick * 0.5 + 0.0045 * S, L.folderD * 0.92],
      [hw * 0.54, L.coverThick * 0.5 + 0.0045 * S, L.folderD * 0.80]
    ];
    const twineGeo = makeTaperedTube(twinePts, 0.002 * S, 16, 6, { profile: 'round' });
    const twineLoop = makeMesh('folder_clasp_twine', twineGeo, matSeal);
    lidOffset.add(twineLoop);
    twineGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.spineH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', lidOffset, [0, L.coverThick * 0.5, hd], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_manila_folder',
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