// Asset: train_station_lamp_post | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Heritage railway platform lamp post with single/twin lanterns, hanging platform sign, and dual-face station clock.
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'train_station_lamp_post',
  name: 'Train Station Lamp Post',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'station_signage', 'customizable_colorway'],
  sceneTags: ['train_station', 'railway', 'lamp_post', 'lantern', 'victorian', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown finial for perched birds, banners, or small decorative toppers',
    slot_1: 'Primary lantern filament core for warm light or moth/firefly VFX',
    slot_2: 'Secondary lantern core or upper bracket anchor for hanging props or VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_green',
      options: ['heritage_green', 'victorian_iron', 'brass_express']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.30,
      min: 2.60,
      max: 4.00,
      step: 0.10
    },
    lanternCount: {
      type: 'select',
      group: 'structure',
      default: 'twin',
      options: ['single', 'twin']
    },
    hasPlatformSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStationClock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Heritage Twin Platform Lamp',
      values: { colorway: 'heritage_green', accentColor: '', postHeight: 3.30, lanternCount: 'twin', hasPlatformSign: true, hasStationClock: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Single Station Lamp',
      values: { colorway: 'victorian_iron', accentColor: '', postHeight: 2.60, lanternCount: 'single', hasPlatformSign: false, hasStationClock: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Express Concourse Lamp',
      values: { colorway: 'brass_express', accentColor: '', postHeight: 4.00, lanternCount: 'twin', hasPlatformSign: true, hasStationClock: true, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Platform Glow',
      values: { colorway: 'heritage_green', accentColor: '#FF9E2C', postHeight: 3.40, lanternCount: 'twin', hasPlatformSign: true, hasStationClock: false, nightMode: true }
    },
    alt_silhouette: {
      label: 'Victorian Clock & Sign Post',
      values: { colorway: 'victorian_iron', accentColor: '#00E5FF', postHeight: 3.00, lanternCount: 'single', hasPlatformSign: true, hasStationClock: true, nightMode: false }
    }
  },
  relatedAssets: [
    'railway_platform_bench',
    'station_ticket_kiosk',
    'heritage_departure_board',
    'vintage_wall_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_green', 'victorian_iron', 'brass_express'], 'heritage_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.60, 4.00, 3.30);
  const lanternCount = pick(options.lanternCount, ['single', 'twin'], 'twin');
  const hasPlatformSign = options.hasPlatformSign !== undefined ? Boolean(options.hasPlatformSign) : true;
  const hasStationClock = options.hasStationClock !== undefined ? Boolean(options.hasStationClock) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, postHeight, lanternCount, hasPlatformSign, hasStationClock, nightMode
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
    heritage_green: { iron: '#284238', brass: '#D4A24C', stone: '#7A828E', enamel: '#1D352C', enamelText: '#FFF6E5', glow: '#FF9E2C' },
    victorian_iron: { iron: '#353C46', brass: '#C49A52', stone: '#6D7480', enamel: '#252B34', enamelText: '#F4E8D1', glow: '#FFB347' },
    brass_express:  { iron: '#4A2C2A', brass: '#E2B454', stone: '#8B857C', enamel: '#361E1E', enamelText: '#FFF4DC', glow: '#FFAA33' }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const isTwin = lanternCount === 'twin';
  const W = 0.86 + 0.14 * (postHeight / 3.30);
  const plinthH = 0.12 * W;
  const pedH = 0.72 * W;
  const pedTopY = plinthH + pedH;
  const capH = 0.16 * W;
  const headAllowance = isTwin ? 0.60 * W : 0.66 * W;
  const capBotY = Math.max(pedTopY + 0.90 * W, postHeight - headAllowance - capH);
  const capTopY = capBotY + capH;
  const rPlinth = 0.27 * W;
  const rFlange = 0.225 * W;
  const rPedBot = 0.155 * W;
  const rPedTop = 0.125 * W;
  const rColBot = 0.098 * W;
  const rColTop = 0.066 * W;
  const armSpan = 0.44 * W;
  const armTipY = capTopY + 0.05 * W;
  const signY = pedTopY + (capBotY - pedTopY) * 0.66;
  const clockY = pedTopY + (capBotY - pedTopY) * 0.54;
  const rClock = 0.175 * W;
  const rClockFace = 0.144 * W;

  const L = strictLayout({
    W, postHeight, plinthH, pedH, pedTopY, capH, capBotY, capTopY,
    rPlinth, rFlange, rPedBot, rPedTop, rColBot, rColTop,
    armSpan, armTipY, signY, clockY, rClock, rClockFace
  });

  const matStone = makeMat('mat_lamp_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_lamp_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.44,
    metalness: 0.48,
    hdrMetalness: 0.82,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matEnamel = makeMat('mat_lamp_enamel', 'secondary_trim', {
    color: pal.enamel,
    roughness: 0.34,
    metalness: 0.12
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#D8EEF8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 6
  });
  const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_station_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6E7C8';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CENTRAL RAIL', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillText('EST. 1898', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28, transparent: false });

  const matSignDecal = makeCanvasDecal('mat_platform_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.enamel;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F6E7C8';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = pal.enamelText;
    ctx2d.font = 'bold 58px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PLATFORM 1', w * 0.5, h * 0.42, w - 76);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('EXPRESS LINE', w * 0.5, h * 0.74, w - 84);
  }, { width: 512, height: 256, roughness: 0.30, metalness: 0.10, transparent: false });

  const matClockDecal = makeCanvasDecal('mat_clock_face_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FFF7E4';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2A2622';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const isQuarter = i % 3 === 0;
      const rIn = rad * (isQuarter ? 0.68 : 0.76);
      const rOut = rad * 0.88;
      ctx2d.strokeStyle = '#1E1D1B';
      ctx2d.lineWidth = isQuarter ? 7 : 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
      ctx2d.lineTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#1E1D1B';
    ctx2d.lineWidth = 9;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx - rad * 0.42, cy - rad * 0.24);
    ctx2d.stroke();
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#B83A3A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    roughness: 0.28,
    metalness: 0.05,
    clipCircle: true,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFF0C8',
    nightEmissiveIntensity: 0.52
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_stone) matByName.mat_lamp_stone.color.set(p.stone);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_enamel) matByName.mat_lamp_enamel.color.set(p.enamel);
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lamp_glow, gHex, 1.55);
    }
    if (matByName.mat_clock_face_decal) {
      setDayEmissive(matByName.mat_clock_face_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_clock_face_decal, '#FFF0C8', 0.52);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.76],
    [L.rPlinth * 0.89, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('lamp_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.012],
    [L.rFlange, L.plinthH - 0.012],
    [L.rFlange, L.plinthH + 0.048 * L.W],
    [L.rPedBot * 1.12, L.plinthH + 0.095 * L.W],
    [L.rPedBot, L.plinthH + 0.145 * L.W],
    [L.rPedTop, L.pedTopY - 0.11 * L.W],
    [L.rPedBot * 1.06, L.pedTopY - 0.06 * L.W],
    [L.rPedBot * 1.06, L.pedTopY - 0.025 * L.W],
    [L.rColBot * 1.12, L.pedTopY],
    [0, L.pedTopY]
  ], lodSeg(12, 8)));
  const pedMesh = markNamedPart(makeMesh('lamp_pedestal', pedGeo, matIron));
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.016 * L.W, 0.018 * L.W, 0.032 * L.W, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`lamp_base_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(a) * (L.rFlange * 0.83), L.plinthH + 0.052 * L.W, Math.sin(a) * (L.rFlange * 0.83));
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const plaqueY = L.plinthH + L.pedH * 0.50;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * L.W, 0.092 * L.W, 0.034 * L.W, 0.008 * L.W, 1, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('lamp_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, plaqueY, L.rPedBot * 0.90);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('lamp_front_plaque_decal', plaqueMesh, matPlaqueDecal, [0.142 * L.W, 0.074 * L.W], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * L.W, 0.24 * L.W, 0.036 * L.W, 0.009 * L.W, 1, 2.4));
  const hatchMesh = markNamedPart(makeMesh('lamp_service_hatch', hatchGeo, matIron));
  hatchMesh.position.set(0, plaqueY, -L.rPedBot * 0.90);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const keyholeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * L.W, 0.044 * L.W, 0.016 * L.W, 0.005 * L.W, 1, 2.4));
  const keyholeMesh = makeMesh('lamp_hatch_keyhole', keyholeGeo, matBrass);
  keyholeMesh.position.set(0, plaqueY + 0.04 * L.W, -L.rPedBot * 0.90 - 0.020 * L.W);
  animGroup.add(keyholeMesh);
  keyholeGeo.dispose();

  const midColY = L.pedTopY + (L.capBotY - L.pedTopY) * 0.46;
  const colGeo = makeLatheProfile([
    [0, L.pedTopY - 0.02],
    [L.rColBot, L.pedTopY - 0.02],
    [L.rColBot * 0.96, L.pedTopY + 0.06 * L.W],
    [L.rColBot * 0.84, midColY - 0.04 * L.W],
    [L.rColBot * 0.94, midColY],
    [L.rColBot * 0.82, midColY + 0.04 * L.W],
    [L.rColTop, L.capBotY + 0.02],
    [0, L.capBotY + 0.02]
  ], lodSeg(14, 10));
  const colMesh = markNamedPart(makeMesh('lamp_main_column', colGeo, matIron));
  animGroup.add(colMesh);
  colGeo.dispose();

  const midRingGeo = new THREE.TorusGeometry(L.rColBot * 0.92, 0.016 * L.W, 8, lodSeg(14, 10));
  const midRingMesh = makeMesh('lamp_mid_brass_collar', midRingGeo, matBrass);
  midRingMesh.rotation.x = Math.PI / 2;
  midRingMesh.position.set(0, midColY, 0);
  animGroup.add(midRingMesh);
  midRingGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.capBotY - 0.015],
    [L.rColTop * 1.18, L.capBotY - 0.015],
    [L.rColTop * 1.38, L.capBotY + L.capH * 0.25],
    [L.rColTop * 1.92, L.capBotY + L.capH * 0.72],
    [L.rColTop * 1.98, L.capBotY + L.capH * 0.90],
    [L.rColTop * 1.45, L.capTopY],
    [0, L.capTopY]
  ], lodSeg(12, 8)));
  const capMesh = markNamedPart(makeMesh('lamp_capital_bell', capGeo, matIron));
  animGroup.add(capMesh);
  capGeo.dispose();

  const ladderY = L.capBotY + 0.025 * L.W;
  const ladderSpan = 0.23 * L.W;
  makeStrutBetween('lamp_ladder_rest_bar', [0, ladderY, -ladderSpan], [0, ladderY, ladderSpan], 0.014 * L.W, matIron, {
    embed: 0.008,
    radialSeg: 8,
    parent: animGroup
  });
  const knobGeo = new THREE.SphereGeometry(0.024 * L.W, 8, 6);
  for (const [kIdx, sz] of [[1, -1], [2, 1]]) {
    const knob = makeMesh(`lamp_ladder_knob_${kIdx}`, knobGeo, matBrass);
    knob.position.set(0, ladderY, sz * (ladderSpan + 0.012 * L.W));
    animGroup.add(knob);
  }
  knobGeo.dispose();

  const buildLanternHead = (prefix, centerPos, scaleK) => {
    const cx = centerPos[0];
    const cy = centerPos[1];
    const cz = centerPos[2];
    const lanGroup = new THREE.Group();
    lanGroup.name = `${prefix}_group`;
    lanGroup.position.set(cx, cy, cz);
    animGroup.add(lanGroup);

    const galleryGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.056 * scaleK, 0],
      [0.088 * scaleK, 0.045 * scaleK],
      [0.145 * scaleK, 0.095 * scaleK],
      [0.132 * scaleK, 0.112 * scaleK],
      [0, 0.112 * scaleK]
    ], 6));
    const gallery = markNamedPart(makeMesh(`${prefix}_gallery`, galleryGeo, matBrass));
    lanGroup.add(gallery);
    galleryGeo.dispose();

    const rBotRim = 0.128 * scaleK;
    const rTopRim = 0.158 * scaleK;
    const yBotRim = 0.095 * scaleK;
    const yTopRim = 0.365 * scaleK;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const pA = [Math.cos(a) * rBotRim, yBotRim, Math.sin(a) * rBotRim];
      const pB = [Math.cos(a) * rTopRim, yTopRim, Math.sin(a) * rTopRim];
      makeStrutBetween(`${prefix}_mullion_${i + 1}`, pA, pB, 0.011 * scaleK, matIron, {
        embed: 0.014 * scaleK,
        radialSeg: 6,
        parent: lanGroup
      });
    }

    const glassGeo = makeLatheProfile([
      [0, yBotRim + 0.008 * scaleK],
      [0.105 * scaleK, yBotRim + 0.008 * scaleK],
      [0.132 * scaleK, yTopRim - 0.006 * scaleK],
      [0, yTopRim - 0.006 * scaleK]
    ], 6);
    const glassMesh = markNamedPart(makeMesh(`${prefix}_glass`, glassGeo, matGlass, false));
    lanGroup.add(glassMesh);
    glassGeo.dispose();

    const stemGeo = makeLatheProfile([
      [0, 0.095 * scaleK],
      [0.026 * scaleK, 0.095 * scaleK],
      [0.018 * scaleK, 0.155 * scaleK],
      [0.030 * scaleK, 0.172 * scaleK],
      [0, 0.172 * scaleK]
    ], 8);
    const stemMesh = makeMesh(`${prefix}_bulb_stem`, stemGeo, matBrass);
    lanGroup.add(stemMesh);
    stemGeo.dispose();

    const bulbGeo = makeLatheProfile([
      [0, 0.165 * scaleK],
      [0.024 * scaleK, 0.165 * scaleK],
      [0.048 * scaleK, 0.225 * scaleK],
      [0.044 * scaleK, 0.268 * scaleK],
      [0.018 * scaleK, 0.295 * scaleK],
      [0, 0.302 * scaleK]
    ], 10);
    const bulbMesh = markNamedPart(makeMesh(`${prefix}_filament_core`, bulbGeo, matGlow, false));
    lanGroup.add(bulbMesh);
    bulbGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, yTopRim - 0.012 * scaleK],
      [0.195 * scaleK, yTopRim - 0.008 * scaleK],
      [0.172 * scaleK, yTopRim + 0.036 * scaleK],
      [0.105 * scaleK, yTopRim + 0.092 * scaleK],
      [0.062 * scaleK, yTopRim + 0.118 * scaleK],
      [0.072 * scaleK, yTopRim + 0.142 * scaleK],
      [0.036 * scaleK, yTopRim + 0.168 * scaleK],
      [0, yTopRim + 0.172 * scaleK]
    ], 6));
    const hoodMesh = markNamedPart(makeMesh(`${prefix}_hood`, hoodGeo, matIron));
    lanGroup.add(hoodMesh);
    hoodGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, yTopRim + 0.162 * scaleK],
      [0.022 * scaleK, yTopRim + 0.168 * scaleK],
      [0.030 * scaleK, yTopRim + 0.198 * scaleK],
      [0.014 * scaleK, yTopRim + 0.228 * scaleK],
      [0.005 * scaleK, yTopRim + 0.258 * scaleK],
      [0, yTopRim + 0.262 * scaleK]
    ], 8));
    const finialMesh = makeMesh(`${prefix}_finial`, finialGeo, matBrass);
    lanGroup.add(finialMesh);
    finialGeo.dispose();

    return {
      group: lanGroup,
      corePos: [cx, cy + 0.235 * scaleK, cz],
      topPos: [cx, cy + yTopRim + 0.262 * scaleK, cz]
    };
  };

  let topSocketPos = [0, L.capTopY + 0.30 * L.W, 0];
  let slot1Pos = [0, L.capTopY + 0.24 * L.W, 0];
  let slot2Pos = [0.40 * L.W, L.signY, 0];

  if (!isTwin) {
    const mainLantern = buildLanternHead('lantern_center', [0, L.capTopY - 0.015, 0], 1.06 * L.W);
    slot1Pos = mainLantern.corePos;
    topSocketPos = mainLantern.topPos;
  } else {
    const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.capTopY - 0.015],
      [0.068 * L.W, L.capTopY - 0.015],
      [0.042 * L.W, L.capTopY + 0.08 * L.W],
      [0.056 * L.W, L.capTopY + 0.13 * L.W],
      [0.024 * L.W, L.capTopY + 0.19 * L.W],
      [0.007 * L.W, L.capTopY + 0.28 * L.W],
      [0, L.capTopY + 0.285 * L.W]
    ], 8));
    const spireMesh = markNamedPart(makeMesh('lamp_center_spire', spireGeo, matBrass));
    animGroup.add(spireMesh);
    spireGeo.dispose();
    topSocketPos = [0, L.capTopY + 0.285 * L.W, 0];

    for (const [sideIdx, sx] of [[1, -1], [2, 1]]) {
      const sideTag = sx < 0 ? 'r' : 'l';
      const armGeo = makeTaperedTube([
        [sx * 0.03 * L.W, L.capTopY - 0.045 * L.W, 0],
        [sx * L.armSpan * 0.38, L.capTopY - 0.01 * L.W, 0],
        [sx * L.armSpan * 0.78, L.armTipY - 0.045 * L.W, 0],
        [sx * L.armSpan, L.armTipY + 0.01 * L.W, 0]
      ], [0.032 * L.W, 0.026 * L.W, 0.022 * L.W, 0.024 * L.W], 14, 8);
      const armMesh = markNamedPart(makeMesh(`lamp_arm_${sideTag}`, armGeo, matIron));
      animGroup.add(armMesh);
      armGeo.dispose();

      const scrollGeo = makeTaperedTube([
        [sx * 0.048 * L.W, L.capBotY - 0.18 * L.W, 0],
        [sx * L.armSpan * 0.28, L.capBotY - 0.10 * L.W, 0],
        [sx * L.armSpan * 0.48, L.capTopY - 0.06 * L.W, 0],
        [sx * L.armSpan * 0.66, L.armTipY - 0.035 * L.W, 0]
      ], [0.016 * L.W, 0.014 * L.W, 0.013 * L.W, 0.015 * L.W], 12, 6);
      const scrollMesh = makeMesh(`lamp_arm_scroll_${sideTag}`, scrollGeo, matBrass);
      animGroup.add(scrollMesh);
      scrollGeo.dispose();

      const lan = buildLanternHead(`lantern_${sideTag}`, [sx * L.armSpan, L.armTipY - 0.012, 0], 0.90 * L.W);
      if (sideIdx === 1) slot1Pos = lan.corePos;
      if (sideIdx === 2) slot2Pos = lan.corePos;
    }
  }

  if (hasPlatformSign) {
    const signCollarGeo = new THREE.TorusGeometry(L.rColTop * 1.18, 0.018 * L.W, 8, 12);
    const signCollar = makeMesh('platform_sign_collar', signCollarGeo, matBrass);
    signCollar.rotation.x = Math.PI / 2;
    signCollar.position.set(0, L.signY + 0.165 * L.W, 0);
    animGroup.add(signCollar);
    signCollarGeo.dispose();

    const barY = L.signY + 0.165 * L.W;
    const barEndX = 0.66 * L.W;
    makeStrutBetween('platform_sign_bar', [0.03 * L.W, barY, 0], [barEndX, barY, 0], 0.016 * L.W, matIron, {
      embed: 0.012,
      radialSeg: 8,
      parent: animGroup
    });
    makeStrutBetween('platform_sign_brace', [0.04 * L.W, L.signY - 0.03 * L.W, 0], [0.30 * L.W, barY, 0], 0.013 * L.W, matBrass, {
      embed: 0.014,
      radialSeg: 6,
      parent: animGroup
    });

    const barTipGeo = new THREE.SphereGeometry(0.025 * L.W, 8, 6);
    const barTip = makeMesh('platform_sign_tip', barTipGeo, matBrass);
    barTip.position.set(barEndX + 0.012 * L.W, barY, 0);
    animGroup.add(barTip);
    barTipGeo.dispose();

    for (const [lIdx, lx] of [[1, 0.26 * L.W], [2, 0.54 * L.W]]) {
      makeStrutBetween(`platform_sign_link_${lIdx}`, [lx, barY, 0], [lx, L.signY + 0.098 * L.W, 0], 0.010 * L.W, matBrass, {
        embed: 0.014,
        radialSeg: 6,
        parent: animGroup
      });
    }

    const boardW = 0.46 * L.W;
    const boardH = 0.21 * L.W;
    const boardD = 0.036 * L.W;
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(boardW, boardH, boardD, 0.010 * L.W, 1, 2.4));
    const boardMesh = markNamedPart(makeMesh('platform_sign_board', boardGeo, matEnamel));
    boardMesh.position.set(0.40 * L.W, L.signY, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    mountSurfaceDecal('platform_sign_front', boardMesh, matSignDecal, [boardW * 0.90, boardH * 0.86], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
    mountSurfaceDecal('platform_sign_back', boardMesh, matSignDecal, [boardW * 0.90, boardH * 0.86], {
      face: '-z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  if (hasStationClock) {
    const clockCenterX = -0.34 * L.W;
    const clockCollarGeo = new THREE.TorusGeometry(L.rColTop * 1.24, 0.018 * L.W, 8, 12);
    const clockCollar = makeMesh('station_clock_collar', clockCollarGeo, matBrass);
    clockCollar.rotation.x = Math.PI / 2;
    clockCollar.position.set(0, L.clockY, 0);
    animGroup.add(clockCollar);
    clockCollarGeo.dispose();

    makeStrutBetween('station_clock_arm', [-0.03 * L.W, L.clockY, 0], [clockCenterX + L.rClock * 0.85, L.clockY, 0], 0.018 * L.W, matIron, {
      embed: 0.015,
      radialSeg: 8,
      parent: animGroup
    });
    makeStrutBetween('station_clock_brace', [-0.04 * L.W, L.clockY - 0.19 * L.W, 0], [clockCenterX + L.rClock * 0.65, L.clockY - 0.02 * L.W, 0], 0.013 * L.W, matBrass, {
      embed: 0.015,
      radialSeg: 6,
      parent: animGroup
    });

    const halfDepth = 0.052 * L.W;
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -halfDepth],
      [L.rClockFace, -halfDepth],
      [L.rClock, -halfDepth * 0.72],
      [L.rClock, halfDepth * 0.72],
      [L.rClockFace, halfDepth],
      [0, halfDepth]
    ], lodSeg(18, 12)));
    const drumMesh = markNamedPart(makeMesh('station_clock_drum', drumGeo, matBrass));
    drumMesh.rotation.x = Math.PI / 2;
    drumMesh.position.set(clockCenterX, L.clockY, 0);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    const faceDiameter = L.rClockFace * 1.80;
    mountSurfaceDecal('station_clock_face_front', drumMesh, matClockDecal, [faceDiameter, faceDiameter], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
    mountSurfaceDecal('station_clock_face_back', drumMesh, matClockDecal, [faceDiameter, faceDiameter], {
      face: '-z',
      shape: 'circle',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.026 * L.W, 0],
      [0.032 * L.W, 0.028 * L.W],
      [0.014 * L.W, 0.055 * L.W],
      [0, 0.064 * L.W]
    ], 8));
    const crownMesh = makeMesh('station_clock_crown', crownGeo, matIron);
    crownMesh.position.set(clockCenterX, L.clockY + L.rClock - 0.012 * L.W, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();
  }

  addSocket('top_stack', animGroup, topSocketPos, [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, slot1Pos, [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_2', animGroup, slot2Pos, [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([plinthMesh, pedMesh], {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([colMesh, capMesh], {
    name: 'col_lamp_column',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}