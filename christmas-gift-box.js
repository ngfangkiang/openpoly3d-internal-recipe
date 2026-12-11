// Asset: christmas_gift_box | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized festive gift box with hollow cavity, hinged overhanging lid, 3D ribbon bow, holly sprig, gift tag & optional glowing surprise.

export const meta = {
  id: 'christmas_gift_box',
  name: 'Christmas Gift Box',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'gift', 'present', 'box', 'winter', 'festive', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow gift box cavity for surprise toys, pickups, or festive VFX',
    top_stack: 'Top center of the gift box lid beside the bow for stacking smaller presents or ornaments',
    slot_1: 'Front-right ribbon band anchor for small holiday charms or greeting cards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_gold',
      options: ['crimson_gold', 'pine_frost', 'royal_velvet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.44,
      max: 0.86,
      step: 0.02
    },
    hasSurpriseToy: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Crimson & Gold',
      values: { colorway: 'crimson_gold', accentColor: '', boxWidth: 0.62, hasSurpriseToy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pine Gift',
      values: { colorway: 'pine_frost', accentColor: '', boxWidth: 0.46, hasSurpriseToy: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Royal Present',
      values: { colorway: 'royal_velvet', accentColor: '', boxWidth: 0.84, hasSurpriseToy: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Glowing Surprise',
      values: { colorway: 'pine_frost', accentColor: '#FF9E2C', boxWidth: 0.66, hasSurpriseToy: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Velvet Keepsake',
      values: { colorway: 'royal_velvet', accentColor: '#00E5FF', boxWidth: 0.78, hasSurpriseToy: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'christmas_tree_decorated',
    'holiday_candy_cane_bundle',
    'snowy_street_lantern',
    'festive_fireplace_stocking'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_gold', 'pine_frost', 'royal_velvet'], 'crimson_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.44, 0.86, 0.62);
  const hasSurpriseToy = options.hasSurpriseToy !== undefined ? Boolean(options.hasSurpriseToy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasSurpriseToy, openAmount, nightMode, scale: scaleVal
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
    crimson_gold: { wrap: '#C93B4B', ribbon: '#E6B84C', brass: '#D4A24C', tissue: '#FFF6E5', holly: '#2E6F40', berry: '#D92B3A', glow: '#FF9E2C' },
    pine_frost:   { wrap: '#2E6F40', ribbon: '#C93B4B', brass: '#D8DEE8', tissue: '#EEF5FB', holly: '#3B8C5A', berry: '#E03C4B', glow: '#00E5FF' },
    royal_velvet: { wrap: '#2F6FD6', ribbon: '#F2C14E', brass: '#E2B454', tissue: '#FFF6E5', holly: '#2D7A56', berry: '#FF4B6E', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxD = boxWidth * 0.92 * S;
  const boxH = 0.42 * S;
  const footH = 0.024 * S;
  const wallT = 0.044 * S;
  const lidOverhang = 0.026 * S;
  const lidW = boxW + lidOverhang * 2;
  const lidD = boxD + lidOverhang * 2;
  const lidH = 0.115 * S;
  const lidWallT = 0.036 * S;
  const ribbonW = 0.092 * S;
  const ribbonT = 0.014 * S;
  const lidHingeY = footH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const L = strictLayout({
    S, boxW, boxD, boxH, footH, wallT, lidOverhang, lidW, lidD, lidH, lidWallT,
    ribbonW, ribbonT, lidHingeY, lidHingeZ, hasSurpriseToy
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWrap = makeMat('mat_gift_wrap', 'primary_surface', {
    color: pal.wrap, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRibbon = makeMat('mat_gift_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.40, metalness: 0.16, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_gift_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTissue = makeMat('mat_gift_tissue', 'secondary_trim', {
    color: pal.tissue, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matHolly = makeMat('mat_gift_holly', 'cloth_accent', {
    color: pal.holly, roughness: 0.36, metalness: 0.04
  });
  const matBerry = makeMat('mat_gift_berry', 'secondary_trim', {
    color: pal.berry, roughness: 0.14, metalness: 0.10
  });
  const matGlow = makeMat('mat_gift_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gift_wrap) matByName.mat_gift_wrap.color.set(p.wrap);
    if (matByName.mat_gift_ribbon) matByName.mat_gift_ribbon.color.set(p.ribbon);
    if (matByName.mat_gift_brass) matByName.mat_gift_brass.color.set(p.brass);
    if (matByName.mat_gift_tissue) matByName.mat_gift_tissue.color.set(p.tissue);
    if (matByName.mat_gift_holly) matByName.mat_gift_holly.color.set(p.holly);
    if (matByName.mat_gift_berry) matByName.mat_gift_berry.color.set(p.berry);
    if (matByName.mat_gift_glow) {
      matByName.mat_gift_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gift_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_gift_glow, gHex, 1.35);
    }
  });

  // 1. Hollow Base Box + Feet + Corner Guards
  const baseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.boxH * 0.78, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('gift_base', baseGeo, matWrap));
  baseMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.010 * S, 1, smoothVal));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.095 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`gift_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.boxW * 0.5 - 0.056 * S), L.footH * 0.5, sz * (L.boxD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const corner = makeMesh(`gift_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.boxW * 0.5 - 0.006 * S), L.footH + 0.052 * S, sz * (L.boxD * 0.5 - 0.006 * S));
      animGroup.add(corner);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();

  // 2. Base Wrapping Ribbons (Stepped proud of walls to avoid Z-fighting)
  const bandFrontBackGeo = makeRoundedBox(L.ribbonW, L.boxH - 0.012 * S, L.ribbonT, 0.004 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const band = makeMesh(`gift_base_ribbon_${sz > 0 ? 'f' : 'b'}`, bandFrontBackGeo, matRibbon);
    band.position.set(0, L.footH + L.boxH * 0.5, sz * (L.boxD * 0.5 + L.ribbonT * 0.35));
    animGroup.add(band);
  }
  bandFrontBackGeo.dispose();

  const bandSideGeo = makeRoundedBox(L.ribbonT, L.boxH - 0.012 * S, L.ribbonW, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const band = makeMesh(`gift_base_ribbon_${sx > 0 ? 'l' : 'r'}`, bandSideGeo, matRibbon);
    band.position.set(sx * (L.boxW * 0.5 + L.ribbonT * 0.35), L.footH + L.boxH * 0.5, 0);
    animGroup.add(band);
  }
  bandSideGeo.dispose();

  // 3. Rear Brass Hinges (Back-3/4 Mechanical Detail)
  const rHinge = 0.016 * S;
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.054 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const hingePinGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.068 * S, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const hx = sx * (L.boxW * 0.28);
    const leaf = makeMesh(`gift_hinge_leaf_${sx > 0 ? 'l' : 'r'}`, hingeLeafGeo, matBrass);
    leaf.position.set(hx, L.lidHingeY - 0.036 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(leaf);

    const pin = makeMesh(`gift_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matBrass);
    pin.position.set(hx, L.lidHingeY - 0.006 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(pin);
  }
  hingeLeafGeo.dispose();
  hingePinGeo.dispose();

  // 4. Front Focal Affordance: Wax Seal Clasp + Glowing Core Gem + Festive Decals
  const sealPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [0, 0.052 * S], [0.044 * S, 0.026 * S], [0.044 * S, -0.026 * S],
      [0, -0.052 * S], [-0.044 * S, -0.026 * S], [-0.044 * S, 0.026 * S]
    ],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const sealPlate = markNamedPart(makeMesh('gift_front_seal', sealPlateGeo, matBrass));
  sealPlate.position.set(0, L.footH + L.boxH * 0.56, L.boxD * 0.5 + L.ribbonT * 0.85);
  animGroup.add(sealPlate);
  sealPlateGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const sealGem = makeMesh('gift_seal_gem', sealGemGeo, matGlow, false);
  sealGem.position.set(0, L.footH + L.boxH * 0.56, L.boxD * 0.5 + L.ribbonT + 0.016 * S);
  animGroup.add(sealGem);
  sealGemGeo.dispose();

  const matSnowflakeDecal = makeCanvasDecal('mat_gift_snowflake_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.lineCap = 'round';
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.36;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
      ctx2d.stroke();
      const bx = cx + Math.cos(a) * rad * 0.62;
      const by = cy + Math.sin(a) * rad * 0.62;
      for (const s of [-1, 1]) {
        const ba = a + s * 0.65;
        ctx2d.beginPath();
        ctx2d.moveTo(bx, by);
        ctx2d.lineTo(bx + Math.cos(ba) * rad * 0.28, by + Math.sin(ba) * rad * 0.28);
        ctx2d.stroke();
      }
    }
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.42, metalness: 0.15, clipCircle: true });

  const decalOffsetX = Math.max(0.11 * S, L.boxW * 0.26);
  mountSurfaceDecal('gift_front_snowflake', baseMesh, matSnowflakeDecal, [0.12 * S, 0.12 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [-decalOffsetX, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('gift_back_snowflake', baseMesh, matSnowflakeDecal, [0.12 * S, 0.12 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [decalOffsetX, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Interior Tissue Lining & Optional Festive Surprise Hoard
  if (L.hasSurpriseToy) {
    const tissueNestGeo = makeSmoothBlob(L.boxW * 0.30, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.18, scaleY: 0.34, scaleZ: 1.05, seed: 11
    });
    const tissueNest = markNamedPart(makeMesh('gift_tissue_nest', tissueNestGeo, matTissue));
    tissueNest.position.set(0, L.footH + L.boxH * 0.52, 0);
    animGroup.add(tissueNest);
    tissueNestGeo.dispose();

    const puffGeo = makeSmoothBlob(0.068 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.1, scaleY: 0.72, scaleZ: 0.95, seed: 19
    });
    const puffOffsets = [
      [-L.boxW * 0.26, -L.boxD * 0.22],
      [L.boxW * 0.26, -L.boxD * 0.22],
      [-L.boxW * 0.25, L.boxD * 0.22],
      [L.boxW * 0.25, L.boxD * 0.22]
    ];
    for (const [idx, [px, pz]] of puffOffsets.entries()) {
      const puff = makeMesh(`gift_tissue_puff_${idx + 1}`, puffGeo, matTissue);
      puff.position.set(px, L.footH + L.boxH * 0.68, pz);
      puff.rotation.set((rand() - 0.5) * 0.22, rand() * Math.PI, (rand() - 0.5) * 0.22);
      animGroup.add(puff);
    }
    puffGeo.dispose();

    // Glowing 5-Point Star Surprise Relic
    const rStarOuter = 0.092 * S;
    const rStarInner = 0.042 * S;
    const starPts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? rStarOuter : rStarInner;
      const a = Math.PI * 0.5 + (i * Math.PI) / 5;
      starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.036 * S, 0.008 * S, {
      axis: 'z', bevelSegments: 2, smoothBevel: true
    }));
    const starMesh = markNamedPart(makeMesh('gift_surprise_star', starGeo, matGlow, false));
    starMesh.position.set(0, L.footH + L.boxH * 0.72, 0.01 * S);
    starMesh.rotation.set(-0.22, 0.28, -0.10);
    animGroup.add(starMesh);
    starGeo.dispose();

    // Glossy Holiday Baubles + Mini Candy Cane tucked inside cavity
    const rBauble = 0.052 * S;
    const baubleGeo = new THREE.SphereGeometry(rBauble, 14, 12);
    const baubleCapGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.018 * S, 8);
    for (const [bIdx, bx, bz, matB] of [[1, -0.11 * S, 0.06 * S, matBerry], [2, 0.12 * S, -0.05 * S, matBrass]]) {
      const b = makeMesh(`gift_surprise_bauble_${bIdx}`, baubleGeo, matB);
      b.position.set(bx, L.footH + L.boxH * 0.64, bz);
      animGroup.add(b);

      const cap = makeMesh(`gift_bauble_cap_${bIdx}`, baubleCapGeo, matBrass);
      cap.position.set(bx, L.footH + L.boxH * 0.64 + rBauble + 0.004 * S, bz);
      animGroup.add(cap);
    }
    baubleGeo.dispose();
    baubleCapGeo.dispose();

    const canePts = [
      [-0.08 * S, 0, -0.04 * S],
      [-0.02 * S, 0.03 * S, -0.03 * S],
      [0.05 * S, 0.05 * S, -0.02 * S],
      [0.08 * S, 0.05 * S, 0.02 * S],
      [0.06 * S, 0.04 * S, 0.05 * S]
    ];
    const caneGeo = makeTaperedTube(canePts, 0.014 * S, 14, 8, { profile: 'round', capEnds: true });
    const cane = makeMesh('gift_surprise_cane', caneGeo, matBerry);
    cane.position.set(0.02 * S, L.footH + L.boxH * 0.66, 0.08 * S);
    animGroup.add(cane);
    caneGeo.dispose();
  }

  // 6. Articulated Hinged Lid (Zeroed Rest Pose + Hollow Overhanging Cap)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidCenterZ = L.boxD * 0.5;
  const lidCenterY = L.lidH * 0.5 - 0.018 * S;
  const lidTopY = lidCenterY + L.lidH * 0.5;

  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, L.lidWallT, L.lidH * 0.72, 0.018 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('gift_lid', lidGeo, matWrap));
  lidMesh.position.set(0, lidCenterY, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid Crossed Satin Ribbons (Offset in Y at crossing for zero Z-fighting)
  const lidRibZTopGeo = makeRoundedBox(L.ribbonW, L.ribbonT, L.lidD + 0.016 * S, 0.004 * S, 1, 2.4);
  const lidRibZTop = makeMesh('gift_lid_ribbon_z', lidRibZTopGeo, matRibbon);
  lidRibZTop.position.set(0, lidTopY + L.ribbonT * 0.35, lidCenterZ);
  lidOffset.add(lidRibZTop);
  lidRibZTopGeo.dispose();

  const lidRibXTopGeo = makeRoundedBox(L.lidW + 0.016 * S, L.ribbonT, L.ribbonW, 0.004 * S, 1, 2.4);
  const lidRibXTop = makeMesh('gift_lid_ribbon_x', lidRibXTopGeo, matRibbon);
  lidRibXTop.position.set(0, lidTopY + L.ribbonT * 0.35 + 0.006 * S, lidCenterZ);
  lidOffset.add(lidRibXTop);
  lidRibXTopGeo.dispose();

  const lidSideRibZGeo = makeRoundedBox(L.ribbonW, L.lidH + 0.008 * S, L.ribbonT, 0.004 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const rSide = makeMesh(`gift_lid_ribbon_skirt_${sz > 0 ? 'f' : 'b'}`, lidSideRibZGeo, matRibbon);
    rSide.position.set(0, lidCenterY, lidCenterZ + sz * (L.lidD * 0.5 + L.ribbonT * 0.35));
    lidOffset.add(rSide);
  }
  lidSideRibZGeo.dispose();

  const lidSideRibXGeo = makeRoundedBox(L.ribbonT, L.lidH + 0.008 * S, L.ribbonW, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const rSide = makeMesh(`gift_lid_ribbon_skirt_${sx > 0 ? 'l' : 'r'}`, lidSideRibXGeo, matRibbon);
    rSide.position.set(sx * (L.lidW * 0.5 + L.ribbonT * 0.35), lidCenterY, lidCenterZ);
    lidOffset.add(rSide);
  }
  lidSideRibXGeo.dispose();

  // 7. Hero Sculpted 3D Ribbon Bow (Knot + 4 Volumetric Loops + 2 Asymmetric Tails)
  const bowBaseY = lidTopY + L.ribbonT + 0.012 * S;
  const knotGeo = makeRoundedBox(0.088 * S, 0.068 * S, 0.078 * S, 0.022 * S, 2, 2.3);
  const knotMesh = markNamedPart(makeMesh('gift_bow_knot', knotGeo, matRibbon));
  knotMesh.position.set(0, bowBaseY + 0.024 * S, lidCenterZ);
  lidOffset.add(knotMesh);
  knotGeo.dispose();

  const loopSpan = Math.min(0.21 * S, L.lidW * 0.32);
  const loopHeight = 0.145 * S;
  const loopAngles = [0.58, 2.52, -0.62, -2.56];
  for (const [idx, ang] of loopAngles.entries()) {
    const lift = idx < 2 ? 1.0 : 0.90;
    const span = loopSpan * (idx % 2 === 0 ? 1.04 : 0.94);
    const loopPts = [
      [0, 0.012 * S, 0],
      [span * 0.45, loopHeight * 0.88 * lift, 0.022 * S],
      [span, loopHeight * 0.52 * lift, 0],
      [span * 0.58, 0.010 * S, -0.022 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, [0.026 * S, 0.044 * S, 0.048 * S, 0.028 * S], 16, 8, {
      profile: 'ribbon', aspect: 0.38, closed: true, normalHint: [0, 1, 0]
    });
    const loopMesh = makeMesh(`gift_bow_loop_${idx + 1}`, loopGeo, matRibbon);
    loopMesh.position.set(0, bowBaseY, lidCenterZ);
    loopMesh.rotation.set((rand() - 0.5) * 0.08, ang, (rand() - 0.5) * 0.08);
    lidOffset.add(loopMesh);
    loopGeo.dispose();
  }

  // Two Asymmetric Flowing Ribbon Tails
  const tailLeftPts = [
    [0.01 * S, 0.018 * S, 0.02 * S],
    [0.08 * S, 0.032 * S, 0.09 * S],
    [0.14 * S, 0.014 * S, 0.17 * S],
    [0.19 * S, 0.008 * S, 0.23 * S]
  ];
  const tailLeftGeo = makeTaperedTube(tailLeftPts, [0.026 * S, 0.034 * S, 0.038 * S, 0.042 * S], 14, 8, {
    profile: 'ribbon', aspect: 0.24, capEnds: true, normalHint: [0, 1, 0]
  });
  const tailLeft = makeMesh('gift_bow_tail_l', tailLeftGeo, matRibbon);
  tailLeft.position.set(0, bowBaseY - 0.006 * S, lidCenterZ);
  lidOffset.add(tailLeft);
  tailLeftGeo.dispose();

  const tailRightPts = [
    [-0.01 * S, 0.018 * S, 0.01 * S],
    [-0.09 * S, 0.028 * S, 0.06 * S],
    [-0.17 * S, 0.010 * S, 0.11 * S],
    [-0.22 * S, 0.006 * S, 0.14 * S]
  ];
  const tailRightGeo = makeTaperedTube(tailRightPts, [0.026 * S, 0.032 * S, 0.036 * S, 0.038 * S], 14, 8, {
    profile: 'ribbon', aspect: 0.24, capEnds: true, normalHint: [0, 1, 0]
  });
  const tailRight = makeMesh('gift_bow_tail_r', tailRightGeo, matRibbon);
  tailRight.position.set(0, bowBaseY - 0.006 * S, lidCenterZ);
  lidOffset.add(tailRight);
  tailRightGeo.dispose();

  // 8. Asymmetric Holly Sprig & Hanging Festive Gift Tag (Front-Right Accent)
  const hollyPts = [
    [0, 0], [0.024 * S, 0.024 * S], [0.018 * S, 0.044 * S], [0.036 * S, 0.066 * S],
    [0.020 * S, 0.088 * S], [0, 0.112 * S], [-0.020 * S, 0.088 * S],
    [-0.036 * S, 0.066 * S], [-0.018 * S, 0.044 * S], [-0.024 * S, 0.024 * S]
  ];
  const hollyGeo = makeBeveledExtrude(hollyPts, 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
  const hollyAnchorX = -0.056 * S;
  const hollyAnchorZ = lidCenterZ + 0.044 * S;
  for (const [hIdx, yaw, pitch] of [[1, -0.55, 1.28], [2, -1.25, 1.35], [3, 0.22, 1.22]]) {
    const leaf = makeMesh(`gift_holly_leaf_${hIdx}`, hollyGeo, matHolly);
    leaf.position.set(hollyAnchorX, bowBaseY + 0.014 * S, hollyAnchorZ);
    leaf.rotation.set(pitch, yaw, 0);
    lidOffset.add(leaf);
  }
  hollyGeo.dispose();

  const rBerry = 0.016 * S;
  const berryGeo = new THREE.SphereGeometry(rBerry, 10, 8);
  for (const [bIdx, dx, dy, dz] of [[1, 0, 0.012, 0], [2, -0.018, 0.006, 0.014], [3, 0.016, 0.008, 0.015]]) {
    const berry = makeMesh(`gift_holly_berry_${bIdx}`, berryGeo, matBerry);
    berry.position.set(hollyAnchorX + dx * S, bowBaseY + 0.018 * S + dy * S, hollyAnchorZ + dz * S);
    lidOffset.add(berry);
  }
  berryGeo.dispose();

  // Hanging Gift Tag + Brass Cord + Crisp 256x128 Greeting Decal
  const tagW = 0.135 * S;
  const tagH = 0.072 * S;
  const tagT = 0.008 * S;
  const tagGeo = makeRoundedBox(tagW, tagT, tagH, 0.004 * S, 1, 2.4);
  const tagMesh = markNamedPart(makeMesh('gift_tag_card', tagGeo, matTissue));
  tagMesh.position.set(0.115 * S, lidTopY + L.ribbonT + 0.008 * S, lidCenterZ + 0.135 * S);
  tagMesh.rotation.set(0, -0.34, 0);
  lidOffset.add(tagMesh);
  tagGeo.dispose();

  makeStrutBetween(
    'gift_tag_cord',
    [0.025 * S, bowBaseY + 0.012 * S, lidCenterZ + 0.028 * S],
    [0.088 * S, lidTopY + L.ribbonT + 0.010 * S, lidCenterZ + 0.118 * S],
    0.0045 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: lidOffset }
  );

  const matTagDecal = makeCanvasDecal('mat_gift_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2E6F40';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MERRY XMAS', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02, transparent: false });

  mountSurfaceDecal('gift_tag_label', tagMesh, matTagDecal, [tagW * 0.88, tagH * 0.84], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.boxH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, bowBaseY + 0.095 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [0.115 * S, lidTopY + L.ribbonT + 0.016 * S, lidCenterZ + 0.135 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_gift_box',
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