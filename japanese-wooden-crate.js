// Asset: japanese_wooden_crate | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Traditional Edo-period Japanese merchant supply crate (Kibako) with hinged slatted lid,
// forged kanagu iron hardware, braided hemp rope handles, woodblock seal decal, and merchant cargo.

export const meta = {
  id: 'japanese_wooden_crate',
  name: 'Japanese Wooden Crate',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['feudal_japan', 'japanese', 'edo', 'crate', 'kibako', 'merchant', 'wood', 'storage', 'prop'],
  region: ['JP'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow crate cavity for cargo pickups, scrolls, or merchant goods',
    top_stack: 'Top center of slatted lid for stacking lanterns, tea boxes, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_merchant',
      options: ['cedar_merchant', 'lacquer_imperial', 'charred_harbor']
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
      min: 0.74,
      max: 1.18,
      step: 0.04
    },
    hasCargoGoods: {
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
      label: 'Hinoki Merchant Crate',
      values: { colorway: 'cedar_merchant', accentColor: '', crateWidth: 0.94, hasCargoGoods: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Harbor Box',
      values: { colorway: 'charred_harbor', accentColor: '', crateWidth: 0.74, hasCargoGoods: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Imperial Cargo Chest',
      values: { colorway: 'lacquer_imperial', accentColor: '', crateWidth: 1.18, hasCargoGoods: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Spirit-Sealed Night Crate',
      values: { colorway: 'charred_harbor', accentColor: '#00E5FF', crateWidth: 0.96, hasCargoGoods: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Lacquer Crate',
      values: { colorway: 'lacquer_imperial', accentColor: '#FF9E2C', crateWidth: 1.10, hasCargoGoods: false, openAmount: 0.30, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'japanese_sake_barrel',
    'wooden_tea_caddy',
    'edo_paper_lantern',
    'bamboo_merchant_cart'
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
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_merchant', 'lacquer_imperial', 'charred_harbor'], 'cedar_merchant');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.74, 1.18, 0.94);
  const hasCargoGoods = options.hasCargoGoods !== undefined ? Boolean(options.hasCargoGoods) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasCargoGoods, openAmount, nightMode, scale: scaleVal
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
    cedar_merchant: {
      wood: '#A67546',
      woodTrim: '#6E4726',
      iron: '#363D47',
      brass: '#D4A24C',
      rope: '#C9AD7C',
      glaze: '#2E6359',
      paper: '#F4EAD2',
      seal: '#C93B4B',
      glow: '#FF9E2C'
    },
    lacquer_imperial: {
      wood: '#462C26',
      woodTrim: '#A93232',
      iron: '#2B3038',
      brass: '#E2B44C',
      rope: '#E2D4B7',
      glaze: '#1F3A5F',
      paper: '#FFF6E5',
      seal: '#D9383A',
      glow: '#FFB84D'
    },
    charred_harbor: {
      wood: '#624D3C',
      woodTrim: '#423328',
      iron: '#3A414A',
      brass: '#B88B4A',
      rope: '#B8A07A',
      glaze: '#3C546E',
      paper: '#EDE2C8',
      seal: '#2B5B84',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_merchant;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.46 * S;
  const baseD = 0.60 * S;
  const footH = 0.062 * S;
  const wallThick = 0.054 * S;
  const cavityDepth = baseH * 0.78;
  const cavityFloorY = footH + (baseH - cavityDepth);
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const lidThick = 0.052 * S;
  const lidOverhang = 0.018 * S;
  const lidW = baseW + lidOverhang * 2;
  const lidD = baseD + lidOverhang * 2;
  const slatH = 0.024 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, cavityDepth, cavityFloorY,
    innerW, innerD, lidThick, lidOverhang, lidW, lidD, slatH,
    lidHingeY, lidHingeZ, smoothness
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodTrim = makeMat('mat_crate_wood_trim', 'wood_natural', {
    color: pal.woodTrim, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_crate_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matGlaze = makeMat('mat_crate_glaze', 'secondary_trim', {
    color: pal.glaze, roughness: 0.16, metalness: 0.08
  });
  const matPaper = makeMat('mat_crate_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matSealAccent = makeMat('mat_crate_seal', 'cloth_accent', {
    color: pal.seal, roughness: 0.52, metalness: 0.04
  });
  const matSealGlow = makeMat('mat_crate_seal_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.2,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.2,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_merchant;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_wood_trim) matByName.mat_crate_wood_trim.color.set(p.woodTrim);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_rope) matByName.mat_crate_rope.color.set(p.rope);
    if (matByName.mat_crate_glaze) matByName.mat_crate_glaze.color.set(p.glaze);
    if (matByName.mat_crate_paper) matByName.mat_crate_paper.color.set(p.paper);
    if (matByName.mat_crate_seal) matByName.mat_crate_seal.color.set(p.seal);
    if (matByName.mat_crate_seal_glow) {
      matByName.mat_crate_seal_glow.color.set(gHex);
      setDayEmissive(matByName.mat_crate_seal_glow, gHex, 0.2);
      setNightEmissive(matByName.mat_crate_seal_glow, gHex, 1.4);
    }
  });

  // 1. Timber Base Skids (raised dock runners resting cleanly at y = 0)
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH, L.baseD * 0.94, 0.012 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matWoodTrim));
    skid.position.set(sx * (L.baseW * 0.34), L.footH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Hollow Timber Crate Body (upward-opening recessed cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 3. Exterior Timber Framing Rails (front, back, left, right — proud by 0.016m to prevent coplanar Z-fighting)
  const railThick = 0.022 * S;
  const railH = 0.064 * S;
  const fbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.04 * S, railH, railThick, 0.008 * S, 2, L.smoothness));
  const lrRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, railH, L.baseD - 0.04 * S, 0.008 * S, 2, L.smoothness));

  for (const sz of [-1, 1]) {
    const tagZ = sz > 0 ? 'front' : 'back';
    const topRail = makeMesh(`crate_rail_${tagZ}_top`, fbRailGeo, matWoodTrim);
    topRail.position.set(0, L.footH + L.baseH - railH * 0.55, sz * (L.baseD * 0.5 + railThick * 0.35));
    animGroup.add(topRail);

    const botRail = makeMesh(`crate_rail_${tagZ}_bot`, fbRailGeo, matWoodTrim);
    botRail.position.set(0, L.footH + railH * 0.55, sz * (L.baseD * 0.5 + railThick * 0.35));
    animGroup.add(botRail);
  }
  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    const topRail = makeMesh(`crate_rail_${tagX}_top`, lrRailGeo, matWoodTrim);
    topRail.position.set(sx * (L.baseW * 0.5 + railThick * 0.35), L.footH + L.baseH - railH * 0.55, 0);
    animGroup.add(topRail);

    const botRail = makeMesh(`crate_rail_${tagX}_bot`, lrRailGeo, matWoodTrim);
    botRail.position.set(sx * (L.baseW * 0.5 + railThick * 0.35), L.footH + railH * 0.55, 0);
    animGroup.add(botRail);
  }
  fbRailGeo.dispose();
  lrRailGeo.dispose();

  // Back-3/4 diagonal timber cross-brace strut for silhouette and rear-view interest
  const backBraceY0 = L.footH + railH * 0.9;
  const backBraceY1 = L.footH + L.baseH - railH * 0.9;
  const backBraceZ = -(L.baseD * 0.5 + railThick * 0.32);
  makeStrutBetween(
    'crate_back_brace',
    [-L.baseW * 0.36, backBraceY0, backBraceZ],
    [L.baseW * 0.36, backBraceY1, backBraceZ],
    [0.022 * S, 0.022 * S],
    matWoodTrim,
    { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
  );

  // 4. Forged Iron Corner Brackets & Chunky 1.5x Domed Brass Rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.baseH + 0.010 * S, 0.064 * S, 0.011 * S, 2, 2.5));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`crate_corner_iron_${tag}`, cornerGeo, matIron);
      corner.position.set(
        sx * (L.baseW * 0.5 - 0.012 * S),
        L.footH + L.baseH * 0.5,
        sz * (L.baseD * 0.5 - 0.012 * S)
      );
      animGroup.add(corner);

      for (const [rIdx, ry] of [L.footH + 0.055 * S, L.footH + L.baseH - 0.055 * S].entries()) {
        const rivZ = makeMesh(`crate_rivet_z_${tag}_${rIdx + 1}`, rivetGeo, matBrass);
        rivZ.position.set(sx * (L.baseW * 0.5 - 0.014 * S), ry, sz * (L.baseD * 0.5 + 0.021 * S));
        animGroup.add(rivZ);

        const rivX = makeMesh(`crate_rivet_x_${tag}_${rIdx + 1}`, rivetGeo, matBrass);
        rivX.position.set(sx * (L.baseW * 0.5 + 0.021 * S), ry, sz * (L.baseD * 0.5 - 0.014 * S));
        animGroup.add(rivX);
      }
    }
  }
  cornerGeo.dispose();

  // 5. Side Braided Hemp Rope Handles & Forged Iron Anchor Rings
  const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    const sideX = sx * (L.baseW * 0.5 + 0.012 * S);
    const anchorY = L.footH + L.baseH * 0.62;
    const anchorHalfZ = 0.095 * S;

    for (const [aIdx, az] of [-anchorHalfZ, anchorHalfZ].entries()) {
      const ring = makeMesh(`crate_rope_ring_${tagX}_${aIdx + 1}`, ringGeo, matIron);
      ring.position.set(sideX, anchorY, az);
      ring.rotation.y = Math.PI * 0.5;
      animGroup.add(ring);
    }

    const rRope = 0.015 * S;
    const ropePts = [
      [sideX - sx * 0.008 * S, anchorY, -anchorHalfZ],
      [sideX + sx * 0.036 * S, anchorY - 0.052 * S, -anchorHalfZ * 0.58],
      [sideX + sx * 0.048 * S, anchorY - 0.074 * S, 0],
      [sideX + sx * 0.036 * S, anchorY - 0.052 * S, anchorHalfZ * 0.58],
      [sideX - sx * 0.008 * S, anchorY, anchorHalfZ]
    ];
    const ropeGeo = makeTaperedTube(ropePts, rRope, 14, 8, { profile: 'round', capEnds: true });
    const ropeMesh = markNamedPart(makeMesh(`crate_rope_handle_${tagX}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }
  ringGeo.dispose();

  // 6. Front Japanese Kanagu Lock Escutcheon & Glowing Seal Gem
  const kanaguPts = [
    [-0.088 * S, 0.046 * S],
    [-0.044 * S, 0.062 * S],
    [0.044 * S, 0.062 * S],
    [0.088 * S, 0.046 * S],
    [0.072 * S, -0.042 * S],
    [0, -0.078 * S],
    [-0.072 * S, -0.042 * S]
  ];
  const kanaguGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kanaguPts, 0.020 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const kanaguPlate = markNamedPart(makeMesh('crate_kanagu_plate', kanaguGeo, matIron));
  kanaguPlate.position.set(0, L.lidHingeY - 0.054 * S, L.baseD * 0.5 + 0.016 * S);
  animGroup.add(kanaguPlate);
  kanaguGeo.dispose();

  const sealRimGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 16);
  const sealRim = makeMesh('crate_seal_rim', sealRimGeo, matBrass);
  sealRim.position.set(0, L.lidHingeY - 0.054 * S, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(sealRim);
  sealRimGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.023 * S, 0)));
  const sealGem = markNamedPart(makeMesh('crate_seal_gem', sealGemGeo, matSealGlow, false));
  sealGem.position.set(0, L.lidHingeY - 0.054 * S, L.baseD * 0.5 + 0.032 * S);
  animGroup.add(sealGem);
  sealGemGeo.dispose();

  // 7. Asymmetric Front-Right Paper Ofuda Talisman Strip (subtle handmade micro-tilt)
  const ofudaGeo = makeRoundedBox(0.068 * S, 0.145 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const ofudaMesh = markNamedPart(makeMesh('crate_ofuda_talisman', ofudaGeo, matPaper));
  ofudaMesh.position.set(L.baseW * 0.28, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.007 * S);
  ofudaMesh.rotation.z = -0.055 + (rand() - 0.5) * 0.03;
  animGroup.add(ofudaMesh);
  ofudaGeo.dispose();

  // 8. Front Branded Japanese Merchant Stamp Decal (Woodblock Kamon + Edo Seal)
  const matMerchantDecal = makeCanvasDecal('mat_japanese_stamp_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    // Outer branded ink circle
    ctx2d.strokeStyle = '#2B1B10';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();

    // Inner diamond kamon motif (traditional Takeda/merchant bishi)
    ctx2d.fillStyle = '#2B1B10';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - h * 0.24);
    ctx2d.lineTo(cx + w * 0.22, cy);
    ctx2d.lineTo(cx, cy + h * 0.24);
    ctx2d.lineTo(cx - w * 0.22, cy);
    ctx2d.closePath();
    ctx2d.fill();

    // Vermilion square hanko stamp accent
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(cx - 22, cy - 22, 44, 44);
    ctx2d.strokeStyle = '#F4EAD2';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(cx - 16, cy - 16, 32, 32);

    ctx2d.fillStyle = '#F4EAD2';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('宝', cx, cy + 2, 28);
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02, clipCircle: true });

  mountSurfaceDecal('crate_front_stamp', baseMesh, matMerchantDecal, [0.21 * S, 0.21 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [-0.04 * S, -0.055 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 9. Twin Rear Iron Strap Hinges (Back-3/4 Mechanical Grounding)
  const rearHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.125 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const knuckleGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.068 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const hx = sx * (L.baseW * 0.30);
    const strap = makeMesh(`crate_rear_hinge_${sx > 0 ? 'l' : 'r'}`, rearHingeGeo, matIron);
    strap.position.set(hx, L.lidHingeY - 0.062 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(strap);

    const knuckle = makeMesh(`crate_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matBrass);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);
  }
  rearHingeGeo.dispose();
  knuckleGeo.dispose();

  // 10. Interior Japanese Merchant Cargo (Structure Knob: hasCargoGoods)
  if (hasCargoGoods) {
    const matLiningGeo = makeRoundedBox(L.innerW - 0.016 * S, 0.018 * S, L.innerD - 0.016 * S, 0.005 * S, 1, 2.2);
    const matLining = markNamedPart(makeMesh('crate_tatami_lining', matLiningGeo, matRope));
    matLining.position.set(0, L.cavityFloorY + 0.009 * S, 0);
    animGroup.add(matLining);
    matLiningGeo.dispose();

    const cargoFloorY = L.cavityFloorY + 0.018 * S;

    // Straw Rice Bale (Tawara) on left side of cavity
    const baleLen = Math.min(0.32 * S, L.innerW * 0.43);
    const rBale = Math.min(0.112 * S, L.innerD * 0.24, L.cavityDepth * 0.34);
    const baleProfile = [
      [0, -baleLen * 0.5],
      [rBale * 0.78, -baleLen * 0.5],
      [rBale * 0.96, -baleLen * 0.34],
      [rBale, 0],
      [rBale * 0.96, baleLen * 0.34],
      [rBale * 0.78, baleLen * 0.5],
      [0, baleLen * 0.5]
    ];
    const baleGeo = makeLatheProfile(baleProfile, 14);
    baleGeo.rotateZ(Math.PI * 0.5);
    const baleX = -L.innerW * 0.23;
    const baleY = cargoFloorY + rBale;
    const baleZ = -0.02 * S;
    const riceBale = markNamedPart(makeMesh('cargo_rice_bale', baleGeo, matRope));
    riceBale.position.set(baleX, baleY, baleZ);
    animGroup.add(riceBale);
    baleGeo.dispose();

    const baleBandGeo = new THREE.TorusGeometry(rBale * 0.99, 0.010 * S, 7, 14);
    baleBandGeo.rotateY(Math.PI * 0.5);
    for (const [bIdx, bxOff] of [-baleLen * 0.28, 0, baleLen * 0.28].entries()) {
      const band = makeMesh(`cargo_bale_cord_${bIdx + 1}`, baleBandGeo, matWoodTrim);
      band.position.set(baleX + bxOff, baleY, baleZ);
      animGroup.add(band);
    }
    baleBandGeo.dispose();

    // Glazed Ceramic Tea Jar (Tsubo) on back-right of cavity
    const rJar = Math.min(0.092 * S, L.innerW * 0.16, L.innerD * 0.20);
    const jarH = Math.min(0.24 * S, L.cavityDepth * 0.65);
    const jarProfile = [
      [0, 0],
      [rJar * 0.62, 0],
      [rJar * 0.96, jarH * 0.35],
      [rJar, jarH * 0.62],
      [rJar * 0.56, jarH * 0.84],
      [rJar * 0.64, jarH * 0.95],
      [rJar * 0.52, jarH],
      [0, jarH]
    ];
    const jarGeo = makeLatheProfile(jarProfile, 16);
    const jarX = L.innerW * 0.23;
    const jarZ = -L.innerD * 0.14;
    const teaJar = markNamedPart(makeMesh('cargo_tea_jar', jarGeo, matGlaze));
    teaJar.position.set(jarX, cargoFloorY, jarZ);
    animGroup.add(teaJar);
    jarGeo.dispose();

    const jarCapGeo = makeLatheProfile([
      [0, 0],
      [rJar * 0.66, 0],
      [rJar * 0.54, jarH * 0.14],
      [0, jarH * 0.16]
    ], 12);
    const jarCap = makeMesh('cargo_jar_cap', jarCapGeo, matPaper);
    jarCap.position.set(jarX, cargoFloorY + jarH * 0.92, jarZ);
    animGroup.add(jarCap);
    jarCapGeo.dispose();

    const jarCordGeo = new THREE.TorusGeometry(rJar * 0.58, 0.008 * S, 6, 14);
    jarCordGeo.rotateX(Math.PI * 0.5);
    const jarCord = makeMesh('cargo_jar_cord', jarCordGeo, matSealAccent);
    jarCord.position.set(jarX, cargoFloorY + jarH * 0.88, jarZ);
    animGroup.add(jarCord);
    jarCordGeo.dispose();

    // Rolled Merchant Scroll with Glowing Seal on front-right of cavity
    const rScroll = 0.026 * S;
    const scrollLen = Math.min(0.19 * S, L.innerW * 0.30);
    const scrollGeo = makeLatheProfile([
      [0, -scrollLen * 0.5],
      [rScroll, -scrollLen * 0.5],
      [rScroll, scrollLen * 0.5],
      [0, scrollLen * 0.5]
    ], 12);
    scrollGeo.rotateZ(Math.PI * 0.5);
    const scrollX = L.innerW * 0.19;
    const scrollY = cargoFloorY + rScroll;
    const scrollZ = L.innerD * 0.24;
    const scrollMesh = markNamedPart(makeMesh('cargo_merchant_scroll', scrollGeo, matPaper));
    scrollMesh.position.set(scrollX, scrollY, scrollZ);
    scrollMesh.rotation.y = 0.24;
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const scrollBandGeo = new THREE.TorusGeometry(rScroll * 1.04, 0.007 * S, 6, 12);
    scrollBandGeo.rotateY(Math.PI * 0.5);
    const scrollBand = makeMesh('cargo_scroll_seal', scrollBandGeo, matSealGlow, false);
    scrollBand.position.set(scrollX, scrollY, scrollZ);
    scrollBand.rotation.y = 0.24;
    animGroup.add(scrollBand);
    scrollBandGeo.dispose();
  }

  // 11. Articulated Hinged Slatted Lid (Zeroed Rest Pose + Preview Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.012 * S, 2, L.smoothness));
  const lidMain = markNamedPart(makeMesh('crate_lid_main', lidMainGeo, matWood));
  lidMain.position.set(0, L.lidThick * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMain);
  lidMainGeo.dispose();

  // 3 Transverse Top Batten Slats (San) for rich top-down silhouette
  const slatW = 0.072 * S;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, L.slatH, L.lidD - 0.024 * S, 0.007 * S, 2, L.smoothness));
  const slatXs = [-L.lidW * 0.34, 0, L.lidW * 0.34];
  for (const [sIdx, sx] of slatXs.entries()) {
    const slat = makeMesh(`crate_lid_slat_${sIdx + 1}`, slatGeo, matWoodTrim);
    slat.position.set(sx, L.lidThick + L.slatH * 0.42, L.baseD * 0.5);
    lidOffset.add(slat);
  }
  slatGeo.dispose();

  // Twin Forged Iron Lid Straps & Brass Rivets
  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, L.lidD + 0.012 * S, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const bandX = sx * (L.baseW * 0.30);
    const band = makeMesh(`crate_lid_strap_${sx > 0 ? 'l' : 'r'}`, lidStrapGeo, matIron);
    band.position.set(bandX, L.lidThick + L.slatH * 0.85, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [rIdx, rz] of [L.baseD * 0.14, L.baseD * 0.86].entries()) {
      const riv = makeMesh(`crate_lid_rivet_${sx > 0 ? 'l' : 'r'}_${rIdx + 1}`, rivetGeo, matBrass);
      riv.position.set(bandX, L.lidThick + L.slatH * 0.94, rz);
      lidOffset.add(riv);
    }
  }
  lidStrapGeo.dispose();
  rivetGeo.dispose();

  // Front Hinged Iron Hasp Clasp
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.092 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const hasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matIron));
  hasp.position.set(0, -0.012 * S, L.baseD + L.lidOverhang + 0.008 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 12. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityDepth * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + L.slatH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_japanese_crate',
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