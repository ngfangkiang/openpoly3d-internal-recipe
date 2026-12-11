// Asset: wood_shavings_pile | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted carpentry sawdust mound with helical planed wood curls, timber offcuts, and optional hand plane.
// Interactive Prop (static_diorama) · PBR Roughness Ladder · Day/Night Resin Glow

export const meta = {
  id: 'wood_shavings_pile',
  name: 'Wood Shavings Pile',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_resource', 'customizable_colorway'],
  sceneTags: ['woodworking', 'carpentry', 'wood', 'shavings', 'sawdust', 'workshop', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the wood shavings mound for placing small workshop tools or pickups',
    slot_1: 'Flat timber offcut surface on the flank for resting small carpentry accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fresh_pine',
      options: ['fresh_pine', 'warm_cedar', 'dark_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pileSpread: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    curlCount: {
      type: 'number',
      group: 'structure',
      default: 12,
      min: 6,
      max: 16,
      step: 2
    },
    hasPlaneTool: {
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
      label: 'Fresh Pine Workshop Pile',
      values: { colorway: 'fresh_pine', accentColor: '', pileSpread: 1.0, curlCount: 12, hasPlaneTool: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sawdust Heap',
      values: { colorway: 'fresh_pine', accentColor: '', pileSpread: 0.75, curlCount: 6, hasPlaneTool: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cedar Shavings Mound',
      values: { colorway: 'warm_cedar', accentColor: '', pileSpread: 1.35, curlCount: 16, hasPlaneTool: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Walnut Evening Bench Pile',
      values: { colorway: 'dark_walnut', accentColor: '#FF9E2C', pileSpread: 1.05, curlCount: 14, hasPlaneTool: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Cedar Scrap Scatter',
      values: { colorway: 'warm_cedar', accentColor: '#00E5FF', pileSpread: 1.20, curlCount: 10, hasPlaneTool: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'carpenter_workbench',
    'stacked_timber_planks',
    'workshop_broom_dustpan',
    'wooden_tool_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fresh_pine', 'warm_cedar', 'dark_walnut'], 'fresh_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileSpread = clamp(options.pileSpread, 0.75, 1.35, 1.0);
  const curlCount = clampInt(options.curlCount, 6, 16, 12);
  const hasPlaneTool = options.hasPlaneTool !== undefined ? Boolean(options.hasPlaneTool) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileSpread, curlCount, hasPlaneTool, nightMode, scale: scaleVal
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
    fresh_pine: {
      sawdust: '#DFC293',
      shavingLight: '#F3DFB6',
      shavingWarm: '#D6A96E',
      timber: '#B7834D',
      bark: '#6E4726',
      planeWood: '#8E5330',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      resin: '#FF9E2C'
    },
    warm_cedar: {
      sawdust: '#C99668',
      shavingLight: '#E8BD8C',
      shavingWarm: '#C47E4D',
      timber: '#A25F38',
      bark: '#5B3420',
      planeWood: '#733D22',
      steel: '#B2BECB',
      brass: '#E0AE52',
      resin: '#FFB347'
    },
    dark_walnut: {
      sawdust: '#8F6A4A',
      shavingLight: '#C59F76',
      shavingWarm: '#9C704C',
      timber: '#6B4830',
      bark: '#3F291B',
      planeWood: '#523421',
      steel: '#9DAAB8',
      brass: '#CFA049',
      resin: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.fresh_pine;
  const resinHex = resolveHex(accentColor, pal.resin);

  const S = scaleVal;
  const rApron = 0.54 * pileSpread * S;
  const apronH = 0.024 * S;
  const rMound = 0.41 * pileSpread * S;
  const moundH = 0.30 * S;
  const offcut1W = 0.24 * S;
  const offcut1H = 0.068 * S;
  const offcut1D = 0.13 * S;
  const offcut1X = -0.34 * pileSpread * S;
  const offcut1Z = 0.20 * pileSpread * S;
  const offcut1TopY = apronH + offcut1H + 0.004 * S;
  const planeLen = 0.25 * S;
  const planeW = 0.082 * S;
  const planeH = 0.056 * S;
  const L = strictLayout({
    S,
    pileSpread,
    curlCount,
    rApron,
    apronH,
    rMound,
    moundH,
    offcut1W,
    offcut1H,
    offcut1D,
    offcut1X,
    offcut1Z,
    offcut1TopY,
    planeLen,
    planeW,
    planeH
  });

  const matSawdust = makeMat('mat_sawdust', 'wood_natural', {
    color: pal.sawdust,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.65,
    weathering: roleProfile.weatheringPreset
  });
  const matShavingLight = makeMat('mat_shaving_light', 'primary_surface', {
    color: pal.shavingLight,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.35
  });
  const matShavingWarm = makeMat('mat_shaving_warm', 'wood_natural', {
    color: pal.shavingWarm,
    roughness: 0.75,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.40
  });
  const matTimber = makeMat('mat_timber_offcut', 'wood_natural', {
    color: pal.timber,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.50
  });
  const matBark = makeMat('mat_bark_trim', 'secondary_trim', {
    color: pal.bark,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark',
    normalScale: 0.65
  });
  const matPlaneWood = makeMat('mat_plane_wood', 'wood_natural', {
    color: pal.planeWood,
    roughness: 0.52,
    metalness: 0.04,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.35
  });
  const matSteel = makeMat('mat_plane_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_plane_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_oil_glass', 'glass_clear', {
    color: '#DDF2FA',
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matResinGlow = makeMat('mat_resin_glow', 'emissive_core', {
    color: resinHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: resinHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: resinHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: resinHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fresh_pine;
    const gHex = rHex(applied.accentColor, p.resin);
    if (matByName.mat_sawdust) matByName.mat_sawdust.color.set(p.sawdust);
    if (matByName.mat_shaving_light) matByName.mat_shaving_light.color.set(p.shavingLight);
    if (matByName.mat_shaving_warm) matByName.mat_shaving_warm.color.set(p.shavingWarm);
    if (matByName.mat_timber_offcut) matByName.mat_timber_offcut.color.set(p.timber);
    if (matByName.mat_bark_trim) matByName.mat_bark_trim.color.set(p.bark);
    if (matByName.mat_plane_wood) matByName.mat_plane_wood.color.set(p.planeWood);
    if (matByName.mat_plane_steel) matByName.mat_plane_steel.color.set(p.steel);
    if (matByName.mat_plane_brass) matByName.mat_plane_brass.color.set(p.brass);
    if (matByName.mat_resin_glow) {
      matByName.mat_resin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_resin_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_resin_glow, gHex, 1.35);
    }
  });

  const apronPts = [];
  const apronSegs = 20;
  for (let i = 0; i < apronSegs; i++) {
    const a = (i / apronSegs) * Math.PI * 2;
    const wave = 1.0 + 0.14 * Math.sin(a * 3.0 + 0.4) + 0.08 * Math.cos(a * 5.0 - 0.7);
    apronPts.push([Math.cos(a) * L.rApron * wave, Math.sin(a) * L.rApron * wave * 0.92]);
  }
  const apronGeo = makeBeveledExtrude(apronPts, L.apronH, 0.008 * S, {
    axis: 'y',
    cornerRadius: 0.04 * S,
    bevelSegments: 2
  });
  const apronMesh = markNamedPart(makeMesh('sawdust_apron', apronGeo, matSawdust));
  apronMesh.position.set(0, L.apronH * 0.5 + 0.008 * S, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const moundProfile = [
    [0, 0],
    [L.rMound, 0],
    [L.rMound * 0.94, L.moundH * 0.18],
    [L.rMound * 0.76, L.moundH * 0.46],
    [L.rMound * 0.50, L.moundH * 0.76],
    [L.rMound * 0.24, L.moundH * 0.94],
    [0, L.moundH]
  ];
  const moundGeo = makeLatheProfile(moundProfile, 22, [1.08, 1.0, 0.95]);
  const moundMesh = markNamedPart(makeMesh('sawdust_mound_main', moundGeo, matSawdust));
  moundMesh.position.set(-0.02 * S, 0.008 * S, -0.01 * S);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const driftSpecs = [
    { name: 'sawdust_drift_front_r', r: 0.19 * L.pileSpread * S, sx: 1.25, sy: 0.54, sz: 0.95, x: 0.20 * L.pileSpread * S, z: 0.16 * L.pileSpread * S, ry: 0.45, seed: 11 },
    { name: 'sawdust_drift_back_l', r: 0.21 * L.pileSpread * S, sx: 1.12, sy: 0.58, sz: 1.08, x: -0.18 * L.pileSpread * S, z: -0.17 * L.pileSpread * S, ry: -0.6, seed: 23 },
    { name: 'sawdust_drift_back_r', r: 0.17 * L.pileSpread * S, sx: 1.18, sy: 0.50, sz: 0.92, x: 0.19 * L.pileSpread * S, z: -0.16 * L.pileSpread * S, ry: 0.85, seed: 37 }
  ];
  for (const d of driftSpecs) {
    const dGeo = makeSmoothBlob(d.r, {
      wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.6,
      scaleX: d.sx, scaleY: d.sy, scaleZ: d.sz, seed: d.seed
    });
    const dMesh = makeMesh(d.name, dGeo, matSawdust);
    dMesh.position.set(d.x, d.r * d.sy * 0.65 + 0.012 * S, d.z);
    dMesh.rotation.y = d.ry;
    animGroup.add(dMesh);
    dGeo.dispose();
  }

  const makeCurlGeo = (turns, rStart, rEnd, pitchY, widthBase) => {
    const pts = [];
    const radii = [];
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const ang = t * Math.PI * 2 * turns;
      const rad = rStart + (rEnd - rStart) * t;
      const x = Math.cos(ang) * rad;
      const z = Math.sin(ang) * rad;
      const y = (t - 0.5) * pitchY + Math.sin(t * Math.PI) * 0.008 * S;
      pts.push([x, y, z]);
      const endFade = Math.sin(Math.min(1, Math.max(0.08, t)) * Math.PI);
      radii.push(widthBase * (0.55 + 0.55 * endFade));
    }
    return makeTaperedTube(pts, radii, 16, 6, {
      profile: 'ribbon',
      aspect: 0.24,
      normalHint: [0, 1, 0],
      twistDeg: 28
    });
  };

  const curlGeoA = makeCurlGeo(1.45, 0.056 * S, 0.018 * S, 0.048 * S, 0.019 * S);
  const curlGeoB = makeCurlGeo(1.75, 0.048 * S, 0.014 * S, 0.058 * S, 0.017 * S);
  const curlGeoC = makeCurlGeo(1.25, 0.064 * S, 0.024 * S, 0.038 * S, 0.021 * S);
  const curlGeos = [curlGeoA, curlGeoB, curlGeoC];

  for (let i = 0; i < L.curlCount; i++) {
    const goldenAngle = i * 2.399963 + 0.35;
    const tier = i < 4 ? 0.34 : (i < 10 ? 0.68 : 0.94);
    const rad = L.rMound * tier * (0.86 + rand() * 0.22);
    const cx = Math.cos(goldenAngle) * rad * 1.04 - 0.01 * S;
    const cz = Math.sin(goldenAngle) * rad * 0.94;
    const normR = Math.min(1.0, Math.hypot(cx, cz) / Math.max(0.001, L.rMound * 1.06));
    const surfaceY = Math.max(L.apronH + 0.016 * S, L.moundH * Math.pow(1.0 - normR * normR, 0.72) + 0.014 * S);

    const geo = curlGeos[i % curlGeos.length];
    const mat = i % 3 === 0 ? matShavingWarm : matShavingLight;
    const curl = makeMesh(`wood_curl_${i + 1}`, geo, mat);
    curl.position.set(cx, surfaceY, cz);
    const slopeTilt = normR * 0.55;
    curl.rotation.set(
      Math.sin(goldenAngle) * slopeTilt + (rand() - 0.5) * 0.35,
      goldenAngle + rand() * 1.2,
      -Math.cos(goldenAngle) * slopeTilt + (rand() - 0.5) * 0.35
    );
    const cScale = 0.85 + rand() * 0.34;
    curl.scale.set(cScale, cScale, cScale);
    animGroup.add(curl);
  }
  curlGeoA.dispose();
  curlGeoB.dispose();
  curlGeoC.dispose();

  const offcut1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.offcut1W, L.offcut1H, L.offcut1D, 0.010 * S, 2, 2.35, 0.97));
  const offcut1Mesh = markNamedPart(makeMesh('timber_offcut_main', offcut1Geo, matTimber));
  offcut1Mesh.position.set(L.offcut1X, L.apronH + L.offcut1H * 0.5 + 0.004 * S, L.offcut1Z);
  offcut1Mesh.rotation.y = 0.38;
  animGroup.add(offcut1Mesh);
  offcut1Geo.dispose();

  const barkStripGeo = makeRoundedBox(L.offcut1W * 0.98, L.offcut1H * 0.84, 0.016 * S, 0.005 * S, 1, 2.5);
  const barkStrip = makeMesh('timber_offcut_bark_edge', barkStripGeo, matBark);
  barkStrip.position.set(
    L.offcut1X - Math.sin(0.38) * (L.offcut1D * 0.5 + 0.002 * S),
    L.apronH + L.offcut1H * 0.48 + 0.004 * S,
    L.offcut1Z + Math.cos(0.38) * (L.offcut1D * 0.5 + 0.002 * S)
  );
  barkStrip.rotation.y = 0.38;
  animGroup.add(barkStrip);
  barkStripGeo.dispose();

  const matMarkDecal = makeCanvasDecal('mat_carpenter_mark_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(72, 46, 24, 0.55)';
    ctx2d.lineWidth = 3;
    for (let y = 16; y < h; y += 22) {
      ctx2d.beginPath();
      ctx2d.moveTo(8, y);
      ctx2d.bezierCurveTo(w * 0.35, y - 5, w * 0.65, y + 5, w - 8, y);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#2E2A26';
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([10, 6]);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.68, 10);
    ctx2d.lineTo(w * 0.68, h - 10);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#2E2A26';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CUT 12cm', w * 0.35, h * 0.58, w * 0.56);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.0 });
  mountSurfaceDecal('offcut_pencil_mark', offcut1Mesh, matMarkDecal, [L.offcut1W * 0.82, L.offcut1D * 0.74], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const sapBeadGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 1.2, scaleY: 0.65, scaleZ: 1.0, seed: 5 });
  const sapBead = makeMesh('amber_sap_bead', sapBeadGeo, matResinGlow, false);
  sapBead.position.set(L.offcut1X + 0.06 * S, L.offcut1TopY + 0.004 * S, L.offcut1Z - 0.02 * S);
  animGroup.add(sapBead);
  sapBeadGeo.dispose();

  const offcut2Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.044 * S, 0.088 * S, 0.008 * S, 1, 2.4));
  const offcut2 = markNamedPart(makeMesh('timber_offcut_rear', offcut2Geo, matTimber));
  offcut2.position.set(-0.26 * L.pileSpread * S, L.apronH + 0.046 * S, -0.26 * L.pileSpread * S);
  offcut2.rotation.set(0.14, -0.52, -0.08);
  animGroup.add(offcut2);
  offcut2Geo.dispose();

  const offcut3Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.036 * S, 0.074 * S, 0.007 * S, 1, 2.4));
  const offcut3 = makeMesh('timber_offcut_side', offcut3Geo, matShavingWarm);
  offcut3.position.set(0.28 * L.pileSpread * S, L.apronH + 0.040 * S, -0.22 * L.pileSpread * S);
  offcut3.rotation.set(-0.10, 0.74, 0.12);
  animGroup.add(offcut3);
  offcut3Geo.dispose();

  const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, 0], [0.075 * S, 0], [0.055 * S, 0.048 * S], [-0.075 * S, 0.012 * S]],
    0.058 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const wedgeMesh = markNamedPart(makeMesh('timber_split_wedge', wedgeGeo, matTimber));
  wedgeMesh.position.set(0.26 * L.pileSpread * S, L.apronH + 0.006 * S, 0.24 * L.pileSpread * S);
  wedgeMesh.rotation.y = -0.68;
  animGroup.add(wedgeMesh);
  wedgeGeo.dispose();

  const chipGeoA = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.042 * S, 0.012 * S, 0.026 * S, 0.003 * S, 1, 2.2)));
  const chipGeoB = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.032 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.2)));
  const chipAngles = [0.22, 0.95, 1.72, 2.48, 3.18, 4.02, 4.88, 5.62];
  for (let i = 0; i < chipAngles.length; i++) {
    const a = chipAngles[i];
    const dist = L.rApron * (0.72 + (i % 3) * 0.08);
    const chip = makeMesh(`wood_chip_${i + 1}`, i % 2 === 0 ? chipGeoA : chipGeoB, i % 3 === 0 ? matTimber : matShavingLight);
    chip.position.set(Math.cos(a) * dist, L.apronH + 0.008 * S, Math.sin(a) * dist * 0.92);
    chip.rotation.set((rand() - 0.5) * 0.22, a + 0.5, (rand() - 0.5) * 0.22);
    animGroup.add(chip);
  }
  chipGeoA.dispose();
  chipGeoB.dispose();

  if (hasPlaneTool) {
    const planeGroup = new THREE.Group();
    planeGroup.name = 'hand_plane_assembly';
    planeGroup.position.set(0.14 * L.pileSpread * S, L.moundH * 0.62 + 0.018 * S, 0.08 * L.pileSpread * S);
    planeGroup.rotation.set(0.32, -0.58, -0.24);
    animGroup.add(planeGroup);

    const soleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.planeW, 0.016 * S, L.planeLen, 0.005 * S, 1, 2.6));
    const soleMesh = markNamedPart(makeMesh('hand_plane_sole', soleGeo, matSteel));
    soleMesh.position.set(0, 0.008 * S, 0);
    planeGroup.add(soleMesh);
    soleGeo.dispose();

    const bodyGeo = makeRecessedPanel(L.planeW * 0.94, L.planeH, L.planeLen * 0.92, 0.014 * S, L.planeH * 0.62, 0.006 * S, { upAxis: '+y' });
    const bodyMesh = markNamedPart(makeMesh('hand_plane_body', bodyGeo, matPlaneWood));
    bodyMesh.position.set(0, 0.014 * S + L.planeH * 0.5, 0);
    planeGroup.add(bodyMesh);
    bodyGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-L.planeW * 0.36, 0], [L.planeW * 0.36, 0], [L.planeW * 0.36, 0.115 * S], [-L.planeW * 0.36, 0.115 * S]],
      0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));
    const bladeMesh = markNamedPart(makeMesh('hand_plane_blade', bladeGeo, matSteel));
    bladeMesh.position.set(0, 0.022 * S, 0.010 * S);
    bladeMesh.rotation.x = -0.78;
    planeGroup.add(bladeMesh);
    bladeGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.planeW * 0.64, 0.068 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    const capMesh = makeMesh('hand_plane_lever_cap', capGeo, matBrass);
    capMesh.position.set(0, 0.048 * S, 0.024 * S);
    capMesh.rotation.x = -0.78;
    planeGroup.add(capMesh);
    capGeo.dispose();

    const frontKnobGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.013 * S, 0.018 * S],
      [0.022 * S, 0.040 * S],
      [0.018 * S, 0.056 * S],
      [0, 0.062 * S]
    ], 14);
    const frontKnob = makeMesh('hand_plane_front_knob', frontKnobGeo, matPlaneWood);
    frontKnob.position.set(0, 0.056 * S, L.planeLen * 0.32);
    planeGroup.add(frontKnob);
    frontKnobGeo.dispose();

    const brassKnobGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0],
      [0.012 * S, 0.012 * S],
      [0.018 * S, 0.014 * S],
      [0.018 * S, 0.024 * S],
      [0, 0.026 * S]
    ], 12);
    const brassKnob = makeMesh('hand_plane_adjust_wheel', brassKnobGeo, matBrass);
    brassKnob.position.set(0, 0.054 * S, -0.028 * S);
    brassKnob.rotation.x = -0.35;
    planeGroup.add(brassKnob);
    brassKnobGeo.dispose();

    const toteGeo = makeTaperedTube(
      [
        [0, 0.054 * S, -L.planeLen * 0.24],
        [0, 0.095 * S, -L.planeLen * 0.34],
        [0, 0.132 * S, -L.planeLen * 0.42],
        [0, 0.146 * S, -L.planeLen * 0.36]
      ],
      [0.016 * S, 0.014 * S, 0.015 * S, 0.012 * S],
      12, 8
    );
    const toteMesh = makeMesh('hand_plane_tote', toteGeo, matPlaneWood);
    planeGroup.add(toteMesh);
    toteGeo.dispose();

    const heroCurlGeo = makeCurlGeo(1.65, 0.042 * S, 0.014 * S, 0.066 * S, 0.019 * S);
    const heroCurl = markNamedPart(makeMesh('hand_plane_fresh_curl', heroCurlGeo, matShavingLight));
    heroCurl.position.set(0, 0.092 * S, 0.028 * S);
    heroCurl.rotation.set(0.42, 0.35, 0.18);
    planeGroup.add(heroCurl);
    heroCurlGeo.dispose();

    const bottleX = -0.10 * L.pileSpread * S;
    const bottleZ = 0.34 * L.pileSpread * S;
    const bottleY = L.apronH + 0.004 * S;

    const bottleCoreGeo = makeLatheProfile([
      [0, 0.008 * S],
      [0.036 * S, 0.008 * S],
      [0.040 * S, 0.048 * S],
      [0.032 * S, 0.072 * S],
      [0, 0.074 * S]
    ], 14);
    const bottleCore = markNamedPart(makeMesh('wood_oil_liquid', bottleCoreGeo, matResinGlow, false));
    bottleCore.position.set(bottleX, bottleY, bottleZ);
    animGroup.add(bottleCore);
    bottleCoreGeo.dispose();

    const bottleGlassGeo = makeLatheProfile([
      [0, 0],
      [0.044 * S, 0],
      [0.048 * S, 0.052 * S],
      [0.038 * S, 0.084 * S],
      [0.020 * S, 0.102 * S],
      [0.022 * S, 0.122 * S],
      [0, 0.124 * S]
    ], 16);
    const bottleGlass = markNamedPart(makeMesh('wood_oil_bottle', bottleGlassGeo, matGlass, false));
    bottleGlass.position.set(bottleX, bottleY, bottleZ);
    animGroup.add(bottleGlass);
    bottleGlassGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.020 * S, 0.026 * S],
      [0, 0.028 * S]
    ], 12);
    const corkMesh = makeMesh('wood_oil_cork', corkGeo, matSawdust);
    corkMesh.position.set(bottleX, bottleY + 0.114 * S, bottleZ);
    animGroup.add(corkMesh);
    corkGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.024 * S, 0.012 * S],
      [0, 0.012 * S]
    ], 14);
    const collarMesh = makeMesh('wood_oil_neck_collar', collarGeo, matBrass);
    collarMesh.position.set(bottleX, bottleY + 0.098 * S, bottleZ);
    animGroup.add(collarMesh);
    collarGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.moundH * 0.92, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.offcut1X, L.offcut1TopY, L.offcut1Z], [0, 0.38, 0], {
    accepts: ['tool', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_shavings_mound',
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