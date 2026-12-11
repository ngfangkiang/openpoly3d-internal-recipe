// Asset: iron_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: hinge_mechanism (double wrought-iron gate)
// Features: Stone ashlar pillars, forged scrollwork & spearhead pickets, optional overhead arch & lanterns

export const meta = {
  id: 'iron_gate',
  name: 'Wrought Iron Gate',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'boundary_barrier', 'customizable_colorway'],
  sceneTags: ['gate', 'iron', 'fence', 'boundary', 'modular', 'estate', 'gothic', 'architecture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular boundary mating face at x = -1.0m',
    snap_right: 'Right 2m modular boundary mating face at x = +1.0m',
    wall_mount: 'Front face of the left stone pillar for plaques, bells, or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'estate_obsidian',
      options: ['estate_obsidian', 'verdigris_bronze', 'gilded_manor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.3,
      min: 1.9,
      max: 2.7,
      step: 0.2
    },
    picketCount: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasOverheadArch: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Estate Obsidian Arch Gate',
      values: { colorway: 'estate_obsidian', accentColor: '', gateHeight: 2.3, picketCount: 4, hasOverheadArch: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Garden Iron Gate',
      values: { colorway: 'estate_obsidian', accentColor: '', gateHeight: 1.9, picketCount: 3, hasOverheadArch: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Gilded Manor Gate',
      values: { colorway: 'gilded_manor', accentColor: '', gateHeight: 2.7, picketCount: 5, hasOverheadArch: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Gate',
      values: { colorway: 'estate_obsidian', accentColor: '#FF9E2C', gateHeight: 2.5, picketCount: 4, hasOverheadArch: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Verdigris Courtyard Gate',
      values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', gateHeight: 2.1, picketCount: 5, hasOverheadArch: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'wrought_iron_fence_segment',
    'stone_estate_pillar',
    'iron_fence_corner_post',
    'post_mounted_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['estate_obsidian', 'verdigris_bronze', 'gilded_manor'], 'estate_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateHeight = clamp(options.gateHeight, 1.9, 2.7, 2.3);
  const picketCount = clampInt(options.picketCount, 3, 5, 4);
  const hasOverheadArch = options.hasOverheadArch !== undefined ? Boolean(options.hasOverheadArch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gateHeight, picketCount, hasOverheadArch, openAmount, nightMode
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
    estate_obsidian:  { stone: '#7A828E', stoneTrim: '#5B626E', iron: '#343B44', brass: '#D4A24C', glass: '#B9E2F5', glow: '#FF9E2C' },
    verdigris_bronze: { stone: '#8B877A', stoneTrim: '#66635A', iron: '#3B5650', brass: '#C79B58', glass: '#A8E6DC', glow: '#00E5FF' },
    gilded_manor:     { stone: '#C4B69F', stoneTrim: '#9C8D76', iron: '#2D323A', brass: '#E6B84C', glass: '#F5E4B8', glow: '#FFB84D' }
  };
  const pal = PALETTES[colorway] || PALETTES.estate_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    totalW: 2.0,
    plinthW: 0.34,
    plinthD: 0.42,
    plinthH: 0.36,
    plinthCenterX: 0.83,
    shaftW: 0.28,
    shaftD: 0.34,
    pillarCenterX: 0.82,
    capW: 0.34,
    capD: 0.40,
    capH: 0.14,
    sillW: 1.32,
    sillH: 0.055,
    sillD: 0.32,
    gateH: gateHeight,
    pillarH: gateHeight + 0.14,
    archRise: 0.56,
    hingeX: 0.655,
    hingeZ: 0.05,
    leafW: 0.642,
    leafBotY: 0.085,
    kickH: 0.32,
    leafThick: 0.044,
    rPicket: 0.014,
    rRail: 0.020,
    rRing: 0.052,
    picketCount,
    hasOverheadArch
  });

  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    aoYRange: [0, L.pillarH]
  });
  const matStoneTrim = makeMat('mat_gate_stone_trim', 'stone_mineral', {
    color: pal.stoneTrim,
    roughness: 0.84,
    metalness: 0.04,
    aoYRange: [0, L.pillarH]
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });
  const matGlow = makeMat('mat_gate_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_gate_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#232830';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.70, h * 0.50);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.lineTo(w * 0.30, h * 0.50);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#232830';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('G', w * 0.5, h * 0.52, w * 0.42);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.45 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.estate_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_stone_trim) matByName.mat_gate_stone_trim.color.set(p.stoneTrim);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_glass) matByName.mat_gate_glass.color.set(p.glass);
    if (matByName.mat_gate_lantern_glow) {
      matByName.mat_gate_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gate_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_gate_lantern_glow, gHex, 1.65);
    }
  });

  const sillGeo = makeRoundedBox(L.sillW, L.sillH, L.sillD, 0.010, { segments: 1, smoothness: roleProfile.smoothness, flatAxes: ['x'] });
  const sillMesh = markNamedPart(makeMesh('gate_threshold_sill', sillGeo, matStoneTrim));
  sillMesh.position.set(0, L.sillH * 0.5, 0);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const strikeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.018, 0.09, 0.004, 1, 2.8));
  const strikePlate = makeMesh('gate_strike_plate', strikeGeo, matIron);
  strikePlate.position.set(0, L.sillH + 0.005, L.hingeZ);
  animGroup.add(strikePlate);
  strikeGeo.dispose();

  const shaftH = L.pillarH - L.plinthH - L.capH;
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014, { segments: 1, smoothness: roleProfile.smoothness, flatAxes: ['x'] });
  const shaftGeo = makeRoundedBox(L.shaftW, shaftH, L.shaftD, 0.014, 1, roleProfile.smoothness);
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.016, 1, 2.6));
  const capstoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.065, 0.26, 0.012, 1, 2.6));
  const quoinGeo = makeRoundedBox(0.12, 0.14, 0.022, 0.006, 1, 2.5);
  const orbGeo = makeLatheProfile([
    [0, 0], [0.088, 0], [0.092, 0.028], [0.056, 0.055], [0.044, 0.085],
    [0.082, 0.125], [0.102, 0.175], [0.088, 0.230], [0.045, 0.266], [0, 0.278]
  ], 14);
  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [0.075, 0], [0.072, 0.032], [0.042, 0.065], [0.068, 0.092], [0, 0.092]
  ], 10);
  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.105, 0], [0.092, 0.028], [0.048, 0.082], [0.018, 0.125], [0.024, 0.148], [0, 0.168]
  ], 10);
  const lanternGlassGeo = new THREE.CylinderGeometry(0.068, 0.052, 0.155, 6);
  const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));

  let leftPillarGroup = null;
  let rightPillarGroup = null;
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const pGroup = new THREE.Group();
    pGroup.name = `stone_pillar_${tag}_group`;
    animGroup.add(pGroup);
    if (sgn < 0) leftPillarGroup = pGroup;
    else rightPillarGroup = pGroup;

    const plinth = markNamedPart(makeMesh(`pillar_plinth_${tag}`, plinthGeo, matStoneTrim));
    plinth.position.set(sgn * L.plinthCenterX, L.plinthH * 0.5, 0);
    pGroup.add(plinth);

    const shaft = markNamedPart(makeMesh(`pillar_shaft_${tag}`, shaftGeo, matStone));
    shaft.position.set(sgn * L.pillarCenterX, L.plinthH + shaftH * 0.5, 0);
    pGroup.add(shaft);

    const cap = markNamedPart(makeMesh(`pillar_cap_${tag}`, capGeo, matStoneTrim));
    cap.position.set(sgn * L.pillarCenterX, L.pillarH - L.capH * 0.5, 0);
    pGroup.add(cap);

    const capstone = makeMesh(`pillar_capstone_${tag}`, capstoneGeo, matStone);
    capstone.position.set(sgn * L.pillarCenterX, L.pillarH + 0.0325, 0);
    pGroup.add(capstone);

    for (const [qi, qy, qzSign] of [[1, 0.62, 1], [2, 1.18, 1], [3, 1.72, 1], [4, 0.88, -1], [5, 1.54, -1]]) {
      const quoin = makeMesh(`pillar_quoin_${tag}_${qi}`, quoinGeo, matStoneTrim);
      quoin.position.set(
        sgn * (L.pillarCenterX + (qi % 2 === 0 ? 0.055 : -0.055)),
        Math.min(qy, L.pillarH - L.capH - 0.12),
        qzSign * (L.shaftD * 0.5 + 0.006)
      );
      pGroup.add(quoin);
    }

    const finialBaseY = L.pillarH + 0.062;
    if (L.hasOverheadArch) {
      const lBase = makeMesh(`pillar_lantern_base_${tag}`, lanternBaseGeo, matIron);
      lBase.position.set(sgn * L.pillarCenterX, finialBaseY, 0);
      pGroup.add(lBase);

      const lGlass = makeMesh(`pillar_lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
      lGlass.position.set(sgn * L.pillarCenterX, finialBaseY + 0.168, 0);
      pGroup.add(lGlass);

      const lFlame = makeMesh(`pillar_lantern_flame_${tag}`, flameGeo, matGlow, false);
      lFlame.position.set(sgn * L.pillarCenterX, finialBaseY + 0.165, 0);
      pGroup.add(lFlame);

      const lCap = markNamedPart(makeMesh(`pillar_lantern_cap_${tag}`, lanternCapGeo, matIron));
      lCap.position.set(sgn * L.pillarCenterX, finialBaseY + 0.244, 0);
      pGroup.add(lCap);

      for (let ci = 0; ci < 4; ci++) {
        const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
        const pA = [sgn * L.pillarCenterX + Math.cos(ang) * 0.054, finialBaseY + 0.088, Math.sin(ang) * 0.054];
        const pB = [sgn * L.pillarCenterX + Math.cos(ang) * 0.072, finialBaseY + 0.248, Math.sin(ang) * 0.072];
        makeStrutBetween(`pillar_lantern_bar_${tag}_${ci + 1}`, pA, pB, 0.008, matBrass, { embed: 0.008, radialSeg: 6, parent: pGroup });
      }
    } else {
      const orb = markNamedPart(makeMesh(`pillar_orb_finial_${tag}`, orbGeo, matStoneTrim));
      orb.position.set(sgn * L.pillarCenterX, finialBaseY, 0);
      pGroup.add(orb);
    }

    for (const [hi, hy] of [[1, L.leafBotY + 0.36], [2, L.gateH - 0.34]]) {
      makeStrutBetween(
        `hinge_pintle_${tag}_${hi}`,
        [sgn * (L.pillarCenterX - L.shaftW * 0.5 + 0.03), hy, L.hingeZ],
        [sgn * L.hingeX, hy, L.hingeZ],
        0.017,
        matIron,
        { embed: 0.015, radialSeg: 8, parent: pGroup }
      );
    }
  }
  plinthGeo.dispose(); shaftGeo.dispose(); capGeo.dispose(); capstoneGeo.dispose();
  quoinGeo.dispose(); orbGeo.dispose(); lanternBaseGeo.dispose(); lanternCapGeo.dispose();
  lanternGlassGeo.dispose(); flameGeo.dispose();

  const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.145], [0.030, 0.068], [0.016, 0.048], [0.034, 0.022],
    [0.016, -0.012], [-0.016, -0.012], [-0.034, 0.022], [-0.016, 0.048], [-0.030, 0.068]
  ], 0.018, 0.004, { axis: 'z', cornerRadius: 0.003, bevelSegments: 1 }));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.034, 0.038, 0.006, 1, 2.8));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.075, 8);
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.010, 8, 16);
  const rivetGeo = new THREE.SphereGeometry(0.011, 8, 6);

  const leafTopYAtU = (u) => {
    const baseTop = L.gateH - 0.24;
    const archGain = 0.24 * Math.sin(u * Math.PI * 0.5);
    return baseTop + archGain;
  };

  let doorLOff = null;
  let doorROff = null;
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const dir = -sgn;
    const pivotName = `door_${tag}_pivot`;
    const limitsY = sgn < 0 ? [-105, 0] : [0, 105];
    const openRad = sgn < 0 ? -openAmount * 1.48 : openAmount * 1.48;

    const leafPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.hingeX, 0, L.hingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const leafOff = makeOffsetGroup(leafPivot, `door_${tag}_open_offset`, { rot: [0, openRad, 0] });
    if (sgn < 0) doorLOff = leafOff;
    else doorROff = leafOff;

    const outerStileH = leafTopYAtU(0) - L.leafBotY + 0.04;
    const innerStileH = leafTopYAtU(1) - L.leafBotY + 0.04;
    const outerStile = markNamedPart(makeMesh(
      `gate_stile_hinge_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.046, outerStileH, L.leafThick, 0.008, 1, 2.8)),
      matIron
    ));
    outerStile.position.set(dir * 0.023, L.leafBotY + outerStileH * 0.5, 0);
    leafOff.add(outerStile);

    const innerStile = markNamedPart(makeMesh(
      `gate_stile_center_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.042, innerStileH, L.leafThick, 0.008, 1, 2.8)),
      matIron
    ));
    innerStile.position.set(dir * (L.leafW - 0.021), L.leafBotY + innerStileH * 0.5, 0);
    leafOff.add(innerStile);

    for (const [ki, ky] of [[1, L.leafBotY + 0.36], [2, L.gateH - 0.34]]) {
      const knuckle = makeMesh(`gate_knuckle_${tag}_${ki}`, hingeKnuckleGeo, matBrass);
      knuckle.position.set(0, ky, 0);
      leafOff.add(knuckle);
    }

    const kickGeo = makeRoundedBox(L.leafW - 0.04, L.kickH, L.leafThick * 0.72, 0.008, 1, 2.6);
    const kickPanel = markNamedPart(makeMesh(`gate_kick_panel_${tag}`, kickGeo, matIron));
    kickPanel.position.set(dir * (L.leafW * 0.5), L.leafBotY + L.kickH * 0.5 + 0.02, 0);
    leafOff.add(kickPanel);
    kickGeo.dispose();

    const kickFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.12, L.kickH - 0.08, L.leafThick * 0.92, 0.006, 1, 2.8));
    const kickFrame = makeMesh(`gate_kick_trim_${tag}`, kickFrameGeo, matBrass);
    kickFrame.position.set(dir * (L.leafW * 0.5), L.leafBotY + L.kickH * 0.5 + 0.02, 0);
    leafOff.add(kickFrame);
    kickFrameGeo.dispose();

    if (sgn < 0) {
      mountSurfaceDecal('gate_leaf_crest_front', kickFrame, matCrestDecal, [0.19, 0.19], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: leafOff
      });
      mountSurfaceDecal('gate_leaf_crest_back', kickFrame, matCrestDecal, [0.19, 0.19], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: leafOff
      });
    }

    const railYs = [L.leafBotY + 0.02, L.leafBotY + L.kickH + 0.03, L.leafBotY + L.kickH + 0.58];
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.02, 0.038, L.leafThick * 0.92, 0.006, 1, 2.8));
    for (let ri = 0; ri < railYs.length; ri++) {
      const rail = makeMesh(`gate_rail_${tag}_${ri + 1}`, railGeo, matIron);
      rail.position.set(dir * (L.leafW * 0.5), railYs[ri], 0);
      leafOff.add(rail);
    }
    railGeo.dispose();

    const topPts = [];
    const subTopPts = [];
    for (let si = 0; si <= 6; si++) {
      const u = si / 6;
      const x = dir * (0.02 + u * (L.leafW - 0.04));
      const y = leafTopYAtU(u);
      topPts.push([x, y, 0]);
      subTopPts.push([x, y - 0.15, 0]);
    }
    const topArchGeo = makeTaperedTube(topPts, L.rRail, 12, 8, { profile: 'rect', aspect: 1.15, normalHint: [0, 1, 0] });
    const topArch = markNamedPart(makeMesh(`gate_top_rail_${tag}`, topArchGeo, matIron));
    leafOff.add(topArch);
    topArchGeo.dispose();

    const subArchGeo = makeTaperedTube(subTopPts, L.rRail * 0.72, 12, 8, { profile: 'rect', aspect: 1.0, normalHint: [0, 1, 0] });
    const subArch = makeMesh(`gate_sub_rail_${tag}`, subArchGeo, matIron);
    leafOff.add(subArch);
    subArchGeo.dispose();

    for (let pi = 0; pi < L.picketCount; pi++) {
      const u = (pi + 1) / (L.picketCount + 1);
      const px = dir * (0.04 + u * (L.leafW - 0.08));
      const pTopY = leafTopYAtU(u) + 0.03;
      const pBotY = L.leafBotY + L.kickH + 0.01;
      makeStrutBetween(`gate_picket_${tag}_${pi + 1}`, [px, pBotY, 0], [px, pTopY, 0], L.rPicket, matIron, {
        embed: 0.012, radialSeg: 8, parent: leafOff
      });

      const spear = makeMesh(`gate_spear_${tag}_${pi + 1}`, spearGeo, matBrass);
      spear.position.set(px, pTopY + 0.005, 0);
      leafOff.add(spear);

      const collar = makeMesh(`gate_collar_${tag}_${pi + 1}`, collarGeo, matBrass);
      collar.position.set(px, railYs[2], 0);
      leafOff.add(collar);
    }

    const scrollMidY = (railYs[2] + (leafTopYAtU(0.5) - 0.15)) * 0.5;
    const scrollPts = [
      [dir * 0.12, scrollMidY - 0.16, 0],
      [dir * 0.24, scrollMidY - 0.20, 0],
      [dir * 0.34, scrollMidY, 0],
      [dir * 0.44, scrollMidY + 0.20, 0],
      [dir * 0.54, scrollMidY + 0.14, 0]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, 0.011, 14, 6, { profile: 'rect', aspect: 1.25, normalHint: [0, 0, 1] });
    const scrollMesh = makeMesh(`gate_scroll_${tag}`, scrollGeo, matBrass);
    leafOff.add(scrollMesh);
    scrollGeo.dispose();

    const lockY = railYs[2] + 0.02;
    const lockPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.19, L.leafThick + 0.018, 0.008, 1, 2.8));
    const lockPlate = markNamedPart(makeMesh(`gate_lock_plate_${tag}`, lockPlateGeo, matBrass));
    lockPlate.position.set(dir * (L.leafW - 0.065), lockY, 0);
    leafOff.add(lockPlate);
    lockPlateGeo.dispose();

    for (const zSide of [-1, 1]) {
      const handle = makeMesh(`gate_handle_${tag}_${zSide > 0 ? 'f' : 'b'}`, ringGeo, matBrass);
      handle.position.set(dir * (L.leafW - 0.072), lockY - 0.045, zSide * (L.leafThick * 0.5 + 0.022));
      leafOff.add(handle);

      const boss = makeMesh(`gate_handle_boss_${tag}_${zSide > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      boss.position.set(dir * (L.leafW - 0.072), lockY + 0.015, zSide * (L.leafThick * 0.5 + 0.014));
      leafOff.add(boss);
    }
  }
  spearGeo.dispose(); collarGeo.dispose(); hingeKnuckleGeo.dispose(); ringGeo.dispose(); rivetGeo.dispose();

  if (L.hasOverheadArch) {
    const archBaseY = L.pillarH - 0.02;
    const archSpanHalfX = L.pillarCenterX - 0.02;
    const outerArchPts = [];
    const innerArchPts = [];
    const segs = 12;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const ang = Math.PI * (1 - t);
      const x = Math.cos(ang) * archSpanHalfX;
      const yOuter = archBaseY + Math.sin(ang) * L.archRise;
      const yInner = archBaseY + Math.sin(ang) * (L.archRise - 0.14);
      outerArchPts.push([x, yOuter, 0]);
      innerArchPts.push([x, yInner, 0]);
    }
    const outerArchGeo = makeTaperedTube(outerArchPts, 0.024, 18, 8, { profile: 'rect', aspect: 1.2, normalHint: [0, 1, 0] });
    const outerArch = markNamedPart(makeMesh('gate_overhead_arch_outer', outerArchGeo, matIron));
    animGroup.add(outerArch);
    outerArchGeo.dispose();

    const innerArchGeo = makeTaperedTube(innerArchPts, 0.016, 18, 8, { profile: 'rect', aspect: 1.1, normalHint: [0, 1, 0] });
    const innerArch = makeMesh('gate_overhead_arch_inner', innerArchGeo, matIron);
    animGroup.add(innerArch);
    innerArchGeo.dispose();

    for (let ri = 1; ri < segs; ri += 2) {
      makeStrutBetween(`gate_arch_rung_${ri}`, innerArchPts[ri], outerArchPts[ri], 0.010, matBrass, {
        embed: 0.010, radialSeg: 6, parent: animGroup
      });
    }

    const apexY = archBaseY + L.archRise;
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.14, 0.14], [0.14, 0.14], [0.12, -0.05], [0, -0.17], [-0.12, -0.05]
    ], 0.036, 0.008, { axis: 'z', cornerRadius: 0.012, bevelSegments: 1 }));
    const apexShield = markNamedPart(makeMesh('gate_arch_crest_shield', shieldGeo, matBrass));
    apexShield.position.set(0, apexY - 0.04, 0);
    animGroup.add(apexShield);
    shieldGeo.dispose();

    mountSurfaceDecal('gate_arch_crest_front', apexShield, matCrestDecal, [0.17, 0.17], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });
    mountSurfaceDecal('gate_arch_crest_back', apexShield, matCrestDecal, [0.17, 0.17], {
      face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    const apexFinialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0.22], [0.045, 0.09], [0.022, 0.06], [0.052, 0.02],
      [0.022, -0.02], [-0.022, -0.02], [-0.052, 0.02], [-0.022, 0.06], [-0.045, 0.09]
    ], 0.022, 0.005, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }));
    const apexFinial = makeMesh('gate_arch_apex_finial', apexFinialGeo, matIron);
    apexFinial.position.set(0, apexY + 0.09, 0);
    animGroup.add(apexFinial);
    apexFinialGeo.dispose();
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('wall_mount', animGroup, [-L.pillarCenterX, 1.38, L.shaftD * 0.5 + 0.005], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  if (leftPillarGroup) addAutoCollider(leftPillarGroup, { name: 'col_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  if (rightPillarGroup) addAutoCollider(rightPillarGroup, { name: 'col_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  if (doorLOff) addAutoCollider(doorLOff, { name: 'col_gate_leaf_l', type: 'box', parentNode: doorLOff, layer: 'architecture' });
  if (doorROff) addAutoCollider(doorROff, { name: 'col_gate_leaf_r', type: 'box', parentNode: doorROff, layer: 'architecture' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}