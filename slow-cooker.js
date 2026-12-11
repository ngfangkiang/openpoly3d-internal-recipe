// Asset: slow_cooker | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Countertop oval slow cooker with hinged glass dome lid, ceramic stoneware crock, rotary dial, and simmering stew.

export const meta = {
  id: 'slow_cooker',
  name: 'Stylized Slow Cooker',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.30,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'cooking_appliance', 'customizable_colorway'],
  sceneTags: ['kitchen', 'appliance', 'slow_cooker', 'retro', 'cooking', 'prop', 'countertop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside removable ceramic stoneware crock for stew, ladle, or steam VFX',
    top_stack: 'Top center of closed lid handle for steam VFX or small garnish props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'cream_enamel', 'cherry_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    hasStewContents: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Slow Cooker',
      values: { colorway: 'brushed_steel', accentColor: '', potWidth: 0.38, hasStewContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cream Empty Pot',
      values: { colorway: 'cream_enamel', accentColor: '', potWidth: 0.30, hasStewContents: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cherry Family Pot',
      values: { colorway: 'cherry_retro', accentColor: '', potWidth: 0.48, hasStewContents: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Simmering Night Mode',
      values: { colorway: 'brushed_steel', accentColor: '#FF9E2C', potWidth: 0.40, hasStewContents: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Cream Open Prep',
      values: { colorway: 'cream_enamel', accentColor: '#00E5FF', potWidth: 0.44, hasStewContents: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_toaster',
    'electric_kettle',
    'ceramic_soup_bowl',
    'wooden_cooking_ladle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'cream_enamel', 'cherry_retro'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potWidth = clamp(options.potWidth, 0.30, 0.48, 0.38);
  const hasStewContents = options.hasStewContents !== undefined ? Boolean(options.hasStewContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, potWidth, hasStewContents, openAmount, nightMode, scale: scaleVal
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
    brushed_steel: { body: '#C2CCD6', bodyRough: 0.28, bodyMetal: 0.56, bodyHdrMetal: 0.88, trim: '#2B3038', metal: '#D4DDE6', crock: '#3A2F2B', led: '#FF5A36' },
    cream_enamel:  { body: '#F2E7D3', bodyRough: 0.36, bodyMetal: 0.08, bodyHdrMetal: 0.14, trim: '#3D3530', metal: '#D4A24C', crock: '#4A3628', led: '#FF9E2C' },
    cherry_retro:  { body: '#C43A47', bodyRough: 0.34, bodyMetal: 0.10, bodyHdrMetal: 0.18, trim: '#2A2D34', metal: '#D8E0E8', crock: '#362D2A', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = potWidth * S;
  const bodyD = potWidth * 0.78 * S;
  const aspectZ = bodyD / bodyW;
  const rBodyX = bodyW * 0.5;
  const rBodyZ = bodyD * 0.5;
  const footH = 0.022 * S;
  const plinthH = 0.036 * S;
  const bodyH = 0.174 * S;
  const bodyBaseY = footH + plinthH;
  const rimY = bodyBaseY + bodyH;
  const crockRimH = 0.017 * S;
  const crockFloorY = bodyBaseY + 0.028 * S;
  const rCrockOuterX = rBodyX * 0.90;
  const rCrockInnerX = rBodyX * 0.82;
  const lidHingeY = rimY + crockRimH * 0.78;
  const lidHingeZ = -rBodyZ - 0.010 * S;
  const lidDomeH = 0.068 * S;
  const rFoot = 0.022 * S;
  const rKnob = 0.024 * S;
  const rLed = 0.0085 * S;
  const panelW = Math.min(bodyW * 0.42, 0.165 * S);
  const panelH = 0.072 * S;
  const panelD = 0.024 * S;
  const panelY = bodyBaseY + bodyH * 0.42;

  const L = strictLayout({
    S, bodyW, bodyD, aspectZ, rBodyX, rBodyZ, footH, plinthH, bodyH, bodyBaseY,
    rimY, crockRimH, crockFloorY, rCrockOuterX, rCrockInnerX,
    lidHingeY, lidHingeZ, lidDomeH, rFoot, rKnob, rLed, panelW, panelH, panelD, panelY
  });

  const matBody = makeMat('mat_cooker_body', 'primary_surface', {
    color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal, hdrMetalness: pal.bodyHdrMetal,
    weathering: roleProfile.weatheringPreset
  });
  const matDarkTrim = makeMat('mat_cooker_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_cooker_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCeramic = makeMat('mat_cooker_crock', 'stone_mineral', {
    color: pal.crock, roughness: 0.26, metalness: 0.04
  });
  const matGlass = makeMat('mat_cooker_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_cooker_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBroth = makeMat('mat_stew_broth', 'organic_skin', {
    color: '#A65224', roughness: 0.20, metalness: 0.04
  });
  const matCarrot = makeMat('mat_stew_carrot', 'organic_skin', {
    color: '#E57A25', roughness: 0.62, metalness: 0.02
  });
  const matPotato = makeMat('mat_stew_potato', 'organic_skin', {
    color: '#E6CFA0', roughness: 0.70, metalness: 0.02
  });
  const matHerb = makeMat('mat_stew_herb', 'cloth_accent', {
    color: '#469648', roughness: 0.74, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cooker_body) {
      matByName.mat_cooker_body.color.set(p.body);
      setBasePbr(matByName.mat_cooker_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
    }
    if (matByName.mat_cooker_trim) matByName.mat_cooker_trim.color.set(p.trim);
    if (matByName.mat_cooker_metal) matByName.mat_cooker_metal.color.set(p.metal);
    if (matByName.mat_cooker_crock) matByName.mat_cooker_crock.color.set(p.crock);
    if (matByName.mat_cooker_led) {
      matByName.mat_cooker_led.color.set(lHex);
      setDayEmissive(matByName.mat_cooker_led, lHex, 0.22);
      setNightEmissive(matByName.mat_cooker_led, lHex, 1.45);
    }
  });

  // 1. Four non-slip rubber feet embedded cleanly into the lower plinth
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.84, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.92, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cooker_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkTrim);
      foot.position.set(sx * L.rBodyX * 0.56, 0, sz * L.rBodyZ * 0.54);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Molded heat-shield lower plinth skirt
  const plinthGeo = makeLatheProfile([
    [0, L.footH],
    [L.rBodyX * 0.88, L.footH],
    [L.rBodyX * 0.95, L.footH + L.plinthH * 0.35],
    [L.rBodyX * 0.985, L.bodyBaseY + 0.008 * S],
    [0, L.bodyBaseY + 0.008 * S]
  ], 28, [1, 1, L.aspectZ]);
  const plinthMesh = markNamedPart(makeMesh('cooker_base_plinth', plinthGeo, matDarkTrim));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 3. Oval brushed-steel / enamel outer heating jacket (watertight hollow cavity)
  const outerBodyGeo = makeLatheProfile([
    [0, L.bodyBaseY],
    [L.rBodyX * 0.96, L.bodyBaseY],
    [L.rBodyX * 1.00, L.bodyBaseY + L.bodyH * 0.14],
    [L.rBodyX * 1.015, L.bodyBaseY + L.bodyH * 0.52],
    [L.rBodyX * 1.00, L.rimY - 0.014 * S],
    [L.rBodyX * 1.022, L.rimY - 0.004 * S],
    [L.rBodyX * 0.985, L.rimY + 0.004 * S],
    [L.rBodyX * 0.915, L.rimY],
    [L.rBodyX * 0.910, L.crockFloorY - 0.006 * S],
    [0, L.crockFloorY - 0.006 * S]
  ], 32, [1, 1, L.aspectZ]);
  const outerBody = markNamedPart(makeMesh('cooker_outer_body', outerBodyGeo, matBody));
  outerBody.userData.aoOccluder = false;
  animGroup.add(outerBody);
  outerBodyGeo.dispose();

  // Upper polished metal trim band around the heating jacket collar
  const collarBandGeo = makeLatheProfile([
    [L.rBodyX * 0.992, L.rimY - 0.018 * S],
    [L.rBodyX * 1.028, L.rimY - 0.014 * S],
    [L.rBodyX * 1.032, L.rimY - 0.004 * S],
    [L.rBodyX * 0.990, L.rimY + 0.005 * S],
    [L.rBodyX * 0.984, L.rimY - 0.004 * S],
    [L.rBodyX * 0.992, L.rimY - 0.018 * S]
  ], 32, [1, 1, L.aspectZ]);
  const collarBand = makeMesh('cooker_collar_band', collarBandGeo, matMetal);
  animGroup.add(collarBand);
  collarBandGeo.dispose();

  // 4. Removable glazed stoneware inner ceramic crock (watertight hollow bowl)
  const crockGeo = makeLatheProfile([
    [0, L.crockFloorY],
    [L.rCrockOuterX * 0.92, L.crockFloorY],
    [L.rCrockOuterX * 0.99, L.crockFloorY + 0.025 * S],
    [L.rCrockOuterX, L.rimY - 0.004 * S],
    [L.rCrockOuterX + 0.012 * S, L.rimY + L.crockRimH * 0.45],
    [L.rCrockOuterX + 0.008 * S, L.rimY + L.crockRimH],
    [L.rCrockInnerX + 0.006 * S, L.rimY + L.crockRimH],
    [L.rCrockInnerX, L.rimY + L.crockRimH * 0.35],
    [L.rCrockInnerX * 0.95, L.crockFloorY + 0.022 * S],
    [L.rCrockInnerX * 0.80, L.crockFloorY + 0.012 * S],
    [0, L.crockFloorY + 0.012 * S]
  ], 30, [1, 1, L.aspectZ]);
  const crockMesh = markNamedPart(makeMesh('cooker_inner_crock', crockGeo, matCeramic));
  crockMesh.userData.aoOccluder = false;
  animGroup.add(crockMesh);
  crockGeo.dispose();

  // 5. Front control console panel, recessed bezel, rotary dial & power LED
  const panelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.panelW, L.panelH, L.panelD, 0.010 * S, 0.007 * S, 0.006 * S, { face: '+z' }));
  const panelMesh = markNamedPart(makeMesh('cooker_control_panel', panelGeo, matDarkTrim));
  panelMesh.position.set(0, L.panelY, L.rBodyZ - 0.002 * S);
  animGroup.add(panelMesh);
  panelGeo.dispose();

  const panelFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW + 0.012 * S, L.panelH + 0.012 * S, 0.012 * S, 0.005 * S, 2, 2.5));
  const panelFrame = makeMesh('cooker_control_bezel', panelFrameGeo, matMetal);
  panelFrame.position.set(0, L.panelY, L.rBodyZ - 0.008 * S);
  animGroup.add(panelFrame);
  panelFrameGeo.dispose();

  const matDialScale = makeCanvasDecal('mat_cooker_dial_scale', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    const cx = w * 0.38;
    const cy = h * 0.56;
    const rad = h * 0.34;
    const labels = [
      { ang: -2.25, txt: 'OFF' },
      { ang: -1.40, txt: 'WARM' },
      { ang: -0.55, txt: 'LOW' },
      { ang: 0.30, txt: 'HIGH' }
    ];
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (const lb of labels) {
      const tx = cx + Math.cos(lb.ang) * (rad + 14);
      const ty = cy + Math.sin(lb.ang) * (rad + 12);
      ctx2d.fillStyle = lb.txt === 'HIGH' ? '#FF9E2C' : '#E6EDF5';
      ctx2d.fillText(lb.txt, tx, ty, 44);
      ctx2d.strokeStyle = lb.txt === 'HIGH' ? '#FF9E2C' : '#C8D2DC';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(lb.ang) * (rad - 2), cy + Math.sin(lb.ang) * (rad - 2));
      ctx2d.lineTo(cx + Math.cos(lb.ang) * (rad + 5), cy + Math.sin(lb.ang) * (rad + 5));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#D4DCE6';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('SIMMER', w * 0.78, h * 0.32, 82);
    ctx2d.fillStyle = '#9BA7B4';
    ctx2d.font = 'bold 11px sans-serif';
    ctx2d.fillText('POWER', w * 0.78, h * 0.78, 72);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.10 });

  mountSurfaceDecal('cooker_dial_scale_decal', panelMesh, matDialScale, [L.panelW - 0.022 * S, L.panelH - 0.022 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    insideRecess: true,
    recessDepth: 0.007 * S,
    parent: animGroup
  });

  // Articulated rotary temperature dial (Zeroed Rest Pose + offset preview angle)
  const dialX = -L.panelW * 0.12;
  const dialZ = L.rBodyZ + L.panelD * 0.5 - 0.007 * S;
  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [dialX, L.panelY - 0.003 * S, dialZ], {
    role: 'control_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-120, 120] }
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'dial_setting_offset', { rot: [0, 0, nightMode ? -0.78 : -0.32] });

  const knobBaseGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rKnob, -0.004 * S],
    [L.rKnob * 0.94, 0.014 * S],
    [L.rKnob * 0.78, 0.018 * S],
    [0, 0.018 * S]
  ], 18);
  knobBaseGeo.rotateX(Math.PI * 0.5);
  const knobMesh = markNamedPart(makeMesh('cooker_dial_knob', knobBaseGeo, matMetal));
  dialOffset.add(knobMesh);
  knobBaseGeo.dispose();

  const knobGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, L.rKnob * 1.82, 0.018 * S, 0.003 * S, 1, 2.6));
  const knobGrip = makeMesh('cooker_dial_pointer', knobGripGeo, matDarkTrim);
  knobGrip.position.set(0, 0, 0.014 * S);
  dialOffset.add(knobGrip);
  knobGripGeo.dispose();

  // Power LED jewel + chrome bezel ring
  const ledX = L.panelW * 0.28;
  const ledY = L.panelY - 0.002 * S;
  const ledBezelGeo = makeLatheProfile([
    [L.rLed * 0.82, -0.004 * S],
    [L.rLed * 1.38, -0.004 * S],
    [L.rLed * 1.25, 0.006 * S],
    [L.rLed * 0.82, 0.006 * S]
  ], 14);
  ledBezelGeo.rotateX(Math.PI * 0.5);
  const ledBezel = makeMesh('cooker_led_bezel', ledBezelGeo, matMetal);
  ledBezel.position.set(ledX, ledY, dialZ);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = makeLatheProfile([
    [0, -0.002 * S],
    [L.rLed, -0.002 * S],
    [L.rLed * 0.86, 0.006 * S],
    [L.rLed * 0.48, 0.009 * S],
    [0, 0.010 * S]
  ], 14);
  ledLensGeo.rotateX(Math.PI * 0.5);
  const ledLens = markNamedPart(makeMesh('cooker_power_led', ledLensGeo, matLed, false));
  ledLens.position.set(ledX, ledY, dialZ + 0.001 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // 6. Twin side ergonomic cool-touch loop handles + chrome lugs + wire travel clamps
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.056 * S, 0.006 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const clampCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.026 * S, 0.004 * S, 1, 2.6));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xBase = sx * (L.rBodyX - 0.012 * S);
    const xOut = sx * (L.rBodyX + 0.048 * S);
    const yTop = L.rimY - 0.024 * S;
    const yBot = L.bodyBaseY + L.bodyH * 0.34;
    const handlePts = [
      [xBase, yTop, 0],
      [sx * (L.rBodyX + 0.028 * S), yTop + 0.005 * S, 0],
      [xOut, (yTop + yBot) * 0.5 + 0.012 * S, 0],
      [xOut * 0.985, (yTop + yBot) * 0.5 - 0.014 * S, 0],
      [sx * (L.rBodyX + 0.024 * S), yBot - 0.003 * S, 0],
      [xBase, yBot, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0135 * S, 18, 10, { profile: 'round' });
    const handleMesh = markNamedPart(makeMesh(`cooker_handle_${sideTag}`, handleGeo, matDarkTrim));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    for (const [ly, lTag] of [[yTop, 'top'], [yBot, 'bot']]) {
      const lug = makeMesh(`cooker_handle_lug_${sideTag}_${lTag}`, lugGeo, matMetal);
      lug.position.set(sx * (L.rBodyX + 0.002 * S), ly, 0);
      animGroup.add(lug);

      const rivet = makeMesh(`cooker_handle_rivet_${sideTag}_${lTag}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.rBodyX + 0.013 * S), ly, 0);
      animGroup.add(rivet);
    }

    // Side wire locking clamp catch near the front-side rim
    const clampCatch = makeMesh(`cooker_clamp_catch_${sideTag}`, clampCatchGeo, matMetal);
    clampCatch.position.set(sx * (L.rBodyX + 0.003 * S), L.rimY - 0.022 * S, L.rBodyZ * 0.36);
    animGroup.add(clampCatch);

    const bailPts = [
      [sx * (L.rBodyX + 0.010 * S), L.rimY - 0.026 * S, L.rBodyZ * 0.36 - 0.010 * S],
      [sx * (L.rBodyX + 0.020 * S), L.rimY - 0.004 * S, L.rBodyZ * 0.36 - 0.008 * S],
      [sx * (L.rBodyX + 0.020 * S), L.rimY - 0.004 * S, L.rBodyZ * 0.36 + 0.008 * S],
      [sx * (L.rBodyX + 0.010 * S), L.rimY - 0.026 * S, L.rBodyZ * 0.36 + 0.010 * S]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0038 * S, 12, 8, { profile: 'round' });
    const bailMesh = makeMesh(`cooker_clamp_bail_${sideTag}`, bailGeo, matMetal);
    animGroup.add(bailMesh);
    bailGeo.dispose();
  }
  lugGeo.dispose();
  rivetGeo.dispose();
  clampCatchGeo.dispose();

  // 7. Back-3/4 details: Rear hinge knuckle housing, power cord + molded plug, and spec rating decal
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.032 * S, 0.006 * S, 2, 2.5));
  const hingeBase = markNamedPart(makeMesh('cooker_hinge_base', hingeBaseGeo, matMetal));
  hingeBase.position.set(0, L.lidHingeY - 0.014 * S, L.lidHingeZ + 0.008 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -0.040 * S],
    [0.011 * S, -0.040 * S],
    [0.011 * S, 0.040 * S],
    [0, 0.040 * S]
  ], 14);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('cooker_hinge_pin', hingePinGeo, matDarkTrim);
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.015 * S, -0.012 * S],
    [0.012 * S, 0.012 * S],
    [0.008 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 12);
  grommetGeo.rotateX(-Math.PI * 0.5);
  const grommetMesh = makeMesh('cooker_cord_grommet', grommetGeo, matDarkTrim);
  grommetMesh.position.set(-L.rBodyX * 0.22, L.footH + L.plinthH * 0.55, -L.rBodyZ * 0.92);
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  const cordY = L.footH + 0.010 * S;
  const cordPts = [
    [-L.rBodyX * 0.22, L.footH + L.plinthH * 0.55, -L.rBodyZ * 0.90],
    [-L.rBodyX * 0.28, cordY + 0.008 * S, -L.rBodyZ - 0.042 * S],
    [-L.rBodyX * 0.42, cordY, -L.rBodyZ - 0.068 * S],
    [-L.rBodyX * 0.20, cordY, -L.rBodyZ - 0.095 * S],
    [L.rBodyX * 0.04, cordY + 0.002 * S, -L.rBodyZ - 0.088 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0052 * S, 18, 8, { profile: 'round' });
  const cordMesh = markNamedPart(makeMesh('cooker_power_cord', cordGeo, matDarkTrim));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const plugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.5));
  const plugMesh = makeMesh('cooker_power_plug', plugGeo, matDarkTrim);
  plugMesh.position.set(L.rBodyX * 0.09, cordY + 0.004 * S, -L.rBodyZ - 0.088 * S);
  plugMesh.rotation.y = 0.24;
  animGroup.add(plugMesh);
  plugGeo.dispose();

  const matRatingPlate = makeCanvasDecal('mat_cooker_rating_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#CFD7E0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#262C34';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL SC-550', w * 0.5, h * 0.30, w - 24);
    ctx2d.font = '11px sans-serif';
    ctx2d.fillText('240V ~ 50Hz  220W', w * 0.5, h * 0.66, w - 24);
  }, { width: 160, height: 80, roughness: 0.32, metalness: 0.40 });

  mountSurfaceDecal('cooker_back_rating_decal', outerBody, matRatingPlate, [0.095 * S, 0.044 * S], {
    face: '-z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 8. Simmering stew contents (structure knob: adds/removes interior food meshes)
  const stewSurfaceY = L.crockFloorY + (L.rimY - L.crockFloorY) * 0.64;
  if (hasStewContents) {
    const rBrothX = L.rCrockInnerX * 0.96;
    const brothGeo = makeLatheProfile([
      [0, L.crockFloorY + 0.018 * S],
      [rBrothX * 0.94, L.crockFloorY + 0.018 * S],
      [rBrothX, stewSurfaceY - 0.004 * S],
      [rBrothX * 0.96, stewSurfaceY + 0.003 * S],
      [rBrothX * 0.45, stewSurfaceY + 0.006 * S],
      [0, stewSurfaceY + 0.007 * S]
    ], 24, [1, 1, L.aspectZ]);
    const brothMesh = markNamedPart(makeMesh('cooker_stew_broth', brothGeo, matBroth));
    animGroup.add(brothMesh);
    brothGeo.dispose();

    const potatoGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.95, seed: 11 });
    const carrotGeo = makeLatheProfile([
      [0, -0.006 * S],
      [0.015 * S, -0.006 * S],
      [0.016 * S, 0],
      [0.015 * S, 0.006 * S],
      [0, 0.006 * S]
    ], 12);
    const herbGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.2, scaleX: 1.35, scaleY: 0.25, scaleZ: 0.75, seed: 19 });

    const potatoSpots = [[-0.055, 0.018], [0.048, -0.026], [-0.012, -0.042]];
    for (const [idx, [px, pz]] of potatoSpots.entries()) {
      const potChunk = makeMesh(`stew_potato_${idx + 1}`, potatoGeo, matPotato);
      potChunk.position.set(px * S, stewSurfaceY + 0.003 * S, pz * S);
      potChunk.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI, (rand() - 0.5) * 0.35);
      animGroup.add(potChunk);
    }

    const carrotSpots = [[0.058, 0.030], [-0.048, -0.030], [0.008, 0.038]];
    for (const [idx, [cx, cz]] of carrotSpots.entries()) {
      const carChunk = makeMesh(`stew_carrot_${idx + 1}`, carrotGeo, matCarrot);
      carChunk.position.set(cx * S, stewSurfaceY + 0.004 * S, cz * S);
      carChunk.rotation.set((rand() - 0.5) * 0.45, rand() * Math.PI, (rand() - 0.5) * 0.45);
      animGroup.add(carChunk);
    }

    const herbSpots = [[-0.018, 0.006], [0.028, 0.004], [-0.036, 0.040]];
    for (const [idx, [hx, hz]] of herbSpots.entries()) {
      const herb = makeMesh(`stew_herb_${idx + 1}`, herbGeo, matHerb);
      herb.position.set(hx * S, stewSurfaceY + 0.007 * S, hz * S);
      herb.rotation.set(0.08 * (rand() - 0.5), rand() * Math.PI, 0.08 * (rand() - 0.5));
      animGroup.add(herb);
    }

    potatoGeo.dispose();
    carrotGeo.dispose();
    herbGeo.dispose();
  }

  // 9. Articulated hinged tempered-glass dome lid (Zeroed Rest Pose + offset preview)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  // Hinge strap connecting the lid rim solidly to the rear hinge pin at [0, 0, 0]
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.016 * S, 0.044 * S, 0.004 * S, 1, 2.4));
  const hingeStrap = makeMesh('cooker_lid_hinge_strap', hingeStrapGeo, matMetal);
  hingeStrap.position.set(0, 0.004 * S, 0.016 * S);
  lidOffset.add(hingeStrap);
  hingeStrapGeo.dispose();

  // Stainless steel oval rim ring seating flush on the ceramic crock lip
  const lidRimGeo = makeLatheProfile([
    [L.rCrockInnerX + 0.004 * S, -0.004 * S],
    [L.rCrockOuterX + 0.016 * S, -0.004 * S],
    [L.rCrockOuterX + 0.020 * S, 0.007 * S],
    [L.rCrockOuterX + 0.008 * S, 0.016 * S],
    [L.rCrockInnerX + 0.008 * S, 0.014 * S],
    [L.rCrockInnerX + 0.004 * S, -0.004 * S]
  ], 32, [1, 1, L.aspectZ]);
  const lidRim = markNamedPart(makeMesh('cooker_lid_rim', lidRimGeo, matMetal));
  lidRim.position.set(0, 0.002 * S, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  // Tempered glass dome (closed solid thin dome with FrontSide + depthWrite: false)
  const rGlassX = L.rCrockOuterX + 0.004 * S;
  const glassDomeGeo = makeLatheProfile([
    [rGlassX, 0.010 * S],
    [rGlassX * 0.94, 0.028 * S],
    [rGlassX * 0.78, L.lidDomeH * 0.68],
    [rGlassX * 0.50, L.lidDomeH * 0.92],
    [rGlassX * 0.22, L.lidDomeH * 0.99],
    [0, L.lidDomeH]
  ], 28, [1, 1, L.aspectZ]);
  const glassDome = markNamedPart(makeMesh('cooker_lid_glass', glassDomeGeo, matGlass, false));
  glassDome.position.set(0, 0.002 * S, lidCenterZ);
  lidOffset.add(glassDome);
  glassDomeGeo.dispose();

  // Off-center stainless steam vent eyelet on the rear-right dome (asymmetric focal accent)
  const ventGeo = makeLatheProfile([
    [0.004 * S, -0.004 * S],
    [0.011 * S, -0.004 * S],
    [0.011 * S, 0.005 * S],
    [0.004 * S, 0.005 * S]
  ], 12);
  const ventMesh = makeMesh('cooker_lid_vent', ventGeo, matMetal);
  ventMesh.position.set(-L.rCrockOuterX * 0.36, L.lidDomeH * 0.84, lidCenterZ - L.rBodyZ * 0.24);
  ventMesh.rotation.set(-0.22, 0, 0.24);
  lidOffset.add(ventMesh);
  ventGeo.dispose();

  // Chunky cool-touch arched top lid handle + twin metal mounting collars
  const handleSpanX = L.rBodyX * 0.34;
  const lidHandlePts = [
    [-handleSpanX, L.lidDomeH * 0.88, lidCenterZ],
    [-handleSpanX * 0.86, L.lidDomeH + 0.028 * S, lidCenterZ],
    [0, L.lidDomeH + 0.038 * S, lidCenterZ],
    [handleSpanX * 0.86, L.lidDomeH + 0.028 * S, lidCenterZ],
    [handleSpanX, L.lidDomeH * 0.88, lidCenterZ]
  ];
  const lidHandleGeo = makeTaperedTube(lidHandlePts, [0.011 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.011 * S], 18, 10, { profile: 'round' });
  const lidHandle = markNamedPart(makeMesh('cooker_lid_handle', lidHandleGeo, matDarkTrim));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const handleCollarGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.016 * S, -0.006 * S],
    [0.014 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const collar = makeMesh(`cooker_lid_handle_collar_${sx > 0 ? 'l' : 'r'}`, handleCollarGeo, matMetal);
    collar.position.set(sx * handleSpanX, L.lidDomeH * 0.90, lidCenterZ);
    lidOffset.add(collar);
  }
  handleCollarGeo.dispose();

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, stewSurfaceY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.052 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_slow_cooker_body',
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