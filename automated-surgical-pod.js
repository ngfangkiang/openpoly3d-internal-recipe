// Asset: automated_surgical_pod | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'automated_surgical_pod',
  name: 'Automated Surgical Pod',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['medical_station', 'openable_canopy', 'sliding_bed', 'robotic_surgery', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'surgical_pod', 'scifi', 'biotech', 'bed'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center surface of the sliding patient bed mattress for medical props or status VFX',
    seat_point: 'Patient reclined anchor on the automated surgical bed',
    interior_socket: 'Chamber interior space above the patient torso for healing beams or holo-VFX',
    top_stack: 'Crown of the hinged transparent canopy for small status beacons or overlays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'trauma_crimson', 'cyber_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podLength: {
      type: 'number',
      group: 'proportion',
      default: 2.25,
      min: 2.00,
      max: 2.55,
      step: 0.05
    },
    hasSurgicalArms: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Med-Pod',
      values: { colorway: 'clinical_white', accentColor: '', podLength: 2.25, hasSurgicalArms: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Recovery Pod',
      values: { colorway: 'clinical_white', accentColor: '', podLength: 2.00, hasSurgicalArms: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Trauma ICU Bay (Open)',
      values: { colorway: 'trauma_crimson', accentColor: '', podLength: 2.55, hasSurgicalArms: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Bio-Scan Active',
      values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', podLength: 2.30, hasSurgicalArms: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Stasis Chamber',
      values: { colorway: 'trauma_crimson', accentColor: '#FF9E2C', podLength: 2.40, hasSurgicalArms: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'medical_vitals_cart',
    'sterile_instrument_cabinet',
    'clinic_exam_chair',
    'bio_cryo_storage_locker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'trauma_crimson', 'cyber_cobalt'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podLength = clamp(options.podLength, 2.00, 2.55, 2.25);
  const hasSurgicalArms = options.hasSurgicalArms !== undefined ? Boolean(options.hasSurgicalArms) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, podLength, hasSurgicalArms, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    clinical_white: { shell: '#EBF1F6', trim: '#3B4654', metal: '#B8C6D4', cushion: '#3A7CA5', glass: '#9CE2F8', glow: '#00E5FF', stripe: '#22B8CF' },
    trauma_crimson: { shell: '#E4E7EC', trim: '#2E343E', metal: '#A8B4C0', cushion: '#8C3540', glass: '#A8D8EA', glow: '#FF5252', stripe: '#C93B4B' },
    cyber_cobalt:   { shell: '#364152', trim: '#1F2530', metal: '#9EB0C4', cushion: '#2B5B84', glass: '#7CE0F8', glow: '#00E5FF', stripe: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const podW = podLength * S;
  const podD = 1.04 * S;
  const footH = 0.045 * S;
  const plinthH = 0.14 * S;
  const pedH = 0.28 * S;
  const tubH = 0.34 * S;
  const tubY = footH + plinthH + pedH + tubH * 0.5;
  const deckY = footH + plinthH + pedH + tubH;
  const bedY = deckY - 0.075 * S;
  const mattressH = 0.085 * S;
  const lidW = podW * 0.84;
  const lidD = podD * 0.90;
  const lidH = 0.14 * S;
  const lidArchH = 0.38 * S;
  const lidHingeY = deckY;
  const lidHingeZ = -lidD * 0.5;
  const trayStroke = 0.26 * S;
  const towerX = podW * 0.5 + 0.16 * S;
  const towerBaseY = footH + plinthH + pedH * 0.65;
  const rFoot = 0.055 * S;
  const rCanister = 0.052 * S;
  const rPiston = 0.015 * S;

  const L = strictLayout({
    S, podW, podD, footH, plinthH, pedH, tubH, tubY, deckY, bedY, mattressH,
    lidW, lidD, lidH, lidArchH, lidHingeY, lidHingeZ, trayStroke,
    towerX, towerBaseY, rFoot, rCanister, rPiston, hasSurgicalArms
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matShell = makeMat('mat_pod_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.38, metalness: 0.06, clearcoat: 0.22, clearcoatRoughness: 0.32, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.16, microKind: 'rubber'
  });
  const matStripe = makeMat('mat_pod_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.42, metalness: 0.10
  });
  const matMetal = makeMat('mat_pod_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matCushion = makeMat('mat_pod_cushion', 'cloth_accent', {
    color: pal.cushion, roughness: 0.82, metalness: 0.02, microKind: 'leather'
  });
  const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matVitalsScreen = makeCanvasDecal('mat_pod_vitals_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#091522';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#14334C';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 12); ctx2d.lineTo(gx, h - 12); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 42) {
      ctx2d.beginPath(); ctx2d.moveTo(12, gy); ctx2d.lineTo(w - 12, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('SURGICAL POD-04  ONLINE', 26, 44, w - 52);
    ctx2d.strokeStyle = '#38F29A';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(26, 132);
    ctx2d.lineTo(100, 132); ctx2d.lineTo(122, 108); ctx2d.lineTo(142, 162);
    ctx2d.lineTo(166, 74); ctx2d.lineTo(190, 152); ctx2d.lineTo(212, 132);
    ctx2d.lineTo(310, 132); ctx2d.lineTo(334, 84); ctx2d.lineTo(356, 148);
    ctx2d.lineTo(382, 132); ctx2d.lineTo(w - 28, 132);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EBF5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('HR 72 BPM   SpO2 99%', 26, 212, w - 52);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('BP 118/76   TEMP 36.7C', 26, 240, w - 52);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.05, transparent: false,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.45,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.45,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
  });

  const matFrontBadge = makeCanvasDecal('mat_pod_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2733';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C6D4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF5252';
    ctx2d.fillRect(32, 26, 18, 56);
    ctx2d.fillRect(13, 45, 56, 18);
    ctx2d.fillStyle = '#EBF1F6';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('MED-SYS', 86, 54, w - 102);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('AUTO-SURG IV', 86, 84, w - 102);
  }, { width: 256, height: 112, roughness: 0.30, metalness: 0.15 });

  const matGaugeDial = makeCanvasDecal('mat_pod_pressure_dial', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#151E28';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#B8C6D4';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.72, Math.PI * 0.8, Math.PI * 1.9); ctx2d.stroke();
    ctx2d.strokeStyle = '#FF5252';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.52, cy - r * 0.32); ctx2d.stroke();
    ctx2d.fillStyle = '#EBF1F6';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 8, 0, Math.PI * 2); ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.18, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pod_shell) matByName.mat_pod_shell.color.set(p.shell);
    if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
    if (matByName.mat_pod_stripe) matByName.mat_pod_stripe.color.set(p.stripe);
    if (matByName.mat_pod_metal) matByName.mat_pod_metal.color.set(p.metal);
    if (matByName.mat_pod_cushion) matByName.mat_pod_cushion.color.set(p.cushion);
    if (matByName.mat_pod_glass) matByName.mat_pod_glass.color.set(p.glass);
    if (matByName.mat_pod_glow) {
      matByName.mat_pod_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pod_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_pod_glow, gHex, 1.45);
    }
    if (matByName.mat_pod_vitals_screen) {
      setDayEmissive(matByName.mat_pod_vitals_screen, gHex, 0.45);
      setNightEmissive(matByName.mat_pod_vitals_screen, gHex, 1.15);
    }
  });

  // 1. Floor Stabilizer Feet & Chamfered Base Plinth
  const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH * 0.65], [L.rFoot * 0.72, L.footH], [0, L.footH]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`pod_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      f.position.set(sx * (L.podW * 0.40), 0, sz * (L.podD * 0.38));
      animGroup.add(f);
    }
  }
  footGeo.dispose();

  const plinthMesh = markNamedPart(makeMesh('pod_base_plinth', makeRoundedBox(L.podW * 0.94, L.plinthH, L.podD * 0.92, 0.026 * S, 2, smoothVal, 0.94), matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const pedMesh = markNamedPart(makeMesh('pod_pedestal', makeRoundedBox(L.podW * 0.80, L.pedH + 0.02 * S, L.podD * 0.76, 0.024 * S, 2, smoothVal, 1.04), matShell));
  pedMesh.position.set(0, L.footH + L.plinthH + L.pedH * 0.5, 0);
  animGroup.add(pedMesh);

  // Front Control Console Bay (+Z) & Rear Service Manifold (-Z)
  const frontBay = markNamedPart(makeMesh('pod_front_control_bay', makeRecessedPanel(L.podW * 0.34, L.pedH * 0.74, 0.06 * S, 0.024 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' }), matTrim));
  frontBay.position.set(0, L.footH + L.plinthH + L.pedH * 0.52, L.podD * 0.38 + 0.014 * S);
  animGroup.add(frontBay);

  const ledStripFront = makeMesh('pod_front_status_led', makeRoundedBox(L.podW * 0.24, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.4), matGlow, false);
  ledStripFront.position.set(0, L.footH + L.plinthH + L.pedH * 0.72, L.podD * 0.38 + 0.036 * S);
  animGroup.add(ledStripFront);

  mountSurfaceDecal('pod_front_badge_decal', pedMesh, matFrontBadge, [0.34 * S, 0.14 * S], {
    face: '+z', offsetUV: [-L.podW * 0.26, 0], surfaceOffset: 0.005 * S, parent: animGroup
  });

  const rearBay = markNamedPart(makeMesh('pod_rear_service_bay', makeRecessedPanel(L.podW * 0.56, L.pedH * 0.78, 0.065 * S, 0.028 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' }), matTrim));
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, L.footH + L.plinthH + L.pedH * 0.52, -L.podD * 0.38 - 0.014 * S);
  animGroup.add(rearBay);

  for (const [vIdx, vx] of [-0.18, 0, 0.18].entries()) {
    const fin = makeMesh(`pod_rear_vent_fin_${vIdx + 1}`, makeRoundedBox(0.14 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.6), matMetal);
    fin.position.set(vx * L.podW, L.footH + L.plinthH + L.pedH * 0.52, -L.podD * 0.38 - 0.038 * S);
    animGroup.add(fin);
  }

  for (const [cIdx, cx] of [-0.30, 0.30].entries()) {
    const conduitGeo = makeTaperedTube([
      [cx * L.podW, L.footH + L.plinthH * 0.8, -L.podD * 0.42],
      [cx * L.podW, L.footH + L.plinthH + L.pedH * 0.5, -L.podD * 0.46],
      [cx * L.podW, L.tubY, -L.podD * 0.44]
    ], 0.018 * S, 12, 8);
    animGroup.add(makeMesh(`pod_rear_conduit_${cIdx + 1}`, conduitGeo, matMetal));
    conduitGeo.dispose();
  }

  // 2. Main Hollow Upper Pod Chassis Tub (+Y Cavity)
  const tubGeo = makeRecessedPanel(L.podW, L.tubH, L.podD, 0.085 * S, L.tubH * 0.68, 0.022 * S, { upAxis: '+y' });
  const tubMesh = markNamedPart(makeMesh('pod_chassis_tub', tubGeo, matShell));
  tubMesh.position.set(0, L.tubY, 0);
  animGroup.add(tubMesh);
  tubGeo.dispose();

  for (const sgn of [-1, 1]) {
    const stripe = makeMesh(`pod_side_stripe_${sgn > 0 ? 'f' : 'b'}`, makeRoundedBox(L.podW * 0.88, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.5), matStripe);
    stripe.position.set(0, L.tubY - 0.02 * S, sgn * (L.podD * 0.5 + 0.005 * S));
    animGroup.add(stripe);
  }

  // End-Cap Arch Bulkheads (Head +X & Foot -X) with Recessed Grab Handles & Pressure Dial
  const capPts = [
    [-L.podD * 0.46, 0], [L.podD * 0.46, 0],
    [L.podD * 0.42, 0.14 * S], [L.podD * 0.24, 0.22 * S],
    [-L.podD * 0.24, 0.22 * S], [-L.podD * 0.42, 0.14 * S]
  ];
  const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capPts, 0.12 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'head' : 'foot';
    const bulkhead = markNamedPart(makeMesh(`pod_bulkhead_${tag}`, capGeo, matShell));
    bulkhead.position.set(sx * (L.podW * 0.5 - 0.06 * S), L.deckY - 0.01 * S, 0);
    animGroup.add(bulkhead);

    const handle = makeMesh(`pod_grab_handle_${tag}`, makeRoundedBox(0.028 * S, 0.026 * S, 0.32 * S, 0.008 * S, 1, 2.6), matMetal);
    handle.position.set(sx * (L.podW * 0.5 + 0.026 * S), L.tubY + 0.02 * S, 0);
    animGroup.add(handle);
  }
  capGeo.dispose();

  const dialBezelGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.024 * S], [0.044 * S, 0.028 * S], [0, 0.028 * S]], 16);
  const dialBezel = makeMesh('pod_pressure_gauge_bezel', dialBezelGeo, matMetal);
  dialBezel.rotation.z = Math.PI * 0.5;
  dialBezel.position.set(-L.podW * 0.5 + 0.004 * S, L.tubY + 0.04 * S, L.podD * 0.24);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  mountSurfaceDecal('pod_pressure_gauge_face', dialBezel, matGaugeDial, [0.082 * S, 0.082 * S], {
    face: '-x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 3. Sliding Patient Bed Tray (prismatic_slide along +Z)
  const bedTrayPivot = markNamedPart(mountPivotAtLocal('bed_tray_pivot', animGroup, [0, L.bedY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const bedTrayOffset = makeOffsetGroup(bedTrayPivot, 'bed_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const trayFrame = markNamedPart(makeMesh('pod_bed_frame', makeRoundedBox(L.podW * 0.80, 0.048 * S, L.podD * 0.72, 0.014 * S, 2, 2.5), matMetal));
  trayFrame.position.set(0, 0.024 * S, 0);
  bedTrayOffset.add(trayFrame);

  const torsoPad = markNamedPart(makeMesh('pod_mattress_torso', makeRoundedBox(L.podW * 0.42, L.mattressH, L.podD * 0.64, 0.028 * S, 2, 2.2), matCushion));
  torsoPad.position.set(0.02 * S, 0.048 * S + L.mattressH * 0.5, 0);
  bedTrayOffset.add(torsoPad);

  const legPad = makeMesh('pod_mattress_legs', makeRoundedBox(L.podW * 0.24, L.mattressH * 0.90, L.podD * 0.60, 0.024 * S, 2, 2.2), matCushion);
  legPad.position.set(-L.podW * 0.30, 0.048 * S + L.mattressH * 0.45, 0);
  bedTrayOffset.add(legPad);

  const headPad = makeMesh('pod_mattress_headrest', makeRoundedBox(L.podW * 0.16, L.mattressH * 1.15, L.podD * 0.48, 0.026 * S, 2, 2.2), matCushion);
  headPad.position.set(L.podW * 0.30, 0.048 * S + L.mattressH * 0.68, 0);
  headPad.rotation.z = 0.18;
  bedTrayOffset.add(headPad);

  for (const sz of [-1, 1]) {
    const bolster = makeMesh(`pod_bed_bolster_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.podW * 0.68, 0.042 * S, 0.042 * S, 0.014 * S, 2, 2.3), matTrim);
    bolster.position.set(0, 0.072 * S, sz * (L.podD * 0.33));
    bedTrayOffset.add(bolster);
  }

  // 4. Twin Articulated Robotic Surgical Arms & Scanner Arch (Structure Knob)
  if (L.hasSurgicalArms) {
    const railY = L.deckY + 0.03 * S;
    const railZ = -L.podD * 0.36;
    const gantryRail = markNamedPart(makeMesh('pod_surgical_gantry_rail', makeRoundedBox(L.lidW * 0.82, 0.036 * S, 0.048 * S, 0.010 * S, 2, 2.5), matMetal));
    gantryRail.position.set(0, railY, railZ);
    animGroup.add(gantryRail);

    const scannerHead = makeMesh('pod_biometric_scanner', makeRoundedBox(0.32 * S, 0.036 * S, 0.075 * S, 0.010 * S, 2, 2.5), matTrim);
    scannerHead.position.set(0, railY + 0.24 * S, -0.02 * S);
    const scannerLens = makeMesh('pod_scanner_beam_lens', makeRoundedBox(0.24 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.4), matGlow, false);
    scannerLens.position.set(0, railY + 0.22 * S, -0.02 * S);
    animGroup.add(scannerHead, scannerLens);

    makeStrutBetween('pod_scanner_mast', [0, railY, railZ], [0, railY + 0.24 * S, -0.02 * S], 0.016 * S, matMetal, { parent: animGroup, embed: 0.015 * S });

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const armPivot = markNamedPart(mountPivotAtLocal(`surgical_arm_${tag}_pivot`, animGroup, [sx * L.lidW * 0.26, railY + 0.02 * S, railZ], {
        role: 'surgical_arm',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y'],
        limitsDeg: { x: [-30, 35], y: [-45, 45] }
      }));
      const armShoulder = makeMesh(`pod_arm_shoulder_${tag}`, new THREE.SphereGeometry(0.032 * S, 10, 8), matTrim);
      armPivot.add(armShoulder);

      const elbowPos = [sx * -0.06 * S, 0.19 * S, 0.12 * S];
      const wristPos = [sx * -0.14 * S, 0.10 * S, 0.28 * S];
      makeStrutBetween(`pod_arm_upper_${tag}`, [0, 0, 0], elbowPos, [0.018 * S, 0.015 * S], matShell, { parent: armPivot, embed: 0.012 * S });

      const elbowSphere = makeMesh(`pod_arm_elbow_${tag}`, new THREE.SphereGeometry(0.024 * S, 10, 8), matMetal);
      elbowSphere.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
      armPivot.add(elbowSphere);

      makeStrutBetween(`pod_arm_forearm_${tag}`, elbowPos, wristPos, [0.014 * S, 0.011 * S], matMetal, { parent: armPivot, embed: 0.010 * S });

      const emitterHousing = makeMesh(`pod_arm_emitter_${tag}`, makeRoundedBox(0.036 * S, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.5), matTrim);
      emitterHousing.position.set(wristPos[0], wristPos[1] - 0.014 * S, wristPos[2]);
      const laserTip = makeMesh(`pod_arm_laser_tip_${tag}`, new THREE.SphereGeometry(0.014 * S, 8, 6), matGlow, false);
      laserTip.position.set(wristPos[0], wristPos[1] - 0.036 * S, wristPos[2]);
      armPivot.add(emitterHousing, laserTip);
    }
  }

  // 5. Hinged Transparent Curved Canopy (lid_pivot at rear rim Z <= baseCenter.z, opens around -X)
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`pod_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.065 * S, 0.075 * S, 0.014 * S, 2, 2.5), matMetal);
    knuckle.position.set(sx * L.lidW * 0.34, L.lidHingeY - 0.01 * S, L.lidHingeZ - 0.018 * S);
    animGroup.add(knuckle);
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const canopyGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.96, L.lidH, L.lidD, L.lidD * 0.94, L.lidArchH, {
    hollow: true, wallThickness: 0.024 * S
  });
  const canopyMesh = markNamedPart(makeMesh('pod_glass_canopy', canopyGeo, matGlass, false));
  canopyMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(canopyMesh);
  canopyGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.068 * S, 0.068 * S, L.lidH + 0.018 * S, L.lidD + 0.024 * S, L.lidD * 0.94 + 0.024 * S, L.lidArchH + 0.016 * S, {
    hollow: true, wallThickness: 0.026 * S
  }));
  for (const [rIdx, rx] of [-L.lidW * 0.34, L.lidW * 0.34].entries()) {
    const rib = makeMesh(`pod_canopy_rib_${rIdx + 1}`, ribGeo, matShell);
    rib.position.set(rx, L.lidH * 0.5, L.lidD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const frontTrimBar = makeMesh('pod_canopy_front_latch', bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.42, 0.044 * S, 0.036 * S, 0.010 * S, 2, 2.5)), matMetal);
  frontTrimBar.position.set(0, 0.028 * S, L.lidD + 0.010 * S);
  const latchLed = makeMesh('pod_canopy_latch_led', makeRoundedBox(L.lidW * 0.24, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4), matGlow, false);
  latchLed.position.set(0, 0.028 * S, L.lidD + 0.024 * S);
  lidOffset.add(frontTrimBar, latchLed);

  for (const sx of [-1, 1]) {
    buildTelescopingPiston(
      `pod_canopy_piston_${sx > 0 ? 'l' : 'r'}`,
      animGroup, [sx * (L.lidW * 0.46), L.deckY - 0.04 * S, -L.lidD * 0.14],
      lidOffset, [sx * (L.lidW * 0.46), 0.14 * S, L.lidD * 0.36],
      [L.rPiston, L.rPiston * 0.65],
      { cylinder: matTrim, rod: matMetal },
      { maxStrokeRatio: 1.95 }
    );
  }

  // 6. Asymmetric Hero Focal Accent: Cantilevered Vitals Telemetry Tower & Plasma Canister (+X Head End, Clear of Lid Sweep)
  makeStrutBetween(
    'pod_tower_boom',
    [L.podW * 0.44, L.towerBaseY, -L.podD * 0.12],
    [L.towerX, L.towerBaseY + 0.04 * S, -L.podD * 0.12],
    0.026 * S, matMetal, { parent: animGroup, embed: 0.02 * S }
  );
  makeStrutBetween(
    'pod_tower_mast',
    [L.towerX, L.towerBaseY + 0.02 * S, -L.podD * 0.12],
    [L.towerX, L.deckY + 0.62 * S, -L.podD * 0.12],
    0.024 * S, matMetal, { parent: animGroup, embed: 0.015 * S }
  );

  const monitorHousing = markNamedPart(makeMesh('pod_vitals_monitor', makeRecessedPanel(0.46 * S, 0.28 * S, 0.055 * S, 0.024 * S, 0.018 * S, 0.010 * S, { upAxis: '+z' }), matTrim));
  monitorHousing.position.set(L.towerX, L.deckY + 0.62 * S, -L.podD * 0.06);
  monitorHousing.rotation.set(-0.14, -0.32, 0);
  animGroup.add(monitorHousing);

  mountSurfaceDecal('pod_vitals_screen_decal', monitorHousing, matVitalsScreen, [0.39 * S, 0.21 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.015 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const beaconTop = makeMesh('pod_tower_beacon', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false);
  beaconTop.position.set(L.towerX, L.deckY + 0.78 * S, -L.podD * 0.12);
  animGroup.add(beaconTop);

  // Plasma/Saline Infusion Canister mounted on tower side
  const canY = L.deckY + 0.24 * S;
  const canZ = -L.podD * 0.12 + 0.11 * S;
  makeStrutBetween('pod_canister_bracket', [L.towerX, canY, -L.podD * 0.12], [L.towerX, canY, canZ], 0.014 * S, matMetal, { parent: animGroup, embed: 0.012 * S });

  const canCapGeo = makeLatheProfile([[0, 0], [L.rCanister, 0], [L.rCanister, 0.026 * S], [0, 0.026 * S]], 12);
  const canBotCap = makeMesh('pod_canister_cap_bot', canCapGeo, matMetal);
  canBotCap.position.set(L.towerX, canY - 0.12 * S, canZ);
  const canTopCap = makeMesh('pod_canister_cap_top', canCapGeo, matMetal);
  canTopCap.position.set(L.towerX, canY + 0.094 * S, canZ);
  animGroup.add(canBotCap, canTopCap);
  canCapGeo.dispose();

  const canFluidGeo = makeLatheProfile([[0, 0], [L.rCanister * 0.74, 0], [L.rCanister * 0.74, 0.17 * S], [0, 0.17 * S]], 12);
  const canFluid = makeMesh('pod_canister_fluid', canFluidGeo, matGlow, false);
  canFluid.position.set(L.towerX, canY - 0.094 * S, canZ);
  animGroup.add(canFluid);
  canFluidGeo.dispose();

  const canGlassGeo = makeLatheProfile([[0, 0], [L.rCanister * 0.94, 0], [L.rCanister * 0.94, 0.19 * S], [0, 0.19 * S]], 14);
  const canGlass = makeMesh('pod_canister_glass', canGlassGeo, matGlass, false);
  canGlass.position.set(L.towerX, canY - 0.094 * S, canZ);
  animGroup.add(canGlass);
  canGlassGeo.dispose();

  // 7. Standard Sockets & Colliders
  const mattressTopLocalY = 0.048 * S + L.mattressH;
  addSocket('tabletop_center', bedTrayOffset, [0, mattressTopLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('seat_point', bedTrayOffset, [0, mattressTopLocalY, 0], [0, 0, 0], {
    accepts: ['character_rider', 'vfx_status']
  });
  addSocket('interior_socket', bedTrayOffset, [0, mattressTopLocalY + 0.18 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.01 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, pedMesh, tubMesh], {
    name: 'col_pod_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(canopyMesh, {
    name: 'col_pod_canopy',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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