// Asset: ivory_chess_queen | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Staunton Royal Ivory Chess Queen with fluted hyperboloid stem, sculpted coronet tines, pearl finials, and gilded filigree.
export const meta = {
  id: 'ivory_chess_queen',
  name: 'Ivory Chess Queen',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_piece', 'customizable_colorway'],
  sceneTags: ['chess', 'queen', 'ivory', 'boardgame', 'tabletop', 'royal', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for picking up or placing the chess queen on a board square'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_ivory',
      options: ['royal_ivory', 'antique_bone', 'obsidian_gilt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.60,
      step: 0.04
    },
    crownPoints: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 2
    },
    hasRoyalFiligree: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Ivory Queen',
      values: { colorway: 'royal_ivory', accentColor: '', bodyHeight: 0.48, crownPoints: 8, hasRoyalFiligree: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Travel Bone Queen',
      values: { colorway: 'antique_bone', accentColor: '', bodyHeight: 0.36, crownPoints: 6, hasRoyalFiligree: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sovereign Queen',
      values: { colorway: 'royal_ivory', accentColor: '#FF3B6B', bodyHeight: 0.60, crownPoints: 10, hasRoyalFiligree: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Obsidian Arcane Queen',
      values: { colorway: 'obsidian_gilt', accentColor: '#00E5FF', bodyHeight: 0.52, crownPoints: 8, hasRoyalFiligree: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ten-Point Relic Queen',
      values: { colorway: 'antique_bone', accentColor: '#FF9E2C', bodyHeight: 0.44, crownPoints: 10, hasRoyalFiligree: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ivory_chess_king',
    'obsidian_chess_knight',
    'mahogany_chess_board',
    'brass_chess_clock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_ivory', 'antique_bone', 'obsidian_gilt'], 'royal_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.36, 0.60, 0.48);
  const rawPoints = clampInt(options.crownPoints, 6, 10, 8);
  const crownPoints = rawPoints % 2 === 0 ? rawPoints : Math.min(10, rawPoints + 1);
  const hasRoyalFiligree = options.hasRoyalFiligree !== undefined ? Boolean(options.hasRoyalFiligree) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, crownPoints, hasRoyalFiligree, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    royal_ivory: {
      ivory: '#F6EFE0',
      wood: '#6E4726',
      felt: '#2E6F40',
      brass: '#D4A24C',
      pearl: '#FFF8EB',
      gem: '#C93B4B'
    },
    antique_bone: {
      ivory: '#E6D6B8',
      wood: '#5A3A22',
      felt: '#7D2838',
      brass: '#C49245',
      pearl: '#F2E5C9',
      gem: '#FF9E2C'
    },
    obsidian_gilt: {
      ivory: '#363C47',
      wood: '#2A221D',
      felt: '#2F6FD6',
      brass: '#E6B84C',
      pearl: '#D8E2EE',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_ivory;
  const gemHex = resolveHex(accentColor, pal.gem);

  const H = bodyHeight * S;
  const rBase = H * 0.265;
  const feltH = 0.014 * S;
  const plinthTopY = feltH + 0.028 * S;
  const pedestalTopY = H * 0.22;
  const waistY = H * 0.56;
  const collarY = H * 0.69;
  const crownRimY = H * 0.85;
  const finialBaseY = H * 0.835;
  const rWaist = rBase * 0.36;
  const rCollar = rBase * 0.58;
  const rCrown = rBase * 0.55;
  const rPearl = 0.0115 * S;
  const rOrb = 0.023 * S;

  const L = strictLayout({
    S, H, rBase, feltH, plinthTopY, pedestalTopY, waistY, collarY,
    crownRimY, finialBaseY, rWaist, rCollar, rCrown, rPearl, rOrb,
    crownPoints, hasRoyalFiligree
  });

  const matFelt = makeMat('mat_queen_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_queen_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matIvory = makeMat('mat_queen_ivory', 'primary_surface', {
    color: pal.ivory, roughness: 0.38, metalness: 0.04,
    clearcoat: 0.28, clearcoatRoughness: 0.26,
    aoMode: 'warm', microKind: 'horn_bone'
  });
  const matBrass = makeMat('mat_queen_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matPearl = makeMat('mat_queen_pearl', 'secondary_trim', {
    color: pal.pearl, roughness: 0.16, metalness: 0.18,
    clearcoat: 0.45, clearcoatRoughness: 0.14
  });
  const matGem = makeMat('mat_queen_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_ivory;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_queen_felt) matByName.mat_queen_felt.color.set(p.felt);
    if (matByName.mat_queen_wood) matByName.mat_queen_wood.color.set(p.wood);
    if (matByName.mat_queen_ivory) matByName.mat_queen_ivory.color.set(p.ivory);
    if (matByName.mat_queen_brass) matByName.mat_queen_brass.color.set(p.brass);
    if (matByName.mat_queen_pearl) matByName.mat_queen_pearl.color.set(p.pearl);
    if (matByName.mat_queen_gem) {
      matByName.mat_queen_gem.color.set(gHex);
      setDayEmissive(matByName.mat_queen_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_queen_gem, gHex, 1.45);
    }
  });

  // 1. Weighted felt base pad
  const feltGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.95, 0],
    [L.rBase * 0.96, L.feltH * 0.65],
    [L.rBase * 0.92, L.feltH],
    [0, L.feltH]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('queen_felt_pad', feltGeo, matFelt)));
  feltGeo.dispose();

  // 2. Turned hardwood plinth collar
  const plinthGeo = makeLatheProfile([
    [0, L.feltH - 0.002 * S],
    [L.rBase * 0.99, L.feltH - 0.002 * S],
    [L.rBase * 1.01, L.feltH + 0.011 * S],
    [L.rBase * 0.95, L.plinthTopY],
    [0, L.plinthTopY]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('queen_wood_plinth', plinthGeo, matWood)));
  plinthGeo.dispose();

  // 3. Carved ivory Staunton pedestal, stem, and royal neck collar
  const evalStemR = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.pedestalTopY) / (L.collarY - L.pedestalTopY)));
    const baseStemR = L.rBase * 0.68;
    const midDip = Math.sin(t * Math.PI);
    const flareTop = Math.pow(Math.max(0, (t - 0.68) / 0.32), 1.6) * (L.rCollar * 0.56);
    return baseStemR * (1 - 0.52 * t) - L.rBase * 0.14 * midDip + flareTop;
  };

  const bodyPts = [
    [0, L.plinthTopY - 0.004 * S],
    [L.rBase * 0.96, L.plinthTopY - 0.004 * S],
    [L.rBase * 0.98, L.plinthTopY + 0.020 * S],
    [L.rBase * 0.88, L.plinthTopY + 0.044 * S],
    [L.rBase * 0.72, L.pedestalTopY - 0.018 * S],
    [L.rBase * 0.77, L.pedestalTopY],
    [L.rBase * 0.68, L.pedestalTopY + 0.016 * S]
  ];
  for (let i = 1; i <= 7; i++) {
    const y = L.pedestalTopY + 0.016 * S + (i / 7) * (L.collarY - L.pedestalTopY - 0.042 * S);
    bodyPts.push([evalStemR(y), y]);
  }
  bodyPts.push(
    [L.rCollar * 0.78, L.collarY - 0.020 * S],
    [L.rCollar * 1.00, L.collarY - 0.006 * S],
    [L.rCollar * 1.02, L.collarY + 0.005 * S],
    [L.rCollar * 0.84, L.collarY + 0.016 * S],
    [L.rWaist * 0.94, L.collarY + 0.024 * S],
    [0, L.collarY + 0.024 * S]
  );
  const bodyGeo = makeLatheProfile(bodyPts, 22);
  const bodyMesh = markNamedPart(makeMesh('queen_ivory_body', bodyGeo, matIvory));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 4. Sculpted fluted ivory ribs hugging the tapered stem
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const c = Math.cos(ang), s = Math.sin(ang);
    const ribPts = [];
    for (let k = 0; k <= 6; k++) {
      const y = L.pedestalTopY + 0.018 * S + (k / 6) * (L.collarY - L.pedestalTopY - 0.046 * S);
      const r = evalStemR(y) + 0.0025 * S;
      ribPts.push([c * r, y, s * r]);
    }
    const ribGeo = makeTaperedTube(ribPts, [0.0075 * S, 0.0052 * S, 0.0068 * S], 8, 6, { profile: 'd_trim' });
    animGroup.add(makeMesh(`queen_stem_flute_${i + 1}`, ribGeo, matIvory));
    ribGeo.dispose();
  }

  // 5. Flaring carved ivory coronet cup with concave top bowl
  const cupGeo = makeLatheProfile([
    [0, L.collarY + 0.014 * S],
    [L.rWaist * 0.92, L.collarY + 0.014 * S],
    [L.rWaist * 0.98, L.collarY + 0.030 * S],
    [L.rCrown * 0.86, (L.collarY + L.crownRimY) * 0.52],
    [L.rCrown * 1.00, L.crownRimY - 0.010 * S],
    [L.rCrown * 0.96, L.crownRimY],
    [L.rCrown * 0.72, L.crownRimY - 0.004 * S],
    [L.rCrown * 0.52, L.crownRimY - 0.022 * S],
    [0, L.crownRimY - 0.022 * S]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('queen_coronet_cup', cupGeo, matIvory)));
  cupGeo.dispose();

  // 6. Sculpted crown tines & pearl coronet finials (driven by crownPoints knob)
  const tineH = 0.044 * S;
  const tineHalfW = Math.min(0.016 * S, (2 * Math.PI * L.rCrown * 0.42) / L.crownPoints);
  const tineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-tineHalfW, 0],
    [tineHalfW, 0],
    [tineHalfW * 0.58, tineH * 0.58],
    [0, tineH],
    [-tineHalfW * 0.58, tineH * 0.58]
  ], 0.012 * S, 0.0035 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }));
  const pearlGeo = new THREE.SphereGeometry(L.rPearl, 10, 8);

  const tineTilt = 0.24;
  for (let i = 0; i < L.crownPoints; i++) {
    const ang = (i / L.crownPoints) * Math.PI * 2;
    const c = Math.cos(ang), s = Math.sin(ang);
    const rAnchor = L.rCrown * 0.88;
    const baseY = L.crownRimY - 0.011 * S;

    const tine = makeMesh(`queen_crown_tine_${i + 1}`, tineGeo, matIvory);
    tine.position.set(c * rAnchor, baseY, s * rAnchor);
    tine.rotation.set(0, -ang + Math.PI * 0.5, 0);
    tine.rotateX(tineTilt);
    animGroup.add(tine);

    const tipOut = Math.sin(tineTilt) * (tineH + L.rPearl * 0.58);
    const tipUp = Math.cos(tineTilt) * (tineH + L.rPearl * 0.58);
    const pearl = makeMesh(`queen_crown_pearl_${i + 1}`, pearlGeo, matPearl);
    pearl.position.set(c * (rAnchor + tipOut), baseY + tipUp, s * (rAnchor + tipOut));
    animGroup.add(pearl);
  }
  tineGeo.dispose();
  pearlGeo.dispose();

  // 7. Central royal finial & energy-core jewel inside core_pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.finialBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const finialPedH = H - L.finialBaseY - L.rOrb * 1.95;
  const finialPedGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rCrown * 0.42, -0.014 * S],
    [L.rCrown * 0.34, finialPedH * 0.45],
    [L.rOrb * 0.72, finialPedH * 0.85],
    [L.rOrb * 0.96, finialPedH + 0.006 * S],
    [0, finialPedH + 0.006 * S]
  ], 14);
  corePivot.add(markNamedPart(makeMesh('queen_finial_pedestal', finialPedGeo, hasRoyalFiligree ? matBrass : matIvory)));
  finialPedGeo.dispose();

  const orbCenterY = finialPedH + L.rOrb * 0.95;
  const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 1)));
  const orbMesh = markNamedPart(makeMesh('queen_finial_orb', orbGeo, matGem, false));
  orbMesh.position.set(0, orbCenterY, 0);
  corePivot.add(orbMesh);
  orbGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, orbCenterY + L.rOrb * 0.78],
    [L.rOrb * 0.48, orbCenterY + L.rOrb * 0.78],
    [L.rOrb * 0.24, orbCenterY + L.rOrb * 1.15],
    [0, orbCenterY + L.rOrb * 1.25]
  ], 10);
  corePivot.add(makeMesh('queen_finial_tip', capGeo, hasRoyalFiligree ? matBrass : matPearl));
  capGeo.dispose();

  // 8. Optional Royal Filigree Hardware & Monogram Medallion
  if (hasRoyalFiligree) {
    const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.plinthTopY + 0.006 * S],
      [L.rBase * 1.005, L.plinthTopY + 0.006 * S],
      [L.rBase * 1.020, L.plinthTopY + 0.016 * S],
      [L.rBase * 0.985, L.plinthTopY + 0.026 * S],
      [0, L.plinthTopY + 0.026 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('queen_base_brass_ring', baseRingGeo, matBrass)));
    baseRingGeo.dispose();

    const collarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.collarY - 0.007 * S],
      [L.rCollar * 1.035, L.collarY - 0.007 * S],
      [L.rCollar * 1.050, L.collarY + 0.001 * S],
      [L.rCollar * 1.020, L.collarY + 0.010 * S],
      [0, L.collarY + 0.010 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('queen_collar_brass_ring', collarRingGeo, matBrass)));
    collarRingGeo.dispose();

    const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rCrown * 0.88, L.crownRimY - 0.026 * S],
      [L.rCrown * 0.99, L.crownRimY - 0.024 * S],
      [L.rCrown * 1.01, L.crownRimY - 0.014 * S],
      [L.rCrown * 0.93, L.crownRimY - 0.011 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('queen_crown_brass_band', crownBandGeo, matBrass)));
    crownBandGeo.dispose();

    const haloGeo = new THREE.TorusGeometry(L.rOrb * 1.18, 0.0038 * S, 8, 18);
    const haloMesh = makeMesh('queen_finial_meridian', haloGeo, matBrass);
    haloMesh.position.set(0, orbCenterY, 0);
    corePivot.add(haloMesh);
    haloGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5;
      const stud = makeMesh(`queen_collar_gem_${i + 1}`, studGeo, matGem, false);
      stud.position.set(Math.cos(ang) * L.rCollar * 1.035, L.collarY + 0.001 * S, Math.sin(ang) * L.rCollar * 1.035);
      animGroup.add(stud);
    }
    studGeo.dispose();

    // Front royal medallion plaque with circular crest decal
    const rPlaque = 0.026 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rPlaque, 0],
      [rPlaque, 0.008 * S],
      [rPlaque * 0.86, 0.011 * S],
      [0, 0.011 * S]
    ], 16));
    plaqueGeo.rotateX(Math.PI * 0.5);
    const plaqueMesh = markNamedPart(makeMesh('queen_front_medallion', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.pedestalTopY - 0.010 * S, L.rBase * 0.74);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matCrestDecal = makeCanvasDecal('mat_queen_crest_decal', (ctx2d, w, h) => {
      const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
      ctx2d.fillStyle = '#2A1E14';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r - 8, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F6EFE0';
      ctx2d.font = 'bold 118px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('Q', cx, cy + 8, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });

    const decalDiameter = rPlaque * 1.62;
    mountSurfaceDecal('queen_medallion_crest', plaqueMesh, matCrestDecal, [decalDiameter, decalDiameter], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  addSocket('pickup_center', animGroup, [0, L.H * 0.46, 0], [0, 0, 0], { provides: 'pickup' });
  addAutoCollider(animGroup, {
    name: 'col_chess_queen',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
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