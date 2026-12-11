// Asset: cord_cover | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Hinged Floor Cord Cover — 3-Channel Heavy-Duty Cable Protector Ramp with Flip-Top Lid
export const meta = {
  id: 'cord_cover',
  name: 'Hinged Floor Cord Cover',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_lid', 'cable_management', 'customizable_colorway'],
  sceneTags: ['office', 'cable', 'cord', 'cover', 'protector', 'ramp', 'tech', 'hardware'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center cable channel trough for routing cords or inline adapters',
    top_stack: 'Top center of hinged lid for placing small floor markers or light props',
    slot_1: 'Left interlocking dog-bone connector for daisy-chaining adjacent cord covers',
    slot_2: 'Right interlocking socket port for daisy-chaining adjacent cord covers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'studio_charcoal', 'arctic_office']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lengthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.75,
      max: 1.35,
      step: 0.10
    },
    hasRoutedCables: {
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
      step: 0.2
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
      min: 0.85,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Yellow Ramp',
      values: { colorway: 'hazard_yellow', accentColor: '', lengthSpan: 1.05, hasRoutedCables: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Raceway',
      values: { colorway: 'arctic_office', accentColor: '', lengthSpan: 0.75, hasRoutedCables: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Long Studio Run Open',
      values: { colorway: 'studio_charcoal', accentColor: '', lengthSpan: 1.35, hasRoutedCables: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Stage Guide',
      values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', lengthSpan: 1.15, hasRoutedCables: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Arctic Channel',
      values: { colorway: 'arctic_office', accentColor: '#FF9E2C', lengthSpan: 1.25, hasRoutedCables: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'surge_protector_strip',
    'under_desk_cable_tray',
    'modular_power_brick',
    'desk_grommet_hub'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'studio_charcoal', 'arctic_office'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lengthSpan = clamp(options.lengthSpan, 0.75, 1.35, 1.05);
  const hasRoutedCables = options.hasRoutedCables !== undefined ? Boolean(options.hasRoutedCables) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, lengthSpan, hasRoutedCables, openAmount, nightMode, scale: S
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
    hazard_yellow:   { rubber: '#2C3038', lid: '#F0B429', metal: '#B8C4D0', cableA: '#C93B4B', cableB: '#2F6FD6', cableC: '#3B8C5A', led: '#FF9E2C' },
    studio_charcoal: { rubber: '#252930', lid: '#4B5360', metal: '#C6D0DC', cableA: '#E07A2F', cableB: '#2F6FD6', cableC: '#7D899A', led: '#00E5FF' },
    arctic_office:   { rubber: '#687280', lid: '#E4EAF0', metal: '#9AA6B5', cableA: '#2F6FD6', cableB: '#3B8C5A', cableC: '#444C58', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const ledHex = resolveHex(accentColor, pal.led);

  const coverLen = lengthSpan * S;
  const coverD = 0.36 * S;
  const troughD = 0.165 * S;
  const baseH = 0.064 * S;
  const lidH = 0.018 * S;
  const lidHingeY = baseH;
  const lidHingeZ = -troughD * 0.5;
  const rampRunZ = (coverD - troughD) * 0.5;
  const rampSlopeAng = Math.atan2(baseH - 0.012 * S, rampRunZ);
  const L = strictLayout({
    S, coverLen, coverD, troughD, baseH, lidH, lidHingeY, lidHingeZ,
    rampRunZ, rampSlopeAng, hasRoutedCables
  });

  const matRubber = makeMat('mat_cord_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matLid = makeMat('mat_cord_lid', 'secondary_trim', {
    color: pal.lid,
    roughness: 0.44,
    metalness: 0.05,
    microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_cord_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCableA = makeMat('mat_cord_cable_a', 'cloth_accent', { color: pal.cableA, roughness: 0.52, metalness: 0.04 });
  const matCableB = makeMat('mat_cord_cable_b', 'cloth_accent', { color: pal.cableB, roughness: 0.50, metalness: 0.04 });
  const matCableC = makeMat('mat_cord_cable_c', 'cloth_accent', { color: pal.cableC, roughness: 0.54, metalness: 0.04 });
  const matLed = makeMat('mat_cord_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cord_rubber) matByName.mat_cord_rubber.color.set(p.rubber);
    if (matByName.mat_cord_lid) matByName.mat_cord_lid.color.set(p.lid);
    if (matByName.mat_cord_metal) matByName.mat_cord_metal.color.set(p.metal);
    if (matByName.mat_cord_cable_a) matByName.mat_cord_cable_a.color.set(p.cableA);
    if (matByName.mat_cord_cable_b) matByName.mat_cord_cable_b.color.set(p.cableB);
    if (matByName.mat_cord_cable_c) matByName.mat_cord_cable_c.color.set(p.cableC);
    if (matByName.mat_cord_led) {
      matByName.mat_cord_led.color.set(gHex);
      setDayEmissive(matByName.mat_cord_led, gHex, 0.18);
      setNightEmissive(matByName.mat_cord_led, gHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.coverLen, L.baseH, L.troughD, 0.018 * S, L.baseH * 0.72, 0.006 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('cord_cover_base', baseGeo, matRubber));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const uInner = L.troughD * 0.5 - 0.010 * S;
  const uOuter = L.coverD * 0.5;
  const vTop = L.baseH - 0.006 * S;
  const vLip = 0.011 * S;

  const frontRampGeo = makeBeveledExtrude(
    [[uInner, 0], [uOuter, 0], [uOuter, vLip], [uInner + 0.014 * S, vTop], [uInner, vTop]],
    L.coverLen - 0.010 * S, 0.005 * S,
    { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }
  );
  const frontRamp = markNamedPart(makeMesh('cord_ramp_front', frontRampGeo, matRubber));
  animGroup.add(frontRamp);
  frontRampGeo.dispose();

  const rearRampGeo = makeBeveledExtrude(
    [[-uOuter, 0], [-uInner, 0], [-uInner, vTop], [-uInner - 0.014 * S, vTop], [-uOuter, vLip]],
    L.coverLen - 0.010 * S, 0.005 * S,
    { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }
  );
  const rearRamp = markNamedPart(makeMesh('cord_ramp_rear', rearRampGeo, matRubber));
  animGroup.add(rearRamp);
  rearRampGeo.dispose();

  const ribGeo = makeRoundedBox(0.14 * S, 0.009 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  const ribCount = 4;
  for (let i = 0; i < ribCount; i++) {
    const rx = ((i + 0.5) / ribCount - 0.5) * (L.coverLen - 0.14 * S);
    for (const sz of [-1, 1]) {
      const zMid = sz * (L.troughD * 0.5 + L.rampRunZ * 0.50);
      const yMid = vLip + (vTop - vLip) * 0.50;
      const rib = makeMesh(`ramp_tread_${sz > 0 ? 'f' : 'b'}_${i + 1}`, ribGeo, matRubber);
      rib.position.set(rx, yMid, zMid);
      rib.rotation.x = sz * L.rampSlopeAng;
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  const ledGeo = makeRoundedBox(L.coverLen - 0.16 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  for (const sz of [-1, 1]) {
    const led = markNamedPart(makeMesh(`cord_led_strip_${sz > 0 ? 'f' : 'b'}`, ledGeo, matLed, false));
    led.position.set(0, vTop - 0.004 * S, sz * (L.troughD * 0.5 + 0.014 * S));
    led.rotation.x = sz * L.rampSlopeAng * 0.5;
    animGroup.add(led);
  }
  ledGeo.dispose();

  const dividerGeo = makeRoundedBox(L.coverLen - 0.036 * S, L.baseH * 0.62, 0.011 * S, 0.003 * S, 1, 2.6);
  for (const [dIdx, dz] of [[1, -0.024 * S], [2, 0.024 * S]]) {
    const div = makeMesh(`channel_divider_${dIdx}`, dividerGeo, matRubber);
    div.position.set(0, L.baseH * 0.22 + L.baseH * 0.31, dz);
    animGroup.add(div);
  }
  dividerGeo.dispose();

  const connStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.022 * S, 0.004 * S, 1, 2.8));
  const connHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.048 * S, 0.005 * S, 1, 2.8));
  const connBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, 0.056 * S, 0.005 * S, 1, 2.8));
  for (const [cIdx, cz] of [[1, -0.105 * S], [2, 0.105 * S]]) {
    const stem = makeMesh(`connector_male_stem_${cIdx}`, connStemGeo, matRubber);
    stem.position.set(L.coverLen * 0.5 + 0.010 * S, 0.014 * S, cz);
    const head = markNamedPart(makeMesh(`connector_male_head_${cIdx}`, connHeadGeo, matRubber));
    head.position.set(L.coverLen * 0.5 + 0.032 * S, 0.015 * S, cz);
    const socketBlock = markNamedPart(makeMesh(`connector_female_port_${cIdx}`, connBlockGeo, matRubber));
    socketBlock.position.set(-L.coverLen * 0.5 - 0.006 * S, 0.015 * S, cz);
    animGroup.add(stem, head, socketBlock);
  }
  connStemGeo.dispose(); connHeadGeo.dispose(); connBlockGeo.dispose();

  if (L.hasRoutedCables) {
    const halfX = L.coverLen * 0.5;
    const cableFloorY = 0.013 * S;
    const cableInY = L.baseH * 0.52;
    const cableSpecs = [
      { id: 'power', z: -0.044 * S, r: 0.0095 * S, mat: matCableA, zOutL: -0.068 * S, zOutR: -0.054 * S },
      { id: 'data',  z:  0.000 * S, r: 0.0075 * S, mat: matCableB, zOutL:  0.014 * S, zOutR: -0.012 * S },
      { id: 'aux',   z:  0.044 * S, r: 0.0085 * S, mat: matCableC, zOutL:  0.064 * S, zOutR:  0.056 * S }
    ];
    const rGrommet = 0.014 * S;
    const gromGeo = new THREE.CylinderGeometry(rGrommet, rGrommet, 0.022 * S, 10);
    gromGeo.rotateZ(Math.PI * 0.5);

    for (const c of cableSpecs) {
      const pts = [
        [-halfX - 0.16 * S, cableFloorY, c.zOutR],
        [-halfX - 0.05 * S, cableInY * 0.72, c.z],
        [-halfX + 0.06 * S, cableInY, c.z],
        [0, cableInY, c.z],
        [halfX - 0.06 * S, cableInY, c.z],
        [halfX + 0.05 * S, cableInY * 0.72, c.z],
        [halfX + 0.16 * S, cableFloorY, c.zOutL]
      ];
      const tubeGeo = makeTaperedTube(pts, c.r, 22, 8, { capEnds: true });
      const cableMesh = markNamedPart(makeMesh(`routed_cable_${c.id}`, tubeGeo, c.mat));
      animGroup.add(cableMesh);
      tubeGeo.dispose();

      for (const sx of [-1, 1]) {
        const grom = makeMesh(`cable_grommet_${c.id}_${sx > 0 ? 'l' : 'r'}`, gromGeo, matMetal);
        grom.position.set(sx * (halfX - 0.004 * S), cableInY, c.z);
        animGroup.add(grom);
      }
    }
    gromGeo.dispose();
  }

  const strikerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const striker = makeMesh(`latch_striker_${sx > 0 ? 'l' : 'r'}`, strikerGeo, matMetal);
    striker.position.set(sx * (L.coverLen * 0.32), L.baseH - 0.010 * S, L.troughD * 0.5 + 0.004 * S);
    animGroup.add(striker);
  }
  strikerGeo.dispose();

  const rPin = 0.006 * S;
  const pinGeo = new THREE.CylinderGeometry(rPin, rPin, L.coverLen - 0.06 * S, 8);
  pinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = markNamedPart(makeMesh('cord_hinge_pin', pinGeo, matMetal));
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.056 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (let k = 0; k < 4; k++) {
    const kx = ((k + 0.5) / 4 - 0.5) * (L.coverLen - 0.16 * S);
    const kn = makeMesh(`hinge_knuckle_${k + 1}`, knuckleGeo, k % 2 === 0 ? matRubber : matMetal);
    kn.position.set(kx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coverLen - 0.016 * S, L.lidH, L.troughD + 0.010 * S, 0.007 * S, 2, 2.5));
  const lidMesh = markNamedPart(makeMesh('cord_cover_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, L.troughD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidTreadGeo = makeRoundedBox(0.072 * S, 0.005 * S, L.troughD * 0.72, 0.002 * S, 1, 2.6);
  for (const [tIdx, tx] of [[1, -L.coverLen * 0.36], [2, -L.coverLen * 0.24], [3, L.coverLen * 0.24], [4, L.coverLen * 0.36]]) {
    const tread = makeMesh(`lid_tread_${tIdx}`, lidTreadGeo, matLid);
    tread.position.set(tx, L.lidH + 0.0015 * S, L.troughD * 0.5);
    lidOffset.add(tread);
  }
  lidTreadGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const latch = markNamedPart(makeMesh(`lid_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matMetal));
    latch.position.set(sx * (L.coverLen * 0.32), L.lidH * 0.32, L.troughD + 0.008 * S);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_cord_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F0B429';
    for (let x = -h; x < w + h; x += 40) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 20, 0);
      ctx2d.lineTo(x - 10, 26);
      ctx2d.lineTo(x - 30, 26);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 26);
      ctx2d.lineTo(x + 20, h - 26);
      ctx2d.lineTo(x - 10, h);
      ctx2d.lineTo(x - 30, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#F0B429';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(12, 34, w - 24, h - 68);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION · CABLE RAMP', w * 0.5, h * 0.5, w - 52);
  }, { width: 512, height: 192, roughness: 0.38, metalness: 0.08 });

  mountSurfaceDecal('cord_cover_top_decal', lidMesh, matTopDecal, [0.34 * S, 0.115 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.baseH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.troughD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.coverLen * 0.5 + 0.036 * S, L.baseH * 0.5, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('slot_2', animGroup, [-L.coverLen * 0.5 - 0.020 * S, L.baseH * 0.5, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_cord_cover_main',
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