// Asset: wrapped_gift_cube | Pack: holiday | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi wrapped gift cube with hollow cavity, overhanging hinged lid, sculpted silk bow & surprise core
// Rig: hinge_mechanism (lid_pivot at upper-rear rim, Zeroed Rest Pose via lid_open_offset)

export const meta = {
  id: 'wrapped_gift_cube',
  name: 'Wrapped Gift Cube',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['holiday', 'gift', 'present', 'box', 'cube', 'ribbon', 'festive', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow gift box cavity for surprise pickups or glowing status VFX',
    top_stack: 'Top center of the gift lid for stacking small festive props or name cards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'festive_crimson',
      options: ['festive_crimson', 'frost_sapphire', 'mint_emerald', 'midnight_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cubeSize: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.56,
      max: 1.04,
      step: 0.04
    },
    bowTier: {
      type: 'select',
      group: 'structure',
      default: 'lush_ribbon',
      options: ['lush_ribbon', 'compact_knot']
    },
    hasSurpriseCore: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Festive Crimson Gift',
      values: {
        colorway: 'festive_crimson',
        accentColor: '',
        cubeSize: 0.78,
        bowTier: 'lush_ribbon',
        hasSurpriseCore: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Mini Mint Keepsake',
      values: {
        colorway: 'mint_emerald',
        accentColor: '',
        cubeSize: 0.56,
        bowTier: 'compact_knot',
        hasSurpriseCore: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Midnight Surprise',
      values: {
        colorway: 'midnight_gold',
        accentColor: '',
        cubeSize: 1.04,
        bowTier: 'lush_ribbon',
        hasSurpriseCore: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Winter Starlight Box',
      values: {
        colorway: 'frost_sapphire',
        accentColor: '#00E5FF',
        cubeSize: 0.82,
        bowTier: 'lush_ribbon',
        hasSurpriseCore: true,
        openAmount: 0.5,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Tall Compact Ribbon Box',
      values: {
        colorway: 'festive_crimson',
        accentColor: '#FF9E2C',
        cubeSize: 0.88,
        bowTier: 'compact_knot',
        hasSurpriseCore: true,
        openAmount: 0.3,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'festive_ornament_bauble',
    'holiday_candy_cane_stand',
    'ribbon_gift_bag',
    'winter_pine_wreath'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['festive_crimson', 'frost_sapphire', 'mint_emerald', 'midnight_gold'],
    'festive_crimson'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cubeSize = clamp(options.cubeSize, 0.56, 1.04, 0.78);
  const bowTier = pick(options.bowTier, ['lush_ribbon', 'compact_knot'], 'lush_ribbon');
  const hasSurpriseCore = options.hasSurpriseCore !== undefined ? Boolean(options.hasSurpriseCore) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cubeSize, bowTier, hasSurpriseCore, openAmount, nightMode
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
    festive_crimson: {
      wrap: '#C93B4B', ribbon: '#FFF2D6', liner: '#F7E7CE',
      brass: '#D4A24C', glow: '#FF9E2C', decalBg: '#9E2A38'
    },
    frost_sapphire: {
      wrap: '#2F6FD6', ribbon: '#EEF5FB', liner: '#DCEAF7',
      brass: '#C8D4E3', glow: '#00E5FF', decalBg: '#214E9E'
    },
    mint_emerald: {
      wrap: '#3B8C5A', ribbon: '#F4C6A8', liner: '#FFF6E5',
      brass: '#D9A74A', glow: '#FF8A80', decalBg: '#2A6B43'
    },
    midnight_gold: {
      wrap: '#2D3748', ribbon: '#E6B84C', liner: '#F3E5C8',
      brass: '#E2B454', glow: '#FF3B6B', decalBg: '#1E2532'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.festive_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = cubeSize / 0.78;
  const boxW = cubeSize;
  const boxD = cubeSize;
  const baseH = cubeSize * 0.78;
  const footH = 0.024 * S;
  const wallT = 0.048 * S;
  const cavityD = baseH * 0.76;
  const innerW = boxW - wallT * 2;
  const innerD = boxD - wallT * 2;
  const cavityFloorY = footH + baseH - cavityD;
  const lidW = boxW + 0.044 * S;
  const lidD = boxD + 0.044 * S;
  const lidH = cubeSize * 0.24;
  const lidDrop = 0.016 * S;
  const lidTopY = lidH - lidDrop;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -boxD * 0.5;
  const ribW = boxW * 0.19;
  const ribT = 0.016 * S;
  const isLush = bowTier === 'lush_ribbon';

  const L = strictLayout({
    S, boxW, boxD, baseH, footH, wallT, cavityD, innerW, innerD, cavityFloorY,
    lidW, lidD, lidH, lidDrop, lidTopY, lidHingeY, lidHingeZ, ribW, ribT, isLush
  });

  const matWrap = makeMat('mat_gift_wrap', 'primary_surface', {
    color: pal.wrap,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.22,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
  });
  const matRibbon = makeMat('mat_gift_ribbon', 'cloth_accent', {
    color: pal.ribbon,
    roughness: 0.42,
    metalness: 0.08,
    microTexture: true,
    microKind: 'cloth',
    normalScale: 0.18,
    surfaceFinish: 'satin'
  });
  const matLiner = makeMat('mat_gift_liner', 'secondary_trim', {
    color: pal.liner,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.16
  });
  const matBrass = makeMat('mat_gift_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_gift_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.festive_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gift_wrap) matByName.mat_gift_wrap.color.set(p.wrap);
    if (matByName.mat_gift_ribbon) matByName.mat_gift_ribbon.color.set(p.ribbon);
    if (matByName.mat_gift_liner) matByName.mat_gift_liner.color.set(p.liner);
    if (matByName.mat_gift_brass) matByName.mat_gift_brass.color.set(p.brass);
    if (matByName.mat_gift_glow) {
      matByName.mat_gift_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gift_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_gift_glow, gHex, 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(L.boxW, L.baseH, L.boxD, L.wallT, L.cavityD, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('gift_box_base', baseGeo, matWrap));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.010 * S, 0.088 * S, 0.012 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`gift_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.boxW * 0.5 - 0.068 * S), (L.footH + 0.010 * S) * 0.5, sz * (L.boxD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseRibZGeo = makeRoundedBox(L.ribW, L.baseH - 0.018 * S, L.ribT, 0.005 * S, 2, 2.3);
  const baseRibXGeo = makeRoundedBox(L.ribT, L.baseH - 0.018 * S, L.ribW, 0.005 * S, 2, 2.3);
  for (const sz of [-1, 1]) {
    const ribZ = makeMesh(`gift_base_ribbon_${sz > 0 ? 'f' : 'b'}`, baseRibZGeo, matRibbon);
    ribZ.position.set(0, L.footH + L.baseH * 0.5, sz * (L.boxD * 0.5 + L.ribT * 0.5 - 0.007 * S));
    animGroup.add(ribZ);
  }
  for (const sx of [-1, 1]) {
    const ribX = makeMesh(`gift_base_ribbon_${sx > 0 ? 'l' : 'r'}`, baseRibXGeo, matRibbon);
    ribX.position.set(sx * (L.boxW * 0.5 + L.ribT * 0.5 - 0.007 * S), L.footH + L.baseH * 0.5, 0);
    animGroup.add(ribX);
  }
  baseRibZGeo.dispose();
  baseRibXGeo.dispose();

  const linerGeo = makeRoundedBox(L.innerW - 0.016 * S, 0.024 * S, L.innerD - 0.016 * S, 0.006 * S, 1, 2.5);
  const linerMesh = markNamedPart(makeMesh('gift_inner_liner', linerGeo, matLiner));
  linerMesh.position.set(0, L.cavityFloorY + 0.012 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  if (L.isLush) {
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.072 * S, 0.058 * S, 0.010 * S, 2, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const clasp = makeMesh(`gift_corner_clasp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, claspGeo, matBrass);
        clasp.position.set(sx * (L.boxW * 0.5 - 0.018 * S), L.footH + 0.044 * S, sz * (L.boxD * 0.5 - 0.018 * S));
        animGroup.add(clasp);

        const rivet = makeMesh(`gift_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.boxW * 0.5 - 0.014 * S), L.footH + 0.052 * S, sz * (L.boxD * 0.5 + 0.012 * S));
        animGroup.add(rivet);
      }
    }
    claspGeo.dispose();
    rivetGeo.dispose();
  }

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.042 * S, 0.028 * S, 0.010 * S, 2, 2.6));
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`gift_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
    hinge.position.set(sx * L.boxW * 0.28, L.lidHingeY - 0.008 * S, -L.boxD * 0.5 - 0.006 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  const sealPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rSeal = 0.064 * S;
    sealPts.push([Math.cos(a) * rSeal, Math.sin(a) * rSeal]);
  }
  const sealGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sealPts, 0.020 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const sealMesh = markNamedPart(makeMesh('gift_seal_plate', sealGeo, matBrass));
  sealMesh.position.set(0, L.lidHingeY - 0.095 * S, L.boxD * 0.5 + L.ribT - 0.001 * S);
  animGroup.add(sealMesh);
  sealGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
  const sealGem = markNamedPart(makeMesh('gift_seal_gem', sealGemGeo, matGlow, false));
  sealGem.position.set(0, L.lidHingeY - 0.095 * S, L.boxD * 0.5 + L.ribT + 0.016 * S);
  sealGem.rotation.set(0, Math.PI / 4, 0);
  animGroup.add(sealGem);
  sealGemGeo.dispose();

  const matCardDecal = makeCanvasDecal('mat_gift_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.liner;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FOR YOU', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.56, metalness: 0.04 });
  mountSurfaceDecal('gift_front_decal', baseMesh, matCardDecal, [0.19 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [L.boxW * 0.27, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasSurpriseCore) {
    const puffGeo = makeSmoothBlob(0.11 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05, seed: 13
    });
    for (const [idx, sx, sz] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
      const puff = makeMesh(`gift_tissue_puff_${idx}`, puffGeo, matLiner);
      puff.position.set(sx * L.innerW * 0.26, L.cavityFloorY + L.cavityD * 0.62, sz * L.innerD * 0.26);
      puff.rotation.set((rand() - 0.5) * 0.35, idx * 1.1, (rand() - 0.5) * 0.35);
      animGroup.add(puff);
    }
    puffGeo.dispose();

    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.044 * S, 0.18 * S, 0.012 * S, 2, 2.5));
    const ped = makeMesh('gift_surprise_pedestal', pedGeo, matBrass);
    ped.position.set(0, L.cavityFloorY + 0.042 * S, 0);
    animGroup.add(ped);
    pedGeo.dispose();

    const starPts = [];
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
      const rStar = (i % 2 === 0 ? 0.145 : 0.068) * S;
      starPts.push([Math.cos(a) * rStar, Math.sin(a) * rStar]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.068 * S, 0.014 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    }));
    const starMesh = markNamedPart(makeMesh('gift_surprise_star', starGeo, matGlow, false));
    starMesh.position.set(0, L.cavityFloorY + L.cavityD * 0.52, 0);
    starMesh.rotation.y = 0.22;
    animGroup.add(starMesh);
    starGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, 0.040 * S, L.lidH * 0.62, 0.016 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('gift_lid', lidGeo, matWrap));
  lidMesh.position.set(0, L.lidH * 0.5 - L.lidDrop, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidTopRibXGeo = makeRoundedBox(L.lidW + 0.016 * S, L.ribT, L.ribW, 0.005 * S, 2, 2.3);
  const lidTopRibX = makeMesh('gift_lid_ribbon_x', lidTopRibXGeo, matRibbon);
  lidTopRibX.position.set(0, L.lidTopY + L.ribT * 0.5 - 0.006 * S, L.boxD * 0.5);
  lidOffset.add(lidTopRibX);
  lidTopRibXGeo.dispose();

  const lidTopRibZGeo = makeRoundedBox(L.ribW, L.ribT, L.lidD + 0.016 * S, 0.005 * S, 2, 2.3);
  const lidTopRibZ = makeMesh('gift_lid_ribbon_z', lidTopRibZGeo, matRibbon);
  lidTopRibZ.position.set(0, L.lidTopY + L.ribT * 0.5 + 0.002 * S, L.boxD * 0.5);
  lidOffset.add(lidTopRibZ);
  lidTopRibZGeo.dispose();

  const lidSideRibZGeo = makeRoundedBox(L.ribW, L.lidH - 0.012 * S, L.ribT, 0.005 * S, 2, 2.3);
  const lidSideRibXGeo = makeRoundedBox(L.ribT, L.lidH - 0.012 * S, L.ribW, 0.005 * S, 2, 2.3);
  for (const sz of [-1, 1]) {
    const sRib = makeMesh(`gift_lid_side_rib_${sz > 0 ? 'f' : 'b'}`, lidSideRibZGeo, matRibbon);
    sRib.position.set(0, L.lidH * 0.5 - L.lidDrop, L.boxD * 0.5 + sz * (L.lidD * 0.5 + L.ribT * 0.5 - 0.007 * S));
    lidOffset.add(sRib);
  }
  for (const sx of [-1, 1]) {
    const sRib = makeMesh(`gift_lid_side_rib_${sx > 0 ? 'l' : 'r'}`, lidSideRibXGeo, matRibbon);
    sRib.position.set(sx * (L.lidW * 0.5 + L.ribT * 0.5 - 0.007 * S), L.lidH * 0.5 - L.lidDrop, L.boxD * 0.5);
    lidOffset.add(sRib);
  }
  lidSideRibZGeo.dispose();
  lidSideRibXGeo.dispose();

  const knotY = L.lidTopY + L.ribT + 0.022 * S;
  const knotZ = L.boxD * 0.5;
  const knotGeo = makeRoundedBox(0.115 * S, 0.072 * S, 0.115 * S, 0.028 * S, 2, 2.15);
  const knotMesh = markNamedPart(makeMesh('gift_bow_knot', knotGeo, matRibbon));
  knotMesh.position.set(0, knotY, knotZ);
  lidOffset.add(knotMesh);
  knotGeo.dispose();

  const bowPinGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(0.028 * S, 10, 8));
  const bowPin = makeMesh('gift_bow_clasp', bowPinGeo, matBrass);
  bowPin.position.set(0, knotY + 0.030 * S, knotZ);
  bowPin.scale.set(1.1, 0.65, 1.1);
  lidOffset.add(bowPin);
  bowPinGeo.dispose();

  const makeBowLoopPts = (yawRad, span, height, widthSpread) => {
    const c = Math.cos(yawRad);
    const s = Math.sin(yawRad);
    const rotXZ = (lx, ly, lz) => [lx * c - lz * s, knotY + ly, knotZ + lx * s + lz * c];
    return [
      rotXZ(0.02 * S, 0.00, 0),
      rotXZ(span * 0.52, height * 0.85, widthSpread * 0.32),
      rotXZ(span, height * 0.52, 0),
      rotXZ(span * 0.56, 0.06 * S, -widthSpread * 0.34),
      rotXZ(0.02 * S, -0.01 * S, 0)
    ];
  };

  for (const [tag, yaw] of [['l', 0.16], ['r', Math.PI - 0.16]]) {
    const loopGeo = makeTaperedTube(
      makeBowLoopPts(yaw, 0.27 * S, 0.19 * S, 0.13 * S),
      [0.024 * S, 0.036 * S, 0.044 * S, 0.034 * S, 0.024 * S],
      18, 8,
      { profile: 'ribbon', aspect: 2.3, normalHint: [0, 1, 0] }
    );
    const loopMesh = markNamedPart(makeMesh(`gift_bow_loop_${tag}`, loopGeo, matRibbon));
    lidOffset.add(loopMesh);
    loopGeo.dispose();
  }

  if (L.isLush) {
    for (const [idx, yaw] of [[1, 0.88], [2, -0.88], [3, Math.PI + 0.88], [4, Math.PI - 0.88]]) {
      const subLoopGeo = makeTaperedTube(
        makeBowLoopPts(yaw, 0.21 * S, 0.145 * S, 0.095 * S),
        [0.020 * S, 0.030 * S, 0.036 * S, 0.028 * S, 0.020 * S],
        16, 8,
        { profile: 'ribbon', aspect: 2.1, normalHint: [0, 1, 0] }
      );
      const subLoop = makeMesh(`gift_bow_inner_loop_${idx}`, subLoopGeo, matRibbon);
      lidOffset.add(subLoop);
      subLoopGeo.dispose();
    }

    const tailFrontPts = [
      [0.02 * S, knotY - 0.004 * S, knotZ + 0.03 * S],
      [0.14 * S, L.lidTopY + 0.026 * S, knotZ + 0.17 * S],
      [0.24 * S, L.lidTopY + 0.014 * S, knotZ + L.lidD * 0.44],
      [0.28 * S, L.lidTopY - 0.065 * S, knotZ + L.lidD * 0.5 + 0.024 * S],
      [0.31 * S, L.lidTopY - 0.145 * S, knotZ + L.lidD * 0.5 + 0.032 * S]
    ];
    const tailFrontGeo = makeTaperedTube(tailFrontPts, [0.024 * S, 0.034 * S, 0.038 * S, 0.035 * S, 0.028 * S], 18, 8, {
      profile: 'ribbon', aspect: 2.4, normalHint: [0, 1, 0]
    });
    const tailFront = markNamedPart(makeMesh('gift_bow_tail_front', tailFrontGeo, matRibbon));
    lidOffset.add(tailFront);
    tailFrontGeo.dispose();

    const tailBackPts = [
      [-0.02 * S, knotY - 0.004 * S, knotZ - 0.03 * S],
      [-0.15 * S, L.lidTopY + 0.024 * S, knotZ - 0.16 * S],
      [-0.25 * S, L.lidTopY + 0.012 * S, knotZ - L.lidD * 0.43],
      [-0.29 * S, L.lidTopY - 0.055 * S, knotZ - L.lidD * 0.5 - 0.022 * S]
    ];
    const tailBackGeo = makeTaperedTube(tailBackPts, [0.024 * S, 0.034 * S, 0.036 * S, 0.028 * S], 16, 8, {
      profile: 'ribbon', aspect: 2.4, normalHint: [0, 1, 0]
    });
    const tailBack = makeMesh('gift_bow_tail_back', tailBackGeo, matRibbon);
    lidOffset.add(tailBack);
    tailBackGeo.dispose();

    const tagPts = [
      [-0.052 * S, -0.072 * S], [0.052 * S, -0.072 * S],
      [0.052 * S, 0.044 * S], [0.024 * S, 0.076 * S],
      [-0.024 * S, 0.076 * S], [-0.052 * S, 0.044 * S]
    ];
    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tagPts, 0.012 * S, 0.003 * S, {
      axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const tagPos = [-0.21 * S, L.lidTopY + 0.012 * S, knotZ + 0.22 * S];
    const tagMesh = markNamedPart(makeMesh('gift_lid_tag', tagGeo, matLiner));
    tagMesh.position.set(tagPos[0], tagPos[1], tagPos[2]);
    tagMesh.rotation.y = 0.42;
    lidOffset.add(tagMesh);
    tagGeo.dispose();

    const tagRing = makeMesh('gift_tag_eyelet', new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12), matBrass);
    tagRing.rotation.x = Math.PI / 2;
    tagRing.position.set(tagPos[0] + 0.022 * S, tagPos[1] + 0.008 * S, tagPos[2] - 0.048 * S);
    lidOffset.add(tagRing);

    makeStrutBetween(
      'gift_tag_string',
      [-0.04 * S, knotY - 0.008 * S, knotZ + 0.04 * S],
      [tagPos[0] + 0.022 * S, tagPos[1] + 0.008 * S, tagPos[2] - 0.048 * S],
      0.0045 * S,
      matBrass,
      { embed: 0.010 * S, radialSeg: 6, parent: lidOffset }
    );
  }

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityD * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, knotY + 0.065 * S, knotZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_gift_cube',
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