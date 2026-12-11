// Asset: gym_pull_up_bar | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Freestanding Commercial Multi-Grip Pull-Up Bar & Dip Power Tower Station
// Rig: hinge_mechanism (telescoping prismatic_slide upper mast) | Align: bottom-only

export const meta = {
  id: 'gym_pull_up_bar',
  name: 'Gym Pull-Up Bar',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.90,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'exercise_station', 'adjustable_height', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'pullup', 'calisthenics', 'workout', 'equipment', 'steel'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip_l: 'Left main pull-up bar grip anchor for hands or suspension straps',
    grip_r: 'Right main pull-up bar grip anchor for hands or suspension straps',
    top_stack: 'Center overhead carabiner ring for gymnastic rings or resistance bands'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_iron_crimson',
      options: ['pro_iron_crimson', 'matte_cobalt_gym', 'tactical_olive_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.98,
      max: 1.38,
      step: 0.05
    },
    hasDipStation: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    barExtension: {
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
      label: 'Pro Crimson Power Tower',
      values: { colorway: 'pro_iron_crimson', accentColor: '', barWidth: 1.18, hasDipStation: true, barExtension: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Calisthenics Rack',
      values: { colorway: 'matte_cobalt_gym', accentColor: '', barWidth: 0.98, hasDipStation: false, barExtension: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Extended Tower',
      values: { colorway: 'tactical_olive_steel', accentColor: '', barWidth: 1.38, hasDipStation: true, barExtension: 1.0, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Gym LED Station',
      values: { colorway: 'matte_cobalt_gym', accentColor: '#00E5FF', barWidth: 1.23, hasDipStation: true, barExtension: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimal Pull-Up Frame',
      values: { colorway: 'tactical_olive_steel', accentColor: '#FF9E2C', barWidth: 1.28, hasDipStation: false, barExtension: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gym_dumbbell_rack',
    'gym_weight_bench',
    'gym_kettlebell_set',
    'gym_plyo_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_iron_crimson', 'matte_cobalt_gym', 'tactical_olive_steel'], 'pro_iron_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barWidth = clamp(options.barWidth, 0.98, 1.38, 1.18);
  const hasDipStation = options.hasDipStation !== undefined ? Boolean(options.hasDipStation) : true;
  const barExtension = clamp(options.barExtension, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, barWidth, hasDipStation, barExtension, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    pro_iron_crimson:     { frame: '#2B3038', trim: '#C93B4B', chrome: '#C2CDD8', rubber: '#1F2329', pad: '#323740', glow: '#FF4B5C' },
    matte_cobalt_gym:     { frame: '#283242', trim: '#2F6FD6', chrome: '#C6D2DE', rubber: '#1D222B', pad: '#2C3442', glow: '#00E5FF' },
    tactical_olive_steel: { frame: '#363C34', trim: '#D4A24C', chrome: '#B8C0C8', rubber: '#222520', pad: '#3E3A32', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_iron_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smoothVal = roleProfile.smoothness || 2.55;
  const footH = 0.028 * S;
  const skidH = 0.068 * S;
  const skidW = 0.074 * S;
  const skidD = 1.02 * S;
  const mastHalfX = Math.max(0.32 * S, (barWidth * 0.5 - 0.19) * S);
  const mastZ = -0.18 * S;
  const mastW = 0.072 * S;
  const mastOuterH = 1.54 * S;
  const mastBaseY = footH + skidH;
  const mastTopY = mastBaseY + mastOuterH;
  const barStroke = 0.28 * S;
  const innerMastRise = 0.44 * S;
  const barHalfW = barWidth * 0.5 * S;
  const barFwdZ = 0.26 * S;
  const dipY = 1.12 * S;
  const dipLen = 0.48 * S;
  const rBar = 0.017 * S;
  const rGrip = 0.024 * S;
  const rStrut = 0.016 * S;
  const rBolt = 0.009 * S;

  const L = strictLayout({
    S, smoothVal, footH, skidH, skidW, skidD,
    mastHalfX, mastZ, mastW, mastOuterH, mastBaseY, mastTopY,
    barStroke, innerMastRise, barHalfW, barFwdZ, dipY, dipLen,
    rBar, rGrip, rStrut, rBolt
  });

  const matFrame = makeMat('mat_pullup_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_pullup_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.42
  });
  const matChrome = makeMat('mat_pullup_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_pullup_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPad = makeMat('mat_pullup_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.72, metalness: 0.02, microKind: 'leather'
  });
  const matGlow = makeMat('mat_pullup_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_iron_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pullup_frame) matByName.mat_pullup_frame.color.set(p.frame);
    if (matByName.mat_pullup_trim) matByName.mat_pullup_trim.color.set(p.trim);
    if (matByName.mat_pullup_chrome) matByName.mat_pullup_chrome.color.set(p.chrome);
    if (matByName.mat_pullup_rubber) matByName.mat_pullup_rubber.color.set(p.rubber);
    if (matByName.mat_pullup_pad) matByName.mat_pullup_pad.color.set(p.pad);
    if (matByName.mat_pullup_glow) {
      matByName.mat_pullup_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pullup_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_pullup_glow, gHex, 1.45);
    }
  });

  const baseGroup = markNamedPart(new THREE.Group());
  baseGroup.name = 'frame_base_assembly';
  animGroup.add(baseGroup);

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.012 * S, 2, L.smoothVal));
  const footGeo = makeRoundedBox(L.skidW + 0.032 * S, L.footH, 0.14 * S, 0.008 * S, 2, 2.4);
  const skidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.008 * S, L.skidH + 0.008 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW, L.mastOuterH, L.mastW, 0.012 * S, 2, L.smoothVal));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW + 0.030 * S, 0.056 * S, L.mastW + 0.044 * S, 0.010 * S, 2, 2.6));
  const topSleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW + 0.018 * S, 0.052 * S, L.mastW + 0.018 * S, 0.009 * S, 2, 2.6));
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.22 * S, 0], [0, 0.24 * S]],
    0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));

  const popPinGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.022 * S],
    [0.022 * S, 0.026 * S], [0.022 * S, 0.052 * S],
    [0.016 * S, 0.058 * S], [0, 0.058 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const mx = sgn * L.mastHalfX;

    const skid = markNamedPart(makeMesh(`base_skid_${tag}`, skidGeo, matFrame));
    skid.position.set(mx, L.footH + L.skidH * 0.5, 0);
    baseGroup.add(skid);

    for (const fz of [-1, 1]) {
      const fTag = fz > 0 ? 'f' : 'b';
      const foot = makeMesh(`base_foot_${tag}_${fTag}`, footGeo, matRubber);
      foot.position.set(mx, L.footH * 0.5, fz * (L.skidD * 0.5 - 0.08 * S));
      baseGroup.add(foot);

      const cap = makeMesh(`base_skid_cap_${tag}_${fTag}`, skidCapGeo, matRubber);
      cap.position.set(mx, L.footH + L.skidH * 0.5, fz * (L.skidD * 0.5 + 0.006 * S));
      baseGroup.add(cap);
    }

    const mast = markNamedPart(makeMesh(`upright_outer_${tag}`, mastGeo, matFrame));
    mast.position.set(mx, L.mastBaseY + L.mastOuterH * 0.5 - 0.012 * S, L.mastZ);
    baseGroup.add(mast);

    const collar = makeMesh(`upright_base_collar_${tag}`, collarGeo, matTrim);
    collar.position.set(mx, L.mastBaseY + 0.022 * S, L.mastZ);
    baseGroup.add(collar);

    const topSleeve = makeMesh(`upright_top_collar_${tag}`, topSleeveGeo, matTrim);
    topSleeve.position.set(mx, L.mastTopY - 0.024 * S, L.mastZ);
    baseGroup.add(topSleeve);

    for (const bz of [-1, 1]) {
      const bolt = makeMesh(`collar_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(mx + sgn * (L.mastW * 0.5 + 0.014 * S), L.mastBaseY + 0.022 * S, L.mastZ + bz * 0.032 * S);
      baseGroup.add(bolt);
    }

    const gussetF = makeMesh(`base_gusset_f_${tag}`, gussetGeo, matTrim);
    gussetF.position.set(mx, L.mastBaseY - 0.008 * S, L.mastZ + L.mastW * 0.5 - 0.008 * S);
    baseGroup.add(gussetF);

    makeStrutBetween(
      `rear_diag_brace_${tag}`,
      [mx, L.mastBaseY + 0.012 * S, -L.skidD * 0.5 + 0.09 * S],
      [mx, L.mastBaseY + 0.44 * S, L.mastZ - L.mastW * 0.35],
      L.rStrut * 1.15, matFrame, { parent: baseGroup, embed: 0.02 * S, radialSeg: 10 }
    );

    const popPin = makeMesh(`height_pop_pin_${tag}`, popPinGeo, matTrim);
    popPin.position.set(mx + sgn * (L.mastW * 0.5 + 0.004 * S), L.mastTopY - 0.08 * S, L.mastZ);
    popPin.rotation.z = -sgn * Math.PI * 0.5;
    baseGroup.add(popPin);

    const bandPeg = makeMesh(`rear_band_peg_${tag}`, popPinGeo, matChrome);
    bandPeg.position.set(mx, L.mastBaseY + 0.24 * S, L.mastZ - L.mastW * 0.5 - 0.004 * S);
    bandPeg.rotation.x = -Math.PI * 0.5;
    baseGroup.add(bandPeg);
  }
  skidGeo.dispose(); footGeo.dispose(); skidCapGeo.dispose(); mastGeo.dispose();
  collarGeo.dispose(); topSleeveGeo.dispose(); gussetGeo.dispose(); popPinGeo.dispose();

  const spanInnerW = L.mastHalfX * 2 - L.mastW * 0.5;
  const rearFloorBar = markNamedPart(makeMesh(
    'base_rear_crossbar',
    bakeConvexEdgeHighlight(makeRoundedBox(spanInnerW + 0.02 * S, L.skidH * 0.84, 0.062 * S, 0.010 * S, 2, L.smoothVal)),
    matFrame
  ));
  rearFloorBar.position.set(0, L.footH + L.skidH * 0.48, -L.skidD * 0.5 + 0.14 * S);
  baseGroup.add(rearFloorBar);

  const midFloorBar = makeMesh(
    'base_mid_crossbar',
    bakeConvexEdgeHighlight(makeRoundedBox(spanInnerW + 0.02 * S, L.skidH * 0.78, 0.056 * S, 0.010 * S, 2, L.smoothVal)),
    matFrame
  );
  midFloorBar.position.set(0, L.footH + L.skidH * 0.46, L.mastZ);
  baseGroup.add(midFloorBar);

  const upperBeamY = L.mastTopY - 0.16 * S;
  const upperBeam = markNamedPart(makeMesh(
    'upper_crossbeam',
    bakeConvexEdgeHighlight(makeRoundedBox(spanInnerW + 0.02 * S, 0.086 * S, 0.062 * S, 0.012 * S, 2, L.smoothVal)),
    matFrame
  ));
  upperBeam.position.set(0, upperBeamY, L.mastZ);
  baseGroup.add(upperBeam);

  const rearPanelW = Math.min(spanInnerW - 0.06 * S, 0.46 * S);
  const rearServicePanel = markNamedPart(makeMesh(
    'rear_service_panel',
    makeRecessedPanel(rearPanelW, 0.14 * S, 0.032 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
    matFrame
  ));
  rearServicePanel.position.set(0, upperBeamY, L.mastZ - 0.038 * S);
  baseGroup.add(rearServicePanel);

  makeStrutBetween(
    'rear_x_brace_1',
    [-L.mastHalfX + 0.02 * S, L.mastBaseY + 0.36 * S, L.mastZ - 0.026 * S],
    [L.mastHalfX - 0.02 * S, upperBeamY - 0.04 * S, L.mastZ - 0.026 * S],
    0.011 * S, matChrome, { parent: baseGroup, embed: 0.018 * S, radialSeg: 8 }
  );
  makeStrutBetween(
    'rear_x_brace_2',
    [L.mastHalfX - 0.02 * S, L.mastBaseY + 0.36 * S, L.mastZ - 0.010 * S],
    [-L.mastHalfX + 0.02 * S, upperBeamY - 0.04 * S, L.mastZ - 0.010 * S],
    0.011 * S, matChrome, { parent: baseGroup, embed: 0.018 * S, radialSeg: 8 }
  );

  const consoleW = 0.22 * S;
  const consoleH = 0.105 * S;
  const consoleHost = markNamedPart(makeMesh(
    'rep_counter_console',
    makeRecessedPanel(consoleW, consoleH, 0.034 * S, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }),
    matFrame
  ));
  consoleHost.position.set(0, upperBeamY, L.mastZ + 0.038 * S);
  baseGroup.add(consoleHost);

  const matScreenDecal = makeCanvasDecal('mat_rep_console_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A3544';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#8EA0B5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('REPS', 18, 34, 96);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('TIME', w - 18, 34, 96);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 48px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('12', 18, 92, 92);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('01:45', w - 18, 90, 128);
  }, {
    width: 256, height: 128, roughness: 0.16, metalness: 0.08,
    transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('rep_console_screen_decal', consoleHost, matScreenDecal, [consoleW - 0.032 * S, consoleH - 0.032 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.0035 * S,
    parent: baseGroup
  });

  const ledStrip = makeMesh('console_led_strip', makeRoundedBox(consoleW * 0.72, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.4), matGlow, false);
  ledStrip.position.set(0, upperBeamY - consoleH * 0.5 - 0.006 * S, L.mastZ + 0.048 * S);
  baseGroup.add(ledStrip);

  if (hasDipStation) {
    const dipCrossbar = makeMesh(
      'dip_rear_crossbar',
      bakeConvexEdgeHighlight(makeRoundedBox(spanInnerW + 0.02 * S, 0.064 * S, 0.052 * S, 0.010 * S, 2, L.smoothVal)),
      matFrame
    );
    dipCrossbar.position.set(0, L.dipY, L.mastZ);
    baseGroup.add(dipCrossbar);

    const backPlate = makeMesh(
      'backrest_steel_plate',
      bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.36 * S, 0.018 * S, 0.008 * S, 1, 2.6)),
      matFrame
    );
    backPlate.position.set(0, L.dipY + 0.14 * S, L.mastZ + 0.032 * S);
    baseGroup.add(backPlate);

    const backrestPad = markNamedPart(makeMesh(
      'lumbar_backrest_pad',
      makeRoundedBox(0.30 * S, 0.34 * S, 0.056 * S, 0.020 * S, 3, 2.2),
      matPad
    ));
    backrestPad.position.set(0, L.dipY + 0.14 * S, L.mastZ + 0.064 * S);
    baseGroup.add(backrestPad);

    const dipArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, L.dipLen, 0.009 * S, 2, L.smoothVal));
    const armPadGeo = makeRoundedBox(0.115 * S, 0.052 * S, 0.28 * S, 0.018 * S, 3, 2.2);
    const gripSleeveGeo = makeLatheProfile([
      [0, 0], [L.rGrip, 0], [L.rGrip * 1.06, 0.02 * S],
      [L.rGrip * 1.06, 0.125 * S], [L.rGrip, 0.145 * S], [0, 0.145 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const mx = sgn * L.mastHalfX;
      const armZ = L.mastZ + L.dipLen * 0.5 + 0.018 * S;

      const dipArm = markNamedPart(makeMesh(`dip_arm_${tag}`, dipArmGeo, matFrame));
      dipArm.position.set(mx, L.dipY, armZ);
      baseGroup.add(dipArm);

      makeStrutBetween(
        `dip_under_brace_${tag}`,
        [mx, L.dipY - 0.24 * S, L.mastZ + 0.02 * S],
        [mx, L.dipY - 0.01 * S, L.mastZ + L.dipLen * 0.62],
        0.015 * S, matTrim, { parent: baseGroup, embed: 0.018 * S, radialSeg: 10 }
      );

      const armPad = markNamedPart(makeMesh(`dip_armrest_pad_${tag}`, armPadGeo, matPad));
      armPad.position.set(mx, L.dipY + 0.048 * S, L.mastZ + 0.20 * S);
      baseGroup.add(armPad);

      const dipGrip = makeMesh(`dip_handle_grip_${tag}`, gripSleeveGeo, matRubber);
      dipGrip.position.set(mx, L.dipY + 0.012 * S, L.mastZ + L.dipLen - 0.01 * S);
      dipGrip.rotation.x = 0.22;
      baseGroup.add(dipGrip);

      const dipCap = makeMesh(`dip_handle_cap_${tag}`, boltGeo, matChrome);
      dipCap.scale.set(1.6, 1.6, 1.6);
      dipCap.position.set(mx, L.dipY + 0.155 * S, L.mastZ + L.dipLen + 0.022 * S);
      baseGroup.add(dipCap);

      const pushZ = L.skidD * 0.5 - 0.16 * S;
      makeStrutBetween(
        `pushup_post_${tag}`,
        [mx, L.mastBaseY - 0.01 * S, pushZ],
        [mx, L.mastBaseY + 0.095 * S, pushZ],
        0.014 * S, matTrim, { parent: baseGroup, embed: 0.015 * S, radialSeg: 8 }
      );
      const pushGrip = makeMesh(`pushup_grip_${tag}`, gripSleeveGeo, matRubber);
      pushGrip.position.set(mx - sgn * 0.02 * S, L.mastBaseY + 0.095 * S, pushZ);
      pushGrip.rotation.z = sgn * Math.PI * 0.5;
      baseGroup.add(pushGrip);
    }
    dipArmGeo.dispose(); armPadGeo.dispose(); gripSleeveGeo.dispose();
  }

  const barHeightPivot = markNamedPart(mountPivotAtLocal('bar_height_pivot', animGroup, [0, L.mastTopY, L.mastZ], {
    role: 'height_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.barStroke] },
    defaultOpenRatio: barExtension
  }));
  const barOff = makeOffsetGroup(barHeightPivot, 'bar_height_offset', { pos: [0, barExtension * L.barStroke, 0] });

  const innerMastLen = L.innerMastRise + 0.36 * S;
  const innerMastGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW - 0.020 * S, innerMastLen, L.mastW - 0.020 * S, 0.009 * S, 2, L.smoothVal));
  const cantileverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.03 * S, 0], [L.barFwdZ + 0.02 * S, 0.04 * S], [L.barFwdZ + 0.02 * S, 0.10 * S], [-0.03 * S, 0.11 * S]],
    0.046 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const mx = sgn * L.mastHalfX;

    const innerMast = markNamedPart(makeMesh(`inner_mast_${tag}`, innerMastGeo, matChrome));
    innerMast.position.set(mx, L.innerMastRise - innerMastLen * 0.5, 0);
    barOff.add(innerMast);

    const cantArm = markNamedPart(makeMesh(`top_cantilever_${tag}`, cantileverGeo, matFrame));
    cantArm.position.set(mx, L.innerMastRise - 0.075 * S, 0);
    barOff.add(cantArm);

    makeStrutBetween(
      `top_cantilever_gusset_${tag}`,
      [mx, L.innerMastRise - 0.20 * S, 0.018 * S],
      [mx, L.innerMastRise - 0.02 * S, L.barFwdZ * 0.72],
      0.013 * S, matTrim, { parent: barOff, embed: 0.016 * S, radialSeg: 8 }
    );
  }
  innerMastGeo.dispose(); cantileverGeo.dispose();

  const barY = L.innerMastRise - 0.005 * S;
  const barPoints = [
    [-L.barHalfW, barY - 0.052 * S, L.barFwdZ + 0.045 * S],
    [-L.mastHalfX - 0.05 * S, barY, L.barFwdZ],
    [-L.mastHalfX * 0.45, barY, L.barFwdZ],
    [0, barY, L.barFwdZ],
    [L.mastHalfX * 0.45, barY, L.barFwdZ],
    [L.mastHalfX + 0.05 * S, barY, L.barFwdZ],
    [L.barHalfW, barY - 0.052 * S, L.barFwdZ + 0.045 * S]
  ];
  const mainBarGeo = makeTaperedTube(barPoints, L.rBar, 28, 12, { capEnds: true });
  const mainBarMesh = markNamedPart(makeMesh('pullup_main_bar', mainBarGeo, matChrome));
  barOff.add(mainBarMesh);
  mainBarGeo.dispose();

  const neutralGripGeo = makeLatheProfile([
    [0, 0], [L.rGrip, 0], [L.rGrip * 1.05, 0.018 * S],
    [L.rGrip * 1.05, 0.135 * S], [L.rGrip, 0.155 * S], [0, 0.155 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';

    const widePts = [
      [sgn * (L.mastHalfX + 0.06 * S), barY - 0.004 * S, L.barFwdZ + 0.004 * S],
      [sgn * (L.barHalfW - 0.012 * S), barY - 0.049 * S, L.barFwdZ + 0.042 * S]
    ];
    const wideGripGeo = makeTaperedTube(widePts, L.rGrip, 10, 12, { capEnds: true });
    const wideGrip = markNamedPart(makeMesh(`grip_wide_${tag}`, wideGripGeo, matRubber));
    barOff.add(wideGrip);
    wideGripGeo.dispose();

    const closePts = [
      [sgn * 0.11 * S, barY, L.barFwdZ],
      [sgn * 0.26 * S, barY, L.barFwdZ]
    ];
    const closeGripGeo = makeTaperedTube(closePts, L.rGrip, 8, 12, { capEnds: true });
    const closeGrip = makeMesh(`grip_close_${tag}`, closeGripGeo, matRubber);
    barOff.add(closeGrip);
    closeGripGeo.dispose();

    const nx = sgn * (L.mastHalfX * 0.62);
    makeStrutBetween(
      `neutral_handle_stem_${tag}`,
      [nx, barY, L.barFwdZ - 0.01 * S],
      [nx, barY, L.barFwdZ + 0.16 * S],
      L.rBar * 0.88, matChrome, { parent: barOff, embed: 0.012 * S, radialSeg: 10 }
    );
    const neutralGrip = markNamedPart(makeMesh(`grip_neutral_${tag}`, neutralGripGeo, matRubber));
    neutralGrip.position.set(nx, barY, L.barFwdZ + 0.035 * S);
    neutralGrip.rotation.x = Math.PI * 0.5;
    barOff.add(neutralGrip);

    const tipCap = makeMesh(`bar_end_cap_${tag}`, boltGeo, matTrim);
    tipCap.scale.set(2.1, 2.1, 2.1);
    tipCap.position.set(sgn * L.barHalfW, barY - 0.052 * S, L.barFwdZ + 0.045 * S);
    barOff.add(tipCap);
  }
  neutralGripGeo.dispose(); boltGeo.dispose();

  const suspBracket = makeMesh(
    'top_suspension_bracket',
    bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, 0.044 * S, 0.008 * S, 1, 2.5)),
    matTrim
  );
  suspBracket.position.set(0, barY - 0.012 * S, L.barFwdZ);
  barOff.add(suspBracket);

  const suspRing = markNamedPart(makeMesh('top_suspension_ring', new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 14), matChrome));
  suspRing.position.set(0, barY - 0.042 * S, L.barFwdZ);
  barOff.add(suspRing);

  addSocket('grip_l', barOff, [L.mastHalfX * 0.88, barY, L.barFwdZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('grip_r', barOff, [-L.mastHalfX * 0.88, barY, L.barFwdZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('top_stack', barOff, [0, barY - 0.068 * S, L.barFwdZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseGroup, {
    name: 'col_pullup_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(barOff, {
    name: 'col_pullup_top_bar',
    type: 'box',
    parentNode: barOff,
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