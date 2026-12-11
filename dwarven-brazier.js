// Asset: dwarven_brazier | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'dwarven_brazier',
  name: 'Dwarven Runic Brazier',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'dungeon_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'dwarven', 'brazier', 'fire', 'lamp', 'forge', 'rune', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of coal bed inside iron basin for custom fire VFX or magical relics',
    top_stack: 'Apex above fire basin for overhead smoke, ember emitters, or suspended chain mounts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forge_iron',
      options: ['forge_iron', 'gilded_khazad', 'obsidian_runestone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.50,
      max: 1.15,
      step: 0.05
    },
    hasIronCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRunicChains: {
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
      min: 0.70,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forge Iron Brazier',
      values: { colorway: 'forge_iron', accentColor: '', pedestalHeight: 0.78, hasIronCage: true, hasRunicChains: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Foundry Bowl',
      values: { colorway: 'forge_iron', accentColor: '', pedestalHeight: 0.50, hasIronCage: false, hasRunicChains: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Khazad Beacon',
      values: { colorway: 'gilded_khazad', accentColor: '', pedestalHeight: 1.12, hasIronCage: true, hasRunicChains: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Runefire Night',
      values: { colorway: 'obsidian_runestone', accentColor: '#00E5FF', pedestalHeight: 0.84, hasIronCage: true, hasRunicChains: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Chained Hearth',
      values: { colorway: 'gilded_khazad', accentColor: '#FF5E1A', pedestalHeight: 0.62, hasIronCage: false, hasRunicChains: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'dwarven_runic_pillar',
    'wall_mounted_forge_sconce',
    'dwarven_anvil_station',
    'ironbound_coal_barrow'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forge_iron', 'gilded_khazad', 'obsidian_runestone'], 'forge_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.50, 1.15, 0.78);
  const hasIronCage = options.hasIronCage !== undefined ? Boolean(options.hasIronCage) : true;
  const hasRunicChains = options.hasRunicChains !== undefined ? Boolean(options.hasRunicChains) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasIronCage, hasRunicChains, nightMode, scale: scaleVal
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
    forge_iron:         { stone: '#68707C', iron: '#3A414B', brass: '#D4A24C', coal: '#2A282B', ember: '#FF7A1A', flame: '#FFB32C' },
    gilded_khazad:      { stone: '#7C7870', iron: '#433D39', brass: '#E8BC52', coal: '#2B2624', ember: '#FF6A14', flame: '#FFC83D' },
    obsidian_runestone: { stone: '#3E434E', iron: '#2B303A', brass: '#9AA8BA', coal: '#1F2229', ember: '#00D8FF', flame: '#4DF2FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forge_iron;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const plinthH1 = 0.11 * S;
  const plinthH2 = 0.08 * S;
  const plinthBaseW = 0.68 * S;
  const plinthTierW = 0.54 * S;
  const colH = Math.max(0.22 * S, pedestalHeight * S - plinthH1 - plinthH2);
  const colW = 0.34 * S;
  const colBotY = plinthH1 + plinthH2 - 0.012 * S;
  const colTopY = colBotY + colH;
  const collarH = 0.075 * S;
  const basinBaseY = colTopY + collarH * 0.65;
  const basinH = 0.28 * S;
  const rBasinBot = 0.21 * S;
  const rBasinMid = 0.38 * S;
  const rBasinTop = 0.43 * S;
  const rBasinInner = 0.35 * S;
  const basinTopY = basinBaseY + basinH;
  const coalBedY = basinBaseY + basinH * 0.62;
  const cageH = 0.34 * S;
  const rCageTop = 0.31 * S;
  const topSocketY = hasIronCage ? basinTopY + cageH + 0.06 * S : basinTopY + 0.26 * S;

  const L = strictLayout({
    S, plinthH1, plinthH2, plinthBaseW, plinthTierW,
    colH, colW, colBotY, colTopY, collarH,
    basinBaseY, basinH, rBasinBot, rBasinMid, rBasinTop, rBasinInner,
    basinTopY, coalBedY, cageH, rCageTop, topSocketY,
    hasIronCage, hasRunicChains
  });

  const matStone = makeMat('mat_brazier_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_brazier_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brazier_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCoal = makeMat('mat_brazier_coal', 'secondary_trim', {
    color: pal.coal,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.18,
    metalness: 0.08,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.65 : 0.55,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.55,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_brazier_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.0,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.78,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.78,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_brazier_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = emberHex;
    ctx2d.lineWidth = 12;
    ctx2d.lineCap = 'square';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.5, h * 0.78);
    ctx2d.moveTo(w * 0.30, h * 0.36);
    ctx2d.lineTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.70, h * 0.36);
    ctx2d.moveTo(w * 0.30, h * 0.64);
    ctx2d.lineTo(w * 0.5, h * 0.50);
    ctx2d.lineTo(w * 0.70, h * 0.64);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    roughness: 0.42,
    metalness: 0.22,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forge_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_brazier_stone) matByName.mat_brazier_stone.color.set(p.stone);
    if (matByName.mat_brazier_iron) matByName.mat_brazier_iron.color.set(p.iron);
    if (matByName.mat_brazier_brass) matByName.mat_brazier_brass.color.set(p.brass);
    if (matByName.mat_brazier_coal) matByName.mat_brazier_coal.color.set(p.coal);
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eHex);
      setDayEmissive(matByName.mat_brazier_ember, eHex, 0.55);
      setNightEmissive(matByName.mat_brazier_ember, eHex, 1.65);
    }
    if (matByName.mat_brazier_flame) {
      matByName.mat_brazier_flame.color.set(fHex);
      setDayEmissive(matByName.mat_brazier_flame, fHex, 0.78);
      setNightEmissive(matByName.mat_brazier_flame, fHex, 1.85);
    }
    if (matByName.mat_brazier_rune_decal) {
      setDayEmissive(matByName.mat_brazier_rune_decal, eHex, 0.22);
      setNightEmissive(matByName.mat_brazier_rune_decal, eHex, 0.95);
    }
  });

  const makeOctagonPts = (halfW) => {
    const c = halfW * 0.42;
    return [
      [-c, halfW], [c, halfW], [halfW, c], [halfW, -c],
      [c, -halfW], [-c, -halfW], [-halfW, -c], [-halfW, c]
    ];
  };

  const plinth1Geo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    makeOctagonPts(L.plinthBaseW * 0.5), L.plinthH1, 0.014 * S, { axis: 'y', bevelSegments: 1 }
  )));
  const plinth1Mesh = markNamedPart(makeMesh('brazier_plinth_base', plinth1Geo, matStone));
  plinth1Mesh.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinth1Mesh);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    makeOctagonPts(L.plinthTierW * 0.5), L.plinthH2, 0.012 * S, { axis: 'y', bevelSegments: 1 }
  )));
  const plinth2Mesh = markNamedPart(makeMesh('brazier_plinth_tier', plinth2Geo, matStone));
  plinth2Mesh.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.008 * S, 0);
  animGroup.add(plinth2Mesh);
  plinth2Geo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.02 * S, 0], [0.16 * S, 0], [0.14 * S, 0.08 * S], [0.05 * S, 0.22 * S], [-0.02 * S, 0.24 * S]],
    0.072 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const buttress = makeMesh(`brazier_buttress_${i}`, buttressGeo, matIron);
    const rDist = L.colW * 0.44;
    buttress.position.set(Math.cos(ang) * rDist, L.plinthH1 * 0.65, Math.sin(ang) * rDist);
    buttress.rotation.y = -ang;
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colW, 0.024 * S, {
    segments: 2, smoothness: 2.35, taper: 0.88, taperAnchor: 'bottom'
  }));
  const colMesh = markNamedPart(makeMesh('brazier_column', colGeo, matStone));
  colMesh.position.set(0, L.colBotY + L.colH * 0.5, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const colRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.colH * 0.92, 0.044 * S, 0.008 * S, 1, 2.5));
  for (const [idx, [sx, sz]] of [[-1, -1], [1, -1], [1, 1], [-1, 1]].entries()) {
    const rib = makeMesh(`brazier_col_rib_${idx}`, colRibGeo, matBrass);
    rib.position.set(sx * (L.colW * 0.46), L.colBotY + L.colH * 0.5, sz * (L.colW * 0.46));
    animGroup.add(rib);
  }
  colRibGeo.dispose();

  const decalH = Math.min(L.colH * 0.66, 0.28 * S);
  const decalW = Math.min(L.colW * 0.56, decalH * 0.85);
  for (const [dName, dFace] of [['front', '+z'], ['back', '-z'], ['left', '+x'], ['right', '-x']]) {
    mountSurfaceDecal(`brazier_rune_${dName}`, colMesh, matRuneDecal, [decalW, decalH], {
      face: dFace,
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    makeOctagonPts(L.colW * 0.64), L.collarH, 0.010 * S, { axis: 'y', bevelSegments: 1 }
  )));
  const collarTop = markNamedPart(makeMesh('brazier_collar_top', collarGeo, matIron));
  collarTop.position.set(0, L.colTopY + L.collarH * 0.35, 0);
  animGroup.add(collarTop);
  collarGeo.dispose();

  const basinPts = [
    [0, 0],
    [L.rBasinBot, 0],
    [L.rBasinBot * 1.15, L.basinH * 0.16],
    [L.rBasinMid, L.basinH * 0.52],
    [L.rBasinTop, L.basinH * 0.88],
    [L.rBasinTop * 1.03, L.basinH],
    [L.rBasinInner, L.basinH],
    [L.rBasinInner * 0.82, L.basinH * 0.54],
    [L.rBasinBot * 0.65, L.basinH * 0.34],
    [0, L.basinH * 0.32]
  ];
  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile(basinPts, 12, null, 38));
  const basinMesh = markNamedPart(makeMesh('brazier_basin', basinGeo, matIron));
  basinMesh.position.set(0, L.basinBaseY, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const rimPts = [
    [0, 0],
    [L.rBasinTop + 0.028 * S, 0],
    [L.rBasinTop + 0.036 * S, 0.032 * S],
    [L.rBasinTop + 0.022 * S, 0.062 * S],
    [L.rBasinInner - 0.008 * S, 0.062 * S],
    [L.rBasinInner - 0.012 * S, 0.024 * S],
    [0, 0.024 * S]
  ];
  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimPts, 12, null, 35));
  const rimMesh = markNamedPart(makeMesh('brazier_rim_collar', rimGeo, matBrass));
  rimMesh.position.set(0, L.basinTopY - 0.036 * S, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const rivet = makeMesh(`brazier_rim_rivet_${i}`, rivetGeo, matBrass);
    rivet.position.set(
      Math.cos(ang) * (L.rBasinTop + 0.026 * S),
      L.basinTopY - 0.004 * S,
      Math.sin(ang) * (L.rBasinTop + 0.026 * S)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const basinColliderTargets = [basinMesh, rimMesh];

  if (L.hasRunicChains) {
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.075 * S, 0.042 * S, 0.012 * S, 1, 2.5));
    const ringGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 12);
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.085 * S], [0.062 * S, 0.032 * S], [0.046 * S, -0.055 * S], [0, -0.095 * S], [-0.046 * S, -0.055 * S], [-0.062 * S, 0.032 * S]],
      0.024 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));

    const bossY = L.basinBaseY + L.basinH * 0.56;
    const rBoss = L.rBasinMid + 0.012 * S;
    const bossAnchors = [];

    for (let i = 0; i < 4; i++) {
      const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
      const bx = Math.cos(ang) * rBoss;
      const bz = Math.sin(ang) * rBoss;
      bossAnchors.push([bx, bossY, bz]);

      const boss = makeMesh(`brazier_chain_boss_${i}`, bossGeo, matBrass);
      boss.position.set(bx, bossY, bz);
      boss.rotation.y = Math.PI * 0.5 - ang;
      animGroup.add(boss);

      const ring = makeMesh(`brazier_chain_ring_${i}`, ringGeo, matIron);
      ring.position.set(Math.cos(ang) * (rBoss + 0.022 * S), bossY - 0.028 * S, Math.sin(ang) * (rBoss + 0.022 * S));
      ring.rotation.y = Math.PI * 0.5 - ang;
      animGroup.add(ring);

      const cardAng = i * Math.PI * 0.5;
      const sx = Math.cos(cardAng) * (L.rBasinMid + 0.018 * S);
      const sz = Math.sin(cardAng) * (L.rBasinMid + 0.018 * S);
      const shield = makeMesh(`brazier_shield_${i}`, shieldGeo, matBrass);
      shield.position.set(sx, bossY + 0.01 * S, sz);
      shield.rotation.y = Math.PI * 0.5 - cardAng;
      animGroup.add(shield);

      const gem = makeMesh(`brazier_shield_gem_${i}`, runeGemGeo, matEmber, false);
      gem.position.set(
        Math.cos(cardAng) * (L.rBasinMid + 0.036 * S),
        bossY + 0.012 * S,
        Math.sin(cardAng) * (L.rBasinMid + 0.036 * S)
      );
      gem.rotation.y = Math.PI * 0.5 - cardAng;
      animGroup.add(gem);
    }

    for (let i = 0; i < 4; i++) {
      const a0 = Math.PI * 0.25 + i * Math.PI * 0.5;
      const a1 = a0 + Math.PI * 0.5;
      const pts = [];
      for (let k = 0; k <= 6; k++) {
        const t = k / 6;
        const a = a0 + (a1 - a0) * t;
        const sag = Math.sin(t * Math.PI);
        const rSwag = rBoss + 0.022 * S + sag * 0.055 * S;
        const ySwag = bossY - 0.025 * S - sag * 0.14 * S;
        pts.push([Math.cos(a) * rSwag, ySwag, Math.sin(a) * rSwag]);
      }
      const chainGeo = makeTaperedTube(pts, 0.013 * S, 12, 6, { profile: 'round' });
      const chain = makeMesh(`brazier_chain_swag_${i}`, chainGeo, matIron);
      animGroup.add(chain);
      chainGeo.dispose();
    }

    bossGeo.dispose(); ringGeo.dispose(); shieldGeo.dispose(); runeGemGeo.dispose();
  }

  if (L.hasIronCage) {
    const cageRingPts = [
      [0, 0],
      [L.rCageTop + 0.022 * S, 0],
      [L.rCageTop + 0.026 * S, 0.026 * S],
      [L.rCageTop + 0.016 * S, 0.052 * S],
      [L.rCageTop - 0.022 * S, 0.052 * S],
      [L.rCageTop - 0.026 * S, 0.018 * S],
      [0, 0.018 * S]
    ];
    const cageRingGeo = bakeConvexEdgeHighlight(makeLatheProfile(cageRingPts, 12, null, 35));
    const cageRing = markNamedPart(makeMesh('brazier_cage_crown', cageRingGeo, matIron));
    cageRing.position.set(0, L.basinTopY + L.cageH - 0.026 * S, 0);
    animGroup.add(cageRing);
    basinColliderTargets.push(cageRing);
    cageRingGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.028 * S, 0], [0.028 * S, 0], [0.042 * S, 0.065 * S], [0, 0.115 * S], [-0.042 * S, 0.065 * S]],
      0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }
    ));

    for (let i = 0; i < 4; i++) {
      const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * (L.rBasinTop - 0.01 * S), L.basinTopY - 0.015 * S, sa * (L.rBasinTop - 0.01 * S)],
        [ca * (L.rBasinTop + 0.04 * S), L.basinTopY + L.cageH * 0.34, sa * (L.rBasinTop + 0.04 * S)],
        [ca * (L.rCageTop + 0.03 * S), L.basinTopY + L.cageH * 0.72, sa * (L.rCageTop + 0.03 * S)],
        [ca * L.rCageTop, L.basinTopY + L.cageH + 0.01 * S, sa * L.rCageTop]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.022 * S, 0.020 * S, 0.017 * S, 0.015 * S], 10, 6, {
        profile: 'd_trim', normalHint: [ca, 0, sa]
      });
      const ribMesh = makeMesh(`brazier_cage_rib_${i}`, ribGeo, matIron);
      animGroup.add(ribMesh);
      ribGeo.dispose();

      const finial = makeMesh(`brazier_cage_finial_${i}`, finialGeo, matBrass);
      finial.position.set(ca * L.rCageTop, L.basinTopY + L.cageH + 0.01 * S, sa * L.rCageTop);
      finial.rotation.y = Math.PI * 0.5 - ang;
      animGroup.add(finial);
    }
    finialGeo.dispose();
  }

  const emberBedGeo = makeSmoothBlob(L.rBasinInner * 0.92, {
    wSeg: 14, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 11
  });
  const emberBed = markNamedPart(makeMesh('brazier_ember_bed', emberBedGeo, matEmber, false));
  emberBed.position.set(0, L.coalBedY, 0);
  animGroup.add(emberBed);
  emberBedGeo.dispose();

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + (rand() - 0.5) * 0.35;
    const dist = (0.11 + rand() * 0.14) * S;
    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob((0.055 + rand() * 0.025) * S, {
      wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.6, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.95, seed: 20 + i
    })));
    const coal = makeMesh(`brazier_coal_chunk_${i}`, coalGeo, matCoal);
    coal.position.set(Math.cos(ang) * dist, L.coalBedY + 0.042 * S, Math.sin(ang) * dist);
    coal.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI * 2, (rand() - 0.5) * 0.4);
    animGroup.add(coal);
    coalGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coalBedY + 0.04 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.8 }
  }));

  const flameMainPts = [
    [0, 0],
    [0.095 * S, 0.02 * S],
    [0.125 * S, 0.09 * S],
    [0.088 * S, 0.21 * S],
    [0.036 * S, 0.31 * S],
    [0, 0.38 * S]
  ];
  const flameMainGeo = makeLatheProfile(flameMainPts, 10, [1.0, 1.0, 0.92], 55);
  const flameMain = markNamedPart(makeMesh('brazier_flame_main', flameMainGeo, matFlame, false));
  flameMain.position.set(0, -0.01 * S, 0);
  corePivot.add(flameMain);
  flameMainGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + 0.4;
    const lickPts = [
      [Math.cos(ang) * 0.075 * S, 0, Math.sin(ang) * 0.075 * S],
      [Math.cos(ang) * 0.115 * S, 0.10 * S, Math.sin(ang) * 0.115 * S],
      [Math.cos(ang + 0.35) * 0.065 * S, 0.22 * S, Math.sin(ang + 0.35) * 0.065 * S],
      [Math.cos(ang + 0.55) * 0.018 * S, 0.29 * S, Math.sin(ang + 0.55) * 0.018 * S]
    ];
    const lickGeo = makeTaperedTube(lickPts, [0.052 * S, 0.044 * S, 0.024 * S, 0.004 * S], 10, 6, { profile: 'round' });
    const lick = makeMesh(`brazier_flame_lick_${i}`, lickGeo, matEmber, false);
    corePivot.add(lick);
    lickGeo.dispose();
  }

  const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
  for (const [si, sx, sy, sz] of [[0, 0.07, 0.36, -0.04], [1, -0.06, 0.42, 0.05]]) {
    const spark = makeMesh(`brazier_ember_spark_${si}`, sparkGeo, matFlame, false);
    spark.position.set(sx * S, sy * S, sz * S);
    spark.userData.allowFloat = true;
    corePivot.add(spark);
  }
  sparkGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.coalBedY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([plinth1Mesh, plinth2Mesh, colMesh], {
    name: 'col_brazier_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(basinColliderTargets, {
    name: 'col_brazier_basin',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}