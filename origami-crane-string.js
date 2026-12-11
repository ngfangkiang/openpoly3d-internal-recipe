// Asset: origami_crane_string | Pack: holiday | OpenPoly3D V1.0 Recipe
// Sculpted ceremonial senbazuru origami crane string with folded paper cranes,
// hinoki cedar hanging bar, braided silk cords, brass ferrules, and optional wish plaque.

export const meta = {
  id: 'origami_crane_string',
  name: 'Origami Crane String',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hanging_decor', 'festive_luminaire', 'customizable_colorway'],
  sceneTags: ['holiday', 'origami', 'crane', 'festival', 'lantern', 'paper', 'decor', 'japanese'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top brass suspension ring anchor for ceiling hooks, shrine beams, or hanging fixtures',
    interior_socket: 'Center of the crane cascade for ambient petal, sparkle, or blessing status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sakura_festival',
      options: ['sakura_festival', 'shrine_vermilion', 'indigo_moon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    strandCount: {
      type: 'select',
      group: 'structure',
      default: '3',
      options: ['1', '3']
    },
    cranesPerStrand: {
      type: 'number',
      group: 'proportion',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasWishPlaque: {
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
      label: 'Sakura Festival Senbazuru',
      values: { colorway: 'sakura_festival', accentColor: '', strandCount: '3', cranesPerStrand: 5, hasWishPlaque: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Prayer Strand',
      values: { colorway: 'shrine_vermilion', accentColor: '', strandCount: '1', cranesPerStrand: 3, hasWishPlaque: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Shrine Cascade',
      values: { colorway: 'shrine_vermilion', accentColor: '', strandCount: '3', cranesPerStrand: 7, hasWishPlaque: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern Moonlit Strands',
      values: { colorway: 'indigo_moon', accentColor: '#FF9E2C', strandCount: '3', cranesPerStrand: 5, hasWishPlaque: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Indigo Solo Strand',
      values: { colorway: 'indigo_moon', accentColor: '#00E5FF', strandCount: '1', cranesPerStrand: 6, hasWishPlaque: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'paper_festival_lantern',
    'wooden_ema_wish_rack',
    'festive_bamboo_windchime',
    'ceremonial_torii_banner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeGroup, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sakura_festival', 'shrine_vermilion', 'indigo_moon'], 'sakura_festival');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const strandCount = pick(String(options.strandCount ?? '3'), ['1', '3'], '3');
  const numStrands = strandCount === '3' ? 3 : 1;
  const cranesPerStrand = clampInt(options.cranesPerStrand, 3, 7, 5);
  const hasWishPlaque = options.hasWishPlaque !== undefined ? Boolean(options.hasWishPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, strandCount, cranesPerStrand, hasWishPlaque, nightMode, scale: scaleVal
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
    sakura_festival: {
      paperA: '#F28CA3',
      paperB: '#FFF4E6',
      paperC: '#E85A71',
      paperD: '#F5C469',
      wood: '#9C6B3F',
      cord: '#C93B4B',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    shrine_vermilion: {
      paperA: '#D93B3B',
      paperB: '#FFF6E5',
      paperC: '#E88B2E',
      paperD: '#E8B84B',
      wood: '#6E3B26',
      cord: '#B82936',
      brass: '#E2B44F',
      glow: '#FFAE3B'
    },
    indigo_moon: {
      paperA: '#2F5FA8',
      paperB: '#E6F0FA',
      paperC: '#4998B8',
      paperD: '#D9A74A',
      wood: '#5C4332',
      cord: '#334E7A',
      brass: '#D8B36A',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sakura_festival;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const tasselH = 0.145 * S;
  const ferruleH = 0.036 * S;
  const cranePitch = 0.128 * S;
  const strandPadBot = 0.065 * S;
  const strandPadTop = 0.085 * S;
  const strandH = cranesPerStrand * cranePitch + strandPadBot + strandPadTop;
  const barY = tasselH + ferruleH + strandH;
  const strandSpacing = 0.24 * S;
  const barW = numStrands > 1 ? strandSpacing * 2 + 0.19 * S : 0.09 * S;
  const barThick = 0.038 * S;
  const archH = numStrands > 1 ? 0.23 * S : (hasWishPlaque ? 0.20 * S : 0.11 * S);
  const cordPeakY = barY + archH;
  const rTopRing = 0.036 * S;
  const ringCenterY = cordPeakY + rTopRing * 0.92;
  const rCord = 0.0055 * S;
  const rBead = 0.0115 * S;
  const rGlowBead = 0.0135 * S;
  const plaqueW = numStrands > 1 ? 0.165 * S : 0.125 * S;
  const plaqueH = numStrands > 1 ? 0.105 * S : 0.092 * S;
  const plaqueD = 0.016 * S;

  const L = strictLayout({
    S, numStrands, cranesPerStrand, tasselH, ferruleH, cranePitch,
    strandPadBot, strandPadTop, strandH, barY, strandSpacing, barW, barThick,
    archH, cordPeakY, rTopRing, ringCenterY, rCord, rBead, rGlowBead,
    plaqueW, plaqueH, plaqueD
  });

  const matPaperA = makeMat('mat_crane_paper_a', 'primary_surface', {
    color: pal.paperA, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matPaperB = makeMat('mat_crane_paper_b', 'secondary_trim', {
    color: pal.paperB, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.20
  });
  const matPaperC = makeMat('mat_crane_paper_c', 'cloth_accent', {
    color: pal.paperC, roughness: 0.82, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.22
  });
  const matPaperD = makeMat('mat_crane_paper_d', 'secondary_trim', {
    color: pal.paperD, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.18
  });
  const matWood = makeMat('mat_crane_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.35
  });
  const matCord = makeMat('mat_crane_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'cloth', normalScale: 0.30
  });
  const matBrass = makeMat('mat_crane_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_crane_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const paperMats = [matPaperA, matPaperB, matPaperC, matPaperD];

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sakura_festival;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crane_paper_a) matByName.mat_crane_paper_a.color.set(p.paperA);
    if (matByName.mat_crane_paper_b) matByName.mat_crane_paper_b.color.set(p.paperB);
    if (matByName.mat_crane_paper_c) matByName.mat_crane_paper_c.color.set(p.paperC);
    if (matByName.mat_crane_paper_d) matByName.mat_crane_paper_d.color.set(p.paperD);
    if (matByName.mat_crane_wood) matByName.mat_crane_wood.color.set(p.wood);
    if (matByName.mat_crane_cord) matByName.mat_crane_cord.color.set(p.cord);
    if (matByName.mat_crane_brass) matByName.mat_crane_brass.color.set(p.brass);
    if (matByName.mat_crane_glow) {
      matByName.mat_crane_glow.color.set(gHex);
      setDayEmissive(matByName.mat_crane_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_crane_glow, gHex, 1.45);
    }
  });

  const swayPivot = markNamedPart(mountPivotAtLocal('strand_sway_pivot', animGroup, [0, L.ringCenterY, 0], {
    role: 'hanging_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 12], z: [-16, 16] },
    idleMotion: { swayAmpDeg: 4.0, swayHz: 0.45 }
  }));

  const localY = (worldY) => worldY - L.ringCenterY;

  const topRingGeo = new THREE.TorusGeometry(L.rTopRing, 0.0068 * S, lodSeg(8, 6), lodSeg(18, 12));
  const topRing = markNamedPart(makeMesh('suspension_ring', topRingGeo, matBrass));
  topRing.position.set(0, 0, 0);
  swayPivot.add(topRing);
  topRingGeo.dispose();

  const knotCollarGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.014 * S, -0.016 * S],
    [0.018 * S, 0],
    [0.013 * S, 0.016 * S],
    [0, 0.018 * S]
  ], lodSeg(12, 8));
  const knotCollar = markNamedPart(makeMesh('top_knot_collar', knotCollarGeo, matBrass));
  knotCollar.position.set(0, localY(L.cordPeakY), 0);
  swayPivot.add(knotCollar);
  knotCollarGeo.dispose();

  const bowLoopGeo = new THREE.TorusGeometry(0.018 * S, 0.0052 * S, lodSeg(7, 6), lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    const bowLoop = makeMesh(`agemaki_bow_${sx > 0 ? 'l' : 'r'}`, bowLoopGeo, matCord);
    bowLoop.position.set(sx * 0.019 * S, localY(L.cordPeakY - 0.004 * S), 0);
    bowLoop.rotation.set(0, 0, sx * 0.35);
    swayPivot.add(bowLoop);
  }
  bowLoopGeo.dispose();

  if (L.numStrands > 1) {
    const barGeo = makeRoundedBox(L.barW, L.barThick, L.barThick, 0.009 * S, 2, roleProfile.smoothness);
    const barMesh = markNamedPart(makeMesh('hanging_crossbar', barGeo, matWood));
    barMesh.position.set(0, localY(L.barY), 0);
    swayPivot.add(barMesh);
    barGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [L.barThick * 0.56, 0],
      [L.barThick * 0.58, 0.018 * S],
      [L.barThick * 0.44, 0.032 * S],
      [L.barThick * 0.24, 0.042 * S],
      [0, 0.046 * S]
    ], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`crossbar_endcap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
      cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      cap.position.set(sx * (L.barW * 0.5 - 0.006 * S), localY(L.barY), 0);
      swayPivot.add(cap);

      const eyeX = sx * (L.barW * 0.36);
      const eyeRing = makeMesh(`crossbar_eyering_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.012 * S, 0.0038 * S, 6, 12), matBrass);
      eyeRing.position.set(eyeX, localY(L.barY + L.barThick * 0.52), 0);
      swayPivot.add(eyeRing);

      const suspGeo = makeTaperedTube(
        [
          [eyeX, localY(L.barY + L.barThick * 0.46), 0],
          [eyeX * 0.52, localY(L.barY + L.archH * 0.54), 0],
          [0, localY(L.cordPeakY + 0.008 * S), 0]
        ],
        [L.rCord * 1.15, L.rCord * 1.15, L.rCord * 1.15],
        lodSeg(12, 8), lodSeg(8, 6), { capEnds: true }
      );
      const suspMesh = makeMesh(`suspension_cord_${sx > 0 ? 'l' : 'r'}`, suspGeo, matCord);
      swayPivot.add(suspMesh);
      suspGeo.dispose();
    }
    capGeo.dispose();
  } else {
    const headerBeadGeo = makeLatheProfile([
      [0, -0.022 * S],
      [0.024 * S, -0.016 * S],
      [0.028 * S, 0],
      [0.024 * S, 0.016 * S],
      [0, 0.022 * S]
    ], lodSeg(14, 10));
    const headerBead = markNamedPart(makeMesh('solo_header_bead', headerBeadGeo, matWood));
    headerBead.position.set(0, localY(L.barY), 0);
    swayPivot.add(headerBead);
    headerBeadGeo.dispose();

    const topStemGeo = makeTaperedTube(
      [[0, localY(L.barY), 0], [0, localY(L.cordPeakY + 0.008 * S), 0]],
      L.rCord * 1.15, lodSeg(8, 6), lodSeg(8, 6), { capEnds: true }
    );
    const topStem = makeMesh('solo_top_cord', topStemGeo, matCord);
    swayPivot.add(topStem);
    topStemGeo.dispose();
  }

  if (hasWishPlaque) {
    const plaqueY = L.barY + L.archH * 0.46;
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-L.plaqueW * 0.5, -L.plaqueH * 0.48],
      [L.plaqueW * 0.5, -L.plaqueH * 0.48],
      [L.plaqueW * 0.5, L.plaqueH * 0.24],
      [0, L.plaqueH * 0.52],
      [-L.plaqueW * 0.5, L.plaqueH * 0.24]
    ], L.plaqueD, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
    const plaqueMesh = markNamedPart(makeMesh('ema_wish_plaque', plaqueGeo, matWood));
    plaqueMesh.position.set(0, localY(plaqueY), 0);
    swayPivot.add(plaqueMesh);
    plaqueGeo.dispose();

    if (L.numStrands > 1) {
      const tieGeo = makeTaperedTube(
        [[0, localY(L.barY), 0], [0, localY(L.cordPeakY), 0]],
        L.rCord * 0.9, lodSeg(8, 6), lodSeg(6, 6), { capEnds: true }
      );
      const tieMesh = makeMesh('wish_plaque_cord', tieGeo, matCord);
      swayPivot.add(tieMesh);
      tieGeo.dispose();
    }

    const matPlaqueDecal = makeCanvasDecal('mat_wish_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF5DF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.40, 26, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF5DF';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 - 16, h * 0.44);
      ctx2d.lineTo(w * 0.5, h * 0.27);
      ctx2d.lineTo(w * 0.5 + 16, h * 0.44);
      ctx2d.lineTo(w * 0.5, h * 0.49);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#5A2D1F';
      ctx2d.font = 'bold 26px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PEACE & WISHES', w * 0.5, h * 0.77, w - 40);
    }, { width: 256, height: 192, roughness: 0.62, metalness: 0.04 });

    for (const faceDir of ['+z', '-z']) {
      mountSurfaceDecal(`wish_plaque_art_${faceDir === '+z' ? 'front' : 'back'}`, plaqueMesh, matPlaqueDecal, [L.plaqueW * 0.76, L.plaqueH * 0.64], {
        face: faceDir,
        offsetUV: [0, -0.008 * S],
        surfaceOffset: 0.0045 * S,
        parent: swayPivot
      });
    }
  }

  const craneBodyGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -0.052 * S],
    [0.032 * S, -0.010 * S],
    [0.032 * S, 0.010 * S],
    [0, 0.052 * S]
  ], 4, [1.05, 1.0, 0.72])));

  const wingGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.008 * S, -0.022 * S],
    [0.094 * S, -0.010 * S],
    [0.052 * S, 0.032 * S],
    [-0.008 * S, 0.024 * S]
  ], 0.006 * S, 0.0014 * S, { axis: 'z', bevelSegments: 1, creaseDeg: 18 }));

  const wingGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.008 * S, -0.022 * S],
    [-0.094 * S, -0.010 * S],
    [-0.052 * S, 0.032 * S],
    [0.008 * S, 0.024 * S]
  ], 0.006 * S, 0.0014 * S, { axis: 'z', bevelSegments: 1, creaseDeg: 18 }));

  const neckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.008 * S, 0],
    [0.008 * S, 0],
    [0.005 * S, 0.068 * S],
    [-0.005 * S, 0.068 * S]
  ], 0.011 * S, 0.0016 * S, { axis: 'z', bevelSegments: 1, creaseDeg: 18 }));

  const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.006 * S, 0.006 * S],
    [0.006 * S, 0.006 * S],
    [0, -0.024 * S]
  ], 0.009 * S, 0.0014 * S, { axis: 'z', bevelSegments: 1, creaseDeg: 18 }));

  const tailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.009 * S, 0],
    [0.009 * S, 0],
    [0, 0.082 * S]
  ], 0.010 * S, 0.0016 * S, { axis: 'z', bevelSegments: 1, creaseDeg: 18 }));

  const beadGeo = new THREE.SphereGeometry(L.rBead, lodSeg(10, 8), lodSeg(8, 6));
  const glowBeadGeo = new THREE.SphereGeometry(L.rGlowBead, lodSeg(10, 8), lodSeg(8, 6));
  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [0.019 * S, 0.002 * S],
    [0.022 * S, L.ferruleH * 0.45],
    [0.014 * S, L.ferruleH * 0.85],
    [0, L.ferruleH]
  ], lodSeg(12, 8));
  const tasselGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0.004 * S],
    [0.024 * S, L.tasselH * 0.45],
    [0.016 * S, L.tasselH * 0.86],
    [0.013 * S, L.tasselH],
    [0, L.tasselH]
  ], lodSeg(14, 10));
  const collarRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);

  const strandConfigs = L.numStrands === 3
    ? [
        { tag: 'l', x: L.strandSpacing, count: Math.max(3, L.cranesPerStrand - 1), yShift: 0.075 * S },
        { tag: 'c', x: 0, count: L.cranesPerStrand, yShift: 0 },
        { tag: 'r', x: -L.strandSpacing, count: Math.max(3, L.cranesPerStrand - 1), yShift: 0.075 * S }
      ]
    : [{ tag: 'c', x: 0, count: L.cranesPerStrand, yShift: 0 }];

  for (const [sIdx, sc] of strandConfigs.entries()) {
    const botTasselY = sc.yShift;
    const ferruleY = botTasselY + L.tasselH - 0.008 * S;
    const cordTopY = L.barY;

    const cordGeo = makeTaperedTube(
      [[sc.x, localY(ferruleY + L.ferruleH * 0.5), 0], [sc.x, localY(cordTopY), 0]],
      L.rCord, lodSeg(10, 6), lodSeg(8, 6), { capEnds: true }
    );
    const cordMesh = makeMesh(`strand_cord_${sc.tag}`, cordGeo, matCord);
    swayPivot.add(cordMesh);
    cordGeo.dispose();

    if (L.numStrands > 1) {
      const mountCollar = makeMesh(`bar_mount_collar_${sc.tag}`, collarRingGeo, matBrass);
      mountCollar.rotation.y = Math.PI * 0.5;
      mountCollar.position.set(sc.x, localY(L.barY), 0);
      swayPivot.add(mountCollar);
    }

    const tassel = markNamedPart(makeMesh(`silk_tassel_${sc.tag}`, tasselGeo, matCord));
    tassel.position.set(sc.x, localY(botTasselY), 0);
    swayPivot.add(tassel);

    const ferrule = markNamedPart(makeMesh(`tassel_ferrule_${sc.tag}`, ferruleGeo, matBrass));
    ferrule.position.set(sc.x, localY(ferruleY), 0);
    swayPivot.add(ferrule);

    const usableTopY = L.barY - L.strandPadTop;
    const usableBotY = ferruleY + L.ferruleH + L.strandPadBot;
    const stepY = sc.count > 1 ? (usableTopY - usableBotY) / (sc.count - 1) : 0;

    for (let ci = 0; ci < sc.count; ci++) {
      const cy = sc.count > 1 ? usableBotY + ci * stepY : (usableBotY + usableTopY) * 0.5;
      const matPaper = paperMats[(ci + sIdx) % paperMats.length];
      const craneGrp = makeGroup(`crane_${sc.tag}_${ci + 1}`);
      craneGrp.position.set(sc.x, localY(cy), 0);
      craneGrp.rotation.set(
        (rand() - 0.5) * 0.06,
        ci * 0.68 + sIdx * 1.15,
        (rand() - 0.5) * 0.07
      );
      swayPivot.add(craneGrp);

      const body = makeMesh(`crane_body_${sc.tag}_${ci + 1}`, craneBodyGeo, matPaper);
      body.rotation.x = Math.PI * 0.5;
      craneGrp.add(body);

      const wingTilt = 0.42 + (rand() - 0.5) * 0.14;
      const wingL = makeMesh(`crane_wing_l_${sc.tag}_${ci + 1}`, wingGeoL, matPaper);
      wingL.position.set(0.012 * S, 0.005 * S, 0);
      wingL.rotation.set(Math.PI * 0.5, 0, wingTilt);
      craneGrp.add(wingL);

      const wingR = makeMesh(`crane_wing_r_${sc.tag}_${ci + 1}`, wingGeoR, matPaper);
      wingR.position.set(-0.012 * S, 0.005 * S, 0);
      wingR.rotation.set(Math.PI * 0.5, 0, -wingTilt);
      craneGrp.add(wingR);

      const neck = makeMesh(`crane_neck_${sc.tag}_${ci + 1}`, neckGeo, matPaper);
      neck.position.set(0, 0.004 * S, 0.032 * S);
      neck.rotation.x = 0.34;
      craneGrp.add(neck);

      const beak = makeMesh(`crane_beak_${sc.tag}_${ci + 1}`, beakGeo, matPaper);
      beak.position.set(0, 0.064 * S, 0.056 * S);
      beak.rotation.x = 1.05;
      craneGrp.add(beak);

      const tail = makeMesh(`crane_tail_${sc.tag}_${ci + 1}`, tailGeo, matPaper);
      tail.position.set(0, 0.004 * S, -0.032 * S);
      tail.rotation.x = -0.48;
      craneGrp.add(tail);

      const isGlowBead = (ci + sIdx) % 2 === 0;
      const spacer = makeMesh(
        `spacer_bead_${sc.tag}_${ci + 1}`,
        isGlowBead ? glowBeadGeo : beadGeo,
        isGlowBead ? matGlow : matBrass,
        !isGlowBead
      );
      spacer.position.set(sc.x, localY(cy - 0.038 * S), 0);
      swayPivot.add(spacer);
    }

    const topBead = makeMesh(`strand_top_bead_${sc.tag}`, beadGeo, matWood);
    topBead.position.set(sc.x, localY(L.barY - 0.034 * S), 0);
    swayPivot.add(topBead);
  }

  craneBodyGeo.dispose();
  wingGeoL.dispose();
  wingGeoR.dispose();
  neckGeo.dispose();
  beakGeo.dispose();
  tailGeo.dispose();
  beadGeo.dispose();
  glowBeadGeo.dispose();
  ferruleGeo.dispose();
  tasselGeo.dispose();
  collarRingGeo.dispose();

  addSocket('top_stack', swayPivot, [0, L.rTopRing, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status'],
    provides: 'prop_small'
  });
  addSocket('interior_socket', swayPivot, [0, localY(L.tasselH + L.ferruleH + L.strandH * 0.5), 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_origami_crane_string',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}