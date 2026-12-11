// Asset: urban_traffic_light | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Cantilevered urban traffic signal pole with 3-aspect hooded lenses, street-name blade, control cabinet & pedestrian crosswalk unit.

export const meta = {
  id: 'urban_traffic_light',
  name: 'Urban Traffic Light',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_emitter', 'traffic_signage', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'traffic', 'light', 'signal', 'street', 'crosswalk', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Pole finial top anchor for mounting traffic cameras, sensors, or rooftop birds',
    slot_1: 'Mid-pole bracket anchor for secondary street signs or parking notices',
    front_entry: 'Ground-level curb approach point in front of the signal base'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_yellow',
      options: ['municipal_yellow', 'metro_charcoal', 'heritage_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.8,
      max: 4.2,
      step: 0.2
    },
    hasCantileverArm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPedestrianSignal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    signalState: {
      type: 'select',
      group: 'state',
      default: 'green',
      options: ['green', 'amber', 'red']
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Downtown Intersection Signal',
      values: {
        colorway: 'municipal_yellow',
        accentColor: '',
        poleHeight: 3.6,
        hasCantileverArm: true,
        hasPedestrianSignal: true,
        signalState: 'green',
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Post Signal',
      values: {
        colorway: 'metro_charcoal',
        accentColor: '',
        poleHeight: 2.8,
        hasCantileverArm: false,
        hasPedestrianSignal: false,
        signalState: 'red',
        nightMode: false
      }
    },
    grand_max: {
      label: 'Boulevard Gantry Signal',
      values: {
        colorway: 'heritage_green',
        accentColor: '',
        poleHeight: 4.2,
        hasCantileverArm: true,
        hasPedestrianSignal: true,
        signalState: 'amber',
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Nighttime Boulevard Signal',
      values: {
        colorway: 'metro_charcoal',
        accentColor: '#00E5FF',
        poleHeight: 3.8,
        hasCantileverArm: true,
        hasPedestrianSignal: true,
        signalState: 'green',
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Crosswalk Pedestal Signal',
      values: {
        colorway: 'municipal_yellow',
        accentColor: '#FF9E2C',
        poleHeight: 3.2,
        hasCantileverArm: false,
        hasPedestrianSignal: true,
        signalState: 'amber',
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'urban_street_lamp',
    'pedestrian_crosswalk_sign',
    'city_utility_control_box',
    'sidewalk_bollard_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_yellow', 'metro_charcoal', 'heritage_green'], 'municipal_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.8, 4.2, 3.6);
  const hasCantileverArm = options.hasCantileverArm !== undefined ? Boolean(options.hasCantileverArm) : true;
  const hasPedestrianSignal = options.hasPedestrianSignal !== undefined ? Boolean(options.hasPedestrianSignal) : true;
  const signalState = pick(options.signalState, ['green', 'amber', 'red'], 'green');
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasCantileverArm, hasPedestrianSignal, signalState, nightMode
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
    municipal_yellow: {
      pole: '#4A525D',
      housing: '#E6A82E',
      iron: '#2E343C',
      brass: '#D4A24C',
      concrete: '#8A9098',
      signBg: '#1D6B4A',
      signBorder: '#E8F2EC',
      accent: '#FF9E2C'
    },
    metro_charcoal: {
      pole: '#3B424C',
      housing: '#2D333B',
      iron: '#232830',
      brass: '#B8C4D0',
      concrete: '#7D848E',
      signBg: '#1C4E80',
      signBorder: '#E5F0FA',
      accent: '#00E5FF'
    },
    heritage_green: {
      pole: '#2E5947',
      housing: '#356953',
      iron: '#23332C',
      brass: '#D9A84E',
      concrete: '#8D8980',
      signBg: '#1E4635',
      signBorder: '#F2E5C4',
      accent: '#FFCA3A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_yellow;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = 1.0;
  const plinthW = 0.56 * S;
  const plinthH = 0.14 * S;
  const baseFlangeH = 0.24 * S;
  const rPoleBase = 0.088 * S;
  const rPoleTop = 0.062 * S;
  const poleTopY = poleHeight;
  const armAttachY = poleTopY - 0.36 * S;
  const armLen = hasCantileverArm ? (1.35 + (poleHeight - 2.8) * 0.22) * S : 0;
  const armY = poleTopY - 0.14 * S;
  const headW = 0.28 * S;
  const headH = 0.78 * S;
  const headD = 0.22 * S;
  const rLens = 0.074 * S;
  const pedY = Math.min(2.18 * S, poleTopY - 0.85 * S);
  const ctrlBoxY = 1.18 * S;
  const smoothG2 = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S,
    plinthW,
    plinthH,
    baseFlangeH,
    rPoleBase,
    rPoleTop,
    poleH: poleHeight,
    poleTopY,
    armAttachY,
    armLen,
    armY,
    headW,
    headH,
    headD,
    rLens,
    pedY,
    ctrlBoxY,
    smoothG2,
    hasCantileverArm,
    hasPedestrianSignal
  });

  const matConcrete = makeMat('mat_traffic_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matPole = makeMat('mat_traffic_pole', 'primary_surface', {
    color: pal.pole, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.74, microKind: 'metal'
  });
  const matHousing = makeMat('mat_traffic_housing', 'secondary_trim', {
    color: pal.housing, roughness: 0.38, metalness: 0.28, hdrMetalness: 0.58, microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_traffic_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.52, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
  });
  const matBrass = makeMat('mat_traffic_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_traffic_glass', 'glass_clear', {
    color: '#B8E4F8', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.26, depthWrite: false
  });

  const lensSpec = {
    red:   { on: '#FF333B', off: '#4A1518', dayOn: 0.95, nightOn: 2.25 },
    amber: { on: '#FFAA1D', off: '#4D320E', dayOn: 0.95, nightOn: 2.20 },
    green: { on: '#1EE67B', off: '#0F4528', dayOn: 0.95, nightOn: 2.20 }
  };

  const makeLensMat = (key) => {
    const cfg = lensSpec[key];
    const active = signalState === key;
    return makeMat(`mat_lens_${key}`, 'emissive_core', {
      color: active ? cfg.on : cfg.off,
      roughness: 0.12,
      metalness: 0.10,
      emissive: cfg.on,
      emissiveIntensity: active ? (nightMode ? cfg.nightOn : cfg.dayOn) : 0.03,
      dayEmissive: cfg.on,
      dayEmissiveIntensity: active ? cfg.dayOn : 0.03,
      nightEmissive: cfg.on,
      nightEmissiveIntensity: active ? cfg.nightOn : 0.05
    });
  };
  const matLensRed = makeLensMat('red');
  const matLensAmber = makeLensMat('amber');
  const matLensGreen = makeLensMat('green');

  const matPedDecal = makeCanvasDecal('mat_ped_signal_decal', (ctx2d, w, h) => {
    const isWalk = signalState === 'green';
    ctx2d.fillStyle = '#14181F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#333C4A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = isWalk ? '#1EE67B' : '#FF5A36';
    ctx2d.strokeStyle = isWalk ? '#1EE67B' : '#FF5A36';
    if (isWalk) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.28, 22, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.lineWidth = 16;
      ctx2d.lineCap = 'round';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.39);
      ctx2d.lineTo(w * 0.48, h * 0.62);
      ctx2d.lineTo(w * 0.36, h * 0.84);
      ctx2d.moveTo(w * 0.49, h * 0.60);
      ctx2d.lineTo(w * 0.64, h * 0.83);
      ctx2d.moveTo(w * 0.49, h * 0.45);
      ctx2d.lineTo(w * 0.65, h * 0.55);
      ctx2d.moveTo(w * 0.49, h * 0.45);
      ctx2d.lineTo(w * 0.34, h * 0.56);
      ctx2d.stroke();
    } else {
      ctx2d.beginPath();
      ctx2d.roundRect(w * 0.36, h * 0.44, w * 0.28, h * 0.34, 14);
      ctx2d.fill();
      for (let i = 0; i < 4; i++) {
        ctx2d.beginPath();
        ctx2d.roundRect(w * (0.35 + i * 0.08), h * 0.21, 14, h * 0.26, 7);
        ctx2d.fill();
      }
    }
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(isWalk ? 'WALK' : 'WAIT', w * 0.5, h * 0.94, w - 36);
  }, {
    width: 256,
    height: 256,
    transparent: false,
    roughness: 0.24,
    metalness: 0.05,
    emissive: signalState === 'green' ? '#1EE67B' : '#FF5A36',
    emissiveIntensity: nightMode ? 1.15 : 0.45,
    dayEmissive: signalState === 'green' ? '#1EE67B' : '#FF5A36',
    dayEmissiveIntensity: 0.45,
    nightEmissive: signalState === 'green' ? '#1EE67B' : '#FF5A36',
    nightEmissiveIntensity: 1.15
  });

  const matStreetSignDecal = makeCanvasDecal('mat_street_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.signBorder;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO AVE', w * 0.5, h * 0.46, w - 56);
    ctx2d.fillStyle = pal.signBorder;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('400 BLOCK  ·  N', w * 0.5, h * 0.78, w - 72);
  }, {
    width: 512,
    height: 128,
    transparent: false,
    roughness: 0.34,
    metalness: 0.08,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.48 : 0.0,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 0.48,
    nightUseAccent: true
  });

  const matCtrlDecal = makeCanvasDecal('mat_ctrl_box_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    ctx2d.fillRect(14, 14, w - 28, 38);
    ctx2d.fillStyle = '#1B2028';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, 34, w - 40);
    ctx2d.strokeStyle = '#6A7585';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(16, 66, w - 32, h - 82);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('DOT · SIG-04', w * 0.5, 114, w - 48);
    ctx2d.fillStyle = '#8FA0B5';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('UNIT 240V AC', w * 0.5, 152, w - 48);
  }, {
    width: 256,
    height: 192,
    transparent: false,
    roughness: 0.42,
    metalness: 0.12
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_yellow;
    const aHex = rHex(applied.accentColor, p.accent);
    const st = applied.signalState || 'green';
    if (matByName.mat_traffic_concrete) matByName.mat_traffic_concrete.color.set(p.concrete);
    if (matByName.mat_traffic_pole) matByName.mat_traffic_pole.color.set(p.pole);
    if (matByName.mat_traffic_housing) matByName.mat_traffic_housing.color.set(p.housing);
    if (matByName.mat_traffic_iron) matByName.mat_traffic_iron.color.set(p.iron);
    if (matByName.mat_traffic_brass) matByName.mat_traffic_brass.color.set(p.brass);

    for (const key of ['red', 'amber', 'green']) {
      const m = matByName[`mat_lens_${key}`];
      const cfg = lensSpec[key];
      const active = st === key;
      if (m) {
        m.color.set(active ? cfg.on : cfg.off);
        setDayEmissive(m, cfg.on, active ? cfg.dayOn : 0.03);
        setNightEmissive(m, cfg.on, active ? cfg.nightOn : 0.05);
      }
    }
    if (matByName.mat_ped_signal_decal) {
      const pedCol = st === 'green' ? '#1EE67B' : '#FF5A36';
      setDayEmissive(matByName.mat_ped_signal_decal, pedCol, 0.45);
      setNightEmissive(matByName.mat_ped_signal_decal, pedCol, 1.15);
    }
    if (matByName.mat_street_sign_decal) {
      setDayEmissive(matByName.mat_street_sign_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_street_sign_decal, aHex, 0.48);
    }
  });

  // 1. Concrete Sidewalk Plinth & Cast-Iron Anchored Base
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.022 * S, 2, L.smoothG2, 0.94));
  const plinthMesh = markNamedPart(makeMesh('traffic_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const baseFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.21 * S, 0],
    [0.21 * S, 0.045 * S],
    [0.175 * S, 0.075 * S],
    [0.155 * S, 0.16 * S],
    [0.125 * S, 0.21 * S],
    [L.rPoleBase + 0.016 * S, L.baseFlangeH],
    [0, L.baseFlangeH]
  ], 12));
  const baseFlange = markNamedPart(makeMesh('traffic_iron_base', baseFlangeGeo, matIron));
  baseFlange.position.set(0, L.plinthH - 0.012 * S, 0);
  animGroup.add(baseFlange);
  baseFlangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.032 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * 0.17 * S, L.plinthH + 0.044 * S, Math.sin(ang) * 0.17 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Main Tapered Mast Pole, Collar Rings & Finial
  const poleStartY = L.plinthH + L.baseFlangeH - 0.03 * S;
  const poleSpanH = L.poleTopY - poleStartY;
  const poleGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBase, 0],
    [L.rPoleBase * 0.96, poleSpanH * 0.18],
    [(L.rPoleBase + L.rPoleTop) * 0.5, poleSpanH * 0.55],
    [L.rPoleTop, poleSpanH],
    [0, poleSpanH]
  ], 14);
  const poleMesh = markNamedPart(makeMesh('traffic_main_pole', poleGeo, matPole));
  poleMesh.position.set(0, poleStartY, 0);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleBase + 0.022 * S, 0],
    [L.rPoleBase + 0.028 * S, 0.035 * S],
    [L.rPoleBase + 0.022 * S, 0.075 * S],
    [0, 0.075 * S]
  ], 14));
  for (const [idx, cy, sc] of [[1, L.plinthH + L.baseFlangeH + 0.42 * S, 1.0], [2, L.poleTopY - 0.58 * S, 0.84]]) {
    const collar = makeMesh(`pole_collar_${idx}`, collarGeo, matIron);
    collar.position.set(0, cy, 0);
    collar.scale.set(sc, 1, sc);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleTop + 0.018 * S, 0],
    [L.rPoleTop + 0.024 * S, 0.035 * S],
    [L.rPoleTop * 0.72, 0.075 * S],
    [L.rPoleTop * 0.88, 0.125 * S],
    [0.024 * S, 0.175 * S],
    [0, 0.19 * S]
  ], 14));
  const finial = markNamedPart(makeMesh('traffic_pole_finial', finialGeo, matBrass));
  finial.position.set(0, L.poleTopY - 0.015 * S, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  // 3. Municipal Utility Control Cabinet (Back-Left of Lower Pole for 360° & Back-3/4 Polish)
  const ctrlW = 0.24 * S;
  const ctrlH = 0.38 * S;
  const ctrlD = 0.16 * S;
  const ctrlGeo = makeRecessedPanel(ctrlW, ctrlH, ctrlD, 0.024 * S, 0.018 * S, 0.012 * S, { upAxis: '-z' });
  const ctrlBox = markNamedPart(makeMesh('traffic_control_cabinet', ctrlGeo, matIron));
  ctrlBox.position.set(-0.04 * S, L.ctrlBoxY, -(L.rPoleBase + ctrlD * 0.5 - 0.014 * S));
  animGroup.add(ctrlBox);
  ctrlGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.072 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const ctrlLatch = makeMesh('control_cabinet_latch', latchGeo, matBrass);
  ctrlLatch.position.set(-0.04 * S + ctrlW * 0.32, L.ctrlBoxY, -(L.rPoleBase + ctrlD + 0.004 * S));
  animGroup.add(ctrlLatch);
  latchGeo.dispose();

  mountSurfaceDecal('control_cabinet_stencil', ctrlBox, matCtrlDecal, [ctrlW * 0.72, ctrlH * 0.44], {
    face: '-z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.018 * S,
    parent: animGroup
  });

  // Shared Builder: 3-Aspect Hooded Traffic Signal Head
  const buildSignalHead = (prefix, hostPos) => {
    const headGroup = makeGroup(`${prefix}_group`);
    headGroup.position.set(hostPos[0], hostPos[1], hostPos[2]);
    animGroup.add(headGroup);

    const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.headW + 0.095 * S, L.headH + 0.095 * S, 0.026 * S, 0.016 * S, 2, L.smoothG2
    ));
    const backplate = makeMesh(`${prefix}_backplate`, backplateGeo, matIron);
    backplate.position.set(0, 0, -L.headD * 0.5 + 0.022 * S);
    headGroup.add(backplate);
    backplateGeo.dispose();

    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.034 * S, 2, L.smoothG2));
    const bodyMesh = markNamedPart(makeMesh(`${prefix}_housing`, bodyGeo, matHousing));
    headGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Rear access door + twin brass clasps for back_34 richness
    const rearDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.74, L.headH * 0.82, 0.028 * S, 0.010 * S, 1, 2.5));
    const rearDoor = makeMesh(`${prefix}_rear_door`, rearDoorGeo, matIron);
    rearDoor.position.set(0, 0, -L.headD * 0.5 - 0.008 * S);
    headGroup.add(rearDoor);
    rearDoorGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.042 * S, 0.022 * S, 0.005 * S, 1, 2.8));
    for (const [ci, cy] of [[1, L.headH * 0.22], [2, -L.headH * 0.22]]) {
      const clasp = makeMesh(`${prefix}_rear_clasp_${ci}`, claspGeo, matBrass);
      clasp.position.set(L.headW * 0.34, cy, -L.headD * 0.5 - 0.016 * S);
      headGroup.add(clasp);
    }
    claspGeo.dispose();

    // 3 Circular Lens Bays + Sculpted Sun-Hood Visors
    const bezelGeo = new THREE.TorusGeometry(L.rLens + 0.010 * S, 0.013 * S, 8, 18);
    const lensGeo = makeLatheProfile([
      [0, 0],
      [L.rLens, 0],
      [L.rLens * 0.94, 0.016 * S],
      [L.rLens * 0.62, 0.032 * S],
      [0, 0.038 * S]
    ], 16);

    const visorPts = [];
    const rVisorIn = L.rLens + 0.008 * S;
    const rVisorOut = L.rLens + 0.026 * S;
    for (let i = 0; i <= 10; i++) {
      const a = -0.18 + (i / 10) * (Math.PI + 0.36);
      visorPts.push([Math.cos(a) * rVisorOut, Math.sin(a) * rVisorOut]);
    }
    for (let i = 10; i >= 0; i--) {
      const a = -0.18 + (i / 10) * (Math.PI + 0.36);
      visorPts.push([Math.cos(a) * rVisorIn, Math.sin(a) * rVisorIn]);
    }
    const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(visorPts, 0.145 * S, 0.005 * S, {
      axis: 'z', bevelSegments: 1, creaseDeg: 40
    }));

    const lensDefs = [
      { key: 'red',   y:  0.23 * S, mat: matLensRed },
      { key: 'amber', y:  0.00 * S, mat: matLensAmber },
      { key: 'green', y: -0.23 * S, mat: matLensGreen }
    ];
    for (const ld of lensDefs) {
      const bezel = makeMesh(`${prefix}_bezel_${ld.key}`, bezelGeo, matIron);
      bezel.position.set(0, ld.y, L.headD * 0.5 + 0.004 * S);
      headGroup.add(bezel);

      const lens = makeMesh(`${prefix}_lens_${ld.key}`, lensGeo, ld.mat, false);
      lens.rotation.x = Math.PI / 2;
      lens.position.set(0, ld.y, L.headD * 0.5 - 0.006 * S);
      headGroup.add(lens);

      const visor = makeMesh(`${prefix}_visor_${ld.key}`, visorGeo, matIron);
      visor.position.set(0, ld.y + 0.004 * S, L.headD * 0.5 + 0.068 * S);
      visor.rotation.x = 0.10;
      headGroup.add(visor);
    }
    bezelGeo.dispose();
    lensGeo.dispose();
    visorGeo.dispose();

    return headGroup;
  };

  // 4. Primary Pole-Mounted Signal Head (Always Present)
  const poleHeadY = L.hasCantileverArm ? (L.poleTopY - 0.82 * S) : (L.poleTopY - 0.56 * S);
  const poleHeadZ = L.rPoleTop + L.headD * 0.5 + 0.068 * S;
  buildSignalHead('pole_signal', [0, poleHeadY, poleHeadZ]);

  makeStrutBetween('pole_signal_mount_top', [0, poleHeadY + L.headH * 0.34, 0], [0, poleHeadY + L.headH * 0.34, poleHeadZ - L.headD * 0.35], 0.022 * S, matIron, { embed: 0.025 * S, parent: animGroup });
  makeStrutBetween('pole_signal_mount_bot', [0, poleHeadY - L.headH * 0.34, 0], [0, poleHeadY - L.headH * 0.34, poleHeadZ - L.headD * 0.35], 0.022 * S, matIron, { embed: 0.025 * S, parent: animGroup });

  const conduitGeo = makeTaperedTube([
    [0.055 * S, poleHeadY - 0.24 * S, 0.01 * S],
    [0.10 * S, poleHeadY - 0.16 * S, poleHeadZ * 0.45],
    [0.06 * S, poleHeadY - 0.05 * S, poleHeadZ - L.headD * 0.44]
  ], [0.015 * S, 0.014 * S, 0.014 * S], 10, 8);
  animGroup.add(makeMesh('pole_signal_conduit', conduitGeo, matIron));
  conduitGeo.dispose();

  // 5. Cantilevered Mast Arm, Overhead Signal Head & Street-Name Blade (Structure Knob)
  if (L.hasCantileverArm) {
    const armCurvePts = [
      [0, L.armAttachY, 0],
      [L.armLen * 0.18, L.armAttachY + 0.14 * S, 0],
      [L.armLen * 0.48, L.armY, 0],
      [L.armLen, L.armY, 0]
    ];
    const armGeo = makeTaperedTube(armCurvePts, [0.054 * S, 0.048 * S, 0.042 * S, 0.034 * S], 16, 12, { capEnds: true });
    const armMesh = markNamedPart(makeMesh('cantilever_mast_arm', armGeo, matPole));
    animGroup.add(armMesh);
    armGeo.dispose();

    const armCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.044 * S, 0.03 * S], [0.025 * S, 0.065 * S], [0, 0.075 * S]
    ], 12));
    const armCap = makeMesh('cantilever_arm_cap', armCapGeo, matBrass);
    armCap.rotation.z = -Math.PI / 2;
    armCap.position.set(L.armLen - 0.008 * S, L.armY, 0);
    animGroup.add(armCap);
    armCapGeo.dispose();

    makeStrutBetween('cantilever_gusset_brace', [0, L.armAttachY - 0.36 * S, 0], [L.armLen * 0.36, L.armY - 0.02 * S, 0], 0.020 * S, matIron, { embed: 0.03 * S, parent: animGroup });

    const overheadX = L.armLen * 0.84;
    const overheadY = L.armY - L.headH * 0.5 - 0.11 * S;
    buildSignalHead('overhead_signal', [overheadX, overheadY, 0.02 * S]);

    makeStrutBetween('overhead_hanger_rod', [overheadX, L.armY, 0], [overheadX, overheadY + L.headH * 0.48, 0.02 * S], 0.026 * S, matIron, { embed: 0.03 * S, parent: animGroup });

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.014 * S, 1, 2.8));
    const armClamp = makeMesh('overhead_hanger_clamp', clampGeo, matBrass);
    armClamp.position.set(overheadX, L.armY, 0);
    animGroup.add(armClamp);
    clampGeo.dispose();

    // Illuminated Street-Name Blade Sign
    const signW = Math.min(0.68 * S, L.armLen * 0.42);
    const signH = 0.19 * S;
    const signD = 0.042 * S;
    const signX = L.armLen * 0.40;
    const signY = L.armY - 0.145 * S;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.012 * S, 1, 2.6));
    const signFrame = markNamedPart(makeMesh('street_name_blade', signGeo, matIron));
    signFrame.position.set(signX, signY, 0);
    animGroup.add(signFrame);
    signGeo.dispose();

    makeStrutBetween('street_sign_hang_l', [signX - signW * 0.34, L.armY, 0], [signX - signW * 0.34, signY + signH * 0.42, 0], 0.014 * S, matBrass, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('street_sign_hang_r', [signX + signW * 0.34, L.armY, 0], [signX + signW * 0.34, signY + signH * 0.42, 0], 0.014 * S, matBrass, { embed: 0.02 * S, parent: animGroup });

    mountSurfaceDecal('street_sign_front', signFrame, matStreetSignDecal, [signW * 0.90, signH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('street_sign_back', signFrame, matStreetSignDecal, [signW * 0.90, signH * 0.78], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Pedestrian Crosswalk Signal & Push-Button Station (Structure Knob)
  if (L.hasPedestrianSignal) {
    const pedW = 0.25 * S;
    const pedH = 0.26 * S;
    const pedD = 0.16 * S;
    const pedX = -(L.rPoleBase + pedW * 0.5 + 0.045 * S);
    const pedGeo = makeRecessedPanel(pedW, pedH, pedD, 0.024 * S, 0.022 * S, 0.012 * S, { upAxis: '+z' });
    const pedBox = markNamedPart(makeMesh('pedestrian_signal_box', pedGeo, matHousing));
    pedBox.position.set(pedX, L.pedY, 0.02 * S);
    animGroup.add(pedBox);
    pedGeo.dispose();

    makeStrutBetween('pedestrian_mount_arm', [0, L.pedY, 0], [pedX + pedW * 0.44, L.pedY, 0.02 * S], 0.020 * S, matIron, { embed: 0.025 * S, parent: animGroup });

    const pedHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(pedW + 0.018 * S, 0.024 * S, 0.105 * S, 0.006 * S, 1, 2.8));
    const pedHood = makeMesh('pedestrian_signal_hood', pedHoodGeo, matIron);
    pedHood.position.set(pedX, L.pedY + pedH * 0.5 - 0.004 * S, 0.02 * S + pedD * 0.5 + 0.040 * S);
    pedHood.rotation.x = 0.08;
    animGroup.add(pedHood);
    pedHoodGeo.dispose();

    mountSurfaceDecal('pedestrian_signal_screen', pedBox, matPedDecal, [pedW * 0.76, pedH * 0.76], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      insideRecess: true,
      recessDepth: 0.022 * S,
      parent: animGroup
    });

    const pedGlassGeo = makeRoundedBox(pedW * 0.78, pedH * 0.78, 0.008 * S, 0.004 * S, 1, 2.5);
    const pedGlass = makeMesh('pedestrian_signal_glass', pedGlassGeo, matGlass, false);
    pedGlass.position.set(pedX, L.pedY, 0.02 * S + pedD * 0.5 - 0.006 * S);
    animGroup.add(pedGlass);
    pedGlassGeo.dispose();

    // Lower Crosswalk Push-Button Unit
    const btnHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.18 * S, 0.085 * S, 0.014 * S, 1, 2.6));
    const btnBox = markNamedPart(makeMesh('crosswalk_button_unit', btnHousingGeo, matHousing));
    btnBox.position.set(0, 1.12 * S, L.rPoleBase + 0.036 * S);
    animGroup.add(btnBox);
    btnHousingGeo.dispose();

    const btnCapGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.028 * S, 0.016 * S], [0.022 * S, 0.024 * S], [0, 0.026 * S]
    ], 12);
    const btnCap = makeMesh('crosswalk_push_button', btnCapGeo, matBrass);
    btnCap.rotation.x = Math.PI / 2;
    btnCap.position.set(0, 1.09 * S, L.rPoleBase + 0.074 * S);
    animGroup.add(btnCap);
    btnCapGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.poleTopY + 0.175 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.poleH * 0.56, L.rPoleBase + 0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthW * 0.5 + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addCollider({
    name: 'col_traffic_pole',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.poleTopY * 0.5, 0.04 * S],
    halfExtents: [L.plinthW * 0.52, L.poleTopY * 0.5 + 0.08 * S, L.plinthW * 0.52],
    layer: 'prop'
  });

  if (L.hasCantileverArm) {
    addCollider({
      name: 'col_cantilever_arm',
      type: 'box',
      parentNode: animGroup,
      center: [L.armLen * 0.52, L.armY - 0.36 * S, 0.02 * S],
      halfExtents: [L.armLen * 0.52 + 0.10 * S, 0.50 * S, 0.24 * S],
      layer: 'prop'
    });
  }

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