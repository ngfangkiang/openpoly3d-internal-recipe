// Asset: hospital_signboard | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'hospital_signboard',
  name: 'Hospital Illuminated Signboard',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'wayfinding_landmark', 'customizable_colorway'],
  sceneTags: ['hospital', 'medical', 'signboard', 'signage', 'emergency', 'clinic', 'wayfinding', 'city'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown cap of the signboard for mounting antennas, sirens, or seasonal banners',
    front_entry: 'Ground-level wayfinding point directly in front of the hospital signboard',
    slot_1: 'Side stanchion mount for auxiliary warning beacons or security cameras'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_blue',
      options: ['clinical_blue', 'emergency_red', 'modern_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.95,
      min: 2.40,
      max: 3.60,
      step: 0.15
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.15,
      max: 1.85,
      step: 0.10
    },
    hasEmergencyArrow: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCanopyLamp: {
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
      label: 'Clinical Blue Pylon',
      values: {
        colorway: 'clinical_blue',
        accentColor: '',
        signHeight: 2.95,
        signWidth: 1.45,
        hasEmergencyArrow: true,
        hasCanopyLamp: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Clinic Sign',
      values: {
        colorway: 'modern_teal',
        accentColor: '',
        signHeight: 2.40,
        signWidth: 1.15,
        hasEmergencyArrow: false,
        hasCanopyLamp: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Emergency Monument',
      values: {
        colorway: 'emergency_red',
        accentColor: '',
        signHeight: 3.60,
        signWidth: 1.85,
        hasEmergencyArrow: true,
        hasCanopyLamp: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night 24H ER Beacon',
      values: {
        colorway: 'clinical_blue',
        accentColor: '#FF3B4E',
        signHeight: 3.10,
        signWidth: 1.55,
        hasEmergencyArrow: true,
        hasCanopyLamp: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Trauma Wayfinder',
      values: {
        colorway: 'emergency_red',
        accentColor: '#00E5FF',
        signHeight: 2.70,
        signWidth: 1.75,
        hasEmergencyArrow: true,
        hasCanopyLamp: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'hospital_ambulance_bay_barrier',
    'medical_emergency_call_box',
    'clinic_entrance_bench',
    'hospital_parking_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_blue', 'emergency_red', 'modern_teal'], 'clinical_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.40, 3.60, 2.95);
  const signWidth = clamp(options.signWidth, 1.15, 1.85, 1.45);
  const hasEmergencyArrow = options.hasEmergencyArrow !== undefined ? Boolean(options.hasEmergencyArrow) : true;
  const hasCanopyLamp = options.hasCanopyLamp !== undefined ? Boolean(options.hasCanopyLamp) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, signHeight, signWidth, hasEmergencyArrow, hasCanopyLamp, nightMode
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
    clinical_blue: {
      body: '#EEF4FA',
      header: '#1F5DA8',
      stone: '#8B939E',
      steel: '#B8C4D0',
      darkMetal: '#363E48',
      cross: '#E63946',
      arrowBg: '#D62839',
      beacon: '#FF3B4E'
    },
    emergency_red: {
      body: '#F4F6F8',
      header: '#B92534',
      stone: '#7D8590',
      steel: '#C0CAD4',
      darkMetal: '#2F353F',
      cross: '#E63946',
      arrowBg: '#1F5DA8',
      beacon: '#FF4D4D'
    },
    modern_teal: {
      body: '#EFF7F6',
      header: '#167D7F',
      stone: '#8A9299',
      steel: '#B6C4CC',
      darkMetal: '#344047',
      cross: '#E63946',
      arrowBg: '#E03E48',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_blue;
  const crossHex = resolveHex(accentColor, pal.cross);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const plinthBotH = 0.16;
  const plinthTopH = 0.12;
  const plinthTopY = plinthBotH + plinthTopH;
  const plinthBotW = signWidth + 0.36;
  const plinthTopW = signWidth + 0.22;
  const plinthBotD = 0.64;
  const plinthTopD = 0.50;

  const rPillar = 0.056;
  const pillarOffsetX = signWidth * 0.5 + rPillar * 0.68;
  const cabinetBotY = plinthTopY + 0.32;
  const crownCapH = 0.095;
  const cabinetTopY = signHeight - crownCapH;
  const cabinetH = cabinetTopY - cabinetBotY;
  const cabinetD = 0.24;
  const cabinetCenterY = cabinetBotY + cabinetH * 0.5;

  const headerBandH = Math.min(0.42, cabinetH * 0.22);
  const lightboxH = cabinetH - headerBandH - 0.18;
  const lightboxW = signWidth - 0.18;
  const lightboxCenterY = cabinetBotY + 0.09 + lightboxH * 0.5;
  const headerCenterY = cabinetTopY - headerBandH * 0.5 - 0.03;

  const rMedallion = Math.min(0.165, headerBandH * 0.44);
  const rBeacon = 0.068;
  const beaconBaseY = signHeight + 0.02;

  const L = strictLayout({
    signHeight,
    signWidth,
    plinthBotH,
    plinthTopH,
    plinthTopY,
    plinthBotW,
    plinthTopW,
    plinthBotD,
    plinthTopD,
    rPillar,
    pillarOffsetX,
    cabinetBotY,
    crownCapH,
    cabinetTopY,
    cabinetH,
    cabinetD,
    cabinetCenterY,
    headerBandH,
    lightboxH,
    lightboxW,
    lightboxCenterY,
    headerCenterY,
    rMedallion,
    rBeacon,
    beaconBaseY,
    hasEmergencyArrow,
    hasCanopyLamp,
    smoothness: clamp(roleProfile?.smoothness, 2.2, 2.6, 2.35)
  });

  const matStone = makeMat('mat_sign_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matBody = makeMat('mat_sign_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matHeader = makeMat('mat_sign_header', 'secondary_trim', {
    color: pal.header,
    roughness: 0.46,
    metalness: 0.06,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_sign_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matDarkMetal = makeMat('mat_sign_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matCrossGlow = makeMat('mat_sign_cross_glow', 'emissive_core', {
    color: crossHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: crossHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: crossHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: crossHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBeaconGlow = makeMat('mat_sign_beacon_glow', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLampBulb = makeMat('mat_sign_lamp_bulb', 'emissive_core', {
    color: '#FFF6E5',
    roughness: 0.16,
    metalness: 0.05,
    emissive: '#FFE8B6',
    emissiveIntensity: nightMode ? 1.50 : 0.12,
    dayEmissive: '#FFE8B6',
    dayEmissiveIntensity: 0.12,
    nightEmissive: '#FFE8B6',
    nightEmissiveIntensity: 1.50
  });

  const matFrontDecal = makeCanvasDecal('mat_sign_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7FBFF';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = pal.header;
    ctx2d.fillRect(18, 18, w - 36, 94);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GENERAL HOSPITAL', w * 0.5, 66, w - 76);

    ctx2d.fillStyle = crossHex;
    ctx2d.fillRect(28, 130, w - 56, 68);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('EMERGENCY · 24H', w * 0.5, 165, w - 92);

    ctx2d.strokeStyle = '#CBD8E6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    const rows = [
      { arrow: '→', label: 'TRAUMA & ER BAY', color: '#C92A3B' },
      { arrow: '↑', label: 'MAIN ENTRANCE', color: '#1B365D' },
      { arrow: '←', label: 'OUTPATIENT CLINIC', color: '#1B365D' },
      { arrow: 'P', label: 'VISITOR PARKING', color: '#2463A6' }
    ];
    rows.forEach((row, idx) => {
      const y = 248 + idx * 62;
      ctx2d.fillStyle = idx % 2 === 0 ? '#EBF3FA' : '#F7FBFF';
      ctx2d.fillRect(28, y - 24, w - 56, 50);

      ctx2d.fillStyle = row.color;
      ctx2d.fillRect(36, y - 18, 44, 38);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(row.arrow, 58, y + 2, 36);

      ctx2d.fillStyle = '#1A2736';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(row.label, 96, y + 2, w - 140);
    });
  }, {
    width: 512,
    height: 512,
    roughness: 0.28,
    metalness: 0.04,
    transparent: false,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.68 : 0.06,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.06,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.68
  });

  const matRearDecal = makeCanvasDecal('mat_sign_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#DDE5EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#526070';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = pal.header;
    ctx2d.fillRect(18, 18, w - 36, 48);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMPUS DIRECTORY', w * 0.5, 42, w - 48);

    ctx2d.fillStyle = '#263240';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('ZONE A · MAIN WING', w * 0.5, 102, w - 48);
    ctx2d.fillText('SERVICE PANEL #04', w * 0.5, 138, w - 48);

    ctx2d.fillStyle = '#D97706';
    ctx2d.fillRect(36, 174, w - 72, 46);
    ctx2d.fillStyle = '#111827';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('24V LED ILLUMINATION', w * 0.5, 198, w - 88);
  }, {
    width: 256,
    height: 256,
    roughness: 0.44,
    metalness: 0.14,
    transparent: false
  });

  const matArrowDecal = makeCanvasDecal('mat_sign_arrow_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.arrowBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ER  →', w * 0.5, h * 0.52, w - 44);
  }, {
    width: 256,
    height: 128,
    roughness: 0.30,
    metalness: 0.05,
    transparent: false,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.55 : 0.05,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.05,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_blue;
    const cHex = rHex(applied.accentColor, p.cross);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_sign_body) matByName.mat_sign_body.color.set(p.body);
    if (matByName.mat_sign_header) matByName.mat_sign_header.color.set(p.header);
    if (matByName.mat_sign_stone) matByName.mat_sign_stone.color.set(p.stone);
    if (matByName.mat_sign_steel) matByName.mat_sign_steel.color.set(p.steel);
    if (matByName.mat_sign_dark_metal) matByName.mat_sign_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_sign_cross_glow) {
      matByName.mat_sign_cross_glow.color.set(cHex);
      setDayEmissive(matByName.mat_sign_cross_glow, cHex, 0.22);
      setNightEmissive(matByName.mat_sign_cross_glow, cHex, 1.45);
    }
    if (matByName.mat_sign_beacon_glow) {
      matByName.mat_sign_beacon_glow.color.set(bHex);
      setDayEmissive(matByName.mat_sign_beacon_glow, bHex, 0.24);
      setNightEmissive(matByName.mat_sign_beacon_glow, bHex, 1.55);
    }
    if (matByName.mat_sign_lamp_bulb) {
      setDayEmissive(matByName.mat_sign_lamp_bulb, '#FFE8B6', 0.12);
      setNightEmissive(matByName.mat_sign_lamp_bulb, '#FFE8B6', 1.50);
    }
    if (matByName.mat_sign_front_decal) {
      setDayEmissive(matByName.mat_sign_front_decal, '#FFFFFF', 0.06);
      setNightEmissive(matByName.mat_sign_front_decal, '#FFFFFF', 0.68);
    }
    if (matByName.mat_sign_arrow_decal) {
      setDayEmissive(matByName.mat_sign_arrow_decal, '#FFFFFF', 0.05);
      setNightEmissive(matByName.mat_sign_arrow_decal, '#FFFFFF', 0.55);
    }
  });

  // 1. Stepped Architectural Concrete Plinth
  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotD, 0.022, { segments: 2, smoothness: L.smoothness, taper: 0.96 }));
  const plinthBotMesh = markNamedPart(makeMesh('sign_plinth_base', plinthBotGeo, matStone));
  plinthBotMesh.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBotMesh);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.018, { segments: 2, smoothness: L.smoothness, taper: 0.97 }));
  const plinthTopMesh = markNamedPart(makeMesh('sign_plinth_tier', plinthTopGeo, matStone));
  plinthTopMesh.position.set(0, L.plinthBotH + L.plinthTopH * 0.5, 0);
  animGroup.add(plinthTopMesh);
  plinthTopGeo.dispose();

  // 2. Twin Brushed-Steel Side Stanchions + Anchor Plates & Bolts
  const pillarSpanH = L.signHeight - L.plinthTopY + 0.04;
  const pillarGeo = makeLatheProfile([
    [0, 0],
    [L.rPillar * 1.18, 0],
    [L.rPillar * 1.18, 0.045],
    [L.rPillar, 0.065],
    [L.rPillar, pillarSpanH - 0.04],
    [L.rPillar * 1.12, pillarSpanH - 0.02],
    [L.rPillar * 0.85, pillarSpanH],
    [0, pillarSpanH]
  ], 14);
  const anchorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPillar * 3.4, 0.028, L.rPillar * 3.4, 0.006, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.022, 6);
  const collarRingGeo = makeLatheProfile([
    [L.rPillar * 0.96, 0],
    [L.rPillar * 1.24, 0.008],
    [L.rPillar * 1.24, 0.042],
    [L.rPillar * 0.96, 0.050]
  ], 14);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const px = sx * L.pillarOffsetX;
    const pillar = markNamedPart(makeMesh(`sign_stanchion_${sideTag}`, pillarGeo, matSteel));
    pillar.position.set(px, L.plinthTopY - 0.02, 0);
    animGroup.add(pillar);

    const plate = makeMesh(`sign_anchor_plate_${sideTag}`, anchorPlateGeo, matDarkMetal);
    plate.position.set(px, L.plinthTopY + 0.012, 0);
    animGroup.add(plate);

    for (const [bIdx, bx, bz] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
      const bolt = makeMesh(`sign_anchor_bolt_${sideTag}_${bIdx}`, boltGeo, matSteel);
      bolt.position.set(px + bx * L.rPillar * 1.15, L.plinthTopY + 0.030, bz * L.rPillar * 1.15);
      animGroup.add(bolt);
    }

    for (const [cIdx, cy] of [[1, L.cabinetBotY - 0.03], [2, L.cabinetTopY - 0.06]]) {
      const collar = makeMesh(`sign_pillar_collar_${sideTag}_${cIdx}`, collarRingGeo, matDarkMetal);
      collar.position.set(px, cy, 0);
      animGroup.add(collar);
    }
  }
  pillarGeo.dispose();
  anchorPlateGeo.dispose();
  boltGeo.dispose();
  collarRingGeo.dispose();

  // Lower Horizontal Crossbar Between Stanchions
  const lowerBar = makeStrutBetween(
    'sign_lower_crossbar',
    [-L.pillarOffsetX, L.plinthTopY + 0.16, 0],
    [L.pillarOffsetX, L.plinthTopY + 0.16, 0],
    0.026,
    matDarkMetal,
    { embed: 0.02, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(lowerBar);

  // 3. Main Signboard Cabinet Housing & Stepped Crown Cap
  const cabinetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signWidth, L.cabinetH, L.cabinetD, 0.026, { segments: 2, smoothness: L.smoothness, taper: 0.99 }));
  const cabinetMesh = markNamedPart(makeMesh('sign_cabinet_body', cabinetGeo, matBody));
  cabinetMesh.position.set(0, L.cabinetCenterY, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const headerBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signWidth + 0.028, L.headerBandH, L.cabinetD + 0.028, 0.018, { segments: 2, smoothness: L.smoothness }));
  const headerBandMesh = markNamedPart(makeMesh('sign_header_band', headerBandGeo, matHeader));
  headerBandMesh.position.set(0, L.headerCenterY, 0);
  animGroup.add(headerBandMesh);
  headerBandGeo.dispose();

  const lowerSkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signWidth + 0.024, 0.075, L.cabinetD + 0.024, 0.014, 1, 2.8));
  const lowerSkirt = makeMesh('sign_lower_skirt', lowerSkirtGeo, matDarkMetal);
  lowerSkirt.position.set(0, L.cabinetBotY + 0.038, 0);
  animGroup.add(lowerSkirt);
  lowerSkirtGeo.dispose();

  const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signWidth + L.rPillar * 2.8, L.crownCapH, L.cabinetD + 0.12, 0.022, { segments: 2, smoothness: L.smoothness, taper: 0.92 }));
  const crownCapMesh = markNamedPart(makeMesh('sign_crown_cap', crownCapGeo, matDarkMetal));
  crownCapMesh.position.set(0, L.cabinetTopY + L.crownCapH * 0.5, 0);
  animGroup.add(crownCapMesh);
  crownCapGeo.dispose();

  // Top-Down Detail: Sensor Puck & Rain Rib Strip
  const sensorGeo = makeLatheProfile([
    [0, 0],
    [0.055, 0],
    [0.052, 0.024],
    [0.036, 0.036],
    [0, 0.038]
  ], 12);
  const sensorPuck = makeMesh('sign_top_sensor', sensorGeo, matSteel);
  sensorPuck.position.set(-L.signWidth * 0.24, L.signHeight - 0.008, 0);
  animGroup.add(sensorPuck);
  sensorGeo.dispose();

  // 4. Front Recessed Lightbox + Display Decal + Protective Glass
  const bezelDepth = 0.056;
  const bezelRecess = 0.032;
  const bezelZCenter = L.cabinetD * 0.5 + bezelDepth * 0.5 - 0.012;
  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.lightboxW, L.lightboxH, bezelDepth, 0.044, bezelRecess, 0.010, { face: '+z' }));
  const bezelMesh = markNamedPart(makeMesh('sign_front_bezel', bezelGeo, matDarkMetal));
  bezelMesh.position.set(0, L.lightboxCenterY, bezelZCenter);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const innerDisplayW = L.lightboxW - 0.096;
  const innerDisplayH = L.lightboxH - 0.096;
  const displayPlateGeo = makeRoundedBox(innerDisplayW, innerDisplayH, 0.014, 0.003, 1);
  const displayPlate = markNamedPart(makeMesh('sign_front_display_plate', displayPlateGeo, matBody, false));
  displayPlate.position.set(0, L.lightboxCenterY, bezelZCenter + bezelDepth * 0.5 - bezelRecess + 0.008);
  animGroup.add(displayPlate);
  displayPlateGeo.dispose();

  mountSurfaceDecal('sign_front_display', displayPlate, matFrontDecal, [innerDisplayW * 0.96, innerDisplayH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(innerDisplayW + 0.006, innerDisplayH + 0.006, 0.008, 0.002, 1);
  const glassMesh = makeMesh('sign_front_glass', glassGeo, matGlass, false);
  glassMesh.position.set(0, L.lightboxCenterY, bezelZCenter + bezelDepth * 0.5 - 0.006);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 5. Sculpted 3D Illuminated Hospital Cross Medallion (Front Header Center)
  const medGeo = makeLatheProfile([
    [0, 0],
    [L.rMedallion, 0],
    [L.rMedallion * 1.04, 0.018],
    [L.rMedallion * 0.94, 0.036],
    [0, 0.038]
  ], 20);
  const medMesh = markNamedPart(makeMesh('sign_cross_medallion', medGeo, matBody));
  medMesh.rotation.x = Math.PI * 0.5;
  medMesh.position.set(0, L.headerCenterY, L.cabinetD * 0.5 + 0.010);
  animGroup.add(medMesh);
  medGeo.dispose();

  const medRingGeo = new THREE.TorusGeometry(L.rMedallion * 0.96, 0.012, 8, 20);
  const medRing = makeMesh('sign_cross_ring', medRingGeo, matSteel);
  medRing.position.set(0, L.headerCenterY, L.cabinetD * 0.5 + 0.034);
  animGroup.add(medRing);
  medRingGeo.dispose();

  const crossArmLen = L.rMedallion * 0.62;
  const crossArmHalfW = L.rMedallion * 0.22;
  const crossPts = [
    [-crossArmHalfW, crossArmLen],
    [crossArmHalfW, crossArmLen],
    [crossArmHalfW, crossArmHalfW],
    [crossArmLen, crossArmHalfW],
    [crossArmLen, -crossArmHalfW],
    [crossArmHalfW, -crossArmHalfW],
    [crossArmHalfW, -crossArmLen],
    [-crossArmHalfW, -crossArmLen],
    [-crossArmHalfW, -crossArmHalfW],
    [-crossArmLen, -crossArmHalfW],
    [-crossArmLen, crossArmHalfW],
    [-crossArmHalfW, crossArmHalfW]
  ];
  const crossGeo = makeBeveledExtrude(crossPts, 0.022, 0.004, { axis: 'z', cornerRadius: 0.005, bevelSegments: 1 });
  const crossMesh = markNamedPart(makeMesh('sign_hospital_cross_3d', crossGeo, matCrossGlow, false));
  crossMesh.position.set(0, L.headerCenterY, L.cabinetD * 0.5 + 0.044);
  animGroup.add(crossMesh);
  crossGeo.dispose();

  // Chunky Stainless Corner Rivets on Header Band
  const rivetGeo = new THREE.SphereGeometry(0.012, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rMesh = makeMesh(`sign_header_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
      rMesh.position.set(sx * (L.signWidth * 0.5 - 0.045), L.headerCenterY, sz * (L.cabinetD * 0.5 + 0.016));
      animGroup.add(rMesh);
    }
  }
  rivetGeo.dispose();

  // 6. Back-3/4 Detail: Recessed Service Door, Louvers & Electrical Conduit
  const rearDoorW = L.signWidth * 0.66;
  const rearDoorH = L.lightboxH * 0.64;
  const rearDoorY = L.lightboxCenterY + 0.08;
  const rearBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(rearDoorW, rearDoorH, 0.044, 0.036, 0.022, 0.008, { face: '-z' }));
  const rearBezel = markNamedPart(makeMesh('sign_rear_service_panel', rearBezelGeo, matDarkMetal));
  rearBezel.position.set(0, rearDoorY, -L.cabinetD * 0.5 - 0.010);
  animGroup.add(rearBezel);
  rearBezelGeo.dispose();

  const rearPlateW = rearDoorW - 0.08;
  const rearPlateH = rearDoorH - 0.08;
  const rearPlateGeo = makeRoundedBox(rearPlateW, rearPlateH, 0.012, 0.003, 1);
  const rearPlate = makeMesh('sign_rear_plate', rearPlateGeo, matSteel);
  rearPlate.position.set(0, rearDoorY, -L.cabinetD * 0.5 - 0.014);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('sign_rear_directory', rearPlate, matRearDecal, [rearPlateW * 0.90, rearPlateH * 0.90], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.095, 0.026, 0.006, 1, 2.8));
  const rearLatch = makeMesh('sign_rear_latch', latchGeo, matSteel);
  rearLatch.position.set(rearDoorW * 0.5 - 0.038, rearDoorY, -L.cabinetD * 0.5 - 0.036);
  animGroup.add(rearLatch);
  latchGeo.dispose();

  const louverGeo = makeRoundedBox(L.signWidth * 0.54, 0.016, 0.024, 0.004, 1);
  for (let li = 0; li < 4; li++) {
    const fin = makeMesh(`sign_rear_louver_${li + 1}`, louverGeo, matDarkMetal);
    fin.position.set(0, L.cabinetBotY + 0.14 + li * 0.034, -L.cabinetD * 0.5 - 0.010);
    fin.rotation.x = 0.35;
    animGroup.add(fin);
  }
  louverGeo.dispose();

  const conduitX = -L.signWidth * 0.36;
  const conduitGeo = makeTaperedTube([
    [conduitX, L.cabinetBotY + 0.24, -L.cabinetD * 0.5 + 0.01],
    [conduitX, L.cabinetBotY + 0.24, -L.cabinetD * 0.5 - 0.055],
    [conduitX, L.plinthTopY + 0.06, -L.cabinetD * 0.5 - 0.055],
    [conduitX, L.plinthTopY - 0.02, -L.cabinetD * 0.5 - 0.02]
  ], 0.018, 16, 8);
  const conduitMesh = makeMesh('sign_power_conduit', conduitGeo, matDarkMetal);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 7. Structure Knob A: Architectural Overhang Canopy & Twin Gooseneck Downlights
  if (L.hasCanopyLamp) {
    const hoodW = L.signWidth + 0.16;
    const hoodPts = [
      [0, 0.06],
      [0.34, 0.03],
      [0.38, -0.025],
      [0.34, -0.045],
      [0, -0.01]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, hoodW, 0.010, { axis: 'x', cornerRadius: 0.008, bevelSegments: 1 }));
    const hoodMesh = markNamedPart(makeMesh('sign_canopy_hood', hoodGeo, matHeader));
    hoodMesh.position.set(0, L.cabinetTopY - 0.01, L.cabinetD * 0.5 - 0.02);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const shadeGeo = makeLatheProfile([
      [0, 0.085],
      [0.024, 0.085],
      [0.034, 0.058],
      [0.072, 0.012],
      [0.066, 0],
      [0, 0.006]
    ], 14);
    const bulbGeo = new THREE.SphereGeometry(0.036, 10, 8);

    for (const [lTag, sx] of [['l', 1], ['r', -1]]) {
      const lx = sx * (L.signWidth * 0.30);
      const armGeo = makeTaperedTube([
        [lx, L.cabinetTopY - 0.02, L.cabinetD * 0.5 - 0.01],
        [lx, L.cabinetTopY + 0.04, L.cabinetD * 0.5 + 0.14],
        [lx, L.cabinetTopY + 0.01, L.cabinetD * 0.5 + 0.28],
        [lx, L.cabinetTopY - 0.06, L.cabinetD * 0.5 + 0.31]
      ], 0.013, 14, 8);
      const armMesh = makeMesh(`sign_lamp_arm_${lTag}`, armGeo, matSteel);
      animGroup.add(armMesh);
      armGeo.dispose();

      const shade = markNamedPart(makeMesh(`sign_lamp_shade_${lTag}`, shadeGeo, matDarkMetal));
      shade.position.set(lx, L.cabinetTopY - 0.13, L.cabinetD * 0.5 + 0.31);
      shade.rotation.x = -0.32;
      animGroup.add(shade);

      const bulb = makeMesh(`sign_lamp_bulb_${lTag}`, bulbGeo, matLampBulb, false);
      bulb.position.set(lx, L.cabinetTopY - 0.115, L.cabinetD * 0.5 + 0.295);
      animGroup.add(bulb);
    }
    shadeGeo.dispose();
    bulbGeo.dispose();
  }

  // 8. Structure Knob B: Asymmetric Cantilevered Emergency Arrow Blade & Top Strobe Beacon
  if (L.hasEmergencyArrow) {
    const bladeY = L.headerCenterY - 0.06;
    const bladeStartX = L.pillarOffsetX + L.rPillar + 0.08;
    const bladeLen = 0.62;
    const bladeHalfH = 0.145;
    const arrowPts = [
      [0, bladeHalfH],
      [bladeLen * 0.66, bladeHalfH],
      [bladeLen * 0.66, bladeHalfH * 1.28],
      [bladeLen, 0],
      [bladeLen * 0.66, -bladeHalfH * 1.28],
      [bladeLen * 0.66, -bladeHalfH],
      [0, -bladeHalfH]
    ];
    const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, 0.056, 0.008, { axis: 'z', cornerRadius: 0.010, bevelSegments: 1 }));
    const arrowMesh = markNamedPart(makeMesh('sign_emergency_arrow', arrowGeo, matHeader));
    arrowMesh.position.set(bladeStartX, bladeY, 0);
    animGroup.add(arrowMesh);
    arrowGeo.dispose();

    const arrowFaceW = bladeLen * 0.56;
    const arrowFaceH = bladeHalfH * 1.48;
    const arrowPlateGeo = makeRoundedBox(arrowFaceW, arrowFaceH, 0.010, 0.002, 1);
    const arrowPlateFront = makeMesh('sign_arrow_plate_f', arrowPlateGeo, matBody, false);
    arrowPlateFront.position.set(bladeStartX + bladeLen * 0.33, bladeY, 0.030);
    animGroup.add(arrowPlateFront);
    mountSurfaceDecal('sign_arrow_decal_f', arrowPlateFront, matArrowDecal, [arrowFaceW * 0.94, arrowFaceH * 0.92], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
    arrowPlateGeo.dispose();

    for (const [sIdx, dy] of [[1, 0.075], [2, -0.075]]) {
      makeStrutBetween(
        `sign_arrow_strut_${sIdx}`,
        [L.pillarOffsetX, bladeY + dy, 0],
        [bladeStartX + 0.04, bladeY + dy, 0],
        0.018,
        matSteel,
        { embed: 0.02, radialSeg: 8, parent: animGroup }
      );
    }

    // Top Emergency Strobe Beacon mounted on +X Crown
    const beaconX = L.pillarOffsetX;
    const beaconBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.24, 0],
      [L.rBeacon * 1.18, 0.045],
      [L.rBeacon * 0.96, 0.062],
      [0, 0.062]
    ], 14);
    const beaconBase = markNamedPart(makeMesh('sign_beacon_base', beaconBaseGeo, matDarkMetal));
    beaconBase.position.set(beaconX, L.signHeight - 0.015, 0);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon, 0],
      [L.rBeacon * 0.96, 0.085],
      [L.rBeacon * 0.72, 0.135],
      [L.rBeacon * 0.34, 0.158],
      [0, 0.165]
    ], 16);
    const beaconDome = markNamedPart(makeMesh('sign_beacon_dome', beaconDomeGeo, matBeaconGlow, false));
    beaconDome.position.set(beaconX, L.signHeight + 0.040, 0);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rBeacon * 1.12, 0.008, 6, 16);
    const cageRing = makeMesh('sign_beacon_guard', cageRingGeo, matSteel);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(beaconX, L.signHeight + 0.10, 0);
    animGroup.add(cageRing);
    cageRingGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.signHeight, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthBotD * 0.5 + 0.25], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.pillarOffsetX - L.rPillar, L.headerCenterY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthBotMesh, plinthTopMesh], {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([cabinetMesh, crownCapMesh], {
    name: 'col_sign_cabinet',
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