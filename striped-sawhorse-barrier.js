// Asset: striped_sawhorse_barrier | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// A-frame striped roadwork sawhorse barricade with twin-rail option, flashing warning beacon, and weighted ballast sandbag.

export const meta = {
  id: 'striped_sawhorse_barrier',
  name: 'Striped Sawhorse Barrier',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'traffic_blocker', 'hazard_signifier', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['barrier', 'sawhorse', 'barricade', 'roadwork', 'construction', 'safety', 'signage', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    beacon_mount_l: 'Left top hinge yoke mount for warning beacon or safety flag',
    beacon_mount_r: 'Right top hinge yoke mount for auxiliary beacon or safety flag',
    top_stack: 'Center top carry handle anchor for clip-on signage or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_orange',
      options: ['hazard_orange', 'caution_yellow', 'municipal_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.10,
      max: 2.00,
      step: 0.10
    },
    railCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasBeaconAndBallast: {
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
      label: 'Highway Type-II Barricade',
      values: { colorway: 'hazard_orange', accentColor: '', barrierWidth: 1.50, railCount: 2, hasBeaconAndBallast: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single-Rail Horse',
      values: { colorway: 'caution_yellow', accentColor: '', barrierWidth: 1.10, railCount: 1, hasBeaconAndBallast: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Wide Roadblock',
      values: { colorway: 'hazard_orange', accentColor: '', barrierWidth: 2.00, railCount: 2, hasBeaconAndBallast: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Roadwork Beacon',
      values: { colorway: 'municipal_red', accentColor: '#FF9E2C', barrierWidth: 1.60, railCount: 2, hasBeaconAndBallast: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Single-Rail Beacon',
      values: { colorway: 'caution_yellow', accentColor: '#00E5FF', barrierWidth: 1.70, railCount: 1, hasBeaconAndBallast: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'traffic_safety_cone',
    'roadwork_warning_sign',
    'portable_floodlight_stand',
    'concrete_jersey_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_orange', 'caution_yellow', 'municipal_red'], 'hazard_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierWidth = clamp(options.barrierWidth, 1.10, 2.00, 1.50);
  const railCount = clampInt(options.railCount, 1, 2, 2);
  const hasBeaconAndBallast = options.hasBeaconAndBallast !== undefined ? Boolean(options.hasBeaconAndBallast) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrierWidth, railCount, hasBeaconAndBallast, nightMode, scale: scaleVal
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
    hazard_orange: {
      board: '#E8E3D8',
      stripeA: '#F26419',
      stripeB: '#F6F4EE',
      steel: '#AEB8C4',
      hardware: '#383F48',
      rubber: '#282C32',
      burlap: '#B89B72',
      beaconBody: '#E8A825',
      glow: '#FF9E2C',
      stencil: 'ROAD WORK'
    },
    caution_yellow: {
      board: '#E8C52E',
      stripeA: '#F0B917',
      stripeB: '#262A30',
      steel: '#9EA8B5',
      hardware: '#333942',
      rubber: '#24282E',
      burlap: '#AD9068',
      beaconBody: '#D9532F',
      glow: '#FFAE19',
      stencil: 'CAUTION'
    },
    municipal_red: {
      board: '#F0ECE4',
      stripeA: '#D6323A',
      stripeB: '#F7F7F5',
      steel: '#BCC5D0',
      hardware: '#363D47',
      rubber: '#252930',
      burlap: '#AE9575',
      beaconBody: '#D6323A',
      glow: '#FF4B3E',
      stencil: 'ROAD CLOSED'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boardW = barrierWidth * S;
  const totalH = 1.06 * S;
  const legSpanX = boardW * 0.72;
  const halfLegX = legSpanX * 0.5;
  const footPadH = 0.038 * S;
  const legStartY = footPadH * 0.65;
  const legTopY = totalH - 0.045 * S;
  const legFootZ = 0.34 * S;
  const legTopZ = 0.046 * S;
  const rLeg = 0.024 * S;
  const rSpreader = 0.015 * S;
  const rBallastBar = 0.019 * S;
  const rStay = 0.012 * S;
  const boardThick = 0.038 * S;
  const topBoardH = 0.24 * S;
  const topBoardY = totalH - 0.17 * S;
  const botBoardH = 0.19 * S;
  const botBoardY = totalH - 0.45 * S;
  const spreaderY = 0.22 * S;
  const stayY = 0.48 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, boardW, totalH, legSpanX, halfLegX, footPadH, legStartY, legTopY,
    legFootZ, legTopZ, rLeg, rSpreader, rBallastBar, rStay,
    boardThick, topBoardH, topBoardY, botBoardH, botBoardY, spreaderY, stayY,
    railCount, hasBeaconAndBallast
  });

  const zLegAt = (y) => {
    const u = (y - L.legStartY) / (L.legTopY - L.legStartY);
    return L.legFootZ + (L.legTopZ - L.legFootZ) * u;
  };

  const matBoard = makeMat('mat_barrier_board', 'primary_surface', {
    color: pal.board,
    roughness: 0.44,
    metalness: 0.04,
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_barrier_hardware', 'secondary_trim', {
    color: pal.hardware,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_barrier_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBurlap = makeMat('mat_barrier_burlap', 'cloth_accent', {
    color: pal.burlap,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matBeaconBody = makeMat('mat_beacon_body', 'primary_surface', {
    color: pal.beaconBody,
    roughness: 0.40,
    metalness: 0.08
  });
  const matBeaconLens = makeMat('mat_beacon_lens', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matReflector = makeMat('mat_barrier_reflector', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.15 : 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerMaterialEffect(matBeaconLens, {
    pulseHz: 1.5,
    pulseAmpRange: [0.35, 1.0]
  });

  const drawHazardBoard = (ctx2d, w, h, labelText) => {
    ctx2d.fillStyle = pal.stripeB;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(6, 6, w - 12, h - 12);
    ctx2d.clip();

    const stripeStep = 72;
    ctx2d.fillStyle = pal.stripeA;
    for (let x = -h; x < w + h; x += stripeStep * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeStep, h);
      ctx2d.lineTo(x + stripeStep + h * 0.72, 0);
      ctx2d.lineTo(x + h * 0.72, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = 'rgba(255,255,255,0.12)';
    ctx2d.fillRect(6, 6, w - 12, h * 0.18);
    ctx2d.restore();

    ctx2d.strokeStyle = pal.hardware;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);

    if (labelText) {
      const boxW = w * 0.42;
      const boxH = h * 0.44;
      const bx = (w - boxW) * 0.5;
      const by = (h - boxH) * 0.5;
      ctx2d.fillStyle = '#1E2228';
      ctx2d.fillRect(bx, by, boxW, boxH);
      ctx2d.strokeStyle = pal.stripeB;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(bx + 3, by + 3, boxW - 6, boxH - 6);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(labelText, w * 0.5, h * 0.5 + 1, boxW - 20);
    }
  };

  const matStripeTop = makeCanvasDecal('mat_stripe_top_decal', (ctx2d, w, h) => {
    drawHazardBoard(ctx2d, w, h, pal.stencil);
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.08 });

  const matStripeBot = makeCanvasDecal('mat_stripe_bot_decal', (ctx2d, w, h) => {
    drawHazardBoard(ctx2d, w, h, '');
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_orange;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrier_board) matByName.mat_barrier_board.color.set(p.board);
    if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
    if (matByName.mat_barrier_hardware) matByName.mat_barrier_hardware.color.set(p.hardware);
    if (matByName.mat_barrier_rubber) matByName.mat_barrier_rubber.color.set(p.rubber);
    if (matByName.mat_barrier_burlap) matByName.mat_barrier_burlap.color.set(p.burlap);
    if (matByName.mat_beacon_body) matByName.mat_beacon_body.color.set(p.beaconBody);
    if (matByName.mat_beacon_lens) {
      matByName.mat_beacon_lens.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_lens, gHex, 0.22);
      setNightEmissive(matByName.mat_beacon_lens, gHex, 1.85);
    }
    if (matByName.mat_barrier_reflector) {
      matByName.mat_barrier_reflector.color.set(gHex);
      setDayEmissive(matByName.mat_barrier_reflector, gHex, 0.08);
      setNightEmissive(matByName.mat_barrier_reflector, gHex, 1.15);
    }
  });

  // 1. A-frame rubber foot boots, tubular steel legs, hinge yokes, spreaders & scissor stays
  const footGeo = makeRoundedBox(0.088 * S, L.footPadH, 0.098 * S, 0.012 * S, 2, smooth, 0.86);
  const hingeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.068 * S, L.legTopZ * 2 + 0.064 * S, 0.012 * S, 2, smooth));
  const hingePinGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.092 * S, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const stayRivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);

  const zSpreader = zLegAt(L.spreaderY);
  const zStay = zLegAt(L.stayY);

  for (const sx of [-1, 1]) {
    const side = sx < 0 ? 'l' : 'r';
    const xLeg = sx * L.halfLegX;

    for (const sz of [-1, 1]) {
      const fb = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`foot_${fb}${side}`, footGeo, matRubber);
      foot.position.set(xLeg, L.footPadH * 0.5, sz * L.legFootZ);
      animGroup.add(foot);

      const leg = markNamedPart(makeStrutBetween(
        `leg_${fb}${side}`,
        [xLeg, L.legStartY, sz * L.legFootZ],
        [xLeg, L.legTopY, sz * L.legTopZ],
        L.rLeg,
        matSteel,
        { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
      ));
      leg.castShadow = true;
    }

    const hingeCap = markNamedPart(makeMesh(`hinge_cap_${side}`, hingeCapGeo, matHardware));
    hingeCap.position.set(xLeg, L.legTopY + 0.012 * S, 0);
    animGroup.add(hingeCap);

    const hingePin = makeMesh(`hinge_pin_${side}`, hingePinGeo, matSteel);
    hingePin.position.set(xLeg, L.legTopY + 0.012 * S, 0);
    animGroup.add(hingePin);

    makeStrutBetween(
      `spreader_${side}`,
      [xLeg, L.spreaderY, -zSpreader],
      [xLeg, L.spreaderY, zSpreader],
      L.rSpreader,
      matSteel,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    const stayX = xLeg + sx * (L.rLeg * 0.85);
    const stayMidY = L.stayY - 0.028 * S;
    makeStrutBetween(
      `stay_front_${side}`,
      [stayX, L.stayY, zStay],
      [stayX, stayMidY, 0],
      L.rStay,
      matHardware,
      { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `stay_back_${side}`,
      [stayX, L.stayY, -zStay],
      [stayX, stayMidY, 0],
      L.rStay,
      matHardware,
      { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );

    const stayRivet = makeMesh(`stay_rivet_${side}`, stayRivetGeo, matSteel);
    stayRivet.position.set(stayX + sx * 0.006 * S, stayMidY, 0);
    animGroup.add(stayRivet);
  }
  footGeo.dispose();
  hingeCapGeo.dispose();
  hingePinGeo.dispose();
  stayRivetGeo.dispose();

  // Top cross-tie rod, longitudinal lower ballast bar, and center carry loop
  markNamedPart(makeStrutBetween(
    'top_cross_tie',
    [-L.halfLegX, L.legTopY + 0.012 * S, 0],
    [L.halfLegX, L.legTopY + 0.012 * S, 0],
    0.016 * S,
    matSteel,
    { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
  ));

  markNamedPart(makeStrutBetween(
    'ballast_cross_bar',
    [-L.halfLegX, L.spreaderY, 0],
    [L.halfLegX, L.spreaderY, 0],
    L.rBallastBar,
    matHardware,
    { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
  ));

  const handlePts = [
    [-0.088 * S, L.legTopY + 0.008 * S, 0],
    [-0.082 * S, L.legTopY + 0.072 * S, 0],
    [0, L.legTopY + 0.084 * S, 0],
    [0.082 * S, L.legTopY + 0.072 * S, 0],
    [0.088 * S, L.legTopY + 0.008 * S, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.013 * S, 14, 8, { capEnds: true });
  const carryHandle = markNamedPart(makeMesh('carry_handle', handleGeo, matRubber));
  animGroup.add(carryHandle);
  handleGeo.dispose();

  // 2. Striped barricade boards (top rail always; bottom rail when railCount === 2)
  const boltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  const reflGeo = makeRoundedBox(0.022 * S, 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.6);

  const railSpecs = [
    { key: 'top', y: L.topBoardY, h: L.topBoardH, decalMat: matStripeTop }
  ];
  if (L.railCount >= 2) {
    railSpecs.push({ key: 'bot', y: L.botBoardY, h: L.botBoardH, decalMat: matStripeBot });
  }

  for (const rail of railSpecs) {
    const zLeg = zLegAt(rail.y);
    const zBoard = zLeg + L.rLeg + L.boardThick * 0.5 - 0.005 * S;
    const boardGeo = makeRoundedBox(L.boardW, rail.h, L.boardThick, 0.010 * S, 2, smooth);
    const endCapGeo = makeRoundedBox(0.038 * S, rail.h + 0.014 * S, L.boardThick + 0.012 * S, 0.008 * S, 1, 2.8);

    for (const sz of [1, -1]) {
      const fb = sz > 0 ? 'front' : 'back';
      const faceTag = sz > 0 ? '+z' : '-z';
      const boardMesh = markNamedPart(makeMesh(`board_${rail.key}_${fb}`, boardGeo, matBoard));
      boardMesh.position.set(0, rail.y, sz * zBoard);
      animGroup.add(boardMesh);

      mountSurfaceDecal(
        `decal_${rail.key}_${fb}`,
        boardMesh,
        rail.decalMat,
        [L.boardW * 0.90, rail.h * 0.84],
        { face: faceTag, surfaceOffset: 0.0045 * S, parent: animGroup }
      );

      for (const sx of [-1, 1]) {
        const side = sx < 0 ? 'l' : 'r';

        const endCap = makeMesh(`endcap_${rail.key}_${fb}_${side}`, endCapGeo, matRubber);
        endCap.position.set(sx * (L.boardW * 0.5 - 0.010 * S), rail.y, sz * zBoard);
        animGroup.add(endCap);

        const refl = makeMesh(`reflector_${rail.key}_${fb}_${side}`, reflGeo, matReflector, false);
        refl.position.set(
          sx * (L.boardW * 0.5 - 0.010 * S),
          rail.y,
          sz * (zBoard + (L.boardThick + 0.012 * S) * 0.5 + 0.003 * S)
        );
        animGroup.add(refl);

        const clampMesh = makeMesh(`clamp_${rail.key}_${fb}_${side}`, clampGeo, matHardware);
        clampMesh.position.set(sx * L.halfLegX, rail.y, sz * zLeg);
        animGroup.add(clampMesh);

        for (const [bi, byOff] of [[1, rail.h * 0.28], [2, -rail.h * 0.28]]) {
          const bolt = makeMesh(`bolt_${rail.key}_${fb}_${side}_${bi}`, boltGeo, matSteel);
          bolt.position.set(
            sx * L.halfLegX,
            rail.y + byOff,
            sz * (zBoard + L.boardThick * 0.5 + 0.004 * S)
          );
          animGroup.add(bolt);
        }
      }
    }
    boardGeo.dispose();
    endCapGeo.dispose();
  }
  boltGeo.dispose();
  clampGeo.dispose();
  reflGeo.dispose();

  // 3. Optional flashing warning beacon (left top yoke) & draped burlap ballast sandbag (right lower bar)
  if (L.hasBeaconAndBallast) {
    const bx = -L.halfLegX;
    const bBaseY = L.legTopY + 0.042 * S;

    const beaconFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.022 * S, 0.092 * S, 0.006 * S, 1, 2.8));
    const beaconFoot = makeMesh('beacon_mount_plate', beaconFootGeo, matHardware);
    beaconFoot.position.set(bx, bBaseY + 0.005 * S, 0);
    animGroup.add(beaconFoot);
    beaconFootGeo.dispose();

    const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.106 * S, 0.088 * S, 0.014 * S, 2, smooth));
    const battBox = markNamedPart(makeMesh('beacon_battery_box', battGeo, matBeaconBody));
    battBox.position.set(bx, bBaseY + 0.064 * S, 0);
    animGroup.add(battBox);
    battGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, 0],
      [0.052 * S, 0],
      [0.052 * S, 0.022 * S],
      [0.044 * S, 0.032 * S],
      [0, 0.032 * S]
    ], 16);
    const beaconCollar = makeMesh('beacon_collar', collarGeo, matHardware);
    beaconCollar.position.set(bx, bBaseY + 0.112 * S, 0);
    animGroup.add(beaconCollar);
    collarGeo.dispose();

    const lensGeo = makeLatheProfile([
      [0, 0],
      [0.048 * S, 0],
      [0.054 * S, 0.028 * S],
      [0.049 * S, 0.046 * S],
      [0.054 * S, 0.064 * S],
      [0.049 * S, 0.082 * S],
      [0.044 * S, 0.104 * S],
      [0.028 * S, 0.120 * S],
      [0, 0.124 * S]
    ], 18);
    const beaconLens = markNamedPart(makeMesh('beacon_lens', lensGeo, matBeaconLens, false));
    beaconLens.position.set(bx, bBaseY + 0.138 * S, 0);
    animGroup.add(beaconLens);
    lensGeo.dispose();

    const guardCapGeo = makeLatheProfile([
      [0, 0],
      [0.044 * S, 0],
      [0.040 * S, 0.016 * S],
      [0, 0.020 * S]
    ], 16);
    const guardCap = makeMesh('beacon_guard_cap', guardCapGeo, matHardware);
    guardCap.position.set(bx, bBaseY + 0.258 * S, 0);
    animGroup.add(guardCap);
    guardCapGeo.dispose();

    for (const gx of [-1, 1]) {
      makeStrutBetween(
        `beacon_guard_rib_${gx < 0 ? 'l' : 'r'}`,
        [bx + gx * 0.052 * S, bBaseY + 0.128 * S, 0],
        [bx + gx * 0.040 * S, bBaseY + 0.264 * S, 0],
        0.007 * S,
        matHardware,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const sxBag = L.halfLegX * 0.36;
    const bagGeo = makeSmoothBlob(0.112 * S, {
      wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.8,
      scaleX: 1.55, scaleY: 0.62, scaleZ: 0.94, seed: 19
    });
    const sandbag = markNamedPart(makeMesh('ballast_sandbag', bagGeo, matBurlap));
    sandbag.position.set(sxBag, L.spreaderY + 0.046 * S, 0);
    sandbag.rotation.set(0.04, -0.10, -0.05);
    animGroup.add(sandbag);
    bagGeo.dispose();

    const tieGeo = new THREE.TorusGeometry(0.036 * S, 0.011 * S, 8, 12);
    tieGeo.rotateY(Math.PI * 0.5);
    const bagTie = makeMesh('sandbag_tie', tieGeo, matHardware);
    bagTie.position.set(sxBag + 0.165 * S, L.spreaderY + 0.042 * S, 0.014 * S);
    animGroup.add(bagTie);
    tieGeo.dispose();

    const earGeo = makeSmoothBlob(0.046 * S, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2,
      scaleX: 1.15, scaleY: 0.72, scaleZ: 0.85, seed: 31
    });
    const bagEar = makeMesh('sandbag_ear', earGeo, matBurlap);
    bagEar.position.set(sxBag + 0.205 * S, L.spreaderY + 0.044 * S, 0.018 * S);
    animGroup.add(bagEar);
    earGeo.dispose();
  }

  // 4. Sockets & analytical collider
  addSocket('beacon_mount_l', animGroup, [-L.halfLegX, L.legTopY + 0.046 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('beacon_mount_r', animGroup, [L.halfLegX, L.legTopY + 0.046 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.legTopY + 0.086 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_barrier_body',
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