// Asset: portable_camp_stove | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Dual-burner clam-shell camp stove with hinged windscreen lid, brass manifold, fuel canister, and enamel kettle.
// Rig: hinge_mechanism (lid_pivot, dial_l_pivot, dial_r_pivot) | Align: bottom-only

export const meta = {
  id: 'portable_camp_stove',
  name: 'Portable Camp Stove',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'heat_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'stove', 'cooking', 'camp', 'prop', 'portable'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Primary burner grate center for kettles, skillets, or camp pots',
    slot_1: 'Secondary right burner grate center on dual-burner configurations',
    top_stack: 'Top center of closed lid for stacking camp tins, lanterns, or small gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forest_enamel',
      options: ['forest_enamel', 'canyon_amber', 'alpine_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoveWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.46,
      max: 0.78,
      step: 0.04
    },
    hasKettleAndCanister: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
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
      label: 'Forest Camp Stove',
      values: {
        colorway: 'forest_enamel',
        accentColor: '',
        stoveWidth: 0.62,
        hasKettleAndCanister: true,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Packed Single-Burner',
      values: {
        colorway: 'alpine_slate',
        accentColor: '',
        stoveWidth: 0.46,
        hasKettleAndCanister: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Expedition Base Stove',
      values: {
        colorway: 'canyon_amber',
        accentColor: '',
        stoveWidth: 0.78,
        hasKettleAndCanister: true,
        openAmount: 1.0,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Campfire Brew',
      values: {
        colorway: 'forest_enamel',
        accentColor: '#FF9E2C',
        stoveWidth: 0.66,
        hasKettleAndCanister: true,
        openAmount: 0.9,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Canyon Open Grill',
      values: {
        colorway: 'canyon_amber',
        accentColor: '#00E5FF',
        stoveWidth: 0.58,
        hasKettleAndCanister: false,
        openAmount: 0.75,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'camp_enamel_mug',
    'folding_camp_chair',
    'brass_camp_lantern',
    'insulated_cooler_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forest_enamel', 'canyon_amber', 'alpine_slate'], 'forest_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoveWidth = clamp(options.stoveWidth, 0.46, 0.78, 0.62);
  const hasKettleAndCanister = options.hasKettleAndCanister !== undefined ? Boolean(options.hasKettleAndCanister) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stoveWidth, hasKettleAndCanister, openAmount, nightMode, scale: scaleVal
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
    forest_enamel: {
      enamel: '#2F6F4E',
      canister: '#C94438',
      kettle: '#F6EEDF',
      kettleRim: '#2C4257',
      rubber: '#2B3038',
      steel: '#BCC7D2',
      iron: '#3B424C',
      brass: '#D4A24C',
      wood: '#8D5B34',
      flame: '#29B6F6'
    },
    canyon_amber: {
      enamel: '#C8642E',
      canister: '#356E4C',
      kettle: '#FFF5E1',
      kettleRim: '#8C3B24',
      rubber: '#2E2A27',
      steel: '#C4CCD4',
      iron: '#3D3B3A',
      brass: '#E0AC48',
      wood: '#7A4A28',
      flame: '#FF9E2C'
    },
    alpine_slate: {
      enamel: '#495C70',
      canister: '#D67C2B',
      kettle: '#E8F0F6',
      kettleRim: '#2E3B4A',
      rubber: '#252A30',
      steel: '#C8D3DE',
      iron: '#353C46',
      brass: '#CFA052',
      wood: '#946640',
      flame: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forest_enamel;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const smooth = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.35);
  const bodyW = stoveWidth * S;
  const bodyD = 0.36 * S;
  const bodyH = 0.145 * S;
  const footH = 0.028 * S;
  const deckY = footH + bodyH;
  const recessDepth = 0.056 * S;
  const panFloorY = deckY - recessDepth;
  const lidH = 0.068 * S;
  const lidHingeZ = -bodyD * 0.5 + 0.014 * S;
  const burnerCount = stoveWidth >= 0.54 ? 2 : 1;
  const burnerSpanX = burnerCount === 2 ? bodyW * 0.255 : 0;
  const rBurner = 0.056 * S;
  const grateY = deckY - 0.012 * S;
  const grateTopY = grateY + 0.010 * S;
  const rCanister = 0.062 * S;
  const canisterH = 0.215 * S;
  const canisterX = bodyW * 0.5 + rCanister + 0.044 * S;
  const canisterZ = 0.015 * S;
  const rKettle = 0.088 * S;
  const kettleH = 0.155 * S;
  const kettleOnGrate = hasKettleAndCanister && openAmount >= 0.55;
  const kettleGroundX = -(bodyW * 0.5 + rKettle + 0.045 * S);

  const L = strictLayout({
    S, smooth, bodyW, bodyD, bodyH, footH, deckY, recessDepth, panFloorY,
    lidH, lidHingeZ, burnerCount, burnerSpanX, rBurner, grateY, grateTopY,
    rCanister, canisterH, canisterX, canisterZ, rKettle, kettleH, kettleGroundX
  });

  const matEnamel = makeMat('mat_stove_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.42, metalness: 0.08,
    clearcoat: 0.35, clearcoatRoughness: 0.22, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_stove_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_stove_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_stove_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.48, metalness: 0.50, hdrMetalness: 0.82
  });
  const matBrass = makeMat('mat_stove_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matCanister = makeMat('mat_stove_canister', 'cloth_accent', {
    color: pal.canister, roughness: 0.46, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines'
  });
  const matKettle = makeMat('mat_stove_kettle', 'secondary_trim', {
    color: pal.kettle, roughness: 0.36, metalness: 0.06,
    clearcoat: 0.40, clearcoatRoughness: 0.18
  });
  const matKettleRim = makeMat('mat_stove_kettle_rim', 'secondary_trim', {
    color: pal.kettleRim, roughness: 0.38, metalness: 0.10
  });
  const matWood = makeMat('mat_stove_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matFlame = makeMat('mat_stove_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.14,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forest_enamel;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_stove_enamel) matByName.mat_stove_enamel.color.set(p.enamel);
    if (matByName.mat_stove_rubber) matByName.mat_stove_rubber.color.set(p.rubber);
    if (matByName.mat_stove_steel) matByName.mat_stove_steel.color.set(p.steel);
    if (matByName.mat_stove_iron) matByName.mat_stove_iron.color.set(p.iron);
    if (matByName.mat_stove_brass) matByName.mat_stove_brass.color.set(p.brass);
    if (matByName.mat_stove_canister) matByName.mat_stove_canister.color.set(p.canister);
    if (matByName.mat_stove_kettle) matByName.mat_stove_kettle.color.set(p.kettle);
    if (matByName.mat_stove_kettle_rim) matByName.mat_stove_kettle_rim.color.set(p.kettleRim);
    if (matByName.mat_stove_wood) matByName.mat_stove_wood.color.set(p.wood);
    if (matByName.mat_stove_flame) {
      matByName.mat_stove_flame.color.set(fHex);
      setDayEmissive(matByName.mat_stove_flame, fHex, 0.14);
      setNightEmissive(matByName.mat_stove_flame, fHex, 1.45);
    }
  });

  // 1. Primary Stove Chassis (True Hollow Cavity via upAxis: '+y')
  const baseGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.032 * S, L.recessDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('stove_base', baseGeo, matEnamel));
  baseMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const dripPanGeo = makeRoundedBox(L.bodyW - 0.072 * S, 0.008 * S, L.bodyD - 0.072 * S, 0.004 * S, 1, L.smooth);
  const dripPan = markNamedPart(makeMesh('stove_drip_pan', dripPanGeo, matSteel));
  dripPan.position.set(0, L.panFloorY + 0.008 * S, 0);
  animGroup.add(dripPan);
  dripPanGeo.dispose();

  // 4 Chunky Anti-Slip Rubber Feet + Corner Bumper Rivets
  const footGeo = makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.068 * S, 0.014 * S, 2, L.smooth);
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stove_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.056 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.bodyD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const rivet = makeMesh(`stove_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.bodyW * 0.5 - 0.022 * S), L.footH + L.bodyH * 0.78, sz * (L.bodyD * 0.5 + 0.003 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  rivetGeo.dispose();

  // 2. Front Control Fascia, Rotary Valve Dials, Piezo Igniter & Carry Handle
  const fasciaW = L.bodyW * 0.72;
  const fasciaH = 0.058 * S;
  const fasciaD = 0.022 * S;
  const fasciaY = L.footH + L.bodyH * 0.56;
  const fasciaZ = L.bodyD * 0.5 + 0.006 * S;
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW, fasciaH, fasciaD, 0.008 * S, 2, L.smooth));
  const fasciaMesh = markNamedPart(makeMesh('stove_control_fascia', fasciaGeo, matIron));
  fasciaMesh.position.set(0, fasciaY, fasciaZ);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const dialXs = L.burnerCount === 2 ? [-L.burnerSpanX * 0.92, L.burnerSpanX * 0.92] : [-L.bodyW * 0.16];
  const collarGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.008 * S], [0.018 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const knobGeo = makeLatheProfile([
    [0, 0], [0.019 * S, 0], [0.021 * S, 0.018 * S], [0.017 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const pointerGeo = makeRoundedBox(0.006 * S, 0.028 * S, 0.008 * S, 0.002 * S, 1, 2.4);

  for (const [idx, dx] of dialXs.entries()) {
    const sideTag = idx === 0 ? 'l' : 'r';
    const collar = makeMesh(`stove_dial_collar_${sideTag}`, collarGeo, matBrass);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(dx, fasciaY, fasciaZ + fasciaD * 0.5 - 0.002 * S);
    animGroup.add(collar);

    const dialPivot = markNamedPart(mountPivotAtLocal(`dial_${sideTag}_pivot`, animGroup, [dx, fasciaY, fasciaZ + fasciaD * 0.5 + 0.006 * S], {
      role: 'control_dial',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-135, 135] }
    }));
    const dialOffset = makeOffsetGroup(dialPivot, `dial_${sideTag}_offset`, { rot: [0, 0, nightMode ? -0.65 : 0.0] });
    const knob = makeMesh(`stove_dial_knob_${sideTag}`, knobGeo, matRubber);
    knob.rotation.x = Math.PI / 2;
    dialOffset.add(knob);

    const ptr = makeMesh(`stove_dial_pointer_${sideTag}`, pointerGeo, matBrass);
    ptr.position.set(0, 0.004 * S, 0.024 * S);
    dialOffset.add(ptr);
  }
  collarGeo.dispose();
  knobGeo.dispose();
  pointerGeo.dispose();

  // Piezo Igniter Button + Glowing Status Jewel
  const piezoX = L.burnerCount === 2 ? 0 : L.bodyW * 0.14;
  const piezoHousingGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.012 * S], [0.011 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const piezoHousing = makeMesh('stove_piezo_housing', piezoHousingGeo, matBrass);
  piezoHousing.rotation.x = Math.PI / 2;
  piezoHousing.position.set(piezoX, fasciaY, fasciaZ + fasciaD * 0.5 - 0.002 * S);
  animGroup.add(piezoHousing);
  piezoHousingGeo.dispose();

  const piezoBtnGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.3);
  const piezoBtn = makeMesh('stove_piezo_button', piezoBtnGeo, matCanister);
  piezoBtn.position.set(piezoX, fasciaY, fasciaZ + fasciaD * 0.5 + 0.014 * S);
  animGroup.add(piezoBtn);
  piezoBtnGeo.dispose();

  const pilotJewel = makeMesh('stove_pilot_indicator', new THREE.SphereGeometry(0.008 * S, 10, 8), matFlame, false);
  pilotJewel.position.set(piezoX + 0.032 * S, fasciaY, fasciaZ + fasciaD * 0.5 + 0.004 * S);
  animGroup.add(pilotJewel);

  // Front Portable Carry Handle
  const handleY = L.footH + L.bodyH * 0.24;
  const handleSpan = 0.072 * S;
  const handleZ = L.bodyD * 0.5;
  const handlePts = [
    [-handleSpan, handleY, handleZ - 0.008 * S],
    [-handleSpan, handleY, handleZ + 0.036 * S],
    [-handleSpan * 0.55, handleY, handleZ + 0.044 * S],
    [handleSpan * 0.55, handleY, handleZ + 0.044 * S],
    [handleSpan, handleY, handleZ + 0.036 * S],
    [handleSpan, handleY, handleZ - 0.008 * S]
  ];
  const handleBarGeo = makeTaperedTube(handlePts, 0.0065 * S, 16, 8);
  const handleBar = markNamedPart(makeMesh('stove_carry_handle', handleBarGeo, matSteel));
  animGroup.add(handleBar);
  handleBarGeo.dispose();

  const handleGripGeo = makeRoundedBox(handleSpan * 1.15, 0.022 * S, 0.024 * S, 0.009 * S, 2, 2.3);
  const handleGrip = makeMesh('stove_handle_grip', handleGripGeo, matRubber);
  handleGrip.position.set(0, handleY, handleZ + 0.043 * S);
  animGroup.add(handleGrip);
  handleGripGeo.dispose();

  // Front Brand Badge Decal
  const matFrontBadge = makeCanvasDecal('mat_stove_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6EEDF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRAIL-MATE', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('CAMP STOVE 200', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('stove_front_badge', baseMesh, matFrontBadge, [0.16 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0, 0.044 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3. Back-3/4 Polish: Rear Hinges, Louver Ribs, Brass Side Clasps & Spec Plate
  const hingeGeo = makeLatheProfile([
    [0, -0.026 * S], [0.011 * S, -0.026 * S], [0.011 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);
  for (const [hIdx, hx] of [[1, -L.bodyW * 0.32], [2, L.bodyW * 0.32]]) {
    const hinge = makeMesh(`stove_rear_hinge_${hIdx}`, hingeGeo, matBrass);
    hinge.rotation.z = Math.PI / 2;
    hinge.position.set(hx, L.deckY, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  const louverGeo = makeRoundedBox(0.095 * S, 0.011 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (let li = 0; li < 3; li++) {
      const louver = makeMesh(`stove_rear_louver_${sx > 0 ? 'l' : 'r'}_${li + 1}`, louverGeo, matIron);
      louver.position.set(sx * L.bodyW * 0.27, L.footH + 0.045 * S + li * 0.026 * S, -L.bodyD * 0.5 - 0.004 * S);
      animGroup.add(louver);
    }
  }
  louverGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.052 * S, 0.032 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const clasp = makeMesh(`stove_side_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
    clasp.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.footH + L.bodyH * 0.72, 0.04 * S);
    animGroup.add(clasp);
  }
  claspGeo.dispose();

  const matRearSpec = makeCanvasDecal('mat_stove_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#BCC7D2';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OUTDOOR USE ONLY', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#E6EEF5';
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('10,000 BTU · LPG', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('stove_rear_spec_plate', baseMesh, matRearSpec, [0.15 * S, 0.056 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Burners, Flame Rings & Cast-Iron Cooking Grate (Top-Down Polish)
  const burnerXs = L.burnerCount === 2 ? [-L.burnerSpanX, L.burnerSpanX] : [0];
  const burnerBowlGeo = makeLatheProfile([
    [0, 0], [L.rBurner * 0.55, 0], [L.rBurner * 0.85, 0.014 * S],
    [L.rBurner * 0.96, 0.028 * S], [L.rBurner * 0.72, 0.032 * S], [0, 0.032 * S]
  ], 16);
  const burnerCapGeo = makeLatheProfile([
    [0, 0], [L.rBurner * 0.76, 0], [L.rBurner * 0.78, 0.008 * S], [L.rBurner * 0.52, 0.013 * S], [0, 0.013 * S]
  ], 16);
  const flameRingGeo = new THREE.TorusGeometry(L.rBurner * 0.76, 0.0075 * S, 8, 18);

  for (const [bIdx, bx] of burnerXs.entries()) {
    const bowl = markNamedPart(makeMesh(`stove_burner_${bIdx + 1}`, burnerBowlGeo, matSteel));
    bowl.position.set(bx, L.panFloorY + 0.008 * S, 0);
    animGroup.add(bowl);

    const cap = makeMesh(`stove_burner_cap_${bIdx + 1}`, burnerCapGeo, matIron);
    cap.position.set(bx, L.panFloorY + 0.036 * S, 0);
    animGroup.add(cap);

    const flameRing = markNamedPart(makeMesh(`stove_flame_ring_${bIdx + 1}`, flameRingGeo, matFlame, false));
    flameRing.rotation.x = Math.PI / 2;
    flameRing.position.set(bx, L.panFloorY + 0.044 * S, 0);
    animGroup.add(flameRing);
  }
  burnerBowlGeo.dispose();
  burnerCapGeo.dispose();
  flameRingGeo.dispose();

  // Cast-Iron Cooking Grate Frame + Offset Crossbars + Pot Prongs
  const grateW = L.bodyW - 0.084 * S;
  const grateD = L.bodyD - 0.088 * S;
  const grateLoopPts = [
    [-grateW * 0.5, L.grateY, -grateD * 0.5],
    [grateW * 0.5, L.grateY, -grateD * 0.5],
    [grateW * 0.5, L.grateY, grateD * 0.5],
    [-grateW * 0.5, L.grateY, grateD * 0.5]
  ];
  const grateFrameGeo = makeTaperedTube(grateLoopPts, 0.0068 * S, 24, 8, { closed: true });
  const grateFrame = markNamedPart(makeMesh('stove_grate_frame', grateFrameGeo, matIron));
  animGroup.add(grateFrame);
  grateFrameGeo.dispose();

  const xBarGeo = makeRoundedBox(grateW - 0.008 * S, 0.0085 * S, 0.009 * S, 0.003 * S, 1, 2.2);
  for (const [xi, zOff] of [[1, -grateD * 0.24], [2, grateD * 0.24]]) {
    const bar = makeMesh(`stove_grate_xbar_${xi}`, xBarGeo, matIron);
    bar.position.set(0, L.grateY - 0.002 * S, zOff);
    animGroup.add(bar);
  }
  xBarGeo.dispose();

  const zBarGeo = makeRoundedBox(0.009 * S, 0.0085 * S, grateD - 0.008 * S, 0.003 * S, 1, 2.2);
  const zBarXs = L.burnerCount === 2 ? [-grateW * 0.28, 0, grateW * 0.28] : [-grateW * 0.24, grateW * 0.24];
  for (const [zi, xOff] of zBarXs.entries()) {
    const bar = makeMesh(`stove_grate_zbar_${zi + 1}`, zBarGeo, matIron);
    bar.position.set(xOff, L.grateY + 0.004 * S, 0);
    animGroup.add(bar);
  }
  zBarGeo.dispose();

  const prongGeo = makeRoundedBox(0.044 * S, 0.010 * S, 0.009 * S, 0.003 * S, 1, 2.3);
  for (const [bIdx, bx] of burnerXs.entries()) {
    for (let pi = 0; pi < 4; pi++) {
      const ang = (pi * Math.PI) / 2 + Math.PI / 4;
      const prong = makeMesh(`stove_grate_prong_${bIdx + 1}_${pi + 1}`, prongGeo, matIron);
      prong.position.set(bx + Math.cos(ang) * L.rBurner * 1.15, L.grateY + 0.005 * S, Math.sin(ang) * L.rBurner * 1.15);
      prong.rotation.y = -ang;
      animGroup.add(prong);
    }
  }
  prongGeo.dispose();

  // 5. Hinged Clam-Shell Windscreen Lid (Zeroed Rest Pose + Hollow Cavity)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deckY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidGeo = makeRecessedPanel(L.bodyW, L.lidH, L.bodyD, 0.026 * S, L.lidH * 0.72, 0.014 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('stove_lid', lidGeo, matEnamel));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5 - 0.014 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Brushed Steel Heat-Reflector Liner inside Lid
  const linerGeo = makeRoundedBox(L.bodyW - 0.072 * S, 0.007 * S, L.bodyD - 0.072 * S, 0.003 * S, 1, 2.2);
  const liner = makeMesh('stove_lid_reflector', linerGeo, matSteel);
  liner.position.set(0, L.lidH * 0.72, L.bodyD * 0.5 - 0.014 * S);
  lidOffset.add(liner);
  linerGeo.dispose();

  // Top-Down Lid Stamped Ribs + Front Brass Catch Tongue
  const topRibGeo = makeRoundedBox(L.bodyW * 0.76, 0.010 * S, 0.020 * S, 0.004 * S, 1, 2.4);
  for (const [ri, rz] of [[1, L.bodyD * 0.28], [2, L.bodyD * 0.68]]) {
    const rib = makeMesh(`stove_lid_rib_${ri}`, topRibGeo, matEnamel);
    rib.position.set(0, L.lidH + 0.004 * S, rz);
    lidOffset.add(rib);
  }
  topRibGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const lidCatch = makeMesh('stove_lid_catch', catchGeo, matBrass);
  lidCatch.position.set(0, 0.006 * S, L.bodyD - 0.008 * S);
  lidOffset.add(lidCatch);
  catchGeo.dispose();

  // Deployable Brushed-Steel Side Wind-Baffles when lid is open
  if (openAmount >= 0.35) {
    const baffleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0], [L.bodyD * 0.76, 0], [L.bodyD * 0.62, L.bodyD * 0.42], [0.02 * S, L.bodyD * 0.48]
    ], 0.008 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const baffle = makeMesh(`stove_wind_baffle_${sx > 0 ? 'l' : 'r'}`, baffleGeo, matSteel);
      baffle.position.set(sx * (L.bodyW * 0.5 - 0.024 * S), 0.018 * S, 0.032 * S);
      baffle.rotation.x = Math.PI * 0.5;
      lidOffset.add(baffle);
    }
    baffleGeo.dispose();
  }

  // Top Lid Emblem Decal (Top-Down Polish)
  const matTopEmblem = makeCanvasDecal('mat_stove_top_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#243038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.64, h - 26);
    ctx2d.lineTo(w * 0.36, h - 26);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F6EEDF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BASECAMP', w * 0.5, h * 0.80, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('stove_top_emblem', lidMesh, matTopEmblem, [0.16 * S, 0.08 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  // 6. Hero Asymmetric Props: Propane Canister + Regulator Hose & Enamel Camp Kettle
  let canisterGroup = null;
  if (hasKettleAndCanister) {
    // Right-Side Brass Manifold Inlet Port
    const portGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0], [0.015 * S, 0.022 * S], [0.011 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const inletPort = makeMesh('stove_fuel_inlet', portGeo, matBrass);
    inletPort.rotation.z = -Math.PI / 2;
    inletPort.position.set(L.bodyW * 0.5 - 0.006 * S, L.footH + L.bodyH * 0.50, L.canisterZ);
    animGroup.add(inletPort);
    portGeo.dispose();

    // Propane Fuel Canister (Standing cleanly on y = 0 with sum-of-radii spacing)
    canisterGroup = makeGroup('stove_canister_group');
    canisterGroup.position.set(L.canisterX, 0, L.canisterZ);
    animGroup.add(canisterGroup);

    const canGeo = makeLatheProfile([
      [0, 0],
      [L.rCanister * 0.92, 0],
      [L.rCanister, 0.016 * S],
      [L.rCanister, L.canisterH * 0.72],
      [L.rCanister * 0.82, L.canisterH * 0.88],
      [L.rCanister * 0.36, L.canisterH * 0.96],
      [L.rCanister * 0.32, L.canisterH],
      [0, L.canisterH]
    ], 18);
    const canMesh = markNamedPart(makeMesh('stove_fuel_canister', canGeo, matCanister));
    canisterGroup.add(canMesh);
    canGeo.dispose();

    const canRingGeo = new THREE.TorusGeometry(L.rCanister * 0.96, 0.0055 * S, 8, 18);
    const canRing = makeMesh('stove_canister_seam_ring', canRingGeo, matSteel);
    canRing.rotation.x = Math.PI / 2;
    canRing.position.set(0, L.canisterH * 0.72, 0);
    canisterGroup.add(canRing);
    canRingGeo.dispose();

    const regGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.024 * S, 0.026 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]
    ], 14);
    const regulator = markNamedPart(makeMesh('stove_fuel_regulator', regGeo, matBrass));
    regulator.position.set(0, L.canisterH - 0.006 * S, 0);
    canisterGroup.add(regulator);
    regGeo.dispose();

    // Circular Pressure Gauge Dial Decal on Top of Regulator
    const matGaugeDial = makeCanvasDecal('mat_stove_pressure_gauge', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.44;
      ctx2d.fillStyle = '#F6F3E8';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2B3038';
      ctx2d.lineWidth = 6;
      ctx2d.stroke();
      ctx2d.strokeStyle = '#3B8C5A';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.72, Math.PI * 0.85, Math.PI * 1.75);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + r * 0.52, cy - r * 0.34);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2B3038';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.1 });
    mountSurfaceDecal('stove_gauge_dial', regulator, matGaugeDial, [0.028 * S, 0.028 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: canisterGroup
    });

    // Braided Fuel Hose bridging Regulator to Stove Inlet (embedded both ends)
    const hosePts = [
      [L.canisterX, L.canisterH + 0.012 * S, L.canisterZ],
      [L.canisterX - 0.042 * S, L.canisterH + 0.018 * S, L.canisterZ + 0.012 * S],
      [L.bodyW * 0.5 + 0.048 * S, L.footH + L.bodyH * 0.88, L.canisterZ + 0.014 * S],
      [L.bodyW * 0.5 + 0.022 * S, L.footH + L.bodyH * 0.52, L.canisterZ],
      [L.bodyW * 0.5 - 0.004 * S, L.footH + L.bodyH * 0.50, L.canisterZ]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.0075 * S, 18, 8);
    const hoseMesh = markNamedPart(makeMesh('stove_fuel_hose', hoseGeo, matRubber));
    animGroup.add(hoseMesh);
    hoseGeo.dispose();

    // Enamel Camp Kettle (On primary grate when lid open; neatly on ground beside stove when lid closed)
    const kettleGroup = makeGroup('stove_kettle_group');
    const kettleX = kettleOnGrate ? burnerXs[0] : L.kettleGroundX;
    const kettleY = kettleOnGrate ? L.grateTopY - 0.003 * S : 0;
    const kettleZ = kettleOnGrate ? 0 : 0.02 * S;
    kettleGroup.position.set(kettleX, kettleY, kettleZ);
    kettleGroup.rotation.y = 0.35;
    animGroup.add(kettleGroup);

    const kettleBodyGeo = makeLatheProfile([
      [0, 0],
      [L.rKettle * 0.88, 0],
      [L.rKettle, 0.024 * S],
      [L.rKettle * 0.95, L.kettleH * 0.52],
      [L.rKettle * 0.72, L.kettleH * 0.84],
      [L.rKettle * 0.64, L.kettleH * 0.88],
      [0, L.kettleH * 0.88]
    ], 18);
    const kettleBody = markNamedPart(makeMesh('stove_camp_kettle', kettleBodyGeo, matKettle));
    kettleGroup.add(kettleBody);
    kettleBodyGeo.dispose();

    const kettleLidGeo = makeLatheProfile([
      [0, 0], [L.rKettle * 0.68, 0], [L.rKettle * 0.64, 0.014 * S],
      [L.rKettle * 0.34, 0.026 * S], [0, 0.028 * S]
    ], 16);
    const kettleLid = makeMesh('stove_kettle_lid', kettleLidGeo, matKettleRim);
    kettleLid.position.set(0, L.kettleH * 0.86, 0);
    kettleGroup.add(kettleLid);
    kettleLidGeo.dispose();

    const kettleKnob = makeMesh('stove_kettle_knob', new THREE.SphereGeometry(0.015 * S, 10, 8), matWood);
    kettleKnob.position.set(0, L.kettleH * 0.86 + 0.036 * S, 0);
    kettleGroup.add(kettleKnob);

    // Gooseneck Pour Spout
    const spoutPts = [
      [L.rKettle * 0.72, L.kettleH * 0.30, 0],
      [L.rKettle * 1.18, L.kettleH * 0.52, 0],
      [L.rKettle * 1.32, L.kettleH * 0.82, 0],
      [L.rKettle * 1.46, L.kettleH * 0.88, 0]
    ];
    const spoutGeo = makeTaperedTube(spoutPts, [0.016 * S, 0.013 * S, 0.011 * S, 0.009 * S], 12, 8);
    const spout = makeMesh('stove_kettle_spout', spoutGeo, matKettleRim);
    kettleGroup.add(spout);
    spoutGeo.dispose();

    // Overhead Wire Bail Handle + Walnut Grip
    const bailPts = [
      [0, L.kettleH * 0.76, -L.rKettle * 0.76],
      [0, L.kettleH * 1.18, -L.rKettle * 0.62],
      [0, L.kettleH * 1.32, 0],
      [0, L.kettleH * 1.18, L.rKettle * 0.62],
      [0, L.kettleH * 0.76, L.rKettle * 0.76]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0045 * S, 14, 6);
    const bail = makeMesh('stove_kettle_bail', bailGeo, matSteel);
    kettleGroup.add(bail);
    bailGeo.dispose();

    const bailGripGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.056 * S, 0.007 * S, 2, 2.3);
    const bailGrip = makeMesh('stove_kettle_grip', bailGripGeo, matWood);
    bailGrip.position.set(0, L.kettleH * 1.32, 0);
    kettleGroup.add(bailGrip);
    bailGripGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [burnerXs[0], L.grateTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  if (L.burnerCount === 2) {
    addSocket('slot_1', animGroup, [burnerXs[1], L.grateTopY, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup', 'vfx_status']
    });
  }
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, L.bodyD * 0.5 - 0.014 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_stove_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (canisterGroup) {
    addAutoCollider(canisterGroup, {
      name: 'col_fuel_canister',
      type: 'capsule',
      parentNode: animGroup,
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