// Asset: wooden_desert_crate | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized desert expedition wooden supply crate with hollow cavity, hinged battened lid, iron brackets, rope handles, and desert cargo pack.
// Rig: hinge_mechanism (lid_pivot at upper-rear rim, -X open) | Sockets: interior_socket, top_stack, slot_1.

export const meta = {
  id: 'wooden_desert_crate',
  name: 'Wooden Desert Crate',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['desert', 'crate', 'wooden', 'caravan', 'supply', 'expedition', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow crate cavity for desert rations, canteens, or loot pickups',
    top_stack: 'Top center of closed lid for stacking lanterns, maps, or secondary crates',
    slot_1: 'Left side iron ring anchor for hanging tools, canteens, or expedition tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunbleached_cedar',
      options: ['sunbleached_cedar', 'caravan_teak', 'nomad_oiled']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.18,
      step: 0.02
    },
    hasCargoPack: {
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
      label: 'Sun-Bleached Caravan Crate',
      values: { colorway: 'sunbleached_cedar', accentColor: '', crateWidth: 0.94, hasCargoPack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Ration Box',
      values: { colorway: 'nomad_oiled', accentColor: '', crateWidth: 0.72, hasCargoPack: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Expedition Cargo Crate',
      values: { colorway: 'caravan_teak', accentColor: '', crateWidth: 1.18, hasCargoPack: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Oasis Beacon Supply Crate',
      values: { colorway: 'nomad_oiled', accentColor: '#00E5FF', crateWidth: 0.96, hasCargoPack: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Spice Chest',
      values: { colorway: 'caravan_teak', accentColor: '#FF9E2C', crateWidth: 1.12, hasCargoPack: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'desert_water_barrel',
    'caravan_oil_lantern',
    'canvas_expedition_tent',
    'ceramic_spice_amphora'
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
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunbleached_cedar', 'caravan_teak', 'nomad_oiled'], 'sunbleached_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.72, 1.18, 0.94);
  const hasCargoPack = options.hasCargoPack !== undefined ? Boolean(options.hasCargoPack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasCargoPack, openAmount, nightMode, scale: scaleVal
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
    sunbleached_cedar: {
      wood: '#C29462',
      woodTrim: '#8E6238',
      iron: '#3D424A',
      brass: '#D8A84E',
      rope: '#D2B484',
      canvas: '#C4643E',
      clay: '#B55538',
      seal: '#00D8E8'
    },
    caravan_teak: {
      wood: '#9A653A',
      woodTrim: '#6A4223',
      iron: '#343942',
      brass: '#E2B452',
      rope: '#C7A977',
      canvas: '#2F6FD6',
      clay: '#C8783C',
      seal: '#FF9E2C'
    },
    nomad_oiled: {
      wood: '#765134',
      woodTrim: '#4F341F',
      iron: '#2E343D',
      brass: '#C99642',
      rope: '#B89B6E',
      canvas: '#3B8C5A',
      clay: '#9E4B32',
      seal: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunbleached_cedar;
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseD = crateWidth * 0.76 * S;
  const skidH = 0.058 * S;
  const baseH = 0.54 * S;
  const wallThick = 0.056 * S;
  const recessDepth = baseH * 0.80;
  const cavityFloorY = skidH + baseH - recessDepth;
  const lidH = 0.088 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const railH = 0.068 * S;
  const railOut = 0.014 * S;
  const stileW = 0.068 * S;
  const stileOut = 0.022 * S;
  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;

  const L = strictLayout({
    S, baseW, baseD, skidH, baseH, wallThick, recessDepth, cavityFloorY,
    lidH, lidHingeY, lidHingeZ, railH, railOut, stileW, stileOut, smoothVal
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodTrim = makeMat('mat_crate_wood_trim', 'wood_natural', {
    color: pal.woodTrim, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_crate_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matCanvas = makeMat('mat_crate_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matClay = makeMat('mat_crate_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.44, metalness: 0.04
  });
  const matSeal = makeMat('mat_crate_seal', 'emissive_core', {
    color: sealHex, roughness: 0.12, metalness: 0.14,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.18,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunbleached_cedar;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_wood_trim) matByName.mat_crate_wood_trim.color.set(p.woodTrim);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_rope) matByName.mat_crate_rope.color.set(p.rope);
    if (matByName.mat_crate_canvas) matByName.mat_crate_canvas.color.set(p.canvas);
    if (matByName.mat_crate_clay) matByName.mat_crate_clay.color.set(p.clay);
    if (matByName.mat_crate_seal) {
      matByName.mat_crate_seal.color.set(sHex);
      setDayEmissive(matByName.mat_crate_seal, sHex, 0.18);
      setNightEmissive(matByName.mat_crate_seal, sHex, 1.35);
    }
  });

  // 1. Primary Hollow Crate Body & Twin Ground Skids
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.recessDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matWood));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.skidH + 0.010 * S, L.baseD - 0.04 * S, 0.012 * S, 2, L.smoothVal));
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matWoodTrim));
    skid.position.set(sx * (L.baseW * 0.5 - 0.11 * S), (L.skidH + 0.010 * S) * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Perimeter Rails, Vertical Corner Stiles & Structural Braces
  const railFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - L.stileW * 1.4, L.railH, L.railOut * 2.0, 0.009 * S, 2, L.smoothVal));
  const railLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railOut * 2.0, L.railH, L.baseD - L.stileW * 1.4, 0.009 * S, 2, L.smoothVal));
  const yRailBot = L.skidH + L.railH * 0.55;
  const yRailTop = L.skidH + L.baseH - L.railH * 0.55;

  for (const sz of [-1, 1]) {
    for (const [tag, yPos] of [['bot', yRailBot], ['top', yRailTop]]) {
      const rail = makeMesh(`crate_rail_${sz > 0 ? 'f' : 'b'}_${tag}`, railFBGeo, matWoodTrim);
      rail.position.set(0, yPos, sz * (L.baseD * 0.5 + L.railOut * 0.35));
      animGroup.add(rail);
    }
  }
  for (const sx of [-1, 1]) {
    for (const [tag, yPos] of [['bot', yRailBot], ['top', yRailTop]]) {
      const rail = makeMesh(`crate_rail_${sx > 0 ? 'l' : 'r'}_${tag}`, railLRGeo, matWoodTrim);
      rail.position.set(sx * (L.baseW * 0.5 + L.railOut * 0.35), yPos, 0);
      animGroup.add(rail);
    }
  }
  railFBGeo.dispose();
  railLRGeo.dispose();

  // Front vertical framing battens (framing unobstructed central stencil bay on +Z)
  const frontBattenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.baseH - L.railH * 1.9, L.railOut * 1.7, 0.008 * S, 2, L.smoothVal));
  for (const sx of [-1, 1]) {
    const batten = makeMesh(`crate_front_batten_${sx > 0 ? 'l' : 'r'}`, frontBattenGeo, matWoodTrim);
    batten.position.set(sx * (L.baseW * 0.27), L.skidH + L.baseH * 0.5, L.baseD * 0.5 + L.railOut * 0.25);
    batten.rotation.z = (rand() - 0.5) * 0.03;
    animGroup.add(batten);
  }
  frontBattenGeo.dispose();

  // Back (-Z) and Side (+/-X) diagonal cross-braces for 360-degree silhouette detail
  const diagZ = -(L.baseD * 0.5 + L.railOut * 0.48);
  const diagY0 = yRailBot + L.railH * 0.28;
  const diagY1 = yRailTop - L.railH * 0.28;
  const diagX0 = -(L.baseW * 0.5 - L.stileW * 0.85);
  const diagX1 = L.baseW * 0.5 - L.stileW * 0.85;
  makeStrutBetween('crate_back_brace_a', [diagX0, diagY0, diagZ], [diagX1, diagY1, diagZ], 0.022 * S, matWoodTrim, { embed: 0.015 * S, radialSeg: 6, parent: animGroup });
  makeStrutBetween('crate_back_brace_b', [diagX1, diagY0, diagZ - 0.010 * S], [diagX0, diagY1, diagZ - 0.010 * S], 0.019 * S, matWoodTrim, { embed: 0.015 * S, radialSeg: 6, parent: animGroup });

  const sideZ0 = -(L.baseD * 0.5 - L.stileW * 0.85);
  const sideZ1 = L.baseD * 0.5 - L.stileW * 0.85;
  for (const sx of [-1, 1]) {
    const sideX = sx * (L.baseW * 0.5 + L.railOut * 0.45);
    makeStrutBetween(
      `crate_side_brace_${sx > 0 ? 'l' : 'r'}`,
      [sideX, diagY0, sideZ0],
      [sideX, diagY1, sideZ1],
      0.021 * S,
      matWoodTrim,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Vertical corner stiles, forged iron corner brackets & chunky brass rivets
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.baseH + 0.008 * S, L.stileW, 0.011 * S, 2, L.smoothVal));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.016 * S, 0.095 * S, L.stileW + 0.016 * S, 0.009 * S, 2, 2.5));
  const rRivet = 0.0115 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * (L.baseW * 0.5 - L.stileW * 0.5 + L.stileOut * 0.65);
      const cz = sz * (L.baseD * 0.5 - L.stileW * 0.5 + L.stileOut * 0.65);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;

      const stile = makeMesh(`crate_stile_${tag}`, stileGeo, matWoodTrim);
      stile.position.set(cx, L.skidH + L.baseH * 0.5, cz);
      animGroup.add(stile);

      for (const [vTag, by] of [['bot', L.skidH + 0.056 * S], ['top', L.skidH + L.baseH - 0.056 * S]]) {
        const bracket = makeMesh(`crate_bracket_${tag}_${vTag}`, bracketGeo, matIron);
        bracket.position.set(cx, by, cz);
        animGroup.add(bracket);

        const rivF = makeMesh(`crate_rivet_${tag}_${vTag}_z`, rivetGeo, matBrass);
        rivF.position.set(cx, by, cz + sz * (L.stileW * 0.5 + 0.009 * S));
        animGroup.add(rivF);

        const rivS = makeMesh(`crate_rivet_${tag}_${vTag}_x`, rivetGeo, matBrass);
        rivS.position.set(cx + sx * (L.stileW * 0.5 + 0.009 * S), by, cz);
        animGroup.add(rivS);
      }
    }
  }
  stileGeo.dispose();
  bracketGeo.dispose();

  // 3. Side Forged Anchor Plates & Braided Desert Rope Handles
  const anchorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.072 * S, 0.16 * S, 0.006 * S, 1, 2.5));
  const eyeRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0075 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plateX = sx * (L.baseW * 0.5 + 0.012 * S);
    const plateY = L.skidH + L.baseH * 0.54;
    const plate = makeMesh(`crate_handle_plate_${tag}`, anchorPlateGeo, matIron);
    plate.position.set(plateX, plateY, 0);
    animGroup.add(plate);

    for (const sz of [-1, 1]) {
      const ring = makeMesh(`crate_handle_ring_${tag}_${sz > 0 ? 'f' : 'b'}`, eyeRingGeo, matIron);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(plateX + sx * 0.014 * S, plateY, sz * 0.052 * S);
      animGroup.add(ring);
    }

    const rRope = 0.013 * S;
    const ropePts = [
      [plateX + sx * 0.018 * S, plateY - 0.006 * S, -0.052 * S],
      [plateX + sx * 0.044 * S, plateY - 0.056 * S, -0.028 * S],
      [plateX + sx * 0.052 * S, plateY - 0.072 * S, 0],
      [plateX + sx * 0.044 * S, plateY - 0.056 * S, 0.028 * S],
      [plateX + sx * 0.018 * S, plateY - 0.006 * S, 0.052 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, rRope, 14, 8, { profile: 'round', capEnds: true });
    const ropeMesh = markNamedPart(makeMesh(`crate_rope_handle_${tag}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }
  anchorPlateGeo.dispose();
  eyeRingGeo.dispose();

  // Asymmetric coiled side rope bundle hung on right (-X) side below handle
  if (hasCargoPack) {
    const coilPts = [];
    const coilTurns = 2.6;
    const coilSteps = 26;
    const rCoil = 0.072 * S;
    const coilX = -(L.baseW * 0.5 + 0.036 * S);
    const coilY = L.skidH + L.baseH * 0.31;
    for (let i = 0; i <= coilSteps; i++) {
      const t = i / coilSteps;
      const ang = t * Math.PI * 2 * coilTurns;
      coilPts.push([
        coilX - (t - 0.5) * 0.024 * S,
        coilY + Math.cos(ang) * rCoil,
        Math.sin(ang) * rCoil
      ]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.0115 * S, 24, 6, { profile: 'round', capEnds: true });
    const coilMesh = markNamedPart(makeMesh('crate_side_rope_coil', coilGeo, matRope));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const coilTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.028 * S, 0.030 * S, 0.006 * S, 1, 2.5));
    const coilTie = makeMesh('crate_rope_coil_tie', coilTieGeo, matCanvas);
    coilTie.position.set(coilX + 0.006 * S, coilY + rCoil, 0);
    animGroup.add(coilTie);
    coilTieGeo.dispose();
  }

  // 4. Front Brass Lock Plate, Oasis Seal Gem & Rear Barrel Hinges
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.064 * S, 0.048 * S],
      [0.064 * S, 0.048 * S],
      [0.054 * S, -0.056 * S],
      [0, -0.088 * S],
      [-0.054 * S, -0.056 * S]
    ],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('crate_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + L.railOut + 0.006 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const sealGem = markNamedPart(makeMesh('crate_oasis_seal', sealGeo, matSeal, false));
  sealGem.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + L.railOut + 0.022 * S);
  animGroup.add(sealGem);
  sealGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.095 * S, 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.088 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const hx = sx * (L.baseW * 0.28);
    const hTag = sx > 0 ? 'l' : 'r';
    const barrel = makeMesh(`crate_hinge_barrel_${hTag}`, hingeBarrelGeo, matIron);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(barrel);

    const leaf = makeMesh(`crate_hinge_leaf_${hTag}`, hingeLeafGeo, matIron);
    leaf.position.set(hx, L.lidHingeY - 0.052 * S, L.lidHingeZ - L.railOut - 0.004 * S);
    animGroup.add(leaf);
  }
  hingeBarrelGeo.dispose();
  hingeLeafGeo.dispose();

  // 5. Front Desert Caravan Stencil Decal (clear of front battens and lock plate)
  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2311';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3B2311';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OASIS SUPPLY', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#7A3219';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('CARAVAN #04', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.40, L.baseH * 0.34], {
    face: '+z',
    offsetUV: [0, -0.045 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Interior Desert Cargo Pack (strictly below lidHingeY for zero closed-lid clipping)
  if (hasCargoPack) {
    const innerW = L.baseW - L.wallThick * 2.0 - 0.03 * S;
    const innerD = L.baseD - L.wallThick * 2.0 - 0.03 * S;
    const padH = 0.026 * S;
    const linerGeo = makeRoundedBox(innerW, padH, innerD, 0.008 * S, 1, 2.2);
    const linerMesh = markNamedPart(makeMesh('crate_canvas_liner', linerGeo, matCanvas));
    linerMesh.position.set(0, L.cavityFloorY + padH * 0.5, 0);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    const cargoFloorY = L.cavityFloorY + padH;

    // Rolled desert tarp on left-rear
    const rRoll = 0.068 * S;
    const rollLen = innerW * 0.48;
    const rollGeo = makeLatheProfile([
      [0, -rollLen * 0.5],
      [rRoll * 0.94, -rollLen * 0.5],
      [rRoll, -rollLen * 0.42],
      [rRoll * 0.97, 0],
      [rRoll, rollLen * 0.42],
      [rRoll * 0.94, rollLen * 0.5],
      [0, rollLen * 0.5]
    ], 14);
    const rollMesh = markNamedPart(makeMesh('cargo_canvas_roll', rollGeo, matCanvas));
    rollMesh.rotation.z = Math.PI * 0.5;
    rollMesh.position.set(-innerW * 0.18, cargoFloorY + rRoll * 0.92, -innerD * 0.22);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    const rollStrapGeo = new THREE.TorusGeometry(rRoll * 1.03, 0.008 * S, 6, 14);
    for (const sx of [-1, 1]) {
      const strap = makeMesh(`cargo_roll_strap_${sx > 0 ? 'l' : 'r'}`, rollStrapGeo, matRope);
      strap.rotation.y = Math.PI * 0.5;
      strap.position.set(-innerW * 0.18 + sx * rollLen * 0.28, cargoFloorY + rRoll * 0.92, -innerD * 0.22);
      animGroup.add(strap);
    }
    rollStrapGeo.dispose();

    // Two glazed terracotta spice amphorae
    const rJar = 0.072 * S;
    const jarH = Math.min(0.24 * S, L.lidHingeY - cargoFloorY - 0.035 * S);
    const jarGeo = makeLatheProfile([
      [0, 0],
      [rJar * 0.62, 0],
      [rJar * 0.96, jarH * 0.28],
      [rJar, jarH * 0.56],
      [rJar * 0.56, jarH * 0.80],
      [rJar * 0.44, jarH * 0.92],
      [rJar * 0.54, jarH],
      [0, jarH]
    ], 14);
    const corkGeo = makeLatheProfile([
      [0, 0],
      [rJar * 0.34, 0],
      [rJar * 0.40, 0.032 * S],
      [0, 0.032 * S]
    ], 10);

    const jarCoords = [
      ['a', innerW * 0.24, -innerD * 0.14],
      ['b', innerW * 0.18, innerD * 0.20]
    ];
    for (const [jTag, jx, jz] of jarCoords) {
      const jar = markNamedPart(makeMesh(`cargo_spice_jar_${jTag}`, jarGeo, matClay));
      jar.position.set(jx, cargoFloorY, jz);
      animGroup.add(jar);

      const cork = makeMesh(`cargo_jar_cork_${jTag}`, corkGeo, matWoodTrim);
      cork.position.set(jx, cargoFloorY + jarH - 0.008 * S, jz);
      animGroup.add(cork);
    }
    jarGeo.dispose();
    corkGeo.dispose();

    // Brass desert canteen on left-front
    const rCanteen = 0.076 * S;
    const canteenGeo = makeLatheProfile([
      [0, -0.032 * S],
      [rCanteen * 0.78, -0.030 * S],
      [rCanteen, 0],
      [rCanteen * 0.78, 0.030 * S],
      [0, 0.032 * S]
    ], 14);
    const canteenMesh = markNamedPart(makeMesh('cargo_brass_canteen', canteenGeo, matBrass));
    canteenMesh.rotation.x = Math.PI * 0.5;
    canteenMesh.position.set(-innerW * 0.22, cargoFloorY + rCanteen * 0.96, innerD * 0.18);
    animGroup.add(canteenMesh);
    canteenGeo.dispose();

    const canteenNeckGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.022 * S, 0.034 * S],
      [0, 0.034 * S]
    ], 10);
    const canteenNeck = makeMesh('cargo_canteen_cap', canteenNeckGeo, matIron);
    canteenNeck.position.set(-innerW * 0.22, cargoFloorY + rCanteen * 1.88, innerD * 0.18);
    animGroup.add(canteenNeck);
    canteenNeckGeo.dispose();
  }

  // 7. Articulated Hinged Battened Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidSlabGeo = makeRoundedBox(L.baseW + 0.036 * S, L.lidH, L.baseD + 0.036 * S, 0.014 * S, 2, L.smoothVal, 0.96);
  const lidMesh = markNamedPart(makeMesh('crate_lid_slab', lidSlabGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidSlabGeo.dispose();

  // Three top battens for top-down silhouette richness
  const lidBattenH = 0.024 * S;
  const lidBattenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, lidBattenH, L.baseD + 0.016 * S, 0.007 * S, 2, L.smoothVal));
  for (const [bTag, bx] of [['l', L.baseW * 0.36], ['r', -L.baseW * 0.36]]) {
    const batten = makeMesh(`crate_lid_batten_${bTag}`, lidBattenGeo, matWoodTrim);
    batten.position.set(bx, L.lidH + lidBattenH * 0.38, L.baseD * 0.5);
    lidOffset.add(batten);
  }
  lidBattenGeo.dispose();

  // Forged iron lid hinge straps extending forward from rear hinge
  const strapLen = L.baseD * 0.72;
  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, strapLen, 0.005 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const hx = sx * (L.baseW * 0.28);
    const hTag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`crate_lid_strap_${hTag}`, lidStrapGeo, matIron);
    strap.position.set(hx, L.lidH + 0.008 * S, strapLen * 0.5 + 0.012 * S);
    lidOffset.add(strap);

    const strapRiv = makeMesh(`crate_lid_rivet_${hTag}`, rivetGeo, matBrass);
    strapRiv.position.set(hx, L.lidH + 0.018 * S, strapLen * 0.82);
    lidOffset.add(strapRiv);
  }
  lidStrapGeo.dispose();
  rivetGeo.dispose();

  // Front brass hasp hanging over lock plate
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.092 * S, 0.022 * S, 0.007 * S, 1, 2.5));
  const hasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.008 * S, L.baseD + 0.024 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Top-down desert sunburst emblem decal centered cleanly between lid straps
  const matTopEmblem = makeCanvasDecal('mat_crate_top_emblem', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      primaryColor: '#4A2C16',
      accentColor: '#9E4B24',
      transparentBg: true
    });
  }, { width: 256, height: 256, roughness: 0.76, metalness: 0.02, clipCircle: true });

  mountSurfaceDecal('crate_lid_emblem', lidMesh, matTopEmblem, [L.baseD * 0.42, L.baseD * 0.42], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 8. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.skidH + L.baseH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.018 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.04 * S, L.skidH + L.baseH * 0.54, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_crate_body',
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