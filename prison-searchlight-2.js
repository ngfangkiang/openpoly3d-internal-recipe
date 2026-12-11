// Asset: prison_searchlight | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Articulated industrial watchtower searchlight with concrete plinth, breaker box lever, 360° yoke & Fresnel drum.
export const meta = {
  id: 'prison_searchlight',
  name: 'Prison Searchlight',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'luminaire_signage', 'rotary_turret', 'interactive_switch', 'customizable_colorway'],
  sceneTags: ['prison', 'searchlight', 'spotlight', 'lamp', 'watchtower', 'industrial', 'security', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_muzzle: 'Front optical axis of searchlight lens for volumetric light beam cones',
    top_stack: 'Upper crown of searchlight drum for auxiliary strobe or camera module',
    slot_1: 'Front step of concrete plinth for spare fuse box or warning cone'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cellblock_iron',
      options: ['cellblock_iron', 'guardtower_olive', 'lockdown_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.20,
      max: 1.95,
      step: 0.05
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPowerJunction: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cellblock Iron Searchlight',
      values: { colorway: 'cellblock_iron', accentColor: '', standHeight: 1.55, hasProtectiveCage: true, hasPowerJunction: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Uncaged Spot',
      values: { colorway: 'guardtower_olive', accentColor: '', standHeight: 1.20, hasProtectiveCage: false, hasPowerJunction: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Watchtower Beacon',
      values: { colorway: 'cellblock_iron', accentColor: '#FF9E2C', standHeight: 1.95, hasProtectiveCage: true, hasPowerJunction: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lockdown Night Sweep',
      values: { colorway: 'lockdown_crimson', accentColor: '#00E5FF', standHeight: 1.60, hasProtectiveCage: true, hasPowerJunction: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Lens Guard Tower Lamp',
      values: { colorway: 'guardtower_olive', accentColor: '#FF9E2C', standHeight: 1.45, hasProtectiveCage: false, hasPowerJunction: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'prison_watchtower_bell',
    'industrial_floodlight_pole',
    'security_wall_siren',
    'high_voltage_breaker_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cellblock_iron', 'guardtower_olive', 'lockdown_crimson'], 'cellblock_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.20, 1.95, 1.55);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const hasPowerJunction = options.hasPowerJunction !== undefined ? Boolean(options.hasPowerJunction) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasProtectiveCage, hasPowerJunction, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cellblock_iron: {
      drum: '#4C5562', iron: '#3A414A', trim: '#D4A24C', concrete: '#6C737E',
      rubber: '#262A30', beam: '#FFE6A3', beacon: '#FF3B3B', accent: '#FF9E2C'
    },
    guardtower_olive: {
      drum: '#4A5944', iron: '#323840', trim: '#B8C4D0', concrete: '#68707A',
      rubber: '#23282E', beam: '#DFF7FF', beacon: '#FF9E2C', accent: '#00E5FF'
    },
    lockdown_crimson: {
      drum: '#343A44', iron: '#454D5A', trim: '#C93B4B', concrete: '#5F6670',
      rubber: '#22252B', beam: '#FFF0C2', beacon: '#FF3B6B', accent: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cellblock_iron;
  const accentHex = resolveHex(accentColor, pal.accent);
  const beamHex = resolveHex(accentColor, pal.beam);

  const plinthH = 0.22 * S;
  const rPlinth = 0.44 * S;
  const colH = (standHeight - 0.22) * S;
  const slewY = plinthH + colH;
  const rColBot = 0.145 * S;
  const rColTop = 0.115 * S;
  const rDrum = 0.28 * S;
  const drumLen = 0.48 * S;
  const yokeHalfW = rDrum + 0.068 * S;
  const trunnionLocalY = rDrum + 0.135 * S;
  const lensFrontZ = drumLen * 0.5 + 0.028 * S;

  const L = strictLayout({
    S, plinthH, rPlinth, colH, slewY, rColBot, rColTop,
    rDrum, drumLen, yokeHalfW, trunnionLocalY, lensFrontZ,
    rLens: rDrum * 0.84,
    rCage: rDrum * 0.96,
    rBeacon: 0.042 * S,
    boxW: 0.24 * S,
    boxH: 0.34 * S,
    boxD: 0.16 * S,
    boxY: plinthH + colH * 0.52,
    boxX: -(rColBot + 0.14 * S)
  });

  const matConcrete = makeMat('mat_sl_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_sl_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.80, metalness: 0.04, microKind: 'rubber'
  });
  const matIron = makeMat('mat_sl_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
  });
  const matSlew = makeMat('mat_sl_slew', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_y'
  });
  const matDrum = makeMat('mat_sl_drum', 'primary_surface', {
    color: pal.drum, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.80, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_sl_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matReflector = makeMat('mat_sl_reflector', 'emissive_core', {
    color: beamHex, roughness: 0.14, metalness: 0.22,
    emissive: beamHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beamHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beamHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_sl_beacon', 'emissive_core', {
    color: pal.beacon, roughness: 0.12, metalness: 0.10,
    emissive: pal.beacon, emissiveIntensity: nightMode ? 1.50 : 0.24,
    dayEmissive: pal.beacon, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.beacon, nightEmissiveIntensity: 1.50
  });
  const matGlass = makeMat('mat_sl_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cellblock_iron;
    const bHex = rHex(applied.accentColor, p.beam);
    if (matByName.mat_sl_concrete) matByName.mat_sl_concrete.color.set(p.concrete);
    if (matByName.mat_sl_rubber) matByName.mat_sl_rubber.color.set(p.rubber);
    if (matByName.mat_sl_iron) matByName.mat_sl_iron.color.set(p.iron);
    if (matByName.mat_sl_slew) matByName.mat_sl_slew.color.set(p.iron);
    if (matByName.mat_sl_drum) matByName.mat_sl_drum.color.set(p.drum);
    if (matByName.mat_sl_trim) matByName.mat_sl_trim.color.set(p.trim);
    if (matByName.mat_sl_reflector) {
      matByName.mat_sl_reflector.color.set(bHex);
      setDayEmissive(matByName.mat_sl_reflector, bHex, 0.22);
      setNightEmissive(matByName.mat_sl_reflector, bHex, 1.65);
    }
    if (matByName.mat_sl_beacon) {
      matByName.mat_sl_beacon.color.set(p.beacon);
      setDayEmissive(matByName.mat_sl_beacon, p.beacon, 0.24);
      setNightEmissive(matByName.mat_sl_beacon, p.beacon, 1.50);
    }
  });

  // 1. Concrete Plinth & Pedestal Column
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.72],
    [L.rPlinth * 0.88, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('sl_concrete_plinth', plinthGeo, matConcrete));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, L.plinthH - 0.01 * S],
    [L.rPlinth * 0.68, L.plinthH - 0.01 * S],
    [L.rPlinth * 0.68, L.plinthH + 0.042 * S],
    [L.rPlinth * 0.60, L.plinthH + 0.062 * S],
    [L.rColBot, L.plinthH + 0.075 * S],
    [L.rColBot * 0.94, L.plinthH + L.colH * 0.44],
    [L.rColBot * 1.12, L.plinthH + L.colH * 0.46],
    [L.rColBot * 1.12, L.plinthH + L.colH * 0.51],
    [L.rColTop * 1.06, L.plinthH + L.colH * 0.53],
    [L.rColTop, L.slewY - 0.065 * S],
    [L.rColTop * 1.38, L.slewY - 0.045 * S],
    [L.rColTop * 1.38, L.slewY + 0.01 * S],
    [0, L.slewY + 0.01 * S]
  ], 16);
  const columnMesh = markNamedPart(makeMesh('sl_pedestal_column', flangeGeo, matIron));
  animGroup.add(columnMesh);
  flangeGeo.dispose();

  const gussetPts = [
    [0, 0], [0.15 * S, 0], [0.15 * S, 0.04 * S], [0.03 * S, 0.24 * S], [0, 0.24 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.026 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
  const anchorBoltGeo = makeRoundedBox(0.042 * S, 0.038 * S, 0.042 * S, 0.008 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const g = makeMesh(`sl_base_gusset_${i + 1}`, gussetGeo, matIron);
    g.position.set(Math.cos(ang) * (L.rColBot * 0.85), L.plinthH + 0.035 * S, Math.sin(ang) * (L.rColBot * 0.85));
    g.rotation.y = -ang;
    animGroup.add(g);

    const bolt = makeMesh(`sl_anchor_bolt_${i + 1}`, anchorBoltGeo, matTrim);
    bolt.position.set(Math.cos(ang) * (L.rPlinth * 0.60), L.plinthH + 0.052 * S, Math.sin(ang) * (L.rPlinth * 0.60));
    bolt.rotation.y = -ang;
    animGroup.add(bolt);
  }
  gussetGeo.dispose();
  anchorBoltGeo.dispose();

  // Rear maintenance step & cable hook on +X/-Z flank for back_34 richness
  const stepBracketGeo = makeRoundedBox(0.16 * S, 0.032 * S, 0.08 * S, 0.006 * S, 1, 2.5);
  for (let r = 0; r < 2; r++) {
    const rung = makeMesh(`sl_maint_step_${r + 1}`, stepBracketGeo, matTrim);
    rung.position.set(L.rColBot + 0.055 * S, L.plinthH + (0.34 + r * 0.36) * S, -0.02 * S);
    animGroup.add(rung);
  }
  stepBracketGeo.dispose();

  // 2. Side Power Junction Box + Mandatory Hinge Lever + Armored Conduit
  if (hasPowerJunction) {
    const mountStrapGeo = makeRoundedBox(0.18 * S, 0.045 * S, 0.12 * S, 0.008 * S, 1, 2.5);
    for (const sy of [-1, 1]) {
      const strap = makeMesh(`sl_jbox_strap_${sy > 0 ? 'top' : 'bot'}`, mountStrapGeo, matIron);
      strap.position.set(-(L.rColBot + 0.04 * S), L.boxY + sy * (L.boxH * 0.32), 0);
      animGroup.add(strap);
    }
    mountStrapGeo.dispose();

    const jboxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.024 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
    const jboxMesh = markNamedPart(makeMesh('sl_power_junction_box', jboxGeo, matIron));
    jboxMesh.position.set(L.boxX, L.boxY, 0);
    animGroup.add(jboxMesh);
    jboxGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_sl_hazard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E2228';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#E8B339';
      for (let x = -h; x < w + h; x += 28) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 14, 0);
        ctx2d.lineTo(x + 14 - 26, 26); ctx2d.lineTo(x - 26, 26);
        ctx2d.closePath(); ctx2d.fill();
      }
      ctx2d.strokeStyle = '#E8B339';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 32, w - 12, h - 38);
      ctx2d.fillStyle = '#F2F5F8';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SEC-04', w * 0.5, 76, w - 28);
      ctx2d.fillStyle = '#E8B339';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('HIGH VOLTAGE', w * 0.5, 108, w - 28);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15 });
    mountSurfaceDecal('sl_jbox_hazard_plate', jboxMesh, matHazardDecal, [L.boxW * 0.78, L.boxH * 0.32], {
      face: '+z', offsetUV: [0, -L.boxH * 0.24], insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const dialBezelGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.056 * S, 0.022 * S], [0.048 * S, 0.026 * S], [0, 0.026 * S]
    ], 16);
    dialBezelGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('sl_voltage_bezel', dialBezelGeo, matTrim);
    dialBezel.position.set(L.boxX, L.boxY + L.boxH * 0.20, L.boxD * 0.5 - 0.016 * S);
    animGroup.add(dialBezel);
    dialBezelGeo.dispose();

    const matDial = makeCanvasDecal('mat_sl_voltage_dial', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#151920';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#DCE4EC';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
      ctx2d.strokeStyle = accentHex;
      ctx2d.lineWidth = 12;
      ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
      ctx2d.fillStyle = '#E8B339';
      ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, {
      width: 256, height: 256, clipCircle: true,
      dayEmissive: accentHex, dayEmissiveIntensity: 0.18,
      nightEmissive: accentHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('sl_voltage_gauge', dialBezel, matDial, [0.088 * S, 0.088 * S], {
      face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const conduitGeo = makeTaperedTube([
      [L.boxX, L.boxY + L.boxH * 0.48, 0],
      [L.boxX, L.boxY + L.boxH * 0.85, -0.02 * S],
      [L.boxX * 0.52, L.slewY - 0.14 * S, -0.04 * S],
      [-L.rColTop * 0.88, L.slewY - 0.08 * S, -0.02 * S]
    ], 0.022 * S, 14, 10, { capEnds: true });
    animGroup.add(makeMesh('sl_power_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.boxX - L.boxW * 0.5, L.boxY + 0.02 * S, 0], {
      role: 'power_breaker_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
      limitsDeg: { x: [-55, 55] }, defaultOpenRatio: nightMode ? 1 : 0
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [nightMode ? -0.68 : 0.68, 0, 0] });
    const leverHub = makeMesh('sl_lever_hub', makeRoundedBox(0.036 * S, 0.062 * S, 0.062 * S, 0.008 * S, 1, 2.5), matTrim);
    leverHub.position.set(-0.012 * S, 0, 0);
    const leverArm = makeMesh('sl_lever_arm', makeRoundedBox(0.020 * S, 0.14 * S, 0.024 * S, 0.006 * S, 1, 2.5), matIron);
    leverArm.position.set(-0.032 * S, 0.07 * S, 0);
    const leverGripGeo = makeLatheProfile([[0, -0.042 * S], [0.022 * S, -0.042 * S], [0.026 * S, 0], [0.022 * S, 0.042 * S], [0, 0.042 * S]], 10);
    leverGripGeo.rotateZ(Math.PI * 0.5);
    const leverGrip = makeMesh('sl_lever_grip', leverGripGeo, matBeacon);
    leverGrip.position.set(-0.056 * S, 0.135 * S, 0);
    leverOffset.add(leverHub, leverArm, leverGrip);
    leverGripGeo.dispose();
  } else {
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.rColTop * 1.15, L.slewY - 0.14 * S, 0], {
      role: 'power_breaker_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
      limitsDeg: { x: [-55, 55] }, defaultOpenRatio: nightMode ? 1 : 0
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [nightMode ? -0.58 : 0.58, 0, 0] });
    const leverArm = makeMesh('sl_compact_switch', makeRoundedBox(0.028 * S, 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.5), matTrim);
    leverArm.position.set(-0.018 * S, 0.05 * S, 0);
    leverOffset.add(leverArm);
  }

  // 3. 360° Rotating Turret Yoke
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
    role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const slewRingGeo = makeLatheProfile([
    [0, -0.01 * S],
    [L.rColTop * 1.56, -0.01 * S],
    [L.rColTop * 1.56, 0.068 * S],
    [L.rColTop * 1.38, 0.088 * S],
    [0, 0.088 * S]
  ], 18);
  turretYawPivot.add(markNamedPart(makeMesh('sl_turret_slew_ring', slewRingGeo, matSlew)));
  slewRingGeo.dispose();

  const yokeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.06 * S, 0.078 * S, 0.15 * S, 0.016 * S, 2, 2.5));
  const yokeBase = markNamedPart(makeMesh('sl_yoke_saddle', yokeBaseGeo, matIron));
  yokeBase.position.set(0, 0.105 * S, 0);
  turretYawPivot.add(yokeBase);
  yokeBaseGeo.dispose();

  const armPts = [
    [-0.062 * S, 0], [0.062 * S, 0], [0.048 * S, L.trunnionLocalY - 0.06 * S], [-0.048 * S, L.trunnionLocalY - 0.06 * S]
  ];
  const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.048 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
  const trunnionCapGeo = makeLatheProfile([
    [0, -0.045 * S], [0.068 * S, -0.045 * S], [0.068 * S, 0.025 * S], [0.042 * S, 0.042 * S], [0, 0.042 * S]
  ], 14);
  const wheelRimGeo = new THREE.TorusGeometry(0.068 * S, 0.012 * S, 8, 16);
  const wheelSpokeGeo = makeRoundedBox(0.125 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arm = makeMesh(`sl_yoke_arm_${tag}`, yokeArmGeo, matIron);
    arm.position.set(sx * L.yokeHalfW, 0.115 * S, 0);
    turretYawPivot.add(arm);

    const cap = makeMesh(`sl_trunnion_housing_${tag}`, trunnionCapGeo, matTrim);
    cap.rotation.z = -sx * Math.PI * 0.5;
    cap.position.set(sx * (L.yokeHalfW + 0.012 * S), L.trunnionLocalY, 0);
    turretYawPivot.add(cap);

    const wheelRim = makeMesh(`sl_lock_wheel_rim_${tag}`, wheelRimGeo, matTrim);
    wheelRim.rotation.y = Math.PI * 0.5;
    wheelRim.position.set(sx * (L.yokeHalfW + 0.068 * S), L.trunnionLocalY, 0);
    turretYawPivot.add(wheelRim);

    const spoke = makeMesh(`sl_lock_wheel_spoke_${tag}`, wheelSpokeGeo, matIron);
    spoke.rotation.y = Math.PI * 0.5;
    spoke.position.set(sx * (L.yokeHalfW + 0.066 * S), L.trunnionLocalY, 0);
    turretYawPivot.add(spoke);
  }
  yokeArmGeo.dispose();
  trunnionCapGeo.dispose();
  wheelRimGeo.dispose();
  wheelSpokeGeo.dispose();

  // 4. Pitching Searchlight Drum Assembly
  const lampPitchPivot = markNamedPart(mountPivotAtLocal('lamp_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
    role: 'turret_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-40, 35] }
  }));
  const lampPitchOffset = makeOffsetGroup(lampPitchPivot, 'lamp_pitch_offset', { rot: [0.16, 0, 0] });

  const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.drumLen * 0.58],
    [L.rDrum * 0.58, -L.drumLen * 0.56],
    [L.rDrum * 0.86, -L.drumLen * 0.42],
    [L.rDrum * 0.96, -L.drumLen * 0.30],
    [L.rDrum, -L.drumLen * 0.24],
    [L.rDrum, L.drumLen * 0.38],
    [L.rDrum * 1.08, L.drumLen * 0.42],
    [L.rDrum * 1.08, L.drumLen * 0.52],
    [L.rLens, L.drumLen * 0.52],
    [L.rLens * 0.94, L.drumLen * 0.34],
    [L.rLens * 0.55, L.drumLen * 0.14],
    [0, L.drumLen * 0.08]
  ], 24));
  drumGeo.rotateX(Math.PI * 0.5);
  const drumMesh = markNamedPart(makeMesh('sl_searchlight_drum', drumGeo, matDrum));
  lampPitchOffset.add(drumMesh);
  drumGeo.dispose();

  // Trunnion axle bridge connecting drum sides into yoke bearings
  const axleGeo = makeLatheProfile([[0, -L.yokeHalfW], [0.044 * S, -L.yokeHalfW], [0.044 * S, L.yokeHalfW], [0, L.yokeHalfW]], 12);
  axleGeo.rotateZ(Math.PI * 0.5);
  lampPitchOffset.add(makeMesh('sl_trunnion_axle', axleGeo, matIron));
  axleGeo.dispose();

  // Front brushed bezel ring + 4 heavy toggle latches
  const bezelGeo = new THREE.TorusGeometry(L.rDrum * 1.01, 0.026 * S, 10, 24);
  const bezelMesh = markNamedPart(makeMesh('sl_front_bezel_ring', bezelGeo, matTrim));
  bezelMesh.position.set(0, 0, L.drumLen * 0.50);
  lampPitchOffset.add(bezelMesh);
  bezelGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.075 * S, 0.008 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const latch = makeMesh(`sl_bezel_latch_${i + 1}`, latchGeo, matTrim);
    latch.position.set(Math.cos(ang) * (L.rDrum * 1.05), Math.sin(ang) * (L.rDrum * 1.05), L.drumLen * 0.42);
    latch.rotation.z = ang;
    lampPitchOffset.add(latch);
  }
  latchGeo.dispose();

  // Parabolic reflector core, arc bulb & Fresnel convex lens glass
  const dishGeo = makeLatheProfile([
    [0, L.drumLen * 0.11],
    [L.rLens * 0.52, L.drumLen * 0.16],
    [L.rLens * 0.88, L.drumLen * 0.34],
    [L.rLens * 0.96, L.drumLen * 0.44],
    [L.rLens * 0.90, L.drumLen * 0.44],
    [L.rLens * 0.48, L.drumLen * 0.19],
    [0, L.drumLen * 0.14]
  ], 20);
  dishGeo.rotateX(Math.PI * 0.5);
  lampPitchOffset.add(markNamedPart(makeMesh('sl_parabolic_reflector', dishGeo, matReflector, false)));
  dishGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, L.drumLen * 0.14],
    [0.038 * S, L.drumLen * 0.14],
    [0.056 * S, L.drumLen * 0.24],
    [0.042 * S, L.drumLen * 0.34],
    [0, L.drumLen * 0.36]
  ], 14);
  bulbGeo.rotateX(Math.PI * 0.5);
  lampPitchOffset.add(makeMesh('sl_arc_filament_bulb', bulbGeo, matReflector, false));
  bulbGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, L.drumLen * 0.56],
    [L.rLens * 0.55, L.drumLen * 0.54],
    [L.rLens * 0.92, L.drumLen * 0.49],
    [L.rLens, L.drumLen * 0.46],
    [0, L.drumLen * 0.46]
  ], 20);
  lensGeo.rotateX(Math.PI * 0.5);
  lampPitchOffset.add(markNamedPart(makeMesh('sl_fresnel_lens_glass', lensGeo, matGlass, false)));
  lensGeo.dispose();

  // Cooling fins, top exhaust cowl, warning strobe & rear nameplate (back_34 + top_down polish)
  const finGeo = makeRoundedBox(0.024 * S, 0.058 * S, 0.15 * S, 0.005 * S, 1, 2.5);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const fin = makeMesh(`sl_cooling_fin_${i + 1}`, finGeo, matIron);
    fin.position.set(Math.cos(ang) * (L.rDrum * 0.94), Math.sin(ang) * (L.rDrum * 0.94), -L.drumLen * 0.24);
    fin.rotation.z = ang - Math.PI * 0.5;
    lampPitchOffset.add(fin);
  }
  finGeo.dispose();

  const ventCowl = markNamedPart(makeMesh('sl_top_exhaust_cowl', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.075 * S, 0.22 * S, 0.016 * S, 2, 2.5)), matIron));
  ventCowl.position.set(0, L.rDrum + 0.025 * S, -0.02 * S);
  lampPitchOffset.add(ventCowl);

  const beaconCollar = makeMesh('sl_beacon_collar', makeLatheProfile([[0, 0], [0.054 * S, 0], [0.048 * S, 0.036 * S], [0, 0.036 * S]], 12), matTrim);
  beaconCollar.position.set(0.095 * S, L.rDrum + 0.018 * S, -L.drumLen * 0.18);
  const beaconDome = makeMesh('sl_warning_strobe', new THREE.SphereGeometry(L.rBeacon, 12, 8), matBeacon, false);
  beaconDome.position.set(0.095 * S, L.rDrum + 0.068 * S, -L.drumLen * 0.18);
  lampPitchOffset.add(beaconCollar, beaconDome);

  const rearBoss = makeMesh('sl_rear_nameplate_boss', makeRoundedBox(0.20 * S, 0.11 * S, 0.038 * S, 0.008 * S, 1, 2.5), matIron);
  rearBoss.position.set(0, 0, -L.drumLen * 0.56);
  lampPitchOffset.add(rearBoss);

  const matRearPlate = makeCanvasDecal('mat_sl_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('WARDEN-X9', w * 0.5, 58, w - 32);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('4000W ARC SPOT', w * 0.5, 92, w - 32);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('sl_rear_manufacturer_plate', rearBoss, matRearPlate, [0.17 * S, 0.085 * S], {
    face: '-z', surfaceOffset: 0.004 * S, parent: lampPitchOffset
  });

  // Rear twin aiming handles
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const handlePts = [
      [sx * (L.rDrum * 0.62), 0.085 * S, -L.drumLen * 0.44],
      [sx * (L.rDrum * 0.88), 0.085 * S, -L.drumLen * 0.62],
      [sx * (L.rDrum * 0.88), -0.085 * S, -L.drumLen * 0.62],
      [sx * (L.rDrum * 0.62), -0.085 * S, -L.drumLen * 0.44]
    ];
    const hGeo = makeTaperedTube(handlePts, 0.016 * S, 12, 8, { capEnds: true });
    lampPitchOffset.add(makeMesh(`sl_aim_handle_${tag}`, hGeo, matTrim));
    hGeo.dispose();

    const gripGeo = makeLatheProfile([[0, -0.068 * S], [0.023 * S, -0.068 * S], [0.023 * S, 0.068 * S], [0, 0.068 * S]], 10);
    const grip = makeMesh(`sl_aim_grip_${tag}`, gripGeo, matRubber);
    grip.position.set(sx * (L.rDrum * 0.88), 0, -L.drumLen * 0.62);
    lampPitchOffset.add(grip);
    gripGeo.dispose();
  }

  // 5. Optional Heavy Protective Lens Cage & Upper Glare Visor
  if (hasProtectiveCage) {
    const outerCageGeo = new THREE.TorusGeometry(L.rCage, 0.013 * S, 8, 22);
    const outerCage = markNamedPart(makeMesh('sl_cage_ring_outer', outerCageGeo, matTrim));
    outerCage.position.set(0, 0, L.lensFrontZ + 0.036 * S);
    lampPitchOffset.add(outerCage);
    outerCageGeo.dispose();

    const innerCageGeo = new THREE.TorusGeometry(L.rCage * 0.52, 0.011 * S, 8, 18);
    const innerCage = makeMesh('sl_cage_ring_inner', innerCageGeo, matTrim);
    innerCage.position.set(0, 0, L.lensFrontZ + 0.052 * S);
    lampPitchOffset.add(innerCage);
    innerCageGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5;
      const cx = Math.cos(ang);
      const cy = Math.sin(ang);
      makeStrutBetween(
        `sl_cage_bar_${i + 1}`,
        [cx * L.rDrum * 0.99, cy * L.rDrum * 0.99, L.drumLen * 0.48],
        [cx * L.rCage, cy * L.rCage, L.lensFrontZ + 0.036 * S],
        0.011 * S, matIron, { embed: 0.012 * S, radialSeg: 8, parent: lampPitchOffset }
      );
      makeStrutBetween(
        `sl_cage_spoke_${i + 1}`,
        [cx * L.rCage, cy * L.rCage, L.lensFrontZ + 0.036 * S],
        [-cx * L.rCage, -cy * L.rCage, L.lensFrontZ + 0.036 * S],
        0.009 * S, matIron, { embed: 0.006 * S, radialSeg: 8, parent: lampPitchOffset }
      );
    }

    // Upper glare-shield brow hood
    const hoodPts = [];
    const hoodSegs = 12;
    const rHoodOut = L.rDrum * 1.11;
    const rHoodIn = L.rDrum * 1.03;
    for (let i = 0; i <= hoodSegs; i++) {
      const a = Math.PI * 0.14 + (i / hoodSegs) * Math.PI * 0.72;
      hoodPts.push([Math.cos(a) * rHoodOut, Math.sin(a) * rHoodOut]);
    }
    for (let i = hoodSegs; i >= 0; i--) {
      const a = Math.PI * 0.14 + (i / hoodSegs) * Math.PI * 0.72;
      hoodPts.push([Math.cos(a) * rHoodIn, Math.sin(a) * rHoodIn]);
    }
    const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, 0.16 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }));
    const visorMesh = markNamedPart(makeMesh('sl_glare_brow_visor', visorGeo, matDrum));
    visorMesh.position.set(0, 0, L.drumLen * 0.56);
    lampPitchOffset.add(visorMesh);
    visorGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('vfx_muzzle', lampPitchOffset, [0, 0, L.lensFrontZ + 0.06 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });
  addSocket('top_stack', lampPitchOffset, [0, L.rDrum + 0.065 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH, L.rPlinth * 0.64], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, columnMesh], {
    name: 'col_sl_pedestal', type: 'box', parentNode: animGroup, layer: 'prop'
  });
  addAutoCollider(turretYawPivot, {
    name: 'col_sl_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism'
  });
  addAutoCollider(lampPitchOffset, {
    name: 'col_sl_lamp_drum', type: 'box', parentNode: lampPitchOffset, layer: 'mechanism'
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