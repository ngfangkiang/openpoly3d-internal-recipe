// Asset: steel_rebar_bundle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'steel_rebar_bundle',
  name: 'Steel Rebar Bundle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_cargo', 'crane_liftable', 'customizable_colorway'],
  sceneTags: ['construction', 'rebar', 'steel', 'industrial', 'bundle', 'resource', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the rebar bundle for stacking secondary bundles or site crates',
    slot_1: 'Left crane rigging point on the lifting sling shackle or upper bundle crown',
    slot_2: 'Right crane rigging point on the lifting sling shackle or upper bundle crown',
    front_entry: 'Front center approach point facing +Z for forklift or site signage alignment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mill_steel',
      options: ['mill_steel', 'epoxy_green', 'weathered_rust']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bundleLength: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.6,
      max: 3.0,
      step: 0.2
    },
    hasLiftingSlings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSafetyCaps: {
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
      label: 'Mill Steel Rigged Bundle',
      values: {
        colorway: 'mill_steel',
        accentColor: '',
        bundleLength: 2.2,
        hasLiftingSlings: true,
        hasSafetyCaps: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Short Raw Rebar Stack',
      values: {
        colorway: 'mill_steel',
        accentColor: '',
        bundleLength: 1.6,
        hasLiftingSlings: false,
        hasSafetyCaps: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Long Epoxy Crane Load',
      values: {
        colorway: 'epoxy_green',
        accentColor: '',
        bundleLength: 3.0,
        hasLiftingSlings: true,
        hasSafetyCaps: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Site Hazard Stack',
      values: {
        colorway: 'weathered_rust',
        accentColor: '#FF9E2C',
        bundleLength: 2.4,
        hasLiftingSlings: true,
        hasSafetyCaps: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Capped Epoxy Yard Stack',
      values: {
        colorway: 'epoxy_green',
        accentColor: '#00E5FF',
        bundleLength: 2.0,
        hasLiftingSlings: false,
        hasSafetyCaps: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'timber_lumber_stack',
    'red_brick_pallet',
    'steel_i_beam_rack',
    'concrete_barrier_block'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mill_steel', 'epoxy_green', 'weathered_rust'], 'mill_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bundleLength = clamp(options.bundleLength, 1.6, 3.0, 2.2);
  const hasLiftingSlings = options.hasLiftingSlings !== undefined ? Boolean(options.hasLiftingSlings) : true;
  const hasSafetyCaps = options.hasSafetyCaps !== undefined ? Boolean(options.hasSafetyCaps) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    bundleLength,
    hasLiftingSlings,
    hasSafetyCaps,
    nightMode,
    scale: scaleVal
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
    mill_steel: {
      rebar: '#6B7685',
      strap: '#2E343D',
      wood: '#9C6B3F',
      sling: '#D48A29',
      brass: '#D4A24C',
      cap: '#FF6A1A',
      beacon: '#FF9E2C'
    },
    epoxy_green: {
      rebar: '#3B8C5A',
      strap: '#3F4854',
      wood: '#B08452',
      sling: '#2F6FD6',
      brass: '#B8C4D0',
      cap: '#F2C94C',
      beacon: '#00E5FF'
    },
    weathered_rust: {
      rebar: '#8A523B',
      strap: '#333840',
      wood: '#6E4726',
      sling: '#C94B3B',
      brass: '#C9963E',
      cap: '#E04B4B',
      beacon: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mill_steel;
  const capHex = resolveHex(accentColor, pal.cap);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const len = bundleLength * S;
  const rBar = 0.032 * S;
  const barPitch = rBar * 2.08;
  const rowStepY = barPitch * Math.sqrt(3) * 0.5;
  const skidH = 0.088 * S;
  const skidW = 0.13 * S;
  const skidD = 0.62 * S;
  const skidX = len * 0.31;
  const yRow0 = skidH + rBar - 0.006 * S;
  const yRow1 = yRow0 + rowStepY;
  const yRow2 = yRow0 + 2 * rowStepY;
  const bundleTopY = yRow2 + rBar;
  const bundleHalfZ = 2 * barPitch + rBar;
  const strapX = len * 0.18;
  const slingX = len * 0.245;
  const slingPeakY = bundleTopY + 0.19 * S;

  const L = strictLayout({
    S, len, rBar, barPitch, rowStepY,
    skidH, skidW, skidD, skidX,
    yRow0, yRow1, yRow2, bundleTopY, bundleHalfZ,
    strapX, slingX, slingPeakY
  });

  const matWood = makeMat('mat_rebar_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matRebar = makeMat('mat_rebar_steel', 'metal_hardware', {
    color: pal.rebar,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matStrap = makeMat('mat_rebar_strap', 'secondary_trim', {
    color: pal.strap,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_rebar_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCap = makeMat('mat_rebar_cap', 'primary_surface', {
    color: capHex,
    roughness: 0.44,
    metalness: 0.04
  });
  const matSling = makeMat('mat_rebar_sling', 'cloth_accent', {
    color: pal.sling,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matBeacon = makeMat('mat_rebar_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mill_steel;
    const cHex = rHex(applied.accentColor, p.cap);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_rebar_wood) matByName.mat_rebar_wood.color.set(p.wood);
    if (matByName.mat_rebar_steel) matByName.mat_rebar_steel.color.set(p.rebar);
    if (matByName.mat_rebar_strap) matByName.mat_rebar_strap.color.set(p.strap);
    if (matByName.mat_rebar_brass) matByName.mat_rebar_brass.color.set(p.brass);
    if (matByName.mat_rebar_cap) matByName.mat_rebar_cap.color.set(cHex);
    if (matByName.mat_rebar_sling) matByName.mat_rebar_sling.color.set(p.sling);
    if (matByName.mat_rebar_beacon) {
      matByName.mat_rebar_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_rebar_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_rebar_beacon, bHex, 1.45);
    }
  });

  // 1. Wooden Dunnage Skids, Wedge Chocks & Corner Brackets
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.014 * S, 2, 2.35);
  const chockW = L.skidW * 0.84;
  const chockDepth = 0.095 * S;
  const chockH = 0.072 * S;
  const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-chockDepth * 0.5, 0],
      [chockDepth * 0.5, 0],
      [chockDepth * 0.5, chockH],
      [-chockDepth * 0.25, chockH * 0.35]
    ],
    chockW,
    0.008 * S,
    { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const skidBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.016 * S, 0.036 * S, 0.034 * S, 0.006 * S, 1, 2.8));
  const rBolt = 0.009 * S;
  const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);
  const reflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.6));

  for (const [sIdx, sx] of [-L.skidX, L.skidX].entries()) {
    const tag = sIdx === 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`dunnage_skid_${tag}`, skidGeo, matWood));
    skid.position.set(sx, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const chockZ = sz * (L.bundleHalfZ + chockDepth * 0.46);
      const chock = makeMesh(`skid_chock_${tag}_${zTag}`, chockGeo, matWood);
      chock.position.set(sx, L.skidH - 0.008 * S, chockZ);
      if (sz < 0) chock.rotation.y = Math.PI;
      animGroup.add(chock);

      const brk = makeMesh(`skid_bracket_${tag}_${zTag}`, skidBracketGeo, matStrap);
      brk.position.set(sx, L.skidH * 0.52, sz * (L.skidD * 0.5 - 0.024 * S));
      animGroup.add(brk);

      const bolt = makeMesh(`skid_bolt_${tag}_${zTag}`, boltGeo, matBrass);
      bolt.position.set(sx, L.skidH + chockH * 0.42, chockZ + sz * chockDepth * 0.28);
      animGroup.add(bolt);
    }

    const refl = makeMesh(`skid_reflector_${tag}`, reflectorGeo, matBeacon, false);
    refl.position.set(sx, L.skidH * 0.52, L.skidD * 0.5 + 0.006 * S);
    animGroup.add(refl);
  }
  skidGeo.dispose();
  chockGeo.dispose();
  skidBracketGeo.dispose();
  boltGeo.dispose();
  reflectorGeo.dispose();

  // 2. Ribbed Steel Rebar Rods (Analytical Hexagonal Close-Packing: 5 + 4 + 3 = 12 rods)
  const ribCount = 7;
  const halfBarL = L.len * 0.5;
  const rRibOuter = L.rBar * 1.14;
  const rBarCore = L.rBar * 0.94;
  const barProfile = [
    [0, -halfBarL],
    [rBarCore * 0.86, -halfBarL],
    [rBarCore, -halfBarL + 0.014 * S]
  ];
  for (let i = 0; i < ribCount; i++) {
    const t = (i + 0.5) / ribCount;
    const yC = -halfBarL + 0.08 * S + t * (L.len - 0.16 * S);
    const hw = 0.012 * S;
    barProfile.push([rBarCore, yC - hw]);
    barProfile.push([rRibOuter, yC]);
    barProfile.push([rBarCore, yC + hw]);
  }
  barProfile.push([rBarCore, halfBarL - 0.014 * S]);
  barProfile.push([rBarCore * 0.86, halfBarL]);
  barProfile.push([0, halfBarL]);

  const rebarGeo = bakeConvexEdgeHighlight(makeLatheProfile(barProfile, lodSeg(10, 8), null, 38));

  const capProfile = [
    [0, -0.022 * S],
    [L.rBar * 1.18, -0.022 * S],
    [L.rBar * 1.24, 0.012 * S],
    [L.rBar * 1.48, 0.026 * S],
    [L.rBar * 1.44, 0.056 * S],
    [L.rBar * 0.92, 0.068 * S],
    [0, 0.072 * S]
  ];
  const safetyCapGeo = hasSafetyCaps ? makeLatheProfile(capProfile, lodSeg(8, 6), null, 32) : null;

  const rows = [
    { y: L.yRow0, zs: [-2, -1, 0, 1, 2] },
    { y: L.yRow1, zs: [-1.5, -0.5, 0.5, 1.5] },
    { y: L.yRow2, zs: [-1, 0, 1] }
  ];

  let barIdx = 0;
  for (let rIdx = 0; rIdx < rows.length; rIdx++) {
    const row = rows[rIdx];
    for (let cIdx = 0; cIdx < row.zs.length; cIdx++) {
      barIdx += 1;
      const zPos = row.zs[cIdx] * L.barPitch;
      const xStagger = (rand() - 0.5) * 0.055 * S;
      const bar = makeMesh(`rebar_rod_${barIdx}`, rebarGeo, matRebar);
      if (barIdx === 1 || barIdx === 11) markNamedPart(bar);
      bar.rotation.z = -Math.PI * 0.5;
      bar.rotation.x = rand() * Math.PI * 2;
      bar.position.set(xStagger, row.y, zPos);
      animGroup.add(bar);

      if (hasSafetyCaps && safetyCapGeo) {
        for (const endSgn of [-1, 1]) {
          const endTag = endSgn > 0 ? 'r' : 'l';
          const cap = makeMesh(`rebar_cap_${barIdx}_${endTag}`, safetyCapGeo, matCap);
          cap.rotation.z = endSgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
          cap.position.set(xStagger + endSgn * (halfBarL - 0.012 * S), row.y, zPos);
          animGroup.add(cap);
        }
      }
    }
  }
  rebarGeo.dispose();
  if (safetyCapGeo) safetyCapGeo.dispose();

  // 3. Perimeter Steel Tension Strapping Bands & Crimped Brass Seals
  const padOut = 0.008 * S;
  const yStrapBot = L.yRow0 - L.rBar - padOut;
  const yStrapMid = L.yRow1 + 0.006 * S;
  const yStrapTop = L.yRow2 + L.rBar + padOut;
  const zBotOuter = 2 * L.barPitch + L.rBar + padOut;
  const zMidOuter = 1.5 * L.barPitch + L.rBar + padOut;
  const zTopOuter = 1.0 * L.barPitch + L.rBar * 0.62 + padOut;

  const strapPts = [
    [0, yStrapBot, zBotOuter * 0.72],
    [0, yStrapBot + L.rBar * 0.45, zBotOuter],
    [0, yStrapMid, zMidOuter],
    [0, yStrapTop, zTopOuter],
    [0, yStrapTop + 0.004 * S, 0],
    [0, yStrapTop, -zTopOuter],
    [0, yStrapMid, -zMidOuter],
    [0, yStrapBot + L.rBar * 0.45, -zBotOuter],
    [0, yStrapBot, -zBotOuter * 0.72],
    [0, yStrapBot - 0.004 * S, 0]
  ];

  const strapGeo = bakeConvexEdgeHighlight(makeTaperedTube(strapPts, 0.010 * S, {
    closed: true,
    profile: 'strap',
    aspect: 3.0,
    normalHint: [1, 0, 0],
    tubularSeg: lodSeg(26, 18),
    radialSeg: 8
  }));
  const sealGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.034 * S, 0.022 * S, 0.005 * S, 1, 2.6));

  for (const [bIdx, bx] of [-L.strapX, 0, L.strapX].entries()) {
    const band = markNamedPart(makeMesh(`tension_strap_${bIdx + 1}`, strapGeo, matStrap));
    band.position.set(bx, 0, 0);
    animGroup.add(band);

    const seal = makeMesh(`strap_seal_${bIdx + 1}`, sealGeo, matBrass);
    seal.position.set(bx, yStrapMid, zMidOuter + 0.006 * S);
    seal.rotation.x = -0.45;
    animGroup.add(seal);
  }
  strapGeo.dispose();
  sealGeo.dispose();

  // 4. Stenciled Mill Spec Shipping Tag Plaque (Mounted on center strap when hasSafetyCaps)
  if (hasSafetyCaps) {
    const tagW = 0.26 * S;
    const tagH = 0.125 * S;
    const tagD = 0.018 * S;
    const tagY = L.yRow0 + 0.032 * S;
    const tagZ = zBotOuter + 0.026 * S;

    const tagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, tagD, 0.005 * S, 1, 2.5));
    const tagPlate = markNamedPart(makeMesh('rebar_spec_plate', tagPlateGeo, matStrap));
    tagPlate.position.set(0, tagY, tagZ);
    animGroup.add(tagPlate);
    tagPlateGeo.dispose();

    makeStrutBetween(
      'spec_plate_wire_tie',
      [0, tagY + tagH * 0.42, tagZ - tagD * 0.3],
      [0, yStrapMid, zMidOuter],
      0.005 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );

    const matSpecDecal = makeCanvasDecal('mat_rebar_spec_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E242B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#F2C94C';
      ctx2d.fillRect(0, 0, w, 18);
      ctx2d.fillRect(0, h - 14, w, 14);
      ctx2d.fillStyle = '#1E242B';
      for (let sx = -16; sx < w + 24; sx += 28) {
        ctx2d.beginPath();
        ctx2d.moveTo(sx, 0);
        ctx2d.lineTo(sx + 14, 0);
        ctx2d.lineTo(sx + 4, 18);
        ctx2d.lineTo(sx - 10, 18);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 22, w - 12, h - 40);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('GRADE 60 · #8', w * 0.5, h * 0.46, w - 28);
      ctx2d.fillStyle = '#F2C94C';
      ctx2d.font = 'bold 16px monospace';
      ctx2d.fillText('LOT B-402 · 2.4T', w * 0.5, h * 0.72, w - 28);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.15 });

    mountSurfaceDecal('rebar_spec_decal', tagPlate, matSpecDecal, [tagW * 0.90, tagH * 0.86], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 5. Twin Crane Lifting Slings, Forged D-Shackles & Clip-On Hazard Beacon
  if (hasLiftingSlings) {
    const slingPts = [
      [0, yStrapBot - 0.008 * S, 0],
      [0, yStrapBot, zBotOuter + 0.012 * S],
      [0, yStrapMid, zMidOuter + 0.018 * S],
      [0, yStrapTop + 0.025 * S, zTopOuter * 0.78],
      [0, L.slingPeakY, 0.022 * S],
      [0, L.slingPeakY + 0.014 * S, 0],
      [0, L.slingPeakY, -0.022 * S],
      [0, yStrapTop + 0.025 * S, -zTopOuter * 0.78],
      [0, yStrapMid, -zMidOuter - 0.018 * S],
      [0, yStrapBot, -zBotOuter - 0.012 * S]
    ];
    const slingGeo = makeTaperedTube(slingPts, 0.013 * S, {
      closed: true,
      profile: 'strap',
      aspect: 2.6,
      normalHint: [1, 0, 0],
      tubularSeg: lodSeg(28, 20),
      radialSeg: 8
    });

    const rShackle = 0.044 * S;
    const shackleGeo = new THREE.TorusGeometry(rShackle, 0.012 * S, 8, lodSeg(16, 12));
    const pinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, rShackle * 2.5, 8);

    for (const [lIdx, lx] of [-L.slingX, L.slingX].entries()) {
      const tag = lIdx === 0 ? 'l' : 'r';
      const sling = markNamedPart(makeMesh(`lifting_sling_${tag}`, slingGeo, matSling));
      sling.position.set(lx, 0, 0);
      animGroup.add(sling);

      const shackle = markNamedPart(makeMesh(`lifting_shackle_${tag}`, shackleGeo, matBrass));
      shackle.rotation.y = Math.PI * 0.5;
      shackle.position.set(lx, L.slingPeakY + rShackle * 0.75, 0);
      animGroup.add(shackle);

      const pin = makeMesh(`shackle_pin_${tag}`, pinGeo, matStrap);
      pin.rotation.x = Math.PI * 0.5;
      pin.position.set(lx, L.slingPeakY + 0.008 * S, 0);
      animGroup.add(pin);
    }
    slingGeo.dispose();
    shackleGeo.dispose();
    pinGeo.dispose();

    // Asymmetric Macro Focal Accent: Clip-On Solar/LED Site Hazard Beacon on Right-Front Skid
    const bX = L.skidX;
    const bZ = L.skidD * 0.5 - 0.032 * S;
    const bBaseY = L.skidH + 0.012 * S;
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.072 * S, 0.008 * S, 1, 2.5));
    const beaconBase = markNamedPart(makeMesh('hazard_beacon_base', beaconBaseGeo, matStrap));
    beaconBase.position.set(bX, bBaseY, bZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const rBeacon = 0.028 * S;
    const beaconDomeProfile = [
      [0, 0],
      [rBeacon, 0],
      [rBeacon * 0.96, 0.036 * S],
      [rBeacon * 0.72, 0.056 * S],
      [0, 0.064 * S]
    ];
    const beaconDomeGeo = makeLatheProfile(beaconDomeProfile, lodSeg(12, 8), null, 36);
    const beaconDome = markNamedPart(makeMesh('hazard_beacon_lens', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(bX, bBaseY + 0.016 * S, bZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(rBeacon * 1.16, 0.0045 * S, 6, 12);
    const cageRing = makeMesh('hazard_beacon_cage', cageRingGeo, matBrass);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(bX, bBaseY + 0.046 * S, bZ);
    animGroup.add(cageRing);
    cageRingGeo.dispose();
  }

  // 6. Standard Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.bundleTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  const hookY = hasLiftingSlings ? L.slingPeakY + 0.078 * S : L.bundleTopY + 0.01 * S;
  addSocket('slot_1', animGroup, [-L.slingX, hookY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.slingX, hookY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, L.skidH * 0.5, L.skidD * 0.5 + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_rebar_bundle',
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