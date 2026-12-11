// Asset: heat_dial | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted rotary heat control dial with recessed 512px thermal gauge, knurled knob, and optional guard rails.
// Rig: rotary_mechanism (rotor_pivot around Z, zeroed rest pose) | Pivot: wall-back (+Z forward).

export const meta = {
  id: 'heat_dial',
  name: 'Retro Heat Control Dial',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'rotary_control', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['retro', 'dial', 'heat', 'thermostat', 'control', 'industrial', 'gauge', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Lower side conduit inlet for power or thermal sensor piping',
    port_b: 'Rear wall junction hub for concealed conduit routing',
    vfx_status: 'Indicator point on the rotary dial pointer for heat glow or spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_enamel',
      options: ['cream_enamel', 'industrial_slate', 'brass_boiler']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dialRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.18,
      min: 0.14,
      max: 0.24,
      step: 0.01
    },
    hasProtectiveGuard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    heatLevel: {
      type: 'number',
      group: 'state',
      default: 0.6,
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
      label: 'Cream Enamel Thermostat',
      values: {
        colorway: 'cream_enamel',
        accentColor: '',
        dialRadius: 0.18,
        hasProtectiveGuard: true,
        heatLevel: 0.6,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Flush Dial',
      values: {
        colorway: 'industrial_slate',
        accentColor: '',
        dialRadius: 0.14,
        hasProtectiveGuard: false,
        heatLevel: 0.2,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Heavy Boiler Regulator',
      values: {
        colorway: 'brass_boiler',
        accentColor: '',
        dialRadius: 0.24,
        hasProtectiveGuard: true,
        heatLevel: 0.9,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Overheat Night Glow',
      values: {
        colorway: 'industrial_slate',
        accentColor: '#FF4500',
        dialRadius: 0.19,
        hasProtectiveGuard: true,
        heatLevel: 1.0,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Unshielded Brass Dial',
      values: {
        colorway: 'brass_boiler',
        accentColor: '#FF9E2C',
        dialRadius: 0.21,
        hasProtectiveGuard: false,
        heatLevel: 0.5,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'analog_pressure_gauge',
    'industrial_breaker_box',
    'cast_iron_radiator_valve',
    'retro_toggle_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_enamel', 'industrial_slate', 'brass_boiler'], 'cream_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dialRadius = clamp(options.dialRadius, 0.14, 0.24, 0.18);
  const hasProtectiveGuard = options.hasProtectiveGuard !== undefined ? Boolean(options.hasProtectiveGuard) : true;
  const heatLevel = clamp(options.heatLevel, 0.0, 1.0, 0.6);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, dialRadius, hasProtectiveGuard, heatLevel, nightMode, scale: scaleVal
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
    cream_enamel: {
      housing: '#E9DFC8',
      trim: '#323740',
      metal: '#C49A4A',
      iron: '#454C56',
      glow: '#FF7A24'
    },
    industrial_slate: {
      housing: '#4F5A66',
      trim: '#262B32',
      metal: '#B5C0CC',
      iron: '#343A42',
      glow: '#FF5722'
    },
    brass_boiler: {
      housing: '#7E4532',
      trim: '#2E2520',
      metal: '#D8A648',
      iron: '#3E3733',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_enamel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rDial = dialRadius * S;
  const casingW = rDial * 2.55;
  const casingH = rDial * 2.95;
  const flangeD = 0.026 * S;
  const casingD = 0.105 * S;
  const recessD = 0.028 * S;
  const housingFrontZ = flangeD + casingD;
  const recessFloorZ = housingFrontZ - recessD;
  const dialCenterY = 0.018 * S;
  const rBezelOuter = rDial * 1.04;
  const rBezelInner = rDial * 0.88;
  const rScale = rDial * 0.87;
  const bezelThick = 0.024 * S;
  const scaleDiscThick = 0.012 * S;
  const scaleFaceZ = recessFloorZ + scaleDiscThick;
  const rKnob = rDial * 0.56;
  const knobDepth = 0.072 * S;
  const dialAngleZ = (0.5 - heatLevel) * (270 * Math.PI / 180);

  const L = strictLayout({
    S,
    rDial,
    casingW,
    casingH,
    flangeD,
    casingD,
    recessD,
    housingFrontZ,
    recessFloorZ,
    dialCenterY,
    rBezelOuter,
    rBezelInner,
    rScale,
    bezelThick,
    scaleDiscThick,
    scaleFaceZ,
    rKnob,
    knobDepth,
    dialAngleZ,
    hasProtectiveGuard
  });

  const dayGlowIntensity = 0.25 + heatLevel * 0.55;
  const nightGlowIntensity = 0.95 + heatLevel * 0.85;

  const matHousing = makeMat('mat_dial_housing', 'primary_surface', {
    color: pal.housing,
    roughness: 0.44,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_dial_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_dial_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dial_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_dial_glass', 'glass_clear', {
    color: '#DDF2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const matGlow = makeMat('mat_dial_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? nightGlowIntensity : dayGlowIntensity,
    dayEmissive: glowHex,
    dayEmissiveIntensity: dayGlowIntensity,
    nightEmissive: glowHex,
    nightEmissiveIntensity: nightGlowIntensity,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_enamel;
    const gHex = rHex(applied.accentColor, p.glow);
    const hl = clamp(applied.heatLevel, 0.0, 1.0, heatLevel);
    if (matByName.mat_dial_housing) matByName.mat_dial_housing.color.set(p.housing);
    if (matByName.mat_dial_trim) matByName.mat_dial_trim.color.set(p.trim);
    if (matByName.mat_dial_metal) matByName.mat_dial_metal.color.set(p.metal);
    if (matByName.mat_dial_iron) matByName.mat_dial_iron.color.set(p.iron);
    if (matByName.mat_dial_glow) {
      matByName.mat_dial_glow.color.set(gHex);
      setDayEmissive(matByName.mat_dial_glow, gHex, 0.25 + hl * 0.55);
      setNightEmissive(matByName.mat_dial_glow, gHex, 0.95 + hl * 0.85);
    }
  });

  // 1. Wall Mounting Flange + Rear Hardware Detail (back_34 polish)
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.casingW + 0.048 * S, L.casingH + 0.048 * S, L.flangeD, 0.018 * S, 2, 2.4
  ));
  const flangeMesh = markNamedPart(makeMesh('dial_back_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, 0, L.flangeD * 0.5);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const rearHubGeo = makeLatheProfile([
    [0, 0],
    [0.058 * S, 0],
    [0.062 * S, 0.008 * S],
    [0.046 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 16);
  const rearHub = makeMesh('rear_junction_hub', rearHubGeo, matMetal);
  rearHub.rotation.x = -Math.PI / 2;
  rearHub.position.set(0, 0.02 * S, 0.004 * S);
  animGroup.add(rearHub);
  rearHubGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, 0.008 * S, 0.003 * S, 1, 2.5));
  const rearPlate = makeMesh('rear_spec_plate', rearPlateGeo, matMetal);
  rearPlate.position.set(0, -L.casingH * 0.30, 0.002 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // 2. Main Recessed Casing
  const casingGeo = makeRecessedPanel(
    L.casingW, L.casingH, L.casingD,
    0.036 * S, L.recessD, 0.016 * S,
    { upAxis: '+z' }
  );
  const casingMesh = markNamedPart(makeMesh('dial_housing', casingGeo, matHousing));
  casingMesh.position.set(0, 0, L.flangeD + L.casingD * 0.5 - 0.006 * S);
  animGroup.add(casingMesh);
  casingGeo.dispose();

  // 4 Corner Mounting Bolts on Flange
  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`flange_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMetal);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(
        sx * (L.casingW * 0.5 + 0.008 * S),
        sy * (L.casingH * 0.5 + 0.008 * S),
        L.flangeD + 0.004 * S
      );
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 3. Circular Bezel Ring & Recessed Scale Disc + 512px Circular Thermal Gauge Decal
  const bezelGeo = makeLatheProfile([
    [L.rBezelInner, 0],
    [L.rBezelOuter, 0],
    [L.rBezelOuter, L.bezelThick * 0.65],
    [L.rBezelOuter - 0.010 * S, L.bezelThick],
    [L.rBezelInner + 0.008 * S, L.bezelThick],
    [L.rBezelInner, L.bezelThick * 0.65],
    [L.rBezelInner, 0]
  ], 28);
  const bezelMesh = markNamedPart(makeMesh('dial_bezel_ring', bezelGeo, matMetal));
  bezelMesh.rotation.x = Math.PI / 2;
  bezelMesh.position.set(0, L.dialCenterY, L.recessFloorZ - 0.004 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const scaleDiscGeo = makeLatheProfile([
    [0, 0],
    [L.rScale, 0],
    [L.rScale, L.scaleDiscThick],
    [0, L.scaleDiscThick]
  ], 28);
  const scaleDisc = markNamedPart(makeMesh('dial_scale_disc', scaleDiscGeo, matTrim));
  scaleDisc.rotation.x = Math.PI / 2;
  scaleDisc.position.set(0, L.dialCenterY, L.recessFloorZ - 0.002 * S);
  animGroup.add(scaleDisc);
  scaleDiscGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_dial_scale_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;

    ctx2d.fillStyle = '#F7F2E4';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    // Thermal gradient arc (-135 deg to +135 deg, where top is -90 deg in canvas)
    const startAng = Math.PI * 0.75;
    const sweep = Math.PI * 1.5;
    const segments = [
      { f0: 0.0, f1: 0.30, color: '#2FA4D9' },
      { f0: 0.30, f1: 0.65, color: '#F2A538' },
      { f0: 0.65, f1: 1.0, color: '#D93B3B' }
    ];
    ctx2d.lineWidth = 22;
    ctx2d.lineCap = 'butt';
    for (const seg of segments) {
      ctx2d.strokeStyle = seg.color;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.78, startAng + sweep * seg.f0, startAng + sweep * seg.f1);
      ctx2d.stroke();
    }

    // Major & minor ticks + labels
    for (let i = 0; i <= 20; i++) {
      const f = i / 20;
      const ang = startAng + sweep * f;
      const isMajor = i % 2 === 0;
      const r0 = rad * (isMajor ? 0.64 : 0.70);
      const r1 = rad * 0.88;
      ctx2d.strokeStyle = '#1E232A';
      ctx2d.lineWidth = isMajor ? 5 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }

    const labels = ['OFF', '2', '4', '6', '8', 'MAX'];
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let li = 0; li < labels.length; li++) {
      const f = li / (labels.length - 1);
      const ang = startAng + sweep * f;
      const rLbl = rad * 0.52;
      ctx2d.fillText(labels[li], cx + Math.cos(ang) * rLbl, cy + Math.sin(ang) * rLbl, 74);
    }

    ctx2d.fillStyle = '#C93B2B';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('HEAT', cx, cy + rad * 0.62, 140);
    ctx2d.fillStyle = '#4A525D';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('THERM-80', cx, cy + rad * 0.77, 150);
  }, {
    size: 512,
    clipCircle: true,
    roughness: 0.38,
    metalness: 0.05
  });

  mountSurfaceDecal('dial_scale_decal', scaleDisc, matDialDecal, [L.rScale * 1.80, L.rScale * 1.80], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Rotary Mechanism (Zeroed rotor_pivot -> rotor_level_offset)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.dialCenterY, L.scaleFaceZ], {
    role: 'dial_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] },
    defaultOpenRatio: heatLevel
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_level_offset', { rot: [0, 0, L.dialAngleZ] });

  // Knurled Knob Skirt & Drum
  const knobGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rKnob * 1.06, -0.008 * S],
    [L.rKnob * 1.06, 0.012 * S],
    [L.rKnob * 0.94, 0.018 * S],
    [L.rKnob * 0.92, L.knobDepth * 0.78],
    [L.rKnob * 0.80, L.knobDepth],
    [0, L.knobDepth]
  ], 24);
  const knobMesh = markNamedPart(makeMesh('dial_knob_drum', knobGeo, matTrim));
  knobMesh.rotation.x = Math.PI / 2;
  rotorOffset.add(knobMesh);
  knobGeo.dispose();

  // 12 Radial Knurl Ribs around Knob Drum
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.012 * S, L.knobDepth * 0.64, 0.003 * S, 1, 2.6));
  const ribCount = 12;
  for (let i = 0; i < ribCount; i++) {
    const ang = (i / ribCount) * Math.PI * 2;
    const rib = makeMesh(`knob_rib_${i}`, ribGeo, matIron);
    rib.position.set(
      Math.cos(ang) * (L.rKnob * 0.93),
      Math.sin(ang) * (L.rKnob * 0.93),
      L.knobDepth * 0.48
    );
    rib.rotation.z = ang;
    rotorOffset.add(rib);
  }
  ribGeo.dispose();

  // Sculpted Pointer Fin (points +Y at zero rest pose)
  const pointerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.024 * S, -L.rKnob * 0.88],
      [0.024 * S, -L.rKnob * 0.88],
      [0.020 * S, L.rKnob * 0.72],
      [0, L.rKnob * 1.24],
      [-0.020 * S, L.rKnob * 0.72]
    ],
    0.032 * S,
    0.006 * S,
    { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }
  ));
  const pointerMesh = markNamedPart(makeMesh('dial_pointer_fin', pointerGeo, matTrim));
  pointerMesh.position.set(0, 0, L.knobDepth - 0.004 * S);
  rotorOffset.add(pointerMesh);
  pointerGeo.dispose();

  // Emissive Heat Pointer Bar on Tip of Pointer Fin
  const pointerGlowGeo = makeRoundedBox(0.014 * S, L.rKnob * 0.44, 0.014 * S, 0.004 * S, 1, 2.4);
  const pointerGlow = markNamedPart(makeMesh('dial_pointer_glow', pointerGlowGeo, matGlow, false));
  pointerGlow.position.set(0, L.rKnob * 0.84, L.knobDepth + 0.026 * S);
  rotorOffset.add(pointerGlow);
  pointerGlowGeo.dispose();

  // Center Brushed Metal Medallion Cap
  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.34, 0],
    [L.rKnob * 0.34, 0.010 * S],
    [L.rKnob * 0.26, 0.016 * S],
    [0, 0.016 * S]
  ], 20);
  const capMesh = markNamedPart(makeMesh('dial_center_cap', capGeo, matMetal));
  capMesh.rotation.x = Math.PI / 2;
  capMesh.position.set(0, 0, L.knobDepth + 0.024 * S);
  rotorOffset.add(capMesh);
  capGeo.dispose();

  // 5. Asymmetric Upper-Left Pilot Heat Lamp (+X, +Y)
  const lampX = L.casingW * 0.31;
  const lampY = L.casingH * 0.38;
  const rLamp = 0.026 * S;
  const lampCollarGeo = makeLatheProfile([
    [0, -0.008 * S],
    [rLamp * 1.32, -0.008 * S],
    [rLamp * 1.24, 0.016 * S],
    [rLamp * 0.92, 0.022 * S],
    [0, 0.022 * S]
  ], 18);
  const lampCollar = markNamedPart(makeMesh('pilot_lamp_bezel', lampCollarGeo, matMetal));
  lampCollar.rotation.x = Math.PI / 2;
  lampCollar.position.set(lampX, lampY, L.housingFrontZ - 0.004 * S);
  animGroup.add(lampCollar);
  lampCollarGeo.dispose();

  const lampCoreGeo = new THREE.SphereGeometry(rLamp * 0.72, 14, 10);
  const lampCore = markNamedPart(makeMesh('pilot_lamp_core', lampCoreGeo, matGlow, false));
  lampCore.position.set(lampX, lampY, L.housingFrontZ + 0.014 * S);
  animGroup.add(lampCore);
  lampCoreGeo.dispose();

  const lampLensGeo = new THREE.SphereGeometry(rLamp * 0.96, 16, 12);
  const lampLens = makeMesh('pilot_lamp_lens', lampLensGeo, matGlass, false);
  lampLens.position.set(lampX, lampY, L.housingFrontZ + 0.014 * S);
  animGroup.add(lampLens);
  lampLensGeo.dispose();

  // 6. Asymmetric Upper-Right Thermal Breaker Toggle (-X, +Y)
  const breakerX = -L.casingW * 0.31;
  const breakerY = L.casingH * 0.38;
  const breakerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const breakerPlate = markNamedPart(makeMesh('breaker_housing', breakerPlateGeo, matIron));
  breakerPlate.position.set(breakerX, breakerY, L.housingFrontZ + 0.002 * S);
  animGroup.add(breakerPlate);
  breakerPlateGeo.dispose();

  const toggleGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.008 * S, 0.018 * S],
    [0.013 * S, 0.042 * S],
    [0.008 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 12);
  const toggleMesh = markNamedPart(makeMesh('breaker_toggle', toggleGeo, matMetal));
  toggleMesh.position.set(breakerX, breakerY, L.housingFrontZ + 0.006 * S);
  toggleMesh.rotation.x = Math.PI / 2 - (heatLevel > 0.05 ? 0.42 : -0.42);
  animGroup.add(toggleMesh);
  toggleGeo.dispose();

  // 7. Bottom Heat Vent Louvers
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.casingW * 0.48, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5));
  for (let vi = 0; vi < 3; vi++) {
    const louver = makeMesh(`vent_louver_${vi}`, louverGeo, matIron);
    louver.position.set(0, -L.casingH * 0.36 - vi * 0.022 * S, L.housingFrontZ + 0.002 * S);
    louver.rotation.x = 0.25;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 8. Side Conduit Elbow Pipe (Lower-Right -X)
  const rPipe = 0.020 * S;
  const conduitY = -L.casingH * 0.24;
  const conduitCollarGeo = makeLatheProfile([
    [0, 0],
    [rPipe * 1.45, 0],
    [rPipe * 1.45, 0.024 * S],
    [rPipe * 1.15, 0.032 * S],
    [0, 0.032 * S]
  ], 14);
  const conduitCollar = markNamedPart(makeMesh('side_conduit_collar', conduitCollarGeo, matMetal));
  conduitCollar.rotation.z = Math.PI / 2;
  conduitCollar.position.set(-L.casingW * 0.5 + 0.008 * S, conduitY, L.flangeD + L.casingD * 0.46);
  animGroup.add(conduitCollar);
  conduitCollarGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [-L.casingW * 0.5 + 0.010 * S, conduitY, L.flangeD + L.casingD * 0.46],
    [-L.casingW * 0.5 - 0.052 * S, conduitY, L.flangeD + L.casingD * 0.46],
    [-L.casingW * 0.5 - 0.068 * S, conduitY - 0.048 * S, L.flangeD + L.casingD * 0.42],
    [-L.casingW * 0.5 - 0.068 * S, conduitY - 0.115 * S, L.flangeD + L.casingD * 0.42]
  ], rPipe, 16, 12, { capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('side_conduit_pipe', conduitGeo, matIron));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 9. Structural Knob: Protective Guard Rails, Top Heat Hood & Caution Stencil
  if (hasProtectiveGuard) {
    const guardZ = L.housingFrontZ + L.knobDepth * 0.65;
    const guardTopY = L.dialCenterY + L.rDial * 0.72;
    const guardBotY = L.dialCenterY - L.rDial * 0.72;
    const railFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.034 * S, 0.018 * S, 0.004 * S, 1, 2.6));

    for (const sx of [-1, 1]) {
      const gx = sx * (L.casingW * 0.44);
      const railGeo = makeTaperedTube([
        [gx, guardTopY, L.housingFrontZ - 0.010 * S],
        [gx + sx * 0.016 * S, guardTopY, guardZ],
        [gx + sx * 0.016 * S, guardBotY, guardZ],
        [gx, guardBotY, L.housingFrontZ - 0.010 * S]
      ], 0.011 * S, 20, 10, { capEnds: true });
      const railMesh = markNamedPart(makeMesh(`guard_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matMetal));
      animGroup.add(railMesh);
      railGeo.dispose();

      for (const [fTag, fy] of [['top', guardTopY], ['bot', guardBotY]]) {
        const foot = makeMesh(`guard_flange_${sx > 0 ? 'l' : 'r'}_${fTag}`, railFootGeo, matIron);
        foot.position.set(gx, fy, L.housingFrontZ + 0.004 * S);
        animGroup.add(foot);
      }
    }
    railFootGeo.dispose();

    // Top Heat-Deflector Hood
    const hoodW = L.casingW * 0.92;
    const hoodD = L.casingD * 0.95;
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodW, 0.026 * S, hoodD, 0.008 * S, 2, 2.6));
    const hoodMesh = markNamedPart(makeMesh('top_deflector_hood', hoodGeo, matIron));
    hoodMesh.position.set(0, L.casingH * 0.5 + 0.006 * S, L.flangeD + L.casingD * 0.72);
    hoodMesh.rotation.x = 0.14;
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    // Caution Plate + Decal on Top Hood Front Lip
    const cautionPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.casingW * 0.52, 0.036 * S, 0.012 * S, 0.003 * S, 1, 2.5));
    const cautionPlate = markNamedPart(makeMesh('caution_plate', cautionPlateGeo, matTrim));
    cautionPlate.position.set(0, L.casingH * 0.42, L.housingFrontZ + 0.004 * S);
    animGroup.add(cautionPlate);
    cautionPlateGeo.dispose();

    const matCautionDecal = makeCanvasDecal('mat_dial_caution_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E5A922';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E2229';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      ctx2d.fillStyle = '#1E2229';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAUTION • HOT', w * 0.5, h * 0.52, w - 24);
    }, { width: 256, height: 64, roughness: 0.48, metalness: 0.05 });

    mountSurfaceDecal('caution_decal', cautionPlate, matCautionDecal, [L.casingW * 0.48, 0.030 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 10. Sockets & Colliders
  addSocket('port_a', animGroup, [-L.casingW * 0.5 - 0.068 * S, conduitY - 0.115 * S, L.flangeD + L.casingD * 0.42], [Math.PI / 2, 0, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [0, 0.02 * S, 0], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_status', rotorOffset, [0, L.rKnob * 0.92, L.knobDepth + 0.034 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([flangeMesh, casingMesh], {
    name: 'col_dial_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([knobMesh, pointerMesh], {
    name: 'col_dial_knob',
    type: 'box',
    parentNode: rotorPivot,
    layer: 'mechanism'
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