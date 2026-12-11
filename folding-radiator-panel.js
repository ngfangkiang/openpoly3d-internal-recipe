// Asset: folding_radiator_panel | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Orbital accordion-folding thermal radiator array with azimuth slew gimbal, rotary coolant impeller, and dual pipe ports.

export const meta = {
  id: 'folding_radiator_panel',
  name: 'Folding Radiator Panel',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'deployable_array', 'customizable_colorway'],
  sceneTags: ['space', 'radiator', 'thermal', 'panel', 'orbital', 'machinery', 'scifi', 'folding'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged coolant intake manifold port (-X)',
    port_b: 'Right flanged coolant return manifold port (+X)',
    vfx_vent: 'Top thermal rejection radiator tip anchor for heat shimmer or vent VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'lunar_gold', 'deep_space_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    panelWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.45,
      step: 0.10
    },
    hasTelemetryPod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    foldAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital TCS 3-Panel Array',
      values: {
        colorway: 'orbital_white',
        accentColor: '',
        panelCount: 3,
        panelWidth: 1.15,
        hasTelemetryPod: true,
        foldAmount: 0.25,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Stowed Compact 2-Panel',
      values: {
        colorway: 'deep_space_slate',
        accentColor: '',
        panelCount: 2,
        panelWidth: 0.85,
        hasTelemetryPod: false,
        foldAmount: 0.85,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Full-Deploy 4-Panel Wing',
      values: {
        colorway: 'lunar_gold',
        accentColor: '',
        panelCount: 4,
        panelWidth: 1.45,
        hasTelemetryPod: true,
        foldAmount: 0.0,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Active Thermal Rejection',
      values: {
        colorway: 'deep_space_slate',
        accentColor: '#00E5FF',
        panelCount: 3,
        panelWidth: 1.25,
        hasTelemetryPod: true,
        foldAmount: 0.35,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Accordion 4-Panel Stack',
      values: {
        colorway: 'lunar_gold',
        accentColor: '#FF9E2C',
        panelCount: 4,
        panelWidth: 1.05,
        hasTelemetryPod: false,
        foldAmount: 0.65,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'orbital_solar_wing',
    'space_coolant_manifold',
    'lunar_comms_dish',
    'eva_thermal_battery_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'lunar_gold', 'deep_space_slate'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelCount = clampInt(options.panelCount, 2, 4, 3);
  const panelWidth = clamp(options.panelWidth, 0.85, 1.45, 1.15);
  const hasTelemetryPod = options.hasTelemetryPod !== undefined ? Boolean(options.hasTelemetryPod) : true;
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, panelCount, panelWidth, hasTelemetryPod, foldAmount, nightMode
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    orbital_white: {
      panel: '#E8EEF4',
      frame: '#3B4452',
      alloy: '#B8C4D0',
      foil: '#D4A24C',
      base: '#252A33',
      glow: '#00E5FF'
    },
    lunar_gold: {
      panel: '#EDE6D8',
      frame: '#363C48',
      alloy: '#D6B05A',
      foil: '#E5A93B',
      base: '#282624',
      glow: '#FF9E2C'
    },
    deep_space_slate: {
      panel: '#7A8696',
      frame: '#2B313C',
      alloy: '#A8B6C6',
      foil: '#C8923E',
      base: '#1E222A',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const sm = roleProfile.smoothness || 2.45;
  const L = strictLayout({
    S,
    baseW: 1.24 * S,
    baseH: 0.16 * S,
    baseD: 0.84 * S,
    manifoldW: 0.92 * S,
    manifoldH: 0.44 * S,
    manifoldD: 0.56 * S,
    manifoldY: 0.16 * S + 0.22 * S,
    slewY: 0.16 * S + 0.44 * S + 0.055 * S,
    rSlew: 0.22 * S,
    yokeH: 0.14 * S,
    panelW: panelWidth * S,
    panelH: 0.56 * S,
    panelD: 0.056 * S,
    rHinge: 0.032 * S,
    rImpeller: 0.135 * S,
    rGauge: 0.095 * S,
    portY: 0.16 * S + 0.22 * S,
    portX: 0.46 * S + 0.14 * S,
    foldRad: foldAmount * 1.18
  });

  const matBase = makeMat('mat_rad_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04
  });
  const matPanel = makeMat('mat_rad_panel', 'primary_surface', {
    color: pal.panel, roughness: 0.42, metalness: 0.08,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_rad_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matAlloy = makeMat('mat_rad_alloy', 'metal_hardware', {
    color: pal.alloy, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matImpeller = makeMat('mat_rad_impeller', 'metal_hardware', {
    color: pal.alloy, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_z'
  });
  const matFoil = makeMat('mat_rad_foil', 'metal_hardware', {
    color: pal.foil, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_rad_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rad_base) matByName.mat_rad_base.color.set(p.base);
    if (matByName.mat_rad_panel) matByName.mat_rad_panel.color.set(p.panel);
    if (matByName.mat_rad_frame) matByName.mat_rad_frame.color.set(p.frame);
    if (matByName.mat_rad_alloy) matByName.mat_rad_alloy.color.set(p.alloy);
    if (matByName.mat_rad_impeller) matByName.mat_rad_impeller.color.set(p.alloy);
    if (matByName.mat_rad_foil) matByName.mat_rad_foil.color.set(p.foil);
    if (matByName.mat_rad_glow) {
      matByName.mat_rad_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rad_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_rad_glow, gHex, 1.50);
    }
  });

  // 1. Orbital Deck Plinth & Anchor Bolts
  const baseSlab = markNamedPart(makeMesh(
    'rad_deck_plinth',
    makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, sm),
    matBase
  ));
  baseSlab.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseSlab);

  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.068 * S, 0.010 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`rad_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matAlloy);
      bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.014 * S, sz * (L.baseD * 0.38));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Thermal Coolant Manifold Housing & Rear Heat-Sink Fins
  const manifold = markNamedPart(makeMesh(
    'rad_coolant_manifold',
    bakeConvexEdgeHighlight(makeRoundedBox(L.manifoldW, L.manifoldH, L.manifoldD, 0.036 * S, 2, sm)),
    matFrame
  ));
  manifold.position.set(0, L.manifoldY, 0);
  animGroup.add(manifold);

  const rearFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.manifoldW * 0.78, 0.026 * S, 0.064 * S, 0.006 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`rad_rear_sink_fin_${i + 1}`, rearFinGeo, matAlloy);
    fin.position.set(0, L.baseH + 0.085 * S + i * 0.092 * S, -L.manifoldD * 0.5 - 0.022 * S);
    animGroup.add(fin);
  }
  rearFinGeo.dispose();

  // 3. Flanged Coolant Ports (-X / +X) + Rear Bypass Conduits
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.135 * S, 0], [0.135 * S, 0.038 * S],
    [0.098 * S, 0.038 * S], [0.098 * S, 0.145 * S],
    [0.125 * S, 0.145 * S], [0.125 * S, 0.175 * S], [0, 0.175 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = markNamedPart(makeMesh(`rad_coolant_port_${sgn > 0 ? 'b' : 'a'}`, flangeGeo, matAlloy));
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.manifoldW * 0.5 - 0.02 * S), L.portY, 0);
    animGroup.add(port);

    const pipeGeo = makeTaperedTube([
      [sgn * 0.36 * S, L.baseH + 0.06 * S, -L.manifoldD * 0.5 + 0.02 * S],
      [sgn * 0.36 * S, L.baseH + 0.06 * S, -L.manifoldD * 0.5 - 0.09 * S],
      [sgn * 0.36 * S, L.baseH + 0.36 * S, -L.manifoldD * 0.5 - 0.09 * S],
      [sgn * 0.36 * S, L.baseH + 0.36 * S, -L.manifoldD * 0.5 + 0.02 * S]
    ], 0.022 * S, 12, 8);
    animGroup.add(makeMesh(`rad_bypass_pipe_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matFoil));
    pipeGeo.dispose();
  }
  flangeGeo.dispose();

  // 4. Rotary Coolant Impeller Flywheel (Concentric Z-Axis Spinner on Front of Manifold)
  const impellerHousing = makeMesh(
    'rad_impeller_shroud',
    makeLatheProfile([
      [0, 0], [L.rImpeller + 0.032 * S, 0], [L.rImpeller + 0.032 * S, 0.055 * S],
      [L.rImpeller + 0.012 * S, 0.065 * S], [0, 0.065 * S]
    ], 16),
    matFrame
  );
  impellerHousing.rotation.x = Math.PI * 0.5;
  impellerHousing.position.set(0.20 * S, L.manifoldY, L.manifoldD * 0.5 - 0.015 * S);
  animGroup.add(impellerHousing);

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0.20 * S, L.manifoldY, L.manifoldD * 0.5 + 0.062 * S], {
    role: 'coolant_impeller',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, L.rImpeller, L.rImpeller * 0.76, 0.44),
    0.044 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }
  ));
  rotorPivot.add(markNamedPart(makeMesh('rad_impeller_wheel', cogGeo, matImpeller)));
  cogGeo.dispose();

  const impHubGeo = makeLatheProfile([[0, -0.034 * S], [0.048 * S, -0.034 * S], [0.048 * S, 0.036 * S], [0, 0.036 * S]], 12);
  impHubGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(makeMesh('rad_impeller_hub', impHubGeo, matFoil));
  impHubGeo.dispose();

  // 5. Circular Thermal Pressure Gauge + Bezel (Front Left of Manifold)
  const gaugeDialGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.034 * S], [0, 0.034 * S]], 16);
  gaugeDialGeo.rotateX(Math.PI * 0.5);
  const gaugeBody = makeMesh('rad_pressure_gauge_body', gaugeDialGeo, matFrame);
  gaugeBody.position.set(-0.24 * S, L.manifoldY + 0.04 * S, L.manifoldD * 0.5 - 0.008 * S);
  animGroup.add(gaugeBody);
  gaugeDialGeo.dispose();

  const gaugeRim = makeMesh('rad_pressure_gauge_rim', new THREE.TorusGeometry(L.rGauge * 0.96, 0.012 * S, 8, 18), matAlloy);
  gaugeRim.position.set(-0.24 * S, L.manifoldY + 0.04 * S, L.manifoldD * 0.5 + 0.026 * S);
  animGroup.add(gaugeRim);

  const matGaugeDecal = makeCanvasDecal('mat_rad_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE6F0';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF5252';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.85, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('KPA', w * 0.5, h * 0.78, w * 0.55);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.30);
    ctx2d.stroke();
  }, {
    width: 256, height: 256, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
  });
  mountSurfaceDecal('rad_pressure_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 6. Optional Side Telemetry & Thermal Sensor Pod (Asymmetric Hero Detail)
  if (hasTelemetryPod) {
    const pod = markNamedPart(makeMesh(
      'rad_telemetry_pod',
      bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.32 * S, 0.34 * S, 0.024 * S, 2, sm)),
      matPanel
    ));
    pod.position.set(-L.manifoldW * 0.5 - 0.06 * S, L.baseH + 0.16 * S, 0.22 * S);
    animGroup.add(pod);

    const podScreen = makeCanvasDecal('mat_rad_telemetry_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0F1722';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 34px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('TCS-04', 24, 62, w - 48);
      ctx2d.fillStyle = '#E6F1FF';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.fillText('312 K', 24, 114, w - 48);
      ctx2d.fillStyle = '#3FB950';
      ctx2d.fillRect(24, 140, w - 72, 22);
    }, {
      width: 256, height: 192, transparent: false,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    mountSurfaceDecal('rad_telemetry_display', pod, podScreen, [0.18 * S, 0.14 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const beaconBase = makeMesh(
      'rad_beacon_collar',
      makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.026 * S], [0.032 * S, 0.038 * S], [0, 0.038 * S]], 10),
      matFrame
    );
    beaconBase.position.set(-L.manifoldW * 0.5 - 0.06 * S, L.baseH + 0.315 * S, 0.22 * S);
    const beaconDome = makeMesh('rad_status_beacon', new THREE.SphereGeometry(0.038 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-L.manifoldW * 0.5 - 0.06 * S, L.baseH + 0.365 * S, 0.22 * S);
    animGroup.add(beaconBase, beaconDome);
  }

  // 7. Azimuth Slew Gimbal Ring (`turret_yaw_pivot`, Elevated Clear Above Manifold Base)
  const slewBase = makeMesh(
    'rad_slew_ring_base',
    makeLatheProfile([
      [0, 0], [L.rSlew + 0.03 * S, 0], [L.rSlew + 0.03 * S, 0.045 * S],
      [L.rSlew, 0.065 * S], [0, 0.065 * S]
    ], 18),
    matAlloy
  );
  slewBase.position.set(0, L.baseH + L.manifoldH - 0.008 * S, 0);
  animGroup.add(slewBase);

  const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
    role: 'azimuth_gimbal',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const gimbalHub = markNamedPart(makeMesh(
    'rad_gimbal_hub',
    bakeConvexEdgeHighlight(makeRoundedBox(L.panelW * 0.52, L.yokeH, 0.22 * S, 0.022 * S, 2, sm)),
    matFrame
  ));
  gimbalHub.position.set(0, L.yokeH * 0.5, 0);
  yawPivot.add(gimbalHub);

  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.yokeH + 0.06 * S, 0.14 * S, 0.014 * S, 1, 2.6));
  const clevisSpanX = L.panelW * 0.34;
  for (const sgn of [-1, 1]) {
    const arm = makeMesh(`rad_gimbal_clevis_${sgn > 0 ? 'l' : 'r'}`, yokeArmGeo, matAlloy);
    arm.position.set(sgn * clevisSpanX, L.yokeH * 0.65, 0);
    yawPivot.add(arm);

    const foilWrap = makeMesh(
      `rad_gimbal_mli_${sgn > 0 ? 'l' : 'r'}`,
      makeRoundedBox(0.088 * S, 0.075 * S, 0.16 * S, 0.016 * S, 1, 2.5),
      matFoil
    );
    foilWrap.position.set(sgn * (L.panelW * 0.18), L.yokeH * 0.55, 0);
    yawPivot.add(foilWrap);
  }
  yokeArmGeo.dispose();

  // 8. Accordion-Folding Radiator Panel Chain (`panel_1_pivot -> ... -> panel_N_pivot`)
  const matStencilDecal = makeCanvasDecal('mat_rad_panel_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B313C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A93B';
    ctx2d.fillRect(0, 0, w, 18);
    ctx2d.fillRect(0, h - 18, w, 18);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('THERMAL RADIATOR // TCS', w * 0.5, h * 0.62, w - 32);
  }, { width: 512, height: 96, roughness: 0.45, metalness: 0.12 });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.055 * S], [L.rHinge, -0.055 * S], [L.rHinge, 0.055 * S], [0, 0.055 * S]
  ], 12);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);

  const bellowsGeo = makeRoundedBox(0.11 * S, 0.058 * S, 0.074 * S, 0.014 * S, 1, 2.5);
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.panelH - 0.03 * S, L.panelD + 0.014 * S, 0.010 * S, 1, 2.6));
  const ribGeo = makeRoundedBox(L.panelW - 0.14 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.6);
  const glowStripGeo = makeRoundedBox(L.panelW - 0.18 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.5);

  let parentHost = yawPivot;
  let attachLocalY = L.yokeH + 0.02 * S;
  let tipHost = yawPivot;

  for (let i = 0; i < panelCount; i++) {
    const idx = i + 1;
    const isEven = (i % 2) === 0;
    const foldAngle = i === 0
      ? L.foldRad * 0.5
      : (isEven ? L.foldRad : -L.foldRad);
    const limitsX = i === 0 ? [0, 68] : (isEven ? [0, 136] : [-136, 0]);

    const panelPivot = markNamedPart(mountPivotAtLocal(`panel_${idx}_pivot`, parentHost, [0, attachLocalY, 0], {
      role: 'radiator_fold_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: limitsX },
      defaultOpenRatio: 1.0 - foldAmount
    }));

    const panelOffset = makeOffsetGroup(panelPivot, `panel_${idx}_fold_offset`, { rot: [foldAngle, 0, 0] });

    // Hinge knuckles & flexible MLI coolant bellows at each fold joint
    for (const sgn of [-1, 1]) {
      const knuckle = makeMesh(`rad_p${idx}_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matAlloy);
      knuckle.position.set(sgn * clevisSpanX, 0, 0);
      panelOffset.add(knuckle);

      const bellows = makeMesh(`rad_p${idx}_bellows_${sgn > 0 ? 'l' : 'r'}`, bellowsGeo, matFoil);
      bellows.position.set(sgn * (L.panelW * 0.16), 0, 0);
      panelOffset.add(bellows);
    }

    // Main recessed radiator thermal slab (front +Z recessed heat-pipe bay)
    const slabH = L.panelH - L.rHinge * 1.15;
    const slabCenterY = L.panelH * 0.5;
    const slabGeo = makeRecessedPanel(L.panelW, slabH, L.panelD, 0.048 * S, 0.014 * S, 0.008 * S, { face: '+z' });
    const slabMesh = markNamedPart(makeMesh(`rad_panel_slab_${idx}`, slabGeo, matPanel));
    slabMesh.position.set(0, slabCenterY, 0);
    panelOffset.add(slabMesh);
    slabGeo.dispose();

    // Side titanium structural frame rails
    for (const sgn of [-1, 1]) {
      const rail = makeMesh(`rad_p${idx}_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matFrame);
      rail.position.set(sgn * (L.panelW * 0.5 - 0.012 * S), slabCenterY, 0);
      panelOffset.add(rail);
    }

    // Front horizontal micro-channel heat-pipe ribs (3 per panel)
    for (let r = 0; r < 3; r++) {
      const ribY = slabCenterY + (r - 1) * (slabH * 0.25);
      const rib = makeMesh(`rad_p${idx}_heatpipe_${r + 1}`, ribGeo, matAlloy);
      rib.position.set(0, ribY, L.panelD * 0.5 - 0.004 * S);
      panelOffset.add(rib);
    }

    // Rear structural cross-bracing struts (Back-3/4 visual richness)
    const rearBrace1 = makeStrutBetween(
      `rad_p${idx}_rear_brace_a`,
      [-L.panelW * 0.42, slabCenterY - slabH * 0.36, -L.panelD * 0.5 - 0.006 * S],
      [L.panelW * 0.42, slabCenterY + slabH * 0.36, -L.panelD * 0.5 - 0.006 * S],
      0.012 * S, matFrame, { embed: 0.012 * S, parent: panelOffset }
    );
    const rearBrace2 = makeStrutBetween(
      `rad_p${idx}_rear_brace_b`,
      [L.panelW * 0.42, slabCenterY - slabH * 0.36, -L.panelD * 0.5 - 0.006 * S],
      [-L.panelW * 0.42, slabCenterY + slabH * 0.36, -L.panelD * 0.5 - 0.006 * S],
      0.012 * S, matFrame, { embed: 0.012 * S, parent: panelOffset }
    );
    rearBrace1.castShadow = true;
    rearBrace2.castShadow = true;

    // Localized emissive thermal flux indicator strip (<= 10% accent area)
    const strip = makeMesh(`rad_p${idx}_flux_strip`, glowStripGeo, matGlow, false);
    strip.position.set(0, slabCenterY + slabH * 0.41, L.panelD * 0.5 + 0.004 * S);
    panelOffset.add(strip);

    // Mount stencil decal on Panel 1 rear face (unobstructed flat aerospace plate)
    if (i === 0) {
      mountSurfaceDecal('rad_panel_stencil_plate', slabMesh, matStencilDecal, [L.panelW * 0.52, 0.095 * S], {
        face: '-z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: panelOffset
      });
    }

    // Top radiator cap bar on final panel
    if (i === panelCount - 1) {
      const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW + 0.02 * S, 0.048 * S, L.panelD + 0.02 * S, 0.012 * S, 1, 2.6));
      const cap = markNamedPart(makeMesh('rad_array_tip_cap', capGeo, matAlloy));
      cap.position.set(0, L.panelH + 0.012 * S, 0);
      panelOffset.add(cap);
      capGeo.dispose();
    }

    parentHost = panelOffset;
    attachLocalY = L.panelH;
    tipHost = panelOffset;
  }

  hingeKnuckleGeo.dispose();
  bellowsGeo.dispose();
  railGeo.dispose();
  ribGeo.dispose();
  glowStripGeo.dispose();

  // 9. Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_vent', tipHost, [0, L.panelH + 0.042 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([baseSlab, manifold], {
    name: 'col_radiator_manifold',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(yawPivot, {
    name: 'col_radiator_array',
    type: 'box',
    parentNode: yawPivot,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}