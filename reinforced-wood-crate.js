// Asset: reinforced_wood_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy timber cargo crate on pallet skids with forged iron brackets, optional diagonal braces, hinged lid & packed interior supplies.
// Rig: hinge_mechanism (lid_pivot at upper-rear rim) | Sockets: interior_socket, top_stack.

export const meta = {
  id: 'reinforced_wood_crate',
  name: 'Reinforced Wood Crate',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_container', 'destructible_cover', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['crate', 'wood', 'reinforced', 'cargo', 'supply', 'destructible', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow crate cavity for supply pickups, loot drops, or status VFX',
    top_stack: 'Top center of closed lid for stacking smaller crates, lanterns, or tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'timber_iron',
      options: ['timber_iron', 'military_olive', 'dockyard_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.24,
      step: 0.04
    },
    hasDiagonalBraces: {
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
      label: 'Heavy Timber Supply Crate',
      values: { colorway: 'timber_iron', accentColor: '', crateWidth: 0.96, hasDiagonalBraces: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dockyard Box',
      values: { colorway: 'dockyard_cedar', accentColor: '', crateWidth: 0.76, hasDiagonalBraces: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Military Cargo Crate',
      values: { colorway: 'military_olive', accentColor: '', crateWidth: 1.24, hasDiagonalBraces: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Supply Drop',
      values: { colorway: 'military_olive', accentColor: '#00E5FF', crateWidth: 1.00, hasDiagonalBraces: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Cedar Crate',
      values: { colorway: 'dockyard_cedar', accentColor: '#FF9E2C', crateWidth: 1.16, hasDiagonalBraces: false, openAmount: 0.7, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'hazard_steel_barrel',
    'wooden_shipping_pallet',
    'heavy_iron_crowbar',
    'strapped_supply_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['timber_iron', 'military_olive', 'dockyard_cedar'], 'timber_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.76, 1.24, 0.96);
  const hasDiagonalBraces = options.hasDiagonalBraces !== undefined ? Boolean(options.hasDiagonalBraces) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasDiagonalBraces, openAmount, nightMode, scale: scaleVal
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
    timber_iron: {
      wood: '#9C6B3F',
      trimWood: '#734B29',
      iron: '#3A414A',
      brass: '#D4A24C',
      cloth: '#58624D',
      canister: '#525964',
      beacon: '#FF9E2C',
      stencilBg: '#2E333B',
      stencilInk: '#F4C64E'
    },
    military_olive: {
      wood: '#5E6B47',
      trimWood: '#465234',
      iron: '#2F363D',
      brass: '#C9A34E',
      cloth: '#7A6848',
      canister: '#414B43',
      beacon: '#00E5FF',
      stencilBg: '#262E24',
      stencilInk: '#E8DFB8'
    },
    dockyard_cedar: {
      wood: '#A8623B',
      trimWood: '#6E3E24',
      iron: '#424954',
      brass: '#E0AC4F',
      cloth: '#3D5C70',
      canister: '#5E6670',
      beacon: '#FF6B4A',
      stencilBg: '#2F3640',
      stencilInk: '#FFF2D6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.timber_iron;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseD = 0.88 * S;
  const skidH = 0.068 * S;
  const bodyH = 0.72 * S;
  const wallThick = 0.064 * S;
  const battenW = 0.086 * S;
  const lidThick = 0.072 * S;
  const lidOverhang = 0.024 * S;
  const lidHingeY = skidH + bodyH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = skidH + bodyH * 0.18;
  const innerW = baseW - wallThick * 2 - 0.024 * S;
  const innerD = baseD - wallThick * 2 - 0.024 * S;
  const smoothK = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);

  const L = strictLayout({
    S, baseW, baseD, skidH, bodyH, wallThick, battenW, lidThick, lidOverhang,
    lidHingeY, lidHingeZ, cavityFloorY, innerW, innerD, smoothK, hasDiagonalBraces
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matTrimWood = makeMat('mat_crate_trim_wood', 'wood_natural', {
    color: pal.trimWood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_crate_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matCanister = makeMat('mat_crate_canister', 'secondary_trim', {
    color: pal.canister, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82
  });
  const matBeacon = makeMat('mat_crate_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.timber_iron;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_trim_wood) matByName.mat_crate_trim_wood.color.set(p.trimWood);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_cloth) matByName.mat_crate_cloth.color.set(p.cloth);
    if (matByName.mat_crate_canister) matByName.mat_crate_canister.color.set(p.canister);
    if (matByName.mat_crate_beacon) {
      matByName.mat_crate_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_crate_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_crate_beacon, bHex, 1.45);
    }
  });

  // 1. Pallet Skids (3 floor runners embedded 0.010*S into crate bottom)
  const skidGeo = makeRoundedBox(0.105 * S, L.skidH + 0.010 * S, L.baseD - 0.032 * S, 0.012 * S, 2, L.smoothK);
  const skidXs = [-(L.baseW * 0.5 - 0.11 * S), 0, L.baseW * 0.5 - 0.11 * S];
  const skidTags = ['r', 'c', 'l'];
  for (let i = 0; i < skidXs.length; i++) {
    const skid = markNamedPart(makeMesh(`crate_skid_${skidTags[i]}`, skidGeo, matTrimWood));
    skid.position.set(skidXs[i], (L.skidH + 0.010 * S) * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Hollow Main Crate Body (native upward-opening cavity)
  const bodyGeo = makeRecessedPanel(L.baseW, L.bodyH, L.baseD, L.wallThick, L.bodyH * 0.82, 0.014 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('crate_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.skidH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Outer Timber Perimeter Framing (corner posts + stepped horizontal rails, zero coplanar overlap)
  const cornerPostGeo = makeRoundedBox(L.battenW, L.bodyH - 0.008 * S, L.battenW, 0.012 * S, 2, L.smoothK);
  const fbRailGeo = makeRoundedBox(L.baseW - L.battenW * 1.15, L.battenW * 0.82, 0.034 * S, 0.009 * S, 2, L.smoothK);
  const lrRailGeo = makeRoundedBox(0.034 * S, L.battenW * 0.82, L.baseD - L.battenW * 1.15, 0.009 * S, 2, L.smoothK);
  const cornerIronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.battenW + 0.018 * S, 0.11 * S, L.battenW + 0.018 * S, 0.012 * S, 2, L.smoothK));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.baseW * 0.5 - L.battenW * 0.5 + 0.018 * S);
      const cz = sz * (L.baseD * 0.5 - L.battenW * 0.5 + 0.018 * S);

      const post = makeMesh(`crate_post_${tag}`, cornerPostGeo, matTrimWood);
      post.position.set(cx, L.skidH + L.bodyH * 0.5, cz);
      animGroup.add(post);

      for (const [bTag, by] of [['bot', L.skidH + 0.056 * S], ['top', L.lidHingeY - 0.056 * S]]) {
        const bracket = makeMesh(`crate_corner_iron_${tag}_${bTag}`, cornerIronGeo, matIron);
        bracket.position.set(cx, by, cz);
        animGroup.add(bracket);

        const rivZ = makeMesh(`crate_rivet_z_${tag}_${bTag}`, rivetGeo, matBrass);
        rivZ.position.set(cx, by, cz + sz * (L.battenW * 0.5 + 0.010 * S));
        animGroup.add(rivZ);

        const rivX = makeMesh(`crate_rivet_x_${tag}_${bTag}`, rivetGeo, matBrass);
        rivX.position.set(cx + sx * (L.battenW * 0.5 + 0.010 * S), by, cz);
        animGroup.add(rivX);
      }
    }
  }

  for (const sz of [-1, 1]) {
    const fTag = sz > 0 ? 'f' : 'b';
    for (const [rTag, ry] of [['bot', L.skidH + L.battenW * 0.42], ['top', L.lidHingeY - L.battenW * 0.42]]) {
      const rail = makeMesh(`crate_rail_${fTag}_${rTag}`, fbRailGeo, matTrimWood);
      rail.position.set(0, ry, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rail);
    }
  }
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    for (const [rTag, ry] of [['bot', L.skidH + L.battenW * 0.42], ['top', L.lidHingeY - L.battenW * 0.42]]) {
      const rail = makeMesh(`crate_rail_${sTag}_${rTag}`, lrRailGeo, matTrimWood);
      rail.position.set(sx * (L.baseW * 0.5 + 0.008 * S), ry, 0);
      animGroup.add(rail);
    }
  }
  cornerPostGeo.dispose(); fbRailGeo.dispose(); lrRailGeo.dispose(); cornerIronGeo.dispose();

  // 4. Optional Diagonal Timber Braces & Iron Cross Gussets (Structure Knob)
  if (L.hasDiagonalBraces) {
    const yBotBrace = L.skidH + L.battenW * 0.84;
    const yTopBrace = L.lidHingeY - L.battenW * 0.84;
    const xSpan = L.baseW * 0.5 - L.battenW * 0.92;
    const zSpan = L.baseD * 0.5 - L.battenW * 0.92;
    const rBrace = 0.024 * S;

    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.062 * S], [0.062 * S, 0], [0, -0.062 * S], [-0.062 * S, 0]],
      0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));

    for (const sz of [-1, 1]) {
      const tag = sz > 0 ? 'f' : 'b';
      const zPlane = sz * (L.baseD * 0.5 + 0.004 * S);
      makeStrutBetween(
        `crate_brace_${tag}_a`,
        [-xSpan, yBotBrace, zPlane],
        [xSpan, yTopBrace, zPlane],
        rBrace, matTrimWood, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `crate_brace_${tag}_b`,
        [-xSpan, yTopBrace, zPlane - sz * 0.004 * S],
        [xSpan, yBotBrace, zPlane - sz * 0.004 * S],
        rBrace * 0.92, matTrimWood, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
      const gus = makeMesh(`crate_gusset_${tag}`, gussetGeo, matIron);
      gus.position.set(0, (yBotBrace + yTopBrace) * 0.5, zPlane + sz * 0.016 * S);
      animGroup.add(gus);
    }

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const xPlane = sx * (L.baseW * 0.5 + 0.004 * S);
      makeStrutBetween(
        `crate_brace_${tag}_a`,
        [xPlane, yBotBrace, -zSpan],
        [xPlane, yTopBrace, zSpan],
        rBrace, matTrimWood, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
      const gus = makeMesh(`crate_gusset_${tag}`, gussetGeo, matIron);
      gus.rotation.y = Math.PI * 0.5;
      gus.position.set(xPlane + sx * 0.016 * S, (yBotBrace + yTopBrace) * 0.5, 0);
      animGroup.add(gus);
    }
    gussetGeo.dispose();
  }

  // 5. Side Carry Handles (Iron Backing Plates + Bridged Loops + Bail Rings)
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.095 * S, 0.22 * S, 0.006 * S, 1, 2.8));
  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  const rHandle = 0.068 * S;
  const handleLoopGeo = new THREE.TorusGeometry(rHandle, 0.012 * S, 8, 16, Math.PI);

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.baseW * 0.5 + 0.018 * S);
    const hy = L.skidH + L.bodyH * 0.54;

    const plate = markNamedPart(makeMesh(`crate_handle_plate_${sTag}`, handlePlateGeo, matIron));
    plate.position.set(hx, hy, 0);
    animGroup.add(plate);

    for (const sz of [-1, 1]) {
      const staple = makeMesh(`crate_handle_staple_${sTag}_${sz > 0 ? 'f' : 'b'}`, stapleGeo, matBrass);
      staple.position.set(hx + sx * 0.014 * S, hy + 0.010 * S, sz * rHandle);
      animGroup.add(staple);
    }

    const bail = makeMesh(`crate_handle_bail_${sTag}`, handleLoopGeo, matIron);
    bail.rotation.set(Math.PI, Math.PI * 0.5, sx * 0.26);
    bail.position.set(hx + sx * 0.018 * S, hy + 0.010 * S, 0);
    animGroup.add(bail);
  }
  handlePlateGeo.dispose(); stapleGeo.dispose(); handleLoopGeo.dispose();

  // 6. Front Cargo Manifest Plate + Decals (Unobstructed on both brace states)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.13 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const frontPlaque = markNamedPart(makeMesh('crate_front_plaque', plaqueGeo, matIron));
  frontPlaque.position.set(0, L.skidH + L.bodyH * 0.50, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(frontPlaque);

  const rearPlaque = makeMesh('crate_rear_plaque', plaqueGeo, matIron);
  rearPlaque.position.set(0, L.skidH + L.bodyH * 0.50, -(L.baseD * 0.5 + 0.028 * S));
  animGroup.add(rearPlaque);
  plaqueGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencilInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.stencilInk;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUPPLY-04', w * 0.5, h * 0.36, w - 32);
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('REINFORCED // 250KG', w * 0.5, h * 0.66, w - 32);
    for (let b = 0; b < 14; b++) {
      ctx2d.fillRect(28 + b * 14, h * 0.78, b % 3 === 0 ? 7 : 4, 14);
    }
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('crate_front_stencil_decal', frontPlaque, matFrontStencil, [0.245 * S, 0.105 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearStencil = makeCanvasDecal('mat_crate_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencilInk;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.stencilInk;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOT #88-B', w * 0.5, h * 0.40, w - 36);
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('INSPECTED OK', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.15 });

  mountSurfaceDecal('crate_rear_stencil_decal', rearPlaque, matRearStencil, [0.245 * S, 0.105 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Front Latch Plate & Armored Status Beacon Affordance
  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072 * S, 0.052 * S], [0.072 * S, 0.052 * S], [0.058 * S, -0.068 * S], [0, -0.092 * S], [-0.058 * S, -0.068 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('crate_latch_plate', latchPlateGeo, matIron));
  latchPlate.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.022 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const bezelGeo = new THREE.CylinderGeometry(0.026 * S, 0.030 * S, 0.018 * S, 12);
  const beaconBezel = makeMesh('crate_beacon_bezel', bezelGeo, matBrass);
  beaconBezel.rotation.x = Math.PI * 0.5;
  beaconBezel.position.set(0, L.lidHingeY - 0.064 * S, L.baseD * 0.5 + 0.034 * S);
  animGroup.add(beaconBezel);
  bezelGeo.dispose();

  const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
  const beaconCore = markNamedPart(makeMesh('crate_status_beacon', beaconGeo, matBeacon, false));
  beaconCore.position.set(0, L.lidHingeY - 0.064 * S, L.baseD * 0.5 + 0.044 * S);
  animGroup.add(beaconCore);
  beaconGeo.dispose();

  // 8. Rear Hinge Knuckles (Visual mechanical bridge along lid_pivot axis)
  const rPin = 0.020 * S;
  const knuckleGeo = new THREE.CylinderGeometry(rPin, rPin, 0.11 * S, 12);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.14 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  for (const [hTag, hx] of [['l', L.baseW * 0.28], ['r', -L.baseW * 0.28]]) {
    const kn = markNamedPart(makeMesh(`crate_hinge_knuckle_${hTag}`, knuckleGeo, matBrass));
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(kn);

    const lowerLeaf = makeMesh(`crate_hinge_leaf_bot_${hTag}`, hingeStrapGeo, matIron);
    lowerLeaf.position.set(hx, L.lidHingeY - 0.072 * S, L.lidHingeZ - 0.014 * S);
    animGroup.add(lowerLeaf);
  }
  knuckleGeo.dispose(); hingeStrapGeo.dispose();

  // 9. Interior Padded Liner & Packed Supply Cargo (fits cleanly below lidHingeY)
  const linerGeo = makeRoundedBox(L.innerW, 0.036 * S, L.innerD, 0.010 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('crate_interior_liner', linerGeo, matCloth));
  linerMesh.position.set(0, L.cavityFloorY + 0.018 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const cargoBaseY = L.cavityFloorY + 0.032 * S;
  const rCanister = Math.min(L.innerW, L.innerD) * 0.145;
  const canisterH = 0.34 * S;
  const canisterGeo = makeLatheProfile([
    [0, 0],
    [rCanister * 0.92, 0],
    [rCanister, 0.024 * S],
    [rCanister, canisterH * 0.78],
    [rCanister * 0.84, canisterH * 0.88],
    [rCanister * 0.52, canisterH * 0.92],
    [rCanister * 0.52, canisterH],
    [0, canisterH]
  ], 14, null, 35);

  const canisterRingGeo = new THREE.TorusGeometry(rCanister * 0.96, 0.008 * S, 8, 16);
  for (const [cIdx, cx, cz] of [[1, -L.innerW * 0.24, -L.innerD * 0.16], [2, -L.innerW * 0.24, L.innerD * 0.20]]) {
    const can = markNamedPart(makeMesh(`crate_supply_canister_${cIdx}`, canisterGeo, matCanister));
    can.position.set(cx, cargoBaseY, cz);
    animGroup.add(can);

    const ring = makeMesh(`crate_canister_band_${cIdx}`, canisterRingGeo, matBrass);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(cx, cargoBaseY + canisterH * 0.52, cz);
    animGroup.add(ring);
  }
  canisterGeo.dispose(); canisterRingGeo.dispose();

  const parcelW = L.innerW * 0.42;
  const parcelH = 0.24 * S;
  const parcelD = L.innerD * 0.64;
  const parcelGeo = makeRoundedBox(parcelW, parcelH, parcelD, 0.018 * S, 2, 2.3);
  const parcel = markNamedPart(makeMesh('crate_supply_parcel', parcelGeo, matCloth));
  parcel.position.set(L.innerW * 0.20, cargoBaseY + parcelH * 0.5, 0.02 * S);
  parcel.rotation.y = (rand() - 0.5) * 0.12;
  animGroup.add(parcel);
  parcelGeo.dispose();

  const strapGeo = makeRoundedBox(parcelW + 0.016 * S, parcelH + 0.016 * S, 0.032 * S, 0.006 * S, 1, 2.8);
  for (const [sIdx, szOff] of [[1, -parcelD * 0.24], [2, parcelD * 0.24]]) {
    const strap = makeMesh(`crate_parcel_strap_${sIdx}`, strapGeo, matTrimWood);
    strap.position.set(parcel.position.x, parcel.position.y, parcel.position.z + szOff);
    strap.rotation.y = parcel.rotation.y;
    animGroup.add(strap);
  }
  strapGeo.dispose();

  // 10. Hinged Reinforced Lid (Zeroed Rest Pose lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidW = L.baseW + L.lidOverhang * 2;
  const lidD = L.baseD + L.lidOverhang * 2;
  const lidCoreGeo = makeRoundedBox(lidW, L.lidThick, lidD, 0.014 * S, 2, L.smoothK);
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidCoreGeo, matWood));
  lidMesh.position.set(0, L.lidThick * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidCoreGeo.dispose();

  // Raised perimeter stacking frame on lid top (stepped cleanly above lidThick)
  const lidTrimH = 0.022 * S;
  const lidFbTrimGeo = makeRoundedBox(lidW - 0.024 * S, lidTrimH, 0.072 * S, 0.008 * S, 1, L.smoothK);
  const lidLrTrimGeo = makeRoundedBox(0.072 * S, lidTrimH, lidD - 0.168 * S, 0.008 * S, 1, L.smoothK);
  for (const [tTag, tz] of [['f', L.baseD + L.lidOverhang - 0.048 * S], ['b', -L.lidOverhang + 0.048 * S]]) {
    const trim = makeMesh(`crate_lid_trim_${tTag}`, lidFbTrimGeo, matTrimWood);
    trim.position.set(0, L.lidThick + lidTrimH * 0.45, tz);
    lidOffset.add(trim);
  }
  for (const sx of [-1, 1]) {
    const trim = makeMesh(`crate_lid_trim_${sx > 0 ? 'l' : 'r'}`, lidLrTrimGeo, matTrimWood);
    trim.position.set(sx * (lidW * 0.5 - 0.048 * S), L.lidThick + lidTrimH * 0.45, L.baseD * 0.5);
    lidOffset.add(trim);
  }
  lidFbTrimGeo.dispose(); lidLrTrimGeo.dispose();

  // Lid Iron Corner Caps, Top Straps & Front Hasp
  const lidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.lidThick + 0.028 * S, 0.11 * S, 0.012 * S, 1, L.smoothK));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`crate_lid_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCapGeo, matIron);
      cap.position.set(sx * (lidW * 0.5 - 0.048 * S), (L.lidThick + 0.012 * S) * 0.5, L.baseD * 0.5 + sz * (lidD * 0.5 - 0.048 * S));
      lidOffset.add(cap);

      const topRivet = makeMesh(`crate_lid_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      topRivet.position.set(cap.position.x, L.lidThick + lidTrimH + 0.004 * S, cap.position.z);
      lidOffset.add(topRivet);
    }
  }
  lidCapGeo.dispose(); rivetGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, lidD + 0.014 * S, 0.005 * S, 1, 2.8));
  for (const [sTag, sx] of [['l', L.baseW * 0.28], ['r', -L.baseW * 0.28]]) {
    const strap = makeMesh(`crate_lid_strap_${sTag}`, lidStrapGeo, matIron);
    strap.position.set(sx, L.lidThick + lidTrimH + 0.006 * S, L.baseD * 0.5);
    lidOffset.add(strap);
  }
  lidStrapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.092 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const lidHasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matBrass));
  lidHasp.position.set(0, 0.008 * S, L.baseD + L.lidOverhang + 0.006 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  // Top-Down Handling Stencil Decal on unobstructed lid top
  const matTopStencil = makeCanvasDecal('mat_crate_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencilInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.stencilInk;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THIS SIDE UP', w * 0.5, h * 0.34, w - 48);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('HEAVY // STACK MAX 3', w * 0.5, h * 0.68, w - 48);
  }, { width: 256, height: 256, roughness: 0.68, metalness: 0.05 });

  mountSurfaceDecal('crate_top_stencil_decal', lidMesh, matTopStencil, [L.baseW * 0.42, L.baseD * 0.42], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 11. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + lidTrimH + 0.006 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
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