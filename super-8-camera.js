// Asset: super_8_camera | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted vintage Super 8 cinema camera with side-loading cartridge bay, zoom lens & optional movie light.

export const meta = {
  id: 'super_8_camera',
  name: 'Vintage Super 8 Movie Camera',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['retro', 'camera', 'super8', 'film', 'cinema', 'vintage', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the side-loading Super 8 film chamber for a film cartridge',
    top_stack: 'Top cold-shoe accessory mount for vintage cinema lamps or microphones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kodak_charcoal',
      options: ['kodak_charcoal', 'braun_silver', 'walnut_cinema']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lensLength: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.16,
      max: 0.34,
      step: 0.03
    },
    hasTopLightAndHood: {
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
      label: 'Classic Charcoal Super 8',
      values: { colorway: 'kodak_charcoal', accentColor: '', lensLength: 0.24, hasTopLightAndHood: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Silver Cine',
      values: { colorway: 'braun_silver', accentColor: '', lensLength: 0.16, hasTopLightAndHood: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Walnut Director Rig',
      values: { colorway: 'walnut_cinema', accentColor: '', lensLength: 0.34, hasTopLightAndHood: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shoot Tally On',
      values: { colorway: 'kodak_charcoal', accentColor: '#FF3B6B', lensLength: 0.24, hasTopLightAndHood: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Chamber Silver',
      values: { colorway: 'braun_silver', accentColor: '#FF9E2C', lensLength: 0.28, hasTopLightAndHood: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'super_8_film_cartridge',
    'vintage_film_projector',
    'retro_cinema_tripod',
    'director_clapperboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kodak_charcoal', 'braun_silver', 'walnut_cinema'], 'kodak_charcoal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lensLength = clamp(options.lensLength, 0.16, 0.34, 0.24);
  const hasTopLightAndHood = options.hasTopLightAndHood !== undefined ? Boolean(options.hasTopLightAndHood) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lensLength, hasTopLightAndHood, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    kodak_charcoal: { body: '#2E333B', panel: '#3A414A', metal: '#B8C4D0', darkMetal: '#3E4550', trim: '#D4A24C', grip: '#252930', rec: '#FF3B6B', lamp: '#FF9E2C' },
    braun_silver:   { body: '#C6CDD6', panel: '#2D323A', metal: '#DCE4EC', darkMetal: '#48505C', trim: '#C93B4B', grip: '#262A30', rec: '#FF3B6B', lamp: '#FFD07A' },
    walnut_cinema:  { body: '#35312E', panel: '#7E4E2B', metal: '#D4A24C', darkMetal: '#453A32', trim: '#E0B25A', grip: '#4A3120', rec: '#FF3B6B', lamp: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.kodak_charcoal;
  const recHex = resolveHex(accentColor, pal.rec);
  const lampHex = resolveHex(accentColor, pal.lamp);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const footH = 0.042 * S;
  const gripH = 0.28 * S;
  const bodyW = 0.22 * S;
  const bodyH = 0.35 * S;
  const bodyD = 0.46 * S;
  const bodyBotY = footH + gripH - 0.025 * S;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const bodyTopY = bodyBotY + bodyH;
  const lensLen = lensLength * S;
  const rLens = 0.082 * S;
  const lensCenterY = bodyCenterY + 0.015 * S;
  const doorD = bodyD - 0.056 * S;
  const doorH = bodyH - 0.048 * S;
  const doorThick = 0.022 * S;

  const L = strictLayout({
    S, footH, gripH, bodyW, bodyH, bodyD,
    bodyBotY, bodyCenterY, bodyTopY,
    lensLen, rLens, lensCenterY,
    doorD, doorH, doorThick
  });

  const matBody = makeMat('mat_cam_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, hdrClearcoat: 0.35
  });
  const matPanel = makeMat('mat_cam_panel', colorway === 'walnut_cinema' ? 'wood_natural' : 'secondary_trim', {
    color: pal.panel,
    roughness: colorway === 'walnut_cinema' ? 0.70 : 0.80,
    metalness: 0.03,
    microKind: colorway === 'walnut_cinema' ? 'wood' : 'leather'
  });
  const matMetal = makeMat('mat_cam_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_cam_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84
  });
  const matTrim = makeMat('mat_cam_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGrip = makeMat('mat_cam_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_cam_rubber', 'secondary_trim', {
    color: '#1E2126', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_cam_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.08, metalness: 0.18,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matRecLed = makeMat('mat_cam_rec_led', 'emissive_core', {
    color: recHex, roughness: 0.12, metalness: 0.08,
    emissive: recHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: recHex, dayEmissiveIntensity: 0.28,
    nightEmissive: recHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLampCore = makeMat('mat_cam_lamp_core', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.06,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.12,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.12,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matCartridge = makeMat('mat_cam_cartridge', 'secondary_trim', {
    color: '#20242A', roughness: 0.52, metalness: 0.08
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kodak_charcoal;
    const rH = rHex(applied.accentColor, p.rec);
    const lH = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
    if (matByName.mat_cam_panel) matByName.mat_cam_panel.color.set(p.panel);
    if (matByName.mat_cam_metal) matByName.mat_cam_metal.color.set(p.metal);
    if (matByName.mat_cam_dark_metal) matByName.mat_cam_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_cam_trim) matByName.mat_cam_trim.color.set(p.trim);
    if (matByName.mat_cam_grip) matByName.mat_cam_grip.color.set(p.grip);
    if (matByName.mat_cam_rec_led) {
      matByName.mat_cam_rec_led.color.set(rH);
      setDayEmissive(matByName.mat_cam_rec_led, rH, 0.28);
      setNightEmissive(matByName.mat_cam_rec_led, rH, 1.55);
    }
    if (matByName.mat_cam_lamp_core) {
      matByName.mat_cam_lamp_core.color.set(lH);
      setDayEmissive(matByName.mat_cam_lamp_core, lH, 0.12);
      setNightEmissive(matByName.mat_cam_lamp_core, lH, 1.65);
    }
  });

  // 1. Tripod Base Shoe & Contoured Pistol Grip
  const gripGroup = makeGroup('camera_grip_assembly');
  animGroup.add(gripGroup);

  const footBase = markNamedPart(makeMesh(
    'camera_tripod_foot',
    bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.footH, 0.24 * S, 0.014 * S, 2, roleProfile.smoothness)),
    matDarkMetal
  ));
  footBase.position.set(0, L.footH * 0.5, 0.01 * S);
  gripGroup.add(footBase);

  const footPad = makeMesh(
    'camera_foot_rubber_pad',
    makeRoundedBox(0.155 * S, 0.014 * S, 0.21 * S, 0.006 * S, 1, 2.4),
    matRubber
  );
  footPad.position.set(0, 0.008 * S, 0.01 * S);
  gripGroup.add(footPad);

  const gripCollar = makeMesh(
    'camera_grip_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.042 * S, 0.17 * S, 0.012 * S, 2, 2.5)),
    matMetal
  );
  gripCollar.position.set(0, L.bodyBotY - 0.010 * S, 0.025 * S);
  gripGroup.add(gripCollar);

  const gripShaft = markNamedPart(makeMesh(
    'camera_pistol_grip',
    makeRoundedBox(0.095 * S, L.gripH + 0.02 * S, 0.115 * S, 0.028 * S, 3, 2.35),
    matGrip
  ));
  gripShaft.position.set(0, L.footH + L.gripH * 0.46, 0.018 * S);
  gripShaft.rotation.x = 0.16;
  gripGroup.add(gripShaft);

  const gripBackSpine = makeMesh(
    'camera_grip_spine_trim',
    bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.gripH * 0.84, 0.032 * S, 0.010 * S, 2, 2.5)),
    matMetal
  );
  gripBackSpine.position.set(0, L.footH + L.gripH * 0.45, -0.034 * S);
  gripBackSpine.rotation.x = 0.16;
  gripGroup.add(gripBackSpine);

  // Trigger Guard & Prismatic Shutter Trigger
  const guardPts = [
    [-0.01 * S, 0.055 * S], [0.055 * S, 0.055 * S], [0.068 * S, 0.022 * S],
    [0.052 * S, -0.042 * S], [-0.01 * S, -0.042 * S], [-0.01 * S, -0.026 * S],
    [0.038 * S, -0.026 * S], [0.048 * S, 0.016 * S], [0.038 * S, 0.038 * S], [-0.01 * S, 0.038 * S]
  ];
  const triggerGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.028 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const triggerGuard = makeMesh('camera_trigger_guard', triggerGuardGeo, matDarkMetal);
  triggerGuard.position.set(0, L.bodyBotY - 0.075 * S, 0.068 * S);
  gripGroup.add(triggerGuard);
  triggerGuardGeo.dispose();

  const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', gripGroup, [0, L.bodyBotY - 0.068 * S, 0.095 * S], {
    role: 'shutter_trigger',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-0.018 * S, 0] },
    defaultOpenRatio: 0
  }));
  const triggerBtn = makeMesh(
    'camera_shutter_trigger',
    bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.052 * S, 0.044 * S, 0.010 * S, 2, 2.4)),
    matTrim
  );
  triggerPivot.add(triggerBtn);

  // 2. Main Camera Body with Hollow Side-Loading Film Chamber (+X)
  const bodyGroup = makeGroup('camera_body_assembly');
  animGroup.add(bodyGroup);

  const mainBodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.030 * S, L.bodyW * 0.62, 0.018 * S, { upAxis: '+x' });
  const mainBody = markNamedPart(makeMesh('camera_main_chassis', mainBodyGeo, matBody));
  mainBody.position.set(0, L.bodyCenterY, 0);
  bodyGroup.add(mainBody);
  mainBodyGeo.dispose();

  const topDeck = markNamedPart(makeMesh(
    'camera_top_deck',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.018 * S, 0.036 * S, L.bodyD - 0.022 * S, 0.012 * S, 2, roleProfile.smoothness)),
    matMetal
  ));
  topDeck.position.set(0, L.bodyTopY + 0.008 * S, 0);
  bodyGroup.add(topDeck);

  const bottomPlate = makeMesh(
    'camera_bottom_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.020 * S, 0.026 * S, L.bodyD - 0.024 * S, 0.010 * S, 2, roleProfile.smoothness)),
    matMetal
  );
  bottomPlate.position.set(0, L.bodyBotY - 0.004 * S, 0);
  bodyGroup.add(bottomPlate);

  // Right Side (-X) Leatherette/Walnut Panel + FPS Dial + Footage Window
  const rightPanel = markNamedPart(makeMesh(
    'camera_right_inlay_panel',
    makeRoundedBox(0.018 * S, L.bodyH * 0.78, L.bodyD * 0.80, 0.007 * S, 2, 2.5),
    matPanel
  ));
  rightPanel.position.set(-L.bodyW * 0.5 - 0.004 * S, L.bodyCenterY, -0.006 * S);
  bodyGroup.add(rightPanel);

  const rDial = 0.052 * S;
  const dialProfile = [
    [0, 0], [rDial, 0], [rDial, 0.014 * S], [rDial * 0.90, 0.022 * S], [rDial * 0.78, 0.022 * S], [0, 0.022 * S]
  ];
  const fpsDialGeo = bakeConvexEdgeHighlight(makeLatheProfile(dialProfile, 20));
  const fpsDial = markNamedPart(makeMesh('camera_fps_dial', fpsDialGeo, matMetal));
  fpsDial.rotation.z = Math.PI * 0.5;
  fpsDial.position.set(-L.bodyW * 0.5 - 0.008 * S, L.bodyCenterY + 0.035 * S, 0.055 * S);
  bodyGroup.add(fpsDial);
  fpsDialGeo.dispose();

  const matFpsDialDecal = makeCanvasDecal('mat_cam_fps_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('18', w * 0.5, h * 0.25, w * 0.35);
    ctx2d.fillText('24', w * 0.74, h * 0.55, w * 0.35);
    ctx2d.fillText('36', w * 0.26, h * 0.55, w * 0.35);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.15 });
  mountSurfaceDecal('camera_fps_dial_face', fpsDial, matFpsDialDecal, [rDial * 1.48, rDial * 1.48], {
    face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: bodyGroup
  });

  const meterHousing = makeMesh(
    'camera_footage_meter_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.125 * S, 0.006 * S, 2, 2.5)),
    matDarkMetal
  );
  meterHousing.position.set(-L.bodyW * 0.5 - 0.010 * S, L.bodyCenterY - 0.068 * S, -0.055 * S);
  bodyGroup.add(meterHousing);

  const matMeterDecal = makeCanvasDecal('mat_cam_meter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E7A8A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('50 FT · 18FPS', w * 0.5, h * 0.42, w - 28);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(28, h * 0.68, w * 0.62, 14);
  }, {
    width: 256, height: 128, transparent: false,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.10, nightUseAccent: false
  });
  mountSurfaceDecal('camera_footage_meter_face', meterHousing, matMeterDecal, [0.102 * S, 0.048 * S], {
    face: '-x', surfaceOffset: 0.0045 * S, parent: bodyGroup
  });

  // 3. Interior Super 8 Film Cartridge (Inside +X Recessed Chamber)
  const cartBody = markNamedPart(makeMesh(
    'camera_film_cartridge',
    makeRoundedBox(0.072 * S, L.bodyH * 0.68, L.bodyD * 0.64, 0.012 * S, 2, 2.4),
    matCartridge
  ));
  cartBody.position.set(L.bodyW * 0.18, L.bodyCenterY, -0.005 * S);
  bodyGroup.add(cartBody);

  const spindleGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.016 * S], [0.016 * S, 0.020 * S], [0, 0.020 * S]], 14);
  const cartSpindle = makeMesh('camera_cartridge_spindle', spindleGeo, matTrim);
  cartSpindle.rotation.z = -Math.PI * 0.5;
  cartSpindle.position.set(L.bodyW * 0.18 + 0.032 * S, L.bodyCenterY + 0.02 * S, -0.02 * S);
  bodyGroup.add(cartSpindle);
  spindleGeo.dispose();

  const matCartDecal = makeCanvasDecal('mat_cam_cartridge_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1A1D22';
    ctx2d.fillRect(0, 0, w, h * 0.34);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUPER 8 FILM', w * 0.5, h * 0.18, w - 24);
    ctx2d.fillStyle = '#1A1D22';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.fillText('COLOR 40', w * 0.5, h * 0.62, w - 24);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(20, h * 0.80, w - 40, 14);
  }, { width: 256, height: 192, roughness: 0.48, metalness: 0.04 });
  mountSurfaceDecal('camera_cartridge_label_face', cartBody, matCartDecal, [0.16 * S, 0.11 * S], {
    face: '+x', offsetUV: [0.03 * S, -0.035 * S], surfaceOffset: 0.0045 * S, parent: bodyGroup
  });

  // 4. Articulated Left-Side Film Chamber Door (door_l_pivot)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', bodyGroup, [L.bodyW * 0.5, L.bodyCenterY, -L.bodyD * 0.5 + 0.028 * S], {
    role: 'cartridge_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.45, 0] });

  const doorPlate = markNamedPart(makeMesh(
    'camera_film_door',
    bakeConvexEdgeHighlight(makeRoundedBox(L.doorThick, L.doorH, L.doorD, 0.009 * S, 2, 2.5)),
    matBody
  ));
  doorPlate.position.set(L.doorThick * 0.5 - 0.004 * S, 0, L.doorD * 0.5);
  doorLOffset.add(doorPlate);

  const doorInlay = makeMesh(
    'camera_door_inlay',
    makeRoundedBox(0.012 * S, L.doorH * 0.82, L.doorD * 0.84, 0.005 * S, 2, 2.5),
    matPanel
  );
  doorInlay.position.set(L.doorThick - 0.001 * S, 0, L.doorD * 0.5);
  doorLOffset.add(doorInlay);

  const doorLatch = makeMesh(
    'camera_door_latch',
    bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.068 * S, 0.024 * S, 0.005 * S, 2, 2.5)),
    matMetal
  );
  doorLatch.position.set(L.doorThick + 0.004 * S, 0, L.doorD - 0.028 * S);
  doorLOffset.add(doorLatch);

  const doorWinBezel = makeMesh(
    'camera_door_window_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.072 * S, 0.11 * S, 0.005 * S, 2, 2.5)),
    matMetal
  );
  doorWinBezel.position.set(L.doorThick + 0.002 * S, 0.015 * S, L.doorD * 0.48);
  doorLOffset.add(doorWinBezel);

  const matDoorBadge = makeCanvasDecal('mat_cam_door_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('8MM · AUTO', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 144, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('camera_door_badge_face', doorWinBezel, matDoorBadge, [0.088 * S, 0.050 * S], {
    face: '+x', surfaceOffset: 0.0045 * S, parent: doorLOffset
  });

  // 5. Front Faceplate, Telephoto Zoom Lens Barrel & Light Meter (+Z)
  const frontBezel = markNamedPart(makeMesh(
    'camera_front_faceplate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.022 * S, L.bodyH - 0.028 * S, 0.028 * S, 0.010 * S, 2, roleProfile.smoothness)),
    matMetal
  ));
  frontBezel.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + 0.004 * S);
  bodyGroup.add(frontBezel);

  const lensProfile = [
    [0, 0],
    [L.rLens * 1.06, 0],
    [L.rLens * 1.06, 0.030 * S],
    [L.rLens * 0.96, 0.036 * S],
    [L.rLens * 0.96, L.lensLen * 0.44],
    [L.rLens * 1.04, L.lensLen * 0.48],
    [L.rLens * 1.04, L.lensLen * 0.78],
    [L.rLens * 1.10, L.lensLen * 0.84],
    [L.rLens * 1.10, L.lensLen],
    [L.rLens * 0.90, L.lensLen],
    [L.rLens * 0.84, L.lensLen - 0.026 * S],
    [0, L.lensLen - 0.026 * S]
  ];
  const lensGeo = bakeConvexEdgeHighlight(makeLatheProfile(lensProfile, 28));
  const lensBarrel = markNamedPart(makeMesh('camera_zoom_lens_barrel', lensGeo, matDarkMetal));
  lensBarrel.rotation.x = Math.PI * 0.5;
  lensBarrel.position.set(0, L.lensCenterY, L.bodyD * 0.5 + 0.006 * S);
  bodyGroup.add(lensBarrel);
  lensGeo.dispose();

  const focusRingGeo = makeLatheProfile([
    [0, 0], [L.rLens * 1.08, 0], [L.rLens * 1.08, L.lensLen * 0.28], [0, L.lensLen * 0.28]
  ], 24);
  const focusRing = makeMesh('camera_lens_focus_ring', focusRingGeo, matGrip);
  focusRing.rotation.x = Math.PI * 0.5;
  focusRing.position.set(0, L.lensCenterY, L.bodyD * 0.5 + L.lensLen * 0.48);
  bodyGroup.add(focusRing);
  focusRingGeo.dispose();

  const accentRingGeo = new THREE.TorusGeometry(L.rLens * 1.06, 0.007 * S, 8, 24);
  const accentRing = makeMesh('camera_lens_accent_ring', accentRingGeo, matTrim);
  accentRing.position.set(0, L.lensCenterY, L.bodyD * 0.5 + L.lensLen * 0.82);
  bodyGroup.add(accentRing);
  accentRingGeo.dispose();

  const lensGlassGeo = new THREE.SphereGeometry(L.rLens * 0.85, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.36);
  const lensGlass = markNamedPart(makeMesh('camera_objective_glass', lensGlassGeo, matGlass, false));
  lensGlass.rotation.x = Math.PI * 0.5;
  lensGlass.position.set(0, L.lensCenterY, L.bodyD * 0.5 + L.lensLen - 0.056 * S);
  bodyGroup.add(lensGlass);
  lensGlassGeo.dispose();

  // Articulated Zoom Lever on Lens Barrel
  const zoomPivot = markNamedPart(mountPivotAtLocal('zoom_lever_pivot', bodyGroup, [0, L.lensCenterY, L.bodyD * 0.5 + L.lensLen * 0.60], {
    role: 'lens_zoom_ring',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-45, 45] }
  }));
  const zoomStem = makeStrutBetween('camera_zoom_lever_stem', [L.rLens * 0.92, 0, 0], [L.rLens * 1.48, 0.025 * S, 0], [0.009 * S, 0.007 * S], matMetal, { parent: zoomPivot });
  const zoomKnob = makeMesh('camera_zoom_lever_knob', new THREE.SphereGeometry(0.015 * S, 10, 8), matTrim);
  zoomKnob.position.set(L.rLens * 1.50, 0.026 * S, 0);
  zoomPivot.add(zoomKnob);
  if (!zoomStem) zoomPivot.add(zoomKnob);

  // Front Electric-Eye Sensor & REC Tally Light
  const meterEyeGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.018 * S], [0.018 * S, 0.020 * S], [0, 0.020 * S]], 16);
  const meterEye = makeMesh('camera_light_meter_eye', meterEyeGeo, matDarkMetal);
  meterEye.rotation.x = Math.PI * 0.5;
  meterEye.position.set(-0.045 * S, L.bodyTopY - 0.048 * S, L.bodyD * 0.5 + 0.014 * S);
  bodyGroup.add(meterEye);
  meterEyeGeo.dispose();

  const recLed = markNamedPart(makeMesh('camera_rec_tally_led', new THREE.SphereGeometry(0.014 * S, 10, 8), matRecLed, false));
  recLed.position.set(0.052 * S, L.bodyTopY - 0.048 * S, L.bodyD * 0.5 + 0.022 * S);
  bodyGroup.add(recLed);

  const matFrontPlate = makeCanvasDecal('mat_cam_front_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUPER 8', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('camera_front_nameplate', frontBezel, matFrontPlate, [0.13 * S, 0.042 * S], {
    face: '+z', offsetUV: [0, -0.118 * S], surfaceOffset: 0.0045 * S, parent: bodyGroup
  });

  // 6. Rear Optical Viewfinder Eyepiece & Diopter Controls (-Z for Back-3/4 Polish)
  const rearPlate = makeMesh(
    'camera_rear_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.026 * S, L.bodyH - 0.036 * S, 0.022 * S, 0.009 * S, 2, roleProfile.smoothness)),
    matDarkMetal
  );
  rearPlate.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 - 0.002 * S);
  bodyGroup.add(rearPlate);

  const rEye = 0.038 * S;
  const eyepieceGeo = makeLatheProfile([
    [0, 0], [rEye * 0.85, 0], [rEye * 0.85, 0.045 * S], [rEye * 1.12, 0.068 * S],
    [rEye * 1.12, 0.088 * S], [rEye * 0.72, 0.088 * S], [rEye * 0.66, 0.064 * S], [0, 0.064 * S]
  ], 20);
  const eyepiece = markNamedPart(makeMesh('camera_viewfinder_eyepiece', eyepieceGeo, matRubber));
  eyepiece.rotation.x = -Math.PI * 0.5;
  eyepiece.position.set(0.018 * S, L.bodyTopY - 0.072 * S, -L.bodyD * 0.5 - 0.006 * S);
  bodyGroup.add(eyepiece);
  eyepieceGeo.dispose();

  const eyeGlass = makeMesh('camera_viewfinder_glass', new THREE.CylinderGeometry(rEye * 0.62, rEye * 0.62, 0.008 * S, 16), matGlass, false);
  eyeGlass.rotation.x = Math.PI * 0.5;
  eyeGlass.position.set(0.018 * S, L.bodyTopY - 0.072 * S, -L.bodyD * 0.5 - 0.072 * S);
  bodyGroup.add(eyeGlass);

  const diopterKnob = makeMesh('camera_diopter_knob', makeRoundedBox(0.042 * S, 0.024 * S, 0.010 * S, 2, 2.5), matMetal);
  diopterKnob.position.set(-0.045 * S, L.bodyCenterY - 0.045 * S, -L.bodyD * 0.5 - 0.016 * S);
  bodyGroup.add(diopterKnob);

  // 7. Top Deck Zoom Rocker, Cold Shoe & Corner Rivets
  const zoomRocker = markNamedPart(makeMesh(
    'camera_top_zoom_rocker',
    bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.026 * S, 0.11 * S, 0.008 * S, 2, 2.5)),
    matDarkMetal
  ));
  zoomRocker.position.set(-0.032 * S, L.bodyTopY + 0.032 * S, 0.09 * S);
  bodyGroup.add(zoomRocker);

  const coldShoe = markNamedPart(makeMesh(
    'camera_top_cold_shoe',
    bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.022 * S, 0.078 * S, 0.006 * S, 2, 2.5)),
    matDarkMetal
  ));
  coldShoe.position.set(0, L.bodyTopY + 0.030 * S, -0.055 * S);
  bodyGroup.add(coldShoe);

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`camera_top_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      rv.position.set(sx * (L.bodyW * 0.38), L.bodyTopY + 0.024 * S, sz * (L.bodyD * 0.40));
      bodyGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // 8. Structure Toggle: Square Matte Lens Hood & Vintage Top Movie Light Bar
  if (hasTopLightAndHood) {
    const hoodGeo = makeRecessedPanel(L.rLens * 2.45, L.rLens * 2.25, 0.078 * S, 0.018 * S, 0.058 * S, 0.008 * S, { upAxis: '+z' });
    const lensHood = markNamedPart(makeMesh('camera_matte_lens_hood', hoodGeo, matRubber));
    lensHood.position.set(0, L.lensCenterY, L.bodyD * 0.5 + L.lensLen + 0.026 * S);
    bodyGroup.add(lensHood);
    hoodGeo.dispose();

    const lampStem = makeMesh(
      'camera_lamp_mount_stem',
      bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.095 * S, 0.048 * S, 0.010 * S, 2, 2.5)),
      matMetal
    );
    lampStem.position.set(0, L.bodyTopY + 0.075 * S, -0.055 * S);
    bodyGroup.add(lampStem);

    const lampHousingGeo = makeRecessedPanel(0.24 * S, 0.125 * S, 0.115 * S, 0.018 * S, 0.052 * S, 0.012 * S, { upAxis: '+z' });
    const lampHousing = markNamedPart(makeMesh('camera_movie_light_housing', lampHousingGeo, matDarkMetal));
    lampHousing.position.set(0, L.bodyTopY + 0.165 * S, -0.042 * S);
    bodyGroup.add(lampHousing);
    lampHousingGeo.dispose();

    const lampBulb = markNamedPart(makeMesh(
      'camera_movie_light_bulb',
      makeRoundedBox(0.16 * S, 0.058 * S, 0.026 * S, 0.014 * S, 2, 2.3),
      matLampCore,
      false
    ));
    lampBulb.position.set(0, L.bodyTopY + 0.165 * S, -0.042 * S + 0.018 * S);
    bodyGroup.add(lampBulb);

    const lampGlass = makeMesh(
      'camera_movie_light_glass',
      makeRoundedBox(0.195 * S, 0.084 * S, 0.010 * S, 0.004 * S, 1, 2.5),
      matGlass,
      false
    );
    lampGlass.position.set(0, L.bodyTopY + 0.165 * S, -0.042 * S + 0.052 * S);
    bodyGroup.add(lampGlass);

    for (let i = -1; i <= 1; i++) {
      const fin = makeMesh(
        `camera_lamp_cooling_fin_${i + 2}`,
        makeRoundedBox(0.18 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5),
        matMetal
      );
      fin.position.set(0, L.bodyTopY + 0.165 * S + i * 0.028 * S, -0.042 * S - 0.062 * S);
      bodyGroup.add(fin);
    }
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.bodyW * 0.18, L.bodyCenterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.bodyTopY + (hasTopLightAndHood ? 0.23 * S : 0.042 * S), -0.055 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(bodyGroup, { name: 'col_camera_body', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(gripGroup, { name: 'col_camera_grip', type: 'box', parentNode: animGroup, layer: 'prop' });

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