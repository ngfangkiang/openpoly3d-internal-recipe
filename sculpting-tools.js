// Asset: sculpting_tools | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan studio sculpting tool caddy with hinged hollow lid, brass hardware, and procedural clay carving tools.
export const meta = {
  id: 'sculpting_tools',
  name: 'Artisan Sculpting Tools Kit',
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
  sceneTags: ['crafting', 'sculpting', 'tools', 'pottery', 'clay', 'studio', 'artisan', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the felt-lined tool tray for placing small clay figurines or pickups',
    slot_1: 'Right accessory bay for holding an extra sculpting tool or miniature prop',
    top_stack: 'Top outer crest of the hinged case lid for stacking sketchbooks or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_studio',
      options: ['walnut_studio', 'maple_ceramic', 'ebony_master']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.60,
      max: 0.98,
      step: 0.04
    },
    toolTier: {
      type: 'select',
      group: 'structure',
      default: 'full_kit',
      options: ['essential', 'full_kit', 'master_set']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Studio Full Kit',
      values: { colorway: 'walnut_studio', accentColor: '', caseWidth: 0.76, toolTier: 'full_kit', openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Maple Essential Set',
      values: { colorway: 'maple_ceramic', accentColor: '', caseWidth: 0.60, toolTier: 'essential', openAmount: 0.55, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Sculptor Workstation',
      values: { colorway: 'ebony_master', accentColor: '', caseWidth: 0.98, toolTier: 'master_set', openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Studio Lamp Kit',
      values: { colorway: 'ebony_master', accentColor: '#FF9E2C', caseWidth: 0.80, toolTier: 'full_kit', openAmount: 0.80, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Closed Travel Master Case',
      values: { colorway: 'maple_ceramic', accentColor: '#00E5FF', caseWidth: 0.88, toolTier: 'master_set', openAmount: 0.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pottery_kick_wheel',
    'terracotta_clay_bust',
    'wooden_sculpting_stand',
    'ceramic_glaze_jars'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_studio', 'maple_ceramic', 'ebony_master'], 'walnut_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.60, 0.98, 0.76);
  const toolTier = pick(options.toolTier, ['essential', 'full_kit', 'master_set'], 'full_kit');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, toolTier, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    walnut_studio: {
      wood: '#7A4E2D',
      handleWood: '#B98754',
      felt: '#3B6E5C',
      leather: '#5A3A22',
      brass: '#D4A24C',
      steel: '#BCC8D4',
      clay: '#C86D4B',
      ceramic: '#EDE3D2',
      sponge: '#DFB664',
      lamp: '#FF9E2C'
    },
    maple_ceramic: {
      wood: '#C2935E',
      handleWood: '#8E5A34',
      felt: '#2F5B84',
      leather: '#6D4228',
      brass: '#CFA049',
      steel: '#C2CDD8',
      clay: '#B86245',
      ceramic: '#8FD3F4',
      sponge: '#E3BE72',
      lamp: '#00E5FF'
    },
    ebony_master: {
      wood: '#3D3430',
      handleWood: '#A87344',
      felt: '#7E2F3D',
      leather: '#4A3122',
      brass: '#E2B454',
      steel: '#C8D3DF',
      clay: '#C96846',
      ceramic: '#FFF6E5',
      sponge: '#D8AE5C',
      lamp: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_studio;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const baseW = caseWidth * S;
  const baseH = 0.145 * S;
  const baseD = 0.44 * S;
  const footH = 0.022 * S;
  const wallT = 0.032 * S;
  const recessD = baseH * 0.72;
  const cavityFloorY = footH + baseH - recessD;
  const lidH = 0.068 * S;
  const archH = 0.042 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const divX = innerW * 0.22;
  const hasFullKit = toolTier === 'full_kit' || toolTier === 'master_set';
  const hasMasterSet = toolTier === 'master_set';
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, recessD, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, innerW, innerD, divX,
    hasFullKit, hasMasterSet, smooth
  });

  const matWood = makeMat('mat_case_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matHandleWood = makeMat('mat_tool_wood', 'wood_natural', {
    color: pal.handleWood, roughness: 0.74, metalness: 0.02
  });
  const matFelt = makeMat('mat_tray_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_strap_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_tool_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matClay = makeMat('mat_terracotta_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.86, metalness: 0.02
  });
  const matSponge = makeMat('mat_studio_sponge', 'organic_skin', {
    color: pal.sponge, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matCeramic = makeMat('mat_ceramic_cup', 'primary_surface', {
    color: pal.ceramic, roughness: 0.36, metalness: 0.04
  });
  const matLamp = makeMat('mat_studio_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.12,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.4 : 0.2,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.2,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_studio;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_case_wood) matByName.mat_case_wood.color.set(p.wood);
    if (matByName.mat_tool_wood) matByName.mat_tool_wood.color.set(p.handleWood);
    if (matByName.mat_tray_felt) matByName.mat_tray_felt.color.set(p.felt);
    if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.leather);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
    if (matByName.mat_tool_steel) matByName.mat_tool_steel.color.set(p.steel);
    if (matByName.mat_terracotta_clay) matByName.mat_terracotta_clay.color.set(p.clay);
    if (matByName.mat_studio_sponge) matByName.mat_studio_sponge.color.set(p.sponge);
    if (matByName.mat_ceramic_cup) matByName.mat_ceramic_cup.color.set(p.ceramic);
    if (matByName.mat_studio_lamp) {
      matByName.mat_studio_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_studio_lamp, lHex, 0.2);
      setNightEmissive(matByName.mat_studio_lamp, lHex, 1.4);
    }
  });

  // 1. Primary Hollow Wooden Tool Caddy Base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.011 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('tool_case_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Felt interior tray pad (inset from inner cavity walls to prevent Z-fighting)
  const feltH = 0.012 * S;
  const feltGeo = makeRoundedBox(L.innerW - 0.014 * S, feltH, L.innerD - 0.014 * S, 0.004 * S, 1, 2.4);
  const feltMesh = markNamedPart(makeMesh('tray_felt_liner', feltGeo, matFelt));
  feltMesh.position.set(0, L.cavityFloorY + feltH * 0.5, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const trayTopY = L.cavityFloorY + feltH;

  // Interior wooden compartment divider & notched tool cradle bars
  const divH = L.recessD * 0.62;
  const divGeo = makeRoundedBox(0.016 * S, divH, L.innerD - 0.016 * S, 0.004 * S, 1, 2.6);
  const divMesh = markNamedPart(makeMesh('tray_divider', divGeo, matWood));
  divMesh.position.set(L.divX, trayTopY + divH * 0.5 - 0.004 * S, 0);
  animGroup.add(divMesh);
  divGeo.dispose();

  const toolBayLeftX = -L.innerW * 0.5 + 0.016 * S;
  const toolBayRightX = L.divX - 0.016 * S;
  const toolBayCenterX = (toolBayLeftX + toolBayRightX) * 0.5;
  const toolBayW = toolBayRightX - toolBayLeftX;

  const cradleGeo = makeRoundedBox(toolBayW - 0.012 * S, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.5);
  for (const [ci, cz] of [[1, -L.innerD * 0.24], [2, L.innerD * 0.24]]) {
    const cradle = makeMesh(`tool_cradle_${ci}`, cradleGeo, matWood);
    cradle.position.set(toolBayCenterX, trayTopY + 0.009 * S, cz);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  // 2. Corner Feet, Brass L-Brackets, Rivets, Rear Hinges & Front Carry Handle
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH, 0.068 * S, 0.008 * S, 1, 2.6));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH + 0.008 * S, 0.036 * S, 0.007 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matLeather);
      foot.position.set(sx * (L.baseW * 0.5 - 0.044 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const corner = makeMesh(`case_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.baseW * 0.5 - 0.011 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.011 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`case_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.78, sz * (L.baseD * 0.5 + 0.007 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Rear brass hinge knuckles for back_34 detail
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  for (const [hi, hx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const knuckle = makeMesh(`rear_hinge_knuckle_${hi}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(hx, L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // Front sculpted leather-wrapped brass carry handle
  const handleSpan = 0.16 * S;
  const handleY = L.footH + L.baseH * 0.44;
  const handleLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`carry_handle_lug_${sx > 0 ? 'l' : 'r'}`, handleLugGeo, matBrass);
    lug.position.set(sx * handleSpan * 0.5, handleY, L.baseD * 0.5 + 0.006 * S);
    animGroup.add(lug);
  }
  handleLugGeo.dispose();

  const handlePts = [
    [-handleSpan * 0.5, handleY, L.baseD * 0.5 + 0.008 * S],
    [-handleSpan * 0.46, handleY, L.baseD * 0.5 + 0.052 * S],
    [0, handleY, L.baseD * 0.5 + 0.060 * S],
    [handleSpan * 0.46, handleY, L.baseD * 0.5 + 0.052 * S],
    [handleSpan * 0.5, handleY, L.baseD * 0.5 + 0.008 * S]
  ];
  const handleGripGeo = makeTaperedTube(handlePts, [0.008 * S, 0.011 * S, 0.013 * S, 0.011 * S, 0.008 * S], 14, 10, {
    profile: 'round', capEnds: true
  });
  const handleGrip = markNamedPart(makeMesh('carry_handle_grip', handleGripGeo, matLeather));
  animGroup.add(handleGrip);
  handleGripGeo.dispose();

  // Front brass clasp escutcheon & glowing indicator gem (right of center for clean handle clearance)
  const claspX = L.baseW * 0.28;
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, 0.030 * S], [0.034 * S, 0.030 * S], [0.026 * S, -0.032 * S], [0, -0.046 * S], [-0.026 * S, -0.032 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const claspMesh = markNamedPart(makeMesh('case_clasp_plate', claspGeo, matBrass));
  claspMesh.position.set(claspX, L.lidHingeY - 0.034 * S, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  const claspGem = makeMesh('case_clasp_gem', claspGemGeo, matLamp, false);
  claspGem.position.set(claspX, L.lidHingeY - 0.032 * S, L.baseD * 0.5 + 0.016 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // Front maker's brass nameplate decal (left of handle)
  const matNameplate = makeCanvasDecal('mat_atelier_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#E2B454';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SCULPT KIT', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.32 });
  mountSurfaceDecal('case_front_nameplate', baseMesh, matNameplate, [0.135 * S, 0.062 * S], {
    face: '+z',
    offsetUV: [-L.baseW * 0.27, 0.0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Sculpting Tools Arranged Inside the Tool Bay
  const toolY = trayTopY + 0.026 * S;
  const toolLen = Math.min(L.innerD * 0.78, 0.31 * S);

  // Tool A: Double-Ended Wire Loop Tool (turned beechwood handle + brass ferrules + curved steel ribbon loops)
  const loopToolX = toolBayLeftX + toolBayW * 0.16;
  const loopHandlePts = [
    [0, -toolLen * 0.32],
    [0.0075 * S, -toolLen * 0.31],
    [0.0115 * S, -toolLen * 0.14],
    [0.0125 * S, 0],
    [0.0115 * S, toolLen * 0.14],
    [0.0075 * S, toolLen * 0.31],
    [0, toolLen * 0.32]
  ];
  const loopHandleGeo = makeLatheProfile(loopHandlePts, 12);
  const loopHandle = markNamedPart(makeMesh('tool_loop_handle', loopHandleGeo, matHandleWood));
  loopHandle.rotation.x = Math.PI * 0.5;
  loopHandle.position.set(loopToolX, toolY, 0);
  animGroup.add(loopHandle);
  loopHandleGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, -0.014 * S], [0.009 * S, -0.014 * S], [0.009 * S, 0.014 * S], [0, 0.014 * S]
  ], 10);
  for (const sz of [-1, 1]) {
    const ferrule = makeMesh(`tool_loop_ferrule_${sz > 0 ? 'f' : 'b'}`, ferruleGeo, matBrass);
    ferrule.rotation.x = Math.PI * 0.5;
    ferrule.position.set(loopToolX, toolY, sz * (toolLen * 0.31));
    animGroup.add(ferrule);

    const loopPts = [
      [loopToolX - 0.004 * S, toolY, sz * (toolLen * 0.31)],
      [loopToolX - 0.016 * S, toolY + 0.004 * S, sz * (toolLen * 0.42)],
      [loopToolX, toolY + 0.006 * S, sz * (toolLen * 0.49)],
      [loopToolX + 0.016 * S, toolY + 0.004 * S, sz * (toolLen * 0.42)],
      [loopToolX + 0.004 * S, toolY, sz * (toolLen * 0.31)]
    ];
    const wireLoopGeo = makeTaperedTube(loopPts, 0.0032 * S, 12, 6, { profile: 'strap', aspect: 1.5, capEnds: true });
    const wireLoop = makeMesh(`tool_loop_wire_${sz > 0 ? 'f' : 'b'}`, wireLoopGeo, matSteel);
    animGroup.add(wireLoop);
    wireLoopGeo.dispose();
  }
  ferruleGeo.dispose();

  // Tool B: Wooden Modeling Knife / Clay Spatula
  const knifeX = toolBayLeftX + toolBayW * 0.38;
  const knifePts = [
    [0, toolLen * 0.48],
    [0.015 * S, toolLen * 0.30],
    [0.009 * S, toolLen * 0.08],
    [0.010 * S, -toolLen * 0.24],
    [0.014 * S, -toolLen * 0.44],
    [0, -toolLen * 0.48],
    [-0.014 * S, -toolLen * 0.44],
    [-0.010 * S, -toolLen * 0.24],
    [-0.009 * S, toolLen * 0.08],
    [-0.015 * S, toolLen * 0.30]
  ];
  const knifeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(knifePts, 0.009 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const knifeMesh = markNamedPart(makeMesh('tool_modeling_knife', knifeGeo, matHandleWood));
  knifeMesh.position.set(knifeX, toolY, (rand() - 0.5) * 0.01 * S);
  knifeMesh.rotation.y = (rand() - 0.5) * 0.04;
  animGroup.add(knifeMesh);
  knifeGeo.dispose();

  // Tool C: Kidney-Shaped Wooden Potter's Rib (with thumb hole)
  const ribX = toolBayLeftX + toolBayW * 0.66;
  const ribPts = [
    [-0.022 * S, -0.055 * S],
    [0.012 * S, -0.062 * S],
    [0.036 * S, -0.025 * S],
    [0.034 * S, 0.028 * S],
    [0.006 * S, 0.060 * S],
    [-0.026 * S, 0.048 * S],
    [-0.018 * S, 0.0]
  ];
  const thumbHole = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    thumbHole.push([0.006 * S + Math.cos(a) * 0.011 * S, Math.sin(a) * 0.011 * S]);
  }
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.010 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1, holes: [thumbHole]
  }));
  const ribMesh = markNamedPart(makeMesh('tool_wooden_rib', ribGeo, matHandleWood));
  ribMesh.position.set(ribX, toolY + 0.002 * S, -0.035 * S);
  ribMesh.rotation.y = 0.14;
  animGroup.add(ribMesh);
  ribGeo.dispose();

  // Tool D: Natural Studio Sponge in Right Accessory Bay
  const accBayCenterX = (L.divX + 0.014 * S + (L.innerW * 0.5 - 0.014 * S)) * 0.5;
  const spongeGeo = makeSmoothBlob(0.046 * S, {
    wSeg: 12, hSeg: 9, amp: 0.10, freq: 3.2, scaleX: 1.05, scaleY: 0.62, scaleZ: 0.95, seed: 19
  });
  const spongeMesh = markNamedPart(makeMesh('tool_studio_sponge', spongeGeo, matSponge));
  spongeMesh.position.set(accBayCenterX, trayTopY + 0.025 * S, L.innerD * 0.22);
  animGroup.add(spongeMesh);
  spongeGeo.dispose();

  // 4. Full Kit & Master Set Tools (Structure Knob Adds/Removes Meshes)
  if (L.hasFullKit) {
    // Tool E: Precision Needle Stylus / Detail Awl
    const needleX = toolBayLeftX + toolBayW * 0.87;
    const needleGripGeo = makeLatheProfile([
      [0, -toolLen * 0.34],
      [0.0065 * S, -toolLen * 0.32],
      [0.0085 * S, -toolLen * 0.06],
      [0.007 * S, toolLen * 0.10],
      [0, toolLen * 0.12]
    ], 10);
    const needleGrip = markNamedPart(makeMesh('tool_needle_grip', needleGripGeo, matBrass));
    needleGrip.rotation.x = Math.PI * 0.5;
    needleGrip.position.set(needleX, toolY, 0);
    animGroup.add(needleGrip);
    needleGripGeo.dispose();

    const needlePinGeo = makeLatheProfile([
      [0, toolLen * 0.10],
      [0.0038 * S, toolLen * 0.10],
      [0.0012 * S, toolLen * 0.44],
      [0, toolLen * 0.47]
    ], 8);
    const needlePin = makeMesh('tool_needle_pin', needlePinGeo, matSteel);
    needlePin.rotation.x = Math.PI * 0.5;
    needlePin.position.set(needleX, toolY, 0);
    animGroup.add(needlePin);
    needlePinGeo.dispose();

    // Tool F: Wire Clay Cutter (Twin Turned Wooden Toggles + Steel Cutting Wire in Right Bay)
    const toggleGeo = makeLatheProfile([
      [0, -0.028 * S], [0.011 * S, -0.024 * S], [0.008 * S, 0], [0.011 * S, 0.024 * S], [0, 0.028 * S]
    ], 10);
    const cutterZ = -L.innerD * 0.22;
    const toggleSpanX = 0.044 * S;
    for (const sx of [-1, 1]) {
      const toggle = makeMesh(`tool_wire_toggle_${sx > 0 ? 'l' : 'r'}`, toggleGeo, matHandleWood);
      toggle.rotation.z = Math.PI * 0.5;
      toggle.position.set(accBayCenterX + sx * toggleSpanX, trayTopY + 0.012 * S, cutterZ + sx * 0.016 * S);
      toggle.rotation.y = sx * 0.22;
      animGroup.add(toggle);
    }
    toggleGeo.dispose();

    const cutterWirePts = [
      [accBayCenterX - toggleSpanX, trayTopY + 0.012 * S, cutterZ - 0.016 * S],
      [accBayCenterX - 0.024 * S, trayTopY + 0.014 * S, cutterZ - 0.048 * S],
      [accBayCenterX + 0.012 * S, trayTopY + 0.014 * S, cutterZ - 0.042 * S],
      [accBayCenterX + toggleSpanX, trayTopY + 0.012 * S, cutterZ + 0.016 * S]
    ];
    const cutterWireGeo = makeTaperedTube(cutterWirePts, 0.0022 * S, 12, 6, { profile: 'round', capEnds: true });
    const cutterWire = makeMesh('tool_clay_cutter_wire', cutterWireGeo, matSteel);
    animGroup.add(cutterWire);
    cutterWireGeo.dispose();

    // Tool G: Steel Rib Scraper (resting in lower half of tool bay)
    const scraperPts = [
      [-0.036 * S, -0.022 * S],
      [0.036 * S, -0.022 * S],
      [0.042 * S, 0.010 * S],
      [0.020 * S, 0.028 * S],
      [-0.020 * S, 0.028 * S],
      [-0.042 * S, 0.010 * S]
    ];
    const scraperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scraperPts, 0.005 * S, 0.0018 * S, {
      axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    const scraperMesh = markNamedPart(makeMesh('tool_steel_scraper', scraperGeo, matSteel));
    scraperMesh.position.set(ribX, toolY + 0.003 * S, 0.072 * S);
    scraperMesh.rotation.y = -0.18;
    animGroup.add(scraperMesh);
    scraperGeo.dispose();
  }

  // Master Set Extension: Side Artisan Plinth with Terracotta Clay Block, Ceramic Water Cup & Wooden Mallet
  // Sum-of-radii cluster spacing ensures zero overlap with case base or corner brackets, seated flat on y = 0.
  if (L.hasMasterSet) {
    const boardW = 0.24 * S;
    const boardH = 0.022 * S;
    const boardD = 0.34 * S;
    const boardX = L.baseW * 0.5 + boardW * 0.5 + 0.032 * S;
    const boardZ = 0.02 * S;

    const boardGeo = makeRoundedBox(boardW, boardH, boardD, 0.007 * S, 1, 2.5);
    const boardMesh = markNamedPart(makeMesh('master_work_board', boardGeo, matWood));
    boardMesh.position.set(boardX, boardH * 0.5, boardZ);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    // Hand-pinched terracotta clay block
    const clayGeo = makeSmoothBlob(0.068 * S, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.8, scaleX: 1.05, scaleY: 0.85, scaleZ: 1.12, seed: 31
    });
    const clayMesh = markNamedPart(makeMesh('master_clay_lump', clayGeo, matClay));
    clayMesh.position.set(boardX - 0.010 * S, boardH + 0.048 * S, boardZ + 0.068 * S);
    animGroup.add(clayMesh);
    clayGeo.dispose();

    // Glazed ceramic slip-water cup (open hollow lathe profile)
    const cupGeo = makeLatheProfile([
      [0, 0],
      [0.044 * S, 0],
      [0.052 * S, 0.048 * S],
      [0.048 * S, 0.092 * S],
      [0.041 * S, 0.092 * S],
      [0.042 * S, 0.016 * S],
      [0, 0.016 * S]
    ], 16);
    const cupMesh = markNamedPart(makeMesh('master_water_cup', cupGeo, matCeramic));
    cupMesh.position.set(boardX + 0.018 * S, boardH - 0.002 * S, boardZ - 0.088 * S);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    // Sculptor's wooden mallet resting flat beside the clay block
    const malletHeadGeo = makeLatheProfile([
      [0, -0.042 * S], [0.024 * S, -0.040 * S], [0.028 * S, 0], [0.024 * S, 0.040 * S], [0, 0.042 * S]
    ], 12);
    const malletHead = markNamedPart(makeMesh('master_mallet_head', malletHeadGeo, matHandleWood));
    malletHead.rotation.z = Math.PI * 0.5;
    malletHead.position.set(boardX - 0.042 * S, boardH + 0.025 * S, boardZ - 0.018 * S);
    malletHead.rotation.y = 0.35;
    animGroup.add(malletHead);
    malletHeadGeo.dispose();

    const malletShaftGeo = makeLatheProfile([
      [0, 0], [0.009 * S, 0.002 * S], [0.011 * S, 0.145 * S], [0, 0.150 * S]
    ], 10);
    const malletShaft = makeMesh('master_mallet_shaft', malletShaftGeo, matHandleWood);
    malletShaft.rotation.x = Math.PI * 0.5;
    malletShaft.rotation.z = -0.35;
    malletShaft.position.set(boardX - 0.042 * S, boardH + 0.024 * S, boardZ - 0.018 * S);
    animGroup.add(malletShaft);
    malletShaftGeo.dispose();
  }

  // 5. Hinged Hollow Vaulted Lid (`lid_pivot` -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.01, L.lidH, L.baseD, L.baseD * 1.01, L.archH, {
    hollow: true, wallThickness: 0.024 * S
  });
  const lidMesh = markNamedPart(makeMesh('tool_case_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin hollow brass lid bands
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.046 * S, 0.048 * S, L.lidH + 0.012 * S, L.baseD + 0.018 * S, L.baseD + 0.020 * S, L.archH + 0.010 * S,
    { hollow: true, wallThickness: 0.018 * S }
  ));
  for (const [bi, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const band = makeMesh(`lid_brass_band_${bi}`, bandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Front brass latch hasp on lid
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const haspMesh = makeMesh('lid_latch_hasp', haspGeo, matBrass);
  haspMesh.position.set(claspX, -0.008 * S, L.baseD + 0.012 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // Interior lid leather retention strap + brass caliper/ruler clipped inside lid
  const strapGeo = makeRoundedBox(L.innerW * 0.78, 0.008 * S, 0.030 * S, 0.003 * S, 1, 2.4);
  const strapMesh = makeMesh('lid_inner_strap', strapGeo, matLeather);
  strapMesh.position.set(0, L.lidH * 0.52, L.baseD * 0.5);
  lidOffset.add(strapMesh);
  strapGeo.dispose();

  const rulerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.68, 0.006 * S, 0.034 * S, 0.002 * S, 1, 2.8));
  const rulerMesh = markNamedPart(makeMesh('tool_brass_ruler', rulerGeo, matSteel));
  rulerMesh.position.set(0, L.lidH * 0.64, L.baseD * 0.5);
  lidOffset.add(rulerMesh);
  rulerGeo.dispose();

  // Sculptor's caliper clipped inside lid when full_kit / master_set
  if (L.hasFullKit) {
    const calZ = L.baseD * 0.28;
    const calPivot = makeMesh('tool_caliper_pivot', new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.012 * S, 8), matBrass);
    calPivot.position.set(-0.08 * S, L.lidH * 0.56, calZ);
    lidOffset.add(calPivot);

    for (const [si, sz] of [[1, 1], [2, -1]]) {
      const armPts = [
        [-0.08 * S, L.lidH * 0.56, calZ],
        [0.01 * S, L.lidH * 0.56, calZ + sz * 0.044 * S],
        [0.10 * S, L.lidH * 0.56, calZ + sz * 0.032 * S],
        [0.14 * S, L.lidH * 0.56, calZ + sz * 0.006 * S]
      ];
      const armGeo = makeTaperedTube(armPts, [0.0045 * S, 0.004 * S, 0.0035 * S, 0.002 * S], 10, 6, {
        profile: 'strap', aspect: 1.4, capEnds: true
      });
      const armMesh = makeMesh(`tool_caliper_arm_${si}`, armGeo, matSteel);
      lidOffset.add(armMesh);
      armGeo.dispose();
    }
  }

  // Studio task-lamp LED strip mounted on inner front rim of lid (localized emissive accent)
  const lampBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.42, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const lampHousing = makeMesh('lid_lamp_housing', lampBarGeo, matBrass);
  lampHousing.position.set(0, L.lidH * 0.26, L.baseD - L.wallT * 1.15);
  lidOffset.add(lampHousing);
  lampBarGeo.dispose();

  const lampLensGeo = makeRoundedBox(L.innerW * 0.36, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const lampLens = makeMesh('lid_lamp_lens', lampLensGeo, matLamp, false);
  lampLens.position.set(0, L.lidH * 0.21, L.baseD - L.wallT * 1.18);
  lidOffset.add(lampLens);
  lampLensGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [toolBayCenterX, trayTopY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [accBayCenterX, trayTopY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_sculpting_tools_case',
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