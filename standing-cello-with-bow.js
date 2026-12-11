// Asset: standing_cello_with_bow | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'standing_cello_with_bow',
  name: 'Standing Cello with Bow',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['stage_instrument', 'placeable_floor', 'display_fixture', 'customizable_colorway'],
  sceneTags: ['cello', 'music', 'stage', 'orchestra', 'instrument', 'bow', 'stand', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
  socketDescriptions: {
    slot_1: 'Front-left plinth or stand base corner for rosin block or metronome',
    custom_bow_rest: 'Side brass bow hook on the A-frame stand holding the concert bow'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cremona_amber',
      options: ['cremona_amber', 'ebony_concert', 'ivory_chamber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyScale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.15,
      step: 0.05
    },
    hasBow: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFloorPlinth: {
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
      label: 'Cremona Concert Cello',
      values: { colorway: 'cremona_amber', accentColor: '', bodyScale: 1.0, hasBow: true, hasFloorPlinth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Student Cello',
      values: { colorway: 'cremona_amber', accentColor: '', bodyScale: 0.85, hasBow: false, hasFloorPlinth: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Philharmonic Soloist',
      values: { colorway: 'ebony_concert', accentColor: '', bodyScale: 1.15, hasBow: true, hasFloorPlinth: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Recital Spotlight Cello',
      values: { colorway: 'cremona_amber', accentColor: '#FF9E2C', bodyScale: 1.05, hasBow: true, hasFloorPlinth: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ivory Chamber Studio',
      values: { colorway: 'ivory_chamber', accentColor: '#00E5FF', bodyScale: 0.95, hasBow: true, hasFloorPlinth: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'orchestra_music_stand',
    'concert_grand_piano',
    'cellist_velvet_stool',
    'acoustic_stage_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cremona_amber', 'ebony_concert', 'ivory_chamber'], 'cremona_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyScale = clamp(options.bodyScale, 0.85, 1.15, 1.0);
  const hasBow = options.hasBow !== undefined ? Boolean(options.hasBow) : true;
  const hasFloorPlinth = options.hasFloorPlinth !== undefined ? Boolean(options.hasFloorPlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, bodyScale, hasBow, hasFloorPlinth, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    cremona_amber: {
      spruce: '#C87834', maple: '#944B20', ebony: '#242024',
      stand: '#323842', brass: '#D8A84E', velvet: '#7E2434',
      plinth: '#4C3020', bowWood: '#7B341E', hair: '#F4ECDC', glow: '#FF9E2C'
    },
    ebony_concert: {
      spruce: '#383B44', maple: '#272A32', ebony: '#181A1F',
      stand: '#2A2F38', brass: '#E2B857', velvet: '#223B68',
      plinth: '#262932', bowWood: '#52261C', hair: '#F6F1E6', glow: '#00E5FF'
    },
    ivory_chamber: {
      spruce: '#E6D6BC', maple: '#C4A57B', ebony: '#2C2624',
      stand: '#4A515E', brass: '#D4A24C', velvet: '#2F6852',
      plinth: '#6E5038', bowWood: '#8A4828', hair: '#FFF9EC', glow: '#FFCE68'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cremona_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const B = S * bodyScale;
  const plinthH = hasFloorPlinth ? 0.056 * S : 0;
  const baseY = plinthH;
  const tiltRad = 0.135;
  const cosT = Math.cos(tiltRad);
  const sinT = Math.sin(tiltRad);
  const endpinLen = 0.24 * S;
  const endpinRodLen = endpinLen / cosT;
  const bodyH = 0.76 * B;
  const ribD = 0.115 * B;
  const neckH = 0.30 * B;
  const pegboxH = 0.145 * B;
  const celloBaseZ = 0.055 * S;
  const standHalfW = 0.23 * S;

  const L = strictLayout({
    S, B, plinthH, baseY, tiltRad, cosT, sinT,
    endpinLen, endpinRodLen, bodyH, ribD, neckH, pegboxH, celloBaseZ, standHalfW,
    plinthW: 0.72 * S, plinthD: 0.64 * S,
    plateDepth: 0.014 * B, plateBevel: 0.008 * B,
    bridgeY: 0.34 * B, bridgeH: 0.058 * B,
    rEndpin: 0.0065 * S, rStrut: 0.012 * S, rString: 0.0018 * S, rBowStick: 0.0055 * S
  });

  const matSpruce = makeMat('mat_cello_spruce', 'wood_natural', {
    color: pal.spruce, roughness: 0.42, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.28
  });
  const matMaple = makeMat('mat_cello_maple', 'wood_natural', {
    color: pal.maple, roughness: 0.48, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.34
  });
  const matEbony = makeMat('mat_cello_ebony', 'secondary_trim', {
    color: pal.ebony, roughness: 0.56, metalness: 0.04
  });
  const matStand = makeMat('mat_stand_steel', 'metal_hardware', {
    color: pal.stand, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_velvet_pad', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_rubber_foot', 'secondary_trim', {
    color: '#25282E', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matPlinth = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.plinth, roughness: 0.70, metalness: 0.02
  });
  const matBowWood = makeMat('mat_bow_wood', 'wood_natural', {
    color: pal.bowWood, roughness: 0.44, metalness: 0.04
  });
  const matHair = makeMat('mat_bow_hair', 'cloth_accent', {
    color: pal.hair, roughness: 0.72, metalness: 0.02
  });
  const matString = makeMat('mat_cello_string', 'metal_hardware', {
    color: '#D8E0E8', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCavity = makeMat('mat_fhole_cavity', 'secondary_trim', {
    color: '#19110D', roughness: 0.90, metalness: 0.0
  });
  const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cremona_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cello_spruce) matByName.mat_cello_spruce.color.set(p.spruce);
    if (matByName.mat_cello_maple) matByName.mat_cello_maple.color.set(p.maple);
    if (matByName.mat_cello_ebony) matByName.mat_cello_ebony.color.set(p.ebony);
    if (matByName.mat_stand_steel) matByName.mat_stand_steel.color.set(p.stand);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_velvet_pad) matByName.mat_velvet_pad.color.set(p.velvet);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.plinth);
    if (matByName.mat_bow_wood) matByName.mat_bow_wood.color.set(p.bowWood);
    if (matByName.mat_bow_hair) matByName.mat_bow_hair.color.set(p.hair);
    if (matByName.mat_stage_glow) {
      matByName.mat_stage_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stage_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_stage_glow, gHex, 1.45);
    }
  });

  if (hasFloorPlinth) {
    const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.048 * S, 0.012 * S, 0.010 * S, { upAxis: '+y' });
    const plinthMesh = markNamedPart(makeMesh('stage_plinth_base', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const velvetInlay = makeMesh(
      'stage_plinth_velvet',
      makeRoundedBox(L.plinthW - 0.105 * S, 0.010 * S, L.plinthD - 0.105 * S, 0.004 * S, 1, 2.4),
      matVelvet
    );
    velvetInlay.position.set(0, L.plinthH - 0.007 * S, 0);
    animGroup.add(velvetInlay);

    const trimStrip = makeMesh(
      'stage_plinth_brass_trim',
      bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.012 * S, 0.012 * S, L.plinthD + 0.012 * S, 0.006 * S, 1, 2.6)),
      matBrass
    );
    trimStrip.position.set(0, 0.014 * S, 0);
    animGroup.add(trimStrip);

    const lightBar = makeMesh(
      'stage_plinth_uplight',
      makeRoundedBox(L.plinthW * 0.42, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.4),
      matGlow,
      false
    );
    lightBar.position.set(0, L.plinthH + 0.003 * S, L.plinthD * 0.5 - 0.024 * S);
    animGroup.add(lightBar);

    const plaqueFrame = markNamedPart(makeMesh(
      'stage_brass_plaque',
      bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.6)),
      matBrass
    ));
    mountOnBounds(plaqueFrame, plinthMesh, '+z', 0.003 * S, [0, 0.002 * S, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2814';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E4B85A';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#FFF0C4';
      ctx2d.font = 'bold 20px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CONCERT CELLO · 4/4', w * 0.5, h * 0.52, w - 24);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.32 });
    mountSurfaceDecal('stage_plaque_label', plaqueFrame, matPlaqueDecal, [0.165 * S, 0.028 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const celloGroup = makeGroup('cello_assembly_group');
  celloGroup.position.set(0, L.baseY + L.endpinLen, L.celloBaseZ);
  celloGroup.rotation.set(-L.tiltRad, 0, 0);
  animGroup.add(celloGroup);

  const halfContour = [
    [0.000, 0.000],
    [0.092, 0.008],
    [0.168, 0.048],
    [0.212, 0.125],
    [0.218, 0.208],
    [0.192, 0.285],
    [0.156, 0.335],
    [0.124, 0.375],
    [0.118, 0.432],
    [0.138, 0.486],
    [0.158, 0.522],
    [0.174, 0.592],
    [0.166, 0.665],
    [0.124, 0.725],
    [0.058, 0.754],
    [0.000, 0.760]
  ];
  const buildBodyContour = (scaleXY) => {
    const pts = [];
    for (let i = 0; i < halfContour.length; i++) {
      pts.push([halfContour[i][0] * L.B * scaleXY, halfContour[i][1] * L.B * scaleXY]);
    }
    for (let i = halfContour.length - 2; i >= 1; i--) {
      pts.push([-halfContour[i][0] * L.B * scaleXY, halfContour[i][1] * L.B * scaleXY]);
    }
    return pts;
  };

  const ribGeo = makeBeveledExtrude(buildBodyContour(0.975), L.ribD, 0.005 * L.B, {
    axis: 'z', bevelSegments: 1, smoothBevel: true
  });
  const ribMesh = markNamedPart(makeMesh('cello_body_ribs', ribGeo, matMaple));
  celloGroup.add(ribMesh);
  ribGeo.dispose();

  const plateContour = buildBodyContour(1.015);
  const topPlateGeo = makeBeveledExtrude(plateContour, L.plateDepth, L.plateBevel, {
    axis: 'z', bevelSegments: 2, smoothBevel: true
  });
  const topPlate = markNamedPart(makeMesh('cello_top_soundboard', topPlateGeo, matSpruce));
  topPlate.position.set(0, -0.005 * L.B, L.ribD * 0.5 + L.plateDepth * 0.35);
  celloGroup.add(topPlate);

  const backPlate = markNamedPart(makeMesh('cello_back_plate', topPlateGeo, matMaple));
  backPlate.position.set(0, -0.005 * L.B, -L.ribD * 0.5 - L.plateDepth * 0.35);
  celloGroup.add(backPlate);
  topPlateGeo.dispose();

  const frontZ = L.ribD * 0.5 + L.plateDepth * 0.85 + L.plateBevel;

  const eyeDiscGeo = new THREE.CylinderGeometry(0.011 * L.B, 0.011 * L.B, 0.006 * L.B, 10);
  eyeDiscGeo.rotateX(Math.PI * 0.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const fPts = [
      [sgn * 0.056 * L.B, 0.435 * L.B, frontZ + 0.002 * L.B],
      [sgn * 0.072 * L.B, 0.388 * L.B, frontZ + 0.002 * L.B],
      [sgn * 0.080 * L.B, 0.336 * L.B, frontZ + 0.002 * L.B],
      [sgn * 0.094 * L.B, 0.286 * L.B, frontZ + 0.002 * L.B]
    ];
    const fSlot = makeMesh(`cello_fhole_${tag}`, makeTaperedTube(fPts, [0.005 * L.B, 0.008 * L.B, 0.008 * L.B, 0.006 * L.B], 12, 6, { profile: 'ribbon', aspect: 0.45 }), matCavity, false);
    const upEye = makeMesh(`cello_fhole_eye_up_${tag}`, eyeDiscGeo, matCavity, false);
    upEye.position.set(sgn * 0.054 * L.B, 0.438 * L.B, frontZ + 0.002 * L.B);
    const lowEye = makeMesh(`cello_fhole_eye_low_${tag}`, eyeDiscGeo, matCavity, false);
    lowEye.position.set(sgn * 0.097 * L.B, 0.282 * L.B, frontZ + 0.002 * L.B);
    celloGroup.add(fSlot, upEye, lowEye);
  }
  eyeDiscGeo.dispose();

  const bridgePts = [
    [-0.044 * L.B, 0], [0.044 * L.B, 0],
    [0.048 * L.B, L.bridgeH * 0.85], [0.022 * L.B, L.bridgeH],
    [-0.022 * L.B, L.bridgeH], [-0.048 * L.B, L.bridgeH * 0.85]
  ];
  const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bridgePts, 0.011 * L.B, 0.0025 * L.B, { axis: 'z', bevelSegments: 1 }));
  bridgeGeo.rotateX(Math.PI * 0.5);
  const bridgeMesh = markNamedPart(makeMesh('cello_maple_bridge', bridgeGeo, matSpruce));
  bridgeMesh.position.set(0, L.bridgeY, frontZ - 0.004 * L.B);
  celloGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  const tailPts = [
    [-0.018 * L.B, 0.032 * L.B], [0.018 * L.B, 0.032 * L.B],
    [0.034 * L.B, 0.242 * L.B], [-0.034 * L.B, 0.242 * L.B]
  ];
  const tailGeo = makeBeveledExtrude(tailPts, 0.014 * L.B, 0.003 * L.B, { axis: 'z', bevelSegments: 1 });
  const tailpiece = markNamedPart(makeMesh('cello_tailpiece', tailGeo, matEbony));
  tailpiece.position.set(0, 0, frontZ + 0.018 * L.B);
  tailpiece.rotation.x = -0.06;
  celloGroup.add(tailpiece);
  tailGeo.dispose();

  const saddle = makeMesh('cello_bottom_saddle', makeRoundedBox(0.042 * L.B, 0.018 * L.B, 0.028 * L.B, 0.004 * L.B, 1, 2.4), matEbony);
  saddle.position.set(0, 0.004 * L.B, frontZ - 0.002 * L.B);
  celloGroup.add(saddle);

  makeStrutBetween('cello_tailgut_l', [-0.011 * L.B, 0.008 * L.B, frontZ + 0.006 * L.B], [-0.011 * L.B, 0.042 * L.B, frontZ + 0.018 * L.B], 0.003 * L.B, matEbony, { parent: celloGroup });
  makeStrutBetween('cello_tailgut_r', [0.011 * L.B, 0.008 * L.B, frontZ + 0.006 * L.B], [0.011 * L.B, 0.042 * L.B, frontZ + 0.018 * L.B], 0.003 * L.B, matEbony, { parent: celloGroup });

  const tunerGeo = makeLatheProfile([[0, 0], [0.0045 * L.B, 0], [0.0045 * L.B, 0.009 * L.B], [0.0075 * L.B, 0.012 * L.B], [0.0075 * L.B, 0.016 * L.B], [0, 0.016 * L.B]], 8);
  tunerGeo.rotateX(Math.PI * 0.5);
  const stringXs = [-0.024, -0.008, 0.008, 0.024];
  for (let i = 0; i < 4; i++) {
    const sx = stringXs[i] * L.B;
    const tuner = makeMesh(`cello_fine_tuner_${i + 1}`, tunerGeo, matBrass);
    tuner.position.set(sx, 0.215 * L.B, frontZ + 0.032 * L.B);
    celloGroup.add(tuner);
  }
  tunerGeo.dispose();

  const endpinCollarGeo = makeLatheProfile([
    [0, 0], [0.018 * L.B, 0], [0.022 * L.B, 0.016 * L.B], [0.014 * L.B, 0.032 * L.B], [0, 0.032 * L.B]
  ], 10);
  const endpinCollar = makeMesh('cello_endpin_collar', endpinCollarGeo, matEbony);
  endpinCollar.position.set(0, -0.022 * L.B, 0);
  celloGroup.add(endpinCollar);
  endpinCollarGeo.dispose();

  const endpinNut = makeMesh('cello_endpin_thumbscrew', makeRoundedBox(0.028 * L.B, 0.012 * L.B, 0.012 * L.B, 0.003 * L.B, 1, 2.4), matBrass);
  endpinNut.position.set(0.016 * L.B, -0.014 * L.B, 0);
  celloGroup.add(endpinNut);

  makeStrutBetween('cello_endpin_rod', [0, 0.010 * L.B, 0], [0, -L.endpinRodLen + 0.012 * S, 0], L.rEndpin, matString, { parent: celloGroup });
  const rubberTipGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.017 * S, 0.014 * S], [0.011 * S, 0.028 * S], [0, 0.028 * S]], 10);
  const rubberTip = markNamedPart(makeMesh('cello_endpin_tip', rubberTipGeo, matRubber));
  rubberTip.position.set(0, -L.endpinRodLen, 0);
  celloGroup.add(rubberTip);
  rubberTipGeo.dispose();

  const neckBaseY = L.bodyH - 0.015 * L.B;
  const neckTopY = L.bodyH + L.neckH;
  const neckHeel = makeMesh(
    'cello_neck_heel',
    makeRoundedBox(0.056 * L.B, 0.095 * L.B, L.ribD * 0.86, 0.012 * L.B, 2, 2.4, 0.84),
    matMaple
  );
  neckHeel.position.set(0, neckBaseY, -0.008 * L.B);
  celloGroup.add(neckHeel);

  const neckShaft = markNamedPart(makeMesh(
    'cello_maple_neck',
    makeRoundedBox(0.044 * L.B, L.neckH + 0.04 * L.B, 0.036 * L.B, 0.012 * L.B, 2, 2.3, 0.82),
    matMaple
  ));
  neckShaft.position.set(0, neckBaseY + L.neckH * 0.5, 0.002 * L.B);
  celloGroup.add(neckShaft);

  const fbLen = L.neckH + 0.29 * L.B;
  const fbBotY = neckTopY - fbLen;
  const fbMesh = markNamedPart(makeMesh(
    'cello_fingerboard',
    makeRoundedBox(0.058 * L.B, fbLen, 0.016 * L.B, 0.005 * L.B, 2, 2.4, 0.68),
    matEbony
  ));
  fbMesh.position.set(0, fbBotY + fbLen * 0.5, frontZ * 0.42 + 0.014 * L.B);
  fbMesh.rotation.x = -0.035;
  celloGroup.add(fbMesh);

  const nutY = neckTopY + 0.004 * L.B;
  const nutZ = 0.024 * L.B;
  const nutMesh = makeMesh('cello_ebony_nut', makeRoundedBox(0.044 * L.B, 0.012 * L.B, 0.016 * L.B, 0.003 * L.B, 1, 2.5), matEbony);
  nutMesh.position.set(0, nutY, nutZ);
  celloGroup.add(nutMesh);

  const pegboxY = nutY + L.pegboxH * 0.5;
  const pegboxMesh = markNamedPart(makeMesh(
    'cello_pegbox',
    makeRecessedPanel(0.048 * L.B, L.pegboxH, 0.046 * L.B, 0.010 * L.B, 0.026 * L.B, 0.005 * L.B, { upAxis: '+z' }),
    matMaple
  ));
  pegboxMesh.position.set(0, pegboxY, 0.002 * L.B);
  pegboxMesh.rotation.x = -0.14;
  celloGroup.add(pegboxMesh);

  const pegGeo = makeLatheProfile([
    [0, 0], [0.0055 * L.B, 0], [0.0065 * L.B, 0.052 * L.B],
    [0.014 * L.B, 0.062 * L.B], [0.020 * L.B, 0.078 * L.B],
    [0.018 * L.B, 0.094 * L.B], [0.008 * L.B, 0.100 * L.B], [0, 0.100 * L.B]
  ], 10);
  const pegOffsets = [
    { side: 1, dy: -0.042, name: 'l1' },
    { side: -1, dy: -0.014, name: 'r1' },
    { side: 1, dy: 0.016, name: 'l2' },
    { side: -1, dy: 0.044, name: 'r2' }
  ];
  for (const pegSpec of pegOffsets) {
    const peg = makeMesh(`cello_tuning_peg_${pegSpec.name}`, pegGeo, matEbony);
    peg.position.set(pegSpec.side * 0.008 * L.B, pegboxY + pegSpec.dy * L.B, -0.002 * L.B);
    peg.rotation.z = -pegSpec.side * Math.PI * 0.5;
    peg.rotation.x = (rand() - 0.5) * 0.16;
    celloGroup.add(peg);
  }
  pegGeo.dispose();

  const scrollCenterY = nutY + L.pegboxH + 0.036 * L.B;
  const scrollCenterZ = -0.018 * L.B;
  const scrollPts = [];
  const scrollRadii = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const ang = -Math.PI * 0.45 + t * Math.PI * 2.55;
    const rad = (0.046 * (1 - t * 0.68)) * L.B;
    scrollPts.push([
      0,
      scrollCenterY + Math.sin(ang) * rad,
      scrollCenterZ + Math.cos(ang) * rad
    ]);
    scrollRadii.push((0.022 * (1 - t * 0.50)) * L.B);
  }
  const scrollMesh = markNamedPart(makeMesh(
    'cello_carved_scroll',
    makeTaperedTube(scrollPts, scrollRadii, 22, 10, { capEnds: true }),
    matMaple
  ));
  celloGroup.add(scrollMesh);

  const bossGeo = makeLatheProfile([[0, 0], [0.014 * L.B, 0], [0.010 * L.B, 0.012 * L.B], [0, 0.014 * L.B]], 10);
  for (const sgn of [-1, 1]) {
    const boss = makeMesh(`cello_scroll_boss_${sgn > 0 ? 'l' : 'r'}`, bossGeo, matMaple);
    boss.position.set(sgn * 0.016 * L.B, scrollCenterY, scrollCenterZ);
    boss.rotation.z = -sgn * Math.PI * 0.5;
    celloGroup.add(boss);
  }
  bossGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const tX = stringXs[i] * L.B;
    const bX = stringXs[i] * 1.15 * L.B;
    const nX = stringXs[i] * 0.58 * L.B;
    const pTail = [tX, 0.232 * L.B, frontZ + 0.026 * L.B];
    const pBridge = [bX, L.bridgeY, frontZ + L.bridgeH - 0.004 * L.B];
    const pNut = [nX, nutY, nutZ + 0.008 * L.B];
    const pPeg = [nX * 0.6, pegboxY + (i - 1.5) * 0.024 * L.B, 0.002 * L.B];
    makeStrutBetween(`cello_string_low_${i + 1}`, pTail, pBridge, L.rString, matString, { parent: celloGroup, embed: 0.003 * S });
    makeStrutBetween(`cello_string_main_${i + 1}`, pBridge, pNut, L.rString, matString, { parent: celloGroup, embed: 0.003 * S });
    makeStrutBetween(`cello_string_peg_${i + 1}`, pNut, pPeg, L.rString * 0.9, matString, { parent: celloGroup, embed: 0.003 * S });
  }

  const evalCelloWorld = (ly, lz) => [
    0,
    L.baseY + L.endpinLen + ly * L.cosT + lz * L.sinT,
    L.celloBaseZ - ly * L.sinT + lz * L.cosT
  ];

  const cradleBack = evalCelloWorld(0.14 * L.B, -L.ribD * 0.5 - 0.016 * L.B);
  const yokeBack = evalCelloWorld(L.bodyH + L.neckH * 0.48, -0.022 * L.B);
  const spineZ = yokeBack[2] - 0.055 * S;
  const frontFootZ = L.celloBaseZ + 0.14 * S;
  const rearFootZ = spineZ - 0.18 * S;
  const apexY = yokeBack[1];

  const spineMesh = markNamedPart(makeStrutBetween(
    'stand_spine_post',
    [0, L.baseY + 0.14 * S, spineZ],
    [0, apexY + 0.02 * S, spineZ],
    L.rStrut * 1.15,
    matStand,
    { parent: animGroup, embed: 0.015 * S }
  ));
  void spineMesh;

  const rearLeg = makeStrutBetween(
    'stand_rear_leg',
    [0, L.baseY + 0.012 * S, rearFootZ],
    [0, apexY * 0.72, spineZ],
    L.rStrut,
    matStand,
    { parent: animGroup, embed: 0.015 * S }
  );
  void rearLeg;

  const footPadGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.022 * S, 0.018 * S], [0.015 * S, 0.028 * S], [0, 0.028 * S]], 10);
  const rearFootPad = makeMesh('stand_foot_rear', footPadGeo, matRubber);
  rearFootPad.position.set(0, L.baseY, rearFootZ);
  animGroup.add(rearFootPad);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const fx = sgn * L.standHalfW;
    makeStrutBetween(
      `stand_front_leg_${tag}`,
      [fx, L.baseY + 0.012 * S, frontFootZ],
      [sgn * 0.045 * S, apexY * 0.62, spineZ],
      L.rStrut,
      matStand,
      { parent: animGroup, embed: 0.015 * S }
    );
    makeStrutBetween(
      `stand_lower_brace_${tag}`,
      [fx * 0.72, L.baseY + 0.15 * S, (frontFootZ + spineZ) * 0.52],
      [0, L.baseY + 0.15 * S, spineZ],
      L.rStrut * 0.82,
      matStand,
      { parent: animGroup, embed: 0.012 * S }
    );

    const fPad = makeMesh(`stand_foot_${tag}`, footPadGeo, matRubber);
    fPad.position.set(fx, L.baseY, frontFootZ);
    animGroup.add(fPad);

    const armX = sgn * 0.145 * L.B;
    const armStart = [armX * 0.78, cradleBack[1], spineZ];
    const armEnd = [armX, cradleBack[1] - 0.01 * S, cradleBack[2] + 0.11 * L.B];
    makeStrutBetween(`stand_cradle_arm_${tag}`, armStart, armEnd, 0.010 * S, matStand, { parent: animGroup, embed: 0.012 * S });

    const padMesh = makeMesh(
      `stand_cradle_pad_${tag}`,
      makeRoundedBox(0.032 * S, 0.032 * S, 0.135 * L.B, 0.012 * S, 2, 2.3),
      matVelvet
    );
    padMesh.position.set(armX * 0.94, cradleBack[1] + 0.002 * S, (armStart[2] + armEnd[2]) * 0.52);
    animGroup.add(padMesh);
  }
  footPadGeo.dispose();

  makeStrutBetween(
    'stand_cradle_crossbar',
    [-0.125 * L.B, cradleBack[1], spineZ],
    [0.125 * L.B, cradleBack[1], spineZ],
    0.011 * S,
    matStand,
    { parent: animGroup, embed: 0.012 * S }
  );

  const tensionKnob = makeMesh(
    'stand_rear_tension_knob',
    makeLatheProfile([[0, 0], [0.012 * S, 0], [0.022 * S, 0.014 * S], [0.020 * S, 0.028 * S], [0, 0.030 * S]], 10),
    matBrass
  );
  tensionKnob.rotation.x = -Math.PI * 0.5;
  tensionKnob.position.set(0, apexY * 0.62, spineZ - 0.012 * S);
  animGroup.add(tensionKnob);

  makeStrutBetween('stand_yoke_stem', [0, yokeBack[1], spineZ], [0, yokeBack[1], yokeBack[2] - 0.014 * S], 0.010 * S, matStand, { parent: animGroup, embed: 0.012 * S });
  for (const sgn of [-1, 1]) {
    const prong = makeMesh(
      `stand_neck_yoke_${sgn > 0 ? 'l' : 'r'}`,
      makeRoundedBox(0.016 * S, 0.026 * S, 0.056 * S, 0.007 * S, 2, 2.3),
      matVelvet
    );
    prong.position.set(sgn * 0.030 * L.B, yokeBack[1], yokeBack[2] + 0.008 * S);
    prong.rotation.y = -sgn * 0.18;
    animGroup.add(prong);
  }

  const bowHookX = -L.standHalfW - 0.088 * S;
  const bowHookY = apexY - 0.14 * S;
  const bowHookZ = spineZ + 0.025 * S;

  if (hasBow) {
    makeStrutBetween('stand_bow_holder_arm', [0, bowHookY, spineZ], [bowHookX, bowHookY, bowHookZ], 0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
    const hookRing = makeMesh('stand_bow_hook_collar', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14), matBrass);
    hookRing.position.set(bowHookX, bowHookY, bowHookZ);
    hookRing.rotation.x = Math.PI * 0.5;
    animGroup.add(hookRing);

    const bowGroup = makeGroup('concert_bow_group');
    bowGroup.position.set(bowHookX, bowHookY - 0.045 * S, bowHookZ);
    bowGroup.rotation.set(0.03, 0.18, -0.02);
    animGroup.add(bowGroup);

    const bowLen = 0.72 * S;
    const stickPts = [
      [0, 0.035 * S, 0],
      [0, -bowLen * 0.25, -0.007 * S],
      [0, -bowLen * 0.55, -0.010 * S],
      [0, -bowLen * 0.82, -0.005 * S],
      [0, -bowLen, 0]
    ];
    const bowStick = markNamedPart(makeMesh(
      'cello_bow_stick',
      makeTaperedTube(stickPts, [0.0046 * S, 0.0052 * S, 0.0058 * S, 0.0062 * S, 0.0065 * S], 18, 8, { capEnds: true }),
      matBowWood
    ));
    bowGroup.add(bowStick);

    const tipPts = [[0, 0.038 * S], [0.024 * S, 0.034 * S], [0.022 * S, 0.012 * S], [0.006 * S, 0.018 * S]];
    const tipGeo = makeBeveledExtrude(tipPts, 0.011 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 });
    const bowTip = makeMesh('cello_bow_head', tipGeo, matBowWood);
    bowTip.position.set(0, 0, 0);
    bowGroup.add(bowTip);
    tipGeo.dispose();

    const ivoryTip = makeMesh('cello_bow_ivory_plate', makeRoundedBox(0.012 * S, 0.022 * S, 0.004 * S, 0.0015 * S, 1, 2.4), matHair);
    ivoryTip.position.set(0, 0.024 * S, 0.024 * S);
    bowGroup.add(ivoryTip);

    const frogY = -bowLen + 0.055 * S;
    const frogMesh = markNamedPart(makeMesh(
      'cello_bow_frog',
      bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.048 * S, 0.026 * S, 0.004 * S, 2, 2.5)),
      matEbony
    ));
    frogMesh.position.set(0, frogY, 0.013 * S);
    bowGroup.add(frogMesh);

    const pearlEye = makeMesh('cello_bow_pearl_eye', new THREE.SphereGeometry(0.0045 * S, 8, 6), matHair, false);
    pearlEye.position.set(-0.006 * S, frogY, 0.014 * S);
    bowGroup.add(pearlEye);

    const ferrule = makeMesh('cello_bow_ferrule', makeRoundedBox(0.017 * S, 0.012 * S, 0.018 * S, 0.002 * S, 1, 2.5), matBrass);
    ferrule.position.set(0, frogY + 0.022 * S, 0.018 * S);
    bowGroup.add(ferrule);

    const winding = makeMesh('cello_bow_winding', makeRoundedBox(0.015 * S, 0.055 * S, 0.015 * S, 0.005 * S, 1, 2.4), matBrass);
    winding.position.set(0, frogY + 0.068 * S, -0.001 * S);
    bowGroup.add(winding);

    const screwGeo = makeLatheProfile([[0, 0], [0.0068 * S, 0], [0.0074 * S, 0.018 * S], [0.0055 * S, 0.024 * S], [0, 0.024 * S]], 8);
    const bowScrew = makeMesh('cello_bow_screw', screwGeo, matBrass);
    bowScrew.position.set(0, -bowLen - 0.022 * S, 0);
    bowGroup.add(bowScrew);
    screwGeo.dispose();

    const bowHair = markNamedPart(makeMesh(
      'cello_bow_horsehair',
      makeTaperedTube([[0, 0.022 * S, 0.022 * S], [0, frogY + 0.022 * S, 0.020 * S]], 0.0055 * S, 8, 6, { profile: 'ribbon', aspect: 0.25 }),
      matHair,
      false
    ));
    bowGroup.add(bowHair);
  }

  void roleProfile;

  addSocket('slot_1', animGroup, [0.22 * S, L.baseY + 0.004 * S, 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('custom_bow_rest', animGroup, [bowHookX, bowHookY, bowHookZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_standing_cello',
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