// Asset: arena_cinder_block | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Tactical double-core hollow concrete cinder block cover cluster with steel guards, rebar & arena beacon.
export const meta = {
  id: 'arena_cinder_block',
  name: 'Arena Cinder Block',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'tactical_cover', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['arena', 'cinder_block', 'concrete', 'cover', 'barricade', 'industrial', 'debris'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top surface of the cinder block stack for placing ammo crates, turrets, or small props',
    front_entry: 'Front cover face anchor for impact VFX or mounted tactical gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arena_concrete',
      options: ['arena_concrete', 'hazard_foundry', 'tactical_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.24,
      step: 0.04
    },
    blockTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasRebar: {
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
      label: 'Arena Cover Stack',
      values: { colorway: 'arena_concrete', accentColor: '', blockWidth: 0.96, blockTiers: 2, hasRebar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Low Block',
      values: { colorway: 'tactical_slate', accentColor: '', blockWidth: 0.76, blockTiers: 1, hasRebar: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy 3-Tier Barricade',
      values: { colorway: 'hazard_foundry', accentColor: '', blockWidth: 1.24, blockTiers: 3, hasRebar: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Arena Beacon',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', blockWidth: 1.00, blockTiers: 2, hasRebar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Stacked Wall',
      values: { colorway: 'hazard_foundry', accentColor: '#FF9E2C', blockWidth: 1.12, blockTiers: 3, hasRebar: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'concrete_jersey_barrier',
    'sandbag_cover_wall',
    'arena_hazard_barrel',
    'shattered_rubble_pile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arena_concrete', 'hazard_foundry', 'tactical_slate'], 'arena_concrete');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.76, 1.24, 0.96);
  const blockTiers = clampInt(options.blockTiers, 1, 3, 2);
  const hasRebar = options.hasRebar !== undefined ? Boolean(options.hasRebar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockWidth, blockTiers, hasRebar, nightMode, scale: scaleVal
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
    arena_concrete: { concrete: '#8A9099', concreteAlt: '#6F757E', steel: '#3A414A', rebar: '#5A463B', paint: '#E6A82E', beacon: '#00E5FF' },
    hazard_foundry: { concrete: '#7D7A74', concreteAlt: '#5E5B55', steel: '#2E333B', rebar: '#6B3E2B', paint: '#E85D2A', beacon: '#FF9E2C' },
    tactical_slate: { concrete: '#646D78', concreteAlt: '#4C545E', steel: '#2B313A', rebar: '#4E5660', paint: '#2F6FD6', beacon: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.arena_concrete;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const blockW = blockWidth * S;
  const blockH = 0.42 * S;
  const blockD = 0.46 * S;
  const wallT = Math.max(0.062 * S, blockD * 0.145);
  const webT = Math.max(0.068 * S, blockW * 0.082);
  const coreW = Math.max(0.12 * S, (blockW - wallT * 2 - webT) * 0.5);
  const coreD = Math.max(0.14 * S, blockD - wallT * 2);
  const coreOffsetX = webT * 0.5 + coreW * 0.5;
  const padH = 0.020 * S;
  const rRebar = 0.015 * S;
  const rBolt = 0.012 * S;
  const rLug = 0.044 * S;

  const L = strictLayout({
    S, blockW, blockH, blockD, wallT, webT, coreW, coreD, coreOffsetX,
    padH, rRebar, rBolt, rLug, blockTiers, hasRebar
  });

  const matConcrete = makeMat('mat_cinder_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matConcreteAlt = makeMat('mat_cinder_mortar', 'stone_mineral', {
    color: pal.concreteAlt,
    roughness: 0.91,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_cinder_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matRebar = makeMat('mat_cinder_rebar', 'metal_hardware', {
    color: pal.rebar,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.82,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matPaint = makeMat('mat_cinder_paint', 'secondary_trim', {
    color: pal.paint,
    roughness: 0.54,
    metalness: 0.06
  });
  const matBeacon = makeMat('mat_cinder_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arena_concrete;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_cinder_concrete) matByName.mat_cinder_concrete.color.set(p.concrete);
    if (matByName.mat_cinder_mortar) matByName.mat_cinder_mortar.color.set(p.concreteAlt);
    if (matByName.mat_cinder_steel) matByName.mat_cinder_steel.color.set(p.steel);
    if (matByName.mat_cinder_rebar) matByName.mat_cinder_rebar.color.set(p.rebar);
    if (matByName.mat_cinder_paint) matByName.mat_cinder_paint.color.set(p.paint);
    if (matByName.mat_cinder_beacon) {
      matByName.mat_cinder_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_cinder_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_cinder_beacon, bHex, 1.35);
    }
  });

  function buildCinderBlockGeo(w, h, d, cW, cD, cOffX, singleCore) {
    const hw = w * 0.5;
    const hd = d * 0.5;
    const notchX = 0.022 * S;
    const notchZ = d * 0.22;
    const outerPts = [
      [-hw, -hd],
      [hw, -hd],
      [hw, -notchZ],
      [hw - notchX, -notchZ * 0.72],
      [hw - notchX, notchZ * 0.72],
      [hw, notchZ],
      [hw, hd],
      [-hw, hd],
      [-hw, notchZ],
      [-hw + notchX, notchZ * 0.72],
      [-hw + notchX, -notchZ * 0.72],
      [-hw, -notchZ]
    ];
    const makeHoleCW = (cx, hW, hD) => {
      const ch = Math.min(hW, hD) * 0.16;
      return [
        [cx - hW + ch, -hD],
        [cx - hW, -hD + ch],
        [cx - hW, hD - ch],
        [cx - hW + ch, hD],
        [cx + hW - ch, hD],
        [cx + hW, hD - ch],
        [cx + hW, -hD + ch],
        [cx + hW - ch, -hD]
      ];
    };
    const holes = singleCore
      ? [makeHoleCW(0, cW * 0.5, cD * 0.5)]
      : [makeHoleCW(-cOffX, cW * 0.5, cD * 0.5), makeHoleCW(cOffX, cW * 0.5, cD * 0.5)];
    const bevel = 0.014 * S;
    const geo = makeBeveledExtrude(outerPts, Math.max(0.08 * S, h - bevel * 2), bevel, {
      axis: 'y',
      cornerRadius: 0.012 * S,
      bevelSegments: 2,
      bevelHighlight: 0.14,
      holes
    });
    return bakeConvexEdgeHighlight(geo, 0.10, 0.32);
  }

  const block1Geo = buildCinderBlockGeo(L.blockW, L.blockH, L.blockD, L.coreW, L.coreD, L.coreOffsetX, false);
  block1Geo.computeBoundingBox();
  const realH1 = block1Geo.boundingBox.max.y - block1Geo.boundingBox.min.y;
  const block1Y = -block1Geo.boundingBox.min.y;

  const block1Mesh = markNamedPart(makeMesh('cinder_block_tier_1', block1Geo, matConcrete));
  block1Mesh.position.set(0, block1Y, 0);
  animGroup.add(block1Mesh);
  block1Geo.dispose();

  const tier1TopY = realH1;

  const plugGeo = makeRoundedBox(L.coreW * 0.94, 0.075 * S, L.coreD * 0.94, 0.012 * S, 2, 2.4);
  for (const [idx, sx] of [-1, 1].entries()) {
    const plug = makeMesh(`core_mortar_plug_${idx + 1}`, plugGeo, matConcreteAlt);
    plug.position.set(sx * L.coreOffsetX, 0.042 * S, 0);
    animGroup.add(plug);
  }
  plugGeo.dispose();

  const guardH = realH1 - 0.048 * S;
  const guardArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, guardH, 0.024 * S, 0.006 * S, 2, 2.55));
  const guardSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, guardH, 0.078 * S, 0.006 * S, 2, 2.55));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const frontArm = makeMesh(`corner_guard_front_${tag}`, guardArmGeo, matSteel);
      frontArm.position.set(sx * (L.blockW * 0.5 - 0.028 * S), tier1TopY * 0.5, sz * (L.blockD * 0.5 + 0.008 * S));
      animGroup.add(frontArm);

      const sideArm = makeMesh(`corner_guard_side_${tag}`, guardSideGeo, matSteel);
      sideArm.position.set(sx * (L.blockW * 0.5 + 0.008 * S), tier1TopY * 0.5, sz * (L.blockD * 0.5 - 0.028 * S));
      animGroup.add(sideArm);

      for (const [bIdx, byFrac] of [0.24, 0.76].entries()) {
        const bolt = makeMesh(`guard_bolt_${tag}_${bIdx + 1}`, boltGeo, matRebar);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(sx * (L.blockW * 0.5 - 0.036 * S), tier1TopY * byFrac, sz * (L.blockD * 0.5 + 0.020 * S));
        animGroup.add(bolt);
      }
    }
  }
  guardArmGeo.dispose();
  guardSideGeo.dispose();
  boltGeo.dispose();

  const lugPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.11 * S, 0.14 * S, 0.005 * S, 2, 2.5));
  const lugRingGeo = new THREE.TorusGeometry(L.rLug, 0.012 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`lift_lug_plate_${side}`, lugPlateGeo, matSteel);
    plate.position.set(sx * (L.blockW * 0.5 - 0.014 * S), tier1TopY * 0.5, 0);
    animGroup.add(plate);

    const lug = markNamedPart(makeMesh(`lift_lug_ring_${side}`, lugRingGeo, matRebar));
    lug.rotation.y = Math.PI * 0.5;
    lug.position.set(sx * (L.blockW * 0.5 + 0.006 * S), tier1TopY * 0.5, 0);
    animGroup.add(lug);
  }
  lugPlateGeo.dispose();
  lugRingGeo.dispose();

  const trimStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 0.62, 0.034 * S, 0.014 * S, 0.004 * S, 2, 2.4));
  const frontTrim = makeMesh('hazard_trim_front', trimStripGeo, matPaint);
  frontTrim.position.set(0, tier1TopY - 0.044 * S, L.blockD * 0.5 + 0.006 * S);
  animGroup.add(frontTrim);

  const backTrim = makeMesh('hazard_trim_back', trimStripGeo, matPaint);
  backTrim.position.set(0, tier1TopY - 0.044 * S, -(L.blockD * 0.5 + 0.006 * S));
  animGroup.add(backTrim);
  trimStripGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_arena_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x - 10, 32);
      ctx2d.lineTo(x - 32, 32);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA-04', w * 0.5, h * 0.64, w - 40);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.08 });

  mountSurfaceDecal('arena_block_front_stencil', block1Mesh, matFrontStencil, [L.blockW * 0.44, L.blockH * 0.44], {
    face: '+z',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matBackStencil = makeCanvasDecal('mat_arena_back_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA4B0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6A82E';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CMU-80', w * 0.5, h * 0.40, w - 36);
    ctx2d.fillStyle = '#C8D0DA';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('HEAVY COVER', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.66, metalness: 0.08 });

  mountSurfaceDecal('arena_block_back_stencil', block1Mesh, matBackStencil, [L.blockW * 0.38, L.blockH * 0.40], {
    face: '-z',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  let topStackY = tier1TopY;
  let beaconBaseY = tier1TopY;
  let beaconX = L.blockW * 0.5 - 0.11 * S;
  let beaconZ = L.blockD * 0.5 - 0.10 * S;

  if (L.blockTiers >= 2) {
    const pad1Geo = makeRoundedBox(L.blockW * 0.88, L.padH, L.blockD * 0.88, 0.005 * S, 2, 2.4);
    const pad1 = makeMesh('mortar_pad_tier_2', pad1Geo, matConcreteAlt);
    pad1.position.set(0, tier1TopY + L.padH * 0.5, 0);
    animGroup.add(pad1);
    pad1Geo.dispose();

    const tier2W = L.blockW * 0.76;
    const tier2H = L.blockH * 0.94;
    const tier2D = L.blockD * 0.94;
    const tier2CoreW = Math.max(0.11 * S, (tier2W - L.wallT * 2 - L.webT) * 0.5);
    const tier2CoreD = Math.max(0.12 * S, tier2D - L.wallT * 2);
    const tier2OffX = L.webT * 0.5 + tier2CoreW * 0.5;

    const block2Geo = buildCinderBlockGeo(tier2W, tier2H, tier2D, tier2CoreW, tier2CoreD, tier2OffX, false);
    block2Geo.computeBoundingBox();
    const realH2 = block2Geo.boundingBox.max.y - block2Geo.boundingBox.min.y;
    const tier2BaseY = tier1TopY + L.padH - 0.004 * S;

    const block2Mesh = markNamedPart(makeMesh('cinder_block_tier_2', block2Geo, matConcrete));
    block2Mesh.position.set(-L.blockW * 0.09, tier2BaseY - block2Geo.boundingBox.min.y, 0.008 * S);
    block2Mesh.rotation.y = 0.055;
    animGroup.add(block2Mesh);
    block2Geo.dispose();

    const capW = L.blockW * 0.28;
    const capH = tier2H * 0.56;
    const capD = L.blockD * 0.84;
    const capGeo = buildCinderBlockGeo(capW, capH, capD, capW * 0.44, capD * 0.46, 0, true);
    capGeo.computeBoundingBox();
    const capMesh = markNamedPart(makeMesh('cinder_half_capstone', capGeo, matConcreteAlt));
    capMesh.position.set(L.blockW * 0.36, tier2BaseY - capGeo.boundingBox.min.y, -0.012 * S);
    capMesh.rotation.y = -0.06;
    animGroup.add(capMesh);
    capGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.14 * S, 0.020 * S, 0.005 * S, 2, 2.5));
    for (const [sIdx, sz] of [-1, 1].entries()) {
      const strap = makeMesh(`tier2_tie_strap_${sIdx + 1}`, strapGeo, matSteel);
      strap.position.set(-L.blockW * 0.24, tier1TopY + 0.01 * S, sz * (L.blockD * 0.5 + 0.006 * S));
      animGroup.add(strap);
    }
    strapGeo.dispose();

    topStackY = tier2BaseY + realH2;
    beaconBaseY = tier2BaseY + (capGeo.boundingBox.max.y - capGeo.boundingBox.min.y);
    beaconX = L.blockW * 0.36;
    beaconZ = 0.01 * S;

    if (L.blockTiers >= 3) {
      const pad2Geo = makeRoundedBox(tier2W * 0.84, L.padH, tier2D * 0.84, 0.005 * S, 2, 2.4);
      const pad2 = makeMesh('mortar_pad_tier_3', pad2Geo, matConcreteAlt);
      pad2.position.set(-L.blockW * 0.09, topStackY + L.padH * 0.5, 0.008 * S);
      animGroup.add(pad2);
      pad2Geo.dispose();

      const tier3W = L.blockW * 0.68;
      const tier3H = L.blockH * 0.88;
      const tier3D = L.blockD * 0.88;
      const tier3CoreW = Math.max(0.10 * S, (tier3W - L.wallT * 1.9 - L.webT) * 0.5);
      const tier3CoreD = Math.max(0.11 * S, tier3D - L.wallT * 1.9);
      const tier3OffX = L.webT * 0.48 + tier3CoreW * 0.5;

      const block3Geo = buildCinderBlockGeo(tier3W, tier3H, tier3D, tier3CoreW, tier3CoreD, tier3OffX, false);
      block3Geo.computeBoundingBox();
      const realH3 = block3Geo.boundingBox.max.y - block3Geo.boundingBox.min.y;
      const tier3BaseY = topStackY + L.padH - 0.004 * S;

      const block3Mesh = markNamedPart(makeMesh('cinder_block_tier_3', block3Geo, matConcrete));
      block3Mesh.position.set(-L.blockW * 0.06, tier3BaseY - block3Geo.boundingBox.min.y, -0.006 * S);
      block3Mesh.rotation.y = -0.07;
      animGroup.add(block3Mesh);
      block3Geo.dispose();

      const tieBar = makeStrutBetween(
        'tier3_steel_tie_bar',
        [-L.blockW * 0.34, tier2BaseY + realH2 * 0.45, L.blockD * 0.45],
        [-L.blockW * 0.28, tier3BaseY + realH3 * 0.55, tier3D * 0.44],
        [0.016 * S, 0.016 * S],
        matSteel,
        { embed: 0.015 * S, parent: animGroup }
      );
      markNamedPart(tieBar);

      topStackY = tier3BaseY + realH3;
    }
  }

  const beaconHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.056 * S, 0.13 * S, 0.012 * S, 2, 2.5));
  const beaconHousing = markNamedPart(makeMesh('arena_beacon_housing', beaconHousingGeo, matSteel));
  beaconHousing.position.set(beaconX, beaconBaseY + 0.022 * S, beaconZ);
  animGroup.add(beaconHousing);
  beaconHousingGeo.dispose();

  const beaconLensGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.036 * S, 0.086 * S, 0.014 * S, 2, 2.2));
  const beaconLens = markNamedPart(makeMesh('arena_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(beaconX, beaconBaseY + 0.060 * S, beaconZ);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  const cageArchGeo = makeTaperedTube(
    [[-0.062 * S, 0, 0], [-0.052 * S, 0.052 * S, 0], [0, 0.066 * S, 0], [0.052 * S, 0.052 * S, 0], [0.062 * S, 0, 0]],
    0.009 * S,
    12,
    8
  );
  const cageArch1 = makeMesh('arena_beacon_cage_x', cageArchGeo, matSteel);
  cageArch1.position.set(beaconX, beaconBaseY + 0.034 * S, beaconZ);
  animGroup.add(cageArch1);

  const cageArch2 = makeMesh('arena_beacon_cage_z', cageArchGeo, matSteel);
  cageArch2.position.set(beaconX, beaconBaseY + 0.034 * S, beaconZ);
  cageArch2.rotation.y = Math.PI * 0.5;
  animGroup.add(cageArch2);
  cageArchGeo.dispose();

  if (L.hasRebar) {
    const rebarSpecs = [
      { id: 1, x: -L.coreOffsetX - 0.04 * S, z: -0.02 * S, topY: topStackY + 0.24 * S, bendX: -0.07 * S, bendZ: 0.04 * S },
      { id: 2, x: -L.coreOffsetX + 0.04 * S, z: 0.03 * S, topY: topStackY + 0.16 * S, bendX: 0.04 * S, bendZ: -0.05 * S },
      { id: 3, x: L.coreOffsetX - 0.03 * S, z: 0.02 * S, topY: (L.blockTiers >= 2 ? tier1TopY + 0.42 * S : tier1TopY + 0.22 * S), bendX: 0.06 * S, bendZ: 0.05 * S }
    ];
    const collarGeo = new THREE.CylinderGeometry(L.rRebar * 1.9, L.rRebar * 2.1, 0.026 * S, 8);

    for (const rb of rebarSpecs) {
      const midY = rb.topY * 0.58;
      const pts = [
        [rb.x, 0.05 * S, rb.z],
        [rb.x + rb.bendX * 0.25, midY, rb.z + rb.bendZ * 0.25],
        [rb.x + rb.bendX, rb.topY, rb.z + rb.bendZ]
      ];
      const rodGeo = makeTaperedTube(pts, [L.rRebar, L.rRebar * 0.96, L.rRebar * 0.85], 10, 8);
      const rod = markNamedPart(makeMesh(`rebar_rod_${rb.id}`, rodGeo, matRebar));
      animGroup.add(rod);
      rodGeo.dispose();

      const collar = makeMesh(`rebar_collar_${rb.id}`, collarGeo, matSteel);
      collar.position.set(rb.x, 0.088 * S, rb.z);
      animGroup.add(collar);
    }
    collarGeo.dispose();

    const rubbleSpecs = [
      { id: 1, x: -L.blockW * 0.42, z: L.blockD * 0.5 + 0.10 * S, r: 0.068 * S, sy: 0.58 },
      { id: 2, x: L.blockW * 0.36, z: L.blockD * 0.5 + 0.11 * S, r: 0.056 * S, sy: 0.62 },
      { id: 3, x: L.blockW * 0.5 + 0.11 * S, z: -0.06 * S, r: 0.062 * S, sy: 0.55 },
      { id: 4, x: -L.blockW * 0.28, z: -(L.blockD * 0.5 + 0.10 * S), r: 0.058 * S, sy: 0.60 }
    ];
    for (const ch of rubbleSpecs) {
      const chipGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(ch.r, {
        wSeg: 8, hSeg: 6, amp: 0.22, freq: 2.8, scaleX: 1.25, scaleY: ch.sy, scaleZ: 1.05, seed: 13 + ch.id * 7
      })), 0.12, 0.30);
      chipGeo.computeBoundingBox();
      const chip = makeMesh(`concrete_rubble_chip_${ch.id}`, chipGeo, ch.id % 2 === 0 ? matConcreteAlt : matConcrete);
      chip.position.set(ch.x, -chipGeo.boundingBox.min.y, ch.z);
      chip.rotation.y = (rand() - 0.5) * Math.PI * 2;
      animGroup.add(chip);
      chipGeo.dispose();
    }
  }

  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, tier1TopY * 0.5, L.blockD * 0.5 + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_cinder_block_body',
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