// Asset: accordion_folder | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Expanding office accordion file folder with pleated side gussets, staggered index tabs, and hinged front flap.
// Rig: hinge_mechanism (lid_pivot at upper-rear rim, openAmount sunk into lid_open_offset).

export const meta = {
  id: 'accordion_folder',
  name: 'Accordion Folder',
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
  affordances: ['placeable_tabletop', 'openable_container', 'document_storage', 'customizable_colorway'],
  sceneTags: ['office', 'stationery', 'folder', 'accordion', 'filing', 'documents', 'desk_prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside expanded accordion pockets for inserting document stacks or folders',
    top_stack: 'Top surface of closed flap for stacking pens, sticky notes, or small desk props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_executive',
      options: ['kraft_executive', 'midnight_folio', 'sage_studio']
    },
    folderWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.42,
      step: 0.02
    },
    pocketCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 4,
      max: 10,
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
      default: 0.15,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Kraft Executive Folio',
      values: { colorway: 'kraft_executive', folderWidth: 0.34, pocketCount: 6, hasDocuments: true, openAmount: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Folder',
      values: { colorway: 'sage_studio', folderWidth: 0.28, pocketCount: 4, hasDocuments: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Archive Organizer',
      values: { colorway: 'midnight_folio', folderWidth: 0.42, pocketCount: 10, hasDocuments: true, openAmount: 0.65, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Late-Night Studio File',
      values: { colorway: 'midnight_folio', folderWidth: 0.36, pocketCount: 8, hasDocuments: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Empty Case',
      values: { colorway: 'sage_studio', folderWidth: 0.38, pocketCount: 7, hasDocuments: false, openAmount: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'desk_document_tray',
    'brass_binder_clip_set',
    'executive_fountain_pen',
    'spiral_index_notebook'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kraft_executive', 'midnight_folio', 'sage_studio'], 'kraft_executive');
  const folderWidth = clamp(options.folderWidth, 0.28, 0.42, 0.34);
  const pocketCount = clampInt(options.pocketCount, 4, 10, 6);
  const hasDocuments = options.hasDocuments !== undefined ? Boolean(options.hasDocuments) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.5, 1.0);

  setAppliedOptions({
    colorway, folderWidth, pocketCount, hasDocuments, openAmount, nightMode, scale: scaleVal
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
    kraft_executive: {
      cover: '#9C6B3F',
      trim: '#5A3A22',
      gusset: '#D9C3A3',
      hardware: '#D4A24C',
      cord: '#3A414A',
      divA: '#E57A6B',
      divB: '#5DA99A',
      divC: '#E6B85C',
      led: '#FF9E2C'
    },
    midnight_folio: {
      cover: '#333C4B',
      trim: '#222833',
      gusset: '#525E70',
      hardware: '#B8C4D0',
      cord: '#2F6FD6',
      divA: '#4E8FE6',
      divB: '#5BBF98',
      divC: '#E59A4B',
      led: '#00E5FF'
    },
    sage_studio: {
      cover: '#5C7A67',
      trim: '#3C5245',
      gusset: '#CBD6C7',
      hardware: '#D4A24C',
      cord: '#6E4726',
      divA: '#E29E6B',
      divB: '#7FB3C9',
      divC: '#D67B88',
      led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.kraft_executive;

  const S = scaleVal;
  const folderW = folderWidth * S;
  const folderH = 0.245 * S;
  const pocketPitch = 0.017 * S;
  const baseD = (0.044 + pocketCount * 0.017) * S;
  const wallT = 0.011 * S;
  const baseFloorH = 0.014 * S;
  const footH = 0.008 * S;
  const bodyY0 = footH;
  const innerW = folderW - wallT * 2 - 0.014 * S;
  const innerD = baseD - wallT * 2;
  const gussetH = folderH - baseFloorH - 0.010 * S;
  const hingeY = bodyY0 + folderH;
  const hingeZ = -baseD * 0.5 + wallT * 0.5;
  const flapDropH = folderH * 0.44;
  const claspY = bodyY0 + folderH * 0.45;
  const claspZ = baseD * 0.5;
  const rButton = 0.015 * S;
  const rRivet = 0.0055 * S;
  const rEyelet = 0.008 * S;

  const L = strictLayout({
    S, folderW, folderH, pocketPitch, baseD, wallT, baseFloorH, footH, bodyY0,
    innerW, innerD, gussetH, hingeY, hingeZ, flapDropH, claspY, claspZ,
    rButton, rRivet, rEyelet, pocketCount
  });

  const smooth = roleProfile ? roleProfile.smoothness : 2.35;

  const matCover = makeMat('mat_folder_cover', 'primary_surface', {
    color: pal.cover, roughness: 0.70, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matTrim = makeMat('mat_folder_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.04, microTexture: true, microKind: 'cloth_fold'
  });
  const matGusset = makeMat('mat_folder_gusset', 'cloth_accent', {
    color: pal.gusset, roughness: 0.84, metalness: 0.01, microTexture: true, microKind: 'cloth'
  });
  const matHardware = makeMat('mat_folder_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCord = makeMat('mat_folder_cord', 'secondary_trim', {
    color: pal.cord, roughness: 0.80, metalness: 0.02
  });
  const matPaper = makeMat('mat_folder_paper', 'primary_surface', {
    color: '#FFF6E5', roughness: 0.88, metalness: 0.0
  });
  const matDivA = makeMat('mat_folder_div_a', 'cloth_accent', {
    color: pal.divA, roughness: 0.64, metalness: 0.02
  });
  const matDivB = makeMat('mat_folder_div_b', 'cloth_accent', {
    color: pal.divB, roughness: 0.64, metalness: 0.02
  });
  const matDivC = makeMat('mat_folder_div_c', 'cloth_accent', {
    color: pal.divC, roughness: 0.64, metalness: 0.02
  });
  const matLed = makeMat('mat_folder_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.12,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_executive;
    if (matByName.mat_folder_cover) matByName.mat_folder_cover.color.set(p.cover);
    if (matByName.mat_folder_trim) matByName.mat_folder_trim.color.set(p.trim);
    if (matByName.mat_folder_gusset) matByName.mat_folder_gusset.color.set(p.gusset);
    if (matByName.mat_folder_hardware) matByName.mat_folder_hardware.color.set(p.hardware);
    if (matByName.mat_folder_cord) matByName.mat_folder_cord.color.set(p.cord);
    if (matByName.mat_folder_div_a) matByName.mat_folder_div_a.color.set(p.divA);
    if (matByName.mat_folder_div_b) matByName.mat_folder_div_b.color.set(p.divB);
    if (matByName.mat_folder_div_c) matByName.mat_folder_div_c.color.set(p.divC);
    if (matByName.mat_folder_led) {
      matByName.mat_folder_led.color.set(p.led);
      setDayEmissive(matByName.mat_folder_led, p.led, 0.12);
      setNightEmissive(matByName.mat_folder_led, p.led, 1.25);
    }
  });

  // 1. Primary Base Spine & 4 Corner Feet
  const baseSpineGeo = makeRoundedBox(L.folderW, L.baseFloorH, L.baseD, 0.005 * S, { segments: 2, smoothness: smooth });
  const baseSpine = markNamedPart(makeMesh('folder_bottom_base', baseSpineGeo, matTrim));
  baseSpine.position.set(0, L.bodyY0 + L.baseFloorH * 0.5, 0);
  animGroup.add(baseSpine);
  baseSpineGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.footH + 0.004 * S, 0.026 * S, 0.004 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`folder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matHardware);
      foot.position.set(sx * (L.folderW * 0.5 - 0.026 * S), (L.footH + 0.004 * S) * 0.5, sz * (L.baseD * 0.5 - 0.020 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Front & Rear Cover Walls (aoOccluder = false so hollow interior stays clean)
  const coverPanelH = L.folderH - L.baseFloorH * 0.45;
  const coverPanelGeo = makeRoundedBox(L.folderW, coverPanelH, L.wallT, 0.0045 * S, { segments: 2, smoothness: smooth });
  const frontCover = markNamedPart(makeMesh('folder_front_cover', coverPanelGeo, matCover));
  frontCover.position.set(0, L.bodyY0 + L.baseFloorH * 0.45 + coverPanelH * 0.5, L.baseD * 0.5 - L.wallT * 0.5);
  frontCover.userData.aoOccluder = false;
  animGroup.add(frontCover);

  const rearCover = markNamedPart(makeMesh('folder_rear_cover', coverPanelGeo, matCover));
  rearCover.position.set(0, L.bodyY0 + L.baseFloorH * 0.45 + coverPanelH * 0.5, -L.baseD * 0.5 + L.wallT * 0.5);
  rearCover.userData.aoOccluder = false;
  animGroup.add(rearCover);
  coverPanelGeo.dispose();

  // Side binding trims & 4 brass corner guards
  const edgeTrimGeo = makeRoundedBox(0.014 * S, coverPanelH - 0.008 * S, L.wallT + 0.005 * S, 0.003 * S, 1, 2.4);
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, L.wallT + 0.009 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const zFace = sz * (L.baseD * 0.5 - L.wallT * 0.5);
      const trim = makeMesh(`folder_edge_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, edgeTrimGeo, matTrim);
      trim.position.set(sx * (L.folderW * 0.5 - 0.004 * S), L.bodyY0 + L.baseFloorH * 0.5 + coverPanelH * 0.5, zFace);
      animGroup.add(trim);

      const guard = makeMesh(`folder_corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matHardware);
      guard.position.set(sx * (L.folderW * 0.5 - 0.009 * S), L.bodyY0 + L.baseFloorH + 0.011 * S, zFace);
      animGroup.add(guard);
    }
  }
  edgeTrimGeo.dispose();
  cornerGuardGeo.dispose();

  // 3. Signature Pleated Accordion Side Gussets (Left +X and Right -X)
  const buildGussetGeo = (sideSign) => {
    const halfSpan = L.innerD * 0.5 + 0.003 * S;
    const step = (halfSpan * 2) / L.pocketCount;
    const outerX = sideSign * (L.folderW * 0.5 - 0.006 * S);
    const valleyX = sideSign * (L.folderW * 0.5 - 0.024 * S);
    const thick = 0.0048 * S;
    const outerPts = [];
    const innerPts = [];
    for (let i = 0; i <= L.pocketCount; i++) {
      const v = -halfSpan + i * step;
      outerPts.push([valleyX, v]);
      innerPts.push([valleyX - sideSign * thick, v]);
      if (i < L.pocketCount) {
        const vMid = v + step * 0.5;
        outerPts.push([outerX, vMid]);
        innerPts.push([outerX - sideSign * thick, vMid]);
      }
    }
    const poly = sideSign > 0
      ? [...outerPts, ...innerPts.reverse()]
      : [...innerPts, ...outerPts.reverse()];
    return makeBeveledExtrude(poly, L.gussetH, 0.0014 * S, { axis: 'z', bevelSegments: 1 });
  };

  for (const sx of [-1, 1]) {
    const gGeo = buildGussetGeo(sx);
    const gusset = markNamedPart(makeMesh(`folder_gusset_${sx > 0 ? 'l' : 'r'}`, gGeo, matGusset));
    gusset.rotation.x = -Math.PI * 0.5;
    gusset.position.set(0, L.bodyY0 + L.baseFloorH + L.gussetH * 0.5 - 0.002 * S, 0);
    gusset.userData.aoOccluder = false;
    animGroup.add(gusset);
    gGeo.dispose();
  }

  // 4. Interior Accordion Dividers & Staggered Color-Coded Index Tabs
  const divMats = [matDivA, matDivB, matDivC];
  const dividerH = L.folderH - L.baseFloorH - 0.022 * S;
  const tabW = Math.min(0.056 * S, (L.innerW * 0.86) / Math.max(3, L.pocketCount - 1) * 1.15);
  const tabH = 0.019 * S;
  const divGeo = makeRoundedBox(L.innerW, dividerH, 0.0032 * S, 0.0012 * S, 1, 2.2);
  const tabGeo = makeRoundedBox(tabW, tabH, 0.0042 * S, 0.0018 * S, 1, 2.4);

  const dividerCount = L.pocketCount - 1;
  for (let i = 0; i < dividerCount; i++) {
    const frac = (i + 1) / L.pocketCount;
    const zDiv = -L.innerD * 0.5 + frac * L.innerD;
    const dMat = divMats[i % divMats.length];

    const divMesh = makeMesh(`folder_divider_${i + 1}`, divGeo, dMat);
    divMesh.position.set(0, L.bodyY0 + L.baseFloorH + dividerH * 0.5 - 0.003 * S, zDiv);
    divMesh.userData.aoOccluder = false;
    animGroup.add(divMesh);

    const tSpan = L.innerW * 0.74 - tabW;
    const tabX = dividerCount > 1 ? (-tSpan * 0.5 + (i / (dividerCount - 1)) * tSpan) : 0;
    const tabMesh = makeMesh(`folder_tab_${i + 1}`, tabGeo, dMat);
    tabMesh.position.set(tabX, L.bodyY0 + L.baseFloorH + dividerH + tabH * 0.34, zDiv);
    animGroup.add(tabMesh);
  }
  divGeo.dispose();
  tabGeo.dispose();

  // 5. Optional Interior Document Stacks & Brass Clip
  if (hasDocuments) {
    const docW = L.innerW * 0.88;
    const docH = dividerH * 0.94;
    const docGeo = makeRoundedBox(docW, docH, 0.0046 * S, 0.001 * S, 1, 2.1);
    const maxStacks = Math.min(4, L.pocketCount);
    for (let s = 0; s < maxStacks; s++) {
      const pIdx = Math.floor(((s + 0.5) / maxStacks) * L.pocketCount);
      const zSlot = -L.innerD * 0.5 + ((pIdx + 0.5) / L.pocketCount) * L.innerD;
      const sheet = makeMesh(`folder_doc_stack_${s + 1}`, docGeo, matPaper);
      sheet.position.set((rand() - 0.5) * 0.012 * S, L.bodyY0 + L.baseFloorH + docH * 0.5 - 0.002 * S, zSlot);
      sheet.rotation.z = (rand() - 0.5) * 0.045;
      animGroup.add(sheet);
    }
    docGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.009 * S, 0.0025 * S, 1, 2.6));
    const zFrontSlot = -L.innerD * 0.5 + (0.5 / L.pocketCount) * L.innerD;
    const docClip = makeMesh('folder_doc_clip', clipGeo, matHardware);
    docClip.position.set(docW * 0.30, L.bodyY0 + L.baseFloorH + docH - 0.004 * S, zFrontSlot);
    animGroup.add(docClip);
    clipGeo.dispose();
  }

  // 6. Front Focal Affordance: Label Card Holder, Canvas Decal, LED Tag & Brass Clasp Button
  const labelFrameGeo = makeRoundedBox(0.118 * S, 0.064 * S, 0.007 * S, 0.0028 * S, 1, 2.5);
  const labelFrame = markNamedPart(makeMesh('folder_label_frame', labelFrameGeo, matTrim));
  labelFrame.position.set(0, L.bodyY0 + L.folderH * 0.72, L.baseD * 0.5 + 0.0018 * S);
  animGroup.add(labelFrame);
  labelFrameGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_folder_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(0, 0, w, 24);
    ctx2d.strokeStyle = '#C9B79C';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('INDEX  A - Z', w * 0.5, 17, w - 24);
    ctx2d.fillStyle = '#333C4B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('PROJECT ARCHIVE', w * 0.5, 58, w - 28);
    ctx2d.strokeStyle = '#B8A890';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(22, 82); ctx2d.lineTo(w - 22, 82);
    ctx2d.moveTo(22, 104); ctx2d.lineTo(w - 22, 104);
    ctx2d.stroke();
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.02 });

  mountSurfaceDecal('folder_label_decal', labelFrame, matLabelDecal, [0.104 * S, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.0038 * S,
    parent: animGroup
  });

  const ledGeo = makeRoundedBox(0.015 * S, 0.007 * S, 0.005 * S, 0.002 * S, 1, 2.4);
  const statusLed = markNamedPart(makeMesh('folder_status_led', ledGeo, matLed, false));
  statusLed.position.set(0.072 * S, L.bodyY0 + L.folderH * 0.72, L.baseD * 0.5 + 0.002 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  const claspProfile = [
    [0, 0],
    [L.rButton * 0.85, 0],
    [L.rButton * 0.85, 0.0035 * S],
    [L.rButton * 0.48, 0.004 * S],
    [L.rButton * 0.48, 0.009 * S],
    [L.rButton, 0.010 * S],
    [L.rButton, 0.0135 * S],
    [L.rButton * 0.72, 0.0155 * S],
    [0, 0.0165 * S]
  ];
  const claspGeo = bakeConvexEdgeHighlight(makeLatheProfile(claspProfile, 16));
  const claspButton = markNamedPart(makeMesh('folder_clasp_button', claspGeo, matHardware));
  claspButton.rotation.x = Math.PI * 0.5;
  claspButton.position.set(0, L.claspY, L.claspZ - 0.002 * S);
  animGroup.add(claspButton);
  claspGeo.dispose();

  // 7. Back-3/4 Polish: Rear Quick-Access Slip Pocket & Stitched Carry Handle
  const rearPocketH = L.folderH * 0.56;
  const rearPocketGeo = makeRoundedBox(L.folderW * 0.84, rearPocketH, 0.008 * S, 0.003 * S, 1, 2.3);
  const rearPocket = markNamedPart(makeMesh('folder_rear_pocket', rearPocketGeo, matTrim));
  rearPocket.position.set(0, L.bodyY0 + L.baseFloorH + rearPocketH * 0.5 + 0.006 * S, -L.baseD * 0.5 - 0.0025 * S);
  animGroup.add(rearPocket);
  rearPocketGeo.dispose();

  const handleY = L.bodyY0 + L.folderH * 0.80;
  const handleHalfW = L.folderW * 0.24;
  const handlePts = [
    [-handleHalfW, handleY, -L.baseD * 0.5 + 0.002 * S],
    [-handleHalfW * 0.72, handleY, -L.baseD * 0.5 - 0.022 * S],
    [0, handleY, -L.baseD * 0.5 - 0.026 * S],
    [handleHalfW * 0.72, handleY, -L.baseD * 0.5 - 0.022 * S],
    [handleHalfW, handleY, -L.baseD * 0.5 + 0.002 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.0075 * S, 12, 8, { profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0] });
  const rearHandle = markNamedPart(makeMesh('folder_rear_handle', handleGeo, matTrim));
  animGroup.add(rearHandle);
  handleGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const brk = makeMesh(`folder_handle_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matHardware);
    brk.position.set(sx * handleHalfW, handleY, -L.baseD * 0.5 - 0.002 * S);
    animGroup.add(brk);

    const rev = makeMesh(`folder_rear_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matHardware);
    rev.position.set(sx * (L.folderW * 0.38), L.bodyY0 + L.baseFloorH + rearPocketH + 0.002 * S, -L.baseD * 0.5 - 0.005 * S);
    animGroup.add(rev);
  }
  bracketGeo.dispose();

  // 8. Articulated Hinged Top Flap (lid_pivot at upper-rear rim -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const topSpanD = L.baseD - L.wallT * 0.4;
  const flapTopGeo = makeRoundedBox(L.folderW + 0.006 * S, L.wallT, topSpanD + 0.008 * S, 0.0045 * S, { segments: 2, smoothness: smooth });
  const flapTop = markNamedPart(makeMesh('folder_flap_top', flapTopGeo, matCover));
  flapTop.position.set(0, L.wallT * 0.5, topSpanD * 0.5);
  lidOffset.add(flapTop);
  flapTopGeo.dispose();

  const flapTonguePts = [
    [-L.folderW * 0.50, 0],
    [L.folderW * 0.50, 0],
    [L.folderW * 0.43, -L.flapDropH * 0.82],
    [L.folderW * 0.14, -L.flapDropH],
    [-L.folderW * 0.14, -L.flapDropH],
    [-L.folderW * 0.43, -L.flapDropH * 0.82]
  ];
  const flapTongueGeo = makeBeveledExtrude(flapTonguePts, L.wallT, 0.003 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  });
  const flapTongue = markNamedPart(makeMesh('folder_flap_tongue', flapTongueGeo, matCover));
  flapTongue.position.set(0, L.wallT * 0.35, topSpanD + 0.004 * S);
  lidOffset.add(flapTongue);
  flapTongueGeo.dispose();

  const flapTrimGeo = makeRoundedBox(L.folderW * 0.94, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const flapTrim = makeMesh('folder_flap_trim', flapTrimGeo, matTrim);
  flapTrim.position.set(0, L.wallT * 0.5, topSpanD + 0.004 * S);
  lidOffset.add(flapTrim);
  flapTrimGeo.dispose();

  const eyeletGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rEyelet, 0.0028 * S, 8, 16));
  const flapEyelet = makeMesh('folder_flap_eyelet', eyeletGeo, matHardware);
  flapEyelet.position.set(0, -L.flapDropH + 0.022 * S, topSpanD + L.wallT * 0.5 + 0.006 * S);
  lidOffset.add(flapEyelet);
  eyeletGeo.dispose();

  const loopPts = [
    [0, -L.flapDropH + 0.020 * S, topSpanD + L.wallT * 0.5 + 0.007 * S],
    [0.012 * S, -L.flapDropH - 0.016 * S, topSpanD + L.wallT * 0.5 + 0.010 * S],
    [0, -L.flapDropH - 0.036 * S, topSpanD + L.wallT * 0.5 + 0.012 * S],
    [-0.012 * S, -L.flapDropH - 0.016 * S, topSpanD + L.wallT * 0.5 + 0.010 * S],
    [0, -L.flapDropH + 0.020 * S, topSpanD + L.wallT * 0.5 + 0.007 * S]
  ];
  const cordGeo = makeTaperedTube(loopPts, 0.0032 * S, 14, 6, { closed: true });
  const elasticLoop = markNamedPart(makeMesh('folder_elastic_loop', cordGeo, matCord));
  lidOffset.add(elasticLoop);
  cordGeo.dispose();

  for (const sx of [-1, 1]) {
    const flapRivet = makeMesh(`folder_flap_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matHardware);
    flapRivet.position.set(sx * (L.folderW * 0.36), -L.flapDropH * 0.65, topSpanD + L.wallT * 0.5 + 0.006 * S);
    lidOffset.add(flapRivet);
  }
  rivetGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.bodyY0 + L.baseFloorH + L.folderH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.wallT + 0.002 * S, topSpanD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_folder_body',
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