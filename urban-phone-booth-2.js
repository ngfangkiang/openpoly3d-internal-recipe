// Asset: urban_phone_booth | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated street payphone booth with outward-swinging glazed door, interior handset unit, and backlit signage.

export const meta = {
  id: 'urban_phone_booth',
  name: 'Urban Phone Booth',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'illuminated_fixture', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'phone_booth', 'payphone', 'retro', 'prop', 'interactive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Interior payphone counter shelf for notebooks, flyers, or small pickups',
    top_stack: 'Top center of booth roof crown for pigeons, beacons, or small rooftop props',
    slot_1: 'Right exterior wall panel mount for street posters or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'metro_cobalt', 'cyber_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boothHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 2.05,
      max: 2.75,
      step: 0.05
    },
    hasRoofBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Classic Crimson Booth',
      values: { colorway: 'classic_crimson', accentColor: '', boothHeight: 2.35, hasRoofBeacon: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Metro Booth',
      values: { colorway: 'metro_cobalt', accentColor: '', boothHeight: 2.05, hasRoofBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Heritage Booth',
      values: { colorway: 'classic_crimson', accentColor: '', boothHeight: 2.70, hasRoofBeacon: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Cyber Booth',
      values: { colorway: 'cyber_graphite', accentColor: '#00E5FF', boothHeight: 2.40, hasRoofBeacon: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Cobalt Booth',
      values: { colorway: 'metro_cobalt', accentColor: '#FF9E2C', boothHeight: 2.25, hasRoofBeacon: false, openAmount: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_street_lamp',
    'metro_newspaper_box',
    'urban_fire_hydrant',
    'retro_parking_meter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'metro_cobalt', 'cyber_graphite'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boothHeight = clamp(options.boothHeight, 2.05, 2.75, 2.35);
  const hasRoofBeacon = options.hasRoofBeacon !== undefined ? Boolean(options.hasRoofBeacon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boothHeight, hasRoofBeacon, openAmount, nightMode, scale: scaleVal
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
    classic_crimson: {
      body: '#C93B4B',
      trim: '#363C45',
      hardware: '#D4A24C',
      plinth: '#454C56',
      interior: '#ECE5D8',
      glow: '#FFBF5E',
      signBg: '#FFF6E5',
      signText: '#8E1F2B'
    },
    metro_cobalt: {
      body: '#2F6FD6',
      trim: '#2D3748',
      hardware: '#B8C4D0',
      plinth: '#4A525E',
      interior: '#E6EEF7',
      glow: '#FFE08A',
      signBg: '#F4F9FF',
      signText: '#1A448A'
    },
    cyber_graphite: {
      body: '#3C434F',
      trim: '#222730',
      hardware: '#9BA8B8',
      plinth: '#2E333B',
      interior: '#2E3540',
      glow: '#00E5FF',
      signBg: '#16202C',
      signText: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = boothHeight * S;
  const plinthW = 1.08 * S;
  const plinthD = 1.08 * S;
  const plinthH = 0.09 * S;
  const bodyW = 0.96 * S;
  const bodyD = 0.96 * S;
  const postW = 0.084 * S;
  const roofH = 0.28 * S;
  const transomH = 0.21 * S;
  const eaveY = totalH - roofH;
  const transomBotY = eaveY - transomH;
  const kickH = 0.58 * S;
  const kickTopY = plinthH + kickH;
  const winBotY = kickTopY;
  const winTopY = transomBotY;
  const winH = winTopY - winBotY;
  const clearSpan = bodyW - postW * 2;
  const wallT = 0.044 * S;
  const doorW = clearSpan - 0.012 * S;
  const doorH = transomBotY - plinthH - 0.022 * S;
  const doorT = 0.042 * S;
  const doorHingeX = -clearSpan * 0.5 + 0.004 * S;
  const doorHingeZ = bodyD * 0.5 - postW * 0.36;
  const shelfY = plinthH + 0.96 * S;
  const phoneY = plinthH + 1.32 * S;
  const roofTopY = eaveY + roofH;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, totalH, plinthW, plinthD, plinthH, bodyW, bodyD, postW,
    roofH, transomH, eaveY, transomBotY, kickH, kickTopY,
    winBotY, winTopY, winH, clearSpan, wallT,
    doorW, doorH, doorT, doorHingeX, doorHingeZ,
    shelfY, phoneY, roofTopY, smoothVal, hasRoofBeacon
  });

  const matPlinth = makeMat('mat_booth_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.03, weathering: 'subtle'
  });
  const matBody = makeMat('mat_booth_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.24,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_booth_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.34, hdrMetalness: 0.68
  });
  const matHardware = makeMat('mat_booth_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_booth_rubber', 'secondary_trim', {
    color: '#282D35', roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matInterior = makeMat('mat_booth_interior', 'primary_surface', {
    color: pal.interior, roughness: 0.62, metalness: 0.04
  });
  const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
    color: '#A9DFF7', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false
  });
  const matLampGlow = makeMat('mat_booth_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_booth_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.signText;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.signText;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TELEPHONE', w * 0.5, h * 0.53, w - 42);
  }, {
    width: 384, height: 96, roughness: 0.24, metalness: 0.04, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matKeypadDecal = makeCanvasDecal('mat_booth_keypad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#0F2A33';
    ctx2d.fillRect(22, 18, w - 44, 54);
    ctx2d.strokeStyle = '#53D6E8';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 18, w - 44, 54);
    ctx2d.fillStyle = '#6CF2FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('INSERT COIN', w * 0.5, 46, w - 60);
    const labels = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
    for (let i = 0; i < 12; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const bx = 34 + col * 68;
      const by = 92 + row * 36;
      ctx2d.fillStyle = '#CFD8E3';
      ctx2d.fillRect(bx, by, 50, 26);
      ctx2d.fillStyle = '#1E242C';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText(labels[i], bx + 25, by + 14, 42);
    }
  }, {
    width: 256, height: 256, roughness: 0.30, metalness: 0.18, transparent: false,
    emissive: '#4CE6FF', emissiveIntensity: nightMode ? 0.90 : 0.12,
    dayEmissive: '#4CE6FF', dayEmissiveIntensity: 0.12,
    nightEmissive: '#4CE6FF', nightEmissiveIntensity: 0.90
  });

  const matDirectoryDecal = makeCanvasDecal('mat_booth_directory_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B3A4E';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CITY METRO MAP', w * 0.5, 24, w - 24);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(28, 86);
    ctx2d.lineTo(126, 134);
    ctx2d.lineTo(224, 110);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.beginPath();
    ctx2d.moveTo(46, 210);
    ctx2d.lineTo(126, 134);
    ctx2d.lineTo(192, 224);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(126, 134, 11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.38, metalness: 0.04, transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_booth_body) matByName.mat_booth_body.color.set(p.body);
    if (matByName.mat_booth_trim) matByName.mat_booth_trim.color.set(p.trim);
    if (matByName.mat_booth_hardware) matByName.mat_booth_hardware.color.set(p.hardware);
    if (matByName.mat_booth_plinth) matByName.mat_booth_plinth.color.set(p.plinth);
    if (matByName.mat_booth_interior) matByName.mat_booth_interior.color.set(p.interior);
    if (matByName.mat_booth_lamp_glow) {
      matByName.mat_booth_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_booth_lamp_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_booth_lamp_glow, gHex, 1.45);
    }
    if (matByName.mat_booth_sign_decal) {
      setDayEmissive(matByName.mat_booth_sign_decal, gHex, 0.10);
      setNightEmissive(matByName.mat_booth_sign_decal, gHex, 1.15);
    }
    if (matByName.mat_booth_keypad_decal) {
      setDayEmissive(matByName.mat_booth_keypad_decal, '#4CE6FF', 0.12);
      setNightEmissive(matByName.mat_booth_keypad_decal, '#4CE6FF', 0.90);
    }
  });

  // 1. Base Plinth, Floor Mat & Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, L.smoothVal));
  const plinthMesh = markNamedPart(makeMesh('booth_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const matFloorGeo = makeRoundedBox(L.bodyW - 0.10 * S, 0.018 * S, L.bodyD - 0.10 * S, 0.006 * S, 1, 2.6);
  const floorMatMesh = markNamedPart(makeMesh('booth_floor_mat', matFloorGeo, matRubber));
  floorMatMesh.position.set(0, L.plinthH + 0.005 * S, 0);
  animGroup.add(floorMatMesh);
  matFloorGeo.dispose();

  const anchorBoltGeo = new THREE.CylinderGeometry(0.014 * S, 0.018 * S, 0.024 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matHardware);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.038 * S), L.plinthH + 0.006 * S, sz * (L.plinthD * 0.5 - 0.038 * S));
      animGroup.add(bolt);
    }
  }
  anchorBoltGeo.dispose();

  // 2. Four Corner Structural Posts
  const postH = L.eaveY - L.plinthH + 0.024 * S;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.016 * S, 2, L.smoothVal));
  const postOffsetX = L.bodyW * 0.5 - L.postW * 0.5;
  const postOffsetZ = L.bodyD * 0.5 - L.postW * 0.5;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = markNamedPart(makeMesh(`corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matBody));
      post.position.set(sx * postOffsetX, L.plinthH + postH * 0.5 - 0.012 * S, sz * postOffsetZ);
      animGroup.add(post);
    }
  }
  postGeo.dispose();

  // 3. Back Wall (-Z): Solid Wainscot + Upper Recessed Panel + Exterior Utility Conduit
  const backWallH = L.transomBotY - L.plinthH + 0.016 * S;
  const backWallGeo = makeRecessedPanel(L.clearSpan + 0.012 * S, backWallH, L.wallT, 0.048 * S, 0.014 * S, 0.008 * S, { upAxis: '-z' });
  const backWall = markNamedPart(makeMesh('booth_back_wall', backWallGeo, matBody));
  backWall.position.set(0, L.plinthH + backWallH * 0.5 - 0.008 * S, -(L.bodyD * 0.5 - L.postW * 0.5));
  backWall.userData.aoOccluder = false;
  animGroup.add(backWall);
  backWallGeo.dispose();

  const innerBackGeo = makeRoundedBox(L.clearSpan - 0.016 * S, backWallH - 0.04 * S, 0.016 * S, 0.004 * S, 1, 2.8);
  const innerBack = makeMesh('booth_back_liner', innerBackGeo, matInterior);
  innerBack.position.set(0, L.plinthH + backWallH * 0.5 - 0.008 * S, -(L.bodyD * 0.5 - L.postW * 0.5) + L.wallT * 0.5 + 0.004 * S);
  innerBack.userData.aoOccluder = false;
  animGroup.add(innerBack);
  innerBackGeo.dispose();

  const junctionBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.068 * S, 0.012 * S, 1, 2.6));
  const junctionBox = markNamedPart(makeMesh('back_junction_box', junctionBoxGeo, matTrim));
  junctionBox.position.set(-0.18 * S, L.plinthH + 1.05 * S, -(L.bodyD * 0.5 - L.postW * 0.5) - L.wallT * 0.5 - 0.024 * S);
  animGroup.add(junctionBox);
  junctionBoxGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [-0.18 * S, L.plinthH - 0.01 * S, -(L.bodyD * 0.5 - L.postW * 0.5) - L.wallT * 0.5 - 0.022 * S],
    [-0.18 * S, L.plinthH + 1.02 * S, -(L.bodyD * 0.5 - L.postW * 0.5) - L.wallT * 0.5 - 0.022 * S],
    [-0.18 * S, L.transomBotY - 0.08 * S, -(L.bodyD * 0.5 - L.postW * 0.5) - L.wallT * 0.5 - 0.022 * S],
    [-0.18 * S, L.transomBotY - 0.04 * S, -(L.bodyD * 0.5 - L.postW * 0.5)]
  ], 0.014 * S, 12, 8);
  const conduitMesh = makeMesh('back_power_conduit', conduitGeo, matHardware);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const ventGrilleGeo = makeRecessedPanel(0.24 * S, 0.16 * S, 0.030 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const ventGrille = makeMesh('back_vent_grille', ventGrilleGeo, matTrim);
  ventGrille.position.set(0.16 * S, L.plinthH + 0.34 * S, -(L.bodyD * 0.5 - L.postW * 0.5) - L.wallT * 0.5 - 0.008 * S);
  animGroup.add(ventGrille);
  ventGrilleGeo.dispose();

  // 4. Left & Right Glazed Side Walls (+X, -X)
  const sideKickGeo = makeRecessedPanel(L.wallT, L.kickH + 0.016 * S, L.clearSpan + 0.012 * S, 0.046 * S, 0.012 * S, 0.008 * S, { upAxis: '+x' });
  const sideKickGeoNeg = makeRecessedPanel(L.wallT, L.kickH + 0.016 * S, L.clearSpan + 0.012 * S, 0.046 * S, 0.012 * S, 0.008 * S, { upAxis: '-x' });
  const sideSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.018 * S, 0.036 * S, L.clearSpan + 0.008 * S, 0.008 * S, 1, 2.6));
  const sideGlassGeo = new THREE.BoxGeometry(0.010 * S, L.winH - 0.02 * S, L.clearSpan - 0.02 * S);
  const sideMullionVGeo = makeRoundedBox(0.026 * S, L.winH + 0.01 * S, 0.024 * S, 0.005 * S, 1, 2.8);
  const sideMullionHGeo = makeRoundedBox(0.018 * S, 0.022 * S, L.clearSpan + 0.006 * S, 0.004 * S, 1, 2.8);

  const sideWallX = L.bodyW * 0.5 - L.postW * 0.5;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const kick = markNamedPart(makeMesh(`side_kick_${tag}`, sx > 0 ? sideKickGeo : sideKickGeoNeg, matBody));
    kick.position.set(sx * sideWallX, L.plinthH + L.kickH * 0.5 - 0.008 * S, 0);
    kick.userData.aoOccluder = false;
    animGroup.add(kick);

    const sill = makeMesh(`side_sill_${tag}`, sideSillGeo, matTrim);
    sill.position.set(sx * sideWallX, L.kickTopY, 0);
    animGroup.add(sill);

    const glass = makeMesh(`side_glass_${tag}`, sideGlassGeo, matGlass, false);
    glass.position.set(sx * sideWallX, L.winBotY + L.winH * 0.5, 0);
    glass.userData.aoOccluder = false;
    animGroup.add(glass);

    const mVert = makeMesh(`side_mullion_v_${tag}`, sideMullionVGeo, matBody);
    mVert.position.set(sx * sideWallX, L.winBotY + L.winH * 0.5, 0);
    animGroup.add(mVert);

    for (let r = 1; r <= 3; r++) {
      const mHoriz = makeMesh(`side_mullion_h_${tag}_${r}`, sideMullionHGeo, matBody);
      mHoriz.position.set(sx * sideWallX, L.winBotY + (L.winH * r) / 4, 0);
      animGroup.add(mHoriz);
    }
  }
  sideKickGeo.dispose(); sideKickGeoNeg.dispose(); sideSillGeo.dispose();
  sideGlassGeo.dispose(); sideMullionVGeo.dispose(); sideMullionHGeo.dispose();

  // 5. Transom Header Box + 4 Backlit "TELEPHONE" Signs
  const transomCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.036 * S, L.transomH, L.bodyD + 0.036 * S, 0.016 * S, 2, L.smoothVal));
  const transomCore = markNamedPart(makeMesh('booth_transom_header', transomCoreGeo, matBody));
  transomCore.position.set(0, L.transomBotY + L.transomH * 0.5, 0);
  animGroup.add(transomCore);
  transomCoreGeo.dispose();

  const signW = L.bodyW * 0.78;
  const signH = L.transomH * 0.68;
  for (const [sName, sFace] of [
    ['sign_front', '+z'],
    ['sign_back', '-z'],
    ['sign_left', '+x'],
    ['sign_right', '-x']
  ]) {
    mountSurfaceDecal(sName, transomCore, matSignDecal, [signW, signH], {
      face: sFace,
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }

  // 6. Stepped Cornice, Domed Crown Roof & Optional Roof Beacon + Directory Plaque
  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.14 * S, 0.068 * S, L.bodyD + 0.14 * S, 0.018 * S, 2, L.smoothVal));
  const corniceMesh = markNamedPart(makeMesh('booth_roof_cornice', corniceGeo, matTrim));
  corniceMesh.position.set(0, L.eaveY + 0.030 * S, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const roofCrownH = L.roofH - 0.064 * S;
  const roofCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.04 * S, roofCrownH, L.bodyD + 0.04 * S, 0.075 * S, 3, 2.15, 0.82));
  const roofCrown = markNamedPart(makeMesh('booth_roof_dome', roofCrownGeo, matBody));
  roofCrown.position.set(0, L.eaveY + 0.060 * S + roofCrownH * 0.5, 0);
  animGroup.add(roofCrown);
  roofCrownGeo.dispose();

  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.56, 0.040 * S, L.bodyD * 0.56, 0.014 * S, 2, 2.4));
  const roofCap = makeMesh('booth_roof_cap', roofCapGeo, matTrim);
  roofCap.position.set(0, L.roofTopY - 0.014 * S, 0);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  let beaconTopY = L.roofTopY + 0.006 * S;
  if (L.hasRoofBeacon) {
    const rBeacon = 0.072 * S;
    const beaconBaseGeo = makeLatheProfile([
      [0, 0],
      [rBeacon * 1.45, 0],
      [rBeacon * 1.32, 0.032 * S],
      [rBeacon * 1.05, 0.052 * S],
      [0, 0.052 * S]
    ], 16);
    const beaconBase = markNamedPart(makeMesh('roof_beacon_collar', beaconBaseGeo, matHardware));
    beaconBase.position.set(0, L.roofTopY - 0.004 * S, 0);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLensGeo = makeLatheProfile([
      [0, 0],
      [rBeacon * 0.94, 0],
      [rBeacon * 0.96, 0.068 * S],
      [rBeacon * 0.68, 0.118 * S],
      [0, 0.132 * S]
    ], 16);
    const beaconLens = markNamedPart(makeMesh('roof_beacon_lens', beaconLensGeo, matLampGlow, false));
    beaconLens.position.set(0, L.roofTopY + 0.044 * S, 0);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();
    beaconTopY = L.roofTopY + 0.176 * S;

    // Asymmetric exterior city metro map case mounted on right (+X) side wall
    const mapFrameGeo = makeRecessedPanel(0.044 * S, 0.42 * S, 0.36 * S, 0.028 * S, 0.014 * S, 0.006 * S, { upAxis: '+x' });
    const mapFrame = markNamedPart(makeMesh('exterior_map_case', mapFrameGeo, matTrim));
    mapFrame.position.set(sideWallX + L.wallT * 0.5 + 0.016 * S, L.plinthH + 1.24 * S, 0);
    animGroup.add(mapFrame);
    mapFrameGeo.dispose();

    mountSurfaceDecal('exterior_map_decal', mapFrame, matDirectoryDecal, [0.30 * S, 0.36 * S], {
      face: '+x',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 7. Interior Ceiling Dome Light
  const rLamp = 0.125 * S;
  const lampTrimGeo = makeLatheProfile([
    [0, 0],
    [rLamp * 1.16, 0],
    [rLamp * 1.12, -0.028 * S],
    [0, -0.028 * S]
  ], 16);
  const lampTrim = makeMesh('ceiling_lamp_bezel', lampTrimGeo, matHardware);
  lampTrim.position.set(0, L.transomBotY + 0.012 * S, 0);
  animGroup.add(lampTrim);
  lampTrimGeo.dispose();

  const lampLensGeo = makeLatheProfile([
    [0, 0],
    [rLamp * 0.92, 0],
    [rLamp * 0.78, -0.042 * S],
    [0, -0.058 * S]
  ], 16);
  const lampLens = markNamedPart(makeMesh('ceiling_lamp_lens', lampLensGeo, matLampGlow, false));
  lampLens.position.set(0, L.transomBotY - 0.012 * S, 0);
  animGroup.add(lampLens);
  lampLensGeo.dispose();

  // 8. Interior Payphone Unit, Shelf, Handset & Coiled Cord
  const backInnerZ = -(L.bodyD * 0.5 - L.postW * 0.5) + L.wallT * 0.5 + 0.012 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clearSpan * 0.82, 0.036 * S, 0.24 * S, 0.010 * S, 1, 2.5));
  const shelfMesh = markNamedPart(makeMesh('interior_phone_shelf', shelfGeo, matTrim));
  shelfMesh.position.set(0, L.shelfY, backInnerZ + 0.11 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  for (const sx of [-1, 1]) {
    const bracket = makeStrutBetween(
      `shelf_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.24 * S, L.shelfY - 0.12 * S, backInnerZ - 0.008 * S],
      [sx * 0.24 * S, L.shelfY - 0.012 * S, backInnerZ + 0.18 * S],
      0.012 * S, matHardware, { embed: 0.012 * S, parent: animGroup }
    );
    bracket.castShadow = false;
  }

  const phoneBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.42 * S, 0.14 * S, 0.020 * S, 2, L.smoothVal));
  const phoneBody = markNamedPart(makeMesh('payphone_chassis', phoneBodyGeo, matHardware));
  phoneBody.position.set(0.03 * S, L.phoneY, backInnerZ + 0.064 * S);
  animGroup.add(phoneBody);
  phoneBodyGeo.dispose();

  mountSurfaceDecal('payphone_keypad_decal', phoneBody, matKeypadDecal, [0.21 * S, 0.24 * S], {
    face: '+z',
    offsetUV: [0, 0.035 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const coinSlotGeo = makeRecessedPanel(0.12 * S, 0.072 * S, 0.026 * S, 0.016 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
  const coinSlot = makeMesh('payphone_coin_return', coinSlotGeo, matTrim);
  coinSlot.position.set(0.03 * S, L.phoneY - 0.14 * S, backInnerZ + 0.128 * S);
  animGroup.add(coinSlot);
  coinSlotGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.068 * S, 0.056 * S, 0.008 * S, 1, 2.6));
  const cradleMesh = makeMesh('payphone_cradle', cradleGeo, matTrim);
  cradleMesh.position.set(-0.125 * S, L.phoneY + 0.06 * S, backInnerZ + 0.068 * S);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const handsetHandleGeo = makeTaperedTube([
    [-0.145 * S, L.phoneY + 0.12 * S, backInnerZ + 0.088 * S],
    [-0.162 * S, L.phoneY + 0.02 * S, backInnerZ + 0.104 * S],
    [-0.145 * S, L.phoneY - 0.09 * S, backInnerZ + 0.088 * S]
  ], 0.018 * S, 12, 10);
  const handsetHandle = markNamedPart(makeMesh('payphone_handset', handsetHandleGeo, matRubber));
  animGroup.add(handsetHandle);
  handsetHandleGeo.dispose();

  const rCup = 0.032 * S;
  const cupGeo = makeLatheProfile([
    [0, 0],
    [rCup, 0],
    [rCup * 0.86, 0.026 * S],
    [rCup * 0.56, 0.036 * S],
    [0, 0.036 * S]
  ], 12);
  for (const [cName, cy] of [['handset_earpiece', L.phoneY + 0.12 * S], ['handset_mouthpiece', L.phoneY - 0.09 * S]]) {
    const cup = makeMesh(cName, cupGeo, matRubber);
    cup.rotation.z = -Math.PI * 0.5;
    cup.position.set(-0.145 * S, cy, backInnerZ + 0.088 * S);
    animGroup.add(cup);
  }
  cupGeo.dispose();

  const cordGeo = makeTaperedTube([
    [-0.145 * S, L.phoneY - 0.105 * S, backInnerZ + 0.088 * S],
    [-0.155 * S, L.phoneY - 0.22 * S, backInnerZ + 0.108 * S],
    [-0.085 * S, L.phoneY - 0.27 * S, backInnerZ + 0.095 * S],
    [-0.020 * S, L.phoneY - 0.20 * S, backInnerZ + 0.068 * S]
  ], 0.009 * S, 16, 8);
  const cordMesh = makeMesh('payphone_armored_cord', cordGeo, matHardware);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const directoryGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.044 * S, 0.17 * S, 0.008 * S, 1, 2.6));
  const directoryBook = makeMesh('phone_directory_book', directoryGeo, matBody);
  directoryBook.position.set(-0.14 * S, L.shelfY + 0.038 * S, backInnerZ + 0.105 * S);
  directoryBook.rotation.y = 0.18;
  animGroup.add(directoryBook);
  directoryGeo.dispose();

  // 9. Hinged Front Glass Door (Zeroed Rest Pose + Outward -Y Swing)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.plinthH + 0.012 * S, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const stileW = 0.054 * S;
  const doorCenterX = L.doorW * 0.5;
  const doorGlassBotY = L.kickH - 0.012 * S;
  const doorGlassTopY = L.doorH - 0.056 * S;
  const doorGlassH = doorGlassTopY - doorGlassBotY;
  const doorGlassW = L.doorW - stileW * 2;

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorT, 0.008 * S, 1, L.smoothVal));
  for (const [stName, stX] of [['door_stile_hinge', stileW * 0.5], ['door_stile_latch', L.doorW - stileW * 0.5]]) {
    const stile = makeMesh(stName, stileGeo, matBody);
    stile.position.set(stX, L.doorH * 0.5, 0);
    doorOffset.add(stile);
  }
  stileGeo.dispose();

  const doorTopRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorGlassW + 0.008 * S, 0.056 * S, L.doorT - 0.004 * S, 0.006 * S, 1, 2.6));
  const doorTopRail = makeMesh('door_top_rail', doorTopRailGeo, matBody);
  doorTopRail.position.set(doorCenterX, L.doorH - 0.028 * S, 0);
  doorOffset.add(doorTopRail);
  doorTopRailGeo.dispose();

  const doorKickGeo = makeRecessedPanel(doorGlassW + 0.008 * S, doorGlassBotY, L.doorT - 0.004 * S, 0.036 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' });
  const doorKick = markNamedPart(makeMesh('door_kick_panel', doorKickGeo, matBody));
  doorKick.position.set(doorCenterX, doorGlassBotY * 0.5, 0);
  doorOffset.add(doorKick);
  doorKickGeo.dispose();

  const doorGlassGeo = new THREE.BoxGeometry(doorGlassW - 0.006 * S, doorGlassH - 0.006 * S, 0.010 * S);
  const doorGlass = makeMesh('door_glass_pane', doorGlassGeo, matGlass, false);
  doorGlass.position.set(doorCenterX, doorGlassBotY + doorGlassH * 0.5, 0);
  doorGlass.userData.aoOccluder = false;
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const doorMullionVGeo = makeRoundedBox(0.022 * S, doorGlassH + 0.008 * S, 0.024 * S, 0.004 * S, 1, 2.8);
  const doorMullionV = makeMesh('door_mullion_v', doorMullionVGeo, matBody);
  doorMullionV.position.set(doorCenterX, doorGlassBotY + doorGlassH * 0.5, 0);
  doorOffset.add(doorMullionV);
  doorMullionVGeo.dispose();

  const doorMullionHGeo = makeRoundedBox(doorGlassW + 0.008 * S, 0.020 * S, 0.016 * S, 0.004 * S, 1, 2.8);
  for (let r = 1; r <= 3; r++) {
    const dmH = makeMesh(`door_mullion_h_${r}`, doorMullionHGeo, matBody);
    dmH.position.set(doorCenterX, doorGlassBotY + (doorGlassH * r) / 4, 0);
    doorOffset.add(dmH);
  }
  doorMullionHGeo.dispose();

  const rHandle = 0.012 * S;
  const pullHandleGeo = makeTaperedTube([
    [L.doorW - stileW * 0.5, L.doorH * 0.55, L.doorT * 0.5 - 0.006 * S],
    [L.doorW - stileW * 0.5, L.doorH * 0.55, L.doorT * 0.5 + 0.048 * S],
    [L.doorW - stileW * 0.5, L.doorH * 0.42, L.doorT * 0.5 + 0.048 * S],
    [L.doorW - stileW * 0.5, L.doorH * 0.42, L.doorT * 0.5 - 0.006 * S]
  ], rHandle, 14, 8);
  const pullHandle = markNamedPart(makeMesh('door_pull_handle', pullHandleGeo, matHardware));
  doorOffset.add(pullHandle);
  pullHandleGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.056 * S, 8);
  for (let h = 1; h <= 3; h++) {
    const knuckle = makeMesh(`door_hinge_knuckle_${h}`, hingeKnuckleGeo, matHardware);
    knuckle.position.set(0.004 * S, L.doorH * (0.16 + 0.34 * (h - 1)), L.doorT * 0.5 + 0.004 * S);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0.10 * S, L.shelfY + 0.020 * S, backInnerZ + 0.11 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, beaconTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.008 * S, L.plinthH + 1.24 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, backWall, transomCore, roofCrown], {
    name: 'col_booth_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([doorKick, pullHandle], {
    name: 'col_booth_door',
    type: 'box',
    parentNode: doorOffset,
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