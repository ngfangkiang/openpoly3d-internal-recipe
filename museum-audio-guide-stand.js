// Asset: museum_audio_guide_stand | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'museum_audio_guide_stand',
  name: 'Museum Audio Guide Stand',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_kiosk', 'openable_drawer', 'charging_dock', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'audio_guide', 'kiosk', 'stand', 'furniture', 'display', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the slanted console deck for guide maps or visitor pamphlets',
    interior_socket: 'Inside lower storage drawer for spare audio handsets, batteries, or brochures',
    slot_1: 'Charging bay dock 1 for museum audio guide handset pickup',
    slot_2: 'Charging bay dock 2 for museum audio guide handset pickup',
    slot_3: 'Charging bay dock 3 for museum audio guide handset pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'gallery_marble', 'modern_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.84,
      min: 0.70,
      max: 1.06,
      step: 0.06
    },
    hasHeaderSign: {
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
      step: 0.2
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Mahogany Stand',
      values: { colorway: 'royal_mahogany', accentColor: '', widthSpan: 0.84, hasHeaderSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Marble Pedestal',
      values: { colorway: 'gallery_marble', accentColor: '', widthSpan: 0.70, hasHeaderSign: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Grand Bronze Kiosk',
      values: { colorway: 'modern_bronze', accentColor: '', widthSpan: 1.06, hasHeaderSign: true, openAmount: 0.8, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'After-Hours Gallery Glow',
      values: { colorway: 'royal_mahogany', accentColor: '#FF9E2C', widthSpan: 0.88, hasHeaderSign: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Marble Dock',
      values: { colorway: 'gallery_marble', accentColor: '#00E5FF', widthSpan: 0.96, hasHeaderSign: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_glass_vitrine_case',
    'velvet_rope_stanchion_set',
    'gallery_visitor_bench',
    'museum_exhibit_plaque_lectern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'gallery_marble', 'modern_bronze'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.70, 1.06, 0.84);
  const hasHeaderSign = options.hasHeaderSign !== undefined ? Boolean(options.hasHeaderSign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, hasHeaderSign, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_mahogany: {
      body: '#6E3F24', plinth: '#3E271A', trim: '#D4A24C', dark: '#2E343E',
      velvet: '#7A2334', handset: '#38404C', glow: '#FF9E2C', led: '#3FB950', screenBg: '#122030'
    },
    gallery_marble: {
      body: '#E8E3D9', plinth: '#525964', trim: '#C6A358', dark: '#2C323B',
      velvet: '#26466D', handset: '#2F3640', glow: '#00E5FF', led: '#00E5FF', screenBg: '#102436'
    },
    modern_bronze: {
      body: '#4A433E', plinth: '#282628', trim: '#C99754', dark: '#1F232A',
      velvet: '#2C5947', handset: '#49525E', glow: '#FFB84D', led: '#4CE0A8', screenBg: '#141E28'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);
  const ledHex = resolveHex(accentColor, pal.led);
  const dockCount = clampInt(Math.round(widthSpan / 0.21), 3, 5, 4);

  const standW = widthSpan * S;
  const plinthW = standW + 0.12 * S;
  const plinthD = 0.62 * S;
  const footH = 0.024 * S;
  const plinthH = 0.085 * S;
  const bodyW = standW;
  const bodyH = 0.84 * S;
  const bodyD = 0.48 * S;
  const bodyBaseY = footH + plinthH;
  const deckBaseY = bodyBaseY + bodyH;
  const deckH = 0.11 * S;
  const deckD = 0.56 * S;
  const deckTopY = deckBaseY + deckH;
  const drawerW = bodyW * 0.72;
  const drawerH = 0.17 * S;
  const drawerD = bodyD * 0.78;
  const drawerY = bodyBaseY + 0.17 * S;
  const drawerStroke = 0.26 * S;
  const rearDoorW = bodyW * 0.68;
  const rearDoorH = bodyH * 0.62;
  const rearDoorY = bodyBaseY + bodyH * 0.46;
  const signTopY = deckTopY + 0.56 * S;

  const L = strictLayout({
    S, standW, plinthW, plinthD, footH, plinthH,
    bodyW, bodyH, bodyD, bodyBaseY, deckBaseY, deckH, deckD, deckTopY,
    drawerW, drawerH, drawerD, drawerY, drawerStroke,
    rearDoorW, rearDoorH, rearDoorY, signTopY, dockCount,
    smooth: roleProfile.smoothness || 2.4
  });

  const isMarble = colorway === 'gallery_marble';
  const matBody = makeMat('mat_stand_body', isMarble ? 'stone_mineral' : 'wood_natural', {
    color: pal.body, roughness: isMarble ? 0.58 : 0.72, metalness: 0.02,
    microKind: isMarble ? 'stone' : 'wood'
  });
  const matPlinth = makeMat('mat_stand_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.82, metalness: 0.04, microKind: 'stone'
  });
  const matTrim = makeMat('mat_stand_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_stand_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.52, metalness: 0.16, microKind: 'rubber'
  });
  const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matHandset = makeMat('mat_stand_handset', 'primary_surface', {
    color: pal.handset, roughness: 0.42, metalness: 0.06, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_stand_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false
  });
  const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_dock_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.45,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matPaperA = makeMat('mat_brochure_a', 'cloth_accent', { color: '#F4ECD8', roughness: 0.78, metalness: 0.0 });
  const matPaperB = makeMat('mat_brochure_b', 'cloth_accent', { color: '#C93B4B', roughness: 0.76, metalness: 0.0 });

  const matScreenDecal = makeCanvasDecal('mat_kiosk_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AUDIO GUIDE', w * 0.5, 68, w - 56);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 134, 34, Math.PI, 0);
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(w * 0.5 - 42, 128, 14, 30);
    ctx2d.fillRect(w * 0.5 + 28, 128, 14, 30);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('EN  ·  MS  ·  ZH  ·  JA', w * 0.5, 200, w - 56);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('LIFT HANDSET & ENTER EXHIBIT #', w * 0.5, 232, w - 56);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.30,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.30,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matPlaqueDecal = makeCanvasDecal('mat_gallery_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C97D';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GALLERY AUDIO TOUR', w * 0.5, 58, w - 44);
    ctx2d.fillStyle = '#E6D6B8';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('COMPLIMENTARY VISITOR GUIDE', w * 0.5, 96, w - 44);
  }, { width: 384, height: 128, transparent: false, roughness: 0.30, metalness: 0.25 });

  const matHeaderDecal = makeCanvasDecal('mat_header_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F2C97D';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(82, h * 0.52, 28, Math.PI, 0);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C97D';
    ctx2d.fillRect(48, h * 0.48, 14, 28);
    ctx2d.fillRect(102, h * 0.48, 14, 28);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('AUDIO GUIDE', 142, h * 0.52, w - 168);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('MULTILINGUAL EXHIBIT COMMENTARY', 144, h * 0.78, w - 170);
  }, {
    width: 512, height: 160, transparent: false, roughness: 0.32, metalness: 0.14,
    emissive: '#FFF6E5', emissiveIntensity: nightMode ? 0.55 : 0.08,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_stand_body) matByName.mat_stand_body.color.set(p.body);
    if (matByName.mat_stand_plinth) matByName.mat_stand_plinth.color.set(p.plinth);
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    if (matByName.mat_stand_dark) matByName.mat_stand_dark.color.set(p.dark);
    if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
    if (matByName.mat_stand_handset) matByName.mat_stand_handset.color.set(p.handset);
    if (matByName.mat_stand_glow) {
      matByName.mat_stand_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stand_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_stand_glow, gHex, 1.45);
    }
    if (matByName.mat_dock_led) {
      matByName.mat_dock_led.color.set(lHex);
      setDayEmissive(matByName.mat_dock_led, lHex, 0.45);
      setNightEmissive(matByName.mat_dock_led, lHex, 1.55);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.010 * S], [0.028 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.065 * S), 0, sz * (L.plinthD * 0.5 - 0.065 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthLow = markNamedPart(makeMesh('stand_plinth_base',
    makeRoundedBox(L.plinthW, L.plinthH * 0.62, L.plinthD, 0.016 * S, 2, L.smooth), matPlinth));
  plinthLow.position.set(0, L.footH + L.plinthH * 0.31, 0);
  const plinthStep = makeMesh('stand_plinth_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.055 * S, L.plinthH * 0.44, L.bodyD + 0.055 * S, 0.012 * S, 2, 2.6)), matTrim);
  plinthStep.position.set(0, L.footH + L.plinthH * 0.78, 0);
  animGroup.add(plinthLow, plinthStep);

  const pedestalMesh = markNamedPart(makeMesh('stand_pedestal_body',
    makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.018 * S, 2, L.smooth), matBody));
  pedestalMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.5, 0);
  animGroup.add(pedestalMesh);

  for (const sgn of [-1, 1]) {
    const sideWainscot = makeMesh(`stand_side_panel_${sgn > 0 ? 'l' : 'r'}`,
      makeRecessedPanel(0.024 * S, L.bodyH * 0.74, L.bodyD * 0.72, 0.028 * S, 0.014 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matBody);
    sideWainscot.position.set(sgn * (L.bodyW * 0.5 + 0.006 * S), L.bodyBaseY + L.bodyH * 0.52, 0);
    animGroup.add(sideWainscot);
  }

  const frontUpperPanel = makeMesh('stand_front_upper_panel',
    makeRecessedPanel(L.bodyW * 0.78, L.bodyH * 0.40, 0.024 * S, 0.026 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }), matBody);
  frontUpperPanel.position.set(0, L.bodyBaseY + L.bodyH * 0.70, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(frontUpperPanel);

  const plaqueFrame = markNamedPart(makeMesh('stand_front_plaque_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.54, 0.145 * S, 0.016 * S, 0.006 * S, 2, 2.6)), matTrim));
  mountOnBounds(plaqueFrame, frontUpperPanel, '+z', 0.002 * S, [0, 0, 0], animGroup);
  mountSurfaceDecal('stand_front_plaque_decal', plaqueFrame, matPlaqueDecal, [L.bodyW * 0.49, 0.122 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const drawerRecessBezel = makeMesh('stand_drawer_bezel',
    makeRecessedPanel(L.drawerW + 0.044 * S, L.drawerH + 0.040 * S, 0.026 * S, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' }), matTrim);
  drawerRecessBezel.position.set(0, L.drawerY, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(drawerRecessBezel);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_storage_pivot', animGroup, [0, L.drawerY, L.bodyD * 0.5 + 0.008 * S], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
  const drawerBox = markNamedPart(makeMesh('stand_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }), matBody));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerVelvet = makeMesh('stand_drawer_liner',
    makeRoundedBox(L.drawerW - 0.044 * S, 0.010 * S, L.drawerD - 0.044 * S, 0.003 * S, 1, 2.4), matVelvet);
  drawerVelvet.position.set(0, -L.drawerH * 0.28, -L.drawerD * 0.5);
  const drawerFront = makeMesh('stand_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matBody);
  drawerFront.position.set(0, 0, 0.006 * S);
  const drawerPull = makeMesh('stand_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matTrim);
  drawerPull.position.set(0, 0.010 * S, 0.024 * S);
  drawerOff.add(drawerBox, drawerVelvet, drawerFront, drawerPull);

  for (let bi = 0; bi < 3; bi++) {
    const broch = makeMesh(`stand_drawer_brochure_${bi + 1}`,
      makeRoundedBox(0.11 * S, 0.012 * S, 0.17 * S, 0.003 * S, 1, 2.4), bi % 2 === 0 ? matPaperA : matPaperB);
    broch.position.set((-0.12 + bi * 0.12) * S, -L.drawerH * 0.20 + bi * 0.004 * S, -L.drawerD * 0.48);
    broch.rotation.y = (bi - 1) * 0.09;
    drawerOff.add(broch);
  }

  const rearAlcove = markNamedPart(makeMesh('stand_rear_service_bay',
    makeRecessedPanel(L.rearDoorW + 0.04 * S, L.rearDoorH + 0.04 * S, 0.09 * S, 0.024 * S, 0.068 * S, 0.005 * S, { upAxis: '-z' }), matDark));
  rearAlcove.position.set(0, L.rearDoorY, -L.bodyD * 0.5 + 0.036 * S);
  const powerModule = makeMesh('stand_rear_power_unit',
    makeRoundedBox(L.rearDoorW * 0.52, L.rearDoorH * 0.34, 0.042 * S, 0.008 * S, 1, 2.5), matTrim);
  powerModule.position.set(0, L.rearDoorY - 0.04 * S, -L.bodyD * 0.5 + 0.046 * S);
  const powerLed = makeMesh('stand_rear_power_led', new THREE.SphereGeometry(0.010 * S, 8, 6), matLed, false);
  powerLed.position.set(L.rearDoorW * 0.16, L.rearDoorY - 0.04 * S, -L.bodyD * 0.5 + 0.020 * S);
  animGroup.add(rearAlcove, powerModule, powerLed);

  const rearDoorPivot = markNamedPart(mountPivotAtLocal('door_service_pivot', animGroup,
    [-L.rearDoorW * 0.5, L.rearDoorY, -L.bodyD * 0.5 - 0.008 * S], {
      role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
      limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount * 0.65
    }));
  const rearDoorOff = makeOffsetGroup(rearDoorPivot, 'door_service_offset', {
    rot: [0, openAmount * 0.65 * 1.35, 0]
  });
  const rearDoorPanel = markNamedPart(makeMesh('stand_rear_service_door',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rearDoorW, L.rearDoorH, 0.020 * S, 0.007 * S, 2, 2.5)), matBody));
  rearDoorPanel.position.set(L.rearDoorW * 0.5, 0, -0.010 * S);
  const rearLock = makeMesh('stand_rear_lock_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.064 * S, 0.016 * S, 0.005 * S, 1, 2.6)), matTrim);
  rearLock.position.set(L.rearDoorW - 0.046 * S, 0, -0.022 * S);
  rearDoorOff.add(rearDoorPanel, rearLock);

  for (let li = 0; li < 3; li++) {
    const louver = makeMesh(`stand_rear_louver_${li + 1}`,
      makeRoundedBox(L.rearDoorW * 0.64, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4), matDark);
    louver.position.set(L.rearDoorW * 0.46, -L.rearDoorH * 0.24 + li * 0.032 * S, -0.020 * S);
    rearDoorOff.add(louver);
  }

  const cordGrommet = makeMesh('stand_rear_cable_grommet',
    makeLatheProfile([[0, 0], [0.030 * S, 0], [0.024 * S, 0.020 * S], [0, 0.020 * S]], 10), matDark);
  cordGrommet.rotation.x = -Math.PI * 0.5;
  cordGrommet.position.set(0, L.bodyBaseY + 0.065 * S, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(cordGrommet);

  const consoleDeck = markNamedPart(makeMesh('stand_console_deck',
    makeRoundedBox(L.bodyW + 0.06 * S, L.deckH, L.deckD, 0.020 * S, 2, L.smooth), matBody));
  consoleDeck.position.set(0, L.deckBaseY + L.deckH * 0.5, 0.02 * S);
  const deckTrimBand = makeMesh('stand_console_trim_band',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.072 * S, 0.022 * S, L.deckD + 0.012 * S, 0.008 * S, 2, 2.6)), matTrim);
  deckTrimBand.position.set(0, L.deckBaseY + 0.012 * S, 0.02 * S);
  animGroup.add(consoleDeck, deckTrimBand);

  const dockBayW = L.bodyW * 0.90;
  const dockBayD = 0.22 * S;
  const dockBayZ = 0.12 * S;
  const dockTrough = markNamedPart(makeMesh('stand_charging_trough',
    makeRecessedPanel(dockBayW, 0.048 * S, dockBayD, 0.020 * S, 0.034 * S, 0.006 * S, { upAxis: '+y' }), matDark));
  dockTrough.position.set(0, L.deckTopY + 0.012 * S, dockBayZ);
  const dockVelvet = makeMesh('stand_charging_velvet',
    makeRoundedBox(dockBayW - 0.046 * S, 0.008 * S, dockBayD - 0.046 * S, 0.003 * S, 1, 2.4), matVelvet);
  dockVelvet.position.set(0, L.deckTopY + 0.008 * S, dockBayZ);
  animGroup.add(dockTrough, dockVelvet);

  const handsetBodyGeo = makeRoundedBox(0.064 * S, 0.165 * S, 0.028 * S, 0.010 * S, 2, 2.3);
  const handsetKeyGeo = makeRoundedBox(0.044 * S, 0.068 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const handsetScreenGeo = makeRoundedBox(0.046 * S, 0.042 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const rLed = 0.008 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 8, 6);
  const slotStep = (dockBayW - 0.12 * S) / Math.max(1, L.dockCount - 1);

  for (let hi = 0; hi < L.dockCount; hi++) {
    const hx = L.dockCount === 1 ? 0 : -((dockBayW - 0.12 * S) * 0.5) + hi * slotStep;
    const hGroup = new THREE.Group();
    hGroup.name = `audio_handset_${hi + 1}`;
    hGroup.position.set(hx, L.deckTopY + 0.072 * S, dockBayZ);
    hGroup.rotation.x = -0.26;
    const hBody = makeMesh(`audio_handset_body_${hi + 1}`, handsetBodyGeo, matHandset);
    const hKey = makeMesh(`audio_handset_keypad_${hi + 1}`, handsetKeyGeo, matTrim);
    hKey.position.set(0, -0.026 * S, 0.013 * S);
    const hScr = makeMesh(`audio_handset_screen_${hi + 1}`, handsetScreenGeo, matGlass, false);
    hScr.position.set(0, 0.036 * S, 0.013 * S);
    hGroup.add(hBody, hKey, hScr);
    animGroup.add(hGroup);

    const dockLed = makeMesh(`dock_status_led_${hi + 1}`, ledGeo, matLed, false);
    dockLed.position.set(hx, L.deckTopY + 0.038 * S, dockBayZ + dockBayD * 0.5 - 0.010 * S);
    animGroup.add(dockLed);

    if (hi < 3) {
      addSocket(`slot_${hi + 1}`, animGroup, [hx, L.deckTopY + 0.022 * S, dockBayZ], [-0.26, 0, 0], {
        accepts: ['pickup', 'prop_small']
      });
    }
  }
  handsetBodyGeo.dispose(); handsetKeyGeo.dispose(); handsetScreenGeo.dispose(); ledGeo.dispose();

  const screenW = Math.min(L.bodyW * 0.62, 0.46 * S);
  const screenH = 0.23 * S;
  const screenHousing = markNamedPart(makeMesh('stand_info_display_housing',
    makeRecessedPanel(screenW, screenH, 0.044 * S, 0.022 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' }), matTrim));
  screenHousing.position.set(0, L.deckTopY + 0.105 * S, -0.105 * S);
  screenHousing.rotation.x = -0.42;
  animGroup.add(screenHousing);

  mountSurfaceDecal('stand_info_display_screen', screenHousing, matScreenDecal, [screenW - 0.048 * S, screenH - 0.048 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.016 * S, surfaceOffset: 0.004 * S, parent: screenHousing
  });
  const screenGlass = makeMesh('stand_info_display_glass',
    makeRoundedBox(screenW - 0.040 * S, screenH - 0.040 * S, 0.006 * S, 0.003 * S, 1, 2.4), matGlass, false);
  screenGlass.position.set(0, 0, 0.017 * S);
  screenHousing.add(screenGlass);

  const hookX = L.bodyW * 0.5 + 0.004 * S;
  const hookY = L.bodyBaseY + L.bodyH * 0.74;
  const hookPlate = makeMesh('stand_headphone_hook_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.085 * S, 0.056 * S, 0.005 * S, 1, 2.6)), matTrim);
  hookPlate.position.set(hookX, hookY, 0.02 * S);
  animGroup.add(hookPlate);
  makeStrutBetween('stand_headphone_hook_arm',
    [hookX, hookY, 0.02 * S], [hookX + 0.072 * S, hookY + 0.012 * S, 0.02 * S], 0.009 * S, matTrim, { parent: animGroup });

  const hpGroup = markNamedPart(new THREE.Group());
  hpGroup.name = 'gallery_headphones';
  hpGroup.position.set(hookX + 0.055 * S, hookY - 0.095 * S, 0.02 * S);
  hpGroup.rotation.z = 0.08;
  const bandPts = [
    [0, -0.040 * S, -0.072 * S], [0, 0.055 * S, -0.068 * S],
    [0, 0.098 * S, 0], [0, 0.055 * S, 0.068 * S], [0, -0.040 * S, 0.072 * S]
  ];
  const hpBand = makeMesh('gallery_headphones_band', makeTaperedTube(bandPts, 0.011 * S, 14, 8, { profile: 'strap', aspect: 1.8 }), matDark);
  const rCup = 0.044 * S;
  const cupGeo = makeLatheProfile([[0, 0], [rCup, 0], [rCup * 1.04, 0.022 * S], [rCup * 0.72, 0.036 * S], [0, 0.038 * S]], 12);
  const padGeo = new THREE.TorusGeometry(rCup * 0.80, 0.012 * S, 8, 14);
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const cup = makeMesh(`gallery_headphones_cup_${tag}`, cupGeo, matTrim);
    cup.rotation.x = sz * Math.PI * 0.5;
    cup.position.set(0, -0.048 * S, sz * 0.074 * S);
    const pad = makeMesh(`gallery_headphones_pad_${tag}`, padGeo, matVelvet);
    pad.position.set(0, -0.048 * S, sz * 0.062 * S);
    hpGroup.add(cup, pad);
  }
  cupGeo.dispose(); padGeo.dispose();
  hpGroup.add(hpBand);
  animGroup.add(hpGroup);

  if (hasHeaderSign) {
    const postX = L.bodyW * 0.5 - 0.045 * S;
    const postZ = -L.deckD * 0.5 + 0.065 * S;
    const rPost = 0.017 * S;
    const collarGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.028 * S, 0.028 * S], [0, 0.028 * S]], 10);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const collar = makeMesh(`stand_sign_collar_${tag}`, collarGeo, matTrim);
      collar.position.set(sgn * postX, L.deckTopY - 0.004 * S, postZ);
      animGroup.add(collar);
      makeStrutBetween(`stand_sign_post_${tag}`,
        [sgn * postX, L.deckTopY, postZ], [sgn * postX, L.signTopY, postZ], rPost, matTrim, { parent: animGroup, embed: 0.018 * S });
    }
    collarGeo.dispose();

    const headerW = L.bodyW + 0.04 * S;
    const headerH = 0.24 * S;
    const headerBoard = markNamedPart(makeMesh('stand_header_sign_board',
      bakeConvexEdgeHighlight(makeRoundedBox(headerW, headerH, 0.046 * S, 0.012 * S, 2, 2.5)), matDark));
    headerBoard.position.set(0, L.signTopY - headerH * 0.35, postZ);
    animGroup.add(headerBoard);

    mountSurfaceDecal('stand_header_sign_front', headerBoard, matHeaderDecal, [headerW - 0.04 * S, headerH - 0.036 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('stand_header_sign_back', headerBoard, matHeaderDecal, [headerW - 0.04 * S, headerH - 0.036 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const lampHood = markNamedPart(makeMesh('stand_gallery_lamp_hood',
      bakeConvexEdgeHighlight(makeRoundedBox(headerW * 0.68, 0.030 * S, 0.068 * S, 0.010 * S, 2, 2.5)), matTrim));
    lampHood.position.set(0, L.signTopY - headerH * 0.88, postZ + 0.085 * S);
    const lampEmitter = makeMesh('stand_gallery_lamp_strip',
      makeRoundedBox(headerW * 0.60, 0.012 * S, 0.030 * S, 0.004 * S, 1, 2.4), matGlow, false);
    lampEmitter.position.set(0, L.signTopY - headerH * 0.88 - 0.014 * S, postZ + 0.085 * S);
    animGroup.add(lampHood, lampEmitter);
    makeStrutBetween('stand_lamp_arm_l', [-headerW * 0.24, L.signTopY - headerH * 0.72, postZ], [-headerW * 0.24, L.signTopY - headerH * 0.88, postZ + 0.082 * S], 0.008 * S, matTrim, { parent: animGroup });
    makeStrutBetween('stand_lamp_arm_r', [headerW * 0.24, L.signTopY - headerH * 0.72, postZ], [headerW * 0.24, L.signTopY - headerH * 0.88, postZ + 0.082 * S], 0.008 * S, matTrim, { parent: animGroup });
  }

  addSocket('tabletop_center', animGroup, [0, L.deckTopY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, { name: 'col_stand_body', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(drawerOff, { name: 'col_stand_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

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