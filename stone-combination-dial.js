// Asset: stone_combination_dial | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: rotary_mechanism | Concentric carved stone puzzle dial pedestal

export const meta = {
  id: 'stone_combination_dial',
  name: 'Stone Combination Dial',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'puzzle_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'puzzle', 'stone', 'dial', 'trigger', 'rune', 'temple', 'mechanism'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of stone capstone arch for candles, relics, or quest markers',
    vfx_origin: 'Front center of glowing core lock crystal for activation bursts or status VFX',
    slot_1: 'Front plinth offering ledge for clue tablets, keys, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_temple',
      options: ['mossy_temple', 'obsidian_crypt', 'desert_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dialRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.35,
      step: 0.05
    },
    hasSidePillars: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    dialTurn: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Mossy Temple Dial',
      values: {
        colorway: 'mossy_temple',
        accentColor: '',
        dialRadius: 0.36,
        scale: 1.0,
        hasSidePillars: true,
        dialTurn: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Sandstone Pedestal',
      values: {
        colorway: 'desert_sandstone',
        accentColor: '',
        dialRadius: 0.28,
        scale: 0.75,
        hasSidePillars: false,
        dialTurn: 0.2,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Obsidian Vault Dial',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '#FF9E2C',
        dialRadius: 0.46,
        scale: 1.3,
        hasSidePillars: true,
        dialTurn: 0.5,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Awakened Arcane Dial',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '#00E5FF',
        dialRadius: 0.38,
        scale: 1.05,
        hasSidePillars: true,
        dialTurn: 0.7,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Freestanding Relic Stele',
      values: {
        colorway: 'desert_sandstone',
        accentColor: '#FF3B6B',
        dialRadius: 0.42,
        scale: 1.0,
        hasSidePillars: false,
        dialTurn: 0.4,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'ancient_pressure_plate',
    'stone_lever_pedestal',
    'runic_door_seal',
    'temple_brazier_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_temple', 'obsidian_crypt', 'desert_sandstone'], 'mossy_temple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dialRadius = clamp(options.dialRadius, 0.28, 0.46, 0.36);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);
  const hasSidePillars = options.hasSidePillars !== undefined ? Boolean(options.hasSidePillars) : true;
  const dialTurn = clamp(options.dialTurn, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, dialRadius, scale: scaleVal, hasSidePillars, dialTurn, nightMode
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
    mossy_temple: {
      stone: '#7A828E',
      stoneDark: '#555D68',
      stoneRing: '#8B94A0',
      trim: '#4D7C52',
      bronze: '#D4A24C',
      iron: '#3A414A',
      gem: '#00E5FF'
    },
    obsidian_crypt: {
      stone: '#484E5A',
      stoneDark: '#2E333C',
      stoneRing: '#5B6270',
      trim: '#69537A',
      bronze: '#C99646',
      iron: '#282E36',
      gem: '#FF3B6B'
    },
    desert_sandstone: {
      stone: '#C6A476',
      stoneDark: '#9A7850',
      stoneRing: '#D4B68A',
      trim: '#7C5D3B',
      bronze: '#D9A744',
      iron: '#4C433B',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_temple;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rDrumOuter = dialRadius * S;
  const drumDepth = 0.26 * S;
  const plinthBotH = 0.085 * S;
  const plinthTopH = 0.075 * S;
  const plinthBotW = Math.max(0.76 * S, rDrumOuter * 2.18);
  const plinthBotD = 0.62 * S;
  const plinthTopW = plinthBotW * 0.84;
  const plinthTopD = plinthBotD * 0.80;
  const colH = 0.44 * S;
  const colW = rDrumOuter * 1.18;
  const colD = 0.34 * S;
  const dialCenterY = plinthBotH + plinthTopH + colH + rDrumOuter * 0.72;
  const drumFrontZ = drumDepth * 0.5;
  const drumBackZ = -drumDepth * 0.5;
  const rOuterRingOut = rDrumOuter * 0.86;
  const rOuterRingIn = rDrumOuter * 0.57;
  const outerRingThick = 0.044 * S;
  const outerRingZ = drumFrontZ + outerRingThick * 0.42;
  const rInnerRingOut = rDrumOuter * 0.545;
  const rInnerRingIn = rDrumOuter * 0.27;
  const innerRingThick = 0.042 * S;
  const innerRingZ = drumFrontZ + outerRingThick + innerRingThick * 0.35;
  const rCoreHub = rDrumOuter * 0.245;
  const coreThick = 0.040 * S;
  const coreZ = drumFrontZ + outerRingThick + innerRingThick + coreThick * 0.28;
  const rGear = rDrumOuter * 0.46;
  const gearZ = drumBackZ - 0.032 * S;
  const pillarX = rDrumOuter + 0.165 * S;
  const pillarH = dialCenterY - rDrumOuter * 0.08;
  const pillarW = 0.145 * S;
  const crownTopY = dialCenterY + rDrumOuter + 0.115 * S;

  const L = strictLayout({
    S,
    rDrumOuter,
    drumDepth,
    plinthBotH,
    plinthTopH,
    plinthBotW,
    plinthBotD,
    plinthTopW,
    plinthTopD,
    colH,
    colW,
    colD,
    dialCenterY,
    drumFrontZ,
    drumBackZ,
    rOuterRingOut,
    rOuterRingIn,
    outerRingThick,
    outerRingZ,
    rInnerRingOut,
    rInnerRingIn,
    innerRingThick,
    innerRingZ,
    rCoreHub,
    coreThick,
    coreZ,
    rGear,
    gearZ,
    pillarX,
    pillarH,
    pillarW,
    crownTopY,
    hasSidePillars: hasSidePillars ? 1 : 0
  });

  const makeCirclePts = (r, segs = 24) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return pts;
  };

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);
  const wPreset = roleProfile.weatheringPreset || 'subtle';

  const matStone = makeMat('mat_dial_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: wPreset
  });
  const matStoneDark = makeMat('mat_dial_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.02, weathering: wPreset
  });
  const matStoneRing = makeMat('mat_dial_stone_ring', 'primary_surface', {
    color: pal.stoneRing, roughness: 0.84, metalness: 0.03, microKind: 'stone', weathering: wPreset
  });
  const matTrim = makeMat('mat_dial_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.02, microKind: 'stone'
  });
  const matBronze = makeMat('mat_dial_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dial_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGem = makeMat('mat_dial_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_temple;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_dial_stone) matByName.mat_dial_stone.color.set(p.stone);
    if (matByName.mat_dial_stone_dark) matByName.mat_dial_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_dial_stone_ring) matByName.mat_dial_stone_ring.color.set(p.stoneRing);
    if (matByName.mat_dial_trim) matByName.mat_dial_trim.color.set(p.trim);
    if (matByName.mat_dial_bronze) matByName.mat_dial_bronze.color.set(p.bronze);
    if (matByName.mat_dial_iron) matByName.mat_dial_iron.color.set(p.iron);
    if (matByName.mat_dial_gem) {
      matByName.mat_dial_gem.color.set(gHex);
      setDayEmissive(matByName.mat_dial_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_dial_gem, gHex, 1.45);
    }
  });

  // 1. Stepped Stone Plinth & Pedestal Column
  const plinthBotGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotD, 0.018 * S, 2, smoothVal, 0.96)
  );
  const plinthBot = markNamedPart(makeMesh('dial_plinth_base', plinthBotGeo, matStoneDark));
  plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.016 * S, 2, smoothVal, 0.95)
  );
  const plinthTop = markNamedPart(makeMesh('dial_plinth_step', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const colGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.colW, L.colH + 0.04 * S, L.colD, 0.022 * S, 2, smoothVal, 0.90)
  );
  const colMesh = markNamedPart(makeMesh('dial_pedestal_column', colGeo, matStone));
  colMesh.position.set(0, L.plinthBotH + L.plinthTopH + L.colH * 0.5 - 0.012 * S, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  // Front & rear recessed stone relief panels on pedestal column
  const frontPanelGeo = makeRecessedPanel(L.colW * 0.64, L.colH * 0.64, 0.042 * S, 0.026 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const frontPanel = makeMesh('dial_pedestal_front_relief', frontPanelGeo, matStoneDark);
  frontPanel.position.set(0, L.plinthBotH + L.plinthTopH + L.colH * 0.48, L.colD * 0.5 - 0.004 * S);
  animGroup.add(frontPanel);
  frontPanelGeo.dispose();

  const backPanelGeo = makeRecessedPanel(L.colW * 0.62, L.colH * 0.62, 0.042 * S, 0.026 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' });
  const backPanel = makeMesh('dial_pedestal_rear_relief', backPanelGeo, matStoneDark);
  backPanel.position.set(0, L.plinthBotH + L.plinthTopH + L.colH * 0.48, -L.colD * 0.5 + 0.004 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  // Pedestal front clue plaque decal
  const matPlaqueDecal = makeCanvasDecal('mat_dial_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#363C45';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6C275';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('III · VII · IX', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.55, metalness: 0.25 });
  mountSurfaceDecal('dial_pedestal_plaque', frontPanel, matPlaqueDecal, [L.colW * 0.48, L.colH * 0.34], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    insideRecess: true,
    recessDepth: 0.014 * S,
    parent: animGroup
  });

  // Sculpted stone corner buttresses & moss/trim collar bands
  const buttressGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(
      [[0, 0], [0.09 * S, 0], [0.052 * S, L.colH * 0.82], [0, L.colH * 0.92]],
      0.068 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
    )
  );
  for (const sx of [-1, 1]) {
    const bMesh = makeMesh(`dial_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matStoneDark);
    bMesh.position.set(sx * (L.colW * 0.48 - 0.01 * S), L.plinthBotH + L.plinthTopH - 0.015 * S, 0);
    if (sx < 0) bMesh.rotation.y = Math.PI;
    animGroup.add(bMesh);
  }
  buttressGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.colW * 1.12, 0.048 * S, L.colD * 1.12, 0.012 * S, 2, smoothVal)
  );
  const collarMesh = makeMesh('dial_pedestal_collar', collarGeo, matTrim);
  collarMesh.position.set(0, L.plinthBotH + L.plinthTopH + L.colH - 0.01 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Main Circular Stone Dial Drum Housing (Watertight Lathe rotated +Y -> +Z)
  const drumProfile = [
    [0, -L.drumDepth * 0.5],
    [L.rDrumOuter * 0.88, -L.drumDepth * 0.5],
    [L.rDrumOuter * 0.98, -L.drumDepth * 0.36],
    [L.rDrumOuter, -L.drumDepth * 0.14],
    [L.rDrumOuter, L.drumDepth * 0.24],
    [L.rDrumOuter * 0.94, L.drumDepth * 0.44],
    [L.rDrumOuter * 0.88, L.drumDepth * 0.5],
    [0, L.drumDepth * 0.5]
  ];
  const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile(drumProfile, 28, null, 38));
  const drumMesh = markNamedPart(makeMesh('dial_drum_housing', drumGeo, matStone));
  drumMesh.rotation.x = Math.PI / 2;
  drumMesh.position.set(0, L.dialCenterY, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  // Bronze outer bezel ring & 8 riveted stone clamp brackets
  const bezelGeo = new THREE.TorusGeometry(L.rDrumOuter * 0.92, 0.022 * S, 10, 28);
  const bezelMesh = markNamedPart(makeMesh('dial_front_bezel', bezelGeo, matBronze));
  bezelMesh.position.set(0, L.dialCenterY, L.drumFrontZ - 0.006 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.046 * S, L.drumDepth + 0.024 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const cx = Math.cos(ang) * (L.rDrumOuter * 0.97);
    const cy = L.dialCenterY + Math.sin(ang) * (L.rDrumOuter * 0.97);
    const clampMesh = makeMesh(`dial_rim_clamp_${i + 1}`, clampGeo, matIron);
    clampMesh.position.set(cx, cy, 0);
    clampMesh.rotation.z = ang + Math.PI / 2;
    animGroup.add(clampMesh);

    const rvF = makeMesh(`dial_rim_rivet_f_${i + 1}`, rivetGeo, matBronze);
    rvF.position.set(Math.cos(ang) * (L.rDrumOuter * 0.96), L.dialCenterY + Math.sin(ang) * (L.rDrumOuter * 0.96), L.drumFrontZ + 0.012 * S);
    animGroup.add(rvF);
  }
  clampGeo.dispose();
  rivetGeo.dispose();

  // Top 12-O'Clock Carved Capstone Arch & Alignment Pointer Arrow
  const crownPts = [
    [-0.17 * S, -0.02 * S],
    [0.17 * S, -0.02 * S],
    [0.13 * S, 0.095 * S],
    [0, 0.135 * S],
    [-0.13 * S, 0.095 * S]
  ];
  const crownGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(crownPts, L.drumDepth * 0.78, 0.012 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 })
  );
  const crownMesh = markNamedPart(makeMesh('dial_top_capstone', crownGeo, matStoneDark));
  crownMesh.position.set(0, L.dialCenterY + L.rDrumOuter - 0.02 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const pointerPts = [
    [-0.036 * S, 0.055 * S],
    [0.036 * S, 0.055 * S],
    [0.022 * S, -0.015 * S],
    [0, -0.062 * S],
    [-0.022 * S, -0.015 * S]
  ];
  const pointerGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(pointerPts, 0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 })
  );
  const pointerMesh = markNamedPart(makeMesh('dial_index_pointer', pointerGeo, matBronze));
  pointerMesh.position.set(0, L.dialCenterY + L.rDrumOuter * 0.96, L.drumFrontZ + 0.048 * S);
  animGroup.add(pointerMesh);
  pointerGeo.dispose();

  const statusGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const statusGem = makeMesh('dial_index_gem', statusGemGeo, matGem, false);
  statusGem.position.set(0, L.dialCenterY + L.rDrumOuter * 1.02, L.drumFrontZ + 0.065 * S);
  animGroup.add(statusGem);
  statusGemGeo.dispose();

  // 3. Outer Rotating Stone Combination Ring (ring_outer_pivot)
  const outerRotRad = dialTurn * Math.PI * 1.5;
  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.dialCenterY, L.outerRingZ], {
    role: 'dial_ring_outer',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [0, 0, outerRotRad] });

  const outerRingGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(makeCirclePts(L.rOuterRingOut, 28), L.outerRingThick, 0.009 * S, {
      axis: 'z',
      bevelSegments: 2,
      holes: [makeCirclePts(L.rOuterRingIn, 24)]
    })
  );
  const outerRingMesh = markNamedPart(makeMesh('dial_ring_outer', outerRingGeo, matStoneRing));
  ringOuterOffset.add(outerRingMesh);
  outerRingGeo.dispose();

  const gripLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.056 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const lug = makeMesh(`dial_outer_lug_${i + 1}`, gripLugGeo, matBronze);
    lug.position.set(Math.cos(a) * (L.rOuterRingOut - 0.012 * S), Math.sin(a) * (L.rOuterRingOut - 0.012 * S), L.outerRingThick * 0.44);
    lug.rotation.z = a;
    ringOuterOffset.add(lug);
  }
  gripLugGeo.dispose();

  const matOuterRuneDecal = makeCanvasDecal('mat_dial_outer_runes', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOut = w * 0.48;
    const rIn = w * 0.34;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut - 6, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rIn + 4, 0, Math.PI * 2);
    ctx2d.stroke();
    const glyphs = ['I', 'V', 'X', 'II', 'IV', 'VI', 'IX', 'XI'];
    ctx2d.fillStyle = '#F0D594';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2 - Math.PI / 2;
      const rMid = (rOut + rIn) * 0.5;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(ang) * rMid, cy + Math.sin(ang) * rMid);
      ctx2d.rotate(ang + Math.PI / 2);
      ctx2d.fillText(glyphs[i], 0, 0, 44);
      ctx2d.restore();
      const tickAng = ang + Math.PI / 8;
      ctx2d.strokeStyle = '#3A414A';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(tickAng) * (rIn + 6), cy + Math.sin(tickAng) * (rIn + 6));
      ctx2d.lineTo(cx + Math.cos(tickAng) * (rOut - 8), cy + Math.sin(tickAng) * (rOut - 8));
      ctx2d.stroke();
    }
    ctx2d.globalCompositeOperation = 'destination-out';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rIn, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.globalCompositeOperation = 'source-over';
  }, { width: 512, height: 512, clipCircle: true, alphaTest: 0.35, roughness: 0.45, metalness: 0.32 });

  mountSurfaceDecal('dial_outer_rune_decal', outerRingMesh, matOuterRuneDecal, [L.rOuterRingOut * 1.82, L.rOuterRingOut * 1.82], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0048 * S,
    parent: ringOuterOffset
  });

  // 4. Inner Rotating Stone Combination Ring (ring_inner_pivot)
  const innerRotRad = -dialTurn * Math.PI * 2.0;
  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.dialCenterY, L.innerRingZ], {
    role: 'dial_ring_inner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [0, 0, innerRotRad] });

  const innerRingGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(makeCirclePts(L.rInnerRingOut, 24), L.innerRingThick, 0.008 * S, {
      axis: 'z',
      bevelSegments: 2,
      holes: [makeCirclePts(L.rInnerRingIn, 20)]
    })
  );
  const innerRingMesh = markNamedPart(makeMesh('dial_ring_inner', innerRingGeo, matStoneDark));
  ringInnerOffset.add(innerRingMesh);
  innerRingGeo.dispose();

  const innerBezelGeo = new THREE.TorusGeometry(L.rInnerRingOut * 0.96, 0.011 * S, 8, 24);
  const innerBezel = makeMesh('dial_inner_bezel', innerBezelGeo, matBronze);
  innerBezel.position.set(0, 0, L.innerRingThick * 0.36);
  ringInnerOffset.add(innerBezel);
  innerBezelGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.018 * S, 0.016 * S], [0.012 * S, 0.026 * S], [0, 0.026 * S]
  ], 10));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const knob = makeMesh(`dial_inner_knob_${i + 1}`, knobGeo, matBronze);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(Math.cos(a) * ((L.rInnerRingOut + L.rInnerRingIn) * 0.5), Math.sin(a) * ((L.rInnerRingOut + L.rInnerRingIn) * 0.5), L.innerRingThick * 0.42);
    ringInnerOffset.add(knob);
  }
  knobGeo.dispose();

  const matInnerRuneDecal = makeCanvasDecal('mat_dial_inner_runes', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOut = w * 0.47;
    const rIn = w * 0.27;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut - 6, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#9AA6B8';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rIn + 4, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 - Math.PI / 2;
      const rMid = (rOut + rIn) * 0.5;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(ang) * rMid, cy + Math.sin(ang) * rMid);
      ctx2d.rotate(ang + Math.PI / 2);
      ctx2d.fillStyle = '#F5D78B';
      ctx2d.beginPath();
      ctx2d.moveTo(0, -14);
      ctx2d.lineTo(12, 0);
      ctx2d.lineTo(0, 14);
      ctx2d.lineTo(-12, 0);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.globalCompositeOperation = 'destination-out';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rIn, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.globalCompositeOperation = 'source-over';
  }, { width: 256, height: 256, clipCircle: true, alphaTest: 0.35, roughness: 0.42, metalness: 0.35 });

  mountSurfaceDecal('dial_inner_rune_decal', innerRingMesh, matInnerRuneDecal, [L.rInnerRingOut * 1.80, L.rInnerRingOut * 1.80], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0048 * S,
    parent: ringInnerOffset
  });

  // 5. Center Arcane Lock Core (core_pivot)
  const coreRotRad = dialTurn * Math.PI * 0.5;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.dialCenterY, L.coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const coreOffset = makeOffsetGroup(corePivot, 'core_offset', { rot: [0, 0, coreRotRad] });

  const coreHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.coreThick * 0.7],
    [L.rCoreHub, -L.coreThick * 0.7],
    [L.rCoreHub, L.coreThick * 0.35],
    [L.rCoreHub * 0.78, L.coreThick * 0.55],
    [0, L.coreThick * 0.55]
  ], 18));
  const coreHubMesh = markNamedPart(makeMesh('dial_core_hub', coreHubGeo, matBronze));
  coreHubMesh.rotation.x = Math.PI / 2;
  coreOffset.add(coreHubMesh);
  coreHubGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCoreHub * 0.52, 0)));
  const coreGem = markNamedPart(makeMesh('dial_core_crystal', coreGemGeo, matGem, false));
  coreGem.position.set(0, 0, L.coreThick * 0.62);
  coreGem.scale.set(1.0, 1.0, 0.72);
  coreOffset.add(coreGem);
  coreGemGeo.dispose();

  // 6. Back-3/4 Mechanical Gear & Locking Conduit Detail (gear_pivot)
  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.dialCenterY, L.gearZ], {
    role: 'rear_drive_gear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const gearOffset = makeOffsetGroup(gearPivot, 'gear_offset', { rot: [0, 0, -outerRotRad * 1.25] });

  const gearGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.48), 0.036 * S, 0.006 * S, {
      axis: 'z',
      bevelSegments: 1,
      holes: [makeCirclePts(L.rGear * 0.28, 12)]
    })
  );
  const gearMesh = markNamedPart(makeMesh('dial_rear_gear', gearGeo, matBronze));
  gearOffset.add(gearMesh);
  gearGeo.dispose();

  const rearAxleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.025 * S], [L.rGear * 0.34, -0.025 * S], [L.rGear * 0.30, 0.035 * S], [0, 0.035 * S]
  ], 12));
  const rearAxle = makeMesh('dial_rear_axle_cap', rearAxleGeo, matIron);
  rearAxle.rotation.x = -Math.PI / 2;
  rearAxle.position.set(0, L.dialCenterY, L.gearZ - 0.012 * S);
  animGroup.add(rearAxle);
  rearAxleGeo.dispose();

  makeStrutBetween('dial_rear_conduit', [0, L.dialCenterY - L.rGear * 0.25, L.drumBackZ - 0.018 * S], [0, L.plinthBotH + L.plinthTopH + 0.05 * S, -L.colD * 0.44], [0.024 * S, 0.028 * S], matIron, {
    embed: 0.025 * S,
    radialSeg: 8,
    parent: animGroup
  });

  // 7. Structure Knob: Flanking Carved Stone Guardian Pillars & Rune Sconces
  const pillarNodes = [];
  if (hasSidePillars) {
    const pFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW * 1.32, L.plinthBotH, L.pillarW * 1.32, 0.012 * S, 2, smoothVal));
    const pShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH - L.plinthBotH, L.pillarW, 0.016 * S, 2, smoothVal, 0.88));
    const pCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW * 1.24, 0.056 * S, L.pillarW * 1.24, 0.010 * S, 2, smoothVal));
    const pCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const px = sx * L.pillarX;
      const microTiltZ = (rand() - 0.5) * 0.04;
      const pGroup = makeGroup(`dial_pillar_group_${sideTag}`);
      animGroup.add(pGroup);
      pillarNodes.push(pGroup);

      const pFoot = makeMesh(`dial_pillar_foot_${sideTag}`, pFootGeo, matStoneDark);
      pFoot.position.set(px, L.plinthBotH * 0.5, 0);
      pGroup.add(pFoot);

      const pShaft = markNamedPart(makeMesh(`dial_pillar_shaft_${sideTag}`, pShaftGeo, matStone));
      pShaft.position.set(px, L.plinthBotH + (L.pillarH - L.plinthBotH) * 0.5 - 0.01 * S, 0);
      pShaft.rotation.z = microTiltZ;
      pGroup.add(pShaft);

      const pCap = makeMesh(`dial_pillar_cap_${sideTag}`, pCapGeo, matStoneDark);
      pCap.position.set(px, L.pillarH + 0.012 * S, 0);
      pGroup.add(pCap);

      const pGem = makeMesh(`dial_pillar_crystal_${sideTag}`, pCrystalGeo, matGem, false);
      pGem.position.set(px, L.pillarH + 0.068 * S, 0);
      pGem.scale.set(0.85, 1.35, 0.85);
      pGroup.add(pGem);

      // Twin forged iron bridge struts tying pillar cleanly into main stone drum and pedestal
      makeStrutBetween(`dial_pillar_strut_hi_${sideTag}`, [sx * (L.rDrumOuter * 0.90), L.dialCenterY - L.rDrumOuter * 0.22, 0], [px, L.pillarH - 0.06 * S, 0], [0.018 * S, 0.018 * S], matIron, {
        embed: 0.028 * S,
        radialSeg: 8,
        parent: pGroup
      });
      makeStrutBetween(`dial_pillar_strut_lo_${sideTag}`, [sx * (L.colW * 0.44), L.plinthBotH + L.plinthTopH + L.colH * 0.42, 0], [px, L.plinthBotH + L.plinthTopH + L.colH * 0.42, 0], [0.020 * S, 0.020 * S], matIron, {
        embed: 0.028 * S,
        radialSeg: 8,
        parent: pGroup
      });
    }
    pFootGeo.dispose();
    pShaftGeo.dispose();
    pCapGeo.dispose();
    pCrystalGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_origin', coreOffset, [0, 0, L.coreThick * 0.95], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [0, L.plinthBotH + L.plinthTopH, L.plinthTopD * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthBot, plinthTop, colMesh, drumMesh, crownMesh], {
    name: 'col_dial_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  if (hasSidePillars && pillarNodes.length === 2) {
    addAutoCollider(pillarNodes[0], { name: 'col_pillar_r', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pillarNodes[1], { name: 'col_pillar_l', type: 'box', parentNode: animGroup, layer: 'prop' });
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