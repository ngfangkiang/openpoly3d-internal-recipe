// Asset: brass_spittoon | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Style: vinyl_chibi

export const meta = {
  id: 'brass_spittoon',
  name: 'Brass Spittoon',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['saloon', 'spittoon', 'brass', 'tavern', 'prop', 'vintage', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside flared funnel throat for hidden keys, coins, or status VFX',
    top_stack: 'Top center of pedal lid or funnel rim for small prop stacking',
    slot_1: 'Front side rubber mat slot for dropped saloon tokens or cigar props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'saloon_polished_brass',
      options: ['saloon_polished_brass', 'tarnished_copper', 'gilded_hotel_royal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.58,
      step: 0.02
    },
    vesselHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.02
    },
    hasFloorMatAndPedalLid: {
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
      label: 'Saloon Polished Brass Spittoon',
      values: {
        colorway: 'saloon_polished_brass',
        accentColor: '',
        bellyWidth: 0.44,
        vesselHeight: 0.42,
        hasFloorMatAndPedalLid: true,
        openAmount: 0.35,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Tarnished Cuspidor',
      values: {
        colorway: 'tarnished_copper',
        accentColor: '',
        bellyWidth: 0.34,
        vesselHeight: 0.32,
        hasFloorMatAndPedalLid: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Hotel Pedal Cuspidor',
      values: {
        colorway: 'gilded_hotel_royal',
        accentColor: '',
        bellyWidth: 0.58,
        vesselHeight: 0.56,
        hasFloorMatAndPedalLid: true,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Haunted Tavern Glow Spittoon',
      values: {
        colorway: 'tarnished_copper',
        accentColor: '#00E5FF',
        bellyWidth: 0.48,
        vesselHeight: 0.44,
        hasFloorMatAndPedalLid: true,
        openAmount: 0.65,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Squat Saloon Cuspidor',
      values: {
        colorway: 'saloon_polished_brass',
        accentColor: '#FF9E2C',
        bellyWidth: 0.54,
        vesselHeight: 0.34,
        hasFloorMatAndPedalLid: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'saloon_swinging_doors',
    'vintage_whiskey_barrel',
    'brass_bar_foot_rail',
    'carved_mahogany_bar_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['saloon_polished_brass', 'tarnished_copper', 'gilded_hotel_royal'], 'saloon_polished_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellyWidth = clamp(options.bellyWidth, 0.34, 0.58, 0.44);
  const vesselHeight = clamp(options.vesselHeight, 0.32, 0.56, 0.42);
  const hasFloorMatAndPedalLid = options.hasFloorMatAndPedalLid !== undefined ? Boolean(options.hasFloorMatAndPedalLid) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    bellyWidth,
    vesselHeight,
    hasFloorMatAndPedalLid,
    openAmount,
    nightMode,
    scale: scaleVal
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
    saloon_polished_brass: {
      brass: '#D4A24C',
      trim: '#F2C15E',
      iron: '#3A414A',
      rubber: '#4A3423',
      wood: '#7A4B2A',
      cavity: '#1F1B18',
      gem: '#FF9E2C'
    },
    tarnished_copper: {
      brass: '#B86B43',
      trim: '#5E9A78',
      iron: '#2E353B',
      rubber: '#342B28',
      wood: '#5A3D28',
      cavity: '#18221F',
      gem: '#00E5FF'
    },
    gilded_hotel_royal: {
      brass: '#E5B44B',
      trim: '#FFF0B8',
      iron: '#45384D',
      rubber: '#6B2635',
      wood: '#8C4A27',
      cavity: '#231829',
      gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.saloon_polished_brass;
  const glowHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const matH = hasFloorMatAndPedalLid ? 0.018 * S : 0.0;
  const rMatOuter = (bellyWidth * 0.68 + 0.06) * S;
  const rBelly = bellyWidth * 0.5 * S;
  const rFoot = rBelly * 0.76;
  const rNeck = rBelly * 0.52;
  const rRim = rBelly * 0.88;
  const rThroat = rNeck * 0.64;
  const hTotal = vesselHeight * S;
  const yBase = matH;
  const yFootTop = yBase + hTotal * 0.14;
  const yBelly = yBase + hTotal * 0.44;
  const yNeck = yBase + hTotal * 0.72;
  const yRim = yBase + hTotal;
  const yCavityFloor = yBase + hTotal * 0.54;
  const lidHingeY = yRim + 0.008 * S;
  const lidHingeZ = -rRim * 0.78;
  const rLid = rRim * 0.82;
  const lidThick = 0.022 * S;
  const pedalPivotZ = rFoot + 0.028 * S;
  const pedalPivotY = yBase + 0.038 * S;

  const L = strictLayout({
    S,
    hasFloorMatAndPedalLid,
    matH,
    rMatOuter,
    rBelly,
    rFoot,
    rNeck,
    rRim,
    rThroat,
    hTotal,
    yBase,
    yFootTop,
    yBelly,
    yNeck,
    yRim,
    yCavityFloor,
    lidHingeY,
    lidHingeZ,
    rLid,
    lidThick,
    pedalPivotZ,
    pedalPivotY,
    smoothness: roleProfile.smoothness
  });

  const matBrass = makeMat('mat_spittoon_brass', 'primary_surface', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_spittoon_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_spittoon_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_spittoon_rubber', 'wood_natural', {
    color: pal.rubber,
    roughness: 0.82,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber'
  });
  const matWood = makeMat('mat_spittoon_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matCavity = makeMat('mat_spittoon_cavity', 'stone_mineral', {
    color: pal.cavity,
    roughness: 0.88,
    metalness: 0.04
  });
  const matGlow = makeMat('mat_spittoon_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.20,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.saloon_polished_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_spittoon_brass) matByName.mat_spittoon_brass.color.set(p.brass);
    if (matByName.mat_spittoon_trim) matByName.mat_spittoon_trim.color.set(p.trim);
    if (matByName.mat_spittoon_iron) matByName.mat_spittoon_iron.color.set(p.iron);
    if (matByName.mat_spittoon_rubber) matByName.mat_spittoon_rubber.color.set(p.rubber);
    if (matByName.mat_spittoon_wood) matByName.mat_spittoon_wood.color.set(p.wood);
    if (matByName.mat_spittoon_cavity) matByName.mat_spittoon_cavity.color.set(p.cavity);
    if (matByName.mat_spittoon_glow) {
      matByName.mat_spittoon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_spittoon_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_spittoon_glow, gHex, 1.35);
    }
  });

  // 1. Primary Vessel Body (Watertight Lathe with True Recessed Funnel Throat)
  const vesselProfile = [
    [0, L.yBase],
    [L.rFoot * 0.94, L.yBase],
    [L.rFoot, L.yBase + L.hTotal * 0.05],
    [L.rFoot * 0.88, L.yFootTop],
    [L.rBelly * 0.96, L.yBase + L.hTotal * 0.30],
    [L.rBelly, L.yBelly],
    [L.rBelly * 0.92, L.yBase + L.hTotal * 0.58],
    [L.rNeck, L.yNeck],
    [L.rRim * 0.92, L.yBase + L.hTotal * 0.90],
    [L.rRim, L.yRim - 0.012 * S],
    [L.rRim * 0.95, L.yRim],
    [L.rRim * 0.82, L.yRim - 0.008 * S],
    [L.rThroat, L.yNeck + 0.012 * S],
    [L.rThroat * 0.72, L.yCavityFloor],
    [0, L.yCavityFloor]
  ];
  const vesselGeo = bakeConvexEdgeHighlight(makeLatheProfile(vesselProfile, 24, null, 38));
  const vesselMesh = markNamedPart(makeMesh('spittoon_vessel_body', vesselGeo, matBrass));
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  // 2. Dark Interior Throat Liner & Glowing Relic Coin in Throat
  const throatLinerProfile = [
    [0, L.yCavityFloor + 0.006 * S],
    [L.rThroat * 0.78, L.yCavityFloor + 0.006 * S],
    [L.rThroat * 0.92, L.yNeck + 0.004 * S],
    [0, L.yNeck + 0.004 * S]
  ];
  const throatLinerGeo = makeLatheProfile(throatLinerProfile, 18);
  const throatLiner = markNamedPart(makeMesh('spittoon_throat_liner', throatLinerGeo, matCavity));
  animGroup.add(throatLiner);
  throatLinerGeo.dispose();

  const relicGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const relicGem = markNamedPart(makeMesh('spittoon_throat_gem', relicGemGeo, matGlow, false));
  relicGem.position.set(0, L.yCavityFloor + 0.028 * S, 0);
  relicGem.rotation.set(0.25, 0.6, 0.15);
  animGroup.add(relicGem);
  relicGemGeo.dispose();

  // 3. Weighted Cast-Iron Plinth Ring & Molded Belly Band + Neck Collar
  const footRingProfile = [
    [0, L.yBase],
    [L.rFoot * 1.03, L.yBase],
    [L.rFoot * 1.01, L.yBase + L.hTotal * 0.09],
    [L.rFoot * 0.82, L.yBase + L.hTotal * 0.11],
    [0, L.yBase + L.hTotal * 0.11]
  ];
  const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile(footRingProfile, 24));
  const footRing = markNamedPart(makeMesh('spittoon_weighted_base_ring', footRingGeo, matIron));
  animGroup.add(footRing);
  footRingGeo.dispose();

  const bellyBandProfile = [
    [0, L.yBelly - 0.024 * S],
    [L.rBelly + 0.010 * S, L.yBelly - 0.022 * S],
    [L.rBelly + 0.014 * S, L.yBelly],
    [L.rBelly + 0.010 * S, L.yBelly + 0.022 * S],
    [0, L.yBelly + 0.024 * S]
  ];
  const bellyBandGeo = bakeConvexEdgeHighlight(makeLatheProfile(bellyBandProfile, 24));
  const bellyBand = markNamedPart(makeMesh('spittoon_belly_band', bellyBandGeo, matTrim));
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const neckCollarProfile = [
    [0, L.yNeck - 0.015 * S],
    [L.rNeck + 0.012 * S, L.yNeck - 0.012 * S],
    [L.rNeck + 0.016 * S, L.yNeck],
    [L.rNeck + 0.012 * S, L.yNeck + 0.012 * S],
    [0, L.yNeck + 0.015 * S]
  ];
  const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile(neckCollarProfile, 24));
  const neckCollar = markNamedPart(makeMesh('spittoon_neck_collar', neckCollarGeo, matTrim));
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const rimLipProfile = [
    [L.rRim * 0.78, L.yRim - 0.010 * S],
    [L.rRim + 0.010 * S, L.yRim - 0.008 * S],
    [L.rRim + 0.012 * S, L.yRim + 0.006 * S],
    [L.rRim * 0.84, L.yRim + 0.008 * S],
    [L.rRim * 0.78, L.yRim - 0.010 * S]
  ];
  const rimLipGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimLipProfile, 24));
  const rimLip = markNamedPart(makeMesh('spittoon_rolled_rim_lip', rimLipGeo, matTrim));
  animGroup.add(rimLip);
  rimLipGeo.dispose();

  // 4. Chunky 1.5x Domed Brass Rivets around Belly Band & Claw Feet
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rPos = L.rBelly + 0.011 * S;
    const rivet = makeMesh(`spittoon_belly_rivet_${i + 1}`, rivetGeo, matIron);
    rivet.position.set(Math.sin(ang) * rPos, L.yBelly, Math.cos(ang) * rPos);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const clawFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.062 * S, 0.012 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const footDist = L.rFoot * 0.94;
    const claw = makeMesh(`spittoon_claw_foot_${i + 1}`, clawFootGeo, matTrim);
    claw.position.set(Math.sin(ang) * footDist, L.yBase + 0.018 * S, Math.cos(ang) * footDist);
    claw.rotation.y = ang;
    animGroup.add(claw);
  }
  clawFootGeo.dispose();

  // 5. Twin Side Lion-Head Escutcheons & Hanging Carry Handles
  const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.068 * S, 0.068 * S, 0.009 * S, 1, 2.4));
  for (const [sideIdx, sx] of [[-1, 'r'], [1, 'l']]) {
    const esc = markNamedPart(makeMesh(`spittoon_handle_mount_${sx}`, escutcheonGeo, matIron));
    esc.position.set(sideIdx * (L.rBelly - 0.004 * S), L.yBelly + 0.016 * S, 0);
    animGroup.add(esc);

    const ringPts = [];
    const rHandle = 0.044 * S;
    for (let k = 0; k <= 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      ringPts.push([
        sideIdx * (L.rBelly + 0.016 * S + Math.sin(a) * 0.006 * S),
        L.yBelly - 0.012 * S + Math.cos(a) * rHandle,
        Math.sin(a) * rHandle
      ]);
    }
    const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.009 * S, 16, 8, { closed: true }));
    const handleMesh = markNamedPart(makeMesh(`spittoon_ring_handle_${sx}`, handleGeo, matTrim));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }
  escutcheonGeo.dispose();

  // 6. Front & Back Embossed Saloon Medallion Decals
  const matBadgeDecal = makeCanvasDecal('mat_spittoon_saloon_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1D12';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#F2C15E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    for (let p = 0; p < 5; p++) {
      const aOuter = (p * 72 - 90) * (Math.PI / 180);
      const aInner = ((p * 72 + 36) - 90) * (Math.PI / 180);
      const rO = w * 0.22;
      const rI = w * 0.09;
      if (p === 0) ctx2d.moveTo(w * 0.5 + Math.cos(aOuter) * rO, h * 0.44 + Math.sin(aOuter) * rO);
      else ctx2d.lineTo(w * 0.5 + Math.cos(aOuter) * rO, h * 0.44 + Math.sin(aOuter) * rO);
      ctx2d.lineTo(w * 0.5 + Math.cos(aInner) * rI, h * 0.44 + Math.sin(aInner) * rI);
    }
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('1885', w * 0.5, h * 0.76, w * 0.56);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.42
  });

  mountSurfaceDecal('spittoon_front_medallion', vesselMesh, matBadgeDecal, [0.11 * S, 0.11 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, (L.yBelly - L.hTotal * 0.5) * 0.15],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Rear Drainage Cleanout Valve Plug (Back-3/4 Polish)
  const drainBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.054 * S, 0.036 * S, 0.010 * S, 1, 2.4));
  const drainBoss = markNamedPart(makeMesh('spittoon_rear_drain_boss', drainBossGeo, matIron));
  drainBoss.position.set(0, L.yFootTop + 0.025 * S, -(L.rFoot * 0.88 + 0.006 * S));
  animGroup.add(drainBoss);
  drainBossGeo.dispose();

  const drainPlugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.018 * S, -0.010 * S],
      [0.018 * S, -0.010 * S],
      [0.022 * S, 0],
      [0.018 * S, 0.010 * S],
      [-0.018 * S, 0.010 * S],
      [-0.022 * S, 0]
    ],
    0.024 * S,
    0.004 * S,
    { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const drainPlug = markNamedPart(makeMesh('spittoon_rear_drain_plug', drainPlugGeo, matGlow));
  drainPlug.position.set(0, L.yFootTop + 0.025 * S, -(L.rFoot * 0.88 + 0.024 * S));
  animGroup.add(drainPlug);
  drainPlugGeo.dispose();

  // 8. Articulated Lid Hinge (`lid_pivot`) & Optional Saloon Floor Mat + Foot Pedal
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: L.hasFloorMatAndPedalLid ? openAmount : 0.0
  }));
  const activeOpenRad = (L.hasFloorMatAndPedalLid ? openAmount : 0.0) * 1.32;
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-activeOpenRad, 0, 0] });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.5));
  const hingeKnuckle = markNamedPart(makeMesh('spittoon_hinge_knuckle', hingeKnuckleGeo, matIron));
  hingeKnuckle.position.set(0, L.lidHingeY - 0.008 * S, L.lidHingeZ - 0.006 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  if (L.hasFloorMatAndPedalLid) {
    // Ribbed Rubber Saloon Floor Mat
    const matProfile = [
      [0, 0],
      [L.rMatOuter, 0],
      [L.rMatOuter * 0.96, L.matH],
      [L.rFoot * 0.85, L.matH + 0.004 * S],
      [0, L.matH + 0.004 * S]
    ];
    const floorMatGeo = bakeConvexEdgeHighlight(makeLatheProfile(matProfile, 24));
    const floorMatMesh = markNamedPart(makeMesh('spittoon_floor_mat', floorMatGeo, matRubber));
    animGroup.add(floorMatMesh);
    floorMatGeo.dispose();

    const matRimProfile = [
      [L.rMatOuter * 0.88, L.matH * 0.5],
      [L.rMatOuter * 0.96, L.matH * 0.5],
      [L.rMatOuter * 0.94, L.matH + 0.006 * S],
      [L.rMatOuter * 0.89, L.matH + 0.006 * S],
      [L.rMatOuter * 0.88, L.matH * 0.5]
    ];
    const matRimGeo = bakeConvexEdgeHighlight(makeLatheProfile(matRimProfile, 24));
    const matRimMesh = markNamedPart(makeMesh('spittoon_mat_brass_bezel', matRimGeo, matTrim));
    animGroup.add(matRimMesh);
    matRimGeo.dispose();

    // Domed Flip-Top Brass Lid inside lidOffset
    const lidProfile = [
      [0, 0],
      [L.rLid * 0.96, 0],
      [L.rLid, L.lidThick * 0.45],
      [L.rLid * 0.72, L.lidThick * 1.35],
      [L.rLid * 0.24, L.lidThick * 1.75],
      [0, L.lidThick * 1.85]
    ];
    const lidDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile(lidProfile, 20));
    const lidDomeMesh = markNamedPart(makeMesh('spittoon_flip_lid', lidDomeGeo, matBrass));
    lidDomeMesh.position.set(0, 0, -L.lidHingeZ);
    lidOffset.add(lidDomeMesh);
    lidDomeGeo.dispose();

    const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.016 * S, L.rLid * 1.05, 0.005 * S, 1, 2.4));
    const lidStrap = markNamedPart(makeMesh('spittoon_lid_hinge_strap', lidStrapGeo, matTrim));
    lidStrap.position.set(0, L.lidThick * 1.15, -L.lidHingeZ * 0.52);
    lidOffset.add(lidStrap);
    lidStrapGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.036 * S, 0.034 * S, 0.010 * S, 1, 2.5));
    const lidFinial = markNamedPart(makeMesh('spittoon_lid_finial', finialGeo, matGlow));
    lidFinial.position.set(0, L.lidThick * 2.1, -L.lidHingeZ);
    lidOffset.add(lidFinial);
    finialGeo.dispose();

    // Rear Vertical Lifter Linkage Bar
    makeStrutBetween(
      'spittoon_rear_lifter_rod',
      [0, L.yBase + 0.032 * S, L.lidHingeZ - 0.014 * S],
      [0, L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.008 * S],
      0.009 * S,
      matIron,
      { embed: 0.012 * S, parent: animGroup }
    );

    // Front Foot Pedal Lever (`pedal_pivot`)
    const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.pedalPivotY, L.pedalPivotZ], {
      role: 'foot_pedal',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-15, 22] },
      defaultOpenRatio: openAmount
    }));
    const pedalOffset = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [openAmount * 0.26, 0, 0] });

    const pedalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.018 * S, 0.082 * S, 0.005 * S, 1, 2.4));
    const pedalArm = makeMesh('spittoon_pedal_arm', pedalArmGeo, matIron);
    pedalArm.position.set(0, 0, 0.032 * S);
    pedalOffset.add(pedalArm);
    pedalArmGeo.dispose();

    const pedalPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.020 * S, 0.054 * S, 0.007 * S, 1, 2.5));
    const pedalPad = markNamedPart(makeMesh('spittoon_pedal_pad', pedalPadGeo, matWood));
    pedalPad.position.set(0, 0.008 * S, 0.072 * S);
    pedalOffset.add(pedalPad);
    pedalPadGeo.dispose();
  } else {
    // Compact Hinge Cap when Lid is Omitted
    const hingeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.032 * S, 0.007 * S, 1, 2.4));
    const hingeCap = makeMesh('spittoon_rim_tab', hingeCapGeo, matTrim);
    hingeCap.position.set(0, 0.006 * S, 0.012 * S);
    lidOffset.add(hingeCap);
    hingeCapGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.yCavityFloor + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hasFloorMatAndPedalLid ? L.lidThick * 2.2 : 0.012 * S, -L.lidHingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rBelly + 0.065 * S, L.yBase, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(vesselMesh, {
    name: 'col_spittoon_body',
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