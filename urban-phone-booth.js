// Asset: urban_phone_booth | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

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
  affordances: ['placeable_floor', 'openable_door', 'interactive_terminal', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'phone_booth', 'retro_tech', 'street', 'prop', 'payphone'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside booth on the payphone writing shelf for small items or status VFX',
    top_stack: 'Top center of the booth roof cap for rooftop props or signage',
    slot_1: 'Exterior left wall mount for street notices, lamps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'london_crimson',
      options: ['london_crimson', 'metro_cobalt', 'civic_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boothHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.45,
      min: 2.10,
      max: 2.85,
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
      values: { colorway: 'london_crimson', accentColor: '', boothHeight: 2.45, hasRoofBeacon: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Metro Kiosk',
      values: { colorway: 'metro_cobalt', accentColor: '', boothHeight: 2.10, hasRoofBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Civic Booth',
      values: { colorway: 'civic_emerald', accentColor: '', boothHeight: 2.85, hasRoofBeacon: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Illuminated Callbox',
      values: { colorway: 'london_crimson', accentColor: '#FF9E2C', boothHeight: 2.50, hasRoofBeacon: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Modern Cobalt Box',
      values: { colorway: 'metro_cobalt', accentColor: '#00E5FF', boothHeight: 2.30, hasRoofBeacon: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_mailbox_pillar',
    'retro_parking_meter',
    'vintage_street_lamp',
    'urban_newsstand_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['london_crimson', 'metro_cobalt', 'civic_emerald'], 'london_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boothHeight = clamp(options.boothHeight, 2.10, 2.85, 2.45);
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
    london_crimson: { body: '#C93B4B', trim: '#D4A24C', plinth: '#363C45', interior: '#ECE3D2', dark: '#2B3038', book: '#E8B838', glow: '#FF9E2C' },
    metro_cobalt:   { body: '#2F6FD6', trim: '#B8C4D0', plinth: '#323842', interior: '#DFE7F0', dark: '#262C34', book: '#F0C040', glow: '#00E5FF' },
    civic_emerald:  { body: '#2E7D52', trim: '#D4A24C', plinth: '#373D3B', interior: '#ECE7D9', dark: '#29302D', book: '#E6A832', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.london_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boothW = 0.96 * S;
  const boothD = 0.96 * S;
  const plinthH = 0.105 * S;
  const plinthW = boothW + 0.08 * S;
  const plinthD = boothD + 0.08 * S;
  const corniceH = 0.075 * S;
  const roofCapH = (hasRoofBeacon ? 0.21 : 0.14) * S;
  const totalH = boothHeight * S;
  const bodyH = Math.max(1.55 * S, totalH - plinthH - corniceH - roofCapH);
  const postW = 0.112 * S;
  const halfSpan = boothW * 0.5 - postW * 0.5;
  const kickH = 0.34 * S;
  const headerH = 0.21 * S;
  const windowBotY = plinthH + kickH;
  const windowTopY = plinthH + bodyH - headerH;
  const windowH = windowTopY - windowBotY;
  const openingW = boothW - postW * 2;
  const doorGap = 0.012 * S;
  const doorW = openingW - doorGap * 2;
  const doorH = bodyH - headerH - 0.022 * S;
  const doorThick = 0.044 * S;
  const doorHingeX = -openingW * 0.5 + doorGap;
  const doorHingeZ = boothD * 0.5 - 0.030 * S;
  const shelfY = plinthH + 0.96 * S;
  const phoneY = plinthH + 1.36 * S;
  const roofBaseY = plinthH + bodyH;
  const topStackY = roofBaseY + corniceH + roofCapH + (hasRoofBeacon ? 0.175 * S : 0.03 * S);
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, boothW, boothD, plinthH, plinthW, plinthD, corniceH, roofCapH, totalH, bodyH,
    postW, halfSpan, kickH, headerH, windowBotY, windowTopY, windowH, openingW,
    doorGap, doorW, doorH, doorThick, doorHingeX, doorHingeZ, shelfY, phoneY,
    roofBaseY, topStackY, smoothK
  });

  const matBody = makeMat('mat_booth_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matPlinth = makeMat('mat_booth_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
  });
  const matInterior = makeMat('mat_booth_interior', 'secondary_trim', {
    color: pal.interior, roughness: 0.72, metalness: 0.02
  });
  const matHardware = makeMat('mat_booth_hardware', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_booth_dark_metal', 'metal_hardware', {
    color: pal.dark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
  });
  const matBook = makeMat('mat_booth_directory', 'cloth_accent', {
    color: pal.book, roughness: 0.76, metalness: 0.02
  });
  const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
    color: '#9CD9F6', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_booth_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_booth_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TELEPHONE', w * 0.5, h * 0.53, w - 48);
  }, {
    width: 512, height: 128, roughness: 0.24, metalness: 0.04, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matKeypadDecal = makeCanvasDecal('mat_payphone_face_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#EAE2D3';
    ctx2d.fillRect(20, 18, w - 40, 74);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOCAL CALLS', w * 0.5, 44, w - 60);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('INSERT COIN', w * 0.5, 74, w - 60);

    const labels = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
    const btnW = 54;
    const btnH = 44;
    const startX = (w - btnW * 3 - 24) * 0.5;
    const startY = 114;
    for (let i = 0; i < 12; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const bx = startX + col * (btnW + 12);
      const by = startY + row * (btnH + 10);
      ctx2d.fillStyle = '#CFD8E2';
      ctx2d.fillRect(bx, by, btnW, btnH);
      ctx2d.strokeStyle = '#14181F';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(bx, by, btnW, btnH);
      ctx2d.fillStyle = '#181E26';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText(labels[i], bx + btnW * 0.5, by + btnH * 0.54, btnW - 8);
    }
  }, { width: 256, height: 360, roughness: 0.30, metalness: 0.12, transparent: false });

  const matNoticeDecal = makeCanvasDecal('mat_booth_notice_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(14, 14, w - 28, 46);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CITY METRO', w * 0.5, 38, w - 40);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('EMERGENCY 999', w * 0.5, 92, w - 36);
    ctx2d.fillStyle = '#525964';
    ctx2d.fillRect(28, 120, w - 56, 10);
    ctx2d.fillRect(28, 144, w - 84, 10);
    ctx2d.fillRect(28, 168, w - 68, 10);
  }, { width: 256, height: 220, roughness: 0.62, metalness: 0.02, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.london_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_booth_body) matByName.mat_booth_body.color.set(p.body);
    if (matByName.mat_booth_plinth) matByName.mat_booth_plinth.color.set(p.plinth);
    if (matByName.mat_booth_interior) matByName.mat_booth_interior.color.set(p.interior);
    if (matByName.mat_booth_hardware) matByName.mat_booth_hardware.color.set(p.trim);
    if (matByName.mat_booth_dark_metal) matByName.mat_booth_dark_metal.color.set(p.dark);
    if (matByName.mat_booth_directory) matByName.mat_booth_directory.color.set(p.book);
    if (matByName.mat_booth_glow) {
      matByName.mat_booth_glow.color.set(gHex);
      setDayEmissive(matByName.mat_booth_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_booth_glow, gHex, 1.35);
    }
    if (matByName.mat_booth_sign_decal) {
      setDayEmissive(matByName.mat_booth_sign_decal, gHex, 0.06);
      setNightEmissive(matByName.mat_booth_sign_decal, gHex, 1.10);
    }
  });

  // 1. Plinth & Interior Floor Deck
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, L.smoothK));
  const plinthMesh = markNamedPart(makeMesh('booth_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const floorSlabGeo = makeRoundedBox(L.boothW - 0.14 * S, 0.022 * S, L.boothD - 0.14 * S, 0.006 * S, 1, 2.5);
  const floorSlab = makeMesh('booth_interior_floor', floorSlabGeo, matDarkMetal);
  floorSlab.position.set(0, L.plinthH + 0.008 * S, 0);
  animGroup.add(floorSlab);
  floorSlabGeo.dispose();

  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.openingW - 0.008 * S, 0.028 * S, 0.088 * S, 0.007 * S, 1, 2.6));
  const frontSill = makeMesh('booth_front_sill', sillGeo, matHardware);
  frontSill.position.set(0, L.plinthH + 0.012 * S, L.boothD * 0.5 - 0.024 * S);
  animGroup.add(frontSill);
  sillGeo.dispose();

  // 2. Four Structural Corner Pillars + Fluted Cap Collars
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.bodyH + 0.016 * S, L.postW, 0.016 * S, 2, L.smoothK));
  const postBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.048 * S, L.postW + 0.024 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * L.halfSpan;
      const pz = sz * L.halfSpan;
      const post = markNamedPart(makeMesh(`booth_post_${tag}`, postGeo, matBody));
      post.position.set(px, L.plinthH + L.bodyH * 0.5, pz);
      post.userData.aoOccluder = false;
      animGroup.add(post);

      const collar = makeMesh(`booth_post_base_${tag}`, postBaseGeo, matPlinth);
      collar.position.set(px, L.plinthH + 0.024 * S, pz);
      animGroup.add(collar);

      const rivet = makeMesh(`booth_post_rivet_${tag}`, rivetGeo, matHardware);
      rivet.position.set(px + sx * (L.postW * 0.5 + 0.003 * S), L.roofBaseY - 0.055 * S, pz + sz * (L.postW * 0.5 + 0.003 * S));
      animGroup.add(rivet);
    }
  }
  postGeo.dispose();
  postBaseGeo.dispose();
  rivetGeo.dispose();

  // 3. Back Wall (-Z) with Exterior Cast Paneling, Ventilation Louvers & Interior Liner
  const backThick = 0.064 * S;
  const backWallGeo = makeRoundedBox(L.openingW + 0.024 * S, L.bodyH - 0.012 * S, backThick, 0.010 * S, 1, 2.6);
  const backWall = markNamedPart(makeMesh('booth_back_wall', backWallGeo, matBody));
  backWall.position.set(0, L.plinthH + L.bodyH * 0.5, -L.boothD * 0.5 + backThick * 0.5 + 0.012 * S);
  backWall.userData.aoOccluder = false;
  animGroup.add(backWall);
  backWallGeo.dispose();

  const backLinerGeo = makeRoundedBox(L.openingW - 0.036 * S, L.bodyH - L.headerH - 0.06 * S, 0.018 * S, 0.005 * S, 1, 2.6);
  const backLiner = makeMesh('booth_back_liner', backLinerGeo, matInterior);
  backLiner.position.set(0, L.plinthH + (L.bodyH - L.headerH) * 0.5, -L.boothD * 0.5 + backThick + 0.016 * S);
  animGroup.add(backLiner);
  backLinerGeo.dispose();

  const backTrimGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.openingW - 0.08 * S, L.bodyH - L.headerH - 0.24 * S, 0.032 * S, 0.044 * S, 0.016 * S, 0.007 * S, { upAxis: '-z' }));
  const backExtFrame = makeMesh('booth_back_ext_panel', backTrimGeo, matBody);
  backExtFrame.position.set(0, L.plinthH + (L.bodyH - L.headerH) * 0.5, -L.boothD * 0.5 + 0.006 * S);
  animGroup.add(backExtFrame);
  backTrimGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.openingW - 0.22 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`booth_back_louver_${i + 1}`, louverGeo, matDarkMetal);
    louver.position.set(0, L.plinthH + 0.20 * S + i * 0.056 * S, -L.boothD * 0.5 - 0.002 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 4. Side Glazed Walls (+X and -X) with Stepped Kick Panels, Mullions & Clear Glass
  const sideWallThick = 0.056 * S;
  const sideKickGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideWallThick, L.kickH, L.openingW + 0.020 * S, 0.010 * S, 1, 2.6));
  const sideGlassGeo = makeRoundedBox(0.010 * S, L.windowH + 0.016 * S, L.openingW + 0.012 * S, 0.002 * S, 1, 2.0);
  const sideMullionVGeo = makeRoundedBox(0.026 * S, L.windowH + 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.6);
  const sideMullionHGeo = makeRoundedBox(0.034 * S, 0.022 * S, L.openingW + 0.014 * S, 0.005 * S, 1, 2.6);

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const wallX = sx * (L.boothW * 0.5 - sideWallThick * 0.5 - 0.014 * S);

    const kick = markNamedPart(makeMesh(`booth_side_kick_${sTag}`, sideKickGeo, matBody));
    kick.position.set(wallX, L.plinthH + L.kickH * 0.5, 0);
    kick.userData.aoOccluder = false;
    animGroup.add(kick);

    const glass = makeMesh(`booth_side_glass_${sTag}`, sideGlassGeo, matGlass, false);
    glass.position.set(wallX, L.windowBotY + L.windowH * 0.5, 0);
    animGroup.add(glass);

    for (const [mIdx, mz] of [[1, -L.openingW * 0.18], [2, L.openingW * 0.18]]) {
      const mV = makeMesh(`booth_side_mullion_v_${sTag}_${mIdx}`, sideMullionVGeo, matBody);
      mV.position.set(wallX + sx * 0.006 * S, L.windowBotY + L.windowH * 0.5, mz);
      animGroup.add(mV);
    }
    for (const [hIdx, frac] of [[1, 0.25], [2, 0.50], [3, 0.75]]) {
      const mH = makeMesh(`booth_side_mullion_h_${sTag}_${hIdx}`, sideMullionHGeo, matBody);
      mH.position.set(wallX + sx * 0.010 * S, L.windowBotY + L.windowH * frac, 0);
      animGroup.add(mH);
    }
  }
  sideKickGeo.dispose();
  sideGlassGeo.dispose();
  sideMullionVGeo.dispose();
  sideMullionHGeo.dispose();

  // Asymmetric Exterior Side Notice Plaque on Right Wall (-X)
  const noticeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.24 * S, 0.28 * S, 0.006 * S, 1, 2.8));
  const noticeFrame = markNamedPart(makeMesh('booth_side_notice_frame', noticeFrameGeo, matDarkMetal));
  noticeFrame.position.set(-L.boothW * 0.5 - 0.004 * S, L.plinthH + L.kickH * 0.52, 0.06 * S);
  animGroup.add(noticeFrame);
  noticeFrameGeo.dispose();

  mountSurfaceDecal('booth_side_notice_decal', noticeFrame, matNoticeDecal, [0.22 * S, 0.19 * S], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Four-Sided Illuminated "TELEPHONE" Transom Headers
  const transThick = 0.072 * S;
  const transFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.openingW + 0.022 * S, L.headerH, transThick, 0.010 * S, 1, 2.6));
  const transLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(transThick, L.headerH, L.openingW + 0.022 * S, 0.010 * S, 1, 2.6));
  const transY = L.roofBaseY - L.headerH * 0.5;
  const signW = L.openingW - 0.10 * S;
  const signH = L.headerH * 0.58;

  for (const [tag, sz, face] of [['front', 1, '+z'], ['back', -1, '-z']]) {
    const tMesh = markNamedPart(makeMesh(`booth_transom_${tag}`, transFBGeo, matBody));
    tMesh.position.set(0, transY, sz * (L.boothD * 0.5 - transThick * 0.5 - 0.008 * S));
    animGroup.add(tMesh);
    mountSurfaceDecal(`booth_sign_${tag}`, tMesh, matSignDecal, [signW, signH], {
      face,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  for (const [tag, sx, face] of [['left', 1, '+x'], ['right', -1, '-x']]) {
    const tMesh = markNamedPart(makeMesh(`booth_transom_${tag}`, transLRGeo, matBody));
    tMesh.position.set(sx * (L.boothW * 0.5 - transThick * 0.5 - 0.008 * S), transY, 0);
    animGroup.add(tMesh);
    mountSurfaceDecal(`booth_sign_${tag}`, tMesh, matSignDecal, [signW, signH], {
      face,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  transFBGeo.dispose();
  transLRGeo.dispose();

  // 6. Articulated Front Door (door_l_pivot, hinges on viewer-left -X, swings outward -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.plinthH + 0.018 * S, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const stileW = 0.068 * S;
  const doorKickH = L.kickH - 0.022 * S;
  const doorTopRailH = 0.068 * S;
  const doorGlassW = L.doorW - stileW * 2;
  const doorGlassH = L.doorH - doorKickH - doorTopRailH;

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.008 * S, 1, 2.6));
  const doorStileL = markNamedPart(makeMesh('door_stile_hinge', stileGeo, matBody));
  doorStileL.position.set(stileW * 0.5, L.doorH * 0.5, 0);
  doorOffset.add(doorStileL);

  const doorStileR = makeMesh('door_stile_latch', stileGeo, matBody);
  doorStileR.position.set(L.doorW - stileW * 0.5, L.doorH * 0.5, 0);
  doorOffset.add(doorStileR);
  stileGeo.dispose();

  const doorKickGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorGlassW + 0.012 * S, doorKickH, L.doorThick - 0.010 * S, 0.007 * S, 1, 2.6));
  const doorKick = markNamedPart(makeMesh('door_kick_panel', doorKickGeo, matBody));
  doorKick.position.set(L.doorW * 0.5, doorKickH * 0.5, 0);
  doorOffset.add(doorKick);
  doorKickGeo.dispose();

  const doorTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorGlassW + 0.012 * S, doorTopRailH, L.doorThick - 0.010 * S, 0.007 * S, 1, 2.6));
  const doorTopRail = makeMesh('door_top_rail', doorTopGeo, matBody);
  doorTopRail.position.set(L.doorW * 0.5, L.doorH - doorTopRailH * 0.5, 0);
  doorOffset.add(doorTopRail);
  doorTopGeo.dispose();

  const doorGlassGeo = makeRoundedBox(doorGlassW + 0.010 * S, doorGlassH + 0.012 * S, 0.010 * S, 0.002 * S, 1, 2.0);
  const doorGlass = makeMesh('door_glass_pane', doorGlassGeo, matGlass, false);
  doorGlass.position.set(L.doorW * 0.5, doorKickH + doorGlassH * 0.5, 0);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const doorMullVGeo = makeRoundedBox(0.020 * S, doorGlassH + 0.010 * S, 0.024 * S, 0.004 * S, 1, 2.6);
  for (const [mIdx, mx] of [[1, L.doorW * 0.36], [2, L.doorW * 0.64]]) {
    const dmV = makeMesh(`door_mullion_v_${mIdx}`, doorMullVGeo, matBody);
    dmV.position.set(mx, doorKickH + doorGlassH * 0.5, 0.004 * S);
    doorOffset.add(dmV);
  }
  doorMullVGeo.dispose();

  const doorMullHGeo = makeRoundedBox(doorGlassW + 0.010 * S, 0.020 * S, 0.032 * S, 0.004 * S, 1, 2.6);
  for (const [hIdx, frac] of [[1, 0.25], [2, 0.50], [3, 0.75]]) {
    const dmH = makeMesh(`door_mullion_h_${hIdx}`, doorMullHGeo, matBody);
    dmH.position.set(L.doorW * 0.5, doorKickH + doorGlassH * frac, 0.008 * S);
    doorOffset.add(dmH);
  }
  doorMullHGeo.dispose();

  // Exterior Brass Pull Handle + Interior Push Bar + Twin Hinge Knuckles
  const handleBarGeo = makeTaperedTube(
    [[0, -0.10 * S, 0], [0, -0.095 * S, 0.048 * S], [0, 0.095 * S, 0.048 * S], [0, 0.10 * S, 0]],
    0.013 * S, 16, 10, { capEnds: true }
  );
  const doorHandle = markNamedPart(makeMesh('door_pull_handle', handleBarGeo, matHardware));
  doorHandle.position.set(L.doorW - stileW * 0.5, L.doorH * 0.48, L.doorThick * 0.5 - 0.004 * S);
  doorOffset.add(doorHandle);
  handleBarGeo.dispose();

  const pushBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - stileW * 1.4, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const doorPushBar = makeMesh('door_push_bar', pushBarGeo, matHardware);
  doorPushBar.position.set(L.doorW * 0.5, L.doorH * 0.46, -L.doorThick * 0.5 - 0.016 * S);
  doorOffset.add(doorPushBar);
  pushBarGeo.dispose();

  const rHinge = 0.014 * S;
  const hingePinGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.088 * S, 8);
  for (const [idx, hy] of [[1, L.doorH * 0.22], [2, L.doorH * 0.78]]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${idx}`, hingePinGeo, matHardware);
    knuckle.position.set(-0.002 * S, hy, 0.014 * S);
    doorOffset.add(knuckle);
  }
  hingePinGeo.dispose();

  // 7. Interior Payphone Console, Shelf, Yellow Directory & Articulated Handset
  const backInnerZ = -L.boothD * 0.5 + backThick + 0.025 * S;
  const shelfW = L.openingW - 0.06 * S;
  const shelfD = 0.24 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.032 * S, shelfD, 0.008 * S, 1, 2.6));
  const shelfMesh = markNamedPart(makeMesh('booth_interior_shelf', shelfGeo, matDarkMetal));
  shelfMesh.position.set(0, L.shelfY, backInnerZ + shelfD * 0.5 - 0.010 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `shelf_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * (shelfW * 0.36), L.shelfY - 0.14 * S, backInnerZ - 0.008 * S],
      [sx * (shelfW * 0.36), L.shelfY - 0.008 * S, backInnerZ + shelfD * 0.76],
      0.012 * S, matDarkMetal, { parent: animGroup }
    );
  }

  // Asymmetric Yellow Telephone Directory resting on shelf (+X side)
  const bookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.046 * S, 0.16 * S, 0.007 * S, 1, 2.4));
  const bookMesh = markNamedPart(makeMesh('booth_phone_directory', bookGeo, matBook));
  bookMesh.position.set(shelfW * 0.24, L.shelfY + 0.036 * S, backInnerZ + shelfD * 0.52);
  bookMesh.rotation.y = -0.18;
  animGroup.add(bookMesh);
  bookGeo.dispose();

  // Payphone Chassis & Faceplate
  const phoneW = 0.28 * S;
  const phoneH = 0.42 * S;
  const phoneD = 0.14 * S;
  const phoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(phoneW, phoneH, phoneD, 0.018 * S, 2, L.smoothK));
  const phoneMesh = markNamedPart(makeMesh('payphone_chassis', phoneGeo, matDarkMetal));
  phoneMesh.position.set(0, L.phoneY, backInnerZ + phoneD * 0.5 - 0.012 * S);
  animGroup.add(phoneMesh);
  phoneGeo.dispose();

  mountSurfaceDecal('payphone_keypad_decal', phoneMesh, matKeypadDecal, [phoneW * 0.78, phoneH * 0.64], {
    face: '+z',
    offsetUV: [0, 0.042 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const coinReturnGeo = makeRecessedPanel(0.10 * S, 0.08 * S, 0.028 * S, 0.014 * S, 0.018 * S, 0.005 * S, { upAxis: '+z' });
  const coinReturn = makeMesh('payphone_coin_return', coinReturnGeo, matHardware);
  coinReturn.position.set(-0.055 * S, L.phoneY - phoneH * 0.34, backInnerZ + phoneD - 0.006 * S);
  animGroup.add(coinReturn);
  coinReturnGeo.dispose();

  const coinSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.068 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  const coinSlot = makeMesh('payphone_coin_slot', coinSlotGeo, matHardware);
  coinSlot.position.set(0.088 * S, L.phoneY + phoneH * 0.34, backInnerZ + phoneD - 0.004 * S);
  animGroup.add(coinSlot);
  coinSlotGeo.dispose();

  // Articulated Phone Handset (handset_pivot on left side of payphone)
  const cradlePos = [-phoneW * 0.5 - 0.014 * S, L.phoneY + 0.05 * S, backInnerZ + phoneD * 0.54];
  const cradleHookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.056 * S, 0.052 * S, 0.008 * S, 1, 2.6));
  const cradleHook = makeMesh('payphone_cradle_hook', cradleHookGeo, matHardware);
  cradleHook.position.set(cradlePos[0] + 0.012 * S, cradlePos[1], cradlePos[2]);
  animGroup.add(cradleHook);
  cradleHookGeo.dispose();

  const handsetPivot = markNamedPart(mountPivotAtLocal('handset_pivot', animGroup, cradlePos, {
    role: 'handset_cradle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-45, 20], z: [-25, 25] }
  }));

  const handsetGripGeo = makeTaperedTube(
    [[-0.012 * S, 0.085 * S, 0.008 * S], [-0.022 * S, 0.0, 0.012 * S], [-0.012 * S, -0.095 * S, 0.008 * S]],
    [0.018 * S, 0.015 * S, 0.018 * S], 14, 10, { capEnds: true }
  );
  const handsetGrip = markNamedPart(makeMesh('payphone_handset_grip', handsetGripGeo, matDarkMetal));
  handsetPivot.add(handsetGrip);
  handsetGripGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0.004 * S], [0.032 * S, 0.024 * S], [0.018 * S, 0.034 * S], [0, 0.036 * S]
  ], 12);
  for (const [tag, cy] of [['ear', 0.092 * S], ['mouth', -0.102 * S]]) {
    const cup = makeMesh(`payphone_handset_${tag}`, cupGeo, matDarkMetal);
    cup.rotation.z = -Math.PI * 0.5;
    cup.position.set(-0.020 * S, cy, 0.008 * S);
    handsetPivot.add(cup);
  }
  cupGeo.dispose();

  // Armored Coiled Cord from Payphone Bottom to Handset Bottom
  const cordPts = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const cx = -phoneW * 0.5 - 0.020 * S + t * (phoneW * 0.34);
    const cy = (L.phoneY - 0.055 * S) - Math.sin(t * Math.PI) * 0.22 * S - t * 0.14 * S;
    const cz = backInnerZ + phoneD * 0.56 + Math.sin(t * Math.PI * 3) * 0.014 * S;
    cordPts.push([cx, cy, cz]);
  }
  const rCord = 0.009 * S;
  const cordGeo = makeTaperedTube(cordPts, rCord, 24, 8, { capEnds: true });
  const cordMesh = makeMesh('payphone_cord', cordGeo, matHardware);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // Interior Ceiling Slab & Warm Overhead Lamp
  const ceilingGeo = makeRoundedBox(L.boothW - 0.12 * S, 0.028 * S, L.boothD - 0.12 * S, 0.006 * S, 1, 2.4);
  const ceilingMesh = makeMesh('booth_ceiling_deck', ceilingGeo, matInterior);
  ceilingMesh.position.set(0, L.roofBaseY - 0.014 * S, 0);
  animGroup.add(ceilingMesh);
  ceilingGeo.dispose();

  const lampTrimGeo = makeLatheProfile([
    [0, 0], [0.11 * S, 0], [0.10 * S, 0.024 * S], [0.075 * S, 0.032 * S], [0, 0.032 * S]
  ], 14);
  const lampTrim = makeMesh('booth_ceiling_lamp_trim', lampTrimGeo, matHardware);
  lampTrim.rotation.x = Math.PI;
  lampTrim.position.set(0, L.roofBaseY - 0.024 * S, 0);
  animGroup.add(lampTrim);
  lampTrimGeo.dispose();

  const lampBulbGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0.004 * S], [0.072 * S, 0.028 * S], [0.048 * S, 0.052 * S], [0, 0.060 * S]
  ], 14);
  const lampBulb = markNamedPart(makeMesh('booth_ceiling_lamp_bulb', lampBulbGeo, matGlow, false));
  lampBulb.rotation.x = Math.PI;
  lampBulb.position.set(0, L.roofBaseY - 0.044 * S, 0);
  animGroup.add(lampBulb);
  lampBulbGeo.dispose();

  // 8. Cornice & Sculpted Roof Crown (with Optional Beacon Cupola)
  const corniceW = L.boothW + 0.09 * S;
  const corniceD = L.boothD + 0.09 * S;
  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(corniceW, L.corniceH, corniceD, 0.016 * S, 2, L.smoothK));
  const corniceMesh = markNamedPart(makeMesh('booth_roof_cornice', corniceGeo, matBody));
  corniceMesh.position.set(0, L.roofBaseY + L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const roofDomedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW - 0.04 * S, L.roofCapH, L.boothD - 0.04 * S, 0.048 * S, 2, 2.15, 0.84));
  const roofDome = markNamedPart(makeMesh('booth_roof_dome', roofDomedGeo, matBody));
  roofDome.position.set(0, L.roofBaseY + L.corniceH + L.roofCapH * 0.5 - 0.008 * S, 0);
  animGroup.add(roofDome);
  roofDomedGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0], [0.022 * S, 0], [0.014 * S, L.roofCapH * 0.72], [-0.014 * S, L.roofCapH * 0.72]],
    L.boothW * 0.82, 0.006 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const ribZ = makeMesh('booth_roof_rib_z', ribGeo, matHardware);
  ribZ.position.set(0, L.roofBaseY + L.corniceH + 0.020 * S, 0);
  animGroup.add(ribZ);
  const ribX = makeMesh('booth_roof_rib_x', ribGeo, matHardware);
  ribX.rotation.y = Math.PI * 0.5;
  ribX.position.set(0, L.roofBaseY + L.corniceH + 0.020 * S, 0);
  animGroup.add(ribX);
  ribGeo.dispose();

  const roofTopY = L.roofBaseY + L.corniceH + L.roofCapH - 0.010 * S;
  if (hasRoofBeacon) {
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [0.16 * S, 0], [0.15 * S, 0.036 * S], [0.115 * S, 0.052 * S], [0, 0.052 * S]
    ], 16);
    const beaconBase = markNamedPart(makeMesh('booth_beacon_base', beaconBaseGeo, matHardware));
    beaconBase.position.set(0, roofTopY - 0.008 * S, 0);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLensGeo = makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.102 * S, 0.048 * S], [0.088 * S, 0.092 * S], [0, 0.098 * S]
    ], 16);
    const beaconLens = markNamedPart(makeMesh('booth_beacon_lens', beaconLensGeo, matGlow, false));
    beaconLens.position.set(0, roofTopY + 0.038 * S, 0);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();

    const beaconCapGeo = makeLatheProfile([
      [0, 0], [0.125 * S, 0.008 * S], [0.095 * S, 0.030 * S], [0.028 * S, 0.052 * S], [0, 0.068 * S]
    ], 16);
    const beaconCap = makeMesh('booth_beacon_cap', beaconCapGeo, matHardware);
    beaconCap.position.set(0, roofTopY + 0.124 * S, 0);
    animGroup.add(beaconCap);
    beaconCapGeo.dispose();
  } else {
    const ventCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.038 * S, 0.32 * S, 0.009 * S, 1, 2.6));
    const ventCap = markNamedPart(makeMesh('booth_roof_vent_cap', ventCapGeo, matDarkMetal));
    ventCap.position.set(0, roofTopY + 0.014 * S, 0);
    animGroup.add(ventCap);
    ventCapGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [-0.08 * S, L.shelfY + 0.018 * S, backInnerZ + shelfD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.boothW * 0.5 + 0.005 * S, L.plinthH + L.kickH * 0.55, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, backWall, corniceMesh], {
    name: 'col_booth_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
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