// Asset: clockwork_super8_camera | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Hero vintage clockwork Super 8 cine camera with openable film bay, spinning brass gears, & optional twin-reel magazine.

export const meta = {
  id: 'clockwork_super8_camera',
  name: 'Clockwork Super 8 Camera',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'clockwork_mechanism', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'camera', 'super8', 'clockwork', 'steampunk', 'cinema', 'vintage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hinged Super 8 film cartridge bay for film packs or glowing relic modules',
    top_stack: 'Top cold-shoe accessory mount for cine lights, microphones, or small props',
    slot_1: 'Front lens hood aperture for optical filter effects or projection beams'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_ebony',
      options: ['brass_ebony', 'alpine_olive', 'crimson_cine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lensLength: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.22,
      max: 0.44,
      step: 0.03
    },
    hasTopReelUnit: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brass & Ebony Cine Hero',
      values: { colorway: 'brass_ebony', accentColor: '', lensLength: 0.32, hasTopReelUnit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Field Super 8',
      values: { colorway: 'alpine_olive', accentColor: '', lensLength: 0.22, hasTopReelUnit: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Studio Telephoto',
      values: { colorway: 'crimson_cine', accentColor: '', lensLength: 0.44, hasTopReelUnit: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Tally Open Bay',
      values: { colorway: 'brass_ebony', accentColor: '#00E5FF', lensLength: 0.35, hasTopReelUnit: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Director Crimson',
      values: { colorway: 'crimson_cine', accentColor: '#FF9E2C', lensLength: 0.38, hasTopReelUnit: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_brass_tripod',
    'super8_film_projector',
    'clockwork_clapperboard',
    'retro_reel_storage_case'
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
    makeCogPoints, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_ebony', 'alpine_olive', 'crimson_cine'], 'brass_ebony');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lensLength = clamp(options.lensLength, 0.22, 0.44, 0.32);
  const hasTopReelUnit = options.hasTopReelUnit !== undefined ? Boolean(options.hasTopReelUnit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, lensLength, hasTopReelUnit, openAmount, nightMode, scale: S
  });

  const PALETTES = {
    brass_ebony:  { body: '#343A44', leather: '#242220', brass: '#D4A24C', steel: '#8B96A4', glow: '#FF9E2C' },
    alpine_olive: { body: '#465A48', leather: '#4D3624', brass: '#CFA052', steel: '#7D8790', glow: '#FF6B4A' },
    crimson_cine: { body: '#8C323B', leather: '#2A2220', brass: '#E0B25A', steel: '#A6B2BE', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.brass_ebony;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.044 * S;
  const footW = 0.24 * S;
  const footD = 0.28 * S;
  const gripH = 0.26 * S;
  const gripW = 0.125 * S;
  const gripD = 0.165 * S;
  const bodyW = 0.27 * S;
  const bodyH = 0.41 * S;
  const bodyD = 0.62 * S;
  const bodyBotY = footH + gripH - 0.018 * S;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const topDeckH = 0.088 * S;
  const topDeckY = bodyBotY + bodyH + topDeckH * 0.5 - 0.012 * S;
  const lensLen = lensLength * S;
  const rLensBase = 0.115 * S;
  const rMainGear = 0.115 * S;
  const rPinionGear = 0.068 * S;
  const rReel = 0.125 * S;
  const rEyecup = 0.062 * S;

  const bayW = 0.068 * S;
  const bayH = bodyH * 0.68;
  const bayD = bodyD * 0.60;
  const bayRecess = 0.046 * S;
  const bayCenterX = bodyW * 0.5 + 0.024 * S;
  const bayCenterY = bodyCenterY - 0.012 * S;
  const bayCenterZ = -0.025 * S;
  const bayOuterX = bayCenterX + bayW * 0.5;
  const doorHingeZ = bayCenterZ - bayD * 0.5;

  const L = strictLayout({
    S, footH, footW, footD, gripH, gripW, gripD,
    bodyW, bodyH, bodyD, bodyBotY, bodyCenterY, topDeckH, topDeckY,
    lensLen, rLensBase, rMainGear, rPinionGear, rReel, rEyecup,
    bayW, bayH, bayD, bayRecess, bayCenterX, bayCenterY, bayCenterZ, bayOuterX, doorHingeZ,
    hasTopReelUnit
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);

  const matBody = makeMat('mat_cam_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, hdrClearcoat: 0.35, microKind: 'panel_lines'
  });
  const matLeather = makeMat('mat_cam_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.82, metalness: 0.02, microKind: 'leather'
  });
  const matBrass = makeMat('mat_cam_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_cam_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matDarkMetal = makeMat('mat_cam_dark_metal', 'metal_hardware', {
    color: '#2B313B', roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_cam_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLensCore = makeMat('mat_cam_lens_core', 'emissive_core', {
    color: '#173A5E', roughness: 0.10, metalness: 0.35,
    emissive: '#1D5E96', emissiveIntensity: nightMode ? 0.55 : 0.14,
    dayEmissive: '#1D5E96', dayEmissiveIntensity: 0.14,
    nightEmissive: '#2882CC', nightEmissiveIntensity: 0.55
  });
  const matGlow = makeMat('mat_cam_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_ebony;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
    if (matByName.mat_cam_leather) matByName.mat_cam_leather.color.set(p.leather);
    if (matByName.mat_cam_brass) matByName.mat_cam_brass.color.set(p.brass);
    if (matByName.mat_cam_steel) matByName.mat_cam_steel.color.set(p.steel);
    if (matByName.mat_cam_lens_core) {
      setDayEmissive(matByName.mat_cam_lens_core, '#1D5E96', 0.14);
      setNightEmissive(matByName.mat_cam_lens_core, '#2882CC', 0.55);
    }
    if (matByName.mat_cam_glow) {
      matByName.mat_cam_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cam_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_cam_glow, gHex, 1.45);
    }
  });

  // ---- 1. Tripod Baseplate & Sculpted Pistol Grip ----
  const footBase = markNamedPart(makeMesh('camera_tripod_foot', makeRoundedBox(L.footW, L.footH, L.footD, 0.016 * S, 2, smooth), matLeather));
  footBase.position.set(0, L.footH * 0.5, 0.02 * S);
  const footBrassRim = makeMesh('camera_foot_rim', bakeConvexEdgeHighlight(makeRoundedBox(L.footW * 0.88, 0.020 * S, L.footD * 0.88, 0.008 * S, 2, 2.6)), matBrass);
  footBrassRim.position.set(0, L.footH + 0.006 * S, 0.02 * S);
  animGroup.add(footBase, footBrassRim);

  const gripMesh = markNamedPart(makeMesh('camera_pistol_grip', makeRoundedBox(L.gripW, L.gripH, L.gripD, 0.036 * S, 3, 2.35, 1.08), matLeather));
  gripMesh.position.set(0, L.footH + L.gripH * 0.5, 0.02 * S);
  const gripCollar = makeMesh('camera_grip_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.gripW + 0.036 * S, 0.044 * S, L.gripD + 0.044 * S, 0.012 * S, 2, 2.6)), matBrass);
  gripCollar.position.set(0, L.bodyBotY - 0.006 * S, 0.02 * S);
  animGroup.add(gripMesh, gripCollar);

  const gripBandGeo = makeRoundedBox(L.gripW + 0.014 * S, 0.022 * S, L.gripD + 0.014 * S, 0.008 * S, 2, 2.5);
  for (const [idx, gy] of [0.34, 0.58, 0.78].entries()) {
    const band = makeMesh(`camera_grip_rib_${idx + 1}`, gripBandGeo, matDarkMetal);
    band.position.set(0, L.footH + L.gripH * gy, 0.02 * S);
    animGroup.add(band);
  }
  gripBandGeo.dispose();

  const triggerGuard = makeMesh('camera_trigger_guard', makeBeveledExtrude(
    [[-0.015 * S, 0.055 * S], [0.068 * S, 0.055 * S], [0.072 * S, -0.055 * S], [-0.015 * S, -0.055 * S], [-0.015 * S, -0.036 * S], [0.048 * S, -0.036 * S], [0.046 * S, 0.036 * S], [-0.015 * S, 0.036 * S]],
    0.046 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ), matBrass);
  triggerGuard.position.set(0, L.bodyBotY - 0.072 * S, 0.02 * S + L.gripD * 0.5 - 0.006 * S);
  animGroup.add(triggerGuard);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.bodyBotY - 0.032 * S, 0.02 * S + L.gripD * 0.5 + 0.010 * S], {
    role: 'trigger_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-24, 0] }
  }));
  const triggerMesh = makeMesh('camera_shutter_trigger', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.068 * S, 0.026 * S, 0.009 * S, 2, 2.5)), matGlow, false);
  triggerMesh.position.set(0, -0.034 * S, 0.016 * S);
  leverPivot.add(triggerMesh);

  // ---- 2. Main Camera Chassis, Front Faceplate & Top Deck ----
  const bodyMesh = markNamedPart(makeMesh('camera_main_body', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.042 * S, 3, smooth), matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.018 * S, L.bodyH + 0.014 * S, 0.044 * S, 0.014 * S, 2, 2.55));
  const frontBezel = makeMesh('camera_front_bezel', trimBandGeo, matBrass);
  frontBezel.position.set(0, L.bodyCenterY, L.bodyD * 0.5 - 0.028 * S);
  const rearBezel = makeMesh('camera_rear_bezel', trimBandGeo, matBrass);
  rearBezel.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 + 0.028 * S);
  animGroup.add(frontBezel, rearBezel);
  trimBandGeo.dispose();

  const frontPlate = makeMesh('camera_front_faceplate', makeRoundedBox(L.bodyW * 0.84, L.bodyH * 0.84, 0.026 * S, 0.012 * S, 2, 2.6), matSteel);
  frontPlate.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(frontPlate);

  const topDeck = markNamedPart(makeMesh('camera_top_deck', makeRoundedBox(L.bodyW * 0.88, L.topDeckH, L.bodyD * 0.88, 0.024 * S, 3, smooth), matSteel));
  topDeck.position.set(0, L.topDeckY, -0.01 * S);
  animGroup.add(topDeck);

  // Top cold-shoe rail + spring-tension dial + tally LED
  const coldShoeY = L.topDeckY + L.topDeckH * 0.5;
  const coldShoe = makeMesh('camera_cold_shoe', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.13 * S, 0.006 * S, 2, 2.6)), matBrass);
  coldShoe.position.set(0, coldShoeY + 0.008 * S, 0.14 * S);
  animGroup.add(coldShoe);

  const tallyBezel = makeMesh('camera_tally_bezel', makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.016 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
  ], 14), matBrass);
  tallyBezel.position.set(-0.068 * S, coldShoeY - 0.004 * S, 0.21 * S);
  const tallyLamp = makeMesh('camera_tally_led', new THREE.SphereGeometry(0.016 * S, 10, 8), matGlow, false);
  tallyLamp.position.set(-0.068 * S, coldShoeY + 0.020 * S, 0.21 * S);
  animGroup.add(tallyBezel, tallyLamp);

  const dialBezel = markNamedPart(makeMesh('camera_tension_dial_bezel', makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.058 * S, 0.018 * S], [0.050 * S, 0.026 * S], [0, 0.026 * S]
  ], 18), matBrass));
  dialBezel.position.set(0.058 * S, coldShoeY - 0.004 * S, 0.20 * S);
  animGroup.add(dialBezel);

  const matDialDecal = makeCanvasDecal('mat_cam_tension_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F0DF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2620';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.31, h * 0.5 + Math.sin(a) * h * 0.31);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.40, h * 0.5 + Math.sin(a) * h * 0.40);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B2620';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('18 FPS', w * 0.5, h * 0.78, w * 0.60);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.05 });
  mountSurfaceDecal('camera_tension_dial_face', dialBezel, matDialDecal, [0.088 * S, 0.088 * S], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // ---- 3. Optional Top Twin-Reel Clockwork Film Magazine (Structure Knob) ----
  let topStackY = coldShoeY + 0.020 * S;
  let topStackZ = 0.14 * S;
  if (L.hasTopReelUnit) {
    const magBridgeH = 0.064 * S;
    const magBridge = markNamedPart(makeMesh('camera_reel_bridge', makeRoundedBox(0.14 * S, magBridgeH, 0.38 * S, 0.018 * S, 2, smooth), matBrass));
    magBridge.position.set(0, coldShoeY + magBridgeH * 0.5 - 0.008 * S, -0.08 * S);
    animGroup.add(magBridge);

    const reelGeo = makeLatheProfile([
      [0, -0.044 * S], [L.rReel, -0.044 * S], [L.rReel, -0.030 * S],
      [L.rReel * 0.72, -0.026 * S], [L.rReel * 0.72, 0.026 * S],
      [L.rReel, 0.030 * S], [L.rReel, 0.044 * S], [0, 0.044 * S]
    ], 22);
    const hubGeo = makeLatheProfile([
      [0, -0.052 * S], [0.036 * S, -0.052 * S], [0.042 * S, -0.044 * S],
      [0.042 * S, 0.044 * S], [0.036 * S, 0.052 * S], [0, 0.052 * S]
    ], 14);

    const reelY = coldShoeY + magBridgeH + L.rReel * 0.74;
    for (const [rIdx, rz] of [-0.21 * S, 0.05 * S].entries()) {
      const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${rIdx + 1}_pivot`, animGroup, [0, reelY, rz], {
        role: 'film_reel_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
      }));
      const reelMesh = makeMesh(`camera_top_reel_${rIdx + 1}`, reelGeo, matDarkMetal);
      reelMesh.rotation.z = Math.PI * 0.5;
      const hubMesh = makeMesh(`camera_top_reel_hub_${rIdx + 1}`, hubGeo, matBrass);
      hubMesh.rotation.z = Math.PI * 0.5;
      reelPivot.add(reelMesh, hubMesh);

      const post = makeStrutBetween(`camera_reel_strut_${rIdx + 1}`, [0, coldShoeY + 0.02 * S, rz], [0, reelY, rz], [0.026 * S, 0.022 * S], matBrass, { embed: 0.015 * S, parent: animGroup });
      post.castShadow = true;
    }
    reelGeo.dispose();
    hubGeo.dispose();

    topStackY = reelY + L.rReel + 0.01 * S;
    topStackZ = -0.08 * S;
  }

  // ---- 4. Front Zoom Lens Assembly & Light Meter (+Z Face) ----
  const lensY = L.bodyCenterY - 0.02 * S;
  const lensStartZ = L.bodyD * 0.5 + 0.010 * S;
  const lensProfile = [
    [0, 0],
    [L.rLensBase * 1.12, 0],
    [L.rLensBase * 1.12, 0.036 * S],
    [L.rLensBase * 0.94, 0.044 * S],
    [L.rLensBase * 0.94, L.lensLen * 0.42],
    [L.rLensBase * 0.84, L.lensLen * 0.46],
    [L.rLensBase * 0.84, L.lensLen * 0.82],
    [L.rLensBase * 0.98, L.lensLen * 0.94],
    [L.rLensBase * 0.96, L.lensLen],
    [L.rLensBase * 0.78, L.lensLen],
    [L.rLensBase * 0.74, L.lensLen * 0.86],
    [0, L.lensLen * 0.86]
  ];
  const lensBarrel = markNamedPart(makeMesh('camera_zoom_lens', makeLatheProfile(lensProfile, 24), matDarkMetal));
  lensBarrel.rotation.x = Math.PI * 0.5;
  lensBarrel.position.set(0, lensY, lensStartZ);
  animGroup.add(lensBarrel);

  const focusRingGeo = makeLatheProfile([
    [0, 0], [L.rLensBase * 1.01, 0], [L.rLensBase * 1.04, 0.012 * S],
    [L.rLensBase * 1.04, 0.052 * S], [L.rLensBase * 1.01, 0.064 * S], [0, 0.064 * S]
  ], 24);
  const focusRing = markNamedPart(makeMesh('camera_focus_ring', focusRingGeo, matBrass));
  focusRing.rotation.x = Math.PI * 0.5;
  focusRing.position.set(0, lensY, lensStartZ + L.lensLen * 0.24);
  animGroup.add(focusRing);
  focusRingGeo.dispose();

  const lensCore = makeMesh('camera_lens_backing', new THREE.CylinderGeometry(L.rLensBase * 0.72, L.rLensBase * 0.72, 0.018 * S, 20), matLensCore, false);
  lensCore.rotation.x = Math.PI * 0.5;
  lensCore.position.set(0, lensY, lensStartZ + L.lensLen * 0.86);
  const lensGlass = makeMesh('camera_lens_glass', new THREE.SphereGeometry(L.rLensBase * 0.74, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.36), matGlass, false);
  lensGlass.rotation.x = Math.PI * 0.5;
  lensGlass.position.set(0, lensY, lensStartZ + L.lensLen * 0.62);
  animGroup.add(lensCore, lensGlass);

  // Front Photocell & Viewfinder Objective
  const meterY = L.bodyCenterY + L.bodyH * 0.30;
  const meterHousing = makeMesh('camera_light_meter', makeRecessedPanel(0.11 * S, 0.062 * S, 0.036 * S, 0.014 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' }), matBrass);
  meterHousing.position.set(0, meterY, L.bodyD * 0.5 + 0.014 * S);
  const meterCell = makeMesh('camera_light_meter_cell', makeRoundedBox(0.068 * S, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlow, false);
  meterCell.position.set(0, meterY, L.bodyD * 0.5 + 0.018 * S);
  animGroup.add(meterHousing, meterCell);

  const vfFrontBezel = makeMesh('camera_vf_front_bezel', makeRoundedBox(0.088 * S, 0.064 * S, 0.038 * S, 0.014 * S, 2, 2.5), matBrass);
  vfFrontBezel.position.set(0, L.topDeckY + 0.004 * S, L.bodyD * 0.44 + 0.004 * S);
  const vfFrontGlass = makeMesh('camera_vf_front_glass', makeRoundedBox(0.062 * S, 0.042 * S, 0.010 * S, 0.004 * S, 1, 2.5), matGlass, false);
  vfFrontGlass.position.set(0, L.topDeckY + 0.004 * S, L.bodyD * 0.44 + 0.022 * S);
  animGroup.add(vfFrontBezel, vfFrontGlass);

  // ---- 5. Rear Viewfinder Eyecup & Exposure Window (-Z Face) ----
  const eyecupGeo = makeLatheProfile([
    [0, 0], [L.rEyecup * 0.62, 0], [L.rEyecup * 0.66, 0.038 * S],
    [L.rEyecup * 1.02, 0.082 * S], [L.rEyecup * 0.92, 0.092 * S],
    [L.rEyecup * 0.54, 0.068 * S], [0, 0.068 * S]
  ], 18);
  const eyecup = markNamedPart(makeMesh('camera_rear_eyecup', eyecupGeo, matLeather));
  eyecup.rotation.x = -Math.PI * 0.5;
  eyecup.position.set(0, L.topDeckY, -L.bodyD * 0.44);
  animGroup.add(eyecup);
  eyecupGeo.dispose();

  const diopterRing = makeMesh('camera_diopter_ring', makeLatheProfile([
    [0, 0], [L.rEyecup * 0.74, 0], [L.rEyecup * 0.74, 0.026 * S], [0, 0.026 * S]
  ], 16), matBrass);
  diopterRing.rotation.x = -Math.PI * 0.5;
  diopterRing.position.set(0, L.topDeckY, -L.bodyD * 0.44 + 0.006 * S);
  animGroup.add(diopterRing);

  const rearPanel = makeMesh('camera_rear_meter_bay', makeRecessedPanel(L.bodyW * 0.66, L.bodyH * 0.52, 0.036 * S, 0.018 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }), matDarkMetal);
  rearPanel.position.set(0, L.bodyCenterY - 0.02 * S, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);

  const matRearPlate = makeCanvasDecal('mat_cam_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CHRONO-8', w * 0.5, h * 0.38, w * 0.78);
    ctx2d.fillStyle = '#E8DFCC';
    ctx2d.font = '26px sans-serif';
    ctx2d.fillText('SPRING DRIVE · NO. 084', w * 0.5, h * 0.68, w * 0.80);
  }, { width: 384, height: 256, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('camera_rear_serial_plate', rearPanel, matRearPlate, [L.bodyW * 0.46, L.bodyH * 0.30], {
    face: '-z', surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.020 * S, parent: animGroup
  });

  // ---- 6. Left Side (+X): Recessed Film Cartridge Bay & Hinged Door ----
  const filmBay = markNamedPart(makeMesh('camera_film_bay', makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.024 * S, L.bayRecess, 0.008 * S, { upAxis: '+x' }), matDarkMetal));
  filmBay.position.set(L.bayCenterX, L.bayCenterY, L.bayCenterZ);
  animGroup.add(filmBay);

  const cartMesh = markNamedPart(makeMesh('camera_super8_cartridge', makeRoundedBox(0.032 * S, L.bayH * 0.72, L.bayD * 0.74, 0.010 * S, 2, 2.5), matLeather));
  cartMesh.position.set(L.bayOuterX - L.bayRecess + 0.020 * S, L.bayCenterY, L.bayCenterZ);
  const cartHub = makeMesh('camera_cartridge_hub', makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.016 * S], [0.022 * S, 0.022 * S], [0, 0.022 * S]
  ], 16), matBrass);
  cartHub.rotation.z = -Math.PI * 0.5;
  cartHub.position.set(L.bayOuterX - L.bayRecess + 0.032 * S, L.bayCenterY, L.bayCenterZ - 0.03 * S);
  animGroup.add(cartMesh, cartHub);

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.bayOuterX, L.bayCenterY, L.doorHingeZ], {
    role: 'film_bay_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [0, 95] }, defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.38, 0] });

  const doorPanel = markNamedPart(makeMesh('camera_film_door', makeRoundedBox(0.028 * S, L.bayH + 0.012 * S, L.bayD + 0.014 * S, 0.010 * S, 2, smooth), matBody));
  doorPanel.position.set(0.014 * S, 0, L.bayD * 0.5);
  const doorLatch = makeMesh('camera_door_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.026 * S, 0.006 * S, 2, 2.6)), matBrass);
  doorLatch.position.set(0.022 * S, 0, L.bayD - 0.010 * S);
  const doorHingePin = makeMesh('camera_door_hinge_pin', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, L.bayH * 0.72, 10), matBrass);
  doorHingePin.position.set(0.004 * S, 0, 0);
  doorLOffset.add(doorPanel, doorLatch, doorHingePin);

  const matDoorDecal = makeCanvasDecal('mat_cam_door_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SUPER 8', w * 0.5, h * 0.44, w * 0.80);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(w * 0.16, h * 0.56, w * 0.68, 12);
    ctx2d.fillStyle = '#F5EDE0';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('CLOCKWORK CINE', w * 0.5, h * 0.78, w * 0.80);
  }, { width: 512, height: 320, roughness: 0.30, metalness: 0.22 });
  mountSurfaceDecal('camera_door_spec_badge', doorPanel, matDoorDecal, [L.bayD * 0.76, L.bayH * 0.64], {
    face: '+x', surfaceOffset: 0.0045 * S, parent: doorLOffset
  });

  // ---- 7. Right Side (-X): Exposed Clockwork Gear Train & Wind-Up Key ----
  const mechBayX = -L.bodyW * 0.5 - 0.016 * S;
  const mechBay = markNamedPart(makeMesh('camera_clockwork_bay', makeRecessedPanel(0.056 * S, L.bodyH * 0.72, L.bodyD * 0.66, 0.022 * S, 0.036 * S, 0.008 * S, { upAxis: '-x' }), matDarkMetal));
  mechBay.position.set(mechBayX, L.bodyCenterY, -0.01 * S);
  animGroup.add(mechBay);

  const gearX = mechBayX - 0.014 * S;
  const gearMainPivot = markNamedPart(mountPivotAtLocal('gear_main_pivot', animGroup, [gearX, L.bodyCenterY + 0.02 * S, -0.06 * S], {
    role: 'clockwork_mainspring', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));

  const mainCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(14, L.rMainGear, L.rMainGear * 0.78, 0.48),
    0.026 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const mainCog = makeMesh('camera_mainspring_gear', mainCogGeo, matBrass);
  gearMainPivot.add(mainCog);
  mainCogGeo.dispose();

  const keyStem = makeMesh('camera_wind_key_stem', makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.020 * S, 0.064 * S], [0, 0.064 * S]
  ], 14), matBrass);
  keyStem.rotation.z = Math.PI * 0.5;
  keyStem.position.set(0, 0, 0);
  const keyWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.088 * S, -0.028 * S], [-0.032 * S, -0.044 * S], [0.032 * S, -0.044 * S], [0.088 * S, -0.028 * S],
     [0.094 * S, 0.028 * S], [0.032 * S, 0.044 * S], [-0.032 * S, 0.044 * S], [-0.094 * S, 0.028 * S]],
    0.020 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const keyWing = markNamedPart(makeMesh('camera_wind_key_bow', keyWingGeo, matBrass));
  keyWing.position.set(-0.068 * S, 0, 0);
  gearMainPivot.add(keyStem, keyWing);
  keyWingGeo.dispose();

  const gearEscPivot = markNamedPart(mountPivotAtLocal('gear_escapement_pivot', animGroup, [gearX, L.bodyCenterY - 0.055 * S, 0.115 * S], {
    role: 'clockwork_escapement', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: -36, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));
  const escCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, L.rPinionGear, L.rPinionGear * 0.74, 0.46),
    0.024 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const escCog = makeMesh('camera_escapement_gear', escCogGeo, matSteel);
  const jewelBearing = makeMesh('camera_jewel_bearing', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0))), matGlow, false);
  jewelBearing.position.set(-0.018 * S, 0, 0);
  gearEscPivot.add(escCog, jewelBearing);
  escCogGeo.dispose();

  // ---- 8. Tertiary Hardware: Corner Rivets & Brass Strap Lug ----
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sy of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rR = makeMesh(`camera_rivet_r_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rR.position.set(-L.bodyW * 0.5 - 0.005 * S, L.bodyCenterY + sy * (L.bodyH * 0.40), sz * (L.bodyD * 0.42));
      animGroup.add(rR);
    }
  }
  rivetGeo.dispose();

  const strapLug = makeMesh('camera_strap_lug', new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 14), matBrass);
  strapLug.rotation.y = Math.PI * 0.5;
  strapLug.position.set(-L.bodyW * 0.5 - 0.012 * S, L.bodyCenterY + L.bodyH * 0.34, -L.bodyD * 0.34);
  animGroup.add(strapLug);

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [L.bayOuterX - L.bayRecess * 0.4, L.bayCenterY, L.bayCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topStackY, topStackZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, lensY, lensStartZ + L.lensLen + 0.01 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(animGroup, { name: 'col_camera_body', type: 'box', parentNode: animGroup, layer: 'prop' });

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