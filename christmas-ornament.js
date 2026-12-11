// Asset: christmas_ornament | Pack: holiday | OpenPoly3D V1.0 Recipe
// Heirloom festive Christmas bauble ornament with sculpted relief ribs, brass crown, dual crests & optional display stand.

export const meta = {
  id: 'christmas_ornament',
  name: 'Christmas Ornament',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'decorative_light', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'ornament', 'bauble', 'festive', 'winter', 'decor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top hanging loop or stand arch apex for hanging hooks or festive topper charms',
    slot_1: 'Front tabletop plinth pad for mini gifts, pinecones, or holiday candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_gold',
      options: ['crimson_gold', 'emerald_holly', 'frost_sapphire']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baubleProfile: {
      type: 'select',
      group: 'structure',
      default: 'classic_sphere',
      options: ['classic_sphere', 'onion_finial', 'teardrop_bell']
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRibbonAndHolly: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Crimson Showcase',
      values: {
        colorway: 'crimson_gold',
        accentColor: '',
        baubleProfile: 'classic_sphere',
        hasDisplayStand: true,
        hasRibbonAndHolly: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Tree-Ready Mini Bauble',
      values: {
        colorway: 'emerald_holly',
        accentColor: '',
        baubleProfile: 'classic_sphere',
        hasDisplayStand: false,
        hasRibbonAndHolly: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Onion Finial',
      values: {
        colorway: 'crimson_gold',
        accentColor: '',
        baubleProfile: 'onion_finial',
        hasDisplayStand: true,
        hasRibbonAndHolly: true,
        nightMode: false,
        scale: 1.35
      }
    },
    night_or_state: {
      label: 'Starlight Frost Night',
      values: {
        colorway: 'frost_sapphire',
        accentColor: '#00E5FF',
        baubleProfile: 'teardrop_bell',
        hasDisplayStand: true,
        hasRibbonAndHolly: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Emerald Teardrop Bauble',
      values: {
        colorway: 'emerald_holly',
        accentColor: '#FF9E2C',
        baubleProfile: 'teardrop_bell',
        hasDisplayStand: false,
        hasRibbonAndHolly: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'festive_gift_box',
    'holiday_wreath_door',
    'winter_table_lantern',
    'nutcracker_figurine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_gold', 'emerald_holly', 'frost_sapphire'], 'crimson_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const baubleProfile = pick(options.baubleProfile, ['classic_sphere', 'onion_finial', 'teardrop_bell'], 'classic_sphere');
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const hasRibbonAndHolly = options.hasRibbonAndHolly !== undefined ? Boolean(options.hasRibbonAndHolly) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, baubleProfile, hasDisplayStand, hasRibbonAndHolly, nightMode, scale: scaleVal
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
    crimson_gold: {
      shell: '#B82535',
      brass: '#D8A648',
      velvet: '#8E1B28',
      holly: '#2C6E42',
      berry: '#D93848',
      frost: '#FFF4DF',
      wood: '#6E4726',
      glow: '#FFAE38'
    },
    emerald_holly: {
      shell: '#226E47',
      brass: '#DFB054',
      velvet: '#A62836',
      holly: '#1F5B3A',
      berry: '#E03E4E',
      frost: '#F6F2E4',
      wood: '#7A4F2B',
      glow: '#FFBA42'
    },
    frost_sapphire: {
      shell: '#2B5FA8',
      brass: '#C8D4E2',
      velvet: '#3B4D82',
      holly: '#4B8296',
      berry: '#7FD8FF',
      frost: '#EEF6FC',
      wood: '#54463C',
      glow: '#58E4FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBelly = (baubleProfile === 'onion_finial' ? 0.235 : baubleProfile === 'teardrop_bell' ? 0.195 : 0.215) * S;
  const baubleH = (baubleProfile === 'onion_finial' ? 0.41 : baubleProfile === 'teardrop_bell' ? 0.49 : 0.43) * S;
  const finialH = (baubleProfile === 'onion_finial' ? 0.088 : baubleProfile === 'teardrop_bell' ? 0.072 : 0.052) * S;
  const uEquator = baubleProfile === 'onion_finial' ? 0.38 : baubleProfile === 'teardrop_bell' ? 0.36 : 0.50;

  const plinthH = hasDisplayStand ? 0.068 * S : 0;
  const rPlinth = 0.225 * S;
  const hangClearance = hasDisplayStand ? 0.062 * S : 0;
  const finialBotY = plinthH + hangClearance;
  const bodyBotY = finialBotY + finialH - 0.012 * S;
  const bodyTopY = bodyBotY + baubleH;
  const crownH = 0.072 * S;
  const crownBotY = bodyTopY - 0.016 * S;
  const crownTopY = crownBotY + crownH;
  const rRing = 0.036 * S;
  const rRingTube = 0.0085 * S;
  const ringCenterY = crownTopY + rRing - 0.012 * S;
  const archPeakY = ringCenterY + rRing + 0.085 * S;

  const L = strictLayout({
    S,
    rBelly,
    baubleH,
    finialH,
    uEquator,
    plinthH,
    rPlinth,
    hangClearance,
    finialBotY,
    bodyBotY,
    bodyTopY,
    crownH,
    crownBotY,
    crownTopY,
    rRing,
    rRingTube,
    ringCenterY,
    archPeakY,
    hasDisplayStand,
    hasRibbonAndHolly
  });

  const evalBaubleRadius = (u) => {
    const t = Math.max(0, Math.min(1, u));
    const s = Math.sin(t * Math.PI);
    if (baubleProfile === 'onion_finial') {
      return L.rBelly * Math.pow(s, 0.80) * (1.10 - 0.26 * t);
    }
    if (baubleProfile === 'teardrop_bell') {
      return L.rBelly * s * (1.10 - 0.34 * Math.pow(t, 1.25));
    }
    return L.rBelly * s;
  };

  const rEquator = evalBaubleRadius(L.uEquator);
  const equatorY = L.bodyBotY + L.baubleH * L.uEquator;

  const matShell = makeMat('mat_ornament_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.16,
    metalness: 0.18,
    clearcoat: 0.65,
    clearcoatRoughness: 0.14,
    aoMode: 'warm'
  });
  const matBrass = makeMat('mat_ornament_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matFrost = makeMat('mat_ornament_frost', 'secondary_trim', {
    color: pal.frost,
    roughness: 0.44,
    metalness: 0.05
  });
  const matVelvet = makeMat('mat_ornament_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matHolly = makeMat('mat_ornament_holly', 'cloth_accent', {
    color: pal.holly,
    roughness: 0.62,
    metalness: 0.04,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBerry = makeMat('mat_ornament_berry', 'primary_surface', {
    color: pal.berry,
    roughness: 0.14,
    metalness: 0.08
  });
  const matWood = makeMat('mat_ornament_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_ornament_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.4 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ornament_shell) matByName.mat_ornament_shell.color.set(p.shell);
    if (matByName.mat_ornament_brass) matByName.mat_ornament_brass.color.set(p.brass);
    if (matByName.mat_ornament_frost) matByName.mat_ornament_frost.color.set(p.frost);
    if (matByName.mat_ornament_velvet) matByName.mat_ornament_velvet.color.set(p.velvet);
    if (matByName.mat_ornament_holly) matByName.mat_ornament_holly.color.set(p.holly);
    if (matByName.mat_ornament_berry) matByName.mat_ornament_berry.color.set(p.berry);
    if (matByName.mat_ornament_wood) matByName.mat_ornament_wood.color.set(p.wood);
    if (matByName.mat_ornament_glow) {
      matByName.mat_ornament_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ornament_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_ornament_glow, gHex, 1.4);
    }
  });

  const bodyPts = [[0, 0]];
  const bodySamples = 20;
  for (let i = 1; i < bodySamples; i++) {
    const u = i / bodySamples;
    bodyPts.push([Math.max(0.004 * S, evalBaubleRadius(u)), L.baubleH * u]);
  }
  bodyPts.push([0, L.baubleH]);
  const bodyGeo = makeLatheProfile(bodyPts, 28);
  const bodyMesh = markNamedPart(makeMesh('ornament_body', bodyGeo, matShell));
  bodyMesh.position.set(0, L.bodyBotY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const finialPts = baubleProfile === 'onion_finial'
    ? [
        [0, 0],
        [0.036 * S, 0],
        [0.032 * S, 0.012 * S],
        [0.016 * S, 0.024 * S],
        [0.030 * S, 0.044 * S],
        [0.056 * S, L.finialH * 0.78],
        [0.072 * S, L.finialH],
        [0, L.finialH]
      ]
    : [
        [0, 0],
        [0.046 * S, 0],
        [0.048 * S, 0.014 * S],
        [0.034 * S, 0.026 * S],
        [0.062 * S, L.finialH * 0.80],
        [0.074 * S, L.finialH],
        [0, L.finialH]
      ];
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile(finialPts, 20));
  const finialMesh = markNamedPart(makeMesh('ornament_bottom_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.finialBotY, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const rCrownBase = Math.max(0.064 * S, evalBaubleRadius(0.92) + 0.010 * S);
  const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rCrownBase, 0],
    [rCrownBase * 1.06, 0.014 * S],
    [rCrownBase * 0.88, 0.032 * S],
    [rCrownBase * 0.76, 0.042 * S],
    [0, 0.042 * S]
  ], 18));
  const crownCollar = markNamedPart(makeMesh('ornament_crown_collar', crownCollarGeo, matBrass));
  crownCollar.position.set(0, L.crownBotY, 0);
  animGroup.add(crownCollar);
  crownCollarGeo.dispose();

  const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rCrownBase * 0.68, 0],
    [rCrownBase * 0.72, 0.012 * S],
    [rCrownBase * 0.46, 0.028 * S],
    [rCrownBase * 0.34, L.crownH - 0.034 * S],
    [0, L.crownH - 0.034 * S]
  ], 16));
  const crownCap = markNamedPart(makeMesh('ornament_crown_cap', crownCapGeo, matBrass));
  crownCap.position.set(0, L.crownBotY + 0.034 * S, 0);
  animGroup.add(crownCap);
  crownCapGeo.dispose();

  const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing, L.rRingTube, 10, 20));
  const hangRing = markNamedPart(makeMesh('ornament_hang_ring', ringGeo, matBrass));
  hangRing.position.set(0, L.ringCenterY, 0);
  animGroup.add(hangRing);
  ringGeo.dispose();

  const bandHalfH = 0.034 * S;
  const rBandOuter = rEquator + 0.0085 * S;
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -bandHalfH],
    [rEquator - 0.008 * S, -bandHalfH],
    [rBandOuter, -bandHalfH * 0.72],
    [rBandOuter + 0.003 * S, 0],
    [rBandOuter, bandHalfH * 0.72],
    [rEquator - 0.008 * S, bandHalfH],
    [0, bandHalfH]
  ], 28));
  const eqBand = markNamedPart(makeMesh('ornament_equator_band', bandGeo, matBrass));
  eqBand.position.set(0, equatorY, 0);
  animGroup.add(eqBand);
  bandGeo.dispose();

  const trimRingGeo = new THREE.TorusGeometry(rEquator + 0.005 * S, 0.007 * S, 8, 28);
  for (const [tag, dy] of [['top', bandHalfH + 0.004 * S], ['bot', -(bandHalfH + 0.004 * S)]]) {
    const tr = makeMesh(`ornament_trim_ring_${tag}`, trimRingGeo, matFrost);
    tr.rotation.x = Math.PI * 0.5;
    tr.position.set(0, equatorY + dy, 0);
    animGroup.add(tr);
  }
  trimRingGeo.dispose();

  const ribCount = 8;
  for (let i = 0; i < ribCount; i++) {
    const ang = (i / ribCount) * Math.PI * 2 + Math.PI / ribCount;
    const pts = [];
    const radii = [];
    for (let k = 0; k <= 10; k++) {
      const u = 0.08 + (k / 10) * 0.84;
      const rSurf = evalBaubleRadius(u) + 0.002 * S;
      pts.push([Math.sin(ang) * rSurf, L.bodyBotY + L.baubleH * u, Math.cos(ang) * rSurf]);
      radii.push((0.0055 + 0.003 * Math.sin((k / 10) * Math.PI)) * S);
    }
    const ribGeo = makeTaperedTube(pts, radii, 12, 6, { capEnds: true });
    const ribMesh = makeMesh(`ornament_rib_${i + 1}`, ribGeo, matBrass);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const rMedBase = 0.066 * S;
  const rMedFlat = 0.054 * S;
  const medDepth = 0.018 * S;
  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rMedBase, 0],
    [rMedBase * 0.96, medDepth * 0.55],
    [rMedFlat, medDepth],
    [0, medDepth]
  ], 20));

  const matCrestDecal = makeCanvasDecal('mat_ornament_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#3A1118';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E8BE62';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFF3D4';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 22, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFE08A';
    ctx2d.beginPath();
    const spikes = 8;
    for (let i = 0; i < spikes * 2; i++) {
      const rr = i % 2 === 0 ? rOuter * 0.66 : rOuter * 0.24;
      const a = (i * Math.PI) / spikes - Math.PI * 0.5;
      const px = cx + Math.cos(a) * rr;
      const py = cy + Math.sin(a) * rr;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFDF5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.22,
    dayEmissive: '#FFE08A',
    dayEmissiveIntensity: 0.10,
    nightEmissive: '#FFE08A',
    nightEmissiveIntensity: 0.55
  });

  const medFront = markNamedPart(makeMesh('ornament_medallion_front', medGeo, matBrass));
  medFront.rotation.x = Math.PI * 0.5;
  medFront.position.set(0, equatorY, rBandOuter - 0.004 * S);
  animGroup.add(medFront);

  const medBack = markNamedPart(makeMesh('ornament_medallion_back', medGeo, matBrass));
  medBack.rotation.x = -Math.PI * 0.5;
  medBack.position.set(0, equatorY, -(rBandOuter - 0.004 * S));
  animGroup.add(medBack);
  medGeo.dispose();

  const decalDiam = rMedFlat * 1.76;
  mountSurfaceDecal('ornament_crest_decal_front', medFront, matCrestDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });
  mountSurfaceDecal('ornament_crest_decal_back', medBack, matCrestDecal, [decalDiam, decalDiam], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const gemAnglesDeg = [52, 90, 128, -52, -90, -128];
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.021 * S, 0],
    [0.019 * S, 0.011 * S],
    [0.014 * S, 0.015 * S],
    [0, 0.015 * S]
  ], 10));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0145 * S, 0)));

  for (let i = 0; i < gemAnglesDeg.length; i++) {
    const a = (gemAnglesDeg[i] * Math.PI) / 180;
    const nx = Math.sin(a);
    const nz = Math.cos(a);

    const bezel = makeMesh(`ornament_gem_bezel_${i + 1}`, bezelGeo, matBrass);
    bezel.position.set(nx * (rBandOuter - 0.004 * S), equatorY, nz * (rBandOuter - 0.004 * S));
    bezel.lookAt(nx * (rBandOuter + 1), equatorY, nz * (rBandOuter + 1));
    bezel.rotateX(Math.PI * 0.5);
    animGroup.add(bezel);

    const gem = makeMesh(`ornament_star_gem_${i + 1}`, gemGeo, matGlow, false);
    gem.position.set(nx * (rBandOuter + 0.011 * S), equatorY, nz * (rBandOuter + 0.011 * S));
    gem.rotation.set(0.35, a, 0.2);
    animGroup.add(gem);
  }
  bezelGeo.dispose();
  gemGeo.dispose();

  const starPts = [];
  for (let i = 0; i < 10; i++) {
    const rStar = i % 2 === 0 ? 0.036 * S : 0.015 * S;
    const a = (i * Math.PI) / 5 + Math.PI * 0.5;
    starPts.push([Math.cos(a) * rStar, Math.sin(a) * rStar]);
  }
  const crownStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.014 * S, 0.004 * S, {
    axis: 'z',
    bevelSegments: 1
  }));
  const crownStar = markNamedPart(makeMesh('ornament_crown_star', crownStarGeo, matGlow, false));
  crownStar.position.set(0, L.crownBotY + 0.028 * S, rCrownBase * 0.94);
  animGroup.add(crownStar);
  crownStarGeo.dispose();

  if (hasRibbonAndHolly) {
    const bowY = L.crownBotY + 0.022 * S;
    const bowZ = rCrownBase * 0.88;
    const knotGeo = makeRoundedBox(0.038 * S, 0.034 * S, 0.028 * S, 0.012 * S, 2, 2.3);
    const knot = markNamedPart(makeMesh('ornament_ribbon_knot', knotGeo, matVelvet));
    knot.position.set(0, bowY, bowZ);
    animGroup.add(knot);
    knotGeo.dispose();

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const loopGeo = makeTaperedTube([
        [sx * 0.006 * S, bowY, bowZ - 0.004 * S],
        [sx * 0.068 * S, bowY + 0.042 * S, bowZ + 0.016 * S],
        [sx * 0.112 * S, bowY + 0.012 * S, bowZ + 0.008 * S],
        [sx * 0.074 * S, bowY - 0.028 * S, bowZ + 0.012 * S],
        [sx * 0.008 * S, bowY - 0.004 * S, bowZ - 0.002 * S]
      ], [0.010 * S, 0.022 * S, 0.026 * S, 0.020 * S, 0.010 * S], 14, 8, {
        profile: 'ribbon',
        aspect: 0.36,
        normalHint: [0, 0, 1],
        capEnds: true
      });
      const loopMesh = markNamedPart(makeMesh(`ornament_ribbon_loop_${side}`, loopGeo, matVelvet));
      animGroup.add(loopMesh);
      loopGeo.dispose();

      const rShld1 = evalBaubleRadius(0.84) + 0.010 * S;
      const rShld2 = evalBaubleRadius(0.72) + 0.012 * S;
      const tailGeo = makeTaperedTube([
        [sx * 0.010 * S, bowY - 0.006 * S, bowZ],
        [sx * 0.048 * S, L.bodyBotY + L.baubleH * 0.86, rShld1],
        [sx * 0.072 * S, L.bodyBotY + L.baubleH * 0.72, rShld2],
        [sx * 0.086 * S, L.bodyBotY + L.baubleH * 0.62, rShld2 + 0.012 * S]
      ], [0.011 * S, 0.016 * S, 0.019 * S, 0.015 * S], 12, 8, {
        profile: 'ribbon',
        aspect: 0.34,
        normalHint: [0, 0, 1],
        capEnds: true
      });
      const tailMesh = makeMesh(`ornament_ribbon_tail_${side}`, tailGeo, matVelvet);
      animGroup.add(tailMesh);
      tailGeo.dispose();
    }

    const leafPts = [
      [0, 0],
      [0.018 * S, 0.014 * S],
      [0.012 * S, 0.030 * S],
      [0.024 * S, 0.046 * S],
      [0.011 * S, 0.062 * S],
      [0, 0.082 * S],
      [-0.011 * S, 0.062 * S],
      [-0.024 * S, 0.046 * S],
      [-0.012 * S, 0.030 * S],
      [-0.018 * S, 0.014 * S]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.007 * S, 0.0025 * S, {
      axis: 'z',
      bevelSegments: 1
    }));
    const hollyBaseX = rCrownBase * 0.76;
    const hollyBaseY = L.crownBotY + 0.016 * S;
    const hollyBaseZ = rCrownBase * 0.52;
    const leafAngles = [
      [-0.55, 0.45, -0.78],
      [-0.30, 0.62, -1.28],
      [-0.78, 0.32, -0.26]
    ];
    for (let i = 0; i < leafAngles.length; i++) {
      const [rx, ry, rz] = leafAngles[i];
      const leaf = makeMesh(`ornament_holly_leaf_${i + 1}`, leafGeo, matHolly);
      leaf.position.set(hollyBaseX, hollyBaseY, hollyBaseZ);
      leaf.rotation.set(rx + (rand() - 0.5) * 0.06, ry + (rand() - 0.5) * 0.06, rz);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const berryGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const berryOffsets = [
      [0.0, 0.006, 0.010],
      [0.014, -0.004, 0.006],
      [-0.010, -0.008, 0.014]
    ];
    for (let i = 0; i < berryOffsets.length; i++) {
      const [bx, by, bz] = berryOffsets[i];
      const berry = makeMesh(`ornament_holly_berry_${i + 1}`, berryGeo, matBerry);
      berry.position.set(hollyBaseX + bx * S, hollyBaseY + by * S, hollyBaseZ + bz * S);
      animGroup.add(berry);
    }
    berryGeo.dispose();
  }

  if (hasDisplayStand) {
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rPlinth, 0],
      [L.rPlinth, 0.016 * S],
      [L.rPlinth * 0.92, 0.036 * S],
      [L.rPlinth * 0.86, 0.052 * S],
      [L.rPlinth * 0.78, L.plinthH],
      [0, L.plinthH]
    ], 28));
    const plinthMesh = markNamedPart(makeMesh('stand_plinth_wood', plinthGeo, matWood));
    plinthMesh.position.set(0, 0, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const padGeo = makeLatheProfile([
      [0, 0],
      [L.rPlinth * 0.66, 0],
      [L.rPlinth * 0.64, 0.007 * S],
      [0, 0.007 * S]
    ], 24);
    const padMesh = makeMesh('stand_felt_pad', padGeo, matVelvet);
    padMesh.position.set(0, L.plinthH - 0.001 * S, 0);
    animGroup.add(padMesh);
    padGeo.dispose();

    const brassRimGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rPlinth * 0.86, 0.009 * S, 8, 28));
    const brassRim = makeMesh('stand_brass_collar', brassRimGeo, matBrass);
    brassRim.rotation.x = Math.PI * 0.5;
    brassRim.position.set(0, 0.048 * S, 0);
    animGroup.add(brassRim);
    brassRimGeo.dispose();

    const stemZ = -L.rPlinth * 0.68;
    const stemSocketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.032 * S, 0.018 * S],
      [0.022 * S, 0.038 * S],
      [0, 0.038 * S]
    ], 16));
    const stemSocket = markNamedPart(makeMesh('stand_stem_socket', stemSocketGeo, matBrass));
    stemSocket.position.set(0, L.plinthH - 0.008 * S, stemZ);
    animGroup.add(stemSocket);
    stemSocketGeo.dispose();

    const armBackZ = -(L.rBelly + 0.092 * S);
    const hookCradleY = L.ringCenterY + L.rRing - L.rRingTube * 0.35;
    const armGeo = makeTaperedTube([
      [0, L.plinthH - 0.012 * S, stemZ],
      [0, L.plinthH + 0.14 * S, armBackZ * 0.82],
      [0, equatorY, armBackZ],
      [0, L.crownTopY + 0.04 * S, armBackZ * 0.90],
      [0, L.archPeakY, armBackZ * 0.42],
      [0, L.archPeakY + 0.012 * S, -0.025 * S],
      [0, hookCradleY + 0.022 * S, -0.010 * S],
      [0, hookCradleY, 0.0],
      [0, hookCradleY + 0.018 * S, 0.036 * S]
    ], [
      0.015 * S, 0.0135 * S, 0.0125 * S, 0.012 * S,
      0.0115 * S, 0.0105 * S, 0.009 * S, 0.008 * S, 0.007 * S
    ], 28, 10, { capEnds: true });
    const archArm = markNamedPart(makeMesh('stand_arch_arm', armGeo, matBrass));
    animGroup.add(archArm);
    armGeo.dispose();

    const tipBead = makeMesh('stand_hook_bead', new THREE.SphereGeometry(0.012 * S, 10, 8), matBrass);
    tipBead.position.set(0, hookCradleY + 0.018 * S, 0.036 * S);
    animGroup.add(tipBead);

    const scrollGeo = makeTaperedTube([
      [0, equatorY + 0.04 * S, armBackZ + 0.004 * S],
      [0, equatorY + 0.02 * S, armBackZ - 0.038 * S],
      [0, equatorY - 0.03 * S, armBackZ - 0.044 * S],
      [0, equatorY - 0.055 * S, armBackZ - 0.014 * S],
      [0, equatorY - 0.032 * S, armBackZ - 0.002 * S]
    ], 0.0075 * S, 14, 8, { capEnds: true });
    const backScroll = makeMesh('stand_back_scroll', scrollGeo, matBrass);
    animGroup.add(backScroll);
    scrollGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.034 * S, 0.014 * S, 0.004 * S, 1, 2.8));
    const plaque = markNamedPart(makeMesh('stand_plinth_plaque', plaqueGeo, matBrass));
    plaque.position.set(0, 0.028 * S, L.rPlinth * 0.94);
    plaque.rotation.x = -0.22;
    animGroup.add(plaque);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2814';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#FFF3D4';
      ctx2d.font = 'bold 28px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('NOEL', w * 0.5, h * 0.52, w - 28);
    }, { width: 192, height: 64, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('stand_plaque_decal', plaque, matPlaqueDecal, [0.096 * S, 0.026 * S], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });
  }

  addSocket('top_stack', animGroup, [0, hasDisplayStand ? L.archPeakY + 0.015 * S : L.ringCenterY + L.rRing, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, hasDisplayStand ? L.plinthH + 0.007 * S : 0, hasDisplayStand ? L.rPlinth * 0.42 : L.rBelly * 0.95], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_ornament_body',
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