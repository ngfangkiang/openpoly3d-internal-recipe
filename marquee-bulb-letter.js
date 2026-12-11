// Asset: marquee_bulb_letter | Pack: typography_3d | OpenPoly3D V1.0 Recipe
// Broadway-style 3D marquee channel letter with G40 glass bulbs, brass rim, rear dimmer box, and optional display plinth.

export const meta = {
  id: 'marquee_bulb_letter',
  name: 'Marquee Bulb Letter',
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
  sceneTags: ['typography', 'marquee', 'bulb', 'letter', 'broadway', 'retro', 'showcase', 'neon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top center anchor above the marquee letter for floating title callouts or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'broadway_crimson',
      options: ['broadway_crimson', 'vintage_brass', 'midnight_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    letterShape: {
      type: 'select',
      group: 'structure',
      default: 'A',
      options: ['A', 'M', 'H']
    },
    extrudeDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.18,
      min: 0.14,
      max: 0.26,
      step: 0.04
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
      values: { colorway: 'broadway_crimson', accentColor: '', letterShape: 'A', extrudeDepth: 0.18, hasPedestal: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Freestanding Brass H',
      values: { colorway: 'vintage_brass', accentColor: '', letterShape: 'H', extrudeDepth: 0.14, hasPedestal: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Theater M',
      values: { colorway: 'broadway_crimson', accentColor: '', letterShape: 'M', extrudeDepth: 0.24, hasPedestal: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Neon Night Marquee A',
      values: { colorway: 'midnight_teal', accentColor: '#00E5FF', letterShape: 'A', extrudeDepth: 0.20, hasPedestal: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tabletop Vintage M',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', letterShape: 'M', extrudeDepth: 0.18, hasPedestal: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'marquee_bulb_arrow_sign',
    'neon_script_ampersand',
    'retro_theater_ticket_booth',
    'cinema_spotlight_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['broadway_crimson', 'vintage_brass', 'midnight_teal'], 'broadway_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const letterShape = pick(options.letterShape, ['A', 'M', 'H'], 'A');
  const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.18);
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, letterShape, extrudeDepth, hasPedestal, nightMode, scale: S });

  const PALETTES = {
    broadway_crimson: { body: '#C4363F', inner: '#F7EEDB', trim: '#D4A24C', plinth: '#262A32', dark: '#393E47', bulb: '#FFAE42' },
    vintage_brass:    { body: '#3B424D', inner: '#F5EAD4', trim: '#E0B256', plinth: '#2A231E', dark: '#4A3A2E', bulb: '#FF9E2C' },
    midnight_teal:    { body: '#1F5C6B', inner: '#E8F3F5', trim: '#B8C6D4', plinth: '#1E252D', dark: '#303945', bulb: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.broadway_crimson;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const letterH = 0.96 * S;
  const bodyD = extrudeDepth * S;
  const plinthW = (letterShape === 'M' ? 1.02 : 0.90) * S;
  const plinthH = hasPedestal ? 0.15 * S : 0.0;
  const plinthD = 0.44 * S;
  const riserH = hasPedestal ? 0.055 * S : 0.028 * S;
  const letterCenterY = plinthH + riserH + letterH * 0.5;
  const frontFaceZ = bodyD * 0.5 + 0.008 * S;
  const backFaceZ = -bodyD * 0.5;
  const rSocket = 0.026 * S;
  const rBulbCore = 0.020 * S;
  const rBulbGlass = 0.035 * S;
  const rRim = 0.020 * S;

  const L = strictLayout({
    S, letterH, bodyD, plinthW, plinthH, plinthD, riserH, letterCenterY,
    frontFaceZ, backFaceZ, rSocket, rBulbCore, rBulbGlass, rRim
  });

  const matBody = makeMat('mat_marquee_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.16, hdrClearcoat: 0.55
  });
  const matInner = makeMat('mat_marquee_inner', 'secondary_trim', {
    color: pal.inner, roughness: 0.46, metalness: 0.04
  });
  const matTrim = makeMat('mat_marquee_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPlinth = makeMat('mat_marquee_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matDarkMetal = makeMat('mat_marquee_dark_metal', 'metal_hardware', {
    color: pal.dark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBulbGlass = makeMat('mat_marquee_glass', 'glass_clear', {
    color: '#FFF8EB', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matBulbCore = makeMat('mat_marquee_bulb_core', 'emissive_core', {
    color: bulbHex, roughness: 0.12, metalness: 0.08,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.45,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.broadway_crimson;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_marquee_body) matByName.mat_marquee_body.color.set(p.body);
    if (matByName.mat_marquee_inner) matByName.mat_marquee_inner.color.set(p.inner);
    if (matByName.mat_marquee_trim) matByName.mat_marquee_trim.color.set(p.trim);
    if (matByName.mat_marquee_plinth) matByName.mat_marquee_plinth.color.set(p.plinth);
    if (matByName.mat_marquee_dark_metal) matByName.mat_marquee_dark_metal.color.set(p.dark);
    if (matByName.mat_marquee_bulb_core) {
      matByName.mat_marquee_bulb_core.color.set(bHex);
      setDayEmissive(matByName.mat_marquee_bulb_core, bHex, 0.45);
      setNightEmissive(matByName.mat_marquee_bulb_core, bHex, 1.65);
    }
  });

  const LETTER_DATA = {
    A: {
      outer: [
        [-0.39 * S, -0.48 * S], [-0.20 * S, -0.48 * S], [-0.145 * S, -0.24 * S],
        [0.145 * S, -0.24 * S], [0.20 * S, -0.48 * S], [0.39 * S, -0.48 * S],
        [0.12 * S, 0.48 * S], [-0.12 * S, 0.48 * S]
      ],
      holes: [
        [[0.0, 0.22 * S], [0.105 * S, -0.08 * S], [-0.105 * S, -0.08 * S]]
      ],
      bulbs: [
        [0.0, 0.36 * S],
        [-0.105 * S, 0.16 * S], [-0.175 * S, -0.02 * S], [-0.235 * S, -0.20 * S], [-0.285 * S, -0.38 * S],
        [0.105 * S, 0.16 * S], [0.175 * S, -0.02 * S], [0.235 * S, -0.20 * S], [0.285 * S, -0.38 * S],
        [-0.075 * S, -0.16 * S], [0.075 * S, -0.16 * S]
      ],
      footXs: [-0.295 * S, 0.295 * S],
      rearBoxPos: [0.0, -0.16 * S],
      keyholePts: [[-0.14 * S, 0.08 * S], [0.14 * S, 0.08 * S]],
      starAnchorX: 0.07 * S
    },
    M: {
      outer: [
        [-0.44 * S, -0.48 * S], [-0.25 * S, -0.48 * S], [-0.25 * S, 0.10 * S],
        [-0.08 * S, -0.22 * S], [0.08 * S, -0.22 * S], [0.25 * S, 0.10 * S],
        [0.25 * S, -0.48 * S], [0.44 * S, -0.48 * S], [0.44 * S, 0.48 * S],
        [0.24 * S, 0.48 * S], [0.0, 0.02 * S], [-0.24 * S, 0.48 * S], [-0.44 * S, 0.48 * S]
      ],
      holes: [],
      bulbs: [
        [-0.345 * S, -0.38 * S], [-0.345 * S, -0.19 * S], [-0.345 * S, 0.0], [-0.345 * S, 0.19 * S], [-0.345 * S, 0.38 * S],
        [0.345 * S, -0.38 * S], [0.345 * S, -0.19 * S], [0.345 * S, 0.0], [0.345 * S, 0.19 * S], [0.345 * S, 0.38 * S],
        [-0.17 * S, 0.18 * S], [0.0, -0.10 * S], [0.17 * S, 0.18 * S]
      ],
      footXs: [-0.345 * S, 0.345 * S],
      rearBoxPos: [0.0, -0.09 * S],
      keyholePts: [[-0.345 * S, 0.28 * S], [0.345 * S, 0.28 * S]],
      starAnchorX: 0.34 * S
    },
    H: {
      outer: [
        [-0.38 * S, -0.48 * S], [-0.18 * S, -0.48 * S], [-0.18 * S, -0.09 * S],
        [0.18 * S, -0.09 * S], [0.18 * S, -0.48 * S], [0.38 * S, -0.48 * S],
        [0.38 * S, 0.48 * S], [0.18 * S, 0.48 * S], [0.18 * S, 0.09 * S],
        [-0.18 * S, 0.09 * S], [-0.18 * S, 0.48 * S], [-0.38 * S, 0.48 * S]
      ],
      holes: [],
      bulbs: [
        [-0.28 * S, -0.38 * S], [-0.28 * S, -0.19 * S], [-0.28 * S, 0.0], [-0.28 * S, 0.19 * S], [-0.28 * S, 0.38 * S],
        [0.28 * S, -0.38 * S], [0.28 * S, -0.19 * S], [0.28 * S, 0.0], [0.28 * S, 0.19 * S], [0.28 * S, 0.38 * S],
        [-0.09 * S, 0.0], [0.09 * S, 0.0]
      ],
      footXs: [-0.28 * S, 0.28 * S],
      rearBoxPos: [0.0, 0.0],
      keyholePts: [[-0.28 * S, 0.28 * S], [0.28 * S, 0.28 * S]],
      starAnchorX: 0.28 * S
    }
  };
  const spec = LETTER_DATA[letterShape] || LETTER_DATA.A;

  // Main painted channel letter housing + proud front reflective faceplate
  const bodyGeo = makeBeveledExtrude(spec.outer, L.bodyD - 0.012 * S, 0.012 * S, {
    axis: 'z',
    holes: spec.holes,
    cornerRadius: 0.014 * S,
    cornerSegments: 2,
    bevelSegments: 2
  });
  const letterBody = markNamedPart(makeMesh('marquee_letter_body', bodyGeo, matBody));
  letterBody.position.set(0, L.letterCenterY, -0.006 * S);
  animGroup.add(letterBody);
  bodyGeo.dispose();

  const facePlateGeo = makeBeveledExtrude(spec.outer, 0.018 * S, 0.004 * S, {
    axis: 'z',
    holes: spec.holes,
    cornerRadius: 0.014 * S,
    cornerSegments: 2,
    bevelSegments: 1
  });
  const facePlate = markNamedPart(makeMesh('marquee_reflector_face', facePlateGeo, matInner));
  facePlate.position.set(0, L.letterCenterY, L.frontFaceZ - 0.009 * S);
  animGroup.add(facePlate);
  facePlateGeo.dispose();

  // Proud metallic marquee channel rim wrapping outer contour (and inner counter hole on 'A')
  const outerRimPts = spec.outer.map(([x, y]) => [x, L.letterCenterY + y, L.frontFaceZ + 0.012 * S]);
  const outerRimGeo = bakeConvexEdgeHighlight(makeTaperedTube(outerRimPts, L.rRim, spec.outer.length * 4, 8, {
    closed: true, profile: 'rect', aspect: 1.45, normalHint: [0, 0, 1]
  }));
  const outerRim = markNamedPart(makeMesh('marquee_channel_rim_outer', outerRimGeo, matTrim));
  animGroup.add(outerRim);
  outerRimGeo.dispose();

  for (let hIdx = 0; hIdx < spec.holes.length; hIdx++) {
    const holeRimPts = spec.holes[hIdx].map(([x, y]) => [x, L.letterCenterY + y, L.frontFaceZ + 0.012 * S]);
    const holeRimGeo = bakeConvexEdgeHighlight(makeTaperedTube(holeRimPts, L.rRim * 0.85, holeRimPts.length * 4, 8, {
      closed: true, profile: 'rect', aspect: 1.40, normalHint: [0, 0, 1]
    }));
    const holeRim = markNamedPart(makeMesh(`marquee_channel_rim_hole_${hIdx + 1}`, holeRimGeo, matTrim));
    animGroup.add(holeRim);
    holeRimGeo.dispose();
  }

  // Sculpted G40 carnival marquee bulbs (brass socket + glowing filament core + clear glass globe)
  const socketProfile = [
    [0.0, 0.0],
    [L.rSocket * 1.18, 0.0],
    [L.rSocket * 1.12, 0.006 * S],
    [L.rSocket * 0.96, 0.009 * S],
    [L.rSocket * 1.04, 0.015 * S],
    [L.rSocket * 0.92, 0.022 * S],
    [0.0, 0.022 * S]
  ];
  const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile(socketProfile, 10));
  const coreGeo = new THREE.SphereGeometry(L.rBulbCore, 8, 6);
  const glassGeo = new THREE.SphereGeometry(L.rBulbGlass, 12, 8);

  for (let i = 0; i < spec.bulbs.length; i++) {
    const [bx, by] = spec.bulbs[i];
    const worldY = L.letterCenterY + by;
    const sock = makeMesh(`marquee_bulb_socket_${i + 1}`, socketGeo, matTrim);
    sock.rotation.x = Math.PI * 0.5;
    sock.position.set(bx, worldY, L.frontFaceZ - 0.004 * S);
    animGroup.add(sock);

    const core = makeMesh(`marquee_bulb_core_${i + 1}`, coreGeo, matBulbCore, false);
    core.position.set(bx, worldY, L.frontFaceZ + 0.036 * S);
    animGroup.add(core);

    const globe = makeMesh(`marquee_bulb_glass_${i + 1}`, glassGeo, matBulbGlass, false);
    globe.position.set(bx, worldY, L.frontFaceZ + 0.038 * S);
    animGroup.add(globe);
  }
  socketGeo.dispose();
  coreGeo.dispose();
  glassGeo.dispose();

  // Asymmetric spinning Broadway star finial on upper-right shoulder
  const starPost = makeMesh('marquee_star_stem', makeRoundedBox(0.022 * S, 0.068 * S, 0.022 * S, 0.006 * S, 2, 2.4), matTrim);
  starPost.position.set(spec.starAnchorX, L.letterCenterY + L.letterH * 0.5 + 0.022 * S, 0);
  animGroup.add(starPost);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [spec.starAnchorX, L.letterCenterY + L.letterH * 0.5 + 0.088 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
  }));
  const starPts = [];
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2 + Math.PI * 0.5;
    const rad = k % 2 === 0 ? 0.064 * S : 0.028 * S;
    starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.020 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
  corePivot.add(makeMesh('marquee_star_crest', starGeo, matTrim));
  starGeo.dispose();
  corePivot.add(makeMesh('marquee_star_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matBulbCore, false));

  // Rear service junction box, rotary dimmer knob, wall-mount keyholes & braided power cable (BACK 3/4 detail)
  const rearBoxW = 0.20 * S;
  const rearBoxH = 0.14 * S;
  const rearBoxD = 0.044 * S;
  const rearBoxY = L.letterCenterY + spec.rearBoxPos[1];
  const rearBox = markNamedPart(makeMesh('marquee_rear_junction_box', makeRecessedPanel(rearBoxW, rearBoxH, rearBoxD, 0.022 * S, 0.016 * S, 0.006 * S, { face: '-z' }), matDarkMetal));
  rearBox.position.set(spec.rearBoxPos[0], rearBoxY, L.backFaceZ - rearBoxD * 0.36);
  animGroup.add(rearBox);

  const dimmerProfile = [
    [0.0, 0.0], [0.024 * S, 0.0], [0.024 * S, 0.014 * S], [0.018 * S, 0.024 * S], [0.0, 0.024 * S]
  ];
  const dimmerGeo = bakeConvexEdgeHighlight(makeLatheProfile(dimmerProfile, 10));
  const dimmerKnob = makeMesh('marquee_rear_dimmer_knob', dimmerGeo, matTrim);
  dimmerKnob.rotation.x = -Math.PI * 0.5;
  dimmerKnob.position.set(spec.rearBoxPos[0] + 0.036 * S, rearBoxY, L.backFaceZ - rearBoxD * 0.72);
  animGroup.add(dimmerKnob);
  dimmerGeo.dispose();

  const keyholeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.068 * S, 0.014 * S, 0.005 * S, 2, 2.4));
  for (let ki = 0; ki < spec.keyholePts.length; ki++) {
    const [kx, ky] = spec.keyholePts[ki];
    const plate = makeMesh(`marquee_rear_keyhole_${ki + 1}`, keyholeGeo, matTrim);
    plate.position.set(kx, L.letterCenterY + ky, L.backFaceZ - 0.004 * S);
    animGroup.add(plate);
  }
  keyholeGeo.dispose();

  const cordBottomY = hasPedestal ? L.plinthH - 0.015 * S : 0.018 * S;
  const cordPts = [
    [spec.rearBoxPos[0] - 0.042 * S, rearBoxY - rearBoxH * 0.35, L.backFaceZ - rearBoxD * 0.55],
    [spec.rearBoxPos[0] - 0.065 * S, (rearBoxY + cordBottomY) * 0.55, L.backFaceZ - 0.068 * S],
    [spec.rearBoxPos[0] - 0.025 * S, cordBottomY + 0.045 * S, L.backFaceZ - 0.048 * S],
    [spec.rearBoxPos[0] - 0.015 * S, cordBottomY, hasPedestal ? -L.plinthD * 0.24 : L.backFaceZ + 0.015 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.009 * S, 14, 8, { profile: 'round' });
  animGroup.add(makeMesh('marquee_power_cord', cordGeo, matPlinth));
  cordGeo.dispose();

  // Base support: stepped Art-Deco showcase pedestal + spec plaque OR freestanding rubberized brass feet
  if (hasPedestal) {
    const plinth = markNamedPart(makeMesh('marquee_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTrim = makeMesh('marquee_plinth_trim', makeRoundedBox(L.plinthW * 0.94, 0.022 * S, L.plinthD * 0.92, 0.008 * S, 2, 2.5), matTrim);
    plinthTrim.position.set(0, L.plinthH + 0.004 * S, 0);
    animGroup.add(plinthTrim);

    const pFootGeo = makeRoundedBox(0.095 * S, 0.026 * S, 0.095 * S, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pf = makeMesh(`marquee_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pFootGeo, matTrim);
        pf.position.set(sx * (L.plinthW * 0.42), 0.013 * S, sz * (L.plinthD * 0.36));
        animGroup.add(pf);
      }
    }
    pFootGeo.dispose();

    const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.riserH + 0.030 * S, L.bodyD * 0.78, 0.012 * S, 2, 2.5));
    for (let fi = 0; fi < spec.footXs.length; fi++) {
      const riser = makeMesh(`marquee_riser_${fi + 1}`, riserGeo, matDarkMetal);
      riser.position.set(spec.footXs[fi], L.plinthH + L.riserH * 0.5, 0);
      animGroup.add(riser);
    }
    riserGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh('marquee_plaque_bezel', makeRoundedBox(0.36 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6), matTrim));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_marquee_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#14171F';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.trim;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF5E1';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(`BROADWAY "${letterShape}"`, w * 0.5, h * 0.40, w - 64);
      ctx2d.fillStyle = bulbHex;
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('MARQUEE SERIES · V1', w * 0.5, h * 0.74, w - 80);
    }, {
      width: 512, height: 144, roughness: 0.30, metalness: 0.22,
      dayEmissive: bulbHex, dayEmissiveIntensity: 0.22,
      nightEmissive: bulbHex, nightEmissiveIntensity: 1.15,
      nightUseAccent: true
    });
    mountSurfaceDecal('marquee_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.064 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  } else {
    const padGeo = makeRoundedBox(0.18 * S, L.riserH + 0.016 * S, L.bodyD + 0.035 * S, 0.010 * S, 2, 2.5);
    for (let fi = 0; fi < spec.footXs.length; fi++) {
      const pad = makeMesh(`marquee_base_pad_${fi + 1}`, padGeo, matPlinth);
      pad.position.set(spec.footXs[fi], L.riserH * 0.5, 0);
      animGroup.add(pad);
    }
    padGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.letterCenterY + L.letterH * 0.5 + 0.16 * S, 0], [0, 0, 0], {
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