// Asset: urban_road_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Pivot: bottom-center
// Sculpted vinyl-chibi municipal road sign with concrete plinth, utility box, cantilevered street blade, and optional solar LED beacon.

export const meta = {
  id: 'urban_road_sign',
  name: 'Urban Road Sign',
  pack: 'signage_billboard',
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
  affordances: ['placeable_floor', 'street_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'road', 'sign', 'street', 'traffic', 'signage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the sign pole or solar beacon cap for mounting small street cameras or bird props',
    slot_1: 'Mid-pole front clamp anchor for auxiliary traffic reflectors or municipal badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_civic',
      options: ['metro_civic', 'caution_amber', 'expressway_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.40,
      max: 3.60,
      step: 0.15
    },
    signCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasSolarBeacon: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Civic Road Sign',
      values: { colorway: 'metro_civic', accentColor: '', poleHeight: 2.85, signCount: 2, hasSolarBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Caution Sign',
      values: { colorway: 'caution_amber', accentColor: '', poleHeight: 2.40, signCount: 1, hasSolarBeacon: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Expressway Triple Sign',
      values: { colorway: 'expressway_green', accentColor: '', poleHeight: 3.45, signCount: 3, hasSolarBeacon: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Illuminated Beacon Sign',
      values: { colorway: 'metro_civic', accentColor: '#FF9E2C', poleHeight: 3.00, signCount: 2, hasSolarBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Triple Caution Zone Post',
      values: { colorway: 'caution_amber', accentColor: '#00E5FF', poleHeight: 2.70, signCount: 3, hasSolarBeacon: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'urban_traffic_light',
    'street_pedestrian_bollard',
    'city_bus_stop_shelter',
    'municipal_street_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_civic', 'caution_amber', 'expressway_green'], 'metro_civic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.40, 3.60, 2.85);
  const signCount = clampInt(options.signCount, 1, 3, 2);
  const hasSolarBeacon = options.hasSolarBeacon !== undefined ? Boolean(options.hasSolarBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, signCount, hasSolarBeacon, nightMode, scale: scaleVal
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
    metro_civic: {
      signPrimary: '#C93B4B',
      signSecondary: '#2F6FD6',
      signAux: '#EEF3F8',
      pole: '#4B5563',
      trim: '#B8C4D0',
      darkMetal: '#323842',
      concrete: '#8D949E',
      beacon: '#FF9E2C',
      primaryLabel: 'STOP',
      streetLabel: 'CENTRAL AVE',
      auxLabel: 'CITY ZONE'
    },
    caution_amber: {
      signPrimary: '#E5A229',
      signSecondary: '#2E343D',
      signAux: '#F5E6C4',
      pole: '#3D444E',
      trim: '#C4CDD6',
      darkMetal: '#2A2F38',
      concrete: '#838A94',
      beacon: '#FF5A36',
      primaryLabel: 'SLOW',
      streetLabel: 'WORK ZONE',
      auxLabel: '30 KM/H'
    },
    expressway_green: {
      signPrimary: '#2E7D4F',
      signSecondary: '#2F6FD6',
      signAux: '#EBF2F7',
      pole: '#525A66',
      trim: '#BDC8D4',
      darkMetal: '#303742',
      concrete: '#8B929C',
      beacon: '#00E5FF',
      primaryLabel: 'EXIT',
      streetLabel: 'HARBOR BLVD',
      auxLabel: 'EXPRESS'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_civic;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const plinthW = 0.42 * S;
  const plinthH = 0.16 * S;
  const plinthD = 0.42 * S;
  const flangeW = 0.27 * S;
  const flangeH = 0.036 * S;
  const rPole = 0.044 * S;
  const poleTopY = poleHeight * S;
  const bladeH = 0.17 * S;
  const bladeW = 0.80 * S;
  const bladeThick = 0.028 * S;
  const bladeY = poleTopY - 0.15 * S;
  const primarySize = 0.62 * S;
  const primaryThick = 0.032 * S;
  const primaryY = signCount >= 2 ? poleTopY - 0.64 * S : poleTopY - 0.44 * S;
  const auxW = 0.48 * S;
  const auxH = 0.24 * S;
  const auxThick = 0.028 * S;
  const auxY = primaryY - 0.49 * S;
  const utilityBoxY = 0.82 * S;
  const utilityBoxW = 0.16 * S;
  const utilityBoxH = 0.25 * S;
  const utilityBoxD = 0.13 * S;
  const beaconBaseY = poleTopY - 0.018 * S;
  const topSocketY = hasSolarBeacon ? poleTopY + 0.28 * S : poleTopY + 0.085 * S;
  const auxSocketY = 1.48 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, flangeW, flangeH, rPole, poleTopY,
    bladeH, bladeW, bladeThick, bladeY,
    primarySize, primaryThick, primaryY,
    auxW, auxH, auxThick, auxY,
    utilityBoxY, utilityBoxW, utilityBoxH, utilityBoxD,
    beaconBaseY, topSocketY, auxSocketY,
    signCount, hasSolarBeacon
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: weatherMode
  });
  const matPole = makeMat('mat_sign_pole', 'metal_hardware', {
    color: pal.pole, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: weatherMode
  });
  const matTrim = makeMat('mat_sign_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_sign_dark_metal', 'secondary_trim', {
    color: pal.darkMetal, roughness: 0.52, metalness: 0.36, hdrMetalness: 0.68,
    microTexture: true, microKind: 'rubber'
  });
  const matSignPrimary = makeMat('mat_sign_primary', 'primary_surface', {
    color: pal.signPrimary, roughness: 0.40, metalness: 0.06, surfaceFinish: 'satin'
  });
  const matSignSecondary = makeMat('mat_sign_secondary', 'secondary_trim', {
    color: pal.signSecondary, roughness: 0.42, metalness: 0.06, surfaceFinish: 'satin'
  });
  const matSignAux = makeMat('mat_sign_aux', 'secondary_trim', {
    color: pal.signAux, roughness: 0.44, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPrimaryDecal = makeCanvasDecal('mat_sign_primary_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const pad = 22;
    const cut = 132;
    ctx2d.beginPath();
    ctx2d.moveTo(cut, pad);
    ctx2d.lineTo(w - cut, pad);
    ctx2d.lineTo(w - pad, cut);
    ctx2d.lineTo(w - pad, h - cut);
    ctx2d.lineTo(w - cut, h - pad);
    ctx2d.lineTo(cut, h - pad);
    ctx2d.lineTo(pad, h - cut);
    ctx2d.lineTo(pad, cut);
    ctx2d.closePath();
    ctx2d.fillStyle = pal.signPrimary;
    ctx2d.fill();
    ctx2d.lineWidth = 20;
    ctx2d.strokeStyle = colorway === 'caution_amber' ? '#232830' : '#FFFFFF';
    ctx2d.stroke();

    ctx2d.fillStyle = colorway === 'caution_amber' ? '#1E232B' : '#FFFFFF';
    ctx2d.font = 'bold 124px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.primaryLabel, w * 0.5, h * 0.48, w * 0.72);

    ctx2d.fillStyle = colorway === 'caution_amber' ? '#2B313B' : 'rgba(255,255,255,0.88)';
    ctx2d.fillRect(w * 0.28, h * 0.67, w * 0.44, 14);
  }, {
    width: 512, height: 512, roughness: 0.36, metalness: 0.04,
    transparent: true, alphaTest: 0.2,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.38 : 0.04,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.04,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.38
  });

  const matBladeDecal = makeCanvasDecal('mat_sign_blade_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const pad = 10;
    const tipX = w - pad;
    const shoulderX = w - 68;
    ctx2d.beginPath();
    ctx2d.moveTo(pad, pad);
    ctx2d.lineTo(shoulderX, pad);
    ctx2d.lineTo(tipX, h * 0.5);
    ctx2d.lineTo(shoulderX, h - pad);
    ctx2d.lineTo(pad, h - pad);
    ctx2d.closePath();
    ctx2d.fillStyle = pal.signSecondary;
    ctx2d.fill();
    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 56px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.streetLabel, w * 0.44, h * 0.52, w * 0.68);

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.80, h * 0.36);
    ctx2d.lineTo(w * 0.89, h * 0.50);
    ctx2d.lineTo(w * 0.80, h * 0.64);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 512, height: 144, roughness: 0.38, metalness: 0.04,
    transparent: true, alphaTest: 0.2,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.34 : 0.03,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.03,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.34
  });

  const matAuxDecal = makeCanvasDecal('mat_sign_aux_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signAux;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.lineWidth = 16;
    ctx2d.strokeStyle = '#252B34';
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.signPrimary;
    ctx2d.fillRect(30, 30, w - 60, 44);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO', w * 0.5, 53, w * 0.70);
    ctx2d.fillStyle = '#1E242D';
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.fillText(pal.auxLabel, w * 0.5, h * 0.66, w * 0.78);
  }, {
    width: 512, height: 256, roughness: 0.38, metalness: 0.04,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.30 : 0.03,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.03,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.30
  });

  const matSolarDecal = makeCanvasDecal('mat_solar_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1A2D4A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6EA8D8';
    ctx2d.lineWidth = 4;
    for (let i = 1; i < 4; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo((w * i) / 4, 0);
      ctx2d.lineTo((w * i) / 4, h);
      ctx2d.stroke();
    }
    for (let j = 1; j < 6; j++) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, (h * j) / 6);
      ctx2d.lineTo(w, (h * j) / 6);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#9BB8D4';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
  }, { width: 256, height: 256, roughness: 0.16, metalness: 0.32, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_civic;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_sign_concrete) matByName.mat_sign_concrete.color.set(p.concrete);
    if (matByName.mat_sign_pole) matByName.mat_sign_pole.color.set(p.pole);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_dark_metal) matByName.mat_sign_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_sign_primary) matByName.mat_sign_primary.color.set(p.signPrimary);
    if (matByName.mat_sign_secondary) matByName.mat_sign_secondary.color.set(p.signSecondary);
    if (matByName.mat_sign_aux) matByName.mat_sign_aux.color.set(p.signAux);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.16);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.45);
    }
    if (matByName.mat_sign_primary_decal) {
      setDayEmissive(matByName.mat_sign_primary_decal, '#FFFFFF', 0.04);
      setNightEmissive(matByName.mat_sign_primary_decal, '#FFFFFF', 0.38);
    }
    if (matByName.mat_sign_blade_decal) {
      setDayEmissive(matByName.mat_sign_blade_decal, '#FFFFFF', 0.03);
      setNightEmissive(matByName.mat_sign_blade_decal, '#FFFFFF', 0.34);
    }
    if (matByName.mat_sign_aux_decal) {
      setDayEmissive(matByName.mat_sign_aux_decal, '#FFFFFF', 0.03);
      setNightEmissive(matByName.mat_sign_aux_decal, '#FFFFFF', 0.30);
    }
  });

  // 1. Grounded Concrete Plinth, Steel Flange, Bolts & Base Collar
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, smoothVal, 0.88));
  const plinthMesh = markNamedPart(makeMesh('sign_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeW, 0.012 * S, 2, smoothVal));
  const flangeMesh = markNamedPart(makeMesh('sign_base_flange', flangeGeo, matDarkMetal));
  flangeMesh.position.set(0, L.plinthH + L.flangeH * 0.5 - 0.010 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const anchorBoltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.026 * S, 6);
  const boltOff = L.flangeW * 0.35;
  for (const [bx, bz, tag] of [[-boltOff, -boltOff, 'bl'], [boltOff, -boltOff, 'br'], [-boltOff, boltOff, 'fl'], [boltOff, boltOff, 'fr']]) {
    const bolt = makeMesh(`sign_anchor_bolt_${tag}`, anchorBoltGeo, matTrim);
    bolt.position.set(bx, L.plinthH + L.flangeH - 0.004 * S, bz);
    animGroup.add(bolt);
  }
  anchorBoltGeo.dispose();

  const baseCollarGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.092 * S, 0.028 * S],
    [0.068 * S, 0.095 * S],
    [0.064 * S, 0.135 * S],
    [0.052 * S, 0.145 * S],
    [0, 0.145 * S]
  ], lodSeg(18, 12));
  const baseCollar = markNamedPart(makeMesh('sign_base_collar', baseCollarGeo, matPole));
  baseCollar.position.set(0, L.plinthH + L.flangeH - 0.016 * S, 0);
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  // 2. Sculpted Main Pole with Decorative Machined Rings
  const poleBotY = L.plinthH + 0.015 * S;
  const poleLen = L.poleTopY - poleBotY;
  const poleGeo = makeLatheProfile([
    [0, 0],
    [L.rPole * 1.12, 0],
    [L.rPole * 1.06, poleLen * 0.18],
    [L.rPole * 1.16, poleLen * 0.19],
    [L.rPole * 1.16, poleLen * 0.21],
    [L.rPole, poleLen * 0.22],
    [L.rPole, poleLen * 0.96],
    [L.rPole * 1.08, poleLen * 0.97],
    [L.rPole * 1.08, poleLen],
    [0, poleLen]
  ], lodSeg(18, 12));
  const poleMesh = markNamedPart(makeMesh('sign_main_pole', poleGeo, matPole));
  poleMesh.position.set(0, poleBotY, 0);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  // High-visibility safety reflector ring at mid-pole
  const reflectRingGeo = makeLatheProfile([
    [0, 0],
    [L.rPole + 0.010 * S, 0],
    [L.rPole + 0.010 * S, 0.065 * S],
    [0, 0.065 * S]
  ], lodSeg(16, 10));
  const reflectRing = markNamedPart(makeMesh('sign_reflector_band', reflectRingGeo, matBeaconCore, false));
  reflectRing.position.set(0, L.auxSocketY - 0.14 * S, 0);
  animGroup.add(reflectRing);
  reflectRingGeo.dispose();

  // 3. Back/Side Municipal Utility Junction Box (Detail for back_34 & side views)
  const utilBoxGeo = makeRecessedPanel(L.utilityBoxW, L.utilityBoxH, L.utilityBoxD, 0.018 * S, 0.016 * S, 0.010 * S, { face: '-z' });
  const utilBox = markNamedPart(makeMesh('sign_utility_box', utilBoxGeo, matDarkMetal));
  utilBox.position.set(0, L.utilityBoxY, -(L.rPole + L.utilityBoxD * 0.5 - 0.012 * S));
  animGroup.add(utilBox);
  utilBoxGeo.dispose();

  const utilDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.utilityBoxW * 0.72, L.utilityBoxH * 0.76, 0.014 * S, 0.005 * S, 1, 2.5));
  const utilDoor = makeMesh('sign_utility_door', utilDoorGeo, matPole);
  utilDoor.position.set(0, L.utilityBoxY, -(L.rPole + L.utilityBoxD - 0.014 * S));
  animGroup.add(utilDoor);
  utilDoorGeo.dispose();

  const utilLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const utilLatch = makeMesh('sign_utility_latch', utilLatchGeo, matTrim);
  utilLatch.position.set(L.utilityBoxW * 0.24, L.utilityBoxY, -(L.rPole + L.utilityBoxD - 0.002 * S));
  animGroup.add(utilLatch);
  utilLatchGeo.dispose();

  const clampBandGeo = makeLatheProfile([
    [0, 0],
    [L.rPole + 0.014 * S, 0],
    [L.rPole + 0.014 * S, 0.024 * S],
    [0, 0.024 * S]
  ], lodSeg(16, 10));
  for (const [ci, cy] of [[1, L.utilityBoxY + L.utilityBoxH * 0.34], [2, L.utilityBoxY - L.utilityBoxH * 0.34]]) {
    const uClamp = makeMesh(`sign_utility_clamp_${ci}`, clampBandGeo, matTrim);
    uClamp.position.set(0, cy - 0.012 * S, 0);
    animGroup.add(uClamp);
  }

  // 4. Sign Head Assembly Group (for tight upper collider)
  const signHeadGroup = makeGroup('sign_head_assembly');
  animGroup.add(signHeadGroup);

  // 4A. Primary Hero Octagonal Regulatory Road Sign (signCount >= 1)
  const halfOct = L.primarySize * 0.5;
  const octCut = L.primarySize * 0.21;
  const octPts = [
    [-halfOct + octCut, halfOct],
    [halfOct - octCut, halfOct],
    [halfOct, halfOct - octCut],
    [halfOct, -halfOct + octCut],
    [halfOct - octCut, -halfOct],
    [-halfOct + octCut, -halfOct],
    [-halfOct, -halfOct + octCut],
    [-halfOct, halfOct - octCut]
  ];
  const primaryGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.primaryThick, 0.008 * S, {
    axis: 'z', cornerRadius: 0.016 * S, cornerSegments: 2, bevelSegments: 2
  }));
  const primaryZ = L.rPole + 0.032 * S + L.primaryThick * 0.5;
  const primaryMesh = markNamedPart(makeMesh('sign_primary_plate', primaryGeo, matSignPrimary));
  primaryMesh.position.set(0, L.primaryY, primaryZ);
  signHeadGroup.add(primaryMesh);
  primaryGeo.dispose();

  mountSurfaceDecal('sign_primary_face_decal', primaryMesh, matPrimaryDecal, [L.primarySize * 0.94, L.primarySize * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: signHeadGroup
  });

  // Back-3/4 structural mounting channels, U-clamps & bolts for Primary Sign
  const channelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.primarySize * 0.68, 0.042 * S, 0.028 * S, 0.006 * S, 1, 2.6));
  const boltHeadGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.020 * S, 6);
  for (const [ri, ryOff] of [[1, 0.14 * S], [2, -0.14 * S]]) {
    const ch = makeMesh(`sign_primary_channel_${ri}`, channelGeo, matTrim);
    ch.position.set(0, L.primaryY + ryOff, L.rPole + 0.024 * S);
    signHeadGroup.add(ch);

    const pClamp = makeMesh(`sign_primary_clamp_${ri}`, clampBandGeo, matTrim);
    pClamp.position.set(0, L.primaryY + ryOff - 0.012 * S, 0);
    signHeadGroup.add(pClamp);

    for (const [bi, bx] of [[1, -0.16 * S], [2, 0.16 * S]]) {
      const b = makeMesh(`sign_primary_bolt_${ri}_${bi}`, boltHeadGeo, matDarkMetal);
      b.rotation.x = Math.PI * 0.5;
      b.position.set(bx, L.primaryY + ryOff, L.rPole + 0.014 * S);
      signHeadGroup.add(b);
    }
  }
  channelGeo.dispose();

  // 4B. Cantilevered Directional Street-Name Blade (signCount >= 2, Hero Asymmetry)
  if (L.signCount >= 2) {
    const bladeHalfH = L.bladeH * 0.5;
    const bladeLeftX = -0.14 * S;
    const bladeRightX = L.bladeW + bladeLeftX;
    const bladeShoulderX = bladeRightX - 0.11 * S;
    const bladePts = [
      [bladeLeftX, bladeHalfH],
      [bladeShoulderX, bladeHalfH],
      [bladeRightX, 0],
      [bladeShoulderX, -bladeHalfH],
      [bladeLeftX, -bladeHalfH]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThick, 0.007 * S, {
      axis: 'z', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const bladeZ = L.rPole + 0.024 * S + L.bladeThick * 0.5;
    const bladeMesh = markNamedPart(makeMesh('sign_street_blade', bladeGeo, matSignSecondary));
    bladeMesh.position.set(0, L.bladeY, bladeZ);
    signHeadGroup.add(bladeMesh);
    bladeGeo.dispose();

    const bladeCenterX = (bladeLeftX + bladeRightX) * 0.5;
    mountSurfaceDecal('sign_blade_front_decal', bladeMesh, matBladeDecal, [L.bladeW * 0.94, L.bladeH * 0.88], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: signHeadGroup
    });
    mountSurfaceDecal('sign_blade_back_decal', bladeMesh, matBladeDecal, [L.bladeW * 0.94, L.bladeH * 0.88], {
      face: '-z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: signHeadGroup
    });

    const bladeCollar = makeMesh('sign_blade_clamp', clampBandGeo, matTrim);
    bladeCollar.position.set(0, L.bladeY - 0.012 * S, 0);
    signHeadGroup.add(bladeCollar);

    const bladeBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.048 * S, 0.036 * S, 0.006 * S, 1, 2.5));
    const bladeBridge = makeMesh('sign_blade_bracket', bladeBridgeGeo, matTrim);
    bladeBridge.position.set(bladeCenterX * 0.22, L.bladeY, L.rPole + 0.014 * S);
    signHeadGroup.add(bladeBridge);
    bladeBridgeGeo.dispose();
  }

  // 4C. Lower Auxiliary Municipal Plaque (signCount >= 3)
  if (L.signCount >= 3) {
    const auxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.auxW, L.auxH, L.auxThick, 0.014 * S, 2, smoothVal));
    const auxZ = L.rPole + 0.028 * S + L.auxThick * 0.5;
    const auxMesh = markNamedPart(makeMesh('sign_aux_plaque', auxGeo, matSignAux));
    auxMesh.position.set(0, L.auxY, auxZ);
    signHeadGroup.add(auxMesh);
    auxGeo.dispose();

    mountSurfaceDecal('sign_aux_face_decal', auxMesh, matAuxDecal, [L.auxW * 0.90, L.auxH * 0.88], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: signHeadGroup
    });

    const auxClamp = makeMesh('sign_aux_clamp', clampBandGeo, matTrim);
    auxClamp.position.set(0, L.auxY - 0.012 * S, 0);
    signHeadGroup.add(auxClamp);

    const auxChannelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.auxW * 0.64, 0.036 * S, 0.028 * S, 0.006 * S, 1, 2.6));
    const auxChannel = makeMesh('sign_aux_channel', auxChannelGeo, matTrim);
    auxChannel.position.set(0, L.auxY, L.rPole + 0.020 * S);
    signHeadGroup.add(auxChannel);
    auxChannelGeo.dispose();
  }

  clampBandGeo.dispose();
  boltHeadGeo.dispose();

  // 5. Top Crown: Solar LED Warning Beacon OR Cast Finial Cap
  if (L.hasSolarBeacon) {
    const housingGeo = makeLatheProfile([
      [0, 0],
      [L.rPole * 1.35, 0],
      [L.rPole * 1.45, 0.045 * S],
      [0.095 * S, 0.085 * S],
      [0.098 * S, 0.145 * S],
      [0.084 * S, 0.160 * S],
      [0, 0.160 * S]
    ], lodSeg(18, 12));
    const beaconHousing = markNamedPart(makeMesh('sign_beacon_housing', housingGeo, matDarkMetal));
    beaconHousing.position.set(0, L.beaconBaseY, 0);
    signHeadGroup.add(beaconHousing);
    housingGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 1)));
    const beaconCore = markNamedPart(makeMesh('sign_beacon_core', coreGeo, matBeaconCore, false));
    beaconCore.position.set(0, L.beaconBaseY + 0.195 * S, 0);
    signHeadGroup.add(beaconCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [0.078 * S, 0],
      [0.078 * S, 0.058 * S],
      [0.064 * S, 0.096 * S],
      [0.036 * S, 0.118 * S],
      [0, 0.125 * S]
    ], lodSeg(18, 12));
    const beaconDome = markNamedPart(makeMesh('sign_beacon_dome', domeGeo, matGlass, false));
    beaconDome.position.set(0, L.beaconBaseY + 0.152 * S, 0);
    signHeadGroup.add(beaconDome);
    domeGeo.dispose();

    // Protective wire guard arches around the glass dome
    for (const [gi, rotY] of [[1, 0], [2, Math.PI * 0.5]]) {
      const archPts = [
        [-0.084 * S, 0, 0],
        [-0.082 * S, 0.095 * S, 0],
        [0, 0.142 * S, 0],
        [0.082 * S, 0.095 * S, 0],
        [0.084 * S, 0, 0]
      ];
      const guardGeo = makeTaperedTube(archPts, 0.008 * S, 14, 6);
      const guard = makeMesh(`sign_beacon_guard_${gi}`, guardGeo, matTrim);
      guard.position.set(0, L.beaconBaseY + 0.148 * S, 0);
      guard.rotation.y = rotY;
      signHeadGroup.add(guard);
      guardGeo.dispose();
    }

    // Rear angled solar panel + connecting arm strut
    const solarPos = [0, L.beaconBaseY + 0.12 * S, -0.17 * S];
    makeStrutBetween(
      'sign_solar_arm',
      [0, L.beaconBaseY + 0.09 * S, -0.055 * S],
      [solarPos[0], solarPos[1] - 0.012 * S, solarPos[2] + 0.02 * S],
      0.016 * S,
      matTrim,
      { embed: 0.018 * S, parent: signHeadGroup }
    );

    const solarW = 0.24 * S;
    const solarD = 0.19 * S;
    const solarH = 0.026 * S;
    const solarGeo = bakeConvexEdgeHighlight(makeRoundedBox(solarW, solarH, solarD, 0.008 * S, 1, 2.5));
    const solarMesh = markNamedPart(makeMesh('sign_solar_panel', solarGeo, matDarkMetal));
    solarMesh.position.set(solarPos[0], solarPos[1], solarPos[2]);
    solarMesh.rotation.x = 0.36;
    signHeadGroup.add(solarMesh);
    solarGeo.dispose();

    mountSurfaceDecal('sign_solar_cells_decal', solarMesh, matSolarDecal, [solarW * 0.88, solarD * 0.86], {
      face: '+y',
      surfaceOffset: 0.004 * S,
      conformToSurface: 'auto',
      parent: signHeadGroup
    });
  } else {
    const finialGeo = makeLatheProfile([
      [0, 0],
      [L.rPole * 1.28, 0],
      [L.rPole * 1.32, 0.024 * S],
      [L.rPole * 1.05, 0.055 * S],
      [L.rPole * 0.55, 0.088 * S],
      [0, 0.098 * S]
    ], lodSeg(18, 12));
    const finialMesh = markNamedPart(makeMesh('sign_finial_cap', finialGeo, matTrim));
    finialMesh.position.set(0, L.beaconBaseY, 0);
    signHeadGroup.add(finialMesh);
    finialGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.auxSocketY, L.rPole + 0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, poleMesh, utilBox], {
    name: 'col_road_sign_pole',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(signHeadGroup, {
    name: 'col_road_sign_head',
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