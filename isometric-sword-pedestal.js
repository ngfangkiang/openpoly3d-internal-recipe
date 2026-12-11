// Asset: isometric_sword_pedestal | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stepped octagonal sanctuary altar with recessed blade cleft, sliding hero sword, rune decals, and guardian braziers.

export const meta = {
  id: 'isometric_sword_pedestal',
  name: 'Isometric Sword Pedestal',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'weapon_pedestal', 'customizable_colorway'],
  sceneTags: ['dungeon', 'isometric', 'sword', 'pedestal', 'altar', 'shrine', 'fantasy', 'relic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center stone cleft on the altar top for mounting or swapping legendary melee blades',
    slot_1: 'Front-left plinth offering ledge for candles, potions, or small relics',
    slot_2: 'Front-right plinth offering ledge for candles, potions, or small relics',
    top_stack: 'Above the sword pommel for quest signifiers or floating status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancient_sanctuary',
      options: ['ancient_sanctuary', 'obsidian_crypt', 'sunlit_citadel']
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
      min: 0.58,
      max: 1.05,
      step: 0.04
    },
    hasGuardianBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    drawAmount: {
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
      label: 'Sanctuary Master Altar',
      values: { colorway: 'ancient_sanctuary', accentColor: '', pedestalHeight: 0.78, hasGuardianBraziers: true, drawAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Waystone Shrine',
      values: { colorway: 'sunlit_citadel', accentColor: '', pedestalHeight: 0.58, hasGuardianBraziers: false, drawAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sovereign Dais',
      values: { colorway: 'sunlit_citadel', accentColor: '#FF9E2C', pedestalHeight: 1.02, hasGuardianBraziers: true, drawAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Crypt Seal',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', pedestalHeight: 0.82, hasGuardianBraziers: true, drawAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Monolith Pedestal',
      values: { colorway: 'obsidian_crypt', accentColor: '#FF3B6B', pedestalHeight: 0.94, hasGuardianBraziers: false, drawAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'runic_dungeon_brazier',
    'mossy_stone_pillar',
    'ancient_relic_chest',
    'sanctuary_offering_candle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeGroundFoliageClump,
    buildHeroBlade, buildSculptedWeaponGrip,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ancient_sanctuary', 'obsidian_crypt', 'sunlit_citadel'], 'ancient_sanctuary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.58, 1.05, 0.78);
  const hasGuardianBraziers = options.hasGuardianBraziers !== undefined ? Boolean(options.hasGuardianBraziers) : true;
  const drawAmount = clamp(options.drawAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasGuardianBraziers, drawAmount, nightMode, scale: scaleVal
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
    ancient_sanctuary: {
      stone: '#7A828E', trim: '#5B6370', moss: '#4C8B47', iron: '#3A414A',
      brass: '#D4A24C', blade: '#C6D2DE', leather: '#5A3A22', rune: '#00E5FF', ember: '#FF9E2C'
    },
    obsidian_crypt: {
      stone: '#484D59', trim: '#323742', moss: '#3B6652', iron: '#2A2F38',
      brass: '#9CA6B8', blade: '#B2C0D0', leather: '#3F2A24', rune: '#FF3B6B', ember: '#FF5E3A'
    },
    sunlit_citadel: {
      stone: '#B8B0A0', trim: '#8F8574', moss: '#56A846', iron: '#4B4842',
      brass: '#E2B452', blade: '#D4DEE8', leather: '#6E4726', rune: '#FF9E2C', ember: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ancient_sanctuary;
  const runeHex = resolveHex(accentColor, pal.rune);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalH = pedestalHeight * S;
  const tier1H = 0.11 * S;
  const tier2H = 0.11 * S;
  const capH = 0.11 * S;
  const colH = Math.max(0.24 * S, totalH - tier1H - tier2H - capH);
  const rTier1 = 0.74 * S;
  const rTier2 = 0.55 * S;
  const colW = 0.56 * S;
  const colD = 0.50 * S;
  const capW = 0.64 * S;
  const capD = 0.58 * S;
  const tier2TopY = tier1H + tier2H;
  const colTopY = tier2TopY + colH;
  const pedestalTopY = colTopY + capH;
  const maxDrawMeters = 0.52 * S;
  const drawOffsetY = drawAmount * maxDrawMeters;
  const guardBaseY = 0.24 * S;
  const bladeLen = 0.66 * S;
  const gripLen = 0.24 * S;
  const rRivet = 0.012 * S;
  const rGem = 0.036 * S;
  const rBrazier = 0.115 * S;

  const L = strictLayout({
    S, totalH, tier1H, tier2H, capH, colH, rTier1, rTier2,
    colW, colD, capW, capD, tier2TopY, colTopY, pedestalTopY,
    maxDrawMeters, drawOffsetY, guardBaseY, bladeLen, gripLen,
    rRivet, rGem, rBrazier, hasGuardianBraziers
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matStone = makeMat('mat_pedestal_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneTrim = makeMat('mat_pedestal_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matMoss = makeMat('mat_pedestal_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.02
  });
  const matIron = makeMat('mat_pedestal_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_pedestal_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlade = makeMat('mat_sword_blade', 'metal_hardware', {
    color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_sword_leather', 'wood_natural', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matRune = makeMat('mat_pedestal_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex, roughness: 0.22, metalness: 0.08,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancient_sanctuary;
    const rGlow = rHex(applied.accentColor, p.rune);
    const eGlow = rHex(applied.accentColor, p.ember);
    if (matByName.mat_pedestal_stone) matByName.mat_pedestal_stone.color.set(p.stone);
    if (matByName.mat_pedestal_trim) matByName.mat_pedestal_trim.color.set(p.trim);
    if (matByName.mat_pedestal_moss) matByName.mat_pedestal_moss.color.set(p.moss);
    if (matByName.mat_pedestal_iron) matByName.mat_pedestal_iron.color.set(p.iron);
    if (matByName.mat_pedestal_brass) matByName.mat_pedestal_brass.color.set(p.brass);
    if (matByName.mat_sword_blade) matByName.mat_sword_blade.color.set(p.blade);
    if (matByName.mat_sword_leather) matByName.mat_sword_leather.color.set(p.leather);
    if (matByName.mat_pedestal_rune) {
      matByName.mat_pedestal_rune.color.set(rGlow);
      setDayEmissive(matByName.mat_pedestal_rune, rGlow, 0.24);
      setNightEmissive(matByName.mat_pedestal_rune, rGlow, 1.45);
    }
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eGlow);
      setDayEmissive(matByName.mat_brazier_ember, eGlow, 0.28);
      setNightEmissive(matByName.mat_brazier_ember, eGlow, 1.55);
    }
  });

  const makeOctPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  // --- Primary Massing: Stepped Octagonal Plinth & Altar Column ---
  const tier1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rTier1), L.tier1H, 0.016 * S, {
    axis: 'y', cornerRadius: 0.028 * S, bevelSegments: 2
  }));
  const tier1Mesh = markNamedPart(makeMesh('pedestal_plinth_tier1', tier1Geo, matStone));
  tier1Mesh.position.set(0, L.tier1H * 0.5, 0);
  animGroup.add(tier1Mesh);
  tier1Geo.dispose();

  const tier2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rTier2), L.tier2H, 0.015 * S, {
    axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2
  }));
  const tier2Mesh = markNamedPart(makeMesh('pedestal_plinth_tier2', tier2Geo, matStoneTrim));
  tier2Mesh.position.set(0, L.tier1H + L.tier2H * 0.5, 0);
  animGroup.add(tier2Mesh);
  tier2Geo.dispose();

  // Front approach steps (+Z) & rear buttress step (-Z)
  const frontStepLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.tier1H * 0.92, 0.24 * S, 0.018 * S, 2, smoothVal));
  const frontStepLow = markNamedPart(makeMesh('pedestal_step_front_low', frontStepLowGeo, matStoneTrim));
  frontStepLow.position.set(0, L.tier1H * 0.46, L.rTier1 * 0.92 + 0.06 * S);
  animGroup.add(frontStepLow);
  frontStepLowGeo.dispose();

  const frontStepHighGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, L.tier2H * 0.92, 0.18 * S, 0.016 * S, 2, smoothVal));
  const frontStepHigh = makeMesh('pedestal_step_front_high', frontStepHighGeo, matStone);
  frontStepHigh.position.set(0, L.tier1H + L.tier2H * 0.46, L.rTier2 * 0.90 + 0.05 * S);
  animGroup.add(frontStepHigh);
  frontStepHighGeo.dispose();

  const rearButtressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.tier2H * 0.94, 0.18 * S, 0.016 * S, 2, smoothVal, 0.90));
  const rearButtress = makeMesh('pedestal_rear_buttress', rearButtressGeo, matStone);
  rearButtress.position.set(0, L.tier1H + L.tier2H * 0.47, -(L.rTier2 * 0.88 + 0.04 * S));
  animGroup.add(rearButtress);
  rearButtressGeo.dispose();

  // Tapered Central Column
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.026 * S, 2, smoothVal, 0.88));
  const colMesh = markNamedPart(makeMesh('pedestal_column', colGeo, matStone));
  colMesh.position.set(0, L.tier2TopY + L.colH * 0.5, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  // Recessed Capstone with hollow central sword cleft
  const capGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.capW, L.capH, L.capD, 0.11 * S, 0.052 * S, 0.018 * S, { upAxis: '+y' }));
  const capMesh = markNamedPart(makeMesh('pedestal_capstone', capGeo, matStoneTrim));
  capMesh.position.set(0, L.colTopY + L.capH * 0.5, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  // Gilded Collar Cheeks framing the blade slot (open gap for blade passage)
  const collarCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.044 * S, 0.008 * S, 2, 2.4));
  for (const [ci, sz] of [[1, 1], [2, -1]]) {
    const cheek = makeMesh(`pedestal_slot_collar_${ci}`, collarCheekGeo, matBrass);
    cheek.position.set(0, L.pedestalTopY - 0.028 * S, sz * 0.048 * S);
    animGroup.add(cheek);
  }
  collarCheekGeo.dispose();

  // 4 Corner Stone Pilasters + Brass Straps & 1.5x Domed Rivets
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.colH + 0.02 * S, 0.088 * S, 0.016 * S, 2, 2.4, 0.90));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.046 * S, 0.098 * S, 0.010 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.colW * 0.44);
      const pz = sz * (L.colD * 0.44);
      const pilaster = makeMesh(`pedestal_pilaster_${tag}`, pilasterGeo, matStoneTrim);
      pilaster.position.set(px, L.tier2TopY + L.colH * 0.5, pz);
      animGroup.add(pilaster);

      const brBot = makeMesh(`pedestal_bracket_bot_${tag}`, bracketGeo, matBrass);
      brBot.position.set(px, L.tier2TopY + 0.036 * S, pz);
      animGroup.add(brBot);

      const brTop = makeMesh(`pedestal_bracket_top_${tag}`, bracketGeo, matBrass);
      brTop.position.set(px, L.colTopY - 0.036 * S, pz);
      animGroup.add(brTop);

      const rivet = makeMesh(`pedestal_rivet_${tag}`, rivetGeo, matIron);
      rivet.position.set(px + sx * 0.022 * S, L.colTopY - 0.036 * S, pz + sz * 0.046 * S);
      animGroup.add(rivet);
    }
  }
  pilasterGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // --- Front Arcane Core Seal (`core_pivot`) & Back Heraldic Shield ---
  const frontBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.115 * S, 0], [0.122 * S, 0.012 * S], [0.112 * S, 0.026 * S],
    [0.088 * S, 0.026 * S], [0.082 * S, 0.010 * S], [0, 0.010 * S]
  ], 16));
  const frontBezel = markNamedPart(makeMesh('pedestal_front_bezel', frontBezelGeo, matBrass));
  frontBezel.rotation.x = Math.PI * 0.5;
  frontBezel.position.set(0, L.tier2TopY + L.colH * 0.52, L.colD * 0.47);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tier2TopY + L.colH * 0.52, L.colD * 0.495], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] },
    idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0.0, bobHz: 0 }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const coreGem = markNamedPart(makeMesh('pedestal_core_crystal', coreGemGeo, matRune, false));
  coreGem.scale.set(0.85, 1.18, 0.58);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // Front circular rune decal on bezel face
  const matFrontRuneDecal = makeCanvasDecal('mat_front_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#252B36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const rr = i % 2 === 0 ? w * 0.34 : w * 0.16;
      const px = cx + Math.cos(ang) * rr;
      const py = cy + Math.sin(ang) * rr;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.18,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
  });
  mountSurfaceDecal('pedestal_front_rune_seal', colMesh, matFrontRuneDecal, [0.16 * S, 0.16 * S], {
    face: '+z', shape: 'circle', offsetUV: [0, 0.01 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Back-3/4 Carved Heraldic Crest Shield (-Z)
  const backShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.11 * S, 0.11 * S], [0.11 * S, 0.11 * S], [0.095 * S, -0.04 * S], [0, -0.13 * S], [-0.095 * S, -0.04 * S]
  ], 0.026 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }));
  const backShield = markNamedPart(makeMesh('pedestal_back_crest_shield', backShieldGeo, matBrass));
  backShield.position.set(0, L.tier2TopY + L.colH * 0.52, -(L.colD * 0.46 + 0.012 * S));
  animGroup.add(backShield);
  backShieldGeo.dispose();

  const matBackCrestDecal = makeCanvasDecal('mat_back_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2B313C', primaryColor: pal.brass, accentColor: runeHex
    });
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('pedestal_back_crest_motif', backShield, matBackCrestDecal, [0.15 * S, 0.16 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Top-Down Arcane Ring Decal on Capstone (+Y)
  const matTopRingDecal = makeCanvasDecal('mat_top_rune_ring_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.35, cy + Math.sin(a) * w * 0.35);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.41, cy + Math.sin(a) * w * 0.41);
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.15,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.15,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
  });
  mountSurfaceDecal('pedestal_top_rune_ring', capMesh, matTopRingDecal, [0.44 * S, 0.44 * S], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // --- Interactive Sliding Sword Assembly (`sword_draw_pivot` -> `sword_draw_offset`) ---
  const swordDrawPivot = markNamedPart(mountPivotAtLocal('sword_draw_pivot', animGroup, [0, L.pedestalTopY, 0], {
    role: 'sword_draw_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, L.maxDrawMeters] },
    slideAxis: [0, 1, 0],
    defaultOpenRatio: drawAmount
  }));
  const swordDrawOffset = makeOffsetGroup(swordDrawPivot, 'sword_draw_offset', {
    rot: [0, 0, 0],
    pos: [0, L.drawOffsetY, 0]
  });

  // Hero Blade pointing straight down (-Y) into the altar stone cleft
  const bladeRes = buildHeroBlade(
    { blade: matBlade, core: matIron, emissive: matRune },
    { scale: S, length: L.bladeLen, widthBase: 0.088 * S, widthShoulder: 0.068 * S, thickX: 0.022 * S, hasFuller: true, hasRunes: true, name: 'relic_sword_blade' }
  );
  bladeRes.group.position.set(0, L.guardBaseY, 0);
  bladeRes.group.rotation.z = Math.PI;
  swordDrawOffset.add(bladeRes.group);

  // Sculpted Winged Crossguard
  const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.22 * S, 0.028 * S], [-0.14 * S, 0.052 * S], [0, 0.034 * S],
    [0.14 * S, 0.052 * S], [0.22 * S, 0.028 * S], [0.16 * S, -0.026 * S],
    [0.05 * S, -0.042 * S], [-0.05 * S, -0.042 * S], [-0.16 * S, -0.026 * S]
  ], 0.056 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const guardMesh = markNamedPart(makeMesh('relic_sword_crossguard', guardGeo, matBrass));
  guardMesh.position.set(0, L.guardBaseY + 0.018 * S, 0);
  swordDrawOffset.add(guardMesh);
  guardGeo.dispose();

  // Crossguard Quillon Finials & Center Gem
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S], [0.022 * S, -0.020 * S], [0.028 * S, 0], [0.018 * S, 0.022 * S], [0, 0.032 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`relic_sword_quillon_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    fin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    fin.position.set(sx * 0.22 * S, L.guardBaseY + 0.028 * S, 0);
    swordDrawOffset.add(fin);
  }
  finialGeo.dispose();

  const guardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  for (const sz of [-1, 1]) {
    const gGem = makeMesh(`relic_sword_guard_gem_${sz > 0 ? 'f' : 'b'}`, guardGemGeo, matRune, false);
    gGem.scale.set(0.85, 1.15, 0.65);
    gGem.position.set(0, L.guardBaseY + 0.014 * S, sz * 0.032 * S);
    swordDrawOffset.add(gGem);
  }
  guardGemGeo.dispose();

  // Sculpted Leather-Wrapped Weapon Grip & Faceted Pommel Crown
  const gripRes = buildSculptedWeaponGrip(
    { grip: matLeather, metal: matBrass, gem: matRune },
    { scale: S, length: L.gripLen, radius: 0.024 * S, wrapStyle: 'leather_spiral', name: 'relic_sword_grip' }
  );
  gripRes.group.position.set(0, L.guardBaseY + 0.044 * S, 0);
  swordDrawOffset.add(gripRes.group);

  const pommelCrownY = L.guardBaseY + 0.044 * S + gripRes.topY;
  const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const pommelMesh = markNamedPart(makeMesh('relic_sword_pommel', pommelGeo, matBrass));
  pommelMesh.scale.set(1.0, 1.25, 0.85);
  pommelMesh.position.set(0, pommelCrownY + 0.032 * S, 0);
  swordDrawOffset.add(pommelMesh);
  pommelGeo.dispose();

  // --- Optional Structure Knob: Twin Guardian Braziers & Rear Rune Bollards ---
  if (L.hasGuardianBraziers) {
    const brazierStandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.088 * S, 0.024 * S], [0.052 * S, 0.052 * S],
      [0.042 * S, 0.19 * S], [0.068 * S, 0.24 * S], [L.rBrazier, 0.30 * S],
      [L.rBrazier * 0.94, 0.33 * S], [L.rBrazier * 0.78, 0.33 * S],
      [L.rBrazier * 0.72, 0.27 * S], [0, 0.27 * S]
    ], 12));
    const emberGeo = makeSmoothBlob(L.rBrazier * 0.68, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0, seed: 19
    });
    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.26 * S, 0.11 * S, 0.016 * S, 2, 2.3, 0.86));
    const bollardCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bGroup = makeGroup(`guardian_brazier_${tag}`);
      bGroup.position.set(sx * 0.50 * S, L.tier1H - 0.008 * S, 0.34 * S);
      animGroup.add(bGroup);

      const stand = markNamedPart(makeMesh(`brazier_bowl_${tag}`, brazierStandGeo, matIron));
      bGroup.add(stand);

      const ember = makeMesh(`brazier_embers_${tag}`, emberGeo, matEmber, false);
      ember.position.set(0, 0.315 * S, 0);
      bGroup.add(ember);

      // Rear-corner stone rune bollards with iron chain swags to front braziers
      const bollard = markNamedPart(makeMesh(`rear_bollard_${tag}`, bollardGeo, matStoneTrim));
      bollard.position.set(sx * 0.48 * S, L.tier1H + 0.12 * S, -0.36 * S);
      animGroup.add(bollard);

      const bGem = makeMesh(`rear_bollard_gem_${tag}`, bollardCapGeo, matRune, false);
      bGem.position.set(sx * 0.48 * S, L.tier1H + 0.27 * S, -0.36 * S);
      animGroup.add(bGem);

      const chainGeo = makeTaperedTube([
        [sx * 0.50 * S, L.tier1H + 0.22 * S, 0.30 * S],
        [sx * 0.53 * S, L.tier1H + 0.14 * S, -0.02 * S],
        [sx * 0.48 * S, L.tier1H + 0.20 * S, -0.34 * S]
      ], 0.012 * S, 10, 6);
      const chainMesh = makeMesh(`brazier_chain_${tag}`, chainGeo, matIron);
      animGroup.add(chainMesh);
      chainGeo.dispose();
    }
    brazierStandGeo.dispose();
    emberGeo.dispose();
    bollardGeo.dispose();
    bollardCapGeo.dispose();
  }

  // --- Asymmetric Organic Moss Tufts & Corner Stone Rubble (Hero Asymmetry) ---
  const mossClumpA = makeGroundFoliageClump('pedestal_moss_tuft_front', matMoss, {
    blades: 7, width: 0.13 * S, height: 0.085 * S, tiltDeg: 24
  });
  mossClumpA.position.set(-0.36 * S, L.tier1H - 0.008 * S, 0.44 * S);
  mossClumpA.rotation.y = 0.42 + (rand() - 0.5) * 0.12;
  animGroup.add(mossClumpA);

  const mossClumpB = makeGroundFoliageClump('pedestal_moss_tuft_rear', matMoss, {
    blades: 6, width: 0.11 * S, height: 0.075 * S, tiltDeg: 22
  });
  mossClumpB.position.set(0.32 * S, L.tier2TopY - 0.008 * S, -0.34 * S);
  mossClumpB.rotation.y = -0.85 + (rand() - 0.5) * 0.12;
  animGroup.add(mossClumpB);

  const rubbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.068 * S, {
    wSeg: 7, hSeg: 5, amp: 0.22, freq: 2.6, scaleX: 1.25, scaleY: 0.65, scaleZ: 0.95, seed: 31
  })));
  const rubbleA = makeMesh('pedestal_rubble_stone_l', rubbleGeo, matStone);
  rubbleA.position.set(-0.46 * S, L.tier1H + 0.022 * S, -0.22 * S);
  rubbleA.rotation.set(0.04, 0.62, -0.05);
  animGroup.add(rubbleA);
  rubbleGeo.dispose();

  // --- Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.pedestalTopY, 0], [0, 0, 0], {
    accepts: ['weapon_melee', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.30 * S, L.tier2TopY, 0.36 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0.30 * S, L.tier2TopY, 0.36 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', swordDrawOffset, [0, pommelCrownY + 0.10 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([tier1Mesh, tier2Mesh, colMesh, capMesh], {
    name: 'col_pedestal_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(swordDrawOffset, {
    name: 'col_relic_sword',
    type: 'box',
    parentNode: swordDrawOffset,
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