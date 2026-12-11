// Asset: dungeon_shrine_altar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'dungeon_shrine_altar',
  name: 'Dungeon Shrine Altar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_shrine', 'offering_surface', 'customizable_colorway'],
  sceneTags: ['dungeon', 'shrine', 'altar', 'arcane', 'fantasy', 'prop', 'ritual'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center-front offering pad on the altar mensa for relics, tomes, or quest pickups',
    slot_1: 'Left mensa offering tray for potions, scrolls, or ritual props',
    slot_2: 'Right mensa offering tray for candles, keys, or small pickups',
    front_entry: 'Floor-level kneeling and prayer interaction point directly in front of the altar'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_obsidian',
      options: ['crypt_obsidian', 'sanctum_marble', 'crimson_catacomb']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    altarWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.05,
      max: 1.75,
      step: 0.05
    },
    hasCandelabra: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBackArch: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Crypt Shrine',
      values: { colorway: 'crypt_obsidian', accentColor: '', altarWidth: 1.36, hasCandelabra: true, hasBackArch: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Marble Altar',
      values: { colorway: 'sanctum_marble', accentColor: '', altarWidth: 1.05, hasCandelabra: false, hasBackArch: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Sanctum High Altar',
      values: { colorway: 'sanctum_marble', accentColor: '#FF9E2C', altarWidth: 1.70, hasCandelabra: true, hasBackArch: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Arcane Shrine',
      values: { colorway: 'crimson_catacomb', accentColor: '#00E5FF', altarWidth: 1.40, hasCandelabra: true, hasBackArch: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Brazier Offering Table',
      values: { colorway: 'crimson_catacomb', accentColor: '#FF3B6B', altarWidth: 1.25, hasCandelabra: true, hasBackArch: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_brazier_stand',
    'wall_mounted_torch',
    'stylized_treasure_chest',
    'stone_gargoyle_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_obsidian', 'sanctum_marble', 'crimson_catacomb'], 'crypt_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const altarWidth = clamp(options.altarWidth, 1.05, 1.75, 1.36);
  const hasCandelabra = options.hasCandelabra !== undefined ? Boolean(options.hasCandelabra) : true;
  const hasBackArch = options.hasBackArch !== undefined ? Boolean(options.hasBackArch) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, altarWidth, hasCandelabra, hasBackArch, nightMode, scale: scaleVal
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
    crypt_obsidian: {
      stone: '#6B7380',
      stoneDark: '#474E5A',
      cloth: '#2F5FA8',
      iron: '#363D47',
      brass: '#D4A24C',
      wax: '#F5EAD6',
      rune: '#00E5FF'
    },
    sanctum_marble: {
      stone: '#C8C5BC',
      stoneDark: '#8E8A80',
      cloth: '#8F2D3C',
      iron: '#454C56',
      brass: '#E2B455',
      wax: '#FFF6E5',
      rune: '#FF9E2C'
    },
    crimson_catacomb: {
      stone: '#5E5862',
      stoneDark: '#3E3842',
      cloth: '#B83344',
      iron: '#2F333B',
      brass: '#C99546',
      wax: '#EFE3CE',
      rune: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_obsidian;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const altarW = altarWidth * S;
  const dais1W = altarW + 0.42 * S;
  const dais1D = 1.24 * S;
  const dais1H = 0.13 * S;
  const dais2W = altarW + 0.20 * S;
  const dais2D = 1.00 * S;
  const dais2H = 0.11 * S;
  const daisTopY = dais1H + dais2H;
  const pedW = altarW * 0.78;
  const pedD = 0.56 * S;
  const pedH = 0.66 * S;
  const mensaW = altarW;
  const mensaD = 0.76 * S;
  const mensaH = 0.14 * S;
  const mensaTopY = daisTopY + pedH + mensaH;
  const coreY = mensaTopY + 0.34 * S;
  const archSpanHalf = altarW * 0.46;
  const archPillarH = 1.18 * S;
  const archZ = -dais2D * 0.36;
  const candX = dais1W * 0.5 + 0.24 * S;
  const candZ = 0.04 * S;

  const L = strictLayout({
    S, altarW, dais1W, dais1D, dais1H, dais2W, dais2D, dais2H, daisTopY,
    pedW, pedD, pedH, mensaW, mensaD, mensaH, mensaTopY, coreY,
    archSpanHalf, archPillarH, archZ, candX, candZ
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matStoneDark = makeMat('mat_altar_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
  });
  const matCloth = makeMat('mat_altar_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_altar_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_altar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_altar_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matRune = makeMat('mat_altar_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_obsidian;
    const eHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_altar_stone_dark) matByName.mat_altar_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_altar_cloth) matByName.mat_altar_cloth.color.set(p.cloth);
    if (matByName.mat_altar_iron) matByName.mat_altar_iron.color.set(p.iron);
    if (matByName.mat_altar_brass) matByName.mat_altar_brass.color.set(p.brass);
    if (matByName.mat_altar_wax) matByName.mat_altar_wax.color.set(p.wax);
    if (matByName.mat_altar_rune) {
      matByName.mat_altar_rune.color.set(eHex);
      setDayEmissive(matByName.mat_altar_rune, eHex, 0.22);
      setNightEmissive(matByName.mat_altar_rune, eHex, 1.45);
    }
  });

  // 1. Stepped Stone Dais (Primary Base)
  const dais1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.dais1W, L.dais1H, L.dais1D, 0.022 * S, 2, smoothVal, 0.97));
  const dais1Mesh = markNamedPart(makeMesh('altar_dais_lower', dais1Geo, matStoneDark));
  dais1Mesh.position.set(0, L.dais1H * 0.5, 0);
  animGroup.add(dais1Mesh);
  dais1Geo.dispose();

  const dais2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.dais2W, L.dais2H, L.dais2D, 0.020 * S, 2, smoothVal, 0.96));
  const dais2Mesh = markNamedPart(makeMesh('altar_dais_upper', dais2Geo, matStone));
  dais2Mesh.position.set(0, L.dais1H + L.dais2H * 0.5, 0);
  animGroup.add(dais2Mesh);
  dais2Geo.dispose();

  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.14 * S, 0.018 * S, 1, 2.6, 0.90));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const curb = makeMesh(`altar_dais_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, curbGeo, matStoneDark);
      curb.position.set(sx * (L.dais1W * 0.5 - 0.08 * S), L.dais1H + 0.055 * S, sz * (L.dais1D * 0.5 - 0.08 * S));
      curb.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.03);
      animGroup.add(curb);
    }
  }
  curbGeo.dispose();

  // 2. Central Pedestal & Front/Back Recessed Relief Bays
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.024 * S, 2, smoothVal, 0.95));
  const pedMesh = markNamedPart(makeMesh('altar_pedestal', pedGeo, matStone));
  pedMesh.position.set(0, L.daisTopY + L.pedH * 0.5, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const frontBayGeo = makeRecessedPanel(L.pedW * 0.68, L.pedH * 0.68, 0.055 * S, 0.042 * S, 0.030 * S, 0.009 * S, { face: '+z' });
  const frontBay = markNamedPart(makeMesh('altar_front_relief_bay', frontBayGeo, matStoneDark));
  frontBay.position.set(0, L.daisTopY + L.pedH * 0.5, L.pedD * 0.5 - 0.008 * S);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  const backBayGeo = makeRecessedPanel(L.pedW * 0.68, L.pedH * 0.68, 0.055 * S, 0.042 * S, 0.030 * S, 0.009 * S, { face: '-z' });
  const backBay = markNamedPart(makeMesh('altar_back_relief_bay', backBayGeo, matStoneDark));
  backBay.position.set(0, L.daisTopY + L.pedH * 0.5, -L.pedD * 0.5 + 0.008 * S);
  animGroup.add(backBay);
  backBayGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.pedH + 0.014 * S, 0.082 * S, 0.014 * S, 1, 2.8));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.042 * S, 0.098 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.pedW * 0.5 - 0.025 * S);
      const pz = sz * (L.pedD * 0.5 - 0.025 * S);
      const pilaster = makeMesh(`altar_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStoneDark);
      pilaster.position.set(px, L.daisTopY + L.pedH * 0.5, pz);
      animGroup.add(pilaster);

      for (const [bandIdx, by] of [[1, L.daisTopY + 0.14 * S], [2, L.daisTopY + L.pedH - 0.14 * S]]) {
        const strap = makeMesh(`altar_strap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${bandIdx}`, strapGeo, matIron);
        strap.position.set(px, by, pz);
        animGroup.add(strap);

        const riv = makeMesh(`altar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${bandIdx}`, rivetGeo, matBrass);
        riv.position.set(px + sx * 0.032 * S, by, pz + sz * 0.048 * S);
        animGroup.add(riv);
      }
    }
  }
  pilasterGeo.dispose(); strapGeo.dispose(); rivetGeo.dispose();

  // Pedestal Side Rune Medallions (Front + Back Decals)
  const matSigilDecal = makeCanvasDecal('mat_altar_sigil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#E8C56E';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, h * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.58, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.lineTo(w * 0.42, h * 0.5);
    ctx2d.closePath();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fill();
    for (const dx of [-0.28, 0.28]) {
      ctx2d.beginPath();
      ctx2d.arc(w * (0.5 + dx), h * 0.5, 9, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.30 });

  mountSurfaceDecal('altar_back_sigil', backBay, matSigilDecal, [L.pedW * 0.44, L.pedH * 0.32], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.030 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Under-Cornice & Overhanging Mensa Slab (Top-Down Recessed Offering Basin)
  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mensaW - 0.12 * S, 0.055 * S, L.mensaD - 0.12 * S, 0.014 * S, 1, 2.8, 1.08));
  const cornice = makeMesh('altar_cornice', corniceGeo, matStoneDark);
  cornice.position.set(0, L.daisTopY + L.pedH - 0.015 * S, 0);
  animGroup.add(cornice);
  corniceGeo.dispose();

  const mensaGeo = makeRecessedPanel(L.mensaW, L.mensaH, L.mensaD, 0.085 * S, 0.026 * S, 0.018 * S, { upAxis: '+y' });
  const mensaMesh = markNamedPart(makeMesh('altar_mensa_slab', mensaGeo, matStone));
  mensaMesh.position.set(0, L.daisTopY + L.pedH + L.mensaH * 0.5, 0);
  animGroup.add(mensaMesh);
  mensaGeo.dispose();

  const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mensaW + 0.018 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 3.0));
  for (const sz of [-1, 1]) {
    const bar = makeMesh(`altar_mensa_trim_${sz > 0 ? 'f' : 'b'}`, trimBarGeo, matBrass);
    bar.position.set(0, L.daisTopY + L.pedH + L.mensaH * 0.52, sz * (L.mensaD * 0.5 + 0.004 * S));
    animGroup.add(bar);
  }
  trimBarGeo.dispose();

  // 4. Draped Ceremonial Runner Cloth (Front + Top + Back)
  const runnerW = L.pedW * 0.36;
  const runnerTopGeo = makeRoundedBox(runnerW, 0.014 * S, L.mensaD + 0.024 * S, 0.005 * S, 1, 2.8);
  const runnerTop = markNamedPart(makeMesh('altar_runner_top', runnerTopGeo, matCloth));
  runnerTop.position.set(0, L.mensaTopY + 0.002 * S, 0);
  animGroup.add(runnerTop);
  runnerTopGeo.dispose();

  const drapeH = L.pedH * 0.78;
  const drapeGeo = makeSubdividedSheet(runnerW, drapeH, 0.016 * S, {
    segX: 8, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.92,
    curveZ: 0.018 * S, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
  });
  const hemBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(runnerW * 0.94, 0.024 * S, 0.024 * S, 0.006 * S, 1, 3.0));
  for (const sz of [1, -1]) {
    const drape = markNamedPart(makeMesh(`altar_runner_drape_${sz > 0 ? 'f' : 'b'}`, drapeGeo, matCloth));
    drape.position.set(0, L.mensaTopY - 0.004 * S, sz * (L.mensaD * 0.5 + 0.012 * S));
    if (sz < 0) drape.rotation.y = Math.PI;
    animGroup.add(drape);

    const hemBar = makeMesh(`altar_runner_hem_${sz > 0 ? 'f' : 'b'}`, hemBarGeo, matBrass);
    hemBar.position.set(0, L.mensaTopY - drapeH - 0.004 * S, sz * (L.mensaD * 0.5 + 0.024 * S));
    animGroup.add(hemBar);
  }
  drapeGeo.dispose(); hemBarGeo.dispose();

  mountSurfaceDecal('altar_front_banner_sigil', runnerTop, matSigilDecal, [runnerW * 0.72, runnerW * 0.36], {
    face: '+y',
    offsetUV: [0, -L.mensaD * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Central Reliquary Cradle & Floating Arcane Crystal (core_pivot)
  const cradleGeo = makeLatheProfile([
    [0, 0],
    [0.14 * S, 0],
    [0.15 * S, 0.025 * S],
    [0.095 * S, 0.055 * S],
    [0.068 * S, 0.11 * S],
    [0.125 * S, 0.16 * S],
    [0.105 * S, 0.175 * S],
    [0.055 * S, 0.145 * S],
    [0, 0.140 * S]
  ], 14);
  const cradleMesh = markNamedPart(makeMesh('altar_reliquary_cradle', cradleGeo, matBrass));
  cradleMesh.position.set(0, L.mensaTopY - 0.022 * S, -0.02 * S);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const prongPts = [
    [0.105 * S, 0.12 * S, 0],
    [0.145 * S, 0.21 * S, 0],
    [0.132 * S, 0.32 * S, 0],
    [0.095 * S, 0.39 * S, 0]
  ];
  const prongGeo = makeTaperedTube(prongPts, [0.016 * S, 0.013 * S, 0.010 * S, 0.006 * S], 10, 8);
  for (let pi = 0; pi < 4; pi++) {
    const prong = makeMesh(`altar_cradle_prong_${pi + 1}`, prongGeo, matIron);
    prong.position.set(0, L.mensaTopY - 0.018 * S, -0.02 * S);
    prong.rotation.y = (pi * Math.PI) / 2 + Math.PI / 4;
    animGroup.add(prong);
  }
  prongGeo.dispose();

  const basinRuneRing = makeMesh('altar_basin_rune_ring', new THREE.TorusGeometry(0.165 * S, 0.009 * S, 8, 24), matRune, false);
  basinRuneRing.rotation.x = Math.PI / 2;
  basinRuneRing.position.set(0, L.mensaTopY - 0.016 * S, -0.02 * S);
  animGroup.add(basinRuneRing);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, -0.02 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.024 * S, bobHz: 0.65 }
  }));

  const rCrystal = 0.095 * S;
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0)));
  crystalGeo.scale(0.82, 1.55, 0.82);
  const crystalMesh = markNamedPart(makeMesh('altar_arcane_crystal', crystalGeo, matRune, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const haloGeo = new THREE.TorusGeometry(0.135 * S, 0.010 * S, 8, 22);
  const haloMesh = makeMesh('altar_crystal_halo', haloGeo, matBrass, false);
  haloMesh.rotation.set(0.55, 0.35, 0.25);
  haloMesh.userData.allowFloat = true;
  corePivot.add(haloMesh);
  haloGeo.dispose();

  // 6. Asymmetric Ritual Props on Mensa (Chalice + Scroll on +X, Twin Candles on -X)
  const chaliceGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.052 * S, 0.016 * S],
    [0.016 * S, 0.032 * S],
    [0.018 * S, 0.095 * S],
    [0.068 * S, 0.145 * S],
    [0.062 * S, 0.165 * S],
    [0.050 * S, 0.165 * S],
    [0.042 * S, 0.115 * S],
    [0, 0.105 * S]
  ], 12);
  const chalice = markNamedPart(makeMesh('altar_offering_chalice', chaliceGeo, matBrass));
  chalice.position.set(L.mensaW * 0.33, L.mensaTopY - 0.022 * S, 0.06 * S);
  animGroup.add(chalice);
  chaliceGeo.dispose();

  const scrollGeo = makeTaperedTube(
    [[-0.08 * S, 0, 0], [0, 0.004 * S, 0], [0.08 * S, 0, 0]],
    [0.022 * S, 0.020 * S, 0.022 * S],
    8, 10
  );
  const scrollMesh = makeMesh('altar_ritual_scroll', scrollGeo, matWax);
  scrollMesh.position.set(L.mensaW * 0.31, L.mensaTopY - 0.004 * S, -0.14 * S);
  scrollMesh.rotation.y = 0.42;
  animGroup.add(scrollMesh);
  scrollGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0.012 * S], [0.011 * S, 0.028 * S], [0.004 * S, 0.044 * S], [0, 0.052 * S]
  ], 8);
  const candleSpecs = [
    { name: 'altar_candle_tall', x: -L.mensaW * 0.33, z: -0.05 * S, h: 0.16 * S, r: 0.028 * S },
    { name: 'altar_candle_short', x: -L.mensaW * 0.27, z: 0.09 * S, h: 0.105 * S, r: 0.025 * S }
  ];
  for (const cs of candleSpecs) {
    const cGeo = makeLatheProfile([
      [0, 0], [cs.r * 1.15, 0], [cs.r, 0.02 * S], [cs.r * 0.96, cs.h * 0.88], [cs.r * 0.86, cs.h], [0, cs.h]
    ], 10);
    const cMesh = makeMesh(cs.name, cGeo, matWax);
    cMesh.position.set(cs.x, L.mensaTopY - 0.022 * S, cs.z);
    animGroup.add(cMesh);
    cGeo.dispose();

    const fMesh = makeMesh(`${cs.name}_flame`, flameGeo, matRune, false);
    fMesh.position.set(cs.x, L.mensaTopY - 0.022 * S + cs.h - 0.004 * S, cs.z);
    animGroup.add(fMesh);
  }

  // 7. Optional Structure: Gothic Reliquary Back Arch (hasBackArch)
  const archGroupNodes = [];
  if (hasBackArch) {
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.archPillarH, 0.16 * S, 0.020 * S, 1, 2.6, 0.92));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.085 * S, 0.21 * S, 0.016 * S, 1, 2.8, 1.08));
    const basePlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.11 * S, 0.22 * S, 0.016 * S, 1, 2.8, 0.92));

    for (const sx of [-1, 1]) {
      const px = sx * L.archSpanHalf;
      const pBase = makeMesh(`altar_arch_base_${sx > 0 ? 'l' : 'r'}`, basePlinthGeo, matStoneDark);
      pBase.position.set(px, L.daisTopY + 0.05 * S, L.archZ);
      animGroup.add(pBase);
      archGroupNodes.push(pBase);

      const pillar = markNamedPart(makeMesh(`altar_arch_pillar_${sx > 0 ? 'l' : 'r'}`, pillarGeo, matStone));
      pillar.position.set(px, L.daisTopY + L.archPillarH * 0.5, L.archZ);
      animGroup.add(pillar);
      archGroupNodes.push(pillar);

      const cap = makeMesh(`altar_arch_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matStoneDark);
      cap.position.set(px, L.daisTopY + L.archPillarH + 0.02 * S, L.archZ);
      animGroup.add(cap);
      archGroupNodes.push(cap);

      // Rear iron brace tying arch pillar into pedestal
      const brace = makeStrutBetween(
        `altar_arch_brace_${sx > 0 ? 'l' : 'r'}`,
        [px, L.daisTopY + L.pedH * 0.72, L.archZ + 0.04 * S],
        [sx * (L.pedW * 0.44), L.daisTopY + L.pedH * 0.68, -L.pedD * 0.45],
        0.018 * S,
        matIron,
        { embed: 0.025 * S, parent: animGroup }
      );
      archGroupNodes.push(brace);

      // Pointed gothic arch rib rising from pillar capital to apex
      const archStartY = L.daisTopY + L.archPillarH + 0.04 * S;
      const archApexY = archStartY + 0.56 * S;
      const ribPts = [
        [px, archStartY - 0.02 * S, L.archZ],
        [px * 0.88, archStartY + 0.24 * S, L.archZ],
        [px * 0.48, archStartY + 0.46 * S, L.archZ],
        [0, archApexY, L.archZ]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.072 * S, 0.068 * S, 0.064 * S, 0.062 * S], 14, 8, { profile: 'rect', aspect: 1.05 });
      const rib = markNamedPart(makeMesh(`altar_arch_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matStone));
      animGroup.add(rib);
      archGroupNodes.push(rib);
      ribGeo.dispose();
    }
    pillarGeo.dispose(); capGeo.dispose(); basePlinthGeo.dispose();

    const keystoneY = L.daisTopY + L.archPillarH + 0.58 * S;
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.12 * S, 0.13 * S], [0.12 * S, 0.13 * S], [0.095 * S, -0.10 * S], [0, -0.16 * S], [-0.095 * S, -0.10 * S]],
      0.16 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
    ));
    const keystone = markNamedPart(makeMesh('altar_arch_keystone', keystoneGeo, matStoneDark));
    keystone.position.set(0, keystoneY, L.archZ);
    animGroup.add(keystone);
    archGroupNodes.push(keystone);
    keystoneGeo.dispose();

    const keyGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
    for (const sz of [1, -1]) {
      const kGem = makeMesh(`altar_keystone_gem_${sz > 0 ? 'f' : 'b'}`, keyGemGeo, matRune, false);
      kGem.position.set(0, keystoneY, L.archZ + sz * 0.088 * S);
      animGroup.add(kGem);
    }
    keyGemGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.18 * S], [0.045 * S, 0.06 * S], [0.025 * S, -0.02 * S], [-0.025 * S, -0.02 * S], [-0.045 * S, 0.06 * S]],
      0.045 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const finial = makeMesh('altar_arch_finial', finialGeo, matBrass);
    finial.position.set(0, keystoneY + 0.13 * S, L.archZ);
    animGroup.add(finial);
    finialGeo.dispose();
  }

  // 8. Optional Structure: Flanking Wrought-Iron Candelabra Stands (hasCandelabra)
  if (hasCandelabra) {
    const standGeo = makeLatheProfile([
      [0, 0],
      [0.145 * S, 0],
      [0.135 * S, 0.032 * S],
      [0.062 * S, 0.075 * S],
      [0.034 * S, 0.14 * S],
      [0.028 * S, 0.56 * S],
      [0.052 * S, 0.62 * S],
      [0.026 * S, 0.68 * S],
      [0.026 * S, 0.96 * S],
      [0.135 * S, 1.04 * S],
      [0.148 * S, 1.07 * S],
      [0.115 * S, 1.07 * S],
      [0.092 * S, 1.025 * S],
      [0, 1.02 * S]
    ], 12);
    const footScrollPts = [
      [0.035 * S, 0.14 * S, 0],
      [0.115 * S, 0.10 * S, 0],
      [0.165 * S, 0.022 * S, 0]
    ];
    const footScrollGeo = makeTaperedTube(footScrollPts, [0.018 * S, 0.015 * S, 0.014 * S], 8, 8);
    const brazierCandleOffsets = [
      { dx: 0, dz: 0, h: 0.15 * S, r: 0.026 * S },
      { dx: 0.052 * S, dz: 0.036 * S, h: 0.10 * S, r: 0.022 * S },
      { dx: -0.050 * S, dz: -0.032 * S, h: 0.12 * S, r: 0.022 * S }
    ];

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cx = sx * L.candX;
      const stand = markNamedPart(makeMesh(`altar_candelabra_${sideTag}`, standGeo, matIron));
      stand.position.set(cx, 0, L.candZ);
      animGroup.add(stand);

      const collar = makeMesh(`altar_candelabra_collar_${sideTag}`, new THREE.TorusGeometry(0.138 * S, 0.012 * S, 8, 18), matBrass);
      collar.rotation.x = Math.PI / 2;
      collar.position.set(cx, 1.055 * S, L.candZ);
      animGroup.add(collar);

      for (let fi = 0; fi < 3; fi++) {
        const scroll = makeMesh(`altar_candelabra_foot_${sideTag}_${fi + 1}`, footScrollGeo, matIron);
        scroll.position.set(cx, 0, L.candZ);
        scroll.rotation.y = (fi * Math.PI * 2) / 3 + (sx > 0 ? 0.2 : -0.2);
        animGroup.add(scroll);
      }

      for (const [ci, co] of brazierCandleOffsets.entries()) {
        const bcGeo = makeLatheProfile([
          [0, 0], [co.r * 1.1, 0], [co.r, 0.018 * S], [co.r * 0.92, co.h], [0, co.h]
        ], 8);
        const bcMesh = makeMesh(`altar_candelabra_candle_${sideTag}_${ci + 1}`, bcGeo, matWax);
        bcMesh.position.set(cx + co.dx, 1.015 * S, L.candZ + co.dz);
        animGroup.add(bcMesh);
        bcGeo.dispose();

        const bfMesh = makeMesh(`altar_candelabra_flame_${sideTag}_${ci + 1}`, flameGeo, matRune, false);
        bfMesh.position.set(cx + co.dx, 1.015 * S + co.h - 0.004 * S, L.candZ + co.dz);
        animGroup.add(bfMesh);
      }
    }
    standGeo.dispose();
    footScrollGeo.dispose();
  }
  flameGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.mensaTopY + 0.006 * S, 0.20 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.mensaW * 0.32, L.mensaTopY + 0.004 * S, 0.18 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.mensaW * 0.32, L.mensaTopY + 0.004 * S, 0.18 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, 0, L.dais1D * 0.5 + 0.16 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([dais1Mesh, dais2Mesh, pedMesh, mensaMesh], {
    name: 'col_altar_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasBackArch && archGroupNodes.length > 0) {
    addAutoCollider(archGroupNodes, {
      name: 'col_altar_arch',
      type: 'box',
      parentNode: animGroup,
      layer: 'architecture'
    });
  }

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