// Asset: greco_roman_amphora | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Attic/Aegean Amphora with twin volute handles, fluted lower belly,
// Greek meander frieze decals, optional cork/wax seal, and wrought-bronze tripod plinth.

export const meta = {
  id: 'greco_roman_amphora',
  name: 'Greco-Roman Amphora',
  pack: 'greco_roman',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'decorative_vessel', 'ancient_relic', 'customizable_colorway'],
  sceneTags: ['greco_roman', 'amphora', 'pottery', 'terracotta', 'ancient', 'prop', 'classical'],
  region: ['mediterranean'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the amphora mouth or wax-sealed cork stopper for small offerings or status VFX',
    interior_socket: 'Inside the recessed upper throat for hidden coins, scrolls, or glowing relic pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'attic_terracotta',
      options: ['attic_terracotta', 'aegean_cobalt', 'marble_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vesselHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.68,
      max: 1.18,
      step: 0.05
    },
    hasStandAndSeal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCorkStopper: {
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
      label: 'Attic Terracotta Hero',
      values: { colorway: 'attic_terracotta', accentColor: '', vesselHeight: 0.92, hasStandAndSeal: true, hasCorkStopper: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Aegean Jar',
      values: { colorway: 'aegean_cobalt', accentColor: '', vesselHeight: 0.68, hasStandAndSeal: false, hasCorkStopper: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sanctuary Amphora',
      values: { colorway: 'marble_gilded', accentColor: '', vesselHeight: 1.18, hasStandAndSeal: true, hasCorkStopper: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Votive Night Amphora',
      values: { colorway: 'aegean_cobalt', accentColor: '#00E5FF', vesselHeight: 0.96, hasStandAndSeal: true, hasCorkStopper: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Stout Sealed Trade Jar',
      values: { colorway: 'attic_terracotta', accentColor: '#FF9E2C', vesselHeight: 0.80, hasStandAndSeal: false, hasCorkStopper: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'marble_doric_column',
    'bronze_tripod_brazier',
    'terracotta_oil_lamp',
    'roman_stone_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, lodSeg, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['attic_terracotta', 'aegean_cobalt', 'marble_gilded'], 'attic_terracotta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vesselHeight = clamp(options.vesselHeight, 0.68, 1.18, 0.92);
  const hasStandAndSeal = options.hasStandAndSeal !== undefined ? Boolean(options.hasStandAndSeal) : true;
  const hasCorkStopper = options.hasCorkStopper !== undefined ? Boolean(options.hasCorkStopper) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, vesselHeight, hasStandAndSeal, hasCorkStopper, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    attic_terracotta: {
      clay: '#C8643B',
      glaze: '#282C34',
      bronze: '#C99A48',
      stone: '#CFC7B8',
      cork: '#B08558',
      cord: '#D6BE96',
      leaf: '#4D7A43',
      wax: '#C93B4B',
      friezeBg: '#262A30',
      friezeInk: '#E29864'
    },
    aegean_cobalt: {
      clay: '#EFE5D4',
      glaze: '#2B62B8',
      bronze: '#B88A44',
      stone: '#C6CBD1',
      cork: '#A67C52',
      cord: '#D4C3A3',
      leaf: '#437A55',
      wax: '#FF9E2C',
      friezeBg: '#204B91',
      friezeInk: '#F5EAD6'
    },
    marble_gilded: {
      clay: '#E7DFD2',
      glaze: '#9E333E',
      bronze: '#E0B24C',
      stone: '#D8D4CC',
      cork: '#9E7349',
      cord: '#DECBA8',
      leaf: '#54824A',
      wax: '#D94356',
      friezeBg: '#8A2A34',
      friezeInk: '#F2C96B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.attic_terracotta;
  const waxHex = resolveHex(accentColor, pal.wax);

  const S = scaleVal;
  const plinthH1 = hasStandAndSeal ? 0.056 * S : 0;
  const plinthH2 = hasStandAndSeal ? 0.036 * S : 0;
  const plinthTopY = plinthH1 + plinthH2;
  const baseY = hasStandAndSeal ? plinthTopY + 0.018 * S : 0;
  const vesselH = vesselHeight * S;
  const widthFactor = clamp(0.88 + (1.05 - vesselHeight) * 0.25, 0.86, 1.06, 0.96);
  const rBelly = 0.245 * S * widthFactor;
  const rFoot = hasStandAndSeal ? 0.088 * S * widthFactor : 0.128 * S * widthFactor;
  const rStem = 0.072 * S * widthFactor;
  const rShoulder = rBelly * 0.96;
  const rNeck = 0.086 * S * widthFactor;
  const rRim = 0.132 * S * widthFactor;
  const rInnerMouth = 0.078 * S * widthFactor;
  const rPlinth = 0.34 * S * widthFactor;
  const yRim = baseY + vesselH;
  const yMouthBottom = yRim - 0.14 * S;

  const L = strictLayout({
    S, plinthH1, plinthH2, plinthTopY, baseY, vesselH,
    rBelly, rFoot, rStem, rShoulder, rNeck, rRim, rInnerMouth, rPlinth,
    yRim, yMouthBottom, hasStandAndSeal, hasCorkStopper
  });

  const matClay = makeMat('mat_amphora_clay', 'primary_surface', {
    color: pal.clay,
    roughness: 0.56,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    normalScale: 0.35,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matGlaze = makeMat('mat_amphora_glaze', 'secondary_trim', {
    color: pal.glaze,
    roughness: 0.30,
    metalness: 0.06
  });
  const matBronze = makeMat('mat_amphora_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matStone = makeMat('mat_amphora_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'stone',
    normalScale: 0.55
  });
  const matCork = makeMat('mat_amphora_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.86,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.60
  });
  const matCord = makeMat('mat_amphora_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.84,
    metalness: 0.01,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 0.45
  });
  const matLeaf = makeMat('mat_amphora_leaf', 'organic_skin', {
    color: pal.leaf,
    roughness: 0.50,
    metalness: 0.02
  });
  const matWax = makeMat('mat_amphora_wax', 'emissive_core', {
    color: waxHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: waxHex,
    emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: waxHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: waxHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.attic_terracotta;
    const wHex = rHex(applied.accentColor, p.wax);
    if (matByName.mat_amphora_clay) matByName.mat_amphora_clay.color.set(p.clay);
    if (matByName.mat_amphora_glaze) matByName.mat_amphora_glaze.color.set(p.glaze);
    if (matByName.mat_amphora_bronze) matByName.mat_amphora_bronze.color.set(p.bronze);
    if (matByName.mat_amphora_stone) matByName.mat_amphora_stone.color.set(p.stone);
    if (matByName.mat_amphora_cork) matByName.mat_amphora_cork.color.set(p.cork);
    if (matByName.mat_amphora_cord) matByName.mat_amphora_cord.color.set(p.cord);
    if (matByName.mat_amphora_leaf) matByName.mat_amphora_leaf.color.set(p.leaf);
    if (matByName.mat_amphora_wax) {
      matByName.mat_amphora_wax.color.set(wHex);
      setDayEmissive(matByName.mat_amphora_wax, wHex, 0.12);
      setNightEmissive(matByName.mat_amphora_wax, wHex, 1.35);
    }
  });

  // Outer lathe profile in world-Y coordinates for exact surface evaluation
  const outerProfile = [
    [L.rFoot * 0.94, L.baseY],
    [L.rFoot, L.baseY + L.vesselH * 0.032],
    [L.rFoot * 0.88, L.baseY + L.vesselH * 0.060],
    [L.rStem, L.baseY + L.vesselH * 0.105],
    [L.rBelly * 0.48, L.baseY + L.vesselH * 0.19],
    [L.rBelly * 0.76, L.baseY + L.vesselH * 0.31],
    [L.rBelly * 0.95, L.baseY + L.vesselH * 0.44],
    [L.rBelly, L.baseY + L.vesselH * 0.54],
    [L.rShoulder, L.baseY + L.vesselH * 0.64],
    [L.rBelly * 0.72, L.baseY + L.vesselH * 0.72],
    [L.rNeck * 1.18, L.baseY + L.vesselH * 0.765],
    [L.rNeck, L.baseY + L.vesselH * 0.83],
    [L.rNeck * 1.05, L.baseY + L.vesselH * 0.91],
    [L.rRim * 0.96, L.baseY + L.vesselH * 0.955],
    [L.rRim, L.baseY + L.vesselH * 0.980],
    [L.rRim * 0.92, L.yRim]
  ];

  const evalBodyR = (yVal) => {
    if (yVal <= outerProfile[0][1]) return outerProfile[0][0];
    for (let i = 0; i < outerProfile.length - 1; i++) {
      const [r0, y0] = outerProfile[i];
      const [r1, y1] = outerProfile[i + 1];
      if (yVal >= y0 && yVal <= y1) {
        const t = (yVal - y0) / Math.max(1e-5, y1 - y0);
        return r0 + (r1 - r0) * t;
      }
    }
    return outerProfile[outerProfile.length - 1][0];
  };

  // Watertight closed lathe solid with true recessed inner mouth cavity
  const bodyPairs = [
    [0, L.baseY],
    ...outerProfile,
    [L.rInnerMouth * 1.12, L.yRim],
    [L.rInnerMouth, L.yRim - 0.032 * S],
    [L.rInnerMouth * 0.92, L.yMouthBottom],
    [0, L.yMouthBottom]
  ];
  const bodyGeo = makeLatheProfile(bodyPairs, lodSeg(28, 18), null, 40);
  const bodyMesh = markNamedPart(makeMesh('amphora_body', bodyGeo, matClay));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Dark glazed ceramic bands (foot ring, neck collar, shoulder molding, rolled rim glaze)
  const addGlazeBand = (name, yFrac, tubeR, mat = matGlaze) => {
    const yPos = L.baseY + L.vesselH * yFrac;
    const rHost = evalBodyR(yPos);
    const geo = new THREE.TorusGeometry(rHost + tubeR * 0.35, tubeR, lodSeg(10, 8), lodSeg(28, 18));
    geo.rotateX(Math.PI * 0.5);
    const m = makeMesh(name, geo, mat);
    m.position.set(0, yPos, 0);
    animGroup.add(m);
    geo.dispose();
    return m;
  };
  markNamedPart(addGlazeBand('amphora_rim_band', 0.978, 0.015 * S, matGlaze));
  markNamedPart(addGlazeBand('amphora_neck_collar', 0.768, 0.014 * S, matBronze));
  addGlazeBand('amphora_shoulder_band', 0.648, 0.011 * S, matGlaze);
  addGlazeBand('amphora_waist_band', 0.435, 0.010 * S, matGlaze);
  addGlazeBand('amphora_foot_ring', 0.036, 0.013 * S, matGlaze);

  // 12 sculpted lotus-petal gadroon flutes hugging the lower belly (360-degree detail)
  const fluteCount = 12;
  const fluteY0 = L.baseY + L.vesselH * 0.13;
  const fluteY1 = L.baseY + L.vesselH * 0.41;
  for (let i = 0; i < fluteCount; i++) {
    const ang = (i / fluteCount) * Math.PI * 2;
    const pts = [];
    const rads = [];
    for (let s = 0; s <= 5; s++) {
      const t = s / 5;
      const y = fluteY0 + (fluteY1 - fluteY0) * t;
      const rSurf = evalBodyR(y) + 0.002 * S;
      pts.push([Math.cos(ang) * rSurf, y, Math.sin(ang) * rSurf]);
      rads.push((0.009 + 0.009 * Math.sin(t * Math.PI)) * S);
    }
    const fGeo = makeTaperedTube(pts, rads, lodSeg(10, 6), 6, {
      profile: 'd_trim',
      aspect: 1.25,
      normalHint: [Math.cos(ang), 0, Math.sin(ang)],
      capEnds: true
    });
    const fMesh = makeMesh(`amphora_belly_flute_${i + 1}`, fGeo, matGlaze);
    animGroup.add(fMesh);
    fGeo.dispose();
  }

  // Twin sculpted volute handles on +X and -X with palmette anchor bosses
  const handleTopY = L.baseY + L.vesselH * 0.895;
  const handleBotY = L.baseY + L.vesselH * 0.635;
  const rTopAttach = evalBodyR(handleTopY);
  const rBotAttach = evalBodyR(handleBotY);
  const handleReachX = L.rBelly * 1.18;

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const hPts = [
      [sx * (rTopAttach - 0.014 * S), handleTopY, 0],
      [sx * (rTopAttach + 0.068 * S), handleTopY + 0.022 * S, 0],
      [sx * handleReachX, L.baseY + L.vesselH * 0.84, 0],
      [sx * (handleReachX * 1.03), L.baseY + L.vesselH * 0.74, 0],
      [sx * (rBotAttach + 0.048 * S), handleBotY + 0.030 * S, 0],
      [sx * (rBotAttach - 0.016 * S), handleBotY - 0.006 * S, 0]
    ];
    const hRads = [0.017 * S, 0.020 * S, 0.022 * S, 0.021 * S, 0.020 * S, 0.018 * S];
    const hGeo = makeTaperedTube(hPts, hRads, lodSeg(22, 14), lodSeg(10, 8), {
      profile: 'd_trim',
      aspect: 1.38,
      normalHint: [0, 0, 1],
      capEnds: true
    });
    const hMesh = markNamedPart(makeMesh(`amphora_handle_${sideTag}`, hGeo, matGlaze));
    animGroup.add(hMesh);
    hGeo.dispose();

    const bossTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.048 * S, 0.056 * S, 0.010 * S, 1, 2.6));
    const bossTop = makeMesh(`amphora_handle_boss_top_${sideTag}`, bossTopGeo, matBronze);
    bossTop.position.set(sx * (rTopAttach + 0.004 * S), handleTopY, 0);
    animGroup.add(bossTop);
    bossTopGeo.dispose();

    const bossBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.058 * S, 0.068 * S, 0.012 * S, 1, 2.6));
    const bossBot = makeMesh(`amphora_handle_boss_bot_${sideTag}`, bossBotGeo, matBronze);
    bossBot.position.set(sx * (rBotAttach + 0.002 * S), handleBotY, 0);
    bossBot.rotation.z = sx * -0.42;
    animGroup.add(bossBot);
    bossBotGeo.dispose();
  }

  // 512x256 Greek Key Meander & Palmette Frieze Decal mounted on both front (+Z) and back (-Z)
  const matFriezeDecal = makeCanvasDecal('mat_amphora_frieze_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.friezeBg;
    ctx2d.fillRect(0, 0, w, h);

    // Top and bottom double border stripes
    ctx2d.fillStyle = pal.friezeInk;
    ctx2d.fillRect(0, 10, w, 10);
    ctx2d.fillRect(0, h - 20, w, 10);

    // Classic Greek meander (key) pattern across the top & bottom strips
    ctx2d.strokeStyle = pal.friezeInk;
    ctx2d.lineWidth = 7;
    const step = 48;
    for (let x = 12; x < w - step; x += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 62);
      ctx2d.lineTo(x, 32);
      ctx2d.lineTo(x + 32, 32);
      ctx2d.lineTo(x + 32, 56);
      ctx2d.lineTo(x + 14, 56);
      ctx2d.lineTo(x + 14, 44);
      ctx2d.lineTo(x + 22, 44);
      ctx2d.stroke();
    }

    // Center stylized Greek palmette & laurel motif
    const cx = w * 0.5;
    const cy = h * 0.62;
    ctx2d.fillStyle = pal.friezeInk;
    for (let p = -3; p <= 3; p++) {
      const a = -Math.PI * 0.5 + p * 0.28;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(a) * 18, cy + Math.sin(a) * 10);
      ctx2d.rotate(a + Math.PI * 0.5);
      ctx2d.beginPath();
      ctx2d.ellipse(0, -34, 9, 32, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 12, 16, 0, Math.PI * 2);
    ctx2d.fill();

    // Flanking scroll volutes
    ctx2d.lineWidth = 8;
    for (const s of [-1, 1]) {
      ctx2d.beginPath();
      ctx2d.arc(cx + s * 108, cy, 34, 0, Math.PI * 1.65);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(cx + s * 176, cy + 6, 22, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08 });

  const yBellyDecal = L.baseY + L.vesselH * 0.54;
  const yBodyCenter = L.baseY + L.vesselH * 0.5;
  const decalW = L.rBelly * 1.18;
  const decalH = L.vesselH * 0.165;
  mountSurfaceDecal('amphora_frieze_front', bodyMesh, matFriezeDecal, [decalW, decalH], {
    face: '+z',
    offsetUV: [0, yBellyDecal - yBodyCenter],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('amphora_frieze_back', bodyMesh, matFriezeDecal, [decalW, decalH], {
    face: '-z',
    offsetUV: [0, yBellyDecal - yBodyCenter],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Front votive bronze & glowing wax shoulder medallion (focal affordance + night glow)
  const yMedallion = L.baseY + L.vesselH * 0.70;
  const rMedallionHost = evalBodyR(yMedallion);
  const medBezelGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, 0.010 * S], [0.036 * S, 0.018 * S], [0, 0.016 * S]
  ], 18, null, 35);
  medBezelGeo.rotateX(Math.PI * 0.5);
  const medBezel = markNamedPart(makeMesh('amphora_votive_bezel', medBezelGeo, matBronze));
  medBezel.position.set(0, yMedallion, rMedallionHost - 0.004 * S);
  medBezel.rotation.x = -0.52;
  animGroup.add(medBezel);
  medBezelGeo.dispose();

  const medCoreGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.028 * S, 0.014 * S], [0.016 * S, 0.022 * S], [0, 0.024 * S]
  ], 16, null, 35);
  medCoreGeo.rotateX(Math.PI * 0.5);
  const medCore = markNamedPart(makeMesh('amphora_votive_seal', medCoreGeo, matWax, false));
  medCore.position.set(0, yMedallion + 0.002 * S, rMedallionHost + 0.002 * S);
  medCore.rotation.x = -0.52;
  animGroup.add(medCore);
  medCoreGeo.dispose();

  // Optional tapered cork stopper, wax-dipped crown cap, and braided hemp neck twine
  if (hasCorkStopper) {
    const rCorkBot = L.rInnerMouth * 0.94;
    const rCorkTop = L.rInnerMouth * 1.18;
    const corkGeo = makeLatheProfile([
      [0, L.yRim - 0.065 * S],
      [rCorkBot, L.yRim - 0.065 * S],
      [rCorkTop, L.yRim + 0.052 * S],
      [rCorkTop * 0.88, L.yRim + 0.064 * S],
      [0, L.yRim + 0.064 * S]
    ], lodSeg(20, 14), null, 35);
    const corkMesh = markNamedPart(makeMesh('amphora_cork_stopper', corkGeo, matCork));
    animGroup.add(corkMesh);
    corkGeo.dispose();

    const waxCapGeo = makeSmoothBlob(rCorkTop * 0.98, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.2, scaleX: 1.05, scaleY: 0.34, scaleZ: 1.05, seed: 19
    });
    const waxCap = markNamedPart(makeMesh('amphora_wax_cap', waxCapGeo, matWax));
    waxCap.position.set(0, L.yRim + 0.056 * S, 0);
    animGroup.add(waxCap);
    waxCapGeo.dispose();

    const neckTwineGeo = wrapRibbonOnSurface(
      (y) => evalBodyR(y),
      L.baseY + L.vesselH * 0.79,
      L.baseY + L.vesselH * 0.88,
      { turns: 2.5, samples: 44, thickness: 0.011 * S, width: 0.015 * S, embed: 0.003 * S, profile: 'round' }
    );
    const neckTwine = markNamedPart(makeMesh('amphora_neck_twine', neckTwineGeo, matCord));
    animGroup.add(neckTwine);
    neckTwineGeo.dispose();
  }

  // Asymmetric Hero Accent #1 (always present): braided cord + hanging merchant shipping tag on +X handle
  const tagCordPts = [
    [handleReachX * 0.96, L.baseY + L.vesselH * 0.79, 0.018 * S],
    [handleReachX * 1.05, L.baseY + L.vesselH * 0.75, 0.048 * S],
    [handleReachX * 1.00, L.baseY + L.vesselH * 0.67, 0.062 * S],
    [L.rBelly * 1.04, L.baseY + L.vesselH * 0.58, 0.056 * S]
  ];
  const tagCordGeo = makeTaperedTube(tagCordPts, 0.007 * S, 14, 6, { capEnds: true });
  const tagCord = makeMesh('amphora_tag_cord', tagCordGeo, matCord);
  animGroup.add(tagCord);
  tagCordGeo.dispose();

  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.088 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const tagMesh = markNamedPart(makeMesh('amphora_merchant_tag', tagGeo, matCork));
  tagMesh.position.set(L.rBelly * 1.03, L.baseY + L.vesselH * 0.535, 0.056 * S);
  tagMesh.rotation.set(0.08, 1.18 + (rand() - 0.5) * 0.08, -0.14);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const tagSealGeo = new THREE.CylinderGeometry(0.016 * S, 0.017 * S, 0.009 * S, 10);
  tagSealGeo.rotateX(Math.PI * 0.5);
  const tagSeal = makeMesh('amphora_tag_wax_seal', tagSealGeo, matWax, false);
  tagSeal.position.set(0, -0.014 * S, 0.009 * S);
  tagMesh.add(tagSeal);
  tagSealGeo.dispose();

  // Optional wrought-bronze tripod ring stand, carved octagonal travertine plinth, olive sprig & libation cup
  let plinthMesh = null;
  if (hasStandAndSeal) {
    const octPts = (r) => {
      const pts = [];
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        pts.push([Math.cos(a) * r, Math.sin(a) * r]);
      }
      return pts;
    };

    const plinthBotGeo = makeBeveledExtrude(octPts(L.rPlinth), L.plinthH1, 0.008 * S, {
      axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
    });
    plinthMesh = markNamedPart(makeMesh('amphora_plinth_base', plinthBotGeo, matStone));
    plinthMesh.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthBotGeo.dispose();

    const plinthTopGeo = makeBeveledExtrude(octPts(L.rPlinth - 0.026 * S), L.plinthH2, 0.007 * S, {
      axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
    });
    const plinthTop = makeMesh('amphora_plinth_tier', plinthTopGeo, matStone);
    plinthTop.position.set(0, L.plinthH1 + L.plinthH2 * 0.5, 0);
    animGroup.add(plinthTop);
    plinthTopGeo.dispose();

    // Central carved socket cup cradling the amphora toe
    const cupGeo = makeLatheProfile([
      [0, L.plinthTopY - 0.008 * S],
      [L.rFoot * 1.38, L.plinthTopY - 0.008 * S],
      [L.rFoot * 1.24, L.plinthTopY + 0.042 * S],
      [L.rFoot * 0.96, L.plinthTopY + 0.042 * S],
      [L.rFoot * 0.86, L.plinthTopY + 0.012 * S],
      [0, L.plinthTopY + 0.012 * S]
    ], lodSeg(20, 14), null, 35);
    const cupMesh = makeMesh('amphora_plinth_socket_cup', cupGeo, matBronze);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    // Upper bronze cradle ring encircling the lower belly
    const yRing = L.baseY + L.vesselH * 0.34;
    const rStandRing = evalBodyR(yRing) + 0.014 * S;
    const ringGeo = new THREE.TorusGeometry(rStandRing, 0.015 * S, 10, lodSeg(28, 18));
    ringGeo.rotateX(Math.PI * 0.5);
    const ringMesh = markNamedPart(makeMesh('amphora_tripod_ring', ringGeo, matBronze));
    ringMesh.position.set(0, yRing, 0);
    animGroup.add(ringMesh);
    ringGeo.dispose();

    // 3 wrought-bronze tripod legs + lion-paw feet + lower cross-braces
    const rLegFoot = L.rPlinth - 0.088 * S;
    const legAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, 0.062 * S, 0.008 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

    for (let i = 0; i < legAngles.length; i++) {
      const ang = legAngles[i];
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const legPts = [
        [ca * rStandRing, yRing + 0.010 * S, sa * rStandRing],
        [ca * (rStandRing + 0.036 * S), yRing - 0.055 * S, sa * (rStandRing + 0.036 * S)],
        [ca * (rLegFoot + 0.014 * S), L.plinthTopY + (yRing - L.plinthTopY) * 0.36, sa * (rLegFoot + 0.014 * S)],
        [ca * rLegFoot, L.plinthTopY + 0.016 * S, sa * rLegFoot]
      ];
      const legGeo = makeTaperedTube(legPts, [0.014 * S, 0.015 * S, 0.013 * S, 0.015 * S], 14, 8, {
        profile: 'rect',
        aspect: 1.35,
        normalHint: [ca, 0, sa],
        capEnds: true
      });
      const legMesh = markNamedPart(makeMesh(`amphora_tripod_leg_${i + 1}`, legGeo, matBronze));
      animGroup.add(legMesh);
      legGeo.dispose();

      const paw = makeMesh(`amphora_tripod_paw_${i + 1}`, footGeo, matBronze);
      paw.position.set(ca * rLegFoot, L.plinthTopY + 0.011 * S, sa * rLegFoot);
      paw.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(paw);

      const rivet = makeMesh(`amphora_tripod_rivet_${i + 1}`, rivetGeo, matBronze);
      rivet.position.set(ca * (rStandRing + 0.014 * S), yRing, sa * (rStandRing + 0.014 * S));
      animGroup.add(rivet);

      // Strut brace from leg mid-section to central socket cup
      makeStrutBetween(
        `amphora_tripod_brace_${i + 1}`,
        [ca * (rLegFoot * 0.96), L.plinthTopY + (yRing - L.plinthTopY) * 0.30, sa * (rLegFoot * 0.96)],
        [ca * (L.rFoot * 1.08), L.plinthTopY + 0.026 * S, sa * (L.rFoot * 1.08)],
        0.009 * S,
        matBronze,
        { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
    }
    footGeo.dispose();
    rivetGeo.dispose();

    // Asymmetric Hero Accent #2: miniature terracotta libation cup resting on front-right plinth corner
    const cupX = -L.rPlinth * 0.50;
    const cupZ = L.rPlinth * 0.42;
    const miniCupGeo = makeLatheProfile([
      [0, L.plinthTopY],
      [0.036 * S, L.plinthTopY],
      [0.032 * S, L.plinthTopY + 0.014 * S],
      [0.056 * S, L.plinthTopY + 0.052 * S],
      [0.058 * S, L.plinthTopY + 0.068 * S],
      [0.048 * S, L.plinthTopY + 0.068 * S],
      [0.034 * S, L.plinthTopY + 0.028 * S],
      [0, L.plinthTopY + 0.026 * S]
    ], 16, null, 35);
    const miniCup = markNamedPart(makeMesh('amphora_offering_cup', miniCupGeo, matClay));
    miniCup.position.set(cupX, 0, cupZ);
    animGroup.add(miniCup);
    miniCupGeo.dispose();

    // Asymmetric olive branch sprig tucked into the -X handle collar
    const sprigPts = [
      [-(rBotAttach - 0.008 * S), handleBotY + 0.012 * S, 0.018 * S],
      [-(rBotAttach + 0.048 * S), handleBotY + 0.068 * S, 0.048 * S],
      [-(rBotAttach + 0.072 * S), handleBotY + 0.145 * S, 0.058 * S]
    ];
    const sprigGeo = makeTaperedTube(sprigPts, [0.007 * S, 0.006 * S, 0.004 * S], 10, 6, { capEnds: true });
    const sprigMesh = markNamedPart(makeMesh('amphora_olive_stem', sprigGeo, matLeaf));
    animGroup.add(sprigMesh);
    sprigGeo.dispose();

    const leafGeo = makeSmoothBlob(0.022 * S, {
      wSeg: 8, hSeg: 6, amp: 0.05, freq: 2.2, scaleX: 1.55, scaleY: 0.35, scaleZ: 0.65, seed: 31
    });
    const leafAnchors = [
      [-(rBotAttach + 0.036 * S), handleBotY + 0.058 * S, 0.052 * S, 0.4, 0.5, 0.35],
      [-(rBotAttach + 0.062 * S), handleBotY + 0.095 * S, 0.042 * S, -0.2, 0.8, 0.65],
      [-(rBotAttach + 0.058 * S), handleBotY + 0.125 * S, 0.068 * S, 0.3, -0.4, 0.45],
      [-(rBotAttach + 0.078 * S), handleBotY + 0.155 * S, 0.058 * S, 0.1, 0.2, 0.85]
    ];
    for (let li = 0; li < leafAnchors.length; li++) {
      const [lx, ly, lz, rx, ry, rz] = leafAnchors[li];
      const leaf = makeMesh(`amphora_olive_leaf_${li + 1}`, leafGeo, matLeaf);
      leaf.position.set(lx, ly, lz);
      leaf.rotation.set(rx, ry, rz);
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.yRim + (hasCorkStopper ? 0.068 * S : 0.004 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.yMouthBottom + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_amphora_vessel',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  if (plinthMesh) {
    addAutoCollider(plinthMesh, {
      name: 'col_amphora_plinth',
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