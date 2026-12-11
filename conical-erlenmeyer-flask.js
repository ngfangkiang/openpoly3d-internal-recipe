// Asset: conical_erlenmeyer_flask | Pack: science_edu | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'conical_erlenmeyer_flask',
  name: 'Conical Erlenmeyer Flask',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'science_apparatus', 'customizable_colorway'],
  sceneTags: ['science', 'chemistry', 'flask', 'erlenmeyer', 'lab', 'glassware', 'edu', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top floating anchor for educational callout labels or reaction status icons',
    mouth_fx: 'Flask neck opening for rising vapor trails or effervescent reaction VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_lab',
      options: ['cobalt_lab', 'emerald_titration', 'amber_synthesis']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    liquidLevel: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.25,
      max: 0.72,
      step: 0.05
    },
    hasPedestal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStopper: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Stirrer Lab Flask',
      values: { colorway: 'cobalt_lab', accentColor: '', liquidLevel: 0.48, hasPedestal: true, hasStopper: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Benchtop Flask',
      values: { colorway: 'emerald_titration', accentColor: '', liquidLevel: 0.30, hasPedestal: false, hasStopper: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Synthesis Apparatus',
      values: { colorway: 'amber_synthesis', accentColor: '', liquidLevel: 0.68, hasPedestal: true, hasStopper: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Luminescent Night Titration',
      values: { colorway: 'cobalt_lab', accentColor: '#00E5FF', liquidLevel: 0.55, hasPedestal: true, hasStopper: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Hotplate Beaker',
      values: { colorway: 'emerald_titration', accentColor: '#FF9E2C', liquidLevel: 0.42, hasPedestal: true, hasStopper: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'lab_microscope_showcase',
    'test_tube_rack_set',
    'bunsen_burner_station',
    'molecular_orbit_model'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_lab', 'emerald_titration', 'amber_synthesis'], 'cobalt_lab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const liquidLevel = clamp(options.liquidLevel, 0.25, 0.72, 0.48);
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const hasStopper = options.hasStopper !== undefined ? Boolean(options.hasStopper) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, liquidLevel, hasPedestal, hasStopper, nightMode, scale: S
  });

  const PALETTES = {
    cobalt_lab: {
      enamel: '#E6EEF5', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#2F3640',
      glass: '#D6F0FA', liquid: '#2F6FD6', glow: '#00E5FF', formula: 'CuSO4 · 250 mL'
    },
    emerald_titration: {
      enamel: '#EBF3EE', steel: '#B6C4C0', brass: '#D4A24C', rubber: '#2B3532',
      glass: '#DCF7EE', liquid: '#2D9B66', glow: '#3FB950', formula: 'NiCl2 · 250 mL'
    },
    amber_synthesis: {
      enamel: '#F4EDE4', steel: '#C2BEB8', brass: '#D8A24A', rubber: '#3A322C',
      glass: '#FBF0D9', liquid: '#D97B29', glow: '#FF9E2C', formula: 'K2Cr2O7 · 250 mL'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_lab;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const plinthW = 0.66 * S;
  const plinthH = 0.165 * S;
  const plinthD = 0.62 * S;
  const footH = 0.026 * S;
  const plateH = 0.024 * S;
  const rBase = 0.255 * S;
  const rNeck = 0.072 * S;
  const rLip = 0.092 * S;
  const wallT = 0.014 * S;
  const coneH = 0.45 * S;
  const neckH = 0.24 * S;
  const flaskH = coneH + neckH;
  const flaskBaseY = hasPedestal ? (footH + plinthH + plateH - 0.006 * S) : 0.022 * S;
  const liqBotY = wallT * 1.15;
  const liqTopY = liqBotY + (coneH * 0.84) * liquidLevel;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, footH, plateH,
    rBase, rNeck, rLip, wallT, coneH, neckH, flaskH,
    flaskBaseY, liqBotY, liqTopY, hasPedestal, hasStopper
  });

  const evalConeOuterR = (y) => {
    const t = Math.max(0, Math.min(1, (y - 0.048 * S) / Math.max(0.001, L.coneH - 0.048 * S)));
    return L.rBase + (L.rNeck * 1.04 - L.rBase) * t;
  };

  const matEnamel = makeMat('mat_lab_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.38, metalness: 0.06, hdrClearcoat: 0.55
  });
  const matSteel = makeMat('mat_lab_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_lab_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_lab_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matCeramic = makeMat('mat_lab_ceramic', 'stone_mineral', {
    color: '#F4F7FA', roughness: 0.52, metalness: 0.04
  });
  const matGlass = makeMat('mat_flask_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false,
    side: THREE.FrontSide, transparentLayer: 'outer', hdrClearcoat: 1.0
  });
  const matLiquid = makeMat('mat_reagent_liquid', 'primary_surface', {
    color: pal.liquid, roughness: 0.14, metalness: 0.06, hdrClearcoat: 0.90,
    dayEmissive: pal.liquid, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.liquid, nightEmissiveIntensity: 0.28
  });
  const matGlow = makeMat('mat_reagent_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_lab;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lab_enamel) matByName.mat_lab_enamel.color.set(p.enamel);
    if (matByName.mat_lab_steel) matByName.mat_lab_steel.color.set(p.steel);
    if (matByName.mat_lab_brass) matByName.mat_lab_brass.color.set(p.brass);
    if (matByName.mat_lab_rubber) matByName.mat_lab_rubber.color.set(p.rubber);
    if (matByName.mat_flask_glass) matByName.mat_flask_glass.color.set(p.glass);
    if (matByName.mat_reagent_liquid) {
      matByName.mat_reagent_liquid.color.set(p.liquid);
      setDayEmissive(matByName.mat_reagent_liquid, p.liquid, 0.06);
      setNightEmissive(matByName.mat_reagent_liquid, p.liquid, 0.28);
    }
    if (matByName.mat_reagent_glow) {
      matByName.mat_reagent_glow.color.set(g);
      setDayEmissive(matByName.mat_reagent_glow, g, 0.28);
      setNightEmissive(matByName.mat_reagent_glow, g, 1.45);
    }
  });

  const segLathe = lodSeg(32, 20);

  if (L.hasPedestal) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness);
    const plinthMesh = markNamedPart(makeMesh('stirrer_plinth', plinthGeo, matEnamel));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = makeRoundedBox(0.095 * S, L.footH + 0.012 * S, 0.095 * S, 0.014 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`stirrer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.plinthW * 0.37), (L.footH + 0.012 * S) * 0.5, sz * (L.plinthD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const platePts = [
      [0, 0],
      [L.rBase + 0.048 * S, 0],
      [L.rBase + 0.052 * S, L.plateH * 0.65],
      [L.rBase + 0.038 * S, L.plateH],
      [0, L.plateH]
    ];
    const plateGeo = makeLatheProfile(platePts, segLathe);
    const plateMesh = markNamedPart(makeMesh('stirrer_hotplate_disk', plateGeo, matCeramic));
    plateMesh.position.set(0, L.footH + L.plinthH - 0.006 * S, 0);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    const plateRingGeo = new THREE.TorusGeometry(L.rBase + 0.048 * S, 0.010 * S, 8, segLathe);
    const plateRing = makeMesh('stirrer_hotplate_ring', plateRingGeo, matSteel);
    plateRing.rotation.x = Math.PI * 0.5;
    plateRing.position.set(0, L.footH + L.plinthH + 0.004 * S, 0);
    animGroup.add(plateRing);
    plateRingGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.095 * S, 0.044 * S, 0.010 * S, 2, 2.6));
    const consoleBezel = markNamedPart(makeMesh('stirrer_console_bezel', bezelGeo, matRubber));
    mountOnBounds(consoleBezel, plinthMesh, '+z', 0.010 * S, [0, 0.008 * S, 0], animGroup);
    bezelGeo.dispose();

    const matConsoleDecal = makeCanvasDecal('mat_stirrer_console_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0F151E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 46px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('320 RPM', 32, 68, w * 0.48);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 44px monospace';
      ctx2d.textAlign = 'right';
      ctx2d.fillText('68.5 C', w - 32, 68, w * 0.40);
      ctx2d.fillStyle = '#9FB3C8';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(pal.formula, 32, 118, w - 64);
    }, {
      width: 512, height: 150, transparent: false,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('stirrer_console_screen', consoleBezel, matConsoleDecal, [0.275 * S, 0.068 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const knobPts = [[0, 0], [0.030 * S, 0], [0.028 * S, 0.026 * S], [0.022 * S, 0.032 * S], [0, 0.032 * S]];
    const knobGeo = makeLatheProfile(knobPts, 16);
    const capGeo = new THREE.CylinderGeometry(0.019 * S, 0.019 * S, 0.008 * S, 12);
    for (const [kTag, kx] of [['l', -0.225 * S], ['r', 0.225 * S]]) {
      const knob = makeMesh(`stirrer_knob_${kTag}`, knobGeo, matRubber);
      knob.rotation.x = Math.PI * 0.5;
      knob.position.set(kx, L.footH + L.plinthH * 0.52, L.plinthD * 0.5 - 0.004 * S);
      animGroup.add(knob);

      const cap = makeMesh(`stirrer_knob_cap_${kTag}`, capGeo, matSteel);
      cap.rotation.x = Math.PI * 0.5;
      cap.position.set(kx, L.footH + L.plinthH * 0.52, L.plinthD * 0.5 + 0.026 * S);
      animGroup.add(cap);
    }
    knobGeo.dispose(); capGeo.dispose();

    const ledGeo = makeRoundedBox(0.11 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    const ledBar = makeMesh('stirrer_led_bar', ledGeo, matGlow, false);
    ledBar.position.set(0, L.footH + L.plinthH * 0.19, L.plinthD * 0.5 + 0.004 * S);
    animGroup.add(ledBar);
    ledGeo.dispose();

    const rearVentGeo = makeRecessedPanel(0.36 * S, 0.088 * S, 0.036 * S, 0.018 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' });
    const rearVent = makeMesh('stirrer_rear_vent', rearVentGeo, matRubber);
    rearVent.position.set(0, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 + 0.008 * S);
    animGroup.add(rearVent);
    rearVentGeo.dispose();

    const portGeo = makeRoundedBox(0.072 * S, 0.048 * S, 0.024 * S, 0.008 * S, 1, 2.4);
    const rearPort = makeMesh('stirrer_rear_port', portGeo, matSteel);
    rearPort.position.set(0.21 * S, L.footH + L.plinthH * 0.50, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(rearPort);
    portGeo.dispose();
  } else {
    const coasterPts = [
      [0, 0],
      [L.rBase * 1.04, 0],
      [L.rBase * 1.06, 0.014 * S],
      [L.rBase * 0.98, 0.028 * S],
      [0, 0.028 * S]
    ];
    const coasterGeo = makeLatheProfile(coasterPts, segLathe);
    const coaster = markNamedPart(makeMesh('flask_coaster_pad', coasterGeo, matRubber));
    coaster.position.set(0, 0, 0);
    animGroup.add(coaster);
    coasterGeo.dispose();
  }

  const glassPts = [
    [0, 0],
    [L.rBase * 0.85, 0],
    [L.rBase * 0.96, 0.016 * S],
    [L.rBase, 0.048 * S],
    [L.rBase * 0.985, 0.078 * S],
    [evalConeOuterR(L.coneH * 0.50), L.coneH * 0.50],
    [evalConeOuterR(L.coneH * 0.88), L.coneH * 0.88],
    [L.rNeck * 1.12, L.coneH * 0.98],
    [L.rNeck, L.coneH + 0.030 * S],
    [L.rNeck, L.flaskH - 0.032 * S],
    [L.rLip, L.flaskH - 0.014 * S],
    [L.rLip * 0.97, L.flaskH],
    [L.rNeck - L.wallT, L.flaskH],
    [0, L.flaskH - 0.008 * S]
  ];
  const glassGeo = makeLatheProfile(glassPts, segLathe);
  const glassMesh = markNamedPart(makeMesh('flask_glass_body', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.flaskBaseY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const baseRingGeo = new THREE.TorusGeometry(L.rBase * 0.90, 0.012 * S, 8, segLathe);
  const baseRing = makeMesh('flask_base_ring', baseRingGeo, matSteel);
  baseRing.rotation.x = Math.PI * 0.5;
  baseRing.position.set(0, L.flaskBaseY + 0.010 * S, 0);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const lipRingGeo = new THREE.TorusGeometry(L.rLip * 0.92, 0.011 * S, 10, segLathe);
  const lipRing = makeMesh('flask_lip_rim', lipRingGeo, matSteel);
  lipRing.rotation.x = Math.PI * 0.5;
  lipRing.position.set(0, L.flaskBaseY + L.flaskH - 0.009 * S, 0);
  animGroup.add(lipRing);
  lipRingGeo.dispose();

  const rLiqBot = L.rBase - L.wallT * 1.35;
  const rLiqTop = Math.max(L.rNeck * 0.95, evalConeOuterR(L.liqTopY) - L.wallT * 1.35);
  const liqPts = [
    [0, L.liqBotY],
    [rLiqBot * 0.86, L.liqBotY],
    [rLiqBot, L.liqBotY + 0.028 * S],
    [rLiqTop, L.liqTopY],
    [rLiqTop * 0.88, L.liqTopY - 0.008 * S],
    [0, L.liqTopY - 0.010 * S]
  ];
  const liqGeo = makeLatheProfile(liqPts, segLathe);
  const liqMesh = markNamedPart(makeMesh('flask_liquid_body', liqGeo, matLiquid));
  liqMesh.position.set(0, L.flaskBaseY, 0);
  animGroup.add(liqMesh);
  liqGeo.dispose();

  const meniscusGeo = new THREE.TorusGeometry(rLiqTop * 0.96, 0.007 * S, 8, segLathe);
  const meniscus = makeMesh('flask_meniscus_ring', meniscusGeo, matGlow, false);
  meniscus.rotation.x = Math.PI * 0.5;
  meniscus.position.set(0, L.flaskBaseY + L.liqTopY - 0.002 * S, 0);
  animGroup.add(meniscus);
  meniscusGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rNeck + 0.010 * S, 0.016 * S, 10, 24);
  const neckCollar = markNamedPart(makeMesh('flask_neck_collar', collarGeo, matRubber));
  neckCollar.rotation.x = Math.PI * 0.5;
  neckCollar.position.set(0, L.flaskBaseY + L.coneH + L.neckH * 0.44, 0);
  animGroup.add(neckCollar);
  collarGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.044 * S, 0.007 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const clip = makeMesh(`flask_neck_clip_${tag}`, clipGeo, matBrass);
    clip.position.set(sx * (L.rNeck + 0.024 * S), L.flaskBaseY + L.coneH + L.neckH * 0.44, 0);
    animGroup.add(clip);

    const rivet = makeMesh(`flask_neck_rivet_${tag}`, rivetGeo, matSteel);
    rivet.position.set(sx * (L.rNeck + 0.038 * S), L.flaskBaseY + L.coneH + L.neckH * 0.44, 0.012 * S);
    animGroup.add(rivet);
  }
  clipGeo.dispose(); rivetGeo.dispose();

  const matGradDecal = makeCanvasDecal('mat_flask_grad_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.lineWidth = 6;
    const marks = [
      ['250', 0.14], ['200', 0.32], ['150', 0.50], ['100', 0.68], ['50', 0.86]
    ];
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.36, h * 0.12);
    ctx2d.lineTo(w * 0.36, h * 0.88);
    ctx2d.stroke();
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    for (const [label, frac] of marks) {
      const yy = h * frac;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.22, yy);
      ctx2d.lineTo(w * 0.48, yy);
      ctx2d.stroke();
      ctx2d.fillText(label, w * 0.54, yy + 11, w * 0.40);
    }
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BORO 3.3 mL', w * 0.5, h * 0.96, w * 0.86);
  }, { width: 256, height: 384, roughness: 0.22, metalness: 0.05 });
  mountSurfaceDecal('flask_grad_decal', glassMesh, matGradDecal, [0.16 * S, 0.25 * S], {
    face: '+z', offsetUV: [0, -0.09 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_flask_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5F8FA';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#2F3640';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#2F3640';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('250 mL', w * 0.5, h * 0.38, w - 48);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('APPROX VOL', w * 0.5, h * 0.62, w - 48);
    ctx2d.fillText('PYREX LAB', w * 0.5, h * 0.82, w - 48);
  }, { width: 256, height: 256, roughness: 0.45, metalness: 0.02 });
  mountSurfaceDecal('flask_rear_patch_decal', glassMesh, matRearDecal, [0.145 * S, 0.145 * S], {
    face: '-z', offsetUV: [0, -0.10 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });

  const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.flaskBaseY + L.liqBotY + 0.022 * S, 0], {
    role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const stirBarGeo = makeRoundedBox(0.115 * S, 0.024 * S, 0.024 * S, 0.011 * S, 2, 2.2);
  const stirBar = makeMesh('flask_stir_bar', stirBarGeo, matCeramic);
  ringPivot.add(stirBar);
  stirBarGeo.dispose();

  const stirRingGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 6, 14);
  const stirCollar = makeMesh('flask_stir_collar', stirRingGeo, matSteel);
  stirCollar.rotation.y = Math.PI * 0.5;
  ringPivot.add(stirCollar);
  stirRingGeo.dispose();

  const vortexGeo = new THREE.TorusGeometry(rLiqBot * 0.56, 0.0055 * S, 6, 22);
  const vortexRing = makeMesh('flask_vortex_ring', vortexGeo, matGlow, false);
  vortexRing.rotation.x = Math.PI * 0.5;
  vortexRing.position.set(0, 0.032 * S, 0);
  ringPivot.add(vortexRing);
  vortexGeo.dispose();

  const coreY = L.flaskBaseY + L.liqBotY + (L.liqTopY - L.liqBotY) * 0.54;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
    role: 'energy_core', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
  corePivot.add(makeMesh('flask_catalyst_core', coreCrystalGeo, matGlow, false));
  coreCrystalGeo.dispose();

  const bubbleSpecs = [
    [1, 0.052, 0.018, 0.024, 0.015],
    [2, -0.048, 0.036, -0.020, 0.013],
    [3, 0.022, 0.056, -0.036, 0.011],
    [4, -0.026, -0.018, 0.042, 0.014],
    [5, 0.038, -0.024, -0.028, 0.010],
    [6, -0.012, 0.072, 0.016, 0.009]
  ];
  for (const [bIdx, bx, by, bz, rBub] of bubbleSpecs) {
    const bGeo = new THREE.SphereGeometry(rBub * S, 10, 8);
    const bMesh = makeMesh(`flask_bubble_${bIdx}`, bGeo, matGlow, false);
    bMesh.position.set(bx * S, by * S, bz * S);
    corePivot.add(bMesh);
    bGeo.dispose();
  }

  if (L.hasStopper) {
    const stopBaseY = L.flaskBaseY + L.flaskH - 0.045 * S;
    const stopPts = [
      [0, 0],
      [L.rNeck - L.wallT * 1.15, 0],
      [L.rNeck * 1.04, 0.078 * S],
      [L.rNeck * 1.08, 0.092 * S],
      [0, 0.092 * S]
    ];
    const stopGeo = makeLatheProfile(stopPts, 24);
    const stopperMesh = markNamedPart(makeMesh('flask_stopper_body', stopGeo, matRubber));
    stopperMesh.position.set(0, stopBaseY, 0);
    animGroup.add(stopperMesh);
    stopGeo.dispose();

    const stopRimGeo = new THREE.TorusGeometry(L.rNeck * 1.02, 0.008 * S, 8, 22);
    const stopRim = makeMesh('flask_stopper_rim', stopRimGeo, matBrass);
    stopRim.rotation.x = Math.PI * 0.5;
    stopRim.position.set(0, stopBaseY + 0.082 * S, 0);
    animGroup.add(stopRim);
    stopRimGeo.dispose();

    const glandPts = [[0, 0], [0.022 * S, 0], [0.020 * S, 0.024 * S], [0, 0.024 * S]];
    const glandGeo = makeLatheProfile(glandPts, 14);
    const gland = makeMesh('flask_thermometer_collar', glandGeo, matBrass);
    gland.position.set(-0.020 * S, stopBaseY + 0.088 * S, 0);
    animGroup.add(gland);
    glandGeo.dispose();

    const thermPts = [
      [-0.020 * S, L.flaskBaseY + L.liqBotY + 0.06 * S, 0],
      [-0.020 * S, stopBaseY + 0.11 * S, 0],
      [-0.020 * S, stopBaseY + 0.24 * S, 0]
    ];
    const thermGeo = makeTaperedTube(thermPts, 0.0085 * S, 14, 10, { capEnds: true });
    const thermStem = makeMesh('flask_thermometer_stem', thermGeo, matSteel);
    animGroup.add(thermStem);
    thermGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
    const thermBulb = makeMesh('flask_thermometer_bulb', bulbGeo, matGlow, false);
    thermBulb.position.set(-0.020 * S, stopBaseY + 0.245 * S, 0);
    animGroup.add(thermBulb);
    bulbGeo.dispose();

    const tubePts = [
      [0.022 * S, stopBaseY + 0.075 * S, 0],
      [0.022 * S, stopBaseY + 0.165 * S, 0],
      [0.055 * S, stopBaseY + 0.215 * S, 0],
      [0.125 * S, stopBaseY + 0.220 * S, 0],
      [0.185 * S, stopBaseY + 0.175 * S, 0]
    ];
    const tubeGeo = makeTaperedTube(tubePts, 0.011 * S, 20, 10, { capEnds: true });
    const delivTube = markNamedPart(makeMesh('flask_delivery_tube', tubeGeo, matGlass, false));
    animGroup.add(delivTube);
    tubeGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(0.014 * S, 0.005 * S, 6, 14);
    const tubeBand = makeMesh('flask_delivery_band', bandGeo, matBrass);
    tubeBand.rotation.x = Math.PI * 0.5;
    tubeBand.position.set(0.022 * S, stopBaseY + 0.105 * S, 0);
    animGroup.add(tubeBand);
    bandGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.flaskBaseY + L.flaskH + (L.hasStopper ? 0.26 * S : 0.12 * S), 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('mouth_fx', animGroup, [0, L.flaskBaseY + L.flaskH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_erlenmeyer_flask',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}