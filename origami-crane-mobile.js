// Asset: origami_crane_mobile | Pack: holiday | OpenPoly3D V1.0 Recipe
// Two-tier kinetic bamboo & washi paper origami crane mobile with optional glowing shoji lantern core and tanzaku wish strip.

export const meta = {
  id: 'origami_crane_mobile',
  name: 'Origami Crane Mobile',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['hangable_ceiling', 'kinetic_mobile', 'ambient_lantern', 'customizable_colorway'],
  sceneTags: ['origami', 'crane', 'mobile', 'paper', 'japanese', 'holiday', 'lantern', 'cozy', 'hanging'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top brass hanging ring for ceiling hooks or beam mounts',
    interior_socket: 'Center tier lantern core anchor for ambient status VFX or charm pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sakura_washi',
      options: ['sakura_washi', 'indigo_shibori', 'autumn_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoopRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.46,
      step: 0.02
    },
    craneCount: {
      type: 'integer',
      group: 'structure',
      default: 7,
      min: 5,
      max: 10,
      step: 1
    },
    hasCenterLantern: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sakura Washi Mobile',
      values: { colorway: 'sakura_washi', accentColor: '', hoopRadius: 0.34, craneCount: 7, hasCenterLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Indigo Mobile',
      values: { colorway: 'indigo_shibori', accentColor: '', hoopRadius: 0.24, craneCount: 5, hasCenterLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Autumn Festival Mobile',
      values: { colorway: 'autumn_gold', accentColor: '', hoopRadius: 0.46, craneCount: 10, hasCenterLantern: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Lantern Mobile',
      values: { colorway: 'indigo_shibori', accentColor: '#FF9E2C', hoopRadius: 0.36, craneCount: 8, hasCenterLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Sakura Mobile',
      values: { colorway: 'sakura_washi', accentColor: '#FF3B6B', hoopRadius: 0.42, craneCount: 6, hasCenterLantern: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'paper_lantern_garland',
    'bamboo_wind_chime',
    'wooden_daruma_doll',
    'tatami_tea_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeLoftSurface,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sakura_washi', 'indigo_shibori', 'autumn_gold'], 'sakura_washi');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopRadius = clamp(options.hoopRadius, 0.24, 0.46, 0.34);
  const craneCount = clampInt(options.craneCount, 5, 10, 7);
  const hasCenterLantern = options.hasCenterLantern !== undefined ? Boolean(options.hasCenterLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoopRadius, craneCount, hasCenterLantern, nightMode, scale: scaleVal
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
    sakura_washi: {
      bamboo: '#C99B63',
      darkWood: '#6E4726',
      paperA: '#F48CA2',
      paperB: '#FFF5E8',
      paperGold: '#E6B84C',
      brass: '#D4A24C',
      cord: '#B83B4B',
      bead: '#C93B4B',
      glow: '#FFAE42'
    },
    indigo_shibori: {
      bamboo: '#B88D58',
      darkWood: '#4B3626',
      paperA: '#355E9E',
      paperB: '#EEF4FA',
      paperGold: '#D4B26A',
      brass: '#C9A45A',
      cord: '#263F6B',
      bead: '#2F6FD6',
      glow: '#5CD6FF'
    },
    autumn_gold: {
      bamboo: '#A97442',
      darkWood: '#5A341C',
      paperA: '#D95338',
      paperB: '#F7D08A',
      paperGold: '#F2B83B',
      brass: '#DFAA46',
      cord: '#8C2D22',
      bead: '#C4452B',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sakura_washi;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rUpper = hoopRadius * S;
  const rLower = rUpper * 0.62;
  const rHoopTube = 0.011 * S;
  const rCord = 0.0028 * S;
  const rBead = 0.014 * S;
  const rosetteH = 0.042 * S;
  const topCordLen = 0.14 * S;
  const tier1RigDrop = 0.16 * S;
  const tierGap = hasCenterLantern ? 0.34 * S : 0.25 * S;
  const tier2RigDrop = 0.12 * S;
  const lanternH = 0.15 * S;
  const rLantern = 0.068 * S;
  const bellH = 0.056 * S;
  const rBell = 0.028 * S;
  const stripW = 0.048 * S;
  const stripH = 0.155 * S;
  const stripD = 0.005 * S;
  const tasselH = 0.115 * S;
  const rTassel = 0.016 * S;
  const totalH = 1.24 * S;
  const topY = totalH;
  const tier1HubY = topY - rosetteH - topCordLen;
  const tier2HubY = tier1HubY - tierGap;
  const upperCount = Math.ceil(craneCount * 0.57);
  const lowerCount = craneCount - upperCount;

  const L = strictLayout({
    S, rUpper, rLower, rHoopTube, rCord, rBead,
    rosetteH, topCordLen, tier1RigDrop, tierGap, tier2RigDrop,
    lanternH, rLantern, bellH, rBell, stripW, stripH, stripD, tasselH, rTassel,
    totalH, topY, tier1HubY, tier2HubY, upperCount, lowerCount
  });

  const matBamboo = makeMat('mat_bamboo_wood', 'wood_natural', {
    color: pal.bamboo,
    roughness: Math.max(0.68, roleProfile.roughnessLadder.fabricOrWood || 0.72),
    metalness: 0.02
  });
  const matDarkWood = makeMat('mat_dark_wood', 'wood_natural', {
    color: pal.darkWood,
    roughness: 0.64,
    metalness: 0.04
  });
  const matPaperA = makeMat('mat_washi_primary', 'cloth_accent', {
    color: pal.paperA,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matPaperB = makeMat('mat_washi_secondary', 'cloth_accent', {
    color: pal.paperB,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matPaperGold = makeMat('mat_washi_gold', 'secondary_trim', {
    color: pal.paperGold,
    roughness: 0.34,
    metalness: 0.48,
    hdrMetalness: 0.82
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCord = makeMat('mat_silk_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.66,
    metalness: 0.02
  });
  const matBead = makeMat('mat_lacquer_bead', 'secondary_trim', {
    color: pal.bead,
    roughness: 0.14,
    metalness: 0.08,
    hdrClearcoat: 0.65
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: '#FFF4DC',
    roughness: 0.46,
    metalness: 0.0,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sakura_washi;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bamboo_wood) matByName.mat_bamboo_wood.color.set(p.bamboo);
    if (matByName.mat_dark_wood) matByName.mat_dark_wood.color.set(p.darkWood);
    if (matByName.mat_washi_primary) matByName.mat_washi_primary.color.set(p.paperA);
    if (matByName.mat_washi_secondary) matByName.mat_washi_secondary.color.set(p.paperB);
    if (matByName.mat_washi_gold) matByName.mat_washi_gold.color.set(p.paperGold);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_silk_cord) matByName.mat_silk_cord.color.set(p.cord);
    if (matByName.mat_lacquer_bead) matByName.mat_lacquer_bead.color.set(p.bead);
    if (matByName.mat_lantern_core) {
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.35);
    }
  });

  const beadGeo = makeLatheProfile([
    [0, -L.rBead],
    [L.rBead * 0.62, -L.rBead * 0.78],
    [L.rBead, 0],
    [L.rBead * 0.62, L.rBead * 0.78],
    [0, L.rBead]
  ], lodSeg(12, 8));

  const ferruleGeo = makeLatheProfile([
    [0, -0.015 * S],
    [L.rHoopTube * 1.48, -0.015 * S],
    [L.rHoopTube * 1.62, -0.006 * S],
    [L.rHoopTube * 1.62, 0.006 * S],
    [L.rHoopTube * 1.48, 0.015 * S],
    [0, 0.015 * S]
  ], lodSeg(10, 6));

  function buildBambooHoop(name, parent, rHoop, yLocal, ferruleCount) {
    const segs = lodSeg(28, 18);
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([Math.cos(a) * rHoop, yLocal, Math.sin(a) * rHoop]);
    }
    const hoopGeo = makeTaperedTube(pts, L.rHoopTube, segs, lodSeg(10, 6), { closed: true });
    const hoopMesh = markNamedPart(makeMesh(name, hoopGeo, matBamboo));
    parent.add(hoopMesh);
    hoopGeo.dispose();

    const anchorPts = [];
    for (let i = 0; i < ferruleCount; i++) {
      const a = (i / ferruleCount) * Math.PI * 2 + Math.PI * 0.25;
      const fx = Math.cos(a) * rHoop;
      const fz = Math.sin(a) * rHoop;
      const ferrule = makeMesh(`${name}_ferrule_${i + 1}`, ferruleGeo, matBrass);
      ferrule.position.set(fx, yLocal, fz);
      ferrule.rotation.set(Math.PI * 0.5, 0, a);
      parent.add(ferrule);
      anchorPts.push([fx, yLocal, fz]);
    }
    return { hoopMesh, anchorPts };
  }

  function buildOrigamiCrane(prefix, parent, posXYZ, yawRad, bankRad, pitchRad, cScale, matMain) {
    const grp = makeGroup(`${prefix}_group`);
    grp.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
    grp.rotation.set(pitchRad, yawRad, bankRad);
    parent.add(grp);

    const cs = cScale * S;
    const diamondProf = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    const bodyGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
      [[0, 0, -0.068 * cs], [0, -0.003 * cs, -0.022 * cs], [0, -0.002 * cs, 0.024 * cs], [0, 0, 0.068 * cs]],
      [
        { t: 0.0, profile: diamondProf, scaleX: 0.007 * cs, scaleY: 0.009 * cs },
        { t: 0.35, profile: diamondProf, scaleX: 0.032 * cs, scaleY: 0.026 * cs },
        { t: 0.65, profile: diamondProf, scaleX: 0.030 * cs, scaleY: 0.027 * cs },
        { t: 1.0, profile: diamondProf, scaleX: 0.007 * cs, scaleY: 0.009 * cs }
      ],
      { tubularSeg: 6, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    )));
    const bodyMesh = makeMesh(`${prefix}_body`, bodyGeo, matMain);
    grp.add(bodyMesh);
    bodyGeo.dispose();

    const crestGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * cs, 0)));
    crestGeo.scale(0.82, 0.96, 1.25);
    const crestMesh = makeMesh(`${prefix}_crest`, crestGeo, matMain);
    crestMesh.position.set(0, 0.015 * cs, 0);
    grp.add(crestMesh);
    crestGeo.dispose();

    const wingPtsL = [
      [0.0, -0.036 * cs],
      [0.0, 0.032 * cs],
      [0.056 * cs, 0.022 * cs],
      [0.138 * cs, -0.026 * cs],
      [0.054 * cs, -0.044 * cs]
    ];
    const wingGeoL = bakeConvexEdgeHighlight(makeFaceted(
      makeBeveledExtrude(wingPtsL, 0.0055 * cs, 0.0014 * cs, { axis: 'z', bevelSegments: 1 })
    ));
    const wingL = makeMesh(`${prefix}_wing_l`, wingGeoL, matMain);
    wingL.position.set(0.012 * cs, 0.004 * cs, 0);
    wingL.rotation.set(Math.PI * 0.5, 0.14, 0.36);
    grp.add(wingL);
    wingGeoL.dispose();

    const wingPtsR = wingPtsL.map(([wx, wy]) => [-wx, wy]).reverse();
    const wingGeoR = bakeConvexEdgeHighlight(makeFaceted(
      makeBeveledExtrude(wingPtsR, 0.0055 * cs, 0.0014 * cs, { axis: 'z', bevelSegments: 1 })
    ));
    const wingR = makeMesh(`${prefix}_wing_r`, wingGeoR, matMain);
    wingR.position.set(-0.012 * cs, 0.004 * cs, 0);
    wingR.rotation.set(Math.PI * 0.5, -0.14, -0.36);
    grp.add(wingR);
    wingGeoR.dispose();

    const neckGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(
      [[0, 0.002 * cs, 0.036 * cs], [0, 0.036 * cs, 0.068 * cs], [0, 0.076 * cs, 0.084 * cs]],
      [0.0135 * cs, 0.009 * cs, 0.006 * cs], 6, 4, { profile: 'rect', capEnds: true }
    )));
    const neckMesh = makeMesh(`${prefix}_neck`, neckGeo, matMain);
    grp.add(neckMesh);
    neckGeo.dispose();

    const headGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(
      [[0, 0.072 * cs, 0.079 * cs], [0, 0.077 * cs, 0.098 * cs], [0, 0.062 * cs, 0.118 * cs]],
      [0.0085 * cs, 0.006 * cs, 0.0015 * cs], 4, 4, { profile: 'rect', capEnds: true }
    )));
    const headMesh = makeMesh(`${prefix}_head`, headGeo, matMain);
    grp.add(headMesh);
    headGeo.dispose();

    const tailGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(
      [[0, 0.002 * cs, -0.036 * cs], [0, 0.032 * cs, -0.074 * cs], [0, 0.072 * cs, -0.102 * cs]],
      [0.0135 * cs, 0.0085 * cs, 0.0018 * cs], 6, 4, { profile: 'rect', capEnds: true }
    )));
    const tailMesh = makeMesh(`${prefix}_tail`, tailGeo, matMain);
    grp.add(tailMesh);
    tailGeo.dispose();

    return grp;
  }

  const rosetteGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0.004 * S],
    [0.044 * S, 0.016 * S],
    [0.068 * S, 0.026 * S],
    [0.072 * S, L.rosetteH * 0.85],
    [0.064 * S, L.rosetteH],
    [0, L.rosetteH]
  ], lodSeg(18, 12));
  const rosetteMesh = markNamedPart(makeMesh('ceiling_rosette', rosetteGeo, matDarkWood));
  rosetteMesh.position.set(0, L.topY - L.rosetteH, 0);
  animGroup.add(rosetteMesh);
  rosetteGeo.dispose();

  const matRosetteDecal = makeCanvasDecal('mat_rosette_crest', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5E3A1E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F7D08A';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.14, h * 0.5 + Math.sin(a) * h * 0.14);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.36, h * 0.5 + Math.sin(a) * h * 0.36);
      ctx2d.stroke();
    }
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.36, metalness: 0.35 });
  mountSurfaceDecal('rosette_top_crest', rosetteMesh, matRosetteDecal, [0.105 * S, 0.105 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const hookRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, lodSeg(16, 10));
  const topHook = markNamedPart(makeMesh('ceiling_brass_hook', hookRingGeo, matBrass));
  topHook.position.set(0, L.topY + 0.014 * S, 0);
  animGroup.add(topHook);

  const dropCollarGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0.004 * S],
    [0.022 * S, 0.018 * S],
    [0, 0.022 * S]
  ], lodSeg(12, 8));
  const dropCollar = makeMesh('ceiling_drop_collar', dropCollarGeo, matBrass);
  dropCollar.position.set(0, L.topY - L.rosetteH - 0.012 * S, 0);
  animGroup.add(dropCollar);
  dropCollarGeo.dispose();

  makeStrutBetween('cord_ceiling_drop', [0, L.topY - L.rosetteH - 0.008 * S, 0], [0, L.tier1HubY, 0], L.rCord, matCord, {
    embed: 0.012 * S, radialSeg: 6, parent: animGroup
  });
  const topBead = makeMesh('bead_ceiling_drop', beadGeo, matBead);
  topBead.position.set(0, L.topY - L.rosetteH - L.topCordLen * 0.52, 0);
  animGroup.add(topBead);

  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.tier1HubY, 0], {
    role: 'mobile_tier_upper',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 4.5, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.45 }
  }));
  const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [0, 0.18, 0] });

  const hubGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.020 * S, -0.014 * S],
    [0.026 * S, 0],
    [0.020 * S, 0.014 * S],
    [0, 0.022 * S]
  ], lodSeg(14, 10));
  const tier1Hub = markNamedPart(makeMesh('tier1_hub', hubGeo, matBrass));
  ringOuterOffset.add(tier1Hub);

  const upperHoop = buildBambooHoop('bamboo_hoop_upper', ringOuterOffset, L.rUpper, -L.tier1RigDrop, 4);
  for (let i = 0; i < upperHoop.anchorPts.length; i++) {
    const pt = upperHoop.anchorPts[i];
    makeStrutBetween(`cord_tier1_guy_${i + 1}`, [0, -0.006 * S, 0], pt, L.rCord, matCord, {
      embed: 0.012 * S, radialSeg: 6, parent: ringOuterOffset
    });
  }

  const craneMats = [matPaperA, matPaperB, matPaperGold];
  for (let i = 0; i < L.upperCount; i++) {
    const ang = (i / L.upperCount) * Math.PI * 2 + 0.12;
    const cx = Math.cos(ang) * L.rUpper;
    const cz = Math.sin(ang) * L.rUpper;
    const dropLen = (0.19 + (i % 3) * 0.075 + (rand() - 0.5) * 0.02) * S;
    const cy = -L.tier1RigDrop - dropLen;

    makeStrutBetween(`cord_upper_crane_${i + 1}`, [cx, -L.tier1RigDrop, cz], [cx, cy + 0.012 * S, cz], L.rCord, matCord, {
      embed: 0.012 * S, radialSeg: 6, parent: ringOuterOffset
    });
    const cBead = makeMesh(`bead_upper_crane_${i + 1}`, beadGeo, i % 2 === 0 ? matBead : matBrass);
    cBead.position.set(cx, -L.tier1RigDrop - dropLen * 0.42, cz);
    ringOuterOffset.add(cBead);

    const tangentYaw = -ang + Math.PI * 0.08;
    const bankRad = (i % 2 === 0 ? 1 : -1) * (0.10 + rand() * 0.08);
    const pitchRad = (rand() - 0.5) * 0.14;
    const cMat = craneMats[i % craneMats.length];
    buildOrigamiCrane(`crane_upper_${i + 1}`, ringOuterOffset, [cx, cy, cz], tangentYaw, bankRad, pitchRad, 0.96 + (i % 2) * 0.08, cMat);
  }

  if (hasCenterLantern) {
    const lanternCenterY = -L.tierGap * 0.48;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', ringOuterOffset, [0, lanternCenterY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 3.0, spinAxis: 'y', bobAmpMeters: 0.008, bobHz: 0.6 }
    }));

    makeStrutBetween('cord_lantern_top', [0, -0.012 * S, 0], [0, lanternCenterY + L.lanternH * 0.5, 0], L.rCord, matCord, {
      embed: 0.014 * S, radialSeg: 6, parent: ringOuterOffset
    });
    makeStrutBetween('cord_lantern_bot', [0, lanternCenterY - L.lanternH * 0.5, 0], [0, -L.tierGap, 0], L.rCord, matCord, {
      embed: 0.014 * S, radialSeg: 6, parent: ringOuterOffset
    });

    const lanternGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -L.lanternH * 0.5],
      [L.rLantern * 0.55, -L.lanternH * 0.46],
      [L.rLantern * 0.96, -L.lanternH * 0.22],
      [L.rLantern * 1.04, 0],
      [L.rLantern * 0.96, L.lanternH * 0.22],
      [L.rLantern * 0.55, L.lanternH * 0.46],
      [0, L.lanternH * 0.5]
    ], 8)));
    const lanternMesh = markNamedPart(makeMesh('washi_lantern_core', lanternGeo, matLanternCore, false));
    corePivot.add(lanternMesh);
    lanternGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.64, 0],
      [L.rLantern * 0.60, 0.018 * S],
      [0, 0.022 * S]
    ], 8);
    const topCap = makeMesh('lantern_cap_top', capGeo, matDarkWood);
    topCap.position.set(0, L.lanternH * 0.44, 0);
    corePivot.add(topCap);

    const botCap = makeMesh('lantern_cap_bot', capGeo, matDarkWood);
    botCap.position.set(0, -L.lanternH * 0.44, 0);
    botCap.rotation.x = Math.PI;
    corePivot.add(botCap);
    capGeo.dispose();

    for (let r = 0; r < 4; r++) {
      const a = (r / 4) * Math.PI * 2;
      const ribPts = [
        [Math.cos(a) * L.rLantern * 0.56, -L.lanternH * 0.45, Math.sin(a) * L.rLantern * 0.56],
        [Math.cos(a) * L.rLantern * 1.08, 0, Math.sin(a) * L.rLantern * 1.08],
        [Math.cos(a) * L.rLantern * 0.56, L.lanternH * 0.45, Math.sin(a) * L.rLantern * 0.56]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.004 * S, 8, 6);
      const rib = makeMesh(`lantern_rib_${r + 1}`, ribGeo, matDarkWood);
      corePivot.add(rib);
      ribGeo.dispose();
    }
  } else {
    makeStrutBetween('cord_tier_bridge', [0, -0.012 * S, 0], [0, -L.tierGap, 0], L.rCord, matCord, {
      embed: 0.014 * S, radialSeg: 6, parent: ringOuterOffset
    });
    const midBead = makeMesh('bead_tier_bridge', beadGeo, matBead);
    midBead.position.set(0, -L.tierGap * 0.5, 0);
    ringOuterOffset.add(midBead);
  }

  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterOffset, [0, -L.tierGap, 0], {
    role: 'mobile_tier_lower',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -6.5, spinAxis: 'y', bobAmpMeters: 0.01, bobHz: 0.55 }
  }));
  const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [0, -0.35, 0] });

  const tier2Hub = markNamedPart(makeMesh('tier2_hub', hubGeo, matBrass));
  ringInnerOffset.add(tier2Hub);
  hubGeo.dispose();

  const lowerHoop = buildBambooHoop('bamboo_hoop_lower', ringInnerOffset, L.rLower, -L.tier2RigDrop, 3);
  for (let i = 0; i < lowerHoop.anchorPts.length; i++) {
    const pt = lowerHoop.anchorPts[i];
    makeStrutBetween(`cord_tier2_guy_${i + 1}`, [0, -0.006 * S, 0], pt, L.rCord, matCord, {
      embed: 0.012 * S, radialSeg: 6, parent: ringInnerOffset
    });
  }

  for (let i = 0; i < L.lowerCount; i++) {
    const ang = (i / L.lowerCount) * Math.PI * 2 + 0.55;
    const cx = Math.cos(ang) * L.rLower;
    const cz = Math.sin(ang) * L.rLower;
    const dropLen = (0.16 + (i % 2) * 0.07 + (rand() - 0.5) * 0.02) * S;
    const cy = -L.tier2RigDrop - dropLen;

    makeStrutBetween(`cord_lower_crane_${i + 1}`, [cx, -L.tier2RigDrop, cz], [cx, cy + 0.012 * S, cz], L.rCord, matCord, {
      embed: 0.012 * S, radialSeg: 6, parent: ringInnerOffset
    });
    const cBead = makeMesh(`bead_lower_crane_${i + 1}`, beadGeo, i % 2 === 0 ? matBrass : matBead);
    cBead.position.set(cx, -L.tier2RigDrop - dropLen * 0.45, cz);
    ringInnerOffset.add(cBead);

    const tangentYaw = -ang - Math.PI * 0.12;
    const bankRad = (i % 2 === 0 ? -1 : 1) * (0.11 + rand() * 0.07);
    const pitchRad = (rand() - 0.5) * 0.12;
    const cMat = craneMats[(i + 1) % craneMats.length];
    buildOrigamiCrane(`crane_lower_${i + 1}`, ringInnerOffset, [cx, cy, cz], tangentYaw, bankRad, pitchRad, 0.88 + (i % 2) * 0.07, cMat);
  }

  const bellTopY = -L.tier2RigDrop - 0.08 * S;
  makeStrutBetween('cord_bell_drop', [0, -0.012 * S, 0], [0, bellTopY, 0], L.rCord, matCord, {
    embed: 0.014 * S, radialSeg: 6, parent: ringInnerOffset
  });

  const bellGeo = makeLatheProfile([
    [0, -L.bellH],
    [L.rBell * 0.35, -L.bellH * 0.92],
    [L.rBell * 1.05, -L.bellH * 0.86],
    [L.rBell * 0.84, -L.bellH * 0.40],
    [L.rBell * 0.58, -L.bellH * 0.12],
    [L.rBell * 0.32, 0],
    [0, 0]
  ], lodSeg(16, 10));
  const bellMesh = markNamedPart(makeMesh('brass_chime_bell', bellGeo, matBrass));
  bellMesh.position.set(0, bellTopY, 0);
  ringInnerOffset.add(bellMesh);
  bellGeo.dispose();

  const stripTopY = bellTopY - L.bellH - 0.036 * S;
  makeStrutBetween('cord_strip_top', [0, bellTopY - L.bellH + 0.008 * S, 0], [0, stripTopY, 0], L.rCord, matCord, {
    embed: 0.012 * S, radialSeg: 6, parent: ringInnerOffset
  });

  const stripGeo = makeRoundedBox(L.stripW, L.stripH, L.stripD, 0.002 * S, 1, 2.4);
  const stripMesh = markNamedPart(makeMesh('tanzaku_wish_strip', stripGeo, matPaperB));
  stripMesh.position.set(0, stripTopY - L.stripH * 0.5, 0);
  ringInnerOffset.add(stripMesh);
  stripGeo.dispose();

  const matStripDecal = makeCanvasDecal('mat_tanzaku_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.22, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3E2B1C';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PEACE', w * 0.5, h * 0.52, w - 28);
    ctx2d.fillText('WISH', w * 0.5, h * 0.68, w - 28);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(20, h * 0.80);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.74, w - 20, h * 0.80);
    ctx2d.stroke();
  }, { width: 128, height: 320, roughness: 0.78, metalness: 0.05 });

  mountSurfaceDecal('tanzaku_front_decal', stripMesh, matStripDecal, [L.stripW * 0.90, L.stripH * 0.92], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: ringInnerOffset
  });
  mountSurfaceDecal('tanzaku_back_decal', stripMesh, matStripDecal, [L.stripW * 0.90, L.stripH * 0.92], {
    face: '-z',
    surfaceOffset: 0.003 * S,
    parent: ringInnerOffset
  });

  const tasselTopY = stripTopY - L.stripH - 0.032 * S;
  makeStrutBetween('cord_tassel_drop', [0, stripTopY - L.stripH + 0.008 * S, 0], [0, tasselTopY, 0], L.rCord, matCord, {
    embed: 0.012 * S, radialSeg: 6, parent: ringInnerOffset
  });

  const tasselKnot = makeMesh('tassel_knot_bead', beadGeo, matBrass);
  tasselKnot.position.set(0, tasselTopY, 0);
  ringInnerOffset.add(tasselKnot);

  const tasselGeo = makeLatheProfile([
    [0, -L.tasselH],
    [L.rTassel * 1.15, -L.tasselH],
    [L.rTassel * 0.95, -L.tasselH * 0.45],
    [L.rTassel * 0.55, -L.tasselH * 0.10],
    [L.rTassel * 0.42, 0],
    [0, 0]
  ], lodSeg(14, 8));
  const tasselMesh = markNamedPart(makeMesh('silk_tassel_weight', tasselGeo, matCord));
  tasselMesh.position.set(0, tasselTopY, 0);
  ringInnerOffset.add(tasselMesh);
  tasselGeo.dispose();

  beadGeo.dispose();
  ferruleGeo.dispose();
  hookRingGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.topY + 0.036 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status'],
    provides: 'prop_small'
  });
  addSocket('interior_socket', ringOuterOffset, [0, -L.tierGap * 0.48, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_origami_mobile',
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