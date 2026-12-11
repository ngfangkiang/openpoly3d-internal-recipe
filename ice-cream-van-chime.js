// Asset: ice_cream_van_chime | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'ice_cream_van_chime',
  name: 'Ice Cream Van Chime',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'audio_chime', 'customizable_colorway'],
  sceneTags: ['retro', 'ice_cream', 'chime', 'music_box', 'megaphone', 'prop', 'vintage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed music-box drum chamber for pickup chips or status VFX',
    top_stack: 'Top center of the hinged inspection hood for small accessories',
    slot_1: 'Front acoustic chime emitter anchor for musical-note VFX or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pastel_mint',
      options: ['pastel_mint', 'strawberry_cream', 'vintage_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.70,
      min: 0.56,
      max: 0.86,
      step: 0.04
    },
    hasTwinHorns: {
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
      label: 'Pastel Mint Van Chime',
      values: { colorway: 'pastel_mint', accentColor: '', boxWidth: 0.70, hasTwinHorns: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dash Chime Box',
      values: { colorway: 'vintage_chrome', accentColor: '', boxWidth: 0.56, hasTwinHorns: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Strawberry Horn Unit',
      values: { colorway: 'strawberry_cream', accentColor: '', boxWidth: 0.86, hasTwinHorns: true, openAmount: 0.55, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Twilight Neon Chime',
      values: { colorway: 'pastel_mint', accentColor: '#00E5FF', boxWidth: 0.72, hasTwinHorns: true, openAmount: 0.40, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Service Unit',
      values: { colorway: 'strawberry_cream', accentColor: '#FF9E2C', boxWidth: 0.82, hasTwinHorns: false, openAmount: 0.70, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_megaphone_speaker',
    'soft_serve_ice_cream_sign',
    'vintage_cash_register',
    'street_vendor_bell_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pastel_mint', 'strawberry_cream', 'vintage_chrome'], 'pastel_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.56, 0.86, 0.70);
  const hasTwinHorns = options.hasTwinHorns !== undefined ? Boolean(options.hasTwinHorns) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasTwinHorns, openAmount, nightMode, scale: scaleVal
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
    pastel_mint:      { body: '#7FD1B9', trim: '#FFF6E5', chrome: '#C6D2DC', brass: '#D4A24C', iron: '#3A414A', felt: '#4A3548', horn: '#FF9EAA', glow: '#FF9E2C' },
    strawberry_cream: { body: '#F28CA2', trim: '#FFF5E1', chrome: '#CFD8E0', brass: '#E0AE52', iron: '#433842', felt: '#5C3040', horn: '#7FD1B9', glow: '#FF3B6B' },
    vintage_chrome:   { body: '#6D8AA6', trim: '#E8EDF2', chrome: '#D4DEE6', brass: '#CFA049', iron: '#2F3640', felt: '#313A46', horn: '#E05A5A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.pastel_mint;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.28 * S;
  const boxD = 0.42 * S;
  const footH = 0.032 * S;
  const lidH = 0.082 * S;
  const lidArchH = 0.042 * S;
  const lidHingeY = footH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const cavityDepth = boxH * 0.62;
  const cavityFloorY = lidHingeY - cavityDepth;
  const rDrum = 0.052 * S;
  const rHornLip = 0.104 * S;
  const hornOffsetX = boxW * 0.5 + 0.148 * S;
  const hornCenterY = footH + boxH * 0.86;
  const hornCenterZ = 0.045 * S;
  const L = strictLayout({
    S, boxW, boxH, boxD, footH, lidH, lidArchH, lidHingeY, lidHingeZ,
    cavityDepth, cavityFloorY, rDrum, rHornLip, hornOffsetX, hornCenterY, hornCenterZ,
    hasTwinHorns
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matBody = makeMat('mat_chime_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.10, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_chime_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.04
  });
  const matHorn = makeMat('mat_chime_horn', 'secondary_trim', {
    color: pal.horn, roughness: 0.40, metalness: 0.12
  });
  const matChrome = makeMat('mat_chime_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_chime_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_chime_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80
  });
  const matFelt = makeMat('mat_chime_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCone = makeMat('mat_chime_cone', 'wood_natural', {
    color: '#D49B54', roughness: 0.76, metalness: 0.02, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_chime_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_chime_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pastel_mint;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_chime_body) matByName.mat_chime_body.color.set(p.body);
    if (matByName.mat_chime_trim) matByName.mat_chime_trim.color.set(p.trim);
    if (matByName.mat_chime_horn) matByName.mat_chime_horn.color.set(p.horn);
    if (matByName.mat_chime_chrome) matByName.mat_chime_chrome.color.set(p.chrome);
    if (matByName.mat_chime_brass) matByName.mat_chime_brass.color.set(p.brass);
    if (matByName.mat_chime_iron) matByName.mat_chime_iron.color.set(p.iron);
    if (matByName.mat_chime_felt) matByName.mat_chime_felt.color.set(p.felt);
    if (matByName.mat_chime_glow) {
      matByName.mat_chime_glow.color.set(gHex);
      setDayEmissive(matByName.mat_chime_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_chime_glow, gHex, 1.45);
    }
  });

  // 1. Primary Hollow Chassis & Roof-Mount Feet
  const bodyGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.042 * S, L.cavityDepth, 0.015 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('chime_chassis', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.022 * S, 0.028 * S, L.boxD + 0.022 * S, 0.010 * S, 2, smoothVal));
  const plinthMesh = markNamedPart(makeMesh('chime_base_trim', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + 0.014 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const waistBeltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.016 * S, 0.020 * S, L.boxD + 0.016 * S, 0.008 * S, 1, 2.6));
  const waistBelt = makeMesh('chime_chrome_band', waistBeltGeo, matChrome);
  waistBelt.position.set(0, L.footH + L.boxH * 0.86, 0);
  animGroup.add(waistBelt);
  waistBeltGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.044 * S, 0.010 * S], [0.032 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 14);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.056 * S, 0.008 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.boxW * 0.5 - 0.052 * S);
      const fz = sz * (L.boxD * 0.5 - 0.052 * S);
      const foot = makeMesh(`chime_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFelt);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const clampBracket = makeMesh(`chime_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matIron);
      clampBracket.position.set(sx * (L.boxW * 0.5 - 0.016 * S), L.footH + 0.018 * S, sz * (L.boxD * 0.5 - 0.016 * S));
      animGroup.add(clampBracket);

      const bolt = makeMesh(`chime_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.boxW * 0.5 - 0.014 * S), L.footH + 0.034 * S, sz * (L.boxD * 0.5 - 0.014 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose(); clampGeo.dispose(); boltGeo.dispose();

  // 2. Interior Acoustic Felt Lining, Spinning Brass Chime Drum & Steel Comb
  const feltGeo = makeRoundedBox(L.boxW - 0.098 * S, 0.016 * S, L.boxD - 0.098 * S, 0.004 * S, 1, 2.4);
  const feltPad = makeMesh('chime_felt_liner', feltGeo, matFelt);
  feltPad.position.set(0, L.cavityFloorY + 0.008 * S, 0);
  animGroup.add(feltPad);
  feltGeo.dispose();

  const drumY = L.cavityFloorY + 0.094 * S;
  const drumZ = -0.025 * S;
  const drumLen = L.boxW - 0.19 * S;
  const drumPivot = markNamedPart(mountPivotAtLocal('drum_rotor_pivot', animGroup, [0, drumY, drumZ], {
    role: 'chime_drum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'x' }
  }));

  const drumGeo = makeLatheProfile([
    [0, -drumLen * 0.5], [L.rDrum * 1.06, -drumLen * 0.5], [L.rDrum * 1.06, -drumLen * 0.44],
    [L.rDrum, -drumLen * 0.44], [L.rDrum, drumLen * 0.44],
    [L.rDrum * 1.06, drumLen * 0.44], [L.rDrum * 1.06, drumLen * 0.5], [0, drumLen * 0.5]
  ], 18);
  const drumMesh = markNamedPart(makeMesh('chime_brass_drum', drumGeo, matBrass));
  drumMesh.rotation.z = -Math.PI * 0.5;
  drumPivot.add(drumMesh);
  drumGeo.dispose();

  const axleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, L.boxW - 0.072 * S, 10);
  const axleMesh = makeMesh('chime_drum_axle', axleGeo, matChrome);
  axleMesh.rotation.z = -Math.PI * 0.5;
  drumPivot.add(axleMesh);
  axleGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.014 * S, 6);
  for (let pi = 0; pi < 12; pi++) {
    const px = -drumLen * 0.36 + (pi / 11) * (drumLen * 0.72);
    const pAng = pi * 1.15;
    const pin = makeMesh(`chime_drum_pin_${pi + 1}`, pinGeo, matChrome);
    pin.position.set(px, Math.sin(pAng) * (L.rDrum + 0.004 * S), Math.cos(pAng) * (L.rDrum + 0.004 * S));
    pin.rotation.x = Math.PI * 0.5 - pAng;
    drumPivot.add(pin);
  }
  pinGeo.dispose();

  const combBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(drumLen * 0.94, 0.022 * S, 0.036 * S, 0.005 * S, 1, 2.8));
  const combBar = markNamedPart(makeMesh('chime_comb_bar', combBarGeo, matBrass));
  combBar.position.set(0, L.cavityFloorY + 0.056 * S, 0.088 * S);
  animGroup.add(combBar);
  combBarGeo.dispose();

  for (let ti = 0; ti < 7; ti++) {
    const tFrac = ti / 6;
    const tx = -drumLen * 0.38 + tFrac * (drumLen * 0.76);
    const tineLen = (0.042 + tFrac * 0.024) * S;
    const tineGeo = makeRoundedBox(0.012 * S, 0.008 * S, tineLen, 0.002 * S, 1, 2.4);
    const tine = makeMesh(`chime_comb_tine_${ti + 1}`, tineGeo, matChrome);
    tine.position.set(tx, L.cavityFloorY + 0.068 * S, 0.080 * S - tineLen * 0.5);
    animGroup.add(tine);
    tineGeo.dispose();
  }

  // 3. Front Control Console, Tune Selector Dial, Push Buttons & Chime Lever
  const consoleW = L.boxW * 0.78;
  const consoleH = L.boxH * 0.64;
  const consoleD = 0.030 * S;
  const consoleGeo = makeRecessedPanel(consoleW, consoleH, consoleD, 0.016 * S, 0.008 * S, 0.006 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('chime_front_console', consoleGeo, matTrim));
  consoleMesh.position.set(0, L.footH + L.boxH * 0.48, L.boxD * 0.5 + 0.014 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const matNameplate = makeCanvasDecal('mat_chime_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E85D75';
    ctx2d.fillRect(22, 22, w - 44, 34);
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MELODY CHIME MK-IV', w * 0.5, 40, w - 64);
    ctx2d.fillStyle = '#2F3640';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('ICE CREAM VAN', w * 0.5, h * 0.60, w - 64);
    ctx2d.fillStyle = '#4B9E8A';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('GREENSLEEVES · 12V', w * 0.5, h * 0.80, w - 64);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.06, transparent: false });

  mountSurfaceDecal('chime_nameplate_decal', consoleMesh, matNameplate, [consoleW * 0.44, consoleH * 0.44], {
    face: '+z',
    offsetUV: [-consoleW * 0.14, consoleH * 0.14],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Circular Tune Selector Dial on Right of Front Console
  const rDial = 0.042 * S;
  const dialX = consoleW * 0.28;
  const dialY = L.footH + L.boxH * 0.54;
  const dialZ = L.boxD * 0.5 + 0.028 * S;
  const dialBezelGeo = makeLatheProfile([
    [0, 0], [rDial * 1.12, 0], [rDial * 1.12, 0.012 * S], [rDial, 0.016 * S], [0, 0.016 * S]
  ], 18);
  const dialBezel = markNamedPart(makeMesh('chime_tune_dial_bezel', dialBezelGeo, matBrass));
  dialBezel.rotation.x = Math.PI * 0.5;
  dialBezel.position.set(dialX, dialY, dialZ);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_chime_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF8EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.40, h * 0.5 + Math.sin(a) * h * 0.40);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E85D75';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TUNE', w * 0.5, h * 0.28, w * 0.55);
  }, { width: 128, height: 128, roughness: 0.30, metalness: 0.05, clipCircle: true });

  mountSurfaceDecal('chime_tune_dial_face', dialBezel, matDialDecal, [rDial * 1.76, rDial * 1.76], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const knobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.038 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  const dialKnob = makeMesh('chime_dial_pointer', knobGeo, matIron);
  dialKnob.position.set(dialX, dialY, dialZ + 0.024 * S);
  dialKnob.rotation.z = -0.55;
  animGroup.add(dialKnob);
  knobGeo.dispose();

  // 4 Tactile Bakelite Melody Push-Buttons
  const btnColors = [matHorn, matBrass, matBody, matGlow];
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.4));
  for (let bi = 0; bi < 4; bi++) {
    const bx = -consoleW * 0.34 + bi * 0.044 * S;
    const btn = makeMesh(`chime_melody_btn_${bi + 1}`, btnGeo, btnColors[bi]);
    btn.position.set(bx, L.footH + L.boxH * 0.28, L.boxD * 0.5 + 0.032 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // Pilot Indicator Lamp Jewel
  const lampBezelGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.012 * S], [0.016 * S, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const lampBezel = makeMesh('chime_pilot_bezel', lampBezelGeo, matChrome);
  lampBezel.rotation.x = Math.PI * 0.5;
  lampBezel.position.set(dialX - 0.068 * S, L.footH + L.boxH * 0.28, L.boxD * 0.5 + 0.026 * S);
  animGroup.add(lampBezel);
  lampBezelGeo.dispose();

  const lampLens = makeMesh('chime_pilot_lamp', new THREE.SphereGeometry(0.015 * S, 12, 10), matGlow, false);
  lampLens.position.set(dialX - 0.068 * S, L.footH + L.boxH * 0.28, L.boxD * 0.5 + 0.040 * S);
  animGroup.add(lampLens);

  // Articulated Front-Right Chime Activation Lever (lever_pivot)
  const leverX = L.boxW * 0.5 - 0.048 * S;
  const leverY = L.footH + L.boxH * 0.32;
  const leverZ = L.boxD * 0.5 + 0.018 * S;
  const leverBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.052 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const leverBase = makeMesh('chime_lever_housing', leverBaseGeo, matIron);
  leverBase.position.set(leverX, leverY, leverZ);
  animGroup.add(leverBase);
  leverBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, leverY, leverZ + 0.010 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-10, 55] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [openAmount * 0.72, 0, 0] });

  const leverStem = makeStrutBetween('chime_lever_stem', [0, 0, 0], [0, 0.056 * S, 0.036 * S], 0.007 * S, matChrome, {
    embed: 0.008 * S, radialSeg: 10, parent: leverOffset
  });
  const leverKnob = makeMesh('chime_lever_knob', new THREE.SphereGeometry(0.019 * S, 12, 10), matHorn);
  leverKnob.position.set(0, 0.060 * S, 0.040 * S);
  leverOffset.add(leverKnob);

  // 4. Hinged Vaulted Inspection Hood (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.boxW, L.boxW * 0.96, L.lidH, L.boxD, L.boxD * 0.96, L.lidArchH, {
    hollow: true, wallThickness: 0.026 * S
  });
  const lidMesh = markNamedPart(makeMesh('chime_inspection_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const viewFrameW = L.boxW * 0.64;
  const viewFrameD = L.boxD * 0.54;
  const viewFrameGeo = makeRecessedPanel(viewFrameW, 0.024 * S, viewFrameD, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' });
  const viewFrame = markNamedPart(makeMesh('chime_window_frame', viewFrameGeo, matChrome));
  viewFrame.position.set(0, L.lidH + L.lidArchH - 0.004 * S, L.boxD * 0.5);
  lidOffset.add(viewFrame);
  viewFrameGeo.dispose();

  const glassGeo = makeRoundedBox(viewFrameW - 0.046 * S, 0.010 * S, viewFrameD - 0.046 * S, 0.003 * S, 1, 2.2);
  const glassPane = markNamedPart(makeMesh('chime_window_glass', glassGeo, matGlass, false));
  glassPane.position.set(0, L.lidH + L.lidArchH - 0.002 * S, L.boxD * 0.5);
  lidOffset.add(glassPane);
  glassGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0.032 * S], [0.028 * S, 0.032 * S], [0.022 * S, -0.042 * S], [0, -0.056 * S], [-0.022 * S, -0.042 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const lidClasp = makeMesh('chime_lid_clasp', claspGeo, matBrass);
  lidClasp.position.set(0, 0.006 * S, L.boxD + 0.008 * S);
  lidOffset.add(lidClasp);
  claspGeo.dispose();

  // 5. Rear Details (Back-3/4 Polish): Hinges, Heat-Sink Louvers, Junction Box & Spec Plate
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.046 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`chime_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matChrome);
    hinge.position.set(sx * (L.boxW * 0.28), L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.48, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4));
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`chime_rear_fin_${fi + 1}`, finGeo, matChrome);
    fin.position.set(-L.boxW * 0.14, L.footH + 0.068 * S + fi * 0.038 * S, -L.boxD * 0.5 - 0.010 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.10 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  const jBox = markNamedPart(makeMesh('chime_rear_junction', jBoxGeo, matIron));
  jBox.position.set(L.boxW * 0.26, L.footH + 0.11 * S, -L.boxD * 0.5 - 0.018 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const powerCordGeo = makeTaperedTube([
    [L.boxW * 0.26, L.footH + 0.065 * S, -L.boxD * 0.5 - 0.022 * S],
    [L.boxW * 0.26, L.footH + 0.026 * S, -L.boxD * 0.5 - 0.046 * S],
    [L.boxW * 0.16, L.footH + 0.022 * S, -L.boxD * 0.5 - 0.038 * S],
    [L.boxW * 0.08, L.footH + 0.024 * S, -L.boxD * 0.5 + 0.006 * S]
  ], 0.010 * S, 14, 8);
  animGroup.add(makeMesh('chime_power_cord', powerCordGeo, matFelt));
  powerCordGeo.dispose();

  const matRearSpec = makeCanvasDecal('mat_chime_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C6D2DC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('12V DC · 8 OHM', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('SER #IC-1968', w * 0.5, h * 0.68, w - 32);
  }, { width: 192, height: 96, roughness: 0.36, metalness: 0.22, transparent: false });
  mountSurfaceDecal('chime_rear_spec_plate', bodyMesh, matRearSpec, [0.16 * S, 0.072 * S], {
    face: '-z',
    offsetUV: [L.boxW * 0.25, 0.078 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Asymmetric Hero Accent: Left-Rear Illuminated Soft-Serve Swirl Mascot Finial
  const mascotX = L.boxW * 0.5 + 0.044 * S;
  const mascotZ = -L.boxD * 0.5 + 0.052 * S;
  const mascotBaseY = L.footH + L.boxH * 0.72;
  makeStrutBetween('chime_mascot_arm', [L.boxW * 0.5 - 0.012 * S, mascotBaseY - 0.012 * S, mascotZ], [mascotX, mascotBaseY, mascotZ], 0.014 * S, matChrome, {
    embed: 0.010 * S, radialSeg: 10, parent: animGroup
  });

  const coneGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.028 * S, 0.064 * S], [0.032 * S, 0.072 * S], [0, 0.072 * S]
  ], 14);
  const coneMesh = markNamedPart(makeMesh('chime_mascot_cone', coneGeo, matCone));
  coneMesh.position.set(mascotX, mascotBaseY - 0.006 * S, mascotZ);
  animGroup.add(coneMesh);
  coneGeo.dispose();

  const swirlGeo = makeLatheProfile([
    [0, 0], [0.035 * S, 0.006 * S], [0.037 * S, 0.022 * S], [0.028 * S, 0.034 * S],
    [0.030 * S, 0.046 * S], [0.019 * S, 0.062 * S], [0.021 * S, 0.072 * S], [0.006 * S, 0.094 * S], [0, 0.098 * S]
  ], 16);
  const swirlMesh = markNamedPart(makeMesh('chime_mascot_swirl', swirlGeo, matTrim));
  swirlMesh.position.set(mascotX, mascotBaseY + 0.062 * S, mascotZ);
  animGroup.add(swirlMesh);
  swirlGeo.dispose();

  const cherryMesh = makeMesh('chime_mascot_cherry', new THREE.SphereGeometry(0.013 * S, 10, 8), matGlow, false);
  cherryMesh.position.set(mascotX, mascotBaseY + 0.162 * S, mascotZ);
  animGroup.add(cherryMesh);

  // 7. Structure Knob: Twin Flared Megaphone Speaker Horns (Outside Lid Sweep Arc)
  if (L.hasTwinHorns) {
    const hornGeo = makeLatheProfile([
      [0, -0.135 * S], [0.036 * S, -0.135 * S], [0.046 * S, -0.118 * S],
      [0.046 * S, -0.068 * S], [0.034 * S, -0.052 * S], [0.038 * S, -0.010 * S],
      [0.056 * S, 0.045 * S], [0.088 * S, 0.105 * S], [L.rHornLip, 0.138 * S],
      [L.rHornLip + 0.008 * S, 0.146 * S], [L.rHornLip - 0.004 * S, 0.152 * S],
      [L.rHornLip - 0.014 * S, 0.138 * S], [0.072 * S, 0.092 * S],
      [0.038 * S, 0.025 * S], [0.022 * S, -0.032 * S], [0, -0.032 * S]
    ], 22);
    const plugGeo = makeLatheProfile([
      [0, -0.036 * S], [0.019 * S, -0.036 * S], [0.020 * S, 0.028 * S], [0.012 * S, 0.068 * S], [0, 0.082 * S]
    ], 14);
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.076 * S, 0.086 * S, 0.008 * S, 1, 2.6));
    const clampRingGeo = new THREE.TorusGeometry(0.044 * S, 0.009 * S, 8, 16);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const bossX = sx * (L.boxW * 0.5 + 0.012 * S);
      const bossY = L.footH + L.boxH * 0.56;
      const boss = makeMesh(`chime_horn_boss_${sideTag}`, bossGeo, matIron);
      boss.position.set(bossX, bossY, L.hornCenterZ - 0.02 * S);
      animGroup.add(boss);

      const hx = sx * L.hornOffsetX;
      makeStrutBetween(`chime_horn_arm_${sideTag}`, [bossX, bossY + 0.012 * S, L.hornCenterZ - 0.02 * S], [hx, L.hornCenterY - 0.036 * S, L.hornCenterZ - 0.03 * S], [0.016 * S, 0.013 * S], matChrome, {
        embed: 0.014 * S, radialSeg: 10, parent: animGroup
      });

      const hornMount = new THREE.Group();
      hornMount.name = `chime_horn_assembly_${sideTag}`;
      hornMount.position.set(hx, L.hornCenterY, L.hornCenterZ);
      hornMount.rotation.set(-0.10, sx * 0.18, 0);
      animGroup.add(hornMount);

      const hornBell = markNamedPart(makeMesh(`chime_horn_bell_${sideTag}`, hornGeo, matHorn));
      hornBell.rotation.x = Math.PI * 0.5;
      hornMount.add(hornBell);

      const phasePlug = makeMesh(`chime_horn_plug_${sideTag}`, plugGeo, matChrome);
      phasePlug.rotation.x = Math.PI * 0.5;
      hornMount.add(phasePlug);

      const ring = makeMesh(`chime_horn_collar_${sideTag}`, clampRingGeo, matBrass);
      ring.position.set(0, 0, -0.038 * S);
      hornMount.add(ring);

      const cableGeo = makeTaperedTube([
        [hx, L.hornCenterY - 0.015 * S, L.hornCenterZ - 0.118 * S],
        [hx - sx * 0.032 * S, L.hornCenterY - 0.072 * S, L.hornCenterZ - 0.132 * S],
        [sx * (L.boxW * 0.5 + 0.038 * S), bossY - 0.038 * S, L.hornCenterZ - 0.088 * S],
        [sx * (L.boxW * 0.5 - 0.008 * S), bossY - 0.028 * S, L.hornCenterZ - 0.055 * S]
      ], 0.008 * S, 14, 8);
      animGroup.add(makeMesh(`chime_horn_cable_${sideTag}`, cableGeo, matFelt));
      cableGeo.dispose();
    }
    hornGeo.dispose(); plugGeo.dispose(); bossGeo.dispose(); clampRingGeo.dispose();
  } else {
    // Compact Dash Variant: Flush Top-Side Acoustic Grille Louvers
    const grilleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.016 * S, L.boxD * 0.58, 0.004 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      for (let gi = 0; gi < 3; gi++) {
        const louver = makeMesh(`chime_side_louver_${sx > 0 ? 'l' : 'r'}_${gi + 1}`, grilleGeo, matChrome);
        louver.position.set(sx * (L.boxW * 0.5 + 0.008 * S), L.footH + 0.085 * S + gi * 0.044 * S, 0.02 * S);
        animGroup.add(louver);
      }
    }
    grilleGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.008 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.boxH * 0.65, L.boxD * 0.5 + 0.06 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_chime_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_chime_lid',
    type: 'box',
    parentNode: lidOffset,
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