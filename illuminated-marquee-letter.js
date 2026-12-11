// Asset: illuminated_marquee_letter | Pack: typography_3d | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'illuminated_marquee_letter',
  name: 'Illuminated Marquee Letter',
  pack: 'typography_3d',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['typography', 'marquee', 'letter', 'illuminated', 'retro', 'theater', 'showcase', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the marquee apex for floating title badges or status callouts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_crimson',
      options: ['vintage_crimson', 'brass_theater', 'cobalt_arcade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    extrudeDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.16,
      max: 0.30,
      step: 0.02
    },
    bulbCount: {
      type: 'number',
      group: 'structure',
      default: 13,
      min: 9,
      max: 17,
      step: 4
    },
    hasPedestal: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Broadway Crimson A',
      values: { colorway: 'vintage_crimson', accentColor: '', extrudeDepth: 0.22, bulbCount: 13, hasPedestal: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tabletop Letter',
      values: { colorway: 'brass_theater', accentColor: '', extrudeDepth: 0.16, bulbCount: 9, hasPedestal: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Theater Marquee',
      values: { colorway: 'brass_theater', accentColor: '', extrudeDepth: 0.30, bulbCount: 17, hasPedestal: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Neon Arcade Showtime',
      values: { colorway: 'cobalt_arcade', accentColor: '#00E5FF', extrudeDepth: 0.24, bulbCount: 13, hasPedestal: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Freestanding Steel Marquee',
      values: { colorway: 'cobalt_arcade', accentColor: '#FF3B6B', extrudeDepth: 0.20, bulbCount: 17, hasPedestal: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'neon_arrow_marquee_sign',
    'vintage_theater_ticket_booth',
    'retro_bulb_ampersand_glyph',
    'brass_stanchion_velvet_rope'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_crimson', 'brass_theater', 'cobalt_arcade'], 'vintage_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.30, 0.22);
  const rawBulbs = clampInt(options.bulbCount, 9, 17, 13);
  const bulbCount = rawBulbs <= 10 ? 9 : rawBulbs >= 15 ? 17 : 13;
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, extrudeDepth, bulbCount, hasPedestal, nightMode, scale: S
  });

  const PALETTES = {
    vintage_crimson: { housing: '#C93B4B', reflector: '#FFF6E5', trim: '#D4A24C', plinth: '#2C313A', dark: '#3A414A', bulb: '#FF9E2C' },
    brass_theater:   { housing: '#E8DEC8', reflector: '#FFF8EC', trim: '#D4A24C', plinth: '#322823', dark: '#463A32', bulb: '#FFB347' },
    cobalt_arcade:   { housing: '#2F6FD6', reflector: '#EEF5FB', trim: '#B8C4D0', plinth: '#252A34', dark: '#363E4A', bulb: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_crimson;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const plinthW = 1.02 * S;
  const plinthH = 0.15 * S;
  const plinthD = 0.46 * S;
  const footH = 0.032 * S;
  const letterW = 0.82 * S;
  const letterH = 1.04 * S;
  const letterD = extrudeDepth * S;
  const bodyD = letterD * 0.76;
  const bodyCenterZ = -letterD * 0.12;
  const frontBodyZ = bodyCenterZ + bodyD * 0.5;
  const backBodyZ = bodyCenterZ - bodyD * 0.5;
  const letterBaseY = hasPedestal ? (footH + plinthH + 0.022 * S) : (footH + 0.012 * S);
  const letterCenterY = letterBaseY + letterH * 0.5;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, footH,
    letterW, letterH, letterD, bodyD, bodyCenterZ, frontBodyZ, backBodyZ,
    letterBaseY, letterCenterY, bulbCount, hasPedestal
  });

  const matHousing = makeMat('mat_marquee_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.55, microKind: 'panel_lines'
  });
  const matReflector = makeMat('mat_marquee_reflector', 'secondary_trim', {
    color: pal.reflector, roughness: 0.44, metalness: 0.04
  });
  const matTrim = makeMat('mat_marquee_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPlinth = makeMat('mat_marquee_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matDark = makeMat('mat_marquee_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.80
  });
  const matBulb = makeMat('mat_marquee_bulb', 'emissive_core', {
    color: '#FFFDF6', roughness: 0.10, metalness: 0.06,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.35,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_crimson;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_marquee_housing) matByName.mat_marquee_housing.color.set(p.housing);
    if (matByName.mat_marquee_reflector) matByName.mat_marquee_reflector.color.set(p.reflector);
    if (matByName.mat_marquee_trim) matByName.mat_marquee_trim.color.set(p.trim);
    if (matByName.mat_marquee_plinth) matByName.mat_marquee_plinth.color.set(p.plinth);
    if (matByName.mat_marquee_dark) matByName.mat_marquee_dark.color.set(p.dark);
    if (matByName.mat_marquee_bulb) {
      setDayEmissive(matByName.mat_marquee_bulb, bHex, 0.35);
      setNightEmissive(matByName.mat_marquee_bulb, bHex, 1.45);
    }
    if (matByName.mat_marquee_plaque_decal) {
      setDayEmissive(matByName.mat_marquee_plaque_decal, bHex, 0.25);
      setNightEmissive(matByName.mat_marquee_plaque_decal, bHex, 1.25);
    }
  });

  const outerA = [
    [-0.41 * S, -0.52 * S],
    [-0.21 * S, -0.52 * S],
    [-0.145 * S, -0.24 * S],
    [0.145 * S, -0.24 * S],
    [0.21 * S, -0.52 * S],
    [0.41 * S, -0.52 * S],
    [0.125 * S, 0.52 * S],
    [-0.125 * S, 0.52 * S]
  ];
  const holeA = [
    [-0.104 * S, -0.06 * S],
    [0.104 * S, -0.06 * S],
    [0.0, 0.26 * S]
  ];

  const outerTrimOuter = [
    [-0.424 * S, -0.532 * S],
    [-0.198 * S, -0.532 * S],
    [-0.134 * S, -0.252 * S],
    [0.134 * S, -0.252 * S],
    [0.198 * S, -0.532 * S],
    [0.424 * S, -0.532 * S],
    [0.137 * S, 0.532 * S],
    [-0.137 * S, 0.532 * S]
  ];
  const outerTrimInner = [
    [-0.380 * S, -0.492 * S],
    [-0.236 * S, -0.492 * S],
    [-0.172 * S, -0.214 * S],
    [0.172 * S, -0.214 * S],
    [0.236 * S, -0.492 * S],
    [0.380 * S, -0.492 * S],
    [0.098 * S, 0.492 * S],
    [-0.098 * S, 0.492 * S]
  ];

  const innerTrimOuter = [
    [-0.126 * S, -0.082 * S],
    [0.126 * S, -0.082 * S],
    [0.0, 0.296 * S]
  ];
  const innerTrimHole = [
    [-0.098 * S, -0.056 * S],
    [0.098 * S, -0.056 * S],
    [0.0, 0.252 * S]
  ];

  const shellGeo = makeBeveledExtrude(outerA, L.bodyD, 0.014 * S, {
    axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 2, holes: [holeA]
  });
  const shellMesh = markNamedPart(makeMesh('marquee_letter_shell', shellGeo, matHousing));
  shellMesh.position.set(0, L.letterCenterY, L.bodyCenterZ);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  const reflGeo = makeBeveledExtrude(outerTrimInner, 0.014 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1, holes: [innerTrimOuter]
  });
  const reflMesh = markNamedPart(makeMesh('marquee_reflector_face', reflGeo, matReflector));
  reflMesh.position.set(0, L.letterCenterY, L.frontBodyZ + 0.006 * S);
  animGroup.add(reflMesh);
  reflGeo.dispose();

  const trimDepth = L.letterD - L.bodyD + 0.014 * S;
  const trimZ = L.frontBodyZ + (L.letterD - L.bodyD) * 0.5 - 0.004 * S;

  const outerTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerTrimOuter, trimDepth, 0.007 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2, holes: [outerTrimInner]
  }));
  const outerTrimMesh = markNamedPart(makeMesh('marquee_outer_trim', outerTrimGeo, matTrim));
  outerTrimMesh.position.set(0, L.letterCenterY, trimZ);
  animGroup.add(outerTrimMesh);
  outerTrimGeo.dispose();

  const innerTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerTrimOuter, trimDepth, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2, holes: [innerTrimHole]
  }));
  const innerTrimMesh = markNamedPart(makeMesh('marquee_inner_trim', innerTrimGeo, matTrim));
  innerTrimMesh.position.set(0, L.letterCenterY, trimZ);
  animGroup.add(innerTrimMesh);
  innerTrimGeo.dispose();

  const legBulbPerSide = L.bulbCount === 9 ? 3 : L.bulbCount === 17 ? 7 : 5;
  const bulbCoords = [];
  for (let i = 0; i < legBulbPerSide; i++) {
    const t = i / legBulbPerSide;
    const bx = (-0.31 + t * 0.235) * S;
    const by = (-0.43 + t * 0.78) * S;
    bulbCoords.push([bx, by]);
    bulbCoords.push([-bx, by]);
  }
  bulbCoords.push([-0.088 * S, -0.15 * S]);
  bulbCoords.push([0.088 * S, -0.15 * S]);

  const rSocket = 0.025 * S;
  const rBulb = L.bulbCount === 17 ? 0.032 * S : 0.036 * S;
  const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [rSocket * 1.18, -0.012 * S],
    [rSocket * 1.18, 0.006 * S],
    [rSocket, 0.010 * S],
    [rSocket * 0.96, 0.024 * S],
    [0, 0.024 * S]
  ], 10));
  const bulbGeo = makeLatheProfile([
    [0, 0.016 * S],
    [rBulb * 0.56, 0.018 * S],
    [rBulb * 0.88, 0.034 * S],
    [rBulb, 0.052 * S],
    [rBulb * 0.86, 0.072 * S],
    [rBulb * 0.45, 0.084 * S],
    [0, 0.087 * S]
  ], 12);

  for (let i = 0; i < bulbCoords.length; i++) {
    const [bx, by] = bulbCoords[i];
    const sock = makeMesh(`marquee_socket_${i + 1}`, socketGeo, matTrim);
    sock.rotation.x = Math.PI * 0.5;
    sock.position.set(bx, L.letterCenterY + by, L.frontBodyZ + 0.008 * S);
    animGroup.add(sock);

    const bulb = makeMesh(`marquee_bulb_${i + 1}`, bulbGeo, matBulb, false);
    bulb.rotation.x = Math.PI * 0.5;
    bulb.position.set(bx, L.letterCenterY + by, L.frontBodyZ + 0.008 * S);
    animGroup.add(bulb);
  }

  const apexY = L.letterCenterY + 0.435 * S;
  const apexSock = makeMesh('marquee_socket_apex', socketGeo, matTrim);
  apexSock.rotation.x = Math.PI * 0.5;
  apexSock.position.set(0, apexY, L.frontBodyZ + 0.008 * S);
  animGroup.add(apexSock);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, apexY, L.frontBodyZ + 0.056 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const apexBulb = makeMesh('marquee_bulb_apex', bulbGeo, matBulb, false);
  apexBulb.rotation.x = Math.PI * 0.5;
  apexBulb.position.set(0, 0, -0.048 * S);
  corePivot.add(apexBulb);

  const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const apexStar = makeMesh('marquee_apex_star', starGeo, matTrim, false);
  apexStar.scale.set(1.0, 1.0, 0.55);
  apexStar.position.set(0, 0, 0.036 * S);
  corePivot.add(apexStar);
  starGeo.dispose();
  socketGeo.dispose();
  bulbGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const [ri, t] of [0.16, 0.50, 0.82].entries()) {
      const rx = sx * (0.41 - t * 0.285) * S;
      const ry = L.letterCenterY + (-0.52 + t * 1.04) * S;
      const rivet = makeMesh(`marquee_flank_rivet_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, rivetGeo, matTrim);
      rivet.position.set(rx + sx * 0.004 * S, ry, L.bodyCenterZ);
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  const eyeletBaseGeo = makeRoundedBox(0.072 * S, 0.034 * S, 0.068 * S, 0.010 * S, 2, roleProfile.smoothness);
  const eyeletBase = makeMesh('marquee_top_eyelet_base', eyeletBaseGeo, matTrim);
  eyeletBase.position.set(0, L.letterCenterY + 0.528 * S, L.bodyCenterZ);
  animGroup.add(eyeletBase);
  eyeletBaseGeo.dispose();

  const eyeletRingGeo = new THREE.TorusGeometry(0.036 * S, 0.011 * S, 8, 16);
  const eyeletRing = markNamedPart(makeMesh('marquee_top_eyelet', eyeletRingGeo, matTrim));
  eyeletRing.position.set(0, L.letterCenterY + 0.562 * S, L.bodyCenterZ);
  animGroup.add(eyeletRing);
  eyeletRingGeo.dispose();

  const jBoxGeo = makeRecessedPanel(0.24 * S, 0.14 * S, 0.044 * S, 0.022 * S, 0.020 * S, 0.006 * S);
  const jBox = markNamedPart(makeMesh('marquee_rear_junction', jBoxGeo, matDark));
  jBox.rotation.y = Math.PI;
  jBox.position.set(0, L.letterCenterY - 0.15 * S, L.backBodyZ - 0.012 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const switchGuardGeo = makeRoundedBox(0.048 * S, 0.064 * S, 0.024 * S, 0.008 * S, 2, 2.5);
  const switchGuard = makeMesh('marquee_switch_guard', switchGuardGeo, matTrim);
  switchGuard.position.set(0.055 * S, L.letterCenterY - 0.15 * S, L.backBodyZ - 0.028 * S);
  animGroup.add(switchGuard);
  switchGuardGeo.dispose();

  const switchLeverGeo = makeRoundedBox(0.022 * S, 0.044 * S, 0.034 * S, 0.007 * S, 2, 2.5);
  const switchLever = markNamedPart(makeMesh('marquee_power_switch', switchLeverGeo, matHousing));
  switchLever.rotation.x = nightMode ? -0.35 : 0.35;
  switchLever.position.set(0.055 * S, L.letterCenterY - 0.15 * S, L.backBodyZ - 0.042 * S);
  animGroup.add(switchLever);
  switchLeverGeo.dispose();

  const mountBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.052 * S, 0.026 * S, 0.008 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const bracket = makeMesh(`marquee_rear_mount_${sx > 0 ? 'l' : 'r'}`, mountBracketGeo, matTrim);
    bracket.position.set(sx * 0.145 * S, L.letterCenterY + 0.16 * S, L.backBodyZ - 0.008 * S);
    animGroup.add(bracket);
  }
  mountBracketGeo.dispose();

  const cordEndY = L.hasPedestal ? (L.footH + L.plinthH - 0.02 * S) : (L.letterBaseY + 0.04 * S);
  const cordEndX = L.hasPedestal ? -0.18 * S : -0.31 * S;
  const cordGeo = makeTaperedTube([
    [-0.055 * S, L.letterCenterY - 0.18 * S, L.backBodyZ - 0.024 * S],
    [-0.095 * S, L.letterCenterY - 0.28 * S, L.backBodyZ - 0.055 * S],
    [-0.175 * S, L.letterCenterY - 0.40 * S, L.backBodyZ - 0.042 * S],
    [cordEndX, cordEndY, L.backBodyZ + 0.015 * S]
  ], 0.012 * S, 16, 8);
  const cordMesh = markNamedPart(makeMesh('marquee_power_cord', cordGeo, matDark));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  if (L.hasPedestal) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness);
    const plinth = markNamedPart(makeMesh('marquee_plinth', plinthGeo, matPlinth));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const pFootGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.012 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pFoot = makeMesh(`marquee_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pFootGeo, matTrim);
        pFoot.position.set(sx * (L.plinthW * 0.41), L.footH * 0.5, sz * (L.plinthD * 0.36));
        animGroup.add(pFoot);
      }
    }
    pFootGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.052 * S, L.letterD + 0.048 * S, 0.014 * S, 2, roleProfile.smoothness));
    for (const sx of [-1, 1]) {
      const cradle = makeMesh(`marquee_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matTrim);
      cradle.position.set(sx * 0.31 * S, L.footH + L.plinthH + 0.016 * S, 0);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.092 * S, 0.036 * S, 0.010 * S, 2, 2.6));
    const plaqueHousing = markNamedPart(makeMesh('marquee_plaque_bezel', plaqueGeo, matTrim));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_marquee_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181C24';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.trim;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MARQUEE NO. 01', w * 0.5, h * 0.52, w - 64);
    }, {
      width: 512, height: 128, roughness: 0.30, metalness: 0.20,
      dayEmissive: bulbHex, dayEmissiveIntensity: 0.25,
      nightEmissive: bulbHex, nightEmissiveIntensity: 1.25,
      nightUseAccent: true
    });
    mountSurfaceDecal('marquee_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.068 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  } else {
    const padGeo = makeRoundedBox(0.24 * S, L.footH, L.letterD + 0.06 * S, 0.012 * S, 2, roleProfile.smoothness);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.028 * S, L.letterD + 0.032 * S, 0.010 * S, 2, roleProfile.smoothness));
    for (const sx of [-1, 1]) {
      const pad = makeMesh(`marquee_rubber_foot_${sx > 0 ? 'l' : 'r'}`, padGeo, matPlinth);
      pad.position.set(sx * 0.31 * S, L.footH * 0.5, 0);
      animGroup.add(pad);

      const collar = makeMesh(`marquee_foot_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matTrim);
      collar.position.set(sx * 0.31 * S, L.footH + 0.012 * S, 0);
      animGroup.add(collar);
    }
    padGeo.dispose();
    collarGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.letterCenterY + 0.68 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_marquee_letter',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}