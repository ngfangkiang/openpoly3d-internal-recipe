// Asset: motel_neon_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Mid-century Googie roadside motel neon pylon sign with backlit marquee, cantilevered arrow, atomic crown, and hanging vacancy box.

export const meta = {
  id: 'motel_neon_sign',
  name: 'Motel Neon Sign',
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
  affordances: ['placeable_floor', 'illuminated_signage', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['motel', 'neon', 'sign', 'retro', 'roadside', 'billboard', 'signage', 'vintage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the main marquee cabinet for rooftop ornaments or bird props',
    slot_1: 'Front-left plinth ledge slot for roadside cones, pebbles, or small props',
    slot_2: 'Front-right plinth ledge slot for roadside cones, pebbles, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'route66_turquoise',
      options: ['route66_turquoise', 'desert_sunset', 'midnight_diner']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.6,
      max: 4.2,
      step: 0.1
    },
    hasArrowAndStarburst: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasVacancySubSign: {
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
      label: 'Route 66 Turquoise Sign',
      values: { colorway: 'route66_turquoise', accentColor: '', signHeight: 3.6, hasArrowAndStarburst: true, hasVacancySubSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Roadside Marker',
      values: { colorway: 'midnight_diner', accentColor: '', signHeight: 2.6, hasArrowAndStarburst: false, hasVacancySubSign: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Highway Marquee',
      values: { colorway: 'desert_sunset', accentColor: '', signHeight: 4.2, hasArrowAndStarburst: true, hasVacancySubSign: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'midnight_diner', accentColor: '#FF3B6B', signHeight: 3.8, hasArrowAndStarburst: true, hasVacancySubSign: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arrowless Vacancy Pylon',
      values: { colorway: 'desert_sunset', accentColor: '#00E5FF', signHeight: 3.3, hasArrowAndStarburst: false, hasVacancySubSign: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'roadside_diner_sign',
    'vintage_gas_pump',
    'retro_payphone_booth',
    'neon_open_window_sign'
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

  const colorway = pick(options.colorway, ['route66_turquoise', 'desert_sunset', 'midnight_diner'], 'route66_turquoise');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.6, 4.2, 3.6);
  const hasArrowAndStarburst = options.hasArrowAndStarburst !== undefined ? Boolean(options.hasArrowAndStarburst) : true;
  const hasVacancySubSign = options.hasVacancySubSign !== undefined ? Boolean(options.hasVacancySubSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, hasArrowAndStarburst, hasVacancySubSign, nightMode, scale: scaleVal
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
    route66_turquoise: {
      body: '#2E9E9C', trim: '#FFF6E5', stone: '#7A828E', steel: '#B8C4D0', iron: '#3A414A',
      neonPrimary: '#FF3B6B', neonSecondary: '#00E5FF', neonWarm: '#FF9E2C', faceBg: '#FFF4DE', faceInk: '#C93B4B'
    },
    desert_sunset: {
      body: '#C94A38', trim: '#F4E3C1', stone: '#8B7B6B', steel: '#D4A24C', iron: '#3E3532',
      neonPrimary: '#FF9E2C', neonSecondary: '#FF3B6B', neonWarm: '#00E5FF', faceBg: '#FFF1D6', faceInk: '#A83226'
    },
    midnight_diner: {
      body: '#2F528F', trim: '#E6ECF5', stone: '#68707D', steel: '#C4CFD9', iron: '#2B313B',
      neonPrimary: '#00E5FF', neonSecondary: '#FF3B6B', neonWarm: '#FF9E2C', faceBg: '#EAF2FC', faceInk: '#1F3C70'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.route66_turquoise;
  const neonMainHex = resolveHex(accentColor, pal.neonPrimary);

  const S = scaleVal;
  const totalH = signHeight * S;
  const plinthW = 1.28 * S;
  const plinthD = 0.72 * S;
  const plinthH1 = 0.20 * S;
  const plinthH2 = 0.16 * S;
  const plinthTopY = plinthH1 + plinthH2;

  const cabW = 1.66 * S;
  const cabH = 0.74 * S;
  const cabD = 0.28 * S;
  const cabTopY = totalH - (hasArrowAndStarburst ? 0.44 * S : 0.08 * S);
  const cabCenterY = cabTopY - cabH * 0.5;
  const cabBotY = cabCenterY - cabH * 0.5;

  const frameW = cabW * 0.88;
  const frameH = cabH * 0.78;
  const frameD = 0.072 * S;
  const frameBorder = 0.052 * S;
  const frameRecess = 0.038 * S;

  const poleX = -0.34 * S;
  const railX = 0.28 * S;
  const rPole = 0.082 * S;
  const rRail = 0.032 * S;
  const rTube = 0.015 * S;
  const rBulb = 0.024 * S;

  const vacW = 1.06 * S;
  const vacH = 0.28 * S;
  const vacD = 0.18 * S;
  const vacGapY = 0.16 * S;
  const vacCenterY = cabBotY - vacGapY - vacH * 0.5;

  const L = strictLayout({
    S, totalH, plinthW, plinthD, plinthH1, plinthH2, plinthTopY,
    cabW, cabH, cabD, cabTopY, cabCenterY, cabBotY,
    frameW, frameH, frameD, frameBorder, frameRecess,
    poleX, railX, rPole, rRail, rTube, rBulb,
    vacW, vacH, vacD, vacGapY, vacCenterY,
    hasArrowAndStarburst, hasVacancySubSign
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_sign_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matBody = makeMat('mat_sign_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.06
  });
  const matSteel = makeMat('mat_sign_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matNeonPrimary = makeMat('mat_neon_primary', 'emissive_core', {
    color: neonMainHex, roughness: 0.14, metalness: 0.08,
    emissive: neonMainHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: neonMainHex, dayEmissiveIntensity: 0.24,
    nightEmissive: neonMainHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matNeonSecondary = makeMat('mat_neon_secondary', 'emissive_core', {
    color: pal.neonSecondary, roughness: 0.14, metalness: 0.08,
    emissive: pal.neonSecondary, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: pal.neonSecondary, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.neonSecondary, nightEmissiveIntensity: 1.40
  });
  const matNeonWarm = makeMat('mat_neon_warm', 'emissive_core', {
    color: pal.neonWarm, roughness: 0.16, metalness: 0.08,
    emissive: pal.neonWarm, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: pal.neonWarm, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.neonWarm, nightEmissiveIntensity: 1.45
  });

  const matMotelDecal = makeCanvasDecal('mat_motel_face_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.faceBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.body;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.neonWarm;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = pal.faceInk;
    ctx2d.font = 'bold 116px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MOTEL', w * 0.5, h * 0.44, w - 68);
    ctx2d.fillStyle = pal.body;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('AIR COOLED  \u2022  COLOR TV  \u2022  POOL', w * 0.5, h * 0.78, w - 76);
  }, {
    width: 512, height: 256, roughness: 0.30, metalness: 0.04, transparent: false,
    dayEmissive: '#FFF4DE', dayEmissiveIntensity: 0.04,
    nightEmissive: '#FFF4DE', nightEmissiveIntensity: 0.52
  });

  const matVacancyDecal = makeCanvasDecal('mat_vacancy_face_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241B1E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.neonWarm;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF5E7E';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VACANCY', w * 0.5, h * 0.52, w - 36);
  }, {
    width: 256, height: 96, roughness: 0.28, metalness: 0.04, transparent: false,
    dayEmissive: '#FF5E7E', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FF5E7E', nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.route66_turquoise;
    const nHex = rHex(applied.accentColor, p.neonPrimary);
    if (matByName.mat_sign_stone) matByName.mat_sign_stone.color.set(p.stone);
    if (matByName.mat_sign_body) matByName.mat_sign_body.color.set(p.body);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_steel) matByName.mat_sign_steel.color.set(p.steel);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_neon_primary) {
      matByName.mat_neon_primary.color.set(nHex);
      setDayEmissive(matByName.mat_neon_primary, nHex, 0.24);
      setNightEmissive(matByName.mat_neon_primary, nHex, 1.55);
    }
    if (matByName.mat_neon_secondary) {
      matByName.mat_neon_secondary.color.set(p.neonSecondary);
      setDayEmissive(matByName.mat_neon_secondary, p.neonSecondary, 0.20);
      setNightEmissive(matByName.mat_neon_secondary, p.neonSecondary, 1.40);
    }
    if (matByName.mat_neon_warm) {
      matByName.mat_neon_warm.color.set(p.neonWarm);
      setDayEmissive(matByName.mat_neon_warm, p.neonWarm, 0.18);
      setNightEmissive(matByName.mat_neon_warm, p.neonWarm, 1.45);
    }
    if (matByName.mat_motel_face_decal) {
      setDayEmissive(matByName.mat_motel_face_decal, p.faceBg, 0.04);
      setNightEmissive(matByName.mat_motel_face_decal, p.faceBg, 0.52);
    }
    if (matByName.mat_vacancy_face_decal) {
      setDayEmissive(matByName.mat_vacancy_face_decal, nHex, 0.08);
      setNightEmissive(matByName.mat_vacancy_face_decal, nHex, 0.85);
    }
  });

  // 1. Stepped Concrete Plinth & Anchor Hardware
  const plinth1Geo = makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.024 * S, { segments: 2, smoothness: smoothVal, taper: 0.96 });
  const plinth1 = markNamedPart(makeMesh('sign_plinth_base', plinth1Geo, matStone));
  plinth1.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinth1);
  plinth1Geo.dispose();

  const plinth2Geo = makeRoundedBox(L.plinthW * 0.82, L.plinthH2 + 0.016 * S, L.plinthD * 0.78, 0.020 * S, { segments: 2, smoothness: smoothVal, taper: 0.94 });
  const plinth2 = markNamedPart(makeMesh('sign_plinth_tier', plinth2Geo, matStone));
  plinth2.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.008 * S, 0);
  animGroup.add(plinth2);
  plinth2Geo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.042 * S, 0.32 * S, 0.010 * S, { segments: 1, smoothness: 2.8 }));
  const mainFlange = markNamedPart(makeMesh('pylon_base_flange', flangeGeo, matIron));
  mainFlange.position.set(L.poleX, L.plinthTopY + 0.014 * S, 0);
  animGroup.add(mainFlange);
  flangeGeo.dispose();

  const rBolt = 0.016 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.028 * S, 6);
  for (const [bIdx, bx, bz] of [[1, -0.11, -0.11], [2, 0.11, -0.11], [3, -0.11, 0.11], [4, 0.11, 0.11]]) {
    const bolt = makeMesh(`flange_bolt_${bIdx}`, boltGeo, matSteel);
    bolt.position.set(L.poleX + bx * S, L.plinthTopY + 0.040 * S, bz * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // Rear Electrical Junction Box & Conduit (back_34 detail)
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.11 * S, 0.014 * S, { segments: 1, smoothness: 2.6 }));
  const jbox = markNamedPart(makeMesh('electrical_junction_box', jboxGeo, matIron));
  jbox.position.set(L.poleX, L.plinthTopY + 0.44 * S, -(L.rPole + 0.048 * S));
  animGroup.add(jbox);
  jboxGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [L.poleX, L.plinthTopY + 0.54 * S, -(L.rPole + 0.036 * S)],
    [L.poleX, L.cabBotY - 0.10 * S, -(L.rPole + 0.036 * S)],
    [L.poleX, L.cabBotY + 0.04 * S, -(L.rPole * 0.4)]
  ], 0.014 * S, 10, 6);
  const conduit = makeMesh('electrical_conduit', conduitGeo, matSteel);
  animGroup.add(conduit);
  conduitGeo.dispose();

  // 2. Twin-Post Googie Steel Pylon & Cross-Ladder Truss
  const poleBotY = L.plinthTopY - 0.02 * S;
  const poleTopY = L.cabTopY + (L.hasArrowAndStarburst ? 0.12 * S : 0.02 * S);
  const poleH = poleTopY - poleBotY;
  const poleProfile = [
    [0, 0],
    [L.rPole * 1.24, 0],
    [L.rPole * 1.24, 0.10 * S],
    [L.rPole * 1.04, 0.16 * S],
    [L.rPole * 1.0, poleH * 0.45],
    [L.rPole * 1.12, poleH * 0.47],
    [L.rPole * 1.12, poleH * 0.49],
    [L.rPole * 0.94, poleH * 0.51],
    [L.rPole * 0.88, poleH],
    [0, poleH]
  ];
  const poleGeo = makeLatheProfile(poleProfile, 14);
  const mainPole = markNamedPart(makeMesh('pylon_main_column', poleGeo, matSteel));
  mainPole.position.set(L.poleX, poleBotY, 0);
  animGroup.add(mainPole);
  poleGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPole * 1.26, 0], [L.rPole * 1.26, 0.048 * S], [0, 0.048 * S]
  ], 14);
  const lowerCollar = makeMesh('pylon_lower_collar', collarGeo, matTrim);
  lowerCollar.position.set(L.poleX, L.plinthTopY + 0.14 * S, 0);
  animGroup.add(lowerCollar);
  const upperCollar = makeMesh('pylon_upper_collar', collarGeo, matTrim);
  upperCollar.position.set(L.poleX, L.cabBotY - 0.06 * S, 0);
  animGroup.add(upperCollar);
  collarGeo.dispose();

  const secFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.18 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
  const secFlange = makeMesh('pylon_brace_flange', secFlangeGeo, matIron);
  secFlange.position.set(L.railX, L.plinthTopY + 0.012 * S, 0);
  animGroup.add(secFlange);
  secFlangeGeo.dispose();

  const rakingBrace = markNamedPart(makeStrutBetween(
    'pylon_raking_brace',
    [L.railX, L.plinthTopY + 0.01 * S, 0],
    [L.cabW * 0.34, L.cabBotY + 0.04 * S, 0],
    [L.rRail * 1.15, L.rRail * 0.92],
    matSteel,
    { embed: 0.03 * S, radialSeg: 10, parent: animGroup }
  ));

  const rungCount = 3;
  const rungStartY = L.plinthTopY + 0.34 * S;
  const rungEndY = L.hasVacancySubSign ? (L.vacCenterY - L.vacH * 0.5 - 0.24 * S) : (L.cabBotY - 0.28 * S);
  if (rungEndY > rungStartY + 0.22 * S) {
    for (let i = 0; i < rungCount; i++) {
      const t = i / (rungCount - 1);
      const ry = rungStartY + t * (rungEndY - rungStartY);
      const uBrace = (ry - L.plinthTopY) / Math.max(0.1, L.cabBotY - L.plinthTopY);
      const rxRight = L.railX + uBrace * (L.cabW * 0.34 - L.railX);
      makeStrutBetween(
        `pylon_cross_rung_${i + 1}`,
        [L.poleX, ry, 0],
        [rxRight, ry, 0],
        0.020 * S,
        matIron,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // 3. Main Googie Marquee Cabinet (Front + Back Recessed Displays + Top Cap)
  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.042 * S, {
    segments: 2, smoothness: smoothVal, taper: 1.07, taperAnchor: 'bottom'
  });
  const cabMesh = markNamedPart(makeMesh('marquee_main_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Front & Back Recessed Frames (back plane stays proud of cab outer face by >= 20 mm)
  const frontFrameGeo = makeRecessedPanel(L.frameW, L.frameH, L.frameD, L.frameBorder, L.frameRecess, 0.010 * S, { face: '+z' });
  const frontFrame = markNamedPart(makeMesh('marquee_front_frame', frontFrameGeo, matTrim));
  frontFrame.position.set(0, L.cabCenterY, L.cabD * 0.5 + L.frameD * 0.5 - 0.014 * S);
  animGroup.add(frontFrame);
  frontFrameGeo.dispose();

  const backFrameGeo = makeRecessedPanel(L.frameW, L.frameH, L.frameD, L.frameBorder, L.frameRecess, 0.010 * S, { face: '-z' });
  const backFrame = markNamedPart(makeMesh('marquee_back_frame', backFrameGeo, matTrim));
  backFrame.position.set(0, L.cabCenterY, -(L.cabD * 0.5 + L.frameD * 0.5 - 0.014 * S));
  animGroup.add(backFrame);
  backFrameGeo.dispose();

  const decalW = (L.frameW - L.frameBorder * 2) * 0.96;
  const decalH = (L.frameH - L.frameBorder * 2) * 0.94;
  mountSurfaceDecal('motel_decal_front', frontFrame, matMotelDecal, [decalW, decalH], {
    face: '+z', insideRecess: true, recessDepth: L.frameRecess, surfaceOffset: 0.005 * S, parent: animGroup
  });
  mountSurfaceDecal('motel_decal_back', backFrame, matMotelDecal, [decalW, decalH], {
    face: '-z', insideRecess: true, recessDepth: L.frameRecess, surfaceOffset: 0.005 * S, parent: animGroup
  });

  // Perimeter Neon Loops + Iron Standoffs (Front & Back)
  const loopHalfW = L.frameW * 0.5 + 0.014 * S;
  const loopHalfH = L.frameH * 0.5 + 0.014 * S;
  const loopZ = L.cabD * 0.5 + L.frameD + 0.012 * S;
  const standoffGeo = new THREE.CylinderGeometry(0.010 * S, 0.012 * S, 0.036 * S, 6);
  for (const [sideTag, sz] of [['front', 1], ['back', -1]]) {
    const pts = [
      [-loopHalfW, L.cabCenterY - loopHalfH, sz * loopZ],
      [loopHalfW, L.cabCenterY - loopHalfH, sz * loopZ],
      [loopHalfW, L.cabCenterY + loopHalfH, sz * loopZ],
      [-loopHalfW, L.cabCenterY + loopHalfH, sz * loopZ]
    ];
    const loopGeo = makeTaperedTube(pts, L.rTube, 28, 8, { closed: true });
    const loopMesh = markNamedPart(makeMesh(`marquee_neon_loop_${sideTag}`, loopGeo, matNeonPrimary, false));
    animGroup.add(loopMesh);
    loopGeo.dispose();

    for (const [si, sx, sy] of [[1, -1, -1], [2, 1, -1], [3, 1, 1], [4, -1, 1]]) {
      const pin = makeMesh(`neon_standoff_${sideTag}_${si}`, standoffGeo, matIron);
      pin.rotation.x = Math.PI * 0.5;
      pin.position.set(sx * loopHalfW * 0.85, L.cabCenterY + sy * loopHalfH, sz * (L.cabD * 0.5 + L.frameD * 0.65));
      animGroup.add(pin);
    }
  }
  standoffGeo.dispose();

  // Marquee Top & Bottom Chaser Bulbs
  const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);
  const bulbCount = 6;
  for (let i = 0; i < bulbCount; i++) {
    const u = -0.40 + (i / (bulbCount - 1)) * 0.80;
    const bx = u * L.cabW;
    for (const [rowTag, by] of [['top', L.cabTopY - 0.036 * S], ['bot', L.cabBotY + 0.036 * S]]) {
      for (const [sTag, sz] of [['f', 1], ['b', -1]]) {
        const bulb = makeMesh(`marquee_bulb_${rowTag}_${sTag}_${i + 1}`, bulbGeo, matNeonWarm, false);
        bulb.position.set(bx, by, sz * (L.cabD * 0.5 + 0.016 * S));
        animGroup.add(bulb);
      }
    }
  }
  bulbGeo.dispose();

  // Top Rain Cap & Transformer Vent Housing (top_down polish)
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.94, 0.055 * S, L.cabD * 0.84, 0.014 * S, { segments: 1, smoothness: 2.6 }));
  const rainCap = markNamedPart(makeMesh('marquee_top_rain_cap', capGeo, matSteel));
  rainCap.position.set(0, L.cabTopY + 0.020 * S, 0);
  animGroup.add(rainCap);
  capGeo.dispose();

  const transGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.095 * S, 0.16 * S, 0.014 * S, { segments: 1, smoothness: 2.6 }));
  const transformerBox = markNamedPart(makeMesh('marquee_top_transformer', transGeo, matIron));
  transformerBox.position.set(0.32 * S, L.cabTopY + 0.080 * S, 0);
  animGroup.add(transformerBox);
  transGeo.dispose();

  // 4. Structure Knob 1: Cantilevered Googie Neon Arrow + Atomic Starburst Crown
  if (L.hasArrowAndStarburst) {
    const arrowPts = [
      [-0.08 * S, 0.11 * S],
      [0.32 * S, 0.11 * S],
      [0.32 * S, 0.21 * S],
      [0.62 * S, 0.0],
      [0.32 * S, -0.21 * S],
      [0.32 * S, -0.11 * S],
      [-0.08 * S, -0.11 * S]
    ];
    const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, 0.12 * S, 0.016 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const arrowMesh = markNamedPart(makeMesh('googie_neon_arrow', arrowGeo, matBody));
    const arrowX = L.cabW * 0.5 - 0.02 * S;
    const arrowY = L.cabCenterY - 0.04 * S;
    arrowMesh.position.set(arrowX, arrowY, 0);
    arrowMesh.rotation.z = -0.22;
    animGroup.add(arrowMesh);
    arrowGeo.dispose();

    const cosA = Math.cos(-0.22);
    const sinA = Math.sin(-0.22);
    const toArrowWorld = (lx, ly, lz) => [
      arrowX + lx * cosA - ly * sinA,
      arrowY + lx * sinA + ly * cosA,
      lz
    ];

    for (const [sTag, sz] of [['f', 1], ['b', -1]]) {
      const aTubePts = [
        toArrowWorld(0.02 * S, 0.06 * S, sz * 0.072 * S),
        toArrowWorld(0.34 * S, 0.06 * S, sz * 0.072 * S),
        toArrowWorld(0.34 * S, 0.14 * S, sz * 0.072 * S),
        toArrowWorld(0.54 * S, 0.0, sz * 0.072 * S),
        toArrowWorld(0.34 * S, -0.14 * S, sz * 0.072 * S),
        toArrowWorld(0.34 * S, -0.06 * S, sz * 0.072 * S),
        toArrowWorld(0.02 * S, -0.06 * S, sz * 0.072 * S)
      ];
      const aTubeGeo = makeTaperedTube(aTubePts, L.rTube * 0.85, 22, 8);
      const aTube = makeMesh(`arrow_neon_tube_${sTag}`, aTubeGeo, matNeonSecondary, false);
      animGroup.add(aTube);
      aTubeGeo.dispose();
    }

    // Atomic Starburst Crown above main pole
    const starCenterX = L.poleX;
    const starCenterY = L.cabTopY + 0.28 * S;
    makeStrutBetween(
      'starburst_riser_mast',
      [starCenterX, L.cabTopY - 0.02 * S, 0],
      [starCenterX, starCenterY, 0],
      0.036 * S,
      matSteel,
      { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );

    const rStar = 0.088 * S;
    const starHubGeo = new THREE.SphereGeometry(rStar, 12, 10);
    const starHub = markNamedPart(makeMesh('atomic_starburst_hub', starHubGeo, matNeonWarm, false));
    starHub.position.set(starCenterX, starCenterY, 0);
    animGroup.add(starHub);
    starHubGeo.dispose();

    const starRingGeo = new THREE.TorusGeometry(0.18 * S, L.rTube * 0.9, 8, 22);
    const starRing = markNamedPart(makeMesh('atomic_starburst_ring', starRingGeo, matNeonSecondary, false));
    starRing.position.set(starCenterX, starCenterY, 0);
    starRing.rotation.set(0.28, 0.35, 0.18);
    animGroup.add(starRing);
    starRingGeo.dispose();

    const rayAngles = [0, Math.PI * 0.25, Math.PI * 0.5, Math.PI * 0.75, Math.PI, Math.PI * 1.25, Math.PI * 1.5, Math.PI * 1.75];
    for (const [ri, ang] of rayAngles.entries()) {
      const rayLen = (ri % 2 === 0 ? 0.26 : 0.18) * S;
      const tipX = starCenterX + Math.cos(ang) * rayLen;
      const tipY = starCenterY + Math.sin(ang) * rayLen;
      makeStrutBetween(
        `starburst_ray_${ri + 1}`,
        [starCenterX, starCenterY, 0],
        [tipX, tipY, 0],
        [0.018 * S, 0.005 * S],
        matSteel,
        { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 5. Structure Knob 2: Hanging Chain-Bridged "VACANCY" Sub-Sign
  if (L.hasVacancySubSign) {
    const vacX = -0.02 * S;
    const vacGeo = makeRoundedBox(L.vacW, L.vacH, L.vacD, 0.028 * S, { segments: 2, smoothness: smoothVal });
    const vacBox = markNamedPart(makeMesh('vacancy_sub_cabinet', vacGeo, matIron));
    vacBox.position.set(vacX, L.vacCenterY, 0);
    animGroup.add(vacBox);
    vacGeo.dispose();

    const vacFrameW = L.vacW * 0.88;
    const vacFrameH = L.vacH * 0.74;
    const vacFrameD = 0.044 * S;
    const vacRecess = 0.022 * S;
    const vacFrontGeo = makeRecessedPanel(vacFrameW, vacFrameH, vacFrameD, 0.026 * S, vacRecess, 0.006 * S, { face: '+z' });
    const vacFront = makeMesh('vacancy_front_frame', vacFrontGeo, matTrim);
    vacFront.position.set(vacX, L.vacCenterY, L.vacD * 0.5 + vacFrameD * 0.5 - 0.010 * S);
    animGroup.add(vacFront);
    vacFrontGeo.dispose();

    const vacBackGeo = makeRecessedPanel(vacFrameW, vacFrameH, vacFrameD, 0.026 * S, vacRecess, 0.006 * S, { face: '-z' });
    const vacBack = makeMesh('vacancy_back_frame', vacBackGeo, matTrim);
    vacBack.position.set(vacX, L.vacCenterY, -(L.vacD * 0.5 + vacFrameD * 0.5 - 0.010 * S));
    animGroup.add(vacBack);
    vacBackGeo.dispose();

    mountSurfaceDecal('vacancy_decal_front', vacFront, matVacancyDecal, [vacFrameW * 0.86, vacFrameH * 0.76], {
      face: '+z', insideRecess: true, recessDepth: vacRecess, surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('vacancy_decal_back', vacBack, matVacancyDecal, [vacFrameW * 0.86, vacFrameH * 0.76], {
      face: '-z', insideRecess: true, recessDepth: vacRecess, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Twin steel hanger rods + collars bridging main cabinet to vacancy box
    for (const [hi, hx] of [[1, vacX - L.vacW * 0.34], [2, vacX + L.vacW * 0.34]]) {
      makeStrutBetween(
        `vacancy_hanger_rod_${hi}`,
        [hx, L.cabBotY + 0.02 * S, 0],
        [hx, L.vacCenterY + L.vacH * 0.5 - 0.02 * S, 0],
        0.016 * S,
        matSteel,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Glowing bottom accent tube under vacancy box
    const vacTubeGeo = makeTaperedTube([
      [vacX - L.vacW * 0.44, L.vacCenterY - L.vacH * 0.5 - 0.018 * S, L.vacD * 0.32],
      [vacX + L.vacW * 0.44, L.vacCenterY - L.vacH * 0.5 - 0.018 * S, L.vacD * 0.32]
    ], L.rTube * 0.8, 10, 6);
    const vacTube = makeMesh('vacancy_neon_underline', vacTubeGeo, matNeonPrimary, false);
    animGroup.add(vacTube);
    vacTubeGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.cabTopY + 0.055 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.plinthW * 0.36, L.plinthH1, L.plinthD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.plinthW * 0.36, L.plinthH1, L.plinthD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinth1, plinth2, mainPole, rakingBrace], {
    name: 'col_motel_sign_pylon',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([cabMesh, frontFrame, backFrame], {
    name: 'col_motel_sign_marquee',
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