// Asset: dungeon_poison_vent | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Hinged iron poison vent grate over a recessed toxic chamber with optional pressurized canisters.

export const meta = {
  id: 'dungeon_poison_vent',
  name: 'Dungeon Poison Vent',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'vent_hazard', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'poison', 'vent', 'grate', 'hazard', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed toxic vent chamber for gas plume or poison core VFX',
    top_stack: 'Top center of hinged iron grate lid for stacking props or hazard markers',
    slot_1: 'Front trigger rune anchor for trap activation or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alchemical_crypt',
      options: ['alchemical_crypt', 'blight_iron', 'verdigris_tomb']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ventWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.80,
      max: 1.32,
      step: 0.04
    },
    hasSideCanisters: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alchemical Crypt Vent',
      values: {
        colorway: 'alchemical_crypt',
        accentColor: '',
        ventWidth: 1.04,
        hasSideCanisters: true,
        openAmount: 0.25,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Sealed Grate',
      values: {
        colorway: 'blight_iron',
        accentColor: '',
        ventWidth: 0.80,
        hasSideCanisters: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Verdigris Hazard',
      values: {
        colorway: 'verdigris_tomb',
        accentColor: '',
        ventWidth: 1.32,
        hasSideCanisters: true,
        openAmount: 0.75,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Active Toxic Surge',
      values: {
        colorway: 'alchemical_crypt',
        accentColor: '#39FF14',
        ventWidth: 1.08,
        hasSideCanisters: true,
        openAmount: 0.55,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Blight Floor Vent',
      values: {
        colorway: 'blight_iron',
        accentColor: '#FF3B6B',
        ventWidth: 1.20,
        hasSideCanisters: false,
        openAmount: 0.40,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'dungeon_floor_spike_trap',
    'alchemical_poison_barrel',
    'dungeon_lever_switch',
    'toxic_gas_cloud_vfx'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alchemical_crypt', 'blight_iron', 'verdigris_tomb'], 'alchemical_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ventWidth = clamp(options.ventWidth, 0.80, 1.32, 1.04);
  const hasSideCanisters = options.hasSideCanisters !== undefined ? Boolean(options.hasSideCanisters) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ventWidth, hasSideCanisters, openAmount, nightMode, scale: scaleVal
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
    alchemical_crypt: {
      stone: '#5B626E',
      iron: '#363D47',
      brass: '#C89B48',
      sludge: '#1E4026',
      glass: '#A4F0C4',
      poison: '#39FF14'
    },
    blight_iron: {
      stone: '#4B505B',
      iron: '#2C313B',
      brass: '#B87644',
      sludge: '#2B3E1A',
      glass: '#C9F2A2',
      poison: '#A2FF1A'
    },
    verdigris_tomb: {
      stone: '#61706B',
      iron: '#394A4A',
      brass: '#5FA896',
      sludge: '#173A34',
      glass: '#9CF2E2',
      poison: '#00F5A8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alchemical_crypt;
  const poisonHex = resolveHex(accentColor, pal.poison);

  const S = scaleVal;
  const plinthW = (ventWidth + (hasSideCanisters ? 0.34 : 0.14)) * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.92 * S;
  const chamberW = ventWidth * 0.80 * S;
  const chamberH = 0.26 * S;
  const chamberD = 0.72 * S;
  const chamberY = plinthH - 0.012 * S + chamberH * 0.5;
  const chamberTopY = plinthH - 0.012 * S + chamberH;
  const grateW = chamberW - 0.036 * S;
  const grateD = chamberD - 0.036 * S;
  const grateThick = 0.044 * S;
  const lidHingeY = chamberTopY + 0.008 * S;
  const lidHingeZ = -grateD * 0.5;
  const rCanister = 0.088 * S;
  const canisterH = 0.30 * S;
  const rGauge = 0.068 * S;
  const rPipe = 0.022 * S;
  const rRivet = 0.012 * S;
  const smoothVal = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD,
    chamberW, chamberH, chamberD, chamberY, chamberTopY,
    grateW, grateD, grateThick, lidHingeY, lidHingeZ,
    rCanister, canisterH, rGauge, rPipe, rRivet, smoothVal,
    hasSideCanisters
  });

  const matStone = makeMat('mat_vent_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_vent_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_vent_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSludge = makeMat('mat_vent_sludge', 'primary_surface', {
    color: pal.sludge, roughness: 0.28, metalness: 0.08
  });
  const matGlass = makeMat('mat_vent_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
  });
  const matPoison = makeMat('mat_vent_poison_core', 'emissive_core', {
    color: poisonHex, roughness: 0.16, metalness: 0.10,
    emissive: poisonHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: poisonHex, dayEmissiveIntensity: 0.28,
    nightEmissive: poisonHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matWarningDecal = makeCanvasDecal('mat_vent_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A30';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C89B48';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#39FF14';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.22, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1B241E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.22 - 7, h * 0.46, 5, 0, Math.PI * 2);
    ctx2d.arc(w * 0.22 + 7, h * 0.46, 5, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E8D59E';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOXIC VENT', w * 0.62, h * 0.52, w * 0.54);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });

  const matGaugeDecal = makeCanvasDecal('mat_vent_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#EFE6CE';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#363D47';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, Math.PI * 0.75, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D9383A';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, Math.PI * 1.85, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#24292F';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.46);
    ctx2d.stroke();
    ctx2d.fillStyle = '#C89B48';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#24292F';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + rad * 0.54, rad * 0.8);
  }, { width: 256, height: 256, roughness: 0.22, metalness: 0.12, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alchemical_crypt;
    const pHex = rHex(applied.accentColor, p.poison);
    if (matByName.mat_vent_stone) matByName.mat_vent_stone.color.set(p.stone);
    if (matByName.mat_vent_iron) matByName.mat_vent_iron.color.set(p.iron);
    if (matByName.mat_vent_brass) matByName.mat_vent_brass.color.set(p.brass);
    if (matByName.mat_vent_sludge) matByName.mat_vent_sludge.color.set(p.sludge);
    if (matByName.mat_vent_glass) matByName.mat_vent_glass.color.set(p.glass);
    if (matByName.mat_vent_poison_core) {
      matByName.mat_vent_poison_core.color.set(pHex);
      setDayEmissive(matByName.mat_vent_poison_core, pHex, 0.28);
      setNightEmissive(matByName.mat_vent_poison_core, pHex, 1.45);
    }
  });

  // 1. Stepped Stone Plinth & Hollow Vent Chamber
  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.smoothVal, 0.94)
  );
  const plinthMesh = markNamedPart(makeMesh('vent_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const chamberGeo = makeRecessedPanel(
    L.chamberW, L.chamberH, L.chamberD,
    0.072 * S, L.chamberH * 0.76, 0.018 * S,
    { upAxis: '+y' }
  );
  const chamberMesh = markNamedPart(makeMesh('vent_chamber_body', chamberGeo, matStone));
  chamberMesh.position.set(0, L.chamberY, 0);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  // Corner Iron Buttress Clamps & Brass Rivets
  const clampGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.072 * S, L.chamberH + 0.018 * S, 0.072 * S, 0.012 * S, 1, 3.0)
  );
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const clampMesh = makeMesh(`vent_corner_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matIron);
      clampMesh.position.set(
        sx * (L.chamberW * 0.5 - 0.016 * S),
        L.chamberY + 0.004 * S,
        sz * (L.chamberD * 0.5 - 0.016 * S)
      );
      animGroup.add(clampMesh);

      const rivet = makeMesh(`vent_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(
        sx * (L.chamberW * 0.5 - 0.016 * S),
        L.chamberTopY + 0.014 * S,
        sz * (L.chamberD * 0.5 - 0.016 * S)
      );
      animGroup.add(rivet);
    }
  }
  clampGeo.dispose();

  // 2. Interior Toxic Sludge Pool, Glowing Bubbles & Diffuser Nozzles
  const poolFloorY = L.chamberTopY - L.chamberH * 0.70;
  const poolGeo = makeSmoothBlob(L.chamberW * 0.28, {
    wSeg: 14, hSeg: 8, amp: 0.06, freq: 3.4, scaleX: 1.25, scaleY: 0.16, scaleZ: 0.92, seed: 19
  });
  const poolMesh = markNamedPart(makeMesh('vent_toxic_pool', poolGeo, matSludge));
  poolMesh.position.set(0, poolFloorY + 0.018 * S, 0);
  animGroup.add(poolMesh);
  poolGeo.dispose();

  const nozzleProfile = [
    [0, 0],
    [0.056 * S, 0],
    [0.048 * S, 0.022 * S],
    [0.032 * S, 0.075 * S],
    [0.042 * S, 0.095 * S],
    [0, 0.095 * S]
  ];
  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile(nozzleProfile, 12));
  for (const [nIdx, nx] of [[1, -L.chamberW * 0.18], [2, L.chamberW * 0.18]]) {
    const nozzle = makeMesh(`vent_diffuser_nozzle_${nIdx}`, nozzleGeo, matBrass);
    nozzle.position.set(nx, poolFloorY + 0.008 * S, -0.04 * S);
    animGroup.add(nozzle);

    const nozzleGlow = makeMesh(`vent_nozzle_glow_${nIdx}`, new THREE.SphereGeometry(0.026 * S, 10, 8), matPoison, false);
    nozzleGlow.position.set(nx, poolFloorY + 0.098 * S, -0.04 * S);
    animGroup.add(nozzleGlow);
  }
  nozzleGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
  for (const [bIdx, bx, bz, bScale] of [
    [1, -0.05, 0.11, 1.05],
    [2, 0.14, 0.08, 0.78],
    [3, -0.17, -0.10, 0.85]
  ]) {
    const bubble = makeMesh(`vent_toxic_bubble_${bIdx}`, bubbleGeo, matPoison, false);
    bubble.scale.set(bScale, bScale * 0.78, bScale);
    bubble.position.set(bx * S, poolFloorY + 0.032 * S, bz * S);
    animGroup.add(bubble);
  }
  bubbleGeo.dispose();

  // 3. Front Trigger Housing, Arcane Rune & Warning Plaque (+Z Hero Face)
  const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.14 * S, 0.055 * S],
      [0.14 * S, 0.055 * S],
      [0.11 * S, -0.055 * S],
      [-0.11 * S, -0.055 * S]
    ],
    0.048 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const triggerHousing = markNamedPart(makeMesh('vent_front_trigger_housing', triggerGeo, matIron));
  triggerHousing.position.set(0, L.plinthH * 0.56, L.plinthD * 0.5 + 0.012 * S);
  animGroup.add(triggerHousing);
  triggerGeo.dispose();

  const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const triggerRune = markNamedPart(makeMesh('vent_trigger_rune', runeGeo, matPoison, false));
  triggerRune.scale.set(1.2, 0.82, 0.55);
  triggerRune.position.set(0, L.plinthH * 0.56, L.plinthD * 0.5 + 0.042 * S);
  animGroup.add(triggerRune);
  runeGeo.dispose();

  mountSurfaceDecal('vent_warning_plaque', chamberMesh, matWarningDecal, [0.28 * S, 0.098 * S], {
    face: '+z',
    offsetUV: [0, -0.005 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Rear Exhaust Manifold, Valve Wheel & Hinge Knuckles (-Z Back-3/4 Polish)
  const rearManifoldGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.chamberW * 0.56, L.chamberH * 0.62, 0.09 * S, 0.016 * S, 1, 2.8)
  );
  const rearManifold = markNamedPart(makeMesh('vent_rear_manifold', rearManifoldGeo, matIron));
  rearManifold.position.set(0, L.chamberY - 0.02 * S, -L.chamberD * 0.5 - 0.032 * S);
  animGroup.add(rearManifold);
  rearManifoldGeo.dispose();

  const valveRing = makeMesh('vent_rear_valve_wheel', new THREE.TorusGeometry(0.058 * S, 0.011 * S, 8, 16), matBrass);
  valveRing.position.set(0, L.chamberY - 0.015 * S, -L.chamberD * 0.5 - 0.092 * S);
  animGroup.add(valveRing);
  const valveStem = makeStrutBetween(
    'vent_rear_valve_stem',
    [0, L.chamberY - 0.015 * S, -L.chamberD * 0.5 - 0.04 * S],
    [0, L.chamberY - 0.015 * S, -L.chamberD * 0.5 - 0.092 * S],
    0.014 * S, matIron, { embed: 0.012 * S, parent: animGroup }
  );
  valveStem.castShadow = true;

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  for (const [kTag, kx] of [['l', -L.grateW * 0.30], ['r', L.grateW * 0.30]]) {
    const knuckle = makeMesh(`vent_hinge_knuckle_${kTag}`, knuckleGeo, matBrass);
    knuckle.position.set(kx, L.lidHingeY - 0.012 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 5. Hinged Iron Vent Grate Lid (Zeroed Rest Pose: lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.18, 0, 0] });

  const railThick = 0.058 * S;
  const fbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW, L.grateThick, railThick, 0.010 * S, 1, 3.0));
  const rearRail = markNamedPart(makeMesh('vent_grate_rail_rear', fbRailGeo, matIron));
  rearRail.position.set(0, L.grateThick * 0.5, railThick * 0.5);
  lidOffset.add(rearRail);

  const frontRail = markNamedPart(makeMesh('vent_grate_rail_front', fbRailGeo, matIron));
  frontRail.position.set(0, L.grateThick * 0.5, L.grateD - railThick * 0.5);
  lidOffset.add(frontRail);
  fbRailGeo.dispose();

  const sideSpanD = L.grateD - railThick * 2 + 0.008 * S;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, L.grateThick - 0.008 * S, sideSpanD, 0.009 * S, 1, 3.0));
  for (const [sTag, sx] of [['l', -(L.grateW * 0.5 - railThick * 0.5)], ['r', L.grateW * 0.5 - railThick * 0.5]]) {
    const sRail = makeMesh(`vent_grate_rail_${sTag}`, sideRailGeo, matIron);
    sRail.position.set(sx, L.grateThick * 0.5, L.grateD * 0.5);
    lidOffset.add(sRail);
  }
  sideRailGeo.dispose();

  const slatCount = 5;
  const slatSpanW = L.grateW - railThick * 2 + 0.016 * S;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatSpanW, 0.020 * S, 0.044 * S, 0.005 * S, 1, 3.0));
  for (let i = 0; i < slatCount; i++) {
    const t = (i + 0.5) / slatCount;
    const sz = railThick + t * (L.grateD - railThick * 2);
    const slat = makeMesh(`vent_grate_slat_${i + 1}`, slatGeo, matIron);
    slat.position.set(0, L.grateThick * 0.48, sz);
    slat.rotation.x = 0.34;
    lidOffset.add(slat);
  }
  slatGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, L.grateD - 0.024 * S, 0.005 * S, 1, 3.0));
  for (const [stTag, stx] of [['l', -L.grateW * 0.24], ['r', L.grateW * 0.24]]) {
    const strap = makeMesh(`vent_grate_strap_${stTag}`, strapGeo, matBrass);
    strap.position.set(stx, L.grateThick + 0.006 * S, L.grateD * 0.5);
    lidOffset.add(strap);

    const strapRivetF = makeMesh(`vent_grate_rivet_${stTag}_f`, rivetGeo, matBrass);
    strapRivetF.position.set(stx, L.grateThick + 0.016 * S, L.grateD - 0.045 * S);
    lidOffset.add(strapRivetF);

    const strapRivetB = makeMesh(`vent_grate_rivet_${stTag}_b`, rivetGeo, matBrass);
    strapRivetB.position.set(stx, L.grateThick + 0.016 * S, 0.045 * S);
    lidOffset.add(strapRivetB);
  }
  strapGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.022 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const grateHandle = markNamedPart(makeMesh('vent_grate_handle', handleBarGeo, matBrass));
  grateHandle.position.set(0, L.grateThick * 0.56, L.grateD + 0.018 * S);
  lidOffset.add(grateHandle);
  handleBarGeo.dispose();

  // 6. Side Release Lever (Zeroed Rest Pose: lever_pivot -> lever_pull_offset)
  const leverBaseX = L.chamberW * 0.5 + 0.042 * S;
  const leverBaseY = L.plinthH + 0.055 * S;
  const leverBaseZ = L.chamberD * 0.26;
  const leverHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.11 * S, 0.012 * S, 1, 2.8));
  const leverHousing = makeMesh('vent_lever_bracket', leverHousingGeo, matIron);
  leverHousing.position.set(leverBaseX - 0.014 * S, leverBaseY - 0.018 * S, leverBaseZ);
  animGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverBaseX + 0.016 * S, leverBaseY, leverBaseZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [(openAmount - 0.5) * 0.92, 0, 0] });

  const leverShaft = makeStrutBetween(
    'vent_lever_arm',
    [0, 0, 0],
    [0.018 * S, 0.19 * S, 0],
    0.013 * S, matIron, { embed: 0.010 * S, parent: leverOffset }
  );
  leverShaft.castShadow = true;

  const knobProfile = [
    [0, 0],
    [0.022 * S, 0.006 * S],
    [0.032 * S, 0.026 * S],
    [0.026 * S, 0.048 * S],
    [0, 0.054 * S]
  ];
  const leverKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile(knobProfile, 12));
  const leverKnob = markNamedPart(makeMesh('vent_lever_knob', leverKnobGeo, matBrass));
  leverKnob.position.set(0.018 * S, 0.175 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 7. Structure Knob: Pressurized Glass Poison Canister & Pressure Gauge Assembly
  if (L.hasSideCanisters) {
    const canX = -(L.chamberW * 0.5 + L.rCanister + 0.032 * S);
    const canZ = -0.04 * S;
    const canBaseY = L.plinthH - 0.010 * S;

    const capProfile = [
      [0, 0],
      [L.rCanister * 1.14, 0],
      [L.rCanister * 1.14, 0.036 * S],
      [L.rCanister * 0.96, 0.052 * S],
      [0, 0.052 * S]
    ];
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(capProfile, 14));
    const canBotCap = markNamedPart(makeMesh('vent_canister_cap_bot', capGeo, matBrass));
    canBotCap.position.set(canX, canBaseY, canZ);
    animGroup.add(canBotCap);

    const canTopCap = markNamedPart(makeMesh('vent_canister_cap_top', capGeo, matBrass));
    canTopCap.rotation.z = Math.PI;
    canTopCap.position.set(canX, canBaseY + L.canisterH + 0.052 * S, canZ);
    animGroup.add(canTopCap);
    capGeo.dispose();

    const rFluid = L.rCanister - 0.018 * S;
    const fluidGeo = new THREE.CylinderGeometry(rFluid, rFluid, L.canisterH * 0.78, 14);
    const fluidMesh = markNamedPart(makeMesh('vent_canister_fluid', fluidGeo, matPoison, false));
    fluidMesh.position.set(canX, canBaseY + 0.044 * S + L.canisterH * 0.39, canZ);
    animGroup.add(fluidMesh);
    fluidGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(L.rCanister, L.rCanister, L.canisterH, 16);
    const glassMesh = markNamedPart(makeMesh('vent_canister_glass', glassGeo, matGlass, false));
    glassMesh.position.set(canX, canBaseY + 0.026 * S + L.canisterH * 0.5, canZ);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    for (let c = 0; c < 3; c++) {
      const ang = (c / 3) * Math.PI * 2 + 0.5;
      const sx = canX + Math.cos(ang) * (L.rCanister + 0.010 * S);
      const sz = canZ + Math.sin(ang) * (L.rCanister + 0.010 * S);
      makeStrutBetween(
        `vent_canister_cage_${c + 1}`,
        [sx, canBaseY + 0.020 * S, sz],
        [sx, canBaseY + L.canisterH + 0.032 * S, sz],
        0.008 * S, matIron, { embed: 0.012 * S, parent: animGroup }
      );
    }

    const pipeLeftPts = [
      [canX, canBaseY + L.canisterH + 0.036 * S, canZ],
      [canX, canBaseY + L.canisterH + 0.095 * S, canZ],
      [canX + 0.065 * S, canBaseY + L.canisterH + 0.085 * S, canZ],
      [-(L.chamberW * 0.5 - 0.025 * S), L.chamberY + 0.055 * S, canZ]
    ];
    const pipeLeftGeo = makeTaperedTube(pipeLeftPts, L.rPipe, 14, 8, { capEnds: true });
    const pipeLeftMesh = markNamedPart(makeMesh('vent_feed_pipe_l', pipeLeftGeo, matBrass));
    animGroup.add(pipeLeftMesh);
    pipeLeftGeo.dispose();

    // Right-Side Pressure Drum & Dial Gauge
    const gaugeX = L.chamberW * 0.5 + L.rGauge + 0.038 * S;
    const gaugeZ = -0.16 * S;
    const drumProfile = [
      [0, 0],
      [L.rGauge * 1.05, 0],
      [L.rGauge * 1.05, 0.16 * S],
      [L.rGauge * 0.88, 0.185 * S],
      [0, 0.185 * S]
    ];
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile(drumProfile, 14));
    const drumMesh = markNamedPart(makeMesh('vent_pressure_drum', drumGeo, matIron));
    drumMesh.position.set(gaugeX, canBaseY, gaugeZ);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    const bezelProfile = [
      [0, 0],
      [L.rGauge * 0.92, 0],
      [L.rGauge * 0.92, 0.028 * S],
      [L.rGauge * 0.80, 0.034 * S],
      [0, 0.034 * S]
    ];
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile(bezelProfile, 16));
    const gaugeBezel = markNamedPart(makeMesh('vent_pressure_gauge', bezelGeo, matBrass));
    gaugeBezel.rotation.x = Math.PI * 0.5;
    gaugeBezel.position.set(gaugeX, canBaseY + 0.11 * S, gaugeZ + L.rGauge * 0.96);
    animGroup.add(gaugeBezel);
    bezelGeo.dispose();

    const dialDiam = L.rGauge * 1.48;
    mountSurfaceDecal('vent_gauge_dial', gaugeBezel, matGaugeDecal, [dialDiam, dialDiam], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const pipeRightPts = [
      [gaugeX, canBaseY + 0.175 * S, gaugeZ],
      [gaugeX, canBaseY + 0.225 * S, gaugeZ],
      [L.chamberW * 0.5 - 0.025 * S, L.chamberY + 0.04 * S, gaugeZ]
    ];
    const pipeRightGeo = makeTaperedTube(pipeRightPts, L.rPipe * 0.88, 10, 8, { capEnds: true });
    const pipeRightMesh = makeMesh('vent_feed_pipe_r', pipeRightGeo, matBrass);
    animGroup.add(pipeRightMesh);
    pipeRightGeo.dispose();
  }

  rivetGeo.dispose();

  // Subtle organic micro-tilt on a few stone chips / pebbles around plinth base for diorama polish
  const pebbleGeo = makeFaceted(makeSmoothBlob(0.036 * S, { wSeg: 6, hSeg: 5, amp: 0.18, freq: 2.5, scaleX: 1.2, scaleY: 0.55, scaleZ: 0.9, seed: 31 }));
  for (const [pIdx, px, pz] of [
    [1, -L.plinthW * 0.44, L.plinthD * 0.46],
    [2, L.plinthW * 0.43, -L.plinthD * 0.44]
  ]) {
    const pebble = makeMesh(`vent_base_stone_${pIdx}`, pebbleGeo, matStone);
    pebble.position.set(px, 0.016 * S, pz);
    pebble.rotation.set(0, (rand() - 0.5) * 1.4, 0);
    animGroup.add(pebble);
  }
  pebbleGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.chamberY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.grateThick + 0.014 * S, L.grateD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH * 0.56, L.plinthD * 0.5 + 0.055 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_poison_vent_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_poison_vent_lid',
    type: 'box',
    parentNode: lidOffset,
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