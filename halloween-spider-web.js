// Asset: halloween_spider_web | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'halloween_spider_web',
  name: 'Halloween Spider Web',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'seasonal_decor', 'night_glow_accent', 'customizable_colorway'],
  sceneTags: ['halloween', 'spider_web', 'holiday', 'spooky', 'pumpkin', 'arch', 'diorama'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Gothic apex finial perch for bats, ravens, or floating holiday wisps',
    interior_socket: 'Center web hub mount for hanging charms, runes, or mini props',
    slot_1: 'Right-side wrought-iron hook for suspending a mini lantern or candy pail'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_pumpkin',
      options: ['classic_pumpkin', 'haunted_violet', 'moonlit_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    archWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 1.0,
      max: 1.6,
      step: 0.1
    },
    webRings: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasSpider: {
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
      label: 'Classic Pumpkin Web',
      values: { colorway: 'classic_pumpkin', accentColor: '', archWidth: 1.25, webRings: 4, hasSpider: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Frame',
      values: { colorway: 'moonlit_crypt', accentColor: '', archWidth: 1.0, webRings: 3, hasSpider: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Haunted Arch',
      values: { colorway: 'haunted_violet', accentColor: '', archWidth: 1.6, webRings: 6, hasSpider: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Glow Web',
      values: { colorway: 'haunted_violet', accentColor: '#FF9E2C', archWidth: 1.3, webRings: 5, hasSpider: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Cobweb',
      values: { colorway: 'classic_pumpkin', accentColor: '#00E5FF', archWidth: 1.45, webRings: 4, hasSpider: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'halloween_jack_o_lantern',
    'spooky_wrought_iron_lantern',
    'witch_cauldron_prop',
    'haunted_tombstone_plinth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, sat, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_pumpkin', 'haunted_violet', 'moonlit_crypt'], 'classic_pumpkin');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const archWidth = clamp(options.archWidth, 1.0, 1.6, 1.25);
  const webRings = clampInt(options.webRings, 3, 6, 4);
  const hasSpider = options.hasSpider !== undefined ? Boolean(options.hasSpider) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, archWidth, webRings, hasSpider, nightMode, scale: scaleVal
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
    classic_pumpkin: {
      stone: '#6B707C',
      wood: '#5C3D28',
      silk: '#F3EFE6',
      iron: '#363C46',
      brass: '#D4A24C',
      pumpkin: '#E67324',
      gourd: '#F2DEC0',
      spider: '#2E2A38',
      spiderStripe: '#C93B4B',
      glow: '#FF9E2C'
    },
    haunted_violet: {
      stone: '#5E5870',
      wood: '#45314B',
      silk: '#ECE6F8',
      iron: '#2E2B3D',
      brass: '#C99B52',
      pumpkin: '#D96B2B',
      gourd: '#9B7BC4',
      spider: '#241E33',
      spiderStripe: '#A855F7',
      glow: '#FF3B6B'
    },
    moonlit_crypt: {
      stone: '#626D7A',
      wood: '#3E464F',
      silk: '#E8F2F8',
      iron: '#2D343E',
      brass: '#9FB0C2',
      pumpkin: '#D9863B',
      gourd: '#D9E4EC',
      spider: '#232A34',
      spiderStripe: '#38BDF8',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_pumpkin;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const archW = archWidth * S;
  const archHalfW = archW * 0.5;
  const archH = 1.48 * S;
  const plinthW = archW + 0.34 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.46 * S;
  const capH = 0.046 * S;
  const plinthTopY = plinthH + capH;
  const archTopY = plinthTopY + archH;
  const hubX = 0.05 * S;
  const hubY = plinthTopY + archH * 0.56;
  const hubZ = 0;
  const spiderDropLen = 0.24 * S;
  const rSpiderBody = 0.072 * S;
  const rSpiderHead = 0.048 * S;
  const rPumpkin = 0.105 * S;
  const rGourd = 0.074 * S;

  const L = strictLayout({
    S, archW, archHalfW, archH,
    plinthW, plinthH, plinthD, capH, plinthTopY, archTopY,
    hubX, hubY, hubZ, spiderDropLen, rSpiderBody, rSpiderHead, rPumpkin, rGourd,
    webRings, hasSpider
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_web_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matWood = makeMat('mat_web_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'bark'
  });
  const matSilk = makeMat('mat_web_silk', 'primary_surface', {
    color: pal.silk, roughness: 0.50, metalness: 0.04, microKind: 'cloth'
  });
  const matIron = makeMat('mat_web_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_web_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matPumpkin = makeMat('mat_web_pumpkin', 'organic_skin', {
    color: pal.pumpkin, roughness: 0.44, metalness: 0.04
  });
  const matGourd = makeMat('mat_web_gourd', 'organic_skin', {
    color: pal.gourd, roughness: 0.48, metalness: 0.03
  });
  const matSpider = makeMat('mat_web_spider', 'organic_skin', {
    color: pal.spider, roughness: 0.36, metalness: 0.06
  });
  const matSpiderStripe = makeMat('mat_web_spider_stripe', 'secondary_trim', {
    color: pal.spiderStripe, roughness: 0.32, metalness: 0.08
  });
  const matDew = makeMat('mat_web_dew', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.78, depthWrite: false
  });
  const matGlow = makeMat('mat_web_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_pumpkin;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_web_stone) matByName.mat_web_stone.color.set(p.stone);
    if (matByName.mat_web_wood) matByName.mat_web_wood.color.set(p.wood);
    if (matByName.mat_web_silk) matByName.mat_web_silk.color.set(p.silk);
    if (matByName.mat_web_iron) matByName.mat_web_iron.color.set(p.iron);
    if (matByName.mat_web_brass) matByName.mat_web_brass.color.set(p.brass);
    if (matByName.mat_web_pumpkin) matByName.mat_web_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_web_gourd) matByName.mat_web_gourd.color.set(p.gourd);
    if (matByName.mat_web_spider) matByName.mat_web_spider.color.set(p.spider);
    if (matByName.mat_web_spider_stripe) matByName.mat_web_spider_stripe.color.set(p.spiderStripe);
    if (matByName.mat_web_glow) {
      matByName.mat_web_glow.color.set(gHex);
      setDayEmissive(matByName.mat_web_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_web_glow, gHex, 1.45);
    }
  });

  const evalArchPoint = (sx, t) => {
    const u = sat(t);
    const x = sx * L.archHalfW * (Math.cos(u * Math.PI * 0.5) + 0.10 * Math.sin(u * Math.PI));
    const y = L.plinthTopY - 0.025 * S + (L.archH + 0.025 * S) * Math.sin(u * Math.PI * 0.5);
    const z = Math.sin(u * Math.PI * 2.0) * 0.024 * S * sx;
    return [x, y, z];
  };

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.93
  });
  const plinthMesh = markNamedPart(makeMesh('web_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const capGeo = makeRoundedBox(L.plinthW - 0.06 * S, L.capH, L.plinthD - 0.06 * S, 0.014 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.96
  });
  const capMesh = markNamedPart(makeMesh('web_plinth_cap', capGeo, matStone));
  capMesh.position.set(0, L.plinthH + L.capH * 0.5, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const stoneBlobGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.065 * S, {
    wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.6, scaleX: 1.35, scaleY: 0.58, scaleZ: 1.15, seed: 11
  })));
  const stonePlacements = [
    [-L.archHalfW * 0.88, 0.145 * S, 0.95],
    [L.archHalfW * 0.86, -0.135 * S, 1.05],
    [-L.archHalfW * 0.32, -0.15 * S, 0.85],
    [L.archHalfW * 0.34, -0.145 * S, 0.92],
    [-L.archHalfW * 0.94, -0.12 * S, 0.78],
    [L.archHalfW * 0.92, 0.13 * S, 0.82]
  ];
  for (const [idx, [sxPos, szPos, sc]] of stonePlacements.entries()) {
    const cobble = makeMesh(`web_cobble_${idx + 1}`, stoneBlobGeo, matStone);
    cobble.position.set(sxPos, L.plinthTopY + 0.016 * S * sc, szPos);
    cobble.scale.set(sc, sc, sc);
    cobble.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
    animGroup.add(cobble);
  }
  stoneBlobGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_web_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2618';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#8B5A32';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(44, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3B2618';
    ctx2d.beginPath();
    ctx2d.arc(50, h * 0.46, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPOOKY WEB', w * 0.56, h * 0.52, w - 92);
  }, { width: 256, height: 96, roughness: 0.58, metalness: 0.12 });
  mountSurfaceDecal('web_front_plaque', plinthMesh, matPlaqueDecal, [0.34 * S, 0.10 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const postMeshes = [];
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.056 * S, 0.135 * S, 0.014 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [1, -1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const postPts = [];
    const postRads = [];
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      postPts.push(evalArchPoint(sx, t));
      postRads.push((0.056 - 0.022 * t) * S);
    }
    const postGeo = makeTaperedTube(postPts, postRads, 16, 10);
    const postMesh = markNamedPart(makeMesh(`web_arch_post_${tag}`, postGeo, matWood));
    animGroup.add(postMesh);
    postMeshes.push(postMesh);
    postGeo.dispose();

    const collar = makeMesh(`web_post_collar_${tag}`, collarGeo, matIron);
    collar.position.set(sx * L.archHalfW, L.plinthTopY + 0.022 * S, 0);
    animGroup.add(collar);

    const rivetF = makeMesh(`web_collar_rivet_${tag}_f`, rivetGeo, matBrass);
    rivetF.position.set(sx * L.archHalfW, L.plinthTopY + 0.022 * S, 0.068 * S);
    animGroup.add(rivetF);

    const rivetB = makeMesh(`web_collar_rivet_${tag}_b`, rivetGeo, matBrass);
    rivetB.position.set(sx * L.archHalfW, L.plinthTopY + 0.022 * S, -0.068 * S);
    animGroup.add(rivetB);

    const braceStart = evalArchPoint(sx, 0.24);
    const braceEnd = [sx * (L.archHalfW - 0.04 * S), L.plinthTopY - 0.01 * S, -L.plinthD * 0.34];
    makeStrutBetween(`web_rear_brace_${tag}`, braceStart, braceEnd, [0.016 * S, 0.018 * S], matIron, {
      embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });
  }
  collarGeo.dispose();
  rivetGeo.dispose();

  const leftBranchRoot = evalArchPoint(1, 0.60);
  const branchPts = [
    leftBranchRoot,
    [leftBranchRoot[0] + 0.14 * S, leftBranchRoot[1] + 0.09 * S, -0.02 * S],
    [leftBranchRoot[0] + 0.24 * S, leftBranchRoot[1] + 0.22 * S, -0.05 * S],
    [leftBranchRoot[0] + 0.28 * S, leftBranchRoot[1] + 0.30 * S, -0.04 * S]
  ];
  const branchGeo = makeTaperedTube(branchPts, [0.032 * S, 0.024 * S, 0.015 * S, 0.008 * S], 10, 8);
  const branchMesh = markNamedPart(makeMesh('web_gnarled_branch_l', branchGeo, matWood));
  animGroup.add(branchMesh);
  branchGeo.dispose();

  const rightHookRoot = evalArchPoint(-1, 0.66);
  const hookPts = [
    rightHookRoot,
    [rightHookRoot[0] - 0.12 * S, rightHookRoot[1] + 0.04 * S, 0.01 * S],
    [rightHookRoot[0] - 0.20 * S, rightHookRoot[1] - 0.03 * S, 0.02 * S],
    [rightHookRoot[0] - 0.16 * S, rightHookRoot[1] - 0.10 * S, 0.02 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, [0.014 * S, 0.012 * S, 0.011 * S, 0.009 * S], 12, 8);
  const hookMesh = markNamedPart(makeMesh('web_iron_hook_r', hookGeo, matIron));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const apexClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.08 * S, 0.10 * S, 0.016 * S, 2, 2.5));
  const apexClamp = markNamedPart(makeMesh('web_apex_clamp', apexClampGeo, matIron));
  apexClamp.position.set(0, L.archTopY - 0.015 * S, 0);
  animGroup.add(apexClamp);
  apexClampGeo.dispose();

  const finialPts = [
    [-0.032 * S, 0],
    [-0.055 * S, 0.06 * S],
    [-0.020 * S, 0.09 * S],
    [0, 0.18 * S],
    [0.020 * S, 0.09 * S],
    [0.055 * S, 0.06 * S],
    [0.032 * S, 0]
  ];
  const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finialPts, 0.026 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
  }));
  const finialMesh = markNamedPart(makeMesh('web_apex_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.archTopY + 0.012 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const apexGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const apexGem = makeMesh('web_apex_gem', apexGemGeo, matGlow, false);
  apexGem.position.set(0, L.archTopY - 0.015 * S, 0.056 * S);
  animGroup.add(apexGem);
  apexGemGeo.dispose();

  const anchors = [
    evalArchPoint(1, 0.99),
    evalArchPoint(1, 0.72),
    evalArchPoint(1, 0.42),
    evalArchPoint(1, 0.14),
    [0.02 * S, L.plinthTopY - 0.012 * S, 0],
    evalArchPoint(-1, 0.14),
    evalArchPoint(-1, 0.42),
    evalArchPoint(-1, 0.72)
  ];
  const hubPt = [L.hubX, L.hubY, L.hubZ];

  const lerpPt = (a, b, t) => [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t
  ];

  for (let i = 0; i < anchors.length; i++) {
    const aPt = anchors[i];
    const midPt = lerpPt(hubPt, aPt, 0.5);
    midPt[2] += (i % 2 === 0 ? 0.006 : -0.006) * S;
    const spokeGeo = makeTaperedTube([hubPt, midPt, aPt], [0.0085 * S, 0.0075 * S, 0.011 * S], 6, 6);
    const spokeMesh = makeMesh(`web_spoke_${i + 1}`, spokeGeo, matSilk);
    animGroup.add(spokeMesh);
    spokeGeo.dispose();
  }

  const hubKnotGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, seed: 4 });
  const hubKnot = markNamedPart(makeMesh('web_hub_knot', hubKnotGeo, matSilk));
  hubKnot.position.set(L.hubX, L.hubY, L.hubZ);
  animGroup.add(hubKnot);
  hubKnotGeo.dispose();

  const dewGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.04, freq: 2.0, scaleY: 1.35, seed: 9 });
  let dewIdx = 0;
  for (let rIdx = 1; rIdx <= L.webRings; rIdx++) {
    const frac = 0.16 + (rIdx / (L.webRings + 0.45)) * 0.74;
    const ringPts = [];
    for (let i = 0; i < anchors.length; i++) {
      const pA = lerpPt(hubPt, anchors[i], frac);
      const pB = lerpPt(hubPt, anchors[(i + 1) % anchors.length], frac);
      const pMidRaw = lerpPt(pA, pB, 0.5);
      const pMid = lerpPt(hubPt, pMidRaw, 0.87);
      ringPts.push(pA, pMid);
      if ((rIdx + i) % 3 === 0 && dewIdx < 8) {
        dewIdx++;
        const dew = makeMesh(`web_dewdrop_${dewIdx}`, dewGeo, matDew, false);
        dew.position.set(pMid[0], pMid[1] - 0.008 * S, pMid[2] + 0.006 * S);
        animGroup.add(dew);
      }
    }
    const ringGeo = makeTaperedTube(ringPts, 0.0068 * S, 24, 6, { closed: true });
    const ringMesh = markNamedPart(makeMesh(`web_silk_ring_${rIdx}`, ringGeo, matSilk));
    animGroup.add(ringMesh);
    ringGeo.dispose();
  }
  dewGeo.dispose();

  if (L.hasSpider) {
    const spiderPivot = markNamedPart(mountPivotAtLocal('spider_pivot', animGroup, [L.hubX, L.hubY, L.hubZ], {
      role: 'pendulum_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-25, 25], z: [-25, 25] },
      idleMotion: { swayAmpDeg: 6, swayHz: 0.65 }
    }));
    const spiderOffset = makeOffsetGroup(spiderPivot, 'spider_sway_offset', { rot: [0, 0, 0.05] });

    makeStrutBetween('spider_silk_line', [0, 0, 0], [0, -L.spiderDropLen, 0.028 * S], 0.0045 * S, matSilk, {
      embed: 0.012 * S, radialSeg: 6, parent: spiderOffset
    });

    const spY = -L.spiderDropLen - L.rSpiderBody * 0.72;
    const spZ = 0.028 * S;

    const abGeo = makeSmoothBlob(L.rSpiderBody, {
      wSeg: 14, hSeg: 10, amp: 0.03, freq: 2.2, scaleX: 1.05, scaleY: 1.15, scaleZ: 0.96, seed: 21
    });
    const abMesh = markNamedPart(makeMesh('spider_abdomen', abGeo, matSpider));
    abMesh.position.set(0, spY, spZ);
    spiderOffset.add(abMesh);
    abGeo.dispose();

    const stripeGeo = makeRoundedBox(L.rSpiderBody * 1.48, 0.022 * S, L.rSpiderBody * 1.42, 0.009 * S, 2, 2.4);
    const stripeMesh = makeMesh('spider_abdomen_stripe', stripeGeo, matSpiderStripe);
    stripeMesh.position.set(0, spY + 0.010 * S, spZ);
    spiderOffset.add(stripeMesh);
    stripeGeo.dispose();

    const headY = spY - L.rSpiderBody * 0.96;
    const headZ = spZ + 0.022 * S;
    const headGeo = makeSmoothBlob(L.rSpiderHead, {
      wSeg: 12, hSeg: 10, amp: 0.02, freq: 2.0, scaleX: 1.08, scaleY: 0.92, scaleZ: 1.02, seed: 22
    });
    const headMesh = markNamedPart(makeMesh('spider_head', headGeo, matSpider));
    headMesh.position.set(0, headY, headZ);
    spiderOffset.add(headMesh);
    headGeo.dispose();

    const eyeMainGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
    const eyeSubGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const eyeM = makeMesh(`spider_eye_main_${side}`, eyeMainGeo, matGlow, false);
      eyeM.position.set(sx * 0.018 * S, headY - 0.006 * S, headZ + L.rSpiderHead * 0.86);
      spiderOffset.add(eyeM);

      const eyeS = makeMesh(`spider_eye_sub_${side}`, eyeSubGeo, matGlow, false);
      eyeS.position.set(sx * 0.036 * S, headY + 0.006 * S, headZ + L.rSpiderHead * 0.72);
      spiderOffset.add(eyeS);
    }
    eyeMainGeo.dispose();
    eyeSubGeo.dispose();

    const legConfigs = [
      { dy: 0.020, kneeX: 0.115, kneeY: 0.068, footX: 0.145, footY: -0.012, zOff: 0.022 },
      { dy: 0.008, kneeX: 0.132, kneeY: 0.038, footX: 0.165, footY: -0.052, zOff: 0.008 },
      { dy: -0.004, kneeX: 0.128, kneeY: 0.005, footX: 0.155, footY: -0.088, zOff: -0.008 },
      { dy: -0.016, kneeX: 0.110, kneeY: -0.028, footX: 0.130, footY: -0.115, zOff: -0.022 }
    ];
    for (const sx of [1, -1]) {
      const side = sx > 0 ? 'l' : 'r';
      for (const [li, cfg] of legConfigs.entries()) {
        const legPts = [
          [sx * L.rSpiderHead * 0.62, headY + cfg.dy * S, headZ + cfg.zOff * S],
          [sx * cfg.kneeX * S, headY + cfg.kneeY * S, headZ + cfg.zOff * 1.4 * S],
          [sx * cfg.footX * S, headY + cfg.footY * S, headZ + cfg.zOff * 1.1 * S]
        ];
        const legGeo = makeTaperedTube(legPts, [0.012 * S, 0.010 * S, 0.0065 * S], 8, 6);
        const legMesh = makeMesh(`spider_leg_${side}_${li + 1}`, legGeo, matSpider);
        spiderOffset.add(legMesh);
        legGeo.dispose();
      }
    }
  }

  const pumpX = L.archHalfW * 0.56;
  const pumpZ = 0.075 * S;
  const pumpY = L.plinthTopY + L.rPumpkin * 0.72;
  const pumpGeo = makeSmoothBlob(L.rPumpkin, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 5.0, scaleX: 1.15, scaleY: 0.82, scaleZ: 1.12, seed: 31
  });
  const pumpMesh = markNamedPart(makeMesh('web_mini_pumpkin', pumpGeo, matPumpkin));
  pumpMesh.position.set(pumpX, pumpY, pumpZ);
  pumpMesh.rotation.y = -0.25;
  animGroup.add(pumpMesh);
  pumpGeo.dispose();

  const stemGeo = makeTaperedTube([
    [pumpX, pumpY + L.rPumpkin * 0.62, pumpZ],
    [pumpX + 0.012 * S, pumpY + L.rPumpkin * 0.98, pumpZ - 0.008 * S],
    [pumpX + 0.032 * S, pumpY + L.rPumpkin * 1.14, pumpZ - 0.018 * S]
  ], [0.016 * S, 0.012 * S, 0.007 * S], 8, 6);
  const stemMesh = makeMesh('web_pumpkin_stem', stemGeo, matWood);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const pEyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  for (const sx of [-1, 1]) {
    const pEye = makeMesh(`web_pumpkin_eye_${sx > 0 ? 'l' : 'r'}`, pEyeGeo, matGlow, false);
    pEye.position.set(pumpX + sx * 0.034 * S, pumpY + 0.014 * S, pumpZ + L.rPumpkin * 1.02);
    pEye.scale.set(1.0, 0.85, 0.55);
    animGroup.add(pEye);
  }
  pEyeGeo.dispose();

  const pGrinGeo = makeRoundedBox(0.068 * S, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.5);
  const pGrin = makeMesh('web_pumpkin_grin', pGrinGeo, matGlow, false);
  pGrin.position.set(pumpX, pumpY - 0.024 * S, pumpZ + L.rPumpkin * 1.02);
  animGroup.add(pGrin);
  pGrinGeo.dispose();

  const gourdX = -L.archHalfW * 0.58;
  const gourdZ = 0.085 * S;
  const gourdY = L.plinthTopY + L.rGourd * 0.76;
  const gourdGeo = makeSmoothBlob(L.rGourd, {
    wSeg: 12, hSeg: 8, amp: 0.06, freq: 4.5, scaleX: 1.08, scaleY: 0.88, scaleZ: 1.08, seed: 37
  });
  const gourdMesh = markNamedPart(makeMesh('web_mini_gourd', gourdGeo, matGourd));
  gourdMesh.position.set(gourdX, gourdY, gourdZ);
  gourdMesh.rotation.y = 0.35;
  animGroup.add(gourdMesh);
  gourdGeo.dispose();

  const gStemGeo = makeTaperedTube([
    [gourdX, gourdY + L.rGourd * 0.66, gourdZ],
    [gourdX - 0.014 * S, gourdY + L.rGourd * 1.05, gourdZ - 0.006 * S]
  ], [0.012 * S, 0.006 * S], 6, 6);
  const gStemMesh = makeMesh('web_gourd_stem', gStemGeo, matWood);
  animGroup.add(gStemMesh);
  gStemGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.archTopY + 0.19 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [L.hubX, L.hubY, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [rightHookRoot[0] - 0.16 * S, rightHookRoot[1] - 0.11 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, capMesh], {
    name: 'col_web_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(postMeshes, {
    name: 'col_web_arch',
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