// Asset: heavy_canvas_duffel | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'heavy_canvas_duffel',
  name: 'Heavy Canvas Duffel',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'duffel', 'canvas', 'luggage', 'bag', 'prop', 'gear'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside duffel main compartment for packed supplies, rations, or gear pickups',
    top_stack: 'Top center of closed duffel lid for stacking bedrolls, hats, or small camp props',
    slot_1: 'Front strap utility point for clipping carabiners, camp lanterns, or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_expedition',
      options: ['olive_expedition', 'khaki_safari', 'navy_maritime']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    duffelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.02,
      step: 0.04
    },
    hasSidePouches: {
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
      label: 'Olive Expedition Duffel',
      values: { colorway: 'olive_expedition', accentColor: '', duffelLength: 0.78, hasSidePouches: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Safari Weekender',
      values: { colorway: 'khaki_safari', accentColor: '', duffelLength: 0.58, hasSidePouches: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Maritime Sea Bag',
      values: { colorway: 'navy_maritime', accentColor: '', duffelLength: 1.02, hasSidePouches: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Camp Beacon Duffel',
      values: { colorway: 'olive_expedition', accentColor: '#FF9E2C', duffelLength: 0.82, hasSidePouches: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Sleek Gear Roll',
      values: { colorway: 'khaki_safari', accentColor: '#00E5FF', duffelLength: 0.94, hasSidePouches: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_brass_lantern',
    'rolled_canvas_bedroll',
    'insulated_trail_canteen',
    'folding_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_expedition', 'khaki_safari', 'navy_maritime'], 'olive_expedition');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const duffelLength = clamp(options.duffelLength, 0.58, 1.02, 0.78);
  const hasSidePouches = options.hasSidePouches !== undefined ? Boolean(options.hasSidePouches) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, duffelLength, hasSidePouches, openAmount, nightMode, scale: scaleVal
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
    olive_expedition: {
      canvas: '#4F6344',
      canvasDark: '#3A4A32',
      leather: '#6E4528',
      brass: '#D4A24C',
      iron: '#3A414A',
      lining: '#C8A56E',
      blanket: '#C93B4B',
      tin: '#5C7A67',
      beacon: '#FF9E2C'
    },
    khaki_safari: {
      canvas: '#B79C72',
      canvasDark: '#8E754F',
      leather: '#5A361E',
      brass: '#DDA94B',
      iron: '#443C36',
      lining: '#5B6E4A',
      blanket: '#D96B27',
      tin: '#8B5A32',
      beacon: '#FF9E2C'
    },
    navy_maritime: {
      canvas: '#334E6E',
      canvasDark: '#243850',
      leather: '#7B4A28',
      brass: '#E0B24C',
      iron: '#343C47',
      lining: '#D8C8A8',
      blanket: '#D94444',
      tin: '#4E6B8A',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_expedition;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const bodyW = duffelLength * S;
  const bodyD = 0.38 * S;
  const bodyH = 0.25 * S;
  const skidH = 0.024 * S;
  const lidH = 0.095 * S;
  const archH = 0.085 * S;
  const wallThick = 0.032 * S;
  const lidHingeY = skidH + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const strapX = bodyW * 0.26;
  const pouchW = 0.068 * S;
  const innerW = bodyW - wallThick * 2.2;
  const innerD = bodyD - wallThick * 2.2;
  const cavityFloorY = skidH + bodyH * 0.22;
  const rRoll = 0.060 * S;
  const rCanteen = 0.044 * S;
  const rBeacon = 0.020 * S;

  const L = strictLayout({
    S, bodyW, bodyD, bodyH, skidH, lidH, archH, wallThick,
    lidHingeY, lidHingeZ, strapX, pouchW, innerW, innerD,
    cavityFloorY, rRoll, rCanteen, rBeacon
  });

  const matCanvas = makeMat('mat_duffel_canvas', 'primary_surface', {
    color: pal.canvas,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    weathering: roleProfile.weatheringPreset
  });
  const matCanvasDark = makeMat('mat_duffel_canvas_dark', 'cloth_accent', {
    color: pal.canvasDark,
    roughness: 0.85,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matLeather = makeMat('mat_duffel_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.70,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matBrass = makeMat('mat_duffel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_duffel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matLining = makeMat('mat_duffel_lining', 'cloth_accent', {
    color: pal.lining,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matBlanket = makeMat('mat_duffel_blanket', 'cloth_accent', {
    color: pal.blanket,
    roughness: 0.87,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matTin = makeMat('mat_duffel_tin', 'metal_hardware', {
    color: pal.tin,
    roughness: 0.38,
    metalness: 0.44,
    hdrMetalness: 0.72
  });
  const matBeacon = makeMat('mat_duffel_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_expedition;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_duffel_canvas) matByName.mat_duffel_canvas.color.set(p.canvas);
    if (matByName.mat_duffel_canvas_dark) matByName.mat_duffel_canvas_dark.color.set(p.canvasDark);
    if (matByName.mat_duffel_leather) matByName.mat_duffel_leather.color.set(p.leather);
    if (matByName.mat_duffel_brass) matByName.mat_duffel_brass.color.set(p.brass);
    if (matByName.mat_duffel_iron) matByName.mat_duffel_iron.color.set(p.iron);
    if (matByName.mat_duffel_lining) matByName.mat_duffel_lining.color.set(p.lining);
    if (matByName.mat_duffel_blanket) matByName.mat_duffel_blanket.color.set(p.blanket);
    if (matByName.mat_duffel_tin) matByName.mat_duffel_tin.color.set(p.tin);
    if (matByName.mat_duffel_beacon) {
      matByName.mat_duffel_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_duffel_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_duffel_beacon, bHex, 1.35);
    }
  });

  // Reinforced leather bottom pan + brass floor studs
  const panGeo = makeRoundedBox(L.bodyW * 1.015, L.skidH + 0.044 * S, L.bodyD * 1.015, 0.022 * S, {
    segments: 2, smoothness: 2.35, taper: 1.02
  });
  const panMesh = markNamedPart(makeMesh('duffel_leather_base', panGeo, matLeather));
  panMesh.position.set(0, L.skidH * 0.65 + 0.022 * S, 0);
  animGroup.add(panMesh);
  panGeo.dispose();

  const studGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.008 * S], [0.018 * S, L.skidH * 0.72], [0, L.skidH * 0.72]
  ], 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stud = makeMesh(`duffel_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
      stud.position.set(sx * (L.bodyW * 0.39), 0, sz * (L.bodyD * 0.34));
      animGroup.add(stud);
    }
  }
  studGeo.dispose();

  // Main hollow canvas tub
  const tubGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.bodyH * 0.78, 0.026 * S, { upAxis: '+y' });
  const tubMesh = markNamedPart(makeMesh('duffel_body', tubGeo, matCanvas));
  tubMesh.position.set(0, L.skidH + L.bodyH * 0.5, 0);
  animGroup.add(tubMesh);
  tubGeo.dispose();

  // Interior canvas lining floor
  const floorGeo = makeRoundedBox(L.innerW, 0.016 * S, L.innerD, 0.005 * S, 1, 2.6);
  const floorMesh = makeMesh('duffel_lining_floor', floorGeo, matLining);
  floorMesh.position.set(0, L.cavityFloorY + 0.008 * S, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  // Interior packed camp gear (rolled blanket, steel canteen, provision tin)
  const rollLen = L.innerW * 0.50;
  const rollGeo = makeLatheProfile([
    [0, -rollLen * 0.5],
    [L.rRoll * 0.92, -rollLen * 0.5],
    [L.rRoll, -rollLen * 0.44],
    [L.rRoll * 1.03, 0],
    [L.rRoll, rollLen * 0.44],
    [L.rRoll * 0.92, rollLen * 0.5],
    [0, rollLen * 0.5]
  ], 14);
  const rollMesh = markNamedPart(makeMesh('duffel_interior_blanket', rollGeo, matBlanket));
  rollMesh.rotation.z = -Math.PI * 0.5;
  rollMesh.rotation.y = (rand() - 0.5) * 0.06;
  rollMesh.position.set(-L.innerW * 0.21, L.cavityFloorY + 0.016 * S + L.rRoll, -0.015 * S);
  animGroup.add(rollMesh);
  rollGeo.dispose();

  const rollBandGeo = makeLatheProfile([
    [L.rRoll * 0.96, -0.014 * S],
    [L.rRoll * 1.09, -0.014 * S],
    [L.rRoll * 1.09, 0.014 * S],
    [L.rRoll * 0.96, 0.014 * S]
  ], 12);
  for (const [bIdx, bx] of [[1, -rollLen * 0.28], [2, rollLen * 0.28]]) {
    const rBand = makeMesh(`duffel_blanket_band_${bIdx}`, rollBandGeo, matLeather);
    rBand.rotation.z = -Math.PI * 0.5;
    rBand.position.set(-L.innerW * 0.21 + bx, L.cavityFloorY + 0.016 * S + L.rRoll, -0.015 * S);
    animGroup.add(rBand);
  }
  rollBandGeo.dispose();

  const canteenGeo = makeLatheProfile([
    [0, 0],
    [L.rCanteen * 0.88, 0],
    [L.rCanteen, 0.018 * S],
    [L.rCanteen, 0.125 * S],
    [L.rCanteen * 0.52, 0.155 * S],
    [L.rCanteen * 0.46, 0.175 * S],
    [0, 0.175 * S]
  ], 14);
  const canteen = markNamedPart(makeMesh('duffel_interior_canteen', canteenGeo, matTin));
  canteen.position.set(L.innerW * 0.25, L.cavityFloorY + 0.016 * S, 0.042 * S);
  canteen.rotation.z = (rand() - 0.5) * 0.06;
  animGroup.add(canteen);
  canteenGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [L.rCanteen * 0.54, 0], [L.rCanteen * 0.54, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const canteenCap = makeMesh('duffel_canteen_cap', capGeo, matBrass);
  canteenCap.position.set(L.innerW * 0.25, L.cavityFloorY + 0.016 * S + 0.172 * S, 0.042 * S);
  animGroup.add(canteenCap);
  capGeo.dispose();

  const tinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.075 * S, 0.095 * S, 0.010 * S, 1, 2.8));
  const tinBox = makeMesh('duffel_interior_tin', tinGeo, matBrass);
  tinBox.position.set(L.innerW * 0.24, L.cavityFloorY + 0.016 * S + 0.037 * S, -0.068 * S);
  tinBox.rotation.y = 0.08;
  animGroup.add(tinBox);
  tinGeo.dispose();

  // Twin wrap-around saddle-leather compression straps + front/back buckles & rivets
  const halfD = L.bodyD * 0.5 + 0.009 * S;
  const strapBotY = L.skidH * 0.55;
  const strapTopY = L.lidHingeY - 0.006 * S;
  const strapPts = [
    [0, strapTopY, halfD],
    [0, L.skidH + L.bodyH * 0.45, halfD + 0.002 * S],
    [0, strapBotY + 0.015 * S, halfD - 0.015 * S],
    [0, strapBotY, 0],
    [0, strapBotY + 0.015 * S, -halfD + 0.015 * S],
    [0, L.skidH + L.bodyH * 0.45, -halfD - 0.002 * S],
    [0, strapTopY, -halfD]
  ];
  const tubStrapGeo = makeTaperedTube(strapPts, 0.026 * S, 24, 8, {
    profile: 'strap', aspect: 0.34, normalHint: [0, 0, 1]
  });
  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, 0.026 * S], [0.034 * S, 0.026 * S], [0.034 * S, -0.026 * S], [-0.034 * S, -0.026 * S]],
    0.014 * S, 0.004 * S,
    {
      axis: 'z',
      cornerRadius: 0.006 * S,
      bevelSegments: 1,
      holes: [[[-0.020 * S, 0.014 * S], [0.020 * S, 0.014 * S], [0.020 * S, -0.014 * S], [-0.020 * S, -0.014 * S]]]
    }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const xPos = sx * L.strapX;
    const strap = markNamedPart(makeMesh(`duffel_strap_${sideTag}`, tubStrapGeo, matLeather));
    strap.position.set(xPos, 0, 0);
    animGroup.add(strap);

    const buckleF = makeMesh(`duffel_buckle_${sideTag}_f`, buckleGeo, matBrass);
    buckleF.position.set(xPos, L.lidHingeY - 0.052 * S, halfD + 0.008 * S);
    animGroup.add(buckleF);

    const buckleB = makeMesh(`duffel_buckle_${sideTag}_b`, buckleGeo, matBrass);
    buckleB.position.set(xPos, L.lidHingeY - 0.052 * S, -halfD - 0.008 * S);
    animGroup.add(buckleB);

    for (const [rIdx, rz] of [['f', halfD + 0.007 * S], ['b', -halfD - 0.007 * S]]) {
      const rivTop = makeMesh(`duffel_rivet_${sideTag}_${rIdx}_1`, rivetGeo, matBrass);
      rivTop.position.set(xPos, L.skidH + L.bodyH * 0.25, rz);
      animGroup.add(rivTop);
    }
  }
  tubStrapGeo.dispose();
  buckleGeo.dispose();

  // Front arching carry handle + padded grip wrap
  const handleSpan = L.strapX * 0.88;
  const frontHandlePts = [
    [-handleSpan, L.lidHingeY - 0.068 * S, L.bodyD * 0.5 + 0.006 * S],
    [-handleSpan * 0.72, L.lidHingeY + 0.018 * S, L.bodyD * 0.5 + 0.036 * S],
    [0, L.lidHingeY + 0.052 * S, L.bodyD * 0.5 + 0.046 * S],
    [handleSpan * 0.72, L.lidHingeY + 0.018 * S, L.bodyD * 0.5 + 0.036 * S],
    [handleSpan, L.lidHingeY - 0.068 * S, L.bodyD * 0.5 + 0.006 * S]
  ];
  const frontHandleGeo = makeTaperedTube(frontHandlePts, 0.014 * S, 20, 8, { profile: 'round' });
  const frontHandle = markNamedPart(makeMesh('duffel_handle_front', frontHandleGeo, matLeather));
  animGroup.add(frontHandle);
  frontHandleGeo.dispose();

  const gripLen = 0.12 * S;
  const gripWrapGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [0.022 * S, -gripLen * 0.5],
    [0.024 * S, 0],
    [0.022 * S, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], 12);
  const gripWrap = makeMesh('duffel_handle_grip_f', gripWrapGeo, matCanvasDark);
  gripWrap.rotation.z = -Math.PI * 0.5;
  gripWrap.position.set(0, L.lidHingeY + 0.048 * S, L.bodyD * 0.5 + 0.046 * S);
  animGroup.add(gripWrap);
  gripWrapGeo.dispose();

  // Back carry handle resting cleanly below hinge line (zero lid-sweep clipping)
  const backHandlePts = [
    [-handleSpan, L.lidHingeY - 0.068 * S, -L.bodyD * 0.5 - 0.006 * S],
    [-handleSpan * 0.65, L.lidHingeY - 0.135 * S, -L.bodyD * 0.5 - 0.026 * S],
    [0, L.lidHingeY - 0.155 * S, -L.bodyD * 0.5 - 0.030 * S],
    [handleSpan * 0.65, L.lidHingeY - 0.135 * S, -L.bodyD * 0.5 - 0.026 * S],
    [handleSpan, L.lidHingeY - 0.068 * S, -L.bodyD * 0.5 - 0.006 * S]
  ];
  const backHandleGeo = makeTaperedTube(backHandlePts, 0.013 * S, 18, 8, { profile: 'round' });
  const backHandle = markNamedPart(makeMesh('duffel_handle_back', backHandleGeo, matLeather));
  animGroup.add(backHandle);
  backHandleGeo.dispose();

  // End brass D-rings & leather anchor tabs (always present on -X / +X)
  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.064 * S, 0.056 * S, 0.006 * S, 1, 2.8));
  const dRingGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 14);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const endX = sx * (L.bodyW * 0.5 + (hasSidePouches ? L.pouchW - 0.012 * S : 0.002 * S));
    const tab = makeMesh(`duffel_end_tab_${sideTag}`, tabGeo, matLeather);
    tab.position.set(endX, L.lidHingeY - 0.042 * S, 0);
    animGroup.add(tab);

    const dRing = makeMesh(`duffel_dring_${sideTag}`, dRingGeo, matBrass);
    dRing.rotation.y = Math.PI * 0.5;
    dRing.position.set(endX + sx * 0.014 * S, L.lidHingeY - 0.064 * S, 0);
    animGroup.add(dRing);
  }
  tabGeo.dispose();
  dRingGeo.dispose();

  // Front expedition stencil patch decal
  const matStencilDecal = makeCanvasDecal('mat_duffel_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3526';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6D6B8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6D6B8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EXPEDITION', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('CAMP NO. 42', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.04 });
  mountSurfaceDecal('duffel_front_stencil', tubMesh, matStencilDecal, [0.19 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Asymmetric focal accent: clip-on camp trail beacon on front-right strap
  const beaconX = -L.strapX;
  const beaconY = L.lidHingeY - 0.115 * S;
  const beaconZ = halfD + 0.024 * S;
  const clipGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 12);
  const clipMesh = makeMesh('duffel_beacon_clip', clipGeo, matIron);
  clipMesh.position.set(beaconX, beaconY + 0.032 * S, beaconZ - 0.004 * S);
  animGroup.add(clipMesh);
  clipGeo.dispose();

  const beaconBodyGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 1.15, 0],
    [L.rBeacon * 1.15, 0.014 * S],
    [L.rBeacon * 0.92, 0.044 * S],
    [0, 0.044 * S]
  ], 12);
  const beaconBody = markNamedPart(makeMesh('duffel_beacon_housing', beaconBodyGeo, matIron));
  beaconBody.position.set(beaconX, beaconY - 0.018 * S, beaconZ);
  animGroup.add(beaconBody);
  beaconBodyGeo.dispose();

  const beaconLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.95, 0)));
  const beaconLens = markNamedPart(makeMesh('duffel_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(beaconX, beaconY - 0.022 * S, beaconZ + 0.004 * S);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // Optional structure: twin zippered end cargo pouches, front daisy-chain loops, and leather ID tag
  if (hasSidePouches) {
    const pouchGeo = makeRoundedBox(L.pouchW, L.bodyH * 0.72, L.bodyD * 0.72, 0.020 * S, {
      segments: 2, smoothness: 2.3, taper: 0.94
    });
    const pouchFlapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pouchW * 0.78, 0.024 * S, L.bodyD * 0.64, 0.006 * S, 1, 2.8));
    const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.032 * S, 0.014 * S, 0.003 * S, 1, 2.6));

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const px = sx * (L.bodyW * 0.5 + L.pouchW * 0.5 - 0.014 * S);
      const pouch = markNamedPart(makeMesh(`duffel_pouch_${sideTag}`, pouchGeo, matCanvasDark));
      pouch.position.set(px, L.skidH + L.bodyH * 0.44, 0);
      animGroup.add(pouch);

      const flap = makeMesh(`duffel_pouch_flap_${sideTag}`, pouchFlapGeo, matLeather);
      flap.position.set(px + sx * 0.006 * S, L.skidH + L.bodyH * 0.76, 0);
      animGroup.add(flap);

      const pull = makeMesh(`duffel_pouch_pull_${sideTag}`, pullGeo, matBrass);
      pull.position.set(px + sx * (L.pouchW * 0.42), L.skidH + L.bodyH * 0.64, L.bodyD * 0.16);
      animGroup.add(pull);
    }
    pouchGeo.dispose();
    pouchFlapGeo.dispose();
    pullGeo.dispose();

    const loopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    for (const [lIdx, lx] of [[1, -0.072 * S], [2, 0], [3, 0.072 * S]]) {
      const dLoop = makeMesh(`duffel_daisy_loop_${lIdx}`, loopGeo, matLeather);
      dLoop.position.set(lx, L.skidH + L.bodyH * 0.24, L.bodyD * 0.5 + 0.006 * S);
      animGroup.add(dLoop);
    }
    loopGeo.dispose();

    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.022 * S, 0.034 * S], [0.022 * S, 0.034 * S], [0.022 * S, -0.022 * S], [0, -0.038 * S], [-0.022 * S, -0.022 * S]],
      0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const idTag = markNamedPart(makeMesh('duffel_luggage_tag', tagGeo, matLeather));
    idTag.position.set(L.strapX, L.lidHingeY - 0.116 * S, halfD + 0.012 * S);
    idTag.rotation.z = 0.09;
    animGroup.add(idTag);
    tagGeo.dispose();
  }
  rivetGeo.dispose();

  // Hinged top canvas flap (zeroed lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.bodyW, L.bodyW * 0.96, L.lidH, L.bodyD, L.bodyD * 0.94, L.archH, {
    hollow: true, wallThickness: L.wallThick
  });
  const lidMesh = markNamedPart(makeMesh('duffel_lid', lidGeo, matCanvas));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin hollow leather straps arching over the vaulted lid
  const lidStrapGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.054 * S, 0.056 * S, L.lidH + 0.012 * S, L.bodyD + 0.018 * S, L.bodyD * 0.94 + 0.018 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const lidStrap = makeMesh(`duffel_lid_strap_${sideTag}`, lidStrapGeo, matLeather);
    lidStrap.position.set(sx * L.strapX, L.lidH * 0.5, L.bodyD * 0.5);
    lidOffset.add(lidStrap);
  }
  lidStrapGeo.dispose();

  // Top zipper storm-welt seam + twin brass zipper pulls
  const seamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.88, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const seamFront = makeMesh('duffel_zipper_welt', seamGeo, matCanvasDark);
  seamFront.position.set(0, 0.008 * S, L.bodyD + 0.004 * S);
  lidOffset.add(seamFront);
  seamGeo.dispose();

  const zipPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  for (const [zTag, zx] of [['l', 0.032 * S], ['r', -0.032 * S]]) {
    const zPull = makeMesh(`duffel_zipper_pull_${zTag}`, zipPullGeo, matBrass);
    zPull.position.set(zx, -0.014 * S, L.bodyD + 0.014 * S);
    lidOffset.add(zPull);
  }
  zipPullGeo.dispose();

  // Top crown leather grab handle (top-down silhouette focal detail)
  const topHandlePts = [
    [-L.bodyW * 0.18, L.lidH + L.archH - 0.014 * S, L.bodyD * 0.5],
    [-L.bodyW * 0.11, L.lidH + L.archH + 0.032 * S, L.bodyD * 0.5],
    [0, L.lidH + L.archH + 0.042 * S, L.bodyD * 0.5],
    [L.bodyW * 0.11, L.lidH + L.archH + 0.032 * S, L.bodyD * 0.5],
    [L.bodyW * 0.18, L.lidH + L.archH - 0.014 * S, L.bodyD * 0.5]
  ];
  const topHandleGeo = makeTaperedTube(topHandlePts, 0.012 * S, 16, 8, { profile: 'round' });
  const topHandle = markNamedPart(makeMesh('duffel_top_handle', topHandleGeo, matLeather));
  lidOffset.add(topHandle);
  topHandleGeo.dispose();

  // Strongly-bound sockets & physics collider
  addSocket('interior_socket', animGroup, [0, L.skidH + L.bodyH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.012 * S, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.skidH + L.bodyH * 0.24, L.bodyD * 0.5 + 0.018 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addAutoCollider(animGroup, {
    name: 'col_duffel_body',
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