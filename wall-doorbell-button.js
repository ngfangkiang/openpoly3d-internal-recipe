// Asset: wall_doorbell_button | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted stylized doorbell button with prismatic plunger, backlit LED halo, intercom module & hinged weather cover.

export const meta = {
  id: 'wall_doorbell_button',
  name: 'Wall Doorbell Button',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'push_trigger', 'illuminated_indicator', 'customizable_colorway'],
  sceneTags: ['doorbell', 'button', 'intercom', 'switch', 'trigger', 'wall', 'entryway'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front push-button center for chime ripple or interaction ring VFX',
    top_stack: 'Top housing crown for small indicator beacons or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_brass',
      options: ['vintage_brass', 'modern_slate', 'cottage_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hasIntercomModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWeatherCover: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressDepth: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Brass Intercom',
      values: { colorway: 'vintage_brass', accentColor: '', hasIntercomModule: true, hasWeatherCover: true, pressDepth: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cottage Bell',
      values: { colorway: 'cottage_copper', accentColor: '', hasIntercomModule: false, hasWeatherCover: false, pressDepth: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Modern Entry Unit',
      values: { colorway: 'modern_slate', accentColor: '', hasIntercomModule: true, hasWeatherCover: true, pressDepth: 0.6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Backlit Slate',
      values: { colorway: 'modern_slate', accentColor: '#00E5FF', hasIntercomModule: true, hasWeatherCover: false, pressDepth: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Shielded Brass Bell',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', hasIntercomModule: false, hasWeatherCover: true, pressDepth: 0.4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wall_porch_lantern',
    'wall_mounted_mailbox',
    'house_number_plaque',
    'smart_keypad_lock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_brass', 'modern_slate', 'cottage_copper'], 'vintage_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hasIntercomModule = options.hasIntercomModule !== undefined ? Boolean(options.hasIntercomModule) : true;
  const hasWeatherCover = options.hasWeatherCover !== undefined ? Boolean(options.hasWeatherCover) : true;
  const pressDepth = clamp(options.pressDepth, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hasIntercomModule, hasWeatherCover, pressDepth, nightMode, scale: scaleVal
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
    vintage_brass: {
      housing: '#7A4E2D',
      faceplate: '#D4A24C',
      trim: '#3A414A',
      button: '#FFF6E5',
      gasket: '#2B2F36',
      led: '#FF9E2C',
      status: '#3FB950',
      labelBg: '#2C2118',
      labelInk: '#F5DFB0',
      isWood: true
    },
    modern_slate: {
      housing: '#363D47',
      faceplate: '#B8C4D0',
      trim: '#242930',
      button: '#2E343E',
      gasket: '#1F2329',
      led: '#00E5FF',
      status: '#00E5FF',
      labelBg: '#1C222B',
      labelInk: '#DCE6F2',
      isWood: false
    },
    cottage_copper: {
      housing: '#E8DEC8',
      faceplate: '#C8744B',
      trim: '#4A3326',
      button: '#FFF6E5',
      gasket: '#382B24',
      led: '#FFB347',
      status: '#FF9E2C',
      labelBg: '#3D291E',
      labelInk: '#F8E7CE',
      isWood: false
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_brass;
  const ledHex = resolveHex(accentColor, pal.led);
  const statusHex = resolveHex(accentColor, pal.status);

  const S = scaleVal;
  const bodyW = 0.176 * S;
  const bodyH = (hasIntercomModule ? 0.305 : 0.228) * S;
  const gasketD = 0.012 * S;
  const housingD = 0.044 * S;
  const faceD = 0.016 * S;
  const faceW = bodyW - 0.022 * S;
  const faceH = bodyH - 0.022 * S;
  const housingZ = gasketD + housingD * 0.5;
  const faceZ = gasketD + housingD + faceD * 0.5 - 0.004 * S;
  const faceFrontZ = faceZ + faceD * 0.5;
  const buttonY = (hasIntercomModule ? -0.068 : -0.036) * S;
  const rBezel = 0.043 * S;
  const rHalo = 0.0345 * S;
  const rButton = 0.030 * S;
  const buttonTravel = 0.012 * S;
  const nameplateY = buttonY + 0.088 * S;
  const intercomY = nameplateY + 0.072 * S;
  const lidHingeY = bodyH * 0.5 + 0.004 * S;
  const lidHingeZ = gasketD + housingD * 0.44;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, bodyW, bodyH, gasketD, housingD, faceD, faceW, faceH,
    housingZ, faceZ, faceFrontZ, buttonY, rBezel, rHalo, rButton,
    buttonTravel, nameplateY, intercomY, lidHingeY, lidHingeZ, smooth
  });

  const matGasket = makeMat('mat_doorbell_gasket', 'secondary_trim', {
    color: pal.gasket, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matHousing = makeMat('mat_doorbell_housing', pal.isWood ? 'wood_natural' : 'primary_surface', {
    color: pal.housing, roughness: pal.isWood ? 0.72 : 0.54, metalness: pal.isWood ? 0.02 : 0.14,
    microTexture: true, microKind: pal.isWood ? 'wood' : 'panel_lines'
  });
  const matFaceplate = makeMat('mat_doorbell_faceplate', 'metal_hardware', {
    color: pal.faceplate, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matTrim = makeMat('mat_doorbell_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matButton = makeMat('mat_doorbell_button', 'primary_surface', {
    color: pal.button, roughness: 0.36, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.22
  });
  const matGlass = makeMat('mat_doorbell_glass', 'glass_clear', {
    color: '#A8DFF5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLensGlass = makeMat('mat_doorbell_lens', 'glass_clear', {
    color: '#1C2E40', roughness: 0.08, metalness: 0.42
  });
  const matLed = makeMat('mat_doorbell_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_doorbell_status', 'emissive_core', {
    color: statusHex, roughness: 0.14, metalness: 0.10,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.25 : 0.20,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.20,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_brass;
    const nextLed = rHex(applied.accentColor, p.led);
    const nextStatus = rHex(applied.accentColor, p.status);
    if (matByName.mat_doorbell_gasket) matByName.mat_doorbell_gasket.color.set(p.gasket);
    if (matByName.mat_doorbell_housing) matByName.mat_doorbell_housing.color.set(p.housing);
    if (matByName.mat_doorbell_faceplate) matByName.mat_doorbell_faceplate.color.set(p.faceplate);
    if (matByName.mat_doorbell_trim) matByName.mat_doorbell_trim.color.set(p.trim);
    if (matByName.mat_doorbell_button) matByName.mat_doorbell_button.color.set(p.button);
    if (matByName.mat_doorbell_led) {
      matByName.mat_doorbell_led.color.set(nextLed);
      setDayEmissive(matByName.mat_doorbell_led, nextLed, 0.22);
      setNightEmissive(matByName.mat_doorbell_led, nextLed, 1.45);
    }
    if (matByName.mat_doorbell_status) {
      matByName.mat_doorbell_status.color.set(nextStatus);
      setDayEmissive(matByName.mat_doorbell_status, nextStatus, 0.20);
      setNightEmissive(matByName.mat_doorbell_status, nextStatus, 1.25);
    }
  });

  // 1. Rear wall-sealing gasket & recessed back wiring terminal plate
  const gasketGeo = makeRecessedPanel(
    L.bodyW + 0.010 * S, L.bodyH + 0.010 * S, L.gasketD,
    0.018 * S, L.gasketD * 0.55, 0.004 * S, { face: '-z' }
  );
  const gasketMesh = markNamedPart(makeMesh('doorbell_wall_gasket', gasketGeo, matGasket));
  gasketMesh.position.set(0, 0, L.gasketD * 0.5);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW * 0.56, L.bodyH * 0.34, 0.005 * S, 0.002 * S, 1, 2.5
  ));
  const rearPlate = makeMesh('doorbell_rear_plate', rearPlateGeo, matTrim);
  rearPlate.position.set(0, 0, L.gasketD * 0.58);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const termGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.006 * S, lodSeg(10, 6));
  termGeo.rotateX(Math.PI * 0.5);
  for (const [tTag, tx] of [['l', -0.024 * S], ['r', 0.024 * S]]) {
    const term = makeMesh(`doorbell_term_${tTag}`, termGeo, matFaceplate);
    term.position.set(tx, 0, L.gasketD * 0.42);
    animGroup.add(term);
  }
  termGeo.dispose();

  // 2. Main sculpted housing & recessed front escutcheon faceplate
  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW, L.bodyH, L.housingD, 0.016 * S, { segments: 2, smoothness: L.smooth, taper: 0.96, taperAnchor: 'bottom' }
  ));
  const housingMesh = markNamedPart(makeMesh('doorbell_housing', housingGeo, matHousing));
  housingMesh.position.set(0, 0, L.housingZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const faceGeo = makeRecessedPanel(
    L.faceW, L.faceH, L.faceD, 0.013 * S, 0.005 * S, 0.005 * S, { face: '+z' }
  );
  const faceMesh = markNamedPart(makeMesh('doorbell_faceplate', faceGeo, matFaceplate));
  faceMesh.position.set(0, 0, L.faceZ);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  // Side accent trim ribs & underside cable grommet
  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.010 * S, L.bodyH * 0.62, L.housingD * 0.52, 0.004 * S, 1, 2.4
  ));
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const rib = makeMesh(`doorbell_side_trim_${sTag}`, sideTrimGeo, matTrim);
    rib.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), -0.006 * S, L.housingZ);
    animGroup.add(rib);
  }
  sideTrimGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.006 * S], [0.010 * S, 0.011 * S],
    [0.010 * S, 0.018 * S], [0.006 * S, 0.020 * S], [0, 0.020 * S]
  ], lodSeg(14, 8));
  grommetGeo.rotateX(Math.PI);
  const grommet = makeMesh('doorbell_bottom_grommet', grommetGeo, matTrim);
  grommet.position.set(0, -L.bodyH * 0.5 + 0.004 * S, L.housingZ);
  animGroup.add(grommet);
  grommetGeo.dispose();

  // 3. Stepped circular button bezel & backlit LED halo
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBezel, 0], [L.rBezel, 0.008 * S], [L.rBezel * 0.90, 0.017 * S],
    [L.rBezel * 0.80, 0.017 * S], [L.rBezel * 0.76, 0.007 * S], [0, 0.007 * S]
  ], lodSeg(24, 14)));
  bezelGeo.rotateX(Math.PI * 0.5);
  const bezelMesh = markNamedPart(makeMesh('doorbell_button_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(0, L.buttonY, L.faceFrontZ - 0.006 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.0038 * S, lodSeg(10, 6), lodSeg(24, 14));
  const haloMesh = markNamedPart(makeMesh('doorbell_led_halo', haloGeo, matLed, false));
  haloMesh.position.set(0, L.buttonY, L.faceFrontZ + 0.0095 * S);
  animGroup.add(haloMesh);
  haloGeo.dispose();

  // 4. Prismatic push-button plunger (`drawer_button_pivot` -> `button_press_offset`)
  const buttonPivot = markNamedPart(mountPivotAtLocal('drawer_button_pivot', animGroup, [0, L.buttonY, L.faceFrontZ], {
    role: 'button_press',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [-L.buttonTravel, 0] },
    defaultOpenRatio: pressDepth
  }));
  const buttonOffset = makeOffsetGroup(buttonPivot, 'button_press_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, -pressDepth * L.buttonTravel]
  });

  const buttonRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S], [L.rButton * 1.06, -0.010 * S], [L.rButton * 1.06, 0.015 * S],
    [L.rButton * 0.98, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(22, 12)));
  buttonRingGeo.rotateX(Math.PI * 0.5);
  const buttonRing = makeMesh('doorbell_button_ring', buttonRingGeo, matFaceplate);
  buttonOffset.add(buttonRing);
  buttonRingGeo.dispose();

  const buttonCapGeo = makeLatheProfile([
    [0, 0.004 * S], [L.rButton * 0.95, 0.004 * S], [L.rButton * 0.95, 0.019 * S],
    [L.rButton * 0.84, 0.024 * S], [L.rButton * 0.50, 0.023 * S], [0, 0.0215 * S]
  ], lodSeg(22, 12));
  buttonCapGeo.rotateX(Math.PI * 0.5);
  const buttonCap = markNamedPart(makeMesh('doorbell_button_cap', buttonCapGeo, matButton));
  buttonOffset.add(buttonCap);
  buttonCapGeo.dispose();

  const matBellIcon = makeCanvasDecal('mat_doorbell_icon_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.isWood ? '#6E4726' : '#B8C4D0';
    ctx2d.fillStyle = pal.isWood ? '#6E4726' : '#B8C4D0';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, w * 0.18, Math.PI, 0);
    ctx2d.lineTo(w * 0.72, h * 0.66);
    ctx2d.lineTo(w * 0.28, h * 0.66);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.72, w * 0.075, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.22, w * 0.045, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('doorbell_button_icon_decal', buttonCap, matBellIcon, [L.rButton * 1.48, L.rButton * 1.48], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0028 * S,
    parent: buttonOffset
  });

  // 5. Nameplate frame & crisp signage decal
  const npW = L.faceW * 0.78;
  const npH = 0.044 * S;
  const npD = 0.010 * S;
  const npFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(npW, npH, npD, 0.004 * S, 1, 2.4));
  const npFrame = markNamedPart(makeMesh('doorbell_nameplate_frame', npFrameGeo, matTrim));
  npFrame.position.set(0, L.nameplateY, L.faceFrontZ + npD * 0.5 - 0.004 * S);
  animGroup.add(npFrame);
  npFrameGeo.dispose();

  const matNameplate = makeCanvasDecal('mat_doorbell_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.faceplate;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRESS · 4B', w * 0.5, h * 0.52, w - 52);
  }, { width: 512, height: 192, roughness: 0.38, metalness: 0.16, transparent: false });
  mountSurfaceDecal('doorbell_nameplate_decal', npFrame, matNameplate, [npW * 0.88, npH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0022 * S,
    parent: animGroup
  });

  // 6. 4 chunky corner mounting screws with slots
  const rScrew = 0.0085 * S;
  const screwGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rScrew, 0], [rScrew, 0.003 * S], [rScrew * 0.78, 0.0065 * S], [0, 0.0072 * S]
  ], lodSeg(12, 8)));
  screwGeo.rotateX(Math.PI * 0.5);
  const slotGeo = makeRoundedBox(rScrew * 1.45, 0.0024 * S, 0.0028 * S, 0.0008 * S, 1, 2.2);
  const sxOff = L.faceW * 0.5 - 0.017 * S;
  const syOff = L.faceH * 0.5 - 0.017 * S;
  let scIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      scIdx += 1;
      const screw = makeMesh(`doorbell_screw_${scIdx}`, screwGeo, matTrim);
      screw.position.set(sx * sxOff, sy * syOff, L.faceFrontZ - 0.0015 * S);
      animGroup.add(screw);

      const slot = makeMesh(`doorbell_screw_slot_${scIdx}`, slotGeo, matGasket);
      slot.position.set(sx * sxOff, sy * syOff, L.faceFrontZ + 0.0052 * S);
      slot.rotation.z = (scIdx % 2 === 0 ? 0.45 : -0.35);
      animGroup.add(slot);
    }
  }
  screwGeo.dispose();
  slotGeo.dispose();

  // 7. Structure Knob #1: Upper Intercom Speaker Grille & Smart Lens Module
  if (hasIntercomModule) {
    const grilleW = L.faceW * 0.54;
    const grilleH = 0.048 * S;
    const grilleGeo = makeRecessedPanel(grilleW, grilleH, 0.012 * S, 0.006 * S, 0.006 * S, 0.003 * S, { face: '+z' });
    const grilleMesh = markNamedPart(makeMesh('doorbell_intercom_grille', grilleGeo, matTrim));
    grilleMesh.position.set(-0.018 * S, L.intercomY, L.faceFrontZ + 0.0015 * S);
    animGroup.add(grilleMesh);
    grilleGeo.dispose();

    const slatGeo = makeRoundedBox(grilleW - 0.014 * S, 0.0042 * S, 0.005 * S, 0.0015 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
      const slat = makeMesh(`doorbell_grille_slat_${i + 1}`, slatGeo, matFaceplate);
      const sy = L.intercomY + (1.5 - i) * 0.0092 * S;
      slat.position.set(-0.018 * S, sy, L.faceFrontZ + 0.0045 * S);
      animGroup.add(slat);
    }
    slatGeo.dispose();

    const rLens = 0.016 * S;
    const lensRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rLens, 0], [rLens, 0.007 * S], [rLens * 0.82, 0.011 * S], [0, 0.011 * S]
    ], lodSeg(16, 10)));
    lensRingGeo.rotateX(Math.PI * 0.5);
    const lensRing = markNamedPart(makeMesh('doorbell_lens_ring', lensRingGeo, matTrim));
    lensRing.position.set(0.042 * S, L.intercomY + 0.004 * S, L.faceFrontZ - 0.002 * S);
    animGroup.add(lensRing);
    lensRingGeo.dispose();

    const lensDomeGeo = new THREE.SphereGeometry(rLens * 0.68, lodSeg(14, 8), lodSeg(10, 6), 0, Math.PI * 2, 0, Math.PI * 0.5);
    lensDomeGeo.rotateX(Math.PI * 0.5);
    const lensDome = makeMesh('doorbell_lens_glass', lensDomeGeo, matLensGlass);
    lensDome.position.set(0.042 * S, L.intercomY + 0.004 * S, L.faceFrontZ + 0.0075 * S);
    animGroup.add(lensDome);
    lensDomeGeo.dispose();

    const statusGeo = new THREE.SphereGeometry(0.0048 * S, 10, 8);
    const statusLed = makeMesh('doorbell_status_led', statusGeo, matStatus, false);
    statusLed.position.set(0.042 * S, L.intercomY - 0.017 * S, L.faceFrontZ + 0.003 * S);
    animGroup.add(statusLed);
    statusGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.bodyW * 0.72, 0.014 * S, L.housingD * 0.78, 0.005 * S, 1, 2.4
    ));
    const crownMesh = makeMesh('doorbell_top_crown', crownGeo, matTrim);
    crownMesh.position.set(0, L.bodyH * 0.5 + 0.003 * S, L.housingZ);
    animGroup.add(crownMesh);
    crownGeo.dispose();
  }

  // 8. Structure Knob #2: Hinged Flip-Up Weather Cover (`lid_pivot` at upper-rear rim)
  if (hasWeatherCover) {
    const coverOpenRad = pressDepth > 0.05 ? clamp(0.45 + pressDepth * 0.85, 0, 1.35, 0.65) : 0.0;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
      role: 'weather_cover_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-85, 0] },
      defaultOpenRatio: coverOpenRad / 1.48
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-coverOpenRad, 0, 0] });

    const hingeBar = makeStrutBetween(
      'doorbell_hinge_pin',
      [-L.bodyW * 0.36, 0, 0],
      [L.bodyW * 0.36, 0, 0],
      0.0055 * S, matTrim, { embed: 0.004 * S, radialSeg: 10, parent: animGroup }
    );
    hingeBar.position.y += L.lidHingeY;
    hingeBar.position.z += L.lidHingeZ;

    const knuckleGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.016 * S, lodSeg(12, 8));
    knuckleGeo.rotateZ(Math.PI * 0.5);
    for (const [kTag, kx] of [['l', -L.bodyW * 0.28], ['r', L.bodyW * 0.28]]) {
      const knuckle = makeMesh(`doorbell_hinge_${kTag}`, knuckleGeo, matFaceplate);
      knuckle.position.set(kx, 0, 0);
      lidOffset.add(knuckle);
    }
    knuckleGeo.dispose();

    const hoodDepth = (L.faceFrontZ - L.lidHingeZ) + 0.044 * S;
    const hoodW = L.bodyW + 0.022 * S;
    const hoodTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      hoodW, 0.011 * S, hoodDepth, 0.004 * S, 1, 2.4
    ));
    const hoodTop = markNamedPart(makeMesh('doorbell_rain_hood_top', hoodTopGeo, matTrim));
    hoodTop.position.set(0, 0.004 * S, hoodDepth * 0.5 - 0.004 * S);
    lidOffset.add(hoodTop);
    hoodTopGeo.dispose();

    const shieldDrop = L.bodyH * 0.72;
    const finPts = [
      [0, 0.004 * S],
      [hoodDepth - 0.004 * S, 0.004 * S],
      [hoodDepth - 0.004 * S, -shieldDrop],
      [hoodDepth - 0.036 * S, -shieldDrop + 0.022 * S],
      [0.014 * S, -0.024 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      finPts, 0.008 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    for (const [fTag, fx] of [['l', 1], ['r', -1]]) {
      const fin = makeMesh(`doorbell_rain_hood_${fTag}`, finGeo, matTrim);
      fin.position.set(fx * (hoodW * 0.5 - 0.004 * S), 0, -0.002 * S);
      lidOffset.add(fin);
    }
    finGeo.dispose();

    const visorGeo = makeRoundedBox(
      hoodW - 0.018 * S, shieldDrop - 0.012 * S, 0.005 * S, 0.002 * S, 1, 2.2
    );
    const visorMesh = markNamedPart(makeMesh('doorbell_cover_visor', visorGeo, matGlass, false));
    visorMesh.position.set(0, -shieldDrop * 0.5, hoodDepth - 0.007 * S);
    lidOffset.add(visorMesh);
    visorGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      hoodW * 0.52, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.4
    ));
    const lipMesh = makeMesh('doorbell_cover_lip', lipGeo, matFaceplate);
    lipMesh.position.set(0, -shieldDrop + 0.004 * S, hoodDepth - 0.002 * S);
    lidOffset.add(lipMesh);
    lipGeo.dispose();
  }

  // 9. Sockets & analytical physics collider
  addSocket('slot_1', buttonOffset, [0, 0, 0.024 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bodyH * 0.5 + (hasIntercomModule ? 0.012 * S : 0.004 * S), L.housingZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_doorbell_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}