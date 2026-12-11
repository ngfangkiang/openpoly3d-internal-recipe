// Asset: rocket_warning_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'rocket_warning_sign',
  name: 'Rocket Launch Warning Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_signage', 'illuminated_beacon', 'customizable_colorway'],
  sceneTags: ['rocket', 'warning', 'sign', 'launch_pad', 'hazard', 'spaceport', 'beacon', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown anchor above the beacon cage or post cap for status VFX or sensor attachments',
    front_entry: 'Front ground-level anchor facing +Z for hazard tape bollards or warning VFX',
    wall_mount: 'Side post clamp mount for auxiliary flags, speakers, or telemetry boxes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_amber',
      options: ['hazard_amber', 'crimson_blast', 'orbital_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.10,
      max: 3.20,
      step: 0.10
    },
    hasWarningBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSubPlaque: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Launch Pad Hazard Amber',
      values: { colorway: 'hazard_amber', accentColor: '', postHeight: 2.55, hasWarningBeacon: true, hasSubPlaque: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Orbital Post',
      values: { colorway: 'orbital_white', accentColor: '', postHeight: 2.10, hasWarningBeacon: false, hasSubPlaque: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Blast Zone Tower',
      values: { colorway: 'crimson_blast', accentColor: '', postHeight: 3.10, hasWarningBeacon: true, hasSubPlaque: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Launch Active Strobe',
      values: { colorway: 'hazard_amber', accentColor: '#FF5E1A', postHeight: 2.65, hasWarningBeacon: true, hasSubPlaque: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crimson Beacon Only',
      values: { colorway: 'crimson_blast', accentColor: '#00E5FF', postHeight: 2.40, hasWarningBeacon: true, hasSubPlaque: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'launch_pad_safety_bollard',
    'spaceport_countdown_board',
    'rocket_fuel_hazard_drum',
    'blast_zone_barrier_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeRecessedPanel, makeTaperedTube, makeStrutBetween, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_amber', 'crimson_blast', 'orbital_white'], 'hazard_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.10, 3.20, 2.55);
  const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
  const hasSubPlaque = options.hasSubPlaque !== undefined ? Boolean(options.hasSubPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasWarningBeacon, hasSubPlaque, nightMode, scale: scaleVal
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
    hazard_amber: {
      signBg: '#F4B624',
      signInk: '#1D2229',
      frame: '#2F3640',
      steel: '#AEB9C6',
      concrete: '#7D848F',
      brass: '#D6A34A',
      glass: '#FFAC38',
      glow: '#FF7B1C'
    },
    crimson_blast: {
      signBg: '#D63842',
      signInk: '#FFF6E5',
      frame: '#2B303A',
      steel: '#A6B2BF',
      concrete: '#747B86',
      brass: '#D4A24C',
      glass: '#FF6B72',
      glow: '#FF3B4E'
    },
    orbital_white: {
      signBg: '#EEF3F8',
      signInk: '#1F2630',
      frame: '#364152',
      steel: '#B8C4D0',
      concrete: '#848C96',
      brass: '#D2A24E',
      glass: '#66E0FF',
      glow: '#00D9FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = 0.22 * S;
  const plinthCapH = 0.065 * S;
  const rPlinth = 0.34 * S;
  const flangeH = 0.055 * S;
  const rFlange = 0.165 * S;
  const rPost = 0.054 * S;
  const postTopY = postHeight * S;
  const signHalfDiag = 0.44 * S;
  const signThick = 0.044 * S;
  const signCenterY = postTopY - 0.56 * S;
  const signCenterZ = rPost + 0.052 * S;
  const subW = 0.64 * S;
  const subH = 0.24 * S;
  const subThick = 0.036 * S;
  const subCenterY = signCenterY - signHalfDiag - 0.18 * S;
  const subCenterZ = rPost + 0.046 * S;
  const boxCenterY = plinthH + plinthCapH + 0.54 * S;
  const beaconBaseY = postTopY - 0.015 * S;
  const beaconHousingH = 0.105 * S;
  const beaconCoreY = beaconBaseY + beaconHousingH + 0.068 * S;
  const beaconTopY = beaconBaseY + beaconHousingH + 0.215 * S;
  const topSocketY = hasWarningBeacon ? beaconTopY + 0.028 * S : postTopY + 0.055 * S;

  const L = strictLayout({
    S, plinthH, plinthCapH, rPlinth, flangeH, rFlange, rPost, postTopY,
    signHalfDiag, signThick, signCenterY, signCenterZ,
    subW, subH, subThick, subCenterY, subCenterZ,
    boxCenterY, beaconBaseY, beaconHousingH, beaconCoreY, beaconTopY, topSocketY,
    hasWarningBeacon, hasSubPlaque
  });

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matPrimary = makeMat('mat_sign_primary', 'primary_surface', {
    color: pal.signBg, roughness: 0.42, metalness: 0.06, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_sign_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matSteel = makeMat('mat_sign_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_sign_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matRocketDecal = makeCanvasDecal('mat_rocket_sign_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const dOuter = w * 0.455;
    const dInner = w * 0.415;

    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - dOuter);
    ctx2d.lineTo(cx + dOuter, cy);
    ctx2d.lineTo(cx, cy + dOuter);
    ctx2d.lineTo(cx - dOuter, cy);
    ctx2d.closePath();
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fill();

    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - dInner);
    ctx2d.lineTo(cx + dInner, cy);
    ctx2d.lineTo(cx, cy + dInner);
    ctx2d.lineTo(cx - dInner, cy);
    ctx2d.closePath();
    ctx2d.lineWidth = 14;
    ctx2d.strokeStyle = pal.signInk;
    ctx2d.stroke();

    // Tilted heroic rocket icon inside diamond
    ctx2d.translate(cx, cy - 8);
    ctx2d.rotate(-0.28);
    ctx2d.fillStyle = pal.signInk;

    // Rocket fuselage & nose cone
    ctx2d.beginPath();
    ctx2d.moveTo(0, -118);
    ctx2d.bezierCurveTo(36, -74, 42, -16, 34, 48);
    ctx2d.lineTo(-34, 48);
    ctx2d.bezierCurveTo(-42, -16, -36, -74, 0, -118);
    ctx2d.closePath();
    ctx2d.fill();

    // Left & right swept fins
    ctx2d.beginPath();
    ctx2d.moveTo(-34, 6);
    ctx2d.lineTo(-74, 58);
    ctx2d.lineTo(-64, 72);
    ctx2d.lineTo(-28, 44);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.beginPath();
    ctx2d.moveTo(34, 6);
    ctx2d.lineTo(74, 58);
    ctx2d.lineTo(64, 72);
    ctx2d.lineTo(28, 44);
    ctx2d.closePath();
    ctx2d.fill();

    // Engine nozzle bell
    ctx2d.beginPath();
    ctx2d.moveTo(-22, 48);
    ctx2d.lineTo(22, 48);
    ctx2d.lineTo(28, 66);
    ctx2d.lineTo(-28, 66);
    ctx2d.closePath();
    ctx2d.fill();

    // Porthole cutout
    ctx2d.beginPath();
    ctx2d.arc(0, -34, 15, 0, Math.PI * 2);
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fill();

    // Exhaust blast plume
    ctx2d.fillStyle = pal.signInk;
    ctx2d.beginPath();
    ctx2d.moveTo(-22, 74);
    ctx2d.lineTo(22, 74);
    ctx2d.lineTo(36, 120);
    ctx2d.lineTo(12, 102);
    ctx2d.lineTo(0, 134);
    ctx2d.lineTo(-12, 102);
    ctx2d.lineTo(-36, 120);
    ctx2d.closePath();
    ctx2d.fill();

    // Shockwave arcs flanking nozzle
    ctx2d.strokeStyle = pal.signInk;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(-52, 86, 26, 0.3, 2.2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(52, 86, 26, 0.94, 2.84);
    ctx2d.stroke();
    ctx2d.restore();

    // Stencil caption at lower apex
    ctx2d.fillStyle = pal.signInk;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LAUNCH', cx, cy + dInner * 0.72, 148);
  }, { width: 512, height: 512, roughness: 0.38, metalness: 0.04, alphaTest: 0.35 });

  const matSubDecal = makeCanvasDecal('mat_sub_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);

    // Top & bottom hazard stripe bands
    const bandH = 26;
    ctx2d.fillStyle = pal.signInk;
    ctx2d.fillRect(0, 0, w, bandH);
    ctx2d.fillRect(0, h - bandH, w, bandH);
    ctx2d.fillStyle = pal.signBg;
    for (let x = -40; x < w + 40; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x + 8, bandH);
      ctx2d.lineTo(x - 14, bandH);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(x, h - bandH);
      ctx2d.lineTo(x + 22, h - bandH);
      ctx2d.lineTo(x + 8, h);
      ctx2d.lineTo(x - 14, h);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.strokeStyle = pal.signInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, bandH + 6, w - 20, h - bandH * 2 - 12);

    ctx2d.fillStyle = pal.signInk;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('BLAST ZONE', w * 0.5, h * 0.44, w - 56);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('KEEP CLEAR 500M', w * 0.5, h * 0.72, w - 64);
  }, { width: 512, height: 192, roughness: 0.40, metalness: 0.04, transparent: false });

  const matRearPlateDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#AEB9C6';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PAD-04 HAZARD', w * 0.5, h * 0.36, w - 32);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillStyle = '#F4B624';
    ctx2d.fillText('CLASS-A THRUST', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_concrete) matByName.mat_sign_concrete.color.set(p.concrete);
    if (matByName.mat_sign_primary) matByName.mat_sign_primary.color.set(p.signBg);
    if (matByName.mat_sign_frame) matByName.mat_sign_frame.color.set(p.frame);
    if (matByName.mat_sign_steel) matByName.mat_sign_steel.color.set(p.steel);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(p.glass);
    if (matByName.mat_sign_emissive) {
      matByName.mat_sign_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_sign_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_sign_emissive, gHex, 1.55);
    }
  });

  // 1. Stepped Octagonal Concrete Plinth & Anchored Steel Base Flange
  const octPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rPlinth), L.plinthH, 0.016 * S, {
    axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2
  }));
  const plinthBase = markNamedPart(makeMesh('sign_plinth_base', plinthBaseGeo, matConcrete));
  plinthBase.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rPlinth * 0.80), L.plinthCapH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2
  }));
  const plinthCap = makeMesh('sign_plinth_cap', plinthCapGeo, matConcrete);
  plinthCap.position.set(0, L.plinthH + L.plinthCapH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const flangeY0 = L.plinthH + L.plinthCapH - 0.008 * S;
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeH * 0.58],
    [L.rFlange * 0.78, L.flangeH],
    [L.rPost * 1.48, L.flangeH + 0.045 * S],
    [L.rPost * 1.24, L.flangeH + 0.095 * S],
    [0, L.flangeH + 0.095 * S]
  ], 16));
  const flangeMesh = markNamedPart(makeMesh('sign_base_flange', flangeGeo, matFrame));
  flangeMesh.position.set(0, flangeY0, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const anchorBoltGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.036 * S, 6);
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.022 * S], [0.022 * S, 0.14 * S], [0, 0.14 * S]
  ], 0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));

  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI * 0.5) + Math.PI * 0.25;
    const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, anchorBoltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * L.rFlange * 0.76, flangeY0 + L.flangeH * 0.65, Math.sin(ang) * L.rFlange * 0.76);
    animGroup.add(bolt);

    const gAng = i * (Math.PI * 0.5);
    const gusset = makeMesh(`base_gusset_${i + 1}`, gussetGeo, matFrame);
    gusset.position.set(Math.cos(gAng) * (L.rPost * 0.85), flangeY0 + L.flangeH * 0.45, Math.sin(gAng) * (L.rPost * 0.85));
    gusset.rotation.y = -gAng;
    animGroup.add(gusset);
  }
  anchorBoltGeo.dispose();
  gussetGeo.dispose();

  // 2. Main Fluted Steel Post & Reinforcement Collars
  const postStartY = flangeY0 + 0.03 * S;
  const postLen = L.postTopY - postStartY;
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.06, 0],
    [L.rPost * 1.04, postLen * 0.18],
    [L.rPost, postLen * 0.24],
    [L.rPost * 0.95, postLen * 0.96],
    [L.rPost * 1.12, postLen],
    [0, postLen]
  ], 16);
  const postMesh = markNamedPart(makeMesh('sign_main_post', postGeo, matSteel));
  postMesh.position.set(0, postStartY, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPost * 1.26, 0],
    [L.rPost * 1.30, 0.022 * S],
    [L.rPost * 1.26, 0.044 * S],
    [0, 0.044 * S]
  ], 16));
  for (const [idx, cy] of [[1, postStartY + postLen * 0.34], [2, postStartY + postLen * 0.66]]) {
    const collar = makeMesh(`post_collar_${idx}`, collarGeo, matFrame);
    collar.position.set(0, cy, 0);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // 3. Asymmetric Side Power Junction Box & Conduit Pipe (+X side)
  const jBoxW = 0.14 * S;
  const jBoxH = 0.21 * S;
  const jBoxD = 0.11 * S;
  const jBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(jBoxW, jBoxH, jBoxD, 0.018 * S, 0.014 * S, 0.008 * S, { upAxis: '+x' }));
  const jBox = markNamedPart(makeMesh('power_junction_box', jBoxGeo, matFrame));
  jBox.position.set(L.rPost + jBoxW * 0.44, L.boxCenterY, -0.01 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const jLedGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const jLed = makeMesh('junction_status_led', jLedGeo, matEmissive, false);
  jLed.position.set(L.rPost + jBoxW * 0.86, L.boxCenterY + jBoxH * 0.26, 0.012 * S);
  animGroup.add(jLed);
  jLedGeo.dispose();

  const conduitTopY = L.hasWarningBeacon ? L.beaconBaseY + 0.04 * S : L.signCenterY + 0.10 * S;
  const conduitPts = [
    [L.rPost + jBoxW * 0.36, L.boxCenterY + jBoxH * 0.45, -0.01 * S],
    [L.rPost + 0.046 * S, L.boxCenterY + jBoxH * 0.72, -0.01 * S],
    [L.rPost + 0.026 * S, L.signCenterY - 0.10 * S, -0.018 * S],
    [L.rPost + 0.026 * S, conduitTopY - 0.06 * S, -0.018 * S],
    [L.rPost * 0.65, conduitTopY, -0.01 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.015 * S, 18, 8, { profile: 'round' });
  const conduit = markNamedPart(makeMesh('power_conduit_pipe', conduitGeo, matSteel));
  animGroup.add(conduit);
  conduitGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.048 * S, 0.006 * S, 1, 2.6));
  for (const [ci, cy] of [[1, L.boxCenterY + 0.32 * S], [2, L.signCenterY - 0.08 * S]]) {
    const cClamp = makeMesh(`conduit_clamp_${ci}`, clampGeo, matBrass);
    cClamp.position.set(L.rPost + 0.018 * S, cy, -0.016 * S);
    animGroup.add(cClamp);
  }
  clampGeo.dispose();

  // 4. Hero Diamond Rocket Warning Signboard + Rear Unistrut Rigging
  const diamondPts = (halfD) => [
    [0, halfD],
    [halfD, 0],
    [0, -halfD],
    [-halfD, 0]
  ];
  const signFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(diamondPts(L.signHalfDiag), L.signThick, 0.012 * S, {
    axis: 'z', cornerRadius: 0.065 * S, bevelSegments: 2
  }));
  const signFrame = markNamedPart(makeMesh('rocket_sign_frame', signFrameGeo, matFrame));
  signFrame.position.set(0, L.signCenterY, L.signCenterZ);
  animGroup.add(signFrame);
  signFrameGeo.dispose();

  const signPlateGeo = makeBeveledExtrude(diamondPts(L.signHalfDiag - 0.032 * S), 0.016 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.048 * S, bevelSegments: 1
  });
  const signPlate = markNamedPart(makeMesh('rocket_sign_face', signPlateGeo, matPrimary));
  signPlate.position.set(0, L.signCenterY, L.signCenterZ + L.signThick * 0.5 + 0.004 * S);
  animGroup.add(signPlate);
  signPlateGeo.dispose();

  mountSurfaceDecal('rocket_sign_graphic', signPlate, matRocketDecal, [L.signHalfDiag * 1.88, L.signHalfDiag * 1.88], {
    face: '+z',
    surfaceOffset: 0.0055 * S,
    parent: animGroup
  });

  // Chunky corner rivets on diamond frame
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const rivetDist = L.signHalfDiag * 0.80;
  for (const [ri, rx, ry] of [[1, 0, rivetDist], [2, rivetDist, 0], [3, 0, -rivetDist], [4, -rivetDist, 0]]) {
    const rv = makeMesh(`sign_corner_rivet_${ri}`, rivetGeo, matBrass);
    rv.position.set(rx, L.signCenterY + ry, L.signCenterZ + L.signThick * 0.5 + 0.016 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Rear Unistrut rails, U-clamps & inspection plate (back_34 detail)
  const strutGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signHalfDiag * 0.96, 0.044 * S, 0.034 * S, 0.006 * S, 1, roleProfile.smoothness || 2.5));
  const uClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.38, 0.056 * S, L.rPost * 2.15, 0.010 * S, 1, 2.5));
  for (const [si, dy] of [[1, 0.14 * S], [2, -0.14 * S]]) {
    const rail = makeMesh(`sign_rear_rail_${si}`, strutGeo, matSteel);
    rail.position.set(0, L.signCenterY + dy, L.signCenterZ - L.signThick * 0.5 - 0.012 * S);
    animGroup.add(rail);

    const clampBlk = makeMesh(`sign_post_clamp_${si}`, uClampGeo, matFrame);
    clampBlk.position.set(0, L.signCenterY + dy, 0.012 * S);
    animGroup.add(clampBlk);
  }
  strutGeo.dispose();
  uClampGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.11 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const rearPlate = makeMesh('sign_rear_spec_plate', rearPlateGeo, matFrame);
  rearPlate.position.set(0, L.signCenterY, L.signCenterZ - L.signThick * 0.5 - 0.008 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('sign_rear_spec_decal', rearPlate, matRearPlateDecal, [0.19 * S, 0.092 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Overhead Hooded Floodlight Bar illuminating the rocket sign
  const lampY = L.signCenterY + L.signHalfDiag + 0.055 * S;
  const lampZ = L.signCenterZ + 0.17 * S;
  makeStrutBetween('sign_lamp_arm_l', [-0.075 * S, lampY - 0.02 * S, 0], [-0.075 * S, lampY, lampZ], 0.012 * S, matSteel, {
    embed: 0.016 * S, parent: animGroup
  });
  makeStrutBetween('sign_lamp_arm_r', [0.075 * S, lampY - 0.02 * S, 0], [0.075 * S, lampY, lampZ], 0.012 * S, matSteel, {
    embed: 0.016 * S, parent: animGroup
  });

  const lampHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.048 * S, 0.078 * S, 0.010 * S, 1, 2.4));
  const lampHood = markNamedPart(makeMesh('sign_flood_hood', lampHoodGeo, matFrame));
  lampHood.position.set(0, lampY, lampZ);
  lampHood.rotation.x = 0.28;
  animGroup.add(lampHood);
  lampHoodGeo.dispose();

  const lampStripGeo = makeRoundedBox(0.19 * S, 0.016 * S, 0.042 * S, 0.004 * S, 1, 2.4);
  const lampStrip = makeMesh('sign_flood_led', lampStripGeo, matEmissive, false);
  lampStrip.position.set(0, lampY - 0.022 * S, lampZ - 0.004 * S);
  lampStrip.rotation.x = 0.28;
  animGroup.add(lampStrip);
  lampStripGeo.dispose();

  // 5. Optional Lower "BLAST ZONE" Sub-Plaque + Plinth Hazard Bumper
  if (L.hasSubPlaque) {
    const subFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subW, L.subH, L.subThick, 0.014 * S, 2, 2.4));
    const subFrame = markNamedPart(makeMesh('blast_sub_plaque', subFrameGeo, matFrame));
    subFrame.position.set(0, L.subCenterY, L.subCenterZ);
    animGroup.add(subFrame);
    subFrameGeo.dispose();

    const subFaceGeo = makeRoundedBox(L.subW - 0.036 * S, L.subH - 0.032 * S, 0.014 * S, 0.006 * S, 1, 2.4);
    const subFace = makeMesh('blast_sub_face', subFaceGeo, matPrimary);
    subFace.position.set(0, L.subCenterY, L.subCenterZ + L.subThick * 0.5 + 0.003 * S);
    animGroup.add(subFace);
    subFaceGeo.dispose();

    mountSurfaceDecal('blast_sub_graphic', subFace, matSubDecal, [L.subW - 0.052 * S, L.subH - 0.048 * S], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    const subClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.34, 0.052 * S, L.rPost * 2.12, 0.008 * S, 1, 2.5));
    const subClamp = makeMesh('sub_plaque_clamp', subClampGeo, matFrame);
    subClamp.position.set(0, L.subCenterY, 0.010 * S);
    animGroup.add(subClamp);
    subClampGeo.dispose();

    const subBraceGeo = makeRoundedBox(L.subW * 0.72, 0.036 * S, 0.026 * S, 0.005 * S, 1, 2.4);
    const subBrace = makeMesh('sub_plaque_rear_bar', subBraceGeo, matSteel);
    subBrace.position.set(0, L.subCenterY, L.subCenterZ - L.subThick * 0.5 - 0.010 * S);
    animGroup.add(subBrace);
    subBraceGeo.dispose();

    // Front hazard curb bumper bar anchored into plinth
    const bumperPts = [
      [-L.rPlinth * 0.72, L.plinthH * 0.62, L.rPlinth * 0.68],
      [-L.rPlinth * 0.72, L.plinthH * 0.62, L.rPlinth * 0.98],
      [L.rPlinth * 0.72, L.plinthH * 0.62, L.rPlinth * 0.98],
      [L.rPlinth * 0.72, L.plinthH * 0.62, L.rPlinth * 0.68]
    ];
    const bumperGeo = makeTaperedTube(bumperPts, 0.020 * S, 16, 8, { profile: 'round' });
    const bumper = markNamedPart(makeMesh('plinth_hazard_bumper', bumperGeo, matPrimary));
    animGroup.add(bumper);
    bumperGeo.dispose();
  }

  // 6. Optional Top Rotary Warning Beacon & Protective Wire Cage (or Finial Cap)
  if (L.hasWarningBeacon) {
    const rHousing = 0.112 * S;
    const rDome = 0.086 * S;
    const housingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rPost * 1.18, 0],
      [rHousing, 0.032 * S],
      [rHousing * 1.03, L.beaconHousingH * 0.62],
      [rDome * 1.12, L.beaconHousingH],
      [0, L.beaconHousingH]
    ], 18));
    const housing = markNamedPart(makeMesh('beacon_housing', housingGeo, matFrame));
    housing.position.set(0, L.beaconBaseY, 0);
    animGroup.add(housing);
    housingGeo.dispose();

    const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [0, L.beaconCoreY, 0], {
      role: 'beacon_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 45, spinAxis: 'y' }
    }));

    const bulbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 1)));
    const bulb = makeMesh('beacon_emissive_bulb', bulbGeo, matEmissive, false);
    beaconPivot.add(bulb);
    bulbGeo.dispose();

    const reflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.018 * S, 0.006 * S, 1, 2.5));
    const reflector = makeMesh('beacon_reflector_vane', reflectorGeo, matBrass, false);
    reflector.position.set(0, 0, -0.032 * S);
    beaconPivot.add(reflector);
    reflectorGeo.dispose();

    const domeH = L.beaconTopY - (L.beaconBaseY + L.beaconHousingH);
    const domeGeo = makeLatheProfile([
      [0, 0],
      [rDome, 0],
      [rDome * 0.98, domeH * 0.56],
      [rDome * 0.78, domeH * 0.84],
      [rDome * 0.42, domeH * 0.97],
      [0, domeH]
    ], 20);
    const dome = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matGlass, false));
    dome.position.set(0, L.beaconBaseY + L.beaconHousingH - 0.008 * S, 0);
    animGroup.add(dome);
    domeGeo.dispose();

    const cageCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.052 * S, 0.022 * S],
      [0, 0.026 * S]
    ], 14));
    const cageCap = makeMesh('beacon_cage_cap', cageCapGeo, matSteel);
    cageCap.position.set(0, L.beaconTopY + 0.004 * S, 0);
    animGroup.add(cageCap);
    cageCapGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = i * (Math.PI * 0.5) + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * rHousing * 0.88, L.beaconBaseY + L.beaconHousingH * 0.65, sa * rHousing * 0.88],
        [ca * (rDome + 0.024 * S), L.beaconCoreY + 0.01 * S, sa * (rDome + 0.024 * S)],
        [ca * (rDome + 0.012 * S), L.beaconTopY - 0.025 * S, sa * (rDome + 0.012 * S)],
        [ca * 0.040 * S, L.beaconTopY + 0.014 * S, sa * 0.040 * S]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.009 * S, 10, 6, { profile: 'round' });
      const rib = makeMesh(`beacon_guard_rib_${i + 1}`, ribGeo, matSteel);
      animGroup.add(rib);
      ribGeo.dispose();
    }
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rPost * 1.24, 0],
      [L.rPost * 1.24, 0.024 * S],
      [L.rPost * 0.86, 0.055 * S],
      [0, 0.062 * S]
    ], 16));
    const cap = markNamedPart(makeMesh('post_finial_cap', capGeo, matFrame));
    cap.position.set(0, L.postTopY - 0.008 * S, 0);
    animGroup.add(cap);
    capGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.08 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('wall_mount', animGroup, [-L.rPost - 0.02 * S, L.signCenterY - 0.42 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthBase, plinthCap], {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postMesh, signFrame], {
    name: 'col_sign_structure',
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