// Asset: acrylic_signal_mirror | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'acrylic_signal_mirror',
  name: 'Acrylic Signal Mirror',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'openable_container', 'signal_tool', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'survival', 'rescue', 'mirror', 'signal', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of reflective acrylic mirror face for signaling VFX or small pickups',
    top_stack: 'Exterior center of the hinged protective cover for stacking small camping gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_orange',
      options: ['rescue_orange', 'tactical_olive', 'arctic_hi_vis']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mirrorWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasLanyard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.72,
      min: 0.0,
      max: 1.0,
      step: 0.08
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
      label: 'Rescue Orange Signal Mirror',
      values: { colorway: 'rescue_orange', accentColor: '', mirrorWidth: 0.36, hasLanyard: true, openAmount: 0.72, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Field Pocket Case',
      values: { colorway: 'tactical_olive', accentColor: '', mirrorWidth: 0.28, hasLanyard: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Hi-Vis Mirror',
      values: { colorway: 'arctic_hi_vis', accentColor: '', mirrorWidth: 0.46, hasLanyard: true, openAmount: 0.88, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Reticle Beacon',
      values: { colorway: 'rescue_orange', accentColor: '#00E5FF', mirrorWidth: 0.38, hasLanyard: true, openAmount: 0.80, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Tactical Clamshell',
      values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', mirrorWidth: 0.42, hasLanyard: false, openAmount: 0.48, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pocket_field_compass',
    'emergency_survival_whistle',
    'ferro_rod_firestarter',
    'waterproof_match_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_orange', 'tactical_olive', 'arctic_hi_vis'], 'rescue_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mirrorWidth = clamp(options.mirrorWidth, 0.28, 0.46, 0.36);
  const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.72);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mirrorWidth, hasLanyard, openAmount, nightMode, scale: scaleVal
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
    rescue_orange:  { body: '#E86228', bumper: '#343A42', metal: '#C2CDD8', cord: '#FF7A29', whistle: '#E86228', glow: '#FF9E2C' },
    tactical_olive: { body: '#4D6144', bumper: '#2B3036', metal: '#9AA4AE', cord: '#C99B3B', whistle: '#5B6E4E', glow: '#58E68C' },
    arctic_hi_vis:  { body: '#E6C229', bumper: '#2E3642', metal: '#CFD9E3', cord: '#D93B48', whistle: '#D93B48', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = mirrorWidth * S;
  const bodyD = mirrorWidth * 1.28 * S;
  const footH = 0.014 * S;
  const bodyH = 0.056 * S;
  const borderW = 0.036 * S;
  const recessDepth = 0.024 * S;
  const lidH = 0.026 * S;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const innerW = bodyW - borderW * 2;
  const innerD = bodyD - borderW * 2;
  const cavityFloorY = footH + bodyH - recessDepth;
  const rHole = 0.026 * S;
  const rGrommet = 0.018 * S;
  const rCord = 0.0065 * S;
  const maxOpenRad = (118 * Math.PI) / 180;
  const L = strictLayout({
    S, bodyW, bodyD, footH, bodyH, borderW, recessDepth, lidH,
    lidHingeY, lidHingeZ, innerW, innerD, cavityFloorY,
    rHole, rGrommet, rCord, maxOpenRad, hasLanyard
  });

  const matBody = makeMat('mat_mirror_body', 'primary_surface', {
    color: pal.body, roughness: 0.64, metalness: 0.04, microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matBumper = makeMat('mat_mirror_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_mirror_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matMirrorSilver = makeMat('mat_mirror_silver', 'metal_hardware', {
    color: '#DDEAF4', roughness: 0.09, metalness: 0.58, hdrMetalness: 0.92,
    clearcoat: 0.85, clearcoatRoughness: 0.06
  });
  const matAcrylic = makeMat('mat_mirror_acrylic', 'glass_clear', {
    color: '#EAF7FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matCord = makeMat('mat_mirror_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matWhistle = makeMat('mat_mirror_whistle', 'primary_surface', {
    color: pal.whistle, roughness: 0.48, metalness: 0.04
  });
  const matReticle = makeMat('mat_mirror_reticle', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mirror_body) matByName.mat_mirror_body.color.set(p.body);
    if (matByName.mat_mirror_bumper) matByName.mat_mirror_bumper.color.set(p.bumper);
    if (matByName.mat_mirror_metal) matByName.mat_mirror_metal.color.set(p.metal);
    if (matByName.mat_mirror_cord) matByName.mat_mirror_cord.color.set(p.cord);
    if (matByName.mat_mirror_whistle) matByName.mat_mirror_whistle.color.set(p.whistle);
    if (matByName.mat_mirror_reticle) {
      matByName.mat_mirror_reticle.color.set(gHex);
      setDayEmissive(matByName.mat_mirror_reticle, gHex, 0.22);
      setNightEmissive(matByName.mat_mirror_reticle, gHex, 1.35);
    }
  });

  // 1. Primary Base Housing (Recessed Optical Cavity)
  const baseGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.borderW, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('mirror_base_housing', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Reflective Silvered Substrate + Clear Beveled Acrylic Plate (with Central Sighting Hole)
  const holePts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    holePts.push([Math.cos(a) * L.rHole, Math.sin(a) * L.rHole]);
  }
  const mW = (L.innerW - 0.012 * S) * 0.5;
  const mD = (L.innerD - 0.012 * S) * 0.5;
  const silverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-mW, -mD], [mW, -mD], [mW, mD], [-mW, mD]],
    0.008 * S, 0.002 * S,
    { axis: 'y', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 1, holes: [holePts] }
  ));
  const silverMesh = markNamedPart(makeMesh('mirror_reflective_plate', silverGeo, matMirrorSilver));
  silverMesh.position.set(0, L.cavityFloorY + 0.005 * S, 0);
  animGroup.add(silverMesh);
  silverGeo.dispose();

  const aW = (L.innerW - 0.020 * S) * 0.5;
  const aD = (L.innerD - 0.020 * S) * 0.5;
  const acrylicGeo = makeBeveledExtrude(
    [[-aW, -aD], [aW, -aD], [aW, aD], [-aW, aD]],
    0.006 * S, 0.002 * S,
    { axis: 'y', cornerRadius: 0.012 * S, cornerSegments: 3, bevelSegments: 1, holes: [holePts] }
  );
  const acrylicMesh = markNamedPart(makeMesh('mirror_acrylic_lens', acrylicGeo, matAcrylic, false));
  acrylicMesh.position.set(0, L.cavityFloorY + 0.015 * S, 0);
  animGroup.add(acrylicMesh);
  acrylicGeo.dispose();

  // 3. Central Sighting Aperture & Retroreflective StarFlash Reticle
  const wellGeo = new THREE.CylinderGeometry(L.rHole * 0.96, L.rHole * 0.96, 0.006 * S, 16);
  const wellMesh = makeMesh('sighting_aperture_well', wellGeo, matBumper);
  wellMesh.position.set(0, L.cavityFloorY + 0.003 * S, 0);
  animGroup.add(wellMesh);
  wellGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rHole + 0.003 * S, 0.0042 * S, 8, 20);
  const bezelMesh = markNamedPart(makeMesh('sighting_bezel_ring', bezelGeo, matMetal));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, L.cavityFloorY + 0.018 * S, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const reticleGeo = new THREE.TorusGeometry(L.rHole * 0.66, 0.0025 * S, 8, 16);
  const reticleMesh = markNamedPart(makeMesh('sighting_reticle_glow', reticleGeo, matReticle, false));
  reticleMesh.rotation.x = Math.PI * 0.5;
  reticleMesh.position.set(0, L.cavityFloorY + 0.014 * S, 0);
  animGroup.add(reticleMesh);
  reticleGeo.dispose();

  const crossXGeo = makeRoundedBox(L.rHole * 1.72, 0.0024 * S, 0.0026 * S, 0.0008 * S, 1, 2.4);
  const crossX = makeMesh('sighting_crosshair_x', crossXGeo, matReticle, false);
  crossX.position.set(0, L.cavityFloorY + 0.013 * S, 0);
  animGroup.add(crossX);
  crossXGeo.dispose();

  const crossZGeo = makeRoundedBox(0.0026 * S, 0.0024 * S, L.rHole * 1.72, 0.0008 * S, 1, 2.4);
  const crossZ = makeMesh('sighting_crosshair_z', crossZGeo, matReticle, false);
  crossZ.position.set(0, L.cavityFloorY + 0.016 * S, 0);
  animGroup.add(crossZ);
  crossZGeo.dispose();

  const pipGeo = new THREE.SphereGeometry(0.0038 * S, 8, 6);
  const aimPip = makeMesh('sighting_aim_pip', pipGeo, matReticle, false);
  aimPip.position.set(0, L.cavityFloorY + 0.017 * S, 0);
  animGroup.add(aimPip);
  pipGeo.dispose();

  // 4. Corner Bumpers, Non-Slip Feet, Screws & Night Alignment Pips
  const footGeo = makeRoundedBox(0.054 * S, L.footH, 0.054 * S, 0.005 * S, 1, 2.4);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.bodyH + 0.006 * S, 0.044 * S, 0.010 * S, 2, 2.4));
  const screwGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.005 * S, 8);
  const cornerPipGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`mirror_foot_${tag}`, footGeo, matBumper);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.040 * S), L.footH * 0.5, sz * (L.bodyD * 0.5 - 0.040 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`mirror_bumper_${tag}`, bumperGeo, matBumper);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.footH + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.012 * S));
      animGroup.add(bumper);

      const screw = makeMesh(`mirror_screw_${tag}`, screwGeo, matMetal);
      screw.position.set(sx * (L.bodyW * 0.5 - L.borderW * 0.5), L.footH + L.bodyH + 0.002 * S, sz * (L.bodyD * 0.5 - L.borderW * 0.5));
      animGroup.add(screw);

      const glowPip = makeMesh(`mirror_glow_pip_${tag}`, cornerPipGeo, matReticle, false);
      glowPip.position.set(sx * (L.innerW * 0.5 + 0.006 * S), L.footH + L.bodyH + 0.0025 * S, sz * (L.innerD * 0.5 + 0.006 * S));
      animGroup.add(glowPip);
    }
  }
  footGeo.dispose(); bumperGeo.dispose(); screwGeo.dispose(); cornerPipGeo.dispose();

  // 5. Side Grip Ribs & Front Latch Catch
  const ribGeo = makeRoundedBox(0.012 * S, L.bodyH * 0.56, 0.016 * S, 0.003 * S, 1, 2.3);
  for (const sx of [-1, 1]) {
    for (let i = -1; i <= 1; i++) {
      const rib = makeMesh(`mirror_grip_rib_${sx > 0 ? 'l' : 'r'}_${i + 2}`, ribGeo, matBumper);
      rib.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.footH + L.bodyH * 0.5, i * 0.044 * S);
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const catchMesh = markNamedPart(makeMesh('mirror_latch_catch', catchGeo, matMetal));
  catchMesh.position.set(0, L.footH + L.bodyH * 0.68, L.bodyD * 0.5 + 0.007 * S);
  animGroup.add(catchMesh);
  catchGeo.dispose();

  // 6. Rear Barrel Hinges & Steel Pin
  const knuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.042 * S, 10);
  for (const [tag, hx] of [['l', -L.bodyW * 0.24], ['r', L.bodyW * 0.24]]) {
    const kn = makeMesh(`mirror_hinge_knuckle_${tag}`, knuckleGeo, matBumper);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, L.bodyW * 0.62, 10);
  const pinMesh = markNamedPart(makeMesh('mirror_hinge_pin', pinGeo, matMetal));
  pinMesh.rotation.z = Math.PI * 0.5;
  pinMesh.position.set(0, L.lidHingeY, L.lidHingeZ - 0.006 * S);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  // 7. Hinged Protective Clamshell Cover (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-118, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * L.maxOpenRad, 0, 0] });

  const lidGeo = makeRecessedPanel(L.bodyW, L.lidH, L.bodyD, L.borderW * 0.85, L.lidH * 0.45, 0.007 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('mirror_lid_shell', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidKnuckleGeo = new THREE.CylinderGeometry(0.0125 * S, 0.0125 * S, L.bodyW * 0.34, 10);
  const lidKnuckle = makeMesh('mirror_lid_hinge_center', lidKnuckleGeo, matBody);
  lidKnuckle.rotation.z = Math.PI * 0.5;
  lidKnuckle.position.set(0, 0, -0.006 * S);
  lidOffset.add(lidKnuckle);
  lidKnuckleGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const claspMesh = markNamedPart(makeMesh('mirror_lid_clasp', claspGeo, matMetal));
  claspMesh.position.set(0, 0.004 * S, L.bodyD + 0.007 * S);
  lidOffset.add(claspMesh);
  claspGeo.dispose();

  const lidRibGeo = makeRoundedBox(L.bodyW * 0.68, 0.006 * S, 0.014 * S, 0.002 * S, 1, 2.2);
  for (const [idx, rz] of [[1, 0.16], [2, 0.84]]) {
    const lRib = makeMesh(`mirror_lid_rib_${idx}`, lidRibGeo, matBumper);
    lRib.position.set(0, L.lidH + 0.0025 * S, L.bodyD * rz);
    lidOffset.add(lRib);
  }
  lidRibGeo.dispose();

  // 8. Decals: Interior Morse/SOS Signaling Guide & Exterior Rescue Badge
  const matInstructionsDecal = makeCanvasDecal('mat_mirror_sos_guide', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(28, 28, w - 56, 54);
    ctx2d.fillStyle = '#14181D';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOS SIGNAL GUIDE', w * 0.5, 56, w - 76);

    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 40px monospace';
    ctx2d.fillText('...  ---  ...', w * 0.5, 134, w - 64);

    ctx2d.strokeStyle = '#62D4FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 250, 56, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 74, 250);
    ctx2d.lineTo(w * 0.5 + 74, 250);
    ctx2d.moveTo(w * 0.5, 176);
    ctx2d.lineTo(w * 0.5, 324);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D6E0EB';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('1. HOLD NEAR EYE', w * 0.5, 366, w - 64);
    ctx2d.fillText('2. ALIGN FIREBALL', w * 0.5, 404, w - 64);
    ctx2d.fillText('3. FLASH TARGET', w * 0.5, 442, w - 64);
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.05, transparent: false });

  mountSurfaceDecal('lid_sos_instructions_decal', lidMesh, matInstructionsDecal, [L.innerW * 0.88, L.innerD * 0.84], {
    face: '-y',
    insideRecess: true,
    recessDepth: L.lidH * 0.45,
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  const matBadgeDecal = makeCanvasDecal('mat_mirror_rescue_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F5C443';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5C443';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIGNAL MIRROR', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#E8F0F8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('ACRYLIC MK-III', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.15, transparent: false });

  mountSurfaceDecal('lid_rescue_badge_decal', lidMesh, matBadgeDecal, [L.bodyW * 0.62, L.bodyD * 0.28], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 9. Corner Lanyard Bail & Optional Paracord Lanyard + Emergency Whistle
  const bailX = L.bodyW * 0.5 + 0.014 * S;
  const bailZ = L.bodyD * 0.5 - 0.058 * S;
  const bailY = L.footH + L.bodyH * 0.45;
  const tabGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.044 * S, 0.006 * S, 1, 2.4);
  const tabMesh = makeMesh('mirror_lanyard_tab', tabGeo, matBumper);
  tabMesh.position.set(bailX - 0.006 * S, bailY, bailZ);
  animGroup.add(tabMesh);
  tabGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.005 * S, 8, 16);
  const grommetMesh = markNamedPart(makeMesh('mirror_lanyard_grommet', grommetGeo, matMetal));
  grommetMesh.rotation.x = Math.PI * 0.5;
  grommetMesh.position.set(bailX + 0.006 * S, bailY, bailZ);
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  if (hasLanyard) {
    const cordPts = [
      [bailX + 0.006 * S, bailY, bailZ],
      [bailX + 0.055 * S, 0.016 * S, bailZ + 0.032 * S],
      [bailX + 0.115 * S, L.rCord * 1.15, bailZ + 0.018 * S],
      [bailX + 0.145 * S, L.rCord * 1.15, bailZ - 0.068 * S],
      [bailX + 0.105 * S, L.rCord * 1.15, bailZ - 0.148 * S],
      [bailX + 0.058 * S, L.rCord * 1.15, bailZ - 0.105 * S],
      [bailX + 0.042 * S, 0.018 * S, bailZ - 0.022 * S],
      [bailX + 0.006 * S, bailY, bailZ]
    ];
    const cordGeo = makeTaperedTube(cordPts, L.rCord, 24, 8, { profile: 'round' });
    const cordMesh = markNamedPart(makeMesh('lanyard_paracord_loop', cordGeo, matCord));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.4));
    const toggleMesh = markNamedPart(makeMesh('lanyard_cord_toggle', toggleGeo, matBumper));
    toggleMesh.position.set(bailX + 0.055 * S, 0.014 * S, bailZ + 0.012 * S);
    toggleMesh.rotation.y = 0.35;
    animGroup.add(toggleMesh);
    toggleGeo.dispose();

    const plungerGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.014 * S, 8);
    const plungerMesh = makeMesh('lanyard_toggle_button', plungerGeo, matMetal);
    plungerMesh.position.set(bailX + 0.055 * S, 0.028 * S, bailZ + 0.012 * S);
    animGroup.add(plungerMesh);
    plungerGeo.dispose();

    const wX = bailX + 0.118 * S;
    const wZ = bailZ - 0.125 * S;
    const whistleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.024 * S, 0.074 * S, 0.006 * S, 1, 2.5));
    const whistleMesh = markNamedPart(makeMesh('lanyard_survival_whistle', whistleGeo, matWhistle));
    whistleMesh.position.set(wX, 0.012 * S, wZ);
    whistleMesh.rotation.y = -0.52;
    animGroup.add(whistleMesh);
    whistleGeo.dispose();

    const slotGeo = makeRoundedBox(0.018 * S, 0.006 * S, 0.016 * S, 0.0015 * S, 1, 2.2);
    const slotMesh = makeMesh('lanyard_whistle_slot', slotGeo, matBumper);
    slotMesh.position.set(wX - 0.004 * S, 0.024 * S, wZ + 0.006 * S);
    slotMesh.rotation.y = -0.52;
    animGroup.add(slotMesh);
    slotGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.020 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_signal_mirror_body',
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