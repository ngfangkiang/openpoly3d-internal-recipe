// Asset: camping_firewood_stack | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy artisan timber firewood rack with analytically stacked split logs, waxed canvas tarp,
// chopping stump with embedded camp hatchet, kindling bundle, and day/night brass lantern.

export const meta = {
  id: 'camping_firewood_stack',
  name: 'Camping Firewood Stack',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'resource_stack', 'camp_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'firewood', 'logs', 'woodpile', 'outdoor', 'survival', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the firewood rack or tarp ridge for placing camp gear or lanterns',
    slot_1: 'Chopping block or side work surface for tools, mugs, or small pickups',
    slot_2: 'Front kindling cradle slot for firestarters or small camp supplies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_camp',
      options: ['cedar_camp', 'birch_nordic', 'oak_ranger']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    logTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasTarpAndChoppingBlock: {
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
      label: 'Cedar Camp Woodpile',
      values: { colorway: 'cedar_camp', accentColor: '', stackWidth: 1.10, logTiers: 3, hasTarpAndChoppingBlock: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Rack',
      values: { colorway: 'birch_nordic', accentColor: '', stackWidth: 0.85, logTiers: 2, hasTarpAndChoppingBlock: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ranger Timber Store',
      values: { colorway: 'oak_ranger', accentColor: '', stackWidth: 1.45, logTiers: 4, hasTarpAndChoppingBlock: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Camp Stack',
      values: { colorway: 'cedar_camp', accentColor: '#FF9E2C', stackWidth: 1.15, logTiers: 3, hasTarpAndChoppingBlock: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Nordic Log Wall',
      values: { colorway: 'birch_nordic', accentColor: '#C93B4B', stackWidth: 1.30, logTiers: 4, hasTarpAndChoppingBlock: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_stone_firepit',
    'camping_canvas_tent',
    'camping_folding_chair',
    'cast_iron_tripod_pot'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFlaredRoof, evalFlaredRoofY, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_camp', 'birch_nordic', 'oak_ranger'], 'cedar_camp');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackWidth = clamp(options.stackWidth, 0.85, 1.45, 1.10);
  const logTiers = clampInt(options.logTiers, 2, 4, 3);
  const hasTarpAndChoppingBlock = options.hasTarpAndChoppingBlock !== undefined ? Boolean(options.hasTarpAndChoppingBlock) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackWidth, logTiers, hasTarpAndChoppingBlock, nightMode, scale: scaleVal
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
    cedar_camp: {
      bark: '#5C3A24',
      heartwood: '#D9A773',
      rackWood: '#8A5A36',
      tarp: '#3B6E52',
      rope: '#C9AD7E',
      iron: '#3A414A',
      brass: '#D4A24C',
      flame: '#FF9E2C'
    },
    birch_nordic: {
      bark: '#C8C2B8',
      heartwood: '#E8CFA8',
      rackWood: '#7A5B43',
      tarp: '#B84A39',
      rope: '#D4BE98',
      iron: '#343B44',
      brass: '#D8AD58',
      flame: '#FFB347'
    },
    oak_ranger: {
      bark: '#4D3829',
      heartwood: '#C99862',
      rackWood: '#6E4726',
      tarp: '#4B5D3F',
      rope: '#BFA273',
      iron: '#2F353E',
      brass: '#C9963E',
      flame: '#FF8C24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_camp;
  const flameHex = resolveHex(accentColor, pal.flame);
  const tarpHex = resolveHex(accentColor, pal.tarp);

  const S = scaleVal;
  const rackW = stackWidth * S;
  const rackD = 0.44 * S;
  const skidH = 0.068 * S;
  const skidD = 0.088 * S;
  const postSize = 0.064 * S;
  const innerW = rackW - postSize * 2 - 0.02 * S;
  const rLog = 0.064 * S;
  const logLen = rackD + 0.09 * S;
  const rowStepY = rLog * Math.sqrt(3) * 0.96;
  const logStackTopY = skidH + rLog * 2 + (logTiers - 1) * rowStepY;
  const postH = logStackTopY + (hasTarpAndChoppingBlock ? 0.22 * S : 0.08 * S);
  const roofPitchH = 0.14 * S;
  const roofW = rackW + 0.22 * S;
  const roofD = rackD + 0.26 * S;
  const rStump = 0.165 * S;
  const stumpH = 0.36 * S;
  const stumpX = rackW * 0.5 + rStump + 0.095 * S;
  const stumpZ = 0.03 * S;
  const rLantern = 0.056 * S;
  const lanternH = 0.15 * S;
  const kindlingZ = rackD * 0.5 + 0.145 * S;

  const L = strictLayout({
    S, rackW, rackD, skidH, skidD, postSize, innerW, rLog, logLen,
    rowStepY, logStackTopY, postH, roofPitchH, roofW, roofD,
    rStump, stumpH, stumpX, stumpZ, rLantern, lanternH, kindlingZ,
    logTiers, hasTarpAndChoppingBlock
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matBark = makeMat('mat_firewood_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
  });
  const matHeartwood = makeMat('mat_firewood_heartwood', 'wood_natural', {
    color: pal.heartwood, roughness: 0.70, metalness: 0.02, microKind: 'wood'
  });
  const matRackWood = makeMat('mat_rack_timber', 'wood_natural', {
    color: pal.rackWood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matTarp = makeMat('mat_camp_tarp', 'cloth_accent', {
    color: pal.tarp, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_camp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.16,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_camp;
    const fHex = rHex(applied.accentColor, p.flame);
    const tHex = applied.accentColor && !applied.nightMode ? rHex(applied.accentColor, p.tarp) : p.tarp;
    if (matByName.mat_firewood_bark) matByName.mat_firewood_bark.color.set(p.bark);
    if (matByName.mat_firewood_heartwood) matByName.mat_firewood_heartwood.color.set(p.heartwood);
    if (matByName.mat_rack_timber) matByName.mat_rack_timber.color.set(p.rackWood);
    if (matByName.mat_camp_tarp) matByName.mat_camp_tarp.color.set(tHex);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_camp_brass) matByName.mat_camp_brass.color.set(p.brass);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.16);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.45);
    }
  });

  if (accentColor && !nightMode) {
    matTarp.color.set(tarpHex);
  }

  const rackGroup = markNamedPart(makeGroup('firewood_rack_frame'));
  animGroup.add(rackGroup);

  const skidGeo = makeRoundedBox(L.rackW + 0.04 * S, L.skidH, L.skidD, 0.012 * S, 2, smooth);
  const skidOffsetZ = L.rackD * 0.5 - L.skidD * 0.5;
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const skid = markNamedPart(makeMesh(`rack_skid_${tag}`, skidGeo, matRackWood));
    skid.position.set(0, L.skidH * 0.5, sz * skidOffsetZ);
    rackGroup.add(skid);
  }
  skidGeo.dispose();

  const crossRailGeo = makeRoundedBox(L.skidD * 0.82, L.skidH * 0.78, L.rackD - L.skidD * 1.4, 0.009 * S, 1, smooth);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`rack_base_tie_${tag}`, crossRailGeo, matRackWood);
    rail.position.set(sx * (L.rackW * 0.5 - L.postSize * 0.5), L.skidH * 0.5, 0);
    rackGroup.add(rail);
  }
  crossRailGeo.dispose();

  const postGeo = makeRoundedBox(L.postSize, L.postH, L.postSize, 0.011 * S, 2, smooth);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize + 0.018 * S, 0.072 * S, L.postSize + 0.018 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  const postX = L.rackW * 0.5 - L.postSize * 0.5;
  const postZ = skidOffsetZ;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const post = markNamedPart(makeMesh(`rack_post_${sideTag}`, postGeo, matRackWood));
      post.position.set(sx * postX, L.skidH * 0.5 + L.postH * 0.5 - 0.012 * S, sz * postZ);
      rackGroup.add(post);

      const bracket = makeMesh(`rack_bracket_${sideTag}`, bracketGeo, matIron);
      bracket.position.set(sx * postX, L.skidH + 0.022 * S, sz * postZ);
      rackGroup.add(bracket);

      const rivet = makeMesh(`rack_rivet_${sideTag}`, rivetGeo, matBrass);
      rivet.position.set(sx * postX, L.skidH + 0.026 * S, sz * (postZ + (L.postSize + 0.018 * S) * 0.5));
      rackGroup.add(rivet);
    }

    const sideBraceGeo = makeRoundedBox(L.postSize * 0.72, 0.044 * S, L.rackD - L.postSize * 1.6, 0.008 * S, 1, smooth);
    const sideBraceLow = makeMesh(`rack_side_rail_low_${sx > 0 ? 'l' : 'r'}`, sideBraceGeo, matRackWood);
    sideBraceLow.position.set(sx * postX, L.skidH + L.rowStepY * 0.95, 0);
    rackGroup.add(sideBraceLow);

    const sideBraceHigh = makeMesh(`rack_side_rail_high_${sx > 0 ? 'l' : 'r'}`, sideBraceGeo, matRackWood);
    sideBraceHigh.position.set(sx * postX, L.postH - 0.075 * S, 0);
    rackGroup.add(sideBraceHigh);
    sideBraceGeo.dispose();

    const diagP1 = [sx * postX, L.skidH + 0.05 * S, -postZ + 0.02 * S];
    const diagP2 = [sx * postX, L.postH - 0.09 * S, postZ - 0.02 * S];
    const diagStrut = makeStrutBetween(`rack_side_brace_${sx > 0 ? 'l' : 'r'}`, diagP1, diagP2, 0.016 * S, matRackWood, {
      embed: 0.015 * S, radialSeg: lodSeg(8, 6), parent: rackGroup
    });
    diagStrut.castShadow = true;
  }
  postGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  const plaqueGeo = makeRoundedBox(0.24 * S, 0.052 * S, 0.016 * S, 0.005 * S, 1, 2.8);
  const plaqueMesh = markNamedPart(makeMesh('rack_front_plaque', plaqueGeo, matRackWood));
  plaqueMesh.position.set(-L.rackW * 0.24, L.skidH * 0.52, skidOffsetZ + L.skidD * 0.5 + 0.004 * S);
  rackGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_wood_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2F1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5DFB8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DRY WOOD', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.58, metalness: 0.05 });
  mountSurfaceDecal('rack_plaque_decal', plaqueMesh, matPlaqueDecal, [0.21 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: rackGroup
  });

  const logsGroup = markNamedPart(makeGroup('firewood_logs_stack'));
  animGroup.add(logsGroup);

  const segLog = lodSeg(10, 7);
  const fullLogBarkGeo = makeLatheProfile([
    [0, -L.logLen * 0.5],
    [L.rLog * 0.94, -L.logLen * 0.5],
    [L.rLog * 1.02, -L.logLen * 0.28],
    [L.rLog * 0.97, 0],
    [L.rLog * 1.03, L.logLen * 0.26],
    [L.rLog * 0.95, L.logLen * 0.5],
    [0, L.logLen * 0.5]
  ], segLog);
  fullLogBarkGeo.rotateX(Math.PI * 0.5);

  const endCapGeo = makeLatheProfile([
    [0, -L.logLen * 0.5 - 0.004 * S],
    [L.rLog * 0.80, -L.logLen * 0.5 - 0.004 * S],
    [L.rLog * 0.80, L.logLen * 0.5 + 0.004 * S],
    [0, L.logLen * 0.5 + 0.004 * S]
  ], segLog);
  endCapGeo.rotateX(Math.PI * 0.5);

  const splitHalfPts = [
    [-L.rLog * 0.98, -L.rLog * 0.25],
    [L.rLog * 0.98, -L.rLog * 0.25],
    [L.rLog * 0.82, L.rLog * 0.58],
    [0, L.rLog * 0.92],
    [-L.rLog * 0.82, L.rLog * 0.58]
  ];
  const splitHalfGeo = makeBeveledExtrude(splitHalfPts, L.logLen * 0.96, 0.008 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
  });

  const maxEvenLogs = Math.max(4, Math.floor((L.innerW - 0.012 * S) / (L.rLog * 2.02)));
  const logSpacingX = L.innerW / maxEvenLogs;
  let logIdx = 0;

  for (let row = 0; row < L.logTiers; row++) {
    const isOdd = row % 2 === 1;
    const count = isOdd ? Math.max(3, maxEvenLogs - 1) : maxEvenLogs;
    const rowY = L.skidH + L.rLog * 0.95 + row * L.rowStepY;
    const startX = -((count - 1) * logSpacingX) * 0.5;

    for (let c = 0; c < count; c++) {
      logIdx++;
      const lx = startX + c * logSpacingX + (rand() - 0.5) * 0.008 * S;
      const lz = (rand() - 0.5) * 0.032 * S;
      const useSplit = row >= L.logTiers - 1 && (c + row) % 2 === 1;

      if (useSplit) {
        const splitMesh = makeMesh(`firewood_split_${logIdx}`, splitHalfGeo, matHeartwood);
        splitMesh.position.set(lx, rowY - L.rLog * 0.12, lz);
        splitMesh.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.28);
        logsGroup.add(splitMesh);
      } else {
        const barkMesh = makeMesh(`firewood_log_${logIdx}`, fullLogBarkGeo, matBark);
        barkMesh.position.set(lx, rowY, lz);
        barkMesh.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.04, rand() * Math.PI * 2);
        logsGroup.add(barkMesh);

        const capMesh = makeMesh(`firewood_core_${logIdx}`, endCapGeo, matHeartwood);
        capMesh.position.copy(barkMesh.position);
        capMesh.rotation.copy(barkMesh.rotation);
        logsGroup.add(capMesh);
      }
    }
  }
  fullLogBarkGeo.dispose();
  endCapGeo.dispose();
  splitHalfGeo.dispose();

  const kindlingGroup = markNamedPart(makeGroup('kindling_bundle'));
  animGroup.add(kindlingGroup);
  const kCenterX = L.rackW * 0.18;
  const rStick = 0.021 * S;
  const stickLen = 0.34 * S;
  const stickGeo = makeLatheProfile([
    [0, -stickLen * 0.5],
    [rStick, -stickLen * 0.5],
    [rStick * 0.94, 0],
    [rStick, stickLen * 0.5],
    [0, stickLen * 0.5]
  ], lodSeg(8, 6));
  stickGeo.rotateZ(Math.PI * 0.5);

  const stickOffsets = [
    [0, rStick, -rStick * 1.15],
    [0, rStick, rStick * 1.15],
    [0, rStick * 2.75, 0],
    [0, rStick * 1.95, -rStick * 2.05],
    [0, rStick * 1.95, rStick * 2.05]
  ];
  for (const [si, [ox, oy, oz]] of stickOffsets.entries()) {
    const stick = makeMesh(`kindling_stick_${si + 1}`, stickGeo, si % 2 === 0 ? matHeartwood : matBark);
    stick.position.set(kCenterX + ox, oy, L.kindlingZ + oz);
    stick.rotation.set(0, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.04);
    kindlingGroup.add(stick);
  }
  stickGeo.dispose();

  const strapPts = [];
  const rStrapLoop = rStick * 2.95;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    strapPts.push([0, rStick * 1.85 + Math.sin(a) * rStrapLoop * 0.65, Math.cos(a) * rStrapLoop * 0.98]);
  }
  const kindlingStrapGeo = makeTaperedTube(strapPts, 0.008 * S, lodSeg(16, 10), 6, {
    closed: true, profile: 'strap', aspect: 1.5
  });
  for (const [bi, bx] of [[1, -0.095 * S], [2, 0.095 * S]]) {
    const band = makeMesh(`kindling_rope_${bi}`, kindlingStrapGeo, matRope);
    band.position.set(kCenterX + bx, 0, L.kindlingZ);
    kindlingGroup.add(band);
  }
  kindlingStrapGeo.dispose();

  let topSocketY = L.logStackTopY + 0.02 * S;
  let slot1Pos = [L.rackW * 0.5 + 0.14 * S, 0.01 * S, 0];

  if (L.hasTarpAndChoppingBlock) {
    const roofGroup = markNamedPart(makeGroup('tarp_canopy_group'));
    animGroup.add(roofGroup);

    const roofBaseY = L.postH + 0.01 * S;
    const purlinGeo = makeRoundedBox(L.rackW + 0.06 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, smooth);
    for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
      const purlin = makeMesh(`roof_eave_beam_${tag}`, purlinGeo, matRackWood);
      purlin.position.set(0, roofBaseY - 0.012 * S, sz * postZ);
      roofGroup.add(purlin);
    }
    purlinGeo.dispose();

    const ridgeBeamGeo = makeRoundedBox(L.rackW + 0.12 * S, 0.046 * S, 0.046 * S, 0.008 * S, 1, smooth);
    const ridgeBeam = makeMesh('roof_ridge_beam', ridgeBeamGeo, matRackWood);
    ridgeBeam.position.set(0, roofBaseY + L.roofPitchH - 0.028 * S, 0);
    roofGroup.add(ridgeBeam);
    ridgeBeamGeo.dispose();

    for (const sx of [-1, 1]) {
      const kingPost = makeStrutBetween(
        `roof_king_post_${sx > 0 ? 'l' : 'r'}`,
        [sx * postX, L.postH - 0.075 * S, 0],
        [sx * postX, roofBaseY + L.roofPitchH - 0.02 * S, 0],
        0.020 * S, matRackWood, { embed: 0.012 * S, radialSeg: lodSeg(8, 6), parent: roofGroup }
      );
      kingPost.castShadow = true;
    }

    const tarpSag = 0.028 * S;
    const tarpGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, 0.024 * S, tarpSag, { ridgeAxis: 'x' });
    const tarpMesh = markNamedPart(makeMesh('camp_rain_tarp', tarpGeo, matTarp));
    tarpMesh.position.set(0, roofBaseY, 0);
    roofGroup.add(tarpMesh);
    tarpGeo.dispose();

    const ridgeY = roofBaseY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, tarpSag, 'x');
    topSocketY = ridgeY + 0.012 * S;

    const grommetGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const cornerX = sx * (L.roofW * 0.5 - 0.03 * S);
        const cornerZ = sz * (L.roofD * 0.5 - 0.03 * S);
        const cornerY = roofBaseY + evalFlaredRoofY(cornerX, cornerZ, L.roofW, L.roofPitchH, L.roofD, tarpSag, 'x');

        const grommet = makeMesh(`tarp_grommet_${tag}`, grommetGeo, matBrass);
        grommet.rotation.x = Math.PI * 0.5;
        grommet.position.set(cornerX, cornerY - 0.006 * S, cornerZ);
        roofGroup.add(grommet);

        makeStrutBetween(
          `tarp_tie_rope_${tag}`,
          [cornerX, cornerY - 0.006 * S, cornerZ],
          [sx * postX, L.postH - 0.16 * S, sz * postZ],
          0.0065 * S, matRope, { embed: 0.01 * S, radialSeg: 6, parent: roofGroup }
        );
      }
    }
    grommetGeo.dispose();

    const stumpGroup = markNamedPart(makeGroup('chopping_stump_assembly'));
    animGroup.add(stumpGroup);

    const stumpGeo = makeLatheProfile([
      [0, 0],
      [L.rStump * 1.18, 0],
      [L.rStump * 1.06, L.stumpH * 0.22],
      [L.rStump * 0.96, L.stumpH * 0.62],
      [L.rStump * 1.01, L.stumpH],
      [0, L.stumpH]
    ], lodSeg(14, 10));
    const stumpMesh = markNamedPart(makeMesh('chopping_stump_bark', stumpGeo, matBark));
    stumpMesh.position.set(L.stumpX, 0, L.stumpZ);
    stumpGroup.add(stumpMesh);
    stumpGeo.dispose();

    const stumpTopGeo = makeLatheProfile([
      [0, L.stumpH - 0.008 * S],
      [L.rStump * 0.87, L.stumpH - 0.008 * S],
      [L.rStump * 0.87, L.stumpH + 0.006 * S],
      [0, L.stumpH + 0.006 * S]
    ], lodSeg(14, 10));
    const stumpTop = makeMesh('chopping_stump_top', stumpTopGeo, matHeartwood);
    stumpTop.position.set(L.stumpX, 0, L.stumpZ);
    stumpGroup.add(stumpTop);
    stumpTopGeo.dispose();

    const hatchetGroup = markNamedPart(makeGroup('camp_hatchet'));
    hatchetGroup.position.set(L.stumpX - 0.03 * S, L.stumpH - 0.018 * S, L.stumpZ + 0.02 * S);
    hatchetGroup.rotation.set(0.18, -0.45, -0.42);
    stumpGroup.add(hatchetGroup);

    const axeHeadPts = [
      [-0.035 * S, -0.028 * S],
      [0.068 * S, -0.056 * S],
      [0.075 * S, 0.056 * S],
      [-0.035 * S, 0.030 * S]
    ];
    const axeHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(axeHeadPts, 0.028 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const axeHead = makeMesh('hatchet_blade', axeHeadGeo, matIron);
    axeHead.position.set(0, 0.032 * S, 0);
    hatchetGroup.add(axeHead);
    axeHeadGeo.dispose();

    const handlePts = [
      [-0.015 * S, 0.048 * S, 0],
      [-0.024 * S, 0.14 * S, 0],
      [-0.012 * S, 0.24 * S, 0],
      [-0.032 * S, 0.34 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.017 * S, 0.015 * S, 0.016 * S, 0.021 * S], lodSeg(12, 8), lodSeg(8, 6), {
      profile: 'round', capEnds: true
    });
    const handleMesh = makeMesh('hatchet_handle', handleGeo, matRackWood);
    hatchetGroup.add(handleMesh);
    handleGeo.dispose();

    const collarGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.034 * S, 0.004 * S, 1, 2.8);
    const collarMesh = makeMesh('hatchet_collar', collarGeo, matBrass);
    collarMesh.position.set(-0.015 * S, 0.062 * S, 0);
    hatchetGroup.add(collarMesh);
    collarGeo.dispose();

    const groundWedgePts = [
      [-0.042 * S, 0],
      [0.042 * S, 0],
      [0.028 * S, 0.056 * S],
      [-0.028 * S, 0.056 * S]
    ];
    const groundWedgeGeo = makeBeveledExtrude(groundWedgePts, 0.24 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    });
    const wedge1 = makeMesh('split_wedge_ground_1', groundWedgeGeo, matHeartwood);
    wedge1.position.set(L.stumpX - 0.04 * S, 0.004 * S, L.stumpZ + L.rStump + 0.085 * S);
    wedge1.rotation.set(0, 0.58, 0);
    stumpGroup.add(wedge1);

    const wedge2 = makeMesh('split_wedge_ground_2', groundWedgeGeo, matBark);
    wedge2.position.set(L.stumpX + 0.09 * S, 0.004 * S, L.stumpZ + L.rStump + 0.06 * S);
    wedge2.rotation.set(0, -0.35, 0);
    stumpGroup.add(wedge2);
    groundWedgeGeo.dispose();

    slot1Pos = [L.stumpX + 0.05 * S, L.stumpH + 0.008 * S, L.stumpZ - 0.03 * S];

    const lanternGroup = markNamedPart(makeGroup('camp_lantern_assembly'));
    animGroup.add(lanternGroup);

    const hookAnchorX = -postX;
    const hookAnchorY = L.postH - 0.14 * S;
    const hookAnchorZ = postZ;
    const lanternHangX = hookAnchorX - 0.13 * S;
    const lanternHangY = hookAnchorY - 0.02 * S;
    const lanternHangZ = hookAnchorZ + 0.08 * S;

    const hookPts = [
      [hookAnchorX + 0.01 * S, hookAnchorY - 0.03 * S, hookAnchorZ],
      [hookAnchorX - 0.06 * S, hookAnchorY + 0.02 * S, hookAnchorZ + 0.04 * S],
      [lanternHangX, hookAnchorY + 0.03 * S, lanternHangZ],
      [lanternHangX, lanternHangY, lanternHangZ]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.0085 * S, lodSeg(12, 8), 6, { capEnds: true });
    const hookMesh = makeMesh('lantern_hook_arm', hookGeo, matIron);
    lanternGroup.add(hookMesh);
    hookGeo.dispose();

    const lCenterY = lanternHangY - L.lanternH * 0.58;
    const lanternBaseGeo = makeLatheProfile([
      [0, -L.lanternH * 0.5],
      [L.rLantern * 1.08, -L.lanternH * 0.5],
      [L.rLantern * 1.12, -L.lanternH * 0.34],
      [L.rLantern * 0.88, -L.lanternH * 0.24],
      [0, -L.lanternH * 0.24]
    ], lodSeg(12, 8));
    const lanternBase = makeMesh('lantern_brass_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(lanternHangX, lCenterY, lanternHangZ);
    lanternGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternCapGeo = makeLatheProfile([
      [0, L.lanternH * 0.24],
      [L.rLantern * 1.14, L.lanternH * 0.24],
      [L.rLantern * 0.65, L.lanternH * 0.42],
      [L.rLantern * 0.32, L.lanternH * 0.54],
      [0, L.lanternH * 0.54]
    ], lodSeg(12, 8));
    const lanternCap = makeMesh('lantern_brass_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(lanternHangX, lCenterY, lanternHangZ);
    lanternGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const globeGeo = makeLatheProfile([
      [0, -L.lanternH * 0.24],
      [L.rLantern * 0.80, -L.lanternH * 0.24],
      [L.rLantern * 0.94, 0],
      [L.rLantern * 0.80, L.lanternH * 0.24],
      [0, L.lanternH * 0.24]
    ], lodSeg(12, 8));
    const globeMesh = makeMesh('lantern_glass_globe', globeGeo, matGlass, false);
    globeMesh.position.set(lanternHangX, lCenterY, lanternHangZ);
    lanternGroup.add(globeMesh);
    globeGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, -L.lanternH * 0.14],
      [L.rLantern * 0.34, -L.lanternH * 0.04],
      [L.rLantern * 0.26, L.lanternH * 0.08],
      [0, L.lanternH * 0.18]
    ], lodSeg(10, 6));
    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
    flameMesh.position.set(lanternHangX, lCenterY, lanternHangZ);
    lanternGroup.add(flameMesh);
    flameGeo.dispose();

    for (let g = 0; g < 4; g++) {
      const ang = (g / 4) * Math.PI * 2 + Math.PI * 0.25;
      const gx = lanternHangX + Math.cos(ang) * L.rLantern * 0.98;
      const gz = lanternHangZ + Math.sin(ang) * L.rLantern * 0.98;
      makeStrutBetween(
        `lantern_guard_${g + 1}`,
        [gx, lCenterY - L.lanternH * 0.30, gz],
        [gx, lCenterY + L.lanternH * 0.28, gz],
        0.0045 * S, matBrass, { embed: 0.006 * S, radialSeg: 5, parent: lanternGroup }
      );
    }
  }

  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, slot1Pos, [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [kCenterX, rStick * 3.4, L.kindlingZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([rackGroup, logsGroup], {
    name: 'col_firewood_rack',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasTarpAndChoppingBlock) {
    addAutoCollider(animGroup.getObjectByName('chopping_stump_assembly'), {
      name: 'col_chopping_stump',
      type: 'capsule',
      axis: 'y',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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