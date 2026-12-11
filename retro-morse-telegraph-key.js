// Asset: retro_morse_telegraph_key | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism
// Style Persona: Cozy Artisan Wood & Industrial Heavy Hazard hybrid

export const meta = {
  id: 'retro_morse_telegraph_key',
  name: 'Retro Morse Telegraph Key',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'usable_device', 'customizable_colorway', 'signal_transmitter'],
  sceneTags: ['retro', 'tech', 'communication', 'steampunk', 'prop', 'signal'],
  region: [],
  cameraPreset: { fov: 32, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    wire_port_l: 'Left terminal screw socket for electrical signal wire connection',
    wire_port_r: 'Right terminal screw socket for electrical signal wire connection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_brass',
      options: ['mahogany_brass', 'industrial_iron', 'bakelite_chrome']
    },
    baseLength: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.52,
      step: 0.02
    },
    hasCabling: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggerAmount: {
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
      label: 'Victorian Mahogany & Brass',
      values: { colorway: 'mahogany_brass', baseLength: 0.42, hasCabling: true, triggerAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bakelite Sender',
      values: { colorway: 'bakelite_chrome', baseLength: 0.32, hasCabling: false, triggerAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Station Transmitter',
      values: { colorway: 'mahogany_brass', baseLength: 0.52, hasCabling: true, triggerAmount: 0.2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glow Operator Morse Station',
      values: { colorway: 'industrial_iron', baseLength: 0.44, hasCabling: true, triggerAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Barebone Telegraph Rig',
      values: { colorway: 'industrial_iron', baseLength: 0.46, hasCabling: false, triggerAmount: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'antique_vacuum_tube_radio',
    'retro_operator_headset',
    'desk_incandescent_lamp',
    'telegraph_paper_ribbon_receiver'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_brass', 'industrial_iron', 'bakelite_chrome'], 'mahogany_brass');
  const baseLength = clamp(options.baseLength, 0.32, 0.52, 0.42);
  const hasCabling = options.hasCabling !== undefined ? Boolean(options.hasCabling) : true;
  const triggerAmount = clamp(options.triggerAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, baseLength, hasCabling, triggerAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    mahogany_brass:  { wood: '#5C2D16', metal: '#D4A24C', trim: '#3E2F20', emissive: '#FF9E2C' },
    industrial_iron: { wood: '#323639', metal: '#8E99A8', trim: '#1F2326', emissive: '#00E5FF' },
    bakelite_chrome: { wood: '#1E120C', metal: '#EBF3FA', trim: '#0D0805', emissive: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
  const glowHex = pal.emissive;

  const S = scaleVal;
  const baseW = 0.22 * S;
  const baseH = 0.04 * S;
  const baseD = baseLength * S;
  const armLen = baseD * 0.76;
  const leverH = 0.026 * S;

  const L = strictLayout({ S, baseW, baseH, baseD, armLen, leverH });

  // 1. Materials
  const matWood = makeMat('mat_key_base', 'wood_natural', { color: pal.wood, roughness: 0.58, metalness: 0.04 });
  const matMetal = makeMat('mat_key_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
  const matTrim = makeMat('mat_key_trim', 'primary_surface', { color: pal.trim, roughness: 0.82, metalness: 0.02 });
  const matGlow = makeMat('mat_key_glow', 'emissive_core', {
    color: glowHex, roughness: 0.15, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
    if (matByName.mat_key_base) matByName.mat_key_base.color.set(p.wood);
    if (matByName.mat_key_metal) matByName.mat_key_metal.color.set(p.metal);
    if (matByName.mat_key_trim) matByName.mat_key_trim.color.set(p.trim);
    if (matByName.mat_key_glow) {
      matByName.mat_key_glow.color.set(p.emissive);
      setDayEmissive(matByName.mat_key_glow, p.emissive, 0.08);
      setNightEmissive(matByName.mat_key_glow, p.emissive, 1.45);
    }
  });

  // 2. Base Plinth (Chunky Beveled Wood Board)
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.008 * S, 1, 3.5));
  const baseMesh = markNamedPart(makeMesh('telegraph_base', baseGeo, matWood));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 3. Brass Sub-Frame & Hinge Posts
  const frameW = L.baseW * 0.72;
  const frameD = L.baseD * 0.38;
  const frameH = 0.012 * S;
  const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameW, frameH, frameD, 0.004 * S, 1, 3.0));
  const metalFrame = makeMesh('telegraph_metal_frame', frameGeo, matMetal);
  metalFrame.position.set(0, L.baseH + frameH * 0.5, -L.baseD * 0.12);
  animGroup.add(metalFrame);
  frameGeo.dispose();

  // Hinge side stanchions
  const postH = 0.052 * S;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, postH, 0.024 * S, 0.003 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const post = makeMesh(`stanchion_${sx > 0 ? 'l' : 'r'}`, postGeo, matMetal);
    post.position.set(sx * (frameW * 0.38), L.baseH + frameH + postH * 0.5, -L.baseD * 0.12);
    animGroup.add(post);
  }
  postGeo.dispose();

  // Hinge rod cross-bar
  const hingeRodGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, frameW * 0.88, 8);
  hingeRodGeo.rotateZ(Math.PI / 2);
  const hingeRod = makeMesh('hinge_rod', hingeRodGeo, matMetal);
  hingeRod.position.set(0, L.baseH + frameH + postH * 0.85, -L.baseD * 0.12);
  animGroup.add(hingeRod);
  hingeRodGeo.dispose();

  // 4. Contacts, Tension Springs & Screws
  const screwBaseGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.008 * S, 10);
  const screwStemGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.024 * S, 8);
  
  // Base Contact Point (Sitting under the key knob contact)
  const contactBase = makeMesh('base_contact_pad', screwBaseGeo, matMetal);
  contactBase.position.set(0, L.baseH + 0.004 * S, L.baseD * 0.22);
  animGroup.add(contactBase);

  // Terminals (Back edge screws)
  for (const sx of [-1, 1]) {
    const termBase = makeMesh(`terminal_base_${sx > 0 ? 'l' : 'r'}`, screwBaseGeo, matMetal);
    termBase.position.set(sx * (L.baseW * 0.30), L.baseH + 0.004 * S, -L.baseD * 0.42);
    animGroup.add(termBase);

    const termStem = makeMesh(`terminal_screw_${sx > 0 ? 'l' : 'r'}`, screwStemGeo, matMetal);
    termStem.position.set(sx * (L.baseW * 0.30), L.baseH + 0.018 * S, -L.baseD * 0.42);
    animGroup.add(termStem);
  }

  // Tension Coil Spring (under front end of lever)
  const springRadius = 0.015 * S;
  const springHeight = 0.038 * S;
  const springGeo = new THREE.CylinderGeometry(springRadius, springRadius, springHeight, 10, 1, false);
  const spring = makeMesh('tension_spring', springGeo, matMetal);
  spring.position.set(0, L.baseH + springHeight * 0.5, L.baseD * 0.06);
  animGroup.add(spring);
  springGeo.dispose();

  // 5. Kinetic Hinge Lever Assembly
  // Key pivot centers around the cross-bar position
  const hingePivotY = L.baseH + frameH + postH * 0.85;
  const hingePivotZ = -L.baseD * 0.12;

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, hingePivotY, hingePivotZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 8] },
    defaultOpenRatio: triggerAmount
  }));

  // Map state triggerAmount to slight downward tilt (around +X pitch axis)
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [triggerAmount * 0.06, 0, 0] });

  // Main Lever Arm (Tapered rectangular brass bar)
  const armW = 0.018 * S;
  const armH = L.leverH;
  const armD = L.armLen;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(armW, armH, armD, 0.002 * S, 1, 2.0));
  const keyLeverArm = markNamedPart(makeMesh('lever_arm', armGeo, matMetal));
  keyLeverArm.position.set(0, 0, L.armLen * 0.15); // Offset forward from pivot joint
  leverOffset.add(keyLeverArm);
  armGeo.dispose();

  // Counterweight adjusting bolt at rear of lever
  const rearBolt = makeMesh('rear_adjust_screw', screwStemGeo, matMetal);
  rearBolt.position.set(0, armH * 0.5 + 0.012 * S, -L.armLen * 0.32);
  leverOffset.add(rearBolt);

  // Knob Mount Base & Spindle (Front end of lever)
  const spindleGeo = new THREE.CylinderGeometry(0.008 * S, 0.010 * S, 0.026 * S, 8);
  const spindle = makeMesh('knob_spindle', spindleGeo, matMetal);
  spindle.position.set(0, armH * 0.5 + 0.013 * S, L.baseD * 0.34);
  leverOffset.add(spindle);
  spindleGeo.dispose();

  // Contact screw under the knob
  const keyContactScrew = makeMesh('key_contact_screw', screwStemGeo, matMetal);
  keyContactScrew.position.set(0, -armH * 0.5 - 0.012 * S, L.baseD * 0.34);
  leverOffset.add(keyContactScrew);

  // Rounded Bakelite Knob Cap
  const knobRad = 0.028 * S;
  const knobH = 0.018 * S;
  const knobCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(knobRad * 2, knobH, knobRad * 2, 0.006 * S, 1, 3.0));
  const knobCap = makeMesh('knob_bakelite_cap', knobCapGeo, matTrim);
  knobCap.position.set(0, armH * 0.5 + 0.026 * S + knobH * 0.5, L.baseD * 0.34);
  leverOffset.add(knobCap);
  knobCapGeo.dispose();

  // Accent glowing crystal/emitter node on top of knob cap
  const glowNodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const statusGlow = makeMesh('signal_glow_status', glowNodeGeo, matGlow, false);
  statusGlow.position.set(0, armH * 0.5 + 0.026 * S + knobH + 0.006 * S, L.baseD * 0.34);
  leverOffset.add(statusGlow);
  glowNodeGeo.dispose();

  // 6. Structure Decal (Patent & Calibration plate)
  const matPlateDecal = makeCanvasDecal('mat_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D1C1B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('MORSE PAT. 1844', 16, 28, w - 32);
    ctx2d.font = '12px monospace';
    ctx2d.fillText('No. 110-2026', 16, 48, w - 32);
  }, { width: 180, height: 64, roughness: 0.35, metalness: 0.50 });

  mountSurfaceDecal('patent_brass_plate', baseMesh, matPlateDecal, [0.12 * S, 0.045 * S], {
    face: '+y',
    offsetUV: [0, L.baseD * 0.34],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Structural copper wiring loops (if enabled)
  if (hasCabling) {
    const wireGeo = new THREE.CylinderGeometry(0.003 * S, 0.003 * S, L.baseD * 0.36, 6);
    wireGeo.rotateX(Math.PI / 2);
    const wireL = makeMesh('wire_harness_l', wireGeo, matTrim);
    wireL.position.set(-L.baseW * 0.16, L.baseH + 0.003 * S, -L.baseD * 0.28);
    animGroup.add(wireL);

    const wireR = makeMesh('wire_harness_r', wireGeo, matTrim);
    wireR.position.set(L.baseW * 0.16, L.baseH + 0.003 * S, -L.baseD * 0.28);
    animGroup.add(wireR);
    wireGeo.dispose();
  }

  screwBaseGeo.dispose();
  screwStemGeo.dispose();

  // Sockets & Interfaces
  addSocket('wire_port_l', animGroup, [-L.baseW * 0.30, L.baseH + 0.018 * S, -L.baseD * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('wire_port_r', animGroup, [L.baseW * 0.30, L.baseH + 0.018 * S, -L.baseD * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_telegraph_base',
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