// Asset: accordion_file_folder | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Expanding multi-pocket accordion file folder with hinged envelope flap, pleated gussets & color-coded index tabs
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'accordion_file_folder',
  name: 'Accordion File Folder',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_container', 'document_storage', 'customizable_colorway'],
  sceneTags: ['office', 'folder', 'accordion', 'stationery', 'organizer', 'documents', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside expanding folder cavity for documents, notebooks, or keycards',
    top_stack: 'Top center of closed folder lid for stacking pens, stamps, or small desk props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_cobalt',
      options: ['studio_cobalt', 'executive_leather', 'pastel_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pocketCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasDocuments: {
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
      min: 0.8,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Cobalt Organizer',
      values: { colorway: 'studio_cobalt', accentColor: '', pocketCount: 6, hasDocuments: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Folio',
      values: { colorway: 'pastel_mint', accentColor: '', pocketCount: 4, hasDocuments: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Expanded Executive Archive',
      values: { colorway: 'executive_leather', accentColor: '', pocketCount: 8, hasDocuments: true, openAmount: 0.7, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Smart-Tag Night Vault',
      values: { colorway: 'studio_cobalt', accentColor: '#00E5FF', pocketCount: 6, hasDocuments: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Mint Study Case',
      values: { colorway: 'pastel_mint', accentColor: '#FF9E2C', pocketCount: 5, hasDocuments: false, openAmount: 0.85, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'desktop_pen_organizer',
    'wooden_in_out_paper_tray',
    'executive_desk_calendar',
    'retro_label_maker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_cobalt', 'executive_leather', 'pastel_mint'], 'studio_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pocketCount = clampInt(options.pocketCount, 4, 8, 6);
  const hasDocuments = options.hasDocuments !== undefined ? Boolean(options.hasDocuments) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pocketCount, hasDocuments, openAmount, nightMode, scale: scaleVal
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
    studio_cobalt: {
      shell: '#2F5FA8',
      gusset: '#223A63',
      binding: '#1E2738',
      metal: '#C8D3DF',
      darkMetal: '#394250',
      paper: '#F6F1E3',
      manila: '#E6C98B',
      tabA: '#FF6B6B',
      tabB: '#FFD166',
      tabC: '#4ECDC4',
      glow: '#00E5FF',
      labelBg: '#F4F7FB',
      labelInk: '#1D3354'
    },
    executive_leather: {
      shell: '#6E4228',
      gusset: '#4B2D1C',
      binding: '#2F1D14',
      metal: '#D4A24C',
      darkMetal: '#3A322C',
      paper: '#F7F0DF',
      manila: '#DFBE7E',
      tabA: '#C93B4B',
      tabB: '#D99B38',
      tabC: '#3B8C5A',
      glow: '#FF9E2C',
      labelBg: '#FBF4E4',
      labelInk: '#4A2B18'
    },
    pastel_mint: {
      shell: '#6BBFA8',
      gusset: '#488A7A',
      binding: '#375A54',
      metal: '#DCE5EE',
      darkMetal: '#4C5B66',
      paper: '#FAF7EE',
      manila: '#F0D79E',
      tabA: '#FF8A80',
      tabB: '#FFE082',
      tabC: '#80D8FF',
      glow: '#FF3B6B',
      labelBg: '#FFFFFF',
      labelInk: '#2F5C52'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const folderW = 0.36 * S;
  const folderH = 0.255 * S;
  const pocketPitch = 0.020 * S;
  const wallThick = 0.014 * S;
  const folderD = pocketCount * pocketPitch + wallThick * 2 + 0.016 * S;
  const footH = 0.010 * S;
  const baseH = 0.018 * S;
  const bodyBotY = footH + baseH - 0.004 * S;
  const bodyTopY = bodyBotY + folderH;
  const innerD = folderD - wallThick * 2;
  const lidHingeY = bodyTopY - 0.004 * S;
  const lidHingeZ = -folderD * 0.5 + wallThick * 0.5;
  const lidRiseY = 0.036 * S;
  const flapH = 0.112 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, folderW, folderH, pocketPitch, wallThick, folderD, footH, baseH,
    bodyBotY, bodyTopY, innerD, lidHingeY, lidHingeZ, lidRiseY, flapH, smooth,
    pocketCount
  });

  const matShell = makeMat('mat_folder_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.58, metalness: 0.03, microKind: 'leather'
  });
  const matGusset = makeMat('mat_folder_gusset', 'secondary_trim', {
    color: pal.gusset, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBinding = makeMat('mat_folder_binding', 'cloth_accent', {
    color: pal.binding, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_folder_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_folder_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matPaper = makeMat('mat_folder_paper', 'secondary_trim', {
    color: pal.paper, roughness: 0.88, metalness: 0.0
  });
  const matManila = makeMat('mat_folder_manila', 'secondary_trim', {
    color: pal.manila, roughness: 0.84, metalness: 0.0
  });
  const matTabA = makeMat('mat_folder_tab_a', 'cloth_accent', {
    color: pal.tabA, roughness: 0.44, metalness: 0.04
  });
  const matTabB = makeMat('mat_folder_tab_b', 'cloth_accent', {
    color: pal.tabB, roughness: 0.44, metalness: 0.04
  });
  const matTabC = makeMat('mat_folder_tab_c', 'cloth_accent', {
    color: pal.tabC, roughness: 0.44, metalness: 0.04
  });
  const matGlow = makeMat('mat_folder_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLabelDecal = makeCanvasDecal('mat_folder_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.shell;
    ctx2d.fillRect(22, 22, w - 44, 42);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCHIVE INDEX', w * 0.5, 44, w - 64);
    ctx2d.strokeStyle = '#9BA7B8';
    ctx2d.lineWidth = 3;
    for (let li = 0; li < 3; li++) {
      const ly = 96 + li * 34;
      ctx2d.beginPath();
      ctx2d.moveTo(28, ly);
      ctx2d.lineTo(w - 28, ly);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('A-Z  |  Q1-Q4 DOCS', 32, 88, w - 64);
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('DEPT: OPERATIONS', 32, 122, w - 64);
  }, { width: 320, height: 192, roughness: 0.62, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_cobalt;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_folder_shell) matByName.mat_folder_shell.color.set(p.shell);
    if (matByName.mat_folder_gusset) matByName.mat_folder_gusset.color.set(p.gusset);
    if (matByName.mat_folder_binding) matByName.mat_folder_binding.color.set(p.binding);
    if (matByName.mat_folder_metal) matByName.mat_folder_metal.color.set(p.metal);
    if (matByName.mat_folder_dark_metal) matByName.mat_folder_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_folder_tab_a) matByName.mat_folder_tab_a.color.set(p.tabA);
    if (matByName.mat_folder_tab_b) matByName.mat_folder_tab_b.color.set(p.tabB);
    if (matByName.mat_folder_tab_c) matByName.mat_folder_tab_c.color.set(p.tabC);
    if (matByName.mat_folder_glow) {
      matByName.mat_folder_glow.color.set(g);
      setDayEmissive(matByName.mat_folder_glow, g, 0.22);
      setNightEmissive(matByName.mat_folder_glow, g, 1.45);
    }
  });

  const footGeo = makeRoundedBox(0.044 * S, L.footH, 0.032 * S, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`folder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBinding);
      foot.position.set(sx * (L.folderW * 0.5 - 0.038 * S), L.footH * 0.5, sz * (L.folderD * 0.5 - 0.024 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.folderW + 0.004 * S, L.baseH, L.folderD + 0.004 * S, 0.007 * S, 2, L.smooth));
  const baseSpine = markNamedPart(makeMesh('folder_base_spine', baseSpineGeo, matBinding));
  baseSpine.position.set(0, L.footH + L.baseH * 0.5 - 0.002 * S, 0);
  animGroup.add(baseSpine);
  baseSpineGeo.dispose();

  const coverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.folderW, L.folderH, L.wallThick, 0.006 * S, 2, L.smooth, 1.015));
  const frontCover = markNamedPart(makeMesh('folder_front_cover', coverGeo, matShell));
  frontCover.position.set(0, L.bodyBotY + L.folderH * 0.5, L.folderD * 0.5 - L.wallThick * 0.5);
  const backCover = markNamedPart(makeMesh('folder_back_cover', coverGeo, matShell));
  backCover.position.set(0, L.bodyBotY + L.folderH * 0.5, -L.folderD * 0.5 + L.wallThick * 0.5);
  animGroup.add(frontCover, backCover);
  coverGeo.dispose();

  const edgeBindGeo = makeRoundedBox(0.014 * S, L.folderH + 0.004 * S, L.wallThick + 0.006 * S, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const strip = makeMesh(`folder_edge_bind_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, edgeBindGeo, matBinding);
      strip.position.set(sx * (L.folderW * 0.5 - 0.002 * S), L.bodyBotY + L.folderH * 0.5, sz * (L.folderD * 0.5 - L.wallThick * 0.5));
      animGroup.add(strip);
    }
  }
  edgeBindGeo.dispose();

  const labelFrameW = 0.145 * S;
  const labelFrameH = 0.082 * S;
  const labelFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(labelFrameW, labelFrameH, 0.012 * S, 0.010 * S, 0.005 * S, 0.003 * S, { upAxis: '+z' }));
  const labelFrame = markNamedPart(makeMesh('folder_front_label_frame', labelFrameGeo, matBinding));
  labelFrame.position.set(0, L.bodyBotY + L.folderH * 0.34, L.folderD * 0.5 + 0.004 * S);
  animGroup.add(labelFrame);
  labelFrameGeo.dispose();

  mountSurfaceDecal('folder_front_label_card', labelFrame, matLabelDecal, [labelFrameW - 0.022 * S, labelFrameH - 0.022 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.005 * S,
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const rearPocketGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.folderW * 0.72, L.folderH * 0.48, 0.014 * S, 0.014 * S, 0.006 * S, 0.004 * S, { upAxis: '-z' }));
  const rearPocket = markNamedPart(makeMesh('folder_rear_utility_pocket', rearPocketGeo, matGusset));
  rearPocket.position.set(0, L.bodyBotY + L.folderH * 0.44, -L.folderD * 0.5 - 0.004 * S);
  animGroup.add(rearPocket);
  rearPocketGeo.dispose();

  const rearRibGeo = makeRoundedBox(0.016 * S, L.folderH * 0.76, 0.010 * S, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`folder_rear_rib_${sx > 0 ? 'l' : 'r'}`, rearRibGeo, matBinding);
    rib.position.set(sx * (L.folderW * 0.41), L.bodyBotY + L.folderH * 0.50, -L.folderD * 0.5 - 0.003 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const gussetH = L.folderH - 0.016 * S;
  const pleatHalfZ = L.innerD / (L.pocketCount * 2);
  const pleatDepthX = 0.015 * S;
  const pleatLen = Math.hypot(pleatHalfZ, pleatDepthX) + 0.004 * S;
  const pleatAngle = Math.atan2(pleatDepthX, pleatHalfZ);
  const pleatSlatGeo = makeRoundedBox(0.007 * S, gussetH, pleatLen, 0.0025 * S, 1, 2.4);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xOuter = sx * (L.folderW * 0.5 - 0.010 * S);
    const xCenter = xOuter - sx * (pleatDepthX * 0.5);
    for (let pi = 0; pi < L.pocketCount; pi++) {
      const zStart = -L.innerD * 0.5 + pi * (L.innerD / L.pocketCount);
      const zMidA = zStart + pleatHalfZ * 0.5;
      const zMidB = zStart + pleatHalfZ * 1.5;

      const slatA = makeMesh(`gusset_${sideTag}_pleat_${pi + 1}a`, pleatSlatGeo, matGusset);
      slatA.position.set(xCenter, L.bodyBotY + gussetH * 0.5 + 0.004 * S, zMidA);
      slatA.rotation.y = sx * pleatAngle;

      const slatB = makeMesh(`gusset_${sideTag}_pleat_${pi + 1}b`, pleatSlatGeo, matGusset);
      slatB.position.set(xCenter, L.bodyBotY + gussetH * 0.5 + 0.004 * S, zMidB);
      slatB.rotation.y = -sx * pleatAngle;

      animGroup.add(slatA, slatB);
    }
  }
  pleatSlatGeo.dispose();

  const tabMats = [matTabA, matTabB, matTabC];
  const dividerW = L.folderW - 0.032 * S;
  const dividerH = L.folderH - 0.014 * S;
  const dividerGeo = makeRoundedBox(dividerW, dividerH, 0.005 * S, 0.002 * S, 1, 2.4);
  const tabW = Math.min(0.064 * S, (dividerW - 0.024 * S) / L.pocketCount);
  const tabH = 0.022 * S;
  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(tabW, tabH, 0.006 * S, 0.003 * S, 1, 2.5));
  const tabInsertGeo = makeRoundedBox(tabW * 0.72, tabH * 0.56, 0.0075 * S, 0.0015 * S, 1, 2.5);

  for (let i = 0; i < L.pocketCount; i++) {
    const frac = (i + 0.5) / L.pocketCount;
    const dz = -L.innerD * 0.5 + frac * L.innerD;
    const tMat = tabMats[i % tabMats.length];

    const divider = makeMesh(`folder_divider_${i + 1}`, dividerGeo, matPaper);
    divider.position.set(0, L.bodyBotY + dividerH * 0.5 + 0.004 * S, dz);
    animGroup.add(divider);

    const tx = -dividerW * 0.5 + 0.016 * S + tabW * 0.5 + (i / Math.max(1, L.pocketCount - 1)) * (dividerW - 0.032 * S - tabW);
    const tabMesh = markNamedPart(makeMesh(`folder_index_tab_${i + 1}`, tabGeo, tMat));
    tabMesh.position.set(tx, L.bodyBotY + dividerH + tabH * 0.42, dz);
    const tabInsert = makeMesh(`folder_tab_label_${i + 1}`, tabInsertGeo, matPaper);
    tabInsert.position.set(tx, L.bodyBotY + dividerH + tabH * 0.42, dz + 0.0005 * S);
    animGroup.add(tabMesh, tabInsert);
  }
  dividerGeo.dispose(); tabGeo.dispose(); tabInsertGeo.dispose();

  if (hasDocuments) {
    const docGeo = makeRoundedBox(dividerW * 0.84, dividerH * 0.94, 0.006 * S, 0.002 * S, 1, 2.4);
    const manilaGeo = makeRoundedBox(dividerW * 0.88, dividerH * 0.96, 0.007 * S, 0.002 * S, 1, 2.4);
    const docSlots = Math.min(3, L.pocketCount - 1);
    for (let di = 0; di < docSlots; di++) {
      const slotIdx = Math.min(L.pocketCount - 2, di * 2);
      const zDoc = -L.innerD * 0.5 + ((slotIdx + 1.0) / L.pocketCount) * L.innerD;
      const isManila = di === 1;
      const doc = markNamedPart(makeMesh(`folder_doc_stack_${di + 1}`, isManila ? manilaGeo : docGeo, isManila ? matManila : matPaper));
      doc.position.set((di - 1) * 0.012 * S, L.bodyBotY + dividerH * 0.52 + 0.008 * S, zDoc);
      doc.rotation.z = (rand() - 0.5) * 0.045;
      animGroup.add(doc);
    }
    docGeo.dispose(); manilaGeo.dispose();

    const clipZ = -L.innerD * 0.5 + (1.0 / L.pocketCount) * L.innerD;
    const clipPts = [
      [-0.006 * S, 0, -0.004 * S],
      [-0.006 * S, 0.018 * S, -0.004 * S],
      [0.006 * S, 0.018 * S, 0],
      [0.006 * S, -0.004 * S, 0.004 * S],
      [-0.003 * S, -0.004 * S, 0.004 * S]
    ];
    const clipMesh = makeMesh('folder_paperclip', makeTaperedTube(clipPts, 0.0018 * S, 14, 6), matMetal);
    clipMesh.position.set(dividerW * 0.24, L.bodyBotY + dividerH * 0.96, clipZ);
    animGroup.add(clipMesh);

    const stickyGeo = makeRoundedBox(0.028 * S, 0.016 * S, 0.003 * S, 0.001 * S, 1, 2.5);
    const sticky = makeMesh('folder_sticky_flag', stickyGeo, matTabB);
    sticky.position.set(-dividerW * 0.28, L.bodyBotY + dividerH + 0.008 * S, clipZ);
    sticky.rotation.z = 0.08;
    animGroup.add(sticky);
    stickyGeo.dispose();
  }

  const claspBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.046 * S, 0.016 * S, 0.006 * S, 2, 2.6));
  const claspBase = markNamedPart(makeMesh('folder_clasp_base', claspBaseGeo, matMetal));
  claspBase.position.set(0, L.bodyTopY - L.flapH + 0.030 * S, L.folderD * 0.5 + 0.006 * S);
  animGroup.add(claspBase);
  claspBaseGeo.dispose();

  const claspGem = markNamedPart(makeMesh('folder_clasp_status_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0))), matGlow, false));
  claspGem.position.set(0, L.bodyTopY - L.flapH + 0.030 * S, L.folderD * 0.5 + 0.016 * S);
  animGroup.add(claspGem);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidRiserGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.folderW + 0.006 * S, L.lidRiseY + 0.012 * S, L.wallThick + 0.004 * S, 0.005 * S, 2, L.smooth));
  const lidRiser = makeMesh('folder_lid_back_riser', lidRiserGeo, matShell);
  lidRiser.position.set(0, L.lidRiseY * 0.5, 0);
  lidOffset.add(lidRiser);
  lidRiserGeo.dispose();

  const crownD = L.folderD + 0.010 * S;
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.folderW + 0.008 * S, L.wallThick + 0.004 * S, crownD, 0.006 * S, 2, L.smooth));
  const lidCrown = markNamedPart(makeMesh('folder_lid_crown', crownGeo, matShell));
  lidCrown.position.set(0, L.lidRiseY, crownD * 0.5 - L.wallThick * 0.5);
  lidOffset.add(lidCrown);
  crownGeo.dispose();

  const flapHalfW = L.folderW * 0.5 + 0.004 * S;
  const flapPts = [
    [-flapHalfW, 0.008 * S],
    [flapHalfW, 0.008 * S],
    [flapHalfW * 0.86, -L.flapH * 0.72],
    [flapHalfW * 0.28, -L.flapH],
    [-flapHalfW * 0.28, -L.flapH],
    [-flapHalfW * 0.86, -L.flapH * 0.72]
  ];
  const flapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flapPts, L.wallThick, 0.004 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const lidFlap = markNamedPart(makeMesh('folder_lid_front_flap', flapGeo, matShell));
  lidFlap.position.set(0, L.lidRiseY - 0.002 * S, L.folderD + 0.006 * S);
  lidOffset.add(lidFlap);
  flapGeo.dispose();

  const latchTongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.014 * S, 0.005 * S, 2, 2.6));
  const latchTongue = makeMesh('folder_lid_clasp_tongue', latchTongueGeo, matMetal);
  latchTongue.position.set(0, L.lidRiseY - L.flapH + 0.014 * S, L.folderD + 0.014 * S);
  lidOffset.add(latchTongue);
  latchTongueGeo.dispose();

  const rRivet = 0.0065 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const topRivet = makeMesh(`folder_lid_rivet_top_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
    topRivet.position.set(sx * (flapHalfW * 0.78), L.lidRiseY - 0.018 * S, L.folderD + 0.014 * S);
    const botRivet = makeMesh(`folder_lid_rivet_bot_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
    botRivet.position.set(sx * (flapHalfW * 0.22), L.lidRiseY - L.flapH + 0.022 * S, L.folderD + 0.014 * S);
    lidOffset.add(topRivet, botRivet);

    const strapPts = [
      [sx * (flapHalfW * 0.62), L.lidRiseY + 0.006 * S, L.wallThick * 0.2],
      [sx * (flapHalfW * 0.62), L.lidRiseY + 0.009 * S, L.folderD * 0.5],
      [sx * (flapHalfW * 0.62), L.lidRiseY + 0.005 * S, L.folderD + 0.010 * S],
      [sx * (flapHalfW * 0.56), L.lidRiseY - L.flapH * 0.68, L.folderD + 0.012 * S]
    ];
    const strap = makeMesh(`folder_lid_strap_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(strapPts, 0.0055 * S, 14, 6, { profile: 'strap', aspect: 0.45 }), matBinding);
    lidOffset.add(strap);
  }
  rivetGeo.dispose();

  const handleMountZ = L.folderD * 0.5;
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const brk = makeMesh(`folder_handle_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matDarkMetal);
    brk.position.set(sx * 0.072 * S, L.lidRiseY + 0.012 * S, handleMountZ);
    lidOffset.add(brk);
  }
  bracketGeo.dispose();

  const handlePts = [
    [-0.072 * S, L.lidRiseY + 0.012 * S, handleMountZ],
    [-0.068 * S, L.lidRiseY + 0.044 * S, handleMountZ],
    [0, L.lidRiseY + 0.052 * S, handleMountZ],
    [0.068 * S, L.lidRiseY + 0.044 * S, handleMountZ],
    [0.072 * S, L.lidRiseY + 0.012 * S, handleMountZ]
  ];
  const handleGrip = markNamedPart(makeMesh('folder_carry_handle', makeTaperedTube(handlePts, [0.007 * S, 0.0085 * S, 0.0105 * S, 0.0085 * S, 0.007 * S], 18, 8, { profile: 'strap', aspect: 0.72 }), matBinding));
  lidOffset.add(handleGrip);

  addSocket('interior_socket', animGroup, [0, L.bodyBotY + L.folderH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('top_stack', lidOffset, [0, L.lidRiseY + 0.055 * S, handleMountZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_accordion_folder_body',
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