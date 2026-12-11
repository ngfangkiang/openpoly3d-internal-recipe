// Asset: harbor_lifebuoy | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Maritime rescue lifebuoy with SOLAS reflective bands, scalloped hemp grab-lines,
// optional harbor timber stand with rear throw-rope cleat, and MOB strobe beacon.

export const meta = {
  id: 'harbor_lifebuoy',
  name: 'Harbor Rescue Lifebuoy',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rescue_marker', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['harbor', 'dock', 'maritime', 'lifebuoy', 'rescue', 'fishing', 'coastal', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of harbor post or ring crown for mounting lanterns or gulls',
    wall_mount: 'Rear anchor face (-Z) for attaching to dock pilings or ship railings',
    slot_1: 'Center aperture of the lifebuoy ring for hanging rescue kits or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coastguard_orange',
      options: ['coastguard_orange', 'classic_crimson', 'marina_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ringDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.62,
      max: 0.92,
      step: 0.02
    },
    hasHarborStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRescueBeacon: {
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
      label: 'Coastguard Harbor Stand',
      values: {
        colorway: 'coastguard_orange',
        accentColor: '',
        ringDiameter: 0.76,
        hasHarborStand: true,
        hasRescueBeacon: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Deck Lifering',
      values: {
        colorway: 'classic_crimson',
        accentColor: '',
        ringDiameter: 0.62,
        hasHarborStand: false,
        hasRescueBeacon: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Pier Rescue Station',
      values: {
        colorway: 'coastguard_orange',
        accentColor: '#FF9E2C',
        ringDiameter: 0.92,
        hasHarborStand: true,
        hasRescueBeacon: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Harbor MOB Beacon',
      values: {
        colorway: 'marina_navy',
        accentColor: '#00E5FF',
        ringDiameter: 0.78,
        hasHarborStand: true,
        hasRescueBeacon: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Standalone Chock + Strobe',
      values: {
        colorway: 'classic_crimson',
        accentColor: '#FF9E2C',
        ringDiameter: 0.84,
        hasHarborStand: false,
        hasRescueBeacon: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_dock_bollard',
    'cozy_fishing_tackle_box',
    'brass_harbor_lantern',
    'coiled_mooring_rope'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coastguard_orange', 'classic_crimson', 'marina_navy'], 'coastguard_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ringDiameter = clamp(options.ringDiameter, 0.62, 0.92, 0.76);
  const hasHarborStand = options.hasHarborStand !== undefined ? Boolean(options.hasHarborStand) : true;
  const hasRescueBeacon = options.hasRescueBeacon !== undefined ? Boolean(options.hasRescueBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ringDiameter, hasHarborStand, hasRescueBeacon, nightMode, scale: scaleVal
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
    coastguard_orange: {
      buoy: '#E85328',
      stripe: '#F7F5EE',
      rope: '#D9C298',
      wood: '#9A6B40',
      woodDark: '#5E3E24',
      brass: '#D4A24C',
      iron: '#3A414A',
      beaconBody: '#F2A922',
      beaconGlow: '#FF9E2C'
    },
    classic_crimson: {
      buoy: '#C93542',
      stripe: '#FFF6E5',
      rope: '#D4BC91',
      wood: '#8F6038',
      woodDark: '#56371F',
      brass: '#D8A852',
      iron: '#373E47',
      beaconBody: '#E04B3E',
      beaconGlow: '#FF6B4A'
    },
    marina_navy: {
      buoy: '#265394',
      stripe: '#EEF5FB',
      rope: '#DDD0B5',
      wood: '#886242',
      woodDark: '#4D3828',
      brass: '#CFA254',
      iron: '#323A45',
      beaconBody: '#2D88C8',
      beaconGlow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.coastguard_orange;
  const glowHex = resolveHex(accentColor, pal.beaconGlow);

  const S = scaleVal;
  const ringOuterD = ringDiameter * S;
  const rTube = ringOuterD * 0.118;
  const rRing = ringOuterD * 0.5 - rTube;
  const tubeAspectZ = 0.80;
  const ringHalfZ = rTube * tubeAspectZ;

  const plinthBaseW = 0.44 * S;
  const plinthBaseD = 0.36 * S;
  const plinthBaseH = 0.056 * S;
  const plinthCapH = 0.032 * S;
  const plinthTopY = plinthBaseH + plinthCapH;

  const postW = 0.135 * S;
  const postD = 0.125 * S;
  const postZ = -0.065 * S;
  const postFrontZ = postZ + postD * 0.5;
  const postBackZ = postZ - postD * 0.5;
  const postH = ringOuterD + 0.38 * S;
  const postTopY = plinthTopY - 0.015 * S + postH;

  const chockW = ringOuterD * 0.64;
  const chockD = ringHalfZ * 2.85;
  const chockBaseH = 0.064 * S;

  const ringZ = hasHarborStand ? (postFrontZ + ringHalfZ + 0.026 * S) : 0;
  const ringCenterY = hasHarborStand
    ? (plinthTopY + ringOuterD * 0.5 + 0.13 * S)
    : (chockBaseH * 0.68 + ringOuterD * 0.5);

  const plaqueY = ringCenterY + ringOuterD * 0.5 + 0.088 * S;
  const plaqueW = Math.max(0.28 * S, postW * 2.15);
  const plaqueH = 0.105 * S;
  const plaqueD = 0.026 * S;

  const rRope = 0.0135 * S;
  const rBeacon = 0.034 * S;
  const beaconH = 0.125 * S;

  const L = strictLayout({
    S, ringOuterD, rTube, rRing, tubeAspectZ, ringHalfZ,
    plinthBaseW, plinthBaseD, plinthBaseH, plinthCapH, plinthTopY,
    postW, postD, postZ, postFrontZ, postBackZ, postH, postTopY,
    chockW, chockD, chockBaseH, ringZ, ringCenterY,
    plaqueY, plaqueW, plaqueH, plaqueD, rRope, rBeacon, beaconH
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matBuoy = makeMat('mat_buoy_body', 'primary_surface', {
    color: pal.buoy,
    roughness: 0.42,
    metalness: 0.04,
    surfaceFinish: 'satin',
    weathering: 'subtle'
  });
  const matStripe = makeMat('mat_buoy_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.34,
    metalness: 0.08,
    emissive: '#E8F6FF',
    emissiveIntensity: nightMode ? 0.28 : 0.02,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.02,
    nightEmissive: '#E8F6FF',
    nightEmissiveIntensity: 0.28
  });
  const matRope = makeMat('mat_rope_hemp', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.86,
    metalness: 0.01,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matWood = makeMat('mat_harbor_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_harbor_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_iron_dark', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matBeaconBody = makeMat('mat_beacon_body', 'secondary_trim', {
    color: pal.beaconBody,
    roughness: 0.38,
    metalness: 0.06
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coastguard_orange;
    const gHex = rHex(applied.accentColor, p.beaconGlow);
    if (matByName.mat_buoy_body) matByName.mat_buoy_body.color.set(p.buoy);
    if (matByName.mat_buoy_stripe) {
      matByName.mat_buoy_stripe.color.set(p.stripe);
      setDayEmissive(matByName.mat_buoy_stripe, '#FFFFFF', 0.02);
      setNightEmissive(matByName.mat_buoy_stripe, '#E8F6FF', 0.28);
    }
    if (matByName.mat_rope_hemp) matByName.mat_rope_hemp.color.set(p.rope);
    if (matByName.mat_harbor_wood) matByName.mat_harbor_wood.color.set(p.wood);
    if (matByName.mat_harbor_wood_dark) matByName.mat_harbor_wood_dark.color.set(p.woodDark);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_iron_dark) matByName.mat_iron_dark.color.set(p.iron);
    if (matByName.mat_beacon_body) matByName.mat_beacon_body.color.set(p.beaconBody);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, gHex, 1.55);
    }
  });

  // 1. Primary Lifebuoy Sculpted Ring
  const ringPts = [];
  const ringSamples = 24;
  for (let i = 0; i < ringSamples; i++) {
    const a = (i / ringSamples) * Math.PI * 2;
    ringPts.push([
      Math.cos(a) * L.rRing,
      L.ringCenterY + Math.sin(a) * L.rRing,
      L.ringZ
    ]);
  }
  const buoyGeo = makeTaperedTube(ringPts, L.rTube, {
    closed: true,
    tubularSeg: lodSeg(36, 20),
    radialSeg: lodSeg(16, 10),
    profile: 'round',
    aspect: L.tubeAspectZ,
    normalHint: [0, 0, 1]
  });
  const buoyMesh = markNamedPart(makeMesh('buoy_ring_body', buoyGeo, matBuoy));
  animGroup.add(buoyMesh);
  buoyGeo.dispose();

  // 2. Four SOLAS Reflective Collar Bands (45, 135, 225, 315 deg)
  const rBand = L.rTube + 0.0085 * S;
  const bandHalfArc = 0.19;
  for (const [bIdx, deg] of [45, 135, 225, 315].entries()) {
    const centerRad = (deg * Math.PI) / 180;
    const bandPts = [];
    for (let j = 0; j <= 6; j++) {
      const a = centerRad - bandHalfArc + (j / 6) * (bandHalfArc * 2);
      bandPts.push([
        Math.cos(a) * L.rRing,
        L.ringCenterY + Math.sin(a) * L.rRing,
        L.ringZ
      ]);
    }
    const bandGeo = makeTaperedTube(bandPts, rBand, {
      closed: false,
      capEnds: true,
      tubularSeg: lodSeg(10, 6),
      radialSeg: lodSeg(14, 10),
      profile: 'round',
      aspect: L.tubeAspectZ + 0.02,
      normalHint: [0, 0, 1]
    });
    const bandMesh = makeMesh(`buoy_band_${bIdx + 1}`, bandGeo, matStripe);
    animGroup.add(bandMesh);
    bandGeo.dispose();
  }

  // 3. Four Cardinal Rope-Keeper Straps, Brass Eyelets & Rivets (0, 90, 180, 270 deg)
  const keeperGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.056 * S, 0.042 * S, L.ringHalfZ * 2.16, 0.010 * S, 1, 2.8)
  );
  const eyeletGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 6, 10);
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 6, 5);
  const keeperAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];

  for (const [kIdx, a] of keeperAngles.entries()) {
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const rOuter = L.rRing + L.rTube * 0.84;

    const keeper = makeMesh(`buoy_keeper_${kIdx + 1}`, keeperGeo, matWoodDark);
    keeper.position.set(ca * rOuter, L.ringCenterY + sa * rOuter, L.ringZ);
    keeper.rotation.z = a - Math.PI * 0.5;
    animGroup.add(keeper);

    const eyelet = makeMesh(`buoy_eyelet_${kIdx + 1}`, eyeletGeo, matBrass);
    eyelet.position.set(
      ca * (L.rRing + L.rTube + 0.014 * S),
      L.ringCenterY + sa * (L.rRing + L.rTube + 0.014 * S),
      L.ringZ
    );
    eyelet.rotation.y = Math.PI * 0.5;
    eyelet.rotation.x = a;
    animGroup.add(eyelet);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`buoy_keeper_rivet_${kIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(
        ca * (L.rRing + L.rTube * 0.82),
        L.ringCenterY + sa * (L.rRing + L.rTube * 0.82),
        L.ringZ + sz * (L.ringHalfZ * 1.07)
      );
      animGroup.add(rv);
    }
  }
  keeperGeo.dispose();
  eyeletGeo.dispose();
  rivetGeo.dispose();

  // 4. Four Scalloped Braided Grab-Line Rope Festoons
  const rAnchor = L.rRing + L.rTube + 0.006 * S;
  const ropeSagOut = 0.058 * S;
  for (let q = 0; q < 4; q++) {
    const a0 = keeperAngles[q];
    const a1 = a0 + Math.PI * 0.5;
    const ropePts = [];
    const steps = 8;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const a = a0 + (a1 - a0) * t;
      const arch = Math.sin(t * Math.PI);
      const rCur = rAnchor + arch * ropeSagOut;
      const zSway = Math.sin(t * Math.PI) * 0.012 * S * (q % 2 === 0 ? 1 : -1);
      ropePts.push([
        Math.cos(a) * rCur,
        L.ringCenterY + Math.sin(a) * rCur,
        L.ringZ + zSway
      ]);
    }
    const ropeGeo = makeTaperedTube(ropePts, L.rRope, {
      closed: false,
      capEnds: true,
      tubularSeg: lodSeg(14, 8),
      radialSeg: lodSeg(8, 6),
      profile: 'round'
    });
    const ropeMesh = makeMesh(`buoy_rope_loop_${q + 1}`, ropeGeo, matRope);
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }

  // 5. Harbor Timber Stand OR Standalone Deck Chock Cradle
  if (hasHarborStand) {
    const plinthBaseGeo = makeRoundedBox(L.plinthBaseW, L.plinthBaseH, L.plinthBaseD, 0.014 * S, 2, smoothVal);
    const plinthBase = markNamedPart(makeMesh('stand_plinth_base', plinthBaseGeo, matWoodDark));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, L.postZ);
    animGroup.add(plinthBase);
    plinthBaseGeo.dispose();

    const plinthCapGeo = makeRoundedBox(
      L.plinthBaseW - 0.048 * S, L.plinthCapH, L.plinthBaseD - 0.048 * S,
      0.010 * S, 2, smoothVal
    );
    const plinthCap = makeMesh('stand_plinth_cap', plinthCapGeo, matWood);
    plinthCap.position.set(0, L.plinthBaseH + L.plinthCapH * 0.5, L.postZ);
    animGroup.add(plinthCap);
    plinthCapGeo.dispose();

    const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.016 * S, 2, smoothVal, 0.94);
    const postMesh = markNamedPart(makeMesh('stand_post', postGeo, matWood));
    postMesh.position.set(0, L.plinthTopY - 0.015 * S + L.postH * 0.5, L.postZ);
    animGroup.add(postMesh);
    postGeo.dispose();

    const capProfile = [
      [0, 0],
      [L.postW * 0.68, 0],
      [L.postW * 0.68, 0.022 * S],
      [L.postW * 0.52, 0.056 * S],
      [L.postW * 0.24, 0.082 * S],
      [0, 0.095 * S]
    ];
    const postCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(capProfile, 4));
    const postCap = markNamedPart(makeMesh('stand_post_cap', postCapGeo, matBrass));
    postCap.position.set(0, L.postTopY - 0.012 * S, L.postZ);
    postCap.rotation.y = Math.PI * 0.25;
    animGroup.add(postCap);
    postCapGeo.dispose();

    // Four forged iron base anchor brackets + bolts
    const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.092 * S, 0.022 * S, 0.005 * S, 1, 3.0));
    const boltGeo = new THREE.SphereGeometry(0.0085 * S, 6, 5);
    for (const [bIdx, bx, bz, ry] of [
      [1, 0, L.postD * 0.5 + 0.004 * S, 0],
      [2, 0, -L.postD * 0.5 - 0.004 * S, Math.PI],
      [3, L.postW * 0.5 + 0.004 * S, 0, Math.PI * 0.5],
      [4, -L.postW * 0.5 - 0.004 * S, 0, -Math.PI * 0.5]
    ]) {
      const brk = makeMesh(`stand_base_bracket_${bIdx}`, brkGeo, matIron);
      brk.position.set(bx, L.plinthTopY + 0.036 * S, L.postZ + bz);
      brk.rotation.y = ry;
      animGroup.add(brk);

      const blt = makeMesh(`stand_base_bolt_${bIdx}`, boltGeo, matBrass);
      blt.position.set(bx * 1.18, L.plinthTopY + 0.058 * S, L.postZ + bz * 1.18);
      animGroup.add(blt);
    }
    brkGeo.dispose();
    boltGeo.dispose();

    // Forged Brass Upper J-Hook (physically cradles top inner rim of lifebuoy)
    const hookTopY = L.ringCenterY + L.rRing - L.rTube * 0.68;
    const jHookPts = [
      [0, hookTopY + 0.025 * S, L.postFrontZ - 0.032 * S],
      [0, hookTopY + 0.012 * S, L.postFrontZ + 0.014 * S],
      [0, hookTopY - 0.018 * S, L.ringZ],
      [0, hookTopY - 0.010 * S, L.ringZ + L.ringHalfZ + 0.026 * S],
      [0, hookTopY + 0.042 * S, L.ringZ + L.ringHalfZ + 0.034 * S]
    ];
    const jHookGeo = bakeConvexEdgeHighlight(makeTaperedTube(jHookPts, 0.014 * S, {
      closed: false, capEnds: true, tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(8, 6)
    }));
    const jHookMesh = markNamedPart(makeMesh('stand_hook_top', jHookGeo, matBrass));
    animGroup.add(jHookMesh);
    jHookGeo.dispose();

    // Lower Standoff Rest Peg (supports lower inner rim cleanly)
    const hookBotY = L.ringCenterY - L.rRing + L.rTube * 0.62;
    const botRestPts = [
      [0, hookBotY, L.postFrontZ - 0.028 * S],
      [0, hookBotY, L.ringZ - L.ringHalfZ * 0.35],
      [0, hookBotY - 0.018 * S, L.ringZ + L.ringHalfZ * 0.45]
    ];
    const botRestGeo = bakeConvexEdgeHighlight(makeTaperedTube(botRestPts, 0.012 * S, {
      closed: false, capEnds: true, tubularSeg: 8, radialSeg: 8
    }));
    const botRestMesh = makeMesh('stand_hook_bottom', botRestGeo, matBrass);
    animGroup.add(botRestMesh);
    botRestGeo.dispose();

    // Front Safety Sign Plaque + Crisp 512x256 Decal
    const plaqueGeo = makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.008 * S, 1, 2.8);
    const plaqueMesh = markNamedPart(makeMesh('stand_sign_plaque', plaqueGeo, matWoodDark));
    plaqueMesh.position.set(0, L.plaqueY, L.postFrontZ + L.plaqueD * 0.36);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_rescue_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F3E6';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93542';
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#C93542';
      ctx2d.font = 'bold 58px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('LIFE RING', w * 0.5, h * 0.38, w - 72);
      ctx2d.fillStyle = '#243447';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('EMERGENCY RESCUE', w * 0.5, h * 0.72, w - 72);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.04, transparent: false });
    mountSurfaceDecal('stand_sign_decal', plaqueMesh, matSignDecal, [L.plaqueW * 0.88, L.plaqueH * 0.80], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Rear Back-3/4 Polish: Marine Horn Cleat + Coiled Throw-Line Rope
    const cleatY = L.ringCenterY - 0.04 * S;
    const cleatNeckGeo = makeRoundedBox(0.036 * S, 0.034 * S, 0.046 * S, 0.006 * S, 1, 3.0);
    const cleatNeck = makeMesh('stand_rear_cleat_neck', cleatNeckGeo, matIron);
    cleatNeck.position.set(0, cleatY, L.postBackZ - 0.014 * S);
    animGroup.add(cleatNeck);
    cleatNeckGeo.dispose();

    const cleatHornPts = [
      [-0.088 * S, cleatY + 0.010 * S, L.postBackZ - 0.038 * S],
      [-0.032 * S, cleatY, L.postBackZ - 0.032 * S],
      [0.032 * S, cleatY, L.postBackZ - 0.032 * S],
      [0.088 * S, cleatY + 0.010 * S, L.postBackZ - 0.038 * S]
    ];
    const cleatHornGeo = bakeConvexEdgeHighlight(makeTaperedTube(cleatHornPts, [0.008 * S, 0.014 * S, 0.014 * S, 0.008 * S], {
      closed: false, capEnds: true, tubularSeg: 10, radialSeg: 8
    }));
    const cleatHorn = markNamedPart(makeMesh('stand_rear_cleat', cleatHornGeo, matIron));
    animGroup.add(cleatHorn);
    cleatHornGeo.dispose();

    for (let c = 0; c < 3; c++) {
      const coilPts = [];
      const coilZ = L.postBackZ - (0.042 + c * 0.018) * S;
      const coilRx = (0.068 + c * 0.006) * S;
      const coilRy = (0.145 + c * 0.008) * S;
      const coilCy = cleatY - coilRy + 0.012 * S;
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        coilPts.push([Math.cos(a) * coilRx, coilCy + Math.sin(a) * coilRy, coilZ]);
      }
      const coilGeo = makeTaperedTube(coilPts, 0.010 * S, {
        closed: true, tubularSeg: 18, radialSeg: 6
      });
      const coilMesh = makeMesh(`stand_throw_coil_${c + 1}`, coilGeo, matRope);
      animGroup.add(coilMesh);
      coilGeo.dispose();
    }
  } else {
    // Standalone Heavy Deck Chock Cradle (Zero-Floating Ground Contact)
    const chockBaseGeo = makeRoundedBox(L.chockW, L.chockBaseH, L.chockD, 0.014 * S, 2, smoothVal);
    const chockBase = markNamedPart(makeMesh('deck_chock_base', chockBaseGeo, matWoodDark));
    chockBase.position.set(0, L.chockBaseH * 0.5, 0);
    animGroup.add(chockBase);
    chockBaseGeo.dispose();

    const cheekPts = [
      [-0.062 * S, 0],
      [0.062 * S, 0],
      [0.046 * S, 0.082 * S],
      [-0.022 * S, 0.095 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(
      makeBeveledExtrude(cheekPts, L.chockD * 0.84, 0.009 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 })
    );
    const ringSideGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 10);
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`deck_chock_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood);
      cheek.position.set(sx * (L.chockW * 0.34), L.chockBaseH - 0.010 * S, 0);
      if (sx < 0) cheek.rotation.y = Math.PI;
      animGroup.add(cheek);

      const sRing = makeMesh(`deck_chock_ring_${sx > 0 ? 'l' : 'r'}`, ringSideGeo, matBrass);
      sRing.position.set(sx * (L.chockW * 0.5 + 0.008 * S), L.chockBaseH * 0.52, 0);
      sRing.rotation.y = Math.PI * 0.5;
      animGroup.add(sRing);
    }
    cheekGeo.dispose();
    ringSideGeo.dispose();

    // Front Circular Maritime Medallion on Deck Chock
    const badgeGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.026 * S, 0.009 * S], [0.021 * S, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const badgeMesh = makeMesh('deck_chock_badge', badgeGeo, matBrass);
    badgeMesh.rotation.x = Math.PI * 0.5;
    badgeMesh.position.set(0, L.chockBaseH * 0.52, L.chockD * 0.5 - 0.003 * S);
    animGroup.add(badgeMesh);
    badgeGeo.dispose();

    const matBadgeDecal = makeCanvasDecal('mat_chock_badge_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#243447';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SOS', w * 0.5, h * 0.52, w * 0.65);
    }, { size: 128, clipCircle: true, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('deck_chock_badge_decal', chockBase, matBadgeDecal, [0.044 * S, 0.044 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0135 * S,
      parent: animGroup
    });
  }

  // 6. Optional MOB Strobe Beacon & Brass Rescue Whistle (Hero Asymmetry + Night Glow)
  if (hasRescueBeacon) {
    const beaconX = -(L.rRing + L.rTube + 0.062 * S);
    const beaconY = L.ringCenterY - 0.14 * S;

    const lanyardPts = [
      [-(L.rRing + L.rTube + 0.006 * S), L.ringCenterY, L.ringZ],
      [beaconX + 0.012 * S, L.ringCenterY - 0.055 * S, L.ringZ + 0.008 * S],
      [beaconX, beaconY + L.beaconH * 0.52, L.ringZ]
    ];
    const lanyardGeo = makeTaperedTube(lanyardPts, 0.007 * S, {
      closed: false, capEnds: true, tubularSeg: 10, radialSeg: 6
    });
    const lanyardMesh = makeMesh('beacon_lanyard', lanyardGeo, matRope);
    animGroup.add(lanyardMesh);
    lanyardGeo.dispose();

    const beaconProfile = [
      [0, -L.beaconH * 0.5],
      [L.rBeacon * 0.84, -L.beaconH * 0.5],
      [L.rBeacon, -L.beaconH * 0.32],
      [L.rBeacon, L.beaconH * 0.12],
      [L.rBeacon * 1.08, L.beaconH * 0.18],
      [L.rBeacon * 0.88, L.beaconH * 0.24],
      [0, L.beaconH * 0.24]
    ];
    const beaconBodyGeo = makeLatheProfile(beaconProfile, lodSeg(14, 10));
    const beaconBody = markNamedPart(makeMesh('mob_beacon_body', beaconBodyGeo, matBeaconBody));
    beaconBody.position.set(beaconX, beaconY, L.ringZ);
    animGroup.add(beaconBody);
    beaconBodyGeo.dispose();

    const coreGeo = new THREE.SphereGeometry(L.rBeacon * 0.48, 10, 8);
    const beaconCore = markNamedPart(makeMesh('beacon_core', coreGeo, matBeaconCore, false));
    beaconCore.position.set(beaconX, beaconY + L.beaconH * 0.34, L.ringZ);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const domeProfile = [
      [0, 0],
      [L.rBeacon * 0.86, 0],
      [L.rBeacon * 0.86, L.beaconH * 0.18],
      [L.rBeacon * 0.62, L.beaconH * 0.34],
      [0, L.beaconH * 0.40]
    ];
    const domeGeo = makeLatheProfile(domeProfile, lodSeg(14, 10));
    const beaconDome = makeMesh('mob_beacon_dome', domeGeo, matBeaconGlass, false);
    beaconDome.position.set(beaconX, beaconY + L.beaconH * 0.20, L.ringZ);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    // Asymmetric Counter-Accent: Brass Rescue Whistle on Left (+X) Keeper
    const whistleX = L.rRing + L.rTube + 0.048 * S;
    const whistleY = L.ringCenterY - 0.11 * S;
    const wCordPts = [
      [L.rRing + L.rTube + 0.006 * S, L.ringCenterY, L.ringZ],
      [whistleX - 0.008 * S, L.ringCenterY - 0.05 * S, L.ringZ + 0.006 * S],
      [whistleX, whistleY + 0.026 * S, L.ringZ]
    ];
    const wCordGeo = makeTaperedTube(wCordPts, 0.0055 * S, {
      closed: false, capEnds: true, tubularSeg: 8, radialSeg: 6
    });
    const wCordMesh = makeMesh('whistle_lanyard', wCordGeo, matRope);
    animGroup.add(wCordMesh);
    wCordGeo.dispose();

    const whistleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.054 * S, 0.022 * S, 0.008 * S, 1, 2.6));
    const whistleMesh = markNamedPart(makeMesh('rescue_whistle', whistleGeo, matBrass));
    whistleMesh.position.set(whistleX, whistleY, L.ringZ);
    whistleMesh.rotation.z = -0.18;
    animGroup.add(whistleMesh);
    whistleGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  const topSocketY = hasHarborStand ? (L.postTopY + 0.085 * S) : (L.ringCenterY + L.ringOuterD * 0.5 + 0.01 * S);
  const topSocketZ = hasHarborStand ? L.postZ : L.ringZ;
  addSocket('top_stack', animGroup, [0, topSocketY, topSocketZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.ringCenterY, hasHarborStand ? L.postBackZ : -L.ringHalfZ], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.ringCenterY, L.ringZ], [0, 0, 0], {
    accepts: ['pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_harbor_lifebuoy',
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