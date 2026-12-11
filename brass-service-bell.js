// Asset: brass_service_bell | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted vintage concierge brass service bell with spring-loaded top plunger, side ringer lever, and optional desk plinth.
// Rig: hinge_mechanism (prismatic_slide plunger_pivot + rigid_pivot lever_pivot, zeroed rest pose, day/night emissive call jewel).

export const meta = {
  id: 'brass_service_bell',
  name: 'Brass Service Bell',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'pressable_trigger', 'audio_signifier', 'customizable_colorway'],
  sceneTags: ['bell', 'brass', 'service', 'concierge', 'hotel', 'desk', 'vintage', 'retro', 'counter', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of plunger cap for chime VFX or small indicator signifiers',
    slot_1: 'Front-right counter slot for placing a guest card, key tag, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'polished_chrome', 'verdigris_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.36,
      step: 0.02
    },
    hasDeskPlinth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressedAmount: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Brass Concierge Bell',
      values: { colorway: 'antique_brass', accentColor: '', bellDiameter: 0.28, hasDeskPlinth: true, pressedAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome Counter Bell',
      values: { colorway: 'polished_chrome', accentColor: '', bellDiameter: 0.22, hasDeskPlinth: false, pressedAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Hotel Desk Bell',
      values: { colorway: 'antique_brass', accentColor: '', bellDiameter: 0.36, hasDeskPlinth: true, pressedAmount: 0.8, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Lobby Call Bell',
      values: { colorway: 'verdigris_copper', accentColor: '#FF9E2C', bellDiameter: 0.30, hasDeskPlinth: true, pressedAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Patina Standalone Bell',
      values: { colorway: 'verdigris_copper', accentColor: '#00E5FF', bellDiameter: 0.34, hasDeskPlinth: false, pressedAmount: 1.0, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'vintage_desk_lamp',
    'hotel_key_rack',
    'brass_rotary_telephone',
    'wooden_guest_ledger'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'polished_chrome', 'verdigris_copper'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellDiameter = clamp(options.bellDiameter, 0.22, 0.36, 0.28);
  const hasDeskPlinth = options.hasDeskPlinth !== undefined ? Boolean(options.hasDeskPlinth) : true;
  const pressedAmount = clamp(options.pressedAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellDiameter, hasDeskPlinth, pressedAmount, nightMode, scale: scaleVal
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
    antique_brass: {
      dome: '#D4A24C',
      trim: '#E3B962',
      castBase: '#2F3540',
      wood: '#7A4B2A',
      rubber: '#262A30',
      plaqueBg: '#231A12',
      gem: '#C93B4B'
    },
    polished_chrome: {
      dome: '#C4D0DC',
      trim: '#DDE6F0',
      castBase: '#2B313B',
      wood: '#5C3B24',
      rubber: '#22262C',
      plaqueBg: '#1D2430',
      gem: '#2F6FD6'
    },
    verdigris_copper: {
      dome: '#B8734A',
      trim: '#5E9B8A',
      castBase: '#333C3D',
      wood: '#68442C',
      rubber: '#24292B',
      plaqueBg: '#1C2926',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rDome = bellDiameter * 0.5 * S;
  const rBaseOuter = rDome * 1.16;
  const plinthFootH = 0.012 * S;
  const plinthH = 0.038 * S;
  const plinthW = rDome * 2.56;
  const plinthD = rDome * 2.38;
  const bellGroundY = hasDeskPlinth ? (plinthFootH + plinthH - 0.004 * S) : 0;
  const bellFootH = 0.014 * S;
  const baseH = 0.046 * S;
  const domeBaseY = bellGroundY + bellFootH + baseH - 0.008 * S;
  const domeH = rDome * 0.90;
  const domeTopY = domeBaseY + domeH;
  const crownH = 0.022 * S;
  const plungerPivotY = domeTopY + crownH * 0.60;
  const plungerTravel = 0.018 * S;
  const plungerStemH = 0.028 * S;
  const plungerCapH = 0.022 * S;
  const plungerTopLocalY = plungerStemH + plungerCapH + 0.012 * S;
  const leverPivotY = bellGroundY + bellFootH + baseH * 0.58;
  const plaqueW = plinthW * 0.54;
  const plaqueH = plinthH * 0.72;
  const plaqueD = 0.016 * S;
  const L = strictLayout({
    S, rDome, rBaseOuter, plinthFootH, plinthH, plinthW, plinthD,
    bellGroundY, bellFootH, baseH, domeBaseY, domeH, domeTopY, crownH,
    plungerPivotY, plungerTravel, plungerStemH, plungerCapH, plungerTopLocalY,
    leverPivotY, plaqueW, plaqueH, plaqueD,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matDome = makeMat('mat_bell_dome', 'primary_surface', {
    color: pal.dome,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.16,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_bell_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matCastBase = makeMat('mat_bell_cast_base', 'metal_hardware', {
    color: pal.castBase,
    roughness: 0.44,
    metalness: 0.50,
    hdrMetalness: 0.80,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.35
  });
  const matWood = makeMat('mat_bell_plinth_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.45
  });
  const matRubber = makeMat('mat_bell_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.30
  });
  const matPlaqueInner = makeMat('mat_bell_plaque_inner', 'secondary_trim', {
    color: pal.plaqueBg,
    roughness: 0.46,
    metalness: 0.12
  });
  const matGem = makeMat('mat_bell_call_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_bell_dome) matByName.mat_bell_dome.color.set(p.dome);
    if (matByName.mat_bell_trim) matByName.mat_bell_trim.color.set(p.trim);
    if (matByName.mat_bell_cast_base) matByName.mat_bell_cast_base.color.set(p.castBase);
    if (matByName.mat_bell_plinth_wood) matByName.mat_bell_plinth_wood.color.set(p.wood);
    if (matByName.mat_bell_rubber) matByName.mat_bell_rubber.color.set(p.rubber);
    if (matByName.mat_bell_plaque_inner) matByName.mat_bell_plaque_inner.color.set(p.plaqueBg);
    if (matByName.mat_bell_call_gem) {
      matByName.mat_bell_call_gem.color.set(gHex);
      setDayEmissive(matByName.mat_bell_call_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_bell_call_gem, gHex, 1.35);
    }
  });

  if (hasDeskPlinth) {
    const plinthFootGeo = makeLatheProfile([
      [0, 0],
      [0.020 * S, 0],
      [0.022 * S, L.plinthFootH * 0.45],
      [0.018 * S, L.plinthFootH + 0.006 * S],
      [0, L.plinthFootH + 0.006 * S]
    ], lodSeg(12, 8));
    for (const [fxIdx, sx] of [-1, 1].entries()) {
      for (const [fzIdx, sz] of [-1, 1].entries()) {
        const pFoot = makeMesh(`plinth_foot_${fxIdx}_${fzIdx}`, plinthFootGeo, matRubber);
        pFoot.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), 0, sz * (L.plinthD * 0.5 - 0.036 * S));
        animGroup.add(pFoot);
      }
    }
    plinthFootGeo.dispose();

    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.011 * S, {
      segments: 2,
      smoothness: L.smoothness,
      taper: 0.94,
      taperAnchor: 'bottom'
    });
    const plinthMesh = markNamedPart(makeMesh('plinth_wood_body', plinthGeo, matWood));
    plinthMesh.position.set(0, L.plinthFootH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.plinthH * 0.84, 0.032 * S, 0.006 * S, 1, 2.8));
    const cornerRivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const corner = makeMesh(`plinth_corner_guard_${tag}`, cornerGeo, matTrim);
        corner.position.set(sx * (L.plinthW * 0.5 - 0.012 * S), L.plinthFootH + L.plinthH * 0.48, sz * (L.plinthD * 0.5 - 0.012 * S));
        animGroup.add(corner);

        const cRivet = makeMesh(`plinth_corner_rivet_${tag}`, cornerRivetGeo, matTrim);
        cRivet.position.set(sx * (L.plinthW * 0.5 - 0.012 * S), L.plinthFootH + L.plinthH * 0.92, sz * (L.plinthD * 0.5 - 0.012 * S));
        animGroup.add(cRivet);
      }
    }
    cornerGeo.dispose();
    cornerRivetGeo.dispose();

    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      L.plaqueW, L.plaqueH, L.plaqueD, 0.0065 * S, 0.006 * S, 0.0025 * S, { upAxis: '+z' }
    ));
    const plaqueFrame = markNamedPart(makeMesh('plinth_plaque_frame', plaqueFrameGeo, matTrim));
    plaqueFrame.position.set(0, L.plinthFootH + L.plinthH * 0.50, L.plinthD * 0.485);
    animGroup.add(plaqueFrame);
    plaqueFrameGeo.dispose();

    const plaquePlateGeo = makeRoundedBox(L.plaqueW - 0.015 * S, L.plaqueH - 0.015 * S, 0.004 * S, 0.0012 * S, 1, 2.4);
    const plaquePlate = makeMesh('plinth_plaque_plate', plaquePlateGeo, matPlaqueInner);
    plaquePlate.position.set(0, L.plinthFootH + L.plinthH * 0.50, L.plinthD * 0.485 + 0.0025 * S);
    animGroup.add(plaquePlate);
    plaquePlateGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_bell_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E1610';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E3B962';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F5DFAA';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('RING FOR SERVICE', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 64, roughness: 0.34, metalness: 0.22, transparent: false });
    mountSurfaceDecal('plinth_plaque_decal', plaquePlate, matPlaqueDecal, [L.plaqueW - 0.018 * S, L.plaqueH - 0.018 * S], {
      face: '+z',
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });

    const indicatorGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
    const indicatorGem = makeMesh('plinth_indicator_gem', indicatorGeo, matGem, false);
    indicatorGem.position.set(L.plaqueW * 0.5 + 0.018 * S, L.plinthFootH + L.plinthH * 0.52, L.plinthD * 0.49);
    animGroup.add(indicatorGem);
    indicatorGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.012 * S, 0],
      [0.009 * S, 0.008 * S],
      [0.007 * S, 0.016 * S],
      [0.011 * S, 0.022 * S],
      [0, 0.022 * S]
    ], lodSeg(12, 8)));
    for (const [cIdx, cx] of [-0.055 * S, 0.055 * S].entries()) {
      const cradle = makeMesh(`plinth_pen_cradle_${cIdx + 1}`, cradleGeo, matTrim);
      cradle.position.set(cx, L.plinthFootH + L.plinthH - 0.005 * S, -L.plinthD * 0.38);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();
  }

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.017 * S, 0],
    [0.020 * S, L.bellFootH * 0.48],
    [0.016 * S, L.bellFootH + 0.008 * S],
    [0, L.bellFootH + 0.008 * S]
  ], lodSeg(12, 8));
  const rFootRing = L.rBaseOuter * 0.78;
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const foot = makeMesh(`bell_rubber_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * rFootRing, L.bellGroundY, Math.sin(ang) * rFootRing);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const baseProfile = [
    [0, 0],
    [L.rBaseOuter, 0],
    [L.rBaseOuter * 1.02, L.baseH * 0.16],
    [L.rBaseOuter * 0.96, L.baseH * 0.34],
    [L.rBaseOuter * 0.88, L.baseH * 0.56],
    [L.rBaseOuter * 0.92, L.baseH * 0.76],
    [L.rDome * 0.96, L.baseH],
    [0, L.baseH]
  ];
  const baseGeo = makeLatheProfile(baseProfile, lodSeg(28, 16));
  const castBaseMesh = markNamedPart(makeMesh('bell_cast_base', baseGeo, matCastBase));
  castBaseMesh.position.set(0, L.bellGroundY + L.bellFootH - 0.004 * S, 0);
  animGroup.add(castBaseMesh);
  baseGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [0, 0],
    [L.rDome * 1.01, 0],
    [L.rDome * 1.01, 0.011 * S],
    [0, 0.011 * S]
  ], lodSeg(24, 14));
  const gasketMesh = makeMesh('bell_damper_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, L.domeBaseY - 0.005 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const domeProfile = [[0, 0], [L.rDome * 1.04, 0], [L.rDome * 1.05, L.domeH * 0.08]];
  const domeSteps = 12;
  for (let i = 1; i <= domeSteps; i++) {
    const t = i / domeSteps;
    const phi = t * Math.PI * 0.46;
    const r = Math.max(L.rDome * 0.18, L.rDome * Math.cos(phi) * (1.0 + 0.03 * Math.sin(t * Math.PI)));
    const y = L.domeH * (0.08 + 0.92 * Math.sin(phi) / Math.sin(Math.PI * 0.46));
    domeProfile.push([r, y]);
  }
  domeProfile.push([0, L.domeH]);
  const domeGeo = makeLatheProfile(domeProfile, lodSeg(32, 18));
  const domeMesh = markNamedPart(makeMesh('bell_brass_dome', domeGeo, matDome));
  domeMesh.position.set(0, L.domeBaseY, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const lipGeo = new THREE.TorusGeometry(L.rDome * 1.045, 0.0075 * S, 8, lodSeg(28, 16));
  const lipMesh = makeMesh('bell_lip_molding', lipGeo, matTrim);
  lipMesh.rotation.x = Math.PI * 0.5;
  lipMesh.position.set(0, L.domeBaseY + 0.008 * S, 0);
  animGroup.add(lipMesh);
  lipGeo.dispose();

  const waistY = L.domeBaseY + L.domeH * 0.30;
  const rWaist = L.rDome * 0.985;
  const waistBandGeo = new THREE.TorusGeometry(rWaist, 0.0065 * S, 8, lodSeg(28, 16));
  const waistBand = makeMesh('bell_waist_band', waistBandGeo, matTrim);
  waistBand.rotation.x = Math.PI * 0.5;
  waistBand.position.set(0, waistY, 0);
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const studCount = 6;
  for (let i = 0; i < studCount; i++) {
    const ang = (i / studCount) * Math.PI * 2 + Math.PI / 6;
    const stud = makeMesh(`bell_waist_stud_${i + 1}`, studGeo, matTrim);
    stud.position.set(Math.cos(ang) * (rWaist + 0.004 * S), waistY, Math.sin(ang) * (rWaist + 0.004 * S));
    animGroup.add(stud);
  }
  studGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [L.rDome * 0.28, -0.008 * S],
    [L.rDome * 0.27, L.crownH * 0.35],
    [L.rDome * 0.21, L.crownH * 0.72],
    [L.rDome * 0.17, L.crownH],
    [0, L.crownH]
  ], lodSeg(20, 12)));
  const crownMesh = markNamedPart(makeMesh('bell_crown_bezel', crownGeo, matTrim));
  crownMesh.position.set(0, L.domeTopY - 0.006 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_bell_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E3B962';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5DFAA';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('H', w * 0.5, h * 0.52, w * 0.65);
  }, { width: 128, height: 128, roughness: 0.28, metalness: 0.32, clipCircle: true });
  mountSurfaceDecal('bell_front_medallion', domeMesh, matCrestDecal, [L.rDome * 0.38, L.rDome * 0.38], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, L.domeH * 0.12],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matMakerDecal = makeCanvasDecal('mat_bell_maker_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E3B962';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 1894', w * 0.5, h * 0.52, w - 24);
  }, { width: 128, height: 48, roughness: 0.38, metalness: 0.35, transparent: false });
  mountSurfaceDecal('bell_rear_maker_plate', castBaseMesh, matMakerDecal, [L.rBaseOuter * 0.52, L.baseH * 0.52], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, L.plungerPivotY, 0], {
    role: 'button_plunger',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, -1, 0],
    limitsMeters: { y: [-L.plungerTravel, 0] },
    defaultOpenRatio: pressedAmount
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_press_offset', {
    pos: [0, -pressedAmount * L.plungerTravel, 0]
  });

  const stemGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.014 * S, -0.018 * S],
    [0.014 * S, L.plungerStemH],
    [0, L.plungerStemH]
  ], lodSeg(14, 10));
  const stemMesh = makeMesh('bell_plunger_stem', stemGeo, matTrim);
  plungerOffset.add(stemMesh);
  stemGeo.dispose();

  const rPlungerCap = L.rDome * 0.27;
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.005 * S],
    [rPlungerCap * 0.65, -0.005 * S],
    [rPlungerCap, L.plungerCapH * 0.42],
    [rPlungerCap * 0.96, L.plungerCapH * 0.92],
    [rPlungerCap * 0.72, L.plungerCapH],
    [rPlungerCap * 0.38, L.plungerCapH * 0.86],
    [0, L.plungerCapH * 0.84]
  ], lodSeg(22, 14)));
  const capMesh = markNamedPart(makeMesh('bell_plunger_cap', capGeo, matDome));
  capMesh.position.set(0, L.plungerStemH - 0.004 * S, 0);
  plungerOffset.add(capMesh);
  capGeo.dispose();

  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const jewelMesh = markNamedPart(makeMesh('bell_plunger_jewel', jewelGeo, matGem, false));
  jewelMesh.scale.set(1.0, 0.58, 1.0);
  jewelMesh.position.set(0, L.plungerStemH + L.plungerCapH * 0.82, 0);
  plungerOffset.add(jewelMesh);
  jewelGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  const leverBoss = makeMesh('bell_lever_boss', bossGeo, matTrim);
  leverBoss.position.set(-L.rBaseOuter * 0.88, L.leverPivotY, 0);
  animGroup.add(leverBoss);
  bossGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.rBaseOuter * 0.92, L.leverPivotY, 0], {
    role: 'ringer_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 26] },
    defaultOpenRatio: pressedAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_actuate_offset', {
    rot: [0, 0, pressedAmount * 0.36]
  });

  const leverArmGeo = makeTaperedTube(
    [
      [0.014 * S, 0, 0],
      [-0.018 * S, 0.008 * S, 0],
      [-0.044 * S, 0.020 * S, 0],
      [-0.068 * S, 0.026 * S, 0]
    ],
    [0.0075 * S, 0.0065 * S, 0.0058 * S, 0.0062 * S],
    10,
    8,
    { capEnds: true }
  );
  const leverArm = markNamedPart(makeMesh('bell_lever_arm', leverArmGeo, matTrim));
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(0.0135 * S, 12, 10);
  const leverKnob = makeMesh('bell_lever_knob', leverKnobGeo, matWood);
  leverKnob.position.set(-0.072 * S, 0.027 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  addSocket('top_stack', plungerOffset, [0, L.plungerTopLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rBaseOuter * 0.95, L.bellGroundY + 0.005 * S, L.rBaseOuter * 0.65], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_service_bell_body',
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