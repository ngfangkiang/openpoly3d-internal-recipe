// Asset: wicker_harvest_basket | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy artisan wicker harvest basket with hollow cavity, gingham liner, hinged vaulted lid, side brass lantern, and harvest bounty.
// Rig: hinge_mechanism (lid_pivot at upper-rear rim) | Align: bottom-only | PBR: 5-tier roughness ladder

export const meta = {
  id: 'wicker_harvest_basket',
  name: 'Wicker Harvest Basket',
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
  affordances: ['placeable_floor', 'openable_container', 'harvest_container', 'customizable_colorway'],
  sceneTags: ['harvest', 'wicker', 'basket', 'camping', 'picnic', 'cozy', 'autumn', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cloth-lined wicker cavity for harvest produce or small pickups',
    top_stack: 'Top center of closed vaulted wicker lid for stacking small props or lanterns',
    slot_1: 'Front-left wicker rim loop for clipping hand tools or forage pouches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'autumn_willow',
      options: ['autumn_willow', 'honey_rattan', 'walnut_orchard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.88,
      step: 0.04
    },
    hasHarvestBounty: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Autumn Willow Harvest',
      values: { colorway: 'autumn_willow', accentColor: '', basketWidth: 0.72, hasHarvestBounty: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Rattan',
      values: { colorway: 'honey_rattan', accentColor: '', basketWidth: 0.56, hasHarvestBounty: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Orchard Hamper',
      values: { colorway: 'walnut_orchard', accentColor: '', basketWidth: 0.88, hasHarvestBounty: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Lantern Harvest',
      values: { colorway: 'autumn_willow', accentColor: '#FF9E2C', basketWidth: 0.76, hasHarvestBounty: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Picnic Basket',
      values: { colorway: 'honey_rattan', accentColor: '#C93B4B', basketWidth: 0.80, hasHarvestBounty: false, openAmount: 0.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_harvest_crate',
    'camp_brass_lantern',
    'wicker_picnic_blanket',
    'forager_pruning_shears'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['autumn_willow', 'honey_rattan', 'walnut_orchard'], 'autumn_willow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketWidth = clamp(options.basketWidth, 0.56, 0.88, 0.72);
  const hasHarvestBounty = options.hasHarvestBounty !== undefined ? Boolean(options.hasHarvestBounty) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketWidth, hasHarvestBounty, openAmount, nightMode, scale: scaleVal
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
    autumn_willow:  { wicker: '#B4824E', wickerDark: '#875B32', leather: '#5E3820', cloth: '#C93B4B', clothCream: '#FFF4E0', brass: '#D4A24C', flame: '#FF9E2C' },
    honey_rattan:   { wicker: '#CFA264', wickerDark: '#9E733E', leather: '#734828', cloth: '#3B8C5A', clothCream: '#FFF8EB', brass: '#DFB158', flame: '#FFB347' },
    walnut_orchard: { wicker: '#7D5434', wickerDark: '#593920', leather: '#422818', cloth: '#2F6FD6', clothCream: '#F7EFE2', brass: '#C89642', flame: '#FF8C32' }
  };
  const pal = PALETTES[colorway] || PALETTES.autumn_willow;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const baseW = basketWidth * S;
  const baseH = 0.34 * S;
  const baseD = 0.48 * S;
  const wallT = 0.042 * S;
  const footH = 0.028 * S;
  const lidH = 0.068 * S;
  const archH = 0.082 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH * 0.24;
  const innerW = baseW - wallT * 2.2;
  const innerD = baseD - wallT * 2.2;
  const rLantern = 0.044 * S;
  const lanternX = -(baseW * 0.5 + rLantern + 0.022 * S);
  const lanternZ = baseD * 0.24;
  const lanternTopY = lidHingeY - 0.032 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, footH, lidH, archH,
    lidHingeY, lidHingeZ, cavityFloorY, innerW, innerD,
    rLantern, lanternX, lanternZ, lanternTopY,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWicker = makeMat('mat_wicker_body', 'wood_natural', {
    color: pal.wicker, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 1.15,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWickerTrim = makeMat('mat_wicker_trim', 'secondary_trim', {
    color: pal.wickerDark, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 1.05
  });
  const matLeather = makeMat('mat_basket_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.9
  });
  const matCloth = makeMat('mat_liner_cloth', 'cloth_accent', {
    color: clothHex, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.85
  });
  const matCream = makeMat('mat_liner_cream', 'cloth_accent', {
    color: pal.clothCream, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.75
  });
  const matBrass = makeMat('mat_basket_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFECC8', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.16, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matPumpkin = makeMat('mat_harvest_pumpkin', 'organic_skin', {
    color: '#E66E24', roughness: 0.44, metalness: 0.02
  });
  const matAppleRed = makeMat('mat_harvest_apple_red', 'organic_skin', {
    color: '#C93B4B', roughness: 0.34, metalness: 0.03
  });
  const matAppleGold = makeMat('mat_harvest_apple_gold', 'organic_skin', {
    color: '#E6B84C', roughness: 0.36, metalness: 0.03
  });
  const matLeaf = makeMat('mat_harvest_leaf', 'organic_skin', {
    color: '#468C44', roughness: 0.56, metalness: 0.02
  });
  const matWheat = makeMat('mat_harvest_wheat', 'wood_natural', {
    color: '#DFB656', roughness: 0.72, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.autumn_willow;
    const cHex = rHex(applied.accentColor, p.cloth);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_wicker_body) matByName.mat_wicker_body.color.set(p.wicker);
    if (matByName.mat_wicker_trim) matByName.mat_wicker_trim.color.set(p.wickerDark);
    if (matByName.mat_basket_leather) matByName.mat_basket_leather.color.set(p.leather);
    if (matByName.mat_liner_cloth) matByName.mat_liner_cloth.color.set(cHex);
    if (matByName.mat_liner_cream) matByName.mat_liner_cream.color.set(p.clothCream);
    if (matByName.mat_basket_brass) matByName.mat_basket_brass.color.set(p.brass);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.55);
    }
  });

  // ---- Primary Hollow Wicker Body & Foot Skids ----
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.76, 0.020 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('basket_wicker_body', baseGeo, matWicker));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH + 0.008 * S, L.baseD * 0.82, 0.010 * S, 2, L.smoothness));
  for (const [idx, sx] of [-1, 1].entries()) {
    const skid = makeMesh(`basket_foot_skid_${idx === 0 ? 'r' : 'l'}`, skidGeo, matWickerTrim);
    skid.position.set(sx * (L.baseW * 0.34), (L.footH + 0.008 * S) * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // ---- Layered Horizontal Wicker Braids (Foot, Mid-Belly, Top Rim) ----
  const makePerimeterLoop = (halfW, halfD, yPos, cornerR) => {
    const hw = halfW - cornerR;
    const hd = halfD - cornerR;
    const pts = [];
    const corners = [[hw, hd, 0], [-hw, hd, Math.PI * 0.5], [-hw, -hd, Math.PI], [hw, -hd, Math.PI * 1.5]];
    for (const [cx, cz, a0] of corners) {
      for (let i = 0; i <= 3; i++) {
        const a = a0 + (i / 3) * (Math.PI * 0.5);
        pts.push([cx + Math.cos(a) * cornerR, yPos, cz + Math.sin(a) * cornerR]);
      }
    }
    return pts;
  };

  const braidSpecs = [
    ['basket_braid_bottom', L.footH + 0.022 * S, 0.016 * S, 0.008 * S],
    ['basket_braid_mid',    L.footH + L.baseH * 0.50, 0.014 * S, 0.009 * S],
    ['basket_braid_rim',    L.lidHingeY - 0.016 * S, 0.020 * S, 0.010 * S]
  ];
  for (const [bName, by, rTube, outset] of braidSpecs) {
    const loopPts = makePerimeterLoop(L.baseW * 0.5 + outset, L.baseD * 0.5 + outset, by, 0.038 * S);
    const loopGeo = makeTaperedTube(loopPts, rTube, 32, 8, { closed: true, profile: 'round' });
    const loopMesh = markNamedPart(makeMesh(bName, loopGeo, matWickerTrim));
    animGroup.add(loopMesh);
    loopGeo.dispose();
  }

  // ---- Vertical Wicker Stave Ribs (Front, Back & Sides) ----
  const staveGeo = makeRoundedBox(0.018 * S, L.baseH * 0.90, 0.016 * S, 0.006 * S, 1, 2.2);
  const fbStaveCount = 4;
  for (let i = 0; i < fbStaveCount; i++) {
    const u = -0.34 + (i / (fbStaveCount - 1)) * 0.68;
    const sx = u * L.baseW;
    for (const sz of [-1, 1]) {
      const stave = makeMesh(`basket_stave_fb_${sz > 0 ? 'f' : 'b'}_${i + 1}`, staveGeo, matWickerTrim);
      stave.position.set(sx, L.footH + L.baseH * 0.50, sz * (L.baseD * 0.5 + 0.004 * S));
      stave.rotation.z = (rand() - 0.5) * 0.03;
      animGroup.add(stave);
    }
  }
  const sideStaveGeo = makeRoundedBox(0.016 * S, L.baseH * 0.90, 0.018 * S, 0.006 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    for (const [si, uz] of [-0.26, 0.26].entries()) {
      const stave = makeMesh(`basket_stave_side_${sx > 0 ? 'l' : 'r'}_${si + 1}`, sideStaveGeo, matWickerTrim);
      stave.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.50, uz * L.baseD);
      animGroup.add(stave);
    }
  }
  staveGeo.dispose();
  sideStaveGeo.dispose();

  // ---- Braided Side Carry Handles (Clear of Rear-Hinged Lid Arc) ----
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xBase = sx * (L.baseW * 0.5 - 0.006 * S);
    const xOut = sx * (L.baseW * 0.5 + 0.068 * S);
    const yMid = L.footH + L.baseH * 0.66;
    const hPts = [
      [xBase, yMid - 0.014 * S, -0.095 * S],
      [xOut,  yMid + 0.010 * S, -0.072 * S],
      [xOut + sx * 0.012 * S, yMid + 0.022 * S, 0],
      [xOut,  yMid + 0.010 * S,  0.072 * S],
      [xBase, yMid - 0.014 * S,  0.095 * S]
    ];
    const hGeo = makeTaperedTube(hPts, [0.016 * S, 0.019 * S, 0.021 * S, 0.019 * S, 0.016 * S], 18, 8, { profile: 'round' });
    const hMesh = markNamedPart(makeMesh(`basket_side_handle_${tag}`, hGeo, matWickerTrim));
    animGroup.add(hMesh);
    hGeo.dispose();
  }

  // ---- Gingham Cloth Liner Bed & Draped Exterior Rim Flaps ----
  const linerFloorGeo = makeRoundedBox(L.innerW * 0.96, 0.022 * S, L.innerD * 0.96, 0.008 * S, 2, 2.2);
  const linerFloor = markNamedPart(makeMesh('basket_liner_floor', linerFloorGeo, matCream));
  linerFloor.position.set(0, L.cavityFloorY, 0);
  animGroup.add(linerFloor);
  linerFloorGeo.dispose();

  const flapFBGeo = makeRoundedBox(L.baseW * 0.74, 0.068 * S, 0.016 * S, 0.006 * S, 2, 2.2);
  const flapSideGeo = makeRoundedBox(0.016 * S, 0.062 * S, L.baseD * 0.64, 0.006 * S, 2, 2.2);
  for (const sz of [-1, 1]) {
    const flap = makeMesh(`basket_liner_flap_${sz > 0 ? 'f' : 'b'}`, flapFBGeo, matCloth);
    flap.position.set(0, L.lidHingeY - 0.048 * S, sz * (L.baseD * 0.5 + 0.016 * S));
    animGroup.add(flap);
  }
  for (const sx of [-1, 1]) {
    const flap = makeMesh(`basket_liner_flap_${sx > 0 ? 'l' : 'r'}`, flapSideGeo, matCloth);
    flap.position.set(sx * (L.baseW * 0.5 + 0.016 * S), L.lidHingeY - 0.046 * S, 0);
    animGroup.add(flap);
  }
  flapFBGeo.dispose();
  flapSideGeo.dispose();

  // ---- Front Leather Buckle Straps, Rear Hinges & Harvest Tag Decal ----
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH * 0.58, 0.018 * S, 0.005 * S, 1, 2.4));
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  const strapXs = [-L.baseW * 0.24, L.baseW * 0.24];

  for (const [si, sx] of strapXs.entries()) {
    const tag = si === 0 ? 'r' : 'l';
    const frontStrap = makeMesh(`basket_front_strap_${tag}`, strapGeo, matLeather);
    frontStrap.position.set(sx, L.lidHingeY - L.baseH * 0.30, L.baseD * 0.5 + 0.018 * S);
    animGroup.add(frontStrap);

    const buckle = makeMesh(`basket_front_buckle_${tag}`, buckleGeo, matBrass);
    buckle.position.set(sx, L.lidHingeY - 0.068 * S, L.baseD * 0.5 + 0.024 * S);
    animGroup.add(buckle);

    const rearHinge = makeMesh(`basket_rear_hinge_${tag}`, buckleGeo, matLeather);
    rearHinge.position.set(sx, L.lidHingeY - 0.010 * S, -L.baseD * 0.5 - 0.016 * S);
    animGroup.add(rearHinge);

    const rivet = makeMesh(`basket_rear_rivet_${tag}`, rivetGeo, matBrass);
    rivet.position.set(sx, L.lidHingeY - 0.014 * S, -L.baseD * 0.5 - 0.026 * S);
    animGroup.add(rivet);
  }
  strapGeo.dispose();
  buckleGeo.dispose();
  rivetGeo.dispose();

  const matHarvestTag = makeCanvasDecal('mat_harvest_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EAD2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#875B32';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.18, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#5E3820';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARVEST', w * 0.56, h * 0.52, w * 0.68);
  }, { width: 256, height: 112, roughness: 0.62, metalness: 0.04 });

  mountSurfaceDecal('basket_front_tag', baseMesh, matHarvestTag, [0.19 * S, 0.082 * S], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.022 * S,
    parent: animGroup
  });

  // ---- Hero Asymmetry: Side-Clipped Miniature Brass Harvest Lantern ----
  const hookPts = [
    [-(L.baseW * 0.5 - 0.012 * S), L.lanternTopY + 0.012 * S, L.lanternZ],
    [-(L.baseW * 0.5 + 0.028 * S), L.lanternTopY + 0.028 * S, L.lanternZ],
    [L.lanternX,                   L.lanternTopY + 0.022 * S, L.lanternZ],
    [L.lanternX,                   L.lanternTopY - 0.008 * S, L.lanternZ]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.007 * S, 12, 6, { profile: 'round' });
  const hookMesh = markNamedPart(makeMesh('lantern_brass_hook', hookGeo, matBrass));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const lanternCapGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.92, 0.018 * S],
    [L.rLantern * 0.36, 0.036 * S], [0, 0.042 * S]
  ], 12);
  const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(L.lanternX, L.lanternTopY - 0.042 * S, L.lanternZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 0.88, 0], [L.rLantern * 1.08, 0.014 * S],
    [L.rLantern * 0.96, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const lanternBase = makeMesh('lantern_brass_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(L.lanternX, L.lanternTopY - 0.146 * S, L.lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.84, L.rLantern * 0.78, 0.078 * S, 12);
  const lanternGlass = makeMesh('lantern_glass_globe', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(L.lanternX, L.lanternTopY - 0.080 * S, L.lanternZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0.010 * S], [0.017 * S, 0.026 * S], [0.008 * S, 0.044 * S], [0, 0.054 * S]
  ], 10);
  const lanternFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
  lanternFlame.position.set(L.lanternX, L.lanternTopY - 0.114 * S, L.lanternZ);
  animGroup.add(lanternFlame);
  flameGeo.dispose();

  // ---- Interior Harvest Bounty (Structure Knob: hasHarvestBounty) ----
  if (hasHarvestBounty) {
    const rPumpkin = 0.115 * S;
    const pumpkinX = -L.innerW * 0.18;
    const pumpkinZ = -L.innerD * 0.04;
    const pumpkinY = L.cavityFloorY + rPumpkin * 0.78;
    const pumpkinGeo = makeSmoothBlob(rPumpkin, {
      wSeg: 16, hSeg: 12, amp: 0.09, freq: 5.0, scaleX: 1.08, scaleY: 0.80, scaleZ: 1.04, seed: 11
    });
    const pumpkinMesh = markNamedPart(makeMesh('harvest_pumpkin', pumpkinGeo, matPumpkin));
    pumpkinMesh.position.set(pumpkinX, pumpkinY, pumpkinZ);
    pumpkinMesh.rotation.y = 0.35;
    animGroup.add(pumpkinMesh);
    pumpkinGeo.dispose();

    const pStemPts = [
      [pumpkinX, pumpkinY + rPumpkin * 0.72, pumpkinZ],
      [pumpkinX + 0.008 * S, pumpkinY + rPumpkin * 0.98, pumpkinZ + 0.005 * S],
      [pumpkinX + 0.024 * S, pumpkinY + rPumpkin * 1.08, pumpkinZ + 0.016 * S]
    ];
    const pStemGeo = makeTaperedTube(pStemPts, [0.018 * S, 0.013 * S, 0.009 * S], 8, 6);
    const pStem = makeMesh('harvest_pumpkin_stem', pStemGeo, matLeaf);
    animGroup.add(pStem);
    pStemGeo.dispose();

    const rApple = 0.056 * S;
    const appleGeo = makeLatheProfile([
      [0, 0.008 * S], [rApple * 0.65, 0], [rApple * 0.98, rApple * 0.55],
      [rApple * 1.02, rApple * 1.15], [rApple * 0.72, rApple * 1.65], [0, rApple * 1.50]
    ], 12);
    const appleSpecs = [
      [1, L.innerW * 0.22, L.innerD * 0.14, matAppleRed, 0.12],
      [2, L.innerW * 0.14, -L.innerD * 0.16, matAppleGold, -0.18],
      [3, L.innerW * 0.28, -L.innerD * 0.02, matAppleRed, 0.24]
    ];
    for (const [ai, ax, az, aMat, tilt] of appleSpecs) {
      const apple = makeMesh(`harvest_apple_${ai}`, appleGeo, aMat);
      apple.position.set(ax, L.cavityFloorY + 0.008 * S, az);
      apple.rotation.set(tilt, ai * 1.1, tilt * 0.6);
      animGroup.add(apple);
    }
    appleGeo.dispose();

    const carrotGeo = makeLatheProfile([
      [0, 0], [0.010 * S, 0.025 * S], [0.026 * S, 0.13 * S], [0.028 * S, 0.165 * S], [0, 0.172 * S]
    ], 10);
    const frondGeo = makeBeveledExtrude(
      [[0, 0], [0.020 * S, 0.024 * S], [0.012 * S, 0.056 * S], [0, 0.044 * S], [-0.012 * S, 0.056 * S], [-0.020 * S, 0.024 * S]],
      0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
    );
    for (const [ci, cx, cz, yaw] of [[1, -L.innerW * 0.04, L.innerD * 0.22, 0.45], [2, L.innerW * 0.05, L.innerD * 0.20, -0.35]]) {
      const carrot = makeMesh(`harvest_carrot_${ci}`, carrotGeo, matPumpkin);
      carrot.position.set(cx, L.cavityFloorY + 0.036 * S, cz);
      carrot.rotation.set(Math.PI * 0.44, yaw, 0.15);
      animGroup.add(carrot);

      const frond = makeMesh(`harvest_carrot_leaf_${ci}`, frondGeo, matLeaf);
      frond.position.set(cx + Math.sin(yaw) * 0.16 * S, L.cavityFloorY + 0.068 * S, cz + Math.cos(yaw) * 0.14 * S);
      frond.rotation.y = yaw;
      animGroup.add(frond);
    }
    carrotGeo.dispose();
    frondGeo.dispose();

    const sheafGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0.015 * S], [0.028 * S, 0.095 * S],
      [0.056 * S, 0.20 * S], [0.036 * S, 0.24 * S], [0, 0.25 * S]
    ], 10);
    const sheaf = markNamedPart(makeMesh('harvest_wheat_sheaf', sheafGeo, matWheat));
    sheaf.position.set(-L.innerW * 0.26, L.cavityFloorY + 0.055 * S, L.innerD * 0.16);
    sheaf.rotation.set(0.32, 0.55, -0.68);
    animGroup.add(sheaf);
    sheafGeo.dispose();
  }

  // ---- Rear-Hinged Hollow Vaulted Wicker Lid (Zeroed Rest Pose) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW * 1.02, L.baseW * 1.00, L.lidH, L.baseD * 1.02, L.baseD * 1.00, L.archH, {
    hollow: true, wallThickness: 0.028 * S
  });
  const lidMesh = markNamedPart(makeMesh('basket_wicker_lid', lidGeo, matWicker));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S, 0.046 * S, L.lidH + 0.014 * S, L.baseD * 1.04, L.baseD * 1.03, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const [bi, bx] of strapXs.entries()) {
    const band = makeMesh(`basket_lid_strap_${bi === 0 ? 'r' : 'l'}`, lidBandGeo, matLeather);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const lidKnobPts = [
    [-0.085 * S, L.lidH + L.archH - 0.006 * S, L.baseD * 0.5],
    [-0.055 * S, L.lidH + L.archH + 0.036 * S, L.baseD * 0.5],
    [0.055 * S,  L.lidH + L.archH + 0.036 * S, L.baseD * 0.5],
    [0.085 * S,  L.lidH + L.archH - 0.006 * S, L.baseD * 0.5]
  ];
  const lidKnobGeo = makeTaperedTube(lidKnobPts, 0.014 * S, 14, 8, { profile: 'round' });
  const lidKnob = markNamedPart(makeMesh('basket_lid_handle', lidKnobGeo, matWickerTrim));
  lidOffset.add(lidKnob);
  lidKnobGeo.dispose();

  // ---- Hardware Sockets & Analytical Physics Collider ----
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.038 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.024 * S, L.lidHingeY - 0.04 * S, L.baseD * 0.24], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_basket_body',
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