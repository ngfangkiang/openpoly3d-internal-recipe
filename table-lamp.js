// Asset: table_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted ceramic-and-brass table lamp with 3 shade silhouettes, Edison bulb core,
// articulated pull-chain, rear braided power cord, and day/night warm emissive switching.

export const meta = {
  id: 'table_lamp',
  name: 'Stylized Table Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'light_source', 'pull_chain_switch', 'customizable_colorway'],
  sceneTags: ['lamp', 'lighting', 'table_lamp', 'interior', 'ceramic', 'brass', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Centered inside the lamp shade at the Edison bulb core for warm glow VFX',
    top_stack: 'Top finial apex for subtle status or ambient shimmer attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_ceramic',
      options: ['warm_ceramic', 'jade_brass', 'nordic_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.68,
      step: 0.02
    },
    shadeStyle: {
      type: 'select',
      group: 'structure',
      default: 'empire_pleated',
      options: ['empire_pleated', 'drum_modern', 'dome_vintage']
    },
    hasPullChain: {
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
      label: 'Warm Ceramic Empire Lamp',
      values: { colorway: 'warm_ceramic', accentColor: '', lampHeight: 0.54, shadeStyle: 'empire_pleated', hasPullChain: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nordic Drum Lamp',
      values: { colorway: 'nordic_ash', accentColor: '', lampHeight: 0.42, shadeStyle: 'drum_modern', hasPullChain: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Jade & Brass Lamp',
      values: { colorway: 'jade_brass', accentColor: '', lampHeight: 0.68, shadeStyle: 'empire_pleated', hasPullChain: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Cozy Night Vintage Dome',
      values: { colorway: 'warm_ceramic', accentColor: '#FF9E2C', lampHeight: 0.56, shadeStyle: 'dome_vintage', hasPullChain: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Jade Modern Studio Lamp',
      values: { colorway: 'jade_brass', accentColor: '#00E5FF', lampHeight: 0.50, shadeStyle: 'drum_modern', hasPullChain: true, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'standing_floor_lamp',
    'brass_desk_banker_lamp',
    'wall_sconce_lantern',
    'bedside_nightstand_wood'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeRoundedBox, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_ceramic', 'jade_brass', 'nordic_ash'], 'warm_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 0.42, 0.68, 0.54);
  const shadeStyle = pick(options.shadeStyle, ['empire_pleated', 'drum_modern', 'dome_vintage'], 'empire_pleated');
  const hasPullChain = options.hasPullChain !== undefined ? Boolean(options.hasPullChain) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, shadeStyle, hasPullChain, nightMode, scale: scaleVal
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
    warm_ceramic: {
      ceramic: '#D98C62',
      shade: '#FFF4E0',
      shadeInner: '#FBE5C4',
      wood: '#6E4726',
      brass: '#D4A24C',
      cord: '#4A3A2E',
      glow: '#FF9E2C'
    },
    jade_brass: {
      ceramic: '#3B7A68',
      shade: '#F7EFE2',
      shadeInner: '#F3E3C8',
      wood: '#4E3422',
      brass: '#E2B454',
      cord: '#2F363B',
      glow: '#FFB347'
    },
    nordic_ash: {
      ceramic: '#C8CFD6',
      shade: '#F5F7FA',
      shadeInner: '#EDEAE2',
      wood: '#9C6B3F',
      brass: '#B8C4D0',
      cord: '#525964',
      glow: '#FFE0A3'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_ceramic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const plinthH = 0.036 * S;
  const rPlinth = 0.098 * S;
  const vaseH = totalH * 0.44;
  const vaseBaseY = plinthH - 0.004 * S;
  const rVaseBot = 0.078 * S;
  const rVaseBelly = 0.112 * S;
  const rVaseNeck = 0.036 * S;
  const collarY = vaseBaseY + vaseH;
  const neckStemH = 0.056 * S;
  const socketBaseY = collarY + neckStemH;
  const socketH = 0.052 * S;
  const rSocket = 0.025 * S;
  const bulbCenterY = socketBaseY + socketH + 0.036 * S;
  const shadeBotY = socketBaseY + socketH * 0.35;
  const shadeH = totalH * (shadeStyle === 'dome_vintage' ? 0.36 : 0.40);
  const shadeTopY = shadeBotY + shadeH;
  const rShadeBot = (shadeStyle === 'drum_modern' ? 0.156 : shadeStyle === 'dome_vintage' ? 0.182 : 0.176) * S;
  const rShadeTop = (shadeStyle === 'drum_modern' ? 0.148 : shadeStyle === 'dome_vintage' ? 0.068 : 0.112) * S;
  const shadeWall = 0.008 * S;
  const finialBaseY = shadeTopY + 0.002 * S;
  const finialH = 0.038 * S;
  const finialTopY = finialBaseY + finialH;
  const rCord = 0.0065 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, vaseH, vaseBaseY, rVaseBot, rVaseBelly, rVaseNeck,
    collarY, neckStemH, socketBaseY, socketH, rSocket, bulbCenterY,
    shadeBotY, shadeH, shadeTopY, rShadeBot, rShadeTop, shadeWall,
    finialBaseY, finialH, finialTopY, rCord
  });

  const matCeramic = makeMat('mat_lamp_ceramic', 'primary_surface', {
    color: pal.ceramic,
    roughness: 0.40,
    metalness: 0.04,
    clearcoat: 0.35,
    clearcoatRoughness: 0.24,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matShade = makeMat('mat_lamp_shade', 'cloth_accent', {
    color: pal.shade,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.35,
    aoMode: 'warm'
  });
  const matShadeInner = makeMat('mat_lamp_shade_inner', 'secondary_trim', {
    color: pal.shadeInner,
    roughness: 0.82,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    aoMode: 'warm'
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    aoMode: 'warm'
  });
  const matCord = makeMat('mat_lamp_cord', 'secondary_trim', {
    color: pal.cord,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket',
    aoMode: 'cool'
  });
  const matGlass = makeMat('mat_lamp_bulb_glass', 'glass_clear', {
    color: '#FFF9EE',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBulbCore = makeMat('mat_lamp_bulb_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.85 : 0.25,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_ceramic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_ceramic) matByName.mat_lamp_ceramic.color.set(p.ceramic);
    if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
    if (matByName.mat_lamp_shade_inner) matByName.mat_lamp_shade_inner.color.set(p.shadeInner);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_cord) matByName.mat_lamp_cord.color.set(p.cord);
    if (matByName.mat_lamp_bulb_core) {
      matByName.mat_lamp_bulb_core.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_bulb_core, gHex, 0.25);
      setNightEmissive(matByName.mat_lamp_bulb_core, gHex, 1.85);
    }
  });

  // 1. Stepped wooden plinth & brass foot ring
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth, L.plinthH * 0.18],
    [L.rPlinth, L.plinthH * 0.56],
    [L.rPlinth * 0.90, L.plinthH * 0.78],
    [L.rPlinth * 0.86, L.plinthH],
    [0, L.plinthH]
  ], 24);
  const plinthMesh = markNamedPart(makeMesh('lamp_plinth_base', plinthGeo, matWood));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH * 0.76],
    [L.rPlinth * 0.92, L.plinthH * 0.76],
    [L.rPlinth * 0.93, L.plinthH * 0.96],
    [L.rVaseBot * 1.04, L.plinthH + 0.010 * S],
    [0, L.plinthH + 0.010 * S]
  ], 24));
  const footRingMesh = markNamedPart(makeMesh('lamp_plinth_foot_ring', footRingGeo, matBrass));
  animGroup.add(footRingMesh);
  footRingGeo.dispose();

  // Front brass maker's escutcheon + canvas decal
  const plaqueHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.5));
  const plaqueHost = markNamedPart(makeMesh('lamp_plaque_mount', plaqueHostGeo, matBrass));
  plaqueHost.position.set(0, L.plinthH * 0.40, L.rPlinth - 0.003 * S);
  animGroup.add(plaqueHost);
  plaqueHostGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lamp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2B1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7DF9C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('lamp_maker_plaque', plaqueHost, matPlaqueDecal, [0.044 * S, 0.016 * S], {
    face: '+z',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  // 2. Sculpted ceramic amphora body + vertical decorative flutes
  const vasePts = [
    [0, L.vaseBaseY],
    [L.rVaseBot, L.vaseBaseY],
    [L.rVaseBot * 1.06, L.vaseBaseY + L.vaseH * 0.14],
    [L.rVaseBelly * 0.96, L.vaseBaseY + L.vaseH * 0.34],
    [L.rVaseBelly, L.vaseBaseY + L.vaseH * 0.52],
    [L.rVaseBelly * 0.90, L.vaseBaseY + L.vaseH * 0.72],
    [L.rVaseNeck * 1.48, L.vaseBaseY + L.vaseH * 0.88],
    [L.rVaseNeck, L.vaseBaseY + L.vaseH],
    [0, L.vaseBaseY + L.vaseH]
  ];
  const vaseGeo = makeLatheProfile(vasePts, 28);
  const vaseMesh = markNamedPart(makeMesh('lamp_vase_body', vaseGeo, matCeramic));
  animGroup.add(vaseMesh);
  vaseGeo.dispose();

  const fluteCount = 8;
  for (let i = 0; i < fluteCount; i++) {
    const ang = (i / fluteCount) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const flutePath = [
      [ca * (L.rVaseBot * 0.98), L.vaseBaseY + L.vaseH * 0.14, sa * (L.rVaseBot * 0.98)],
      [ca * (L.rVaseBelly * 0.97), L.vaseBaseY + L.vaseH * 0.36, sa * (L.rVaseBelly * 0.97)],
      [ca * (L.rVaseBelly * 1.01), L.vaseBaseY + L.vaseH * 0.54, sa * (L.rVaseBelly * 1.01)],
      [ca * (L.rVaseBelly * 0.89), L.vaseBaseY + L.vaseH * 0.72, sa * (L.rVaseBelly * 0.89)],
      [ca * (L.rVaseNeck * 1.32), L.vaseBaseY + L.vaseH * 0.86, sa * (L.rVaseNeck * 1.32)]
    ];
    const fluteGeo = makeTaperedTube(flutePath, [0.005 * S, 0.011 * S, 0.013 * S, 0.010 * S, 0.005 * S], 10, 6);
    const fluteMesh = makeMesh(`lamp_vase_flute_${i + 1}`, fluteGeo, matCeramic);
    animGroup.add(fluteMesh);
    fluteGeo.dispose();
  }

  // 3. Turned wood neck collar + stepped brass neck + socket housing + rotary knob
  const collarGeo = makeLatheProfile([
    [0, L.collarY - 0.008 * S],
    [L.rVaseNeck * 1.24, L.collarY - 0.008 * S],
    [L.rVaseNeck * 1.32, L.collarY + 0.004 * S],
    [L.rVaseNeck * 1.10, L.collarY + 0.018 * S],
    [0, L.collarY + 0.018 * S]
  ], 20);
  const collarMesh = markNamedPart(makeMesh('lamp_neck_collar', collarGeo, matWood));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.collarY + 0.010 * S],
    [L.rVaseNeck * 0.74, L.collarY + 0.010 * S],
    [L.rVaseNeck * 0.52, L.collarY + L.neckStemH * 0.35],
    [L.rVaseNeck * 0.48, L.collarY + L.neckStemH * 0.72],
    [L.rSocket * 1.08, L.socketBaseY + 0.006 * S],
    [0, L.socketBaseY + 0.006 * S]
  ], 20));
  const neckMesh = markNamedPart(makeMesh('lamp_brass_neck', neckGeo, matBrass));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.socketBaseY],
    [L.rSocket * 1.08, L.socketBaseY],
    [L.rSocket * 1.12, L.socketBaseY + L.socketH * 0.25],
    [L.rSocket, L.socketBaseY + L.socketH * 0.42],
    [L.rSocket, L.socketBaseY + L.socketH * 0.92],
    [L.rSocket * 0.88, L.socketBaseY + L.socketH],
    [0, L.socketBaseY + L.socketH]
  ], 18));
  const socketMesh = markNamedPart(makeMesh('lamp_socket_housing', socketGeo, matBrass));
  animGroup.add(socketMesh);
  socketGeo.dispose();

  const switchKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.006 * S, 0],
    [0.006 * S, 0.014 * S],
    [0.012 * S, 0.018 * S],
    [0.012 * S, 0.026 * S],
    [0.007 * S, 0.029 * S],
    [0, 0.029 * S]
  ], 12));
  const switchKnob = markNamedPart(makeMesh('lamp_rotary_switch', switchKnobGeo, matBrass));
  switchKnob.rotation.z = Math.PI / 2;
  switchKnob.position.set(-L.rSocket + 0.004 * S, L.socketBaseY + L.socketH * 0.48, 0);
  animGroup.add(switchKnob);
  switchKnobGeo.dispose();

  // 4. Twin brass harp arms + top saddle
  const harpSaddleY = L.shadeTopY - 0.010 * S;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const harpPts = [
      [sx * (L.rSocket * 0.85), L.socketBaseY + 0.008 * S, 0],
      [sx * (L.rShadeBot * 0.44), L.socketBaseY + L.socketH * 0.75, 0],
      [sx * (L.rShadeBot * 0.46), L.bulbCenterY + 0.032 * S, 0],
      [sx * (L.rShadeTop * 0.34), harpSaddleY - 0.012 * S, 0],
      [sx * (0.008 * S), harpSaddleY, 0]
    ];
    const harpGeo = makeTaperedTube(harpPts, 0.0042 * S, 14, 6);
    const harpMesh = makeMesh(`lamp_harp_${sideTag}`, harpGeo, matBrass);
    animGroup.add(harpMesh);
    harpGeo.dispose();
  }

  const saddleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, harpSaddleY - 0.006 * S],
    [0.022 * S, harpSaddleY - 0.006 * S],
    [0.022 * S, harpSaddleY + 0.010 * S],
    [0.012 * S, L.finialBaseY + 0.004 * S],
    [0, L.finialBaseY + 0.004 * S]
  ], 16));
  const saddleMesh = makeMesh('lamp_harp_saddle', saddleGeo, matBrass);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  // 5. Edison bulb core_pivot (emissive filament + closed glass envelope)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bulbCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const bulbScrewGeo = makeLatheProfile([
    [0, -0.044 * S],
    [0.015 * S, -0.044 * S],
    [0.016 * S, -0.024 * S],
    [0.013 * S, -0.018 * S],
    [0, -0.018 * S]
  ], 14);
  const bulbScrew = makeMesh('lamp_bulb_screw', bulbScrewGeo, matBrass);
  corePivot.add(bulbScrew);
  bulbScrewGeo.dispose();

  const filamentGeo = makeLatheProfile([
    [0, -0.016 * S],
    [0.006 * S, -0.014 * S],
    [0.011 * S, 0.002 * S],
    [0.009 * S, 0.018 * S],
    [0.004 * S, 0.025 * S],
    [0, 0.027 * S]
  ], 12);
  const filamentMesh = markNamedPart(makeMesh('lamp_bulb_filament', filamentGeo, matBulbCore, false));
  corePivot.add(filamentMesh);
  filamentGeo.dispose();

  const bulbGlassGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.015 * S, -0.024 * S],
    [0.020 * S, -0.010 * S],
    [0.031 * S, 0.006 * S],
    [0.030 * S, 0.024 * S],
    [0.018 * S, 0.038 * S],
    [0, 0.042 * S]
  ], 18);
  const bulbGlass = markNamedPart(makeMesh('lamp_bulb_glass', bulbGlassGeo, matGlass, false));
  corePivot.add(bulbGlass);
  bulbGlassGeo.dispose();

  // 6. Watertight double-walled lamp shade + brass trim rims + spider fitter + finial
  const shadeOuterPts = [];
  const shadeInnerPts = [];
  const shadeSteps = 10;
  for (let i = 0; i <= shadeSteps; i++) {
    const t = i / shadeSteps;
    const y = L.shadeBotY + t * L.shadeH;
    let rOut;
    if (shadeStyle === 'dome_vintage') {
      const domeCurve = Math.sqrt(Math.max(0.02, 1 - t * t * 0.86));
      rOut = L.rShadeTop + (L.rShadeBot - L.rShadeTop) * domeCurve;
    } else if (shadeStyle === 'drum_modern') {
      rOut = L.rShadeBot + (L.rShadeTop - L.rShadeBot) * t;
    } else {
      const bell = Math.sin(t * Math.PI) * 0.008 * S;
      rOut = L.rShadeBot + (L.rShadeTop - L.rShadeBot) * t + bell;
    }
    shadeOuterPts.push([rOut, y]);
    shadeInnerPts.unshift([Math.max(0.02 * S, rOut - L.shadeWall), y]);
  }
  const shadeClosedProfile = [...shadeOuterPts, ...shadeInnerPts, shadeOuterPts[0]];
  const shadeGeo = makeLatheProfile(shadeClosedProfile, 32);
  const shadeMesh = markNamedPart(makeMesh('lamp_shade_shell', shadeGeo, matShade));
  animGroup.add(shadeMesh);
  shadeGeo.dispose();

  // Inner warm shade baffle band near top rim for depth
  const innerBaffleGeo = makeLatheProfile([
    [L.rShadeTop - L.shadeWall * 1.15, L.shadeTopY - 0.018 * S],
    [L.rShadeTop - L.shadeWall * 0.95, L.shadeTopY - 0.018 * S],
    [L.rShadeTop - L.shadeWall * 0.95, L.shadeTopY - 0.002 * S],
    [L.rShadeTop - L.shadeWall * 1.15, L.shadeTopY - 0.002 * S],
    [L.rShadeTop - L.shadeWall * 1.15, L.shadeTopY - 0.018 * S]
  ], 24);
  const innerBaffle = makeMesh('lamp_shade_inner_band', innerBaffleGeo, matShadeInner, false);
  animGroup.add(innerBaffle);
  innerBaffleGeo.dispose();

  // Structural silhouette details per shadeStyle
  if (shadeStyle === 'empire_pleated') {
    const pleatCount = 12;
    for (let i = 0; i < pleatCount; i++) {
      const ang = (i / pleatCount) * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const pleatPts = [
        [ca * (L.rShadeBot + 0.002 * S), L.shadeBotY + 0.006 * S, sa * (L.rShadeBot + 0.002 * S)],
        [ca * ((L.rShadeBot + L.rShadeTop) * 0.5 + 0.009 * S), L.shadeBotY + L.shadeH * 0.5, sa * ((L.rShadeBot + L.rShadeTop) * 0.5 + 0.009 * S)],
        [ca * (L.rShadeTop + 0.002 * S), L.shadeTopY - 0.006 * S, sa * (L.rShadeTop + 0.002 * S)]
      ];
      const pleatGeo = makeTaperedTube(pleatPts, [0.0042 * S, 0.0048 * S, 0.0036 * S], 8, 5);
      const pleatMesh = makeMesh(`lamp_shade_pleat_${i + 1}`, pleatGeo, matShade);
      animGroup.add(pleatMesh);
      pleatGeo.dispose();
    }
  } else if (shadeStyle === 'dome_vintage') {
    const ribCount = 6;
    for (let i = 0; i < ribCount; i++) {
      const ang = (i / ribCount) * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [];
      for (let s = 0; s <= 6; s++) {
        const t = s / 6;
        const y = L.shadeBotY + t * L.shadeH;
        const r = L.rShadeTop + (L.rShadeBot - L.rShadeTop) * Math.sqrt(Math.max(0.02, 1 - t * t * 0.86)) + 0.003 * S;
        ribPts.push([ca * r, y, sa * r]);
      }
      const ribGeo = makeTaperedTube(ribPts, 0.0042 * S, 10, 6);
      const ribMesh = makeMesh(`lamp_dome_rib_${i + 1}`, ribGeo, matBrass);
      animGroup.add(ribMesh);
      ribGeo.dispose();
    }
  }

  const botRimGeo = new THREE.TorusGeometry(L.rShadeBot - L.shadeWall * 0.4, 0.0055 * S, 8, 32);
  const botRim = markNamedPart(makeMesh('lamp_shade_rim_bot', botRimGeo, matBrass));
  botRim.rotation.x = Math.PI / 2;
  botRim.position.set(0, L.shadeBotY, 0);
  animGroup.add(botRim);
  botRimGeo.dispose();

  const topRimGeo = new THREE.TorusGeometry(L.rShadeTop - L.shadeWall * 0.4, 0.0052 * S, 8, 28);
  const topRim = markNamedPart(makeMesh('lamp_shade_rim_top', topRimGeo, matBrass));
  topRim.rotation.x = Math.PI / 2;
  topRim.position.set(0, L.shadeTopY, 0);
  animGroup.add(topRim);
  topRimGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const pOuter = [Math.cos(ang) * (L.rShadeTop - L.shadeWall * 0.6), L.shadeTopY - 0.004 * S, Math.sin(ang) * (L.rShadeTop - L.shadeWall * 0.6)];
    const pCenter = [0, harpSaddleY + 0.004 * S, 0];
    makeStrutBetween(`lamp_spider_strut_${i + 1}`, pCenter, pOuter, 0.0032 * S, matBrass, {
      embed: 0.006 * S,
      radialSeg: 6,
      parent: animGroup
    });
  }

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.finialBaseY],
    [0.013 * S, L.finialBaseY],
    [0.011 * S, L.finialBaseY + L.finialH * 0.22],
    [0.007 * S, L.finialBaseY + L.finialH * 0.36],
    [0.015 * S, L.finialBaseY + L.finialH * 0.65],
    [0.011 * S, L.finialBaseY + L.finialH * 0.88],
    [0, L.finialTopY]
  ], 18));
  const finialMesh = markNamedPart(makeMesh('lamp_finial', finialGeo, matBrass));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 7. Optional brass pull-chain switch + acorn tassel (asymmetric right-front focal affordance)
  if (hasPullChain) {
    const chainOrigin = [L.rSocket * 0.92, L.socketBaseY + L.socketH * 0.45, L.rSocket * 0.55];
    const pullPivot = markNamedPart(mountPivotAtLocal('pull_chain_pivot', animGroup, chainOrigin, {
      role: 'pull_switch',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-22, 22], z: [-22, 22] }
    }));
    const pullOffset = makeOffsetGroup(pullPivot, 'pull_chain_offset', { rot: [0, 0, 0.14] });

    const chainLen = Math.max(0.085 * S, (L.socketBaseY - L.vaseBaseY) * 0.46);
    const chainPts = [
      [0, 0, 0],
      [0.014 * S, -chainLen * 0.25, 0.010 * S],
      [0.022 * S, -chainLen * 0.65, 0.016 * S],
      [0.024 * S, -chainLen, 0.018 * S]
    ];
    const chainCordGeo = makeTaperedTube(chainPts, 0.0026 * S, 10, 6);
    const chainCord = makeMesh('lamp_pull_chain_stem', chainCordGeo, matBrass);
    pullOffset.add(chainCord);
    chainCordGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.0046 * S, 8, 6);
    for (let b = 1; b <= 4; b++) {
      const t = b / 5;
      const bead = makeMesh(`lamp_pull_bead_${b}`, beadGeo, matBrass);
      bead.position.set(0.024 * S * t, -chainLen * t, 0.018 * S * t);
      pullOffset.add(bead);
    }
    beadGeo.dispose();

    const acornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.024 * S],
      [0.005 * S, -0.020 * S],
      [0.010 * S, -0.010 * S],
      [0.009 * S, 0.002 * S],
      [0.004 * S, 0.006 * S],
      [0, 0.007 * S]
    ], 14));
    const acornMesh = markNamedPart(makeMesh('lamp_pull_acorn', acornGeo, matBrass));
    acornMesh.position.set(0.024 * S, -chainLen - 0.004 * S, 0.018 * S);
    pullOffset.add(acornMesh);
    acornGeo.dispose();
  }

  // 8. Rear (-Z) cord exit grommet + neatly curved fabric power cord + inline rocker switch
  const grommetGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.011 * S, 0.012 * S],
    [0.008 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  const grommetMesh = markNamedPart(makeMesh('lamp_cord_grommet', grommetGeo, matBrass));
  grommetMesh.rotation.x = -Math.PI / 2;
  grommetMesh.position.set(0, L.plinthH * 0.36, -L.rPlinth + 0.005 * S);
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  const cordPts = [
    [0, L.plinthH * 0.36, -L.rPlinth + 0.004 * S],
    [0, L.rCord * 1.6, -L.rPlinth - 0.026 * S],
    [-0.024 * S, L.rCord, -L.rPlinth - 0.068 * S],
    [-0.068 * S, L.rCord, -L.rPlinth - 0.092 * S],
    [-0.112 * S, L.rCord, -L.rPlinth - 0.064 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, 16, 8);
  const cordMesh = markNamedPart(makeMesh('lamp_power_cord', cordGeo, matCord));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const inlineSwitchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.020 * S, 0.004 * S, 2, 2.5));
  const inlineSwitch = markNamedPart(makeMesh('lamp_cord_switch', inlineSwitchGeo, matWood));
  inlineSwitch.position.set(-0.072 * S, 0.008 * S, -L.rPlinth - 0.090 * S);
  inlineSwitch.rotation.y = 0.42;
  animGroup.add(inlineSwitch);
  inlineSwitchGeo.dispose();

  const switchPipGeo = makeRoundedBox(0.012 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const switchPip = makeMesh('lamp_cord_switch_pip', switchPipGeo, matBulbCore, false);
  switchPip.position.set(-0.072 * S, 0.016 * S, -L.rPlinth - 0.090 * S);
  switchPip.rotation.y = 0.42;
  animGroup.add(switchPip);
  switchPipGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, vaseMesh, neckMesh], {
    name: 'col_lamp_base',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shadeMesh, finialMesh], {
    name: 'col_lamp_shade',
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