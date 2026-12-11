// Asset: vintage_slot_arm | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'vintage_slot_arm',
  name: 'Vintage Slot Arm',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trigger', 'pull_lever', 'customizable_colorway'],
  sceneTags: ['retro', 'vintage', 'slot', 'arcade', 'lever', 'casino', 'mechanical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of housing or bell dome for small retro toppers or status VFX',
    slot_1: 'Top of the pull knob moving with the lever arm for glowing charm or status VFX',
    wall_mount: 'Left side mounting flange for attaching to a vintage slot cabinet or conduit'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vegas_crimson',
      options: ['vegas_crimson', 'emerald_mint', 'brass_noir']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.42,
      max: 0.78,
      step: 0.04
    },
    hasJackpotBell: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pullAmount: {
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
      label: 'Vegas Crimson Pull Arm',
      values: { colorway: 'vegas_crimson', accentColor: '', armLength: 0.58, hasJackpotBell: true, pullAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Brass Lever',
      values: { colorway: 'brass_noir', accentColor: '', armLength: 0.42, hasJackpotBell: false, pullAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Emerald Bandit Arm',
      values: { colorway: 'emerald_mint', accentColor: '', armLength: 0.78, hasJackpotBell: true, pullAmount: 0.6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Jackpot Pulled Night',
      values: { colorway: 'vegas_crimson', accentColor: '#FF9E2C', armLength: 0.62, hasJackpotBell: true, pullAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Arcade Lever',
      values: { colorway: 'emerald_mint', accentColor: '#00E5FF', armLength: 0.70, hasJackpotBell: false, pullAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_coin_acceptor',
    'arcade_joystick_console',
    'retro_jackpot_marquee',
    'brass_token_dispenser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vegas_crimson', 'emerald_mint', 'brass_noir'], 'vegas_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 0.42, 0.78, 0.58);
  const hasJackpotBell = options.hasJackpotBell !== undefined ? Boolean(options.hasJackpotBell) : true;
  const pullAmount = clamp(options.pullAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, hasJackpotBell, pullAmount, nightMode, scale: scaleVal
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
    vegas_crimson: {
      body: '#464E59',
      enamel: '#B8323E',
      knob: '#D92B3A',
      chrome: '#C8D2DC',
      brass: '#D4A24C',
      rubber: '#2B3038',
      glow: '#FF9E2C'
    },
    emerald_mint: {
      body: '#3C5452',
      enamel: '#2E8B6E',
      knob: '#E8C55A',
      chrome: '#CFD8E0',
      brass: '#D9A74A',
      rubber: '#262E32',
      glow: '#00E5FF'
    },
    brass_noir: {
      body: '#343840',
      enamel: '#5C4332',
      knob: '#F2E4C8',
      chrome: '#B6C0CA',
      brass: '#E0AC48',
      rubber: '#22252A',
      glow: '#FF6B35'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vegas_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 0.34 * S;
  const plinthH = 0.065 * S;
  const plinthD = 0.36 * S;
  const footH = 0.022 * S;
  const housingW = 0.24 * S;
  const housingH = 0.30 * S;
  const housingD = 0.28 * S;
  const housingBaseY = footH + plinthH;
  const housingCenterY = housingBaseY + housingH * 0.5;
  const housingTopY = housingBaseY + housingH;
  const rHub = 0.088 * S;
  const hubDepth = 0.068 * S;
  const hubCenterX = housingW * 0.5 + hubDepth * 0.45;
  const hubCenterY = housingBaseY + housingH * 0.54;
  const hubCenterZ = 0.01 * S;
  const armLen = armLength * S;
  const armOutX = 0.095 * S;
  const rShaftBase = 0.022 * S;
  const rShaftTip = 0.016 * S;
  const rKnob = 0.056 * S;
  const rDial = 0.048 * S;
  const rBell = 0.072 * S;
  const bellH = 0.085 * S;
  const rRivet = 0.0085 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, footH,
    housingW, housingH, housingD, housingBaseY, housingCenterY, housingTopY,
    rHub, hubDepth, hubCenterX, hubCenterY, hubCenterZ,
    armLen, armOutX, rShaftBase, rShaftTip, rKnob, rDial, rBell, bellH, rRivet,
    smoothVal, hasJackpotBell: hasJackpotBell ? 1 : 0
  });

  const matBody = makeMat('mat_slot_cast_iron', 'primary_surface', {
    color: pal.body, roughness: 0.74, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matEnamel = makeMat('mat_slot_enamel', 'secondary_trim', {
    color: pal.enamel, roughness: 0.44, metalness: 0.08, clearcoat: 0.45
  });
  const matChrome = makeMat('mat_slot_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_slot_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_slot_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matKnob = makeMat('mat_slot_knob', 'cloth_accent', {
    color: pal.knob, roughness: 0.12, metalness: 0.06,
    clearcoat: 0.85, clearcoatRoughness: 0.10
  });
  const matGlass = makeMat('mat_slot_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_slot_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vegas_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_slot_cast_iron) matByName.mat_slot_cast_iron.color.set(p.body);
    if (matByName.mat_slot_enamel) matByName.mat_slot_enamel.color.set(p.enamel);
    if (matByName.mat_slot_chrome) matByName.mat_slot_chrome.color.set(p.chrome);
    if (matByName.mat_slot_brass) matByName.mat_slot_brass.color.set(p.brass);
    if (matByName.mat_slot_rubber) matByName.mat_slot_rubber.color.set(p.rubber);
    if (matByName.mat_slot_knob) matByName.mat_slot_knob.color.set(p.knob);
    if (matByName.mat_slot_glow) {
      matByName.mat_slot_glow.color.set(gHex);
      setDayEmissive(matByName.mat_slot_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_slot_glow, gHex, 1.45);
    }
  });

  // --- Primary Base Plinth & Rubber Feet ---
  const footGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.032 * S, L.footH * 0.45],
    [0.026 * S, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`slot_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.048 * S), 0, sz * (L.plinthD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW, L.plinthH, L.plinthD, 0.018 * S, { segments: 2, smoothness: L.smoothVal, taper: 0.92 }
  ));
  const plinthMesh = markNamedPart(makeMesh('slot_base_plinth', plinthGeo, matBody));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.housingW + 0.042 * S, 0.022 * S, L.housingD + 0.042 * S, 0.008 * S, 2, L.smoothVal
  ));
  const collarMesh = makeMesh('slot_base_collar', collarGeo, matBrass);
  collarMesh.position.set(0, L.housingBaseY + 0.005 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // --- Primary Cast-Iron & Enamel Mechanical Housing ---
  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.housingW, L.housingH, L.housingD, 0.024 * S, { segments: 2, smoothness: L.smoothVal, taper: 0.95 }
  ));
  const housingMesh = markNamedPart(makeMesh('slot_main_housing', housingGeo, matBody));
  housingMesh.position.set(0, L.housingCenterY, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const enamelBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.housingW + 0.014 * S, L.housingH * 0.52, L.housingD + 0.014 * S, 0.016 * S, 2, L.smoothVal
  ));
  const enamelBand = markNamedPart(makeMesh('slot_enamel_shroud', enamelBandGeo, matEnamel));
  enamelBand.position.set(0, L.housingCenterY + 0.012 * S, 0);
  animGroup.add(enamelBand);
  enamelBandGeo.dispose();

  // Art-Deco top speed-fins
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.housingD * 0.42, 0],
    [L.housingD * 0.42, 0],
    [L.housingD * 0.34, 0.022 * S],
    [-L.housingD * 0.34, 0.022 * S]
  ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  for (const [fi, fx] of [[1, -0.055 * S], [2, 0], [3, 0.055 * S]]) {
    const fin = makeMesh(`slot_top_fin_${fi}`, finGeo, matChrome);
    fin.position.set(fx, L.housingTopY - 0.004 * S, 0);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // --- Front (+Z) Recessed Nameplate, Dial Gauge & Glowing Indicator ---
  const frontPanelGeo = makeRecessedPanel(
    L.housingW * 0.78, 0.088 * S, 0.024 * S, 0.012 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }
  );
  const frontPanel = markNamedPart(makeMesh('slot_front_plate', frontPanelGeo, matBrass));
  frontPanel.position.set(0, L.housingBaseY + L.housingH * 0.24, L.housingD * 0.5 + 0.006 * S);
  animGroup.add(frontPanel);
  frontPanelGeo.dispose();

  const matNameDecal = makeCanvasDecal('mat_slot_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1A16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0AC48';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6D365';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUCKY 7', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#FFE8B6';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('PULL TO SPIN', w * 0.5, h * 0.74, w - 40);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.20, transparent: false });
  mountSurfaceDecal('slot_front_nameplate', frontPanel, matNameDecal, [L.housingW * 0.62, 0.058 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Front circular tension dial gauge
  const dialBezelGeo = makeLatheProfile([
    [0, 0], [L.rDial * 1.12, 0], [L.rDial * 1.12, 0.018 * S],
    [L.rDial * 0.96, 0.024 * S], [L.rDial * 0.88, 0.012 * S], [0, 0.012 * S]
  ], 18);
  const dialBezel = markNamedPart(makeMesh('slot_tension_dial', dialBezelGeo, matBrass));
  dialBezel.rotation.x = Math.PI * 0.5;
  dialBezel.position.set(0, L.housingBaseY + L.housingH * 0.66, L.housingD * 0.5 + 0.006 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_slot_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.70, cy + Math.sin(a) * rad * 0.70);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#3A414A';
      ctx2d.lineWidth = 5;
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('777', cx, cy + rad * 0.48, rad * 1.1);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.40);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.08 });
  mountSurfaceDecal('slot_dial_face', dialBezel, matDialDecal, [L.rDial * 1.66, L.rDial * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Glowing front indicator lens above dial
  const indicatorRimGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.012 * S], [0.016 * S, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const indicatorRim = makeMesh('slot_indicator_rim', indicatorRimGeo, matChrome);
  indicatorRim.rotation.x = Math.PI * 0.5;
  indicatorRim.position.set(0, L.housingBaseY + L.housingH * 0.88, L.housingD * 0.5 + 0.004 * S);
  animGroup.add(indicatorRim);
  indicatorRimGeo.dispose();

  const indicatorLensGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.013 * S, 0.010 * S], [0.008 * S, 0.018 * S], [0, 0.020 * S]
  ], 12);
  const indicatorLens = markNamedPart(makeMesh('slot_indicator_lens', indicatorLensGeo, matGlow, false));
  indicatorLens.rotation.x = Math.PI * 0.5;
  indicatorLens.position.set(0, L.housingBaseY + L.housingH * 0.88, L.housingD * 0.5 + 0.012 * S);
  animGroup.add(indicatorLens);
  indicatorLensGeo.dispose();

  // --- Back (-Z) Inspection Panel & Tensioner Mechanism (Back-3/4 Polish) ---
  const backPanelGeo = makeRecessedPanel(
    L.housingW * 0.74, L.housingH * 0.62, 0.022 * S, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }
  );
  const backPanel = markNamedPart(makeMesh('slot_rear_inspection_plate', backPanelGeo, matBody));
  backPanel.position.set(0, L.housingCenterY, -L.housingD * 0.5 - 0.005 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const rearRod = makeStrutBetween(
    'slot_rear_tension_rod',
    [-0.045 * S, L.housingBaseY + 0.055 * S, -L.housingD * 0.5 - 0.018 * S],
    [-0.045 * S, L.housingTopY - 0.055 * S, -L.housingD * 0.5 - 0.018 * S],
    0.010 * S,
    matChrome,
    { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(rearRod);

  const springRingGeo = new THREE.TorusGeometry(0.017 * S, 0.0045 * S, 8, 14);
  for (let i = 0; i < 5; i++) {
    const coil = makeMesh(`slot_rear_spring_${i + 1}`, springRingGeo, matBrass);
    coil.rotation.x = Math.PI * 0.5;
    coil.position.set(-0.045 * S, L.housingBaseY + 0.095 * S + i * 0.024 * S, -L.housingD * 0.5 - 0.018 * S);
    animGroup.add(coil);
  }
  springRingGeo.dispose();

  const rearCapGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.018 * S], [0.020 * S, 0.024 * S], [0, 0.024 * S]
  ], 14);
  const rearCap = makeMesh('slot_rear_conduit_cap', rearCapGeo, matBrass);
  rearCap.rotation.x = -Math.PI * 0.5;
  rearCap.position.set(0.046 * S, L.housingBaseY + 0.085 * S, -L.housingD * 0.5 - 0.006 * S);
  animGroup.add(rearCap);
  rearCapGeo.dispose();

  // --- Left (-X) Cabinet Mounting Flange & Fasteners ---
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.026 * S, L.housingH * 0.82, L.housingD * 0.84, 0.009 * S, 2, L.smoothVal
  ));
  const flangeMesh = markNamedPart(makeMesh('slot_mount_flange', flangeGeo, matChrome));
  flangeMesh.position.set(-L.housingW * 0.5 - 0.008 * S, L.housingCenterY, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sy of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fRivet = makeMesh(`slot_flange_bolt_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'r'}`, rivetGeo, matBrass);
      fRivet.position.set(-L.housingW * 0.5 - 0.021 * S, L.housingCenterY + sy * (L.housingH * 0.30), sz * (L.housingD * 0.31));
      animGroup.add(fRivet);

      const bRivet = makeMesh(`slot_rear_bolt_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'r'}`, rivetGeo, matBrass);
      bRivet.position.set(sz * (L.housingW * 0.30), L.housingCenterY + sy * (L.housingH * 0.24), -L.housingD * 0.5 - 0.015 * S);
      animGroup.add(bRivet);
    }
  }
  rivetGeo.dispose();

  // --- Right (+X) Static Drum Collar & Curved Travel Guide ---
  const drumStaticGeo = makeLatheProfile([
    [0, 0], [L.rHub * 1.14, 0], [L.rHub * 1.14, 0.028 * S],
    [L.rHub * 1.02, 0.040 * S], [0, 0.040 * S]
  ], 20);
  const drumStatic = markNamedPart(makeMesh('slot_drum_collar', drumStaticGeo, matBrass));
  drumStatic.rotation.z = -Math.PI * 0.5;
  drumStatic.position.set(L.housingW * 0.5 - 0.008 * S, L.hubCenterY, L.hubCenterZ);
  animGroup.add(drumStatic);
  drumStaticGeo.dispose();

  // --- Optional Structural Top Jackpot Bell Assembly ---
  if (hasJackpotBell) {
    const bellStemGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.026 * S, 0.018 * S],
      [0.016 * S, 0.036 * S], [0, 0.036 * S]
    ], 14);
    const bellStem = makeMesh('slot_bell_pedestal', bellStemGeo, matBrass);
    bellStem.position.set(0, L.housingTopY - 0.006 * S, -0.01 * S);
    animGroup.add(bellStem);
    bellStemGeo.dispose();

    const bellDomeGeo = makeLatheProfile([
      [0, 0], [L.rBell * 1.04, 0], [L.rBell, L.bellH * 0.18],
      [L.rBell * 0.92, L.bellH * 0.55], [L.rBell * 0.62, L.bellH * 0.85],
      [L.rBell * 0.22, L.bellH * 0.98], [0, L.bellH]
    ], 22);
    const bellDome = markNamedPart(makeMesh('slot_jackpot_bell', bellDomeGeo, matChrome));
    bellDome.position.set(0, L.housingTopY + 0.022 * S, -0.01 * S);
    animGroup.add(bellDome);
    bellDomeGeo.dispose();

    const beaconGlowGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.026 * S, 0.018 * S],
      [0.018 * S, 0.034 * S], [0, 0.038 * S]
    ], 16);
    const beaconGlow = markNamedPart(makeMesh('slot_bell_beacon', beaconGlowGeo, matGlow, false));
    beaconGlow.position.set(0, L.housingTopY + 0.020 * S + L.bellH, -0.01 * S);
    animGroup.add(beaconGlow);
    beaconGlowGeo.dispose();

    const beaconGlassGeo = makeLatheProfile([
      [0, 0], [0.030 * S, 0], [0.032 * S, 0.022 * S],
      [0.022 * S, 0.042 * S], [0, 0.046 * S]
    ], 16);
    const beaconGlass = makeMesh('slot_bell_glass_cap', beaconGlassGeo, matGlass, false);
    beaconGlass.position.set(0, L.housingTopY + 0.018 * S + L.bellH, -0.01 * S);
    animGroup.add(beaconGlass);
    beaconGlassGeo.dispose();

    const clapperArm = makeStrutBetween(
      'slot_bell_clapper_arm',
      [0, L.housingTopY + 0.012 * S, 0.068 * S],
      [0, L.housingTopY + 0.065 * S, 0.072 * S],
      0.006 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
    animGroup.add(clapperArm);

    const clapperHeadGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
    const clapperHead = makeMesh('slot_bell_clapper_head', clapperHeadGeo, matBrass);
    clapperHead.position.set(0, L.housingTopY + 0.068 * S, 0.072 * S);
    animGroup.add(clapperHead);
    clapperHeadGeo.dispose();
  }

  // --- Articulated Lever Hinge Pivot (+X Pitch Pulls Handle Forward +Z) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.hubCenterX, L.hubCenterY, L.hubCenterZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 82] },
    defaultOpenRatio: pullAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [pullAmount * 1.32, 0, 0] });

  // Rotating Chrome Pivot Hub & End Cap
  const hubGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rHub * 0.88, -0.016 * S], [L.rHub * 0.92, 0.018 * S],
    [L.rHub * 0.78, 0.056 * S], [L.rHub * 0.45, 0.068 * S], [0, 0.072 * S]
  ], 20);
  const hubMesh = markNamedPart(makeMesh('slot_lever_hub', hubGeo, matChrome));
  hubMesh.rotation.z = -Math.PI * 0.5;
  hubMesh.position.set(0, 0, 0);
  leverOffset.add(hubMesh);
  hubGeo.dispose();

  const hubCapGeo = makeLatheProfile([
    [0, 0], [L.rHub * 0.36, 0], [L.rHub * 0.34, 0.014 * S],
    [L.rHub * 0.22, 0.020 * S], [0, 0.022 * S]
  ], 14);
  const hubCap = makeMesh('slot_lever_hub_cap', hubCapGeo, matEnamel);
  hubCap.rotation.z = -Math.PI * 0.5;
  hubCap.position.set(0.060 * S, 0, 0);
  leverOffset.add(hubCap);
  hubCapGeo.dispose();

  // Gooseneck Chrome Lever Shaft
  const shaftPts = [
    [0.018 * S, 0, 0],
    [L.armOutX * 0.65, 0.015 * S, 0],
    [L.armOutX, 0.085 * S, 0.008 * S],
    [L.armOutX * 1.04, L.armLen * 0.52, 0.016 * S],
    [L.armOutX * 0.96, L.armLen * 0.88, 0.010 * S],
    [L.armOutX * 0.96, L.armLen, 0.010 * S]
  ];
  const shaftRadii = [
    L.rShaftBase * 1.15, L.rShaftBase * 1.05, L.rShaftBase,
    L.rShaftBase * 0.86, L.rShaftTip, L.rShaftTip * 0.95
  ];
  const shaftGeo = makeTaperedTube(shaftPts, shaftRadii, 20, 14, { capEnds: true });
  const shaftMesh = markNamedPart(makeMesh('slot_lever_shaft', shaftGeo, matChrome));
  leverOffset.add(shaftMesh);
  shaftGeo.dispose();

  // Ribbed Brass Ferrule Collar beneath Pull Knob
  const ferruleGeo = makeLatheProfile([
    [0, 0], [L.rShaftTip * 1.25, 0], [L.rShaftTip * 1.55, 0.012 * S],
    [L.rShaftTip * 1.32, 0.024 * S], [L.rShaftTip * 1.68, 0.038 * S],
    [L.rShaftTip * 1.48, 0.050 * S], [0, 0.050 * S]
  ], 18);
  const ferruleMesh = markNamedPart(makeMesh('slot_lever_ferrule', ferruleGeo, matBrass));
  ferruleMesh.position.set(L.armOutX * 0.96, L.armLen - 0.032 * S, 0.010 * S);
  leverOffset.add(ferruleMesh);
  ferruleGeo.dispose();

  // Sculpted Glossy Bakelite Pull Ball Knob
  const knobBaseY = L.armLen + 0.008 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rShaftTip * 1.35, 0], [L.rKnob * 0.72, L.rKnob * 0.24],
    [L.rKnob * 0.98, L.rKnob * 0.68], [L.rKnob, L.rKnob * 1.05],
    [L.rKnob * 0.86, L.rKnob * 1.48], [L.rKnob * 0.52, L.rKnob * 1.78],
    [L.rKnob * 0.18, L.rKnob * 1.92], [0, L.rKnob * 1.95]
  ], 22);
  const knobMesh = markNamedPart(makeMesh('slot_pull_knob', knobGeo, matKnob));
  knobMesh.position.set(L.armOutX * 0.96, knobBaseY, 0.010 * S);
  leverOffset.add(knobMesh);
  knobGeo.dispose();

  // Luminous Accent Ring inlaid around Knob Equator
  const knobRingGeo = new THREE.TorusGeometry(L.rKnob * 0.99, 0.0055 * S, 8, 22);
  const knobRing = makeMesh('slot_knob_glow_ring', knobRingGeo, matGlow, false);
  knobRing.rotation.x = Math.PI * 0.5;
  knobRing.position.set(L.armOutX * 0.96, knobBaseY + L.rKnob * 0.98, 0.010 * S);
  leverOffset.add(knobRing);
  knobRingGeo.dispose();

  // --- Standard Sockets & Colliders ---
  const topSocketY = hasJackpotBell ? (L.housingTopY + L.bellH + 0.064 * S) : (L.housingTopY + 0.020 * S);
  addSocket('top_stack', animGroup, [0, topSocketY, -0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', leverOffset, [L.armOutX * 0.96, knobBaseY + L.rKnob * 1.95, 0.010 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('wall_mount', animGroup, [-L.housingW * 0.5 - 0.022 * S, L.housingCenterY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider([plinthMesh, housingMesh, enamelBand], {
    name: 'col_slot_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([hubMesh, shaftMesh, knobMesh], {
    name: 'col_slot_lever',
    type: 'capsule',
    parentNode: leverOffset,
    layer: 'mechanism'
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