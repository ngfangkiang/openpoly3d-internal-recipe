// Asset: striped_sawhorse_barricade | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Type I/II folding A-frame sawhorse roadblock with reflective hazard stripes, beacons & ballast sandbags.
// Rig: static_diorama | Align: bottom-only | 5-tier PBR roughness ladder & day/night beacon emissives.

export const meta = {
  id: 'striped_sawhorse_barricade',
  name: 'Striped Sawhorse Barricade',
  pack: 'signage_billboard',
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
  affordances: ['placeable_floor', 'road_barrier', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['barricade', 'sawhorse', 'construction', 'roadblock', 'hazard', 'signage', 'street'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center top rail anchor for stacking warning cones, lanterns, or status markers',
    snap_left: 'Left end alignment point (+X) for chaining adjacent barricades',
    snap_right: 'Right end alignment point (-X) for chaining adjacent barricades'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_amber',
      options: ['hazard_amber', 'caution_yellow', 'municipal_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barricadeWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.90,
      max: 1.80,
      step: 0.10
    },
    railCount: {
      type: 'select',
      group: 'structure',
      default: 'double',
      options: ['single', 'double']
    },
    hasBeacons: {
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
      label: 'Type II Hazard Barricade',
      values: { colorway: 'hazard_amber', accentColor: '', barricadeWidth: 1.28, railCount: 'double', hasBeacons: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single-Rail Barrier',
      values: { colorway: 'caution_yellow', accentColor: '', barricadeWidth: 0.90, railCount: 'single', hasBeacons: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Municipal Roadblock',
      values: { colorway: 'municipal_red', accentColor: '', barricadeWidth: 1.80, railCount: 'double', hasBeacons: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Flasher Barricade',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', barricadeWidth: 1.38, railCount: 'double', hasBeacons: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Single-Rail Beacon Barrier',
      values: { colorway: 'caution_yellow', accentColor: '#00E5FF', barricadeWidth: 1.15, railCount: 'single', hasBeacons: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'reflective_traffic_cone',
    'portable_worksite_floodlight',
    'road_work_ahead_sign',
    'concrete_jersey_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, sat, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_amber', 'caution_yellow', 'municipal_red'], 'hazard_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barricadeWidth = clamp(options.barricadeWidth, 0.90, 1.80, 1.28);
  const railCount = pick(options.railCount, ['single', 'double'], 'double');
  const hasBeacons = options.hasBeacons !== undefined ? Boolean(options.hasBeacons) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barricadeWidth, railCount, hasBeacons, nightMode, scale: scaleVal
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
    hazard_amber: {
      board: '#F3ECE0',
      stripeA: '#E85D1A',
      stripeB: '#F7F4EC',
      frame: '#4B5563',
      hardware: '#B8C4D0',
      rubber: '#262A30',
      sandbag: '#B89B72',
      cord: '#6B4F32',
      beacon: '#FF9E2C',
      badgeText: 'CAUTION'
    },
    caution_yellow: {
      board: '#F2C929',
      stripeA: '#F5C419',
      stripeB: '#25282E',
      frame: '#3A414A',
      hardware: '#C2CCD6',
      rubber: '#202328',
      sandbag: '#A98E68',
      cord: '#5C442B',
      beacon: '#FFB300',
      badgeText: 'KEEP OUT'
    },
    municipal_red: {
      board: '#F4F2EE',
      stripeA: '#D62D3B',
      stripeB: '#FAF8F5',
      frame: '#6E7A88',
      hardware: '#CED7E0',
      rubber: '#282C33',
      sandbag: '#BAA27E',
      cord: '#695038',
      beacon: '#FF4B3A',
      badgeText: 'ROAD CLOSED'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_amber;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.4;
  const barricadeW = barricadeWidth * S;
  const barricadeH = 0.98 * S;
  const legSpanX = barricadeW * 0.74;
  const legHalfX = legSpanX * 0.5;
  const footH = 0.036 * S;
  const footHalfZ = 0.28 * S;
  const topApexY = barricadeH;
  const topApexHalfZ = 0.044 * S;
  const legW = 0.048 * S;
  const legD = 0.040 * S;
  const legY0 = footH * 0.75;
  const legY1 = topApexY - 0.024 * S;
  const legDz = footHalfZ - topApexHalfZ;
  const legDy = legY1 - legY0;
  const legLen = Math.hypot(legDz, legDy);
  const legTiltX = Math.atan2(legDz, legDy);
  const boardD = 0.034 * S;
  const upperBoardH = 0.23 * S;
  const upperBoardY = 0.80 * S;
  const lowerBoardH = 0.145 * S;
  const lowerBoardY = 0.48 * S;
  const spreaderY = 0.36 * S;
  const ballastBarY = 0.145 * S;
  const isDouble = railCount === 'double';

  const L = strictLayout({
    S, smooth, barricadeW, barricadeH, legSpanX, legHalfX,
    footH, footHalfZ, topApexY, topApexHalfZ, legW, legD,
    legY0, legY1, legDz, legDy, legLen, legTiltX,
    boardD, upperBoardH, upperBoardY, lowerBoardH, lowerBoardY,
    spreaderY, ballastBarY, isDouble, hasBeacons
  });

  const evalLegZ = (y) => {
    const t = sat((y - L.legY0) / L.legDy);
    return L.footHalfZ + (L.topApexHalfZ - L.footHalfZ) * t;
  };

  const matBoard = makeMat('mat_barricade_board', 'primary_surface', {
    color: pal.board, roughness: 0.44, metalness: 0.08, weathering: 'subtle'
  });
  const matFrame = makeMat('mat_barricade_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matHardware = makeMat('mat_barricade_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_barricade_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matSandbag = makeMat('mat_barricade_sandbag', 'cloth_accent', {
    color: pal.sandbag, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'woven_basket'
  });
  const matCord = makeMat('mat_barricade_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.82, metalness: 0.02
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#FFF4E0', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });

  const drawStripeCanvas = (ctx2d, w, h, withBadge) => {
    ctx2d.fillStyle = pal.stripeB;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(6, 6, w - 12, h - 12);
    ctx2d.clip();

    const stripeW = Math.round(h * 0.52);
    ctx2d.fillStyle = pal.stripeA;
    for (let x = -h * 2; x < w + h * 2; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h, 0);
      ctx2d.lineTo(x + h, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = 'rgba(255,255,255,0.10)';
    for (let y = 10; y < h - 10; y += 14) {
      for (let x = 10; x < w - 10; x += 22) {
        ctx2d.fillRect(x, y, 4, 4);
      }
    }
    ctx2d.restore();

    ctx2d.strokeStyle = '#252930';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);

    if (withBadge) {
      const bw = Math.round(w * 0.34);
      const bh = Math.round(h * 0.44);
      const bx = Math.round((w - bw) * 0.5);
      const by = Math.round((h - bh) * 0.5);
      ctx2d.fillStyle = '#1E2228';
      ctx2d.fillRect(bx, by, bw, bh);
      ctx2d.strokeStyle = '#F7F4EC';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(bx + 3, by + 3, bw - 6, bh - 6);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(pal.badgeText, w * 0.5, h * 0.5 + 1, bw - 20);
    }
  };

  const matUpperStripeDecal = makeCanvasDecal('mat_upper_stripe_decal', (ctx2d, w, h) => {
    drawStripeCanvas(ctx2d, w, h, true);
  }, {
    width: 512, height: 128, roughness: 0.32, metalness: 0.14, transparent: false,
    dayEmissive: pal.stripeA, dayEmissiveIntensity: 0.0,
    nightEmissive: pal.stripeA, nightEmissiveIntensity: 0.14
  });

  const matLowerStripeDecal = makeCanvasDecal('mat_lower_stripe_decal', (ctx2d, w, h) => {
    drawStripeCanvas(ctx2d, w, h, false);
  }, {
    width: 512, height: 96, roughness: 0.32, metalness: 0.14, transparent: false,
    dayEmissive: pal.stripeA, dayEmissiveIntensity: 0.0,
    nightEmissive: pal.stripeA, nightEmissiveIntensity: 0.12
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barricade_board) matByName.mat_barricade_board.color.set(p.board);
    if (matByName.mat_barricade_frame) matByName.mat_barricade_frame.color.set(p.frame);
    if (matByName.mat_barricade_hardware) matByName.mat_barricade_hardware.color.set(p.hardware);
    if (matByName.mat_barricade_rubber) matByName.mat_barricade_rubber.color.set(p.rubber);
    if (matByName.mat_barricade_sandbag) matByName.mat_barricade_sandbag.color.set(p.sandbag);
    if (matByName.mat_barricade_cord) matByName.mat_barricade_cord.color.set(p.cord);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.55);
    }
    if (matByName.mat_upper_stripe_decal) {
      setDayEmissive(matByName.mat_upper_stripe_decal, p.stripeA, 0.0);
      setNightEmissive(matByName.mat_upper_stripe_decal, p.stripeA, 0.14);
    }
    if (matByName.mat_lower_stripe_decal) {
      setDayEmissive(matByName.mat_lower_stripe_decal, p.stripeA, 0.0);
      setNightEmissive(matByName.mat_lower_stripe_decal, p.stripeA, 0.12);
    }
  });

  // 1. A-frame rubber feet, slanted steel legs, top hinge gussets & side braces
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH, 0.112 * S, 0.012 * S, 2, L.smooth));
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legLen, L.legD, 0.010 * S, 2, L.smooth));
  const hingeGussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.072 * S, -0.056 * S],
      [0.072 * S, -0.056 * S],
      [0.052 * S, 0.036 * S],
      [-0.052 * S, 0.036 * S]
    ],
    L.legW + 0.028 * S,
    0.007 * S,
    { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const rPin = 0.013 * S;
  const hingePinGeo = new THREE.CylinderGeometry(rPin, rPin, L.legW + 0.054 * S, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xLeg = sx * L.legHalfX;

    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`barricade_foot_${sideTag}_${fbTag}`, footGeo, matRubber);
      foot.position.set(xLeg, L.footH * 0.5, sz * L.footHalfZ);
      animGroup.add(foot);

      const leg = markNamedPart(makeMesh(`barricade_leg_${sideTag}_${fbTag}`, legGeo, matFrame));
      leg.position.set(xLeg, (L.legY0 + L.legY1) * 0.5, sz * (L.footHalfZ + L.topApexHalfZ) * 0.5);
      leg.rotation.x = -sz * L.legTiltX;
      animGroup.add(leg);
    }

    const gusset = markNamedPart(makeMesh(`barricade_hinge_${sideTag}`, hingeGussetGeo, matFrame));
    gusset.position.set(xLeg, L.topApexY - 0.024 * S, 0);
    animGroup.add(gusset);

    const pin = makeMesh(`barricade_hinge_pin_${sideTag}`, hingePinGeo, matHardware);
    pin.position.set(xLeg, L.topApexY - 0.018 * S, 0);
    animGroup.add(pin);

    // Side folding scissor spreader bar
    const zSpread = evalLegZ(L.spreaderY);
    const xSpread = xLeg + sx * (L.legW * 0.5 + 0.014 * S);
    const spreader = makeStrutBetween(
      `barricade_spreader_${sideTag}`,
      [xSpread, L.spreaderY, -zSpread],
      [xSpread, L.spreaderY, zSpread],
      0.011 * S,
      matHardware,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    spreader.castShadow = true;

    const spreaderKnuckle = makeMesh(`barricade_spreader_knuckle_${sideTag}`, rivetGeo, matFrame);
    spreaderKnuckle.position.set(xSpread, L.spreaderY, 0);
    animGroup.add(spreaderKnuckle);

    // Lower ballast stabilizer bar connecting front & back legs
    const zBallast = evalLegZ(L.ballastBarY);
    const rBallastBar = 0.016 * S;
    makeStrutBetween(
      `barricade_ballast_bar_${sideTag}`,
      [xLeg, L.ballastBarY, -zBallast],
      [xLeg, L.ballastBarY, zBallast],
      rBallastBar,
      matFrame,
      { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
  }
  footGeo.dispose();
  legGeo.dispose();
  hingeGussetGeo.dispose();
  hingePinGeo.dispose();

  // Top horizontal carry/beacon cross-beam joining left & right apex gussets
  const topBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legSpanX + 0.04 * S, 0.038 * S, 0.064 * S, 0.009 * S, 2, L.smooth));
  const topBar = markNamedPart(makeMesh('barricade_top_rail', topBarGeo, matFrame));
  topBar.position.set(0, L.topApexY + 0.004 * S, 0);
  animGroup.add(topBar);
  topBarGeo.dispose();

  // 2. Primary Striped Crossboards (Front & Back) + Standoff Brackets + Carriage Bolts
  const mountCrossboardPair = (tierName, boardY, boardH, decalMat) => {
    const zLegBot = evalLegZ(boardY - boardH * 0.5);
    const zBackFace = zLegBot + L.legD * 0.54 + 0.008 * S;
    const zBoardCenter = zBackFace + L.boardD * 0.5;
    const zLegMid = evalLegZ(boardY);
    const bracketD = Math.max(0.024 * S, (zBackFace - zLegMid) + 0.024 * S);

    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barricadeW, boardH, L.boardD, 0.008 * S, 2, L.smooth));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.026 * S, boardH * 0.62, bracketD, 0.006 * S, 1, 2.8));

    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'front' : 'back';
      const boardMesh = markNamedPart(makeMesh(`barricade_${tierName}_board_${fbTag}`, boardGeo, matBoard));
      boardMesh.position.set(0, boardY, sz * zBoardCenter);
      animGroup.add(boardMesh);

      mountSurfaceDecal(
        `barricade_${tierName}_stripe_${fbTag}`,
        boardMesh,
        decalMat,
        [L.barricadeW - 0.022 * S, boardH - 0.018 * S],
        {
          face: sz > 0 ? '+z' : '-z',
          surfaceOffset: 0.0045 * S,
          parent: animGroup
        }
      );

      for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const bracket = makeMesh(`barricade_${tierName}_bracket_${fbTag}_${sideTag}`, bracketGeo, matFrame);
        bracket.position.set(sx * L.legHalfX, boardY, sz * (zLegMid + bracketD * 0.42));
        animGroup.add(bracket);

        for (const byOff of [-boardH * 0.24, boardH * 0.24]) {
          const bolt = makeMesh(
            `barricade_${tierName}_bolt_${fbTag}_${sideTag}_${byOff > 0 ? 't' : 'b'}`,
            rivetGeo,
            matHardware
          );
          bolt.position.set(sx * L.legHalfX, boardY + byOff, sz * (zBoardCenter + L.boardD * 0.5 + 0.003 * S));
          animGroup.add(bolt);
        }
      }
    }
    boardGeo.dispose();
    bracketGeo.dispose();
  };

  mountCrossboardPair('upper', L.upperBoardY, L.upperBoardH, matUpperStripeDecal);
  if (L.isDouble) {
    mountCrossboardPair('lower', L.lowerBoardY, L.lowerBoardH, matLowerStripeDecal);
  }

  // 3. Sculpted Canvas Ballast Sandbags (Asymmetric 2-left / 1-right resting on lower ballast bars)
  const sandbagGeo = makeSmoothBlob(0.095 * S, {
    wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.6, scaleX: 1.55, scaleY: 0.62, scaleZ: 0.96, seed: 19
  });
  const tieCordGeo = new THREE.TorusGeometry(0.044 * S, 0.009 * S, 8, 12);
  tieCordGeo.rotateY(Math.PI * 0.5);

  const sandbagSpecs = [
    { name: 'sandbag_l_1', x: L.legHalfX, y: L.ballastBarY + 0.046 * S, z: 0.075 * S, rotY: 0.08, rotZ: (rand() - 0.5) * 0.08 },
    { name: 'sandbag_l_2', x: L.legHalfX, y: L.ballastBarY + 0.046 * S, z: -0.078 * S, rotY: -0.10, rotZ: (rand() - 0.5) * 0.08 },
    { name: 'sandbag_r_1', x: -L.legHalfX, y: L.ballastBarY + 0.046 * S, z: 0.015 * S, rotY: 0.12, rotZ: (rand() - 0.5) * 0.08 }
  ];
  for (const sb of sandbagSpecs) {
    const bag = markNamedPart(makeMesh(sb.name, sandbagGeo, matSandbag));
    bag.position.set(sb.x, sb.y, sb.z);
    bag.rotation.set(0, sb.rotY, sb.rotZ);
    animGroup.add(bag);

    const cord = makeMesh(`${sb.name}_cord`, tieCordGeo, matCord);
    cord.position.set(sb.x + (sb.x > 0 ? 0.095 : -0.095) * S, sb.y + 0.004 * S, sb.z);
    cord.rotation.y = sb.rotY;
    animGroup.add(cord);
  }
  sandbagGeo.dispose();
  tieCordGeo.dispose();

  // Asymmetric side inspection tag clipped to the right spreader bar
  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.078 * S, 0.056 * S, 0.004 * S, 1, 2.6));
  const sideTagMesh = makeMesh('barricade_inspect_tag', tagGeo, matHardware);
  sideTagMesh.position.set(-(L.legHalfX + L.legW * 0.5 + 0.022 * S), L.spreaderY - 0.036 * S, 0.075 * S);
  sideTagMesh.rotation.z = 0.09;
  animGroup.add(sideTagMesh);
  tagGeo.dispose();

  // 4. Dual Top-Mounted Flashing Warning Beacons (Optional Structure Knob)
  if (L.hasBeacons) {
    const beaconBaseY = L.topApexY + 0.023 * S;
    const beaconOffsetX = Math.min(L.legHalfX * 0.78, L.barricadeW * 0.34);
    const boxW = 0.108 * S;
    const boxH = 0.092 * S;
    const boxD = 0.082 * S;
    const rBeaconLens = 0.052 * S;

    const beaconBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(boxW, boxH, boxD, 0.012 * S, 2, L.smooth));
    const bezelGeo = new THREE.TorusGeometry(rBeaconLens, 0.012 * S, 10, 20);
    const coreGeo = new THREE.CylinderGeometry(rBeaconLens * 0.88, rBeaconLens * 0.88, 0.044 * S, 18);
    coreGeo.rotateX(Math.PI * 0.5);
    const lensGlassGeo = new THREE.CylinderGeometry(rBeaconLens * 0.96, rBeaconLens * 0.96, 0.054 * S, 18);
    lensGlassGeo.rotateX(Math.PI * 0.5);
    const guardArchGeo = new THREE.TorusGeometry(rBeaconLens + 0.018 * S, 0.006 * S, 8, 16, Math.PI);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const bx = sx * beaconOffsetX;

      const batteryBox = markNamedPart(makeMesh(`beacon_box_${sideTag}`, beaconBoxGeo, matFrame));
      batteryBox.position.set(bx, beaconBaseY + boxH * 0.5 - 0.008 * S, 0);
      animGroup.add(batteryBox);

      const lensY = beaconBaseY + boxH + rBeaconLens * 0.76;

      const bezel = makeMesh(`beacon_bezel_${sideTag}`, bezelGeo, matRubber);
      bezel.position.set(bx, lensY, 0);
      animGroup.add(bezel);

      const core = markNamedPart(makeMesh(`beacon_core_${sideTag}`, coreGeo, matBeaconCore, false));
      core.position.set(bx, lensY, 0);
      animGroup.add(core);

      const glass = makeMesh(`beacon_glass_${sideTag}`, lensGlassGeo, matGlass, false);
      glass.position.set(bx, lensY, 0);
      animGroup.add(glass);

      const guard = makeMesh(`beacon_guard_${sideTag}`, guardArchGeo, matHardware);
      guard.position.set(bx, lensY, 0);
      animGroup.add(guard);

      const switchNub = makeMesh(`beacon_switch_${sideTag}`, rivetGeo, matHardware);
      switchNub.position.set(bx + sx * (boxW * 0.30), beaconBaseY + boxH - 0.002 * S, boxD * 0.34);
      animGroup.add(switchNub);
    }

    beaconBoxGeo.dispose();
    bezelGeo.dispose();
    coreGeo.dispose();
    lensGlassGeo.dispose();
    guardArchGeo.dispose();
  }

  rivetGeo.dispose();

  // 5. Standard Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.topApexY + 0.023 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('snap_left', animGroup, [L.barricadeW * 0.5, 0, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [-L.barricadeW * 0.5, 0, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_barricade_body',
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