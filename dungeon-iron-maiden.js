// Asset: dungeon_iron_maiden | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Dual-door hollow gothic sarcophagus

export const meta = {
  id: 'dungeon_iron_maiden',
  name: 'Dungeon Iron Maiden',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hazard_trap', 'customizable_colorway'],
  sceneTags: ['dungeon', 'iron_maiden', 'sarcophagus', 'trap', 'prop', 'fantasy', 'gothic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow sarcophagus chamber for relics, prisoners, or status VFX',
    slot_1: 'Interior floor slot for loot drops or arcane totems',
    top_stack: 'Crown apex mount for status sigils or floating wisps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_crypt', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.75,
      max: 2.45,
      step: 0.05
    },
    hasSpikeArray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStonePlinth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Forged Iron Maiden',
      values: { colorway: 'forged_iron', accentColor: '', cabinetHeight: 2.05, hasSpikeArray: true, hasStonePlinth: true, openAmount: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Sealed Crypt Shell',
      values: { colorway: 'forged_iron', accentColor: '', cabinetHeight: 1.75, hasSpikeArray: false, hasStonePlinth: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Gilded Reliquary',
      values: { colorway: 'gilded_crypt', accentColor: '', cabinetHeight: 2.45, hasSpikeArray: true, hasStonePlinth: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Obsidian Vault',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', cabinetHeight: 2.15, hasSpikeArray: true, hasStonePlinth: true, openAmount: 0.65, nightMode: true }
    },
    alt_silhouette: {
      label: 'Floor-Mounted Brass Maiden',
      values: { colorway: 'gilded_crypt', accentColor: '#FF9E2C', cabinetHeight: 1.95, hasSpikeArray: true, hasStonePlinth: false, openAmount: 0.50, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_wall_shackles',
    'iron_dungeon_brazier',
    'spiked_floor_trap',
    'gothic_stone_sarcophagus'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_crypt', 'arcane_obsidian'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetHeight = clamp(options.cabinetHeight, 1.75, 2.45, 2.05);
  const hasSpikeArray = options.hasSpikeArray !== undefined ? Boolean(options.hasSpikeArray) : true;
  const hasStonePlinth = options.hasStonePlinth !== undefined ? Boolean(options.hasStonePlinth) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetHeight, hasSpikeArray, hasStonePlinth, openAmount, nightMode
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
    forged_iron:     { iron: '#3D444F', trim: '#788494', spike: '#BCC6D4', lining: '#6E2532', stone: '#6D7480', rune: '#FF9E2C' },
    gilded_crypt:    { iron: '#433A38', trim: '#D4A24C', spike: '#C8D0DC', lining: '#7C263B', stone: '#7A766E', rune: '#FF3B6B' },
    arcane_obsidian: { iron: '#2A2E3B', trim: '#6B7C96', spike: '#A8BDD4', lining: '#3B2854', stone: '#545B6B', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = cabinetHeight / 2.05;
  const plinthH = hasStonePlinth ? 0.14 * S : 0;
  const plinthW = 1.06 * S;
  const plinthD = 0.88 * S;
  const footH = 0.068 * S;
  const chamberBaseY = plinthH + footH;
  const bodyH = 1.34 * S;
  const headH = 0.34 * S;
  const totalShellH = bodyH + headH;
  const halfWBody = 0.34 * S;
  const halfWHead = 0.21 * S;
  const wallT = 0.052 * S;
  const backD = 0.30 * S;
  const doorD = 0.115 * S;
  const hingeX = halfWBody;
  const hingeZ = 0.014 * S;
  const openAng = openAmount * 1.65;
  const rRivet = 0.013 * S;
  const rSpikeBase = 0.018 * S;
  const spikeLen = 0.105 * S;

  const L = strictLayout({
    S, plinthH, plinthW, plinthD, footH, chamberBaseY,
    bodyH, headH, totalShellH, halfWBody, halfWHead, wallT,
    backD, doorD, hingeX, hingeZ, openAng, rRivet, rSpikeBase, spikeLen
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const wPreset = roleProfile.weatheringPreset || 'subtle';

  const matIron = makeMat('mat_maiden_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82,
    microKind: 'metal', weathering: wPreset
  });
  const matTrim = makeMat('mat_maiden_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: wPreset
  });
  const matSpike = makeMat('mat_maiden_spike', 'metal_hardware', {
    color: pal.spike, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
  });
  const matLining = makeMat('mat_maiden_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matStone = makeMat('mat_maiden_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: wPreset
  });
  const matRune = makeMat('mat_maiden_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_maiden_iron) matByName.mat_maiden_iron.color.set(p.iron);
    if (matByName.mat_maiden_trim) matByName.mat_maiden_trim.color.set(p.trim);
    if (matByName.mat_maiden_spike) matByName.mat_maiden_spike.color.set(p.spike);
    if (matByName.mat_maiden_lining) matByName.mat_maiden_lining.color.set(p.lining);
    if (matByName.mat_maiden_stone) matByName.mat_maiden_stone.color.set(p.stone);
    if (matByName.mat_maiden_rune) {
      matByName.mat_maiden_rune.color.set(rCol);
      setDayEmissive(matByName.mat_maiden_rune, rCol, 0.22);
      setNightEmissive(matByName.mat_maiden_rune, rCol, 1.45);
    }
  });

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rSpikeBase * 1.15, 0],
    [L.rSpikeBase * 1.15, 0.012 * S],
    [L.rSpikeBase * 0.85, 0.022 * S],
    [L.rSpikeBase * 0.32, L.spikeLen * 0.72],
    [0, L.spikeLen]
  ], 6)));

  const matFoundryDecal = makeCanvasDecal('mat_maiden_foundry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B89B5E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#788494';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CRYPT IV', w * 0.5, h * 0.38, w - 56);
    ctx2d.fillStyle = '#9BA7B8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('IRON FOUNDRY', w * 0.5, h * 0.68, w - 56);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.35 });

  let plinthMesh = null;
  if (hasStonePlinth) {
    const hw = L.plinthW * 0.5;
    const hd = L.plinthD * 0.5;
    const c = 0.14 * S;
    const plinthPts = [
      [-hw + c, -hd], [hw - c, -hd], [hw, -hd + c], [hw, hd - c],
      [hw - c, hd], [-hw + c, hd], [-hw, hd - c], [-hw, -hd + c]
    ];
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
      plinthPts, L.plinthH, 0.018 * S, { axis: 'y', bevelSegments: 1 }
    )));
    plinthMesh = markNamedPart(makeMesh('maiden_stone_plinth', plinthGeo, matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, -0.04 * S);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.065 * S, 0.08 * S, 0.012 * S, 1, smoothVal));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const clampMesh = makeMesh(`plinth_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matIron);
        clampMesh.position.set(sx * (hw - 0.12 * S), L.plinthH + 0.012 * S, -0.04 * S + sz * (hd - 0.12 * S));
        animGroup.add(clampMesh);
      }
    }
    clampGeo.dispose();

    const matPlinthSeal = makeCanvasDecal('mat_maiden_plinth_seal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#9BA7B8';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = runeHex;
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
      ctx2d.stroke();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * h * 0.30);
        ctx2d.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * h * 0.42);
        ctx2d.stroke();
      }
    }, {
      width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.25,
      dayEmissive: runeHex, dayEmissiveIntensity: 0.12,
      nightEmissive: runeHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('plinth_front_rune_seal', plinthMesh, matPlinthSeal, [0.22 * S, 0.22 * S], {
      face: '+y',
      shape: 'circle',
      offsetUV: [0, -0.26 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH + 0.018 * S, 0.12 * S, 0.015 * S, 1, smoothVal, 0.86));
  for (const sx of [-1, 1]) {
    for (const [fzTag, fz] of [['f', -0.04 * S], ['b', -L.backD + 0.05 * S]]) {
      const foot = makeMesh(`maiden_foot_${sx > 0 ? 'l' : 'r'}_${fzTag}`, footGeo, matTrim);
      foot.position.set(sx * (L.halfWBody - 0.075 * S), L.plinthH + L.footH * 0.5, fz);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const floorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfWBody * 2.04, L.wallT * 1.15, L.backD + 0.02 * S, 0.014 * S, 1, smoothVal));
  const floorSlab = markNamedPart(makeMesh('maiden_chamber_floor', floorSlabGeo, matIron));
  floorSlab.position.set(0, L.chamberBaseY + L.wallT * 0.5, -L.backD * 0.5);
  animGroup.add(floorSlab);
  floorSlabGeo.dispose();

  const floorPadGeo = makeRoundedBox(L.halfWBody * 2 - L.wallT * 2.3, 0.022 * S, L.backD - L.wallT * 1.4, 0.008 * S, 1, 2.2);
  const floorPad = makeMesh('maiden_floor_lining', floorPadGeo, matLining);
  floorPad.position.set(0, L.chamberBaseY + L.wallT + 0.008 * S, -L.backD * 0.5 + L.wallT * 0.4);
  animGroup.add(floorPad);
  floorPadGeo.dispose();

  const backProfile = [
    [-L.halfWBody, 0],
    [L.halfWBody, 0],
    [L.halfWBody, L.bodyH],
    [L.halfWHead * 1.08, L.bodyH + L.headH * 0.42],
    [L.halfWHead * 0.78, L.bodyH + L.headH * 0.86],
    [0, L.totalShellH],
    [-L.halfWHead * 0.78, L.bodyH + L.headH * 0.86],
    [-L.halfWHead * 1.08, L.bodyH + L.headH * 0.42],
    [-L.halfWBody, L.bodyH]
  ];
  const backWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    backProfile, L.wallT, 0.012 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 1 }
  ));
  const backWall = markNamedPart(makeMesh('maiden_back_wall', backWallGeo, matIron));
  backWall.userData.aoOccluder = false;
  backWall.position.set(0, L.chamberBaseY, -L.backD + L.wallT * 0.5);
  animGroup.add(backWall);
  backWallGeo.dispose();

  const backLiningGeo = makeRoundedBox(L.halfWBody * 2 - L.wallT * 2.4, L.bodyH - L.wallT * 1.6, 0.026 * S, 0.010 * S, 1, 2.2);
  const backLining = makeMesh('maiden_back_lining', backLiningGeo, matLining);
  backLining.userData.aoOccluder = false;
  backLining.position.set(0, L.chamberBaseY + L.bodyH * 0.52, -L.backD + L.wallT + 0.010 * S);
  animGroup.add(backLining);
  backLiningGeo.dispose();

  const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.bodyH, L.backD, 0.012 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const sideWall = makeMesh(`maiden_side_wall_${sx > 0 ? 'l' : 'r'}`, sideWallGeo, matIron);
    sideWall.userData.aoOccluder = false;
    sideWall.position.set(sx * (L.halfWBody - L.wallT * 0.5), L.chamberBaseY + L.bodyH * 0.5, -L.backD * 0.5);
    animGroup.add(sideWall);
  }
  sideWallGeo.dispose();

  const archShroudPts = [
    [-L.halfWBody, 0],
    [-L.halfWHead * 1.08, L.headH * 0.42],
    [-L.halfWHead * 0.78, L.headH * 0.86],
    [0, L.headH],
    [L.halfWHead * 0.78, L.headH * 0.86],
    [L.halfWHead * 1.08, L.headH * 0.42],
    [L.halfWBody, 0],
    [L.halfWBody - L.wallT, 0],
    [L.halfWHead * 1.08 - L.wallT * 0.9, L.headH * 0.42],
    [L.halfWHead * 0.78 - L.wallT * 0.8, L.headH * 0.82],
    [0, L.headH - L.wallT],
    [-L.halfWHead * 0.78 + L.wallT * 0.8, L.headH * 0.82],
    [-L.halfWHead * 1.08 + L.wallT * 0.9, L.headH * 0.42],
    [-L.halfWBody + L.wallT, 0]
  ];
  const archShroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    archShroudPts, L.backD, 0.010 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const archShroud = markNamedPart(makeMesh('maiden_head_shroud', archShroudGeo, matIron));
  archShroud.userData.aoOccluder = false;
  archShroud.position.set(0, L.chamberBaseY + L.bodyH - 0.008 * S, -L.backD * 0.5);
  animGroup.add(archShroud);
  archShroudGeo.dispose();

  const crownBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.105 * S, 0],
    [0.115 * S, 0.032 * S],
    [0.072 * S, 0.056 * S],
    [0.045 * S, 0.115 * S],
    [0.014 * S, 0.165 * S],
    [0, 0.185 * S]
  ], 8));
  const crownFinial = markNamedPart(makeMesh('maiden_crown_finial', crownBaseGeo, matTrim));
  crownFinial.position.set(0, L.chamberBaseY + L.totalShellH - 0.018 * S, -L.backD * 0.36);
  animGroup.add(crownFinial);
  crownBaseGeo.dispose();

  const backSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.bodyH * 0.94, 0.034 * S, 0.010 * S, 1, smoothVal));
  const backSpine = makeMesh('maiden_back_spine', backSpineGeo, matTrim);
  backSpine.position.set(0, L.chamberBaseY + L.bodyH * 0.5, -L.backD - 0.010 * S);
  animGroup.add(backSpine);
  backSpineGeo.dispose();

  const backBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfWBody * 2.04, 0.054 * S, 0.032 * S, 0.010 * S, 1, smoothVal));
  for (const [bIdx, bFrac] of [[1, 0.18], [2, 0.52], [3, 0.84]]) {
    const by = L.chamberBaseY + L.bodyH * bFrac;
    const band = makeMesh(`maiden_back_band_${bIdx}`, backBandGeo, matTrim);
    band.position.set(0, by, -L.backD - 0.008 * S);
    animGroup.add(band);
    for (const sx of [-1, 1]) {
      const rMesh = makeMesh(`maiden_back_rivet_${bIdx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSpike);
      rMesh.position.set(sx * (L.halfWBody - 0.055 * S), by, -L.backD - 0.024 * S);
      animGroup.add(rMesh);
    }
  }
  backBandGeo.dispose();

  mountSurfaceDecal('maiden_back_foundry_plaque', backWall, matFoundryDecal, [0.28 * S, 0.14 * S], {
    face: '-z',
    offsetUV: [0, 0.08 * S],
    surfaceOffset: 0.016 * S,
    parent: animGroup
  });

  const ringMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.058 * S, 0.032 * S, 0.010 * S, 1, smoothVal));
  const backRingGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const rMount = makeMesh(`maiden_rear_ring_mount_${sx > 0 ? 'l' : 'r'}`, ringMountGeo, matTrim);
    rMount.position.set(sx * (L.halfWBody * 0.56), L.chamberBaseY + L.bodyH * 0.68, -L.backD - 0.012 * S);
    animGroup.add(rMount);

    const ring = makeMesh(`maiden_rear_ring_${sx > 0 ? 'l' : 'r'}`, backRingGeo, matIron);
    ring.position.set(sx * (L.halfWBody * 0.56), L.chamberBaseY + L.bodyH * 0.68 - 0.036 * S, -L.backD - 0.026 * S);
    animGroup.add(ring);
  }
  ringMountGeo.dispose();
  backRingGeo.dispose();

  if (hasSpikeArray) {
    for (const [rowIdx, rowFrac] of [[1, 0.24], [2, 0.44], [3, 0.64], [4, 0.82]]) {
      const sy = L.chamberBaseY + L.bodyH * rowFrac;
      for (const [colIdx, sx] of [[1, -0.11 * S], [2, 0.11 * S]]) {
        const sp = makeMesh(`chamber_back_spike_${rowIdx}_${colIdx}`, spikeGeo, matSpike);
        sp.rotation.x = Math.PI * 0.5;
        sp.position.set(sx, sy, -L.backD + L.wallT + 0.018 * S);
        animGroup.add(sp);
      }
    }

    const shackleRingGeo = new THREE.TorusGeometry(0.062 * S, 0.013 * S, 8, 14);
    const shackleLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.064 * S, 0.064 * S, 0.010 * S, 1, smoothVal));
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`side_shackle_lug_${sx > 0 ? 'l' : 'r'}`, shackleLugGeo, matTrim);
      lug.position.set(sx * (L.halfWBody + 0.010 * S), L.chamberBaseY + L.bodyH * 0.72, -L.backD * 0.5);
      animGroup.add(lug);

      const shackle = makeMesh(`side_shackle_ring_${sx > 0 ? 'l' : 'r'}`, shackleRingGeo, matIron);
      shackle.rotation.y = Math.PI * 0.5;
      shackle.position.set(sx * (L.halfWBody + 0.026 * S), L.chamberBaseY + L.bodyH * 0.72 - 0.044 * S, -L.backD * 0.5);
      animGroup.add(shackle);
    }
    shackleRingGeo.dispose();
    shackleLugGeo.dispose();
  }

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.042 * S],
    [0.024 * S, -0.042 * S],
    [0.026 * S, -0.032 * S],
    [0.022 * S, 0],
    [0.026 * S, 0.032 * S],
    [0.024 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 10));

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [sgn * L.hingeX, L.chamberBaseY, L.hingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: side === 'l' ? [0, 105] : [-105, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, {
      rot: [0, sgn * L.openAng, 0]
    });

    const wLeaf = L.halfWBody - 0.005 * S;
    const wHeadLeaf = L.halfWHead - 0.004 * S;
    const xInner = -sgn * wLeaf;
    const xHeadOuter = -sgn * (wLeaf - wHeadLeaf);
    const doorPts = side === 'l'
      ? [
          [xInner, 0.006 * S],
          [0, 0.006 * S],
          [0, L.bodyH],
          [xHeadOuter * 0.85, L.bodyH + L.headH * 0.42],
          [xHeadOuter * 1.05, L.bodyH + L.headH * 0.85],
          [xInner, L.totalShellH - 0.004 * S]
        ]
      : [
          [0, 0.006 * S],
          [xInner, 0.006 * S],
          [xInner, L.totalShellH - 0.004 * S],
          [xHeadOuter * 1.05, L.bodyH + L.headH * 0.85],
          [xHeadOuter * 0.85, L.bodyH + L.headH * 0.42],
          [0, L.bodyH]
        ];

    const doorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      doorPts, L.doorD, 0.014 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
    ));
    const doorMesh = markNamedPart(makeMesh(`maiden_door_${side}`, doorGeo, matIron));
    doorMesh.position.set(0, 0, L.doorD * 0.5);
    doorOffset.add(doorMesh);
    doorGeo.dispose();

    const innerPadGeo = makeRoundedBox(wLeaf * 0.74, L.bodyH * 0.84, 0.020 * S, 0.008 * S, 1, 2.2);
    const innerPad = makeMesh(`door_lining_${side}`, innerPadGeo, matLining);
    innerPad.position.set(-sgn * (wLeaf * 0.52), L.bodyH * 0.50, 0.012 * S);
    doorOffset.add(innerPad);
    innerPadGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(wLeaf * 0.96, 0.048 * S, 0.024 * S, 0.008 * S, 1, smoothVal));
    for (const [sIdx, sFrac] of [[1, 0.16], [2, 0.50], [3, 0.84]]) {
      const sy = L.bodyH * sFrac;
      const strap = makeMesh(`door_strap_${side}_${sIdx}`, strapGeo, matTrim);
      strap.position.set(-sgn * (wLeaf * 0.50), sy, L.doorD + 0.008 * S);
      doorOffset.add(strap);

      const knuckle = makeMesh(`door_hinge_${side}_${sIdx}`, hingeKnuckleGeo, matTrim);
      knuckle.position.set(0, sy, 0);
      doorOffset.add(knuckle);

      for (const rFrac of [0.22, 0.78]) {
        const riv = makeMesh(`door_rivet_${side}_${sIdx}_${rFrac > 0.5 ? 'in' : 'out'}`, rivetGeo, matSpike);
        riv.position.set(-sgn * (wLeaf * rFrac), sy, L.doorD + 0.021 * S);
        doorOffset.add(riv);
      }
    }
    strapGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(wLeaf * 0.58, 0.036 * S, 0.026 * S, 0.009 * S, 1, smoothVal));
    for (const [rIdx, rFrac] of [[1, 0.64], [2, 0.72]]) {
      const rib = makeMesh(`door_chest_rib_${side}_${rIdx}`, ribGeo, matTrim);
      rib.position.set(-sgn * (wLeaf * 0.62), L.bodyH * rFrac, L.doorD + 0.010 * S);
      rib.rotation.z = sgn * 0.14;
      doorOffset.add(rib);
    }
    ribGeo.dispose();

    const maskCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(wHeadLeaf * 0.76, L.headH * 0.56, 0.034 * S, 0.014 * S, 1, smoothVal));
    const maskCheek = makeMesh(`door_mask_cheek_${side}`, maskCheekGeo, matTrim);
    maskCheek.position.set(-sgn * (wLeaf - wHeadLeaf * 0.48), L.bodyH + L.headH * 0.44, L.doorD + 0.012 * S);
    doorOffset.add(maskCheek);
    maskCheekGeo.dispose();

    const eyeGlowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.2));
    const eyeGlow = makeMesh(`door_mask_eye_${side}`, eyeGlowGeo, matRune, false);
    eyeGlow.position.set(-sgn * (wLeaf - wHeadLeaf * 0.42), L.bodyH + L.headH * 0.52, L.doorD + 0.028 * S);
    eyeGlow.rotation.z = sgn * 0.10;
    doorOffset.add(eyeGlow);
    eyeGlowGeo.dispose();

    if (side === 'r') {
      const latchBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.068 * S, 0.032 * S, 0.010 * S, 1, smoothVal));
      const latchBar = markNamedPart(makeMesh('door_latch_bar', latchBarGeo, matTrim));
      latchBar.position.set(wLeaf, L.bodyH * 0.50, L.doorD + 0.022 * S);
      doorOffset.add(latchBar);
      latchBarGeo.dispose();

      const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
      const lockGem = markNamedPart(makeMesh('door_lock_rune_gem', lockGemGeo, matRune, false));
      lockGem.position.set(wLeaf, L.bodyH * 0.50, L.doorD + 0.044 * S);
      doorOffset.add(lockGem);
      lockGemGeo.dispose();
    }

    if (hasSpikeArray) {
      for (const [rowIdx, rowFrac] of [[1, 0.20], [2, 0.36], [3, 0.56], [4, 0.76]]) {
        const spY = L.bodyH * rowFrac;
        for (const [colIdx, colFrac] of [[1, 0.34], [2, 0.70]]) {
          const sp = makeMesh(`door_spike_${side}_${rowIdx}_${colIdx}`, spikeGeo, matSpike);
          sp.rotation.x = -Math.PI * 0.5;
          sp.position.set(-sgn * (wLeaf * colFrac), spY, 0.018 * S);
          doorOffset.add(sp);
        }
      }
    }
  }

  hingeKnuckleGeo.dispose();
  rivetGeo.dispose();
  spikeGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.chamberBaseY + L.bodyH * 0.55, -L.backD * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.chamberBaseY + L.wallT + 0.02 * S, -L.backD * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.chamberBaseY + L.totalShellH + 0.16 * S, -L.backD * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_maiden_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (plinthMesh) {
    addAutoCollider(plinthMesh, {
      name: 'col_maiden_plinth',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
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