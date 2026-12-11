// Asset: dungeon_broken_pillar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted fluted stone column with slanted fracture crown, iron collars, arcane rune inlays, moss & fallen capital rubble.

export const meta = {
  id: 'dungeon_broken_pillar',
  name: 'Dungeon Broken Pillar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cover_obstacle', 'environmental_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'pillar', 'ruin', 'broken', 'stone', 'crypt', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Fractured upper shaft ledge for placing relics, braziers, or perched props',
    wall_mount: 'Front-right iron sconce bracket on column shaft for torches or lanterns',
    slot_1: 'Front-left stepped plinth corner for candles, potions, or loot pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_crypt',
      options: ['mossy_crypt', 'obsidian_vault', 'sandstone_tomb']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pillarHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.55,
      max: 3.20,
      step: 0.05
    },
    hasFallenCapital: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRuneBrazier: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mossy Crypt Pillar',
      values: {
        colorway: 'mossy_crypt',
        accentColor: '',
        pillarHeight: 2.35,
        hasFallenCapital: true,
        hasRuneBrazier: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Stump Ruin Column',
      values: {
        colorway: 'sandstone_tomb',
        accentColor: '',
        pillarHeight: 1.55,
        hasFallenCapital: false,
        hasRuneBrazier: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Towering Vault Monolith',
      values: {
        colorway: 'obsidian_vault',
        accentColor: '',
        pillarHeight: 3.15,
        hasFallenCapital: true,
        hasRuneBrazier: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Arcane Glowing Obelisk',
      values: {
        colorway: 'obsidian_vault',
        accentColor: '#00E5FF',
        pillarHeight: 2.55,
        hasFallenCapital: true,
        hasRuneBrazier: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Weathered Bare Pillar',
      values: {
        colorway: 'sandstone_tomb',
        accentColor: '#FF9E2C',
        pillarHeight: 2.05,
        hasFallenCapital: true,
        hasRuneBrazier: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'dungeon_wall_torch',
    'cracked_stone_sarcophagus',
    'dungeon_iron_brazier',
    'mossy_rubble_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_crypt', 'obsidian_vault', 'sandstone_tomb'], 'mossy_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pillarHeight = clamp(options.pillarHeight, 1.55, 3.20, 2.35);
  const hasFallenCapital = options.hasFallenCapital !== undefined ? Boolean(options.hasFallenCapital) : true;
  const hasRuneBrazier = options.hasRuneBrazier !== undefined ? Boolean(options.hasRuneBrazier) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pillarHeight, hasFallenCapital, hasRuneBrazier, nightMode, scale: scaleVal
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
    mossy_crypt: {
      stone: '#767E8A',
      trim: '#8C94A0',
      core: '#545B66',
      iron: '#383F49',
      brass: '#C99A48',
      moss: '#4D7D43',
      rune: '#00E5FF'
    },
    obsidian_vault: {
      stone: '#484F5B',
      trim: '#626B7A',
      core: '#303640',
      iron: '#2A3038',
      brass: '#D4A24C',
      moss: '#3B6E5C',
      rune: '#FF3B6B'
    },
    sandstone_tomb: {
      stone: '#B89E7A',
      trim: '#CCB490',
      core: '#8C7454',
      iron: '#4A433C',
      brass: '#D8A84E',
      moss: '#6E7F46',
      rune: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_crypt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalH = pillarHeight * S;
  const plinthW = 0.86 * S;
  const plinthH = 0.22 * S;
  const tierW = 0.72 * S;
  const tierH = 0.14 * S;
  const baseMoldY = plinthH + tierH;
  const baseMoldH = 0.16 * S;
  const shaftStartY = baseMoldY + baseMoldH - 0.015 * S;
  const shaftH = Math.max(0.75 * S, totalH - shaftStartY - 0.14 * S);
  const rShaftBase = 0.265 * S;
  const rShaftTop = 0.238 * S;
  const shaftTopY = shaftStartY + shaftH;
  const drum1H = shaftH * 0.36;
  const drum2H = shaftH * 0.35;
  const drum3H = shaftH - drum1H - drum2H;
  const fallenX = plinthW * 0.5 + 0.36 * S;
  const fallenZ = 0.22 * S;
  const rFallenDrum = 0.235 * S;
  const fallenLen = 0.62 * S;

  const L = strictLayout({
    S, totalH, plinthW, plinthH, tierW, tierH,
    baseMoldY, baseMoldH, shaftStartY, shaftH,
    rShaftBase, rShaftTop, shaftTopY,
    drum1H, drum2H, drum3H,
    fallenX, fallenZ, rFallenDrum, fallenLen,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_pillar_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matCore = makeMat('mat_pillar_core', 'stone_mineral', {
    color: pal.core,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_pillar_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_pillar_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matMoss = makeMat('mat_pillar_moss', 'cloth_accent', {
    color: pal.moss,
    roughness: 0.85,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matRuneGlow = makeMat('mat_pillar_rune_glow', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_pillar_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(28, 32, 38, 0.72)';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 32);
    ctx2d.lineTo(w * 0.72, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 32);
    ctx2d.lineTo(w * 0.28, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 48);
    ctx2d.lineTo(w * 0.5, h - 48);
    ctx2d.moveTo(w * 0.36, h * 0.42);
    ctx2d.lineTo(w * 0.64, h * 0.42);
    ctx2d.moveTo(w * 0.39, h * 0.60);
    ctx2d.lineTo(w * 0.61, h * 0.60);
    ctx2d.stroke();

    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 128,
    roughness: 0.42,
    metalness: 0.10,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.15 : 0.14,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_crypt;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
    if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
    if (matByName.mat_pillar_core) matByName.mat_pillar_core.color.set(p.core);
    if (matByName.mat_pillar_iron) matByName.mat_pillar_iron.color.set(p.iron);
    if (matByName.mat_pillar_brass) matByName.mat_pillar_brass.color.set(p.brass);
    if (matByName.mat_pillar_moss) matByName.mat_pillar_moss.color.set(p.moss);
    if (matByName.mat_pillar_rune_glow) {
      matByName.mat_pillar_rune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pillar_rune_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_pillar_rune_glow, gHex, 1.45);
    }
    if (matByName.mat_pillar_rune_decal) {
      setDayEmissive(matByName.mat_pillar_rune_decal, gHex, 0.14);
      setNightEmissive(matByName.mat_pillar_rune_decal, gHex, 1.15);
    }
  });

  // 1. Stepped Plinth Base & Classical Attic Molding
  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.022 * S, 2, L.smoothness, 0.96)
  );
  const plinthMesh = markNamedPart(makeMesh('pillar_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  mountSurfaceDecal('pillar_plinth_rune_tablet', plinthMesh, matRuneDecal, [0.34 * S, 0.14 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const tierGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.tierW, L.tierH, L.tierW, 0.018 * S, 2, L.smoothness, 0.95)
  );
  const tierMesh = markNamedPart(makeMesh('pillar_plinth_tier', tierGeo, matTrim));
  tierMesh.position.set(0, L.plinthH + L.tierH * 0.5 - 0.006 * S, 0);
  animGroup.add(tierMesh);
  tierGeo.dispose();

  const segLathe = lodSeg(18, 12);
  const atticGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.335 * S, 0],
    [0.342 * S, 0.032 * S],
    [0.320 * S, 0.058 * S],
    [0.292 * S, 0.088 * S],
    [0.312 * S, 0.118 * S],
    [0.296 * S, 0.142 * S],
    [L.rShaftBase + 0.010 * S, L.baseMoldH],
    [0, L.baseMoldH]
  ], segLathe, null, 38));
  const atticMesh = markNamedPart(makeMesh('pillar_base_molding', atticGeo, matTrim));
  atticMesh.position.set(0, L.baseMoldY - 0.014 * S, 0);
  animGroup.add(atticMesh);
  atticGeo.dispose();

  // 2. Stacked Fractured Column Drums + 8 Sculpted Fluting Ribs
  const drumSpecs = [
    { name: 'pillar_drum_lower', y0: L.shaftStartY, h: L.drum1H, r0: L.rShaftBase, r1: L.rShaftBase * 0.97, tiltZ: 0.0, tiltX: 0.0 },
    { name: 'pillar_drum_mid', y0: L.shaftStartY + L.drum1H - 0.012 * S, h: L.drum2H, r0: L.rShaftBase * 0.965, r1: L.rShaftTop * 1.03, tiltZ: (rand() - 0.5) * 0.035, tiltX: 0.012 },
    { name: 'pillar_drum_upper', y0: L.shaftStartY + L.drum1H + L.drum2H - 0.024 * S, h: L.drum3H, r0: L.rShaftTop * 1.025, r1: L.rShaftTop, tiltZ: -0.028, tiltX: -0.018 }
  ];

  const shaftGroup = new THREE.Group();
  shaftGroup.name = 'pillar_shaft_assembly';
  animGroup.add(shaftGroup);

  for (const ds of drumSpecs) {
    const dGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [ds.r0 * 0.94, 0],
      [ds.r0, 0.016 * S],
      [ds.r0 * 0.995, ds.h * 0.5],
      [ds.r1, ds.h - 0.016 * S],
      [ds.r1 * 0.94, ds.h],
      [0, ds.h]
    ], segLathe, null, 42));
    const dMesh = markNamedPart(makeMesh(ds.name, dGeo, matStone));
    dMesh.position.set(0, ds.y0, 0);
    dMesh.rotation.set(ds.tiltX, 0, ds.tiltZ);
    shaftGroup.add(dMesh);
    dGeo.dispose();
  }

  const fluteCount = 8;
  for (let i = 0; i < fluteCount; i++) {
    const ang = (i / fluteCount) * Math.PI * 2 + Math.PI / 8;
    const isBrokenShort = i === 1 || i === 2 || i === 5;
    const fluteH = L.shaftH * (isBrokenShort ? 0.72 + (i % 2) * 0.12 : 0.94);
    const fGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.056 * S, fluteH, 0.044 * S, 0.012 * S, 1, 2.5, 0.94)
    );
    const fMesh = makeMesh(`pillar_flute_${i + 1}`, fGeo, matTrim);
    const rFlute = (L.rShaftBase + L.rShaftTop) * 0.5 - 0.010 * S;
    fMesh.position.set(Math.sin(ang) * rFlute, L.shaftStartY + fluteH * 0.5 + 0.010 * S, Math.cos(ang) * rFlute);
    fMesh.rotation.y = ang;
    shaftGroup.add(fMesh);
    fGeo.dispose();
  }

  // 3. Asymmetric Jagged Fracture Crown (Hero Top Silhouette)
  const breakCapPts = [
    [-0.22 * S, -0.06 * S],
    [-0.08 * S, 0.16 * S],
    [0.08 * S, 0.12 * S],
    [0.21 * S, -0.02 * S],
    [0.16 * S, -0.18 * S],
    [-0.04 * S, -0.20 * S],
    [-0.19 * S, -0.14 * S]
  ];
  const breakCapGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeBeveledExtrude(breakCapPts, 0.24 * S, 0.016 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1 })
  ));
  const breakCapMesh = markNamedPart(makeMesh('pillar_fracture_crown', breakCapGeo, matCore));
  breakCapMesh.position.set(-0.012 * S, L.shaftTopY - 0.075 * S, 0.010 * S);
  breakCapMesh.rotation.set(0.24, 0.35, -0.22);
  shaftGroup.add(breakCapMesh);
  breakCapGeo.dispose();

  const shardSpecs = [
    { x: -0.12, y: 0.07, z: -0.08, sx: 0.11, sy: 0.18, sz: 0.10, rx: 0.18, ry: 0.4, rz: 0.25 },
    { x: 0.09, y: 0.03, z: -0.10, sx: 0.10, sy: 0.13, sz: 0.09, rx: -0.14, ry: 1.1, rz: -0.22 },
    { x: -0.04, y: 0.05, z: 0.11, sx: 0.09, sy: 0.12, sz: 0.08, rx: 0.26, ry: -0.5, rz: 0.12 },
    { x: 0.13, y: -0.01, z: 0.07, sx: 0.08, sy: 0.09, sz: 0.08, rx: -0.20, ry: 0.8, rz: -0.16 }
  ];
  for (let i = 0; i < shardSpecs.length; i++) {
    const sh = shardSpecs[i];
    const shGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeSmoothBlob(1.0 * S, { wSeg: 7, hSeg: 5, amp: 0.22, freq: 2.6, scaleX: sh.sx, scaleY: sh.sy, scaleZ: sh.sz, seed: 21 + i * 7 })
    ));
    const shMesh = makeMesh(`pillar_fracture_shard_${i + 1}`, shGeo, i % 2 === 0 ? matStone : matCore);
    shMesh.position.set(sh.x * S, L.shaftTopY + sh.y * S, sh.z * S);
    shMesh.rotation.set(sh.rx, sh.ry, sh.rz);
    shaftGroup.add(shMesh);
    shGeo.dispose();
  }

  // 4. Forged Iron Collars, Crack Clamps & Arcane Rune Brazier Sconce
  if (hasRuneBrazier) {
    const collarYs = [L.shaftStartY + L.drum1H - 0.015 * S, L.shaftStartY + L.drum1H + L.drum2H - 0.025 * S];
    const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

    for (let ci = 0; ci < collarYs.length; ci++) {
      const cy = collarYs[ci];
      const rCol = (ci === 0 ? L.rShaftBase : L.rShaftTop * 1.03) + 0.026 * S;
      const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [rCol - 0.012 * S, 0],
        [rCol, 0.014 * S],
        [rCol, 0.074 * S],
        [rCol - 0.012 * S, 0.088 * S],
        [0, 0.088 * S]
      ], segLathe, null, 35));
      const colMesh = markNamedPart(makeMesh(`pillar_iron_collar_${ci + 1}`, colGeo, matIron));
      colMesh.position.set(0, cy - 0.044 * S, 0);
      animGroup.add(colMesh);
      colGeo.dispose();

      for (let ri = 0; ri < 8; ri++) {
        const ra = (ri / 8) * Math.PI * 2;
        const rv = makeMesh(`pillar_collar_rivet_${ci + 1}_${ri + 1}`, rivetGeo, matBrass);
        rv.position.set(Math.sin(ra) * (rCol + 0.005 * S), cy, Math.cos(ra) * (rCol + 0.005 * S));
        animGroup.add(rv);
      }
    }
    rivetGeo.dispose();

    // Rear & side forged crack-clamp braces (back_34 detail)
    const braceY = collarYs[0];
    const rBrace = L.rShaftBase + 0.024 * S;
    for (const [bi, angDeg] of [[1, 145], [2, -135]]) {
      const rad = (angDeg * Math.PI) / 180;
      const bx = Math.sin(rad) * rBrace;
      const bz = Math.cos(rad) * rBrace;
      const brace = makeStrutBetween(
        `pillar_crack_brace_${bi}`,
        [bx, braceY - 0.14 * S, bz],
        [bx, braceY + 0.14 * S, bz],
        [0.018 * S, 0.018 * S],
        matIron,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
      markNamedPart(brace);
    }

    // Front-left heavy iron chain ring
    const ringAnchorY = collarYs[0];
    const ringPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.082 * S, 0.036 * S, 0.008 * S, 1, 2.8));
    const ringPlate = makeMesh('pillar_chain_plate', ringPlateGeo, matIron);
    ringPlate.position.set(-L.rShaftBase - 0.016 * S, ringAnchorY, 0.06 * S);
    ringPlate.rotation.y = -Math.PI * 0.42;
    animGroup.add(ringPlate);
    ringPlateGeo.dispose();

    const chainRing = makeMesh('pillar_iron_ring', new THREE.TorusGeometry(0.056 * S, 0.013 * S, 8, 16), matIron);
    chainRing.position.set(-L.rShaftBase - 0.038 * S, ringAnchorY - 0.048 * S, 0.065 * S);
    chainRing.rotation.set(0.18, Math.PI * 0.52, 0);
    animGroup.add(chainRing);

    // Front-right arcane rune sconce & energy core pivot
    const sconceY = collarYs[1] - 0.02 * S;
    const sconceX = 0.21 * S;
    const sconceZ = 0.21 * S;
    const sconceArm = makeStrutBetween(
      'pillar_sconce_arm',
      [sconceX * 0.72, sconceY - 0.07 * S, sconceZ * 0.72],
      [sconceX + 0.11 * S, sconceY + 0.03 * S, sconceZ + 0.11 * S],
      [0.018 * S, 0.014 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(sconceArm);

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.068 * S, 0.048 * S],
      [0.082 * S, 0.088 * S],
      [0.064 * S, 0.094 * S],
      [0.046 * S, 0.052 * S],
      [0, 0.042 * S]
    ], 12, null, 36));
    const cupMesh = markNamedPart(makeMesh('pillar_rune_brazier_cup', cupGeo, matIron));
    cupMesh.position.set(sconceX + 0.11 * S, sconceY + 0.012 * S, sconceZ + 0.11 * S);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [sconceX + 0.11 * S, sconceY + 0.115 * S, sconceZ + 0.11 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.8 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    const crystalMesh = makeMesh('pillar_rune_crystal', crystalGeo, matRuneGlow, false);
    crystalMesh.scale.set(0.85, 1.38, 0.85);
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    // Inset arcane rune stones around mid-drum
    const runeStoneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    for (let ri = 0; ri < 4; ri++) {
      const ra = (ri / 4) * Math.PI * 2;
      const rInlay = L.rShaftTop + 0.016 * S;
      const inlay = makeMesh(`pillar_rune_inlay_${ri + 1}`, runeStoneGeo, matRuneGlow, false);
      inlay.position.set(Math.sin(ra) * rInlay, collarYs[1] + 0.002 * S, Math.cos(ra) * rInlay);
      inlay.rotation.y = ra;
      inlay.scale.set(0.75, 1.45, 0.45);
      animGroup.add(inlay);
    }
    runeStoneGeo.dispose();
  }

  // 5. Organic Moss Cushions & Creeping Back Vine (Asymmetry & 360° Polish)
  const mossSpecs = [
    { x: -0.32, y: L.plinthH + 0.010, z: 0.30, sx: 0.14, sy: 0.048, sz: 0.12 },
    { x: 0.28, y: L.baseMoldY - 0.005, z: -0.26, sx: 0.13, sy: 0.045, sz: 0.13 },
    { x: -0.10, y: L.shaftTopY - 0.015, z: -0.11, sx: 0.11, sy: 0.042, sz: 0.10 },
    { x: 0.34, y: L.plinthH * 0.45, z: -0.34, sx: 0.12, sy: 0.065, sz: 0.11 }
  ];
  for (let mi = 0; mi < mossSpecs.length; mi++) {
    const ms = mossSpecs[mi];
    const mGeo = makeSmoothBlob(1.0 * S, {
      wSeg: 9, hSeg: 7, amp: 0.18, freq: 3.1, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: 41 + mi * 5
    });
    const mMesh = makeMesh(`pillar_moss_patch_${mi + 1}`, mGeo, matMoss);
    mMesh.position.set(ms.x * S, ms.y * S, ms.z * S);
    animGroup.add(mMesh);
    mGeo.dispose();
  }

  const vinePts = [];
  const vineRadii = [];
  for (let vi = 0; vi <= 7; vi++) {
    const t = vi / 7;
    const ang = Math.PI * 0.72 + t * Math.PI * 0.95;
    const rV = (L.rShaftBase * (1 - t) + L.rShaftTop * t) + 0.016 * S;
    const yV = L.baseMoldY + 0.04 * S + t * (L.shaftH * 0.62);
    vinePts.push([Math.sin(ang) * rV, yV, Math.cos(ang) * rV]);
    vineRadii.push((0.024 - t * 0.012) * S);
  }
  const vineGeo = makeTaperedTube(vinePts, vineRadii, 16, 7, { profile: 'round', capEnds: true });
  const vineMesh = markNamedPart(makeMesh('pillar_creeping_vine', vineGeo, matMoss));
  animGroup.add(vineMesh);
  vineGeo.dispose();

  // 6. Fallen Broken Capital Drum & Rubble Cluster (Sum-of-Radii Spaced, Floor-Seated)
  let fallenGroup = null;
  if (hasFallenCapital) {
    fallenGroup = new THREE.Group();
    fallenGroup.name = 'pillar_fallen_capital_group';
    animGroup.add(fallenGroup);

    const fDrumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rFallenDrum * 0.92, 0],
      [L.rFallenDrum, 0.022 * S],
      [L.rFallenDrum * 0.98, L.fallenLen * 0.65],
      [L.rFallenDrum * 1.12, L.fallenLen * 0.86],
      [L.rFallenDrum * 1.18, L.fallenLen],
      [0, L.fallenLen]
    ], segLathe, null, 40));
    const fDrum = markNamedPart(makeMesh('fallen_column_drum', fDrumGeo, matStone));
    fDrum.position.set(L.fallenX, L.rFallenDrum * 0.94, L.fallenZ);
    fDrum.rotation.set(0, -0.42, -Math.PI * 0.5 + 0.06);
    fallenGroup.add(fDrum);
    fDrumGeo.dispose();

    const abacusGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.56 * S, 0.14 * S, 0.56 * S, 0.020 * S, 2, L.smoothness, 0.94)
    );
    const abacus = markNamedPart(makeMesh('fallen_capital_abacus', abacusGeo, matTrim));
    abacus.position.set(L.fallenX + 0.54 * S, 0.26 * S, L.fallenZ + 0.24 * S);
    abacus.rotation.set(0.06, -0.42, -Math.PI * 0.5 + 0.06);
    fallenGroup.add(abacus);
    abacusGeo.dispose();

    const rubbleSpecs = [
      { x: -0.58, z: 0.44, sx: 0.16, sy: 0.10, sz: 0.14, ry: 0.5 },
      { x: -0.46, z: -0.54, sx: 0.19, sy: 0.12, sz: 0.15, ry: 1.4 },
      { x: 0.36, z: -0.58, sx: 0.14, sy: 0.09, sz: 0.13, ry: -0.8 },
      { x: 0.52, z: 0.66, sx: 0.13, sy: 0.08, sz: 0.12, ry: 2.1 }
    ];
    for (let ri = 0; ri < rubbleSpecs.length; ri++) {
      const rb = rubbleSpecs[ri];
      const rbGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeSmoothBlob(1.0 * S, { wSeg: 7, hSeg: 5, amp: 0.24, freq: 2.5, scaleX: rb.sx, scaleY: rb.sy, scaleZ: rb.sz, seed: 71 + ri * 9 })
      ));
      const rbMesh = makeMesh(`pillar_rubble_stone_${ri + 1}`, rbGeo, ri % 2 === 0 ? matStone : matCore);
      rbMesh.position.set(rb.x * S, rb.sy * 0.72 * S, rb.z * S);
      rbMesh.rotation.y = rb.ry;
      fallenGroup.add(rbMesh);
      rbGeo.dispose();
    }
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.shaftTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0.32 * S, L.shaftStartY + L.drum1H + L.drum2H - 0.02 * S, 0.32 * S], [0, Math.PI * 0.25, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.plinthW * 0.36, L.plinthH, L.plinthW * 0.36], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, tierMesh], {
    name: 'col_pillar_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(shaftGroup, {
    name: 'col_pillar_shaft',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'architecture'
  });
  if (fallenGroup) {
    addAutoCollider(fallenGroup, {
      name: 'col_fallen_capital',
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