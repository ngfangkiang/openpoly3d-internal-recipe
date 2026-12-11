// Asset: urban_bike_rack | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Urban modular U-hoop bike rack with concrete plinth, rubber frame bumpers, wheel chocks & optional smart signage pylon

export const meta = {
  id: 'urban_bike_rack',
  name: 'Urban Bike Rack',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bike_parking_dock', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'bike', 'bicycle', 'rack', 'signage', 'transit', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front sidewalk approach point at center of rack',
    top_stack: 'Top cap of the signage pylon or center hoop for status beacons or small urban props',
    slot_1: 'Primary bike dock bay 1 center on the plinth',
    slot_2: 'Bike dock bay 2 center on the plinth'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_graphite',
      options: ['metro_graphite', 'civic_teal', 'nordic_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackSlots: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasSignPylon: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro 4-Bay Bike Station',
      values: { colorway: 'metro_graphite', accentColor: '', rackSlots: 4, hasSignPylon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Bay Street Rack',
      values: { colorway: 'civic_teal', accentColor: '', rackSlots: 2, hasSignPylon: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand 6-Bay Transit Hub',
      values: { colorway: 'nordic_yellow', accentColor: '', rackSlots: 6, hasSignPylon: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Smart-Dock Station',
      values: { colorway: 'metro_graphite', accentColor: '#00E5FF', rackSlots: 4, hasSignPylon: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide 5-Bay Curb Rack',
      values: { colorway: 'civic_teal', accentColor: '#FF9E2C', rackSlots: 5, hasSignPylon: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'urban_street_bollard',
    'city_bus_stop_sign',
    'solar_parking_meter',
    'public_park_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_graphite', 'civic_teal', 'nordic_yellow'], 'metro_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackSlots = clampInt(options.rackSlots, 2, 6, 4);
  const hasSignPylon = options.hasSignPylon !== undefined ? Boolean(options.hasSignPylon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackSlots, hasSignPylon, nightMode, scale: scaleVal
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
    metro_graphite: { coat: '#3B4450', steel: '#2A3038', concrete: '#8B929B', hardware: '#C8D0D8', led: '#00E5FF', signBg: '#1D2939', signFg: '#F4F7FA' },
    civic_teal:     { coat: '#2D7D78', steel: '#2F3842', concrete: '#93979C', hardware: '#D4A24C', led: '#38F2A2', signBg: '#164A47', signFg: '#FFF6E5' },
    nordic_yellow:  { coat: '#E0A82E', steel: '#333A44', concrete: '#8A8F96', hardware: '#B8C4D0', led: '#FF9E2C', signBg: '#272D36', signFg: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_graphite;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const slotPitch = 0.52 * S;
  const pylonBayW = hasSignPylon ? 0.44 * S : 0;
  const hoopsSpan = (rackSlots - 1) * slotPitch;
  const endMargin = 0.30 * S;
  const plinthW = hoopsSpan + endMargin * 2 + pylonBayW;
  const plinthH = 0.085 * S;
  const plinthD = 0.92 * S;
  const railH = 0.038 * S;
  const railW = 0.085 * S;
  const railZ = 0.28 * S;
  const hoopH = 0.80 * S;
  const hoopHalfD = railZ;
  const rTube = 0.026 * S;
  const rBolt = 0.011 * S;
  const pylonH = 1.66 * S;
  const pylonW = 0.14 * S;
  const pylonD = 0.16 * S;
  const hoopsOriginX = hasSignPylon ? (pylonBayW * 0.5) : 0;
  const pylonX = -plinthW * 0.5 + 0.22 * S;
  const railTopY = plinthH + railH - 0.010 * S;

  const L = strictLayout({
    S, rackSlots, hasSignPylon, slotPitch, pylonBayW, hoopsSpan, endMargin,
    plinthW, plinthH, plinthD, railH, railW, railZ, hoopH, hoopHalfD,
    rTube, rBolt, pylonH, pylonW, pylonD, hoopsOriginX, pylonX, railTopY
  });

  const matConcrete = makeMat('mat_rack_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.82, metalness: 0.03,
    microTexture: true, microKind: 'rubber'
  });
  const matCoat = makeMat('mat_rack_coat', 'primary_surface', {
    color: pal.coat, roughness: 0.40, metalness: 0.34, hdrMetalness: 0.62,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matHardware = makeMat('mat_rack_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matSolar = makeMat('mat_rack_solar', 'glass_clear', {
    color: '#24476B', roughness: 0.12, metalness: 0.28,
    microTexture: true, microKind: 'panel_lines'
  });
  const matLed = makeMat('mat_rack_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_graphite;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_rack_coat) matByName.mat_rack_coat.color.set(p.coat);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
    if (matByName.mat_rack_concrete) matByName.mat_rack_concrete.color.set(p.concrete);
    if (matByName.mat_rack_hardware) matByName.mat_rack_hardware.color.set(p.hardware);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(lHex);
      setDayEmissive(matByName.mat_rack_led, lHex, 0.22);
      setNightEmissive(matByName.mat_rack_led, lHex, 1.45);
    }
  });

  const rackGroup = makeGroup('bike_rack_assembly');
  animGroup.add(rackGroup);

  // 1. Primary Concrete Curb Plinth + Stepped Wear Deck
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, 2.4);
  const plinthMesh = markNamedPart(makeMesh('rack_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  rackGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckPadH = 0.016 * S;
  const deckPadGeo = makeRoundedBox(L.plinthW - 0.09 * S, deckPadH, L.plinthD - 0.12 * S, 0.008 * S, 1, 2.6);
  const deckPad = makeMesh('rack_plinth_deck', deckPadGeo, matConcrete);
  deckPad.position.set(0, L.plinthH + deckPadH * 0.5 - 0.006 * S, 0);
  rackGroup.add(deckPad);
  deckPadGeo.dispose();

  // 2. Twin Longitudinal Heavy Steel Runner Rails + End Bumper Guards
  const runnerLen = L.hoopsSpan + 0.34 * S;
  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(runnerLen, L.railH, L.railW, 0.010 * S, 1, 2.6));
  for (const [rzIdx, sz] of [[1, 1], [2, -1]]) {
    const rail = markNamedPart(makeMesh(`rack_runner_rail_${rzIdx}`, runnerGeo, matSteel));
    rail.position.set(L.hoopsOriginX, L.plinthH + L.railH * 0.5 - 0.010 * S, sz * L.railZ);
    rackGroup.add(rail);
  }
  runnerGeo.dispose();

  const endBumperGeo = makeRoundedBox(0.055 * S, 0.052 * S, L.plinthD - 0.22 * S, 0.014 * S, 2, 2.4);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);
  for (const [eIdx, ex] of [[1, -L.plinthW * 0.5 + 0.045 * S], [2, L.plinthW * 0.5 - 0.045 * S]]) {
    const bumper = makeMesh(`rack_end_bumper_${eIdx}`, endBumperGeo, matRubber);
    bumper.position.set(ex, L.plinthH + 0.016 * S, 0);
    rackGroup.add(bumper);
    for (const sz of [-1, 1]) {
      const anchorBolt = makeMesh(`rack_end_bolt_${eIdx}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
      anchorBolt.position.set(ex, L.plinthH + 0.044 * S, sz * (L.plinthD * 0.30));
      rackGroup.add(anchorBolt);
    }
  }
  endBumperGeo.dispose();

  // 3. Modular Inverted-U Tubular Bike Hoops + Flanges + Lock Bars + Rubber Bumpers + Wheel Chocks
  const hd = L.hoopHalfD;
  const hh = L.hoopH;
  const hoopPts = [
    [0, -0.012 * S, -hd],
    [0, hh * 0.42, -hd],
    [0, hh * 0.78, -hd * 0.96],
    [0, hh * 0.95, -hd * 0.68],
    [0, hh, -hd * 0.24],
    [0, hh, hd * 0.24],
    [0, hh * 0.95, hd * 0.68],
    [0, hh * 0.78, hd * 0.96],
    [0, hh * 0.42, hd],
    [0, -0.012 * S, hd]
  ];
  const hoopGeo = makeTaperedTube(hoopPts, L.rTube, lodSeg(24, 12), lodSeg(12, 8), {
    profile: 'round', capEnds: true
  });

  const bumperTopPts = [
    [0, hh * 0.965, -hd * 0.52],
    [0, hh, -hd * 0.18],
    [0, hh, hd * 0.18],
    [0, hh * 0.965, hd * 0.52]
  ];
  const bumperTopGeo = makeTaperedTube(bumperTopPts, L.rTube * 1.24, lodSeg(12, 8), lodSeg(10, 6), {
    profile: 'round', capEnds: true
  });

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.008 * S, 1, 2.6));
  const collarGeo = new THREE.CylinderGeometry(L.rTube * 1.45, L.rTube * 1.55, 0.028 * S, 10);
  const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.22 * S, 0.008 * S, 1, 2.4));
  const ledPuckGeo = makeRoundedBox(0.042 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.4);

  for (let i = 0; i < L.rackSlots; i++) {
    const slotNum = i + 1;
    const hx = L.hoopsOriginX + (i - (L.rackSlots - 1) * 0.5) * L.slotPitch;

    const hoopMesh = markNamedPart(makeMesh(`rack_hoop_${slotNum}`, hoopGeo, matCoat));
    hoopMesh.position.set(hx, L.railTopY, 0);
    rackGroup.add(hoopMesh);

    const frameBumper = makeMesh(`rack_hoop_bumper_${slotNum}`, bumperTopGeo, matRubber);
    frameBumper.position.set(hx, L.railTopY, 0);
    rackGroup.add(frameBumper);

    makeStrutBetween(
      `rack_lockbar_${slotNum}`,
      [hx, L.railTopY + L.hoopH * 0.62, -L.hoopHalfD],
      [hx, L.railTopY + L.hoopH * 0.62, L.hoopHalfD],
      L.rTube * 0.72,
      matSteel,
      { embed: 0.014 * S, radialSeg: 10, parent: rackGroup }
    );

    for (const sz of [-1, 1]) {
      const fz = sz * L.hoopHalfD;
      const flange = makeMesh(`rack_flange_${slotNum}_${sz > 0 ? 'f' : 'b'}`, flangeGeo, matSteel);
      flange.position.set(hx, L.railTopY + 0.008 * S, fz);
      rackGroup.add(flange);

      const collar = makeMesh(`rack_collar_${slotNum}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matHardware);
      collar.position.set(hx, L.railTopY + 0.028 * S, fz);
      rackGroup.add(collar);

      for (const sx of [-1, 1]) {
        const bolt = makeMesh(`rack_bolt_${slotNum}_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matHardware);
        bolt.position.set(hx + sx * 0.036 * S, L.railTopY + 0.022 * S, fz + sz * 0.032 * S);
        rackGroup.add(bolt);
      }
    }

    for (const sx of [-1, 1]) {
      const chock = makeMesh(`rack_wheel_chock_${slotNum}_${sx > 0 ? 'l' : 'r'}`, chockGeo, matSteel);
      chock.position.set(hx + sx * 0.056 * S, L.plinthH + 0.022 * S, L.railZ + 0.06 * S);
      rackGroup.add(chock);
    }

    const ledPuck = makeMesh(`rack_slot_led_${slotNum}`, ledPuckGeo, matLed, false);
    ledPuck.position.set(hx, L.railTopY + L.hoopH * 0.62, L.hoopHalfD + L.rTube + 0.002 * S);
    rackGroup.add(ledPuck);

    addSocket(`slot_${slotNum}`, animGroup, [hx, L.plinthH + 0.010 * S, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }
  hoopGeo.dispose(); bumperTopGeo.dispose(); flangeGeo.dispose(); collarGeo.dispose(); chockGeo.dispose(); ledPuckGeo.dispose();

  // 4. Optional Asymmetric Urban Bike-Parking Signage Pylon + Mini Tire Pump
  let pylonGroup = null;
  if (L.hasSignPylon) {
    pylonGroup = makeGroup('bike_sign_pylon_group');
    animGroup.add(pylonGroup);

    const pylonBaseH = 0.075 * S;
    const pylonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.08 * S, pylonBaseH, L.pylonD + 0.08 * S, 0.014 * S, 1, 2.6));
    const pylonBase = markNamedPart(makeMesh('pylon_base_collar', pylonBaseGeo, matSteel));
    pylonBase.position.set(L.pylonX, L.plinthH + pylonBaseH * 0.5 - 0.012 * S, 0);
    pylonGroup.add(pylonBase);
    pylonBaseGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pBolt = makeMesh(`pylon_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
        pBolt.position.set(L.pylonX + sx * (L.pylonW * 0.5 + 0.018 * S), L.plinthH + pylonBaseH - 0.006 * S, sz * (L.pylonD * 0.5 + 0.018 * S));
        pylonGroup.add(pBolt);
      }
    }

    const postH = L.pylonH - L.plinthH - 0.04 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, postH, L.pylonD, 0.022 * S, 2, 2.4, 0.90));
    const postMesh = markNamedPart(makeMesh('pylon_main_column', postGeo, matCoat));
    postMesh.position.set(L.pylonX, L.plinthH + postH * 0.5, 0);
    pylonGroup.add(postMesh);
    postGeo.dispose();

    // Localized LED edge strip on outer -X flank
    const ledStripH = postH * 0.42;
    const ledStripGeo = makeRoundedBox(0.016 * S, ledStripH, 0.036 * S, 0.004 * S, 1, 2.4);
    const ledStrip = markNamedPart(makeMesh('pylon_led_strip', ledStripGeo, matLed, false));
    ledStrip.position.set(L.pylonX - L.pylonW * 0.48, L.plinthH + postH * 0.58, 0);
    pylonGroup.add(ledStrip);
    ledStripGeo.dispose();

    // Double-Sided Recessed Sign Head (front +Z and back -Z)
    const signW = 0.36 * S;
    const signH = 0.42 * S;
    const signD = 0.068 * S;
    const signY = L.pylonH - 0.30 * S;
    const signBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.018 * S, 2, 2.4));
    const signBox = markNamedPart(makeMesh('pylon_sign_housing', signBoxGeo, matSteel));
    signBox.position.set(L.pylonX, signY, 0);
    pylonGroup.add(signBox);
    signBoxGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_bike_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.signFg;
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(20, 20, w - 40, h - 40);

      // Top "P" Parking Badge
      ctx2d.fillStyle = ledHex;
      ctx2d.fillRect(46, 46, 92, 92);
      ctx2d.fillStyle = '#11161D';
      ctx2d.font = 'bold 68px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('P', 92, 94, 76);

      // Header text
      ctx2d.fillStyle = pal.signFg;
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('BIKE', 158, 86, w - 196);
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.fillStyle = ledHex;
      ctx2d.fillText(`${rackSlots} DOCKS`, 160, 128, w - 196);

      // Stylized Bicycle Pictogram
      ctx2d.strokeStyle = pal.signFg;
      ctx2d.lineWidth = 16;
      ctx2d.lineCap = 'round';
      ctx2d.lineJoin = 'round';
      const wy = 344;
      const rWheel = 64;
      const wxL = 148;
      const wxR = 364;
      ctx2d.beginPath();
      ctx2d.arc(wxL, wy, rWheel, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(wxR, wy, rWheel, 0, Math.PI * 2);
      ctx2d.stroke();

      // Diamond Frame + Handlebar + Saddle
      ctx2d.beginPath();
      ctx2d.moveTo(wxL, wy);
      ctx2d.lineTo(246, wy);
      ctx2d.lineTo(318, 246);
      ctx2d.lineTo(206, 246);
      ctx2d.closePath();
      ctx2d.stroke();

      ctx2d.beginPath();
      ctx2d.moveTo(wxR, wy);
      ctx2d.lineTo(318, 246);
      ctx2d.lineTo(306, 210);
      ctx2d.lineTo(348, 210);
      ctx2d.stroke();

      ctx2d.beginPath();
      ctx2d.moveTo(206, 246);
      ctx2d.lineTo(192, 218);
      ctx2d.moveTo(170, 218);
      ctx2d.lineTo(216, 218);
      ctx2d.stroke();

      ctx2d.fillStyle = pal.signFg;
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('URBAN TRANSIT', w * 0.5, 456, w - 80);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.12 });

    mountSurfaceDecal('pylon_sign_face_front', signBox, matSignDecal, [signW * 0.88, signH * 0.88], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: pylonGroup
    });
    mountSurfaceDecal('pylon_sign_face_back', signBox, matSignDecal, [signW * 0.88, signH * 0.88], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: pylonGroup
    });

    // Top-Down Detail: Angled Solar Cap
    const solarFrameGeo = makeRecessedPanel(signW * 0.92, 0.052 * S, L.pylonD + 0.08 * S, 0.022 * S, 0.018 * S, 0.008 * S, { upAxis: '+y' });
    const solarFrame = markNamedPart(makeMesh('pylon_solar_cap', solarFrameGeo, matSteel));
    solarFrame.position.set(L.pylonX, L.pylonH + 0.014 * S, 0);
    solarFrame.rotation.x = 0.14;
    pylonGroup.add(solarFrame);
    solarFrameGeo.dispose();

    const solarPanelGeo = makeRoundedBox(signW * 0.78, 0.014 * S, L.pylonD + 0.02 * S, 0.004 * S, 1, 2.4);
    const solarPanel = makeMesh('pylon_solar_cells', solarPanelGeo, matSolar);
    solarPanel.position.set(L.pylonX, L.pylonH + 0.030 * S, 0);
    solarPanel.rotation.x = 0.14;
    pylonGroup.add(solarPanel);
    solarPanelGeo.dispose();

    // Integrated Mini Air-Pump Cylinder + Coiled Hose on +Z Lower Flank
    const pumpZ = L.pylonD * 0.5 + 0.048 * S;
    const pumpH = 0.44 * S;
    const rPump = 0.030 * S;
    const pumpGeo = makeLatheProfile([
      [0, 0],
      [rPump * 1.15, 0],
      [rPump * 1.15, 0.03 * S],
      [rPump, 0.04 * S],
      [rPump, pumpH - 0.04 * S],
      [rPump * 1.18, pumpH - 0.03 * S],
      [rPump * 1.18, pumpH],
      [0, pumpH]
    ], lodSeg(14, 8));
    const pumpMesh = markNamedPart(makeMesh('pylon_air_pump', pumpGeo, matHardware));
    pumpMesh.position.set(L.pylonX, L.plinthH + 0.04 * S, pumpZ);
    pylonGroup.add(pumpMesh);
    pumpGeo.dispose();

    makeStrutBetween(
      'pylon_pump_bracket',
      [L.pylonX, L.plinthH + 0.28 * S, L.pylonD * 0.42],
      [L.pylonX, L.plinthH + 0.28 * S, pumpZ],
      0.016 * S,
      matSteel,
      { embed: 0.014 * S, radialSeg: 8, parent: pylonGroup }
    );

    const handleGeo = makeRoundedBox(0.14 * S, 0.024 * S, 0.026 * S, 0.009 * S, 1, 2.4);
    const pumpHandle = makeMesh('pylon_pump_handle', handleGeo, matRubber);
    pumpHandle.position.set(L.pylonX, L.plinthH + pumpH + 0.08 * S, pumpZ);
    pylonGroup.add(pumpHandle);
    handleGeo.dispose();

    makeStrutBetween(
      'pylon_pump_rod',
      [L.pylonX, L.plinthH + pumpH + 0.02 * S, pumpZ],
      [L.pylonX, L.plinthH + pumpH + 0.08 * S, pumpZ],
      0.009 * S,
      matHardware,
      { embed: 0.012 * S, radialSeg: 8, parent: pylonGroup }
    );

    const hosePts = [
      [L.pylonX + rPump * 0.6, L.plinthH + 0.10 * S, pumpZ],
      [L.pylonX + 0.085 * S, L.plinthH + 0.18 * S, pumpZ + 0.02 * S],
      [L.pylonX + 0.095 * S, L.plinthH + 0.34 * S, pumpZ - 0.01 * S],
      [L.pylonX + L.pylonW * 0.45, L.plinthH + 0.42 * S, L.pylonD * 0.28]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.009 * S, lodSeg(14, 8), 8, { profile: 'round', capEnds: true });
    const hoseMesh = makeMesh('pylon_pump_hose', hoseGeo, matRubber);
    pylonGroup.add(hoseMesh);
    hoseGeo.dispose();

    addSocket('top_stack', animGroup, [L.pylonX, L.pylonH + 0.05 * S, 0], [0, 0, 0], {
      accepts: ['prop_small', 'vfx_status']
    });
  } else {
    addSocket('top_stack', animGroup, [0, L.railTopY + L.hoopH + L.rTube, 0], [0, 0, 0], {
      accepts: ['prop_small', 'vfx_status']
    });
  }
  boltGeo.dispose();

  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.05 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(rackGroup, {
    name: 'col_bike_rack_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (pylonGroup) {
    addAutoCollider(pylonGroup, {
      name: 'col_bike_rack_pylon',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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