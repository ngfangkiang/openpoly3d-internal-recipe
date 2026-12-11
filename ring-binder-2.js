// Asset: ring_binder | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Articulated 3-ring hardcover binder

export const meta = {
  id: 'ring_binder',
  name: 'Office Ring Binder',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_container', 'customizable_colorway'],
  sceneTags: ['office', 'binder', 'stationery', 'folder', 'archive', 'desk_prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Top of loose-leaf paper stack inside the binder for memos, pens, or small props',
    top_stack: 'Top center of the hinged front cover for stacking sticky notes, pens, or folders'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_office',
      options: ['cobalt_office', 'crimson_archive', 'sage_studio', 'obsidian_exec']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spineThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.068,
      min: 0.052,
      max: 0.092,
      step: 0.004
    },
    hasTabDividers: {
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
      min: 0.80,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Office Binder',
      values: { colorway: 'cobalt_office', accentColor: '', spineThickness: 0.068, hasTabDividers: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Sage Folder',
      values: { colorway: 'sage_studio', accentColor: '', spineThickness: 0.052, hasTabDividers: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Crimson Archive',
      values: { colorway: 'crimson_archive', accentColor: '', spineThickness: 0.092, hasTabDividers: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Obsidian Smart Dossier',
      values: { colorway: 'obsidian_exec', accentColor: '#00E5FF', spineThickness: 0.072, hasTabDividers: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Thick Open Executive',
      values: { colorway: 'obsidian_exec', accentColor: '#FF9E2C', spineThickness: 0.084, hasTabDividers: false, openAmount: 0.40, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'desk_pen_holder',
    'desktop_file_tray',
    'office_stapler',
    'spiral_notebook'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_office', 'crimson_archive', 'sage_studio', 'obsidian_exec'], 'cobalt_office');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spineThickness = clamp(options.spineThickness, 0.052, 0.092, 0.068);
  const hasTabDividers = options.hasTabDividers !== undefined ? Boolean(options.hasTabDividers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, spineThickness, hasTabDividers, openAmount, nightMode, scale: scaleVal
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
    cobalt_office:   { cover: '#2B5EA8', lining: '#DCE4EE', paper: '#FBF7EE', steel: '#C2CCD6', brass: '#D4A24C', led: '#00E5FF', labelBg: '#FFFDF7', labelInk: '#1D3557' },
    crimson_archive: { cover: '#A63442', lining: '#EADFD5', paper: '#FAF5E8', steel: '#BCC6D0', brass: '#DFB054', led: '#FF9E2C', labelBg: '#FFF9ED', labelInk: '#5B1A22' },
    sage_studio:     { cover: '#467D62', lining: '#E2E9E3', paper: '#FBF8F0', steel: '#C4CDD6', brass: '#D4A24C', led: '#3FB950', labelBg: '#F9FCF9', labelInk: '#214232' },
    obsidian_exec:   { cover: '#2B303A', lining: '#454C59', paper: '#F7F5EE', steel: '#B8C4D0', brass: '#D9A74A', led: '#00E5FF', labelBg: '#EEF2F7', labelInk: '#1B2028' }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_office;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const binderW = 0.34 * S;
  const binderD = 0.28 * S;
  const spineH = spineThickness * S;
  const coverThick = 0.011 * S;
  const spineWall = 0.013 * S;
  const innerClearH = spineH - coverThick * 2;
  const rRing = Math.max(0.012 * S, innerClearH * 0.43);
  const paperW = binderW * 0.87;
  const paperD = binderD * 0.79;
  const paperH = Math.max(0.010 * S, innerClearH * 0.56);
  const lidHingeY = spineH - coverThick * 0.5;
  const lidHingeZ = -binderD * 0.5;
  const ringRailZ = -binderD * 0.5 + 0.024 * S;
  const rGrommet = 0.012 * S;
  const rRivet = 0.0045 * S;

  const L = strictLayout({
    S, binderW, binderD, spineH, coverThick, spineWall, innerClearH,
    rRing, paperW, paperD, paperH, lidHingeY, lidHingeZ, ringRailZ, rGrommet, rRivet
  });

  const matCover = makeMat('mat_binder_cover', 'primary_surface', {
    color: pal.cover,
    roughness: 0.62,
    metalness: 0.02,
    microKind: 'leather',
    weathering: roleProfile.weatheringPreset
  });
  const matLining = makeMat('mat_binder_lining', 'secondary_trim', {
    color: pal.lining,
    roughness: 0.84,
    metalness: 0.0
  });
  const matPaper = makeMat('mat_binder_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.88,
    metalness: 0.0
  });
  const matSteel = makeMat('mat_binder_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_binder_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matTabA = makeMat('mat_binder_tab_a', 'secondary_trim', { color: '#E85D5D', roughness: 0.44, metalness: 0.02 });
  const matTabB = makeMat('mat_binder_tab_b', 'secondary_trim', { color: '#F0B43B', roughness: 0.44, metalness: 0.02 });
  const matTabC = makeMat('mat_binder_tab_c', 'secondary_trim', { color: '#47A86A', roughness: 0.44, metalness: 0.02 });
  const matTabD = makeMat('mat_binder_tab_d', 'secondary_trim', { color: '#4589E0', roughness: 0.44, metalness: 0.02 });
  const matLed = makeMat('mat_binder_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_office;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_binder_cover) matByName.mat_binder_cover.color.set(p.cover);
    if (matByName.mat_binder_lining) matByName.mat_binder_lining.color.set(p.lining);
    if (matByName.mat_binder_paper) matByName.mat_binder_paper.color.set(p.paper);
    if (matByName.mat_binder_steel) matByName.mat_binder_steel.color.set(p.steel);
    if (matByName.mat_binder_brass) matByName.mat_binder_brass.color.set(p.brass);
    if (matByName.mat_binder_led) {
      matByName.mat_binder_led.color.set(gHex);
      setDayEmissive(matByName.mat_binder_led, gHex, 0.18);
      setNightEmissive(matByName.mat_binder_led, gHex, 1.45);
    }
  });

  // 1. Back Cover & Interior Lining
  const backCoverGeo = makeRoundedBox(L.binderW, L.coverThick, L.binderD, 0.004 * S, 2, 2.45);
  const backCover = markNamedPart(makeMesh('binder_back_cover', backCoverGeo, matCover));
  backCover.position.set(0, L.coverThick * 0.5, 0);
  animGroup.add(backCover);
  backCoverGeo.dispose();

  const liningGeo = makeRoundedBox(L.binderW - 0.018 * S, 0.0028 * S, L.binderD - 0.020 * S, 0.0012 * S, 1, 2.6);
  const backLining = makeMesh('binder_back_lining', liningGeo, matLining);
  backLining.position.set(0, L.coverThick + 0.0014 * S, 0.002 * S);
  animGroup.add(backLining);
  liningGeo.dispose();

  // 2. Sculpted Rear Spine (-Z) with Ribs, Label Window, Finger Pull Grommet & Smart LED
  const spineGeo = makeRoundedBox(L.binderW + 0.004 * S, L.spineH - 0.004 * S, L.spineWall, 0.0045 * S, 2, 2.35);
  const spineMesh = markNamedPart(makeMesh('binder_spine', spineGeo, matCover));
  spineMesh.position.set(0, L.spineH * 0.5, -L.binderD * 0.5 - L.spineWall * 0.22);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const spineOuterZ = -L.binderD * 0.5 - L.spineWall * 0.72;
  const spineRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, L.spineH * 0.84, 0.006 * S, 0.002 * S, 1, 2.6));
  for (const [idx, rx] of [[1, -L.binderW * 0.42], [2, L.binderW * 0.42]]) {
    const rib = makeMesh(`binder_spine_rib_${idx}`, spineRibGeo, matBrass);
    rib.position.set(rx, L.spineH * 0.5, spineOuterZ - 0.001 * S);
    animGroup.add(rib);
  }
  spineRibGeo.dispose();

  const spineFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binderW * 0.42, L.spineH * 0.56, 0.005 * S, 0.002 * S, 1, 2.6));
  const spineLabelFrame = markNamedPart(makeMesh('binder_spine_label_frame', spineFrameGeo, matSteel));
  spineLabelFrame.position.set(-0.012 * S, L.spineH * 0.5, spineOuterZ - 0.002 * S);
  animGroup.add(spineLabelFrame);
  spineFrameGeo.dispose();

  const matSpineDecal = makeCanvasDecal('mat_binder_spine_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.cover;
    ctx2d.fillRect(16, 16, 42, h - 32);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('04', 37, h * 0.5, 36);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('ARCHIVE · A-Z', 74, h * 0.5, w - 92);
  }, { width: 256, height: 96, roughness: 0.55, metalness: 0.02 });
  mountSurfaceDecal('binder_spine_label_decal', spineLabelFrame, matSpineDecal, [L.binderW * 0.38, L.spineH * 0.44], {
    face: '-z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const grommetCollarGeo = new THREE.CylinderGeometry(L.rGrommet * 1.18, L.rGrommet * 1.24, 0.006 * S, 16);
  const grommetCollar = makeMesh('binder_finger_collar', grommetCollarGeo, matBrass);
  grommetCollar.rotation.x = Math.PI / 2;
  grommetCollar.position.set(L.binderW * 0.30, L.spineH * 0.5, spineOuterZ - 0.001 * S);
  animGroup.add(grommetCollar);
  grommetCollarGeo.dispose();

  const grommetRingGeo = new THREE.TorusGeometry(L.rGrommet * 0.86, 0.0032 * S, 8, 18);
  const grommetRing = markNamedPart(makeMesh('binder_finger_ring', grommetRingGeo, matSteel));
  grommetRing.position.set(L.binderW * 0.30, L.spineH * 0.5, spineOuterZ - 0.004 * S);
  animGroup.add(grommetRing);
  grommetRingGeo.dispose();

  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.012 * S, 0.005 * S, 0.003 * S, 1, 2.5));
  const spineLedBezel = makeMesh('binder_spine_led_bezel', ledBezelGeo, matSteel);
  spineLedBezel.position.set(-L.binderW * 0.32, L.spineH * 0.5, spineOuterZ - 0.0015 * S);
  animGroup.add(spineLedBezel);
  ledBezelGeo.dispose();

  const ledPillGeo = makeRoundedBox(0.014 * S, 0.005 * S, 0.004 * S, 0.002 * S, 1, 2.4);
  const spineLedPill = makeMesh('binder_spine_led_pill', ledPillGeo, matLed, false);
  spineLedPill.position.set(-L.binderW * 0.32, L.spineH * 0.5, spineOuterZ - 0.0038 * S);
  animGroup.add(spineLedPill);
  ledPillGeo.dispose();

  // 3. Back Corner Protectors
  const cornerGuardPts = [
    [-0.018 * S, -0.018 * S],
    [0.018 * S, -0.018 * S],
    [0.018 * S, 0.018 * S],
    [0.004 * S, 0.018 * S],
    [-0.018 * S, -0.004 * S]
  ];
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    cornerGuardPts, L.coverThick + 0.005 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const cg = makeMesh(`binder_back_corner_${sx > 0 ? 'l' : 'r'}`, cornerGuardGeo, matBrass);
    cg.position.set(sx * (L.binderW * 0.5 - 0.014 * S), L.coverThick * 0.5, L.binderD * 0.5 - 0.014 * S);
    cg.rotation.y = sx > 0 ? Math.PI : Math.PI * 0.5;
    animGroup.add(cg);
  }

  // 4. Interior 3-Ring Steel Mechanism (Spine Rail, Rivets, Release Tabs, 3 Rings & Collars)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binderW * 0.84, 0.007 * S, 0.022 * S, 0.0025 * S, 1, 2.6));
  const ringRail = markNamedPart(makeMesh('binder_ring_plate', railGeo, matSteel));
  ringRail.position.set(0, L.coverThick + 0.005 * S, L.ringRailZ);
  animGroup.add(ringRail);
  railGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rivet = makeMesh(`binder_rivet_${tag}`, rivetGeo, matBrass);
    rivet.position.set(sx * L.binderW * 0.36, L.coverThick + 0.0085 * S, L.ringRailZ);
    animGroup.add(rivet);

    const tab = markNamedPart(makeMesh(`binder_release_tab_${tag}`, tabGeo, matSteel));
    tab.position.set(sx * (L.binderW * 0.432), L.coverThick + 0.011 * S, L.ringRailZ);
    tab.rotation.z = sx * -0.45;
    animGroup.add(tab);
  }
  rivetGeo.dispose();
  tabGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0036 * S, 8, 22);
  const collarGeo = new THREE.CylinderGeometry(0.006 * S, 0.0075 * S, 0.007 * S, 8);
  const ringXs = [-L.binderW * 0.27, 0, L.binderW * 0.27];
  for (const [idx, rx] of ringXs.entries()) {
    const ringMesh = markNamedPart(makeMesh(`binder_ring_${idx + 1}`, ringGeo, matSteel));
    ringMesh.rotation.y = Math.PI / 2;
    ringMesh.position.set(rx, L.coverThick + 0.007 * S + L.rRing * 0.92, L.ringRailZ + L.rRing * 0.24);
    animGroup.add(ringMesh);

    const collar = makeMesh(`binder_ring_collar_${idx + 1}`, collarGeo, matBrass);
    collar.position.set(rx, L.coverThick + 0.008 * S, L.ringRailZ);
    animGroup.add(collar);
  }
  ringGeo.dispose();
  collarGeo.dispose();

  // 5. Punched Loose-Leaf Paper Stack & Top Dossier Page Decal
  const paperZ = L.ringRailZ + L.rRing * 0.30 + L.paperD * 0.5 - 0.014 * S;
  const paperGeo = makeRoundedBox(L.paperW, L.paperH, L.paperD, 0.002 * S, 1, 2.8);
  const paperStack = markNamedPart(makeMesh('binder_paper_stack', paperGeo, matPaper));
  paperStack.position.set(0, L.coverThick + 0.003 * S + L.paperH * 0.5, paperZ);
  animGroup.add(paperStack);
  paperGeo.dispose();

  const matPageDecal = makeCanvasDecal('mat_binder_page_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FBF7EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.cover;
    ctx2d.fillRect(28, 56, w - 56, 36);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PROJECT DOSSIER · Q4', 42, 74, w - 84);
    ctx2d.strokeStyle = '#C6D4E1';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 9; i++) {
      const ly = 128 + i * 36;
      ctx2d.beginPath();
      ctx2d.moveTo(42, ly);
      ctx2d.lineTo(w - 42, ly);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#E08B8B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(86, 108);
    ctx2d.lineTo(86, h - 36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A4654';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('[x] Hardware Specs Verified', 98, 120, w - 150);
    ctx2d.fillText('[x] Ring Mechanism Check', 98, 156, w - 150);
    ctx2d.fillText('[x] Archival Index Logged', 98, 192, w - 150);
    ctx2d.save();
    ctx2d.translate(w * 0.72, h * 0.78);
    ctx2d.rotate(-0.18);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(-72, -24, 144, 48);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('APPROVED', 0, 2, 132);
    ctx2d.restore();
    ctx2d.fillStyle = '#D5CFC2';
    for (const hx of [w * 0.22, w * 0.50, w * 0.78]) {
      ctx2d.beginPath();
      ctx2d.arc(hx, 26, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 512, height: 512, roughness: 0.82, metalness: 0.0 });
  mountSurfaceDecal('binder_page_top_decal', paperStack, matPageDecal, [L.paperW * 0.90, L.paperD * 0.88], {
    face: '+y',
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  // 6. Optional Color-Coded Index Tab Dividers
  if (hasTabDividers) {
    const tabMats = [matTabA, matTabB, matTabC, matTabD];
    const tabW = L.paperW * 0.19;
    const tabD = 0.024 * S;
    const tabGeo = makeRoundedBox(tabW, 0.0024 * S, tabD, 0.001 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
      const tx = (-0.34 + i * 0.227) * L.paperW;
      const ty = L.coverThick + 0.005 * S + L.paperH * (0.22 + i * 0.20);
      const tz = paperZ + L.paperD * 0.5 + tabD * 0.34;
      const tabMesh = markNamedPart(makeMesh(`binder_index_tab_${i + 1}`, tabGeo, tabMats[i]));
      tabMesh.position.set(tx, ty, tz);
      animGroup.add(tabMesh);
    }
    tabGeo.dispose();
  }

  // 7. Hinged Front Cover (lid_pivot at upper-rear spine edge, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.72, 0, 0] });

  const frontCoverGeo = makeRoundedBox(L.binderW, L.coverThick, L.binderD, 0.004 * S, 2, 2.45);
  const frontCover = markNamedPart(makeMesh('binder_front_cover', frontCoverGeo, matCover));
  frontCover.position.set(0, 0, L.binderD * 0.5);
  lidOffset.add(frontCover);
  frontCoverGeo.dispose();

  for (const sx of [-1, 1]) {
    const fcg = makeMesh(`binder_front_corner_${sx > 0 ? 'l' : 'r'}`, cornerGuardGeo, matBrass);
    fcg.position.set(sx * (L.binderW * 0.5 - 0.014 * S), 0, L.binderD - 0.014 * S);
    fcg.rotation.y = sx > 0 ? Math.PI : Math.PI * 0.5;
    lidOffset.add(fcg);
  }
  cornerGuardGeo.dispose();

  const frontFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binderW * 0.58, 0.0045 * S, L.binderD * 0.36, 0.002 * S, 1, 2.5));
  const frontLabelFrame = markNamedPart(makeMesh('binder_front_label_frame', frontFrameGeo, matSteel));
  frontLabelFrame.position.set(0, L.coverThick * 0.5 + 0.0018 * S, L.binderD * 0.44);
  lidOffset.add(frontLabelFrame);
  frontFrameGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_binder_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.cover;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.cover;
    ctx2d.fillRect(28, 30, w - 56, 52);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OFFICE ARCHIVE', w * 0.5, 56, w - 72);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('OPERATIONS & RECORDS', w * 0.5, 124, w - 64);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(48, 166);
    ctx2d.lineTo(w - 48, 166);
    ctx2d.moveTo(48, 202);
    ctx2d.lineTo(w - 48, 202);
    ctx2d.stroke();
  }, { width: 512, height: 256, roughness: 0.52, metalness: 0.02 });
  mountSurfaceDecal('binder_front_label_decal', frontLabelFrame, matFrontDecal, [L.binderW * 0.53, L.binderD * 0.31], {
    face: '+y',
    surfaceOffset: 0.0022 * S,
    parent: lidOffset
  });

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const frontClasp = markNamedPart(makeMesh('binder_front_clasp', claspGeo, matBrass));
  frontClasp.position.set(0, -0.004 * S, L.binderD + 0.004 * S);
  lidOffset.add(frontClasp);
  claspGeo.dispose();

  const claspPipGeo = new THREE.SphereGeometry(0.0038 * S, 8, 6);
  const claspPip = makeMesh('binder_clasp_led', claspPipGeo, matLed, false);
  claspPip.position.set(0, -0.004 * S, L.binderD + 0.0105 * S);
  lidOffset.add(claspPip);
  claspPipGeo.dispose();

  if (hasTabDividers) {
    const pocketGeo = makeRoundedBox(L.binderW * 0.72, 0.0024 * S, L.binderD * 0.34, 0.001 * S, 1, 2.5);
    const insidePocket = markNamedPart(makeMesh('binder_inside_pocket', pocketGeo, matLining));
    insidePocket.position.set(0, -L.coverThick * 0.5 - 0.0018 * S, L.binderD * 0.72);
    lidOffset.add(insidePocket);
    pocketGeo.dispose();

    const cardGeo = makeRoundedBox(L.binderW * 0.28, 0.002 * S, L.binderD * 0.16, 0.0008 * S, 1, 2.5);
    const memoCard = makeMesh('binder_pocket_card', cardGeo, matTabB);
    memoCard.position.set(-L.binderW * 0.14, -L.coverThick * 0.5 - 0.0034 * S, L.binderD * 0.56);
    memoCard.rotation.y = 0.08;
    lidOffset.add(memoCard);
    cardGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.coverThick + L.paperH + 0.005 * S, paperZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.coverThick * 0.5, L.binderD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_ring_binder',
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