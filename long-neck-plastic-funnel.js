// Asset: long_neck_plastic_funnel | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Double-walled watertight long-neck HDPE funnel with anti-airlock vent ribs, internal swirl vanes,
// perforated hanging tab, removable steel strainer basket, and optional weighted drip-catch stand.

export const meta = {
  id: 'long_neck_plastic_funnel',
  name: 'Long Neck Plastic Funnel',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'liquid_transfer', 'workshop_tool', 'customizable_colorway'],
  sceneTags: ['funnel', 'plastic', 'workshop', 'garage', 'automotive', 'crafting', 'tool', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Upper funnel mouth center for pouring streams or strainer inserts',
    spout_tip: 'Lower long-neck spout outlet for fluid transfer or hose coupling',
    handle_hang: 'Side hanging-tab eyelet for pegboard hooks or workshop racks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_orange',
      options: ['safety_orange', 'workshop_blue', 'acid_yellow', 'lab_translucent']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    neckLength: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.26,
      max: 0.58,
      step: 0.04
    },
    hasStrainer: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDripStand: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Safety Orange Oil Funnel',
      values: {
        colorway: 'safety_orange',
        accentColor: '',
        neckLength: 0.42,
        hasStrainer: true,
        hasDripStand: false,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Short Spout Utility Funnel',
      values: {
        colorway: 'workshop_blue',
        accentColor: '',
        neckLength: 0.26,
        hasStrainer: false,
        hasDripStand: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Heavy-Duty Garage Funnel Kit',
      values: {
        colorway: 'acid_yellow',
        accentColor: '',
        neckLength: 0.58,
        hasStrainer: true,
        hasDripStand: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night-Vis Workshop Funnel',
      values: {
        colorway: 'safety_orange',
        accentColor: '#00E5FF',
        neckLength: 0.46,
        hasStrainer: true,
        hasDripStand: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Lab Polypropylene Transfer Funnel',
      values: {
        colorway: 'lab_translucent',
        accentColor: '#FF9E2C',
        neckLength: 0.50,
        hasStrainer: false,
        hasDripStand: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'motor_oil_jerrycan',
    'workshop_tool_caddy',
    'metal_drip_pan',
    'flexible_siphon_hose'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_orange', 'workshop_blue', 'acid_yellow', 'lab_translucent'], 'safety_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const neckLength = clamp(options.neckLength, 0.26, 0.58, 0.42);
  const hasStrainer = options.hasStrainer !== undefined ? Boolean(options.hasStrainer) : true;
  const hasDripStand = options.hasDripStand !== undefined ? Boolean(options.hasDripStand) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, neckLength, hasStrainer, hasDripStand, nightMode, scale: scaleVal
  });

  const PALETTES = {
    safety_orange:   { plastic: '#E85D22', trim: '#2E333B', steel: '#B8C4D0', brass: '#D4A24C', glow: '#FF9E2C' },
    workshop_blue:   { plastic: '#2F6FD6', trim: '#252B34', steel: '#C2CCD8', brass: '#D4A24C', glow: '#00E5FF' },
    acid_yellow:     { plastic: '#E5B822', trim: '#2A2D32', steel: '#B4BFC9', brass: '#C9963B', glow: '#00E5FF' },
    lab_translucent: { plastic: '#DDE7F0', trim: '#3D4856', steel: '#C8D2DC', brass: '#B8C4D0', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const S = scaleVal;
  const standH = hasDripStand ? 0.092 * S : 0;
  const ySpoutTip = hasDripStand ? 0.028 * S : 0;
  const neckLen = neckLength * S;
  const coneH = 0.235 * S;
  const lipH = 0.046 * S;
  const wallThick = 0.011 * S;
  const rSpoutTip = 0.021 * S;
  const rNeckBase = 0.036 * S;
  const rConeTop = 0.162 * S;
  const yThroat = ySpoutTip + neckLen;
  const yConeTop = yThroat + coneH;
  const yRimTop = yConeTop + lipH;
  const rStandOuter = 0.128 * S;
  const rStandWell = 0.052 * S;

  const L = strictLayout({
    S, standH, ySpoutTip, neckLen, coneH, lipH, wallThick,
    rSpoutTip, rNeckBase, rConeTop, yThroat, yConeTop, yRimTop,
    rStandOuter, rStandWell, hasStrainer, hasDripStand
  });

  const matPlastic = makeMat('mat_funnel_plastic', 'primary_surface', {
    color: pal.plastic,
    roughness: 0.36,
    metalness: 0.04,
    clearcoat: 0.32,
    clearcoatRoughness: 0.28,
    hdrClearcoat: 0.45,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_funnel_grip', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.03,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_funnel_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_funnel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matMeshScreen = makeMat('mat_funnel_mesh', 'metal_hardware', {
    color: '#46505C',
    roughness: 0.44,
    metalness: 0.52,
    hdrMetalness: 0.82,
    microKind: 'knurled_grip'
  });
  const matGlow = makeMat('mat_funnel_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_funnel_plastic) matByName.mat_funnel_plastic.color.set(p.plastic);
    if (matByName.mat_funnel_grip) matByName.mat_funnel_grip.color.set(p.trim);
    if (matByName.mat_funnel_steel) matByName.mat_funnel_steel.color.set(p.steel);
    if (matByName.mat_funnel_brass) matByName.mat_funnel_brass.color.set(p.brass);
    if (matByName.mat_funnel_glow) {
      matByName.mat_funnel_glow.color.set(gHex);
      setDayEmissive(matByName.mat_funnel_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_funnel_glow, gHex, 1.35);
    }
  });

  const evalOuterNeckR = (u) => L.rSpoutTip + (L.rNeckBase - L.rSpoutTip) * u;
  const evalOuterConeR = (u) => L.rNeckBase + (L.rConeTop - L.rNeckBase) * Math.pow(u, 0.92);

  const funnelProfile = [
    [L.rSpoutTip - 0.002 * S, L.ySpoutTip],
    [L.rSpoutTip, L.ySpoutTip + 0.006 * S],
    [evalOuterNeckR(0.25), L.ySpoutTip + L.neckLen * 0.25],
    [evalOuterNeckR(0.55), L.ySpoutTip + L.neckLen * 0.55],
    [evalOuterNeckR(0.85), L.ySpoutTip + L.neckLen * 0.85],
    [L.rNeckBase, L.yThroat - 0.006 * S],
    [L.rNeckBase + 0.008 * S, L.yThroat + 0.010 * S],
    [evalOuterConeR(0.25), L.yThroat + L.coneH * 0.25],
    [evalOuterConeR(0.55), L.yThroat + L.coneH * 0.55],
    [evalOuterConeR(0.82), L.yThroat + L.coneH * 0.82],
    [L.rConeTop, L.yConeTop],
    [L.rConeTop + 0.003 * S, L.yConeTop + L.lipH * 0.45],
    [L.rConeTop + 0.005 * S, L.yRimTop - 0.006 * S],
    [L.rConeTop + 0.002 * S, L.yRimTop],
    [L.rConeTop - L.wallThick * 0.5, L.yRimTop + 0.002 * S],
    [L.rConeTop - L.wallThick, L.yRimTop - 0.005 * S],
    [L.rConeTop - L.wallThick, L.yConeTop + 0.004 * S],
    [evalOuterConeR(0.82) - L.wallThick, L.yThroat + L.coneH * 0.82],
    [evalOuterConeR(0.55) - L.wallThick, L.yThroat + L.coneH * 0.55],
    [evalOuterConeR(0.25) - L.wallThick, L.yThroat + L.coneH * 0.25],
    [L.rNeckBase - L.wallThick * 0.9, L.yThroat + 0.006 * S],
    [evalOuterNeckR(0.55) - L.wallThick * 0.72, L.ySpoutTip + L.neckLen * 0.55],
    [L.rSpoutTip - L.wallThick * 0.58, L.ySpoutTip + 0.005 * S],
    [L.rSpoutTip - 0.002 * S, L.ySpoutTip]
  ];
  const bodyGeo = makeLatheProfile(funnelProfile, lodSeg(28, 16), null, 38);
  const bodyMesh = markNamedPart(makeMesh('funnel_body_shell', bodyGeo, matPlastic));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const rimGuardGeo = new THREE.TorusGeometry(L.rConeTop + 0.001 * S, 0.0095 * S, lodSeg(10, 6), lodSeg(30, 18));
  const rimGuard = markNamedPart(makeMesh('funnel_rim_guard', rimGuardGeo, matTrim));
  rimGuard.rotation.x = Math.PI / 2;
  rimGuard.position.set(0, L.yRimTop, 0);
  animGroup.add(rimGuard);
  rimGuardGeo.dispose();

  const throatCollarProfile = [
    [L.rNeckBase - 0.002 * S, L.yThroat - 0.022 * S],
    [L.rNeckBase + 0.011 * S, L.yThroat - 0.018 * S],
    [L.rNeckBase + 0.014 * S, L.yThroat - 0.002 * S],
    [L.rNeckBase + 0.012 * S, L.yThroat + 0.012 * S],
    [L.rNeckBase + 0.004 * S, L.yThroat + 0.018 * S],
    [L.rNeckBase - 0.002 * S, L.yThroat + 0.018 * S]
  ];
  const throatCollarGeo = makeLatheProfile(throatCollarProfile, lodSeg(22, 14), null, 34);
  const throatCollar = markNamedPart(makeMesh('funnel_throat_collar', throatCollarGeo, matTrim));
  animGroup.add(throatCollar);
  throatCollarGeo.dispose();

  const visBandGeo = new THREE.TorusGeometry(L.rNeckBase + 0.0135 * S, 0.0038 * S, 8, lodSeg(24, 14));
  const visBand = markNamedPart(makeMesh('funnel_vis_band', visBandGeo, matGlow, false));
  visBand.rotation.x = Math.PI / 2;
  visBand.position.set(0, L.yThroat - 0.002 * S, 0);
  animGroup.add(visBand);
  visBandGeo.dispose();

  const neckRibFracs = [0.78, 0.62, 0.24];
  for (const [idx, u] of neckRibFracs.entries()) {
    const rRib = evalOuterNeckR(u) + 0.003 * S;
    const ribGeo = new THREE.TorusGeometry(rRib, 0.0042 * S, 8, lodSeg(20, 12));
    const rib = makeMesh(`funnel_neck_rib_${idx + 1}`, ribGeo, idx === 0 ? matPlastic : matTrim);
    rib.rotation.x = Math.PI / 2;
    rib.position.set(0, L.ySpoutTip + L.neckLen * u, 0);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  for (const [idx, deg] of [45, 135, 225, 315].entries()) {
    const rad = (deg * Math.PI) / 180;
    const cx = Math.cos(rad);
    const sz = Math.sin(rad);
    const pts = [];
    for (let k = 0; k <= 4; k++) {
      const u = 0.08 + 0.84 * (k / 4);
      const r = evalOuterNeckR(u) + 0.0015 * S;
      pts.push([cx * r, L.ySpoutTip + L.neckLen * u, sz * r]);
    }
    const ventGeo = makeTaperedTube(pts, [0.0032 * S, 0.0045 * S, 0.0045 * S, 0.0042 * S, 0.0030 * S], lodSeg(10, 6), 6, {
      profile: 'round',
      capEnds: true
    });
    animGroup.add(makeMesh(`funnel_vent_rib_${idx + 1}`, ventGeo, matPlastic));
    ventGeo.dispose();
  }

  for (const [idx, deg] of [0, 90, 180, 270].entries()) {
    const rad = (deg * Math.PI) / 180;
    const pts = [];
    for (let k = 0; k <= 4; k++) {
      const u = 0.14 + 0.78 * (k / 4);
      const twist = rad + u * 0.42;
      const rIn = evalOuterConeR(u) - L.wallThick - 0.0015 * S;
      pts.push([Math.cos(twist) * rIn, L.yThroat + L.coneH * u, Math.sin(twist) * rIn]);
    }
    const vaneGeo = makeTaperedTube(pts, [0.0028 * S, 0.0042 * S, 0.0046 * S, 0.0040 * S, 0.0026 * S], lodSeg(10, 6), 6, {
      profile: 'round',
      capEnds: true
    });
    animGroup.add(makeMesh(`funnel_inner_vane_${idx + 1}`, vaneGeo, matPlastic));
    vaneGeo.dispose();
  }

  const tabLen = 0.095 * S;
  const tabH = 0.056 * S;
  const tabThick = 0.014 * S;
  const tabPts = [
    [-0.014 * S, -tabH * 0.5],
    [tabLen * 0.62, -tabH * 0.46],
    [tabLen, -tabH * 0.24],
    [tabLen, tabH * 0.24],
    [tabLen * 0.62, tabH * 0.46],
    [-0.014 * S, tabH * 0.5]
  ];
  const rEyelet = 0.0125 * S;
  const holeCx = tabLen * 0.68;
  const holePts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    holePts.push([holeCx + Math.cos(a) * rEyelet, Math.sin(a) * rEyelet]);
  }
  const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tabPts, tabThick, 0.0035 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 2,
    holes: [holePts]
  }));
  const handleTab = markNamedPart(makeMesh('funnel_handle_tab', tabGeo, matPlastic));
  const handleY = L.yConeTop + L.lipH * 0.34;
  handleTab.position.set(L.rConeTop - 0.006 * S, handleY, 0);
  animGroup.add(handleTab);
  tabGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(rEyelet + 0.002 * S, 0.0036 * S, 8, lodSeg(16, 10));
  const grommet = markNamedPart(makeMesh('funnel_handle_grommet', grommetGeo, matBrass));
  grommet.position.set(L.rConeTop - 0.006 * S + holeCx, handleY, 0);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const gripPadGeo = makeRoundedBox(tabLen * 0.42, tabH * 0.56, tabThick + 0.008 * S, 0.004 * S, 2, roleProfile.smoothness);
  const gripPad = makeMesh('funnel_handle_grip_pad', gripPadGeo, matTrim);
  gripPad.position.set(L.rConeTop + tabLen * 0.20, handleY, 0);
  animGroup.add(gripPad);
  gripPadGeo.dispose();

  makeStrutBetween(
    'funnel_handle_gusset',
    [L.rConeTop * 0.84, L.yConeTop - 0.055 * S, 0],
    [L.rConeTop + tabLen * 0.44, handleY - tabH * 0.36, 0],
    [0.009 * S, 0.007 * S],
    matPlastic,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  const rearClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.040 * S, 0.022 * S, 0.006 * S, 2, roleProfile.smoothness));
  const rearClip = markNamedPart(makeMesh('funnel_rear_clip', rearClipGeo, matTrim));
  rearClip.position.set(0, L.yConeTop + L.lipH * 0.42, -(L.rConeTop + 0.006 * S));
  animGroup.add(rearClip);
  rearClipGeo.dispose();

  const rearPinGeo = new THREE.TorusGeometry(0.010 * S, 0.0032 * S, 8, 14);
  const rearPin = makeMesh('funnel_rear_clip_pin', rearPinGeo, matSteel);
  rearPin.rotation.y = Math.PI / 2;
  rearPin.position.set(0, L.yConeTop + L.lipH * 0.42, -(L.rConeTop + 0.016 * S));
  animGroup.add(rearPin);
  rearPinGeo.dispose();

  const specPlateW = 0.096 * S;
  const specPlateH = 0.036 * S;
  const specPlateGeo = makeRoundedBox(specPlateW, specPlateH, 0.016 * S, 0.004 * S, 2, roleProfile.smoothness);
  const specPlate = markNamedPart(makeMesh('funnel_spec_plate', specPlateGeo, matTrim));
  specPlate.position.set(0, L.yConeTop + L.lipH * 0.48, L.rConeTop - 0.002 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_funnel_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HDPE-2 · 750ML', w * 0.5, h * 0.38, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('OIL & FUEL SAFE', w * 0.5, h * 0.74, w - 64);
  }, {
    width: 512,
    height: 192,
    roughness: 0.34,
    metalness: 0.12
  });
  mountSurfaceDecal('funnel_spec_decal', specPlate, matSpecDecal, [specPlateW * 0.86, specPlateH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const thumbRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.034 * S, 0.044 * S, 0.007 * S, 2, roleProfile.smoothness));
  const thumbRest = makeMesh('funnel_thumb_rest', thumbRestGeo, matTrim);
  thumbRest.position.set(-(L.rConeTop + 0.006 * S), L.yConeTop + L.lipH * 0.52, 0);
  animGroup.add(thumbRest);
  thumbRestGeo.dispose();

  if (L.hasStrainer) {
    const uStrainer = 0.28;
    const yStrainer = L.yThroat + L.coneH * uStrainer;
    const rStrainer = evalOuterConeR(uStrainer) - L.wallThick - 0.003 * S;

    const strainerRimGeo = new THREE.TorusGeometry(rStrainer, 0.0055 * S, 8, lodSeg(24, 14));
    const strainerRim = markNamedPart(makeMesh('funnel_strainer_rim', strainerRimGeo, matBrass));
    strainerRim.rotation.x = Math.PI / 2;
    strainerRim.position.set(0, yStrainer, 0);
    animGroup.add(strainerRim);
    strainerRimGeo.dispose();

    const screenProfile = [
      [0, yStrainer - 0.022 * S],
      [rStrainer * 0.42, yStrainer - 0.020 * S],
      [rStrainer * 0.78, yStrainer - 0.012 * S],
      [rStrainer - 0.002 * S, yStrainer - 0.001 * S],
      [rStrainer - 0.004 * S, yStrainer + 0.002 * S],
      [rStrainer * 0.74, yStrainer - 0.008 * S],
      [0, yStrainer - 0.017 * S]
    ];
    const screenGeo = makeLatheProfile(screenProfile, lodSeg(20, 12), null, 40);
    const screenMesh = markNamedPart(makeMesh('funnel_strainer_mesh', screenGeo, matMeshScreen));
    animGroup.add(screenMesh);
    screenGeo.dispose();

    makeStrutBetween(
      'funnel_strainer_cross_x',
      [-rStrainer * 0.94, yStrainer - 0.002 * S, 0],
      [rStrainer * 0.94, yStrainer - 0.002 * S, 0],
      0.0028 * S,
      matSteel,
      { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      'funnel_strainer_cross_z',
      [0, yStrainer - 0.002 * S, -rStrainer * 0.94],
      [0, yStrainer - 0.002 * S, rStrainer * 0.94],
      0.0028 * S,
      matSteel,
      { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
    );

    const pullRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0030 * S, 8, 14);
    const pullRing = markNamedPart(makeMesh('funnel_strainer_pull_tab', pullRingGeo, matSteel));
    pullRing.position.set(0, yStrainer + 0.014 * S, 0);
    animGroup.add(pullRing);
    pullRingGeo.dispose();
  }

  if (L.hasDripStand) {
    const standProfile = [
      [0, 0],
      [L.rStandOuter, 0],
      [L.rStandOuter + 0.004 * S, 0.014 * S],
      [L.rStandOuter * 0.86, L.standH * 0.56],
      [L.rStandWell + 0.016 * S, L.standH - 0.006 * S],
      [L.rStandWell + 0.008 * S, L.standH],
      [L.rStandWell, L.standH - 0.004 * S],
      [L.rStandWell * 0.82, 0.024 * S],
      [0, 0.020 * S]
    ];
    const standGeo = makeLatheProfile(standProfile, lodSeg(24, 14), null, 34);
    const standMesh = markNamedPart(makeMesh('funnel_drip_stand', standGeo, matTrim));
    animGroup.add(standMesh);
    standGeo.dispose();

    const guideCollarGeo = new THREE.TorusGeometry(L.rStandWell + 0.004 * S, 0.0065 * S, 8, lodSeg(22, 12));
    const guideCollar = makeMesh('funnel_drip_guide_collar', guideCollarGeo, matSteel);
    guideCollar.rotation.x = Math.PI / 2;
    guideCollar.position.set(0, L.standH, 0);
    animGroup.add(guideCollar);
    guideCollarGeo.dispose();

    const footGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.036 * S, 0.005 * S, 2, roleProfile.smoothness);
    for (const [idx, deg] of [45, 135, 225, 315].entries()) {
      const rad = (deg * Math.PI) / 180;
      const foot = makeMesh(`funnel_drip_foot_${idx + 1}`, footGeo, matSteel);
      foot.position.set(Math.cos(rad) * (L.rStandOuter * 0.88), 0.007 * S, Math.sin(rad) * (L.rStandOuter * 0.88));
      foot.rotation.y = -rad;
      animGroup.add(foot);
    }
    footGeo.dispose();

    for (const [idx, deg] of [30, 150, 270].entries()) {
      const rad = (deg * Math.PI) / 180;
      const cx = Math.cos(rad);
      const sz = Math.sin(rad);
      makeStrutBetween(
        `funnel_drip_strut_${idx + 1}`,
        [cx * (L.rStandOuter * 0.84), 0.018 * S, sz * (L.rStandOuter * 0.84)],
        [cx * (L.rStandWell + 0.008 * S), L.standH - 0.006 * S, sz * (L.rStandWell + 0.008 * S)],
        [0.0075 * S, 0.0055 * S],
        matPlastic,
        { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const plugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.014 * S, 0],
      [0.014 * S, 0.012 * S],
      [0.010 * S, 0.018 * S],
      [0, 0.018 * S]
    ], 10, null, 30));
    const drainPlug = markNamedPart(makeMesh('funnel_drip_drain_plug', plugGeo, matBrass));
    drainPlug.rotation.x = Math.PI / 2;
    drainPlug.position.set(0, 0.032 * S, L.rStandOuter * 0.90);
    animGroup.add(drainPlug);
    plugGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.yConeTop + L.lipH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('spout_tip', animGroup, [0, L.ySpoutTip, 0], [Math.PI, 0, 0], {
    provides: 'pipe_port',
    accepts: ['pipe_port', 'vfx_trail']
  });
  addSocket('handle_hang', animGroup, [L.rConeTop - 0.006 * S + holeCx, handleY, 0], [0, 0, 0], {
    provides: 'tool',
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_funnel_main',
    type: 'capsule',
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