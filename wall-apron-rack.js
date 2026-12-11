// Asset: wall_apron_rack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Wall-mounted artisan apron rack with sculpted J-hooks, hanging canvas/leather aprons, optional top shelf & night task light.
export const meta = {
  id: 'wall_apron_rack',
  name: 'Wall Apron Rack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'storage_rack', 'crafting_station_prop', 'customizable_colorway'],
  sceneTags: ['workshop', 'kitchen', 'bakery', 'crafting', 'apron', 'rack', 'wall', 'wood', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top display shelf surface for jars, spices, tools, or small workshop props',
    slot_1: 'Left brass peg hook for hanging aprons, towels, or light tools',
    slot_2: 'Center brass peg hook for hanging aprons, mitts, or workshop gear',
    slot_3: 'Right brass peg hook for hanging aprons, towels, or light tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'bakery_cream', 'forged_workshop']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.58,
      max: 1.14,
      step: 0.04
    },
    apronCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
    },
    hasTopShelf: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Oak Apron Rack',
      values: { colorway: 'artisan_oak', accentColor: '', rackWidth: 0.86, apronCount: 2, hasTopShelf: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Peg Rail',
      values: { colorway: 'bakery_cream', accentColor: '', rackWidth: 0.58, apronCount: 0, hasTopShelf: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Triple-Apron Rack',
      values: { colorway: 'forged_workshop', accentColor: '', rackWidth: 1.14, apronCount: 3, hasTopShelf: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Evening Task-Lit Rack',
      values: { colorway: 'artisan_oak', accentColor: '#FF9E2C', rackWidth: 0.90, apronCount: 2, hasTopShelf: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Shelf-Free Apron Bar',
      values: { colorway: 'bakery_cream', accentColor: '#C93B4B', rackWidth: 1.02, apronCount: 3, hasTopShelf: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_crafting_workbench',
    'ceramic_spice_jar_set',
    'wall_tool_pegboard',
    'hanging_copper_pot_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeCurvedPatch,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'bakery_cream', 'forged_workshop'], 'artisan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.58, 1.14, 0.86);
  const apronCount = clampInt(options.apronCount, 0, 3, 2);
  const hasTopShelf = options.hasTopShelf !== undefined ? Boolean(options.hasTopShelf) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, apronCount, hasTopShelf, nightMode, scale: scaleVal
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
    artisan_oak: {
      wood: '#9C6B3F',
      trim: '#6E4726',
      brass: '#D4A24C',
      iron: '#3A414A',
      apronA: '#C93B4B',
      apronB: '#3B8C5A',
      strap: '#5A3A22',
      ceramic: '#FFF6E5',
      towel: '#2F6FD6',
      lamp: '#FF9E2C'
    },
    bakery_cream: {
      wood: '#E8DAC3',
      trim: '#B89468',
      brass: '#D8A852',
      iron: '#4C535E',
      apronA: '#2F6FD6',
      apronB: '#C93B4B',
      strap: '#7A4E2D',
      ceramic: '#F4C6A8',
      towel: '#56A846',
      lamp: '#FFB85C'
    },
    forged_workshop: {
      wood: '#5E4330',
      trim: '#3D2A1E',
      brass: '#B8C4D0',
      iron: '#2E333B',
      apronA: '#6E4B32',
      apronB: '#3E5C76',
      strap: '#3A2518',
      ceramic: '#9BA8B4',
      towel: '#C93B4B',
      lamp: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;
  const lampHex = resolveHex(accentColor, pal.lamp);
  const apronAHex = resolveHex(accentColor, pal.apronA);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const boardH = 0.21 * S;
  const boardD = 0.032 * S;
  const cleatD = 0.012 * S;
  const boardZ = cleatD - 0.002 * S + boardD * 0.5;
  const boardFrontZ = cleatD - 0.002 * S + boardD;
  const boardY = 0.74 * S;
  const shelfH = 0.028 * S;
  const shelfD = 0.165 * S;
  const shelfY = boardY + boardH * 0.5 + shelfH * 0.5 - 0.006 * S;
  const hookSpan = Math.max(0.16 * S, rackW * 0.31);
  const hookY = boardY - 0.014 * S;
  const hookTipZ = boardFrontZ + 0.072 * S;
  const apronW = Math.min(0.24 * S, hookSpan * 0.84);
  const apronH = 0.52 * S;
  const apronTopY = hookY - 0.115 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rackW, boardH, boardD, cleatD, boardZ, boardFrontZ, boardY,
    shelfH, shelfD, shelfY, hookSpan, hookY, hookTipZ, apronW, apronH, apronTopY,
    apronCount, hasTopShelf, smoothVal
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matTrim = makeMat('mat_rack_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85
  });
  const matApronA = makeMat('mat_apron_primary', 'cloth_accent', {
    color: apronAHex, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matApronB = makeMat('mat_apron_secondary', 'cloth_accent', {
    color: pal.apronB, roughness: 0.78, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matStrap = makeMat('mat_apron_strap', 'secondary_trim', {
    color: pal.strap, roughness: 0.66, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matCeramic = makeMat('mat_shelf_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.22, metalness: 0.06
  });
  const matTowel = makeMat('mat_shelf_towel', 'cloth_accent', {
    color: pal.towel, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matLamp = makeMat('mat_rack_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.15,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const lHex = rHex(applied.accentColor, p.lamp);
    const aHex = rHex(applied.accentColor, p.apronA);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_apron_primary) matByName.mat_apron_primary.color.set(aHex);
    if (matByName.mat_apron_secondary) matByName.mat_apron_secondary.color.set(p.apronB);
    if (matByName.mat_apron_strap) matByName.mat_apron_strap.color.set(p.strap);
    if (matByName.mat_shelf_ceramic) matByName.mat_shelf_ceramic.color.set(p.ceramic);
    if (matByName.mat_shelf_towel) matByName.mat_shelf_towel.color.set(p.towel);
    if (matByName.mat_rack_lamp) {
      matByName.mat_rack_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_rack_lamp, lHex, 0.15);
      setNightEmissive(matByName.mat_rack_lamp, lHex, 1.45);
    }
  });

  // 1. Primary Wall Backboard & Rear French Cleat (Back-3/4 Polish)
  const cleatGeo = makeRoundedBox(L.rackW * 0.84, L.boardH * 0.42, L.cleatD, 0.004 * S, 1, 2.5);
  const cleatMesh = markNamedPart(makeMesh('rack_rear_cleat', cleatGeo, matTrim));
  cleatMesh.position.set(0, L.boardY + 0.015 * S, L.cleatD * 0.5);
  animGroup.add(cleatMesh);
  cleatGeo.dispose();

  const keyholeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.058 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  for (const [idx, sx] of [-1, 1].entries()) {
    const kh = makeMesh(`rack_keyhole_plate_${idx === 0 ? 'r' : 'l'}`, keyholeGeo, matIron);
    kh.position.set(sx * (L.rackW * 0.34), L.boardY + 0.015 * S, 0.005 * S);
    animGroup.add(kh);
  }
  keyholeGeo.dispose();

  const boardGeo = makeRoundedBox(L.rackW, L.boardH, L.boardD, 0.012 * S, 2, L.smoothVal);
  const boardMesh = markNamedPart(makeMesh('rack_backboard', boardGeo, matWood));
  boardMesh.position.set(0, L.boardY, L.boardZ);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const recessGeo = makeRecessedPanel(
    L.rackW - 0.068 * S,
    L.boardH - 0.056 * S,
    0.016 * S,
    0.018 * S,
    0.008 * S,
    0.004 * S,
    { upAxis: '+z' }
  );
  const recessMesh = markNamedPart(makeMesh('rack_front_recess', recessGeo, matWood));
  recessMesh.position.set(0, L.boardY, L.boardFrontZ + 0.003 * S);
  animGroup.add(recessMesh);
  recessGeo.dispose();

  const trimRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.016 * S, 0.022 * S, L.boardD + 0.012 * S, 0.006 * S, 1, 2.6));
  const trimTop = markNamedPart(makeMesh('rack_trim_top', trimRailGeo, matTrim));
  trimTop.position.set(0, L.boardY + L.boardH * 0.5 - 0.004 * S, L.boardZ + 0.004 * S);
  animGroup.add(trimTop);

  const trimBot = markNamedPart(makeMesh('rack_trim_bot', trimRailGeo, matTrim));
  trimBot.position.set(0, L.boardY - L.boardH * 0.5 + 0.004 * S, L.boardZ + 0.004 * S);
  animGroup.add(trimBot);
  trimRailGeo.dispose();

  const endCapPts = [
    [0, -L.boardH * 0.44],
    [L.boardD + 0.014 * S, -L.boardH * 0.36],
    [L.boardD + 0.014 * S, L.boardH * 0.36],
    [0, L.boardH * 0.44]
  ];
  const endCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(endCapPts, 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  for (const [idx, sx] of [-1, 1].entries()) {
    const cap = makeMesh(`rack_endcap_${idx === 0 ? 'r' : 'l'}`, endCapGeo, matTrim);
    cap.position.set(sx * (L.rackW * 0.5 + 0.006 * S), L.boardY, L.cleatD - 0.002 * S);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  // 2. Front Atelier Nameplate & Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('rack_nameplate', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.boardY + L.boardH * 0.29, L.boardFrontZ + 0.012 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_rack_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER · APRONS', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('rack_plaque_label', plaqueMesh, matPlaqueDecal, [0.18 * S, 0.036 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Outer Wall Mounting Brackets & Bolts
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.boardH * 0.72, 0.014 * S, 0.004 * S, 1, 2.8));
  const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = idx === 0 ? 'r' : 'l';
    const bx = sx * (L.rackW * 0.5 - 0.045 * S);
    const brk = makeMesh(`wall_bracket_${tag}`, bracketGeo, matIron);
    brk.position.set(bx, L.boardY, L.boardFrontZ + 0.011 * S);
    animGroup.add(brk);

    const boltT = makeMesh(`wall_bolt_top_${tag}`, boltGeo, matBrass);
    boltT.position.set(bx, L.boardY + L.boardH * 0.24, L.boardFrontZ + 0.019 * S);
    animGroup.add(boltT);

    const boltB = makeMesh(`wall_bolt_bot_${tag}`, boltGeo, matBrass);
    boltB.position.set(bx, L.boardY - L.boardH * 0.24, L.boardFrontZ + 0.019 * S);
    animGroup.add(boltB);
  }
  bracketGeo.dispose();

  // 4. Three Sculpted Brass Peg Hooks (Aligned to slot_1..3)
  const rRosette = 0.026 * S;
  const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rRosette, 0],
    [rRosette, 0.008 * S],
    [rRosette * 0.72, 0.016 * S],
    [rRosette * 0.42, 0.022 * S],
    [0, 0.022 * S]
  ], 14));
  const hookPts = [
    [0, 0, 0],
    [0, -0.006 * S, 0.030 * S],
    [0, -0.022 * S, 0.056 * S],
    [0, -0.010 * S, 0.072 * S],
    [0, 0.014 * S, 0.078 * S]
  ];
  const hookRadii = [0.009 * S, 0.0075 * S, 0.007 * S, 0.0075 * S, 0.011 * S];
  const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube(hookPts, hookRadii, 12, 8, { capEnds: true }));
  const rHookRiv = 0.0065 * S;
  const hookRivGeo = new THREE.SphereGeometry(rHookRiv, 6, 5);

  const hookXs = [-L.hookSpan, 0, L.hookSpan];
  for (let i = 0; i < hookXs.length; i++) {
    const hx = hookXs[i];
    const slotIdx = i + 1;
    const ros = markNamedPart(makeMesh(`peg_rosette_${slotIdx}`, rosetteGeo, matBrass));
    ros.rotation.x = Math.PI * 0.5;
    ros.position.set(hx, L.hookY, L.boardFrontZ + 0.002 * S);
    animGroup.add(ros);

    const hk = markNamedPart(makeMesh(`peg_hook_${slotIdx}`, hookGeo, matBrass));
    hk.position.set(hx, L.hookY, L.boardFrontZ + 0.012 * S);
    animGroup.add(hk);

    const rivT = makeMesh(`peg_rivet_top_${slotIdx}`, hookRivGeo, matIron);
    rivT.position.set(hx, L.hookY + rRosette * 0.78, L.boardFrontZ + 0.013 * S);
    animGroup.add(rivT);

    const rivB = makeMesh(`peg_rivet_bot_${slotIdx}`, hookRivGeo, matIron);
    rivB.position.set(hx, L.hookY - rRosette * 0.78, L.boardFrontZ + 0.013 * S);
    animGroup.add(rivB);

    addSocket(`slot_${slotIdx}`, animGroup, [hx, L.hookY - 0.018 * S, L.hookTipZ], [0, 0, 0], {
      accepts: ['prop_small', 'tool', 'pickup']
    });
  }
  rosetteGeo.dispose();
  hookGeo.dispose();
  hookRivGeo.dispose();
  boltGeo.dispose();

  // 5. Under-Board Localized Brass Task Light Bar (Day/Night Decoupled)
  const lampBarW = L.rackW * 0.62;
  const lampHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(lampBarW + 0.024 * S, 0.018 * S, 0.028 * S, 0.005 * S, 1, 2.6));
  const lampHood = markNamedPart(makeMesh('task_light_hood', lampHoodGeo, matBrass));
  lampHood.position.set(0, L.boardY - L.boardH * 0.5 - 0.008 * S, L.boardFrontZ - 0.004 * S);
  animGroup.add(lampHood);
  lampHoodGeo.dispose();

  const lampTubeGeo = makeRoundedBox(lampBarW, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const lampTube = markNamedPart(makeMesh('task_light_bulb', lampTubeGeo, matLamp, false));
  lampTube.position.set(0, L.boardY - L.boardH * 0.5 - 0.016 * S, L.boardFrontZ - 0.002 * S);
  animGroup.add(lampTube);
  lampTubeGeo.dispose();

  // 6. Optional Cantilevered Top Shelf + Corbels + Brass Gallery Rail + Props
  if (L.hasTopShelf) {
    const shelfGeo = makeRoundedBox(L.rackW + 0.036 * S, L.shelfH, L.shelfD, 0.009 * S, 2, L.smoothVal);
    const shelfMesh = markNamedPart(makeMesh('shelf_plank', shelfGeo, matWood));
    shelfMesh.position.set(0, L.shelfY, L.cleatD + L.shelfD * 0.5 - 0.004 * S);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    const corbelPts = [
      [0, 0],
      [L.shelfD * 0.82, 0],
      [L.shelfD * 0.74, -0.026 * S],
      [L.shelfD * 0.42, -0.052 * S],
      [L.shelfD * 0.22, -0.098 * S],
      [0, -0.115 * S]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    for (const [idx, sx] of [-1, 1].entries()) {
      const corbel = makeMesh(`shelf_corbel_${idx === 0 ? 'r' : 'l'}`, corbelGeo, matTrim);
      corbel.position.set(sx * (L.rackW * 0.36), L.shelfY - L.shelfH * 0.5 + 0.004 * S, L.boardFrontZ - 0.008 * S);
      animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const railZ = L.cleatD + L.shelfD - 0.024 * S;
    const railY = L.shelfY + L.shelfH * 0.5 + 0.044 * S;
    const rRail = 0.006 * S;
    const railGeo = makeTaperedTube(
      [[-L.rackW * 0.46, railY, railZ], [L.rackW * 0.46, railY, railZ]],
      rRail, 8, 8, { capEnds: true }
    );
    const railMesh = markNamedPart(makeMesh('shelf_gallery_rail', railGeo, matBrass));
    animGroup.add(railMesh);
    railGeo.dispose();

    const postGeo = makeLatheProfile([
      [0, 0],
      [0.011 * S, 0],
      [0.011 * S, 0.008 * S],
      [0.006 * S, 0.014 * S],
      [0.006 * S, 0.046 * S],
      [0.010 * S, 0.052 * S],
      [0, 0.056 * S]
    ], 10);
    for (const [pIdx, px] of [-L.rackW * 0.45, 0, L.rackW * 0.45].entries()) {
      const post = makeMesh(`shelf_rail_post_${pIdx + 1}`, postGeo, matBrass);
      post.position.set(px, L.shelfY + L.shelfH * 0.5 - 0.004 * S, railZ);
      animGroup.add(post);
    }
    postGeo.dispose();

    // Shelf Prop A: Glazed Ceramic Spice Crock (left-of-center)
    const rCrock = 0.044 * S;
    const crockGeo = makeLatheProfile([
      [0, 0],
      [rCrock * 0.85, 0],
      [rCrock, 0.028 * S],
      [rCrock * 0.96, 0.088 * S],
      [rCrock * 0.72, 0.106 * S],
      [rCrock * 0.78, 0.118 * S],
      [0, 0.118 * S]
    ], 14);
    const crock = markNamedPart(makeMesh('shelf_ceramic_crock', crockGeo, matCeramic));
    crock.position.set(-L.rackW * 0.24, L.shelfY + L.shelfH * 0.5 - 0.003 * S, L.cleatD + L.shelfD * 0.46);
    crock.rotation.y = (rand() - 0.5) * 0.25;
    animGroup.add(crock);
    crockGeo.dispose();

    const lidGeo = makeLatheProfile([
      [0, 0],
      [rCrock * 0.66, 0],
      [rCrock * 0.76, 0.016 * S],
      [rCrock * 0.28, 0.026 * S],
      [rCrock * 0.34, 0.038 * S],
      [0, 0.042 * S]
    ], 12);
    const crockLid = makeMesh('shelf_crock_lid', lidGeo, matTrim);
    crockLid.position.set(-L.rackW * 0.24, L.shelfY + L.shelfH * 0.5 + 0.110 * S, L.cleatD + L.shelfD * 0.46);
    animGroup.add(crockLid);
    lidGeo.dispose();

    // Shelf Prop B: Folded Linen Towels (right-of-center)
    const towelGeo = makeRoundedBox(0.145 * S, 0.026 * S, 0.105 * S, 0.010 * S, 2, 2.2);
    const towelBot = markNamedPart(makeMesh('shelf_towel_bot', towelGeo, matTowel));
    towelBot.position.set(L.rackW * 0.22, L.shelfY + L.shelfH * 0.5 + 0.011 * S, L.cleatD + L.shelfD * 0.48);
    towelBot.rotation.y = 0.06;
    animGroup.add(towelBot);

    const towelTop = makeMesh('shelf_towel_top', towelGeo, matCeramic);
    towelTop.position.set(L.rackW * 0.215, L.shelfY + L.shelfH * 0.5 + 0.036 * S, L.cleatD + L.shelfD * 0.48);
    towelTop.rotation.y = -0.05;
    animGroup.add(towelTop);
    towelGeo.dispose();
  }

  // 7. Hanging Sculpted Aprons (0..3 Mapped to Hooks)
  const activeHookIndices =
    L.apronCount === 1 ? [1] :
    L.apronCount === 2 ? [0, 2] :
    L.apronCount === 3 ? [0, 1, 2] : [];

  if (activeHookIndices.length > 0) {
    const apronBodyGeo = makeSubdividedSheet(L.apronW, L.apronH, 0.016 * S, {
      segX: 8,
      segY: 10,
      topWidthRatio: 0.54,
      bottomWidthRatio: 1.06,
      curveZ: 0.022 * S,
      wrapCurvX: 1.15,
      pleatAmp: 0.009 * S,
      pleatCount: 3,
      centered: false
    });
    apronBodyGeo.computeBoundingBox();
    const apronGeoTopY = apronBodyGeo.boundingBox ? apronBodyGeo.boundingBox.max.y : 0;

    const pocketGeo = makeCurvedPatch(L.apronW * 0.54, L.apronH * 0.24, 0.012 * S, 0.14, 0.04, { segX: 6, segY: 4 });
    const pokRivGeo = new THREE.SphereGeometry(0.0055 * S, 6, 5);

    const loopHalfW = L.apronW * 0.24;
    const loopPts = [
      [-loopHalfW, L.apronTopY - 0.012 * S, L.hookTipZ - 0.010 * S],
      [-loopHalfW * 0.72, L.hookY - 0.048 * S, L.hookTipZ - 0.006 * S],
      [0, L.hookY - 0.014 * S, L.hookTipZ - 0.004 * S],
      [loopHalfW * 0.72, L.hookY - 0.048 * S, L.hookTipZ - 0.006 * S],
      [loopHalfW, L.apronTopY - 0.012 * S, L.hookTipZ - 0.010 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.0065 * S, 14, 6, { profile: 'strap', aspect: 0.45, capEnds: true });

    const tieLGeo = makeTaperedTube([
      [-L.apronW * 0.34, -L.apronH * 0.36, 0.012 * S],
      [-L.apronW * 0.42, -L.apronH * 0.56, 0.020 * S],
      [-L.apronW * 0.38, -L.apronH * 0.78, 0.014 * S]
    ], 0.006 * S, 10, 6, { profile: 'strap', aspect: 0.45, capEnds: true });

    const tieRGeo = makeTaperedTube([
      [L.apronW * 0.34, -L.apronH * 0.36, 0.012 * S],
      [L.apronW * 0.42, -L.apronH * 0.58, 0.020 * S],
      [L.apronW * 0.37, -L.apronH * 0.80, 0.014 * S]
    ], 0.006 * S, 10, 6, { profile: 'strap', aspect: 0.45, capEnds: true });

    for (const hookIdx of activeHookIndices) {
      const hx = hookXs[hookIdx];
      const tag = hookIdx + 1;
      const apronMat = hookIdx === 1 ? matApronB : matApronA;
      const swayZ = (rand() - 0.5) * 0.055;

      const loopMesh = markNamedPart(makeMesh(`apron_loop_${tag}`, loopGeo, matStrap));
      loopMesh.position.set(hx, 0, 0);
      animGroup.add(loopMesh);

      const bodyMesh = markNamedPart(makeMesh(`apron_body_${tag}`, apronBodyGeo, apronMat));
      bodyMesh.position.set(hx, L.apronTopY - apronGeoTopY, L.hookTipZ - 0.012 * S);
      bodyMesh.rotation.z = swayZ;
      animGroup.add(bodyMesh);

      const pocketMesh = makeMesh(`apron_pocket_${tag}`, pocketGeo, hookIdx === 1 ? matStrap : matApronB);
      pocketMesh.position.set(hx, L.apronTopY - L.apronH * 0.52, L.hookTipZ + 0.012 * S);
      pocketMesh.rotation.z = swayZ;
      animGroup.add(pocketMesh);

      for (const [rIdx, sx] of [-1, 1].entries()) {
        const priv = makeMesh(`apron_pocket_rivet_${tag}_${rIdx === 0 ? 'r' : 'l'}`, pokRivGeo, matBrass);
        priv.position.set(hx + sx * (L.apronW * 0.24), L.apronTopY - L.apronH * 0.42, L.hookTipZ + 0.022 * S);
        animGroup.add(priv);
      }

      const tieL = makeMesh(`apron_tie_l_${tag}`, tieLGeo, matStrap);
      tieL.position.set(hx, L.apronTopY, L.hookTipZ - 0.012 * S);
      tieL.rotation.z = swayZ;
      animGroup.add(tieL);

      const tieR = makeMesh(`apron_tie_r_${tag}`, tieRGeo, matStrap);
      tieR.position.set(hx, L.apronTopY, L.hookTipZ - 0.012 * S);
      tieR.rotation.z = swayZ;
      animGroup.add(tieR);
    }

    apronBodyGeo.dispose();
    pocketGeo.dispose();
    pokRivGeo.dispose();
    loopGeo.dispose();
    tieLGeo.dispose();
    tieRGeo.dispose();
  }

  // 8. Top Surface Socket & Analytical Physics Collider
  const topStackY = L.hasTopShelf ? L.shelfY + L.shelfH * 0.5 : L.boardY + L.boardH * 0.5;
  const topStackZ = L.hasTopShelf ? L.cleatD + L.shelfD * 0.5 : L.boardZ;
  addSocket('top_stack', animGroup, [0, topStackY, topStackZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_apron_rack_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}