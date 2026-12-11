// Asset: brass_clock_pendulum | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted brass horological pendulum assembly with gridiron rod, lenticular bob & escapement

export const meta = {
  id: 'brass_clock_pendulum',
  name: 'Brass Clock Pendulum',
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
  affordances: ['placeable_floor', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['clock', 'pendulum', 'brass', 'horology', 'retro_tech', 'steampunk', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown pediment of the clock frame for finials, chimes, or status badges',
    interior_socket: 'Lower plinth deck below the pendulum arc for keys, weights, or small relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'burnished_brass',
      options: ['burnished_brass', 'antique_copper', 'obsidian_gilt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pendulumLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.02,
      step: 0.04
    },
    hasEscapementGears: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      label: 'Burnished Brass Regulator',
      values: {
        colorway: 'burnished_brass',
        accentColor: '',
        pendulumLength: 0.78,
        hasEscapementGears: true,
        swingAngle: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Copper Mantel',
      values: {
        colorway: 'antique_copper',
        accentColor: '',
        pendulumLength: 0.58,
        hasEscapementGears: false,
        swingAngle: 0.0,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Observatory Pendulum',
      values: {
        colorway: 'burnished_brass',
        accentColor: '',
        pendulumLength: 1.02,
        hasEscapementGears: true,
        swingAngle: 0.5,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Illuminated Obsidian Chronometer',
      values: {
        colorway: 'obsidian_gilt',
        accentColor: '#FF9E2C',
        pendulumLength: 0.82,
        hasEscapementGears: true,
        swingAngle: -0.6,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Tall Minimalist Regulator',
      values: {
        colorway: 'obsidian_gilt',
        accentColor: '#00E5FF',
        pendulumLength: 0.94,
        hasEscapementGears: false,
        swingAngle: 0.4,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'brass_pocket_watch',
    'clockwork_escapement_gear',
    'antique_winding_key',
    'mantel_chime_bell'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCogPoints,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['burnished_brass', 'antique_copper', 'obsidian_gilt'], 'burnished_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pendulumLength = clamp(options.pendulumLength, 0.58, 1.02, 0.78);
  const hasEscapementGears = options.hasEscapementGears !== undefined ? Boolean(options.hasEscapementGears) : true;
  const swingAngle = clamp(options.swingAngle, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pendulumLength, hasEscapementGears, swingAngle, nightMode, scale: scaleVal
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
    burnished_brass: { wood: '#6E4726', brass: '#D4A24C', bronze: '#5A432C', steel: '#B8C4D0', enamel: '#FFF6E5', gem: '#C93B4B' },
    antique_copper:  { wood: '#5A3A22', brass: '#C87D4B', bronze: '#4A3228', steel: '#A8B2BC', enamel: '#F5E8D0', gem: '#FF9E2C' },
    obsidian_gilt:   { wood: '#2E333B', brass: '#E2B455', bronze: '#3A414A', steel: '#C4CED8', enamel: '#EAEFF5', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.burnished_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const footH = 0.036 * S;
  const rFoot = 0.036 * S;
  const plinthBotH = 0.068 * S;
  const plinthTopH = 0.034 * S;
  const plinthTopY = footH + plinthBotH + plinthTopH;
  const rodLen = pendulumLength * 0.64 * S;
  const rBob = 0.088 * S;
  const bobHalfD = 0.028 * S;
  const nutH = 0.044 * S;
  const clearanceBot = 0.062 * S;
  const pendulumPivotY = plinthTopY + clearanceBot + nutH + rBob + rodLen;
  const maxSwingRad = 0.436;
  const maxBobSweepX = rodLen * Math.sin(maxSwingRad) + rBob;
  const rPillar = 0.024 * S;
  const pillarX = maxBobSweepX + rPillar + 0.040 * S;
  const plinthW = (pillarX + rPillar + 0.068 * S) * 2;
  const plinthD = 0.30 * S;
  const yokeH = 0.056 * S;
  const yokeY = pendulumPivotY + 0.045 * S;
  const dialR = 0.135 * S;
  const dialY = yokeY + yokeH * 0.5 + dialR * 0.88;
  const crownTopY = dialY + dialR + 0.055 * S;
  const backZ = -0.095 * S;
  const backD = 0.034 * S;
  const rGearMain = 0.072 * S;
  const rGearPinion = 0.042 * S;
  const rBell = 0.052 * S;

  const L = strictLayout({
    S, footH, rFoot, plinthBotH, plinthTopH, plinthTopY,
    rodLen, rBob, bobHalfD, nutH, clearanceBot, pendulumPivotY,
    maxSwingRad, maxBobSweepX, rPillar, pillarX, plinthW, plinthD,
    yokeH, yokeY, dialR, dialY, crownTopY, backZ, backD,
    rGearMain, rGearPinion, rBell, hasEscapementGears
  });

  const matWood = makeMat('mat_clock_wood', 'wood_natural', {
    color: pal.wood,
    roughness: Math.max(0.70, roleProfile.roughnessLadder.fabricOrWood || 0.74),
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_clock_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matBronze = makeMat('mat_clock_bronze', 'secondary_trim', {
    color: pal.bronze,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_clock_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matEnamel = makeMat('mat_clock_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.38,
    metalness: 0.04,
    emissive: '#FFF2CC',
    emissiveIntensity: nightMode ? 0.42 : 0.0,
    dayEmissive: '#FFF2CC',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFF2CC',
    nightEmissiveIntensity: 0.42
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#D8F0FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matJewel = makeMat('mat_clock_jewel', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#3A2A18';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.85, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      const r0 = r * (isHour ? 0.85 : 0.89);
      const r1 = r * 0.94;
      ctx2d.strokeStyle = '#2A1E12';
      ctx2d.lineWidth = isHour ? 4.5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = '#24180E';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const tx = cx + Math.cos(a) * r * 0.69;
      const ty = cy + Math.sin(a) * r * 0.69;
      ctx2d.fillText(numerals[i], tx, ty, 52);
    }

    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#6E4726';
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.fillText('CHRONO', cx, cy + r * 0.22, 110);
  }, {
    size: 512,
    clipCircle: true,
    roughness: 0.36,
    metalness: 0.06,
    dayEmissive: '#FFF2CC',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE6A8',
    nightEmissiveIntensity: 0.55
  });

  const matPlaqueDecal = makeCanvasDecal('mat_clock_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A341C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B455';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F7D788';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('REGULATOR NO. 18', w * 0.5, h * 0.5, w - 40);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.42 });

  const matScaleDecal = makeCanvasDecal('mat_clock_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2B1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    for (let i = 0; i <= 12; i++) {
      const x = 18 + (i / 12) * (w - 36);
      const isCenter = i === 6;
      ctx2d.strokeStyle = isCenter ? '#FF9E2C' : '#F2D28B';
      ctx2d.lineWidth = isCenter ? 5 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(x, 12);
      ctx2d.lineTo(x, isCenter ? h - 12 : h * 0.58);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('20   10   0   10   20', w * 0.5, h * 0.80, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.burnished_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_clock_wood) matByName.mat_clock_wood.color.set(p.wood);
    if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.brass);
    if (matByName.mat_clock_bronze) matByName.mat_clock_bronze.color.set(p.bronze);
    if (matByName.mat_clock_steel) matByName.mat_clock_steel.color.set(p.steel);
    if (matByName.mat_clock_enamel) {
      matByName.mat_clock_enamel.color.set(p.enamel);
      setDayEmissive(matByName.mat_clock_enamel, '#FFF2CC', 0.0);
      setNightEmissive(matByName.mat_clock_enamel, '#FFF2CC', 0.42);
    }
    if (matByName.mat_clock_dial_decal) {
      setDayEmissive(matByName.mat_clock_dial_decal, '#FFF2CC', 0.0);
      setNightEmissive(matByName.mat_clock_dial_decal, '#FFE6A8', 0.55);
    }
    if (matByName.mat_clock_jewel) {
      matByName.mat_clock_jewel.color.set(gHex);
      setDayEmissive(matByName.mat_clock_jewel, gHex, 0.16);
      setNightEmissive(matByName.mat_clock_jewel, gHex, 1.40);
    }
  });

  // 1. Stepped Plinth & Turned Brass Bun Feet
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.62, 0],
    [L.rFoot, L.footH * 0.36],
    [L.rFoot * 0.92, L.footH * 0.72],
    [L.rFoot * 0.68, L.footH],
    [0, L.footH]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`clock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.056 * S), 0, sz * (L.plinthD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthBotH, L.plinthD, 0.014 * S, 2, 2.4, 0.96));
  const plinthBot = markNamedPart(makeMesh('clock_plinth_base', plinthBotGeo, matWood));
  plinthBot.position.set(0, L.footH + L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.044 * S, L.plinthTopH, L.plinthD - 0.036 * S, 0.010 * S, 2, 2.4));
  const plinthTop = markNamedPart(makeMesh('clock_plinth_deck', plinthTopGeo, matBronze));
  plinthTop.position.set(0, L.footH + L.plinthBotH + L.plinthTopH * 0.5, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  mountSurfaceDecal('clock_front_plaque', plinthBot, matPlaqueDecal, [0.22 * S, 0.046 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Beat-degree scale plaque on the plinth deck directly beneath the pendulum pointer
  const beatBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.032 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  const beatBlock = markNamedPart(makeMesh('clock_beat_scale', beatBlockGeo, matBrass));
  beatBlock.position.set(0, L.plinthTopY + 0.012 * S, -0.026 * S);
  animGroup.add(beatBlock);
  beatBlockGeo.dispose();

  mountSurfaceDecal('clock_beat_scale_decal', beatBlock, matScaleDecal, [0.21 * S, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  // 2. Sculpted Arched Wooden Backplate & Rear Inspection Hardware (back_34 polish)
  const backHalfW = L.pillarX - L.rPillar * 0.35;
  const backBotY = L.plinthTopY - 0.010 * S;
  const backShoulderY = L.yokeY + L.yokeH * 0.25;
  const archPts = [[-backHalfW, backBotY], [backHalfW, backBotY]];
  const archSegs = 12;
  for (let i = 0; i <= archSegs; i++) {
    const a = (i / archSegs) * Math.PI;
    const ax = Math.cos(a) * backHalfW;
    const ay = backShoulderY + Math.sin(a) * (L.dialR * 1.15);
    archPts.push([ax, ay]);
  }
  const backGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.backD, 0.008 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const backMesh = markNamedPart(makeMesh('clock_backplate', backGeo, matWood));
  backMesh.position.set(0, 0, L.backZ);
  animGroup.add(backMesh);
  backGeo.dispose();

  const rearPlateW = backHalfW * 1.18;
  const rearPlateH = (L.yokeY - L.plinthTopY) * 0.56;
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPlateW, rearPlateH, 0.014 * S, 0.005 * S, 1, 2.5));
  const rearPlate = markNamedPart(makeMesh('clock_rear_hatch', rearPlateGeo, matBronze));
  rearPlate.position.set(0, L.plinthTopY + (L.yokeY - L.plinthTopY) * 0.48, L.backZ - L.backD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`clock_rear_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(
        sx * (rearPlateW * 0.5 - 0.018 * S),
        L.plinthTopY + (L.yokeY - L.plinthTopY) * 0.48 + sy * (rearPlateH * 0.5 - 0.018 * S),
        L.backZ - L.backD * 0.5 - 0.011 * S
      );
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // 3. Twin Turned Brass Columns & Top Entablature Yoke
  const colLen = L.yokeY - L.plinthTopY;
  const colGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rPillar * 1.48, -0.012 * S],
    [L.rPillar * 1.48, 0.022 * S],
    [L.rPillar * 1.18, 0.044 * S],
    [L.rPillar * 0.92, 0.068 * S],
    [L.rPillar * 0.88, colLen * 0.46],
    [L.rPillar * 1.24, colLen * 0.50],
    [L.rPillar * 0.88, colLen * 0.54],
    [L.rPillar * 0.82, colLen - 0.056 * S],
    [L.rPillar * 1.25, colLen - 0.026 * S],
    [L.rPillar * 1.46, colLen + 0.012 * S],
    [0, colLen + 0.012 * S]
  ], 16);
  for (const sx of [-1, 1]) {
    const col = markNamedPart(makeMesh(`clock_pillar_${sx > 0 ? 'l' : 'r'}`, colGeo, matBrass));
    col.position.set(sx * L.pillarX, L.plinthTopY, 0.012 * S);
    animGroup.add(col);
  }
  colGeo.dispose();

  const yokeW = L.plinthW - 0.032 * S;
  const yokeD = 0.24 * S;
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(yokeW, L.yokeH, yokeD, 0.012 * S, 2, 2.4));
  const yokeMesh = markNamedPart(makeMesh('clock_top_yoke', yokeGeo, matBrass));
  yokeMesh.position.set(0, L.yokeY, -0.012 * S);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const yokeTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(yokeW + 0.026 * S, 0.020 * S, yokeD + 0.024 * S, 0.006 * S, 1, 2.5));
  const yokeTrim = makeMesh('clock_yoke_cornice', yokeTrimGeo, matBronze);
  yokeTrim.position.set(0, L.yokeY + L.yokeH * 0.5 + 0.006 * S, -0.012 * S);
  animGroup.add(yokeTrim);
  yokeTrimGeo.dispose();

  // 4. Upper Clock Dial Housing, Enamel Face, Hands, Glass Dome & Crown Finial
  const bezelDepth = 0.084 * S;
  const bezelGeo = makeLatheProfile([
    [0, -bezelDepth * 0.5],
    [L.dialR * 0.92, -bezelDepth * 0.5],
    [L.dialR * 1.06, -bezelDepth * 0.15],
    [L.dialR * 1.08, bezelDepth * 0.36],
    [L.dialR * 0.96, bezelDepth * 0.5],
    [L.dialR * 0.86, bezelDepth * 0.42],
    [L.dialR * 0.86, bezelDepth * 0.12],
    [0, bezelDepth * 0.12]
  ], 24);
  const dialHousing = markNamedPart(makeMesh('clock_dial_housing', bezelGeo, matBrass));
  dialHousing.rotation.x = Math.PI * 0.5;
  dialHousing.position.set(0, L.dialY, -0.015 * S);
  animGroup.add(dialHousing);
  bezelGeo.dispose();

  const dialFaceR = L.dialR * 0.85;
  const circlePts = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    circlePts.push([Math.cos(a) * dialFaceR, Math.sin(a) * dialFaceR]);
  }
  const dialFaceGeo = makeBeveledExtrude(circlePts, 0.012 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
  const dialFace = markNamedPart(makeMesh('clock_dial_face', dialFaceGeo, matEnamel));
  dialFace.position.set(0, L.dialY, -0.015 * S + bezelDepth * 0.18);
  animGroup.add(dialFace);
  dialFaceGeo.dispose();

  const dialDecalSize = dialFaceR * 1.82;
  mountSurfaceDecal('clock_dial_numerals', dialFace, matDialDecal, [dialDecalSize, dialDecalSize], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const handsZ = -0.015 * S + bezelDepth * 0.28;
  const hourHandGeo = makeBeveledExtrude(
    [[-0.007 * S, -0.012 * S], [0.007 * S, -0.012 * S], [0.004 * S, dialFaceR * 0.56], [0, dialFaceR * 0.64], [-0.004 * S, dialFaceR * 0.56]],
    0.004 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }
  );
  const hourHand = makeMesh('clock_hand_hour', hourHandGeo, matBronze);
  hourHand.position.set(0, L.dialY, handsZ);
  hourHand.rotation.z = 0.85;
  animGroup.add(hourHand);
  hourHandGeo.dispose();

  const minHandGeo = makeBeveledExtrude(
    [[-0.005 * S, -0.015 * S], [0.005 * S, -0.015 * S], [0.003 * S, dialFaceR * 0.78], [0, dialFaceR * 0.86], [-0.003 * S, dialFaceR * 0.78]],
    0.004 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }
  );
  const minHand = makeMesh('clock_hand_minute', minHandGeo, matSteel);
  minHand.position.set(0, L.dialY, handsZ + 0.006 * S);
  minHand.rotation.z = -0.52;
  animGroup.add(minHand);
  minHandGeo.dispose();

  const centerPin = makeMesh('clock_hand_cap', new THREE.SphereGeometry(0.011 * S, 10, 8), matBrass);
  centerPin.position.set(0, L.dialY, handsZ + 0.010 * S);
  animGroup.add(centerPin);

  const glassGeo = makeLatheProfile([
    [dialFaceR * 0.99, 0],
    [dialFaceR * 0.92, 0.014 * S],
    [dialFaceR * 0.62, 0.028 * S],
    [0, 0.034 * S]
  ], 20);
  const dialGlass = markNamedPart(makeMesh('clock_dial_glass', glassGeo, matGlass, false));
  dialGlass.rotation.x = Math.PI * 0.5;
  dialGlass.position.set(0, L.dialY, -0.015 * S + bezelDepth * 0.40);
  animGroup.add(dialGlass);
  glassGeo.dispose();

  // Top Crown Finial
  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.028 * S, 0.022 * S],
    [0.040 * S, 0.048 * S],
    [0.016 * S, 0.072 * S],
    [0.024 * S, 0.094 * S],
    [0.006 * S, 0.118 * S],
    [0, 0.124 * S]
  ], 14);
  const crownFinial = markNamedPart(makeMesh('clock_crown_finial', finialGeo, matBrass));
  crownFinial.position.set(0, L.dialY + L.dialR * 1.02, -0.015 * S);
  animGroup.add(crownFinial);
  finialGeo.dispose();

  // 5. Articulated Pendulum Assembly (Zeroed Rest Pose + Offset Sink)
  const suspensionMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.040 * S, 0.052 * S, 0.008 * S, 1, 2.5));
  const suspensionMount = markNamedPart(makeMesh('pendulum_suspension_bracket', suspensionMountGeo, matBronze));
  suspensionMount.position.set(0, L.pendulumPivotY + 0.012 * S, 0);
  animGroup.add(suspensionMount);
  suspensionMountGeo.dispose();

  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.pendulumPivotY, 0], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-25, 25] },
    idleMotion: { swayAmpDeg: 20, swayHz: 0.5 }
  }));
  const pendulumOffset = makeOffsetGroup(pendulumPivot, 'pendulum_swing_offset', {
    rot: [0, 0, swingAngle * L.maxSwingRad]
  });

  // Suspension collar & pivot pin at [0, 0, 0]
  const pivotPin = makeMesh('pendulum_pivot_pin', new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.062 * S, 8), matSteel);
  pivotPin.rotation.x = Math.PI * 0.5;
  pendulumOffset.add(pivotPin);

  const stirrupGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.034 * S, 0.026 * S, 0.006 * S, 1, 2.4));
  const stirrup = makeMesh('pendulum_stirrup', stirrupGeo, matBrass);
  stirrup.position.set(0, -0.016 * S, 0);
  pendulumOffset.add(stirrup);
  stirrupGeo.dispose();

  // Gridiron thermal-compensation pendulum rod (central steel bar + twin outer brass rods + crossbars)
  const rodCenter = markNamedPart(makeStrutBetween(
    'pendulum_rod_center', [0, -0.012 * S, 0], [0, -L.rodLen, 0],
    0.0085 * S, matSteel, { embed: 0.010 * S, radialSeg: 10, parent: pendulumOffset }
  ));
  void rodCenter;

  const gridSpanX = 0.024 * S;
  const gridTopY = -0.045 * S;
  const gridBotY = -L.rodLen + L.rBob * 0.72;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `pendulum_rod_brass_${sx > 0 ? 'l' : 'r'}`,
      [sx * gridSpanX, gridTopY, 0],
      [sx * gridSpanX, gridBotY, 0],
      0.0065 * S, matBrass, { embed: 0.008 * S, radialSeg: 8, parent: pendulumOffset }
    );
  }

  const tieBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(gridSpanX * 2 + 0.024 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.4));
  for (const [ti, ty] of [[1, gridTopY], [2, (gridTopY + gridBotY) * 0.52], [3, gridBotY]]) {
    const tie = makeMesh(`pendulum_grid_tie_${ti}`, tieBarGeo, matBronze);
    tie.position.set(0, ty, 0);
    pendulumOffset.add(tie);
  }
  tieBarGeo.dispose();

  // Classic Lenticular Turned Brass Pendulum Bob
  const bobGeo = makeLatheProfile([
    [0, -L.bobHalfD],
    [L.rBob * 0.36, -L.bobHalfD * 0.92],
    [L.rBob * 0.72, -L.bobHalfD * 0.64],
    [L.rBob * 0.96, -L.bobHalfD * 0.18],
    [L.rBob, 0],
    [L.rBob * 0.96, L.bobHalfD * 0.18],
    [L.rBob * 0.72, L.bobHalfD * 0.64],
    [L.rBob * 0.36, L.bobHalfD * 0.92],
    [0, L.bobHalfD]
  ], 24);
  const bobMesh = markNamedPart(makeMesh('pendulum_bob', bobGeo, matBrass));
  bobMesh.rotation.x = Math.PI * 0.5;
  bobMesh.position.set(0, -L.rodLen, 0);
  pendulumOffset.add(bobMesh);
  bobGeo.dispose();

  const bobRing = makeMesh('pendulum_bob_rim', new THREE.TorusGeometry(L.rBob * 0.96, 0.0075 * S, 8, 24), matBronze);
  bobRing.position.set(0, -L.rodLen, 0);
  pendulumOffset.add(bobRing);

  const bobMedallion = makeMesh(
    'pendulum_bob_jewel',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0))),
    matJewel,
    false
  );
  bobMedallion.scale.set(1.0, 1.0, 0.55);
  bobMedallion.position.set(0, -L.rodLen, L.bobHalfD + 0.004 * S);
  pendulumOffset.add(bobMedallion);

  const bobBackCap = makeMesh('pendulum_bob_back_cap', new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.012 * S, 10), matBronze);
  bobBackCap.rotation.x = Math.PI * 0.5;
  bobBackCap.position.set(0, -L.rodLen, -L.bobHalfD - 0.002 * S);
  pendulumOffset.add(bobBackCap);

  // Threaded Rating Nut & Beat Pointer below the Bob
  const ratingNutGeo = makeLatheProfile([
    [0, -L.nutH],
    [0.006 * S, -L.nutH * 0.72],
    [0.022 * S, -L.nutH * 0.50],
    [0.022 * S, -L.nutH * 0.25],
    [0.012 * S, 0],
    [0, 0]
  ], 14);
  const ratingNut = markNamedPart(makeMesh('pendulum_rating_nut', ratingNutGeo, matBrass));
  ratingNut.position.set(0, -L.rodLen - L.rBob + 0.008 * S, 0);
  pendulumOffset.add(ratingNut);
  ratingNutGeo.dispose();

  // 6. Articulated Side Escapement Release Lever (hinge_mechanism baseline lock)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.pillarX + L.rPillar * 1.15, L.yokeY, 0.012 * S], {
    role: 'escapement_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [0.18, 0, 0] });

  const leverArm = makeStrutBetween(
    'clock_release_lever_arm', [0, 0, 0], [0.056 * S, 0.032 * S, 0],
    0.0065 * S, matSteel, { embed: 0.008 * S, radialSeg: 8, parent: leverOffset }
  );
  void leverArm;
  const leverKnob = markNamedPart(makeMesh('clock_release_lever_knob', new THREE.SphereGeometry(0.016 * S, 10, 8), matBrass));
  leverKnob.position.set(0.058 * S, 0.034 * S, 0);
  leverOffset.add(leverKnob);

  // 7. Structure Knob: Exposed Escapement Gears, Anchor Pallet & Twin Chime Bells
  if (L.hasEscapementGears) {
    const gearZ = L.backZ + L.backD * 0.5 + 0.026 * S;
    const gearMainY = L.yokeY - 0.115 * S;

    const gearMainPivot = markNamedPart(mountPivotAtLocal('gear_main_pivot', animGroup, [0, gearMainY, gearZ], {
      role: 'escapement_gear',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 4, spinAxis: 'z' }
    }));

    const cogMainGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(18, L.rGearMain, L.rGearMain * 0.78, 0.45),
      0.014 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const cogMain = markNamedPart(makeMesh('clock_escape_wheel', cogMainGeo, matBrass));
    gearMainPivot.add(cogMain);
    cogMainGeo.dispose();

    const gearJewel = makeMesh(
      'clock_escape_jewel',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0))),
      matJewel,
      false
    );
    gearJewel.position.set(0, 0, 0.010 * S);
    gearMainPivot.add(gearJewel);

    makeStrutBetween(
      'clock_escape_arbor', [0, gearMainY, L.backZ], [0, gearMainY, gearZ + 0.006 * S],
      0.007 * S, matSteel, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );

    // Meshing Secondary Pinion Gear at exact pitch-radius sum
    const pinionDist = (L.rGearMain * 0.89) + (L.rGearPinion * 0.89);
    const pinionX = pinionDist * 0.82;
    const pinionY = gearMainY - pinionDist * 0.57;
    const cogPinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(10, L.rGearPinion, L.rGearPinion * 0.72, 0.46),
      0.014 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const cogPinion = markNamedPart(makeMesh('clock_pinion_gear', cogPinionGeo, matBronze));
    cogPinion.position.set(pinionX, pinionY, gearZ);
    cogPinion.rotation.z = 0.24;
    animGroup.add(cogPinion);
    cogPinionGeo.dispose();

    makeStrutBetween(
      'clock_pinion_arbor', [pinionX, pinionY, L.backZ], [pinionX, pinionY, gearZ + 0.006 * S],
      0.006 * S, matSteel, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );

    // Anchor Escapement Pallet Fork above the Escape Wheel
    const palletGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.068 * S, -0.022 * S],
      [-0.048 * S, -0.026 * S],
      [-0.018 * S, 0.006 * S],
      [0.018 * S, 0.006 * S],
      [0.048 * S, -0.026 * S],
      [0.068 * S, -0.022 * S],
      [0.024 * S, 0.022 * S],
      [-0.024 * S, 0.022 * S]
    ], 0.012 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
    const pallet = markNamedPart(makeMesh('clock_anchor_pallet', palletGeo, matSteel));
    pallet.position.set(0, gearMainY + L.rGearMain * 0.96, gearZ);
    animGroup.add(pallet);
    palletGeo.dispose();

    // Twin Brass Chime Bells flanking the upper dial on the yoke cornice
    const bellGeo = makeLatheProfile([
      [0, 0],
      [L.rBell * 0.25, 0],
      [L.rBell * 0.25, 0.016 * S],
      [L.rBell, 0.022 * S],
      [L.rBell * 0.94, 0.048 * S],
      [L.rBell * 0.68, 0.068 * S],
      [0, 0.076 * S]
    ], 16);
    for (const sx of [-1, 1]) {
      const bell = markNamedPart(makeMesh(`clock_chime_bell_${sx > 0 ? 'l' : 'r'}`, bellGeo, matBrass));
      bell.position.set(sx * (L.dialR + L.rBell * 0.95), L.yokeY + L.yokeH * 0.5 + 0.012 * S, -0.012 * S);
      animGroup.add(bell);
    }
    bellGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.crownTopY + 0.065 * S, -0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthTopY, 0.045 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_clock_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bobMesh, {
    name: 'col_pendulum_bob',
    type: 'sphere',
    parentNode: pendulumOffset,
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