// Asset: urban_swing_set | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Urban park A-frame swing set with articulated hinge seats, rubber safety surfacing, solar bollard lamp, and optional shade sail canopy.

export const meta = {
  id: 'urban_swing_set',
  name: 'Urban Swing Set',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.2,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_swing', 'seatable_multi', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['urban', 'park', 'playground', 'swing', 'outdoor', 'recreation', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point_1: 'Primary left articulated swing seat anchor for rider or prop',
    seat_point_2: 'Right articulated swing seat anchor for rider or prop',
    seat_point_3: 'Third articulated swing seat anchor when 3-bay layout is active',
    top_stack: 'Top crossbar center mount for banners, sensors, or decorative garlands'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_teal',
      options: ['metro_teal', 'sunset_coral', 'municipal_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bayCount: {
      type: 'number',
      group: 'proportion',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    hasSafetyMatAndLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasShadeCanopy: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    swingAngle: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: -0.6,
      max: 0.6,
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
      label: 'Metro Park 2-Bay Swing',
      values: {
        colorway: 'metro_teal',
        accentColor: '',
        bayCount: 2,
        hasSafetyMatAndLamp: true,
        hasShadeCanopy: false,
        swingAngle: 0.15,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Minimal Steel 2-Bay Frame',
      values: {
        colorway: 'municipal_steel',
        accentColor: '',
        bayCount: 2,
        hasSafetyMatAndLamp: false,
        hasShadeCanopy: false,
        swingAngle: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Shaded 3-Bay Plaza Swing',
      values: {
        colorway: 'sunset_coral',
        accentColor: '',
        bayCount: 3,
        hasSafetyMatAndLamp: true,
        hasShadeCanopy: true,
        swingAngle: 0.35,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Illuminated Park Swing',
      values: {
        colorway: 'metro_teal',
        accentColor: '#00E5FF',
        bayCount: 2,
        hasSafetyMatAndLamp: true,
        hasShadeCanopy: true,
        swingAngle: -0.25,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Open 3-Bay Municipal Swing',
      values: {
        colorway: 'municipal_steel',
        accentColor: '#FF9E2C',
        bayCount: 3,
        hasSafetyMatAndLamp: false,
        hasShadeCanopy: false,
        swingAngle: 0.45,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'urban_park_bench',
    'playground_spring_rider',
    'park_recycling_bin',
    'solar_park_bollard_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
    makeSubdividedSheet, makeBeveledExtrude, makeRecessedPanel,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_teal', 'sunset_coral', 'municipal_steel'], 'metro_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bayCount = clampInt(options.bayCount, 2, 3, 2);
  const hasSafetyMatAndLamp = options.hasSafetyMatAndLamp !== undefined ? Boolean(options.hasSafetyMatAndLamp) : true;
  const hasShadeCanopy = options.hasShadeCanopy !== undefined ? Boolean(options.hasShadeCanopy) : false;
  const swingAngle = clamp(options.swingAngle, -0.6, 0.6, 0.15);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bayCount, hasSafetyMatAndLamp, hasShadeCanopy, swingAngle, nightMode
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
    metro_teal: {
      frame: '#2A7F8E',
      iron: '#363E48',
      steel: '#BCC6D1',
      seat: '#E56B38',
      mat: '#465460',
      curb: '#8C949E',
      canopy: '#E8DFCF',
      glow: '#FFAE42'
    },
    sunset_coral: {
      frame: '#D4574A',
      iron: '#3B3A42',
      steel: '#C2CBD6',
      seat: '#2D6F9E',
      mat: '#59504D',
      curb: '#968F88',
      canopy: '#F4E9D6',
      glow: '#FF9E2C'
    },
    municipal_steel: {
      frame: '#4F657A',
      iron: '#2E343D',
      steel: '#C4CED8',
      seat: '#D99B26',
      mat: '#4A4F55',
      curb: '#868C94',
      canopy: '#DCE5ED',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_teal;
  const seatHex = resolveHex(accentColor, pal.seat);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const bayWidth = 1.12 * S;
  const spanX = (bayCount * bayWidth + 0.56) * S;
  const halfSpanX = spanX * 0.5;
  const beamY = 2.48 * S;
  const footSpreadZ = 1.88 * S;
  const halfFootZ = footSpreadZ * 0.5;
  const footFlareX = 0.24 * S;
  const rBeam = 0.058 * S;
  const rLegBot = 0.054 * S;
  const rLegTop = 0.046 * S;
  const rChain = 0.011 * S;
  const chainLen = 1.76 * S;
  const seatW = 0.52 * S;
  const seatD = 0.22 * S;
  const seatThick = 0.028 * S;
  const matH = 0.044 * S;
  const curbH = 0.068 * S;
  const curbThick = 0.095 * S;
  const padW = spanX + 1.24 * S;
  const padD = footSpreadZ + 1.16 * S;
  const lampX = halfSpanX + footFlareX + 0.34 * S;
  const lampZ = 0.32 * S;
  const lampH = 1.92 * S;

  const L = strictLayout({
    S,
    bayCount,
    bayWidth,
    spanX,
    halfSpanX,
    beamY,
    footSpreadZ,
    halfFootZ,
    footFlareX,
    rBeam,
    rLegBot,
    rLegTop,
    rChain,
    chainLen,
    seatW,
    seatD,
    seatThick,
    matH,
    curbH,
    curbThick,
    padW,
    padD,
    lampX,
    lampZ,
    lampH,
    hasSafetyMatAndLamp,
    hasShadeCanopy
  });

  const smoothVal = roleProfile ? Math.min(2.55, Math.max(2.15, roleProfile.smoothness || 2.3)) : 2.3;

  const matFrame = makeMat('mat_swing_frame', 'primary_surface', {
    color: pal.frame,
    roughness: 0.36,
    metalness: 0.42,
    hdrMetalness: 0.68,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_swing_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.48,
    metalness: 0.52,
    hdrMetalness: 0.82,
    microTexture: true,
    microKind: 'metal'
  });
  const matSteel = makeMat('mat_swing_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSeat = makeMat('mat_swing_seat', 'cloth_accent', {
    color: seatHex,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSafetyPad = makeMat('mat_swing_pad', 'stone_mineral', {
    color: pal.mat,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCurb = makeMat('mat_swing_curb', 'stone_mineral', {
    color: pal.curb,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matCanopy = makeMat('mat_swing_canopy', 'cloth_accent', {
    color: pal.canopy,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    side: THREE.DoubleSide
  });
  const matGlass = makeMat('mat_swing_glass', 'glass_clear', {
    color: '#B8E4F7',
    roughness: 0.14,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matGlow = makeMat('mat_swing_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_teal;
    const sHex = rHex(applied.accentColor, p.seat);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_swing_frame) matByName.mat_swing_frame.color.set(p.frame);
    if (matByName.mat_swing_iron) matByName.mat_swing_iron.color.set(p.iron);
    if (matByName.mat_swing_steel) matByName.mat_swing_steel.color.set(p.steel);
    if (matByName.mat_swing_seat) matByName.mat_swing_seat.color.set(sHex);
    if (matByName.mat_swing_pad) matByName.mat_swing_pad.color.set(p.mat);
    if (matByName.mat_swing_curb) matByName.mat_swing_curb.color.set(p.curb);
    if (matByName.mat_swing_canopy) matByName.mat_swing_canopy.color.set(p.canopy);
    if (matByName.mat_swing_glow) {
      matByName.mat_swing_glow.color.set(gHex);
      setDayEmissive(matByName.mat_swing_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_swing_glow, gHex, 1.45);
    }
  });

  const frameGroup = makeGroup('swing_frame_group');
  animGroup.add(frameGroup);

  if (L.hasSafetyMatAndLamp) {
    const padInnerW = L.padW - L.curbThick * 2 - 0.012 * S;
    const padInnerD = L.padD - L.curbThick * 2 - 0.012 * S;
    const padGeo = makeRoundedBox(padInnerW, L.matH, padInnerD, 0.014 * S, 2, smoothVal);
    const padMesh = markNamedPart(makeMesh('safety_rubber_mat', padGeo, matSafetyPad));
    padMesh.position.set(0, L.matH * 0.5, 0);
    animGroup.add(padMesh);
    padGeo.dispose();

    const curbFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.curbH, L.curbThick, 0.016 * S, 2, smoothVal));
    for (const [czTag, sz] of [['f', 1], ['b', -1]]) {
      const curbFB = makeMesh(`curb_edge_${czTag}`, curbFrontGeo, matCurb);
      curbFB.position.set(0, L.curbH * 0.5, sz * (L.padD * 0.5 - L.curbThick * 0.5));
      animGroup.add(curbFB);
    }
    curbFrontGeo.dispose();

    const sideCurbD = L.padD - L.curbThick * 2 - 0.008 * S;
    const curbSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbThick, L.curbH, sideCurbD, 0.016 * S, 2, smoothVal));
    for (const [cxTag, sx] of [['l', -1], ['r', 1]]) {
      const curbLR = makeMesh(`curb_edge_${cxTag}`, curbSideGeo, matCurb);
      curbLR.position.set(sx * (L.padW * 0.5 - L.curbThick * 0.5), L.curbH * 0.5, 0);
      animGroup.add(curbLR);
    }
    curbSideGeo.dispose();

    const wearStripGeo = makeRoundedBox(L.seatW * 1.18, 0.012 * S, 0.86 * S, 0.005 * S, 1, 2.4);
    for (let i = 0; i < L.bayCount; i++) {
      const bx = (i - (L.bayCount - 1) * 0.5) * L.bayWidth;
      const strip = makeMesh(`wear_mat_bay_${i + 1}`, wearStripGeo, matIron);
      strip.position.set(bx, L.matH + 0.004 * S, 0);
      animGroup.add(strip);
    }
    wearStripGeo.dispose();
  }

  const beamHalfLen = L.halfSpanX + 0.14 * S;
  const beamProfile = [
    [0, -beamHalfLen],
    [L.rBeam * 0.72, -beamHalfLen],
    [L.rBeam * 1.06, -beamHalfLen + 0.03 * S],
    [L.rBeam, -beamHalfLen + 0.06 * S],
    [L.rBeam, beamHalfLen - 0.06 * S],
    [L.rBeam * 1.06, beamHalfLen - 0.03 * S],
    [L.rBeam * 0.72, beamHalfLen],
    [0, beamHalfLen]
  ];
  const beamGeo = makeLatheProfile(beamProfile, 16);
  const topBeam = markNamedPart(makeMesh('top_crossbar', beamGeo, matFrame));
  topBeam.rotation.z = -Math.PI * 0.5;
  topBeam.position.set(0, L.beamY, 0);
  frameGroup.add(topBeam);
  beamGeo.dispose();

  const spliceCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.rBeam * 2.35, L.rBeam * 2.35, 0.018 * S, 2, smoothVal));
  const spliceCollar = makeMesh('crossbar_center_collar', spliceCollarGeo, matIron);
  spliceCollar.position.set(0, L.beamY, 0);
  frameGroup.add(spliceCollar);
  spliceCollarGeo.dispose();

  const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.075 * S, 0.24 * S, 0.018 * S, 2, smoothVal));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.032 * S, 0.18 * S, 0.012 * S, 1, 2.5));
  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.022 * S, 6);
  const apexBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.20 * S, 0.24 * S, 0.024 * S, 2, smoothVal));
  const apexFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.075 * S, 0],
    [0.082 * S, 0.028 * S],
    [0.056 * S, 0.068 * S],
    [0, 0.082 * S]
  ], 12));
  const apexLedGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.15 * S, 0.008 * S, 1, 2.4);

  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const apexX = sx * L.halfSpanX;
    const footX = sx * (L.halfSpanX + L.footFlareX);
    const apexPt = [apexX, L.beamY, 0];

    const apexHub = markNamedPart(makeMesh(`aframe_apex_${sideTag}`, apexBoxGeo, matIron));
    apexHub.position.set(apexX, L.beamY - 0.01 * S, 0);
    frameGroup.add(apexHub);

    const finial = makeMesh(`aframe_finial_${sideTag}`, apexFinialGeo, matSteel);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (beamHalfLen - 0.008 * S), L.beamY, 0);
    frameGroup.add(finial);

    const apexLed = makeMesh(`apex_accent_led_${sideTag}`, apexLedGeo, matGlow, false);
    apexLed.position.set(apexX, L.beamY - 0.105 * S, 0);
    frameGroup.add(apexLed);

    const legBotF = [footX, 0.07 * S, L.halfFootZ];
    const legBotB = [footX, 0.07 * S, -L.halfFootZ];

    makeStrutBetween(`aframe_leg_${sideTag}_f`, legBotF, [apexX, L.beamY - 0.03 * S, 0.04 * S], [L.rLegBot, L.rLegTop], matFrame, {
      embedA: 0.03 * S,
      embedB: 0.04 * S,
      radialSeg: 14,
      parent: frameGroup
    });
    makeStrutBetween(`aframe_leg_${sideTag}_b`, legBotB, [apexX, L.beamY - 0.03 * S, -0.04 * S], [L.rLegBot, L.rLegTop], matFrame, {
      embedA: 0.03 * S,
      embedB: 0.04 * S,
      radialSeg: 14,
      parent: frameGroup
    });

    const tieT = 0.52;
    const tieX = footX + (apexX - footX) * tieT;
    const tieY = 0.07 * S + (L.beamY - 0.10 * S) * tieT;
    const tieZ = L.halfFootZ * (1 - tieT) + 0.04 * S * tieT;
    makeStrutBetween(`aframe_tie_${sideTag}`, [tieX, tieY, -tieZ], [tieX, tieY, tieZ], 0.032 * S, matIron, {
      embed: 0.025 * S,
      radialSeg: 10,
      parent: frameGroup
    });

    const braceT = 0.74;
    const braceStartX = footX + (apexX - footX) * braceT;
    const braceStartY = 0.07 * S + (L.beamY - 0.10 * S) * braceT;
    const braceEndX = apexX - sx * 0.42 * S;
    makeStrutBetween(`aframe_knee_brace_${sideTag}_f`, [braceStartX, braceStartY, L.halfFootZ * (1 - braceT)], [braceEndX, L.beamY, 0], 0.024 * S, matSteel, {
      embed: 0.02 * S,
      radialSeg: 8,
      parent: frameGroup
    });
    makeStrutBetween(`aframe_knee_brace_${sideTag}_b`, [braceStartX, braceStartY, -L.halfFootZ * (1 - braceT)], [braceEndX, L.beamY, 0], 0.024 * S, matSteel, {
      embed: 0.02 * S,
      radialSeg: 8,
      parent: frameGroup
    });

    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const fx = footX;
      const fz = sz * L.halfFootZ;
      const footing = makeMesh(`leg_footing_${sideTag}_${zTag}`, footingGeo, matCurb);
      footing.position.set(fx, 0.0375 * S, fz);
      frameGroup.add(footing);

      const flange = makeMesh(`leg_flange_${sideTag}_${zTag}`, flangeGeo, matIron);
      flange.position.set(fx, 0.086 * S, fz);
      frameGroup.add(flange);

      for (const bxOff of [-0.062 * S, 0.062 * S]) {
        for (const bzOff of [-0.062 * S, 0.062 * S]) {
          const bolt = makeMesh(`anchor_bolt_${sideTag}_${zTag}_${bxOff > 0 ? 'p' : 'n'}_${bzOff > 0 ? 'p' : 'n'}`, boltGeo, matSteel);
          bolt.position.set(fx + bxOff, 0.106 * S, fz + bzOff);
          frameGroup.add(bolt);
        }
      }
    }

    if (sideTag === 'l') {
      const signT = 0.58;
      const signX = footX + (apexX - footX) * signT;
      const signY = 0.07 * S + (L.beamY - 0.10 * S) * signT;
      const signZ = L.halfFootZ * (1 - signT) + 0.04 * S * signT + 0.068 * S;
      const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.18 * S, 0.022 * S, 0.008 * S, 1, 2.5));
      const signPlate = markNamedPart(makeMesh('park_info_sign_plate', signPlateGeo, matIron));
      signPlate.position.set(signX, signY, signZ);
      frameGroup.add(signPlate);
      signPlateGeo.dispose();

      makeStrutBetween('park_sign_bracket', [signX, signY, signZ - 0.062 * S], [signX, signY, signZ], 0.016 * S, matSteel, {
        embed: 0.012 * S,
        radialSeg: 8,
        parent: frameGroup
      });

      const matParkDecal = makeCanvasDecal('mat_park_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2A36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8DFCF';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFAE42';
        ctx2d.fillRect(22, 22, w - 44, 34);
        ctx2d.fillStyle = '#1E2A36';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('URBAN PARK', w * 0.5, 40, w - 56);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('SWING ZONE', w * 0.5, 92, w - 56);
        ctx2d.fillStyle = '#A8B8C8';
        ctx2d.font = '18px sans-serif';
        ctx2d.fillText('MAX LOAD 120 KG', w * 0.5, 130, w - 56);
      }, { width: 256, height: 164, roughness: 0.36, metalness: 0.12 });

      mountSurfaceDecal('park_sign_decal', signPlate, matParkDecal, [0.24 * S, 0.148 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: frameGroup
      });
    }
  }
  footingGeo.dispose();
  flangeGeo.dispose();
  boltGeo.dispose();
  apexBoxGeo.dispose();
  apexFinialGeo.dispose();
  apexLedGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.rBeam * 2.38, L.rBeam * 2.38, 0.015 * S, 2, smoothVal));
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.056 * S, 0.008 * S, 1, 2.5));
  const seatGeo = makeCurvedPatch(L.seatW, L.seatD, L.seatThick, 0.32, 0.0, { segX: 12, segY: 6, oval: 0.08 });
  const stirrupPts = [
    [-0.022 * S, 0.088 * S],
    [0.022 * S, 0.088 * S],
    [0.086 * S, -0.022 * S],
    [-0.086 * S, -0.022 * S]
  ];
  const stirrupGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stirrupPts, 0.022 * S, 0.005 * S, {
    axis: 'x',
    cornerRadius: 0.008 * S,
    bevelSegments: 1
  }));
  const gripSleeveGeo = makeLatheProfile([
    [0, 0],
    [L.rChain * 1.75, 0.01 * S],
    [L.rChain * 1.95, 0.22 * S],
    [L.rChain * 1.75, 0.42 * S],
    [0, 0.43 * S]
  ], 10);
  const treadRibGeo = makeRoundedBox(L.seatW * 0.72, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.2);

  const bayTags = L.bayCount === 3 ? ['l', 'c', 'r'] : ['l', 'r'];
  const phaseMultipliers = L.bayCount === 3 ? [1.0, -0.72, 0.55] : [1.0, -0.74];
  const chainHalfSpread = L.seatW * 0.5 + 0.014 * S;

  for (let i = 0; i < L.bayCount; i++) {
    const tag = bayTags[i];
    const bx = (i - (L.bayCount - 1) * 0.5) * L.bayWidth;
    const pivotY = L.beamY - L.rBeam - 0.018 * S;

    for (const [chTag, cxOff] of [['l', -chainHalfSpread], ['r', chainHalfSpread]]) {
      const hanger = makeMesh(`hanger_collar_${tag}_${chTag}`, collarGeo, matIron);
      hanger.position.set(bx + cxOff, L.beamY, 0);
      frameGroup.add(hanger);

      const clevis = makeMesh(`hanger_clevis_${tag}_${chTag}`, clevisGeo, matSteel);
      clevis.position.set(bx + cxOff, pivotY + 0.018 * S, 0);
      frameGroup.add(clevis);
    }

    const swingPivot = markNamedPart(mountPivotAtLocal(`swing_${tag}_pivot`, animGroup, [bx, pivotY, 0], {
      role: 'swing_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-68, 68] },
      idleMotion: { swayAmpDeg: 22, swayHz: 0.55 }
    }));

    const previewAng = swingAngle * phaseMultipliers[i];
    const swingOffset = makeOffsetGroup(swingPivot, `swing_${tag}_offset`, { rot: [previewAng, 0, 0] });

    for (const [chTag, sx] of [['l', -1], ['r', 1]]) {
      const cx = sx * chainHalfSpread;
      const chainPts = [
        [cx, 0.008 * S, 0],
        [cx * 0.985, -L.chainLen * 0.34, 0.008 * S],
        [cx * 0.975, -L.chainLen * 0.68, 0.006 * S],
        [cx * 0.98, -L.chainLen + 0.068 * S, 0]
      ];
      const chainGeo = makeTaperedTube(chainPts, L.rChain, 12, 8, { profile: 'round' });
      const chainMesh = makeMesh(`swing_chain_${tag}_${chTag}`, chainGeo, matSteel);
      swingOffset.add(chainMesh);
      chainGeo.dispose();

      const sleeve = makeMesh(`chain_grip_${tag}_${chTag}`, gripSleeveGeo, matSeat);
      sleeve.position.set(cx * 0.978, -L.chainLen + 0.14 * S, 0.004 * S);
      swingOffset.add(sleeve);

      const stirrup = makeMesh(`seat_stirrup_${tag}_${chTag}`, stirrupGeo, matSteel);
      stirrup.position.set(sx * (L.seatW * 0.5 - 0.012 * S), -L.chainLen + 0.022 * S, 0);
      swingOffset.add(stirrup);
    }

    const seatMesh = markNamedPart(makeMesh(`swing_seat_${tag}`, seatGeo, matSeat));
    seatMesh.rotation.x = Math.PI * 0.5;
    seatMesh.position.set(0, -L.chainLen - 0.012 * S, 0);
    swingOffset.add(seatMesh);

    for (const rzOff of [-0.048 * S, 0, 0.048 * S]) {
      const rib = makeMesh(`seat_rib_${tag}_${rzOff > 0 ? 'f' : rzOff < 0 ? 'b' : 'c'}`, treadRibGeo, matIron);
      rib.position.set(0, -L.chainLen + 0.005 * S, rzOff);
      swingOffset.add(rib);
    }

    addSocket(`seat_point_${i + 1}`, swingOffset, [0, -L.chainLen + 0.028 * S, 0], [0, 0, 0], {
      accepts: ['character_rider', 'prop_small']
    });
  }
  collarGeo.dispose();
  clevisGeo.dispose();
  seatGeo.dispose();
  stirrupGeo.dispose();
  gripSleeveGeo.dispose();
  treadRibGeo.dispose();

  if (L.hasSafetyMatAndLamp) {
    const lampGroup = makeGroup('solar_park_lamp_group');
    lampGroup.position.set(L.lampX, 0, L.lampZ);
    animGroup.add(lampGroup);

    const lampPlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.145 * S, 0],
      [0.135 * S, 0.08 * S],
      [0.092 * S, 0.16 * S],
      [0.072 * S, 0.28 * S],
      [0, 0.28 * S]
    ], 12));
    const lampPlinth = markNamedPart(makeMesh('lamp_base_plinth', lampPlinthGeo, matIron));
    lampGroup.add(lampPlinth);
    lampPlinthGeo.dispose();

    makeStrutBetween('lamp_mast_pole', [0, 0.24 * S, 0], [0, L.lampH, 0], [0.048 * S, 0.036 * S], matIron, {
      embedA: 0.03 * S,
      embedB: 0.02 * S,
      radialSeg: 12,
      parent: lampGroup
    });

    const solarPanelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.28 * S, 0.036 * S, 0.22 * S, 0.022 * S, 0.012 * S, 0.006 * S, { upAxis: '+y' }));
    const solarPanel = makeMesh('lamp_solar_cap', solarPanelGeo, matIron);
    solarPanel.position.set(0, L.lampH + 0.038 * S, 0);
    solarPanel.rotation.x = 0.22;
    lampGroup.add(solarPanel);
    solarPanelGeo.dispose();

    const armEnd = [-0.26 * S, L.lampH - 0.08 * S, 0];
    makeStrutBetween('lamp_cantilever_arm', [0, L.lampH - 0.14 * S, 0], armEnd, 0.022 * S, matSteel, {
      embed: 0.02 * S,
      radialSeg: 8,
      parent: lampGroup
    });

    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.09 * S],
      [0.042 * S, 0.082 * S],
      [0.135 * S, 0.016 * S],
      [0.142 * S, 0],
      [0, 0]
    ], 14));
    const hood = markNamedPart(makeMesh('lamp_lantern_hood', hoodGeo, matIron));
    hood.position.set(armEnd[0], armEnd[1] - 0.02 * S, 0);
    lampGroup.add(hood);
    hoodGeo.dispose();

    const bulbCoreGeo = makeLatheProfile([
      [0, 0],
      [0.042 * S, 0.01 * S],
      [0.048 * S, 0.065 * S],
      [0.036 * S, 0.125 * S],
      [0, 0.135 * S]
    ], 10);
    const bulbCore = makeMesh('lamp_led_core', bulbCoreGeo, matGlow, false);
    bulbCore.position.set(armEnd[0], armEnd[1] - 0.16 * S, 0);
    lampGroup.add(bulbCore);
    bulbCoreGeo.dispose();

    const lensGeo = makeLatheProfile([
      [0, 0],
      [0.088 * S, 0.012 * S],
      [0.105 * S, 0.085 * S],
      [0.112 * S, 0.16 * S],
      [0, 0.165 * S]
    ], 14);
    const lensMesh = makeMesh('lamp_frosted_lens', lensGeo, matGlass, false);
    lensMesh.position.set(armEnd[0], armEnd[1] - 0.185 * S, 0);
    lampGroup.add(lensMesh);
    lensGeo.dispose();
  }

  if (L.hasShadeCanopy) {
    const canopyGroup = makeGroup('shade_canopy_group');
    animGroup.add(canopyGroup);

    const canopyY = L.beamY + 0.56 * S;
    const canopyW = L.spanX + 0.44 * S;
    const canopyD = 1.46 * S;
    const ribXList = [-L.halfSpanX, 0, L.halfSpanX];

    for (let rIdx = 0; rIdx < ribXList.length; rIdx++) {
      const rx = ribXList[rIdx];
      const postTopY = canopyY - 0.06 * S;
      makeStrutBetween(`canopy_post_${rIdx + 1}`, [rx, L.beamY + 0.02 * S, 0], [rx, postTopY, 0], 0.034 * S, matIron, {
        embed: 0.025 * S,
        radialSeg: 10,
        parent: canopyGroup
      });

      const archPts = [
        [rx, canopyY - 0.16 * S, -canopyD * 0.5],
        [rx, canopyY + 0.04 * S, -canopyD * 0.24],
        [rx, canopyY + 0.10 * S, 0],
        [rx, canopyY + 0.04 * S, canopyD * 0.24],
        [rx, canopyY - 0.16 * S, canopyD * 0.5]
      ];
      const ribGeo = makeTaperedTube(archPts, 0.026 * S, 14, 8, { profile: 'round' });
      const ribMesh = makeMesh(`canopy_arch_rib_${rIdx + 1}`, ribGeo, matSteel);
      canopyGroup.add(ribMesh);
      ribGeo.dispose();
    }

    for (const [edgeTag, sz] of [['f', 1], ['b', -1]]) {
      makeStrutBetween(
        `canopy_purlin_${edgeTag}`,
        [-canopyW * 0.48, canopyY - 0.15 * S, sz * canopyD * 0.48],
        [canopyW * 0.48, canopyY - 0.15 * S, sz * canopyD * 0.48],
        0.020 * S,
        matSteel,
        { embed: 0.015 * S, radialSeg: 8, parent: canopyGroup }
      );
    }

    const sailGeo = makeSubdividedSheet(canopyW, canopyD, 0.014 * S, {
      segX: 12,
      segY: 10,
      topWidthRatio: 0.96,
      bottomWidthRatio: 0.96,
      curveZ: 0.24 * S,
      pleatAmp: 0.014 * S,
      pleatCount: 4,
      centered: true
    });
    const sailMesh = markNamedPart(makeMesh('shade_sail_canopy', sailGeo, matCanopy));
    sailMesh.rotation.x = Math.PI * 0.5;
    sailMesh.position.set(0, canopyY + 0.08 * S, 0);
    canopyGroup.add(sailMesh);
    sailGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.beamY + L.rBeam + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_aframe_left',
    type: 'box',
    parentNode: animGroup,
    center: [-L.halfSpanX - L.footFlareX * 0.5, L.beamY * 0.5, 0],
    halfExtents: [0.22 * S, L.beamY * 0.5, L.halfFootZ + 0.10 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_aframe_right',
    type: 'box',
    parentNode: animGroup,
    center: [L.halfSpanX + L.footFlareX * 0.5, L.beamY * 0.5, 0],
    halfExtents: [0.22 * S, L.beamY * 0.5, L.halfFootZ + 0.10 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_top_crossbar',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.beamY, 0],
    halfExtents: [L.halfSpanX + 0.18 * S, 0.14 * S, 0.16 * S],
    layer: 'prop'
  });
  if (L.hasSafetyMatAndLamp) {
    addAutoCollider(animGroup, {
      name: 'col_park_base_envelope',
      type: 'box',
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