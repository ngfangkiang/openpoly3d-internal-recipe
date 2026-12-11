// Asset: ornate_cathedral_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked Gothic cathedral portal with recessed vestibule, pointed archivolt,
// twin outward-swinging oak & brass doors, optional stained-glass rose transom, and wrought-iron sconces.

export const meta = {
  id: 'ornate_cathedral_door',
  name: 'Ornate Cathedral Door',
  pack: 'modular_building_kit',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'customizable_colorway'],
  sceneTags: ['cathedral', 'door', 'gothic', 'arch', 'modular', 'architecture', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular wall mating anchor at x = -1.0m',
    snap_right: 'Right 2.0m modular wall mating anchor at x = +1.0m',
    front_entry: 'Front threshold entry anchor facing +Z for carpet runners or floor VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gothic_limestone',
      options: ['gothic_limestone', 'obsidian_abbey', 'gilded_basilica']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.8,
      max: 3.6,
      step: 0.2
    },
    hasRoseTransom: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWallLanterns: {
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
      label: 'Gothic Limestone Portal',
      values: {
        colorway: 'gothic_limestone',
        accentColor: '',
        wallHeight: 3.2,
        hasRoseTransom: true,
        hasWallLanterns: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Chapel Entry',
      values: {
        colorway: 'gothic_limestone',
        accentColor: '',
        wallHeight: 2.8,
        hasRoseTransom: false,
        hasWallLanterns: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Gilded Basilica',
      values: {
        colorway: 'gilded_basilica',
        accentColor: '',
        wallHeight: 3.6,
        hasRoseTransom: true,
        hasWallLanterns: true,
        openAmount: 0.7,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Vesper Lit Abbey',
      values: {
        colorway: 'obsidian_abbey',
        accentColor: '#FF9E2C',
        wallHeight: 3.0,
        hasRoseTransom: true,
        hasWallLanterns: true,
        openAmount: 0.3,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Obsidian Sanctuary Arch',
      values: {
        colorway: 'obsidian_abbey',
        accentColor: '#00E5FF',
        wallHeight: 3.4,
        hasRoseTransom: true,
        hasWallLanterns: false,
        openAmount: 0.5,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'gothic_stained_window_wall',
    'cathedral_stone_pillar',
    'wrought_iron_chandelier',
    'carved_oak_pew'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gothic_limestone', 'obsidian_abbey', 'gilded_basilica'], 'gothic_limestone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.8, 3.6, 3.2);
  const hasRoseTransom = options.hasRoseTransom !== undefined ? Boolean(options.hasRoseTransom) : true;
  const hasWallLanterns = options.hasWallLanterns !== undefined ? Boolean(options.hasWallLanterns) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, hasRoseTransom, hasWallLanterns, openAmount, nightMode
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
    gothic_limestone: {
      stone: '#8C929B',
      trim: '#6B727E',
      wood: '#6E4726',
      woodDark: '#4D3018',
      brass: '#D4A24C',
      iron: '#363C45',
      glow: '#FF9E2C'
    },
    obsidian_abbey: {
      stone: '#4B525E',
      trim: '#353B45',
      wood: '#4A2F22',
      woodDark: '#332017',
      brass: '#B89B6A',
      iron: '#262B33',
      glow: '#00E5FF'
    },
    gilded_basilica: {
      stone: '#C9BEA9',
      trim: '#A6977E',
      wood: '#7C4B27',
      woodDark: '#593319',
      brass: '#E5B852',
      iron: '#3E3935',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gothic_limestone;
  const glowHex = resolveHex(accentColor, pal.glow);

  const wallW = 2.0;
  const wallH = wallHeight;
  const wallD = 0.36;
  const dadoH = 0.46;
  const corniceH = 0.24;
  const doorW = 1.18;
  const doorH = 2.02;
  const sidePierW = (wallW - doorW) * 0.5;
  const headerH = wallH - corniceH - doorH;
  const archSpanHalf = doorW * 0.5 + 0.04;
  const archApexY = Math.min(wallH - corniceH - 0.10, doorH + 0.46);
  const leafW = (doorW - 0.08) * 0.5;
  const leafH = doorH - 0.04;
  const leafD = 0.068;
  const rRose = Math.min(0.24, Math.max(0.16, headerH * 0.34));
  const roseCenterY = doorH + Math.min(headerH * 0.48, 0.28);

  const L = strictLayout({
    wallW,
    wallH,
    wallD,
    dadoH,
    corniceH,
    doorW,
    doorH,
    sidePierW,
    headerH,
    archSpanHalf,
    archApexY,
    leafW,
    leafH,
    leafD,
    rRose,
    roseCenterY,
    vestibuleD: 0.24,
    vestibuleRecess: 0.20,
    rColumn: 0.068,
    rKnocker: 0.056,
    smooth: roleProfile.smoothness || 2.45
  });

  const matStone = makeMat('mat_cath_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    aoYRange: [0, L.wallH]
  });
  const matTrim = makeMat('mat_cath_trim', 'stone_mineral', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.04,
    aoYRange: [0, L.wallH]
  });
  const matWood = makeMat('mat_cath_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03
  });
  const matWoodDark = makeMat('mat_cath_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.76,
    metalness: 0.03
  });
  const matBrass = makeMat('mat_cath_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_cath_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matGlow = makeMat('mat_cath_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matRoseDecal = makeCanvasDecal('mat_cath_rose_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = Math.min(w, h) * 0.46;
    ctx2d.fillStyle = '#1E2842';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    const petalColors = ['#C93B4B', '#2F6FD6', '#E5B852', '#3B8C5A'];
    for (let i = 0; i < 12; i++) {
      const a0 = (i / 12) * Math.PI * 2;
      const a1 = ((i + 1) / 12) * Math.PI * 2;
      ctx2d.fillStyle = petalColors[i % petalColors.length];
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, r * 0.90, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.strokeStyle = '#262B33';
      ctx2d.lineWidth = 4;
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.52, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFDF8E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#262B33';
    ctx2d.lineWidth = 4;
    ctx2d.stroke();
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.16,
    metalness: 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gothic_limestone;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cath_stone) matByName.mat_cath_stone.color.set(p.stone);
    if (matByName.mat_cath_trim) matByName.mat_cath_trim.color.set(p.trim);
    if (matByName.mat_cath_wood) matByName.mat_cath_wood.color.set(p.wood);
    if (matByName.mat_cath_wood_dark) matByName.mat_cath_wood_dark.color.set(p.woodDark);
    if (matByName.mat_cath_brass) matByName.mat_cath_brass.color.set(p.brass);
    if (matByName.mat_cath_iron) matByName.mat_cath_iron.color.set(p.iron);
    if (matByName.mat_cath_glow) {
      matByName.mat_cath_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cath_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cath_glow, gHex, 1.45);
    }
    if (matByName.mat_cath_rose_decal) {
      setDayEmissive(matByName.mat_cath_rose_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_cath_rose_decal, gHex, 1.25);
    }
  });

  // 1. Primary 2.000m Grid-Locked Masonry Piers, Dado, Header & Cornice
  const pierH = L.wallH - L.corniceH;
  const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, {
    segments: 1, smoothness: L.smooth, flatAxes: ['x']
  });
  const dadoGeo = makeRoundedBox(L.sidePierW - 0.012, L.dadoH, L.wallD + 0.044, 0.014, 1, L.smooth);
  const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.016, 0.065, L.wallD + 0.072, 0.012, 1, L.smooth));
  const colShaftGeo = makeLatheProfile([
    [0, 0], [L.rColumn * 1.26, 0], [L.rColumn * 1.26, 0.08], [L.rColumn * 1.05, 0.14],
    [L.rColumn, 0.18], [L.rColumn * 0.94, L.doorH - 0.22],
    [L.rColumn * 1.18, L.doorH - 0.14], [L.rColumn * 1.38, L.doorH - 0.04],
    [L.rColumn * 1.38, L.doorH + 0.02], [0, L.doorH + 0.02]
  ], 10);
  const finialGeo = makeLatheProfile([
    [0, 0], [0.056, 0], [0.056, 0.04], [0.042, 0.09], [0.026, 0.18], [0.036, 0.21], [0.012, 0.29], [0, 0.32]
  ], 8);

  const pierNodes = [];
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
    const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
    pier.position.set(pierX, pierH * 0.5, 0);
    animGroup.add(pier);
    pierNodes.push(pier);

    const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
    dado.position.set(pierX, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const dadoCap = makeMesh(`wall_dado_cap_${tag}`, dadoCapGeo, matTrim);
    dadoCap.position.set(pierX, L.dadoH + 0.032, 0);
    animGroup.add(dadoCap);

    // Engaged Gothic jamb columns on both front (+Z) and back (-Z) faces
    for (const fz of [1, -1]) {
      const fTag = fz > 0 ? 'f' : 'b';
      const col = makeMesh(`jamb_column_${tag}_${fTag}`, colShaftGeo, matTrim);
      col.position.set(sgn * (L.doorW * 0.5 + 0.068), 0, fz * (L.wallD * 0.5 + 0.022));
      animGroup.add(col);

      const pinnacle = makeMesh(`jamb_pinnacle_${tag}_${fTag}`, finialGeo, matTrim);
      pinnacle.position.set(sgn * (L.doorW * 0.5 + 0.068), L.doorH + 0.01, fz * (L.wallD * 0.5 + 0.022));
      animGroup.add(pinnacle);
    }
  }
  pierGeo.dispose();
  dadoGeo.dispose();
  dadoCapGeo.dispose();
  colShaftGeo.dispose();
  finialGeo.dispose();

  const headerGeo = makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.010, {
    segments: 1, smoothness: L.smooth, flatAxes: ['x']
  });
  const headerMesh = markNamedPart(makeMesh('wall_header', headerGeo, matStone));
  headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.016, {
    segments: 1, smoothness: L.smooth, flatAxes: ['x']
  });
  const cornice = markNamedPart(makeMesh('wall_cornice', corniceGeo, matTrim));
  cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(cornice);
  corniceGeo.dispose();

  // Dentil frieze blocks under cornice (front & back, strictly inset |x| <= 0.92)
  const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.068, 0.048, 0.008, 1, 2.6));
  for (let i = 0; i < 9; i++) {
    const dx = -0.84 + i * 0.21;
    for (const fz of [1, -1]) {
      const dent = makeMesh(`cornice_dentil_${i + 1}_${fz > 0 ? 'f' : 'b'}`, dentilGeo, matTrim);
      dent.position.set(dx, L.wallH - L.corniceH - 0.036, fz * (L.wallD * 0.5 + 0.018));
      animGroup.add(dent);
    }
  }
  dentilGeo.dispose();

  // Subtle chiseled ashlar relief blocks on front & back piers
  const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.022, 0.008, 1, 2.4);
  const ashlarCoords = [
    [-0.80, 0.92, 1], [0.80, 1.32, 1], [-0.79, 2.24, 1], [0.81, 2.18, 1],
    [-0.80, 1.18, -1], [0.79, 1.84, -1]
  ];
  for (let i = 0; i < ashlarCoords.length; i++) {
    const [ax, ay, fz] = ashlarCoords[i];
    if (ay < L.wallH - L.corniceH - 0.18) {
      const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
      block.position.set(ax, ay, fz * (L.wallD * 0.5 + 0.006));
      block.rotation.z = (rand() - 0.5) * 0.03;
      animGroup.add(block);
    }
  }
  ashlarGeo.dispose();

  // 2. Pointed Gothic Archivolt Molding & Carved Keystone (Front & Back)
  const archPtsL = [];
  const archPtsR = [];
  const archSteps = 8;
  for (let i = 0; i <= archSteps; i++) {
    const t = i / archSteps;
    const xL = -L.archSpanHalf * (1 - t);
    const y = L.doorH - 0.02 + Math.sin(t * Math.PI * 0.5) * (L.archApexY - L.doorH + 0.02);
    archPtsL.push([xL, y, 0]);
    archPtsR.push([-xL, y, 0]);
  }
  const archGeoL = makeTaperedTube(archPtsL, 0.044, 12, 8, { profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, 1] });
  const archGeoR = makeTaperedTube(archPtsR, 0.044, 12, 8, { profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, 1] });
  for (const fz of [1, -1]) {
    const fTag = fz > 0 ? 'f' : 'b';
    const arcL = markNamedPart(makeMesh(`arch_molding_l_${fTag}`, archGeoL, matTrim));
    const arcR = markNamedPart(makeMesh(`arch_molding_r_${fTag}`, archGeoR, matTrim));
    arcL.position.set(0, 0, fz * (L.wallD * 0.5 + 0.024));
    arcR.position.set(0, 0, fz * (L.wallD * 0.5 + 0.024));
    animGroup.add(arcL, arcR);
  }
  archGeoL.dispose();
  archGeoR.dispose();

  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.10, 0.14], [0, 0.21], [0.10, 0.14], [0.068, -0.10], [-0.068, -0.10]],
    L.wallD + 0.092, 0.014, { axis: 'z', cornerRadius: 0.010, bevelSegments: 2 }
  ));
  const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
  keystone.position.set(0, L.archApexY + 0.02, 0);
  animGroup.add(keystone);
  keystoneGeo.dispose();

  // Gilded brass keystone crest cross
  const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.13, 0.022, 0.006, 1, 2.8));
  const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.026, 0.022, 0.006, 1, 2.8));
  const crestV = makeMesh('keystone_crest_v', crossVGeo, matBrass);
  const crestH = makeMesh('keystone_crest_h', crossHGeo, matBrass);
  crestV.position.set(0, L.archApexY + 0.03, L.wallD * 0.5 + 0.056);
  crestH.position.set(0, L.archApexY + 0.052, L.wallD * 0.5 + 0.056);
  animGroup.add(crestV, crestH);
  crossVGeo.dispose();
  crossHGeo.dispose();

  // 3. Optional Stained-Glass Rose Transom Window
  if (hasRoseTransom) {
    const oculusGeo = new THREE.TorusGeometry(L.rRose, 0.028, 10, 24);
    for (const fz of [1, -1]) {
      const oculus = markNamedPart(makeMesh(`rose_oculus_${fz > 0 ? 'f' : 'b'}`, oculusGeo, matTrim));
      oculus.position.set(0, L.roseCenterY, fz * (L.wallD * 0.5 + 0.014));
      animGroup.add(oculus);
    }
    oculusGeo.dispose();

    const glassDiskGeo = makeLatheProfile([
      [0, -(L.wallD * 0.5 + 0.016)],
      [L.rRose * 0.94, -(L.wallD * 0.5 + 0.016)],
      [L.rRose * 0.94, L.wallD * 0.5 + 0.016],
      [0, L.wallD * 0.5 + 0.016]
    ], 20);
    const roseGlass = markNamedPart(makeMesh('rose_stained_glass', glassDiskGeo, matGlow, false));
    roseGlass.rotation.x = Math.PI * 0.5;
    roseGlass.position.set(0, L.roseCenterY, 0);
    animGroup.add(roseGlass);
    glassDiskGeo.dispose();

    mountSurfaceDecal('rose_stained_decal_f', roseGlass, matRoseDecal, [L.rRose * 1.72, L.rRose * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.005,
      parent: animGroup
    });

    const spokeGeo = makeRoundedBox(0.018, L.rRose * 1.88, 0.016, 0.004, 1, 2.4);
    for (let i = 0; i < 3; i++) {
      const spoke = makeMesh(`rose_tracery_spoke_${i + 1}`, spokeGeo, matIron);
      spoke.position.set(0, L.roseCenterY, L.wallD * 0.5 + 0.028);
      spoke.rotation.z = (i * Math.PI) / 3;
      animGroup.add(spoke);
    }
    spokeGeo.dispose();

    const hubGeo = new THREE.TorusGeometry(L.rRose * 0.48, 0.012, 8, 18);
    const roseHub = makeMesh('rose_tracery_ring', hubGeo, matBrass);
    roseHub.position.set(0, L.roseCenterY, L.wallD * 0.5 + 0.032);
    animGroup.add(roseHub);
    hubGeo.dispose();
  }

  // 4. Recessed Vestibule Alcove & Stone Threshold Step
  const vestibuleGeo = makeRecessedPanel(L.doorW - 0.02, L.doorH, L.vestibuleD, 0.065, L.vestibuleRecess, 0.012, { upAxis: '+z' });
  const vestibule = markNamedPart(makeMesh('portal_vestibule', vestibuleGeo, matTrim));
  vestibule.position.set(0, L.doorH * 0.5, -0.05);
  vestibule.userData.aoOccluder = false;
  animGroup.add(vestibule);
  vestibuleGeo.dispose();

  const thresholdGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.14, 0.044, L.wallD + 0.12, 0.010, 1, 2.6));
  const threshold = markNamedPart(makeMesh('portal_threshold_step', thresholdGeo, matTrim));
  threshold.position.set(0, 0.022, 0.02);
  animGroup.add(threshold);
  thresholdGeo.dispose();

  // 5. Twin Articulated Gothic Cathedral Doors (Outward-Swinging Double Leaves)
  const leafGeo = makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.012, 2, 2.4);
  const panelFrameGeo = makeRecessedPanel(L.leafW * 0.72, L.leafH * 0.36, 0.022, 0.042, 0.010, 0.006, { upAxis: '+z' });
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.86, 0.064, L.leafD + 0.024, 0.008, 1, 2.8));
  const strapTipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042, 0.048], [0.055, 0], [-0.042, -0.048], [-0.018, 0]],
    L.leafD + 0.028, 0.006, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.011, 8, 6);
  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048, 0.065], [0.048, 0.065], [0.060, 0], [0, -0.075], [-0.060, 0]],
    0.022, 0.006, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const knockerRingGeo = new THREE.TorusGeometry(L.rKnocker, 0.013, 8, 16);
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.14, 8);

  const buildDoorLeaf = (side) => {
    const isLeft = side === 'l';
    const pivotX = isLeft ? (-L.doorW * 0.5 + 0.04) : (L.doorW * 0.5 - 0.04);
    const dir = isLeft ? 1 : -1;
    const pivotName = isLeft ? 'door_l_pivot' : 'door_r_pivot';
    const limitsY = isLeft ? [-105, 0] : [0, 105];
    const openRotY = isLeft ? (-openAmount * 1.45) : (openAmount * 1.45);

    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [pivotX, 0.044, L.wallD * 0.5 - 0.04], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, { rot: [0, openRotY, 0] });

    const leafCenterX = dir * (L.leafW * 0.5);
    const leaf = markNamedPart(makeMesh(`cathedral_door_leaf_${side}`, leafGeo, matWood));
    leaf.position.set(leafCenterX, L.leafH * 0.5, 0);
    doorOff.add(leaf);

    // Upper & lower sculpted recessed oak panels on front face (strictly proud of leaf face)
    for (const [pi, py] of [[1, L.leafH * 0.27], [2, L.leafH * 0.72]]) {
      const panel = makeMesh(`door_panel_${side}_${pi}`, panelFrameGeo, matWoodDark);
      panel.position.set(leafCenterX, py, L.leafD * 0.5 + 0.017);
      doorOff.add(panel);
    }

    // 3 Forged brass hinge straps + fleur-de-lis tips + domed studs + hinge barrels
    for (const [si, sy] of [[1, 0.34], [2, 0.98], [3, 1.62]]) {
      const strap = makeMesh(`door_strap_${side}_${si}`, strapGeo, matBrass);
      strap.position.set(dir * (L.leafW * 0.46), sy, 0);
      doorOff.add(strap);

      const tip = makeMesh(`door_strap_tip_${side}_${si}`, strapTipGeo, matBrass);
      tip.position.set(dir * (L.leafW * 0.88), sy, 0);
      if (!isLeft) tip.rotation.y = Math.PI;
      doorOff.add(tip);

      const barrel = makeMesh(`door_hinge_barrel_${side}_${si}`, hingeBarrelGeo, matIron);
      barrel.position.set(0, sy, L.leafD * 0.5 + 0.010);
      doorOff.add(barrel);

      for (const frac of [0.22, 0.56, 0.78]) {
        const rivet = makeMesh(`door_rivet_${side}_${si}_${Math.round(frac * 100)}`, rivetGeo, matBrass);
        rivet.position.set(dir * (L.leafW * frac), sy, L.leafD * 0.5 + 0.015);
        doorOff.add(rivet);
      }
    }

    // Escutcheon plate & heavy ring knocker
    const esc = makeMesh(`door_escutcheon_${side}`, escutcheonGeo, matBrass);
    esc.position.set(dir * (L.leafW * 0.80), 1.04, L.leafD * 0.5 + 0.014);
    doorOff.add(esc);

    const ring = markNamedPart(makeMesh(`door_knocker_${side}`, knockerRingGeo, matBrass));
    ring.position.set(dir * (L.leafW * 0.80), 0.99, L.leafD * 0.5 + 0.036);
    doorOff.add(ring);

    // Meeting stile astragal trim on left leaf
    if (isLeft) {
      const astragalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.leafH + 0.01, L.leafD + 0.018, 0.008, 1, 2.8));
      const astragal = makeMesh('door_center_astragal', astragalGeo, matBrass);
      astragal.position.set(L.leafW - 0.004, L.leafH * 0.5, 0);
      doorOff.add(astragal);
      astragalGeo.dispose();
    }
  };

  buildDoorLeaf('l');
  buildDoorLeaf('r');

  leafGeo.dispose();
  panelFrameGeo.dispose();
  strapGeo.dispose();
  strapTipGeo.dispose();
  rivetGeo.dispose();
  escutcheonGeo.dispose();
  knockerRingGeo.dispose();
  hingeBarrelGeo.dispose();

  // 6. Optional Twin Wrought-Iron Gothic Wall Lanterns
  if (hasWallLanterns) {
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.22, 0.026, 0.008, 1, 2.6));
    const hoodGeo = makeLatheProfile([
      [0, 0], [0.082, 0], [0.072, 0.035], [0.042, 0.095], [0.018, 0.13], [0, 0.145]
    ], 6);
    const cupGeo = makeLatheProfile([
      [0, -0.055], [0.022, -0.035], [0.058, 0], [0.068, 0.022], [0, 0.022]
    ], 6);
    const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.054, 0));

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const lx = sgn * 0.80;
      const ly = 1.66;
      const wallZ = L.wallD * 0.5;
      const lanternZ = wallZ + 0.155;

      const plate = makeMesh(`lantern_plate_${tag}`, backPlateGeo, matIron);
      plate.position.set(lx, ly, wallZ + 0.010);
      animGroup.add(plate);

      makeStrutBetween(
        `lantern_arm_${tag}`,
        [lx, ly + 0.06, wallZ + 0.012],
        [lx, ly + 0.09, lanternZ],
        0.014,
        matIron,
        { embed: 0.015, radialSeg: 6, parent: animGroup }
      );
      makeStrutBetween(
        `lantern_brace_${tag}`,
        [lx, ly - 0.07, wallZ + 0.012],
        [lx, ly + 0.07, lanternZ - 0.03],
        0.011,
        matIron,
        { embed: 0.015, radialSeg: 6, parent: animGroup }
      );

      const hood = markNamedPart(makeMesh(`lantern_hood_${tag}`, hoodGeo, matIron));
      hood.position.set(lx, ly + 0.01, lanternZ);
      animGroup.add(hood);

      const cup = makeMesh(`lantern_cup_${tag}`, cupGeo, matIron);
      cup.position.set(lx, ly - 0.13, lanternZ);
      animGroup.add(cup);

      const core = markNamedPart(makeMesh(`lantern_core_${tag}`, lanternCoreGeo, matGlow, false));
      core.scale.set(0.85, 1.25, 0.85);
      core.position.set(lx, ly - 0.055, lanternZ);
      animGroup.add(core);

      for (const ca of [0, 1, 2, 3]) {
        const ang = (ca * Math.PI) / 2 + Math.PI / 4;
        const rx = Math.cos(ang) * 0.056;
        const rz = Math.sin(ang) * 0.056;
        makeStrutBetween(
          `lantern_rib_${tag}_${ca + 1}`,
          [lx + rx, ly - 0.12, lanternZ + rz],
          [lx + rx * 1.12, ly + 0.015, lanternZ + rz * 1.12],
          0.007,
          matIron,
          { embed: 0.01, radialSeg: 6, parent: animGroup }
        );
      }
    }

    backPlateGeo.dispose();
    hoodGeo.dispose();
    cupGeo.dispose();
    lanternCoreGeo.dispose();
  }

  // 7. Standard Modular Sockets & Passable Doorway Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.35], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(pierNodes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(pierNodes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider([headerMesh, cornice], { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}