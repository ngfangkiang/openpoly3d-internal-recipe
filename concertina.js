// Asset: concertina | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Artisan Hexagonal Concertina with articulated prismatic bellows, pearl buttons, leather straps, and optional velvet display cradle.

export const meta = {
  id: 'concertina',
  name: 'Artisan Hexagonal Concertina',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['musical_instrument', 'expandable_bellows', 'stage_display_prop', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'concertina', 'accordion', 'instrument', 'folk', 'artisan', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top flat crown of the concertina for status VFX, music notes, or small stage props',
    slot_1: 'Front stage plinth corner for a tuning fork, sheet music scroll, or small pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rosewood_brass',
      options: ['rosewood_brass', 'ebony_silver', 'celestial_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pleatCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rosewood Stage Hero',
      values: { colorway: 'rosewood_brass', accentColor: '', pleatCount: 6, hasDisplayStand: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Concertina',
      values: { colorway: 'ebony_silver', accentColor: '', pleatCount: 4, hasDisplayStand: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Celestial Draw',
      values: { colorway: 'celestial_ivory', accentColor: '', pleatCount: 8, hasDisplayStand: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Stage Glow Recital',
      values: { colorway: 'rosewood_brass', accentColor: '#FF9E2C', pleatCount: 7, hasDisplayStand: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Ebony Full-Draw Solo',
      values: { colorway: 'ebony_silver', accentColor: '#00E5FF', pleatCount: 5, hasDisplayStand: false, openAmount: 0.9, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'acoustic_guitar_stand',
    'brass_stage_metronome',
    'vintage_ribbon_microphone',
    'wooden_sheet_music_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rosewood_brass', 'ebony_silver', 'celestial_ivory'], 'rosewood_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pleatCount = clampInt(options.pleatCount, 4, 8, 6);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, pleatCount, hasDisplayStand, openAmount, nightMode, scale: S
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
    rosewood_brass: {
      wood: '#6E3426',
      bellows: '#8C2D38',
      leather: '#4A2E1B',
      metal: '#D4A24C',
      button: '#FFF5E4',
      velvet: '#2F4858',
      glow: '#FF9E2C'
    },
    ebony_silver: {
      wood: '#2D3138',
      bellows: '#2A4D69',
      leather: '#23262B',
      metal: '#C2CDD8',
      button: '#F2F6FA',
      velvet: '#5C2434',
      glow: '#00E5FF'
    },
    celestial_ivory: {
      wood: '#E2CEB0',
      bellows: '#3B6E5C',
      leather: '#7A4E2D',
      metal: '#E2B454',
      button: '#FFF8EC',
      velvet: '#2B4C3F',
      glow: '#FF6B9D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rosewood_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rBody = 0.165 * S;
  const hexFlatH = rBody * 0.8660254;
  const rBellows = rBody * 0.88;
  const endThick = 0.044 * S;
  const restHalfBellows = (0.044 + pleatCount * 0.014) * S;
  const slideStroke = (0.042 + pleatCount * 0.008) * S;
  const activeHalfBellows = restHalfBellows + openAmount * slideStroke;
  const footH = 0.016 * S;
  const plinthH = 0.038 * S;
  const standH = hasDisplayStand ? 0.092 * S : 0;
  const centerY = hasDisplayStand ? (standH + hexFlatH + 0.008 * S) : (footH + hexFlatH);
  const plinthW = (activeHalfBellows + endThick) * 2 + 0.09 * S;
  const plinthD = rBody * 1.92;
  const topY = centerY + hexFlatH;

  const L = strictLayout({
    S, pleatCount, hasDisplayStand, rBody, hexFlatH, rBellows, endThick,
    restHalfBellows, slideStroke, activeHalfBellows, footH, plinthH, standH,
    centerY, plinthW, plinthD, topY,
    rBtn: 0.0135 * S,
    rThumbRing: 0.024 * S
  });

  const matWood = makeMat('mat_concertina_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.68,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matBellows = makeMat('mat_concertina_bellows', 'cloth_accent', {
    color: pal.bellows,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_concertina_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.78,
    metalness: 0.03,
    microKind: 'leather'
  });
  const matMetal = makeMat('mat_concertina_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matButton = makeMat('mat_concertina_button', 'primary_surface', {
    color: pal.button,
    roughness: 0.16,
    metalness: 0.08,
    clearcoat: 0.45,
    clearcoatRoughness: 0.15
  });
  const matVelvet = makeMat('mat_concertina_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.90,
    metalness: 0.01,
    microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_concertina_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matFretDecal = makeCanvasDecal('mat_concertina_fretwork', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B1B12';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E0B45A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C9963B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.62, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 3;
      const px = cx + Math.cos(ang) * rOuter * 0.78;
      const py = cy + Math.sin(ang) * rOuter * 0.78;
      ctx2d.fillStyle = '#E6BD66';
      ctx2d.beginPath();
      ctx2d.arc(px, py, 10, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.strokeStyle = '#E0B45A';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * 18, cy + Math.sin(ang) * 18);
      ctx2d.lineTo(px, py);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.45 });

  const matPlaqueDecal = makeCanvasDecal('mat_concertina_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332214';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6D588';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CONCERTINA NO. 48', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, transparent: false, roughness: 0.28, metalness: 0.42 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rosewood_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_concertina_wood) matByName.mat_concertina_wood.color.set(p.wood);
    if (matByName.mat_concertina_bellows) matByName.mat_concertina_bellows.color.set(p.bellows);
    if (matByName.mat_concertina_leather) matByName.mat_concertina_leather.color.set(p.leather);
    if (matByName.mat_concertina_metal) matByName.mat_concertina_metal.color.set(p.metal);
    if (matByName.mat_concertina_button) matByName.mat_concertina_button.color.set(p.button);
    if (matByName.mat_concertina_velvet) matByName.mat_concertina_velvet.color.set(p.velvet);
    if (matByName.mat_concertina_glow) {
      matByName.mat_concertina_glow.color.set(g);
      setDayEmissive(matByName.mat_concertina_glow, g, 0.16);
      setNightEmissive(matByName.mat_concertina_glow, g, 1.45);
    }
  });

  // Build hexagonal 2D profiles: flat top/bottom at v = ±0.866*r, pointed front/back at u = ±r
  const makeHex2D = (radius) => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };
  // Matching loft profile in (N=+Y, B=+Z) plane
  const hexLoftProfile = [];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    hexLoftProfile.push([Math.sin(a), Math.cos(a)]);
  }

  // ---- Primary: Pleated Bellows Core + Leather Fold Tapes ----
  const bellowsEmbed = 0.012 * S;
  const totalBellowsSpan = (L.activeHalfBellows + bellowsEmbed) * 2;
  const pathCount = L.pleatCount * 2 + 1;
  const bellowsPath = [];
  const bellowsStations = [];
  for (let i = 0; i < pathCount; i++) {
    const t = i / (pathCount - 1);
    const xPos = -L.activeHalfBellows - bellowsEmbed + t * totalBellowsSpan;
    const isPeak = (i % 2) === 1;
    const rad = isPeak ? L.rBellows : L.rBellows * 0.85;
    bellowsPath.push([xPos, L.centerY, 0]);
    bellowsStations.push({ t, profile: hexLoftProfile, scaleX: rad, scaleY: rad });
  }
  const bellowsGeo = makeLoftSurface(bellowsPath, bellowsStations, {
    tubularSeg: L.pleatCount * 2,
    radialSeg: 6,
    normalHint: [0, 1, 0],
    binormalHint: [0, 0, 1],
    smoothStep: false,
    smoothCapNormals: false
  });
  const bellowsMesh = markNamedPart(makeMesh('concertina_bellows', bellowsGeo, matBellows));
  animGroup.add(bellowsMesh);
  bellowsGeo.dispose();

  const ridgeTapeGeo = makeBeveledExtrude(makeHex2D(L.rBellows + 0.004 * S), 0.008 * S, 0.002 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  });
  for (let p = 0; p < L.pleatCount; p++) {
    const tPeak = (p * 2 + 1) / (pathCount - 1);
    const xPeak = -L.activeHalfBellows - bellowsEmbed + tPeak * totalBellowsSpan;
    const tape = makeMesh(`bellows_pleat_tape_${p + 1}`, ridgeTapeGeo, matLeather);
    tape.position.set(xPeak, L.centerY, 0);
    animGroup.add(tape);
  }
  ridgeTapeGeo.dispose();

  // ---- Secondary & Tertiary: Articulated Left (+X) & Right (-X) End-Boxes ----
  const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHex2D(L.rBody), L.endThick, 0.009 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHex2D(L.rBody + 0.005 * S), 0.014 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 1
  }));
  const soundboardGeo = makeBeveledExtrude(makeHex2D(L.rBody * 0.72), 0.008 * S, 0.002 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1
  });
  const fretGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHex2D(L.rBody * 0.80), 0.008 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const btnCapGeo = makeLatheProfile([
    [0, 0],
    [L.rBtn * 1.05, 0],
    [L.rBtn * 1.05, 0.007 * S],
    [L.rBtn * 0.92, 0.015 * S],
    [L.rBtn * 0.52, 0.020 * S],
    [0, 0.0215 * S]
  ], 10);
  const btnCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rBtn * 1.24, 0],
    [L.rBtn * 1.18, 0.006 * S],
    [0, 0.006 * S]
  ], 10);
  const studGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.013 * S, 0.012 * S],
    [0.009 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 8);
  const footGeo = makeRoundedBox(0.022 * S, L.footH + 0.008 * S, 0.030 * S, 0.005 * S, 1, 2.5);

  const btnCoordsYZ = [
    [0.0, 0.052],
    [0.042, 0.024],
    [-0.042, 0.024],
    [0.054, -0.028],
    [0.0, -0.004],
    [-0.054, -0.028],
    [0.0, -0.056]
  ];

  let endboxLOff = null;

  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pivot = markNamedPart(mountPivotAtLocal(`endbox_${tag}_pivot`, animGroup, [sgn * L.restHalfBellows, L.centerY, 0], {
      role: 'bellows_slide',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: sgn > 0 ? [0, L.slideStroke] : [-L.slideStroke, 0] },
      defaultOpenRatio: openAmount
    }));
    const off = makeOffsetGroup(pivot, `endbox_${tag}_offset`, { pos: [sgn * openAmount * L.slideStroke, 0, 0] });
    if (sgn > 0) endboxLOff = off;

    const frame = markNamedPart(makeMesh(`endbox_frame_${tag}`, frameGeo, matWood));
    frame.position.set(sgn * L.endThick * 0.5, 0, 0);
    off.add(frame);

    const rim = makeMesh(`endbox_rim_${tag}`, rimGeo, matMetal);
    rim.position.set(sgn * 0.009 * S, 0, 0);
    off.add(rim);

    const soundboard = makeMesh(`endbox_acoustic_core_${tag}`, soundboardGeo, matGlow, false);
    soundboard.position.set(sgn * (L.endThick - 0.002 * S), 0, 0);
    off.add(soundboard);

    const fretPlate = markNamedPart(makeMesh(`endbox_fretwork_${tag}`, fretGeo, matMetal));
    fretPlate.position.set(sgn * (L.endThick + 0.005 * S), 0, 0);
    off.add(fretPlate);

    mountSurfaceDecal(`endbox_fret_decal_${tag}`, fretPlate, matFretDecal, [L.rBody * 1.24, L.rBody * 1.24], {
      face: sgn > 0 ? '+x' : '-x',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: off
    });

    const rotBtnZ = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    for (let bi = 0; bi < btnCoordsYZ.length; bi++) {
      const [by, bz] = btnCoordsYZ[bi];
      const collar = makeMesh(`btn_collar_${tag}_${bi + 1}`, btnCollarGeo, matMetal);
      collar.rotation.z = rotBtnZ;
      collar.position.set(sgn * (L.endThick + 0.008 * S), by * S, bz * S);
      const cap = makeMesh(`btn_pearl_${tag}_${bi + 1}`, btnCapGeo, matButton);
      cap.rotation.z = rotBtnZ;
      cap.position.set(sgn * (L.endThick + 0.010 * S), by * S, bz * S);
      off.add(collar, cap);
    }

    // Ergonomic arched leather hand strap along the rear-outer palm zone
    const strapPts = [
      [sgn * (L.endThick + 0.004 * S), 0.095 * S, -0.052 * S],
      [sgn * (L.endThick + 0.036 * S), 0.062 * S, -0.062 * S],
      [sgn * (L.endThick + 0.048 * S), 0.0, -0.064 * S],
      [sgn * (L.endThick + 0.036 * S), -0.062 * S, -0.062 * S],
      [sgn * (L.endThick + 0.004 * S), -0.095 * S, -0.052 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 12, 8, {
      profile: 'strap', aspect: 2.6, normalHint: [sgn, 0, 0]
    });
    const strap = markNamedPart(makeMesh(`hand_strap_${tag}`, strapGeo, matLeather));
    off.add(strap);
    strapGeo.dispose();

    for (const sy of [-1, 1]) {
      const stud = makeMesh(`strap_stud_${tag}_${sy > 0 ? 'top' : 'bot'}`, studGeo, matMetal);
      stud.rotation.z = rotBtnZ;
      stud.position.set(sgn * (L.endThick + 0.002 * S), sy * 0.095 * S, -0.052 * S);
      off.add(stud);
    }

    // Functional asymmetry: Left brass thumb-ring vs Right air-release lever + glowing jewel
    if (sgn > 0) {
      const thumbRing = markNamedPart(makeMesh('thumb_ring_l', new THREE.TorusGeometry(L.rThumbRing, 0.0055 * S, 8, 16), matMetal));
      thumbRing.rotation.y = Math.PI * 0.5;
      thumbRing.position.set(L.endThick + 0.022 * S, 0.068 * S, 0.056 * S);
      off.add(thumbRing);
      makeStrutBetween('thumb_ring_stem_l', [L.endThick, 0.068 * S, 0.056 * S], [L.endThick + 0.014 * S, 0.068 * S, 0.056 * S], 0.006 * S, matMetal, { parent: off });
    } else {
      const valveLever = markNamedPart(makeMesh('air_valve_lever_r', bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.042 * S, 0.018 * S, 0.004 * S, 1, 2.6)), matMetal));
      valveLever.position.set(-(L.endThick + 0.014 * S), 0.072 * S, 0.052 * S);
      const valveJewel = makeMesh('air_valve_jewel_r', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0))), matGlow, false);
      valveJewel.position.set(-(L.endThick + 0.023 * S), 0.082 * S, 0.052 * S);
      off.add(valveLever, valveJewel);
    }

    // Brass feet under bottom hexagonal flat edge (embed into end-box bottom)
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`endbox_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sgn * L.endThick * 0.5, -L.hexFlatH - L.footH * 0.5 + 0.002 * S, sz * 0.048 * S);
      off.add(foot);
    }
  }

  frameGeo.dispose();
  rimGeo.dispose();
  soundboardGeo.dispose();
  fretGeo.dispose();
  btnCapGeo.dispose();
  btnCollarGeo.dispose();
  studGeo.dispose();
  footGeo.dispose();

  // ---- Optional Structure: Sculpted Wooden & Velvet Stage Display Cradle Stand ----
  if (L.hasDisplayStand) {
    const plinthMesh = markNamedPart(makeMesh('stand_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, 2.4, 0.94), matWood));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const trimBand = makeMesh('stand_plinth_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.008 * S, 0.010 * S, L.plinthD + 0.008 * S, 0.004 * S, 1, 2.6)), matMetal);
    trimBand.position.set(0, L.plinthH * 0.28, 0);
    animGroup.add(trimBand);

    const plaqueFrame = markNamedPart(makeMesh('stand_nameplate', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.026 * S, 0.009 * S, 0.003 * S, 1, 2.6)), matMetal));
    mountOnBounds(plaqueFrame, plinthMesh, '+z', 0.002 * S, [0, 0.002 * S, 0], animGroup);
    mountSurfaceDecal('stand_nameplate_decal', plaqueFrame, matPlaqueDecal, [0.142 * S, 0.020 * S], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const yokeH = L.standH - L.plinthH + 0.024 * S;
    const yokePts = [
      [-0.088 * S, 0],
      [0.088 * S, 0],
      [0.078 * S, yokeH + 0.026 * S],
      [0.048 * S, yokeH + 0.026 * S],
      [0.036 * S, yokeH - 0.004 * S],
      [-0.036 * S, yokeH - 0.004 * S],
      [-0.048 * S, yokeH + 0.026 * S],
      [-0.078 * S, yokeH + 0.026 * S]
    ];
    const yokeGeo = makeBeveledExtrude(yokePts, 0.026 * S, 0.005 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
    });
    const padGeo = makeRoundedBox(0.032 * S, 0.012 * S, 0.092 * S, 0.005 * S, 1, 2.2);

    const yokeX = L.activeHalfBellows + L.endThick * 0.5;
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const yoke = markNamedPart(makeMesh(`stand_yoke_${tag}`, yokeGeo, matWood));
      yoke.position.set(sgn * yokeX, L.plinthH - 0.006 * S, 0);
      const pad = makeMesh(`stand_velvet_pad_${tag}`, padGeo, matVelvet);
      pad.position.set(sgn * yokeX, L.standH + 0.002 * S, 0);
      animGroup.add(yoke, pad);
    }
    yokeGeo.dispose();
    padGeo.dispose();

    // Rear brass stretcher rail connecting both yokes for Back 3/4 detail
    makeStrutBetween('stand_rear_stretcher', [-yokeX, L.plinthH + 0.028 * S, -0.052 * S], [yokeX, L.plinthH + 0.028 * S, -0.052 * S], 0.008 * S, matMetal, {
      parent: animGroup, embed: 0.012 * S
    });
  }

  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.34, L.hasDisplayStand ? L.plinthH : 0, L.plinthD * 0.34], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  if (endboxLOff) {
    addSocket('grip_offhand', endboxLOff, [L.endThick + 0.036 * S, 0, -0.042 * S], [0, 0, 0], {
      provides: 'tool',
      accepts: ['vfx_status']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_concertina_body',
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