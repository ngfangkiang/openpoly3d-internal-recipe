// Asset: lit_street_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Illuminated double-sided street lightbox sign with sculpted plinth, neon accents, overhead lamp hood, and hung sub-banner.
export const meta = {
  id: 'lit_street_sign',
  name: 'Lit Street Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'environmental_signage', 'customizable_colorway'],
  sceneTags: ['sign', 'lit_sign', 'neon', 'billboard', 'street', 'lamp', 'city', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of sign crown for birds, drones, or status beacons',
    front_entry: 'Front plinth base anchor for planter boxes or small street props',
    slot_1: 'Right post collar mount for small auxiliary street attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_cyan',
      options: ['metro_cyan', 'retro_amber', 'arcade_magenta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.10,
      max: 2.10,
      step: 0.10
    },
    hasTopLampHood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSubBanner: {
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
      label: 'Metro Cyan Lightbox',
      values: { colorway: 'metro_cyan', accentColor: '', signWidth: 1.55, hasTopLampHood: true, hasSubBanner: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Amber Post Sign',
      values: { colorway: 'retro_amber', accentColor: '', signWidth: 1.10, hasTopLampHood: false, hasSubBanner: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Arcade Marquee',
      values: { colorway: 'arcade_magenta', accentColor: '', signWidth: 2.10, hasTopLampHood: true, hasSubBanner: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Neon Plaza Sign',
      values: { colorway: 'metro_cyan', accentColor: '#00E5FF', signWidth: 1.65, hasTopLampHood: true, hasSubBanner: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hooded Diner Sign',
      values: { colorway: 'retro_amber', accentColor: '#FF9E2C', signWidth: 1.40, hasTopLampHood: true, hasSubBanner: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_lamppost_vintage',
    'wall_mounted_neon_sign',
    'sidewalk_info_kiosk',
    'traffic_bollard_glow'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_cyan', 'retro_amber', 'arcade_magenta'], 'metro_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 1.10, 2.10, 1.55);
  const hasTopLampHood = options.hasTopLampHood !== undefined ? Boolean(options.hasTopLampHood) : true;
  const hasSubBanner = options.hasSubBanner !== undefined ? Boolean(options.hasSubBanner) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, hasTopLampHood, hasSubBanner, nightMode, scale: scaleVal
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
    metro_cyan: {
      cabinet: '#2C3A4F',
      steel: '#B8C4D0',
      dark: '#3A414A',
      stone: '#7A828E',
      neon: '#00E5FF',
      bulb: '#FFF1C9',
      boardBg: '#162436',
      boardText: '#F2FAFF',
      subBg: '#1E2D42',
      labelMain: 'PLAZA 24H',
      labelSub: 'OPEN NOW'
    },
    retro_amber: {
      cabinet: '#4E342E',
      steel: '#D4A24C',
      dark: '#3B2F2F',
      stone: '#877C72',
      neon: '#FF9E2C',
      bulb: '#FFE4A3',
      boardBg: '#2B1B17',
      boardText: '#FFF6E5',
      subBg: '#3A241E',
      labelMain: 'DINER & CO',
      labelSub: 'FRESH COFFEE'
    },
    arcade_magenta: {
      cabinet: '#31254A',
      steel: '#C2CAD8',
      dark: '#262136',
      stone: '#6B6E7B',
      neon: '#FF3B6B',
      bulb: '#FFD6E7',
      boardBg: '#1A132B',
      boardText: '#FFF2F7',
      subBg: '#251B3D',
      labelMain: 'ARCADE HUB',
      labelSub: 'PLAY 24/7'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_cyan;
  const neonHex = resolveHex(accentColor, pal.neon);

  const S = scaleVal;
  const signW = signWidth * S;
  const signH = 0.76 * S;
  const signD = 0.22 * S;
  const rPost = 0.056 * S;
  const postHalfSpan = signW * 0.5 + rPost * 1.45;
  const plinthBaseH = 0.16 * S;
  const plinthCapH = 0.11 * S;
  const plinthTopY = plinthBaseH + plinthCapH;
  const plinthW = postHalfSpan * 2 + 0.34 * S;
  const plinthD = 0.52 * S;
  const postH = 2.48 * S;
  const postTopY = plinthTopY + postH;
  const cabinetCenterY = postTopY - signH * 0.5 - 0.16 * S;
  const cabinetTopY = cabinetCenterY + signH * 0.5;
  const cabinetBotY = cabinetCenterY - signH * 0.5;
  const subW = signW * 0.68;
  const subH = 0.24 * S;
  const subD = 0.11 * S;
  const subGap = 0.12 * S;
  const subCenterY = cabinetBotY - subGap - subH * 0.5;
  const hoodY = cabinetTopY + 0.16 * S;
  const rBolt = 0.015 * S;
  const rRivet = 0.012 * S;
  const rConduit = 0.020 * S;
  const rBulb = 0.044 * S;
  const rFinial = 0.072 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, signW, signH, signD, rPost, postHalfSpan,
    plinthBaseH, plinthCapH, plinthTopY, plinthW, plinthD,
    postH, postTopY, cabinetCenterY, cabinetTopY, cabinetBotY,
    subW, subH, subD, subGap, subCenterY, hoodY,
    rBolt, rRivet, rConduit, rBulb, rFinial, smoothness
  });

  const matStone = makeMat('mat_sign_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matCabinet = makeMat('mat_sign_cabinet', 'primary_surface', {
    color: pal.cabinet,
    roughness: 0.44,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_sign_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matDark = makeMat('mat_sign_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.38,
    metalness: 0.48,
    hdrMetalness: 0.80
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#D8F3FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matNeon = makeMat('mat_sign_neon', 'emissive_core', {
    color: neonHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: neonHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: neonHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: neonHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matBulb = makeMat('mat_sign_bulb', 'emissive_core', {
    color: pal.bulb,
    roughness: 0.12,
    metalness: 0.08,
    emissive: pal.bulb,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: pal.bulb,
    dayEmissiveIntensity: 0.20,
    nightEmissive: pal.bulb,
    nightEmissiveIntensity: 1.45
  });

  const matSignFace = makeCanvasDecal('mat_sign_face_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.boardBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = neonHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.strokeStyle = pal.boardText;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    ctx2d.fillStyle = neonHex;
    ctx2d.beginPath();
    ctx2d.arc(82, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.boardBg;
    ctx2d.beginPath();
    ctx2d.arc(82, h * 0.5, 10, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.boardText;
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.labelMain, w * 0.55, h * 0.44, w - 180);

    ctx2d.fillStyle = neonHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('METRO DISTRICT · SECTOR 04', w * 0.55, h * 0.72, w - 190);
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.22,
    metalness: 0.06,
    emissive: neonHex,
    emissiveIntensity: nightMode ? 0.55 : 0.06,
    dayEmissive: neonHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: neonHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matSubFace = makeCanvasDecal('mat_sign_sub_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.subBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = neonHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.fillStyle = pal.boardText;
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.labelSub, w * 0.5, h * 0.52, w - 64);
  }, {
    width: 384,
    height: 128,
    transparent: false,
    roughness: 0.24,
    metalness: 0.06,
    emissive: neonHex,
    emissiveIntensity: nightMode ? 0.48 : 0.05,
    dayEmissive: neonHex,
    dayEmissiveIntensity: 0.05,
    nightEmissive: neonHex,
    nightEmissiveIntensity: 0.48,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_cyan;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_sign_stone) matByName.mat_sign_stone.color.set(p.stone);
    if (matByName.mat_sign_cabinet) matByName.mat_sign_cabinet.color.set(p.cabinet);
    if (matByName.mat_sign_steel) matByName.mat_sign_steel.color.set(p.steel);
    if (matByName.mat_sign_dark) matByName.mat_sign_dark.color.set(p.dark);
    if (matByName.mat_sign_neon) {
      matByName.mat_sign_neon.color.set(nHex);
      setDayEmissive(matByName.mat_sign_neon, nHex, 0.24);
      setNightEmissive(matByName.mat_sign_neon, nHex, 1.55);
    }
    if (matByName.mat_sign_bulb) {
      matByName.mat_sign_bulb.color.set(p.bulb);
      setDayEmissive(matByName.mat_sign_bulb, p.bulb, 0.20);
      setNightEmissive(matByName.mat_sign_bulb, p.bulb, 1.45);
    }
    if (matByName.mat_sign_face_decal) {
      setDayEmissive(matByName.mat_sign_face_decal, nHex, 0.06);
      setNightEmissive(matByName.mat_sign_face_decal, nHex, 0.55);
    }
    if (matByName.mat_sign_sub_decal) {
      setDayEmissive(matByName.mat_sign_sub_decal, nHex, 0.05);
      setNightEmissive(matByName.mat_sign_sub_decal, nHex, 0.48);
    }
  });

  // 1. Stepped Stone Plinth (non-coplanar stepped tiers)
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.024 * S, 2, L.smoothness, 0.96));
  const plinthBase = markNamedPart(makeMesh('sign_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.09 * S, L.plinthCapH, L.plinthD - 0.09 * S, 0.020 * S, 2, L.smoothness, 0.94));
  const plinthCap = markNamedPart(makeMesh('sign_plinth_cap', plinthCapGeo, matStone));
  plinthCap.position.set(0, L.plinthBaseH + L.plinthCapH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  // 2. Twin Sculpted Posts, Flanges, Bolts, Collars & Finials
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.12, 0],
    [L.rPost * 1.12, 0.08 * S],
    [L.rPost, 0.14 * S],
    [L.rPost * 0.94, L.postH - 0.06 * S],
    [L.rPost * 1.06, L.postH],
    [0, L.postH]
  ], 14);
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 3.6, 0.044 * S, L.rPost * 3.6, 0.010 * S, 2, 2.5));
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.38, 0],
    [L.rPost * 1.44, 0.028 * S],
    [L.rPost * 1.38, 0.056 * S],
    [0, 0.056 * S]
  ], 14);
  const finialGeo = makeLatheProfile([
    [0, 0],
    [L.rFinial * 0.95, 0],
    [L.rFinial, 0.036 * S],
    [L.rFinial * 0.72, 0.085 * S],
    [L.rFinial * 0.34, 0.125 * S],
    [0, 0.145 * S]
  ], 14);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.024 * S, 6);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const px = sx * L.postHalfSpan;

    const post = markNamedPart(makeMesh(`sign_post_${side}`, postGeo, matDark));
    post.position.set(px, L.plinthTopY - 0.015 * S, 0);
    animGroup.add(post);

    const flange = makeMesh(`post_flange_${side}`, flangeGeo, matSteel);
    flange.position.set(px, L.plinthTopY + 0.014 * S, 0);
    animGroup.add(flange);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`flange_bolt_${side}_${bx > 0 ? 'p' : 'n'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matDark);
        bolt.position.set(px + bx * L.rPost * 1.25, L.plinthTopY + 0.040 * S, bz * L.rPost * 1.25);
        animGroup.add(bolt);
      }
    }

    const collarLow = makeMesh(`post_collar_low_${side}`, collarGeo, matSteel);
    collarLow.position.set(px, L.plinthTopY + 0.56 * S, 0);
    animGroup.add(collarLow);

    const finial = makeMesh(`post_finial_${side}`, finialGeo, matSteel);
    finial.position.set(px, L.postTopY - 0.018 * S, 0);
    animGroup.add(finial);
  }
  postGeo.dispose(); flangeGeo.dispose(); collarGeo.dispose(); finialGeo.dispose(); boltGeo.dispose();

  // 3. Main Lightbox Cabinet, Side Brackets & Recessed Front/Back Bezels
  const cabinetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.036 * S, 2, L.smoothness));
  const cabinetMesh = markNamedPart(makeMesh('sign_cabinet', cabinetGeo, matCabinet));
  cabinetMesh.position.set(0, L.cabinetCenterY, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.1, 0.072 * S, 0.11 * S, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    for (const [bTag, by] of [['top', L.cabinetTopY - 0.14 * S], ['bot', L.cabinetBotY + 0.14 * S]]) {
      const br = makeMesh(`cabinet_bracket_${side}_${bTag}`, bracketGeo, matSteel);
      br.position.set(sx * (L.signW * 0.5 + L.rPost * 0.55), by, 0);
      animGroup.add(br);
    }
  }
  bracketGeo.dispose();

  const bezelW = L.signW - 0.09 * S;
  const bezelH = L.signH - 0.09 * S;
  const bezelD = 0.036 * S;
  const displayW = bezelW - 0.088 * S;
  const displayH = bezelH - 0.088 * S;
  const displayPlateGeo = makeRoundedBox(displayW, displayH, 0.016 * S, 0.004 * S, 1, 2.8);
  const neonBarGeo = makeRoundedBox(bezelW - 0.10 * S, 0.022 * S, 0.020 * S, 0.008 * S, 2, 2.2);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sz of [1, -1]) {
    const faceTag = sz > 0 ? 'front' : 'back';
    const faceName = sz > 0 ? '+z' : '-z';

    const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(bezelW, bezelH, bezelD, 0.044 * S, 0.024 * S, 0.008 * S, { upAxis: faceName }));
    const bezelMesh = markNamedPart(makeMesh(`sign_bezel_${faceTag}`, bezelGeo, matSteel));
    bezelMesh.position.set(0, L.cabinetCenterY, sz * (L.signD * 0.5 + bezelD * 0.5 - 0.008 * S));
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const plateMesh = makeMesh(`sign_display_plate_${faceTag}`, displayPlateGeo, matDark);
    plateMesh.position.set(0, L.cabinetCenterY, sz * (L.signD * 0.5 + 0.014 * S));
    animGroup.add(plateMesh);

    mountSurfaceDecal(`sign_face_${faceTag}`, plateMesh, matSignFace, [displayW - 0.012 * S, displayH - 0.012 * S], {
      face: faceName,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    for (const [nTag, ny] of [['top', L.cabinetCenterY + bezelH * 0.5 + 0.004 * S], ['bot', L.cabinetCenterY - bezelH * 0.5 - 0.004 * S]]) {
      const neonBar = makeMesh(`neon_accent_${faceTag}_${nTag}`, neonBarGeo, matNeon, false);
      neonBar.position.set(0, ny, sz * (L.signD * 0.5 + bezelD * 0.62));
      animGroup.add(neonBar);
    }

    for (const rx of [-1, 1]) {
      for (const ry of [-1, 1]) {
        const rv = makeMesh(`bezel_rivet_${faceTag}_${rx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matDark);
        rv.position.set(rx * (bezelW * 0.5 - 0.022 * S), L.cabinetCenterY + ry * (bezelH * 0.5 - 0.022 * S), sz * (L.signD * 0.5 + bezelD - 0.006 * S));
        animGroup.add(rv);
      }
    }
  }
  displayPlateGeo.dispose(); neonBarGeo.dispose(); rivetGeo.dispose();

  // 4. Top Ventilation Cap & Sensor Pod (Top-Down Detail)
  const ventCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW * 0.72, 0.042 * S, L.signD * 0.72, 0.010 * S, 2, 2.5));
  const ventCap = markNamedPart(makeMesh('sign_top_vent_cap', ventCapGeo, matDark));
  ventCap.position.set(0, L.cabinetTopY + 0.014 * S, 0);
  animGroup.add(ventCap);
  ventCapGeo.dispose();

  const sensorGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.036 * S, 0.032 * S],
    [0.028 * S, 0.056 * S],
    [0, 0.064 * S]
  ], 12);
  const sensorPod = makeMesh('sign_light_sensor', sensorGeo, matSteel);
  sensorPod.position.set(L.signW * 0.24, L.cabinetTopY + 0.030 * S, 0);
  animGroup.add(sensorPod);
  sensorGeo.dispose();

  // 5. Asymmetric Side Electrical Junction Box & Conduit Pipe (-X Right Post)
  const jBoxY = L.plinthTopY + 0.88 * S;
  const jBoxX = -L.postHalfSpan - L.rPost - 0.072 * S;
  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.24 * S, 0.14 * S, 0.018 * S, 2, 2.5));
  const jBox = markNamedPart(makeMesh('sign_junction_box', jBoxGeo, matDark));
  jBox.position.set(jBoxX, jBoxY, 0);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const jLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.20 * S, 0.11 * S, 0.006 * S, 1, 2.8));
  const jLid = makeMesh('sign_junction_lid', jLidGeo, matSteel);
  jLid.position.set(jBoxX - 0.074 * S, jBoxY, 0);
  animGroup.add(jLid);
  jLidGeo.dispose();

  const statusLed = makeMesh('sign_status_led', new THREE.SphereGeometry(0.016 * S, 8, 6), matNeon, false);
  statusLed.position.set(jBoxX - 0.084 * S, jBoxY + 0.055 * S, 0.024 * S);
  animGroup.add(statusLed);

  const conduitPts = [
    [jBoxX + 0.02 * S, L.plinthTopY - 0.02 * S, -0.02 * S],
    [jBoxX + 0.01 * S, jBoxY - 0.10 * S, -0.02 * S],
    [jBoxX + 0.01 * S, jBoxY + 0.11 * S, -0.02 * S],
    [jBoxX + 0.03 * S, L.cabinetCenterY - 0.06 * S, -0.02 * S],
    [-L.signW * 0.5 + 0.03 * S, L.cabinetCenterY - 0.04 * S, -0.02 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, 20, 8);
  const conduitMesh = markNamedPart(makeMesh('sign_power_conduit', conduitGeo, matSteel));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 6. Optional Overhead Twin-Lamp Canopy Hood (Structure Knob 1)
  let topAnchorY = L.cabinetTopY + 0.045 * S;
  if (hasTopLampHood) {
    const hoodBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW * 0.84, 0.052 * S, 0.12 * S, 0.014 * S, 2, 2.4));
    const hoodBar = markNamedPart(makeMesh('sign_lamp_hood_bar', hoodBarGeo, matCabinet));
    hoodBar.position.set(0, L.hoodY, 0);
    animGroup.add(hoodBar);
    hoodBarGeo.dispose();

    const shadeGeo = makeLatheProfile([
      [0, 0.095 * S],
      [0.036 * S, 0.095 * S],
      [0.058 * S, 0.062 * S],
      [0.105 * S, 0.012 * S],
      [0.112 * S, 0],
      [0.088 * S, 0],
      [0.052 * S, 0.050 * S],
      [0, 0.056 * S]
    ], 14);
    const lensGeo = new THREE.SphereGeometry(0.068 * S, 12, 8);
    const bulbGeo = new THREE.SphereGeometry(L.rBulb, 10, 8);

    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const lx = sx * L.signW * 0.28;

      makeStrutBetween(
        `hood_riser_${sTag}`,
        [lx, L.cabinetTopY - 0.02 * S, 0],
        [lx, L.hoodY, 0],
        0.022 * S,
        matDark,
        { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
      );

      for (const sz of [1, -1]) {
        const fTag = sz > 0 ? 'f' : 'b';
        const armGeo = makeTaperedTube([
          [lx, L.hoodY, sz * 0.02 * S],
          [lx, L.hoodY + 0.08 * S, sz * 0.15 * S],
          [lx, L.hoodY + 0.04 * S, sz * 0.29 * S],
          [lx, L.hoodY - 0.02 * S, sz * 0.34 * S]
        ], 0.016 * S, 14, 8);
        const arm = makeMesh(`lamp_arm_${sTag}_${fTag}`, armGeo, matSteel);
        animGroup.add(arm);
        armGeo.dispose();

        const shade = markNamedPart(makeMesh(`lamp_shade_${sTag}_${fTag}`, shadeGeo, matDark));
        shade.position.set(lx, L.hoodY - 0.095 * S, sz * 0.34 * S);
        shade.rotation.x = sz * 0.22;
        animGroup.add(shade);

        const bulb = makeMesh(`lamp_bulb_${sTag}_${fTag}`, bulbGeo, matBulb, false);
        bulb.position.set(lx, L.hoodY - 0.072 * S, sz * 0.334 * S);
        animGroup.add(bulb);

        const lens = makeMesh(`lamp_lens_${sTag}_${fTag}`, lensGeo, matGlass, false);
        lens.scale.set(1.0, 0.45, 1.0);
        lens.position.set(lx, L.hoodY - 0.092 * S, sz * 0.338 * S);
        lens.rotation.x = sz * 0.22;
        animGroup.add(lens);
      }
    }
    shadeGeo.dispose(); lensGeo.dispose(); bulbGeo.dispose();
    topAnchorY = L.hoodY + 0.032 * S;
  }

  // 7. Optional Suspended Lower Sub-Banner (Structure Knob 2, bridged by twin rods)
  if (hasSubBanner) {
    const subGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subW, L.subH, L.subD, 0.024 * S, 2, L.smoothness));
    const subMesh = markNamedPart(makeMesh('sign_sub_banner', subGeo, matCabinet));
    subMesh.position.set(0, L.subCenterY, 0);
    animGroup.add(subMesh);
    subGeo.dispose();

    const subTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subW + 0.024 * S, 0.026 * S, L.subD + 0.022 * S, 0.008 * S, 1, 2.6));
    const subTrimTop = makeMesh('sub_banner_trim_top', subTrimGeo, matSteel);
    subTrimTop.position.set(0, L.subCenterY + L.subH * 0.5 - 0.004 * S, 0);
    animGroup.add(subTrimTop);
    const subTrimBot = makeMesh('sub_banner_trim_bot', subTrimGeo, matSteel);
    subTrimBot.position.set(0, L.subCenterY - L.subH * 0.5 + 0.004 * S, 0);
    animGroup.add(subTrimBot);
    subTrimGeo.dispose();

    for (const sx of [-1, 1]) {
      const hx = sx * L.subW * 0.36;
      makeStrutBetween(
        `sub_hanger_${sx > 0 ? 'l' : 'r'}`,
        [hx, L.cabinetBotY + 0.015 * S, 0],
        [hx, L.subCenterY + L.subH * 0.5 - 0.015 * S, 0],
        0.014 * S,
        matSteel,
        { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
      );
    }

    for (const sz of [1, -1]) {
      const fTag = sz > 0 ? 'front' : 'back';
      const faceName = sz > 0 ? '+z' : '-z';
      mountSurfaceDecal(`sub_banner_face_${fTag}`, subMesh, matSubFace, [L.subW - 0.06 * S, L.subH - 0.056 * S], {
        face: faceName,
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });
    }
  }

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, topAnchorY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.05 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('slot_1', animGroup, [L.postHalfSpan + L.rPost * 1.45, L.plinthTopY + 0.588 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthBase, plinthCap], {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_sign_structure',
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