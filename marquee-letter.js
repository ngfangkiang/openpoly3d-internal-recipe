// Asset: marquee_letter | Pack: typography_3d | OpenPoly3D V1.0 Recipe
// Vintage Broadway illuminated channel-letter marquee with recessed trough, G40 bulbs, rear junction box & stage plinth.

export const meta = {
  id: 'marquee_letter',
  name: 'Vintage Marquee Letter',
  pack: 'typography_3d',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'illuminated_typography', 'customizable_colorway'],
  sceneTags: ['typography', 'marquee', 'letter', 'vintage', 'broadway', 'bulb', 'showcase', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top center anchor above the marquee letter for floating badges or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'broadway_crimson',
      options: ['broadway_crimson', 'vintage_brass', 'retro_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    letterGlyph: {
      type: 'select',
      group: 'structure',
      default: 'A',
      options: ['A', 'H', 'M']
    },
    extrudeDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.16,
      max: 0.30,
      step: 0.02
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Broadway Crimson A',
      values: { colorway: 'broadway_crimson', accentColor: '', letterGlyph: 'A', extrudeDepth: 0.22, hasPedestal: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Freestanding Retro H',
      values: { colorway: 'retro_teal', accentColor: '', letterGlyph: 'H', extrudeDepth: 0.16, hasPedestal: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Brass Marquee M',
      values: { colorway: 'vintage_brass', accentColor: '', letterGlyph: 'M', extrudeDepth: 0.30, hasPedestal: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Lit Broadway Night A',
      values: { colorway: 'broadway_crimson', accentColor: '#FF9E2C', letterGlyph: 'A', extrudeDepth: 0.24, hasPedestal: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Slim Freestanding M',
      values: { colorway: 'vintage_brass', accentColor: '#00E5FF', letterGlyph: 'M', extrudeDepth: 0.20, hasPedestal: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'neon_ampersand_sign',
    'retro_theater_ticket_booth',
    'vintage_stage_spotlight',
    'brass_marquee_arrow'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh,
    mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['broadway_crimson', 'vintage_brass', 'retro_teal'], 'broadway_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const letterGlyph = pick(options.letterGlyph, ['A', 'H', 'M'], 'A');
  const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.30, 0.22);
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, letterGlyph, extrudeDepth, hasPedestal, nightMode, scale: S
  });

  const PALETTES = {
    broadway_crimson: { body: '#B8323B', trim: '#D4A24C', trough: '#F6EDE0', plinth: '#232730', iron: '#3A414A', glow: '#FF9E2C' },
    vintage_brass:    { body: '#8C6A36', trim: '#E5B95C', trough: '#FFF4DE', plinth: '#26211D', iron: '#423932', glow: '#FFB84D' },
    retro_teal:       { body: '#2B7A78', trim: '#C9D2DC', trough: '#EEF6F5', plinth: '#1E2A30', iron: '#36434B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.broadway_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const GLYPHS = {
    A: {
      outer: [[-0.44, 0], [-0.22, 0], [-0.15, 0.24], [0.15, 0.24], [0.22, 0], [0.44, 0], [0.14, 1.08], [-0.14, 1.08]],
      inset: [[-0.404, 0.032], [-0.246, 0.032], [-0.175, 0.272], [0.175, 0.272], [0.246, 0.032], [0.404, 0.032], [0.114, 1.048], [-0.114, 1.048]],
      holes: [[[-0.10, 0.42], [0, 0.78], [0.10, 0.42]]],
      counterOuter: [[-0.132, 0.392], [0.132, 0.392], [0, 0.855]],
      counterHole: [[-0.10, 0.42], [0, 0.78], [0.10, 0.42]],
      bulbs: [
        [-0.31, 0.14], [-0.25, 0.35], [-0.19, 0.56], [-0.12, 0.77],
        [0, 0.96],
        [0.12, 0.77], [0.19, 0.56], [0.25, 0.35], [0.31, 0.14],
        [-0.08, 0.33], [0.08, 0.33]
      ],
      footCenterX: 0.33,
      junctionY: 0.33,
      bracketX: 0.15,
      bracketY: 0.68,
      crownRivets: [[-0.08, 1.08], [0.08, 1.08]],
      sideRivets: [[-0.36, 0.28, -0.27], [0.36, 0.28, 0.27], [-0.24, 0.72, -0.27], [0.24, 0.72, 0.27]]
    },
    H: {
      outer: [[-0.40, 0], [-0.18, 0], [-0.18, 0.45], [0.18, 0.45], [0.18, 0], [0.40, 0], [0.40, 1.08], [0.18, 1.08], [0.18, 0.65], [-0.18, 0.65], [-0.18, 1.08], [-0.40, 1.08]],
      inset: [[-0.368, 0.032], [-0.212, 0.032], [-0.212, 0.482], [0.212, 0.482], [0.212, 0.032], [0.368, 0.032], [0.368, 1.048], [0.212, 1.048], [0.212, 0.618], [-0.212, 0.618], [-0.212, 1.048], [-0.368, 1.048]],
      holes: [],
      counterOuter: null,
      counterHole: null,
      bulbs: [
        [-0.29, 0.14], [-0.29, 0.34], [-0.29, 0.55], [-0.29, 0.76], [-0.29, 0.96],
        [0.29, 0.14], [0.29, 0.34], [0.29, 0.55], [0.29, 0.76], [0.29, 0.96],
        [-0.10, 0.55], [0.10, 0.55]
      ],
      footCenterX: 0.29,
      junctionY: 0.55,
      bracketX: 0.29,
      bracketY: 0.86,
      crownRivets: [[-0.29, 1.08], [0.29, 1.08]],
      sideRivets: [[-0.40, 0.30, 0], [0.40, 0.30, 0], [-0.40, 0.82, 0], [0.40, 0.82, 0]]
    },
    M: {
      outer: [[-0.46, 0], [-0.26, 0], [-0.26, 0.66], [-0.06, 0.24], [0.06, 0.24], [0.26, 0.66], [0.26, 0], [0.46, 0], [0.46, 1.08], [0.24, 1.08], [0, 0.58], [-0.24, 1.08], [-0.46, 1.08]],
      inset: [[-0.428, 0.032], [-0.292, 0.032], [-0.292, 0.77], [-0.04, 0.272], [0.04, 0.272], [0.292, 0.77], [0.292, 0.032], [0.428, 0.032], [0.428, 1.048], [0.262, 1.048], [0, 0.51], [-0.262, 1.048], [-0.428, 1.048]],
      holes: [],
      counterOuter: null,
      counterHole: null,
      bulbs: [
        [-0.36, 0.14], [-0.36, 0.36], [-0.36, 0.58], [-0.36, 0.80], [-0.36, 0.98],
        [0.36, 0.14], [0.36, 0.36], [0.36, 0.58], [0.36, 0.80], [0.36, 0.98],
        [-0.18, 0.72], [0, 0.40], [0.18, 0.72]
      ],
      footCenterX: 0.36,
      junctionY: 0.41,
      bracketX: 0.36,
      bracketY: 0.86,
      crownRivets: [[-0.35, 1.08], [0.35, 1.08]],
      sideRivets: [[-0.46, 0.30, 0], [0.46, 0.30, 0], [-0.46, 0.82, 0], [0.46, 0.82, 0]]
    }
  };
  const glyph = GLYPHS[letterGlyph] || GLYPHS.A;

  const letterH = 1.08 * S;
  const letterD = extrudeDepth * S;
  const casingD = letterD * 0.66;
  const rimD = letterD * 0.34;
  const casingCenterZ = -letterD * 0.17;
  const rimCenterZ = letterD * 0.33;
  const rearZ = -letterD * 0.50;
  const troughFrontZ = letterD * 0.16 + 0.018 * S;
  const plinthW = 1.04 * S;
  const plinthH = 0.14 * S;
  const plinthD = Math.max(0.46 * S, letterD + 0.20 * S);
  const footH = 0.028 * S;
  const letterBaseY = hasPedestal ? (footH + plinthH + 0.022 * S) : footH;
  const rBulb = 0.036 * S;
  const rSocket = 0.022 * S;
  const rRivet = 0.011 * S;
  const rConduit = 0.012 * S;

  const L = strictLayout({
    S, letterH, letterD, casingD, rimD, casingCenterZ, rimCenterZ, rearZ, troughFrontZ,
    plinthW, plinthH, plinthD, footH, letterBaseY, rBulb, rSocket, rRivet, rConduit
  });

  const matBody = makeMat('mat_marquee_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.22, hdrClearcoat: 0.55, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_marquee_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrough = makeMat('mat_marquee_trough', 'secondary_trim', {
    color: pal.trough, roughness: 0.78, metalness: 0.04
  });
  const matPlinth = makeMat('mat_marquee_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matIron = makeMat('mat_marquee_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBulb = makeMat('mat_marquee_bulb', 'emissive_core', {
    color: '#FFF7E6', roughness: 0.12, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.broadway_crimson;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_marquee_body) matByName.mat_marquee_body.color.set(p.body);
    if (matByName.mat_marquee_trim) matByName.mat_marquee_trim.color.set(p.trim);
    if (matByName.mat_marquee_trough) matByName.mat_marquee_trough.color.set(p.trough);
    if (matByName.mat_marquee_plinth) matByName.mat_marquee_plinth.color.set(p.plinth);
    if (matByName.mat_marquee_iron) matByName.mat_marquee_iron.color.set(p.iron);
    if (matByName.mat_marquee_bulb) {
      setDayEmissive(matByName.mat_marquee_bulb, g, 0.22);
      setNightEmissive(matByName.mat_marquee_bulb, g, 1.45);
    }
    if (matByName.mat_marquee_plaque_decal) {
      setDayEmissive(matByName.mat_marquee_plaque_decal, g, 0.16);
      setNightEmissive(matByName.mat_marquee_plaque_decal, g, 1.15);
    }
  });

  const scalePts = (pts) => pts.map(([x, y]) => [x * S, y * S]);
  const outerPts = scalePts(glyph.outer);
  const insetPts = scalePts(glyph.inset);
  const holePtsList = glyph.holes.map(scalePts);

  const casingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.casingD, 0.010 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 3, holes: holePtsList
  }));
  const casingMesh = markNamedPart(makeMesh('marquee_letter_casing', casingGeo, matBody));
  casingMesh.position.set(0, L.letterBaseY, L.casingCenterZ);
  animGroup.add(casingMesh);
  casingGeo.dispose();

  const troughGeo = makeBeveledExtrude(insetPts, 0.022 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1, holes: holePtsList
  });
  const troughMesh = markNamedPart(makeMesh('marquee_trough_back', troughGeo, matTrough));
  troughMesh.position.set(0, L.letterBaseY, L.troughFrontZ - 0.011 * S);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const frontRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.rimD, 0.008 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 3, holes: [insetPts]
  }));
  const frontRimMesh = markNamedPart(makeMesh('marquee_front_rim', frontRimGeo, matTrim));
  frontRimMesh.position.set(0, L.letterBaseY, L.rimCenterZ);
  animGroup.add(frontRimMesh);
  frontRimGeo.dispose();

  if (glyph.counterOuter && glyph.counterHole) {
    const counterRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scalePts(glyph.counterOuter), L.rimD, 0.006 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2, holes: [scalePts(glyph.counterHole)]
    }));
    const counterRimMesh = markNamedPart(makeMesh('marquee_counter_rim', counterRimGeo, matTrim));
    counterRimMesh.position.set(0, L.letterBaseY, L.rimCenterZ);
    animGroup.add(counterRimMesh);
    counterRimGeo.dispose();
  }

  const socketGeo = makeLatheProfile([
    [0, -0.006 * S], [L.rSocket * 1.15, -0.006 * S], [L.rSocket * 1.15, 0.006 * S],
    [L.rSocket * 0.88, 0.010 * S], [L.rSocket * 0.94, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const bulbGeo = makeLatheProfile([
    [0, 0.016 * S], [L.rSocket * 0.72, 0.018 * S], [L.rBulb * 0.92, 0.036 * S],
    [L.rBulb, 0.052 * S], [L.rBulb * 0.76, 0.070 * S], [L.rBulb * 0.34, 0.080 * S], [0, 0.082 * S]
  ], 12);

  for (const [idx, [bx, by]] of glyph.bulbs.entries()) {
    const sock = makeMesh(`marquee_bulb_socket_${idx + 1}`, socketGeo, matTrim);
    sock.rotation.x = Math.PI * 0.5;
    sock.position.set(bx * S, L.letterBaseY + by * S, L.troughFrontZ);
    animGroup.add(sock);

    const bulb = makeMesh(`marquee_bulb_globe_${idx + 1}`, bulbGeo, matBulb, false);
    bulb.rotation.x = Math.PI * 0.5;
    bulb.position.set(bx * S, L.letterBaseY + by * S, L.troughFrontZ);
    animGroup.add(bulb);
  }
  socketGeo.dispose();
  bulbGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [rIdx, [rx, ry]] of glyph.crownRivets.entries()) {
    const rMesh = makeMesh(`marquee_crown_rivet_${rIdx + 1}`, rivetGeo, matTrim);
    rMesh.position.set(rx * S, L.letterBaseY + ry * S + 0.002 * S, L.casingCenterZ);
    animGroup.add(rMesh);
  }
  for (const [sIdx, [sx, sy, tiltZ]] of glyph.sideRivets.entries()) {
    const sMesh = makeMesh(`marquee_side_rivet_${sIdx + 1}`, rivetGeo, matTrim);
    sMesh.position.set(sx * S, L.letterBaseY + sy * S, L.casingCenterZ);
    sMesh.rotation.z = tiltZ;
    animGroup.add(sMesh);
  }
  rivetGeo.dispose();

  const jBoxW = 0.22 * S;
  const jBoxH = 0.15 * S;
  const jBoxD = 0.055 * S;
  const jBoxY = L.letterBaseY + glyph.junctionY * S;
  const jBox = markNamedPart(makeMesh('marquee_junction_box', makeRoundedBox(jBoxW, jBoxH, jBoxD, 0.010 * S, 2, roleProfile.smoothness), matPlinth));
  jBox.position.set(0, jBoxY, L.rearZ - jBoxD * 0.5 + 0.012 * S);
  animGroup.add(jBox);

  const jVent = makeMesh('marquee_rear_vent', makeRecessedPanel(jBoxW * 0.62, jBoxH * 0.34, 0.018 * S, 0.012 * S, 0.010 * S, 0.004 * S), matIron);
  jVent.rotation.y = Math.PI;
  jVent.position.set(0, jBoxY + jBoxH * 0.16, L.rearZ - jBoxD + 0.008 * S);
  animGroup.add(jVent);

  const switchPivot = markNamedPart(mountPivotAtLocal('switch_pivot', animGroup, [0, jBoxY - jBoxH * 0.22, L.rearZ - jBoxD + 0.010 * S], {
    role: 'toggle_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: nightMode ? 1 : 0
  }));
  const switchOffset = makeOffsetGroup(switchPivot, 'switch_state_offset', { rot: [nightMode ? -0.45 : 0.45, 0, 0] });
  const switchLever = makeMesh('marquee_toggle_lever', makeRoundedBox(0.018 * S, 0.018 * S, 0.044 * S, 0.005 * S, 1, 2.4), matTrim);
  switchLever.position.set(0, 0, -0.020 * S);
  switchOffset.add(switchLever);

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.10 * S, 0.024 * S, 0.006 * S, 2, roleProfile.smoothness));
  for (const sgn of [-1, 1]) {
    const br = makeMesh(`marquee_wall_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
    br.position.set(sgn * glyph.bracketX * S, L.letterBaseY + glyph.bracketY * S, L.rearZ - 0.006 * S);
    animGroup.add(br);
  }
  bracketGeo.dispose();

  const conduitPts = hasPedestal
    ? [
      [0, jBoxY - jBoxH * 0.42, L.rearZ - jBoxD * 0.35],
      [0, jBoxY - jBoxH * 0.90, L.rearZ - 0.048 * S],
      [0.06 * S, L.letterBaseY + 0.06 * S, L.rearZ - 0.052 * S],
      [0.08 * S, L.footH + L.plinthH - 0.015 * S, L.rearZ - 0.015 * S]
    ]
    : [
      [0, jBoxY - jBoxH * 0.42, L.rearZ - jBoxD * 0.35],
      [0.05 * S, jBoxY - jBoxH * 0.80, L.rearZ - 0.042 * S],
      [glyph.footCenterX * S, L.letterBaseY + 0.12 * S, L.rearZ - 0.012 * S]
    ];
  const conduitMesh = makeMesh('marquee_power_conduit', makeTaperedTube(conduitPts, L.rConduit, 14, 8), matIron);
  animGroup.add(conduitMesh);

  if (hasPedestal) {
    const plinth = markNamedPart(makeMesh('marquee_stage_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, 2.6), matPlinth));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const trimStep = makeMesh('marquee_plinth_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.04 * S, 0.022 * S, L.plinthD - 0.04 * S, 0.008 * S, 2, 2.5)), matTrim);
    trimStep.position.set(0, L.footH + L.plinthH + 0.011 * S, 0);
    animGroup.add(trimStep);

    const pFootGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pf = makeMesh(`marquee_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pFootGeo, matTrim);
        pf.position.set(sx * (L.plinthW * 0.40), L.footH * 0.5, sz * (L.plinthD * 0.36));
        animGroup.add(pf);
      }
    }
    pFootGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.042 * S, L.letterD + 0.036 * S, 0.008 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
      const cradle = makeMesh(`marquee_stanchion_cradle_${sgn > 0 ? 'l' : 'r'}`, cradleGeo, matIron);
      cradle.position.set(sgn * glyph.footCenterX * S, L.letterBaseY + 0.004 * S, 0);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh('marquee_plaque_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.6)), matTrim));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_marquee_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181412';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF4DE';
      ctx2d.font = 'bold 44px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(`BROADWAY · ${letterGlyph}`, w * 0.5, h * 0.52, w - 56);
    }, {
      width: 512, height: 128, roughness: 0.28, metalness: 0.20,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('marquee_plaque_face', plaqueBezel, matPlaque, [0.33 * S, 0.062 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  } else {
    const padGeo = makeRoundedBox(0.14 * S, L.footH, 0.075 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pad = makeMesh(`marquee_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matPlinth);
        pad.position.set(sx * glyph.footCenterX * S, L.footH * 0.5, sz * (L.letterD * 0.28));
        animGroup.add(pad);
      }
    }
    padGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.letterBaseY + L.letterH + 0.14 * S, 0], [0, 0, 0], {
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