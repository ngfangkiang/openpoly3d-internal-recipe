// Asset: hammock_nylon_straps | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Coiled twin daisy-chain hammock nylon tree straps with anodized wiregate carabiners,
// ripstop drawstring stuff sack, reflective night tracers, and optional tree-hugger pads.

export const meta = {
  id: 'hammock_nylon_straps',
  name: 'Hammock Nylon Straps',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'camping_gear', 'customizable_colorway', 'night_reflective'],
  sceneTags: ['camping', 'outdoor', 'hammock', 'straps', 'nylon', 'carabiner', 'hiking', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the ripstop stuff sack for stacking lightweight camp gear',
    slot_1: 'Left carabiner clip anchor for attaching hammock loops or camp lantern',
    slot_2: 'Right carabiner clip anchor for attaching hammock loops or dry bag'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_amber',
      options: ['alpine_amber', 'forest_ranger', 'summit_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    strapWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    loopCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasTreeGuards: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Trail Strap Kit',
      values: {
        colorway: 'alpine_amber',
        accentColor: '',
        strapWidth: 1.0,
        loopCount: 4,
        hasTreeGuards: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Ultralight Solo Straps',
      values: {
        colorway: 'forest_ranger',
        accentColor: '',
        strapWidth: 0.75,
        loopCount: 2,
        hasTreeGuards: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Expedition Heavy-Duty Kit',
      values: {
        colorway: 'summit_cobalt',
        accentColor: '',
        strapWidth: 1.30,
        loopCount: 6,
        hasTreeGuards: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Night-Reflective Camp Kit',
      values: {
        colorway: 'forest_ranger',
        accentColor: '#00E5FF',
        strapWidth: 1.05,
        loopCount: 5,
        hasTreeGuards: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Summit Compact No-Pad Kit',
      values: {
        colorway: 'summit_cobalt',
        accentColor: '#FF9E2C',
        strapWidth: 1.15,
        loopCount: 3,
        hasTreeGuards: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'camping_folding_chair',
    'camp_lantern_brass',
    'canvas_dome_tent',
    'hiking_backpack_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_amber', 'forest_ranger', 'summit_cobalt'], 'alpine_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const strapWidth = clamp(options.strapWidth, 0.75, 1.30, 1.0);
  const loopCount = clampInt(options.loopCount, 2, 6, 4);
  const hasTreeGuards = options.hasTreeGuards !== undefined ? Boolean(options.hasTreeGuards) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, strapWidth, loopCount, hasTreeGuards, nightMode, scale: scaleVal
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
    alpine_amber: {
      strap: '#2F3640',
      stitch: '#E8832A',
      sack: '#D96B27',
      sackTrim: '#3A414A',
      carabiner: '#E09F3E',
      steel: '#BCC8D4',
      pad: '#6E5A44',
      glow: '#FF9E2C'
    },
    forest_ranger: {
      strap: '#2C3D34',
      stitch: '#E2C285',
      sack: '#3B7A57',
      sackTrim: '#2A332D',
      carabiner: '#D4A24C',
      steel: '#B8C4D0',
      pad: '#5A4A38',
      glow: '#7CE86B'
    },
    summit_cobalt: {
      strap: '#2B3548',
      stitch: '#4CC3F7',
      sack: '#2F6FD6',
      sackTrim: '#232A36',
      carabiner: '#C93B4B',
      steel: '#C4D0DC',
      pad: '#4A5568',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const coilH = 0.068 * strapWidth * S;
  const rCoilOuter = 0.092 * S;
  const rCoilInner = 0.036 * S;
  const strapW = 0.038 * strapWidth * S;
  const strapThick = 0.0085 * S;
  const coilX = 0.118 * S;
  const coilZ = 0.068 * S;

  const rSack = 0.104 * S;
  const sackH = 0.255 * S;
  const sackX = -0.032 * S;
  const sackZ = -0.145 * S;

  const rPad = 0.058 * S;
  const padH = 0.145 * strapWidth * S;
  const padX = 0.168 * S;
  const padZ = -0.125 * S;

  const tailSegLen = 0.044 * S;
  const tailTotalLen = (loopCount * tailSegLen) + 0.035 * S;
  const binerLen = 0.088 * S;
  const binerW = 0.052 * S;
  const rBinerTube = 0.0095 * S;

  const L = strictLayout({
    S,
    strapWidth,
    loopCount,
    hasTreeGuards,
    coilH,
    rCoilOuter,
    rCoilInner,
    strapW,
    strapThick,
    coilX,
    coilZ,
    rSack,
    sackH,
    sackX,
    sackZ,
    rPad,
    padH,
    padX,
    padZ,
    tailSegLen,
    tailTotalLen,
    binerLen,
    binerW,
    rBinerTube
  });

  const matStrap = makeMat('mat_strap_webbing', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    weathering: roleProfile.weatheringPreset
  });
  const matStitch = makeMat('mat_stitch_cord', 'secondary_trim', {
    color: pal.stitch,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matSack = makeMat('mat_sack_fabric', 'primary_surface', {
    color: pal.sack,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'cloth',
    weathering: roleProfile.weatheringPreset
  });
  const matSackTrim = makeMat('mat_sack_trim', 'secondary_trim', {
    color: pal.sackTrim,
    roughness: 0.62,
    metalness: 0.05,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCarabiner = makeMat('mat_carabiner_metal', 'metal_hardware', {
    color: pal.carabiner,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matPad = makeMat('mat_tree_pad', 'secondary_trim', {
    color: pal.pad,
    roughness: 0.90,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matReflective = makeMat('mat_reflective_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.4 : 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_strap_webbing) matByName.mat_strap_webbing.color.set(p.strap);
    if (matByName.mat_stitch_cord) matByName.mat_stitch_cord.color.set(p.stitch);
    if (matByName.mat_sack_fabric) matByName.mat_sack_fabric.color.set(p.sack);
    if (matByName.mat_sack_trim) matByName.mat_sack_trim.color.set(p.sackTrim);
    if (matByName.mat_carabiner_metal) matByName.mat_carabiner_metal.color.set(p.carabiner);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_tree_pad) matByName.mat_tree_pad.color.set(p.pad);
    if (matByName.mat_reflective_glow) {
      matByName.mat_reflective_glow.color.set(gHex);
      setDayEmissive(matByName.mat_reflective_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_reflective_glow, gHex, 1.4);
    }
  });

  const buildCarabiner = (prefix, parent, pos, rotY) => {
    const g = makeGroup(`${prefix}_group`);
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.y = rotY;
    parent.add(g);

    const hL = L.binerLen * 0.5;
    const hW = L.binerW * 0.5;
    const rT = L.rBinerTube;
    const framePts = [
      [-hW * 0.78, rT, -hL * 0.85],
      [-hW, rT, -hL * 0.35],
      [-hW, rT, hL * 0.42],
      [-hW * 0.62, rT, hL],
      [hW * 0.25, rT, hL * 0.96],
      [hW * 0.88, rT, hL * 0.52],
      [hW * 0.82, rT, -hL * 0.42],
      [hW * 0.32, rT, -hL * 0.94],
      [-hW * 0.35, rT, -hL * 0.96]
    ];
    const bodyGeo = bakeConvexEdgeHighlight(makeTaperedTube(framePts, rT, lodSeg(24, 16), lodSeg(8, 6), {
      closed: true,
      profile: 'd_trim',
      aspect: 0.85,
      normalHint: [0, 1, 0]
    }));
    const bodyMesh = markNamedPart(makeMesh(`${prefix}_frame`, bodyGeo, matCarabiner));
    g.add(bodyMesh);
    bodyGeo.dispose();

    const gatePts = [
      [hW * 0.84, rT * 1.04, -hL * 0.36],
      [hW * 0.92, rT * 1.04, hL * 0.08],
      [hW * 0.86, rT * 1.04, hL * 0.48]
    ];
    const gateGeo = makeTaperedTube(gatePts, rT * 0.56, lodSeg(10, 6), lodSeg(6, 5), {
      profile: 'round',
      capEnds: true
    });
    const gateMesh = makeMesh(`${prefix}_wiregate`, gateGeo, matSteel);
    g.add(gateMesh);
    gateGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(rT * 0.68, 8, 6);
    const pinMesh = makeMesh(`${prefix}_hinge_pin`, pinGeo, matSteel);
    pinMesh.position.set(hW * 0.84, rT * 1.04, -hL * 0.36);
    g.add(pinMesh);
    pinGeo.dispose();

    const pipGeo = makeRoundedBox(rT * 0.95, rT * 0.72, rT * 1.65, rT * 0.22, 1, 2.5);
    const pipMesh = makeMesh(`${prefix}_glow_pip`, pipGeo, matReflective, false);
    pipMesh.position.set(-hW * 1.01, rT, 0);
    g.add(pipMesh);
    pipGeo.dispose();

    return g;
  };

  const coilSeg = lodSeg(24, 16);
  const buildStrapCoilAssembly = (sideTag, sgn) => {
    const cx = sgn * L.coilX;
    const cz = L.coilZ;
    const yawJitter = (rand() - 0.5) * 0.10;
    const grp = makeGroup(`strap_coil_${sideTag}_group`);
    grp.position.set(cx, 0, cz);
    grp.rotation.y = yawJitter;
    animGroup.add(grp);

    const rIn = L.rCoilInner;
    const rMid1 = rIn + (L.rCoilOuter - rIn) * 0.36;
    const rMid2 = rIn + (L.rCoilOuter - rIn) * 0.70;
    const rOut = L.rCoilOuter;
    const h = L.coilH;
    const groove = 0.005 * S;

    const coilProfile = [
      [rIn, 0.002 * S],
      [rIn, h - 0.003 * S],
      [rIn + 0.005 * S, h],
      [rMid1 - 0.003 * S, h],
      [rMid1, h - groove],
      [rMid1 + 0.003 * S, h],
      [rMid2 - 0.003 * S, h],
      [rMid2, h - groove],
      [rMid2 + 0.003 * S, h],
      [rOut - 0.005 * S, h],
      [rOut, h - 0.004 * S],
      [rOut, 0.004 * S],
      [rOut - 0.005 * S, 0],
      [rIn + 0.004 * S, 0],
      [rIn, 0.002 * S]
    ];
    const coilGeo = makeLatheProfile(coilProfile, coilSeg);
    const coilMesh = markNamedPart(makeMesh(`strap_coil_${sideTag}`, coilGeo, matStrap));
    grp.add(coilMesh);
    coilGeo.dispose();

    const stitchBandPts = [];
    const bandSegs = 20;
    for (let i = 0; i < bandSegs; i++) {
      const a = (i / bandSegs) * Math.PI * 2;
      stitchBandPts.push([Math.cos(a) * (rOut + 0.0025 * S), h * 0.5, Math.sin(a) * (rOut + 0.0025 * S)]);
    }
    const stitchRingGeo = makeTaperedTube(stitchBandPts, 0.0038 * S, lodSeg(22, 14), 6, {
      closed: true,
      profile: 'strap',
      aspect: 1.8,
      normalHint: [0, 1, 0]
    });
    const stitchRing = makeMesh(`strap_coil_${sideTag}_tracer`, stitchRingGeo, matStitch);
    grp.add(stitchRing);
    stitchRingGeo.dispose();

    const keeperPts = [
      [rIn - 0.004 * S, h * 0.5, -0.002 * S],
      [rIn - 0.004 * S, h + 0.006 * S, 0],
      [(rIn + rOut) * 0.5, h + 0.008 * S, 0],
      [rOut + 0.006 * S, h + 0.006 * S, 0],
      [rOut + 0.007 * S, h * 0.5, 0],
      [rOut + 0.006 * S, 0.003 * S, 0],
      [(rIn + rOut) * 0.5, 0.002 * S, 0],
      [rIn - 0.004 * S, 0.003 * S, 0]
    ];
    const keeperGeo = makeTaperedTube(keeperPts, 0.005 * S, lodSeg(18, 12), 6, {
      closed: true,
      profile: 'strap',
      aspect: 2.2,
      normalHint: [0, 0, 1]
    });
    const keeperMesh = markNamedPart(makeMesh(`strap_keeper_${sideTag}`, keeperGeo, matSackTrim));
    keeperMesh.rotation.y = sgn > 0 ? Math.PI * 0.78 : Math.PI * 0.22;
    grp.add(keeperMesh);
    keeperGeo.dispose();

    const pullTabGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.026 * S, 0.003 * S, 1, 2.4);
    const pullTab = makeMesh(`strap_keeper_tab_${sideTag}`, pullTabGeo, matStitch);
    const tabAng = keeperMesh.rotation.y;
    pullTab.position.set(Math.cos(tabAng) * (rOut + 0.012 * S), h * 0.62, -Math.sin(tabAng) * (rOut + 0.012 * S));
    pullTab.rotation.y = tabAng;
    grp.add(pullTab);
    pullTabGeo.dispose();

    const tailPts = [];
    const tailSteps = 8;
    const zStart = rOut - 0.010 * S;
    for (let i = 0; i <= tailSteps; i++) {
      const t = i / tailSteps;
      const zVal = zStart + t * L.tailTotalLen;
      const xBend = -sgn * Math.sin(t * Math.PI * 0.75) * 0.022 * S;
      const yVal = L.strapThick * 0.55 + Math.sin(t * Math.PI) * 0.003 * S;
      tailPts.push([xBend, yVal, zVal]);
    }
    const tailGeo = makeTaperedTube(tailPts, L.strapThick * 0.55, lodSeg(20, 12), 6, {
      profile: 'strap',
      aspect: L.strapW / Math.max(0.002, L.strapThick),
      normalHint: [1, 0, 0],
      capEnds: true
    });
    const tailMesh = markNamedPart(makeMesh(`strap_tail_${sideTag}`, tailGeo, matStrap));
    grp.add(tailMesh);
    tailGeo.dispose();

    const barGeo = makeRoundedBox(L.strapW * 0.88, 0.0055 * S, 0.007 * S, 0.0018 * S, 1, 2.4);
    const reflGeo = makeRoundedBox(L.strapW * 0.42, 0.004 * S, 0.006 * S, 0.0014 * S, 1, 2.4);
    for (let i = 0; i < L.loopCount; i++) {
      const t0 = (i + 0.15) / (L.loopCount + 0.4);
      const t1 = (i + 0.82) / (L.loopCount + 0.4);
      const tMid = (t0 + t1) * 0.5;
      const z0 = zStart + t0 * L.tailTotalLen;
      const zMid = zStart + tMid * L.tailTotalLen;
      const z1 = zStart + t1 * L.tailTotalLen;
      const x0 = -sgn * Math.sin(t0 * Math.PI * 0.75) * 0.022 * S;
      const xMid = -sgn * Math.sin(tMid * Math.PI * 0.75) * 0.022 * S;
      const x1 = -sgn * Math.sin(t1 * Math.PI * 0.75) * 0.022 * S;

      const archPts = [
        [x0, L.strapThick * 0.8, z0],
        [xMid, L.strapThick + 0.014 * S, zMid],
        [x1, L.strapThick * 0.8, z1]
      ];
      const loopGeo = makeTaperedTube(archPts, L.strapThick * 0.42, lodSeg(10, 6), 6, {
        profile: 'strap',
        aspect: (L.strapW * 0.86) / Math.max(0.002, L.strapThick * 0.85),
        normalHint: [1, 0, 0],
        capEnds: true
      });
      const loopMesh = makeMesh(`strap_loop_${sideTag}_${i + 1}`, loopGeo, matStrap);
      grp.add(loopMesh);
      loopGeo.dispose();

      const barMesh = makeMesh(`strap_bartack_${sideTag}_${i + 1}`, barGeo, matStitch);
      barMesh.position.set(x0, L.strapThick * 1.15, z0);
      grp.add(barMesh);

      if (i % 2 === 0) {
        const reflMesh = makeMesh(`strap_reflective_${sideTag}_${i + 1}`, reflGeo, matReflective, false);
        reflMesh.position.set(xMid, L.strapThick + 0.017 * S, zMid);
        grp.add(reflMesh);
      }
    }
    barGeo.dispose();
    reflGeo.dispose();

    const endZ = zStart + L.tailTotalLen;
    const endX = -sgn * Math.sin(Math.PI * 0.75) * 0.022 * S;
    const binerZ = endZ + L.binerLen * 0.34;
    buildCarabiner(`carabiner_${sideTag}`, grp, [endX, 0, binerZ], -sgn * 0.24);

    return {
      group: grp,
      binerWorldPos: [cx + endX, L.rBinerTube * 2.2, cz + binerZ]
    };
  };

  const coilL = buildStrapCoilAssembly('l', 1);
  const coilR = buildStrapCoilAssembly('r', -1);

  const sackGroup = makeGroup('stuff_sack_group');
  sackGroup.position.set(L.sackX, 0, L.sackZ);
  sackGroup.rotation.y = 0.14;
  animGroup.add(sackGroup);

  const sackProfile = [
    [0, 0],
    [L.rSack * 0.78, 0],
    [L.rSack * 0.96, L.sackH * 0.08],
    [L.rSack * 1.03, L.sackH * 0.34],
    [L.rSack * 0.99, L.sackH * 0.64],
    [L.rSack * 0.72, L.sackH * 0.80],
    [L.rSack * 0.56, L.sackH * 0.86],
    [L.rSack * 0.68, L.sackH * 0.97],
    [L.rSack * 0.58, L.sackH],
    [L.rSack * 0.32, L.sackH * 0.92],
    [0, L.sackH * 0.88]
  ];
  const sackGeo = makeLatheProfile(sackProfile, lodSeg(24, 16));
  const sackMesh = markNamedPart(makeMesh('stuff_sack_body', sackGeo, matSack));
  sackGroup.add(sackMesh);
  sackGeo.dispose();

  const sackBaseTrimGeo = makeLatheProfile([
    [0, 0],
    [L.rSack * 0.82, 0],
    [L.rSack * 0.99, L.sackH * 0.08],
    [L.rSack * 1.045, L.sackH * 0.16],
    [L.rSack * 1.02, L.sackH * 0.18],
    [0, L.sackH * 0.18]
  ], lodSeg(24, 16));
  const sackBaseTrim = makeMesh('stuff_sack_base_reinforce', sackBaseTrimGeo, matSackTrim);
  sackGroup.add(sackBaseTrim);
  sackBaseTrimGeo.dispose();

  const cinchY = L.sackH * 0.855;
  const rCinch = L.rSack * 0.59;
  const cordPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    cordPts.push([Math.cos(a) * rCinch, cinchY, Math.sin(a) * rCinch]);
  }
  const cordRingGeo = makeTaperedTube(cordPts, 0.0055 * S, lodSeg(20, 12), 6, {
    closed: true,
    profile: 'round'
  });
  const cordRing = makeMesh('stuff_sack_cinch_cord', cordRingGeo, matStitch);
  sackGroup.add(cordRing);
  cordRingGeo.dispose();

  const cordTailPts = [
    [0, cinchY, rCinch],
    [0.018 * S, cinchY - 0.015 * S, rCinch + 0.036 * S],
    [0.032 * S, cinchY - 0.048 * S, rCinch + 0.052 * S],
    [0.014 * S, cinchY - 0.072 * S, rCinch + 0.040 * S]
  ];
  const cordTailGeo = makeTaperedTube(cordTailPts, 0.0045 * S, lodSeg(14, 10), 6, {
    profile: 'round',
    capEnds: true
  });
  const cordTail = makeMesh('stuff_sack_drawstring_loop', cordTailGeo, matStitch);
  sackGroup.add(cordTail);
  cordTailGeo.dispose();

  const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.026 * S, 0.005 * S, 2, 2.3));
  const toggleMesh = markNamedPart(makeMesh('stuff_sack_cord_lock', toggleGeo, matSackTrim));
  toggleMesh.position.set(0.012 * S, cinchY - 0.012 * S, rCinch + 0.028 * S);
  toggleMesh.rotation.set(0.35, 0.2, 0.1);
  sackGroup.add(toggleMesh);
  toggleGeo.dispose();

  const toggleGlowGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const toggleGlow = makeMesh('stuff_sack_cord_lock_pip', toggleGlowGeo, matReflective, false);
  toggleGlow.position.set(0.015 * S, cinchY - 0.002 * S, rCinch + 0.034 * S);
  sackGroup.add(toggleGlow);
  toggleGlowGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(0.009 * S, 0.003 * S, 6, 12);
  const grommetMesh = makeMesh('stuff_sack_grommet', grommetGeo, matSteel);
  grommetMesh.position.set(0, cinchY, rCinch + 0.003 * S);
  sackGroup.add(grommetMesh);
  grommetGeo.dispose();

  const haulPts = [
    [0, L.sackH * 0.26, -L.rSack * 0.96],
    [0, L.sackH * 0.42, -L.rSack * 1.18],
    [0, L.sackH * 0.62, -L.rSack * 1.14],
    [0, L.sackH * 0.72, -L.rSack * 0.88]
  ];
  const haulGeo = makeTaperedTube(haulPts, 0.0055 * S, lodSeg(14, 10), 6, {
    profile: 'strap',
    aspect: 3.2,
    normalHint: [1, 0, 0],
    capEnds: true
  });
  const haulMesh = markNamedPart(makeMesh('stuff_sack_rear_handle', haulGeo, matStrap));
  sackGroup.add(haulMesh);
  haulGeo.dispose();

  const rearStitchGeo = makeRoundedBox(0.024 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (const [rIdx, ry] of [[1, L.sackH * 0.30], [2, L.sackH * 0.68]]) {
    const rs = makeMesh(`stuff_sack_rear_bartack_${rIdx}`, rearStitchGeo, matStitch);
    rs.position.set(0, ry, -L.rSack * 1.02);
    sackGroup.add(rs);
  }
  rearStitchGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_strap_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8A849';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRAIL SLING', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('250KG · NYLON', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.68, metalness: 0.04 });

  mountSurfaceDecal('stuff_sack_spec_badge', sackMesh, matSpecDecal, [0.115 * S, 0.058 * S], {
    face: '+z',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: sackGroup
  });

  if (L.hasTreeGuards) {
    const padGroup = makeGroup('tree_guard_pads_group');
    padGroup.position.set(L.padX, 0, L.padZ);
    padGroup.rotation.y = -0.28;
    animGroup.add(padGroup);

    const padProfile = [
      [L.rPad * 0.42, 0.002 * S],
      [L.rPad * 0.42, L.padH - 0.002 * S],
      [L.rPad * 0.48, L.padH],
      [L.rPad * 0.94, L.padH],
      [L.rPad, L.padH - 0.005 * S],
      [L.rPad, 0.005 * S],
      [L.rPad * 0.94, 0],
      [L.rPad * 0.48, 0],
      [L.rPad * 0.42, 0.002 * S]
    ];
    const padGeo = makeLatheProfile(padProfile, lodSeg(20, 14));
    const padMesh = markNamedPart(makeMesh('tree_guard_pad_roll', padGeo, matPad));
    padGroup.add(padMesh);
    padGeo.dispose();

    const trimRingPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      trimRingPts.push([Math.cos(a) * (L.rPad + 0.003 * S), L.padH * 0.5, Math.sin(a) * (L.rPad + 0.003 * S)]);
    }
    const padBandGeo = makeTaperedTube(trimRingPts, 0.0045 * S, lodSeg(18, 12), 6, {
      closed: true,
      profile: 'strap',
      aspect: 2.8,
      normalHint: [0, 1, 0]
    });
    const padBand = makeMesh('tree_guard_cinch_band', padBandGeo, matStrap);
    padGroup.add(padBand);
    padBandGeo.dispose();

    const bucklePts = [
      [-0.018 * S, -0.012 * S],
      [0.018 * S, -0.012 * S],
      [0.018 * S, 0.012 * S],
      [-0.018 * S, 0.012 * S]
    ];
    const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bucklePts, 0.007 * S, 0.002 * S, {
      axis: 'z',
      cornerRadius: 0.004 * S,
      bevelSegments: 1
    }));
    const buckleMesh = markNamedPart(makeMesh('tree_guard_tension_buckle', buckleGeo, matSteel));
    buckleMesh.position.set(0, L.padH * 0.5, L.rPad + 0.006 * S);
    padGroup.add(buckleMesh);
    buckleGeo.dispose();
  }

  addSocket('top_stack', animGroup, [L.sackX, L.sackH, L.sackZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, coilL.binerWorldPos, [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, coilR.binerWorldPos, [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_hammock_straps_kit',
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