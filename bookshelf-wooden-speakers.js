// Asset: bookshelf_wooden_speakers | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Matched hi-fi walnut bookshelf stereo pair (left passive + right active) with sculpted drivers, rear bass ports,
// braided interconnect cable, active brass controls, optional angled isolation stands, and hinged acoustic grilles.

export const meta = {
  id: 'bookshelf_wooden_speakers',
  name: 'Bookshelf Wooden Speakers',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'audio_monitor', 'toggle_switch', 'openable_grille', 'customizable_colorway'],
  sceneTags: ['speaker', 'bookshelf', 'audio', 'hifi', 'wood', 'retro_tech', 'studio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top surface of the left speaker cabinet for small decor, vinyl sleeves, or desk props',
    slot_1: 'Top surface of the right active speaker cabinet for small audio accessories',
    interior_socket: 'Center desktop bay between the stereo pair for a compact DAC, preamp, or status indicator'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'nordic_oak', 'vintage_cherry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.40,
      min: 0.34,
      max: 0.48,
      step: 0.02
    },
    hasIsoStands: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGrilles: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    openAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Studio Pair',
      values: { colorway: 'walnut_brass', accentColor: '', cabinetHeight: 0.40, hasIsoStands: true, hasGrilles: false, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Nordic Monitors',
      values: { colorway: 'nordic_oak', accentColor: '', cabinetHeight: 0.34, hasIsoStands: false, hasGrilles: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Cherry Hi-Fi',
      values: { colorway: 'vintage_cherry', accentColor: '', cabinetHeight: 0.48, hasIsoStands: true, hasGrilles: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Late Night Listening',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', cabinetHeight: 0.42, hasIsoStands: true, hasGrilles: false, openAmount: 1.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Nordic Framed Grilles',
      values: { colorway: 'nordic_oak', accentColor: '#00E5FF', cabinetHeight: 0.38, hasIsoStands: false, hasGrilles: true, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_vinyl_turntable',
    'tube_stereo_amplifier',
    'wooden_vinyl_record_crate',
    'retro_studio_headphones'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'vintage_cherry'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetHeight = clamp(options.cabinetHeight, 0.34, 0.48, 0.40);
  const hasIsoStands = options.hasIsoStands !== undefined ? Boolean(options.hasIsoStands) : true;
  const hasGrilles = options.hasGrilles !== undefined ? Boolean(options.hasGrilles) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, cabinetHeight, hasIsoStands, hasGrilles, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    walnut_brass:   { wood: '#7D4E2A', baffle: '#2A2D33', cone: '#B8743A', brass: '#D4A24C', iron: '#343A44', grille: '#4A433B', led: '#FF9E2C' },
    nordic_oak:     { wood: '#C89E6C', baffle: '#303640', cone: '#5A6370', brass: '#C4CCD4', iron: '#3B424D', grille: '#D8CFC2', led: '#00E5FF' },
    vintage_cherry: { wood: '#6A2E22', baffle: '#23252A', cone: '#C8893E', brass: '#E2B454', iron: '#2B2E36', grille: '#382F2B', led: '#FF6B4A' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const ledHex = resolveHex(accentColor, pal.led);

  const cabW = 0.24;
  const cabH = cabinetHeight;
  const cabD = 0.27;
  const pairGap = 0.14;
  const speakerX = cabW * 0.5 + pairGap * 0.5;
  const standH = hasIsoStands ? 0.056 : 0.018;
  const cabBotY = standH - 0.004;
  const cabCenterY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const baffleD = 0.026;
  const baffleRecess = 0.010;
  const baffleZ = cabD * 0.5 + 0.005;
  const baffleFloorZ = baffleZ + baffleD * 0.5 - baffleRecess;
  const baffleFrontZ = baffleZ + baffleD * 0.5;
  const rearBayD = 0.024;
  const rearBayRecess = 0.010;
  const rearBayZ = -cabD * 0.5 - 0.004;
  const rearFloorZ = rearBayZ - rearBayD * 0.5 + rearBayRecess;
  const rWoofer = Math.min(0.076, cabH * 0.19);
  const rTweeter = Math.min(0.036, cabH * 0.095);
  const wooferY = cabBotY + cabH * 0.37;
  const tweeterY = cabBotY + cabH * 0.74;
  const rPort = 0.026;
  const portY = cabBotY + cabH * 0.73;

  const L = strictLayout({
    cabW, cabH, cabD, pairGap, speakerX, standH, cabBotY, cabCenterY, cabTopY,
    baffleD, baffleRecess, baffleZ, baffleFloorZ, baffleFrontZ,
    rearBayD, rearBayRecess, rearBayZ, rearFloorZ,
    rWoofer, rTweeter, wooferY, tweeterY, rPort, portY
  });

  const matWood = makeMat('mat_spk_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
  const matBaffle = makeMat('mat_spk_baffle', 'secondary_trim', { color: pal.baffle, roughness: 0.80, metalness: 0.03, microKind: 'leather' });
  const matRubber = makeMat('mat_spk_rubber', 'secondary_trim', { color: '#1F2227', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
  const matCone = makeMat('mat_spk_cone', 'primary_surface', { color: pal.cone, roughness: 0.44, metalness: 0.18, microKind: 'carbon_weave' });
  const matDome = makeMat('mat_spk_dome', 'glass_clear', { color: '#1A1E26', roughness: 0.16, metalness: 0.14 });
  const matBrass = makeMat('mat_spk_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_spk_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86 });
  const matGrille = makeMat('mat_spk_grille', 'cloth_accent', { color: pal.grille, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
  const matRedPost = makeMat('mat_spk_post_red', 'secondary_trim', { color: '#C93B4B', roughness: 0.36, metalness: 0.10 });
  const matCable = makeMat('mat_spk_cable', 'cloth_accent', { color: '#3E362E', roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
  const matLed = makeMat('mat_spk_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.06,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const g = rHex(applied.accentColor, p.led);
    if (matByName.mat_spk_wood) matByName.mat_spk_wood.color.set(p.wood);
    if (matByName.mat_spk_baffle) matByName.mat_spk_baffle.color.set(p.baffle);
    if (matByName.mat_spk_cone) matByName.mat_spk_cone.color.set(p.cone);
    if (matByName.mat_spk_brass) matByName.mat_spk_brass.color.set(p.brass);
    if (matByName.mat_spk_iron) matByName.mat_spk_iron.color.set(p.iron);
    if (matByName.mat_spk_grille) matByName.mat_spk_grille.color.set(p.grille);
    if (matByName.mat_spk_led) {
      matByName.mat_spk_led.color.set(g);
      setDayEmissive(matByName.mat_spk_led, g, 0.30);
      setNightEmissive(matByName.mat_spk_led, g, 1.55);
    }
  });

  const matBrandDecal = makeCanvasDecal('mat_spk_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D1F24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2E5CE';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AURA HI-FI', w * 0.5, h * 0.40, w - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '600 26px sans-serif';
    ctx2d.fillText('STUDIO MONITOR MK-II', w * 0.5, h * 0.74, w - 48);
  }, { width: 512, height: 144, roughness: 0.30, metalness: 0.25 });

  const matRearSpecDecal = makeCanvasDecal('mat_spk_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181B20';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7E8896';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL BS-240A ACTIVE', w * 0.5, 58, w - 44);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '500 24px monospace';
    ctx2d.fillText('80W RMS  |  45Hz - 22kHz', w * 0.5, 104, w - 44);
    ctx2d.fillText('IMPEDANCE 6 OHM  CLASS-AB', w * 0.5, 142, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('L-OUT (+) (-)   AC 230V 50Hz', w * 0.5, 188, w - 44);
  }, { width: 512, height: 224, roughness: 0.42, metalness: 0.18 });

  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.022, 3, roleProfile.smoothness);
  const baffleGeo = makeRecessedPanel(L.cabW - 0.032, L.cabH - 0.032, L.baffleD, 0.015, L.baffleRecess, 0.005, { face: '+z' });
  const rearBayGeo = makeRecessedPanel(L.cabW - 0.044, L.cabH - 0.056, L.rearBayD, 0.014, L.rearBayRecess, 0.004, { face: '+z' });

  const wooferBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rWoofer * 0.84, 0], [L.rWoofer * 1.12, 0], [L.rWoofer * 1.12, 0.010],
    [L.rWoofer * 1.04, 0.015], [L.rWoofer * 0.88, 0.015], [L.rWoofer * 0.84, 0.008], [L.rWoofer * 0.84, 0]
  ], 20));
  const wooferSurroundGeo = makeLatheProfile([
    [L.rWoofer * 0.72, 0.004], [L.rWoofer * 0.90, 0.004], [L.rWoofer * 0.87, 0.014],
    [L.rWoofer * 0.80, 0.018], [L.rWoofer * 0.74, 0.013], [L.rWoofer * 0.72, 0.004]
  ], 20);
  const wooferConeGeo = makeLatheProfile([
    [0, -0.012], [L.rWoofer * 0.24, -0.012], [L.rWoofer * 0.75, 0.011],
    [L.rWoofer * 0.75, 0.006], [L.rWoofer * 0.22, -0.016], [0, -0.016]
  ], 20);
  const dustCapGeo = makeLatheProfile([
    [0, -0.012], [L.rWoofer * 0.27, -0.012], [L.rWoofer * 0.25, -0.003],
    [L.rWoofer * 0.16, 0.005], [0, 0.008]
  ], 16);

  const tweeterWaveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rTweeter * 0.42, 0], [L.rTweeter * 1.24, 0], [L.rTweeter * 1.24, 0.010],
    [L.rTweeter * 1.08, 0.014], [L.rTweeter * 0.64, 0.008], [L.rTweeter * 0.42, 0.002], [L.rTweeter * 0.42, 0]
  ], 18));
  const tweeterDomeGeo = makeLatheProfile([
    [0, 0.002], [L.rTweeter * 0.56, 0.002], [L.rTweeter * 0.52, 0.009],
    [L.rTweeter * 0.34, 0.015], [0, 0.018]
  ], 16);

  const portGeo = makeLatheProfile([
    [0, -0.022], [L.rPort * 0.78, -0.022], [L.rPort * 0.78, 0.002],
    [L.rPort * 1.18, 0.011], [L.rPort * 1.28, 0.011], [L.rPort * 1.28, 0.0],
    [L.rPort * 0.90, -0.004], [L.rPort * 0.90, -0.022], [0, -0.022]
  ], 16);

  const screwGeo = new THREE.CylinderGeometry(0.0045, 0.0045, 0.006, 6);
  const footPuckGeo = makeLatheProfile([
    [0, 0], [0.022, 0], [0.024, 0.008], [0.020, 0.018], [0, 0.018]
  ], 12);
  const isoFootConeGeo = makeLatheProfile([
    [0, 0], [0.008, 0], [0.016, 0.018], [0, 0.018]
  ], 10);
  const postNutGeo = new THREE.CylinderGeometry(0.0085, 0.0085, 0.020, 6);
  const knobGeo = makeLatheProfile([
    [0, 0], [0.013, 0], [0.013, 0.015], [0.011, 0.018], [0, 0.018]
  ], 14);
  const grilleW = L.cabW - 0.036;
  const grilleH = L.cabH - 0.082;
  const grilleFrameGeo = makeRecessedPanel(grilleW, grilleH, 0.014, 0.013, 0.006, 0.004, { face: '+z' });
  const grilleClothGeo = makeRoundedBox(grilleW - 0.020, grilleH - 0.020, 0.008, 0.003, 1, 2.4);

  const speakerGroups = [];

  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const isActive = sgn < 0;
    const cx = sgn * L.speakerX;
    const spkGroup = makeGroup(`speaker_${tag}_group`);
    animGroup.add(spkGroup);
    speakerGroups.push(spkGroup);

    const cab = markNamedPart(makeMesh(`speaker_${tag}_cabinet`, cabGeo, matWood));
    cab.position.set(cx, L.cabCenterY, 0);
    spkGroup.add(cab);

    const baffle = markNamedPart(makeMesh(`speaker_${tag}_baffle`, baffleGeo, matBaffle));
    baffle.position.set(cx, L.cabCenterY, L.baffleZ);
    spkGroup.add(baffle);

    const rearBay = makeMesh(`speaker_${tag}_rear_bay`, rearBayGeo, matIron);
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(cx, L.cabCenterY, L.rearBayZ);
    spkGroup.add(rearBay);

    const wooferBaseZ = L.baffleFloorZ - 0.004;
    const wooferBezel = markNamedPart(makeMesh(`speaker_${tag}_woofer_bezel`, wooferBezelGeo, matBrass));
    wooferBezel.rotation.x = Math.PI * 0.5;
    wooferBezel.position.set(cx, L.wooferY, wooferBaseZ);
    const wooferSurround = makeMesh(`speaker_${tag}_woofer_surround`, wooferSurroundGeo, matRubber);
    wooferSurround.rotation.x = Math.PI * 0.5;
    wooferSurround.position.set(cx, L.wooferY, wooferBaseZ);
    const wooferCone = markNamedPart(makeMesh(`speaker_${tag}_woofer_cone`, wooferConeGeo, matCone));
    wooferCone.rotation.x = Math.PI * 0.5;
    wooferCone.position.set(cx, L.wooferY, wooferBaseZ);
    const dustCap = makeMesh(`speaker_${tag}_woofer_cap`, dustCapGeo, matBrass);
    dustCap.rotation.x = Math.PI * 0.5;
    dustCap.position.set(cx, L.wooferY, wooferBaseZ);
    spkGroup.add(wooferBezel, wooferSurround, wooferCone, dustCap);

    for (let si = 0; si < 4; si++) {
      const ang = (si + 0.5) * Math.PI * 0.5;
      const sx = cx + Math.cos(ang) * L.rWoofer * 1.02;
      const sy = L.wooferY + Math.sin(ang) * L.rWoofer * 1.02;
      const screw = makeMesh(`speaker_${tag}_wscrew_${si + 1}`, screwGeo, matIron);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(sx, sy, wooferBaseZ + 0.013);
      spkGroup.add(screw);
    }

    const tweeterWave = markNamedPart(makeMesh(`speaker_${tag}_tweeter_wave`, tweeterWaveGeo, matBrass));
    tweeterWave.rotation.x = Math.PI * 0.5;
    tweeterWave.position.set(cx, L.tweeterY, wooferBaseZ);
    const tweeterDome = makeMesh(`speaker_${tag}_tweeter_dome`, tweeterDomeGeo, matDome);
    tweeterDome.rotation.x = Math.PI * 0.5;
    tweeterDome.position.set(cx, L.tweeterY, wooferBaseZ);
    spkGroup.add(tweeterWave, tweeterDome);

    for (let ti = 0; ti < 4; ti++) {
      const ang = (ti + 0.5) * Math.PI * 0.5;
      const sx = cx + Math.cos(ang) * L.rTweeter * 1.06;
      const sy = L.tweeterY + Math.sin(ang) * L.rTweeter * 1.06;
      const screw = makeMesh(`speaker_${tag}_tscrew_${ti + 1}`, screwGeo, matIron);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(sx, sy, wooferBaseZ + 0.011);
      spkGroup.add(screw);
    }

    const brandPlate = makeMesh(`speaker_${tag}_brand_plate`, bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.024, 0.010, 0.003, 1, 2.5)), matBrass);
    brandPlate.position.set(cx, L.cabBotY + 0.028, L.baffleFrontZ + 0.002);
    spkGroup.add(brandPlate);
    mountSurfaceDecal(`speaker_${tag}_brand_decal`, brandPlate, matBrandDecal, [0.078, 0.019], {
      face: '+z', surfaceOffset: 0.0045, parent: spkGroup
    });

    const rearPort = markNamedPart(makeMesh(`speaker_${tag}_bass_port`, portGeo, matRubber));
    rearPort.rotation.x = -Math.PI * 0.5;
    rearPort.position.set(cx, L.portY, L.rearFloorZ + 0.006);
    spkGroup.add(rearPort);

    const postY = L.cabBotY + 0.072;
    for (const [pIdx, pOff, pMat] of [[1, -0.022, matRedPost], [2, 0.022, matIron]]) {
      const postCollar = makeMesh(`speaker_${tag}_post_${pIdx}`, postNutGeo, pMat);
      postCollar.rotation.x = Math.PI * 0.5;
      postCollar.position.set(cx + pOff, postY, L.rearFloorZ - 0.006);
      const postTip = makeMesh(`speaker_${tag}_post_tip_${pIdx}`, new THREE.CylinderGeometry(0.0045, 0.0045, 0.012, 6), matBrass);
      postTip.rotation.x = Math.PI * 0.5;
      postTip.position.set(cx + pOff, postY, L.rearFloorZ - 0.018);
      spkGroup.add(postCollar, postTip);
    }

    if (isActive) {
      const ctrlY = L.cabBotY + 0.068;
      const ctrlPlate = markNamedPart(makeMesh('speaker_r_ctrl_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.068, 0.042, 0.012, 0.004, 1, 2.5)), matIron));
      ctrlPlate.position.set(cx, ctrlY, L.baffleFloorZ + 0.003);
      spkGroup.add(ctrlPlate);

      const ledBezel = makeMesh('speaker_r_led_bezel', new THREE.CylinderGeometry(0.0085, 0.0085, 0.008, 10), matBrass);
      ledBezel.rotation.x = Math.PI * 0.5;
      ledBezel.position.set(cx - 0.062, ctrlY, L.baffleFloorZ + 0.009);
      const ledLens = markNamedPart(makeMesh('speaker_r_power_led', new THREE.SphereGeometry(0.006, 10, 8), matLed, false));
      ledLens.position.set(cx - 0.062, ctrlY, L.baffleFloorZ + 0.012);
      spkGroup.add(ledBezel, ledLens);

      const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', spkGroup, [cx - 0.026, ctrlY, L.baffleFloorZ + 0.009], {
        role: 'power_toggle', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 35] }, defaultOpenRatio: openAmount
      }));
      const leverOff = makeOffsetGroup(leverPivot, 'lever_toggle_offset', { rot: [(openAmount - 0.5) * 0.85, 0, 0] });
      const leverCollar = makeMesh('speaker_r_lever_collar', new THREE.CylinderGeometry(0.007, 0.008, 0.007, 8), matBrass);
      leverCollar.rotation.x = Math.PI * 0.5;
      const leverBat = makeMesh('speaker_r_lever_bat', makeLatheProfile([[0, 0], [0.0035, 0], [0.005, 0.018], [0, 0.020]], 8), matBrass);
      leverBat.rotation.x = Math.PI * 0.5;
      leverBat.position.set(0, 0, 0.002);
      leverOff.add(leverCollar, leverBat);

      for (const [kName, kX, kAng] of [['knob_vol_pivot', 0.024, openAmount * 1.8], ['knob_tone_pivot', 0.062, (openAmount - 0.5) * 1.2]]) {
        const kPivot = markNamedPart(mountPivotAtLocal(kName, spkGroup, [cx + kX, ctrlY, L.baffleFloorZ + 0.008], {
          role: 'rotary_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-140, 140] }
        }));
        const kOff = makeOffsetGroup(kPivot, `${kName}_offset`, { rot: [0, 0, -kAng] });
        const kBody = makeMesh(`${kName}_body`, knobGeo, matBrass);
        kBody.rotation.x = Math.PI * 0.5;
        const kTick = makeMesh(`${kName}_tick`, makeRoundedBox(0.003, 0.008, 0.004, 0.001, 1, 2.4), matBaffle);
        kTick.position.set(0, 0.006, 0.018);
        kOff.add(kBody, kTick);
      }

      const specPlate = makeMesh('speaker_r_rear_spec_plate', makeRoundedBox(0.145, 0.068, 0.008, 0.002, 1, 2.5), matBaffle);
      specPlate.position.set(cx, L.cabBotY + 0.145, L.rearFloorZ - 0.003);
      spkGroup.add(specPlate);
      mountSurfaceDecal('speaker_r_rear_spec_decal', specPlate, matRearSpecDecal, [0.136, 0.060], {
        face: '-z', surfaceOffset: 0.0045, parent: spkGroup
      });

      const finGeo = makeRoundedBox(0.005, 0.056, 0.014, 0.0015, 1, 2.4);
      for (let fi = 0; fi < 7; fi++) {
        const fin = makeMesh(`speaker_r_heatsink_${fi + 1}`, finGeo, matIron);
        fin.position.set(cx - 0.054 + fi * 0.018, L.cabBotY + 0.215, L.rearFloorZ - 0.005);
        spkGroup.add(fin);
      }
      finGeo.dispose();
    }

    if (hasIsoStands) {
      const standDeck = markNamedPart(makeMesh(`speaker_${tag}_iso_deck`, makeRoundedBox(L.cabW - 0.018, 0.014, L.cabD - 0.022, 0.005, 2, 2.5), matIron));
      standDeck.position.set(cx, L.standH - 0.007, 0);
      const isoPad = makeMesh(`speaker_${tag}_iso_pad`, makeRoundedBox(L.cabW - 0.032, 0.008, L.cabD - 0.036, 0.003, 1, 2.4), matRubber);
      isoPad.position.set(cx, L.standH + 0.001, 0);
      const standBase = makeMesh(`speaker_${tag}_iso_base`, makeRoundedBox(L.cabW - 0.022, 0.012, L.cabD - 0.026, 0.005, 2, 2.5), matIron);
      standBase.position.set(cx, 0.020, 0);
      spkGroup.add(standDeck, isoPad, standBase);

      for (const sx of [-1, 1]) {
        const px = cx + sx * (L.cabW * 0.36);
        makeStrutBetween(`speaker_${tag}_iso_post_f_${sx > 0 ? 'l' : 'r'}`, [px, 0.020, L.cabD * 0.30], [px, L.standH - 0.007, L.cabD * 0.26], 0.010, matBrass, { parent: spkGroup, embed: 0.006 });
        makeStrutBetween(`speaker_${tag}_iso_post_b_${sx > 0 ? 'l' : 'r'}`, [px, 0.020, -L.cabD * 0.30], [px, L.standH - 0.007, -L.cabD * 0.26], 0.010, matBrass, { parent: spkGroup, embed: 0.006 });
        for (const sz of [-1, 1]) {
          const coneFoot = makeMesh(`speaker_${tag}_iso_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, isoFootConeGeo, matBrass);
          coneFoot.position.set(px, 0, sz * (L.cabD * 0.34));
          spkGroup.add(coneFoot);
        }
      }
    } else {
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const foot = makeMesh(`speaker_${tag}_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPuckGeo, matRubber);
          foot.position.set(cx + sx * (L.cabW * 0.36), 0, sz * (L.cabD * 0.34));
          spkGroup.add(foot);
        }
      }
    }

    if (hasGrilles) {
      const hingeX = cx + sgn * (L.cabW * 0.5 - 0.018);
      const hingeY = L.cabBotY + 0.056 + grilleH * 0.5;
      const hingeZ = L.baffleFrontZ + 0.011;
      const doorLimits = sgn > 0 ? { y: [0, 125] } : { y: [-125, 0] };
      const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, spkGroup, [hingeX, hingeY, hingeZ], {
        role: 'grille_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: doorLimits, defaultOpenRatio: openAmount
      }));
      const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, sgn * openAmount * 1.65, 0] });
      const gFrame = markNamedPart(makeMesh(`speaker_${tag}_grille_frame`, grilleFrameGeo, matBaffle));
      gFrame.position.set(-sgn * grilleW * 0.5, 0, 0);
      const gCloth = makeMesh(`speaker_${tag}_grille_cloth`, grilleClothGeo, matGrille);
      gCloth.position.set(-sgn * grilleW * 0.5, 0, -0.001);
      const gTab = makeMesh(`speaker_${tag}_grille_tab`, bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.014, 0.008, 0.002, 1, 2.5)), matBrass);
      gTab.position.set(-sgn * grilleW * 0.5, -grilleH * 0.5 + 0.018, 0.007);
      doorOff.add(gFrame, gCloth, gTab);
    }
  }

  const cableY = L.cabBotY + 0.072;
  const cableZ = L.rearFloorZ - 0.012;
  const cablePts = [
    [-L.speakerX + 0.022, cableY, cableZ],
    [-L.speakerX + 0.036, cableY - 0.018, cableZ - 0.038],
    [0, Math.max(0.012, cableY - 0.036), cableZ - 0.052],
    [L.speakerX - 0.036, cableY - 0.018, cableZ - 0.038],
    [L.speakerX - 0.022, cableY, cableZ]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.0065, 18, 8, { profile: 'round', capEnds: true });
  const interconnectCable = markNamedPart(makeMesh('speaker_interconnect_cable', cableGeo, matCable));
  animGroup.add(interconnectCable);

  cabGeo.dispose(); baffleGeo.dispose(); rearBayGeo.dispose();
  wooferBezelGeo.dispose(); wooferSurroundGeo.dispose(); wooferConeGeo.dispose(); dustCapGeo.dispose();
  tweeterWaveGeo.dispose(); tweeterDomeGeo.dispose(); portGeo.dispose();
  screwGeo.dispose(); footPuckGeo.dispose(); isoFootConeGeo.dispose();
  postNutGeo.dispose(); knobGeo.dispose(); grilleFrameGeo.dispose(); grilleClothGeo.dispose(); cableGeo.dispose();

  addSocket('top_stack', animGroup, [L.speakerX, L.cabTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addSocket('slot_1', animGroup, [-L.speakerX, L.cabTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addSocket('interior_socket', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

  addAutoCollider(speakerGroups[0], { name: 'col_speaker_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(speakerGroups[1], { name: 'col_speaker_r', type: 'box', parentNode: animGroup, layer: 'prop' });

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