// Asset: victorian_gas_streetlamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal stone curb plinth + ribbed Victorian cast-iron pedestal + fluted tapered column + lamplighter crossbar + single/double hexagonal gas lanterns + optional cantilevered street sign.
// Rig: static_diorama + core_pivot (gaslight mantle glow), bottom-only alignment, day/night emissive roundtrip.

export const meta = {
  id: 'victorian_gas_streetlamp',
  name: 'Victorian Gas Streetlamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'street_furniture', 'customizable_colorway'],
  sceneTags: ['victorian', 'gas', 'streetlamp', 'lantern', 'lamp', 'iron', 'street', 'lighting'],
  region: ['europe', 'uk'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top spire finial tip for perched birds, wreaths, or status indicators',
    slot_1: 'Gaslight mantle core center for warm glow halo or moth VFX emitters',
    wall_mount: 'Mid-column front mounting point for hanging flower baskets or notices'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron_brass',
      options: ['cast_iron_brass', 'verdigris_copper', 'royal_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.2,
      step: 0.2
    },
    lanternHeads: {
      type: 'select',
      group: 'structure',
      default: 'single',
      options: ['single', 'double']
    },
    hasStreetSign: {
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
      label: 'London Cast Iron Lamp',
      values: { colorway: 'cast_iron_brass', accentColor: '', postHeight: 3.4, lanternHeads: 'single', hasStreetSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Alleyway Gas Post',
      values: { colorway: 'verdigris_copper', accentColor: '', postHeight: 2.6, lanternHeads: 'single', hasStreetSign: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Boulevard Twin Lamp',
      values: { colorway: 'royal_gilded', accentColor: '', postHeight: 4.2, lanternHeads: 'double', hasStreetSign: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Foggy Midnight Gaslight',
      values: { colorway: 'cast_iron_brass', accentColor: '#FF9E2C', postHeight: 3.6, lanternHeads: 'single', hasStreetSign: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin-Arm Verdigris Lamp',
      values: { colorway: 'verdigris_copper', accentColor: '#00E5FF', postHeight: 3.2, lanternHeads: 'double', hasStreetSign: false, nightMode: true, scale: 0.95 }
    }
  },
  relatedAssets: [
    'victorian_wall_gas_sconce',
    'cast_iron_park_bench',
    'ornate_street_bollard',
    'london_police_call_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron_brass', 'verdigris_copper', 'royal_gilded'], 'cast_iron_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.6, 4.2, 3.4);
  const lanternHeads = pick(options.lanternHeads, ['single', 'double'], 'single');
  const hasStreetSign = options.hasStreetSign !== undefined ? Boolean(options.hasStreetSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, lanternHeads, hasStreetSign, nightMode, scale: scaleVal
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
    cast_iron_brass:  { stone: '#767D88', iron: '#2C333B', brass: '#D4A24C', patina: '#4A5560', glass: '#D8EEF8', flame: '#FF9E2C', ceramic: '#EDE3CF' },
    verdigris_copper: { stone: '#7E847E', iron: '#354A46', brass: '#C88D55', patina: '#538D7E', glass: '#D2F2EC', flame: '#FFB44C', ceramic: '#E8E0CE' },
    royal_gilded:     { stone: '#868078', iron: '#262934', brass: '#E6B94E', patina: '#5E4B3C', glass: '#FFF3DC', flame: '#FFA73B', ceramic: '#F2E9D8' }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = postHeight * S;
  const plinthH = 0.14 * S;
  const rPlinth = 0.27 * S;
  const pedH = clamp(totalH * 0.23, 0.56 * S, 0.88 * S, 0.74 * S);
  const pedBaseY = plinthH - 0.012 * S;
  const pedTopY = pedBaseY + pedH;
  const rPedBot = 0.205 * S;
  const rPedMid = 0.142 * S;
  const rPedTop = 0.118 * S;

  const lanternCageH = 0.44 * S;
  const lanternHoodH = 0.27 * S;
  const lanternFinialH = 0.13 * S;
  const lanternCradleH = 0.09 * S;
  const lanternTotalH = lanternCradleH + lanternCageH + lanternHoodH + lanternFinialH;
  const rLanternBot = 0.118 * S;
  const rLanternTop = 0.188 * S;

  const colBaseY = pedTopY - 0.022 * S;
  const colTopY = Math.max(pedTopY + 0.85 * S, totalH - lanternTotalH);
  const colH = colTopY - colBaseY;
  const rColBot = 0.082 * S;
  const rColMid = 0.066 * S;
  const rColTop = 0.056 * S;

  const ladderBarY = colTopY - 0.20 * S;
  const ladderHalfW = 0.25 * S;
  const signY = colBaseY + colH * 0.56;
  const armSpanX = 0.34 * S;
  const armRiseY = 0.14 * S;
  const lanternBaseY = lanternHeads === 'double' ? colTopY + armRiseY : colTopY - 0.015 * S;
  const lanternCenterY = lanternBaseY + lanternCradleH + lanternCageH * 0.46;
  const topFinialY = lanternBaseY + lanternTotalH;

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, pedH, pedBaseY, pedTopY, rPedBot, rPedMid, rPedTop,
    lanternCageH, lanternHoodH, lanternFinialH, lanternCradleH, lanternTotalH, rLanternBot, rLanternTop,
    colBaseY, colTopY, colH, rColBot, rColMid, rColTop,
    ladderBarY, ladderHalfW, signY, armSpanX, armRiseY, lanternBaseY, lanternCenterY, topFinialY
  });

  const matStone = makeMat('mat_lamp_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_lamp_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPatina = makeMat('mat_lamp_patina', 'secondary_trim', {
    color: pal.patina, roughness: 0.52, metalness: 0.30, hdrMetalness: 0.55, weathering: 'subtle'
  });
  const matCeramic = makeMat('mat_lamp_ceramic', 'secondary_trim', {
    color: pal.ceramic, roughness: 0.72, metalness: 0.03
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide,
    emissive: flameHex, emissiveIntensity: nightMode ? 0.42 : 0.04,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.04,
    nightEmissive: flameHex, nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_lamp_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_lamp_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.35, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('1887', w * 0.5, h * 0.44, w * 0.56);
    ctx2d.font = 'bold 14px Georgia, serif';
    ctx2d.fillText('GAS CO', w * 0.5, h * 0.66, w * 0.54);
  }, { width: 128, height: 128, roughness: 0.32, metalness: 0.35, clipCircle: true });

  const matSignDecal = makeCanvasDecal('mat_lamp_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B45A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#9D7B38';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#FFF5DF';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VICTORIA LN', w * 0.5, h * 0.44, w - 48);
    ctx2d.fillStyle = '#E0B45A';
    ctx2d.font = 'bold 16px Georgia, serif';
    ctx2d.fillText('WESTMINSTER · W1', w * 0.5, h * 0.72, w - 56);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lamp_stone) matByName.mat_lamp_stone.color.set(p.stone);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_patina) matByName.mat_lamp_patina.color.set(p.patina);
    if (matByName.mat_lamp_ceramic) matByName.mat_lamp_ceramic.color.set(p.ceramic);
    if (matByName.mat_lamp_glass) {
      matByName.mat_lamp_glass.color.set(p.glass);
      setDayEmissive(matByName.mat_lamp_glass, fHex, 0.04);
      setNightEmissive(matByName.mat_lamp_glass, fHex, 0.42);
    }
    if (matByName.mat_lamp_flame) {
      matByName.mat_lamp_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lamp_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_lamp_flame, fHex, 1.85);
    }
  });

  // 1. Octagonal Stone Curb Plinth + 4 Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.72],
    [L.rPlinth * 0.90, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 38));
  const plinthMesh = markNamedPart(makeMesh('lamp_stone_plinth', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.018 * S], [0.014 * S, 0.028 * S], [0, 0.028 * S]
  ], 6, null, 40));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`lamp_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * (L.rPedBot + 0.012 * S), L.plinthH - 0.006 * S, Math.sin(ang) * (L.rPedBot + 0.012 * S));
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Sculpted Cast-Iron Pedestal Base + Buttress Ribs + Front Medallion & Rear Access Door
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPedBot, 0],
    [L.rPedBot, L.pedH * 0.12],
    [L.rPedBot * 0.88, L.pedH * 0.18],
    [L.rPedMid * 1.12, L.pedH * 0.30],
    [L.rPedMid, L.pedH * 0.68],
    [L.rPedMid * 1.08, L.pedH * 0.78],
    [L.rPedTop * 1.16, L.pedH * 0.88],
    [L.rPedTop * 1.24, L.pedH * 0.94],
    [L.rPedTop, L.pedH],
    [0, L.pedH]
  ], 12, null, 42));
  const pedMesh = markNamedPart(makeMesh('lamp_cast_pedestal', pedGeo, matIron));
  pedMesh.position.set(0, L.pedBaseY, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const pedCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPedTop * 1.28, 0],
    [L.rPedTop * 1.32, 0.024 * S],
    [L.rPedTop * 1.18, 0.048 * S],
    [0, 0.048 * S]
  ], 12, null, 38));
  const pedCollar = makeMesh('lamp_pedestal_collar', pedCollarGeo, matBrass);
  pedCollar.position.set(0, L.pedTopY - 0.042 * S, 0);
  animGroup.add(pedCollar);
  pedCollarGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.062 * S, 0],
    [0.056 * S, L.pedH * 0.18],
    [0.032 * S, L.pedH * 0.56],
    [0.020 * S, L.pedH * 0.80],
    [0, L.pedH * 0.82]
  ], 0.032 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const rib = makeMesh(`lamp_pedestal_buttress_${i + 1}`, buttressGeo, matPatina);
    rib.position.set(Math.cos(ang) * (L.rPedMid * 0.82), L.pedBaseY + 0.02 * S, Math.sin(ang) * (L.rPedMid * 0.82));
    rib.rotation.y = -ang;
    animGroup.add(rib);
  }
  buttressGeo.dispose();

  const medallionHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, 0.028 * S, 0.012 * S, 2, 2.5));
  const medallionHost = markNamedPart(makeMesh('lamp_front_medallion', medallionHostGeo, matBrass));
  medallionHost.position.set(0, L.pedBaseY + L.pedH * 0.48, L.rPedMid + 0.004 * S);
  animGroup.add(medallionHost);
  medallionHostGeo.dispose();

  mountSurfaceDecal('lamp_front_crest_decal', medallionHost, matCrestDecal, [0.092 * S, 0.092 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const accessDoorGeo = makeRecessedPanel(0.115 * S, 0.21 * S, 0.028 * S, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
  const accessDoor = markNamedPart(makeMesh('lamp_rear_access_door', accessDoorGeo, matPatina));
  accessDoor.position.set(0, L.pedBaseY + L.pedH * 0.48, -(L.rPedMid + 0.004 * S));
  animGroup.add(accessDoor);
  accessDoorGeo.dispose();

  const keyholeGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 8);
  const keyhole = makeMesh('lamp_access_keyhole', keyholeGeo, matBrass);
  keyhole.rotation.x = Math.PI / 2;
  keyhole.position.set(0, L.pedBaseY + L.pedH * 0.52, -(L.rPedMid + 0.018 * S));
  animGroup.add(keyhole);
  keyholeGeo.dispose();

  // 3. Fluted Tapered Column Shaft + Capital + Lamplighter Crossbar + Gas Valve
  const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rColBot * 1.14, 0],
    [L.rColBot, L.colH * 0.04],
    [L.rColMid * 1.05, L.colH * 0.46],
    [L.rColMid * 1.18, L.colH * 0.49],
    [L.rColMid * 1.02, L.colH * 0.52],
    [L.rColTop, L.colH * 0.90],
    [L.rColTop * 1.38, L.colH * 0.95],
    [L.rColTop * 1.62, L.colH * 0.99],
    [L.rColTop * 1.48, L.colH],
    [0, L.colH]
  ], 14, null, 40));
  const shaftMesh = markNamedPart(makeMesh('lamp_fluted_column', shaftGeo, matIron));
  shaftMesh.position.set(0, L.colBaseY, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const fluteY0 = L.colBaseY + L.colH * 0.06;
  const fluteY1 = L.colBaseY + L.colH * 0.88;
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI * 2) / 8;
    const rBot = L.rColBot * 0.95;
    const rTop = L.rColTop * 0.95;
    const fluteGeo = makeTaperedTube(
      [
        [Math.cos(ang) * rBot, fluteY0, Math.sin(ang) * rBot],
        [Math.cos(ang) * (L.rColMid * 0.98), (fluteY0 + fluteY1) * 0.5, Math.sin(ang) * (L.rColMid * 0.98)],
        [Math.cos(ang) * rTop, fluteY1, Math.sin(ang) * rTop]
      ],
      [0.011 * S, 0.0095 * S, 0.008 * S],
      8, 6, { capEnds: true }
    );
    animGroup.add(makeMesh(`lamp_column_flute_${i + 1}`, fluteGeo, matPatina));
    fluteGeo.dispose();
  }

  const capitalRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rColTop * 1.68, 0], [L.rColTop * 1.72, 0.022 * S], [L.rColTop * 1.56, 0.044 * S], [0, 0.044 * S]
  ], 12, null, 38));
  const capitalRing = markNamedPart(makeMesh('lamp_capital_ring', capitalRingGeo, matBrass));
  capitalRing.position.set(0, L.colTopY - 0.048 * S, 0);
  animGroup.add(capitalRing);
  capitalRingGeo.dispose();

  const ladderBarGeo = makeTaperedTube(
    [[-L.ladderHalfW, L.ladderBarY, 0], [0, L.ladderBarY, 0], [L.ladderHalfW, L.ladderBarY, 0]],
    [0.014 * S, 0.018 * S, 0.014 * S],
    10, 8, { capEnds: true }
  );
  const ladderBar = markNamedPart(makeMesh('lamp_ladder_crossbar', ladderBarGeo, matIron));
  animGroup.add(ladderBar);
  ladderBarGeo.dispose();

  const finialBallGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.018 * S, 0.004 * S], [0.028 * S, 0.022 * S], [0.022 * S, 0.040 * S], [0.008 * S, 0.056 * S], [0, 0.062 * S]
  ], 10, null, 45));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ball = makeMesh(`lamp_ladder_finial_${tag}`, finialBallGeo, matBrass);
    ball.position.set(sx * (L.ladderHalfW - 0.006 * S), L.ladderBarY, 0);
    ball.rotation.z = -sx * (Math.PI / 2);
    animGroup.add(ball);

    const scrollGeo = makeTaperedTube([
      [sx * (L.rColTop * 0.85), L.ladderBarY - 0.13 * S, 0],
      [sx * (L.rColTop + 0.075 * S), L.ladderBarY - 0.095 * S, 0],
      [sx * (L.ladderHalfW * 0.62), L.ladderBarY - 0.03 * S, 0],
      [sx * (L.ladderHalfW * 0.72), L.ladderBarY + 0.006 * S, 0]
    ], 0.0085 * S, 10, 6, { capEnds: true });
    animGroup.add(makeMesh(`lamp_ladder_scroll_${tag}`, scrollGeo, matPatina));
    scrollGeo.dispose();
  }
  finialBallGeo.dispose();

  const valveBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 3.0));
  const valveBox = markNamedPart(makeMesh('lamp_gas_valve', valveBoxGeo, matBrass));
  valveBox.position.set(L.rColMid + 0.016 * S, L.ladderBarY - 0.22 * S, 0);
  animGroup.add(valveBox);
  valveBoxGeo.dispose();

  const valvePullGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 6, 12);
  const valvePull = makeMesh('lamp_gas_pull_ring', valvePullGeo, matBrass);
  valvePull.position.set(L.rColMid + 0.036 * S, L.ladderBarY - 0.258 * S, 0);
  animGroup.add(valvePull);
  valvePullGeo.dispose();

  // 4. Optional Cantilevered Victorian Street Nameplate Sign (-X side)
  if (hasStreetSign) {
    const signW = 0.44 * S;
    const signH = 0.19 * S;
    const signD = 0.028 * S;
    const signCenterX = -(L.rColMid + 0.055 * S + signW * 0.5);

    const clampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rColMid * 1.32, 0], [L.rColMid * 1.36, 0.045 * S], [L.rColMid * 1.28, 0.09 * S], [0, 0.09 * S]
    ], 12, null, 38));
    const clampRing = makeMesh('lamp_sign_clamp', clampGeo, matBrass);
    clampRing.position.set(0, L.signY - 0.045 * S, 0);
    animGroup.add(clampRing);
    clampGeo.dispose();

    const topArmGeo = makeTaperedTube([
      [-(L.rColMid * 0.8), L.signY + signH * 0.44, 0],
      [signCenterX + signW * 0.35, L.signY + signH * 0.46, 0],
      [signCenterX - signW * 0.48, L.signY + signH * 0.46, 0]
    ], 0.010 * S, 8, 6, { capEnds: true });
    animGroup.add(makeMesh('lamp_sign_top_arm', topArmGeo, matIron));
    topArmGeo.dispose();

    const botBraceGeo = makeTaperedTube([
      [-(L.rColMid * 0.8), L.signY - signH * 0.92, 0],
      [signCenterX + signW * 0.22, L.signY - signH * 0.68, 0],
      [signCenterX - signW * 0.18, L.signY - signH * 0.44, 0]
    ], 0.009 * S, 10, 6, { capEnds: true });
    animGroup.add(makeMesh('lamp_sign_brace', botBraceGeo, matPatina));
    botBraceGeo.dispose();

    const signFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.010 * S, 2, 2.5));
    const signFrame = markNamedPart(makeMesh('lamp_street_sign', signFrameGeo, matIron));
    signFrame.position.set(signCenterX, L.signY, 0);
    animGroup.add(signFrame);
    signFrameGeo.dispose();

    for (const face of ['+z', '-z']) {
      mountSurfaceDecal(`lamp_street_sign_decal_${face === '+z' ? 'f' : 'b'}`, signFrame, matSignDecal, [signW * 0.88, signH * 0.82], {
        face,
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });
    }

    const signTipBallGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    const signTipBall = makeMesh('lamp_sign_tip_finial', signTipBallGeo, matBrass);
    signTipBall.position.set(signCenterX - signW * 0.5 - 0.012 * S, L.signY + signH * 0.46, 0);
    animGroup.add(signTipBall);
    signTipBallGeo.dispose();
  }

  // 5. Core Pivot for Gaslight Mantle Flame(s) + Hexagonal Victorian Lantern Assembler
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lanternCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  function buildLanternHead(prefix, centerX, baseY) {
    const cageBotY = baseY + L.lanternCradleH;
    const cageTopY = cageBotY + L.lanternCageH;
    const hoodTopY = cageTopY + L.lanternHoodH;

    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rColTop * 1.25, 0],
      [L.rColTop * 1.05, L.lanternCradleH * 0.42],
      [L.rLanternBot * 1.02, L.lanternCradleH],
      [0, L.lanternCradleH]
    ], 12, null, 40));
    const cradle = makeMesh(`${prefix}_cradle`, cradleGeo, matIron);
    cradle.position.set(centerX, baseY, 0);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const botRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLanternBot * 1.12, 0],
      [L.rLanternBot * 1.16, 0.024 * S],
      [L.rLanternBot * 1.04, 0.042 * S],
      [0, 0.042 * S]
    ], 6, null, 35));
    const botRim = markNamedPart(makeMesh(`${prefix}_bot_rim`, botRimGeo, matIron));
    botRim.position.set(centerX, cageBotY - 0.010 * S, 0);
    animGroup.add(botRim);
    botRimGeo.dispose();

    const topRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLanternTop * 1.10, 0],
      [L.rLanternTop * 1.16, 0.022 * S],
      [L.rLanternTop * 1.04, 0.040 * S],
      [0, 0.040 * S]
    ], 6, null, 35));
    const topRim = markNamedPart(makeMesh(`${prefix}_top_rim`, topRimGeo, matBrass));
    topRim.position.set(centerX, cageTopY - 0.012 * S, 0);
    animGroup.add(topRim);
    topRimGeo.dispose();

    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI * 2) / 6;
      const pBot = [centerX + Math.cos(ang) * (L.rLanternBot * 1.03), cageBotY + 0.012 * S, Math.sin(ang) * (L.rLanternBot * 1.03)];
      const pTop = [centerX + Math.cos(ang) * (L.rLanternTop * 1.03), cageTopY + 0.008 * S, Math.sin(ang) * (L.rLanternTop * 1.03)];
      makeStrutBetween(`${prefix}_strut_${i + 1}`, pBot, pTop, [0.011 * S, 0.012 * S], matIron, {
        embed: 0.014 * S, radialSeg: 6, parent: animGroup
      });
    }

    const glassGeo = makeLatheProfile([
      [L.rLanternBot * 0.90, 0],
      [L.rLanternTop * 0.90, L.lanternCageH - 0.016 * S]
    ], 6, null, 35);
    const glassMesh = markNamedPart(makeMesh(`${prefix}_glass_cage`, glassGeo, matGlass, false));
    glassMesh.position.set(centerX, cageBotY + 0.012 * S, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const burnerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.014 * S, 0.045 * S],
      [0.012 * S, 0.135 * S],
      [0.032 * S, 0.158 * S],
      [0.026 * S, 0.185 * S],
      [0, 0.185 * S]
    ], 10, null, 40));
    const burner = makeMesh(`${prefix}_gas_burner`, burnerGeo, matCeramic);
    burner.position.set(centerX, cageBotY + 0.015 * S, 0);
    animGroup.add(burner);
    burnerGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0.012 * S],
      [0.038 * S, 0.056 * S],
      [0.028 * S, 0.110 * S],
      [0.010 * S, 0.148 * S],
      [0, 0.162 * S]
    ], 10, null, 55);
    const flameMesh = markNamedPart(makeMesh(`${prefix}_gas_mantle`, flameGeo, matFlame, false));
    flameMesh.position.set(centerX, (cageBotY + 0.185 * S) - L.lanternCenterY, 0);
    corePivot.add(flameMesh);
    flameGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLanternTop * 1.18, 0],
      [L.rLanternTop * 0.92, L.lanternHoodH * 0.34],
      [L.rLanternTop * 0.56, L.lanternHoodH * 0.68],
      [L.rLanternTop * 0.36, L.lanternHoodH * 0.88],
      [L.rLanternTop * 0.44, L.lanternHoodH],
      [0, L.lanternHoodH]
    ], 6, null, 35));
    const hood = markNamedPart(makeMesh(`${prefix}_pagoda_hood`, hoodGeo, matIron));
    hood.position.set(centerX, cageTopY + 0.022 * S, 0);
    animGroup.add(hood);
    hoodGeo.dispose();

    const ventGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLanternTop * 0.32, 0],
      [L.rLanternTop * 0.32, 0.038 * S],
      [L.rLanternTop * 0.42, 0.050 * S],
      [L.rLanternTop * 0.24, 0.075 * S],
      [0.018 * S, 0.095 * S],
      [0.008 * S, L.lanternFinialH],
      [0, L.lanternFinialH + 0.015 * S]
    ], 10, null, 40));
    const ventFinial = markNamedPart(makeMesh(`${prefix}_spire_finial`, ventGeo, matBrass));
    ventFinial.position.set(centerX, hoodTopY + 0.012 * S, 0);
    animGroup.add(ventFinial);
    ventGeo.dispose();
  }

  if (lanternHeads === 'single') {
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const cs = Math.cos(ang);
      const sn = Math.sin(ang);
      const bracketGeo = makeTaperedTube([
        [cs * (L.rColTop * 0.9), L.colTopY - 0.14 * S, sn * (L.rColTop * 0.9)],
        [cs * (L.rLanternBot * 1.25), L.colTopY - 0.06 * S, sn * (L.rLanternBot * 1.25)],
        [cs * (L.rLanternBot * 1.02), L.lanternBaseY + L.lanternCradleH + 0.005 * S, sn * (L.rLanternBot * 1.02)]
      ], 0.0095 * S, 10, 6, { capEnds: true });
      animGroup.add(makeMesh(`lamp_capital_scroll_${i + 1}`, bracketGeo, matPatina));
      bracketGeo.dispose();
    }
    buildLanternHead('lantern_main', 0, L.lanternBaseY);
  } else {
    const centerSpireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rColTop * 1.15, 0], [L.rColTop * 0.72, 0.10 * S], [0.024 * S, 0.20 * S], [0.008 * S, 0.34 * S], [0, 0.36 * S]
    ], 10, null, 40));
    const centerSpire = markNamedPart(makeMesh('lamp_center_spire', centerSpireGeo, matBrass));
    centerSpire.position.set(0, L.colTopY - 0.01 * S, 0);
    animGroup.add(centerSpire);
    centerSpireGeo.dispose();

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const armGeo = makeTaperedTube([
        [sx * 0.02 * S, L.colTopY - 0.04 * S, 0],
        [sx * (L.armSpanX * 0.42), L.colTopY - 0.08 * S, 0],
        [sx * (L.armSpanX * 0.86), L.colTopY + 0.02 * S, 0],
        [sx * L.armSpanX, L.lanternBaseY + 0.018 * S, 0]
      ], [0.022 * S, 0.019 * S, 0.017 * S, 0.018 * S], 14, 8, { capEnds: true });
      animGroup.add(markNamedPart(makeMesh(`lamp_swan_arm_${tag}`, armGeo, matIron)));
      armGeo.dispose();

      const underScrollGeo = makeTaperedTube([
        [sx * (L.rColTop * 0.85), L.colTopY - 0.24 * S, 0],
        [sx * (L.armSpanX * 0.45), L.colTopY - 0.18 * S, 0],
        [sx * (L.armSpanX * 0.78), L.colTopY - 0.04 * S, 0]
      ], 0.010 * S, 10, 6, { capEnds: true });
      animGroup.add(makeMesh(`lamp_arm_scroll_${tag}`, underScrollGeo, matPatina));
      underScrollGeo.dispose();

      buildLanternHead(`lantern_${tag}`, sx * L.armSpanX, L.lanternBaseY);
    }
  }

  // 6. Standard Sockets & Tight Analytical Colliders
  addSocket('top_stack', animGroup, [0, lanternHeads === 'single' ? L.topFinialY : L.colTopY + 0.35 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.signY, L.rColMid + 0.018 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addCollider({
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.pedTopY * 0.5, 0],
    halfExtents: [L.rPlinth, L.pedTopY * 0.5, L.rPlinth],
    layer: 'prop'
  });
  addCollider({
    name: 'col_lamp_shaft',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, (L.pedTopY + L.colTopY) * 0.5, 0],
    radius: L.rColBot * 1.15,
    height: Math.max(0.2 * S, L.colTopY - L.pedTopY),
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_lamp_crown',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.lanternBaseY + L.lanternTotalH * 0.5, 0],
    halfExtents: [
      lanternHeads === 'double' ? L.armSpanX + L.rLanternTop * 1.15 : L.rLanternTop * 1.18,
      L.lanternTotalH * 0.5,
      L.rLanternTop * 1.18
    ],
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