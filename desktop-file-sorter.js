// Asset: desktop_file_sorter | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Stepped desktop file organizer with pull-out supply drawer, sculpted dividers, and loaded folders.

export const meta = {
  id: 'desktop_file_sorter',
  name: 'Desktop File Sorter',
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
  affordances: ['placeable_tabletop', 'openable_drawer', 'document_storage', 'customizable_colorway'],
  sceneTags: ['office', 'desk', 'organizer', 'file_sorter', 'stationery', 'storage', 'modern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left vertical file slot for folders, clipboards, or notebooks',
    slot_2: 'Center vertical file slot for documents or tablets',
    slot_3: 'Right vertical file slot for envelopes or mail',
    interior_socket: 'Inside sliding bottom supply drawer for pens, clips, or small office tools',
    top_stack: 'Upper rear ledge surface for small desk accessories or sticky notes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'space_aluminum',
      options: ['space_aluminum', 'walnut_brass', 'nordic_matte']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slotCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasLoadedFiles: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Space Aluminum 4-Slot',
      values: { colorway: 'space_aluminum', accentColor: '', slotCount: 4, hasLoadedFiles: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty 3-Slot',
      values: { colorway: 'nordic_matte', accentColor: '', slotCount: 3, hasLoadedFiles: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Executive Walnut 5-Slot',
      values: { colorway: 'walnut_brass', accentColor: '', slotCount: 5, hasLoadedFiles: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Desk Glow',
      values: { colorway: 'space_aluminum', accentColor: '#00E5FF', slotCount: 4, hasLoadedFiles: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Walnut',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', slotCount: 5, hasLoadedFiles: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ergonomic_monitor_stand',
    'minimalist_desk_lamp',
    'modular_pen_caddy',
    'wireless_charging_dock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['space_aluminum', 'walnut_brass', 'nordic_matte'], 'space_aluminum');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slotCount = clampInt(options.slotCount, 3, 5, 4);
  const hasLoadedFiles = options.hasLoadedFiles !== undefined ? Boolean(options.hasLoadedFiles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({ colorway, accentColor, slotCount, hasLoadedFiles, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    space_aluminum: {
      body: '#48505C', deck: '#323842', pad: '#262C34', hardware: '#C4CFD9',
      rubber: '#1F232A', folderA: '#E6C78E', folderB: '#3A7BD5', folderC: '#D95B5B',
      folderD: '#4E9A74', paper: '#F5F2EB', glow: '#00E5FF',
      bodyRough: 0.34, bodyMetal: 0.52, bodyHdrMetal: 0.88
    },
    walnut_brass: {
      body: '#7A4F2C', deck: '#5E3B1F', pad: '#364A42', hardware: '#D8A84E',
      rubber: '#24201E', folderA: '#EAD2A2', folderB: '#3B6E5C', folderC: '#C44D3D',
      folderD: '#566A82', paper: '#FAF5E8', glow: '#FF9E2C',
      bodyRough: 0.72, bodyMetal: 0.02, bodyHdrMetal: 0.04
    },
    nordic_matte: {
      body: '#DCE2E8', deck: '#C7D0D9', pad: '#586675', hardware: '#4A525E',
      rubber: '#343A42', folderA: '#E8B86D', folderB: '#5B8FB9', folderC: '#E07A5F',
      folderD: '#81B29A', paper: '#FFFFFF', glow: '#4ADEDE',
      bodyRough: 0.62, bodyMetal: 0.04, bodyHdrMetal: 0.08
    }
  };
  const pal = PALETTES[colorway] || PALETTES.space_aluminum;
  const glowHex = resolveHex(accentColor, pal.glow);

  const slotPitch = 0.068 * S;
  const sideThick = 0.015 * S;
  const dividerThick = 0.008 * S;
  const sorterW = slotCount * slotPitch + sideThick * 2 + 0.016 * S;
  const sorterD = 0.255 * S;
  const footH = 0.012 * S;
  const baseH = 0.072 * S;
  const deckThick = 0.014 * S;
  const deckY = footH + baseH;
  const slotFloorY = deckY + deckThick;
  const backH = 0.242 * S;
  const frontLipH = 0.095 * S;
  const backThick = 0.015 * S;
  const baseWall = 0.014 * S;
  const drawerW = sorterW - baseWall * 2 - 0.012 * S;
  const drawerH = baseH - baseWall * 2 - 0.008 * S;
  const drawerD = sorterD - baseWall * 2.1;
  const drawerStroke = drawerD * 0.68;
  const rFoot = 0.015 * S;
  const rRod = 0.0045 * S;
  const rScrew = 0.0042 * S;
  const rPen = 0.0055 * S;

  const L = strictLayout({
    S, slotCount, slotPitch, sideThick, dividerThick,
    sorterW, sorterD, footH, baseH, deckThick, deckY, slotFloorY,
    backH, frontLipH, backThick, baseWall,
    drawerW, drawerH, drawerD, drawerStroke,
    rFoot, rRod, rScrew, rPen,
    smoothness: roleProfile.smoothness || 2.5
  });

  const bodySlot = colorway === 'walnut_brass' ? 'wood_natural' : 'primary_surface';
  const matBody = makeMat('mat_sorter_body', bodySlot, {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: pal.bodyHdrMetal,
    weathering: 'none'
  });
  const matDeck = makeMat('mat_sorter_deck', bodySlot, {
    color: pal.deck,
    roughness: Math.min(0.82, pal.bodyRough + 0.06),
    metalness: pal.bodyMetal * 0.85,
    hdrMetalness: pal.bodyHdrMetal * 0.85
  });
  const matPad = makeMat('mat_sorter_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matHardware = makeMat('mat_sorter_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_sorter_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_sorter_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0
  });
  const matFolderA = makeMat('mat_folder_a', 'cloth_accent', { color: pal.folderA, roughness: 0.84, metalness: 0.0 });
  const matFolderB = makeMat('mat_folder_b', 'cloth_accent', { color: pal.folderB, roughness: 0.82, metalness: 0.0 });
  const matFolderC = makeMat('mat_folder_c', 'cloth_accent', { color: pal.folderC, roughness: 0.82, metalness: 0.0 });
  const matFolderD = makeMat('mat_folder_d', 'cloth_accent', { color: pal.folderD, roughness: 0.82, metalness: 0.0 });
  const matGlow = makeMat('mat_sorter_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.space_aluminum;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sorter_body) {
      matByName.mat_sorter_body.color.set(p.body);
      setBasePbr(matByName.mat_sorter_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
    }
    if (matByName.mat_sorter_deck) {
      matByName.mat_sorter_deck.color.set(p.deck);
      setBasePbr(matByName.mat_sorter_deck, { roughness: Math.min(0.82, p.bodyRough + 0.06), metalness: p.bodyMetal * 0.85, hdrMetalness: p.bodyHdrMetal * 0.85 });
    }
    if (matByName.mat_sorter_pad) matByName.mat_sorter_pad.color.set(p.pad);
    if (matByName.mat_sorter_hardware) matByName.mat_sorter_hardware.color.set(p.hardware);
    if (matByName.mat_sorter_rubber) matByName.mat_sorter_rubber.color.set(p.rubber);
    if (matByName.mat_sorter_paper) matByName.mat_sorter_paper.color.set(p.paper);
    if (matByName.mat_folder_a) matByName.mat_folder_a.color.set(p.folderA);
    if (matByName.mat_folder_b) matByName.mat_folder_b.color.set(p.folderB);
    if (matByName.mat_folder_c) matByName.mat_folder_c.color.set(p.folderC);
    if (matByName.mat_folder_d) matByName.mat_folder_d.color.set(p.folderD);
    if (matByName.mat_sorter_glow) {
      matByName.mat_sorter_glow.color.set(g);
      setDayEmissive(matByName.mat_sorter_glow, g, 0.18);
      setNightEmissive(matByName.mat_sorter_glow, g, 1.40);
    }
  });

  const baseGeo = makeRecessedPanel(
    L.sorterW, L.baseH, L.sorterD, L.baseWall, L.sorterD - L.baseWall * 1.35, 0.005 * S, { upAxis: '+z' }
  );
  const baseMesh = markNamedPart(makeMesh('sorter_base_housing', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = new THREE.CylinderGeometry(L.rFoot * 0.88, L.rFoot, L.footH + 0.003 * S, 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`sorter_foot_${fTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.sorterW * 0.5 - 0.028 * S), (L.footH + 0.003 * S) * 0.5, sz * (L.sorterD * 0.5 - 0.028 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sorterW + 0.008 * S, L.deckThick, L.sorterD + 0.008 * S, 0.005 * S, 2, L.smoothness));
  const deckMesh = markNamedPart(makeMesh('sorter_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.deckY + L.deckThick * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const padH = 0.005 * S;
  const padGeo = makeRoundedBox(L.sorterW - L.sideThick * 2 - 0.006 * S, padH, L.sorterD - L.backThick - 0.016 * S, 0.002 * S, 1, 2.6);
  const padMesh = makeMesh('sorter_deck_pad', padGeo, matPad);
  padMesh.position.set(0, L.slotFloorY + padH * 0.5, L.backThick * 0.5);
  animGroup.add(padMesh);
  padGeo.dispose();

  const backGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sorterW, L.backH, L.backThick, 0.006 * S, 2, L.smoothness));
  const backMesh = markNamedPart(makeMesh('sorter_back_panel', backGeo, matBody));
  backMesh.position.set(0, L.slotFloorY + L.backH * 0.5 - 0.004 * S, -L.sorterD * 0.5 + L.backThick * 0.5);
  animGroup.add(backMesh);
  backGeo.dispose();

  const rearPanelW = L.sorterW * 0.72;
  const rearPanelH = L.backH * 0.58;
  const rearPanelGeo = makeRecessedPanel(rearPanelW, rearPanelH, 0.012 * S, 0.012 * S, 0.006 * S, 0.003 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('sorter_rear_service_bay', rearPanelGeo, matDeck));
  rearPanel.position.set(0, L.slotFloorY + L.backH * 0.46, -L.sorterD * 0.5 - 0.003 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const rearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.006 * S, 0.002 * S, 1, 2.6));
  const rearBadge = makeMesh('sorter_rear_badge', rearBadgeGeo, matHardware);
  rearBadge.position.set(0, L.slotFloorY + L.backH * 0.84, -L.sorterD * 0.5 - 0.003 * S);
  animGroup.add(rearBadge);
  rearBadgeGeo.dispose();

  const uRear = -L.sorterD * 0.5 + L.backThick * 0.75;
  const uFront = L.sorterD * 0.5 - 0.006 * S;
  const uMid = uRear + (uFront - uRear) * 0.52;
  const sidePts = [
    [uRear, 0],
    [uFront, 0],
    [uFront, L.frontLipH],
    [uMid, L.frontLipH + (L.backH - L.frontLipH) * 0.42],
    [uRear + 0.042 * S, L.backH],
    [uRear, L.backH]
  ];
  const sideGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sidePts, L.sideThick, 0.0035 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.016 * S, L.sorterD * 0.62, 0.002 * S, 1, 2.6));
  const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.006 * S, 8);
  screwGeo.rotateZ(Math.PI * 0.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xSide = sgn * (L.sorterW * 0.5 - L.sideThick * 0.5);
    const cheek = markNamedPart(makeMesh(`sorter_side_${tag}`, sideGeo, matBody));
    cheek.position.set(xSide, L.slotFloorY - 0.004 * S, 0);
    animGroup.add(cheek);

    const trimBar = makeMesh(`sorter_side_trim_${tag}`, trimBarGeo, matHardware);
    trimBar.position.set(sgn * (L.sorterW * 0.5 + 0.002 * S), L.footH + L.baseH * 0.5, 0);
    animGroup.add(trimBar);

    for (const [si, sz] of [[1, -L.sorterD * 0.34], [2, L.sorterD * 0.32]]) {
      const screw = makeMesh(`sorter_screw_${tag}_${si}`, screwGeo, matHardware);
      screw.position.set(sgn * (L.sorterW * 0.5 + 0.002 * S), L.slotFloorY + 0.042 * S, sz);
      animGroup.add(screw);
    }
  }
  sideGeo.dispose(); trimBarGeo.dispose(); screwGeo.dispose();

  const divPts = [
    [uRear, 0],
    [uFront - 0.008 * S, 0],
    [uFront - 0.008 * S, L.frontLipH * 0.88],
    [uMid, L.frontLipH + (L.backH - L.frontLipH) * 0.36],
    [uRear + 0.038 * S, L.backH * 0.94],
    [uRear, L.backH * 0.94]
  ];
  const divGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(divPts, L.dividerThick, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));

  const innerW = L.sorterW - L.sideThick * 2;
  const innerLeftX = -innerW * 0.5;
  const stepX = innerW / L.slotCount;
  for (let i = 1; i < L.slotCount; i++) {
    const dx = innerLeftX + i * stepX;
    const fin = markNamedPart(makeMesh(`sorter_divider_${i}`, divGeo, matDeck));
    fin.position.set(dx, L.slotFloorY - 0.003 * S, 0);
    animGroup.add(fin);
  }
  divGeo.dispose();

  makeStrutBetween(
    'sorter_tie_rod_front',
    [-L.sorterW * 0.5 + L.sideThick * 0.5, L.slotFloorY + L.frontLipH * 0.62, uFront - 0.016 * S],
    [L.sorterW * 0.5 - L.sideThick * 0.5, L.slotFloorY + L.frontLipH * 0.62, uFront - 0.016 * S],
    L.rRod, matHardware, { parent: animGroup, embed: 0.008 * S }
  );
  makeStrutBetween(
    'sorter_tie_rod_rear',
    [-L.sorterW * 0.5 + L.sideThick * 0.5, L.slotFloorY + L.backH * 0.86, uRear + 0.022 * S],
    [L.sorterW * 0.5 - L.sideThick * 0.5, L.slotFloorY + L.backH * 0.86, uRear + 0.022 * S],
    L.rRod, matHardware, { parent: animGroup, embed: 0.008 * S }
  );

  const ledGeo = makeRoundedBox(L.sorterW * 0.64, 0.0045 * S, 0.005 * S, 0.0018 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('sorter_led_strip', ledGeo, matGlow, false));
  ledStrip.position.set(0, L.deckY + L.deckThick * 0.5, L.sorterD * 0.5 + 0.0045 * S);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(stepX * 0.52, 0.016 * S, 0.005 * S, 0.0018 * S, 1, 2.6));
  for (let i = 0; i < L.slotCount; i++) {
    const cx = innerLeftX + (i + 0.5) * stepX;
    const tab = makeMesh(`sorter_slot_tab_${i + 1}`, tabGeo, matHardware);
    tab.position.set(cx, L.slotFloorY + 0.020 * S, uFront + 0.002 * S);
    animGroup.add(tab);
  }
  tabGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_main_pivot', animGroup, [0, L.footH + L.baseH * 0.5, L.sorterD * 0.5 - L.baseWall * 0.5],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerStroke] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.009 * S, L.drawerH * 0.78, 0.0025 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('sorter_drawer_box', drawerBoxGeo, matDeck));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.002 * S);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.006 * S, L.drawerH + 0.004 * S, 0.012 * S, 0.004 * S, 2, L.smoothness));
  const drawerFront = markNamedPart(makeMesh('sorter_drawer_front', drawerFrontGeo, matBody));
  drawerFront.position.set(0, 0, 0.004 * S);
  drawerOff.add(drawerFront);
  drawerFrontGeo.dispose();

  const pullW = Math.min(0.095 * S, L.drawerW * 0.42);
  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(pullW, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const pullBar = markNamedPart(makeMesh('sorter_drawer_pull', pullGeo, matHardware));
  pullBar.position.set(0, 0, 0.020 * S);
  drawerOff.add(pullBar);
  pullGeo.dispose();

  const standoffGeo = new THREE.CylinderGeometry(0.0035 * S, 0.0035 * S, 0.014 * S, 8);
  standoffGeo.rotateX(Math.PI * 0.5);
  for (const sgn of [-1, 1]) {
    const post = makeMesh(`sorter_pull_post_${sgn > 0 ? 'l' : 'r'}`, standoffGeo, matHardware);
    post.position.set(sgn * (pullW * 0.36), 0, 0.013 * S);
    drawerOff.add(post);
  }
  standoffGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_drawer_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F4EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B4452';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#252B34';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUPPLIES', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.55, metalness: 0.02 });
  mountSurfaceDecal('sorter_drawer_label', drawerFront, matLabelDecal, [0.064 * S, 0.024 * S], {
    face: '+z',
    offsetUV: [-L.drawerW * 0.30, 0],
    surfaceOffset: 0.0035 * S,
    parent: drawerOff
  });

  if (hasLoadedFiles) {
    const folderMats = [matFolderA, matFolderB, matFolderC, matFolderD, matFolderA];
    const folderBaseY = L.slotFloorY + padH;

    for (let i = 0; i < L.slotCount; i++) {
      const cx = innerLeftX + (i + 0.5) * stepX;
      const fMat = folderMats[i % folderMats.length];
      const fThick = stepX * 0.24;
      const fH = (0.195 + (i % 3) * 0.022) * S;
      const fD = L.sorterD * (0.76 + (i % 2) * 0.06);
      const tiltZ = (rand() - 0.5) * 0.045;

      const folderGeo = makeRoundedBox(fThick, fH, fD, 0.0025 * S, 1, 2.6);
      const folder = markNamedPart(makeMesh(`sorter_folder_${i + 1}`, folderGeo, fMat));
      folder.position.set(cx, folderBaseY + fH * 0.5 + 0.001 * S, 0.006 * S);
      folder.rotation.z = tiltZ;
      animGroup.add(folder);
      folderGeo.dispose();

      const tabW = fThick * 0.72;
      const tabH = 0.018 * S;
      const tabD = 0.046 * S;
      const tabZ = -fD * 0.26 + (i % 3) * 0.048 * S;
      const fTabGeo = makeRoundedBox(tabW, tabH, tabD, 0.0018 * S, 1, 2.4);
      const fTab = makeMesh(`sorter_folder_tab_${i + 1}`, fTabGeo, fMat);
      fTab.position.set(cx - Math.sin(tiltZ) * (fH * 0.5), folderBaseY + fH + tabH * 0.42, 0.006 * S + tabZ);
      fTab.rotation.z = tiltZ;
      animGroup.add(fTab);
      fTabGeo.dispose();

      const sheetGeo = makeRoundedBox(fThick * 0.55, fH * 0.92, fD * 0.92, 0.0015 * S, 1, 2.4);
      const sheet = makeMesh(`sorter_papers_${i + 1}`, sheetGeo, matPaper);
      sheet.position.set(cx + fThick * 0.55, folderBaseY + fH * 0.47, 0.010 * S);
      sheet.rotation.z = tiltZ * 0.6;
      animGroup.add(sheet);
      sheetGeo.dispose();
    }

    const drawerFloorY = -L.drawerH * 0.5 + L.drawerH * 0.22;
    const noteGeo = makeRoundedBox(0.062 * S, 0.014 * S, 0.062 * S, 0.002 * S, 1, 2.5);
    const stickyNotes = makeMesh('sorter_drawer_notes', noteGeo, matFolderA);
    stickyNotes.position.set(-L.drawerW * 0.24, drawerFloorY + 0.007 * S, -L.drawerD * 0.48);
    stickyNotes.rotation.y = 0.06;
    drawerOff.add(stickyNotes);
    noteGeo.dispose();

    const penGeo = new THREE.CylinderGeometry(L.rPen, L.rPen * 0.85, Math.min(0.135 * S, L.drawerW * 0.55), 8);
    penGeo.rotateZ(Math.PI * 0.5);
    const brassPen = makeMesh('sorter_drawer_pen', penGeo, matHardware);
    brassPen.position.set(L.drawerW * 0.14, drawerFloorY + L.rPen, -L.drawerD * 0.34);
    brassPen.rotation.y = -0.14;
    drawerOff.add(brassPen);
    penGeo.dispose();

    const clipTinGeo = makeRoundedBox(0.048 * S, 0.016 * S, 0.036 * S, 0.003 * S, 1, 2.5);
    const clipTin = makeMesh('sorter_drawer_clip_box', clipTinGeo, matFolderB);
    clipTin.position.set(L.drawerW * 0.22, drawerFloorY + 0.008 * S, -L.drawerD * 0.64);
    drawerOff.add(clipTin);
    clipTinGeo.dispose();
  }

  const slotSampleCount = Math.min(3, L.slotCount);
  for (let i = 0; i < slotSampleCount; i++) {
    const sx = innerLeftX + (i + 0.5) * stepX;
    addSocket(`slot_${i + 1}`, animGroup, [sx, L.slotFloorY + padH, 0.01 * S], [0, 0, 0], {
      accepts: ['prop_small', 'pickup', 'tome']
    });
  }
  addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.12, -L.drawerD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.slotFloorY + L.backH, -L.sorterD * 0.5 + L.backThick * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_file_sorter',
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