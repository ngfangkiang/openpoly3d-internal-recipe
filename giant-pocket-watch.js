// Asset: giant_pocket_watch | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Giant heirloom half-hunter pocket watch on a velvet-lined mahogany & brass cradle plinth
// Features hinged domed lid (lid_pivot), spinning clockwork gears/hands, 512px Roman dial, and draped fob chain

export const meta = {
  id: 'giant_pocket_watch',
  name: 'Giant Pocket Watch',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'clockwork_mechanism', 'customizable_colorway'],
  sceneTags: ['pocket_watch', 'giant', 'clockwork', 'steampunk', 'retro', 'brass', 'timepiece', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed clockwork dial cavity for glowing relics or status VFX',
    top_stack: 'Outer crown of the half-hunter lid for stacking small props or lanterns',
    fob_attach: 'Right-flank fob clasp anchor for hanging charms, keys, or seals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'midnight_silver', 'verdigris_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.40,
      max: 2.20,
      step: 0.10
    },
    hasFobChain: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Royal Brass Timepiece',
      values: { colorway: 'royal_brass', accentColor: '', caseDiameter: 1.80, hasFobChain: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Silver Half-Hunter',
      values: { colorway: 'midnight_silver', accentColor: '', caseDiameter: 1.40, hasFobChain: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Verdigris Monument',
      values: { colorway: 'verdigris_copper', accentColor: '', caseDiameter: 2.20, hasFobChain: true, openAmount: 0.85, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Luminous Midnight Watch',
      values: { colorway: 'midnight_silver', accentColor: '#00E5FF', caseDiameter: 1.85, hasFobChain: true, openAmount: 0.70, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Chainless Chronometer',
      values: { colorway: 'verdigris_copper', accentColor: '#FF9E2C', caseDiameter: 2.00, hasFobChain: false, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_standing_orrery',
    'antique_desk_gramophone',
    'clockwork_music_box',
    'victorian_street_chronometer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'midnight_silver', 'verdigris_copper'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseDiameter = clamp(options.caseDiameter, 1.40, 2.20, 1.80);
  const hasFobChain = options.hasFobChain !== undefined ? Boolean(options.hasFobChain) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseDiameter, hasFobChain, openAmount, nightMode, scale: scaleVal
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
    royal_brass: {
      brass: '#D4A24C',
      brassDark: '#8F682C',
      steel: '#2C3A4E',
      wood: '#6E3F24',
      velvet: '#7A2030',
      porcelain: '#FFF6E5',
      glass: '#8FD3F4',
      gem: '#FF3B6B'
    },
    midnight_silver: {
      brass: '#B8C4D0',
      brassDark: '#677382',
      steel: '#263040',
      wood: '#3E3330',
      velvet: '#223659',
      porcelain: '#F2F6FA',
      glass: '#9EE0FF',
      gem: '#00E5FF'
    },
    verdigris_copper: {
      brass: '#C87D55',
      brassDark: '#4D7C72',
      steel: '#2E3A3C',
      wood: '#5A3A22',
      velvet: '#2B5B4C',
      porcelain: '#FBF0D9',
      glass: '#9DE6D8',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rCase = caseDiameter * 0.5 * S;
  const caseHalfH = rCase * 0.24;
  const dialRecessDepth = caseHalfH * 0.52;
  const dialFloorY = caseHalfH - dialRecessDepth;
  const rDial = rCase * 0.805;
  const rAperture = rCase * 0.33;
  const lidDomeH = rCase * 0.20;
  const lidWallThick = 0.032 * S;
  const caseTiltRad = 0.28;

  const footH = 0.065 * S;
  const plinthBotW = rCase * 2.18;
  const plinthBotD = rCase * 2.02;
  const plinthBotH = 0.13 * S;
  const plinthTopW = plinthBotW - 0.16 * S;
  const plinthTopD = plinthBotD - 0.16 * S;
  const plinthTopH = 0.085 * S;
  const plinthH = footH + plinthBotH + plinthTopH;

  const sinT = Math.sin(caseTiltRad);
  const cosT = Math.cos(caseTiltRad);
  const caseCenterY = plinthH + rCase * sinT + caseHalfH * cosT + 0.085 * S;
  const lidHingeY = caseCenterY + caseHalfH * cosT + rCase * sinT;
  const lidHingeZ = caseHalfH * sinT - rCase * cosT;

  const rGearMain = rDial * 0.23;
  const rGearSub = rDial * 0.145;
  const rCrown = rCase * 0.145;
  const rBow = rCase * 0.24;
  const rLink = 0.062 * S;

  const L = strictLayout({
    S,
    rCase,
    caseHalfH,
    dialRecessDepth,
    dialFloorY,
    rDial,
    rAperture,
    lidDomeH,
    lidWallThick,
    caseTiltRad,
    footH,
    plinthBotW,
    plinthBotD,
    plinthBotH,
    plinthTopW,
    plinthTopD,
    plinthTopH,
    plinthH,
    caseCenterY,
    lidHingeY,
    lidHingeZ,
    rGearMain,
    rGearSub,
    rCrown,
    rBow,
    rLink,
    hasFobChain
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matBrass = makeMat('mat_watch_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, weathering: 'subtle'
  });
  const matBrassGear = makeMat('mat_watch_gear', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matBrassDark = makeMat('mat_watch_trim', 'secondary_trim', {
    color: pal.brassDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_watch_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matPorcelain = makeMat('mat_watch_porcelain', 'primary_surface', {
    color: pal.porcelain, roughness: 0.42, metalness: 0.04
  });
  const matGlass = makeMat('mat_watch_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false
  });
  const matGem = makeMat('mat_watch_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_watch_brass) matByName.mat_watch_brass.color.set(p.brass);
    if (matByName.mat_watch_gear) matByName.mat_watch_gear.color.set(p.brass);
    if (matByName.mat_watch_trim) matByName.mat_watch_trim.color.set(p.brassDark);
    if (matByName.mat_watch_steel) matByName.mat_watch_steel.color.set(p.steel);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
    if (matByName.mat_watch_porcelain) matByName.mat_watch_porcelain.color.set(p.porcelain);
    if (matByName.mat_watch_glass) matByName.mat_watch_glass.color.set(p.glass);
    if (matByName.mat_watch_gem) {
      matByName.mat_watch_gem.color.set(gHex);
      setDayEmissive(matByName.mat_watch_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_watch_gem, gHex, 1.45);
    }
  });

  // ---- 1. Stepped Horologist's Plinth & Brass Claw Feet ----
  const plinthBotGeo = makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotD, 0.032 * S, 2, smoothVal);
  const plinthBot = markNamedPart(makeMesh('plinth_base', plinthBotGeo, matWood));
  plinthBot.position.set(0, L.footH + L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.026 * S, 2, smoothVal);
  const plinthTop = markNamedPart(makeMesh('plinth_velvet_deck', plinthTopGeo, matVelvet));
  plinthTop.position.set(0, L.footH + L.plinthBotH + L.plinthTopH * 0.5, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW + 0.036 * S, 0.028 * S, L.plinthTopD + 0.036 * S, 0.010 * S, 1, 2.8));
  const plinthTrim = makeMesh('plinth_brass_trim', plinthTrimGeo, matBrassDark);
  plinthTrim.position.set(0, L.footH + L.plinthBotH + 0.016 * S, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.footH + 0.022 * S, 0.18 * S, 0.024 * S, 2, 2.6));
  const footCapGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthBotW * 0.5 - 0.11 * S);
      const fz = sz * (L.plinthBotD * 0.5 - 0.11 * S);
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrassDark);
      foot.position.set(fx, (L.footH + 0.022 * S) * 0.5, fz);
      animGroup.add(foot);

      const stud = makeMesh(`plinth_corner_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footCapGeo, matBrass);
      stud.position.set(sx * (L.plinthTopW * 0.5 - 0.06 * S), L.plinthH + 0.008 * S, sz * (L.plinthTopD * 0.5 - 0.06 * S));
      animGroup.add(stud);
    }
  }
  footGeo.dispose();
  footCapGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.095 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const plaque = markNamedPart(makeMesh('plinth_nameplate', plaqueGeo, matBrass));
  plaque.position.set(0, L.footH + L.plinthBotH * 0.52, L.plinthBotD * 0.5 + 0.008 * S);
  animGroup.add(plaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_watch_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2810';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5BE67';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF2CC';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHRONOS · NO. 1889', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('plinth_nameplate_text', plaque, matPlaqueDecal, [0.50 * S, 0.072 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 2. Brass Cradle Arms Supporting Tilted Watch Case ----
  const cradleFrontY = L.caseCenterY - L.caseHalfH * cosT - L.rCase * 0.58 * sinT;
  const cradleFrontZ = L.rCase * 0.58 * cosT + L.caseHalfH * sinT;
  const cradleRearY = L.caseCenterY - L.caseHalfH * cosT + L.rCase * 0.62 * sinT;
  const cradleRearZ = -L.rCase * 0.62 * cosT + L.caseHalfH * sinT;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `cradle_strut_front_${tag}`,
      [sx * L.rCase * 0.44, L.plinthH - 0.015 * S, L.plinthTopD * 0.32],
      [sx * L.rCase * 0.38, cradleFrontY + 0.04 * S, cradleFrontZ - 0.04 * S],
      [0.048 * S, 0.036 * S],
      matBrassDark,
      { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
    );
    makeStrutBetween(
      `cradle_strut_rear_${tag}`,
      [sx * L.rCase * 0.52, L.plinthH - 0.015 * S, -L.plinthTopD * 0.34],
      [sx * L.rCase * 0.42, cradleRearY + 0.03 * S, cradleRearZ + 0.04 * S],
      [0.056 * S, 0.040 * S],
      matBrassDark,
      { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
    );
  }
  const cradleCrossBar = makeStrutBetween(
    'cradle_rear_crossbar',
    [-L.rCase * 0.47, L.plinthH + (cradleRearY - L.plinthH) * 0.52, -L.plinthTopD * 0.30],
    [L.rCase * 0.47, L.plinthH + (cradleRearY - L.plinthH) * 0.52, -L.plinthTopD * 0.30],
    0.030 * S,
    matBrass,
    { embed: 0.020 * S, radialSeg: 10, parent: animGroup }
  );
  cradleCrossBar.castShadow = true;

  // Rear plinth corner glow lanterns (localized night accent <= 10%)
  const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.055 * S, 0.11 * S, 0.012 * S, 1, 2.8));
  const lanternOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 1)));
  for (const sx of [-1, 1]) {
    const lx = sx * (L.plinthTopW * 0.5 - 0.15 * S);
    const lz = -L.plinthTopD * 0.5 + 0.15 * S;
    const lBase = makeMesh(`plinth_lantern_base_${sx > 0 ? 'l' : 'r'}`, lanternBaseGeo, matBrassDark);
    lBase.position.set(lx, L.plinthH + 0.020 * S, lz);
    animGroup.add(lBase);

    const lOrb = makeMesh(`plinth_lantern_gem_${sx > 0 ? 'l' : 'r'}`, lanternOrbGeo, matGem, false);
    lOrb.position.set(lx, L.plinthH + 0.072 * S, lz);
    animGroup.add(lOrb);
  }
  lanternBaseGeo.dispose();
  lanternOrbGeo.dispose();

  // ---- 3. Tilted Giant Watch Case Body (Watertight Lathe with Recessed Dial Cavity) ----
  const watchCaseGroup = makeGroup('watch_case_tilt_group');
  watchCaseGroup.position.set(0, L.caseCenterY, 0);
  watchCaseGroup.rotation.set(L.caseTiltRad, 0, 0);
  animGroup.add(watchCaseGroup);

  const caseSegs = lodSeg(36, 20);
  const caseProfile = [
    [0, -L.caseHalfH],
    [L.rCase * 0.72, -L.caseHalfH],
    [L.rCase * 0.87, -L.caseHalfH * 0.88],
    [L.rCase * 0.97, -L.caseHalfH * 0.48],
    [L.rCase * 1.00, 0],
    [L.rCase * 0.98, L.caseHalfH * 0.48],
    [L.rCase * 0.94, L.caseHalfH * 0.86],
    [L.rCase * 0.89, L.caseHalfH],
    [L.rCase * 0.825, L.caseHalfH],
    [L.rCase * 0.81, L.dialFloorY],
    [0, L.dialFloorY]
  ];
  const caseGeo = makeLatheProfile(caseProfile, caseSegs, null, 28);
  const caseMesh = markNamedPart(makeMesh('watch_case_body', caseGeo, matBrass));
  watchCaseGroup.add(caseMesh);
  caseGeo.dispose();

  // Coined-edge perimeter knurling ribs around watch equator
  const knurlCount = lodSeg(24, 14);
  const knurlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.caseHalfH * 0.92, 0.036 * S, 0.008 * S, 1, 2.8));
  for (let i = 0; i < knurlCount; i++) {
    const ang = (i / knurlCount) * Math.PI * 2;
    const knurl = makeMesh(`case_knurl_${i + 1}`, knurlGeo, matBrassDark);
    knurl.position.set(Math.cos(ang) * (L.rCase * 0.992), 0, Math.sin(ang) * (L.rCase * 0.992));
    knurl.rotation.y = -ang;
    watchCaseGroup.add(knurl);
  }
  knurlGeo.dispose();

  // Rear caseback exhibition medallion & sapphire window (back_34 detail)
  const backRingGeo = new THREE.TorusGeometry(L.rCase * 0.44, 0.032 * S, 10, lodSeg(28, 16));
  const backRing = makeMesh('caseback_exhibition_bezel', backRingGeo, matBrassDark);
  backRing.rotation.x = Math.PI * 0.5;
  backRing.position.set(0, -L.caseHalfH - 0.006 * S, 0);
  watchCaseGroup.add(backRing);
  backRingGeo.dispose();

  const backGlassGeo = new THREE.CylinderGeometry(L.rCase * 0.42, L.rCase * 0.42, 0.016 * S, lodSeg(24, 14));
  const backGlass = makeMesh('caseback_exhibition_glass', backGlassGeo, matGlass, false);
  backGlass.position.set(0, -L.caseHalfH - 0.012 * S, 0);
  watchCaseGroup.add(backGlass);
  backGlassGeo.dispose();

  // ---- 4. Porcelain Dial Disc, 512px Roman Numeral Decal & Raised Hour Studs ----
  const dialDiscGeo = new THREE.CylinderGeometry(L.rDial, L.rDial, 0.016 * S, caseSegs);
  const dialDisc = markNamedPart(makeMesh('watch_dial_disc', dialDiscGeo, matPorcelain));
  dialDisc.position.set(0, L.dialFloorY + 0.008 * S, 0);
  watchCaseGroup.add(dialDisc);
  dialDiscGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_watch_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;

    const grad = ctx2d.createRadialGradient(cx, cy, w * 0.04, cx, cy, rOuter);
    grad.addColorStop(0, '#FFFDF7');
    grad.addColorStop(0.75, '#FAF0D7');
    grad.addColorStop(1, '#E2CDA2');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    // Outer railroad minute track
    ctx2d.strokeStyle = '#2B2218';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.87, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let m = 0; m < 60; m++) {
      const a = (m / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isFive = m % 5 === 0;
      ctx2d.strokeStyle = isFive ? '#1A140E' : '#5E4B35';
      ctx2d.lineWidth = isFive ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.87, cy + Math.sin(a) * rOuter * 0.87);
      ctx2d.lineTo(cx + Math.cos(a) * rOuter * 0.94, cy + Math.sin(a) * rOuter * 0.94);
      ctx2d.stroke();
    }

    // Skeletonized dark aperture backing at upper-left for 3D gears
    ctx2d.fillStyle = '#241B12';
    ctx2d.beginPath();
    ctx2d.arc(cx - w * 0.13, cy - h * 0.08, w * 0.155, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C9983E';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();

    // Inner gold filigree ring
    ctx2d.strokeStyle = '#B88934';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.58, 0, Math.PI * 2);
    ctx2d.stroke();

    // Roman numerals
    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = '#1E160F';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const nx = cx + Math.cos(a) * rOuter * 0.72;
      const ny = cy + Math.sin(a) * rOuter * 0.72;
      ctx2d.fillText(numerals[i], nx, ny, 56);
    }

    // Sub-seconds dial at 6 o'clock
    const subY = cy + rOuter * 0.34;
    ctx2d.strokeStyle = '#4A3824';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, subY, rOuter * 0.15, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.font = 'bold 14px Georgia, serif';
    ctx2d.fillStyle = '#3B2B1A';
    ctx2d.fillText('60', cx, subY - rOuter * 0.09, 24);
    ctx2d.fillText('CHRONOS', cx, cy - rOuter * 0.28, 120);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.08 });

  const dialDecalDiameter = L.rDial * 2 * 0.91;
  mountSurfaceDecal('watch_dial_face_decal', dialDisc, matDialDecal, [dialDecalDiameter, dialDecalDiameter], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: watchCaseGroup
  });

  // 12 raised 3D hour marker pips
  const pipGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const isCardinal = i % 3 === 0;
    const pip = makeMesh(`dial_hour_pip_${i + 1}`, pipGeo, isCardinal ? matGem : matBrass, false);
    pip.scale.set(isCardinal ? 1.35 : 1.0, 0.55, isCardinal ? 1.35 : 1.0);
    pip.position.set(Math.sin(a) * L.rDial * 0.86, L.dialFloorY + 0.020 * S, -Math.cos(a) * L.rDial * 0.86);
    watchCaseGroup.add(pip);
  }
  pipGeo.dispose();

  // ---- 5. Spinning Clockwork Escapement Gears & Sculpted Hands ----
  const gearMainPivot = markNamedPart(mountPivotAtLocal(
    'gear_escapement_pivot',
    watchCaseGroup,
    [-L.rDial * 0.24, L.dialFloorY + 0.028 * S, -L.rDial * 0.14],
    {
      role: 'clockwork_gear',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 10, spinAxis: 'y' }
    }
  ));
  const gearMainPts = makeCogPoints(12, L.rGearMain, L.rGearMain * 0.74, 0.46);
  const gearMainGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearMainPts, 0.022 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }));
  const gearMainMesh = makeMesh('clockwork_gear_main', gearMainGeo, matBrassGear);
  gearMainPivot.add(gearMainMesh);
  gearMainGeo.dispose();

  const gearMainJewel = makeMesh('clockwork_gear_main_jewel', new THREE.SphereGeometry(0.028 * S, 10, 8), matGem, false);
  gearMainJewel.scale.set(1, 0.45, 1);
  gearMainJewel.position.set(0, 0.014 * S, 0);
  gearMainPivot.add(gearMainJewel);

  const gearSubPivot = markNamedPart(mountPivotAtLocal(
    'gear_balance_pivot',
    watchCaseGroup,
    [-L.rDial * 0.24 + (L.rGearMain + L.rGearSub) * 0.78, L.dialFloorY + 0.032 * S, -L.rDial * 0.14 - (L.rGearMain + L.rGearSub) * 0.46],
    {
      role: 'clockwork_gear',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -16, spinAxis: 'y' }
    }
  ));
  const gearSubPts = makeCogPoints(9, L.rGearSub, L.rGearSub * 0.70, 0.48);
  const gearSubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearSubPts, 0.018 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 }));
  const gearSubMesh = makeMesh('clockwork_gear_balance', gearSubGeo, matBrassDark);
  gearSubPivot.add(gearSubMesh);
  gearSubGeo.dispose();

  // Hour Hand Pivot (Zeroed Rest Pose, preview pose sunk into offset group)
  const hourHandPivot = markNamedPart(mountPivotAtLocal(
    'hour_hand_pivot',
    watchCaseGroup,
    [0, L.dialFloorY + 0.048 * S, 0],
    {
      role: 'clock_hand',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 0.25, spinAxis: 'y' }
    }
  ));
  const hourHandOffset = makeOffsetGroup(hourHandPivot, 'hour_hand_pose_offset', { rot: [0, 0.98, 0] });
  const hourHandPts = [
    [-0.028 * S, -0.09 * S],
    [0.028 * S, -0.09 * S],
    [0.022 * S, L.rDial * 0.36],
    [0.056 * S, L.rDial * 0.44],
    [0, L.rDial * 0.56],
    [-0.056 * S, L.rDial * 0.44],
    [-0.022 * S, L.rDial * 0.36]
  ];
  const hourHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hourHandPts, 0.014 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 }));
  const hourHandMesh = makeMesh('watch_hour_hand', hourHandGeo, matSteel);
  hourHandOffset.add(hourHandMesh);
  hourHandGeo.dispose();

  // Minute Hand Pivot
  const minuteHandPivot = markNamedPart(mountPivotAtLocal(
    'minute_hand_pivot',
    watchCaseGroup,
    [0, L.dialFloorY + 0.066 * S, 0],
    {
      role: 'clock_hand',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 3.0, spinAxis: 'y' }
    }
  ));
  const minuteHandOffset = makeOffsetGroup(minuteHandPivot, 'minute_hand_pose_offset', { rot: [0, -0.96, 0] });
  const minuteHandPts = [
    [-0.022 * S, -0.11 * S],
    [0.022 * S, -0.11 * S],
    [0.016 * S, L.rDial * 0.62],
    [0.038 * S, L.rDial * 0.70],
    [0, L.rDial * 0.82],
    [-0.038 * S, L.rDial * 0.70],
    [-0.016 * S, L.rDial * 0.62]
  ];
  const minuteHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(minuteHandPts, 0.012 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 }));
  const minuteHandMesh = makeMesh('watch_minute_hand', minuteHandGeo, matSteel);
  minuteHandOffset.add(minuteHandMesh);
  minuteHandGeo.dispose();

  // Center pinion cap & ruby jewel
  const centerPinionGeo = new THREE.CylinderGeometry(0.052 * S, 0.064 * S, 0.056 * S, 14);
  const centerPinion = makeMesh('watch_center_pinion', centerPinionGeo, matBrass);
  centerPinion.position.set(0, L.dialFloorY + 0.052 * S, 0);
  watchCaseGroup.add(centerPinion);
  centerPinionGeo.dispose();

  const centerRuby = makeMesh('watch_center_ruby', new THREE.SphereGeometry(0.032 * S, 10, 8), matGem, false);
  centerRuby.scale.set(1, 0.55, 1);
  centerRuby.position.set(0, L.dialFloorY + 0.084 * S, 0);
  watchCaseGroup.add(centerRuby);

  // ---- 6. Hinged Half-Hunter Domed Lid (lid_pivot at Upper-Rear Rim, Z <= 0, Opens Around -X) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));

  // Sculpted 3-knuckle hinge barrel at lid_pivot origin
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.34 * S, 12);
  const hingeBarrel = markNamedPart(makeMesh('watch_hinge_knuckle', hingeBarrelGeo, matBrassDark));
  hingeBarrel.rotation.z = Math.PI * 0.5;
  lidPivot.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [L.caseTiltRad - openAmount * 1.48, 0, 0]
  });

  // Hollow double-walled half-hunter dome with central crystal aperture (zero solid bottom clip)
  const lidProfile = [
    [L.rAperture, L.lidDomeH],
    [L.rCase * 0.56, L.lidDomeH * 0.92],
    [L.rCase * 0.78, L.lidDomeH * 0.62],
    [L.rCase * 0.91, L.lidDomeH * 0.16],
    [L.rCase * 0.92, 0],
    [L.rCase * 0.85, 0],
    [L.rCase * 0.84, L.lidDomeH * 0.16],
    [L.rCase * 0.72, L.lidDomeH * 0.54 - L.lidWallThick],
    [L.rCase * 0.52, L.lidDomeH * 0.82 - L.lidWallThick],
    [L.rAperture, L.lidDomeH - L.lidWallThick],
    [L.rAperture, L.lidDomeH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, caseSegs, null, 30);
  const lidMesh = markNamedPart(makeMesh('watch_hunter_lid', lidGeo, matBrass));
  lidMesh.position.set(0, 0, L.rCase);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Half-hunter viewing window bezel ring & sapphire crystal
  const windowBezelGeo = new THREE.TorusGeometry(L.rAperture, 0.032 * S, 10, lodSeg(28, 16));
  const windowBezel = makeMesh('lid_window_bezel', windowBezelGeo, matBrassDark);
  windowBezel.rotation.x = Math.PI * 0.5;
  windowBezel.position.set(0, L.lidDomeH - 0.008 * S, L.rCase);
  lidOffset.add(windowBezel);
  windowBezelGeo.dispose();

  const windowCrystalGeo = new THREE.CylinderGeometry(L.rAperture * 0.96, L.rAperture * 0.96, 0.016 * S, lodSeg(24, 14));
  const windowCrystal = makeMesh('lid_sapphire_crystal', windowCrystalGeo, matGlass, false);
  windowCrystal.position.set(0, L.lidDomeH - 0.012 * S, L.rCase);
  lidOffset.add(windowCrystal);
  windowCrystalGeo.dispose();

  // Outer lid engraved ring & front thumb-latch tab
  const lidOuterRingGeo = new THREE.TorusGeometry(L.rCase * 0.64, 0.018 * S, 8, lodSeg(28, 16));
  const lidOuterRing = makeMesh('lid_outer_filigree_ring', lidOuterRingGeo, matBrassDark);
  lidOuterRing.rotation.x = Math.PI * 0.5;
  lidOuterRing.position.set(0, L.lidDomeH * 0.78, L.rCase);
  lidOffset.add(lidOuterRing);
  lidOuterRingGeo.dispose();

  const lidLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.042 * S, 0.085 * S, 0.012 * S, 1, 2.8));
  const lidLatch = makeMesh('lid_thumb_latch', lidLatchGeo, matBrassDark);
  lidLatch.position.set(0, 0.018 * S, L.rCase * 1.92);
  lidOffset.add(lidLatch);
  lidLatchGeo.dispose();

  // ---- 7. Hero Asymmetry: 3 O'Clock Winding Crown, Giant Bow Ring & Left Release Clasp ----
  const neckProfile = [
    [0, 0],
    [L.rCrown * 0.68, 0],
    [L.rCrown * 0.52, L.rCrown * 0.55],
    [L.rCrown * 0.64, L.rCrown * 1.05],
    [0, L.rCrown * 1.05]
  ];
  const neckGeo = makeLatheProfile(neckProfile, 16, null, 28);
  const pendantNeck = markNamedPart(makeMesh('watch_pendant_neck', neckGeo, matBrassDark));
  pendantNeck.rotation.z = -Math.PI * 0.5;
  pendantNeck.position.set(L.rCase * 0.96, 0, 0);
  watchCaseGroup.add(pendantNeck);
  neckGeo.dispose();

  const crownPts = makeCogPoints(14, L.rCrown, L.rCrown * 0.84, 0.52);
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, L.rCrown * 0.85, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
  const windingCrown = markNamedPart(makeMesh('watch_winding_crown', crownGeo, matBrass));
  windingCrown.position.set(L.rCase * 0.96 + L.rCrown * 1.38, 0, 0);
  watchCaseGroup.add(windingCrown);
  crownGeo.dispose();

  const crownPlunger = makeMesh('watch_crown_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrown * 0.34, 0))), matGem, false);
  crownPlunger.position.set(L.rCase * 0.96 + L.rCrown * 1.92, 0, 0);
  watchCaseGroup.add(crownPlunger);

  const bowGeo = new THREE.TorusGeometry(L.rBow, 0.036 * S, 10, lodSeg(26, 16));
  const bowRing = markNamedPart(makeMesh('watch_bow_ring', bowGeo, matBrass));
  bowRing.rotation.x = Math.PI * 0.5;
  bowRing.position.set(L.rCase * 0.96 + L.rCrown * 1.25 + L.rBow * 0.72, 0, 0);
  watchCaseGroup.add(bowRing);
  bowGeo.dispose();

  // Left flank (-X) push-button release clasp
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.22 * S, 0.020 * S, 1, 2.8));
  const leftClasp = markNamedPart(makeMesh('watch_release_clasp', claspGeo, matBrassDark));
  leftClasp.position.set(-L.rCase * 0.99, 0.02 * S, 0);
  watchCaseGroup.add(leftClasp);
  claspGeo.dispose();

  const claspGem = makeMesh('watch_clasp_gem', new THREE.SphereGeometry(0.034 * S, 10, 8), matGem, false);
  claspGem.position.set(-L.rCase * 1.045, 0.02 * S, 0);
  watchCaseGroup.add(claspGem);

  // ---- 8. Optional Draped Brass Fob Chain & Medallion (Structure Knob) ----
  const bowOuterWorldX = L.rCase * 0.96 + L.rCrown * 1.25 + L.rBow * 1.56;
  const bowOuterWorldY = L.caseCenterY;
  let fobSocketPos = [L.plinthTopW * 0.44, L.plinthH + 0.04 * S, L.plinthTopD * 0.12];

  if (L.hasFobChain) {
    const linkGeo = new THREE.TorusGeometry(L.rLink, L.rLink * 0.30, 8, 14);
    const linkCount = 9;
    const pStart = [bowOuterWorldX - 0.04 * S, bowOuterWorldY - 0.02 * S, 0.02 * S];
    const pEnd = [L.plinthTopW * 0.44, L.plinthH + 0.032 * S, L.plinthTopD * 0.36];
    for (let i = 0; i < linkCount; i++) {
      const t = i / (linkCount - 1);
      const lx = pStart[0] + (pEnd[0] - pStart[0]) * t + Math.sin(t * Math.PI) * 0.12 * S;
      const ly = pStart[1] * (1 - t) + pEnd[1] * t - Math.sin(t * Math.PI) * 0.18 * S;
      const lz = pStart[2] + (pEnd[2] - pStart[2]) * t + Math.sin(t * Math.PI) * 0.08 * S;
      const link = makeMesh(`fob_chain_link_${i + 1}`, linkGeo, i % 2 === 0 ? matBrass : matBrassDark);
      link.position.set(lx, Math.max(L.plinthH + 0.028 * S, ly), lz);
      link.rotation.set(i % 2 === 0 ? 0.35 : Math.PI * 0.5, 0.45 * t, i % 2 === 0 ? 0.2 : -0.3);
      animGroup.add(link);
    }
    linkGeo.dispose();

    const fobMedallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.085 * S, 0.095 * S], [0.085 * S, 0.095 * S], [0.105 * S, -0.02 * S], [0, -0.13 * S], [-0.105 * S, -0.02 * S]],
      0.032 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1 }
    ));
    const fobMedallion = markNamedPart(makeMesh('watch_fob_medallion', fobMedallionGeo, matBrass));
    fobMedallion.position.set(pEnd[0] - 0.04 * S, L.plinthH + 0.020 * S, pEnd[2] + 0.09 * S);
    fobMedallion.rotation.y = -0.35;
    animGroup.add(fobMedallion);
    fobMedallionGeo.dispose();

    const fobGem = makeMesh('watch_fob_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0))), matGem, false);
    fobGem.position.set(pEnd[0] - 0.04 * S, L.plinthH + 0.048 * S, pEnd[2] + 0.09 * S);
    animGroup.add(fobGem);

    fobSocketPos = [pEnd[0] - 0.04 * S, L.plinthH + 0.055 * S, pEnd[2] + 0.09 * S];
  }

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('interior_socket', watchCaseGroup, [0, L.dialFloorY + 0.09 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.01 * S, L.rCase], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('fob_attach', animGroup, fobSocketPos, [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_giant_pocket_watch_body',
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