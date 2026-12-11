// Asset: tactical_breach_charge | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tactical_breach_charge',
  name: 'Tactical Breach Charge',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'interactive_trigger', 'hinged_cover', 'customizable_colorway'],
  sceneTags: ['tactical', 'breach', 'charge', 'trigger', 'gadget', 'military', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed arming bay under the hinged cover for status VFX or key modules',
    top_stack: 'Top center of hinged protective cover for stacking small beacons or tactical props',
    slot_1: 'Side rail mount for remote telemetry or signal beacon attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_specops',
      options: ['olive_specops', 'urban_slate', 'desert_sand']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chargeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    hasDetonatorAntenna: {
      type: 'boolean',
      group: 'structure',
      default: true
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Spec-Ops Olive Charge',
      values: {
        colorway: 'olive_specops',
        accentColor: '',
        chargeWidth: 0.46,
        hasDetonatorAntenna: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Slate Satchel',
      values: {
        colorway: 'urban_slate',
        accentColor: '',
        chargeWidth: 0.36,
        hasDetonatorAntenna: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Heavy Desert Breacher',
      values: {
        colorway: 'desert_sand',
        accentColor: '',
        chargeWidth: 0.58,
        hasDetonatorAntenna: true,
        openAmount: 0.7,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Armed Night Beacon',
      values: {
        colorway: 'urban_slate',
        accentColor: '#FF3B6B',
        chargeWidth: 0.48,
        hasDetonatorAntenna: true,
        openAmount: 0.6,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Low-Profile Unit',
      values: {
        colorway: 'desert_sand',
        accentColor: '#00E5FF',
        chargeWidth: 0.52,
        hasDetonatorAntenna: false,
        openAmount: 0.3,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'remote_detonator_handset',
    'tactical_tripwire_mine',
    'reinforced_breach_door',
    'ammo_supply_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_specops', 'urban_slate', 'desert_sand'], 'olive_specops');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chargeWidth = clamp(options.chargeWidth, 0.36, 0.58, 0.46);
  const hasDetonatorAntenna = options.hasDetonatorAntenna !== undefined ? Boolean(options.hasDetonatorAntenna) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chargeWidth, hasDetonatorAntenna, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    olive_specops: { body: '#4A5743', rubber: '#2B3036', steel: '#525B66', brass: '#D4A24C', pack: '#5A4A36', led: '#FF3B6B' },
    urban_slate:   { body: '#434C59', rubber: '#262B33', steel: '#7D8896', brass: '#C99A49', pack: '#3B424D', led: '#00E5FF' },
    desert_sand:   { body: '#B59B72', rubber: '#3A3530', steel: '#565D66', brass: '#D8A648', pack: '#7A6347', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_specops;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const caseW = chargeWidth * S;
  const caseD = 0.34 * S;
  const footH = 0.024 * S;
  const baseH = 0.105 * S;
  const deckW = caseW * 0.90;
  const deckD = caseD * 0.88;
  const deckH = 0.068 * S;
  const lidW = deckW * 0.96;
  const lidD = deckD * 0.96;
  const lidH = 0.044 * S;
  const deckBaseY = footH + baseH;
  const lidHingeY = deckBaseY + deckH;
  const lidHingeZ = -lidD * 0.5;
  const rPad = 0.036 * S;
  const rLed = 0.011 * S;
  const rPin = 0.022 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, caseW, caseD, footH, baseH, deckW, deckD, deckH,
    lidW, lidD, lidH, deckBaseY, lidHingeY, lidHingeZ,
    rPad, rLed, rPin, smooth
  });

  const matBody = makeMat('mat_charge_body', 'primary_surface', {
    color: pal.body, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_charge_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_charge_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_charge_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPack = makeMat('mat_charge_pack', 'cloth_accent', {
    color: pal.pack, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_charge_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matLed = makeMat('mat_charge_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_charge_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E171D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B4C5E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#18303D';
    ctx2d.fillRect(16, 16, w - 32, 26);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('BREACH-MK4', 22, 34, w - 44);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 44px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('00:15', w * 0.5, 92, w - 36);
    ctx2d.fillStyle = '#9FE2B0';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('SYNC READY', w * 0.5, 114, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.20, metalness: 0.08,
    transparent: false,
    emissive: '#38B6FF', emissiveIntensity: nightMode ? 1.05 : 0.18,
    dayEmissive: '#38B6FF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#38B6FF', nightEmissiveIntensity: 1.05
  });

  const matHazardDecal = makeCanvasDecal('mat_charge_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5AE32';
    for (let sx = -h; sx < w + h; sx += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h);
      ctx2d.lineTo(sx + 14, h);
      ctx2d.lineTo(sx + 28, 0);
      ctx2d.lineTo(sx + 14, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181C21';
    ctx2d.fillRect(52, 10, w - 104, h - 20);
    ctx2d.strokeStyle = '#E5AE32';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(52, 10, w - 104, h - 20);
    ctx2d.fillStyle = '#F6F2E8';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BREACH UNIT', w * 0.5, 40, w - 118);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_specops;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_charge_body) matByName.mat_charge_body.color.set(p.body);
    if (matByName.mat_charge_rubber) matByName.mat_charge_rubber.color.set(p.rubber);
    if (matByName.mat_charge_steel) matByName.mat_charge_steel.color.set(p.steel);
    if (matByName.mat_charge_brass) matByName.mat_charge_brass.color.set(p.brass);
    if (matByName.mat_charge_pack) matByName.mat_charge_pack.color.set(p.pack);
    if (matByName.mat_charge_led) {
      matByName.mat_charge_led.color.set(lHex);
      setDayEmissive(matByName.mat_charge_led, lHex, 0.24);
      setNightEmissive(matByName.mat_charge_led, lHex, 1.45);
    }
    if (matByName.mat_charge_lcd) {
      setDayEmissive(matByName.mat_charge_lcd, '#38B6FF', 0.18);
      setNightEmissive(matByName.mat_charge_lcd, '#38B6FF', 1.05);
    }
  });

  // 1. Primary Lower Chassis & Suction/Magnetic Mounting Pads
  const baseGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.caseW, L.baseH, L.caseD, 0.018 * S, 2, L.smooth, 0.96)
  );
  const baseMesh = markNamedPart(makeMesh('charge_base_chassis', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rPad, 0],
    [L.rPad * 0.96, L.footH * 0.35],
    [L.rPad * 0.72, L.footH * 0.85],
    [L.rPad * 0.76, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ], 14);
  const bumperGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.056 * S, L.baseH + 0.014 * S, 0.056 * S, 0.014 * S, 2, 2.35)
  );
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pad = makeMesh(`charge_mount_pad_${tag}`, padGeo, matRubber);
      pad.position.set(sx * (L.caseW * 0.5 - 0.062 * S), 0, sz * (L.caseD * 0.5 - 0.056 * S));
      animGroup.add(pad);

      const bumper = makeMesh(`charge_corner_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(
        sx * (L.caseW * 0.5 - 0.016 * S),
        L.footH + L.baseH * 0.5,
        sz * (L.caseD * 0.5 - 0.016 * S)
      );
      animGroup.add(bumper);

      const rivet = makeMesh(`charge_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(
        sx * (L.caseW * 0.5 - 0.014 * S),
        L.footH + L.baseH + 0.007 * S,
        sz * (L.caseD * 0.5 - 0.014 * S)
      );
      animGroup.add(rivet);
    }
  }
  padGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  // Rear Structural Plate & Grip Ribs (Back-3/4 Polish)
  const rearPlateGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.caseW * 0.68, L.baseH * 0.66, 0.020 * S, 0.006 * S, 1, 2.6)
  );
  const rearPlate = markNamedPart(makeMesh('charge_rear_plate', rearPlateGeo, matSteel));
  rearPlate.position.set(0, L.footH + L.baseH * 0.50, -L.caseD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rearRibGeo = makeRoundedBox(L.caseW * 0.54, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  for (const [ri, ry] of [[-0.018 * S], [0.018 * S]].map((v, i) => [i + 1, v[0]])) {
    const rib = makeMesh(`charge_rear_rib_${ri}`, rearRibGeo, matRubber);
    rib.position.set(0, L.footH + L.baseH * 0.50 + ry, -L.caseD * 0.5 - 0.012 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  // Retention Straps on Left & Right Flanks
  const strapGeo = makeRoundedBox(0.038 * S, L.baseH * 0.90, L.caseD + 0.016 * S, 0.007 * S, 1, 2.6);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`charge_strap_${sideTag}`, strapGeo, matPack);
    strap.position.set(sx * (L.caseW * 0.30), L.footH + L.baseH * 0.50, 0);
    animGroup.add(strap);

    const buckle = makeMesh(`charge_buckle_${sideTag}`, buckleGeo, matBrass);
    buckle.position.set(sx * (L.caseW * 0.30), L.footH + L.baseH * 0.52, L.caseD * 0.5 + 0.006 * S);
    animGroup.add(buckle);
  }
  strapGeo.dispose();
  buckleGeo.dispose();

  // Front Hazard Stencil Decal on Base Chassis
  mountSurfaceDecal('charge_front_stencil', baseMesh, matHazardDecal, [L.caseW * 0.44, L.baseH * 0.44], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.006 * S,
    parent: animGroup
  });

  // 2. Stepped Upper Recessed Arming Deck (True Hollow Cavity)
  const deckGeo = makeRecessedPanel(
    L.deckW, L.deckH, L.deckD, 0.032 * S, L.deckH * 0.74, 0.010 * S, { upAxis: '+y' }
  );
  const deckMesh = markNamedPart(makeMesh('charge_arming_deck', deckGeo, matSteel));
  deckMesh.position.set(0, L.deckBaseY + L.deckH * 0.5 - 0.004 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Interior Charge Blocks, Keypad, LCD Display & Status LEDs
  const cavityFloorY = L.deckBaseY + L.deckH * 0.24;
  const blockW = (L.deckW - 0.095 * S) * 0.46;
  const blockD = (L.deckD - 0.088 * S) * 0.44;
  const blockH = 0.032 * S;
  const chargeBlockGeo = makeRoundedBox(blockW, blockH, blockD, 0.007 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const blk = makeMesh(`charge_cell_${sx > 0 ? 'l' : 'r'}`, chargeBlockGeo, matPack);
    blk.position.set(sx * (blockW * 0.56), cavityFloorY + blockH * 0.5, -blockD * 0.52);
    animGroup.add(blk);
  }
  chargeBlockGeo.dispose();

  // Brass Busbar Bridging Interior Charge Cells
  makeStrutBetween(
    'charge_busbar',
    [-blockW * 0.56, cavityFloorY + blockH * 0.72, -blockD * 0.52],
    [blockW * 0.56, cavityFloorY + blockH * 0.72, -blockD * 0.52],
    0.006 * S,
    matBrass,
    { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );

  // Interior LCD Module
  const lcdW = L.deckW * 0.44;
  const lcdD = L.deckD * 0.34;
  const lcdH = 0.026 * S;
  const lcdGeo = bakeConvexEdgeHighlight(makeRoundedBox(lcdW, lcdH, lcdD, 0.005 * S, 1, 2.6));
  const lcdMesh = markNamedPart(makeMesh('charge_lcd_module', lcdGeo, matRubber));
  lcdMesh.position.set(-L.deckW * 0.17, cavityFloorY + lcdH * 0.5, L.deckD * 0.16);
  animGroup.add(lcdMesh);
  lcdGeo.dispose();

  mountSurfaceDecal('charge_lcd_screen', lcdMesh, matLcdDecal, [lcdW * 0.86, lcdD * 0.80], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Tactile Arming Plunger & Status LEDs
  const plungerGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.026 * S, 0.012 * S],
    [0.021 * S, 0.015 * S],
    [0.020 * S, 0.030 * S],
    [0.014 * S, 0.036 * S],
    [0, 0.037 * S]
  ], 14);
  const armPlunger = markNamedPart(makeMesh('charge_arm_button', plungerGeo, matLed, false));
  armPlunger.position.set(L.deckW * 0.22, cavityFloorY, L.deckD * 0.17);
  animGroup.add(armPlunger);
  plungerGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.032 * S, 0.014 * S],
    [0.024 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 14);
  const armCollar = makeMesh('charge_arm_collar', collarGeo, matBrass);
  armCollar.position.set(L.deckW * 0.22, cavityFloorY, L.deckD * 0.17);
  animGroup.add(armCollar);
  collarGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  for (let li = 0; li < 3; li++) {
    const led = makeMesh(`charge_status_led_${li + 1}`, ledGeo, matLed, false);
    led.position.set(
      L.deckW * 0.14 + li * 0.028 * S,
      L.deckBaseY + L.deckH - 0.002 * S,
      L.deckD * 0.42
    );
    animGroup.add(led);
  }
  ledGeo.dispose();

  // Rear Hinge Knuckles Bridging Deck to Lid Pivot
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.028 * S, 0.030 * S, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`charge_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matSteel);
    kn.position.set(sx * (L.lidW * 0.30), L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  // Side Carry Handle on +X Flank
  const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.028 * S, 0.006 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    const br = makeMesh(`charge_handle_bracket_${sz > 0 ? 'f' : 'b'}`, handleBracketGeo, matSteel);
    br.position.set(L.caseW * 0.5 + 0.006 * S, L.footH + L.baseH * 0.52, sz * (L.caseD * 0.24));
    animGroup.add(br);
  }
  handleBracketGeo.dispose();

  const handlePts = [
    [L.caseW * 0.5 + 0.004 * S, L.footH + L.baseH * 0.52, -L.caseD * 0.24],
    [L.caseW * 0.5 + 0.048 * S, L.footH + L.baseH * 0.52, -L.caseD * 0.20],
    [L.caseW * 0.5 + 0.056 * S, L.footH + L.baseH * 0.52, 0],
    [L.caseW * 0.5 + 0.048 * S, L.footH + L.baseH * 0.52, L.caseD * 0.20],
    [L.caseW * 0.5 + 0.004 * S, L.footH + L.baseH * 0.52, L.caseD * 0.24]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 16, 10, { profile: 'round' });
  const handleMesh = markNamedPart(makeMesh('charge_carry_handle', handleGeo, matRubber));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // 3. Optional Structural Assembly: Asymmetric RF Detonator Pod & Whip Antenna (-X Flank)
  if (hasDetonatorAntenna) {
    const podW = 0.054 * S;
    const podH = L.baseH * 0.86;
    const podD = L.caseD * 0.44;
    const podX = -L.caseW * 0.5 - podW * 0.40;
    const podY = L.footH + L.baseH * 0.52;
    const podZ = -L.caseD * 0.14;

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podD, 0.010 * S, 2, 2.45));
    const rfPod = markNamedPart(makeMesh('charge_rf_pod', podGeo, matSteel));
    rfPod.position.set(podX, podY, podZ);
    animGroup.add(rfPod);
    podGeo.dispose();

    const antCollarGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.016 * S, 0.018 * S],
      [0.012 * S, 0.026 * S],
      [0.010 * S, 0.036 * S],
      [0, 0.036 * S]
    ], 12);
    const antCollar = makeMesh('charge_rf_collar', antCollarGeo, matBrass);
    antCollar.position.set(podX - 0.004 * S, podY + podH * 0.48, podZ - 0.018 * S);
    animGroup.add(antCollar);
    antCollarGeo.dispose();

    const antBaseY = podY + podH * 0.48 + 0.028 * S;
    const antH = 0.21 * S;
    const antPts = [
      [podX - 0.004 * S, antBaseY, podZ - 0.018 * S],
      [podX - 0.008 * S, antBaseY + antH * 0.45, podZ - 0.022 * S],
      [podX - 0.014 * S, antBaseY + antH, podZ - 0.028 * S]
    ];
    const antGeo = makeTaperedTube(antPts, [0.0075 * S, 0.0052 * S, 0.0036 * S], 12, 8);
    const antMesh = markNamedPart(makeMesh('charge_rf_antenna', antGeo, matRubber));
    animGroup.add(antMesh);
    antGeo.dispose();

    const beaconGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const beacon = markNamedPart(makeMesh('charge_rf_beacon', beaconGeo, matLed, false));
    beacon.position.set(podX - 0.014 * S, antBaseY + antH + 0.006 * S, podZ - 0.028 * S);
    animGroup.add(beacon);
    beaconGeo.dispose();
  }

  // 4. Hinged Protective Arming Cover (Zeroed Rest Pose via lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidFrameGeo = makeRecessedPanel(
    L.lidW, L.lidH, L.lidD, 0.034 * S, L.lidH * 0.56, 0.009 * S, { upAxis: '+y' }
  );
  const lidMesh = markNamedPart(makeMesh('charge_lid_frame', lidFrameGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidFrameGeo.dispose();

  // Smoked Polycarbonate Inspection Visor Seated Inside Cover Frame
  const visorGeo = makeRoundedBox(L.lidW - 0.072 * S, 0.010 * S, L.lidD - 0.072 * S, 0.004 * S, 1, 2.6);
  const visorMesh = markNamedPart(makeMesh('charge_lid_visor', visorGeo, matGlass, false));
  visorMesh.position.set(0, L.lidH * 0.72, L.lidD * 0.5);
  lidOffset.add(visorMesh);
  visorGeo.dispose();

  // Twin Reinforcement Ribs on Cover Top
  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, L.lidD * 0.86, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const lRib = makeMesh(`charge_lid_rib_${sx > 0 ? 'l' : 'r'}`, lidRibGeo, matRubber);
    lRib.position.set(sx * (L.lidW * 0.42), L.lidH + 0.003 * S, L.lidD * 0.5);
    lidOffset.add(lRib);
  }
  lidRibGeo.dispose();

  // Front Quick-Release Snap Clasp & Brass Safety Pull-Ring
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.024 * S], [0.032 * S, 0.024 * S], [0.024 * S, -0.028 * S], [-0.024 * S, -0.028 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const clasp = markNamedPart(makeMesh('charge_lid_clasp', claspGeo, matSteel));
  clasp.position.set(0, L.lidH * 0.16, L.lidD + 0.006 * S);
  lidOffset.add(clasp);
  claspGeo.dispose();

  const pullRing = makeMesh('charge_safety_ring', new THREE.TorusGeometry(L.rPin, 0.0048 * S, 8, 16), matBrass);
  pullRing.position.set(L.lidW * 0.28, L.lidH * 0.45, L.lidD + 0.014 * S);
  pullRing.rotation.x = 0.25;
  lidOffset.add(pullRing);

  // 5. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, cavityFloorY + 0.032 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.006 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.caseW * 0.5 + 0.012 * S, L.deckBaseY + L.deckH * 0.5, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_charge_body',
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