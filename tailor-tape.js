// Asset: tailor_tape | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Coiled flexible tailor's measuring tape with optional artisan retractable drum case, brass tips, and sewing pins.
// Archetype: interactive_prop | Rig: static_diorama | Alignment: bottom-only

export const meta = {
  id: 'tailor_tape',
  name: 'Tailor Measuring Tape',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['tailor', 'sewing', 'craft', 'measuring_tape', 'atelier', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the tape drum or bobbin for stacking small sewing props',
    slot_1: 'Brass eyelet at the unrolled tape tip for hanging or attaching tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_yellow',
      options: ['classic_yellow', 'atelier_cream', 'emerald_tailor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unrollLength: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.35,
      max: 0.90,
      step: 0.05
    },
    hasRetractableCase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTailorPins: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Yellow Atelier',
      values: {
        colorway: 'classic_yellow',
        accentColor: '',
        unrollLength: 0.62,
        hasRetractableCase: true,
        hasTailorPins: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Loose Coil',
      values: {
        colorway: 'atelier_cream',
        accentColor: '',
        unrollLength: 0.35,
        hasRetractableCase: false,
        hasTailorPins: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Emerald Reel',
      values: {
        colorway: 'emerald_tailor',
        accentColor: '',
        unrollLength: 0.90,
        hasRetractableCase: true,
        hasTailorPins: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Luminous Tailor Reel',
      values: {
        colorway: 'emerald_tailor',
        accentColor: '#00E5FF',
        unrollLength: 0.68,
        hasRetractableCase: true,
        hasTailorPins: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Pinned Open Coil',
      values: {
        colorway: 'classic_yellow',
        accentColor: '#FF9E2C',
        unrollLength: 0.78,
        hasRetractableCase: false,
        hasTailorPins: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'tailor_shears',
    'wooden_thread_spool',
    'velvet_pincushion',
    'sewing_button_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_yellow', 'atelier_cream', 'emerald_tailor'], 'classic_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unrollLength = clamp(options.unrollLength, 0.35, 0.90, 0.62);
  const hasRetractableCase = options.hasRetractableCase !== undefined ? Boolean(options.hasRetractableCase) : true;
  const hasTailorPins = options.hasTailorPins !== undefined ? Boolean(options.hasTailorPins) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, unrollLength, hasRetractableCase, hasTailorPins, nightMode, scale: scaleVal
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
    classic_yellow: {
      tape: '#F2C94C',
      caseBody: '#C93B4B',
      leather: '#5A3A22',
      wood: '#9C6B3F',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      ink: '#2A2F36',
      pad: '#8E2F3D',
      accent: '#FF9E2C'
    },
    atelier_cream: {
      tape: '#FFF2D6',
      caseBody: '#6E3540',
      leather: '#4E3022',
      wood: '#855732',
      brass: '#DFB35C',
      steel: '#C5CFD9',
      ink: '#312A26',
      pad: '#3B6E5C',
      accent: '#FF3B6B'
    },
    emerald_tailor: {
      tape: '#E8F3E4',
      caseBody: '#2E6F52',
      leather: '#4A3828',
      wood: '#7A5230',
      brass: '#D8AB54',
      steel: '#BCC8D4',
      ink: '#222A2B',
      pad: '#C93B4B',
      accent: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_yellow;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rDrum = 0.24 * S;
  const rCoilInner = 0.072 * S;
  const rCoilOuter = 0.212 * S;
  const tapeH = 0.142 * S;
  const tapeThick = 0.014 * S;
  const caseH = 0.192 * S;
  const footH = 0.012 * S;
  const coilCenterX = -0.15 * S;
  const coilCenterZ = -0.07 * S;
  const unrollSpan = unrollLength * S;
  const tapeMidY = hasRetractableCase ? (footH + 0.022 * S + tapeH * 0.5) : (tapeH * 0.5);
  const L = strictLayout({
    S, rDrum, rCoilInner, rCoilOuter, tapeH, tapeThick, caseH, footH,
    coilCenterX, coilCenterZ, unrollSpan, tapeMidY
  });

  const matTape = makeMat('mat_tape_ribbon', 'cloth_accent', {
    color: pal.tape, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matCase = makeMat('mat_case_body', 'primary_surface', {
    color: pal.caseBody, roughness: 0.44, metalness: 0.05,
    weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_leather_trim', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matWood = makeMat('mat_bobbin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_pins', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matInk = makeMat('mat_ink_markings', 'secondary_trim', {
    color: pal.ink, roughness: 0.86, metalness: 0.02
  });
  const matPad = makeMat('mat_pin_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matAccent = makeMat('mat_accent_gem', 'emissive_core', {
    color: accentHex, roughness: 0.12, metalness: 0.14,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.16,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_tape_ribbon) matByName.mat_tape_ribbon.color.set(p.tape);
    if (matByName.mat_case_body) matByName.mat_case_body.color.set(p.caseBody);
    if (matByName.mat_leather_trim) matByName.mat_leather_trim.color.set(p.leather);
    if (matByName.mat_bobbin_wood) matByName.mat_bobbin_wood.color.set(p.wood);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
    if (matByName.mat_steel_pins) matByName.mat_steel_pins.color.set(p.steel);
    if (matByName.mat_ink_markings) matByName.mat_ink_markings.color.set(p.ink);
    if (matByName.mat_pin_pad) matByName.mat_pin_pad.color.set(p.pad);
    if (matByName.mat_accent_gem) {
      matByName.mat_accent_gem.color.set(aHex);
      setDayEmissive(matByName.mat_accent_gem, aHex, 0.16);
      setNightEmissive(matByName.mat_accent_gem, aHex, 1.35);
    }
  });

  const matDialDecal = makeCanvasDecal('mat_tailor_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3A312A';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * Math.PI * 2;
      const rIn = i % 2 === 0 ? w * 0.34 : w * 0.37;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx2d.lineTo(cx + Math.cos(ang) * (w * 0.41), cy + Math.sin(ang) * (w * 0.41));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#3A312A';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('150 CM', cx, cy - 22, w * 0.56);
    ctx2d.fillStyle = '#8C4A32';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('ATELIER', cx, cy + 30, w * 0.52);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.08, clipCircle: true });

  const halfH = L.tapeH * 0.5;
  const halfT = L.tapeThick * 0.5;
  const chH = halfH * 0.90;
  const chT = halfT * 0.72;
  const tapeProfile = [
    [-halfH, -chT], [-chH, -halfT], [chH, -halfT], [halfH, -chT],
    [halfH, chT], [chH, halfT], [-chH, halfT], [-halfH, chT]
  ];

  const drumGroup = makeGroup('tape_drum_group');
  animGroup.add(drumGroup);

  let topHostMesh = null;
  let topDecalDiam = 0.14 * S;

  if (hasRetractableCase) {
    const drumPts = [
      [0, L.footH * 0.5],
      [L.rDrum * 0.84, L.footH * 0.5],
      [L.rDrum * 0.96, L.footH + 0.016 * S],
      [L.rDrum, L.footH + 0.044 * S],
      [L.rDrum, L.caseH - 0.036 * S],
      [L.rDrum * 0.95, L.caseH - 0.012 * S],
      [L.rDrum * 0.82, L.caseH],
      [0, L.caseH]
    ];
    const caseGeo = makeLatheProfile(drumPts, 28);
    const caseMesh = markNamedPart(makeMesh('case_drum_body', caseGeo, matCase));
    caseMesh.position.set(L.coilCenterX, 0, L.coilCenterZ);
    drumGroup.add(caseMesh);
    caseGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.029 * S, L.footH * 0.55], [0.024 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
    ], 12);
    for (let fi = 0; fi < 4; fi++) {
      const ang = (fi / 4) * Math.PI * 2 + Math.PI * 0.25;
      const foot = makeMesh(`case_foot_${fi + 1}`, footGeo, matLeather);
      foot.position.set(L.coilCenterX + Math.cos(ang) * L.rDrum * 0.66, 0, L.coilCenterZ + Math.sin(ang) * L.rDrum * 0.66);
      drumGroup.add(foot);
    }
    footGeo.dispose();

    const gripBandGeo = makeLatheProfile([
      [L.rDrum * 0.96, L.footH + 0.046 * S],
      [L.rDrum + 0.007 * S, L.footH + 0.054 * S],
      [L.rDrum + 0.007 * S, L.caseH - 0.048 * S],
      [L.rDrum * 0.96, L.caseH - 0.040 * S]
    ], 28);
    const gripBand = markNamedPart(makeMesh('case_grip_band', gripBandGeo, matLeather));
    gripBand.position.set(L.coilCenterX, 0, L.coilCenterZ);
    drumGroup.add(gripBand);
    gripBandGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rDrum * 0.955, 0.011 * S, 10, 28);
    const rimTop = makeMesh('case_rim_top', rimGeo, matBrass);
    rimTop.rotation.x = Math.PI * 0.5;
    rimTop.position.set(L.coilCenterX, L.caseH - 0.022 * S, L.coilCenterZ);
    drumGroup.add(rimTop);

    const rimBot = makeMesh('case_rim_bot', rimGeo, matBrass);
    rimBot.rotation.x = Math.PI * 0.5;
    rimBot.position.set(L.coilCenterX, L.footH + 0.024 * S, L.coilCenterZ);
    drumGroup.add(rimBot);
    rimGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rDrum * 0.48, 0.013 * S, 10, 24);
    const rewindBezel = markNamedPart(makeMesh('case_rewind_bezel', bezelGeo, matBrass));
    rewindBezel.rotation.x = Math.PI * 0.5;
    rewindBezel.position.set(L.coilCenterX, L.caseH + 0.004 * S, L.coilCenterZ);
    drumGroup.add(rewindBezel);
    bezelGeo.dispose();

    const glowRingGeo = new THREE.TorusGeometry(L.rDrum * 0.43, 0.007 * S, 8, 24);
    const glowRing = markNamedPart(makeMesh('case_glow_ring', glowRingGeo, matAccent, false));
    glowRing.rotation.x = Math.PI * 0.5;
    glowRing.position.set(L.coilCenterX, L.caseH + 0.007 * S, L.coilCenterZ);
    drumGroup.add(glowRing);
    glowRingGeo.dispose();

    const btnGeo = makeLatheProfile([
      [0, L.caseH - 0.008 * S],
      [L.rDrum * 0.40, L.caseH - 0.008 * S],
      [L.rDrum * 0.40, L.caseH + 0.014 * S],
      [L.rDrum * 0.36, L.caseH + 0.022 * S],
      [0, L.caseH + 0.022 * S]
    ], 24);
    const rewindBtn = markNamedPart(makeMesh('case_rewind_button', btnGeo, matLeather));
    rewindBtn.position.set(L.coilCenterX, 0, L.coilCenterZ);
    drumGroup.add(rewindBtn);
    btnGeo.dispose();

    topHostMesh = rewindBtn;
    topDecalDiam = L.rDrum * 0.64;

    const exitCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.tapeH + 0.026 * S, 0.048 * S, 0.010 * S, 2, 2.5));
    const exitCollar = markNamedPart(makeMesh('case_exit_collar', exitCollarGeo, matBrass));
    exitCollar.position.set(L.coilCenterX + L.rDrum * 0.78, L.tapeMidY, L.coilCenterZ + L.rDrum * 0.60);
    exitCollar.rotation.y = 0.68;
    drumGroup.add(exitCollar);
    exitCollarGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.048 * S, 0.009 * S, 1, 2.6));
    const lanyardLug = makeMesh('case_lanyard_lug', lugGeo, matBrass);
    lanyardLug.position.set(L.coilCenterX - L.rDrum * 0.74, L.caseH * 0.52, L.coilCenterZ - L.rDrum * 0.68);
    lanyardLug.rotation.y = Math.PI * 0.25;
    drumGroup.add(lanyardLug);
    lugGeo.dispose();

    const bailGeo = new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 16);
    const lanyardBail = markNamedPart(makeMesh('case_lanyard_bail', bailGeo, matBrass));
    lanyardBail.position.set(L.coilCenterX - L.rDrum * 0.88, L.caseH * 0.52, L.coilCenterZ - L.rDrum * 0.82);
    lanyardBail.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.25);
    drumGroup.add(lanyardBail);
    bailGeo.dispose();
  } else {
    const bobGeo = makeLatheProfile([
      [0, 0],
      [L.rCoilInner * 1.15, 0],
      [L.rCoilInner * 1.15, 0.016 * S],
      [L.rCoilInner * 0.92, 0.022 * S],
      [L.rCoilInner * 0.92, L.tapeH - 0.014 * S],
      [L.rCoilInner * 1.18, L.tapeH - 0.008 * S],
      [L.rCoilInner * 1.18, L.tapeH + 0.012 * S],
      [L.rCoilInner * 1.05, L.tapeH + 0.016 * S],
      [0, L.tapeH + 0.016 * S]
    ], 24);
    const bobbin = markNamedPart(makeMesh('coil_bobbin_core', bobGeo, matWood));
    bobbin.position.set(L.coilCenterX, 0, L.coilCenterZ);
    drumGroup.add(bobbin);
    bobGeo.dispose();

    const hubRingGeo = new THREE.TorusGeometry(L.rCoilInner * 0.98, 0.007 * S, 8, 20);
    const hubRing = makeMesh('coil_bobbin_ring', hubRingGeo, matAccent, false);
    hubRing.rotation.x = Math.PI * 0.5;
    hubRing.position.set(L.coilCenterX, L.tapeH + 0.012 * S, L.coilCenterZ);
    drumGroup.add(hubRing);
    hubRingGeo.dispose();

    topHostMesh = bobbin;
    topDecalDiam = L.rCoilInner * 1.80;

    const spiralPts = [];
    const totalTurns = 3.25;
    const steps = 66;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const ang = t * totalTurns * Math.PI * 2 + 0.62;
      const rad = L.rCoilInner * 1.05 + t * (L.rCoilOuter - L.rCoilInner * 1.05);
      spiralPts.push([
        L.coilCenterX + Math.cos(ang) * rad,
        L.tapeMidY + Math.sin(t * Math.PI * 3) * 0.0015 * S,
        L.coilCenterZ + Math.sin(ang) * rad
      ]);
    }
    const spiralGeo = makeLoftSurface(
      spiralPts,
      [{ t: 0, profile: tapeProfile, scaleX: 1, scaleY: 1 }, { t: 1, profile: tapeProfile, scaleX: 1, scaleY: 1 }],
      { tubularSeg: 64, radialSeg: 8, normalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const spiralMesh = markNamedPart(makeMesh('tape_coil_spiral', spiralGeo, matTape));
    drumGroup.add(spiralMesh);
    spiralGeo.dispose();

    const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.tapeH + 0.016 * S, 0.036 * S, 0.008 * S, 1, 2.5));
    const keeperStrap = markNamedPart(makeMesh('coil_keeper_strap', keeperGeo, matLeather));
    keeperStrap.position.set(L.coilCenterX - L.rCoilOuter * 0.88, L.tapeMidY, L.coilCenterZ - L.rCoilOuter * 0.45);
    keeperStrap.rotation.y = -0.45;
    drumGroup.add(keeperStrap);
    keeperGeo.dispose();

    const snapGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
    const keeperSnap = makeMesh('coil_keeper_snap', snapGeo, matBrass);
    keeperSnap.position.set(L.coilCenterX - L.rCoilOuter * 0.96, L.tapeMidY, L.coilCenterZ - L.rCoilOuter * 0.50);
    drumGroup.add(keeperSnap);
    snapGeo.dispose();
  }

  if (topHostMesh) {
    mountSurfaceDecal('tailor_top_dial_decal', topHostMesh, matDialDecal, [topDecalDiam, topDecalDiam], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: drumGroup
    });
  }

  const tailGroup = makeGroup('tape_tail_group');
  animGroup.add(tailGroup);

  const rStart = hasRetractableCase ? (L.rDrum * 0.72) : (L.rCoilOuter * 0.95);
  const startX = L.coilCenterX + rStart * 0.76;
  const startZ = L.coilCenterZ + rStart * 0.62;
  const dirX = 0.76;
  const dirZ = 0.65;
  const perpX = -dirZ;
  const perpZ = dirX;

  const tailSamples = 18;
  const tailPts = [];
  for (let i = 0; i <= tailSamples; i++) {
    const t = i / tailSamples;
    const dist = t * L.unrollSpan;
    const wave = Math.sin(t * Math.PI * 1.45) * 0.072 * S * Math.min(1, t * 2.4);
    tailPts.push([
      startX + dirX * dist + perpX * wave,
      L.tapeMidY,
      startZ + dirZ * dist + perpZ * wave
    ]);
  }

  const tailGeo = makeLoftSurface(
    tailPts,
    [{ t: 0, profile: tapeProfile, scaleX: 1, scaleY: 1 }, { t: 1, profile: tapeProfile, scaleX: 1, scaleY: 1 }],
    { tubularSeg: 32, radialSeg: 8, normalHint: [0, 1, 0], smoothCapNormals: true }
  );
  const tailMesh = markNamedPart(makeMesh('tape_tail_ribbon', tailGeo, matTape));
  tailGroup.add(tailMesh);
  tailGeo.dispose();

  const majorTickGeo = makeRoundedBox(0.009 * S, L.tapeH * 0.44, 0.006 * S, 0.0015 * S, 1, 2.4);
  const minorTickGeo = makeRoundedBox(0.007 * S, L.tapeH * 0.26, 0.006 * S, 0.0015 * S, 1, 2.4);

  const tickCount = 10;
  for (let ti = 0; ti < tickCount; ti++) {
    const frac = 0.14 + (ti / (tickCount - 1)) * 0.74;
    const idxF = frac * tailSamples;
    const idx0 = Math.min(tailSamples - 1, Math.floor(idxF));
    const idx1 = Math.min(tailSamples, idx0 + 1);
    const alpha = idxF - idx0;
    const p0 = tailPts[idx0];
    const p1 = tailPts[idx1];
    const px = p0[0] + (p1[0] - p0[0]) * alpha;
    const pz = p0[2] + (p1[2] - p0[2]) * alpha;
    const tx = p1[0] - p0[0];
    const tz = p1[2] - p0[2];
    const tLen = Math.hypot(tx, tz) || 1;
    const ux = tx / tLen;
    const uz = tz / tLen;
    const nx = -uz;
    const nz = ux;
    const yaw = Math.atan2(nx, nz);
    const isMajor = ti % 2 === 0;
    const tGeo = isMajor ? majorTickGeo : minorTickGeo;
    const tickY = L.tapeMidY + L.tapeH * (isMajor ? 0.24 : 0.33);

    for (const side of [-1, 1]) {
      const tick = makeMesh(`tape_tick_${side > 0 ? 'f' : 'b'}_${ti + 1}`, tGeo, matInk, false);
      tick.position.set(px + nx * side * (L.tapeThick * 0.5 + 0.0012 * S), tickY, pz + nz * side * (L.tapeThick * 0.5 + 0.0012 * S));
      tick.rotation.y = yaw;
      tailGroup.add(tick);
    }
  }
  majorTickGeo.dispose();
  minorTickGeo.dispose();

  const pPrev = tailPts[tailSamples - 1];
  const pEnd = tailPts[tailSamples];
  const endTx = pEnd[0] - pPrev[0];
  const endTz = pEnd[2] - pPrev[2];
  const endLen = Math.hypot(endTx, endTz) || 1;
  const endUx = endTx / endLen;
  const endUz = endTz / endLen;
  const endYaw = Math.atan2(endUx, endUz);

  const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tapeThick + 0.010 * S, L.tapeH + 0.008 * S, 0.056 * S, 0.006 * S, 2, 2.5));
  const tipCap = markNamedPart(makeMesh('tape_tip_cap', tipCapGeo, matBrass));
  tipCap.position.set(pEnd[0] + endUx * 0.012 * S, L.tapeMidY, pEnd[2] + endUz * 0.012 * S);
  tipCap.rotation.y = endYaw;
  tailGroup.add(tipCap);
  tipCapGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const endNx = -endUz;
  const endNz = endUx;
  for (const side of [-1, 1]) {
    const riv = makeMesh(`tape_tip_rivet_${side > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
    riv.position.set(
      pEnd[0] + endUx * 0.010 * S + endNx * side * (L.tapeThick * 0.5 + 0.005 * S),
      L.tapeMidY,
      pEnd[2] + endUz * 0.010 * S + endNz * side * (L.tapeThick * 0.5 + 0.005 * S)
    );
    tailGroup.add(riv);
  }
  rivetGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 14);
  const tipEyelet = markNamedPart(makeMesh('tape_tip_eyelet', eyeletGeo, matBrass));
  tipEyelet.position.set(pEnd[0] + endUx * 0.048 * S, L.tapeMidY, pEnd[2] + endUz * 0.048 * S);
  tipEyelet.rotation.y = endYaw + Math.PI * 0.5;
  tailGroup.add(tipEyelet);
  eyeletGeo.dispose();

  if (hasTailorPins) {
    const clipIdx = Math.floor(tailSamples * 0.48);
    const cp0 = tailPts[clipIdx];
    const cp1 = tailPts[clipIdx + 1];
    const cTx = cp1[0] - cp0[0];
    const cTz = cp1[2] - cp0[2];
    const cYaw = Math.atan2(cTx, cTz);
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tapeThick + 0.018 * S, 0.044 * S, 0.036 * S, 0.007 * S, 1, 2.5));
    const hemClip = markNamedPart(makeMesh('brass_hem_clip', clipGeo, matBrass));
    hemClip.position.set(cp0[0], L.tapeMidY + L.tapeH * 0.42, cp0[2]);
    hemClip.rotation.y = cYaw;
    tailGroup.add(hemClip);
    clipGeo.dispose();

    const rPad = 0.088 * S;
    const padX = L.coilCenterX - (hasRetractableCase ? L.rDrum : L.rCoilOuter) - rPad - 0.025 * S;
    const padZ = L.coilCenterZ + 0.14 * S;

    const padBaseGeo = makeLatheProfile([
      [0, 0], [rPad * 0.88, 0], [rPad * 0.94, 0.024 * S], [rPad * 0.84, 0.032 * S], [0, 0.032 * S]
    ], 20);
    const padBase = markNamedPart(makeMesh('pin_pad_base', padBaseGeo, matWood));
    padBase.position.set(padX, 0, padZ);
    drumGroup.add(padBase);
    padBaseGeo.dispose();

    const cushionGeo = makeSmoothBlob(rPad * 0.84, {
      wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.6, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0, seed: 19
    });
    const cushion = markNamedPart(makeMesh('pin_pad_cushion', cushionGeo, matPad));
    cushion.position.set(padX, 0.026 * S + rPad * 0.46, padZ);
    drumGroup.add(cushion);
    cushionGeo.dispose();

    const pinConfigs = [
      { dx: -0.022 * S, dz: 0.016 * S, rx: 0.24, rz: 0.34, len: 0.115 * S },
      { dx: 0.018 * S, dz: -0.020 * S, rx: -0.28, rz: -0.22, len: 0.125 * S },
      { dx: 0.024 * S, dz: 0.024 * S, rx: 0.32, rz: -0.36, len: 0.105 * S }
    ];
    const headGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
    for (const [pi, pc] of pinConfigs.entries()) {
      const pinGrp = makeGroup(`tailor_pin_${pi + 1}`);
      pinGrp.position.set(padX + pc.dx, 0.054 * S, padZ + pc.dz);
      pinGrp.rotation.set(pc.rx + (rand() - 0.5) * 0.06, 0, pc.rz + (rand() - 0.5) * 0.06);

      const shaftGeo = makeTaperedTube([[0, -0.018 * S, 0], [0, pc.len, 0]], [0.0028 * S, 0.0042 * S], 6, 8);
      const shaft = makeMesh(`tailor_pin_shaft_${pi + 1}`, shaftGeo, matSteel);
      pinGrp.add(shaft);
      shaftGeo.dispose();

      const head = makeMesh(`tailor_pin_head_${pi + 1}`, headGeo, pi === 0 ? matAccent : matBrass, false);
      head.position.set(0, pc.len + 0.012 * S, 0);
      pinGrp.add(head);
      drumGroup.add(pinGrp);
    }
    headGeo.dispose();
  }

  addSocket('top_stack', animGroup, [
    L.coilCenterX,
    hasRetractableCase ? (L.caseH + 0.022 * S) : (L.tapeH + 0.016 * S),
    L.coilCenterZ
  ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addSocket('slot_1', animGroup, [
    pEnd[0] + endUx * 0.048 * S,
    L.tapeMidY,
    pEnd[2] + endUz * 0.048 * S
  ], [0, endYaw, 0], {
    accepts: ['prop_small', 'vfx_status'],
    provides: 'tool'
  });

  addAutoCollider(drumGroup, {
    name: 'col_tape_drum',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(tailGroup, {
    name: 'col_tape_tail',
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