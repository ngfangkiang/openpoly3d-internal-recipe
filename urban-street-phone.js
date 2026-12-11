// Asset: urban_street_phone | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Urban Street Phone Booth / Sidewalk Payphone Kiosk (Interactive Prop · Hinge Mechanism)

export const meta = {
  id: 'urban_street_phone',
  name: 'Urban Street Phone',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_door', 'interactive_handset', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['urban', 'street', 'phone', 'payphone', 'kiosk', 'booth', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside booth shelf alcove for notes, coins, coffee cup, or small props',
    top_stack: 'Center of roof cap for mounting street cameras, pigeons, or roof signage',
    slot_1: 'Handset acoustic emitter anchor for active call audio or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'metro_steel', 'cyber_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boothHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.12,
      min: 1.85,
      max: 2.35,
      step: 0.05
    },
    hasBoothDoor: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDirectoryDeck: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red Street Booth',
      values: { colorway: 'classic_red', accentColor: '', boothHeight: 2.12, hasBoothDoor: true, hasDirectoryDeck: true, openAmount: 0.2, nightMode: false }
    },
    compact_min: {
      label: 'Compact Open Sidewalk Kiosk',
      values: { colorway: 'metro_steel', accentColor: '', boothHeight: 1.85, hasBoothDoor: false, hasDirectoryDeck: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Heritage Phone Booth',
      values: { colorway: 'classic_red', accentColor: '#FF9E2C', boothHeight: 2.35, hasBoothDoor: true, hasDirectoryDeck: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Neon Telecom Booth',
      values: { colorway: 'cyber_teal', accentColor: '#00E5FF', boothHeight: 2.15, hasBoothDoor: true, hasDirectoryDeck: false, openAmount: 0.35, nightMode: true }
    },
    alt_silhouette: {
      label: 'Metro Acoustic Payphone Hood',
      values: { colorway: 'metro_steel', accentColor: '#FFB020', boothHeight: 2.00, hasBoothDoor: false, hasDirectoryDeck: true, openAmount: 0.15, nightMode: false }
    }
  },
  relatedAssets: [
    'urban_street_mailbox',
    'retro_parking_meter',
    'sidewalk_newspaper_dispenser',
    'city_bus_stop_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'metro_steel', 'cyber_teal'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boothHeight = clamp(options.boothHeight, 1.85, 2.35, 2.12);
  const hasBoothDoor = options.hasBoothDoor !== undefined ? Boolean(options.hasBoothDoor) : true;
  const hasDirectoryDeck = options.hasDirectoryDeck !== undefined ? Boolean(options.hasDirectoryDeck) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boothHeight, hasBoothDoor, hasDirectoryDeck, openAmount, nightMode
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
    classic_red: {
      paint: '#C93B4B',
      trim: '#3A414A',
      steel: '#B8C4D0',
      iron: '#2E333B',
      concrete: '#7A828E',
      handset: '#262B33',
      book: '#E2B63B',
      glass: '#8FD3F4',
      glow: '#FF9E2C',
      marqueeBg: '#FFF6E5',
      marqueeInk: '#B82838'
    },
    metro_steel: {
      paint: '#4B5B6E',
      trim: '#2F3845',
      steel: '#C4D0DC',
      iron: '#282E36',
      concrete: '#747C87',
      handset: '#232830',
      book: '#D4A24C',
      glass: '#9AD8F5',
      glow: '#FFB020',
      marqueeBg: '#EEF5FB',
      marqueeInk: '#233B57'
    },
    cyber_teal: {
      paint: '#1F6E78',
      trim: '#2B3442',
      steel: '#AEBCCA',
      iron: '#232933',
      concrete: '#68717D',
      handset: '#1D222B',
      book: '#3B8C5A',
      glass: '#7CE4F8',
      glow: '#00E5FF',
      marqueeBg: '#E6FCFF',
      marqueeInk: '#114A54'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = boothHeight / 2.12;
  const plinthW = 0.90 * S;
  const plinthD = 0.84 * S;
  const plinthH = 0.085 * S;
  const frameW = 0.78 * S;
  const frameD = 0.72 * S;
  const postW = 0.068 * S;
  const crownH = 0.24 * S;
  const roofCapH = 0.055 * S;
  const bodyH = Math.max(1.42 * S, boothHeight - plinthH - crownH - roofCapH);
  const bodyBaseY = plinthH;
  const crownBaseY = bodyBaseY + bodyH;
  const roofTopY = crownBaseY + crownH + roofCapH;
  const backWallThick = 0.064 * S;
  const backWallZ = -frameD * 0.5 + backWallThick * 0.5;
  const backInnerZ = backWallZ + backWallThick * 0.5;
  const phoneW = 0.31 * S;
  const phoneH = 0.48 * S;
  const phoneD = 0.145 * S;
  const phoneCenterY = bodyBaseY + bodyH * 0.62;
  const phoneCenterZ = backInnerZ + phoneD * 0.5 - 0.010 * S;
  const shelfY = phoneCenterY - phoneH * 0.5 - 0.13 * S;
  const shelfW = frameW - postW * 2 - 0.04 * S;
  const shelfD = 0.28 * S;
  const doorClearW = frameW - postW * 2 - 0.016 * S;
  const doorClearH = bodyH - 0.036 * S;
  const doorThick = 0.038 * S;
  const doorHingeX = frameW * 0.5 - postW - 0.008 * S;
  const doorHingeY = bodyBaseY + 0.018 * S;
  const doorHingeZ = frameD * 0.5 - postW * 0.45;
  const handsetPivotX = -phoneW * 0.5 - 0.022 * S;
  const handsetPivotY = phoneCenterY + phoneH * 0.14;
  const handsetPivotZ = phoneCenterZ + phoneD * 0.12;
  const coinFlapY = phoneCenterY - phoneH * 0.34;
  const coinFlapZ = phoneCenterZ + phoneD * 0.5 + 0.006 * S;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, boothHeight, plinthW, plinthD, plinthH,
    frameW, frameD, postW, crownH, roofCapH,
    bodyH, bodyBaseY, crownBaseY, roofTopY,
    backWallThick, backWallZ, backInnerZ,
    phoneW, phoneH, phoneD, phoneCenterY, phoneCenterZ,
    shelfY, shelfW, shelfD,
    doorClearW, doorClearH, doorThick, doorHingeX, doorHingeY, doorHingeZ,
    handsetPivotX, handsetPivotY, handsetPivotZ,
    coinFlapY, coinFlapZ, sm
  });

  const matConcrete = makeMat('mat_phone_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matPaint = makeMat('mat_phone_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.42, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.22, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_phone_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.82
  });
  const matSteel = makeMat('mat_phone_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_phone_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matHandset = makeMat('mat_phone_handset', 'secondary_trim', {
    color: pal.handset, roughness: 0.38, metalness: 0.06,
    microTexture: true, microKind: 'rubber', normalScale: 0.2
  });
  const matBook = makeMat('mat_phone_book', 'cloth_accent', {
    color: pal.book, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'leather', normalScale: 0.25
  });
  const matPaper = makeMat('mat_phone_paper', 'cloth_accent', {
    color: '#F4ECDC', roughness: 0.84, metalness: 0.0
  });
  const matGlass = makeMat('mat_phone_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_phone_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });
  const matDomeLight = makeMat('mat_phone_dome_light', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.20, metalness: 0.04,
    emissive: '#FFF2CC', emissiveIntensity: nightMode ? 1.25 : 0.10,
    dayEmissive: '#FFF2CC', dayEmissiveIntensity: 0.10,
    nightEmissive: '#FFF2CC', nightEmissiveIntensity: 1.25
  });

  const matMarqueeDecal = makeCanvasDecal('mat_phone_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.marqueeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.marqueeInk;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.marqueeInk;
    ctx2d.beginPath();
    ctx2d.arc(68, h * 0.5, 28, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.marqueeBg;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(68, h * 0.5 + 4, 15, Math.PI * 1.15, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.marqueeInk;
    ctx2d.font = 'bold 62px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PHONE', w * 0.56, h * 0.52, w - 148);
  }, {
    width: 512, height: 128, roughness: 0.22, metalness: 0.04, transparent: false,
    emissive: '#FFF6E5', emissiveIntensity: nightMode ? 0.95 : 0.08,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.95
  });

  const matKeypadDecal = makeCanvasDecal('mat_phone_keypad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#14333A';
    ctx2d.fillRect(22, 18, w - 44, 52);
    ctx2d.strokeStyle = '#6AE4F5';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 18, w - 44, 52);
    ctx2d.fillStyle = '#8CF2FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('INSERT COIN', w * 0.5, 44, w - 64);
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
    for (let i = 0; i < 12; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const kx = 34 + col * 66;
      const ky = 88 + row * 38;
      ctx2d.fillStyle = '#C9D3DE';
      ctx2d.fillRect(kx, ky, 52, 30);
      ctx2d.strokeStyle = '#4B5563';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(kx, ky, 52, 30);
      ctx2d.fillStyle = '#1E242B';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText(keys[i], kx + 26, ky + 16, 44);
    }
  }, {
    width: 256, height: 256, roughness: 0.24, metalness: 0.14, transparent: false,
    emissive: '#7CE4F8', emissiveIntensity: nightMode ? 0.55 : 0.05,
    dayEmissive: '#7CE4F8', dayEmissiveIntensity: 0.05,
    nightEmissive: '#7CE4F8', nightEmissiveIntensity: 0.55
  });

  const matServiceDecal = makeCanvasDecal('mat_phone_service_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TELECOM-042', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#D5DEE8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('24H PUBLIC LINE', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_phone_paint) matByName.mat_phone_paint.color.set(p.paint);
    if (matByName.mat_phone_trim) matByName.mat_phone_trim.color.set(p.trim);
    if (matByName.mat_phone_steel) matByName.mat_phone_steel.color.set(p.steel);
    if (matByName.mat_phone_iron) matByName.mat_phone_iron.color.set(p.iron);
    if (matByName.mat_phone_concrete) matByName.mat_phone_concrete.color.set(p.concrete);
    if (matByName.mat_phone_handset) matByName.mat_phone_handset.color.set(p.handset);
    if (matByName.mat_phone_book) matByName.mat_phone_book.color.set(p.book);
    if (matByName.mat_phone_glass) matByName.mat_phone_glass.color.set(p.glass);
    if (matByName.mat_phone_glow) {
      matByName.mat_phone_glow.color.set(gHex);
      setDayEmissive(matByName.mat_phone_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_phone_glow, gHex, 1.4);
    }
    if (matByName.mat_phone_dome_light) {
      setDayEmissive(matByName.mat_phone_dome_light, '#FFF2CC', 0.10);
      setNightEmissive(matByName.mat_phone_dome_light, '#FFF2CC', 1.25);
    }
    if (matByName.mat_phone_marquee_decal) {
      setDayEmissive(matByName.mat_phone_marquee_decal, '#FFF6E5', 0.08);
      setNightEmissive(matByName.mat_phone_marquee_decal, '#FFF6E5', 0.95);
    }
    if (matByName.mat_phone_keypad_decal) {
      setDayEmissive(matByName.mat_phone_keypad_decal, '#7CE4F8', 0.05);
      setNightEmissive(matByName.mat_phone_keypad_decal, '#7CE4F8', 0.55);
    }
  });

  // 1. Concrete Sidewalk Plinth & Anchor Flanges
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, L.sm, 0.97));
  const plinthMesh = markNamedPart(makeMesh('booth_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const floorDeckGeo = makeRoundedBox(L.frameW - 0.04 * S, 0.022 * S, L.frameD - 0.04 * S, 0.006 * S, 1, L.sm);
  const floorDeck = makeMesh('booth_floor_plate', floorDeckGeo, matIron);
  floorDeck.position.set(0, L.bodyBaseY + 0.004 * S, 0);
  animGroup.add(floorDeck);
  floorDeckGeo.dispose();

  // 2. Four Corner Structural Posts, Flanges & Bolts
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.bodyH + 0.024 * S, L.postW, 0.012 * S, 2, L.sm));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, 0.026 * S, L.postW + 0.036 * S, 0.006 * S, 1, L.sm));
  const rBolt = 0.009 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.016 * S, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.frameW * 0.5 - L.postW * 0.5);
      const pz = sz * (L.frameD * 0.5 - L.postW * 0.5);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const post = makeMesh(`booth_post_${tag}`, postGeo, matPaint);
      post.position.set(px, L.bodyBaseY + L.bodyH * 0.5, pz);
      animGroup.add(post);

      const flange = makeMesh(`booth_flange_${tag}`, flangeGeo, matIron);
      flange.position.set(px, L.bodyBaseY + 0.010 * S, pz);
      animGroup.add(flange);

      const bolt = makeMesh(`booth_anchor_bolt_${tag}`, boltGeo, matSteel);
      bolt.position.set(px + sx * 0.032 * S, L.bodyBaseY + 0.024 * S, pz + sz * 0.032 * S);
      animGroup.add(bolt);
    }
  }
  postGeo.dispose(); flangeGeo.dispose(); boltGeo.dispose();

  // 3. Rear Spine Wall, Side Kickplates, Side Mullions & Glass Windscreens
  const backWallW = L.frameW - L.postW * 1.4;
  const backWallGeo = makeRoundedBox(backWallW, L.bodyH, L.backWallThick, 0.010 * S, 1, L.sm);
  const backWall = markNamedPart(makeMesh('booth_back_wall', backWallGeo, matPaint));
  backWall.position.set(0, L.bodyBaseY + L.bodyH * 0.5, L.backWallZ);
  animGroup.add(backWall);
  backWallGeo.dispose();

  const kickH = 0.26 * S;
  const sideSpanD = L.frameD - L.postW * 1.6;
  const sideKickGeo = makeRoundedBox(0.036 * S, kickH, sideSpanD, 0.008 * S, 1, L.sm);
  const sideRailGeo = makeRoundedBox(0.038 * S, 0.036 * S, sideSpanD, 0.007 * S, 1, L.sm);
  const sideGlassH = L.bodyH - kickH - 0.06 * S;
  const sideGlassGeo = makeRoundedBox(0.012 * S, sideGlassH, sideSpanD - 0.02 * S, 0.003 * S, 1, 2.2);

  for (const sx of [-1, 1]) {
    const sideX = sx * (L.frameW * 0.5 - L.postW * 0.5);
    const sideTag = sx > 0 ? 'l' : 'r';

    const kick = makeMesh(`booth_side_kick_${sideTag}`, sideKickGeo, matPaint);
    kick.position.set(sideX, L.bodyBaseY + kickH * 0.5, 0);
    animGroup.add(kick);

    const midRail = makeMesh(`booth_side_midrail_${sideTag}`, sideRailGeo, matTrim);
    midRail.position.set(sideX, L.bodyBaseY + kickH + sideGlassH * 0.48, 0);
    animGroup.add(midRail);

    const topRail = makeMesh(`booth_side_toprail_${sideTag}`, sideRailGeo, matTrim);
    topRail.position.set(sideX, L.crownBaseY - 0.022 * S, 0);
    animGroup.add(topRail);

    const glass = makeMesh(`booth_side_glass_${sideTag}`, sideGlassGeo, matGlass, false);
    glass.position.set(sideX, L.bodyBaseY + kickH + sideGlassH * 0.5 + 0.01 * S, 0);
    animGroup.add(glass);
  }
  sideKickGeo.dispose(); sideRailGeo.dispose(); sideGlassGeo.dispose();

  // 4. Illuminated Crown Canopy, Marquee Headers, Roof Cap & Interior Dome Light
  const crownW = L.frameW + 0.06 * S;
  const crownD = L.frameD + 0.06 * S;
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(crownW, L.crownH, crownD, 0.018 * S, 2, L.sm));
  const crownMesh = markNamedPart(makeMesh('booth_crown_canopy', crownGeo, matPaint));
  crownMesh.position.set(0, L.crownBaseY + L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const marqueeFrontH = L.crownH * 0.62;
  const marqueeFrontW = crownW * 0.78;
  mountSurfaceDecal('marquee_sign_front', crownMesh, matMarqueeDecal, [marqueeFrontW, marqueeFrontH], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('marquee_sign_left', crownMesh, matMarqueeDecal, [crownD * 0.74, marqueeFrontH], {
    face: '+x',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('marquee_sign_right', crownMesh, matMarqueeDecal, [crownD * 0.74, marqueeFrontH], {
    face: '-x',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(crownW + 0.048 * S, L.roofCapH, crownD + 0.048 * S, 0.016 * S, 2, L.sm, 0.92));
  const roofCap = markNamedPart(makeMesh('booth_roof_cap', roofCapGeo, matTrim));
  roofCap.position.set(0, L.crownBaseY + L.crownH + L.roofCapH * 0.5 - 0.006 * S, 0);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  const skylightGeo = makeLatheProfile([
    [0, 0], [0.16 * S, 0], [0.15 * S, 0.022 * S], [0.09 * S, 0.042 * S], [0, 0.046 * S]
  ], 16);
  const skylight = makeMesh('booth_roof_vent_cap', skylightGeo, matSteel);
  skylight.position.set(0, L.roofTopY - 0.010 * S, 0);
  animGroup.add(skylight);
  skylightGeo.dispose();

  const domeLightGeo = makeLatheProfile([
    [0, 0], [0.11 * S, 0], [0.105 * S, -0.022 * S], [0.065 * S, -0.042 * S], [0, -0.048 * S]
  ], 16);
  const domeLight = markNamedPart(makeMesh('booth_interior_light', domeLightGeo, matDomeLight, false));
  domeLight.position.set(0, L.crownBaseY + 0.008 * S, 0.02 * S);
  animGroup.add(domeLight);
  domeLightGeo.dispose();

  // 5. Hero Payphone Chassis, Keypad Bay, Coin Slots, Emergency Button & Coin-Return Flap
  const phoneHousingGeo = makeRecessedPanel(L.phoneW, L.phoneH, L.phoneD, 0.036 * S, 0.024 * S, 0.012 * S, { face: '+z' });
  const phoneHousing = markNamedPart(makeMesh('payphone_chassis', phoneHousingGeo, matSteel));
  phoneHousing.position.set(0, L.phoneCenterY, L.phoneCenterZ);
  animGroup.add(phoneHousing);
  phoneHousingGeo.dispose();

  const phoneBackplateGeo = makeRoundedBox(L.phoneW + 0.056 * S, L.phoneH + 0.056 * S, 0.022 * S, 0.008 * S, 1, L.sm);
  const phoneBackplate = makeMesh('payphone_mount_plate', phoneBackplateGeo, matIron);
  phoneBackplate.position.set(0, L.phoneCenterY, L.backInnerZ + 0.006 * S);
  animGroup.add(phoneBackplate);
  phoneBackplateGeo.dispose();

  mountSurfaceDecal('payphone_keypad_face', phoneHousing, matKeypadDecal, [L.phoneW * 0.72, L.phoneH * 0.50], {
    face: '+z',
    offsetUV: [0, 0.055 * S],
    insideRecess: true,
    recessDepth: 0.024 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const coinBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.028 * S, 0.007 * S, 1, L.sm));
  const coinBezel = makeMesh('payphone_coin_bezel', coinBezelGeo, matTrim);
  coinBezel.position.set(L.phoneW * 0.24, L.phoneCenterY + L.phoneH * 0.34, L.phoneCenterZ + L.phoneD * 0.5 - 0.004 * S);
  animGroup.add(coinBezel);
  coinBezelGeo.dispose();

  const emergBtnGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.020 * S, 12);
  emergBtnGeo.rotateX(Math.PI / 2);
  const emergBtn = markNamedPart(makeMesh('payphone_emergency_btn', emergBtnGeo, matGlow, false));
  emergBtn.position.set(-L.phoneW * 0.24, L.phoneCenterY + L.phoneH * 0.34, L.phoneCenterZ + L.phoneD * 0.5 + 0.004 * S);
  animGroup.add(emergBtn);
  emergBtnGeo.dispose();

  const coinPocketGeo = makeRecessedPanel(0.10 * S, 0.092 * S, 0.036 * S, 0.012 * S, 0.024 * S, 0.005 * S, { face: '+z' });
  const coinPocket = makeMesh('payphone_coin_pocket', coinPocketGeo, matIron);
  coinPocket.position.set(0, L.coinFlapY - 0.026 * S, L.phoneCenterZ + L.phoneD * 0.5 - 0.012 * S);
  animGroup.add(coinPocket);
  coinPocketGeo.dispose();

  const coinFlapPivot = markNamedPart(mountPivotAtLocal('coin_flap_pivot', animGroup, [0, L.coinFlapY, L.coinFlapZ], {
    role: 'coin_return_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: openAmount * 0.4
  }));
  const coinFlapOffset = makeOffsetGroup(coinFlapPivot, 'coin_flap_offset', { rot: [-openAmount * 0.38, 0, 0] });
  const coinFlapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.062 * S, 0.014 * S, 0.004 * S, 1, L.sm));
  const coinFlapMesh = makeMesh('payphone_coin_flap', coinFlapGeo, matSteel);
  coinFlapMesh.position.set(0, -0.028 * S, 0.004 * S);
  coinFlapOffset.add(coinFlapMesh);
  coinFlapGeo.dispose();

  // 6. Articulated Handset, Cradle Hook & Armored Spiral Cord
  const cradleHookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, -0.030 * S], [0.026 * S, -0.030 * S], [0.026 * S, 0.034 * S], [0.006 * S, 0.034 * S], [0.006 * S, 0.004 * S], [-0.022 * S, 0.004 * S]],
    0.044 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const cradleHook = makeMesh('payphone_cradle_hook', cradleHookGeo, matSteel);
  cradleHook.position.set(L.handsetPivotX + 0.016 * S, L.handsetPivotY, L.handsetPivotZ);
  animGroup.add(cradleHook);
  cradleHookGeo.dispose();

  const handsetPivot = markNamedPart(mountPivotAtLocal('handset_pivot', animGroup, [L.handsetPivotX, L.handsetPivotY, L.handsetPivotZ], {
    role: 'handset_cradle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount * 0.45
  }));
  const handsetOffset = makeOffsetGroup(handsetPivot, 'handset_offset', { rot: [-openAmount * 0.42, 0, 0] });

  const handsetSpineGeo = makeTaperedTube([
    [-0.022 * S, 0.055 * S, 0.004 * S],
    [-0.036 * S, -0.020 * S, 0.014 * S],
    [-0.034 * S, -0.105 * S, 0.014 * S],
    [-0.022 * S, -0.175 * S, 0.004 * S]
  ], [0.018 * S, 0.015 * S, 0.015 * S, 0.018 * S], 14, 10, { capEnds: true });
  const handsetSpine = markNamedPart(makeMesh('payphone_handset_handle', handsetSpineGeo, matHandset));
  handsetOffset.add(handsetSpine);
  handsetSpineGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.034 * S, 0.018 * S], [0.036 * S, 0.036 * S], [0.026 * S, 0.042 * S], [0, 0.042 * S]
  ], 14);
  for (const [cTag, cy] of [['ear', 0.052 * S], ['mouth', -0.172 * S]]) {
    const cup = makeMesh(`payphone_handset_${cTag}`, cupGeo, matHandset);
    cup.rotation.z = -Math.PI * 0.5;
    cup.position.set(-0.024 * S, cy, 0.004 * S);
    handsetOffset.add(cup);
  }
  cupGeo.dispose();

  const rCord = 0.009 * S;
  const cordGeo = makeTaperedTube([
    [-L.phoneW * 0.34, L.phoneCenterY - L.phoneH * 0.46, L.phoneCenterZ + 0.015 * S],
    [-L.phoneW * 0.44, L.phoneCenterY - L.phoneH * 0.62, L.phoneCenterZ + 0.045 * S],
    [L.handsetPivotX - 0.026 * S, L.handsetPivotY - 0.255 * S, L.handsetPivotZ + 0.032 * S],
    [L.handsetPivotX - 0.022 * S, L.handsetPivotY - 0.172 * S, L.handsetPivotZ + 0.006 * S]
  ], rCord, 18, 8, { capEnds: true });
  const cordMesh = makeMesh('payphone_armored_cord', cordGeo, matSteel);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 7. Structure Knob A: Hinged Booth Door vs. Open Sidewalk Kiosk Bumper Rails
  let doorOffset = null;
  if (hasBoothDoor) {
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
      role: 'booth_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-105, 0] },
      defaultOpenRatio: openAmount
    }));
    doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const stileW = 0.056 * S;
    const doorMidX = -L.doorClearW * 0.5;
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorClearH, L.doorThick, 0.008 * S, 1, L.sm));
    const doorRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorClearW - stileW * 1.6, 0.068 * S, L.doorThick, 0.008 * S, 1, L.sm));
    const doorKickGeo = makeRoundedBox(L.doorClearW - stileW * 1.6, kickH - 0.02 * S, L.doorThick - 0.006 * S, 0.006 * S, 1, L.sm);
    const doorGlassH = L.doorClearH - kickH - 0.09 * S;
    const doorGlassGeo = makeRoundedBox(L.doorClearW - stileW * 1.8, doorGlassH, 0.012 * S, 0.003 * S, 1, 2.2);

    const hingeStile = makeMesh('door_hinge_stile', stileGeo, matPaint);
    hingeStile.position.set(-stileW * 0.5, L.doorClearH * 0.5, 0);
    doorOffset.add(hingeStile);

    const latchStile = makeMesh('door_latch_stile', stileGeo, matPaint);
    latchStile.position.set(-L.doorClearW + stileW * 0.5, L.doorClearH * 0.5, 0);
    doorOffset.add(latchStile);

    const topDoorRail = makeMesh('door_top_rail', doorRailGeo, matPaint);
    topDoorRail.position.set(doorMidX, L.doorClearH - 0.034 * S, 0);
    doorOffset.add(topDoorRail);

    const midDoorRail = makeMesh('door_mid_rail', doorRailGeo, matTrim);
    midDoorRail.position.set(doorMidX, kickH + doorGlassH * 0.46, 0);
    doorOffset.add(midDoorRail);

    const kickDoor = makeMesh('door_kickplate', doorKickGeo, matPaint);
    kickDoor.position.set(doorMidX, (kickH - 0.02 * S) * 0.5, 0);
    doorOffset.add(kickDoor);

    const doorGlass = makeMesh('door_glass_pane', doorGlassGeo, matGlass, false);
    doorGlass.position.set(doorMidX, kickH + doorGlassH * 0.5, 0);
    doorOffset.add(doorGlass);

    const rHandle = 0.011 * S;
    const handleX = -L.doorClearW + stileW * 0.5;
    const handleY0 = L.doorClearH * 0.44;
    const handleY1 = L.doorClearH * 0.58;
    const pullGeo = makeTaperedTube([
      [handleX, handleY0, L.doorThick * 0.4],
      [handleX, handleY0, L.doorThick * 0.5 + 0.038 * S],
      [handleX, handleY1, L.doorThick * 0.5 + 0.038 * S],
      [handleX, handleY1, L.doorThick * 0.4]
    ], rHandle, 14, 8, { capEnds: true });
    const doorHandle = markNamedPart(makeMesh('door_pull_handle', pullGeo, matSteel));
    doorOffset.add(doorHandle);

    stileGeo.dispose(); doorRailGeo.dispose(); doorKickGeo.dispose(); doorGlassGeo.dispose(); pullGeo.dispose();
  } else {
    const headerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW - L.postW * 1.4, 0.065 * S, 0.056 * S, 0.010 * S, 1, L.sm));
    const headerBar = markNamedPart(makeMesh('kiosk_front_lintel', headerBarGeo, matTrim));
    headerBar.position.set(0, L.crownBaseY - 0.032 * S, L.doorHingeZ);
    animGroup.add(headerBar);
    headerBarGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.048 * S, 0.008 * S, 1, L.sm));
    for (const sx of [-1, 1]) {
      const bumper = makeMesh(`kiosk_corner_guard_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matSteel);
      bumper.position.set(sx * (L.frameW * 0.5 - L.postW * 0.9), L.bodyBaseY + 0.36 * S, L.doorHingeZ + 0.018 * S);
      animGroup.add(bumper);
    }
    bumperGeo.dispose();
  }

  // 8. Structure Knob B: Writing Shelf, Chained Phone Directory & Asymmetric Roof Beacon Antenna
  if (hasDirectoryDeck) {
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, 0.032 * S, L.shelfD, 0.008 * S, 1, L.sm));
    const shelfMesh = markNamedPart(makeMesh('booth_writing_shelf', shelfGeo, matSteel));
    shelfMesh.position.set(0, L.shelfY, L.backInnerZ + L.shelfD * 0.5 - 0.012 * S);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    for (const sx of [-1, 1]) {
      const bx = sx * (L.shelfW * 0.36);
      makeStrutBetween(`shelf_bracket_${sx > 0 ? 'l' : 'r'}`,
        [bx, L.shelfY - 0.14 * S, L.backInnerZ - 0.008 * S],
        [bx, L.shelfY - 0.008 * S, L.backInnerZ + L.shelfD * 0.72],
        0.012 * S, matIron, { embed: 0.014 * S, parent: animGroup }
      );
    }

    const bookW = 0.21 * S;
    const bookH = 0.046 * S;
    const bookD = 0.16 * S;
    const bookX = 0.08 * S;
    const bookY = L.shelfY + 0.016 * S + bookH * 0.5;
    const bookZ = L.backInnerZ + L.shelfD * 0.52;
    const bookCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(bookW, bookH, bookD, 0.006 * S, 1, L.sm));
    const bookCover = markNamedPart(makeMesh('phone_directory_book', bookCoverGeo, matBook));
    bookCover.position.set(bookX, bookY, bookZ);
    bookCover.rotation.y = -0.14;
    animGroup.add(bookCover);
    bookCoverGeo.dispose();

    const pagesGeo = makeRoundedBox(bookW - 0.014 * S, bookH - 0.014 * S, bookD - 0.010 * S, 0.003 * S, 1, 2.2);
    const pages = makeMesh('phone_directory_pages', pagesGeo, matPaper);
    pages.position.set(bookX + 0.004 * S, bookY, bookZ + 0.003 * S);
    pages.rotation.y = -0.14;
    animGroup.add(pages);
    pagesGeo.dispose();

    makeStrutBetween('directory_security_chain',
      [bookX - bookW * 0.42, bookY, bookZ - bookD * 0.35],
      [bookX - bookW * 0.46, L.shelfY + 0.05 * S, L.backInnerZ - 0.006 * S],
      0.005 * S, matSteel, { embed: 0.010 * S, parent: animGroup }
    );

    const mastX = -crownW * 0.34;
    const mastZ = -crownD * 0.28;
    const mastBaseGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.042 * S, 0.036 * S], [0.022 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    const mastBase = makeMesh('roof_antenna_base', mastBaseGeo, matIron);
    mastBase.position.set(mastX, L.roofTopY - 0.012 * S, mastZ);
    animGroup.add(mastBase);
    mastBaseGeo.dispose();

    makeStrutBetween('roof_antenna_mast',
      [mastX, L.roofTopY + 0.030 * S, mastZ],
      [mastX, L.roofTopY + 0.24 * S, mastZ],
      [0.012 * S, 0.007 * S], matSteel, { embed: 0.016 * S, parent: animGroup }
    );

    const rBeacon = 0.024 * S;
    const beaconGeo = new THREE.SphereGeometry(rBeacon, 12, 10);
    const beacon = markNamedPart(makeMesh('roof_signal_beacon', beaconGeo, matGlow, false));
    beacon.position.set(mastX, L.roofTopY + 0.245 * S, mastZ);
    animGroup.add(beacon);
    beaconGeo.dispose();
  }

  // 9. Back-3/4 Polish: Rear Service Access Box, Ventilation Louvers, Conduit & Serial Plate
  const rearBoxGeo = makeRecessedPanel(0.32 * S, 0.42 * S, 0.052 * S, 0.028 * S, 0.016 * S, 0.008 * S, { face: '-z' });
  const rearBox = markNamedPart(makeMesh('booth_rear_service_box', rearBoxGeo, matTrim));
  rearBox.position.set(0, L.bodyBaseY + L.bodyH * 0.56, L.backWallZ - L.backWallThick * 0.5 - 0.016 * S);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const louverGeo = makeRoundedBox(0.22 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, L.sm);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`rear_vent_louver_${i + 1}`, louverGeo, matIron);
    louver.position.set(0, L.bodyBaseY + L.bodyH * 0.24 + i * 0.038 * S, L.backWallZ - L.backWallThick * 0.5 - 0.005 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  mountSurfaceDecal('rear_telecom_serial_plate', rearBox, matServiceDecal, [0.22 * S, 0.105 * S], {
    face: '-z',
    offsetUV: [0, 0.04 * S],
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const conduitX = -backWallW * 0.34;
  const conduitZ = L.backWallZ - L.backWallThick * 0.5 - 0.022 * S;
  const conduitGeo = makeTaperedTube([
    [conduitX, L.plinthH * 0.6, conduitZ + 0.022 * S],
    [conduitX, L.bodyBaseY + 0.04 * S, conduitZ],
    [conduitX, L.bodyBaseY + L.bodyH * 0.56, conduitZ],
    [conduitX + 0.08 * S, L.bodyBaseY + L.bodyH * 0.56, conduitZ + 0.014 * S]
  ], 0.016 * S, 16, 8, { capEnds: true });
  const conduit = makeMesh('rear_telecom_conduit', conduitGeo, matIron);
  animGroup.add(conduit);
  conduitGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.shelfY + 0.025 * S, L.backInnerZ + 0.14 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.roofTopY + 0.036 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', handsetOffset, [-0.024 * S, -0.06 * S, 0.014 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider([plinthMesh, backWall, crownMesh, roofCap], {
    name: 'col_booth_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (doorOffset) {
    addAutoCollider(doorOffset, {
      name: 'col_booth_door',
      type: 'box',
      parentNode: doorOffset,
      layer: 'prop'
    });
  }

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