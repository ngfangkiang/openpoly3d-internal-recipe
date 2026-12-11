// Asset: fortune_slip_drawer_box | Pack: holiday | OpenPoly3D V1.0 Recipe
// Traditional festival fortune slip (omikuji) drawer cabinet with sliding prismatic drawers,
// folded paper slips, miniature shrine signboard lantern, and optional bamboo shaker kit.

export const meta = {
  id: 'fortune_slip_drawer_box',
  name: 'Fortune Slip Drawer Box',
  pack: 'holiday',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['holiday', 'festival', 'shrine', 'fortune', 'omikuji', 'drawer', 'cabinet', 'prop', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the active sliding fortune drawer for fortune slips or lucky charms',
    top_stack: 'Center-front of the top deck for placing talismans, incense, or small festival props',
    slot_1: 'Right-side top deck pedestal for a fortune stick shaker cylinder or offering cup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vermilion_shrine',
      options: ['vermilion_shrine', 'hinoki_temple', 'midnight_lacquer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.58,
      max: 0.98,
      step: 0.04
    },
    drawerRows: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasShakerKit: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Vermilion Shrine Box',
      values: {
        colorway: 'vermilion_shrine',
        accentColor: '',
        cabinetWidth: 0.76,
        drawerRows: 3,
        hasShakerKit: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Hinoki Drawer Box',
      values: {
        colorway: 'hinoki_temple',
        accentColor: '',
        cabinetWidth: 0.58,
        drawerRows: 2,
        hasShakerKit: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Festival Fortune Cabinet',
      values: {
        colorway: 'vermilion_shrine',
        accentColor: '',
        cabinetWidth: 0.98,
        drawerRows: 4,
        hasShakerKit: true,
        openAmount: 0.8,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Midnight Lantern Shrine Box',
      values: {
        colorway: 'midnight_lacquer',
        accentColor: '#FF9E2C',
        cabinetWidth: 0.80,
        drawerRows: 3,
        hasShakerKit: true,
        openAmount: 0.6,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Tall Open-Drawer Temple Box',
      values: {
        colorway: 'hinoki_temple',
        accentColor: '#FF3B6B',
        cabinetWidth: 0.88,
        drawerRows: 4,
        hasShakerKit: false,
        openAmount: 0.4,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'shrine_offering_box',
    'paper_festival_lantern',
    'wooden_prayer_plaque_stand',
    'fortune_bamboo_shaker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeFlaredRoof, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vermilion_shrine', 'hinoki_temple', 'midnight_lacquer'], 'vermilion_shrine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.58, 0.98, 0.76);
  const drawerRows = clampInt(options.drawerRows, 2, 4, 3);
  const hasShakerKit = options.hasShakerKit !== undefined ? Boolean(options.hasShakerKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, drawerRows, hasShakerKit, openAmount, nightMode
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
    vermilion_shrine: {
      lacquer: '#B8322A',
      wood: '#A87646',
      trim: '#3A2820',
      brass: '#D8A84E',
      iron: '#3B4048',
      paper: '#F5EBD6',
      cord: '#C93B4B',
      glow: '#FF9E2C'
    },
    hinoki_temple: {
      lacquer: '#B6844E',
      wood: '#CFA26C',
      trim: '#4A3423',
      brass: '#C4964C',
      iron: '#3F4248',
      paper: '#F7F0E0',
      cord: '#C93B4B',
      glow: '#FF9E2C'
    },
    midnight_lacquer: {
      lacquer: '#283142',
      wood: '#5E4637',
      trim: '#1C2029',
      brass: '#E2B652',
      iron: '#313640',
      paper: '#F2E8D5',
      cord: '#D94352',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vermilion_shrine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const footH = 0.070 * S;
  const plinthH = 0.044 * S;
  const cabBotY = footH + plinthH;
  const cabW = cabinetWidth * S;
  const cabD = 0.44 * S;
  const frameBorder = 0.042 * S;
  const rowH = 0.140 * S;
  const drawerCols = 3;
  const cabH = drawerRows * rowH + frameBorder * 2;
  const cabCenterY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const recessDepth = cabD - 0.052 * S;
  const bayW = cabW - frameBorder * 2;
  const bayH = drawerRows * rowH;
  const cellW = bayW / drawerCols;
  const drawerFrontD = 0.022 * S;
  const drawerFrontZ = cabD * 0.5 + 0.006 * S;
  const maxSlide = 0.24 * S;
  const corniceH = 0.024 * S;
  const topSlabH = 0.028 * S;
  const topDeckY = cabTopY + corniceH + topSlabH;
  const signW = Math.min(cabW * 0.52, 0.42 * S);
  const signPostH = 0.215 * S;
  const signZ = -cabD * 0.5 + 0.058 * S;
  const lanternX = cabW * 0.36;
  const lanternZ = 0.025 * S;
  const shakerX = -cabW * 0.26;
  const shakerZ = 0.032 * S;
  const dishX = -cabW * 0.03;
  const dishZ = 0.088 * S;

  const L = strictLayout({
    S, footH, plinthH, cabBotY, cabW, cabD, frameBorder, rowH, drawerCols,
    cabH, cabCenterY, cabTopY, recessDepth, bayW, bayH, cellW,
    drawerFrontD, drawerFrontZ, maxSlide, corniceH, topSlabH, topDeckY,
    signW, signPostH, signZ, lanternX, lanternZ, shakerX, shakerZ, dishX, dishZ
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matLacquer = makeMat('mat_fortune_lacquer', 'primary_surface', {
    color: pal.lacquer,
    roughness: 0.44,
    metalness: 0.04,
    clearcoat: 0.28,
    clearcoatRoughness: 0.32,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_fortune_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matTrim = makeMat('mat_fortune_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_fortune_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_fortune_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matPaper = makeMat('mat_fortune_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.88,
    metalness: 0.0
  });
  const matCord = makeMat('mat_fortune_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matLanternGlow = makeMat('mat_fortune_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vermilion_shrine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fortune_lacquer) matByName.mat_fortune_lacquer.color.set(p.lacquer);
    if (matByName.mat_fortune_wood) matByName.mat_fortune_wood.color.set(p.wood);
    if (matByName.mat_fortune_trim) matByName.mat_fortune_trim.color.set(p.trim);
    if (matByName.mat_fortune_brass) matByName.mat_fortune_brass.color.set(p.brass);
    if (matByName.mat_fortune_iron) matByName.mat_fortune_iron.color.set(p.iron);
    if (matByName.mat_fortune_paper) matByName.mat_fortune_paper.color.set(p.paper);
    if (matByName.mat_fortune_cord) matByName.mat_fortune_cord.color.set(p.cord);
    if (matByName.mat_fortune_lantern_glow) {
      matByName.mat_fortune_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_fortune_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_fortune_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Plinth base & 4 sculpted corner bracket feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, L.plinthH, L.cabD + 0.032 * S, 0.010 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('cabinet_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.012 * S, 0.088 * S, 0.014 * S, 2, smooth, 1.12));
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.094 * S, 0.022 * S, 0.094 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.cabW * 0.5 - 0.034 * S);
      const fz = sz * (L.cabD * 0.5 - 0.034 * S);
      const foot = makeMesh(`cabinet_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(fx, (L.footH + 0.012 * S) * 0.5, fz);
      animGroup.add(foot);

      const shoe = makeMesh(`cabinet_foot_shoe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footShoeGeo, matIron);
      shoe.position.set(fx, 0.011 * S, fz);
      animGroup.add(shoe);
    }
  }
  footGeo.dispose();
  footShoeGeo.dispose();

  // 2. Hollow front-recessed main cabinet carcass
  const carcassGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.frameBorder, L.recessDepth, 0.014 * S, { upAxis: '+z' });
  const carcassMesh = markNamedPart(makeMesh('cabinet_carcass', carcassGeo, matLacquer));
  carcassMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(carcassMesh);
  carcassGeo.dispose();

  // Corner brass brackets, rivets, side panels, carrying handles & back battens
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, L.cabH - 0.016 * S, 0.040 * S, 0.008 * S, 1, 2.8));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.056 * S, 0.050 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * (L.cabW * 0.5 - 0.010 * S);
      const cz = sz * (L.cabD * 0.5 - 0.010 * S);
      const post = makeMesh(`cabinet_corner_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matTrim);
      post.position.set(cx, L.cabCenterY, cz);
      animGroup.add(post);

      for (const [cyTag, cyPos] of [['bot', L.cabBotY + 0.032 * S], ['top', L.cabTopY - 0.032 * S]]) {
        const cap = makeMesh(`cabinet_brass_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${cyTag}`, cornerCapGeo, matBrass);
        cap.position.set(cx, cyPos, cz);
        animGroup.add(cap);

        const rivet = makeMesh(`cabinet_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${cyTag}`, rivetGeo, matBrass);
        rivet.position.set(cx, cyPos, sz * (L.cabD * 0.5 + 0.016 * S));
        animGroup.add(rivet);
      }
    }

    // Side recessed frame panel + forged carrying handle
    const sidePanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.cabH * 0.72, L.cabD * 0.66, 0.005 * S, 1, 2.6));
    const sidePanel = makeMesh(`cabinet_side_panel_${sx > 0 ? 'l' : 'r'}`, sidePanelGeo, matTrim);
    sidePanel.position.set(sx * (L.cabW * 0.5 + 0.003 * S), L.cabCenterY, 0);
    animGroup.add(sidePanel);
    sidePanelGeo.dispose();

    const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.064 * S, 0.082 * S, 0.005 * S, 1, 2.8));
    const handlePlate = makeMesh(`cabinet_handle_plate_${sx > 0 ? 'l' : 'r'}`, handlePlateGeo, matBrass);
    handlePlate.position.set(sx * (L.cabW * 0.5 + 0.011 * S), L.cabCenterY + 0.02 * S, 0);
    animGroup.add(handlePlate);
    handlePlateGeo.dispose();

    const handleRingGeo = new THREE.TorusGeometry(0.038 * S, 0.0085 * S, 8, 12);
    const handleRing = markNamedPart(makeMesh(`cabinet_side_handle_${sx > 0 ? 'l' : 'r'}`, handleRingGeo, matIron));
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.position.set(sx * (L.cabW * 0.5 + 0.022 * S), L.cabCenterY - 0.012 * S, 0);
    animGroup.add(handleRing);
    handleRingGeo.dispose();
  }
  cornerPostGeo.dispose();
  cornerCapGeo.dispose();
  rivetGeo.dispose();

  // Back battens & temple archive stamp decal (back_34 detail)
  const backBattenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.76, 0.028 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  for (const [bIdx, by] of [[1, L.cabBotY + L.cabH * 0.24], [2, L.cabBotY + L.cabH * 0.76]]) {
    const batten = makeMesh(`cabinet_back_batten_${bIdx}`, backBattenGeo, matTrim);
    batten.position.set(0, by, -L.cabD * 0.5 - 0.005 * S);
    animGroup.add(batten);
  }
  backBattenGeo.dispose();

  const matBackSealDecal = makeCanvasDecal('mat_fortune_back_seal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F19';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A84E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(w * 0.5 - 24, 22, 48, 48);
    ctx2d.fillStyle = '#F5EBD6';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('福', w * 0.5, 46, 40);
    ctx2d.fillStyle = '#D8A84E';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SHRINE ARCHIVE', w * 0.5, h - 28, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('cabinet_back_seal', carcassMesh, matBackSealDecal, [0.24 * S, 0.12 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Internal shelf dividers & vertical stiles
  const shelfGeo = makeRoundedBox(L.bayW - 0.004 * S, 0.014 * S, L.recessDepth - 0.018 * S, 0.003 * S, 1, 2.4);
  for (let r = 1; r < drawerRows; r++) {
    const shelf = makeMesh(`cabinet_shelf_${r}`, shelfGeo, matTrim);
    shelf.position.set(0, L.cabBotY + L.frameBorder + r * L.rowH, L.cabD * 0.5 - L.recessDepth * 0.5 - 0.005 * S);
    animGroup.add(shelf);
  }
  shelfGeo.dispose();

  const stileGeo = makeRoundedBox(0.014 * S, L.bayH - 0.006 * S, L.recessDepth - 0.028 * S, 0.003 * S, 1, 2.4);
  for (const [sIdx, sx] of [[1, -L.cellW * 0.5], [2, L.cellW * 0.5]]) {
    const stile = makeMesh(`cabinet_stile_${sIdx}`, stileGeo, matTrim);
    stile.position.set(sx, L.cabCenterY, L.cabD * 0.5 - L.recessDepth * 0.5 - 0.008 * S);
    animGroup.add(stile);
  }
  stileGeo.dispose();

  // 4. Drawers (2 articulated prismatic_slide drawers + static drawers)
  const heroRow = drawerRows - 1;
  const heroCol = 1;
  const sideRow = 0;
  const sideCol = 2;

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cellW - 0.018 * S, L.rowH - 0.018 * S, L.drawerFrontD, 0.006 * S, 1, 2.6));
  const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.010 * S, 0.004 * S, 1, 2.8));
  const pullRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0048 * S, 6, 10, Math.PI);
  const trayW = L.cellW - 0.028 * S;
  const trayH = L.rowH - 0.032 * S;
  const trayD = L.recessDepth - 0.048 * S;
  const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.012 * S, trayH * 0.72, 0.004 * S, { upAxis: '+y' });
  const slipGeo = makeRoundedBox(trayW * 0.74, 0.006 * S, trayD * 0.78, 0.0015 * S, 1, 2.2);
  const slipBandGeo = makeRoundedBox(trayW * 0.76, 0.007 * S, 0.022 * S, 0.0015 * S, 1, 2.2);

  const FORTUNE_CODES = ['一 · 01', '二 · 02', '三 · 03', '四 · 04', '五 · 05', '六 · 06', '七 · 07', '八 · 08', '九 · 09', '十 · 10', '吉 · 11', '福 · 12'];
  const drawerLabelMats = [];
  for (let i = 0; i < 4; i++) {
    const labelText = FORTUNE_CODES[i * 3 + 1];
    drawerLabelMats.push(makeCanvasDecal(`mat_fortune_label_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F5EBD6';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
      ctx2d.fillStyle = '#2B1F19';
      ctx2d.font = 'bold 28px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(labelText, w * 0.5, h * 0.52, w - 20);
    }, { width: 128, height: 64, roughness: 0.52, metalness: 0.05 }));
  }

  let heroDrawerOffsetRef = null;
  let cellIdx = 0;
  for (let r = 0; r < drawerRows; r++) {
    for (let c = 0; c < L.drawerCols; c++) {
      cellIdx++;
      const cellX = (c - 1) * L.cellW;
      const cellY = L.cabBotY + L.frameBorder + (r + 0.5) * L.rowH;
      const isHero = r === heroRow && c === heroCol;
      const isSideOpen = r === sideRow && c === sideCol;
      const labelMat = drawerLabelMats[(r + c) % drawerLabelMats.length];

      if (isHero || isSideOpen) {
        const pName = isHero ? 'drawer_hero_pivot' : 'drawer_side_pivot';
        const slideFactor = isHero ? 1.0 : 0.48;
        const dPivot = markNamedPart(mountPivotAtLocal(pName, animGroup, [cellX, cellY, L.drawerFrontZ], {
          role: 'drawer_slide',
          kind: 'prismatic_slide',
          axes: ['z'],
          limitsMeters: { z: [0, L.maxSlide] },
          defaultOpenRatio: openAmount * slideFactor
        }));
        const dOffset = makeOffsetGroup(dPivot, isHero ? 'drawer_hero_offset' : 'drawer_side_offset', {
          pos: [0, 0, openAmount * L.maxSlide * slideFactor]
        });
        if (isHero) heroDrawerOffsetRef = dOffset;

        const front = markNamedPart(makeMesh(isHero ? 'drawer_hero_front' : 'drawer_side_front', drawerFrontGeo, matWood));
        front.position.set(0, 0, -L.drawerFrontD * 0.5);
        dOffset.add(front);

        const tray = makeMesh(isHero ? 'drawer_hero_tray' : 'drawer_side_tray', trayGeo, matWood);
        tray.position.set(0, -0.004 * S, -L.drawerFrontD - trayD * 0.5 + 0.006 * S);
        dOffset.add(tray);

        // Stacked paper fortune slips inside hollow drawer tray
        const slipCount = isHero ? 5 : 3;
        for (let si = 0; si < slipCount; si++) {
          const slip = makeMesh(`${isHero ? 'hero' : 'side'}_fortune_slip_${si + 1}`, slipGeo, matPaper, false);
          const jitterYaw = (rand() - 0.5) * 0.08;
          slip.position.set((rand() - 0.5) * 0.008 * S, -trayH * 0.24 + si * 0.0085 * S, -L.drawerFrontD - trayD * 0.48);
          slip.rotation.y = jitterYaw;
          dOffset.add(slip);
        }
        const topBand = makeMesh(`${isHero ? 'hero' : 'side'}_slip_cord_band`, slipBandGeo, matCord, false);
        topBand.position.set(0, -trayH * 0.24 + slipCount * 0.0085 * S, -L.drawerFrontD - trayD * 0.42);
        dOffset.add(topBand);

        const plate = makeMesh(`${isHero ? 'hero' : 'side'}_pull_plate`, pullPlateGeo, matBrass);
        plate.position.set(0, -0.022 * S, 0.004 * S);
        dOffset.add(plate);

        const ring = makeMesh(`${isHero ? 'hero' : 'side'}_pull_ring`, pullRingGeo, matBrass);
        ring.rotation.x = Math.PI;
        ring.position.set(0, -0.024 * S, 0.011 * S);
        dOffset.add(ring);

        mountSurfaceDecal(`${isHero ? 'hero' : 'side'}_drawer_label`, front, labelMat, [L.cellW * 0.46, 0.036 * S], {
          face: '+z',
          offsetUV: [0, 0.022 * S],
          surfaceOffset: 0.0045 * S,
          parent: dOffset
        });
      } else {
        const zJitter = (rand() - 0.5) * 0.004 * S;
        const front = makeMesh(`drawer_static_${cellIdx}`, drawerFrontGeo, matWood);
        front.position.set(cellX, cellY, L.drawerFrontZ - L.drawerFrontD * 0.5 + zJitter);
        animGroup.add(front);

        const plate = makeMesh(`drawer_pull_plate_${cellIdx}`, pullPlateGeo, matBrass);
        plate.position.set(cellX, cellY - 0.022 * S, L.drawerFrontZ + 0.004 * S + zJitter);
        animGroup.add(plate);

        const ring = makeMesh(`drawer_pull_ring_${cellIdx}`, pullRingGeo, matBrass);
        ring.rotation.x = Math.PI;
        ring.position.set(cellX, cellY - 0.024 * S, L.drawerFrontZ + 0.011 * S + zJitter);
        animGroup.add(ring);

        mountSurfaceDecal(`drawer_label_${cellIdx}`, front, labelMat, [L.cellW * 0.46, 0.036 * S], {
          face: '+z',
          offsetUV: [0, 0.022 * S],
          surfaceOffset: 0.0045 * S,
          parent: animGroup
        });
      }
    }
  }
  drawerFrontGeo.dispose();
  pullPlateGeo.dispose();
  pullRingGeo.dispose();
  trayGeo.dispose();
  slipGeo.dispose();
  slipBandGeo.dispose();

  // 5. Stepped cornice molding & top deck
  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044 * S, L.corniceH, L.cabD + 0.038 * S, 0.008 * S, 1, smooth));
  const corniceMesh = makeMesh('cabinet_cornice', corniceGeo, matTrim);
  corniceMesh.position.set(0, L.cabTopY + L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.072 * S, L.topSlabH, L.cabD + 0.064 * S, 0.010 * S, 2, smooth));
  const topDeckMesh = markNamedPart(makeMesh('cabinet_top_deck', topDeckGeo, matLacquer));
  topDeckMesh.position.set(0, L.cabTopY + L.corniceH + L.topSlabH * 0.5, 0);
  animGroup.add(topDeckMesh);
  topDeckGeo.dispose();

  // 6. Rear shrine signboard & flared mini-eave
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.signPostH + 0.014 * S, 0.028 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const post = makeMesh(`signboard_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matTrim);
    post.position.set(sx * L.signW * 0.46, L.topDeckY + L.signPostH * 0.5 - 0.007 * S, L.signZ);
    animGroup.add(post);
  }
  postGeo.dispose();

  const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, 0.115 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const signBoard = markNamedPart(makeMesh('shrine_signboard', signBoardGeo, matTrim));
  signBoard.position.set(0, L.topDeckY + 0.132 * S, L.signZ);
  animGroup.add(signBoard);
  signBoardGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_fortune_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F19';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A84E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5EBD6';
    ctx2d.font = 'bold 44px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('御 神 籤', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = '#D8A84E';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('FORTUNE SLIPS', w * 0.5, h * 0.78, w - 48);
  }, { width: 512, height: 160, roughness: 0.38, metalness: 0.15 });
  mountSurfaceDecal('shrine_signboard_decal', signBoard, matSignDecal, [L.signW * 0.88, 0.094 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const miniEaveGeo = makeFlaredRoof(L.signW + 0.09 * S, 0.052 * S, 0.11 * S, 0.016 * S, 0.015 * S, { ridgeAxis: 'x' });
  const miniEave = markNamedPart(makeMesh('signboard_mini_eave', miniEaveGeo, matLacquer));
  miniEave.position.set(0, L.topDeckY + L.signPostH - 0.004 * S, L.signZ);
  animGroup.add(miniEave);
  miniEaveGeo.dispose();

  const ridgeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.06 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const ridgeBar = makeMesh('signboard_eave_ridge', ridgeBarGeo, matBrass);
  ridgeBar.position.set(0, L.topDeckY + L.signPostH + 0.052 * S, L.signZ);
  animGroup.add(ridgeBar);
  ridgeBarGeo.dispose();

  // 7. Asymmetric left-side miniature shrine lantern (focal affordance + localized night glow)
  const lantBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.028 * S, 0.088 * S, 0.008 * S, 1, 2.8));
  const lantBase = makeMesh('shrine_lantern_base', lantBaseGeo, matTrim);
  lantBase.position.set(L.lanternX, L.topDeckY + 0.010 * S, L.lanternZ);
  animGroup.add(lantBase);
  lantBaseGeo.dispose();

  const lantCoreGeo = makeRoundedBox(0.064 * S, 0.092 * S, 0.064 * S, 0.010 * S, 1, 2.4);
  const lantCore = markNamedPart(makeMesh('shrine_lantern_core', lantCoreGeo, matLanternGlow, false));
  lantCore.position.set(L.lanternX, L.topDeckY + 0.068 * S, L.lanternZ);
  animGroup.add(lantCore);
  lantCoreGeo.dispose();

  const lantMullionGeo = makeRoundedBox(0.010 * S, 0.098 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const m = makeMesh(`shrine_lantern_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lantMullionGeo, matBrass);
      m.position.set(L.lanternX + sx * 0.032 * S, L.topDeckY + 0.068 * S, L.lanternZ + sz * 0.032 * S);
      animGroup.add(m);
    }
  }
  lantMullionGeo.dispose();

  const lantRoofGeo = makeLatheProfile([
    [0, 0], [0.064 * S, 0], [0.044 * S, 0.028 * S], [0.014 * S, 0.046 * S], [0.016 * S, 0.056 * S], [0, 0.068 * S]
  ], 4, null, 35);
  const lantRoof = makeMesh('shrine_lantern_cap', lantRoofGeo, matBrass);
  lantRoof.rotation.y = Math.PI * 0.25;
  lantRoof.position.set(L.lanternX, L.topDeckY + 0.114 * S, L.lanternZ);
  animGroup.add(lantRoof);
  lantRoofGeo.dispose();

  // 8. Optional fortune-stick shaker cylinder & brass offering coin dish
  if (hasShakerKit) {
    const rShaker = 0.046 * S;
    const shakerH = 0.168 * S;
    const shakerGeo = makeLatheProfile([
      [0, 0], [rShaker * 0.96, 0], [rShaker, 0.014 * S], [rShaker * 0.94, shakerH - 0.012 * S],
      [rShaker * 0.88, shakerH], [rShaker * 0.62, shakerH], [rShaker * 0.58, shakerH - 0.024 * S], [0, shakerH - 0.024 * S]
    ], 6, null, 30);
    const shakerMesh = markNamedPart(makeMesh('fortune_shaker_box', shakerGeo, matWood));
    shakerMesh.position.set(L.shakerX, L.topDeckY - 0.004 * S, L.shakerZ);
    shakerMesh.rotation.y = 0.28;
    animGroup.add(shakerMesh);
    shakerGeo.dispose();

    const hoopGeo = new THREE.CylinderGeometry(rShaker * 1.03, rShaker * 1.03, 0.016 * S, 6);
    for (const [hIdx, hy] of [[1, 0.024 * S], [2, shakerH - 0.024 * S]]) {
      const hoop = makeMesh(`fortune_shaker_hoop_${hIdx}`, hoopGeo, matBrass);
      hoop.position.set(L.shakerX, L.topDeckY + hy, L.shakerZ);
      hoop.rotation.y = 0.28;
      animGroup.add(hoop);
    }
    hoopGeo.dispose();

    const stickGeo = makeRoundedBox(0.008 * S, 0.105 * S, 0.004 * S, 0.0015 * S, 1, 2.4);
    const stickTipGeo = makeRoundedBox(0.0085 * S, 0.020 * S, 0.0045 * S, 0.0015 * S, 1, 2.4);
    for (let k = 0; k < 7; k++) {
      const ang = (k / 7) * Math.PI * 2 + 0.3;
      const dist = k === 0 ? 0.003 * S : 0.016 * S;
      const tilt = k === 0 ? 0.04 : 0.11 + (rand() - 0.5) * 0.05;
      const stickY = L.topDeckY + shakerH + 0.018 * S + (rand() - 0.5) * 0.016 * S;
      const sxPos = L.shakerX + Math.cos(ang) * dist;
      const szPos = L.shakerZ + Math.sin(ang) * dist;
      const stick = makeMesh(`fortune_stick_${k + 1}`, stickGeo, matPaper, false);
      stick.position.set(sxPos, stickY, szPos);
      stick.rotation.set(Math.sin(ang) * tilt, ang, -Math.cos(ang) * tilt);
      animGroup.add(stick);

      const tip = makeMesh(`fortune_stick_tip_${k + 1}`, stickTipGeo, matCord, false);
      tip.position.set(
        sxPos + Math.cos(ang) * Math.sin(tilt) * 0.046 * S,
        stickY + Math.cos(tilt) * 0.046 * S,
        szPos + Math.sin(ang) * Math.sin(tilt) * 0.046 * S
      );
      tip.rotation.copy(stick.rotation);
      animGroup.add(tip);
    }
    stickGeo.dispose();
    stickTipGeo.dispose();

    // Brass offering saucer & coins (sum-of-radii spaced from shaker)
    const rDish = 0.052 * S;
    const dishGeo = makeLatheProfile([
      [0, 0], [rDish * 0.62, 0], [rDish, 0.018 * S], [rDish * 0.90, 0.022 * S],
      [rDish * 0.58, 0.008 * S], [0, 0.008 * S]
    ], 14, null, 28);
    const dishMesh = markNamedPart(makeMesh('offering_coin_dish', dishGeo, matBrass));
    dishMesh.position.set(L.dishX, L.topDeckY - 0.002 * S, L.dishZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const coinGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.005 * S, 8);
    for (const [ci, cxOff, cyOff, czOff] of [[1, -0.012, 0.010, 0.006], [2, 0.014, 0.010, -0.005], [3, 0.002, 0.015, 0.002]]) {
      const coin = makeMesh(`offering_coin_${ci}`, coinGeo, matBrass, false);
      coin.position.set(L.dishX + cxOff * S, L.topDeckY + cyOff * S, L.dishZ + czOff * S);
      animGroup.add(coin);
    }
    coinGeo.dispose();
  }

  // 9. Sockets & analytical collider
  addSocket('interior_socket', heroDrawerOffsetRef || animGroup, [0, 0.008 * S, -L.drawerFrontD - trayD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0.06 * S, L.topDeckY, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.shakerX, L.topDeckY, L.shakerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_fortune_drawer_box',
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