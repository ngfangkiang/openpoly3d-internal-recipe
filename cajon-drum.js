// Asset: cajon_drum | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Acoustic Cajon Drum — Stylized vinyl_chibi percussion seat with tapa art, bass reflex port, snare dial & optional jingle block.
export const meta = {
  id: 'cajon_drum',
  name: 'Acoustic Cajon Drum',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'seatable_percussion', 'music_instrument', 'customizable_colorway'],
  sceneTags: ['cajon', 'drum', 'percussion', 'music', 'stage', 'acoustic', 'wood', 'stool', 'seat'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Top seating surface of the cajon drum for a seated percussionist',
    top_stack: 'Top center surface for resting small props such as shakers or drumsticks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'baltic_birch',
      options: ['baltic_birch', 'ebony_brass', 'sunburst_maple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.40,
      max: 0.48,
      step: 0.02
    },
    hasSeatCushion: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideJingle: {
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
      min: 0.90,
      max: 1.10,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Baltic Birch Studio',
      values: { colorway: 'baltic_birch', accentColor: '', bodyHeight: 0.44, hasSeatCushion: true, hasSideJingle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Cajon',
      values: { colorway: 'sunburst_maple', accentColor: '', bodyHeight: 0.40, hasSeatCushion: false, hasSideJingle: false, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Tall Stage Pro Cajon',
      values: { colorway: 'ebony_brass', accentColor: '', bodyHeight: 0.46, hasSeatCushion: true, hasSideJingle: true, nightMode: false, scale: 1.05 }
    },
    night_or_state: {
      label: 'Club Acoustic Stage',
      values: { colorway: 'ebony_brass', accentColor: '#FF9E2C', bodyHeight: 0.44, hasSeatCushion: true, hasSideJingle: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Stripped Birch',
      values: { colorway: 'sunburst_maple', accentColor: '#00E5FF', bodyHeight: 0.46, hasSeatCushion: false, hasSideJingle: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'acoustic_guitar_stand',
    'stage_floor_monitor',
    'studio_mic_boom_stand',
    'wooden_percussion_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['baltic_birch', 'ebony_brass', 'sunburst_maple'], 'baltic_birch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.40, 0.48, 0.44);
  const hasSeatCushion = options.hasSeatCushion !== undefined ? Boolean(options.hasSeatCushion) : true;
  const hasSideJingle = options.hasSideJingle !== undefined ? Boolean(options.hasSideJingle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.90, 1.10, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasSeatCushion, hasSideJingle, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    baltic_birch:   { body: '#8C5E36', tapa: '#D8B484', cushion: '#343A42', brass: '#D4A24C', steel: '#B8C4D0', strap: '#5A3A22', led: '#FF9E2C' },
    ebony_brass:    { body: '#363230', tapa: '#7A4C2E', cushion: '#2A2D34', brass: '#E2B454', steel: '#9AA6B4', strap: '#422C1D', led: '#00E5FF' },
    sunburst_maple: { body: '#6E4224', tapa: '#C87C38', cushion: '#4A3326', brass: '#CFA04A', steel: '#B8C4D0', strap: '#5C3820', led: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.baltic_birch;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.022 * S;
  const bodyW = 0.31 * S;
  const bodyH = bodyHeight * S;
  const bodyD = 0.31 * S;
  const tapaThick = 0.014 * S;
  const cushionH = 0.022 * S;
  const topInlayH = 0.008 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const bodyTopY = footH + bodyH;
  const seatY = bodyTopY + (hasSeatCushion ? cushionH : topInlayH);
  const rPort = 0.062 * S;
  const rFoot = 0.020 * S;
  const rScrew = 0.0065 * S;
  const rKnob = 0.017 * S;
  const rJack = 0.009 * S;
  const rJingle = 0.017 * S;

  const L = strictLayout({
    S, footH, bodyW, bodyH, bodyD, tapaThick, cushionH, topInlayH,
    bodyCenterY, bodyTopY, seatY, rPort, rFoot, rScrew, rKnob, rJack, rJingle
  });

  const smooth = clamp(roleProfile.smoothness, 2.15, 2.65, 2.40);
  const matBodyWood = makeMat('mat_cajon_body', 'wood_natural', { color: pal.body, roughness: 0.72, metalness: 0.02 });
  const matTapaWood = makeMat('mat_cajon_tapa', 'primary_surface', { color: pal.tapa, roughness: 0.64, metalness: 0.02, microKind: 'wood' });
  const matCushion = makeMat('mat_cajon_cushion', 'secondary_trim', { color: pal.cushion, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
  const matRubber = makeMat('mat_cajon_rubber', 'secondary_trim', { color: '#262A30', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
  const matCavity = makeMat('mat_cajon_cavity', 'secondary_trim', { color: '#17191D', roughness: 0.92, metalness: 0.0 });
  const matBrass = makeMat('mat_cajon_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matSteel = makeMat('mat_cajon_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
  const matStrap = makeMat('mat_cajon_strap', 'secondary_trim', { color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
  const matLed = makeMat('mat_cajon_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.baltic_birch;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cajon_body) matByName.mat_cajon_body.color.set(p.body);
    if (matByName.mat_cajon_tapa) matByName.mat_cajon_tapa.color.set(p.tapa);
    if (matByName.mat_cajon_cushion) matByName.mat_cajon_cushion.color.set(p.cushion);
    if (matByName.mat_cajon_brass) matByName.mat_cajon_brass.color.set(p.brass);
    if (matByName.mat_cajon_steel) matByName.mat_cajon_steel.color.set(p.steel);
    if (matByName.mat_cajon_strap) matByName.mat_cajon_strap.color.set(p.strap);
    if (matByName.mat_cajon_led) {
      matByName.mat_cajon_led.color.set(lHex);
      setDayEmissive(matByName.mat_cajon_led, lHex, 0.18);
      setNightEmissive(matByName.mat_cajon_led, lHex, 1.55);
    }
  });

  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.018 * S, 2, smooth);
  const bodyMesh = markNamedPart(makeMesh('cajon_body_shell', bodyGeo, matBodyWood));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const tapaW = L.bodyW - 0.022 * S;
  const tapaH = L.bodyH - 0.022 * S;
  const tapaGeo = bakeConvexEdgeHighlight(makeRoundedBox(tapaW, tapaH, L.tapaThick, 0.006 * S, 2, 2.5));
  const tapaMesh = markNamedPart(makeMesh('cajon_tapa_front', tapaGeo, matTapaWood));
  tapaMesh.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + L.tapaThick * 0.25);
  animGroup.add(tapaMesh);
  tapaGeo.dispose();

  const matTapaDecal = makeCanvasDecal('mat_cajon_tapa_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(58, 36, 18, 0.72)';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(34, 34, w - 68, h - 68);
    ctx2d.strokeStyle = 'rgba(196, 134, 54, 0.85)';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, w * 0.22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = 'rgba(58, 36, 18, 0.82)';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, w * 0.14, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = -3; i <= 3; i++) {
      const rx = w * 0.5 + i * 26;
      const barH = (4 - Math.abs(i)) * 18 + 14;
      ctx2d.fillStyle = i % 2 === 0 ? '#5A361C' : '#C98A3A';
      ctx2d.fillRect(rx - 6, h * 0.44 - barH * 0.5, 12, barH);
    }
    ctx2d.fillStyle = '#3A2312';
    ctx2d.fillRect(w * 0.22, h * 0.72, w * 0.56, 48);
    ctx2d.fillStyle = '#F5E4C8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAJON PRO', w * 0.5, h * 0.72 + 24, w * 0.50);
  }, { width: 384, height: 512, roughness: 0.52, metalness: 0.08 });

  mountSurfaceDecal('cajon_tapa_art_decal', tapaMesh, matTapaDecal, [tapaW * 0.76, tapaH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const screwGeo = new THREE.SphereGeometry(L.rScrew, 8, 6);
  const screwZ = L.bodyD * 0.5 + L.tapaThick * 0.72;
  const screwX = tapaW * 0.5 - 0.018 * S;
  const screwYTop = L.bodyCenterY + tapaH * 0.5 - 0.018 * S;
  const screwYBot = L.bodyCenterY - tapaH * 0.5 + 0.018 * S;
  const screwCoords = [
    [-screwX, screwYTop], [-screwX * 0.36, screwYTop], [screwX * 0.36, screwYTop], [screwX, screwYTop],
    [-screwX, screwYBot], [-screwX * 0.36, screwYBot], [screwX * 0.36, screwYBot], [screwX, screwYBot],
    [-screwX, L.bodyCenterY + tapaH * 0.16], [screwX, L.bodyCenterY + tapaH * 0.16],
    [-screwX, L.bodyCenterY - tapaH * 0.16], [screwX, L.bodyCenterY - tapaH * 0.16]
  ];
  for (const [idx, [sx, sy]] of screwCoords.entries()) {
    const screw = makeMesh(`cajon_tapa_screw_${idx + 1}`, screwGeo, matBrass);
    screw.scale.set(1, 1, 0.55);
    screw.position.set(sx, sy, screwZ);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, 0.005 * S], [L.rFoot * 0.86, L.footH], [0, L.footH + 0.008 * S]
  ], 12);
  const footCollarGeo = makeLatheProfile([
    [0, L.footH * 0.55], [L.rFoot * 0.96, L.footH * 0.55], [L.rFoot * 0.96, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 12);
  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.bodyW * 0.5 - 0.042 * S);
      const fz = sz * (L.bodyD * 0.5 - 0.042 * S);
      const foot = markNamedPart(makeMesh(`cajon_foot_${tag}`, footGeo, matRubber));
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`cajon_foot_collar_${tag}`, footCollarGeo, matBrass);
      collar.position.set(fx, 0, fz);
      animGroup.add(foot, collar);

      const guard = makeMesh(`cajon_corner_guard_${tag}`, guardGeo, matBrass);
      guard.position.set(sx * (L.bodyW * 0.5 - 0.015 * S), L.footH + 0.016 * S, sz * (L.bodyD * 0.5 - 0.015 * S));
      animGroup.add(guard);
    }
  }
  footGeo.dispose(); footCollarGeo.dispose(); guardGeo.dispose();

  const portY = L.bodyCenterY + L.bodyH * 0.08;
  const portZ = -L.bodyD * 0.5;
  const portBezelGeo = makeLatheProfile([
    [0, 0], [L.rPort * 1.24, 0], [L.rPort * 1.24, 0.012 * S], [L.rPort * 1.12, 0.018 * S],
    [L.rPort * 0.96, 0.016 * S], [L.rPort * 0.92, 0.004 * S], [0, 0.004 * S]
  ], 18);
  const portBezel = markNamedPart(makeMesh('cajon_soundport_bezel', portBezelGeo, matBrass));
  portBezel.rotation.x = -Math.PI * 0.5;
  portBezel.position.set(0, portY, portZ + 0.004 * S);
  animGroup.add(portBezel);
  portBezelGeo.dispose();

  const portCavityGeo = makeLatheProfile([
    [0, 0], [L.rPort * 0.91, 0], [L.rPort * 0.91, 0.007 * S], [0, 0.007 * S]
  ], 18);
  const portCavity = markNamedPart(makeMesh('cajon_soundport_cavity', portCavityGeo, matCavity, false));
  portCavity.rotation.x = -Math.PI * 0.5;
  portCavity.position.set(0, portY, portZ - 0.005 * S);
  animGroup.add(portCavity);
  portCavityGeo.dispose();

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `cajon_internal_snare_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * L.rPort * 0.36, portY - L.rPort * 0.62, portZ - 0.012 * S],
      [sgn * L.rPort * 0.16, portY + L.rPort * 0.62, portZ - 0.012 * S],
      0.0032 * S, matSteel, { parent: animGroup, embed: 0.004 * S, radialSeg: 6 }
    );
  }

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.010 * S, 0.004 * S, 1, 2.8));
  const rearPlate = markNamedPart(makeMesh('cajon_rear_spec_plate', rearPlateGeo, matBrass));
  rearPlate.position.set(0, L.footH + 0.072 * S, portZ - 0.003 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_cajon_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2D694';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SNARE SERIES', w * 0.5, h * 0.38, w - 24);
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('HANDCRAFTED · 01', w * 0.5, h * 0.72, w - 24);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('cajon_rear_spec_decal', rearPlate, matRearDecal, [0.096 * S, 0.032 * S], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  if (hasSeatCushion) {
    const cushW = L.bodyW - 0.028 * S;
    const cushD = L.bodyD - 0.028 * S;
    const cushionGeo = makeRoundedBox(cushW, L.cushionH, cushD, 0.011 * S, 2, 2.2);
    const cushionMesh = markNamedPart(makeMesh('cajon_seat_cushion', cushionGeo, matCushion));
    cushionMesh.position.set(0, L.bodyTopY + L.cushionH * 0.46, 0);
    animGroup.add(cushionMesh);
    cushionGeo.dispose();

    const inlayGeo = makeRoundedBox(cushW * 0.72, 0.008 * S, cushD * 0.72, 0.004 * S, 1, 2.5);
    const inlayMesh = makeMesh('cajon_cushion_inlay', inlayGeo, matRubber);
    inlayMesh.position.set(0, L.bodyTopY + L.cushionH - 0.001 * S, 0);
    animGroup.add(inlayMesh);
    inlayGeo.dispose();

    const tuftGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tuft = makeMesh(`cajon_cushion_tuft_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tuftGeo, matBrass);
        tuft.scale.set(1, 0.45, 1);
        tuft.position.set(sx * cushW * 0.34, L.bodyTopY + L.cushionH + 0.002 * S, sz * cushD * 0.34);
        animGroup.add(tuft);
      }
    }
    tuftGeo.dispose();
  } else {
    const topInlayGeo = makeRecessedPanel(L.bodyW - 0.044 * S, L.topInlayH + 0.008 * S, L.bodyD - 0.044 * S, 0.022 * S, 0.006 * S, 0.004 * S, { upAxis: '+y' });
    const topInlay = markNamedPart(makeMesh('cajon_top_inlay', topInlayGeo, matTapaWood));
    topInlay.position.set(0, L.bodyTopY + L.topInlayH * 0.35, 0);
    animGroup.add(topInlay);
    topInlayGeo.dispose();
  }

  const ctrlX = L.bodyW * 0.5;
  const ctrlY = L.bodyCenterY + L.bodyH * 0.14;
  const ctrlPlateGeo = makeRecessedPanel(0.016 * S, 0.115 * S, 0.072 * S, 0.010 * S, 0.006 * S, 0.004 * S, { upAxis: '+x' });
  const ctrlPlate = markNamedPart(makeMesh('cajon_snare_plate', ctrlPlateGeo, matSteel));
  ctrlPlate.position.set(ctrlX + 0.002 * S, ctrlY, 0);
  animGroup.add(ctrlPlate);
  ctrlPlateGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob, 0], [L.rKnob, 0.012 * S], [L.rKnob * 0.84, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const snareKnob = markNamedPart(makeMesh('cajon_snare_knob', knobGeo, matBrass));
  snareKnob.rotation.z = -Math.PI * 0.5;
  snareKnob.position.set(ctrlX + 0.004 * S, ctrlY + 0.022 * S, 0);
  animGroup.add(snareKnob);
  knobGeo.dispose();

  const pointerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.014 * S, 0.005 * S, 0.002 * S, 1, 2.8));
  const pointerMesh = makeMesh('cajon_snare_pointer', pointerGeo, matSteel);
  pointerMesh.position.set(ctrlX + 0.026 * S, ctrlY + 0.028 * S, 0);
  animGroup.add(pointerMesh);
  pointerGeo.dispose();

  const jackGeo = makeLatheProfile([
    [0, 0], [L.rJack * 1.25, 0], [L.rJack * 1.25, 0.008 * S], [L.rJack * 0.92, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const pickupJack = markNamedPart(makeMesh('cajon_pickup_jack', jackGeo, matBrass));
  pickupJack.rotation.z = -Math.PI * 0.5;
  pickupJack.position.set(ctrlX + 0.005 * S, ctrlY - 0.028 * S, -0.010 * S);
  animGroup.add(pickupJack);
  jackGeo.dispose();

  const ledGeo = new THREE.TorusGeometry(0.0075 * S, 0.0030 * S, 8, 14);
  const statusLed = markNamedPart(makeMesh('cajon_status_led', ledGeo, matLed, false));
  statusLed.rotation.y = Math.PI * 0.5;
  statusLed.position.set(ctrlX + 0.010 * S, ctrlY - 0.028 * S, 0.016 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  const strapX = -L.bodyW * 0.5;
  const strapY = L.bodyCenterY - L.bodyH * 0.14;
  const strapPts = [
    [strapX + 0.004 * S, strapY, -0.068 * S],
    [strapX - 0.022 * S, strapY, -0.036 * S],
    [strapX - 0.028 * S, strapY, 0],
    [strapX - 0.022 * S, strapY, 0.036 * S],
    [strapX + 0.004 * S, strapY, 0.068 * S]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 14, 8, { profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0] });
  const carryStrap = markNamedPart(makeMesh('cajon_carry_strap', strapGeo, matStrap));
  animGroup.add(carryStrap);
  strapGeo.dispose();

  const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, 0.024 * S, 0.004 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const anchor = makeMesh(`cajon_strap_anchor_${sz > 0 ? 'f' : 'b'}`, anchorGeo, matBrass);
    anchor.position.set(strapX - 0.002 * S, strapY, sz * 0.068 * S);
    animGroup.add(anchor);
  }
  anchorGeo.dispose();

  if (hasSideJingle) {
    const jx = -L.bodyW * 0.5 - 0.030 * S;
    const jy = L.bodyCenterY + L.bodyH * 0.22;
    const jingleBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.056 * S, 0.132 * S, 0.008 * S, 2, 2.5));
    const jingleBlock = markNamedPart(makeMesh('cajon_jingle_block', jingleBlockGeo, matTapaWood));
    jingleBlock.position.set(jx, jy, 0);
    animGroup.add(jingleBlock);
    jingleBlockGeo.dispose();

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `cajon_jingle_bracket_${sz > 0 ? 'f' : 'b'}`,
        [-L.bodyW * 0.5 + 0.008 * S, jy, sz * 0.044 * S],
        [jx + 0.006 * S, jy, sz * 0.044 * S],
        0.0055 * S, matSteel, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 }
      );
    }

    makeStrutBetween(
      'cajon_jingle_pin',
      [jx - 0.016 * S, jy, -0.052 * S],
      [jx - 0.016 * S, jy, 0.052 * S],
      0.0032 * S, matSteel, { parent: animGroup, embed: 0.004 * S, radialSeg: 6 }
    );

    const discGeo = makeLatheProfile([
      [0, 0], [L.rJingle, 0], [L.rJingle * 0.94, 0.004 * S], [0, 0.005 * S]
    ], 14);
    for (const [ji, jz] of [-0.032, -0.014, 0.014, 0.032].entries()) {
      const disc = makeMesh(`cajon_jingle_disc_${ji + 1}`, discGeo, matBrass);
      disc.rotation.x = Math.PI * 0.5;
      disc.position.set(jx - 0.016 * S, jy, jz * S);
      animGroup.add(disc);
    }
    discGeo.dispose();
  }

  addSocket('seat_point', animGroup, [0, L.seatY, 0], [0, 0, 0], {
    accepts: ['character_rider', 'character_driver']
  });
  addSocket('top_stack', animGroup, [0, L.seatY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_cajon_body',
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