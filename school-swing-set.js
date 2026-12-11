// Asset: school_swing_set | Pack: school_campus | OpenPoly3D V1.0 Recipe
// A-frame playground swing set with articulated pendulum seats, safety mat, campus plaque & solar finials.

export const meta = {
  id: 'school_swing_set',
  name: 'School Swing Set',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.9,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'sittable_swing', 'kinetic_pendulum', 'customizable_colorway'],
  sceneTags: ['school', 'campus', 'playground', 'swing', 'outdoor', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Primary left swing seat for a seated student or character',
    seat_point_2: 'Secondary right swing seat for a second seated student',
    seat_point_3: 'Optional third bay swing seat when 3-seat configuration is active'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'campus_primary',
      options: ['campus_primary', 'pastel_vinyl', 'timber_park']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    seatCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    hasSafetyKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -0.5,
      max: 0.5,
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Campus Twin Swing',
      values: { colorway: 'campus_primary', accentColor: '', seatCount: 2, hasSafetyKit: true, swingAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Frame',
      values: { colorway: 'pastel_vinyl', accentColor: '', seatCount: 2, hasSafetyKit: false, swingAngle: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 3-Bay Playground',
      values: { colorway: 'campus_primary', accentColor: '', seatCount: 3, hasSafetyKit: true, swingAngle: 0.3, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Lit 3-Bay',
      values: { colorway: 'pastel_vinyl', accentColor: '#FF9E2C', seatCount: 3, hasSafetyKit: true, swingAngle: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Timber Park Triple',
      values: { colorway: 'timber_park', accentColor: '#00E5FF', seatCount: 3, hasSafetyKit: false, swingAngle: -0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'school_playground_slide',
    'campus_park_bench',
    'school_seesaw_teeter',
    'campus_basketball_hoop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['campus_primary', 'pastel_vinyl', 'timber_park'], 'campus_primary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const seatCount = clampInt(options.seatCount, 2, 3, 2);
  const hasSafetyKit = options.hasSafetyKit !== undefined ? Boolean(options.hasSafetyKit) : true;
  const swingAngle = clamp(options.swingAngle, -0.5, 0.5, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, seatCount, hasSafetyKit, swingAngle, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    campus_primary: {
      frame: '#2F6FD6',
      trim: '#E8B030',
      seat: '#C93B4B',
      metal: '#B8C4D0',
      foot: '#6E7785',
      matBase: '#3A4654',
      matStripe: '#E8B030',
      glow: '#FF9E2C'
    },
    pastel_vinyl: {
      frame: '#49A69C',
      trim: '#F4A261',
      seat: '#E76F51',
      metal: '#C4CFD9',
      foot: '#7D8794',
      matBase: '#4A5568',
      matStripe: '#F4A261',
      glow: '#FFF2A6'
    },
    timber_park: {
      frame: '#8C5B34',
      trim: '#3B8C5A',
      seat: '#5A3A22',
      metal: '#9AA6B2',
      foot: '#68707A',
      matBase: '#3D5245',
      matStripe: '#D4A24C',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.campus_primary;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const beamY = 2.35 * S;
  const seatY = 0.48 * S;
  const footH = 0.085 * S;
  const footZ = 0.86 * S;
  const baySpan = 0.86 * S;
  const endMargin = 0.62 * S;
  const halfSpanX = ((seatCount - 1) * baySpan * 0.5) + endMargin;
  const splayX = 0.22 * S;
  const footX = halfSpanX + splayX;
  const tieY = 1.12 * S;
  const rBeam = 0.050 * S;
  const rLeg = 0.044 * S;
  const rTie = 0.028 * S;
  const rBrace = 0.024 * S;
  const rChain = 0.009 * S;
  const rGrip = 0.017 * S;
  const seatW = 0.44 * S;
  const seatD = 0.22 * S;
  const seatThick = 0.036 * S;
  const chainHalfW = 0.21 * S;
  const pivotY = beamY - rBeam - 0.018 * S;
  const dropLen = pivotY - seatY;
  const matW = halfSpanX * 1.88;
  const matD = 1.56 * S;
  const matH = 0.024 * S;

  const L = strictLayout({
    S, seatCount, hasSafetyKit, beamY, seatY, footH, footZ, baySpan, endMargin,
    halfSpanX, splayX, footX, tieY, rBeam, rLeg, rTie, rBrace, rChain, rGrip,
    seatW, seatD, seatThick, chainHalfW, pivotY, dropLen, matW, matD, matH
  });

  const frameMicro = colorway === 'timber_park' ? 'wood' : 'panel_lines';
  const matFrame = makeMat('mat_swing_frame', 'primary_surface', {
    color: pal.frame,
    roughness: colorway === 'timber_park' ? 0.72 : 0.44,
    metalness: colorway === 'timber_park' ? 0.02 : 0.10,
    microKind: frameMicro
  });
  const matTrim = makeMat('mat_swing_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.46,
    metalness: 0.05,
    microKind: 'rubber'
  });
  const matSeat = makeMat('mat_swing_seat', 'cloth_accent', {
    color: pal.seat,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_swing_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matFoot = makeMat('mat_swing_foot', 'stone_mineral', {
    color: pal.foot,
    roughness: 0.88,
    metalness: 0.02
  });
  const matPadBase = makeMat('mat_swing_pad_base', 'stone_mineral', {
    color: pal.matBase,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matPadStripe = makeMat('mat_swing_pad_stripe', 'secondary_trim', {
    color: pal.matStripe,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_swing_glass', 'glass_clear', {
    color: '#D8F0FF',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.42,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matGlow = makeMat('mat_swing_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.campus_primary;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_swing_frame) matByName.mat_swing_frame.color.set(p.frame);
    if (matByName.mat_swing_trim) matByName.mat_swing_trim.color.set(p.trim);
    if (matByName.mat_swing_seat) matByName.mat_swing_seat.color.set(p.seat);
    if (matByName.mat_swing_metal) matByName.mat_swing_metal.color.set(p.metal);
    if (matByName.mat_swing_foot) matByName.mat_swing_foot.color.set(p.foot);
    if (matByName.mat_swing_pad_base) matByName.mat_swing_pad_base.color.set(p.matBase);
    if (matByName.mat_swing_pad_stripe) matByName.mat_swing_pad_stripe.color.set(p.matStripe);
    if (matByName.mat_swing_glow) {
      matByName.mat_swing_glow.color.set(gHex);
      setDayEmissive(matByName.mat_swing_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_swing_glow, gHex, 1.45);
    }
  });

  // Top horizontal crossbar + end-cap ferrules
  const beamOverhang = 0.12 * S;
  const topBeam = markNamedPart(makeStrutBetween(
    'swing_top_beam',
    [-L.halfSpanX - beamOverhang, L.beamY, 0],
    [L.halfSpanX + beamOverhang, L.beamY, 0],
    L.rBeam,
    matFrame,
    { parent: animGroup, embed: 0, radialSeg: 14 }
  ));

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rBeam * 1.18, 0],
    [L.rBeam * 1.22, 0.025 * S],
    [L.rBeam * 0.92, 0.055 * S],
    [0, 0.068 * S]
  ], 12);
  const apexGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.17 * S, 0.18 * S, 0.024 * S, 2, roleProfile.smoothness));
  const footBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.footH, 0.20 * S, 0.018 * S, 2, 2.5));
  const footCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rLeg * 1.55, 0],
    [L.rLeg * 1.42, 0.032 * S],
    [L.rLeg * 1.18, 0.058 * S],
    [0, 0.058 * S]
  ], 10);
  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.022 * S, 6);

  const legBotY = L.footH * 0.65;
  const tieT = (L.tieY - legBotY) / (L.beamY - legBotY);
  const braceT = 0.78;
  const braceY = legBotY + (L.beamY - legBotY) * braceT;

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';

    // End cap on top beam
    const cap = makeMesh(`swing_beam_cap_${sTag}`, capGeo, matTrim);
    cap.position.set(sx * (L.halfSpanX + beamOverhang), L.beamY, 0);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(cap);

    // Cast apex T-housing
    const apex = markNamedPart(makeMesh(`swing_apex_${sTag}`, apexGeo, matTrim));
    apex.position.set(sx * L.halfSpanX, L.beamY, 0);
    animGroup.add(apex);

    // Apex bolts (front and back for 4-view detail)
    for (const sz of [-1, 1]) {
      const aBolt = makeMesh(`swing_apex_bolt_${sTag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      aBolt.rotation.x = Math.PI * 0.5;
      aBolt.position.set(sx * L.halfSpanX, L.beamY, sz * 0.092 * S);
      animGroup.add(aBolt);
    }

    // Front and rear A-frame legs + footings
    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const fx = sx * L.footX;
      const fz = sz * L.footZ;

      const foot = makeMesh(`swing_foot_${sTag}_${fTag}`, footBlockGeo, matFoot);
      foot.position.set(fx, L.footH * 0.5, fz);
      const collar = makeMesh(`swing_foot_collar_${sTag}_${fTag}`, footCollarGeo, matMetal);
      collar.position.set(fx, L.footH - 0.008 * S, fz);
      animGroup.add(foot, collar);

      for (const [bi, bxOff, bzOff] of [[1, -0.06, -0.06], [2, 0.06, -0.06], [3, -0.06, 0.06], [4, 0.06, 0.06]]) {
        const fBolt = makeMesh(`swing_foot_bolt_${sTag}_${fTag}_${bi}`, boltGeo, matMetal);
        fBolt.position.set(fx + bxOff * S, L.footH + 0.006 * S, fz + bzOff * S);
        animGroup.add(fBolt);
      }

      markNamedPart(makeStrutBetween(
        `swing_leg_${sTag}_${fTag}`,
        [fx, legBotY, fz],
        [sx * L.halfSpanX, L.beamY, 0],
        L.rLeg,
        matFrame,
        { parent: animGroup, embed: 0.025 * S, radialSeg: 12 }
      ));

      // Upper diagonal gusset brace from leg to top beam
      const bLegX = fx + (sx * L.halfSpanX - fx) * braceT;
      const bLegZ = fz * (1 - braceT);
      makeStrutBetween(
        `swing_gusset_${sTag}_${fTag}`,
        [bLegX, braceY, bLegZ],
        [sx * (L.halfSpanX - 0.34 * S), L.beamY, 0],
        L.rBrace,
        matTrim,
        { parent: animGroup, embed: 0.022 * S, radialSeg: 8 }
      );
    }

    // Horizontal A-frame side tie-bar
    const tieX = sx * (L.footX + (L.halfSpanX - L.footX) * tieT);
    const tieZ = L.footZ * (1 - tieT);
    markNamedPart(makeStrutBetween(
      `swing_tie_bar_${sTag}`,
      [tieX, L.tieY, -tieZ],
      [tieX, L.tieY, tieZ],
      L.rTie,
      matFrame,
      { parent: animGroup, embed: 0.028 * S, radialSeg: 10 }
    ));
  }
  capGeo.dispose();
  apexGeo.dispose();
  footBlockGeo.dispose();
  footCollarGeo.dispose();

  // Center overhead school crest badge on top beam (+Z and -Z faces)
  const crestFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.125 * S, 0.018 * S, 2, 2.4));
  const crestFrame = markNamedPart(makeMesh('swing_top_crest_housing', crestFrameGeo, matTrim));
  crestFrame.position.set(0, L.beamY + 0.02 * S, 0);
  animGroup.add(crestFrame);
  crestFrameGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_swing_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E3A5F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMPUS', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('PLAYGROUND', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.12 });

  mountSurfaceDecal('swing_crest_front', crestFrame, matCrestDecal, [0.22 * S, 0.11 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('swing_crest_back', crestFrame, matCrestDecal, [0.22 * S, 0.11 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Sculpted ergonomic contoured swing seat profile (extruded along X)
  const seatPts = [
    [-L.seatD * 0.50, 0.018 * S],
    [-L.seatD * 0.24, 0.004 * S],
    [0, 0.0],
    [L.seatD * 0.24, 0.004 * S],
    [L.seatD * 0.50, 0.018 * S],
    [L.seatD * 0.52, -0.012 * S],
    [L.seatD * 0.24, -L.seatThick + 0.002 * S],
    [0, -L.seatThick],
    [-L.seatD * 0.24, -L.seatThick + 0.002 * S],
    [-L.seatD * 0.52, -0.012 * S]
  ];
  const seatGeo = makeBeveledExtrude(seatPts, L.seatW, 0.008 * S, {
    axis: 'x',
    cornerRadius: 0.008 * S,
    bevelSegments: 2
  });
  const hangerCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.125 * S, 0.125 * S, 0.014 * S, 1, 2.6));
  const clevisRingGeo = new THREE.TorusGeometry(0.024 * S, 0.008 * S, 8, 12);
  const linkRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0055 * S, 6, 10);
  const gripSleeveGeo = makeLatheProfile([
    [0, 0],
    [L.rGrip * 0.85, 0],
    [L.rGrip, 0.03 * S],
    [L.rGrip * 0.96, 0.26 * S],
    [L.rGrip, 0.48 * S],
    [L.rGrip * 0.85, 0.52 * S],
    [0, 0.52 * S]
  ], 10);
  const seatBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, 0.16 * S, 0.006 * S, 1, 2.6));

  const phaseMultipliers = [1.0, -0.72, 0.45];

  for (let i = 0; i < seatCount; i++) {
    const bayNum = i + 1;
    const bx = (i - (seatCount - 1) * 0.5) * L.baySpan;
    const bayPhaseAngle = swingAngle * (phaseMultipliers[i] || 0.5);

    // Top-beam hanger collars + clevis rings
    for (const cx of [-1, 1]) {
      const cTag = cx > 0 ? 'l' : 'r';
      const hx = bx + cx * L.chainHalfW;
      const hCollar = makeMesh(`swing_${bayNum}_collar_${cTag}`, hangerCollarGeo, matMetal);
      hCollar.position.set(hx, L.beamY, 0);
      const clevis = makeMesh(`swing_${bayNum}_clevis_${cTag}`, clevisRingGeo, matMetal);
      clevis.position.set(hx, L.beamY - L.rBeam - 0.012 * S, 0);
      animGroup.add(hCollar, clevis);
    }

    // Articulated pendulum hinge pivot (Zeroed Rest Pose!)
    const swingPivot = markNamedPart(mountPivotAtLocal(`swing_${bayNum}_pivot`, animGroup, [bx, L.pivotY, 0], {
      role: 'swing_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-55, 55] },
      defaultOpenRatio: 0
    }));
    const swingOff = makeOffsetGroup(swingPivot, `swing_${bayNum}_offset`, { rot: [bayPhaseAngle, 0, 0] });

    // Chains, vinyl grip sleeves, and link accents
    const seatLocalY = -L.dropLen;
    for (const cx of [-1, 1]) {
      const cTag = cx > 0 ? 'l' : 'r';
      const chainX = cx * L.chainHalfW;

      makeStrutBetween(
        `swing_${bayNum}_chain_${cTag}`,
        [chainX, 0.01 * S, 0],
        [chainX, seatLocalY + 0.01 * S, 0],
        L.rChain,
        matMetal,
        { parent: swingOff, embed: 0.01 * S, radialSeg: 8 }
      );

      // Cushioned vinyl hand-grip sleeve above seat
      const grip = makeMesh(`swing_${bayNum}_grip_${cTag}`, gripSleeveGeo, matTrim);
      grip.position.set(chainX, seatLocalY + 0.06 * S, 0);
      swingOff.add(grip);

      // 4 decorative oversized chain links along upper span
      for (let li = 0; li < 4; li++) {
        const ly = -0.14 * S - li * 0.24 * S;
        const link = makeMesh(`swing_${bayNum}_link_${cTag}_${li + 1}`, linkRingGeo, matMetal);
        link.position.set(chainX, ly, 0);
        link.rotation.y = (li % 2 === 0) ? 0 : Math.PI * 0.5;
        swingOff.add(link);
      }

      // Side steel bracket plates + bolts gripping seat edges
      const bracket = makeMesh(`swing_${bayNum}_bracket_${cTag}`, seatBracketGeo, matMetal);
      bracket.position.set(cx * (L.seatW * 0.5 + 0.008 * S), seatLocalY + 0.006 * S, 0);
      swingOff.add(bracket);
    }

    // Contoured swing seat
    const seatMesh = markNamedPart(makeMesh(`swing_${bayNum}_seat`, seatGeo, matSeat));
    seatMesh.position.set(0, seatLocalY + 0.016 * S, 0);
    swingOff.add(seatMesh);

    const sockName = bayNum === 1 ? 'seat_point' : `seat_point_${bayNum}`;
    addSocket(sockName, swingOff, [0, seatLocalY + 0.022 * S, 0], [0, 0, 0], {
      accepts: ['character_rider', 'prop_small']
    });
  }
  seatGeo.dispose();
  hangerCollarGeo.dispose();
  clevisRingGeo.dispose();
  linkRingGeo.dispose();
  gripSleeveGeo.dispose();
  seatBracketGeo.dispose();

  // Optional Safety Kit: rubber impact mat, asymmetric campus safety plaque & solar post-top lanterns
  if (hasSafetyKit) {
    const padBase = markNamedPart(makeMesh(
      'swing_safety_mat',
      makeRoundedBox(L.matW, L.matH, L.matD, 0.012 * S, 2, 2.6),
      matPadBase
    ));
    padBase.position.set(0, L.matH * 0.5, 0);
    animGroup.add(padBase);

    // Front and rear high-visibility safety curb stripes (proud by 6mm, zero coplanar overlap)
    const stripeGeo = makeRoundedBox(L.matW - 0.14 * S, 0.008 * S, 0.075 * S, 0.003 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
      const stripe = makeMesh(`swing_mat_stripe_${sz > 0 ? 'f' : 'b'}`, stripeGeo, matPadStripe);
      stripe.position.set(0, L.matH + 0.004 * S, sz * (L.matD * 0.5 - 0.11 * S));
      animGroup.add(stripe);
    }
    stripeGeo.dispose();

    // Asymmetric campus safety signboard mounted outward on right A-frame front leg
    const signY = 1.28 * S;
    const signT = (signY - legBotY) / (L.beamY - legBotY);
    const signLegX = -L.footX + (L.footX - L.halfSpanX) * signT;
    const signLegZ = L.footZ * (1 - signT);
    const signCenterX = signLegX - 0.24 * S;

    makeStrutBetween(
      'swing_sign_arm_top',
      [signLegX, signY + 0.10 * S, signLegZ],
      [signCenterX + 0.12 * S, signY + 0.10 * S, signLegZ],
      0.014 * S,
      matMetal,
      { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
    );
    makeStrutBetween(
      'swing_sign_arm_bot',
      [signLegX, signY - 0.10 * S, signLegZ],
      [signCenterX + 0.12 * S, signY - 0.10 * S, signLegZ],
      0.014 * S,
      matMetal,
      { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
    );

    const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.44 * S, 0.030 * S, 0.012 * S, 2, 2.5));
    const signBoard = markNamedPart(makeMesh('swing_safety_sign', signBoardGeo, matTrim));
    signBoard.position.set(signCenterX, signY, signLegZ);
    animGroup.add(signBoard);
    signBoardGeo.dispose();

    const matRulesDecal = makeCanvasDecal('mat_swing_rules_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF8E8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#2F6FD6';
      ctx2d.fillRect(0, 0, w, 68);
      ctx2d.strokeStyle = '#2F6FD6';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PLAY SAFE', w * 0.5, 36, w - 28);
      ctx2d.fillStyle = '#222A35';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('1. SIT CENTERED', w * 0.5, 118, w - 34);
      ctx2d.fillText('2. HOLD CHAINS', w * 0.5, 166, w - 34);
      ctx2d.fillText('3. CLEAR ZONE', w * 0.5, 214, w - 34);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(40, 248, w - 80, 40);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('GRADES K-6', w * 0.5, 268, w - 92);
    }, { width: 256, height: 320, roughness: 0.42, metalness: 0.05 });

    mountSurfaceDecal('swing_sign_front_decal', signBoard, matRulesDecal, [0.30 * S, 0.37 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('swing_sign_back_decal', signBoard, matCrestDecal, [0.26 * S, 0.14 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Twin solar post-top safety lanterns atop A-frame apexes
    const lanternBaseGeo = makeLatheProfile([
      [0, 0],
      [0.058 * S, 0],
      [0.054 * S, 0.025 * S],
      [0.044 * S, 0.042 * S],
      [0, 0.042 * S]
    ], 10);
    const lanternCapGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.062 * S, 0.018 * S],
      [0.022 * S, 0.040 * S],
      [0, 0.044 * S]
    ], 10);
    const lanternDomeGeo = new THREE.CylinderGeometry(0.042 * S, 0.042 * S, 0.072 * S, 10);
    const lanternCoreGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);

    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const lx = sx * L.halfSpanX;
      const ly = L.beamY + 0.082 * S;

      const lBase = makeMesh(`swing_lantern_base_${sTag}`, lanternBaseGeo, matMetal);
      lBase.position.set(lx, ly, 0);
      const lDome = makeMesh(`swing_lantern_glass_${sTag}`, lanternDomeGeo, matGlass, false);
      lDome.position.set(lx, ly + 0.072 * S, 0);
      const lCore = makeMesh(`swing_lantern_led_${sTag}`, lanternCoreGeo, matGlow, false);
      lCore.position.set(lx, ly + 0.072 * S, 0);
      const lCap = makeMesh(`swing_lantern_cap_${sTag}`, lanternCapGeo, matTrim);
      lCap.position.set(lx, ly + 0.106 * S, 0);
      animGroup.add(lBase, lDome, lCore, lCap);
    }
    lanternBaseGeo.dispose();
    lanternCapGeo.dispose();
    lanternDomeGeo.dispose();
    lanternCoreGeo.dispose();
  }
  boltGeo.dispose();

  // Walk-under analytical colliders: left A-frame, right A-frame, and overhead beam
  const sideColX = (L.halfSpanX + L.footX) * 0.5;
  addCollider({
    name: 'col_aframe_l',
    type: 'box',
    parentNode: animGroup,
    center: [sideColX, L.beamY * 0.5, 0],
    halfExtents: [0.22 * S, L.beamY * 0.5, L.footZ + 0.08 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_aframe_r',
    type: 'box',
    parentNode: animGroup,
    center: [-sideColX, L.beamY * 0.5, 0],
    halfExtents: [0.22 * S, L.beamY * 0.5, L.footZ + 0.08 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_top_beam',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.beamY, 0],
    halfExtents: [L.halfSpanX + 0.16 * S, 0.12 * S, 0.12 * S],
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