// Asset: wood_carving_tools | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan hinged wood carving tool chest with turned-handle chisels, gouges, sloyd knife, mallet & whetstone.

export const meta = {
  id: 'wood_carving_tools',
  name: 'Wood Carving Tools Kit',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'woodworking', 'carving', 'chisel', 'mallet', 'tools', 'artisan', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside carving chest cavity for additional chisels, wood blocks, or craft items',
    slot_1: 'Front accessory bay inside the chest for small carving knives or oil vials',
    top_stack: 'Top center of closed lid for stacking blueprints, timber blanks, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'oak_iron', 'ebony_copper']
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.64,
      max: 1.00,
      step: 0.04
    },
    toolCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasMalletAndStone: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.8,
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut & Brass Master Kit',
      values: { colorway: 'walnut_brass', caseWidth: 0.80, toolCount: 5, hasMalletAndStone: true, openAmount: 0.8, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Field Chisel Box',
      values: { colorway: 'oak_iron', caseWidth: 0.64, toolCount: 3, hasMalletAndStone: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Ebony Sculptor Set',
      values: { colorway: 'ebony_copper', caseWidth: 1.00, toolCount: 6, hasMalletAndStone: true, openAmount: 0.9, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Late-Night Workshop Kit',
      values: { colorway: 'ebony_copper', caseWidth: 0.84, toolCount: 5, hasMalletAndStone: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Oak Bench Tray',
      values: { colorway: 'oak_iron', caseWidth: 0.92, toolCount: 4, hasMalletAndStone: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'carpenter_workbench',
    'wooden_sculpture_blank',
    'hand_saw_rack',
    'brass_workshop_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
    makeDiamondBlade, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'oak_iron', 'ebony_copper'], 'walnut_brass');
  const caseWidth = clamp(options.caseWidth, 0.64, 1.00, 0.80);
  const toolCount = clampInt(options.toolCount, 3, 6, 5);
  const hasMalletAndStone = options.hasMalletAndStone !== undefined ? Boolean(options.hasMalletAndStone) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.8);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, caseWidth, toolCount, hasMalletAndStone, openAmount, nightMode, scale: scaleVal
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
    walnut_brass: {
      wood: '#7A4B2A',
      handleWood: '#B57B48',
      malletWood: '#9C6B3F',
      hardware: '#D4A24C',
      iron: '#3E4652',
      steel: '#C4CFD9',
      felt: '#8F2D38',
      leather: '#5A3A22',
      stoneDark: '#59616E',
      stoneLight: '#B8B09E',
      shaving: '#E2C285',
      gem: '#FF9E2C'
    },
    oak_iron: {
      wood: '#9C6B3F',
      handleWood: '#C9965E',
      malletWood: '#825530',
      hardware: '#8B96A4',
      iron: '#323842',
      steel: '#CED8E2',
      felt: '#2F5E45',
      leather: '#4E331F',
      stoneDark: '#4F5763',
      stoneLight: '#C5BDAA',
      shaving: '#EAD09B',
      gem: '#00E5FF'
    },
    ebony_copper: {
      wood: '#45352E',
      handleWood: '#A8623B',
      malletWood: '#7E4D31',
      hardware: '#C97B4B',
      iron: '#2B3038',
      steel: '#BCC8D4',
      felt: '#2D4875',
      leather: '#3E271A',
      stoneDark: '#4B525C',
      stoneLight: '#B6B1A6',
      shaving: '#D9B477',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;

  const S = scaleVal;
  const boxW = caseWidth * S;
  const boxH = 0.21 * S;
  const boxD = 0.44 * S;
  const footH = 0.032 * S;
  const wallThick = 0.040 * S;
  const cavityDepth = boxH * 0.72;
  const cavityFloorY = footH + boxH - cavityDepth;
  const lidH = 0.085 * S;
  const archH = 0.068 * S;
  const lidHingeY = footH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const innerW = boxW - wallThick * 2 - 0.016 * S;
  const innerD = boxD - wallThick * 2 - 0.016 * S;
  const rHandle = 0.020 * S;
  const rFerrule = 0.014 * S;
  const rMalletHead = 0.048 * S;
  const malletH = 0.27 * S;
  const stoneW = 0.105 * S;
  const stoneD = 0.215 * S;
  const stoneH = 0.052 * S;
  const malletX = boxW * 0.5 + 0.125 * S;
  const malletZ = -0.095 * S;
  const stoneX = boxW * 0.5 + 0.140 * S;
  const stoneZ = 0.115 * S;

  const L = strictLayout({
    S, boxW, boxH, boxD, footH, wallThick, cavityDepth, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, innerW, innerD,
    rHandle, rFerrule, rMalletHead, malletH,
    stoneW, stoneD, stoneH, malletX, malletZ, stoneX, stoneZ
  });

  const smooth = roleProfile ? roleProfile.smoothness : 2.35;
  const matWood = makeMat('mat_case_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matHandleWood = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.handleWood, roughness: 0.66, metalness: 0.03
  });
  const matMalletWood = makeMat('mat_mallet_wood', 'wood_natural', {
    color: pal.malletWood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matHardware = makeMat('mat_case_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_case_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_chisel_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFelt = makeMat('mat_tray_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_strap_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
  });
  const matStoneDark = makeMat('mat_whetstone_coarse', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.88, metalness: 0.02
  });
  const matStoneLight = makeMat('mat_whetstone_fine', 'stone_mineral', {
    color: pal.stoneLight, roughness: 0.80, metalness: 0.02
  });
  const matShaving = makeMat('mat_wood_shaving', 'wood_natural', {
    color: pal.shaving, roughness: 0.78, metalness: 0.0
  });
  const matGem = makeMat('mat_clasp_gem', 'emissive_core', {
    color: pal.gem, roughness: 0.12, metalness: 0.16,
    emissive: pal.gem, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: pal.gem, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.gem, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    if (matByName.mat_case_wood) matByName.mat_case_wood.color.set(p.wood);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.handleWood);
    if (matByName.mat_mallet_wood) matByName.mat_mallet_wood.color.set(p.malletWood);
    if (matByName.mat_case_hardware) matByName.mat_case_hardware.color.set(p.hardware);
    if (matByName.mat_case_iron) matByName.mat_case_iron.color.set(p.iron);
    if (matByName.mat_chisel_steel) matByName.mat_chisel_steel.color.set(p.steel);
    if (matByName.mat_tray_felt) matByName.mat_tray_felt.color.set(p.felt);
    if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.leather);
    if (matByName.mat_whetstone_coarse) matByName.mat_whetstone_coarse.color.set(p.stoneDark);
    if (matByName.mat_whetstone_fine) matByName.mat_whetstone_fine.color.set(p.stoneLight);
    if (matByName.mat_wood_shaving) matByName.mat_wood_shaving.color.set(p.shaving);
    if (matByName.mat_clasp_gem) {
      matByName.mat_clasp_gem.color.set(p.gem);
      setDayEmissive(matByName.mat_clasp_gem, p.gem, 0.18);
      setNightEmissive(matByName.mat_clasp_gem, p.gem, 1.35);
    }
  });

  // 1. Hollow Artisan Wood Tool Box Base
  const baseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallThick, L.cavityDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('tool_case_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.footH + 0.008 * S, 0.085 * S, 0.012 * S, 2, smooth));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.boxH + 0.010 * S, 0.044 * S, 0.009 * S, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.boxW * 0.5 - 0.048 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.boxD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const corner = makeMesh(`case_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matHardware);
      corner.position.set(sx * (L.boxW * 0.5 - 0.012 * S), L.footH + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.012 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`case_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
      rivet.position.set(sx * (L.boxW * 0.5 - 0.010 * S), L.footH + L.boxH * 0.78, sz * (L.boxD * 0.5 + 0.011 * S));
      animGroup.add(rivet);
    }

    const sideHandle = makeMesh(`case_side_handle_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.038 * S, 0.009 * S, 8, 14), matIron);
    sideHandle.rotation.y = Math.PI * 0.5;
    sideHandle.position.set(sx * (L.boxW * 0.5 + 0.010 * S), L.footH + L.boxH * 0.52, 0);
    animGroup.add(sideHandle);
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Rear Brass Hinge Knuckles (back_34 detail)
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.026 * S, 0.007 * S, 2, smooth));
  for (const [hIdx, hx] of [[-L.boxW * 0.28], [L.boxW * 0.28]].map((v, i) => [i + 1, v[0]])) {
    const hinge = makeMesh(`case_rear_hinge_${hIdx}`, hingeGeo, matHardware);
    hinge.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // Front Brass Clasp & Glowing Workshop Affordance Gem
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.056 * S, 0.040 * S], [0.056 * S, 0.040 * S], [0.046 * S, -0.048 * S], [0, -0.068 * S], [-0.046 * S, -0.048 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const claspMesh = markNamedPart(makeMesh('case_front_clasp', claspGeo, matHardware));
  claspMesh.position.set(0, L.lidHingeY - 0.038 * S, L.boxD * 0.5 + 0.006 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
  const gemMesh = markNamedPart(makeMesh('case_clasp_gem', gemGeo, matGem, false));
  gemMesh.position.set(0, L.lidHingeY - 0.036 * S, L.boxD * 0.5 + 0.020 * S);
  animGroup.add(gemMesh);
  gemGeo.dispose();

  // Front Maker's Guild Brass Plaque Decal
  const matPlaqueDecal = makeCanvasDecal('mat_carve_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332214';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F2CA6B';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F6DFA0';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CARVE TOOLS', w * 0.5, h * 0.52, w - 64);
  }, { width: 320, height: 112, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('case_front_plaque', baseMesh, matPlaqueDecal, [0.23 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, -0.048 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Interior Felt Liner & Twin Chisel-Rest Rails
  const linerH = 0.012 * S;
  const linerGeo = makeRoundedBox(L.innerW, linerH, L.innerD, 0.004 * S, 1, 2.2);
  const linerMesh = markNamedPart(makeMesh('tray_felt_liner', linerGeo, matFelt));
  linerMesh.position.set(0, L.cavityFloorY + linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const railH = 0.026 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.012 * S, railH, 0.026 * S, 0.006 * S, 2, smooth));
  const railZPositions = [-L.innerD * 0.26, L.innerD * 0.22];
  for (const [rIdx, rz] of railZPositions.entries()) {
    const rail = makeMesh(`chisel_rest_rail_${rIdx + 1}`, railGeo, matWood);
    rail.position.set(0, L.cavityFloorY + linerH + railH * 0.5 - 0.004 * S, rz);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // 3. Sculpted Wood Carving Chisels, Gouges & Sloyd Knife Array
  const handlePts = [
    [0, -0.068 * S],
    [0.011 * S, -0.064 * S],
    [0.019 * S, -0.042 * S],
    [L.rHandle, -0.012 * S],
    [0.017 * S, 0.024 * S],
    [0.013 * S, 0.052 * S],
    [0.012 * S, 0.066 * S],
    [0, 0.068 * S]
  ];
  const handleGeo = makeLatheProfile(handlePts, 10);
  const ferrulePts = [
    [0, -0.012 * S],
    [L.rFerrule, -0.011 * S],
    [L.rFerrule * 0.94, 0.011 * S],
    [0, 0.012 * S]
  ];
  const ferruleGeo = makeLatheProfile(ferrulePts, 10);

  const flatBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.013 * S, 0], [0.013 * S, 0], [0.016 * S, 0.115 * S], [-0.016 * S, 0.115 * S]],
    0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  const skewBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.011 * S, 0], [0.011 * S, 0], [0.015 * S, 0.122 * S], [-0.014 * S, 0.098 * S]],
    0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  const vBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.009 * S, 0], [0.009 * S, 0], [0.012 * S, 0.092 * S], [0, 0.118 * S], [-0.012 * S, 0.092 * S]],
    0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.0015 * S, bevelSegments: 1 }
  ));
  const gougeBladeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.028 * S, 0.116 * S, 0.005 * S, 0.012 * S, 0.002 * S, { segX: 8, segY: 6 }));
  const knifeBladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.105 * S, 0.011 * S, 0.015 * S, 0.005 * S, 0.72));

  const toolSpanW = L.innerW - 0.08 * S;
  const toolY = L.cavityFloorY + linerH + railH + L.rHandle * 0.72;
  const toolProfiles = ['flat_chisel', 'u_gouge', 'v_parting', 'skew_chisel', 'sloyd_knife', 'spoon_gouge'];

  for (let i = 0; i < toolCount; i++) {
    const frac = toolCount === 1 ? 0.5 : i / (toolCount - 1);
    const tx = -toolSpanW * 0.5 + frac * toolSpanW;
    const toolKind = toolProfiles[i % toolProfiles.length];
    const toolGrp = makeGroup(`carve_tool_${i + 1}_${toolKind}`);
    toolGrp.position.set(tx, toolY, -0.010 * S);
    toolGrp.rotation.y = (rand() - 0.5) * 0.04;
    animGroup.add(toolGrp);

    const handleMesh = markNamedPart(makeMesh(`tool_${i + 1}_handle`, handleGeo, matHandleWood));
    handleMesh.rotation.x = Math.PI * 0.5;
    handleMesh.position.set(0, 0, -0.066 * S);
    toolGrp.add(handleMesh);

    const ferruleMesh = makeMesh(`tool_${i + 1}_ferrule`, ferruleGeo, matHardware);
    ferruleMesh.rotation.x = Math.PI * 0.5;
    ferruleMesh.position.set(0, 0, 0.004 * S);
    toolGrp.add(ferruleMesh);

    if (toolKind === 'flat_chisel') {
      const blade = makeMesh(`tool_${i + 1}_blade`, flatBladeGeo, matSteel);
      blade.rotation.x = Math.PI * 0.5;
      blade.position.set(0, 0, 0.012 * S);
      toolGrp.add(blade);
    } else if (toolKind === 'u_gouge' || toolKind === 'spoon_gouge') {
      const blade = makeMesh(`tool_${i + 1}_blade`, gougeBladeGeo, matSteel);
      blade.rotation.x = Math.PI * 0.5;
      blade.position.set(0, 0.003 * S, 0.070 * S);
      toolGrp.add(blade);
    } else if (toolKind === 'v_parting') {
      const blade = makeMesh(`tool_${i + 1}_blade`, vBladeGeo, matSteel);
      blade.rotation.x = Math.PI * 0.5;
      blade.position.set(0, 0, 0.012 * S);
      toolGrp.add(blade);
    } else if (toolKind === 'skew_chisel') {
      const blade = makeMesh(`tool_${i + 1}_blade`, skewBladeGeo, matSteel);
      blade.rotation.x = Math.PI * 0.5;
      blade.position.set(0, 0, 0.012 * S);
      toolGrp.add(blade);
    } else {
      const blade = makeMesh(`tool_${i + 1}_blade`, knifeBladeGeo, matSteel);
      blade.rotation.x = Math.PI * 0.5;
      blade.rotation.z = Math.PI * 0.5;
      blade.position.set(0, 0, 0.012 * S);
      toolGrp.add(blade);
    }
  }
  handleGeo.dispose();
  ferruleGeo.dispose();
  flatBladeGeo.dispose();
  skewBladeGeo.dispose();
  vBladeGeo.dispose();
  gougeBladeGeo.dispose();
  knifeBladeGeo.dispose();

  // 4. Hinged Hollow Vaulted Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.boxW, L.boxW * 1.01, L.lidH, L.boxD, L.boxD * 1.01, L.archH, {
    hollow: true, wallThickness: 0.030 * S
  });
  const lidMesh = markNamedPart(makeMesh('tool_case_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.056 * S, 0.058 * S, L.lidH + 0.012 * S, L.boxD + 0.018 * S, L.boxD + 0.020 * S, L.archH + 0.010 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const [sIdx, sx] of [[-L.boxW * 0.28], [L.boxW * 0.28]].map((v, i) => [i + 1, v[0]])) {
    const strap = makeMesh(`lid_brass_strap_${sIdx}`, strapGeo, matHardware);
    strap.position.set(sx, L.lidH * 0.5, L.boxD * 0.5);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.072 * S, 0.020 * S, 0.007 * S, 2, smooth));
  const haspMesh = makeMesh('lid_front_hasp', haspGeo, matHardware);
  haspMesh.position.set(0, -0.008 * S, L.boxD + 0.012 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // Top Leather-Wrapped Carrying Handle on Lid
  const topHandleY = L.lidH + L.archH - 0.004 * S;
  const topHandleGeo = makeTaperedTube([
    [-0.105 * S, topHandleY, L.boxD * 0.5],
    [-0.088 * S, topHandleY + 0.048 * S, L.boxD * 0.5],
    [0, topHandleY + 0.056 * S, L.boxD * 0.5],
    [0.088 * S, topHandleY + 0.048 * S, L.boxD * 0.5],
    [0.105 * S, topHandleY, L.boxD * 0.5]
  ], 0.013 * S, 16, 8, { profile: 'strap', aspect: 0.72, normalHint: [0, 1, 0] });
  const topHandleMesh = markNamedPart(makeMesh('lid_carry_handle', topHandleGeo, matLeather));
  lidOffset.add(topHandleMesh);
  topHandleGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.020 * S, 0.036 * S, 0.005 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    const brk = makeMesh(`lid_handle_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matHardware);
    brk.position.set(sx * 0.105 * S, topHandleY + 0.004 * S, L.boxD * 0.5);
    lidOffset.add(brk);
  }
  bracketGeo.dispose();

  // 5. Companion Carver's Mallet, Dual-Grit Whetstone & Curled Wood Shavings (Right Floor Cluster)
  if (hasMalletAndStone) {
    // Upright Round Carver's Mallet (flat-bottom resting cleanly on y = 0)
    const malletGrp = makeGroup('carvers_mallet');
    malletGrp.position.set(L.malletX, 0, L.malletZ);
    malletGrp.rotation.y = -0.35;
    animGroup.add(malletGrp);

    const malletHeadPts = [
      [0, 0],
      [L.rMalletHead * 0.88, 0],
      [L.rMalletHead, 0.018 * S],
      [L.rMalletHead * 0.96, 0.075 * S],
      [L.rMalletHead * 0.82, 0.118 * S],
      [0.022 * S, 0.125 * S],
      [0, 0.125 * S]
    ];
    const malletHeadGeo = makeLatheProfile(malletHeadPts, 14);
    const malletHead = markNamedPart(makeMesh('mallet_head', malletHeadGeo, matMalletWood));
    malletGrp.add(malletHead);
    malletHeadGeo.dispose();

    const malletRingPts = [
      [0, 0.118 * S],
      [0.024 * S, 0.118 * S],
      [0.024 * S, 0.136 * S],
      [0, 0.136 * S]
    ];
    const malletRingGeo = makeLatheProfile(malletRingPts, 12);
    const malletRing = makeMesh('mallet_brass_collar', malletRingGeo, matHardware);
    malletGrp.add(malletRing);
    malletRingGeo.dispose();

    const malletGripPts = [
      [0, 0.130 * S],
      [0.017 * S, 0.132 * S],
      [0.014 * S, 0.175 * S],
      [0.019 * S, 0.228 * S],
      [0.021 * S, 0.256 * S],
      [0.012 * S, L.malletH],
      [0, L.malletH]
    ];
    const malletGripGeo = makeLatheProfile(malletGripPts, 12);
    const malletGrip = makeMesh('mallet_handle', malletGripGeo, matHandleWood);
    malletGrp.add(malletGrip);
    malletGripGeo.dispose();

    // Dual-Grit Sharpening Whetstone in Hardwood Base
    const stoneGrp = makeGroup('sharpening_whetstone');
    stoneGrp.position.set(L.stoneX, 0, L.stoneZ);
    stoneGrp.rotation.y = 0.22;
    animGroup.add(stoneGrp);

    const holderH = 0.020 * S;
    const holderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stoneW + 0.018 * S, holderH, L.stoneD + 0.018 * S, 0.006 * S, 2, smooth));
    const holderMesh = markNamedPart(makeMesh('whetstone_base', holderGeo, matWood));
    holderMesh.position.set(0, holderH * 0.5, 0);
    stoneGrp.add(holderMesh);
    holderGeo.dispose();

    const coarseH = 0.018 * S;
    const coarseGeo = makeRoundedBox(L.stoneW, coarseH, L.stoneD, 0.004 * S, 1, 2.5);
    const coarseMesh = makeMesh('whetstone_coarse_layer', coarseGeo, matStoneDark);
    coarseMesh.position.set(0, holderH + coarseH * 0.5 - 0.002 * S, 0);
    stoneGrp.add(coarseMesh);
    coarseGeo.dispose();

    const fineH = 0.016 * S;
    const fineGeo = makeRoundedBox(L.stoneW - 0.006 * S, fineH, L.stoneD - 0.006 * S, 0.004 * S, 1, 2.5);
    const fineMesh = markNamedPart(makeMesh('whetstone_fine_layer', fineGeo, matStoneLight));
    fineMesh.position.set(0, holderH + coarseH + fineH * 0.5 - 0.004 * S, 0);
    stoneGrp.add(fineMesh);
    fineGeo.dispose();

    // Curled Wood Shavings on Floor
    const curlPts = [
      [-0.032 * S, 0.005 * S, 0],
      [-0.012 * S, 0.009 * S, 0.018 * S],
      [0.014 * S, 0.014 * S, 0.012 * S],
      [0.022 * S, 0.016 * S, -0.010 * S],
      [0.006 * S, 0.012 * S, -0.016 * S]
    ];
    const curlGeo = makeTaperedTube(curlPts, [0.004 * S, 0.008 * S, 0.009 * S, 0.007 * S, 0.003 * S], 14, 6, {
      profile: 'ribbon', aspect: 0.32, normalHint: [0, 1, 0]
    });
    for (const [cIdx, cx, cz, ry] of [
      [1, L.boxW * 0.24, L.boxD * 0.5 + 0.055 * S, 0.45],
      [2, L.boxW * 0.46, L.boxD * 0.5 + 0.075 * S, -1.15]
    ]) {
      const curl = makeMesh(`wood_shaving_${cIdx}`, curlGeo, matShaving);
      curl.position.set(cx, 0, cz);
      curl.rotation.y = ry;
      animGroup.add(curl);
    }
    curlGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + linerH + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.cavityFloorY + linerH + 0.024 * S, L.innerD * 0.36], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_wood_carving_tools',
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