// Asset: bus_shelter_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Urban transit bus shelter totem with recessed illuminated timetable, LED arrival ticker,
// modular cantilevered route plates, and optional tilted solar canopy with night downlight.

export const meta = {
  id: 'bus_shelter_sign',
  name: 'Bus Shelter Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'modular_panels', 'customizable_colorway'],
  sceneTags: ['city', 'street', 'transit', 'bus', 'sign', 'signage', 'urban', 'kiosk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of canopy or finial for beacons, birds, or antenna attachments',
    slot_1: 'Curbside ground anchor beside the plinth for trash bins or newspaper boxes',
    wall_mount: 'Rear service bracket on the mast for auxiliary sensors or municipal boxes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'transit_red', 'eco_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.75,
      min: 2.40,
      max: 3.25,
      step: 0.05
    },
    routePanelCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasSolarCanopy: {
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
      label: 'Metro Transit Stop',
      values: { colorway: 'metro_blue', accentColor: '', postHeight: 2.75, routePanelCount: 2, hasSolarCanopy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Feeder Post',
      values: { colorway: 'eco_green', accentColor: '', postHeight: 2.40, routePanelCount: 1, hasSolarCanopy: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Express Hub Totem',
      values: { colorway: 'transit_red', accentColor: '', postHeight: 3.20, routePanelCount: 3, hasSolarCanopy: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Illuminated Stop',
      values: { colorway: 'metro_blue', accentColor: '#00E5FF', postHeight: 2.85, routePanelCount: 2, hasSolarCanopy: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Flagpole Sign',
      values: { colorway: 'transit_red', accentColor: '#FF9E2C', postHeight: 2.60, routePanelCount: 3, hasSolarCanopy: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bus_stop_bench',
    'street_trash_bin',
    'digital_wayfinding_kiosk',
    'pedestrian_crosswalk_signal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'transit_red', 'eco_green'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.40, 3.25, 2.75);
  const routePanelCount = clampInt(options.routePanelCount, 1, 3, 2);
  const hasSolarCanopy = options.hasSolarCanopy !== undefined ? Boolean(options.hasSolarCanopy) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, routePanelCount, hasSolarCanopy, nightMode, scale: scaleVal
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
    metro_blue:  { primary: '#2F6FD6', accent: '#FFB830', iron: '#343C47', trim: '#C6D0DC', stone: '#7C848F', glow: '#00E5FF', badgeBg: '#1C4B9C' },
    transit_red: { primary: '#C93B4B', accent: '#F2C14E', iron: '#373C44', trim: '#D0D6DE', stone: '#80858D', glow: '#FF9E2C', badgeBg: '#8F2432' },
    eco_green:   { primary: '#2E8B57', accent: '#F4C95D', iron: '#35403B', trim: '#C8D3CD', stone: '#7C8782', glow: '#4CE0A8', badgeBg: '#1E613C' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = postHeight * S;
  const plinthW = 0.44 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.40 * S;
  const flangeW = 0.28 * S;
  const flangeH = 0.042 * S;
  const flangeD = 0.28 * S;
  const rPole = 0.048 * S;
  const rConduit = 0.016 * S;
  const conduitX = -rPole - 0.036 * S;
  const boxW = 0.54 * S;
  const boxH = 0.64 * S;
  const boxD = 0.11 * S;
  const boxRecess = 0.040 * S;
  const boxY = 1.18 * S;
  const boxZ = rPole + boxD * 0.5 - 0.014 * S;
  const tickerW = 0.56 * S;
  const tickerH = 0.13 * S;
  const tickerD = 0.095 * S;
  const tickerRecess = 0.030 * S;
  const tickerY = boxY + boxH * 0.5 + 0.13 * S;
  const tickerZ = rPole + tickerD * 0.5 - 0.012 * S;
  const flagW = 0.52 * S;
  const flagH = 0.30 * S;
  const flagD = 0.056 * S;
  const flagX = rPole + flagW * 0.5 + 0.032 * S;
  const flagY = H - 0.20 * S;
  const routeW = 0.38 * S;
  const routeH = 0.088 * S;
  const routeD = 0.038 * S;
  const routeGap = 0.018 * S;
  const canopyW = 0.72 * S;
  const canopyH = 0.046 * S;
  const canopyD = 0.50 * S;
  const canopyY = H + 0.055 * S;
  const rFinial = 0.068 * S;
  const rRivet = 0.010 * S;
  const rButton = 0.018 * S;

  const L = strictLayout({
    S, H, plinthW, plinthH, plinthD, flangeW, flangeH, flangeD,
    rPole, rConduit, conduitX,
    boxW, boxH, boxD, boxRecess, boxY, boxZ,
    tickerW, tickerH, tickerD, tickerRecess, tickerY, tickerZ,
    flagW, flagH, flagD, flagX, flagY,
    routeW, routeH, routeD, routeGap, routePanelCount,
    canopyW, canopyH, canopyD, canopyY, hasSolarCanopy,
    rFinial, rRivet, rButton
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_sign_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
  });
  const matPrimary = makeMat('mat_sign_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.34, microTexture: true, microKind: 'panel_lines'
  });
  const matAccent = makeMat('mat_sign_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.28, depthWrite: false
  });
  const matGlow = makeMat('mat_sign_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matTimetableDecal = makeCanvasDecal('mat_timetable_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, 92);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('ROUTE MAP & TIMES', 24, 58, w - 48);

    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(42, 165);
    ctx2d.lineTo(190, 165);
    ctx2d.lineTo(290, 230);
    ctx2d.lineTo(465, 230);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#E05347';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(42, 245);
    ctx2d.lineTo(220, 245);
    ctx2d.lineTo(315, 165);
    ctx2d.lineTo(465, 165);
    ctx2d.stroke();

    for (const [sx, sy] of [[42, 165], [190, 165], [290, 230], [465, 230], [220, 245], [315, 165]]) {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(sx, sy, 10, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#26303D';
      ctx2d.lineWidth = 4;
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#26303D';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('LINE   DEST          FREQ', 26, 308, w - 52);
    ctx2d.fillStyle = '#DCE3EC';
    ctx2d.fillRect(24, 320, w - 48, 3);

    const rows = [
      ['104', 'CENTRAL STN', '6 MIN'],
      ['42X', 'AIRPORT EXP', '12 MIN'],
      ['N7',  'HARBOR LOOP', '15 MIN']
    ];
    ctx2d.font = '22px monospace';
    rows.forEach((r, idx) => {
      const ry = 358 + idx * 44;
      ctx2d.fillStyle = idx % 2 === 0 ? '#E9EFF6' : '#F5F7FA';
      ctx2d.fillRect(24, ry - 26, w - 48, 36);
      ctx2d.fillStyle = '#1E293B';
      ctx2d.fillText(`${r[0]}   ${r[1]}   ${r[2]}`, 32, ry, w - 64);
    });
  }, {
    width: 512, height: 512, roughness: 0.34, metalness: 0.04, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.06,
    nightEmissive: '#E6F4FF', nightEmissiveIntensity: 0.65
  });

  const matTickerDecal = makeCanvasDecal('mat_ticker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141920';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2C3542';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFB830';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('104 CENTRAL   3 MIN', 26, 56, w - 52);
    ctx2d.fillStyle = '#4CE0A8';
    ctx2d.font = 'bold 36px monospace';
    ctx2d.fillText('42X EXPRESS   7 MIN', 26, 108, w - 52);
  }, {
    width: 512, height: 128, roughness: 0.22, metalness: 0.06, transparent: false,
    dayEmissive: '#FFBE44', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFD066', nightEmissiveIntensity: 1.15
  });

  const matFlagDecal = makeCanvasDecal('mat_flag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(46, 54, 104, 118);
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(58, 72, 80, 48);
    ctx2d.fillStyle = '#FFB830';
    ctx2d.beginPath();
    ctx2d.arc(68, 146, 10, 0, Math.PI * 2);
    ctx2d.arc(128, 146, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(56, 172, 20, 16);
    ctx2d.fillRect(120, 172, 20, 16);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 62px sans-serif';
    ctx2d.fillText('BUS', 178, 114, w - 208);
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.fillText('STOP', 178, 178, w - 208);
  }, {
    width: 512, height: 256, roughness: 0.36, metalness: 0.08, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.05,
    nightEmissive: '#DDF2FF', nightEmissiveIntensity: 0.55
  });

  const matSolarDecal = makeCanvasDecal('mat_solar_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182A46';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8FB2D9';
    ctx2d.lineWidth = 4;
    for (let i = 1; i < 4; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo((w / 4) * i, 10);
      ctx2d.lineTo((w / 4) * i, h - 10);
      ctx2d.stroke();
    }
    for (let j = 1; j < 6; j++) {
      ctx2d.beginPath();
      ctx2d.moveTo(10, (h / 6) * j);
      ctx2d.lineTo(w - 10, (h / 6) * j);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C8D6E5';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
  }, { width: 256, height: 256, roughness: 0.16, metalness: 0.35, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_primary) matByName.mat_sign_primary.color.set(p.primary);
    if (matByName.mat_sign_accent) matByName.mat_sign_accent.color.set(p.accent);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_stone) matByName.mat_sign_stone.color.set(p.stone);
    if (matByName.mat_sign_glow) {
      matByName.mat_sign_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sign_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_sign_glow, gHex, 1.45);
    }
    if (matByName.mat_timetable_decal) {
      setDayEmissive(matByName.mat_timetable_decal, '#FFFFFF', 0.06);
      setNightEmissive(matByName.mat_timetable_decal, '#E6F4FF', 0.65);
    }
    if (matByName.mat_ticker_decal) {
      setDayEmissive(matByName.mat_ticker_decal, '#FFBE44', 0.28);
      setNightEmissive(matByName.mat_ticker_decal, '#FFD066', 1.15);
    }
    if (matByName.mat_flag_decal) {
      setDayEmissive(matByName.mat_flag_decal, '#FFFFFF', 0.05);
      setNightEmissive(matByName.mat_flag_decal, '#DDF2FF', 0.55);
    }
  });

  // 1. Concrete Plinth, Anchor Flange & Base Collar
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smoothVal, 0.94));
  const plinthMesh = markNamedPart(makeMesh('sign_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeD, 0.012 * S, 2, 2.6));
  const flangeMesh = markNamedPart(makeMesh('sign_base_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.plinthH + L.flangeH * 0.5 - 0.010 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * (L.flangeW * 0.34), L.plinthH + L.flangeH - 0.002 * S, sz * (L.flangeD * 0.34));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main Sculpted Transit Mast & Side Cable Conduit
  const mastPts = [
    [0, L.plinthH - 0.015 * S],
    [L.rPole * 1.65, L.plinthH + 0.025 * S],
    [L.rPole * 1.42, L.plinthH + 0.14 * S],
    [L.rPole * 1.15, L.plinthH + 0.17 * S],
    [L.rPole, L.plinthH + 0.22 * S],
    [L.rPole, L.H - 0.04 * S],
    [L.rPole * 1.22, L.H - 0.02 * S],
    [L.rPole * 1.22, L.H],
    [0, L.H]
  ];
  const mastGeo = makeLatheProfile(mastPts, 18);
  const mastMesh = markNamedPart(makeMesh('sign_main_mast', mastGeo, matIron));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const conduitMesh = makeStrutBetween(
    'sign_cable_conduit',
    [L.conduitX, L.plinthH + 0.01 * S, -0.018 * S],
    [L.conduitX, L.H - 0.08 * S, -0.018 * S],
    L.rConduit, matTrim, { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(conduitMesh);

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPole * 2.8, 0.044 * S, L.rPole * 2.35, 0.010 * S, 1, 2.8));
  for (const [ci, cy] of [[1, 0.58 * S], [2, L.boxY], [3, L.H - 0.38 * S]]) {
    const clampMesh = makeMesh(`mast_conduit_clamp_${ci}`, clampGeo, matTrim);
    clampMesh.position.set(-0.022 * S, cy, -0.008 * S);
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  // 3. Recessed Illuminated Timetable Case + Glass + Audio Button + Rear Service Panel
  const boxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.042 * S, L.boxRecess, 0.014 * S, { upAxis: '+z' });
  const timetableBox = markNamedPart(makeMesh('timetable_case', boxGeo, matPrimary));
  timetableBox.position.set(0, L.boxY, L.boxZ);
  animGroup.add(timetableBox);
  boxGeo.dispose();

  mountSurfaceDecal('timetable_graphic', timetableBox, matTimetableDecal, [L.boxW - 0.095 * S, L.boxH - 0.095 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.boxRecess,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.boxW - 0.082 * S, L.boxH - 0.082 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('timetable_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.boxY, L.boxZ + L.boxD * 0.5 - 0.013 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const btnHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  const btnHousing = makeMesh('audio_button_housing', btnHousingGeo, matIron);
  btnHousing.position.set(L.boxW * 0.30, L.boxY - L.boxH * 0.5 - 0.016 * S, L.boxZ + 0.020 * S);
  animGroup.add(btnHousing);
  btnHousingGeo.dispose();

  const btnCapGeo = new THREE.CylinderGeometry(L.rButton, L.rButton, 0.014 * S, 12);
  btnCapGeo.rotateX(Math.PI / 2);
  const btnCap = markNamedPart(makeMesh('audio_info_button', btnCapGeo, matGlow, false));
  btnCap.position.set(L.boxW * 0.30, L.boxY - L.boxH * 0.5 - 0.016 * S, L.boxZ + 0.034 * S);
  animGroup.add(btnCap);
  btnCapGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.72, L.boxH * 0.68, 0.022 * S, 0.010 * S, 1, 2.6));
  const rearPlate = markNamedPart(makeMesh('timetable_rear_service_plate', rearPlateGeo, matTrim));
  rearPlate.position.set(0, L.boxY, L.boxZ - L.boxD * 0.5 - 0.008 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`rear_plate_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matIron);
      rv.position.set(sx * (L.boxW * 0.30), L.boxY + sy * (L.boxH * 0.27), L.boxZ - L.boxD * 0.5 - 0.018 * S);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // 4. Upper Live-Arrival LED Ticker Bar
  const tickerGeo = makeRecessedPanel(L.tickerW, L.tickerH, L.tickerD, 0.022 * S, L.tickerRecess, 0.010 * S, { upAxis: '+z' });
  const tickerBox = markNamedPart(makeMesh('arrival_ticker_box', tickerGeo, matIron));
  tickerBox.position.set(0, L.tickerY, L.tickerZ);
  animGroup.add(tickerBox);
  tickerGeo.dispose();

  mountSurfaceDecal('arrival_ticker_display', tickerBox, matTickerDecal, [L.tickerW - 0.052 * S, L.tickerH - 0.048 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.tickerRecess,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const tickerGlassGeo = makeRoundedBox(L.tickerW - 0.046 * S, L.tickerH - 0.044 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const tickerGlass = makeMesh('arrival_ticker_glass', tickerGlassGeo, matGlass, false);
  tickerGlass.position.set(0, L.tickerY, L.tickerZ + L.tickerD * 0.5 - 0.010 * S);
  animGroup.add(tickerGlass);
  tickerGlassGeo.dispose();

  // 5. Cantilevered Hero Bus Stop Flag + Twin Mounting Brackets
  const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flagW, L.flagH, L.flagD, 0.020 * S, 2, smoothVal));
  const flagMesh = markNamedPart(makeMesh('bus_stop_flag', flagGeo, matPrimary));
  flagMesh.position.set(L.flagX, L.flagY, 0);
  animGroup.add(flagMesh);
  flagGeo.dispose();

  mountSurfaceDecal('bus_flag_front', flagMesh, matFlagDecal, [L.flagW - 0.045 * S, L.flagH - 0.042 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('bus_flag_back', flagMesh, matFlagDecal, [L.flagW - 0.045 * S, L.flagH - 0.042 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  for (const [bi, by] of [[1, L.flagY + L.flagH * 0.28], [2, L.flagY - L.flagH * 0.28]]) {
    makeStrutBetween(
      `flag_mount_bracket_${bi}`,
      [0, by, 0],
      [L.flagX - L.flagW * 0.5 + 0.018 * S, by, 0],
      0.018 * S, matTrim, { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
  }

  // 6. Modular Stacked Route Number Plates (Structure Knob: routePanelCount)
  const routeLabels = ['104  CITY', '42X  AIRPORT', 'N7   HARBOR'];
  const routeHexes = [pal.accent, pal.primary, '#3B8C5A'];
  const routeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.routeW, L.routeH, L.routeD, 0.012 * S, 2, smoothVal));
  const firstRouteY = L.flagY - L.flagH * 0.5 - L.routeGap - L.routeH * 0.5;
  const lastRouteY = firstRouteY - (L.routePanelCount - 1) * (L.routeH + L.routeGap);

  for (const [ri, rxOff] of [[1, -L.routeW * 0.32], [2, L.routeW * 0.32]]) {
    makeStrutBetween(
      `route_hanger_rod_${ri}`,
      [L.flagX + rxOff, L.flagY - L.flagH * 0.5 + 0.012 * S, 0],
      [L.flagX + rxOff, lastRouteY - L.routeH * 0.5 + 0.015 * S, 0],
      0.009 * S, matTrim, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }

  for (let i = 0; i < L.routePanelCount; i++) {
    const ry = firstRouteY - i * (L.routeH + L.routeGap);
    const labelText = routeLabels[i] || `R${i + 1}  LOCAL`;
    const badgeColor = routeHexes[i % routeHexes.length];
    const plateMat = i === 0 ? matAccent : matPrimary;
    const plateMesh = markNamedPart(makeMesh(`route_plate_${i + 1}`, routeGeo, plateMat));
    plateMesh.position.set(L.flagX, ry, 0);
    animGroup.add(plateMesh);

    const matRouteDecal = makeCanvasDecal(`mat_route_decal_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = badgeColor;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = i === 0 ? '#1C2430' : '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.fillText(labelText, 24, 62, w - 48);
    }, { width: 256, height: 96, roughness: 0.36, metalness: 0.06, transparent: false });

    mountSurfaceDecal(`route_plate_front_${i + 1}`, plateMesh, matRouteDecal, [L.routeW - 0.032 * S, L.routeH - 0.022 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal(`route_plate_back_${i + 1}`, plateMesh, matRouteDecal, [L.routeW - 0.032 * S, L.routeH - 0.022 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  routeGeo.dispose();

  // 7. Crown Assembly: Optional Tilted Solar Canopy OR Classic Finial Dome (Structure Knob: hasSolarCanopy)
  let topCrownY = L.H + 0.14 * S;
  if (L.hasSolarCanopy) {
    const solarGroup = markNamedPart(makeGroup('solar_canopy_group'));
    const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.canopyH, L.canopyD, 0.016 * S, 2, smoothVal));
    const canopyMesh = markNamedPart(makeMesh('solar_canopy_hood', canopyGeo, matIron));
    solarGroup.add(canopyMesh);
    canopyGeo.dispose();

    mountSurfaceDecal('solar_pv_cells', canopyMesh, matSolarDecal, [L.canopyW - 0.09 * S, L.canopyD - 0.09 * S], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: solarGroup
    });

    const batteryGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.072 * S, 0.14 * S, 0.012 * S, 1, 2.8));
    const batteryMesh = makeMesh('solar_battery_pack', batteryGeo, matTrim);
    batteryMesh.position.set(-0.08 * S, -L.canopyH * 0.5 - 0.026 * S, -L.canopyD * 0.24);
    solarGroup.add(batteryMesh);
    batteryGeo.dispose();

    const lightBarGeo = makeRoundedBox(L.canopyW * 0.68, 0.022 * S, 0.044 * S, 0.008 * S, 1, 2.4);
    const lightBar = markNamedPart(makeMesh('canopy_downlight_bar', lightBarGeo, matGlow, false));
    lightBar.position.set(0.06 * S, -L.canopyH * 0.5 - 0.008 * S, L.canopyD * 0.32);
    solarGroup.add(lightBar);
    lightBarGeo.dispose();

    solarGroup.position.set(0.12 * S, L.canopyY, 0.02 * S);
    solarGroup.rotation.x = -0.18;
    animGroup.add(solarGroup);

    for (const [si, sx] of [[1, -0.12 * S], [2, 0.34 * S]]) {
      makeStrutBetween(
        `canopy_support_strut_${si}`,
        [0, L.H - 0.06 * S, 0],
        [sx, L.canopyY - 0.012 * S, 0.02 * S],
        0.016 * S, matTrim, { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
      );
    }
    topCrownY = L.canopyY + L.canopyH * 0.5 + 0.06 * S;
  } else {
    const finialPts = [
      [0, L.H - 0.012 * S],
      [L.rFinial, L.H + 0.012 * S],
      [L.rFinial * 0.88, L.H + 0.055 * S],
      [L.rFinial * 0.52, L.H + 0.11 * S],
      [L.rFinial * 0.18, L.H + 0.145 * S],
      [0, L.H + 0.155 * S]
    ];
    const finialGeo = makeLatheProfile(finialPts, 16);
    const finialMesh = markNamedPart(makeMesh('mast_crown_finial', finialGeo, matTrim));
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const beaconBandGeo = new THREE.CylinderGeometry(L.rPole * 1.18, L.rPole * 1.18, 0.036 * S, 16);
    const beaconBand = markNamedPart(makeMesh('mast_beacon_ring', beaconBandGeo, matGlow, false));
    beaconBand.position.set(0, L.H - 0.025 * S, 0);
    animGroup.add(beaconBand);
    beaconBandGeo.dispose();

    const bracePts = [
      [-0.015 * S, -0.055 * S], [0.055 * S, -0.055 * S], [0.055 * S, 0.045 * S], [-0.015 * S, 0.045 * S]
    ];
    const capCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracePts, 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const capCollar = makeMesh('mast_top_collar_fin', capCollarGeo, matIron);
    capCollar.position.set(-L.rPole - 0.02 * S, L.H - 0.09 * S, 0);
    animGroup.add(capCollar);
    capCollarGeo.dispose();
    topCrownY = L.H + 0.16 * S;
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.hasSolarCanopy ? 0.12 * S : 0, topCrownY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.plinthW * 0.5 - 0.34 * S, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.boxY, L.boxZ - L.boxD * 0.5 - 0.022 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mastMesh, timetableBox, tickerBox, flagMesh], {
    name: 'col_sign_totem',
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