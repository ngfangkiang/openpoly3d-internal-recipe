// Asset: hemp_rope_coil | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Coiled multi-tier braided hemp rope with leather cinch straps, brass hardware, and optional belay stake + carabiner.

export const meta = {
  id: 'hemp_rope_coil',
  name: 'Hemp Rope Coil',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'climbing_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'rope', 'hemp', 'coil', 'outdoor', 'prop', 'nautical', 'survival'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the rope coil stack for placing lanterns, compasses, or small camping gear',
    hook_slot: 'Front strap and brass carabiner loop for hanging small outdoor tools or pouches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_hemp',
      options: ['natural_hemp', 'tarred_maritime', 'alpine_dyed']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.22,
      max: 0.40,
      step: 0.02
    },
    coilTiers: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasCarabinerAndStake: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Natural Camp Hemp Coil',
      values: {
        colorway: 'natural_hemp',
        accentColor: '',
        coilRadius: 0.30,
        coilTiers: 4,
        hasCarabinerAndStake: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Trail Spare Coil',
      values: {
        colorway: 'natural_hemp',
        accentColor: '',
        coilRadius: 0.22,
        coilTiers: 3,
        hasCarabinerAndStake: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Heavy Maritime Hawser Stack',
      values: {
        colorway: 'tarred_maritime',
        accentColor: '',
        coilRadius: 0.40,
        coilTiers: 6,
        hasCarabinerAndStake: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Alpine Rescue Coil',
      values: {
        colorway: 'alpine_dyed',
        accentColor: '#FF9E2C',
        coilRadius: 0.32,
        coilTiers: 5,
        hasCarabinerAndStake: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Unstaked Deck Coil',
      values: {
        colorway: 'tarred_maritime',
        accentColor: '#00E5FF',
        coilRadius: 0.36,
        coilTiers: 4,
        hasCarabinerAndStake: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_camp_lantern',
    'canvas_supply_pack',
    'iron_mooring_cleat',
    'folding_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_hemp', 'tarred_maritime', 'alpine_dyed'], 'natural_hemp');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilRadius = clamp(options.coilRadius, 0.22, 0.40, 0.30);
  const coilTiers = clampInt(options.coilTiers, 3, 6, 4);
  const hasCarabinerAndStake = options.hasCarabinerAndStake !== undefined ? Boolean(options.hasCarabinerAndStake) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilRadius, coilTiers, hasCarabinerAndStake, nightMode, scale: scaleVal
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
    natural_hemp: {
      rope: '#C9A46B',
      ropeDark: '#A67F4A',
      whip: '#6E4726',
      leather: '#5A3A22',
      wood: '#9C6B3F',
      brass: '#D4A24C',
      iron: '#3E4652',
      glow: '#FF9E2C'
    },
    tarred_maritime: {
      rope: '#7A644B',
      ropeDark: '#594734',
      whip: '#3B2F24',
      leather: '#453021',
      wood: '#6E4726',
      brass: '#C9963E',
      iron: '#323842',
      glow: '#00E5FF'
    },
    alpine_dyed: {
      rope: '#C45B3E',
      ropeDark: '#9A402A',
      whip: '#2F4858',
      leather: '#4E3629',
      wood: '#8E623D',
      brass: '#D9AE59',
      iron: '#3A414A',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_hemp;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rRope = 0.036 * S;
  const rOuter = coilRadius * S;
  const rInner = Math.max(0.085 * S, rOuter - rRope * 2.02);
  const tierStepY = rRope * 1.78;
  const stackTopY = rRope + (coilTiers - 1) * tierStepY + rRope;
  const rStake = Math.min(0.044 * S, rInner * 0.44);
  const stakeH = stackTopY + 0.16 * S;
  const strapW = 0.046 * S;
  const strapThick = 0.011 * S;
  const L = strictLayout({
    S,
    rRope,
    rOuter,
    rInner,
    tierStepY,
    stackTopY,
    rStake,
    stakeH,
    strapW,
    strapThick,
    coilTiers
  });

  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 1.15,
    weathering: roleProfile.weatheringPreset
  });
  const matRopeDark = makeMat('mat_hemp_rope_inner', 'cloth_accent', {
    color: pal.ropeDark,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 1.05,
    weathering: roleProfile.weatheringPreset
  });
  const matWhip = makeMat('mat_rope_whipping', 'cloth_accent', {
    color: pal.whip,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_strap_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.72,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matWood = makeMat('mat_belay_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.70,
    metalness: 0.03
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_hardware_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matMarkerGlow = makeMat('mat_rope_marker_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_hemp;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_hemp_rope_inner) matByName.mat_hemp_rope_inner.color.set(p.ropeDark);
    if (matByName.mat_rope_whipping) matByName.mat_rope_whipping.color.set(p.whip);
    if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.leather);
    if (matByName.mat_belay_wood) matByName.mat_belay_wood.color.set(p.wood);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_hardware_iron) matByName.mat_hardware_iron.color.set(p.iron);
    if (matByName.mat_rope_marker_glow) {
      matByName.mat_rope_marker_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rope_marker_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_rope_marker_glow, gHex, 1.35);
    }
  });

  const segOuterT = lodSeg(36, 20);
  const segOuterR = lodSeg(10, 6);
  const segInnerT = lodSeg(28, 16);
  const segInnerR = lodSeg(8, 6);

  // 1. Primary multi-tier double-wound hemp rope rings
  for (let ti = 0; ti < L.coilTiers; ti++) {
    const tierFrac = L.coilTiers > 1 ? ti / (L.coilTiers - 1) : 0;
    const yBase = L.rRope + ti * L.tierStepY;
    const taperShrink = 1.0 - tierFrac * 0.045;
    const phase = ti * 1.35 + (rand() - 0.5) * 0.4;

    const outerPts = [];
    const outerN = 18;
    for (let i = 0; i < outerN; i++) {
      const a = (i / outerN) * Math.PI * 2;
      const rWobble = L.rOuter * taperShrink * (1.0 + 0.022 * Math.sin(a * 3 + phase));
      const yWobble = ti === 0 ? 0 : Math.sin(a * 2 + phase) * 0.004 * S;
      outerPts.push([Math.cos(a) * rWobble, yBase + yWobble, Math.sin(a) * rWobble]);
    }
    const outerGeo = makeTaperedTube(outerPts, L.rRope, segOuterT, segOuterR, {
      closed: true,
      profile: 'round',
      twistDeg: 360
    });
    const outerMesh = markNamedPart(makeMesh(`rope_outer_tier_${ti + 1}`, outerGeo, ti % 2 === 0 ? matRope : matRopeDark));
    animGroup.add(outerMesh);
    outerGeo.dispose();

    const innerPts = [];
    const innerN = 16;
    const innerY = yBase + (ti === 0 ? 0 : 0.004 * S);
    for (let i = 0; i < innerN; i++) {
      const a = (i / innerN) * Math.PI * 2;
      const rWobble = L.rInner * taperShrink * (1.0 + 0.018 * Math.cos(a * 3 - phase));
      const yWobble = ti === 0 ? 0 : Math.cos(a * 2 - phase) * 0.003 * S;
      innerPts.push([Math.cos(a) * rWobble, innerY + yWobble, Math.sin(a) * rWobble]);
    }
    const innerGeo = makeTaperedTube(innerPts, L.rRope * 0.94, segInnerT, segInnerR, {
      closed: true,
      profile: 'round',
      twistDeg: -360
    });
    const innerMesh = makeMesh(`rope_inner_tier_${ti + 1}`, innerGeo, ti % 2 === 0 ? matRopeDark : matRope);
    animGroup.add(innerMesh);
    innerGeo.dispose();
  }

  // 2. Hero asymmetric loose front rope tail resting on y = 0 with whipped collar & frayed 3-strand end
  const tailStartA = 0.85;
  const tailStartX = Math.cos(tailStartA) * (L.rOuter - L.rRope * 0.25);
  const tailStartZ = Math.sin(tailStartA) * (L.rOuter - L.rRope * 0.25);
  const tailEndX = L.rOuter * 0.56;
  const tailEndZ = L.rOuter + 0.16 * S;
  const frontTailPts = [
    [tailStartX, L.rRope, tailStartZ],
    [L.rOuter * 0.96, L.rRope, L.rOuter * 0.66],
    [L.rOuter * 0.90, L.rRope, L.rOuter * 1.08],
    [tailEndX, L.rRope, tailEndZ]
  ];
  const frontTailGeo = makeTaperedTube(frontTailPts, [L.rRope * 0.96, L.rRope * 0.94, L.rRope * 0.90, L.rRope * 0.84], lodSeg(20, 12), segInnerR, {
    profile: 'round',
    capEnds: true
  });
  const frontTailMesh = markNamedPart(makeMesh('rope_tail_front', frontTailGeo, matRope));
  animGroup.add(frontTailMesh);
  frontTailGeo.dispose();

  const tailDirX = tailEndX - L.rOuter * 0.90;
  const tailDirZ = tailEndZ - L.rOuter * 1.08;
  const tailYaw = Math.atan2(tailDirX, tailDirZ);

  const whipGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rRope * 0.98, -0.022 * S],
    [L.rRope * 1.06, -0.012 * S],
    [L.rRope * 1.06, 0.012 * S],
    [L.rRope * 0.98, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(12, 8));
  const frontWhip = markNamedPart(makeMesh('rope_whip_collar_front', whipGeo, matWhip));
  frontWhip.position.set(tailEndX, L.rRope, tailEndZ);
  frontWhip.rotation.set(Math.PI * 0.5, 0, -tailYaw);
  animGroup.add(frontWhip);

  const frayDirX = Math.sin(tailYaw);
  const frayDirZ = Math.cos(tailYaw);
  const fraySideX = Math.cos(tailYaw);
  const fraySideZ = -Math.sin(tailYaw);
  for (const [fi, latOff, yLift, lenMul] of [[1, -0.020 * S, 0.002 * S, 1.0], [2, 0.0, 0.014 * S, 1.12], [3, 0.022 * S, 0.003 * S, 0.95]]) {
    const fLen = 0.068 * S * lenMul;
    const fPts = [
      [tailEndX + frayDirX * 0.010 * S, L.rRope, tailEndZ + frayDirZ * 0.010 * S],
      [tailEndX + frayDirX * (fLen * 0.55) + fraySideX * (latOff * 0.5), L.rRope + yLift * 0.6, tailEndZ + frayDirZ * (fLen * 0.55) + fraySideZ * (latOff * 0.5)],
      [tailEndX + frayDirX * fLen + fraySideX * latOff, L.rRope * 0.72 + yLift, tailEndZ + frayDirZ * fLen + fraySideZ * latOff]
    ];
    const fGeo = makeTaperedTube(fPts, [L.rRope * 0.36, L.rRope * 0.28, L.rRope * 0.14], 8, 6, { profile: 'round', capEnds: true });
    const fMesh = makeMesh(`rope_fray_strand_${fi}`, fGeo, fi === 2 ? matRopeDark : matRope);
    animGroup.add(fMesh);
    fGeo.dispose();
  }

  // 3. Upper tucked rope end for top-down & back-3/4 visual richness
  const topA = -2.15;
  const topY = L.stackTopY - L.rRope * 0.55;
  const topTailPts = [
    [Math.cos(topA) * L.rOuter * 0.95, topY - 0.008 * S, Math.sin(topA) * L.rOuter * 0.95],
    [Math.cos(topA + 0.35) * ((L.rOuter + L.rInner) * 0.52), topY + L.rRope * 0.88, Math.sin(topA + 0.35) * ((L.rOuter + L.rInner) * 0.52)],
    [Math.cos(topA + 0.78) * (L.rInner * 0.92), topY + L.rRope * 0.42, Math.sin(topA + 0.78) * (L.rInner * 0.92)],
    [Math.cos(topA + 1.15) * (L.rInner * 0.85), topY - L.rRope * 0.25, Math.sin(topA + 1.15) * (L.rInner * 0.85)]
  ];
  const topTailGeo = makeTaperedTube(topTailPts, [L.rRope * 0.90, L.rRope * 0.88, L.rRope * 0.84, L.rRope * 0.78], lodSeg(16, 10), segInnerR, {
    profile: 'round',
    capEnds: true
  });
  const topTailMesh = markNamedPart(makeMesh('rope_tail_top_tuck', topTailGeo, matRope));
  animGroup.add(topTailMesh);
  topTailGeo.dispose();

  const topWhip = makeMesh('rope_whip_collar_top', whipGeo, matWhip);
  topWhip.position.set(topTailPts[2][0], topTailPts[2][1], topTailPts[2][2]);
  topWhip.rotation.set(0.55, topA + 0.85, 0.35);
  animGroup.add(topWhip);
  whipGeo.dispose();

  // 4. Three radial leather cinch straps + chunky brass buckles + rivets
  const strapAngles = [Math.PI * 0.34, Math.PI * 1.02, Math.PI * 1.68];
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapW * 1.24, 0.056 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const bucklePinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);

  const strapInnerR = Math.max(0.028 * S, L.rInner - L.rRope * 0.98);
  const strapOuterR = L.rOuter + L.rRope * 1.02;
  const strapBotY = Math.max(0.006 * S, L.strapThick * 0.55);
  const strapTopY = L.stackTopY + L.strapThick * 0.45;
  const strapMidY = (strapBotY + strapTopY) * 0.52;

  for (const [si, ang] of strapAngles.entries()) {
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const strapPts = [
      [ca * strapOuterR, strapBotY + 0.018 * S, sa * strapOuterR],
      [ca * (strapOuterR + 0.004 * S), strapMidY, sa * (strapOuterR + 0.004 * S)],
      [ca * strapOuterR, strapTopY - 0.012 * S, sa * strapOuterR],
      [ca * ((strapOuterR + strapInnerR) * 0.5), strapTopY + 0.004 * S, sa * ((strapOuterR + strapInnerR) * 0.5)],
      [ca * strapInnerR, strapTopY - 0.012 * S, sa * strapInnerR],
      [ca * (strapInnerR - 0.003 * S), strapMidY, sa * (strapInnerR - 0.003 * S)],
      [ca * strapInnerR, strapBotY + 0.018 * S, sa * strapInnerR],
      [ca * ((strapOuterR + strapInnerR) * 0.5), strapBotY, sa * ((strapOuterR + strapInnerR) * 0.5)]
    ];
    const strapGeo = makeTaperedTube(strapPts, L.strapW * 0.5, lodSeg(24, 14), 8, {
      closed: true,
      profile: 'strap',
      aspect: 0.28,
      normalHint: [-sa, 0, ca]
    });
    const strapMesh = markNamedPart(makeMesh(`leather_cinch_strap_${si + 1}`, strapGeo, matLeather));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckleYaw = Math.atan2(ca, sa);
    const buckle = makeMesh(`strap_brass_buckle_${si + 1}`, buckleGeo, matBrass);
    buckle.position.set(ca * (strapOuterR + 0.008 * S), strapMidY, sa * (strapOuterR + 0.008 * S));
    buckle.rotation.set(0, buckleYaw, 0);
    animGroup.add(buckle);

    const pin = makeMesh(`strap_buckle_pin_${si + 1}`, bucklePinGeo, matIron);
    pin.position.set(ca * (strapOuterR + 0.016 * S), strapMidY, sa * (strapOuterR + 0.016 * S));
    pin.rotation.set(0, buckleYaw, 0);
    animGroup.add(pin);

    const rivet = makeMesh(`strap_brass_rivet_${si + 1}`, rivetGeo, matBrass);
    rivet.position.set(ca * (strapOuterR + 0.008 * S), strapTopY - 0.036 * S, sa * (strapOuterR + 0.008 * S));
    animGroup.add(rivet);
  }
  buckleGeo.dispose();
  bucklePinGeo.dispose();
  rivetGeo.dispose();

  // 5. Front wooden spec tag + split ring + 256x128 Canvas Decal + localized Night Glow Trail Marker Bead
  const frontAng = strapAngles[0];
  const fCos = Math.cos(frontAng);
  const fSin = Math.sin(frontAng);
  const frontYaw = Math.atan2(fCos, fSin);
  const ringAnchorX = fCos * (strapOuterR + 0.014 * S);
  const ringAnchorY = strapTopY - 0.052 * S;
  const ringAnchorZ = fSin * (strapOuterR + 0.014 * S);

  const tagRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0042 * S, 8, 14);
  const tagRing = makeMesh('tag_split_ring', tagRingGeo, matBrass);
  tagRing.position.set(ringAnchorX, ringAnchorY, ringAnchorZ);
  tagRing.rotation.set(0, frontYaw + Math.PI * 0.5, 0);
  animGroup.add(tagRing);
  tagRingGeo.dispose();

  const tagW = 0.092 * S;
  const tagH = 0.056 * S;
  const tagD = 0.014 * S;
  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, tagD, 0.005 * S, 1, 2.6));
  const tagMesh = markNamedPart(makeMesh('rope_spec_tag', tagGeo, matWood));
  const tagPosX = ringAnchorX + fCos * (0.014 * S) - fSin * (0.054 * S);
  const tagPosY = Math.max(tagH * 0.55, ringAnchorY - 0.044 * S);
  const tagPosZ = ringAnchorZ + fSin * (0.014 * S) + fCos * (0.054 * S);
  tagMesh.position.set(tagPosX, tagPosY, tagPosZ);
  tagMesh.rotation.set(-0.18, frontYaw - 0.22, 0.08);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const tagBridge = makeStrutBetween(
    'tag_ring_lanyard',
    [ringAnchorX, ringAnchorY, ringAnchorZ],
    [tagPosX, tagPosY + tagH * 0.36, tagPosZ],
    0.0038 * S,
    matWhip,
    { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
  );
  markNamedPart(tagBridge);

  const matTagDecal = makeCanvasDecal('mat_rope_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B321C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEMP 18MM', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#E6B85C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('30M · GRADE A', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.56, metalness: 0.08 });
  mountSurfaceDecal('rope_spec_tag_label', tagMesh, matTagDecal, [tagW * 0.86, tagH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // Localized trail-marker glow bead (<= 10% emissive accent) on the front split ring
  const beadX = ringAnchorX + fCos * (0.018 * S) + fSin * (0.022 * S);
  const beadY = Math.max(0.026 * S, ringAnchorY - 0.026 * S);
  const beadZ = ringAnchorZ + fSin * (0.018 * S) - fCos * (0.022 * S);
  const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const beadMesh = markNamedPart(makeMesh('trail_marker_glow_bead', beadGeo, matMarkerGlow, false));
  beadMesh.position.set(beadX, beadY, beadZ);
  beadMesh.rotation.set(0.35, frontYaw, 0.25);
  animGroup.add(beadMesh);
  beadGeo.dispose();

  const beadBezelGeo = new THREE.TorusGeometry(0.0165 * S, 0.0038 * S, 6, 12);
  const beadBezel = makeMesh('trail_marker_bezel', beadBezelGeo, matBrass);
  beadBezel.position.set(beadX, beadY, beadZ);
  beadBezel.rotation.set(0.35, frontYaw, 0.25);
  animGroup.add(beadBezel);
  beadBezelGeo.dispose();

  makeStrutBetween(
    'trail_marker_cord',
    [ringAnchorX, ringAnchorY, ringAnchorZ],
    [beadX, beadY + 0.012 * S, beadZ],
    0.0032 * S,
    matWhip,
    { embed: 0.005 * S, radialSeg: 6, parent: animGroup }
  );

  // 6. Optional hardwood center belay stake + forged brass carabiner
  let hookSocketPos = [ringAnchorX + fCos * 0.028 * S, ringAnchorY, ringAnchorZ + fSin * 0.028 * S];

  if (hasCarabinerAndStake) {
    const stakePts = [
      [0, 0],
      [L.rStake * 0.62, 0],
      [L.rStake * 0.88, 0.032 * S],
      [L.rStake * 0.92, L.stakeH - 0.075 * S],
      [L.rStake * 1.18, L.stakeH - 0.048 * S],
      [L.rStake * 1.16, L.stakeH - 0.018 * S],
      [L.rStake * 0.78, L.stakeH],
      [0, L.stakeH]
    ];
    const stakeGeo = makeLatheProfile(stakePts, lodSeg(16, 10));
    const stakeMesh = markNamedPart(makeMesh('belay_wood_stake', stakeGeo, matWood));
    stakeMesh.position.set(-0.012 * S, 0, -0.010 * S);
    animGroup.add(stakeMesh);
    stakeGeo.dispose();

    const ferrulePts = [
      [0, 0],
      [L.rStake * 1.02, 0],
      [L.rStake * 1.08, 0.014 * S],
      [L.rStake * 1.08, 0.036 * S],
      [L.rStake * 1.02, 0.046 * S],
      [0, 0.046 * S]
    ];
    const ferruleGeo = makeLatheProfile(ferrulePts, lodSeg(14, 8));
    const ferruleMesh = makeMesh('belay_stake_ferrule', ferruleGeo, matBrass);
    ferruleMesh.position.set(-0.012 * S, L.stakeH - 0.088 * S, -0.010 * S);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const crossPinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rStake * 3.1, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.4));
    const crossPin = makeMesh('belay_stake_crosspin', crossPinGeo, matIron);
    crossPin.position.set(-0.012 * S, L.stakeH - 0.036 * S, -0.010 * S);
    crossPin.rotation.set(0, 0.45, 0);
    animGroup.add(crossPin);
    crossPinGeo.dispose();

    // Forged brass D-carabiner clipped onto the front leather strap
    const caraAng = strapAngles[0] + 0.04;
    const cCos = Math.cos(caraAng);
    const cSin = Math.sin(caraAng);
    const cRightX = -cSin;
    const cRightZ = cCos;
    const caraBaseX = cCos * (strapOuterR + 0.016 * S);
    const caraBaseY = strapMidY + 0.022 * S;
    const caraBaseZ = cSin * (strapOuterR + 0.016 * S);

    const caraPts = [
      [caraBaseX + cRightX * 0.018 * S, caraBaseY + 0.048 * S, caraBaseZ + cRightZ * 0.018 * S],
      [caraBaseX + cCos * 0.020 * S - cRightX * 0.028 * S, caraBaseY + 0.034 * S, caraBaseZ + cSin * 0.020 * S - cRightZ * 0.028 * S],
      [caraBaseX + cCos * 0.032 * S - cRightX * 0.032 * S, caraBaseY - 0.018 * S, caraBaseZ + cSin * 0.032 * S - cRightZ * 0.032 * S],
      [caraBaseX + cCos * 0.026 * S + cRightX * 0.006 * S, caraBaseY - 0.056 * S, caraBaseZ + cSin * 0.026 * S + cRightZ * 0.006 * S],
      [caraBaseX + cCos * 0.014 * S + cRightX * 0.026 * S, caraBaseY - 0.036 * S, caraBaseZ + cSin * 0.014 * S + cRightZ * 0.026 * S]
    ];
    const caraGeo = makeTaperedTube(caraPts, 0.0085 * S, lodSeg(18, 10), 8, {
      profile: 'd_trim',
      capEnds: true
    });
    const caraMesh = markNamedPart(makeMesh('brass_carabiner_frame', caraGeo, matBrass));
    animGroup.add(caraMesh);
    caraGeo.dispose();

    const gateA = caraPts[0];
    const gateB = caraPts[4];
    const gateMesh = makeStrutBetween('brass_carabiner_gate', gateA, gateB, 0.0065 * S, matIron, {
      embed: 0.008 * S,
      radialSeg: 8,
      parent: animGroup
    });
    markNamedPart(gateMesh);

    const sleeveGeo = makeLatheProfile([
      [0, -0.016 * S],
      [0.0105 * S, -0.016 * S],
      [0.0115 * S, 0],
      [0.0105 * S, 0.016 * S],
      [0, 0.016 * S]
    ], 10);
    const sleeveMesh = makeMesh('brass_carabiner_sleeve', sleeveGeo, matIron);
    sleeveMesh.position.set(
      (gateA[0] + gateB[0]) * 0.5,
      (gateA[1] + gateB[1]) * 0.5,
      (gateA[2] + gateB[2]) * 0.5
    );
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    hookSocketPos = [
      caraBaseX + cCos * 0.030 * S,
      caraBaseY - 0.056 * S,
      caraBaseZ + cSin * 0.030 * S
    ];
  }

  addSocket('top_stack', animGroup, [0, hasCarabinerAndStake ? L.stakeH : L.stackTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('hook_slot', animGroup, hookSocketPos, [0, frontYaw, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_hemp_rope_coil',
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