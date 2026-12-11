// Asset: gothic_column_plinth | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Stepped Gothic cathedral column plinth with engaged corner colonnettes, lancet blind-arch panels,
// diagonal crocketed buttresses, and an asymmetric wrought-iron votive lantern sconce.

export const meta = {
  id: 'gothic_column_plinth',
  name: 'Gothic Column Plinth',
  pack: 'victorian_gothic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'pedestal_support', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['gothic', 'column', 'plinth', 'pedestal', 'cathedral', 'victorian', 'stone', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top octagonal column seat for mounting a column shaft, statue, brazier, or relic',
    wall_mount: 'Front lancet dado face for mounting plaques, crests, or torches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cathedral_limestone',
      options: ['cathedral_limestone', 'obsidian_basalt', 'mossy_abbey']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.05,
      max: 1.70,
      step: 0.05
    },
    hasCornerButtresses: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasVotiveLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cathedral Limestone Plinth',
      values: { colorway: 'cathedral_limestone', accentColor: '', plinthHeight: 1.35, hasCornerButtresses: true, hasVotiveLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Pedestal',
      values: { colorway: 'cathedral_limestone', accentColor: '', plinthHeight: 1.05, hasCornerButtresses: false, hasVotiveLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Basalt Pier Base',
      values: { colorway: 'obsidian_basalt', accentColor: '', plinthHeight: 1.70, hasCornerButtresses: true, hasVotiveLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Vigil Lit Basalt Plinth',
      values: { colorway: 'obsidian_basalt', accentColor: '#FF9E2C', plinthHeight: 1.45, hasCornerButtresses: true, hasVotiveLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Mossy Abbey Buttress Base',
      values: { colorway: 'mossy_abbey', accentColor: '#3FB950', plinthHeight: 1.50, hasCornerButtresses: true, hasVotiveLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gothic_fluted_column_shaft',
    'gothic_pointed_arch_vault',
    'victorian_wrought_iron_lantern',
    'cathedral_stone_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cathedral_limestone', 'obsidian_basalt', 'mossy_abbey'], 'cathedral_limestone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 1.05, 1.70, 1.35);
  const hasCornerButtresses = options.hasCornerButtresses !== undefined ? Boolean(options.hasCornerButtresses) : true;
  const hasVotiveLantern = options.hasVotiveLantern !== undefined ? Boolean(options.hasVotiveLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasCornerButtresses, hasVotiveLantern, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cathedral_limestone: {
      stone: '#8B8E94', trim: '#A9ABB0', darkStone: '#5F646E',
      iron: '#323740', brass: '#C89B48', moss: '#4E7A48', glow: '#FF9E2C'
    },
    obsidian_basalt: {
      stone: '#484E5A', trim: '#636B7A', darkStone: '#313640',
      iron: '#242932', brass: '#D4A24C', moss: '#3B664A', glow: '#FF9E2C'
    },
    mossy_abbey: {
      stone: '#737D74', trim: '#8F998E', darkStone: '#4D5750',
      iron: '#2E343B', brass: '#B8924A', moss: '#4B8242', glow: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cathedral_limestone;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = plinthHeight * S;
  const footW = 1.04 * S;
  const footH = 0.14 * S;
  const subW = 0.90 * S;
  const subH = 0.13 * S;
  const moldH = 0.11 * S;
  const neckH = 0.08 * S;
  const capH = 0.13 * S;
  const seatH = 0.11 * S;
  const dadoH = Math.max(0.36 * S, totalH - (footH + subH + moldH + neckH + capH + seatH));
  const dadoW = 0.66 * S;
  const subBotY = footH - 0.012 * S;
  const moldBotY = subBotY + subH - 0.010 * S;
  const dadoBotY = moldBotY + moldH - 0.012 * S;
  const dadoMidY = dadoBotY + dadoH * 0.5;
  const neckBotY = dadoBotY + dadoH - 0.012 * S;
  const capBotY = neckBotY + neckH - 0.010 * S;
  const seatBotY = capBotY + capH - 0.010 * S;
  const topSeatY = seatBotY + seatH;

  const L = strictLayout({
    S,
    totalH,
    footW, footH,
    subW, subH, subBotY,
    moldH, moldBotY,
    dadoW, dadoH, dadoBotY, dadoMidY,
    neckW: dadoW + 0.10 * S, neckH, neckBotY,
    capW: dadoW + 0.24 * S, capH, capBotY,
    rSeat: 0.34 * S, seatH, seatBotY, topSeatY,
    rColonnette: 0.056 * S,
    rDowel: 0.036 * S,
    rLantern: 0.085 * S,
    rFlame: 0.034 * S
  });

  const stoneRough = clamp(roleProfile?.roughnessLadder?.primary, 0.84, 0.92, 0.88);
  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: stoneRough, metalness: 0.02, aoYRange: [0, L.topSeatY]
  });
  const matTrim = makeMat('mat_plinth_trim', 'stone_mineral', {
    color: pal.trim, roughness: 0.82, metalness: 0.04, aoYRange: [0, L.topSeatY]
  });
  const matDarkStone = makeMat('mat_plinth_dark_stone', 'stone_mineral', {
    color: pal.darkStone, roughness: 0.86, metalness: 0.03, aoYRange: [0, L.topSeatY]
  });
  const matIron = makeMat('mat_plinth_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_plinth_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matMoss = makeMat('mat_plinth_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.02
  });
  const matGlass = makeMat('mat_plinth_glass', 'glass_clear', {
    color: '#D8EEFF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, renderOrder: 6
  });
  const matFlame = makeMat('mat_plinth_flame', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cathedral_limestone;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_plinth_trim) matByName.mat_plinth_trim.color.set(p.trim);
    if (matByName.mat_plinth_dark_stone) matByName.mat_plinth_dark_stone.color.set(p.darkStone);
    if (matByName.mat_plinth_iron) matByName.mat_plinth_iron.color.set(p.iron);
    if (matByName.mat_plinth_brass) matByName.mat_plinth_brass.color.set(p.brass);
    if (matByName.mat_plinth_moss) matByName.mat_plinth_moss.color.set(p.moss);
    if (matByName.mat_plinth_flame) {
      matByName.mat_plinth_flame.color.set(g);
      setDayEmissive(matByName.mat_plinth_flame, g, 0.32);
      setNightEmissive(matByName.mat_plinth_flame, g, 1.65);
    }
  });

  // --- Tier 1: Stepped Footing & Octagonal Attic Molding ---
  const footing = markNamedPart(makeMesh(
    'plinth_footing_base',
    bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footW, 0.024 * S, 2, 2.45)),
    matDarkStone
  ));
  footing.position.set(0, L.footH * 0.5, 0);
  animGroup.add(footing);

  const subBase = markNamedPart(makeMesh(
    'plinth_sub_base',
    bakeConvexEdgeHighlight(makeRoundedBox(L.subW, L.subH, L.subW, 0.022 * S, 2, 2.45, 0.96)),
    matStone
  ));
  subBase.position.set(0, L.subBotY + L.subH * 0.5, 0);
  animGroup.add(subBase);

  const baseMoldGeo = makeLatheProfile([
    [0, 0],
    [L.subW * 0.50, 0],
    [L.subW * 0.51, L.moldH * 0.25],
    [L.subW * 0.45, L.moldH * 0.48],
    [L.subW * 0.47, L.moldH * 0.72],
    [L.dadoW * 0.54, L.moldH],
    [0, L.moldH]
  ], 8, null, 28);
  const baseMold = markNamedPart(makeMesh('plinth_base_molding', bakeConvexEdgeHighlight(baseMoldGeo), matTrim));
  baseMold.position.set(0, L.moldBotY, 0);
  baseMold.rotation.y = Math.PI / 8;
  animGroup.add(baseMold);
  baseMoldGeo.dispose();

  // --- Tier 2: Tapered Dado Shaft, Recessed Lancet Panels & Corner Colonnettes ---
  const dadoCore = markNamedPart(makeMesh(
    'plinth_dado_core',
    makeRoundedBox(L.dadoW, L.dadoH, L.dadoW, 0.022 * S, 2, 2.5, 0.96),
    matStone
  ));
  dadoCore.position.set(0, L.dadoMidY, 0);
  animGroup.add(dadoCore);

  const panelW = L.dadoW * 0.62;
  const panelH = L.dadoH * 0.76;
  const panelD = 0.068 * S;
  const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.044 * S, 0.032 * S, 0.010 * S);
  const archHalfW = panelW * 0.36;
  const archPeakY = panelH * 0.16;
  const archPts = [
    [-archHalfW, -0.02 * S],
    [-archHalfW, 0.03 * S],
    [-archHalfW * 0.58, archPeakY * 0.68],
    [0, archPeakY],
    [archHalfW * 0.58, archPeakY * 0.68],
    [archHalfW, 0.03 * S],
    [archHalfW, -0.02 * S],
    [archHalfW * 0.74, -0.02 * S],
    [archHalfW * 0.74, 0.02 * S],
    [archHalfW * 0.42, archPeakY * 0.46],
    [0, archPeakY * 0.70],
    [-archHalfW * 0.42, archPeakY * 0.46],
    [-archHalfW * 0.74, 0.02 * S],
    [-archHalfW * 0.74, -0.02 * S]
  ];
  const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S }));

  const faceConfigs = [
    { tag: 'f', x: 0, z: L.dadoW * 0.5 + 0.010 * S, ry: 0, decalFace: '+z' },
    { tag: 'b', x: 0, z: -(L.dadoW * 0.5 + 0.010 * S), ry: Math.PI, decalFace: '-z' },
    { tag: 'l', x: L.dadoW * 0.5 + 0.010 * S, z: 0, ry: Math.PI * 0.5, decalFace: null },
    { tag: 'r', x: -(L.dadoW * 0.5 + 0.010 * S), z: 0, ry: -Math.PI * 0.5, decalFace: null }
  ];

  const quatrefoilMat = makeCanvasDecal('mat_plinth_quatrefoil', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = '#3B404A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C89B48';
    ctx2d.lineWidth = w * 0.045;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E0C078';
    ctx2d.lineWidth = w * 0.032;
    const lobeDist = rOuter * 0.36;
    const lobeR = rOuter * 0.28;
    for (let k = 0; k < 4; k++) {
      const ang = (k * Math.PI) * 0.5;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(ang) * lobeDist, cy + Math.sin(ang) * lobeDist, lobeR, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.28, clipCircle: true });

  const decalSize = Math.min(panelW * 0.58, panelH * 0.42);
  for (const fc of faceConfigs) {
    const panel = markNamedPart(makeMesh(`plinth_panel_${fc.tag}`, panelGeo, matTrim));
    panel.position.set(fc.x, L.dadoMidY, fc.z);
    panel.rotation.y = fc.ry;
    animGroup.add(panel);

    const arch = makeMesh(`plinth_arch_${fc.tag}`, archGeo, matTrim);
    const nx = Math.sin(fc.ry);
    const nz = Math.cos(fc.ry);
    arch.position.set(fc.x + nx * 0.034 * S, L.dadoMidY + panelH * 0.20, fc.z + nz * 0.034 * S);
    arch.rotation.y = fc.ry;
    animGroup.add(arch);

    if (fc.decalFace) {
      mountSurfaceDecal(`plinth_quatrefoil_${fc.tag}`, panel, quatrefoilMat, [decalSize, decalSize], {
        face: '+z',
        shape: 'circle',
        insideRecess: true,
        recessDepth: 0.032 * S,
        offsetUV: [0, -panelH * 0.10],
        surfaceOffset: 0.0045 * S,
        parent: panel
      });
    }
  }
  panelGeo.dispose();
  archGeo.dispose();

  // Engaged Gothic corner colonnettes + wrought iron tie clamps
  const colH = L.dadoH + 0.02 * S;
  const colGeo = makeLatheProfile([
    [0, 0],
    [L.rColonnette * 1.38, 0],
    [L.rColonnette * 1.38, colH * 0.08],
    [L.rColonnette * 1.15, colH * 0.14],
    [L.rColonnette * 0.96, colH * 0.19],
    [L.rColonnette * 0.92, colH * 0.80],
    [L.rColonnette * 1.18, colH * 0.87],
    [L.rColonnette * 1.42, colH * 0.94],
    [L.rColonnette * 1.42, colH],
    [0, colH]
  ], 12, null, 26);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.11 * S, 0.008 * S, 1, 2.8));
  const cornerOff = L.dadoW * 0.46;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
      const colonnette = makeMesh(`plinth_colonnette_${cTag}`, colGeo, matTrim);
      colonnette.position.set(sx * cornerOff, L.dadoBotY - 0.01 * S, sz * cornerOff);
      animGroup.add(colonnette);

      const ironClamp = makeMesh(`plinth_iron_clamp_${cTag}`, clampGeo, matIron);
      ironClamp.position.set(sx * (cornerOff + 0.012 * S), L.dadoMidY, sz * (cornerOff + 0.012 * S));
      ironClamp.rotation.y = Math.PI * 0.25;
      animGroup.add(ironClamp);
    }
  }
  colGeo.dispose();
  clampGeo.dispose();

  // --- Tier 3: Necking Collar, Cornice Abacus & Octagonal Column Seat ---
  const neckCollar = markNamedPart(makeMesh(
    'plinth_neck_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.neckW, L.neckH, L.neckW, 0.018 * S, 2, 2.5, 1.05)),
    matDarkStone
  ));
  neckCollar.position.set(0, L.neckBotY + L.neckH * 0.5, 0);
  animGroup.add(neckCollar);

  const corniceCap = markNamedPart(makeMesh(
    'plinth_cornice_abacus',
    bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capW, 0.024 * S, 2, 2.45, 1.06)),
    matTrim
  ));
  corniceCap.position.set(0, L.capBotY + L.capH * 0.5, 0);
  animGroup.add(corniceCap);

  const seatGeo = makeLatheProfile([
    [0, 0],
    [L.rSeat * 1.08, 0],
    [L.rSeat * 1.12, L.seatH * 0.30],
    [L.rSeat * 0.96, L.seatH * 0.55],
    [L.rSeat * 1.00, L.seatH * 0.82],
    [L.rSeat * 0.92, L.seatH],
    [0, L.seatH]
  ], 16, null, 28);
  const columnSeat = markNamedPart(makeMesh('plinth_column_seat', bakeConvexEdgeHighlight(seatGeo), matStone));
  columnSeat.position.set(0, L.seatBotY, 0);
  animGroup.add(columnSeat);
  seatGeo.dispose();

  // Top brass centering plate & alignment dowel pin (top-down polish)
  const dowelPlateGeo = makeLatheProfile([
    [0, 0],
    [L.rSeat * 0.44, 0],
    [L.rSeat * 0.44, 0.016 * S],
    [L.rSeat * 0.36, 0.022 * S],
    [0, 0.022 * S]
  ], 12, null, 26);
  const dowelPlate = markNamedPart(makeMesh('plinth_top_dowel_plate', dowelPlateGeo, matBrass));
  dowelPlate.position.set(0, L.topSeatY - 0.008 * S, 0);
  animGroup.add(dowelPlate);
  dowelPlateGeo.dispose();

  const dowelPinGeo = makeLatheProfile([
    [0, 0],
    [L.rDowel, 0],
    [L.rDowel, 0.045 * S],
    [L.rDowel * 0.72, 0.060 * S],
    [0, 0.060 * S]
  ], 10, null, 26);
  const dowelPin = makeMesh('plinth_top_dowel_pin', dowelPinGeo, matIron);
  dowelPin.position.set(0, L.topSeatY + 0.008 * S, 0);
  animGroup.add(dowelPin);
  dowelPinGeo.dispose();

  // --- Structure Knob 1: Diagonal Stepped Corner Buttresses ---
  if (hasCornerButtresses) {
    const butH = L.dadoH * 0.62 + L.subH;
    const butW = 0.16 * S;
    const butD = 0.24 * S;
    const butPierGeo = bakeConvexEdgeHighlight(makeRoundedBox(butW, butH, butD, 0.016 * S, 2, 2.5, 0.86));
    const butCapPts = [
      [-butD * 0.50, 0],
      [butD * 0.50, 0],
      [butD * 0.50, 0.03 * S],
      [-butD * 0.46, 0.14 * S],
      [-butD * 0.50, 0.14 * S]
    ];
    const butCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(butCapPts, butW * 1.06, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S }));
    const butBandGeo = makeRoundedBox(butW * 1.08, 0.036 * S, butD * 0.96, 0.008 * S, 1, 2.8);
    const butRadial = L.dadoW * 0.56;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bTag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
        const ang = Math.atan2(sx, sz);
        const bx = sx * butRadial;
        const bz = sz * butRadial;

        const pier = makeMesh(`buttress_pier_${bTag}`, butPierGeo, matStone);
        pier.position.set(bx, L.footH + butH * 0.5 - 0.02 * S, bz);
        pier.rotation.y = ang;
        animGroup.add(pier);

        const cap = makeMesh(`buttress_cap_${bTag}`, butCapGeo, matTrim);
        cap.position.set(bx, L.footH + butH - 0.03 * S, bz);
        cap.rotation.y = ang;
        animGroup.add(cap);

        const band = makeMesh(`buttress_band_${bTag}`, butBandGeo, matIron);
        band.position.set(bx, L.footH + butH * 0.44, bz);
        band.rotation.y = ang;
        animGroup.add(band);
      }
    }
    butPierGeo.dispose();
    butCapGeo.dispose();
    butBandGeo.dispose();
  }

  // --- Structure Knob 2: Asymmetric Wrought-Iron Votive Lantern & Stone Moss Accent ---
  if (hasVotiveLantern) {
    const lanX = L.dadoW * 0.5 + 0.19 * S;
    const lanZ = L.dadoW * 0.28;
    const armY = L.dadoBotY + L.dadoH * 0.80;
    const wallAttachX = L.dadoW * 0.47;

    const wallPlate = markNamedPart(makeMesh(
      'lantern_wall_plate',
      bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.18 * S, 0.095 * S, 0.008 * S, 1, 2.7)),
      matIron
    ));
    wallPlate.position.set(L.dadoW * 0.5 + 0.004 * S, armY - 0.03 * S, lanZ);
    animGroup.add(wallPlate);

    makeStrutBetween('lantern_arm_top', [wallAttachX, armY, lanZ], [lanX + 0.02 * S, armY, lanZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('lantern_arm_brace', [wallAttachX, armY - 0.11 * S, lanZ], [lanX - 0.04 * S, armY, lanZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('lantern_chain', [lanX, armY, lanZ], [lanX, armY - 0.12 * S, lanZ], 0.010 * S, matBrass, { parent: animGroup, embed: 0.016 * S });

    const lanTopY = armY - 0.11 * S;
    const lanCapGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.18, 0],
      [L.rLantern * 0.72, 0.065 * S],
      [L.rLantern * 0.24, 0.10 * S],
      [0, 0.10 * S]
    ], 6, null, 28);
    const lanCap = markNamedPart(makeMesh('lantern_hood_cap', bakeConvexEdgeHighlight(lanCapGeo), matIron));
    lanCap.position.set(lanX, lanTopY - 0.08 * S, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.42, 0],
      [L.rLantern * 1.05, 0.045 * S],
      [L.rLantern * 0.96, 0.062 * S],
      [0, 0.062 * S]
    ], 6, null, 28);
    const lanBase = makeMesh('lantern_base_cup', bakeConvexEdgeHighlight(lanBaseGeo), matIron);
    lanBase.position.set(lanX, lanTopY - 0.28 * S, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.80, 0],
      [L.rLantern * 0.90, 0.15 * S],
      [0, 0.15 * S]
    ], 6, null, 28);
    const lanGlass = markNamedPart(makeMesh('lantern_glass_cage', lanGlassGeo, matGlass, false));
    lanGlass.position.set(lanX, lanTopY - 0.225 * S, lanZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const flame = markNamedPart(makeMesh(
      'lantern_flame_core',
      makeFaceted(new THREE.OctahedronGeometry(L.rFlame, 0)),
      matFlame,
      false
    ));
    flame.position.set(lanX, lanTopY - 0.155 * S, lanZ);
    flame.scale.set(0.85, 1.35, 0.85);
    animGroup.add(flame);

    // Opposite-side moss tuft on the lower footing ledge for balanced organic asymmetry
    const mossTuft = makeMesh(
      'plinth_moss_tuft',
      makeSmoothBlob(0.09 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.3, scaleY: 0.55, scaleZ: 1.1, seed: 11 }),
      matMoss
    );
    mossTuft.position.set(-L.subW * 0.44, L.footH + 0.012 * S, L.subW * 0.36);
    animGroup.add(mossTuft);
  }

  // --- Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.topSeatY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.dadoMidY, L.dadoW * 0.5 + 0.042 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_plinth_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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