// Asset: noren_doorway_curtain | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Traditional Japanese doorway noren with timber lintel, bamboo pole, parting cloth panels, and optional chochin lantern.
// Rig: hinge_mechanism | Pivot: wall-back | Align: wall-back

export const meta = {
  id: 'noren_doorway_curtain',
  name: 'Noren Doorway Curtain',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_curtain', 'shop_signage', 'customizable_colorway'],
  sceneTags: ['japan', 'noren', 'curtain', 'doorway', 'signage', 'ramen', 'izakaya', 'lantern'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of timber lintel beam for placing small shop charms or mascots',
    slot_1: 'Right-side iron hook beneath lintel for hanging a furin wind chime or secondary lantern',
    wall_mount: 'Front center of lintel beam for mounting auxiliary shop plaques or status icons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'indigo_ramen',
      options: ['indigo_ramen', 'vermilion_izakaya', 'matcha_teahouse']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    curtainWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.05,
      max: 1.95,
      step: 0.05
    },
    panelCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasLantern: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Indigo Ramen Noren',
      values: { colorway: 'indigo_ramen', accentColor: '', curtainWidth: 1.48, panelCount: 4, hasLantern: true, openAmount: 0.15, nightMode: false }
    },
    compact_min: {
      label: 'Compact Teahouse Noren',
      values: { colorway: 'matcha_teahouse', accentColor: '', curtainWidth: 1.05, panelCount: 3, hasLantern: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Izakaya Entrance',
      values: { colorway: 'vermilion_izakaya', accentColor: '', curtainWidth: 1.95, panelCount: 5, hasLantern: true, openAmount: 0.25, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Breeze & Lantern',
      values: { colorway: 'vermilion_izakaya', accentColor: '#FF9E2C', curtainWidth: 1.55, panelCount: 4, hasLantern: true, openAmount: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Five-Panel Stall',
      values: { colorway: 'indigo_ramen', accentColor: '#FFD166', curtainWidth: 1.70, panelCount: 5, hasLantern: false, openAmount: 0.35, nightMode: false }
    }
  },
  relatedAssets: [
    'chochin_paper_lantern',
    'izakaya_wooden_menu_board',
    'wooden_ramen_stool',
    'shoji_sliding_screen'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['indigo_ramen', 'vermilion_izakaya', 'matcha_teahouse'], 'indigo_ramen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const curtainWidth = clamp(options.curtainWidth, 1.05, 1.95, 1.48);
  const panelCount = clampInt(options.panelCount, 3, 5, 4);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, curtainWidth, panelCount, hasLantern, openAmount, nightMode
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
    indigo_ramen: {
      cloth: '#233D63',
      clothTrim: '#1A2D4A',
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      bamboo: '#C9A25B',
      metal: '#3A414A',
      brass: '#D4A24C',
      cream: '#F5EFE0',
      lacquer: '#231D1A',
      lantern: '#FFF1D0',
      glow: '#FF9E2C',
      crestText: '麺'
    },
    vermilion_izakaya: {
      cloth: '#B83834',
      clothTrim: '#8A2522',
      wood: '#5C3D28',
      woodDark: '#3E271A',
      bamboo: '#B98D49',
      metal: '#323842',
      brass: '#D9A74A',
      cream: '#FFF6E5',
      lacquer: '#1F1A18',
      lantern: '#FFE8C2',
      glow: '#FF8C24',
      crestText: '酒'
    },
    matcha_teahouse: {
      cloth: '#3D6B4A',
      clothTrim: '#2A4D34',
      wood: '#B98952',
      woodDark: '#7D5832',
      bamboo: '#D4B26A',
      metal: '#454C54',
      brass: '#C89B4B',
      cream: '#F8F1E1',
      lacquer: '#29221D',
      lantern: '#FFF6DC',
      glow: '#FFB84D',
      crestText: '茶'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.indigo_ramen;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const panelGap = 0.022 * S;
  const sideMargin = 0.085 * S;
  const beamW = curtainWidth + sideMargin * 2;
  const beamH = 0.135 * S;
  const beamD = 0.115 * S;
  const panelH = 0.78 * S;
  const loopDrop = 0.058 * S;
  const panelThick = 0.014 * S;
  const rRod = 0.021 * S;
  const rodLen = beamW + 0.14 * S;
  const rodZ = beamD * 0.5 + 0.095 * S;
  const beamY = panelH + loopDrop + 0.16 * S;
  const rodY = beamY - 0.045 * S;
  const usableW = curtainWidth - panelGap * (panelCount - 1);
  const panelW = usableW / panelCount;
  const rLantern = 0.115 * S;
  const lanternH = 0.34 * S;
  const lanternX = beamW * 0.5 + 0.095 * S;
  const lanternTopY = beamY - 0.11 * S;
  const lanternZ = rodZ + 0.045 * S;

  const L = strictLayout({
    S, panelCount, hasLantern, panelGap, sideMargin,
    beamW, beamH, beamD, panelH, loopDrop, panelThick,
    rRod, rodLen, rodZ, beamY, rodY, usableW, panelW,
    rLantern, lanternH, lanternX, lanternTopY, lanternZ
  });

  const matCloth = makeMat('mat_noren_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matClothTrim = makeMat('mat_noren_trim', 'cloth_accent', {
    color: pal.clothTrim, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_noren_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_noren_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matBamboo = makeMat('mat_noren_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.50, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_noren_iron', 'metal_hardware', {
    color: pal.metal, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_noren_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLacquer = makeMat('mat_noren_lacquer', 'secondary_trim', {
    color: pal.lacquer, roughness: 0.16, metalness: 0.08, clearcoat: 0.55, clearcoatRoughness: 0.18
  });
  const matCord = makeMat('mat_noren_cord', 'secondary_trim', {
    color: pal.cream, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matLanternPaper = makeMat('mat_noren_lantern_paper', 'emissive_core', {
    color: pal.lantern, roughness: 0.62, metalness: 0.0,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.indigo_ramen;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_noren_cloth) matByName.mat_noren_cloth.color.set(p.cloth);
    if (matByName.mat_noren_trim) matByName.mat_noren_trim.color.set(p.clothTrim);
    if (matByName.mat_noren_wood) matByName.mat_noren_wood.color.set(p.wood);
    if (matByName.mat_noren_wood_dark) matByName.mat_noren_wood_dark.color.set(p.woodDark);
    if (matByName.mat_noren_bamboo) matByName.mat_noren_bamboo.color.set(p.bamboo);
    if (matByName.mat_noren_iron) matByName.mat_noren_iron.color.set(p.metal);
    if (matByName.mat_noren_brass) matByName.mat_noren_brass.color.set(p.brass);
    if (matByName.mat_noren_lacquer) matByName.mat_noren_lacquer.color.set(p.lacquer);
    if (matByName.mat_noren_cord) matByName.mat_noren_cord.color.set(p.cream);
    if (matByName.mat_noren_lantern_paper) {
      matByName.mat_noren_lantern_paper.color.set(p.lantern);
      setDayEmissive(matByName.mat_noren_lantern_paper, gHex, 0.14);
      setNightEmissive(matByName.mat_noren_lantern_paper, gHex, 1.35);
    }
  });

  const lintelGroup = animGroup;

  // 1. Primary Timber Lintel Beam & Joinery End Caps
  const beamGeo = makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.016 * S, 2, 2.35);
  const beamMesh = markNamedPart(makeMesh('noren_lintel_beam', beamGeo, matWood));
  beamMesh.position.set(0, L.beamY, 0);
  lintelGroup.add(beamMesh);
  beamGeo.dispose();

  const corniceGeo = makeRoundedBox(L.beamW + 0.055 * S, 0.032 * S, L.beamD + 0.032 * S, 0.008 * S, 2, 2.4);
  const corniceMesh = markNamedPart(makeMesh('noren_lintel_cornice', corniceGeo, matWoodDark));
  corniceMesh.position.set(0, L.beamY + L.beamH * 0.5 + 0.010 * S, 0.010 * S);
  lintelGroup.add(corniceMesh);
  corniceGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.beamH - 0.018 * S, L.beamD - 0.018 * S, 0.010 * S, 1, 2.5));
  const cornerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.beamH + 0.014 * S, L.beamD + 0.014 * S, 0.008 * S, 1, 2.6));
  const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.095 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = makeMesh(`noren_beam_cap_${tag}`, endCapGeo, matWoodDark);
    cap.position.set(sx * (L.beamW * 0.5 + 0.018 * S), L.beamY, 0);
    lintelGroup.add(cap);

    const plate = makeMesh(`noren_corner_band_${tag}`, cornerPlateGeo, matIron);
    plate.position.set(sx * (L.beamW * 0.5 - 0.048 * S), L.beamY, 0);
    lintelGroup.add(plate);

    const backPlate = makeMesh(`noren_wall_mount_${tag}`, mountPlateGeo, matIron);
    backPlate.position.set(sx * (L.beamW * 0.36), L.beamY, -L.beamD * 0.5 - 0.004 * S);
    lintelGroup.add(backPlate);

    for (const ry of [-0.032 * S, 0.032 * S]) {
      const rvFront = makeMesh(`noren_rivet_f_${tag}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rvFront.position.set(sx * (L.beamW * 0.5 - 0.048 * S), L.beamY + ry, L.beamD * 0.5 + 0.011 * S);
      lintelGroup.add(rvFront);

      const rvBack = makeMesh(`noren_rivet_b_${tag}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rvBack.position.set(sx * (L.beamW * 0.36), L.beamY + ry, -L.beamD * 0.5 - 0.013 * S);
      lintelGroup.add(rvBack);
    }
  }
  endCapGeo.dispose();
  cornerPlateGeo.dispose();
  mountPlateGeo.dispose();
  rivetGeo.dispose();

  // 2. Center Carved Kanban Shop Plaque on Lintel
  const plaqueW = Math.min(0.46 * S, L.beamW * 0.34);
  const plaqueH = 0.092 * S;
  const plaqueD = 0.026 * S;
  const plaqueGeo = makeRecessedPanel(plaqueW, plaqueH, plaqueD, 0.014 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' });
  const plaqueMesh = markNamedPart(makeMesh('noren_kanban_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(0, L.beamY, L.beamD * 0.5 + plaqueD * 0.5 - 0.006 * S);
  lintelGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matKanbanDecal = makeCanvasDecal('mat_noren_kanban_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1B12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5EFE0';
    ctx2d.font = 'bold 48px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const label = colorway === 'vermilion_izakaya' ? '居酒屋 · IZAKAYA' : colorway === 'matcha_teahouse' ? '茶房 · TEAHOUSE' : '拉麺 · RAMEN';
    ctx2d.fillText(label, w * 0.5, h * 0.52, w - 44);
  }, { width: 512, height: 128, roughness: 0.45, metalness: 0.08, transparent: false });
  mountSurfaceDecal('noren_kanban_sign', plaqueMesh, matKanbanDecal, [plaqueW - 0.032 * S, plaqueH - 0.032 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.008 * S,
    surfaceOffset: 0.003 * S,
    parent: lintelGroup
  });

  // 3. Sculpted J-Cradle Rod Brackets (embedded into lintel, supporting bamboo pole)
  const bracketPts = [
    [-0.018 * S, 0.042 * S],
    [0.022 * S, 0.042 * S],
    [0.036 * S, -0.028 * S],
    [0.095 * S, -0.032 * S],
    [0.125 * S, -0.052 * S],
    [0.125 * S, -0.012 * S],
    [0.108 * S, -0.012 * S],
    [0.104 * S, -0.032 * S],
    [0.084 * S, -0.032 * S],
    [0.080 * S, -0.014 * S],
    [0.058 * S, -0.014 * S],
    [0.048 * S, -0.056 * S],
    [-0.018 * S, -0.058 * S]
  ];
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.034 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const bracketX = L.beamW * 0.5 - 0.085 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const br = markNamedPart(makeMesh(`noren_rod_bracket_${tag}`, bracketGeo, matIron));
    br.position.set(sx * bracketX, L.beamY - 0.012 * S, L.beamD * 0.5);
    lintelGroup.add(br);
  }
  bracketGeo.dispose();

  // 4. Segmented Bamboo Curtain Rod (watertight lathe rotated along X)
  const rodHalf = L.rodLen * 0.5;
  const rodProfile = [[0, -rodHalf], [L.rRod * 0.85, -rodHalf], [L.rRod, -rodHalf + 0.012 * S]];
  const nodeCount = 5;
  for (let i = 1; i <= nodeCount; i++) {
    const ny = -rodHalf + (L.rodLen * i) / (nodeCount + 1);
    rodProfile.push([L.rRod * 0.96, ny - 0.016 * S]);
    rodProfile.push([L.rRod * 1.16, ny]);
    rodProfile.push([L.rRod * 0.96, ny + 0.016 * S]);
  }
  rodProfile.push([L.rRod, rodHalf - 0.012 * S], [L.rRod * 0.85, rodHalf], [0, rodHalf]);

  const rodGeo = makeLatheProfile(rodProfile, 14);
  const rodMesh = markNamedPart(makeMesh('noren_bamboo_rod', rodGeo, matBamboo));
  rodMesh.rotation.z = -Math.PI * 0.5;
  rodMesh.position.set(0, L.rodY, L.rodZ);
  lintelGroup.add(rodMesh);
  rodGeo.dispose();

  const wrapGeo = new THREE.TorusGeometry(L.rRod * 1.08, 0.0065 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (let wi = 0; wi < 3; wi++) {
      const wrap = makeMesh(`noren_rod_wrap_${tag}_${wi + 1}`, wrapGeo, matCord);
      wrap.rotation.y = Math.PI * 0.5;
      wrap.position.set(sx * (rodHalf - 0.032 * S - wi * 0.011 * S), L.rodY, L.rodZ);
      lintelGroup.add(wrap);
    }
  }
  wrapGeo.dispose();

  // 5. Traditional Noren Canvas Decals (Front Emblem + Back Woven Stamp)
  const matPanelFrontDecal = makeCanvasDecal('mat_noren_panel_front', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.44;
    const rad = w * 0.34;
    ctx2d.strokeStyle = '#F5EFE0';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F5EFE0';
    ctx2d.font = 'bold 126px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.crestText, cx, cy + 4, rad * 1.35);

    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.86);
    ctx2d.lineTo(w * 0.84, h * 0.86);
    ctx2d.moveTo(w * 0.24, h * 0.90);
    ctx2d.lineTo(w * 0.76, h * 0.90);
    ctx2d.stroke();
  }, { width: 256, height: 384, roughness: 0.86, metalness: 0.0 });

  const matPanelBackDecal = makeCanvasDecal('mat_noren_panel_back', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(245, 239, 224, 0.55)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(w * 0.28, h * 0.76, w * 0.44, h * 0.14);
    ctx2d.fillStyle = 'rgba(245, 239, 224, 0.55)';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('暖簾', w * 0.5, h * 0.83, w * 0.36);
  }, { width: 128, height: 256, roughness: 0.88, metalness: 0.0 });

  // 6. Articulated Hanging Noren Fabric Panels (hinge_mechanism pivots on bamboo rod)
  const panelPivotNames =
    panelCount === 3 ? ['door_r_pivot', 'panel_center_pivot', 'door_l_pivot'] :
    panelCount === 4 ? ['panel_outer_r_pivot', 'door_r_pivot', 'door_l_pivot', 'panel_outer_l_pivot'] :
    ['panel_outer_r_pivot', 'door_r_pivot', 'panel_center_pivot', 'door_l_pivot', 'panel_outer_l_pivot'];

  const rLoop = L.rRod + 0.008 * S;
  const loopPts = [
    [0, -L.loopDrop - 0.014 * S, -L.panelThick * 0.35],
    [0, -L.rRod * 0.65, -rLoop * 0.95],
    [0, rLoop * 0.92, -rLoop * 0.35],
    [0, rLoop * 1.06, 0],
    [0, rLoop * 0.92, rLoop * 0.35],
    [0, -L.rRod * 0.65, rLoop * 0.95],
    [0, -L.loopDrop - 0.014 * S, L.panelThick * 0.35]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.011 * S, 12, 6, {
    profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1]
  });

  const topHemGeo = makeRoundedBox(L.panelW + 0.004 * S, 0.028 * S, L.panelThick + 0.006 * S, 0.004 * S, 1, 2.4);
  const botHemGeo = makeRoundedBox(L.panelW * 1.015, 0.032 * S, L.panelThick + 0.006 * S, 0.004 * S, 1, 2.4);

  const curtainClusterNodes = [];
  for (let i = 0; i < panelCount; i++) {
    const px = -curtainWidth * 0.5 + L.panelW * 0.5 + i * (L.panelW + L.panelGap);
    const pivName = panelPivotNames[i];
    const baseKey = pivName.replace('_pivot', '');
    const centerBias = 1.0 - Math.abs((i / Math.max(1, panelCount - 1)) - 0.5) * 0.45;
    const breezeJitter = (rand() - 0.5) * 0.08;
    const previewSwingRad = openAmount * 0.92 * centerBias + (openAmount > 0.01 ? breezeJitter : 0);

    const panelPivot = markNamedPart(mountPivotAtLocal(pivName, lintelGroup, [px, L.rodY, L.rodZ], {
      role: 'curtain_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-65, 35] },
      defaultOpenRatio: openAmount
    }));
    const panelOffset = makeOffsetGroup(panelPivot, `${baseKey}_offset`, { rot: [-previewSwingRad, 0, 0] });

    const sheetGeo = makeSubdividedSheet(L.panelW, L.panelH, L.panelThick, {
      segX: 8,
      segY: 12,
      topWidthRatio: 0.99,
      bottomWidthRatio: 1.02,
      curveZ: 0.016 * S * (0.8 + 0.4 * centerBias),
      slopeZ: 0.010 * S,
      pleatAmp: 0.007 * S,
      pleatCount: 2,
      centered: false
    });
    const panelMesh = markNamedPart(makeMesh(`${baseKey}_cloth`, sheetGeo, matCloth));
    panelMesh.position.set(0, -L.loopDrop, 0);
    panelOffset.add(panelMesh);
    curtainClusterNodes.push(panelMesh);
    sheetGeo.dispose();

    const topHem = makeMesh(`${baseKey}_top_hem`, topHemGeo, matClothTrim);
    topHem.position.set(0, -L.loopDrop - 0.012 * S, 0);
    panelOffset.add(topHem);

    const botHem = makeMesh(`${baseKey}_bot_hem`, botHemGeo, matClothTrim);
    botHem.position.set(0, -L.loopDrop - L.panelH + 0.014 * S, 0.010 * S);
    panelOffset.add(botHem);

    const loopOffsetX = L.panelW * 0.28;
    for (const lsx of [-1, 1]) {
      const loopMesh = makeMesh(`${baseKey}_chichi_${lsx > 0 ? 'l' : 'r'}`, loopGeo, matClothTrim);
      loopMesh.position.set(lsx * loopOffsetX, 0, 0);
      panelOffset.add(loopMesh);
    }

    mountSurfaceDecal(`${baseKey}_crest_front`, panelMesh, matPanelFrontDecal, [L.panelW * 0.78, L.panelH * 0.68], {
      face: '+z',
      offsetUV: [0, 0.02 * S],
      surfaceOffset: 0.006 * S,
      conformToSurface: 'auto',
      parent: panelOffset
    });

    mountSurfaceDecal(`${baseKey}_stamp_back`, panelMesh, matPanelBackDecal, [L.panelW * 0.56, L.panelH * 0.55], {
      face: '-z',
      offsetUV: [0, -0.04 * S],
      surfaceOffset: 0.006 * S,
      conformToSurface: 'auto',
      parent: panelOffset
    });
  }
  loopGeo.dispose();
  topHemGeo.dispose();
  botHemGeo.dispose();

  // 7. Hero Asymmetric Side Chochin Paper Lantern (structure knob)
  if (hasLantern) {
    const armPts = [
      [L.beamW * 0.5 - 0.035 * S, L.beamY + 0.012 * S, L.beamD * 0.22],
      [L.beamW * 0.5 + 0.035 * S, L.beamY + 0.022 * S, L.lanternZ * 0.58],
      [L.lanternX, L.beamY + 0.014 * S, L.lanternZ],
      [L.lanternX, L.lanternTopY + 0.032 * S, L.lanternZ]
    ];
    const armGeo = makeTaperedTube(armPts, [0.013 * S, 0.011 * S, 0.010 * S, 0.009 * S], 12, 8);
    const armMesh = markNamedPart(makeMesh('noren_lantern_arm', armGeo, matIron));
    lintelGroup.add(armMesh);
    armGeo.dispose();

    const brace = makeStrutBetween(
      'noren_lantern_brace',
      [L.beamW * 0.5 - 0.015 * S, L.beamY - 0.045 * S, L.beamD * 0.35],
      [L.lanternX - 0.025 * S, L.beamY + 0.012 * S, L.lanternZ * 0.85],
      [0.008 * S, 0.007 * S],
      matIron,
      { embed: 0.014 * S, radialSeg: 8, parent: lintelGroup }
    );
    void brace;

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', lintelGroup, [L.lanternX, L.lanternTopY + 0.028 * S, L.lanternZ], {
      role: 'lantern_pendulum',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-28, 28], z: [-28, 28] },
      idleMotion: { swayAmpDeg: 4.5, swayHz: 0.42 }
    }));
    const lanternOffset = makeOffsetGroup(lanternPivot, 'lantern_sway_offset', {
      rot: [-openAmount * 0.22, 0, openAmount * 0.09]
    });

    const chainStrut = makeStrutBetween(
      'noren_lantern_cord',
      [0, 0.005 * S, 0],
      [0, -0.055 * S, 0],
      0.0055 * S,
      matBrass,
      { embed: 0.010 * S, radialSeg: 8, parent: lanternOffset }
    );
    void chainStrut;

    const lanProfile = [[0, 0], [L.rLantern * 0.48, 0]];
    const ribCount = 6;
    for (let ri = 0; ri <= ribCount; ri++) {
      const t = ri / ribCount;
      const y = -t * L.lanternH;
      const bulge = Math.sin(t * Math.PI);
      const rad = L.rLantern * (0.48 + 0.52 * Math.pow(bulge, 0.68));
      lanProfile.push([rad, y]);
      if (ri > 0 && ri < ribCount) {
        lanProfile.push([rad * 0.94, y - 0.005 * S]);
        lanProfile.push([rad, y - 0.010 * S]);
      }
    }
    lanProfile.push([L.rLantern * 0.46, -L.lanternH], [0, -L.lanternH]);

    const lanternBodyGeo = makeLatheProfile(lanProfile, 18);
    const lanternBody = markNamedPart(makeMesh('noren_chochin_body', lanternBodyGeo, matLanternPaper));
    lanternBody.position.set(0, -0.055 * S, 0);
    lanternOffset.add(lanternBody);
    lanternBodyGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.54, 0], [L.rLantern * 0.58, 0.012 * S],
      [L.rLantern * 0.56, 0.028 * S], [L.rLantern * 0.46, 0.032 * S], [0, 0.032 * S]
    ], 16);
    const topCollar = makeMesh('noren_chochin_top_collar', collarGeo, matLacquer);
    topCollar.position.set(0, -0.068 * S, 0);
    lanternOffset.add(topCollar);

    const botCollar = makeMesh('noren_chochin_bot_collar', collarGeo, matLacquer);
    botCollar.position.set(0, -0.055 * S - L.lanternH - 0.016 * S, 0);
    lanternOffset.add(botCollar);
    collarGeo.dispose();

    const tasselGeo = makeTaperedTube(
      [[0, 0, 0], [0, -0.055 * S, 0.004 * S], [0, -0.105 * S, 0.010 * S]],
      [0.012 * S, 0.016 * S, 0.008 * S],
      8, 8
    );
    const tassel = makeMesh('noren_chochin_tassel', tasselGeo, matClothTrim);
    tassel.position.set(0, -0.055 * S - L.lanternH - 0.012 * S, 0);
    lanternOffset.add(tassel);
    tasselGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', lintelGroup, [0, L.beamY + L.beamH * 0.5 + 0.026 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lintelGroup, [-L.beamW * 0.44, L.beamY - L.beamH * 0.5 - 0.010 * S, L.rodZ * 0.7], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', lintelGroup, [0, L.beamY, L.beamD * 0.5 + 0.022 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status'],
    provides: 'wall_mount'
  });

  addAutoCollider([beamMesh, corniceMesh], {
    name: 'col_noren_lintel',
    type: 'box',
    parentNode: lintelGroup,
    layer: 'prop'
  });
  addAutoCollider(curtainClusterNodes, {
    name: 'col_noren_curtain',
    type: 'box',
    parentNode: lintelGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}