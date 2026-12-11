// Asset: ring_binder | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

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
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_container', 'document_storage', 'customizable_colorway'],
  sceneTags: ['office', 'binder', 'stationery', 'folder', 'document', 'desk_prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the inner paper stack for placing loose notes, sticky pads, or flat desk pickups',
    top_stack: 'Top center of the front cover for stacking pens, notebooks, or small office props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_studio',
      options: ['cobalt_studio', 'executive_leather', 'sage_archive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spineThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.085,
      min: 0.055,
      max: 0.125,
      step: 0.01
    },
    hasDividerTabs: {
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
      label: 'Cobalt Studio Binder',
      values: { colorway: 'cobalt_studio', accentColor: '', spineThickness: 0.085, hasDividerTabs: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Archive Folder',
      values: { colorway: 'sage_archive', accentColor: '', spineThickness: 0.055, hasDividerTabs: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Open Executive Binder',
      values: { colorway: 'executive_leather', accentColor: '', spineThickness: 0.125, hasDividerTabs: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Smart Index Night Mode',
      values: { colorway: 'cobalt_studio', accentColor: '#00E5FF', spineThickness: 0.095, hasDividerTabs: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Leather Folio Binder',
      values: { colorway: 'executive_leather', accentColor: '#FF9E2C', spineThickness: 0.105, hasDividerTabs: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'office_desk_organizer',
    'spiral_notebook',
    'desktop_tape_dispenser',
    'file_storage_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_studio', 'executive_leather', 'sage_archive'], 'cobalt_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spineThickness = clamp(options.spineThickness, 0.055, 0.125, 0.085);
  const hasDividerTabs = options.hasDividerTabs !== undefined ? Boolean(options.hasDividerTabs) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, spineThickness, hasDividerTabs, openAmount, nightMode, scale: S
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
    cobalt_studio:     { cover: '#2B5EA8', lining: '#DCE6F2', paper: '#F7F3E8', steel: '#C4CFD9', hardware: '#3B4452', clasp: '#224982', glow: '#00E5FF' },
    executive_leather: { cover: '#5E3824', lining: '#E8DBC8', paper: '#F6EFE0', steel: '#C8CED6', hardware: '#D4A24C', clasp: '#442616', glow: '#FF9E2C' },
    sage_archive:      { cover: '#3D6B58', lining: '#E2ECE6', paper: '#F7F4EA', steel: '#BFCAD4', hardware: '#48525C', clasp: '#2C4F40', glow: '#5CE6A0' }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_studio;
  const glowHex = resolveHex(accentColor, pal.glow);

  const binderW = 0.34 * S;
  const binderD = 0.275 * S;
  const spineH = spineThickness * S;
  const boardT = 0.010 * S;
  const innerH = Math.max(0.024 * S, spineH - boardT * 2);
  const spineZ = -binderD * 0.5;
  const frontZ = binderD * 0.5;
  const lidHingeY = spineH - boardT * 0.5;
  const lidHingeZ = spineZ + boardT * 0.5;
  const rRing = Math.max(0.0095 * S, (innerH - 0.016 * S) / 1.92);
  const rRingTube = 0.0036 * S;
  const ringBaseY = boardT + 0.005 * S;
  const ringRailZ = spineZ + 0.026 * S;
  const paperW = binderW * 0.85;
  const paperD = binderD * 0.81;
  const paperH = Math.max(0.012 * S, innerH * 0.52);
  const labelW = binderW * 0.42;
  const labelH = Math.max(0.028 * S, spineH * 0.58);
  const rPull = Math.min(0.012 * S, spineH * 0.22);

  const L = strictLayout({
    S, binderW, binderD, spineH, boardT, innerH, spineZ, frontZ,
    lidHingeY, lidHingeZ, rRing, rRingTube, ringBaseY, ringRailZ,
    paperW, paperD, paperH, labelW, labelH, rPull,
    hasDividerTabs: hasDividerTabs ? 1 : 0
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matCover = makeMat('mat_binder_cover', 'primary_surface', {
    color: pal.cover, roughness: 0.72, metalness: 0.02, microKind: 'leather'
  });
  const matLining = makeMat('mat_binder_lining', 'secondary_trim', {
    color: pal.lining, roughness: 0.85, metalness: 0.0
  });
  const matPaper = makeMat('mat_binder_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_binder_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matHardware = makeMat('mat_binder_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matClasp = makeMat('mat_binder_clasp', 'secondary_trim', {
    color: pal.clasp, roughness: 0.58, metalness: 0.04, microKind: 'leather'
  });
  const matGlass = makeMat('mat_binder_label_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_binder_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const TAB_COLORS = ['#E05A47', '#E8A838', '#3EA875', '#3B82C4', '#8661C1'];
  const tabMats = TAB_COLORS.map((hex, idx) =>
    makeMat(`mat_binder_tab_${idx + 1}`, 'cloth_accent', { color: hex, roughness: 0.46, metalness: 0.02 })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_studio;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_binder_cover) matByName.mat_binder_cover.color.set(p.cover);
    if (matByName.mat_binder_lining) matByName.mat_binder_lining.color.set(p.lining);
    if (matByName.mat_binder_paper) matByName.mat_binder_paper.color.set(p.paper);
    if (matByName.mat_binder_steel) matByName.mat_binder_steel.color.set(p.steel);
    if (matByName.mat_binder_hardware) matByName.mat_binder_hardware.color.set(p.hardware);
    if (matByName.mat_binder_clasp) matByName.mat_binder_clasp.color.set(p.clasp);
    if (matByName.mat_binder_glow) {
      matByName.mat_binder_glow.color.set(g);
      setDayEmissive(matByName.mat_binder_glow, g, 0.16);
      setNightEmissive(matByName.mat_binder_glow, g, 1.35);
    }
  });

  // 1. Back cover, inner endpaper, and rounded spine
  const backCoverGeo = makeRoundedBox(L.binderW, L.boardT, L.binderD, 0.004 * S, 2, smooth);
  const backCover = markNamedPart(makeMesh('binder_back_cover', backCoverGeo, matCover));
  backCover.position.set(0, L.boardT * 0.5, 0);
  animGroup.add(backCover);
  backCoverGeo.dispose();

  const backLiningGeo = makeRoundedBox(L.binderW - 0.018 * S, 0.003 * S, L.binderD - 0.018 * S, 0.0012 * S, 1, 2.5);
  const backLining = makeMesh('binder_back_lining', backLiningGeo, matLining);
  backLining.position.set(0, L.boardT + 0.0015 * S, 0.004 * S);
  animGroup.add(backLining);
  backLiningGeo.dispose();

  const spineGeo = makeRoundedBox(L.binderW, L.spineH, L.boardT * 1.45, 0.005 * S, 2, smooth);
  const spineMesh = markNamedPart(makeMesh('binder_spine', spineGeo, matCover));
  spineMesh.position.set(0, L.spineH * 0.5, L.spineZ + L.boardT * 0.55);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // Metal corner guards on back cover (+Z fore-edge corners)
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.boardT + 0.004 * S, 0.028 * S, 0.003 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const corner = makeMesh(`binder_back_corner_${tag}`, cornerCapGeo, matHardware);
    corner.position.set(sgn * (L.binderW * 0.5 - 0.012 * S), L.boardT * 0.5, L.frontZ - 0.012 * S);
    animGroup.add(corner);
  }
  cornerCapGeo.dispose();

  // 2. Spine back details (-Z hero view: recessed label pocket, printed label, finger-pull grommet, status LED)
  const spineLabelFrameGeo = makeRecessedPanel(L.labelW, L.labelH, 0.008 * S, 0.006 * S, 0.004 * S, 0.0018 * S, { upAxis: '-z' });
  const spineLabelFrame = markNamedPart(makeMesh('binder_spine_label_frame', spineLabelFrameGeo, matClasp));
  spineLabelFrame.position.set(0, L.spineH * 0.5, L.spineZ - 0.0045 * S);
  animGroup.add(spineLabelFrame);
  spineLabelFrameGeo.dispose();

  const matSpineDecal = makeCanvasDecal('mat_binder_spine_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FBF8F0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B5EA8';
    ctx2d.fillRect(0, 0, 26, h);
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E2530';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCHIVE · VOL. 01', w * 0.53, h * 0.42, w - 68);
    ctx2d.fillStyle = '#5B6778';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('PROJECT RECORDS 2026', w * 0.53, h * 0.74, w - 68);
  }, { width: 512, height: 128, roughness: 0.65, metalness: 0.0, transparent: false });

  mountSurfaceDecal('binder_spine_label_decal', spineLabelFrame, matSpineDecal, [L.labelW - 0.014 * S, L.labelH - 0.012 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.004 * S,
    surfaceOffset: 0.0012 * S,
    parent: animGroup
  });

  const labelGlassGeo = makeRoundedBox(L.labelW - 0.012 * S, L.labelH - 0.010 * S, 0.002 * S, 0.0008 * S, 1, 2.5);
  const labelGlass = makeMesh('binder_spine_label_glass', labelGlassGeo, matGlass, false);
  labelGlass.position.set(0, L.spineH * 0.5, L.spineZ - 0.0085 * S);
  animGroup.add(labelGlass);
  labelGlassGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(L.rPull, 0.0032 * S, 8, 16);
  const pullRing = markNamedPart(makeMesh('binder_spine_pull_ring', pullRingGeo, matSteel));
  pullRing.position.set(L.binderW * 0.34, L.spineH * 0.5, L.spineZ - 0.002 * S);
  animGroup.add(pullRing);
  pullRingGeo.dispose();

  const pullHoleGeo = new THREE.CylinderGeometry(L.rPull * 0.85, L.rPull * 0.85, 0.004 * S, 12);
  pullHoleGeo.rotateX(Math.PI * 0.5);
  const pullHole = makeMesh('binder_spine_pull_hole', pullHoleGeo, matHardware);
  pullHole.position.set(L.binderW * 0.34, L.spineH * 0.5, L.spineZ - 0.0005 * S);
  animGroup.add(pullHole);
  pullHoleGeo.dispose();

  const spineLedGeo = makeRoundedBox(0.036 * S, 0.008 * S, 0.005 * S, 0.002 * S, 1, 2.5);
  const spineLed = makeMesh('binder_spine_status_led', spineLedGeo, matGlow, false);
  spineLed.position.set(-L.binderW * 0.34, L.spineH * 0.5, L.spineZ - 0.003 * S);
  animGroup.add(spineLed);
  spineLedGeo.dispose();

  // 3. Three-ring metal mechanism (spine rail, rivets, twin release levers, 3 D-rings)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binderW * 0.84, 0.006 * S, 0.024 * S, 0.002 * S, 1, 2.8));
  const railMesh = markNamedPart(makeMesh('binder_ring_rail', railGeo, matSteel));
  railMesh.position.set(0, L.ringBaseY, L.ringRailZ);
  animGroup.add(railMesh);
  railGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
  const leverPts = [
    [-0.008 * S, -0.003 * S], [0.008 * S, -0.003 * S],
    [0.011 * S, 0.014 * S], [0.0, 0.020 * S], [-0.011 * S, 0.014 * S]
  ];
  const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leverPts, 0.004 * S, 0.0012 * S, {
    axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1
  }));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rivet = makeMesh(`binder_rail_rivet_${tag}`, rivetGeo, matHardware);
    rivet.position.set(sgn * L.binderW * 0.38, L.ringBaseY + 0.0035 * S, L.ringRailZ);
    animGroup.add(rivet);

    const lever = markNamedPart(makeMesh(`binder_release_lever_${tag}`, leverGeo, matSteel));
    lever.position.set(sgn * (L.binderW * 0.435), L.ringBaseY + 0.003 * S, L.ringRailZ);
    lever.rotation.z = -sgn * 0.32;
    animGroup.add(lever);
  }
  rivetGeo.dispose();
  leverGeo.dispose();

  const dRingPts = [
    [0, 0, -0.003 * S],
    [0, L.rRing * 0.88, -0.003 * S],
    [0, L.rRing * 1.72, 0.004 * S],
    [0, L.rRing * 1.84, L.rRing * 0.92],
    [0, L.rRing * 0.95, L.rRing * 1.42],
    [0, L.rRing * 0.14, L.rRing * 1.02],
    [0, 0, L.rRing * 0.32]
  ];
  const dRingGeo = makeTaperedTube(dRingPts, L.rRingTube, 20, 8, { closed: true });
  for (const [idx, rx] of [-L.binderW * 0.30, 0, L.binderW * 0.30].entries()) {
    const ring = markNamedPart(makeMesh(`binder_ring_${idx + 1}`, dRingGeo, matSteel));
    ring.position.set(rx, L.ringBaseY + 0.001 * S, L.ringRailZ);
    animGroup.add(ring);
  }
  dRingGeo.dispose();

  // 4. Interior paper stack with printed top page decal
  const paperBaseY = L.boardT + 0.0035 * S;
  const paperStackGeo = makeRoundedBox(L.paperW, L.paperH, L.paperD, 0.0025 * S, 1, 2.8);
  const paperStack = markNamedPart(makeMesh('binder_paper_stack', paperStackGeo, matPaper));
  paperStack.position.set(0, paperBaseY + L.paperH * 0.5, 0.010 * S);
  animGroup.add(paperStack);
  paperStackGeo.dispose();

  const midSheetGeo = makeRoundedBox(L.paperW + 0.003 * S, 0.0022 * S, L.paperD + 0.003 * S, 0.0008 * S, 1, 2.6);
  const midSheet = makeMesh('binder_paper_sheet_mid', midSheetGeo, matLining);
  midSheet.position.set(0, paperBaseY + L.paperH * 0.52, 0.011 * S);
  animGroup.add(midSheet);
  midSheetGeo.dispose();

  const matPageDecal = makeCanvasDecal('mat_binder_page_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF6EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B5EA8';
    ctx2d.fillRect(36, 40, w - 72, 46);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('QUARTERLY BRIEF · INDEX', 54, 63, w - 108);
    ctx2d.strokeStyle = '#C9D3DF';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const y = 126 + i * 42;
      ctx2d.beginPath();
      ctx2d.moveTo(48, y);
      ctx2d.lineTo(w - 48, y);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#3EA875';
    ctx2d.fillRect(54, 108, 18, 18);
    ctx2d.fillStyle = '#E8A838';
    ctx2d.fillRect(54, 150, 18, 18);
    ctx2d.fillStyle = '#3B82C4';
    ctx2d.fillRect(54, 192, 18, 18);
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0, transparent: false });

  mountSurfaceDecal('binder_top_page_decal', paperStack, matPageDecal, [L.paperW * 0.86, L.paperD * 0.84], {
    face: '+y',
    surfaceOffset: 0.0018 * S,
    parent: animGroup
  });

  // 5. Optional colorful stepped divider tabs + side pen loop & stylus click pen
  if (hasDividerTabs) {
    const tabW = L.paperW * 0.165;
    const tabD = 0.022 * S;
    const tabGeo = makeRoundedBox(tabW, 0.003 * S, tabD, 0.0012 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
      const frac = (i - 2) / 2;
      const tx = frac * (L.paperW * 0.36);
      const ty = paperBaseY + L.paperH * (0.20 + i * 0.16);
      const tab = makeMesh(`binder_divider_tab_${i + 1}`, tabGeo, tabMats[i]);
      tab.position.set(tx, ty, 0.010 * S + L.paperD * 0.5 + tabD * 0.32);
      animGroup.add(tab);
    }
    tabGeo.dispose();

    const loopGeo = new THREE.TorusGeometry(0.010 * S, 0.0028 * S, 8, 14);
    const penLoop = markNamedPart(makeMesh('binder_pen_loop', loopGeo, matClasp));
    penLoop.position.set(L.binderW * 0.5 + 0.007 * S, L.boardT + 0.010 * S, 0.0);
    animGroup.add(penLoop);
    loopGeo.dispose();

    const penLen = 0.165 * S;
    const penBarrelGeo = makeLatheProfile([
      [0, 0], [0.0068 * S, 0.004 * S], [0.0072 * S, penLen * 0.78],
      [0.0032 * S, penLen * 0.94], [0, penLen]
    ], 10);
    penBarrelGeo.rotateX(Math.PI * 0.5);
    const penBarrel = markNamedPart(makeMesh('binder_pen_barrel', penBarrelGeo, matClasp));
    penBarrel.position.set(L.binderW * 0.5 + 0.011 * S, L.boardT + 0.010 * S, -penLen * 0.45);
    animGroup.add(penBarrel);
    penBarrelGeo.dispose();

    const penTipGeo = makeLatheProfile([[0, 0], [0.0042 * S, 0.002 * S], [0.0012 * S, 0.018 * S], [0, 0.020 * S]], 8);
    penTipGeo.rotateX(Math.PI * 0.5);
    const penTip = makeMesh('binder_pen_tip', penTipGeo, matSteel);
    penTip.position.set(L.binderW * 0.5 + 0.011 * S, L.boardT + 0.010 * S, penLen * 0.45);
    animGroup.add(penTip);
    penTipGeo.dispose();

    const penClipGeo = makeRoundedBox(0.003 * S, 0.004 * S, 0.044 * S, 0.001 * S, 1, 2.5);
    const penClip = makeMesh('binder_pen_clip', penClipGeo, matSteel);
    penClip.position.set(L.binderW * 0.5 + 0.018 * S, L.boardT + 0.010 * S, -penLen * 0.28);
    animGroup.add(penClip);
    penClipGeo.dispose();
  }

  // 6. Articulated front cover on zeroed lid_pivot (upper-rear spine hinge, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-125, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.75, 0, 0] });

  const coverCenterZ = L.binderD * 0.5 - L.boardT * 0.5;
  const frontCoverGeo = makeRoundedBox(L.binderW, L.boardT, L.binderD, 0.004 * S, 2, smooth);
  const frontCover = markNamedPart(makeMesh('binder_front_cover', frontCoverGeo, matCover));
  frontCover.position.set(0, 0, coverCenterZ);
  lidOffset.add(frontCover);
  frontCoverGeo.dispose();

  const frontLiningGeo = makeRoundedBox(L.binderW - 0.018 * S, 0.003 * S, L.binderD - 0.018 * S, 0.0012 * S, 1, 2.5);
  const frontLining = makeMesh('binder_front_lining', frontLiningGeo, matLining);
  frontLining.position.set(0, -L.boardT * 0.5 - 0.0015 * S, coverCenterZ + 0.002 * S);
  lidOffset.add(frontLining);
  frontLiningGeo.dispose();

  const pocketGeo = makeRoundedBox(L.binderW * 0.86, 0.0035 * S, L.binderD * 0.34, 0.0015 * S, 1, 2.5);
  const innerPocket = makeMesh('binder_inner_pocket', pocketGeo, matClasp);
  innerPocket.position.set(0, -L.boardT * 0.5 - 0.0045 * S, coverCenterZ + L.binderD * 0.24);
  lidOffset.add(innerPocket);
  pocketGeo.dispose();

  const cardGeo = makeRoundedBox(L.binderW * 0.34, 0.002 * S, L.binderD * 0.24, 0.0008 * S, 1, 2.5);
  const pocketCard = makeMesh('binder_pocket_card', cardGeo, matPaper);
  pocketCard.position.set(-L.binderW * 0.14, -L.boardT * 0.5 - 0.0032 * S, coverCenterZ + L.binderD * 0.08);
  pocketCard.rotation.y = 0.08;
  lidOffset.add(pocketCard);
  cardGeo.dispose();

  const frontCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.boardT + 0.004 * S, 0.028 * S, 0.003 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const corner = makeMesh(`binder_front_corner_${tag}`, frontCornerGeo, matHardware);
    corner.position.set(sgn * (L.binderW * 0.5 - 0.012 * S), 0, L.binderD - L.boardT * 0.5 - 0.012 * S);
    lidOffset.add(corner);
  }
  frontCornerGeo.dispose();

  // Front cover title plaque + crisp 512px printed title badge
  const plaqueW = L.binderW * 0.62;
  const plaqueD = L.binderD * 0.34;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, 0.004 * S, plaqueD, 0.002 * S, 1, 2.6));
  const coverPlaque = markNamedPart(makeMesh('binder_cover_plaque', plaqueGeo, matClasp));
  coverPlaque.position.set(0, L.boardT * 0.5 + 0.0018 * S, coverCenterZ - 0.010 * S);
  lidOffset.add(coverPlaque);
  plaqueGeo.dispose();

  const matCoverDecal = makeCanvasDecal('mat_binder_cover_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF7F0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#1E2530';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RING BINDER', w * 0.5, h * 0.38, w - 64);
    ctx2d.fillStyle = '#526072';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('SECTIONS 01 – 05 · OFFICE ARCHIVE', w * 0.5, h * 0.68, w - 64);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.0, transparent: false });

  mountSurfaceDecal('binder_cover_title_decal', coverPlaque, matCoverDecal, [plaqueW * 0.90, plaqueD * 0.86], {
    face: '+y',
    surfaceOffset: 0.0016 * S,
    parent: lidOffset
  });

  // Front magnetic clasp tab + localized status LED affordance
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.boardT * 1.4, 0.016 * S, 0.004 * S, 1, 2.6));
  const frontClasp = markNamedPart(makeMesh('binder_front_clasp', claspGeo, matClasp));
  frontClasp.position.set(0, -L.boardT * 0.35, L.binderD - L.boardT * 0.25);
  lidOffset.add(frontClasp);
  claspGeo.dispose();

  const claspLedGeo = makeRoundedBox(0.018 * S, 0.005 * S, 0.005 * S, 0.0015 * S, 1, 2.5);
  const claspLed = makeMesh('binder_clasp_led', claspLedGeo, matGlow, false);
  claspLed.position.set(0, -L.boardT * 0.35, L.binderD - L.boardT * 0.25 + 0.0085 * S);
  lidOffset.add(claspLed);
  claspLedGeo.dispose();

  // 7. Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, paperBaseY + L.paperH + 0.002 * S, 0.010 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.boardT * 0.5 + 0.004 * S, coverCenterZ], [0, 0, 0], {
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