// Asset: silo_vertical_ladder | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'silo_vertical_ladder',
  name: 'Silo Vertical Ladder',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'climbable_vertical', 'lockable_gate', 'customizable_colorway'],
  sceneTags: ['silo', 'ladder', 'industrial', 'farm', 'safety_cage', 'climb', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Ground-level climb entry marker in front of lower rungs',
    interior_socket: 'Mid-gate padlock and climb interaction anchor',
    top_stack: 'Top landing step-off anchor aligned with silo roof deck'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'galvanized_steel', 'weathered_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ladderHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.4,
      step: 0.2
    },
    hasSafetyCage: {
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
      min: 0.75,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Safety Yellow Caged Ladder',
      values: { colorway: 'safety_yellow', accentColor: '', ladderHeight: 3.4, hasSafetyCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Open Utility Ladder',
      values: { colorway: 'galvanized_steel', accentColor: '', ladderHeight: 2.6, hasSafetyCage: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Industrial Silo Ladder',
      values: { colorway: 'safety_yellow', accentColor: '', ladderHeight: 4.4, hasSafetyCage: true, openAmount: 0.3, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Beacon Unlocked Ladder',
      values: { colorway: 'galvanized_steel', accentColor: '#FF9E2C', ladderHeight: 3.6, hasSafetyCage: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Weathered Barn Open Ladder',
      values: { colorway: 'weathered_red', accentColor: '#00E5FF', ladderHeight: 3.2, hasSafetyCage: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'grain_silo_storage_tank',
    'industrial_catwalk_platform',
    'silo_roof_inspection_hatch',
    'farm_grain_auger_conveyor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'galvanized_steel', 'weathered_red'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ladderHeight = clamp(options.ladderHeight, 2.6, 4.4, 3.4);
  const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, ladderHeight, hasSafetyCage, openAmount, nightMode, scale: scaleVal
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
    safety_yellow:    { primary: '#E5A823', steel: '#8B97A6', dark: '#343B44', brass: '#D4A24C', beacon: '#FF9E2C' },
    galvanized_steel: { primary: '#9AA6B4', steel: '#B8C4D0', dark: '#3A414A', brass: '#C99846', beacon: '#00E5FF' },
    weathered_red:    { primary: '#B84238', steel: '#7E8894', dark: '#3B3432', brass: '#D4A24C', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const ladderH = ladderHeight * S;
  const railSpan = 0.50 * S;
  const railHalfW = railSpan * 0.5;
  const railW = 0.056 * S;
  const railD = 0.072 * S;
  const basePlateH = 0.032 * S;
  const basePlateW = 0.14 * S;
  const basePlateD = 0.16 * S;
  const standoffD = 0.24 * S;
  const rRung = 0.019 * S;
  const rungSpacing = 0.30 * S;
  const rungCount = Math.max(7, Math.floor((ladderH - 0.32 * S) / rungSpacing));
  const cageStartY = Math.min(ladderH * 0.56, 1.95 * S);
  const cageEndY = ladderH + 0.52 * S;
  const rCage = 0.37 * S;
  const hoopThick = 0.022 * S;
  const hoopWidth = 0.044 * S;
  const gateBotY = 0.36 * S;
  const gateH = Math.min(1.12 * S, cageStartY - gateBotY - 0.14 * S);
  const gateW = railSpan + railW * 0.72;
  const gateD = 0.042 * S;
  const gateCenterY = gateBotY + gateH * 0.5;
  const gateHingeZ = railD * 0.5 + 0.020 * S;
  const topRailExtH = 0.72 * S;
  const rConduit = 0.015 * S;
  const rBeacon = 0.058 * S;

  const L = strictLayout({
    S, ladderH, railSpan, railHalfW, railW, railD,
    basePlateH, basePlateW, basePlateD, standoffD,
    rRung, rungSpacing, rungCount,
    cageStartY, cageEndY, rCage, hoopThick, hoopWidth,
    gateBotY, gateH, gateW, gateD, gateCenterY, gateHingeZ,
    topRailExtH, rConduit, rBeacon
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matPrimary = makeMat('mat_ladder_paint', 'primary_surface', {
    color: pal.primary,
    roughness: 0.44,
    metalness: 0.32,
    hdrMetalness: 0.58,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_ladder_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microKind: 'knurled_grip',
    weathering: 'subtle'
  });
  const matDark = makeMat('mat_ladder_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.76,
    metalness: 0.12,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_ladder_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });

  const matHazardDecal = makeCanvasDecal('mat_ladder_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    const stripeW = 28;
    for (let sx = -h; sx < w + h; sx += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + stripeW, 0);
      ctx2d.lineTo(sx + stripeW - 34, 34);
      ctx2d.lineTo(sx - 34, 34);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 34);
      ctx2d.lineTo(sx + stripeW, h - 34);
      ctx2d.lineTo(sx + stripeW - 34, h);
      ctx2d.lineTo(sx - 34, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(18, 42, w - 36, h - 84);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(28, 52, w - 56, 62);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DANGER', w * 0.5, 84, w - 84);
    ctx2d.fillStyle = '#F2B824';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('SILO ACCESS ONLY', w * 0.5, 148, w - 72);
    ctx2d.fillStyle = '#E0E6ED';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('LOCK GATE AFTER USE', w * 0.5, 186, w - 72);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.14 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_ladder_paint) matByName.mat_ladder_paint.color.set(p.primary);
    if (matByName.mat_ladder_steel) matByName.mat_ladder_steel.color.set(p.steel);
    if (matByName.mat_ladder_dark) matByName.mat_ladder_dark.color.set(p.dark);
    if (matByName.mat_ladder_brass) matByName.mat_ladder_brass.color.set(p.brass);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.18);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.45);
    }
  });

  // --- Primary Structure: Base Anchor Plates & Side Stringers ---
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basePlateW, L.basePlateH, L.basePlateD, 0.008 * S, 2, smoothVal));
  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 6);
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.ladderH - L.basePlateH * 0.5, L.railD, 0.012 * S, 2, smoothVal));
  const railTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.014 * S, 0.055 * S, L.railD + 0.014 * S, 0.008 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xRail = sx * L.railHalfW;

    const plate = markNamedPart(makeMesh(`base_plate_${sideTag}`, basePlateGeo, matDark));
    plate.position.set(xRail, L.basePlateH * 0.5, 0);
    animGroup.add(plate);

    for (const bx of [-0.042 * S, 0.042 * S]) {
      for (const bz of [-0.052 * S, 0.052 * S]) {
        const bolt = makeMesh(`base_bolt_${sideTag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matBrass);
        bolt.position.set(xRail + bx, L.basePlateH + 0.005 * S, bz);
        animGroup.add(bolt);
      }
    }

    const rail = markNamedPart(makeMesh(`ladder_rail_${sideTag}`, railGeo, matPrimary));
    rail.position.set(xRail, L.basePlateH * 0.5 + (L.ladderH - L.basePlateH * 0.5) * 0.5, 0);
    animGroup.add(rail);

    const collarBot = makeMesh(`rail_collar_bot_${sideTag}`, railTrimGeo, matDark);
    collarBot.position.set(xRail, L.basePlateH + 0.032 * S, 0);
    animGroup.add(collarBot);

    const collarTop = makeMesh(`rail_collar_top_${sideTag}`, railTrimGeo, matDark);
    collarTop.position.set(xRail, L.ladderH - 0.025 * S, 0);
    animGroup.add(collarTop);

    // Top Walk-Through Gooseneck Grab Rail curving back toward silo roof (-Z)
    const goosePts = [
      [xRail, L.ladderH - 0.03 * S, 0],
      [xRail, L.ladderH + L.topRailExtH * 0.58, 0.015 * S],
      [xRail, L.ladderH + L.topRailExtH * 0.94, -0.05 * S],
      [xRail, L.ladderH + L.topRailExtH, -0.17 * S],
      [xRail, L.ladderH + L.topRailExtH * 0.78, -L.standoffD - 0.09 * S],
      [xRail, L.ladderH - 0.04 * S, -L.standoffD - 0.09 * S]
    ];
    const gooseGeo = makeTaperedTube(goosePts, 0.021 * S, { tubularSeg: lodSeg(20, 12), radialSeg: lodSeg(10, 8), capEnds: true });
    const gooseMesh = markNamedPart(makeMesh(`top_grab_rail_${sideTag}`, gooseGeo, matPrimary));
    animGroup.add(gooseMesh);
    gooseGeo.dispose();

    const roofFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.028 * S, 0.095 * S, 0.006 * S, 1, 2.8));
    const roofFoot = makeMesh(`roof_anchor_${sideTag}`, roofFootGeo, matDark);
    roofFoot.position.set(xRail, L.ladderH - 0.04 * S, -L.standoffD - 0.09 * S);
    animGroup.add(roofFoot);
    roofFootGeo.dispose();
  }
  basePlateGeo.dispose();
  railGeo.dispose();
  railTrimGeo.dispose();

  // --- Secondary Structure: Anti-Slip Fluted Rungs & End Sockets ---
  const rungHalfLen = L.railHalfW - L.railW * 0.5 + 0.018 * S;
  const rungProfile = [
    [0, -rungHalfLen],
    [L.rRung * 1.22, -rungHalfLen],
    [L.rRung * 1.22, -rungHalfLen + 0.028 * S],
    [L.rRung, -rungHalfLen + 0.036 * S],
    [L.rRung * 1.06, -rungHalfLen * 0.45],
    [L.rRung * 0.96, 0],
    [L.rRung * 1.06, rungHalfLen * 0.45],
    [L.rRung, rungHalfLen - 0.036 * S],
    [L.rRung * 1.22, rungHalfLen - 0.028 * S],
    [L.rRung * 1.22, rungHalfLen],
    [0, rungHalfLen]
  ];
  const rungGeo = makeLatheProfile(rungProfile, lodSeg(12, 8));
  rungGeo.rotateZ(-Math.PI * 0.5);

  for (let i = 0; i < L.rungCount; i++) {
    const ry = 0.26 * S + i * L.rungSpacing;
    if (ry > L.ladderH - 0.14 * S) break;
    const rung = makeMesh(`ladder_rung_${i + 1}`, rungGeo, matSteel);
    rung.position.set(0, ry, 0.004 * S);
    animGroup.add(rung);
  }
  rungGeo.dispose();

  // --- Back-3/4 Detail: Curved Silo Wall Standoff Brackets ---
  const bracketCount = L.ladderH >= 3.8 * S ? 4 : 3;
  const bracketArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.015 * S, -0.045 * S],
      [L.standoffD + 0.012 * S, -0.026 * S],
      [L.standoffD + 0.012 * S, 0.026 * S],
      [-0.015 * S, 0.045 * S]
    ],
    0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const wallPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.15 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const crossTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railSpan + 0.04 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.8));

  for (let b = 0; b < bracketCount; b++) {
    const frac = bracketCount === 1 ? 0.5 : b / (bracketCount - 1);
    const by = 0.42 * S + frac * (L.ladderH - 0.78 * S);

    const crossTie = makeMesh(`standoff_tie_${b + 1}`, crossTieGeo, matDark);
    crossTie.position.set(0, by, -L.standoffD * 0.84);
    animGroup.add(crossTie);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const arm = makeMesh(`standoff_arm_${b + 1}_${sideTag}`, bracketArmGeo, matDark);
      arm.position.set(sx * L.railHalfW, by, -L.standoffD);
      animGroup.add(arm);

      const pad = makeMesh(`silo_wall_pad_${b + 1}_${sideTag}`, wallPadGeo, matSteel);
      pad.position.set(sx * L.railHalfW, by, -L.standoffD - 0.012 * S);
      pad.rotation.y = sx * 0.14;
      animGroup.add(pad);

      for (const py of [-0.042 * S, 0.042 * S]) {
        const wBolt = makeMesh(`silo_wall_bolt_${b + 1}_${sideTag}_${py > 0 ? 't' : 'b'}`, boltGeo, matBrass);
        wBolt.rotation.x = Math.PI * 0.5;
        wBolt.position.set(sx * L.railHalfW, by + py, -L.standoffD - 0.026 * S);
        animGroup.add(wBolt);
      }
    }
  }
  bracketArmGeo.dispose();
  wallPadGeo.dispose();
  crossTieGeo.dispose();

  // --- Structure Toggle: OSHA Safety Cage Hoops & Vertical Straps ---
  const cageMeshes = [];
  if (hasSafetyCage) {
    const cageSpanH = L.cageEndY - L.cageStartY;
    const hoopCount = Math.max(3, Math.round(cageSpanH / (0.62 * S)) + 1);
    const hoopArcPts = (yPos, rCurve) => {
      const pts = [];
      const steps = 14;
      const zCenter = L.railD * 0.5 + rCurve * 0.62;
      const startAng = Math.atan2(-zCenter, -L.railHalfW);
      const endAng = Math.atan2(-zCenter, L.railHalfW);
      const sweep = (endAng < startAng ? endAng + Math.PI * 2 : endAng) - startAng;
      pts.push([-L.railHalfW, yPos, -0.008 * S]);
      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        const ang = startAng + (Math.PI * 2 - sweep) * u;
        const px = Math.cos(ang) * rCurve;
        const pz = zCenter + Math.sin(ang) * rCurve;
        pts.push([px, yPos, pz]);
      }
      pts.push([L.railHalfW, yPos, -0.008 * S]);
      return pts;
    };

    const hoopRadii = [];
    const hoopYs = [];
    for (let h = 0; h < hoopCount; h++) {
      const u = h / (hoopCount - 1);
      const hy = L.cageStartY + u * cageSpanH;
      const rHoop = h === 0 ? L.rCage * 1.12 : L.rCage;
      hoopYs.push(hy);
      hoopRadii.push(rHoop);
      const pts = hoopArcPts(hy, rHoop);
      const hoopGeo = makeTaperedTube(pts, L.hoopThick * 0.55, {
        tubularSeg: lodSeg(22, 14),
        radialSeg: 6,
        profile: 'strap',
        aspect: 1.9,
        normalHint: [0, 1, 0],
        capEnds: true
      });
      const hoopMesh = markNamedPart(makeMesh(`safety_cage_hoop_${h + 1}`, hoopGeo, matPrimary));
      animGroup.add(hoopMesh);
      cageMeshes.push(hoopMesh);
      hoopGeo.dispose();
    }

    // 5 Vertical Cage Guard Straps bridging bottom flared hoop to top hoop
    const strapAnglesDeg = [-64, -32, 0, 32, 64];
    const zCenterStd = L.railD * 0.5 + L.rCage * 0.62;
    const zCenterFlare = L.railD * 0.5 + (L.rCage * 1.12) * 0.62;
    for (const [sIdx, deg] of strapAnglesDeg.entries()) {
      const rad = (deg * Math.PI) / 180;
      const rOuterStd = L.rCage + L.hoopThick * 0.55;
      const rOuterFlare = L.rCage * 1.12 + L.hoopThick * 0.55;
      const pBot = [Math.sin(rad) * rOuterFlare, L.cageStartY - 0.015 * S, zCenterFlare + Math.cos(rad) * rOuterFlare];
      const pMid = [Math.sin(rad) * rOuterStd, hoopYs[1] || (L.cageStartY + 0.5 * S), zCenterStd + Math.cos(rad) * rOuterStd];
      const pTop = [Math.sin(rad) * rOuterStd, L.cageEndY + 0.015 * S, zCenterStd + Math.cos(rad) * rOuterStd];
      const strapGeo = makeTaperedTube([pBot, pMid, pTop], 0.013 * S, {
        tubularSeg: lodSeg(12, 8),
        radialSeg: 6,
        profile: 'strap',
        aspect: 1.8,
        normalHint: [Math.sin(rad), 0, Math.cos(rad)],
        capEnds: true
      });
      const strapMesh = makeMesh(`cage_guard_strap_${sIdx + 1}`, strapGeo, matSteel);
      animGroup.add(strapMesh);
      cageMeshes.push(strapMesh);
      strapGeo.dispose();
    }
  } else {
    // Open-ladder fall-arrest center safety rail (distinct non-cage industrial silhouette)
    const arrestRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.ladderH - 0.28 * S, 0.026 * S, 0.006 * S, 1, 2.8));
    const arrestRail = markNamedPart(makeMesh('fall_arrest_center_rail', arrestRailGeo, matDark));
    arrestRail.position.set(0, 0.24 * S + (L.ladderH - 0.28 * S) * 0.5, -0.014 * S);
    animGroup.add(arrestRail);
    arrestRailGeo.dispose();
  }

  // --- Hero Asymmetry: Left-Side Conduit Pipe + Junction Box & Right-Top Warning Beacon ---
  const conduitX = L.railHalfW + L.railW * 0.5 + 0.018 * S;
  const conduitPts = [
    [conduitX, L.basePlateH, -0.025 * S],
    [conduitX, L.ladderH * 0.52, -0.025 * S],
    [conduitX, L.ladderH - 0.12 * S, -0.025 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, { tubularSeg: 10, radialSeg: 8, capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('side_conduit_pipe', conduitGeo, matDark));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.14 * S, 0.085 * S, 0.010 * S, 2, smoothVal));
  const jBox = markNamedPart(makeMesh('conduit_junction_box', jBoxGeo, matSteel));
  jBox.position.set(conduitX + 0.015 * S, L.gateCenterY + 0.12 * S, -0.025 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  // Top-right industrial beacon mast & lamp assembly
  const beaconX = -L.railHalfW - L.railW * 0.5 - 0.075 * S;
  const beaconY = L.ladderH + 0.14 * S;
  const beaconArm = makeStrutBetween(
    'beacon_mount_arm',
    [-L.railHalfW, beaconY - 0.06 * S, 0],
    [beaconX, beaconY - 0.06 * S, 0.01 * S],
    0.016 * S, matDark, { embed: 0.015 * S, parent: animGroup }
  );
  markNamedPart(beaconArm);

  const beaconBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 1.12, 0],
    [L.rBeacon * 1.12, 0.028 * S],
    [L.rBeacon * 0.96, 0.048 * S],
    [0, 0.048 * S]
  ], lodSeg(14, 10));
  const beaconBase = markNamedPart(makeMesh('beacon_housing_base', beaconBaseGeo, matDark));
  beaconBase.position.set(beaconX, beaconY - 0.06 * S, 0.01 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 0.62, 0],
    [L.rBeacon * 0.58, 0.065 * S],
    [L.rBeacon * 0.36, 0.095 * S],
    [0, 0.102 * S]
  ], lodSeg(12, 8));
  const beaconCore = markNamedPart(makeMesh('beacon_emissive_core', beaconCoreGeo, matBeaconCore, false));
  beaconCore.position.set(beaconX, beaconY - 0.018 * S, 0.01 * S);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconLensGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 0.92, 0],
    [L.rBeacon * 0.90, 0.082 * S],
    [L.rBeacon * 0.62, 0.128 * S],
    [0, 0.138 * S]
  ], lodSeg(14, 10));
  const beaconLens = makeMesh('beacon_glass_lens', beaconLensGeo, matBeaconGlass, false);
  beaconLens.position.set(beaconX, beaconY - 0.016 * S, 0.01 * S);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // --- Articulated Hinge Mechanism: Lockable Anti-Climb Security Gate ---
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.railHalfW - L.railW * 0.25, L.gateCenterY, L.gateHingeZ], {
    role: 'gate_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.75, 0] });

  const gatePanelGeo = makeRecessedPanel(L.gateW, L.gateH, L.gateD, 0.048 * S, 0.018 * S, 0.010 * S, { upAxis: '+z' });
  const gatePanel = markNamedPart(makeMesh('security_gate_panel', gatePanelGeo, matPrimary));
  gatePanel.position.set(L.gateW * 0.5, 0, L.gateD * 0.5);
  doorOffset.add(gatePanel);
  gatePanelGeo.dispose();

  // Twin hinge knuckles bridging gate to left stringer
  const knuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.072 * S, 8);
  for (const [kIdx, ky] of [[1, L.gateH * 0.34], [2, -L.gateH * 0.34]]) {
    const knuckle = makeMesh(`gate_hinge_knuckle_${kIdx}`, knuckleGeo, matDark);
    knuckle.position.set(0, ky, 0);
    doorOffset.add(knuckle);

    makeStrutBetween(
      `gate_hinge_bridge_${kIdx}`,
      [-L.railHalfW, L.gateCenterY + ky, 0],
      [-L.railHalfW - L.railW * 0.25, L.gateCenterY + ky, L.gateHingeZ],
      0.014 * S, matDark, { embed: 0.014 * S, parent: animGroup }
    );
  }
  knuckleGeo.dispose();

  // Right-side lock hasp & chunky brass padlock affordance
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.088 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const hasp = makeMesh('gate_lock_hasp', haspGeo, matDark);
  hasp.position.set(L.gateW - 0.012 * S, -0.02 * S, L.gateD + 0.006 * S);
  doorOffset.add(hasp);
  haspGeo.dispose();

  const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.074 * S, 0.032 * S, 0.009 * S, 2, 2.6));
  const padlockBody = markNamedPart(makeMesh('gate_padlock_body', padlockBodyGeo, matBrass));
  padlockBody.position.set(L.gateW + 0.004 * S, -0.068 * S, L.gateD + 0.020 * S);
  doorOffset.add(padlockBody);
  padlockBodyGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 14, Math.PI);
  const shackle = makeMesh('gate_padlock_shackle', shackleGeo, matSteel);
  shackle.position.set(L.gateW + 0.004 * S, -0.030 * S, L.gateD + 0.020 * S);
  doorOffset.add(shackle);
  shackleGeo.dispose();

  // Front hazard warning placard mounted cleanly inside the recessed gate face
  mountSurfaceDecal('gate_hazard_sign', gatePanel, matHazardDecal, [L.gateW * 0.78, L.gateH * 0.38], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.018 * S,
    surfaceOffset: 0.0045 * S,
    offsetUV: [0, L.gateH * 0.14],
    parent: doorOffset
  });

  boltGeo.dispose();

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('slot_1', animGroup, [0, 0.15 * S, L.railD * 0.5 + 0.25 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('interior_socket', doorOffset, [L.gateW * 0.5, 0, L.gateD + 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.ladderH, -L.standoffD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([animGroup], {
    name: 'col_ladder_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([gatePanel, padlockBody], {
    name: 'col_security_gate',
    type: 'box',
    parentNode: doorOffset,
    layer: 'mechanism'
  });
  if (cageMeshes.length > 0) {
    addAutoCollider(cageMeshes, {
      name: 'col_safety_cage',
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