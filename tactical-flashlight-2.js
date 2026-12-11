// Asset: tactical_flashlight | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Chunky stylized tactical & camp flashlight with sliding thumb switch, parabolic reflector, anti-roll bezel & paracord lanyard.

export const meta = {
  id: 'tactical_flashlight',
  name: 'Tactical Camp Flashlight',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'handheld_tool', 'light_emitter', 'customizable_colorway'],
  sceneTags: ['flashlight', 'torch', 'lamp', 'lighting', 'camping', 'tactical', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Mid-barrel ergonomic rubber grip center for character hand attachment',
    muzzle_fx: 'Front lens apex for volumetric beam cone or glare VFX attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'expedition_yellow',
      options: ['expedition_yellow', 'tactical_matte', 'rescue_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.20,
      max: 0.36,
      step: 0.02
    },
    hasAntiRollBezel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWristLanyard: {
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
      min: 0.8,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Expedition Camp Flashlight',
      values: { colorway: 'expedition_yellow', accentColor: '', bodyLength: 0.28, hasAntiRollBezel: true, hasWristLanyard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket EDC Mini Light',
      values: { colorway: 'tactical_matte', accentColor: '', bodyLength: 0.20, hasAntiRollBezel: false, hasWristLanyard: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Patrol Spotlight',
      values: { colorway: 'rescue_red', accentColor: '', bodyLength: 0.36, hasAntiRollBezel: true, hasWristLanyard: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Searchlight Active',
      values: { colorway: 'tactical_matte', accentColor: '#00E5FF', bodyLength: 0.30, hasAntiRollBezel: true, hasWristLanyard: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Rescue Work Lamp',
      values: { colorway: 'rescue_red', accentColor: '#FF9E2C', bodyLength: 0.24, hasAntiRollBezel: false, hasWristLanyard: true, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'camping_lantern',
    'headlamp_gear',
    'signal_flare_tube',
    'battery_power_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    inferSpatialPropRoleProfile, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['expedition_yellow', 'tactical_matte', 'rescue_red'], 'expedition_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.20, 0.36, 0.28);
  const hasAntiRollBezel = options.hasAntiRollBezel !== undefined ? Boolean(options.hasAntiRollBezel) : true;
  const hasWristLanyard = options.hasWristLanyard !== undefined ? Boolean(options.hasWristLanyard) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasAntiRollBezel, hasWristLanyard, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    expedition_yellow: { body: '#E8A825', dark: '#363D47', rubber: '#262B33', steel: '#C2CCD6', accent: '#FF6B2B', lanyard: '#3B8C5A', led: '#FFF2C2' },
    tactical_matte:    { body: '#434C59', dark: '#292F38', rubber: '#1F242B', steel: '#9BA8B6', accent: '#00C8FF', lanyard: '#5A6350', led: '#DDF6FF' },
    rescue_red:        { body: '#C93B4B', dark: '#343A44', rubber: '#242930', steel: '#CCD4DC', accent: '#FFB833', lanyard: '#E2C285', led: '#FFE9B8' }
  };
  const pal = PALETTES[colorway] || PALETTES.expedition_yellow;
  const ledHex = resolveHex(accentColor, pal.led);
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const barrelLen = bodyLength * S;
  const rBarrel = 0.036 * S;
  const rHead = 0.064 * S;
  const rTail = 0.041 * S;
  const rLens = 0.052 * S;
  const rCord = 0.0055 * S;
  const headLen = 0.086 * S;
  const tailLen = 0.046 * S;
  const centerY = rHead + 0.012 * S;
  const zBarrelBack = -barrelLen * 0.5;
  const zBarrelFront = barrelLen * 0.5;
  const zTailBack = zBarrelBack - tailLen;
  const zHeadBack = zBarrelFront - 0.014 * S;
  const zHeadFront = zHeadBack + headLen;
  const switchStroke = 0.018 * S;

  const L = strictLayout({
    S, barrelLen, rBarrel, rHead, rTail, rLens, rCord,
    headLen, tailLen, centerY, zBarrelBack, zBarrelFront,
    zTailBack, zHeadBack, zHeadFront, switchStroke
  });

  const matBody = makeMat('mat_fl_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.45,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matDarkMetal = makeMat('mat_fl_dark_metal', 'secondary_trim', {
    color: pal.dark, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_fl_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_fl_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_fl_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.44, metalness: 0.08
  });
  const matLanyard = makeMat('mat_fl_lanyard', 'cloth_accent', {
    color: pal.lanyard, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matReflector = makeMat('mat_fl_reflector', 'metal_hardware', {
    color: '#E6EEF5', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGlass = makeMat('mat_fl_glass', 'glass_clear', {
    color: '#CBEBFF', roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.32, depthWrite: false
  });
  const matLedCore = makeMat('mat_fl_led_core', 'emissive_core', {
    color: ledHex, roughness: 0.10, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matStatusDecal = makeCanvasDecal('mat_fl_status_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181D24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B5563';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    const barColors = ['#3FB950', '#3FB950', '#58D68D', '#F2B83B'];
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = barColors[i];
      ctx2d.fillRect(26 + i * 52, 26, 38, 34);
    }
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('1200 LM', w * 0.5, 102, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.24, metalness: 0.10, transparent: false,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.12,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85, nightUseAccent: true
  });

  const matSideDecal = makeCanvasDecal('mat_fl_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232932';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFB833';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MK-IV', 22, 46, 110);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('IP68 LED', 22, 82, 130);
    ctx2d.fillStyle = '#FF6B2B';
    ctx2d.beginPath();
    ctx2d.moveTo(208, 22);
    ctx2d.lineTo(186, 56);
    ctx2d.lineTo(204, 56);
    ctx2d.lineTo(190, 92);
    ctx2d.lineTo(226, 48);
    ctx2d.lineTo(208, 48);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.20, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.expedition_yellow;
    const gLed = rHex(applied.accentColor, p.led);
    const gAcc = rHex(applied.accentColor, p.accent);
    if (matByName.mat_fl_body) matByName.mat_fl_body.color.set(p.body);
    if (matByName.mat_fl_dark_metal) matByName.mat_fl_dark_metal.color.set(p.dark);
    if (matByName.mat_fl_rubber) matByName.mat_fl_rubber.color.set(p.rubber);
    if (matByName.mat_fl_steel) matByName.mat_fl_steel.color.set(p.steel);
    if (matByName.mat_fl_accent) matByName.mat_fl_accent.color.set(gAcc);
    if (matByName.mat_fl_lanyard) matByName.mat_fl_lanyard.color.set(p.lanyard);
    if (matByName.mat_fl_led_core) {
      matByName.mat_fl_led_core.color.set(gLed);
      setDayEmissive(matByName.mat_fl_led_core, gLed, 0.30);
      setNightEmissive(matByName.mat_fl_led_core, gLed, 1.65);
    }
    if (matByName.mat_fl_status_decal) {
      setDayEmissive(matByName.mat_fl_status_decal, '#3FB950', 0.12);
      setNightEmissive(matByName.mat_fl_status_decal, gLed, 0.85);
    }
  });

  // 1. Primary Barrel (Watertight Lathe along +Z)
  const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.zBarrelBack],
    [L.rBarrel * 0.96, L.zBarrelBack],
    [L.rBarrel * 1.03, L.zBarrelBack + 0.016 * S],
    [L.rBarrel * 0.98, L.zBarrelBack + 0.030 * S],
    [L.rBarrel * 0.96, L.zBarrelFront - 0.036 * S],
    [L.rBarrel * 1.06, L.zBarrelFront - 0.018 * S],
    [L.rBarrel * 1.12, L.zBarrelFront],
    [0, L.zBarrelFront]
  ], 24), 0.10);
  const barrelMesh = markNamedPart(makeMesh('flashlight_barrel', barrelGeo, matBody));
  barrelMesh.rotation.x = Math.PI * 0.5;
  barrelMesh.position.set(0, L.centerY, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // 2. Sculpted Rubber Grip Sleeve (Stepped > 6mm proud of inner barrel)
  const gripZ0 = L.zBarrelBack + 0.032 * S;
  const gripZ1 = L.zBarrelFront - 0.044 * S;
  const gripSpan = Math.max(0.06 * S, gripZ1 - gripZ0);
  const gripPairs = [[0, gripZ0], [L.rBarrel * 1.04, gripZ0], [L.rBarrel + 0.007 * S, gripZ0 + 0.008 * S]];
  const ribCount = 5;
  for (let i = 0; i < ribCount; i++) {
    const t0 = (i + 0.18) / ribCount;
    const t1 = (i + 0.50) / ribCount;
    const t2 = (i + 0.82) / ribCount;
    gripPairs.push([L.rBarrel + 0.0085 * S, gripZ0 + gripSpan * t0]);
    gripPairs.push([L.rBarrel + 0.0055 * S, gripZ0 + gripSpan * t1]);
    gripPairs.push([L.rBarrel + 0.0085 * S, gripZ0 + gripSpan * t2]);
  }
  gripPairs.push([L.rBarrel + 0.007 * S, gripZ1 - 0.008 * S], [L.rBarrel * 1.04, gripZ1], [0, gripZ1]);
  const gripGeo = makeLatheProfile(gripPairs, 24);
  const gripMesh = markNamedPart(makeMesh('flashlight_grip_sleeve', gripGeo, matRubber));
  gripMesh.rotation.x = Math.PI * 0.5;
  gripMesh.position.set(0, L.centerY, 0);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // 3. Flared Head Housing & Bezel Lip
  const headGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.zHeadBack],
    [L.rBarrel * 1.08, L.zHeadBack],
    [L.rBarrel * 1.24, L.zHeadBack + 0.018 * S],
    [L.rHead * 0.94, L.zHeadBack + 0.042 * S],
    [L.rHead, L.zHeadBack + 0.056 * S],
    [L.rHead, L.zHeadFront - 0.008 * S],
    [L.rHead * 0.96, L.zHeadFront],
    [L.rLens * 0.98, L.zHeadFront],
    [L.rLens * 0.96, L.zHeadFront - 0.022 * S],
    [0, L.zHeadFront - 0.022 * S]
  ], 28), 0.12);
  const headMesh = markNamedPart(makeMesh('flashlight_head_housing', headGeo, matBody));
  headMesh.rotation.x = Math.PI * 0.5;
  headMesh.position.set(0, L.centerY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  // 4. Cooling Fin Collars around Neck Transition
  for (let i = 0; i < 3; i++) {
    const zFin = L.zHeadBack + (0.016 + i * 0.011) * S;
    const rFin = L.rBarrel * (1.28 + i * 0.16);
    const finGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.004 * S], [rFin * 0.85, -0.004 * S], [rFin, -0.0025 * S],
      [rFin, 0.0025 * S], [rFin * 0.85, 0.004 * S], [0, 0.004 * S]
    ], 20), 0.12);
    const finMesh = makeMesh(`flashlight_cooling_fin_${i + 1}`, finGeo, matDarkMetal);
    finMesh.rotation.x = Math.PI * 0.5;
    finMesh.position.set(0, L.centerY, zFin);
    animGroup.add(finMesh);
    finGeo.dispose();
  }

  // 5. Parabolic Reflector Dish, LED Emitter Core & Convex Optical Lens
  const reflGeo = makeLatheProfile([
    [0, L.zHeadFront - 0.032 * S],
    [0.016 * S, L.zHeadFront - 0.030 * S],
    [0.032 * S, L.zHeadFront - 0.020 * S],
    [L.rLens * 0.94, L.zHeadFront - 0.007 * S],
    [L.rLens * 0.92, L.zHeadFront - 0.012 * S],
    [0.014 * S, L.zHeadFront - 0.034 * S],
    [0, L.zHeadFront - 0.034 * S]
  ], 24);
  const reflMesh = markNamedPart(makeMesh('flashlight_reflector_dish', reflGeo, matReflector));
  reflMesh.rotation.x = Math.PI * 0.5;
  reflMesh.position.set(0, L.centerY, 0);
  animGroup.add(reflMesh);
  reflGeo.dispose();

  const ledBaseGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  const ledBase = makeMesh('flashlight_led_emitter', ledBaseGeo, matSteel, false);
  ledBase.position.set(0, L.centerY, L.zHeadFront - 0.026 * S);
  animGroup.add(ledBase);
  ledBaseGeo.dispose();

  const ledDomeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 1)));
  const ledDome = markNamedPart(makeMesh('flashlight_led_dome', ledDomeGeo, matLedCore, false));
  ledDome.scale.set(1, 1, 0.72);
  ledDome.position.set(0, L.centerY, L.zHeadFront - 0.021 * S);
  animGroup.add(ledDome);
  ledDomeGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, -0.003 * S], [L.rLens * 0.95, -0.002 * S],
    [L.rLens * 0.95, 0.002 * S], [L.rLens * 0.55, 0.0055 * S], [0, 0.0065 * S]
  ], 24);
  const lensMesh = markNamedPart(makeMesh('flashlight_lens_glass', lensGeo, matGlass, false));
  lensMesh.rotation.x = Math.PI * 0.5;
  lensMesh.position.set(0, L.centerY, L.zHeadFront - 0.004 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rLens * 0.96, 0.0045 * S, 8, 24);
  const gasketMesh = makeMesh('flashlight_lens_gasket', gasketGeo, matAccent);
  gasketMesh.position.set(0, L.centerY, L.zHeadFront - 0.002 * S);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // 6. Tailcap & Recessed Rubber Boot (Back 3/4 Polish)
  const tailGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.zTailBack + 0.006 * S],
    [L.rTail * 0.62, L.zTailBack + 0.006 * S],
    [L.rTail * 0.86, L.zTailBack],
    [L.rTail, L.zTailBack + 0.008 * S],
    [L.rTail, L.zBarrelBack + 0.006 * S],
    [L.rBarrel * 1.02, L.zBarrelBack + 0.012 * S],
    [0, L.zBarrelBack + 0.012 * S]
  ], 24), 0.12);
  const tailMesh = markNamedPart(makeMesh('flashlight_tailcap', tailGeo, matDarkMetal));
  tailMesh.rotation.x = Math.PI * 0.5;
  tailMesh.position.set(0, L.centerY, 0);
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const tailBtnGeo = makeLatheProfile([
    [0, L.zTailBack - 0.006 * S],
    [L.rTail * 0.44, L.zTailBack - 0.005 * S],
    [L.rTail * 0.52, L.zTailBack + 0.002 * S],
    [L.rTail * 0.52, L.zTailBack + 0.010 * S],
    [0, L.zTailBack + 0.010 * S]
  ], 18);
  const tailBtn = markNamedPart(makeMesh('flashlight_tail_button', tailBtnGeo, matRubber));
  tailBtn.rotation.x = Math.PI * 0.5;
  tailBtn.position.set(0, L.centerY, 0);
  animGroup.add(tailBtn);
  tailBtnGeo.dispose();

  // 7. Top Control Saddle, Prismatic Thumb Switch & Battery Decal
  const saddleZ = L.zBarrelFront - 0.048 * S;
  const saddleY = L.centerY + L.rBarrel * 0.92;
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.026 * S, 0.092 * S, 0.008 * S, 2, 2.45));
  const saddleMesh = markNamedPart(makeMesh('flashlight_switch_housing', saddleGeo, matDarkMetal));
  saddleMesh.position.set(0, saddleY, saddleZ);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  const switchPivot = markNamedPart(mountPivotAtLocal('switch_pivot', animGroup, [0, saddleY + 0.015 * S, saddleZ + 0.014 * S], {
    role: 'power_switch', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.switchStroke] }, defaultOpenRatio: nightMode ? 1 : 0
  }));
  const switchOffset = makeOffsetGroup(switchPivot, 'switch_slide_offset', { pos: [0, 0, nightMode ? L.switchStroke : 0] });

  const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.030 * S, 0.004 * S, 2, 2.4));
  const switchMesh = markNamedPart(makeMesh('flashlight_thumb_switch', switchGeo, matAccent));
  switchOffset.add(switchMesh);
  switchGeo.dispose();

  const ridgeGeo = makeRoundedBox(0.019 * S, 0.004 * S, 0.0035 * S, 0.0012 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const ridge = makeMesh(`flashlight_switch_ridge_${i + 1}`, ridgeGeo, matDarkMetal);
    ridge.position.set(0, 0.0075 * S, (-0.007 + i * 0.007) * S);
    switchOffset.add(ridge);
  }
  ridgeGeo.dispose();

  mountSurfaceDecal('flashlight_status_decal', saddleMesh, matStatusDecal, [0.032 * S, 0.018 * S], {
    face: '+y', offsetUV: [0, 0.024 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const boltGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const bolt = makeMesh(`flashlight_saddle_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matSteel);
    bolt.position.set(sx * 0.019 * S, saddleY + 0.012 * S, saddleZ - 0.036 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 8. Side Spec Boss + Decal (+X) & Asymmetric Pocket Clip (-X)
  const sideBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.028 * S, 0.068 * S, 0.004 * S, 1, 2.5));
  const sideBoss = markNamedPart(makeMesh('flashlight_side_plate_boss', sideBossGeo, matDarkMetal));
  sideBoss.position.set(L.rBarrel + 0.004 * S, L.centerY, L.zBarrelFront - 0.056 * S);
  animGroup.add(sideBoss);
  sideBossGeo.dispose();

  mountSurfaceDecal('flashlight_side_spec_decal', sideBoss, matSideDecal, [0.054 * S, 0.021 * S], {
    face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const clipLen = Math.min(L.barrelLen * 0.56, 0.145 * S);
  const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.016 * S],
    [-clipLen + 0.016 * S, 0.016 * S], [-clipLen, 0.024 * S],
    [-clipLen - 0.006 * S, 0.017 * S], [-clipLen + 0.014 * S, 0.008 * S],
    [0.008 * S, 0.008 * S], [0.008 * S, 0]
  ], 0.014 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }), 0.14);
  const clipMesh = markNamedPart(makeMesh('flashlight_pocket_clip', clipGeo, matSteel));
  clipMesh.rotation.z = Math.PI * 0.5;
  clipMesh.position.set(-L.rBarrel - 0.002 * S, L.centerY, L.zBarrelFront - 0.044 * S);
  animGroup.add(clipMesh);
  clipGeo.dispose();

  const clipScrewGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
  for (const [si, sz] of [[1, -0.005], [2, 0.008]]) {
    const sc = makeMesh(`flashlight_clip_screw_${si}`, clipScrewGeo, matDarkMetal);
    sc.position.set(-L.rBarrel - 0.018 * S, L.centerY, L.zBarrelFront - 0.044 * S + sz * S);
    animGroup.add(sc);
  }
  clipScrewGeo.dispose();

  // 9. Lower Anti-Roll Stabilizer Feet (-Y)
  const footGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.042 * S, 0.005 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const foot = makeMesh(`flashlight_anti_roll_foot_${sx > 0 ? 'l' : 'r'}`, footGeo, matRubber);
    foot.position.set(sx * 0.032 * S, L.centerY - L.rHead * 0.88, L.zHeadFront - 0.032 * S);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 10. Optional Anti-Roll Tactical Bezel Crown & Strike Lugs
  if (hasAntiRollBezel) {
    const rOuter = L.rHead + 0.011 * S;
    const rInner = L.rHead - 0.006 * S;
    const outerPts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      outerPts.push([Math.cos(a) * rOuter, Math.sin(a) * rOuter]);
    }
    const innerPts = [];
    for (let i = 15; i >= 0; i--) {
      const a = (i / 16) * Math.PI * 2;
      innerPts.push([Math.cos(a) * rInner, Math.sin(a) * rInner]);
    }
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, 0.024 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2, holes: [innerPts]
    }), 0.14);
    const crownMesh = markNamedPart(makeMesh('flashlight_bezel_crown', crownGeo, matDarkMetal));
    crownMesh.position.set(0, L.centerY, L.zHeadFront - 0.014 * S);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.5));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const lug = makeMesh(`flashlight_strike_lug_${i + 1}`, lugGeo, matSteel);
      lug.position.set(Math.cos(a) * (L.rHead - 0.002 * S), L.centerY + Math.sin(a) * (L.rHead - 0.002 * S), L.zHeadFront + 0.004 * S);
      lug.rotation.z = a + Math.PI * 0.5;
      animGroup.add(lug);
    }
    lugGeo.dispose();

    const bumperGeo = makeRoundedBox(0.014 * S, 0.028 * S, 0.036 * S, 0.005 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      const bumper = makeMesh(`flashlight_bumper_rib_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.rHead + 0.002 * S), L.centerY, L.zHeadFront - 0.044 * S);
      animGroup.add(bumper);
    }
    bumperGeo.dispose();
  }

  // 11. Optional Tailcap D-Ring Bail, Paracord Wrist Lanyard & Cord Lock
  if (hasWristLanyard) {
    const bailGeo = makeTaperedTube([
      [0.015 * S, L.centerY, L.zTailBack + 0.006 * S],
      [0.018 * S, L.centerY, L.zTailBack - 0.014 * S],
      [0, L.centerY, L.zTailBack - 0.020 * S],
      [-0.018 * S, L.centerY, L.zTailBack - 0.014 * S],
      [-0.015 * S, L.centerY, L.zTailBack + 0.006 * S]
    ], 0.0042 * S, 16, 8);
    const bailMesh = markNamedPart(makeMesh('flashlight_lanyard_bail', bailGeo, matSteel));
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const cordYLow = 0.016 * S;
    const cordGeo = makeTaperedTube([
      [0, L.centerY, L.zTailBack - 0.017 * S],
      [0.018 * S, L.centerY * 0.62, L.zTailBack - 0.042 * S],
      [0.064 * S, cordYLow, L.zTailBack - 0.072 * S],
      [0.098 * S, cordYLow, L.zTailBack - 0.032 * S],
      [0.078 * S, cordYLow, L.zTailBack + 0.024 * S],
      [0.034 * S, L.centerY * 0.56, L.zTailBack - 0.026 * S],
      [0.004 * S, L.centerY, L.zTailBack - 0.017 * S]
    ], L.rCord, 28, 8);
    const cordMesh = markNamedPart(makeMesh('flashlight_lanyard_cord', cordGeo, matLanyard));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const lockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.020 * S, 0.005 * S, 2, 2.4));
    const lockMesh = markNamedPart(makeMesh('flashlight_cord_lock', lockGeo, matAccent));
    lockMesh.position.set(0.026 * S, L.centerY * 0.59, L.zTailBack - 0.034 * S);
    lockMesh.rotation.set(0.35, -0.55, 0.20);
    animGroup.add(lockMesh);
    lockGeo.dispose();
  }

  addSocket('grip', animGroup, [0, L.centerY, -0.012 * S], [0, 0, 0], { provides: 'tool' });
  addSocket('muzzle_fx', animGroup, [0, L.centerY, L.zHeadFront + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
  addAutoCollider(animGroup, { name: 'col_flashlight_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'prop' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}