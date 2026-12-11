// Asset: rolled_leather_hide | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stacked cured leather hide rolls with spiral suede cores, pinched strap grooves,
// oak dunnage skids, brass buckles, wax-sealed tanner grade tag, and leatherworking awl + twine bobbin.

export const meta = {
  id: 'rolled_leather_hide',
  name: 'Rolled Leather Hide',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'crafting_material', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['crafting', 'resource', 'leather', 'hide', 'tannery', 'bundle', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the hide bundle for stacking tools, lanterns, or small crafting props',
    pickup_center: 'Center anchor for carrying or inspecting the leather hide bundle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'saddle_tan',
      options: ['saddle_tan', 'dark_oxblood', 'raw_buckskin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rollLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.05,
      step: 0.05
    },
    stackCount: {
      type: 'select',
      group: 'structure',
      default: '3',
      options: ['1', '3', '5']
    },
    hasTannerTagAndTools: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Hide Bundle',
      values: { colorway: 'saddle_tan', accentColor: '', rollLength: 0.78, stackCount: '3', hasTannerTagAndTools: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Cured Hide',
      values: { colorway: 'raw_buckskin', accentColor: '', rollLength: 0.58, stackCount: '1', hasTannerTagAndTools: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master Tannery Stack',
      values: { colorway: 'dark_oxblood', accentColor: '', rollLength: 1.02, stackCount: '5', hasTannerTagAndTools: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Enchanted Wax-Sealed Hide',
      values: { colorway: 'dark_oxblood', accentColor: '#FF9E2C', rollLength: 0.82, stackCount: '3', hasTannerTagAndTools: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unbound Raw Buckskin Stack',
      values: { colorway: 'raw_buckskin', accentColor: '#3B8C5A', rollLength: 0.90, stackCount: '5', hasTannerTagAndTools: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tanning_drying_rack',
    'wooden_timber_stack',
    'forged_iron_ingot_pile',
    'woven_hemp_rope_coil'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['saddle_tan', 'dark_oxblood', 'raw_buckskin'], 'saddle_tan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rollLength = clamp(options.rollLength, 0.58, 1.05, 0.78);
  const stackCountStr = pick(String(options.stackCount ?? '3'), ['1', '3', '5'], '3');
  const stackCount = Number(stackCountStr);
  const hasTannerTagAndTools = options.hasTannerTagAndTools !== undefined ? Boolean(options.hasTannerTagAndTools) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, rollLength, stackCount: stackCountStr, hasTannerTagAndTools, nightMode, scale: scaleVal
  });

  inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    saddle_tan:   { leather: '#9C5E32', suede: '#D6AE7B', strap: '#4E2E18', wood: '#8B5A32', brass: '#D4A24C', seal: '#C93B4B', twine: '#C8B088' },
    dark_oxblood: { leather: '#6A2E2A', suede: '#B87A62', strap: '#341D1B', wood: '#6E4726', brass: '#E2B456', seal: '#FF9E2C', twine: '#B59B74' },
    raw_buckskin: { leather: '#C4945B', suede: '#EAD2A6', strap: '#6A4728', wood: '#9C6B3F', brass: '#C49A4A', seal: '#3B8C5A', twine: '#D8C49E' }
  };
  const pal = PALETTES[colorway] || PALETTES.saddle_tan;
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const rollLen = rollLength * S;
  const halfLen = rollLen * 0.5;
  const rRoll = (stackCount === 1 ? 0.138 : 0.112) * S;
  const skidH = 0.044 * S;
  const skidW = 0.072 * S;
  const skidX = rollLen * 0.29;
  const bottomCols = stackCount === 1 ? 1 : (stackCount === 3 ? 2 : 3);
  const rollPitchZ = rRoll * 2.08;
  const bottomSpanZ = (bottomCols - 1) * rollPitchZ + rRoll * 2;
  const skidD = bottomSpanZ + 0.13 * S;
  const yRow1 = skidH + rRoll - 0.006 * S;
  const yRow2 = yRow1 + rRoll * Math.sqrt(3) * 0.96;
  const topY = (stackCount === 1 ? yRow1 : yRow2) + rRoll;
  const strapOffsetX = rollLen * 0.28;
  const L = strictLayout({
    S, rollLen, halfLen, rRoll, skidH, skidW, skidX, bottomCols,
    rollPitchZ, bottomSpanZ, skidD, yRow1, yRow2, topY, strapOffsetX
  });

  const matLeather = makeMat('mat_hide_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather', aoMode: 'warm'
  });
  const matSuede = makeMat('mat_hide_suede', 'cloth_accent', {
    color: pal.suede, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matStrap = makeMat('mat_hide_strap', 'secondary_trim', {
    color: pal.strap, roughness: 0.56, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
  });
  const matWood = makeMat('mat_skid_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matTwine = makeMat('mat_hemp_twine', 'cloth_accent', {
    color: pal.twine, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket', aoMode: 'warm'
  });
  const matBrass = makeMat('mat_buckle_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_tool_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSeal = makeMat('mat_tanner_seal', 'emissive_core', {
    color: sealHex, roughness: 0.16, metalness: 0.08,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.08,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.saddle_tan;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_hide_leather) matByName.mat_hide_leather.color.set(p.leather);
    if (matByName.mat_hide_suede) matByName.mat_hide_suede.color.set(p.suede);
    if (matByName.mat_hide_strap) matByName.mat_hide_strap.color.set(p.strap);
    if (matByName.mat_skid_wood) matByName.mat_skid_wood.color.set(p.wood);
    if (matByName.mat_hemp_twine) matByName.mat_hemp_twine.color.set(p.twine);
    if (matByName.mat_buckle_brass) matByName.mat_buckle_brass.color.set(p.brass);
    if (matByName.mat_tanner_seal) {
      matByName.mat_tanner_seal.color.set(sHex);
      setDayEmissive(matByName.mat_tanner_seal, sHex, 0.08);
      setNightEmissive(matByName.mat_tanner_seal, sHex, 1.25);
    }
  });

  // 1. Oak dunnage skids, chock wedges & iron bolts (grounded cleanly at y = 0)
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.008 * S, 2, 2.5));
  const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0], [0.036 * S, 0], [0.022 * S, 0.042 * S], [-0.018 * S, 0.026 * S]],
    L.skidW * 0.90, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const boltGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const [si, sx] of [-1, 1].entries()) {
    const tag = sx < 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`dunnage_skid_${tag}`, skidGeo, matWood));
    skid.position.set(sx * L.skidX, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const chock = makeMesh(`skid_chock_${tag}_${sz > 0 ? 'f' : 'b'}`, chockGeo, matWood);
      chock.position.set(sx * L.skidX, L.skidH - 0.004 * S, sz * (L.skidD * 0.5 - 0.042 * S));
      if (sz < 0) chock.rotation.y = Math.PI;
      animGroup.add(chock);

      const bolt = makeMesh(`skid_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * L.skidX, L.skidH + 0.002 * S, sz * (L.skidD * 0.5 - 0.014 * S));
      animGroup.add(bolt);
    }
    if (si === 0 && L.skidX > 0.14 * S) {
      const crossRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidX * 2 - L.skidW * 0.6, L.skidH * 0.58, 0.048 * S, 0.006 * S, 1, 2.5));
      for (const cz of [-L.skidD * 0.32, L.skidD * 0.32]) {
        const rail = makeMesh(`skid_cross_rail_${cz > 0 ? 'f' : 'b'}`, crossRailGeo, matWood);
        rail.position.set(0, L.skidH * 0.29, cz);
        animGroup.add(rail);
      }
      crossRailGeo.dispose();
    }
  }
  skidGeo.dispose();
  chockGeo.dispose();

  // 2. Shared pinched rolled-leather lathe body + spiral end-cap tube + overlap flap + strap + buckle
  const rPinch = L.rRoll * 0.935;
  const rMid = L.rRoll * 1.03;
  const rEnd = L.rRoll * 0.99;
  const sX = L.strapOffsetX;
  const gHalf = 0.030 * S;
  const rollProfilePairs = [
    [0, -L.halfLen],
    [rEnd * 0.86, -L.halfLen],
    [rEnd, -L.halfLen + 0.018 * S],
    [L.rRoll, -sX - gHalf - 0.025 * S],
    [rPinch, -sX - gHalf * 0.5],
    [rPinch, -sX + gHalf * 0.5],
    [L.rRoll, -sX + gHalf + 0.025 * S],
    [rMid, 0],
    [L.rRoll, sX - gHalf - 0.025 * S],
    [rPinch, sX - gHalf * 0.5],
    [rPinch, sX + gHalf * 0.5],
    [L.rRoll, sX + gHalf + 0.025 * S],
    [rEnd, L.halfLen - 0.018 * S],
    [rEnd * 0.86, L.halfLen],
    [0, L.halfLen]
  ];
  const rollBodyGeo = makeLatheProfile(rollProfilePairs, 20);

  const spiralPts = [];
  const spiralSteps = 28;
  for (let i = 0; i <= spiralSteps; i++) {
    const t = i / spiralSteps;
    const ang = t * Math.PI * 2 * 2.25;
    const r = L.rRoll * (0.15 + 0.69 * t);
    spiralPts.push([0, Math.sin(ang) * r, Math.cos(ang) * r]);
  }
  const spiralGeo = makeTaperedTube(spiralPts, 0.0085 * S, 24, 6, {
    profile: 'strap', aspect: 1.5, normalHint: [1, 0, 0]
  });

  const flapGeo = makeCurvedPatch(
    L.rollLen * 0.94, L.rRoll * 0.72, 0.012 * S, 0, 1.0 / (L.rRoll * 1.02),
    { segX: 8, segY: 6, oval: 0.14 }
  );

  const rStrap = rPinch + 0.007 * S;
  const strapPts = [];
  const strapSegs = 22;
  for (let i = 0; i < strapSegs; i++) {
    const a = (i / strapSegs) * Math.PI * 2;
    strapPts.push([0, Math.sin(a) * rStrap, Math.cos(a) * rStrap]);
  }
  const strapGeo = makeTaperedTube(strapPts, 0.008 * S, 22, 6, {
    closed: true, profile: 'strap', aspect: 2.3, normalHint: [1, 0, 0]
  });

  const buckleOuter = [[-0.024 * S, -0.020 * S], [0.024 * S, -0.020 * S], [0.024 * S, 0.020 * S], [-0.024 * S, 0.020 * S]];
  const buckleHole = [[-0.014 * S, -0.011 * S], [0.014 * S, -0.011 * S], [0.014 * S, 0.011 * S], [-0.014 * S, 0.011 * S]];
  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buckleOuter, 0.010 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1, holes: [buckleHole]
  }));
  const tongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.005 * S, 0.032 * S, 0.006 * S, 0.002 * S, 1, 2.5));

  // Build roll layout coordinates analytically
  const rollSpecs = [];
  if (stackCount === 1) {
    rollSpecs.push({ id: 1, y: L.yRow1, z: 0, yawJitter: 0.0, isHeroTop: true });
  } else if (stackCount === 3) {
    rollSpecs.push({ id: 1, y: L.yRow1, z: -L.rollPitchZ * 0.5, yawJitter: (rand() - 0.5) * 0.03, isHeroTop: false });
    rollSpecs.push({ id: 2, y: L.yRow1, z: L.rollPitchZ * 0.5, yawJitter: (rand() - 0.5) * 0.03, isHeroTop: false });
    rollSpecs.push({ id: 3, y: L.yRow2, z: 0, yawJitter: 0.0, isHeroTop: true });
  } else {
    rollSpecs.push({ id: 1, y: L.yRow1, z: -L.rollPitchZ, yawJitter: (rand() - 0.5) * 0.025, isHeroTop: false });
    rollSpecs.push({ id: 2, y: L.yRow1, z: 0, yawJitter: (rand() - 0.5) * 0.02, isHeroTop: false });
    rollSpecs.push({ id: 3, y: L.yRow1, z: L.rollPitchZ, yawJitter: (rand() - 0.5) * 0.025, isHeroTop: false });
    rollSpecs.push({ id: 4, y: L.yRow2, z: -L.rollPitchZ * 0.5, yawJitter: (rand() - 0.5) * 0.02, isHeroTop: false });
    rollSpecs.push({ id: 5, y: L.yRow2, z: L.rollPitchZ * 0.5, yawJitter: 0.0, isHeroTop: true });
  }

  let heroRollMesh = null;
  let heroRollSpec = rollSpecs[rollSpecs.length - 1];

  for (const rs of rollSpecs) {
    const body = markNamedPart(makeMesh(`leather_hide_roll_${rs.id}`, rollBodyGeo, matLeather));
    body.position.set(0, rs.y, rs.z);
    body.rotation.set(0, rs.yawJitter, -Math.PI * 0.5);
    animGroup.add(body);
    if (rs.isHeroTop) {
      heroRollMesh = body;
      heroRollSpec = rs;
    }

    // Suede spiral coils on both ends (+X and -X)
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`hide_spiral_${rs.id}_${sx < 0 ? 'l' : 'r'}`, spiralGeo, matSuede);
      cap.position.set(sx * (L.halfLen + 0.002 * S), rs.y, rs.z);
      cap.rotation.y = rs.yawJitter;
      animGroup.add(cap);
    }

    // Organic overlapping outer hide flap
    const flapAng = rs.isHeroTop ? 0.52 : 0.28;
    const flap = makeMesh(`hide_flap_${rs.id}`, flapGeo, matLeather);
    flap.position.set(0, rs.y + Math.sin(flapAng) * (L.rRoll * 0.99), rs.z + Math.cos(flapAng) * (L.rRoll * 0.99));
    flap.rotation.set(-flapAng, rs.yawJitter, 0);
    animGroup.add(flap);

    // Twin leather cinch straps + brass buckles + rivets
    for (const sx of [-1, 1]) {
      const sTag = sx < 0 ? 'l' : 'r';
      const strap = makeMesh(`hide_strap_${rs.id}_${sTag}`, strapGeo, matStrap);
      strap.position.set(sx * L.strapOffsetX, rs.y, rs.z);
      strap.rotation.y = rs.yawJitter;
      animGroup.add(strap);

      const bAng = rs.isHeroTop ? 0.68 : 0.36;
      const bR = rStrap + 0.007 * S;
      const buckle = makeMesh(`hide_buckle_${rs.id}_${sTag}`, buckleGeo, matBrass);
      buckle.position.set(sx * L.strapOffsetX, rs.y + Math.sin(bAng) * bR, rs.z + Math.cos(bAng) * bR);
      buckle.rotation.set(-bAng, rs.yawJitter, 0);
      animGroup.add(buckle);

      const tongue = makeMesh(`hide_tongue_${rs.id}_${sTag}`, tongueGeo, matSteel);
      tongue.position.set(sx * L.strapOffsetX, rs.y + Math.sin(bAng) * (bR + 0.003 * S), rs.z + Math.cos(bAng) * (bR + 0.003 * S));
      tongue.rotation.set(-bAng, rs.yawJitter, 0);
      animGroup.add(tongue);

      if (rs.isHeroTop) {
        const riv = makeMesh(`hide_strap_rivet_${rs.id}_${sTag}`, boltGeo, matBrass);
        const rAng = bAng + 0.42;
        riv.position.set(sx * L.strapOffsetX, rs.y + Math.sin(rAng) * (rStrap + 0.006 * S), rs.z + Math.cos(rAng) * (rStrap + 0.006 * S));
        animGroup.add(riv);
      }
    }
  }

  rollBodyGeo.dispose();
  spiralGeo.dispose();
  flapGeo.dispose();
  strapGeo.dispose();
  buckleGeo.dispose();
  tongueGeo.dispose();

  // 3. Master perimeter lashing rope when stacked (3 or 5 rolls)
  if (stackCount > 1) {
    const zBotOut = (stackCount === 3 ? L.rollPitchZ * 0.5 : L.rollPitchZ) + L.rRoll + 0.008 * S;
    const zTopOut = (stackCount === 3 ? 0 : L.rollPitchZ * 0.5) + L.rRoll * 0.92;
    const bundlePts = [
      [0, L.yRow1 - L.rRoll * 0.85, -zBotOut * 0.82],
      [0, L.yRow1 + L.rRoll * 0.25, -zBotOut],
      [0, L.yRow2 + L.rRoll * 0.55, -zTopOut],
      [0, L.yRow2 + L.rRoll + 0.010 * S, 0],
      [0, L.yRow2 + L.rRoll * 0.55, zTopOut],
      [0, L.yRow1 + L.rRoll * 0.25, zBotOut],
      [0, L.yRow1 - L.rRoll * 0.85, zBotOut * 0.82]
    ];
    const lashGeo = makeTaperedTube(bundlePts, 0.009 * S, 24, 6, {
      closed: true, profile: 'round'
    });
    const lashMesh = markNamedPart(makeMesh('bundle_master_lashing', lashGeo, matTwine));
    lashMesh.position.set(0, 0, 0);
    animGroup.add(lashMesh);
    lashGeo.dispose();

    const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.032 * S, 0.008 * S, 2, 2.3));
    const knot = makeMesh('bundle_lashing_knot', knotGeo, matTwine);
    knot.position.set(0, L.yRow2 + L.rRoll + 0.016 * S, 0);
    animGroup.add(knot);
    knotGeo.dispose();
  }

  // 4. Embossed Tanner's Brand Decal on hero roll crown
  const matBrandDecal = makeCanvasDecal('mat_leather_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A2010';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.40, h * 0.36, 0, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A2010';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TANNED', w * 0.5, h * 0.42, w * 0.68);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('GRADE A', w * 0.5, h * 0.68, w * 0.64);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('hide_brand_stamp', heroRollMesh, matBrandDecal, [0.15 * S, 0.08 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Optional Tanner's Wax-Sealed Grade Tag, Twine Bobbin & Stitching Awl
  if (hasTannerTagAndTools) {
    const tagX = L.strapOffsetX;
    const tagY = heroRollSpec.y - 0.008 * S;
    const tagZ = heroRollSpec.z + L.rRoll + 0.024 * S;

    const cordGeo = makeTaperedTube([
      [tagX, heroRollSpec.y + Math.sin(0.68) * (rStrap + 0.006 * S), heroRollSpec.z + Math.cos(0.68) * (rStrap + 0.006 * S)],
      [tagX + 0.004 * S, tagY + 0.056 * S, tagZ + 0.004 * S],
      [tagX, tagY + 0.036 * S, tagZ]
    ], 0.0038 * S, 10, 6);
    animGroup.add(makeMesh('tanner_tag_cord', cordGeo, matTwine));
    cordGeo.dispose();

    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.096 * S, 0.009 * S, 0.003 * S, 1, 2.4));
    const tagMesh = markNamedPart(makeMesh('tanner_grade_tag', tagGeo, matSuede));
    tagMesh.position.set(tagX, tagY, tagZ);
    tagMesh.rotation.set(-0.08, 0.06, -0.05);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_tanner_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#EFE0BE';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#3E2514';
      ctx2d.font = 'bold 24px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('HIDE', w * 0.5, h * 0.30, w - 28);
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('LOT #04', w * 0.5, h * 0.54, w - 28);
      ctx2d.fillStyle = '#9C5E32';
      ctx2d.fillRect(w * 0.24, h * 0.68, w * 0.52, 6);
    }, { width: 128, height: 192, roughness: 0.80, metalness: 0.0 });
    mountSurfaceDecal('tanner_tag_label', tagMesh, matTagDecal, [0.058 * S, 0.084 * S], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: tagMesh
    });

    const waxGeo = makeLatheProfile([
      [0, 0], [0.019 * S, 0], [0.022 * S, 0.006 * S], [0.017 * S, 0.011 * S], [0, 0.010 * S]
    ], 12);
    const waxSeal = markNamedPart(makeMesh('tanner_wax_seal', waxGeo, matSeal, false));
    waxSeal.position.set(tagX, tagY - 0.026 * S, tagZ + 0.005 * S);
    waxSeal.rotation.set(Math.PI * 0.5 - 0.08, 0.06, -0.05);
    animGroup.add(waxSeal);
    waxGeo.dispose();

    // Artisan hemp-twine bobbin standing flat on y = 0 to the left of the hide stack
    const bobbinX = -L.halfLen - 0.088 * S;
    const bobbinZ = L.bottomSpanZ * 0.22;
    const bobbinWoodGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.046 * S, 0.014 * S], [0.018 * S, 0.016 * S],
      [0.018 * S, 0.090 * S], [0.046 * S, 0.092 * S], [0.044 * S, 0.106 * S], [0, 0.106 * S]
    ], 14);
    const bobbinWood = markNamedPart(makeMesh('twine_bobbin_core', bobbinWoodGeo, matWood));
    bobbinWood.position.set(bobbinX, 0, bobbinZ);
    animGroup.add(bobbinWood);
    bobbinWoodGeo.dispose();

    const bobbinWrapGeo = makeLatheProfile([
      [0, 0.016 * S], [0.036 * S, 0.018 * S], [0.041 * S, 0.053 * S], [0.036 * S, 0.088 * S], [0, 0.090 * S]
    ], 14);
    const bobbinWrap = makeMesh('twine_bobbin_coil', bobbinWrapGeo, matTwine);
    bobbinWrap.position.set(bobbinX, 0, bobbinZ);
    animGroup.add(bobbinWrap);
    bobbinWrapGeo.dispose();

    // Turned-wood leatherworking stitching awl resting flat on y = 0 beside bobbin
    const awlX = -L.halfLen - 0.072 * S;
    const awlZ = -L.bottomSpanZ * 0.22;
    const awlY = 0.020 * S;
    const awlHandleGeo = makeLatheProfile([
      [0, -0.065 * S], [0.014 * S, -0.060 * S], [0.020 * S, -0.025 * S],
      [0.016 * S, 0.015 * S], [0.012 * S, 0.030 * S], [0, 0.030 * S]
    ], 12);
    const awlHandle = markNamedPart(makeMesh('stitching_awl_handle', awlHandleGeo, matWood));
    awlHandle.position.set(awlX, awlY, awlZ);
    awlHandle.rotation.set(Math.PI * 0.5, 0.24, 0);
    animGroup.add(awlHandle);
    awlHandleGeo.dispose();

    const awlFerruleGeo = makeLatheProfile([
      [0, 0.028 * S], [0.0125 * S, 0.028 * S], [0.0105 * S, 0.046 * S], [0, 0.046 * S]
    ], 10);
    const awlFerrule = makeMesh('stitching_awl_ferrule', awlFerruleGeo, matBrass);
    awlFerrule.position.set(awlX, awlY, awlZ);
    awlFerrule.rotation.set(Math.PI * 0.5, 0.24, 0);
    animGroup.add(awlFerrule);
    awlFerruleGeo.dispose();

    const awlBladeGeo = makeLatheProfile([
      [0, 0.044 * S], [0.0055 * S, 0.044 * S], [0.002 * S, 0.112 * S], [0, 0.124 * S]
    ], 8);
    const awlBlade = makeMesh('stitching_awl_blade', awlBladeGeo, matSteel);
    awlBlade.position.set(awlX, awlY, awlZ);
    awlBlade.rotation.set(Math.PI * 0.5, 0.24, 0);
    animGroup.add(awlBlade);
    awlBladeGeo.dispose();
  }

  boltGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pickup_center', animGroup, [0, L.topY * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_leather_hide_bundle',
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