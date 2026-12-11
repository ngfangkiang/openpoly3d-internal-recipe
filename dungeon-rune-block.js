// Asset: dungeon_rune_block | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'dungeon_rune_block',
  name: 'Dungeon Rune Block',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'pushable_puzzle', 'arcane_trigger', 'customizable_colorway'],
  sceneTags: ['dungeon', 'rune', 'block', 'puzzle', 'arcane', 'stone', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the rune block altar for stacking relics, candles, or pressure weights',
    slot_1: 'Front arcane keystone seal socket (+Z face) for inserting dungeon keys or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_arcane',
      options: ['obsidian_arcane', 'mossy_ruin', 'sandstone_temple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.25,
      step: 0.05
    },
    hasCornerClamps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCoreCrystal: {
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
      label: 'Obsidian Arcane Block',
      values: { colorway: 'obsidian_arcane', accentColor: '', blockSize: 1.0, hasCornerClamps: true, hasCoreCrystal: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Ruin Cube',
      values: { colorway: 'mossy_ruin', accentColor: '', blockSize: 0.85, hasCornerClamps: false, hasCoreCrystal: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Temple Monolith',
      values: { colorway: 'sandstone_temple', accentColor: '#FF9E2C', blockSize: 1.25, hasCornerClamps: true, hasCoreCrystal: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Rune Block',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', blockSize: 1.05, hasCornerClamps: true, hasCoreCrystal: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ironbound Sealed Pedestal',
      values: { colorway: 'mossy_ruin', accentColor: '#3FB950', blockSize: 1.10, hasCornerClamps: true, hasCoreCrystal: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_pressure_plate',
    'arcane_floor_obelisk',
    'dungeon_iron_brazier',
    'stone_glyph_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_arcane', 'mossy_ruin', 'sandstone_temple'], 'obsidian_arcane');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockSize = clamp(options.blockSize, 0.85, 1.25, 1.0);
  const hasCornerClamps = options.hasCornerClamps !== undefined ? Boolean(options.hasCornerClamps) : true;
  const hasCoreCrystal = options.hasCoreCrystal !== undefined ? Boolean(options.hasCoreCrystal) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockSize, hasCornerClamps, hasCoreCrystal, nightMode, scale: scaleVal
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
    obsidian_arcane:  { stone: '#58606E', stoneDark: '#3A414E', iron: '#343B46', brass: '#D4A24C', rune: '#00E5FF', decalBg: '#2A303B' },
    mossy_ruin:       { stone: '#6E776B', stoneDark: '#4D564B', iron: '#3F464B', brass: '#C29A52', rune: '#3FB950', decalBg: '#343D33' },
    sandstone_temple: { stone: '#C4A67A', stoneDark: '#8E734E', iron: '#4B4036', brass: '#E0AE48', rune: '#FF9E2C', decalBg: '#6B5437' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_arcane;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const blockW = blockSize * S;
  const plinthH = 0.11 * blockW;
  const plinthW = blockW * 1.08;
  const bodyH = blockW * 0.78;
  const bodyBottomY = plinthH - 0.012 * S;
  const bodyCenterY = bodyBottomY + bodyH * 0.5;
  const bodyTopY = bodyBottomY + bodyH;
  const crownH = 0.13 * blockW;
  const crownW = blockW * 1.04;
  const crownCenterY = bodyTopY - 0.012 * S + crownH * 0.5;
  const crownTopY = bodyTopY - 0.012 * S + crownH;
  const crownBorder = 0.12 * blockW;
  const crownRecess = 0.055 * blockW;
  const crownRecessFloorY = crownTopY - crownRecess;
  const frameW = blockW * 0.56;
  const frameH = bodyH * 0.66;
  const frameD = 0.052 * S;
  const frameRecess = 0.024 * S;
  const frameSurfaceOffset = blockW * 0.5 + 0.004 * S;
  const coreCenterY = crownRecessFloorY + 0.145 * blockW;
  const topStackY = hasCoreCrystal ? (coreCenterY + 0.145 * blockW) : (crownTopY + 0.004 * S);

  const L = strictLayout({
    S,
    blockW,
    plinthH,
    plinthW,
    bodyH,
    bodyBottomY,
    bodyCenterY,
    bodyTopY,
    crownH,
    crownW,
    crownCenterY,
    crownTopY,
    crownBorder,
    crownRecess,
    crownRecessFloorY,
    frameW,
    frameH,
    frameD,
    frameRecess,
    frameSurfaceOffset,
    coreCenterY,
    topStackY,
    hasCornerClamps,
    hasCoreCrystal
  });

  const matStone = makeMat('mat_stone_primary', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneDark = makeMat('mat_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_metal_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_metal_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRuneCore = makeMat('mat_rune_core', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matRuneCore, {
    pulseHz: 0.85,
    pulseAmpRange: [0.75, 1.35]
  });

  const drawArcaneRune = (ctx2d, w, h, circular) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = Math.min(w, h) * 0.42;

    ctx2d.fillStyle = pal.decalBg;
    if (circular) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 1.12, 0, Math.PI * 2);
      ctx2d.fill();
    } else {
      ctx2d.fillRect(0, 0, w, h);
    }

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = Math.max(4, w * 0.025);
    if (circular) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.96, 0, Math.PI * 2);
      ctx2d.stroke();
    } else {
      ctx2d.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
    }

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = Math.max(5, w * 0.032);
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) * 0.5;
      const px = cx + Math.cos(a) * rad * 0.68;
      const py = cy + Math.sin(a) * rad * 0.68;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.46);
    ctx2d.lineTo(cx, cy + rad * 0.46);
    ctx2d.moveTo(cx - rad * 0.28, cy - rad * 0.16);
    ctx2d.lineTo(cx, cy - rad * 0.42);
    ctx2d.lineTo(cx + rad * 0.28, cy - rad * 0.16);
    ctx2d.moveTo(cx - rad * 0.24, cy + rad * 0.22);
    ctx2d.lineTo(cx + rad * 0.24, cy + rad * 0.22);
    ctx2d.stroke();

    ctx2d.fillStyle = runeHex;
    for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      ctx2d.beginPath();
      ctx2d.arc(cx + dx * rad * 0.68, cy + dy * rad * 0.68, w * 0.032, 0, Math.PI * 2);
      ctx2d.fill();
    }
  };

  const matRuneDecal = makeCanvasDecal('mat_rune_decal', (ctx2d, w, h) => {
    drawArcaneRune(ctx2d, w, h, false);
  }, {
    width: 256,
    height: 256,
    roughness: 0.42,
    metalness: 0.12,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matTopSealDecal = makeCanvasDecal('mat_top_seal_decal', (ctx2d, w, h) => {
    drawArcaneRune(ctx2d, w, h, true);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.42,
    metalness: 0.14,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.20 : 0.24,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.20,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_arcane;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_stone_primary) matByName.mat_stone_primary.color.set(p.stone);
    if (matByName.mat_stone_dark) matByName.mat_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_metal_iron) matByName.mat_metal_iron.color.set(p.iron);
    if (matByName.mat_metal_brass) matByName.mat_metal_brass.color.set(p.brass);
    if (matByName.mat_rune_core) {
      matByName.mat_rune_core.color.set(rColor);
      setDayEmissive(matByName.mat_rune_core, rColor, 0.32);
      setNightEmissive(matByName.mat_rune_core, rColor, 1.45);
    }
    if (matByName.mat_rune_decal) {
      setDayEmissive(matByName.mat_rune_decal, rColor, 0.22);
      setNightEmissive(matByName.mat_rune_decal, rColor, 1.15);
    }
    if (matByName.mat_top_seal_decal) {
      setDayEmissive(matByName.mat_top_seal_decal, rColor, 0.24);
      setNightEmissive(matByName.mat_top_seal_decal, rColor, 1.20);
    }
  });

  // 1. Primary Stepped Monolith Architecture
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.022 * S, {
    segments: 2, smoothness: 2.35, taper: 0.96
  }));
  const plinthMesh = markNamedPart(makeMesh('block_plinth', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.bodyH, L.blockW, 0.032 * S, {
    segments: 2, smoothness: 2.35, taper: 0.96
  }));
  const coreMesh = markNamedPart(makeMesh('block_core', coreGeo, matStone));
  coreMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.crownW, L.crownH, L.crownW, L.crownBorder, L.crownRecess, 0.016 * S, { upAxis: '+y' }
  ));
  const crownMesh = markNamedPart(makeMesh('block_crown', crownGeo, matStoneDark));
  crownMesh.position.set(0, L.crownCenterY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // 2. Four-Side Recessed Rune Frames & Glowing Glyph Tablets
  const sideConfigs = [
    { tag: 'f', face: '+z', pos: [0, L.bodyCenterY, L.frameSurfaceOffset], tabPos: [0, L.bodyCenterY, L.frameSurfaceOffset + 0.008 * S], size: [L.frameW, L.frameH, L.frameD], tabSize: [L.frameW * 0.74, L.frameH * 0.74, 0.016 * S] },
    { tag: 'b', face: '-z', pos: [0, L.bodyCenterY, -L.frameSurfaceOffset], tabPos: [0, L.bodyCenterY, -(L.frameSurfaceOffset + 0.008 * S)], size: [L.frameW, L.frameH, L.frameD], tabSize: [L.frameW * 0.74, L.frameH * 0.74, 0.016 * S] },
    { tag: 'l', face: '+x', pos: [L.frameSurfaceOffset, L.bodyCenterY, 0], tabPos: [L.frameSurfaceOffset + 0.008 * S, L.bodyCenterY, 0], size: [L.frameD, L.frameH, L.frameW], tabSize: [0.016 * S, L.frameH * 0.74, L.frameW * 0.74] },
    { tag: 'r', face: '-x', pos: [-L.frameSurfaceOffset, L.bodyCenterY, 0], tabPos: [-(L.frameSurfaceOffset + 0.008 * S), L.bodyCenterY, 0], size: [L.frameD, L.frameH, L.frameW], tabSize: [0.016 * S, L.frameH * 0.74, L.frameW * 0.74] }
  ];

  for (const sc of sideConfigs) {
    const fGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      sc.size[0], sc.size[1], sc.size[2], 0.052 * S, L.frameRecess, 0.010 * S, { upAxis: sc.face }
    ));
    const fMesh = markNamedPart(makeMesh(`rune_frame_${sc.tag}`, fGeo, matStoneDark));
    fMesh.position.set(sc.pos[0], sc.pos[1], sc.pos[2]);
    animGroup.add(fMesh);
    fGeo.dispose();

    const tGeo = makeRoundedBox(sc.tabSize[0], sc.tabSize[1], sc.tabSize[2], 0.006 * S, { segments: 1, smoothness: 2.4 });
    const tMesh = makeMesh(`rune_tablet_${sc.tag}`, tGeo, matStoneDark);
    tMesh.position.set(sc.tabPos[0], sc.tabPos[1], sc.tabPos[2]);
    animGroup.add(tMesh);
    tGeo.dispose();

    const decalSpan = Math.min(L.frameW, L.frameH) * 0.66;
    mountSurfaceDecal(`rune_glyph_${sc.tag}`, tMesh, matRuneDecal, [decalSpan, decalSpan], {
      face: sc.face,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 3. Front Directional Keystone Seal (+Z Affordance)
  const sealPts = [
    [-0.085 * S, 0.048 * S], [0.085 * S, 0.048 * S],
    [0.068 * S, -0.036 * S], [0, -0.062 * S], [-0.068 * S, -0.036 * S]
  ];
  const sealGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sealPts, 0.026 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const frontSeal = markNamedPart(makeMesh('front_keystone_seal', sealGeo, matBrass));
  frontSeal.position.set(0, L.plinthH * 0.72, L.plinthW * 0.5 + 0.004 * S);
  animGroup.add(frontSeal);
  sealGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const frontSealGem = makeMesh('front_keystone_gem', sealGemGeo, matRuneCore, false);
  frontSealGem.position.set(0, L.plinthH * 0.74, L.plinthW * 0.5 + 0.020 * S);
  animGroup.add(frontSealGem);
  sealGemGeo.dispose();

  // 4. Structure Knob A: Corner Armor Clamps, Rivets & Push Handles (or Carved Stone Pilasters)
  if (L.hasCornerClamps) {
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.bodyH + 0.02 * S, 0.095 * S, 0.014 * S, {
      segments: 2, smoothness: 2.5
    }));
    const collarBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.068 * S, 0.118 * S, 0.012 * S, {
      segments: 1, smoothness: 2.6
    }));
    const rRivet = 0.016 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    const cornerOff = L.blockW * 0.5 - 0.018 * S;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const post = makeMesh(`corner_clamp_${tag}`, cornerGeo, matIron);
        post.position.set(sx * cornerOff, L.bodyCenterY, sz * cornerOff);
        animGroup.add(post);

        for (const [bIdx, by] of [[1, L.bodyBottomY + 0.065 * S], [2, L.bodyTopY - 0.065 * S]]) {
          const band = makeMesh(`corner_band_${tag}_${bIdx}`, collarBandGeo, matBrass);
          band.position.set(sx * cornerOff, by, sz * cornerOff);
          animGroup.add(band);

          const rivet = makeMesh(`corner_rivet_${tag}_${bIdx}`, rivetGeo, matBrass);
          rivet.position.set(sx * (cornerOff + 0.048 * S), by, sz * (cornerOff + 0.048 * S));
          rivet.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.08, 0);
          animGroup.add(rivet);
        }
      }
    }
    cornerGeo.dispose();
    collarBandGeo.dispose();
    rivetGeo.dispose();

    // Side forged iron push-rings on +X and -X plinth flanks
    const rHandle = 0.056 * S;
    const handleRingGeo = new THREE.TorusGeometry(rHandle, 0.013 * S, 8, 16);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const lugX = sx * (L.plinthW * 0.5 - 0.010 * S);
      const ringX = sx * (L.plinthW * 0.5 + 0.022 * S);
      const lugY = L.plinthH * 0.62;
      makeStrutBetween(`push_lug_${sideTag}`, [lugX, lugY, 0], [ringX, lugY, 0], [0.022 * S, 0.018 * S], matBrass, {
        embed: 0.012 * S, radialSeg: 8, parent: animGroup
      });
      const ring = markNamedPart(makeMesh(`push_ring_${sideTag}`, handleRingGeo, matIron));
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(ringX + sx * 0.008 * S, lugY - rHandle * 0.42, 0);
      ring.rotation.z = sx * 0.22;
      animGroup.add(ring);
    }
    handleRingGeo.dispose();
  } else {
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.bodyH * 0.92, 0.072 * S, 0.014 * S, {
      segments: 1, smoothness: 2.3
    }));
    const pilOff = L.blockW * 0.5 - 0.014 * S;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const pil = makeMesh(`stone_pilaster_${tag}`, pilasterGeo, matStoneDark);
        pil.position.set(sx * pilOff, L.bodyCenterY, sz * pilOff);
        animGroup.add(pil);
      }
    }
    pilasterGeo.dispose();
  }

  // 5. Structure Knob B: Rotating Arcane Core Crystal Cradle vs. Sealed Capstone Medallion
  if (L.hasCoreCrystal) {
    const octPts = [];
    const rCollar = L.blockW * 0.24;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      octPts.push([Math.cos(a) * rCollar, Math.sin(a) * rCollar]);
    }
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.052 * S, 0.010 * S, {
      axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1
    }));
    const collarMesh = markNamedPart(makeMesh('altar_collar', collarGeo, matBrass));
    collarMesh.position.set(0, L.crownRecessFloorY + 0.020 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const rRing = L.blockW * 0.165;
    const glowRingGeo = new THREE.TorusGeometry(rRing, 0.014 * S, 8, 20);
    const glowRing = makeMesh('altar_glow_ring', glowRingGeo, matRuneCore, false);
    glowRing.rotation.x = Math.PI * 0.5;
    glowRing.position.set(0, L.crownRecessFloorY + 0.048 * S, 0);
    animGroup.add(glowRing);
    glowRingGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI * 0.5 + Math.PI * 0.25;
      const pA = [Math.cos(a) * rCollar * 0.86, L.crownRecessFloorY + 0.036 * S, Math.sin(a) * rCollar * 0.86];
      const pB = [Math.cos(a) * rCollar * 0.54, L.coreCenterY + 0.038 * S, Math.sin(a) * rCollar * 0.54];
      makeStrutBetween(`altar_claw_${i + 1}`, pA, pB, [0.022 * S, 0.011 * S], matIron, {
        embedA: 0.016 * S, embedB: 0.004 * S, radialSeg: 6, parent: animGroup
      });
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));

    const rCrystal = L.blockW * 0.145;
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0)));
    crystalGeo.scale(0.78, 1.38, 0.78);
    const crystalMesh = markNamedPart(makeMesh('arcane_core_crystal', crystalGeo, matRuneCore, false));
    crystalMesh.position.set(0, 0, 0);
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const coreCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.032 * S, 0.055 * S, 0.008 * S, { segments: 1, smoothness: 2.4 }));
    const coreCap = makeMesh('core_crystal_base_cap', coreCapGeo, matBrass);
    coreCap.position.set(0, -rCrystal * 1.18, 0);
    corePivot.add(coreCap);
    coreCapGeo.dispose();
  } else {
    const sealW = L.crownW - L.crownBorder * 2.25;
    const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(sealW, 0.036 * S, sealW, 0.010 * S, {
      segments: 1, smoothness: 2.35
    }));
    const topPlate = markNamedPart(makeMesh('top_sealed_capstone', topPlateGeo, matStone));
    topPlate.position.set(0, L.crownRecessFloorY + 0.016 * S, 0);
    animGroup.add(topPlate);
    topPlateGeo.dispose();

    const sealDia = sealW * 0.84;
    mountSurfaceDecal('top_rune_medallion', topPlate, matTopSealDecal, [sealDia, sealDia], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH * 0.74, L.plinthW * 0.5 + 0.032 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_rune_block',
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