// Asset: peephole_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m modular architectural wall bay with recessed vestibule, hinged paneled door leaf,
// optical brass peephole with hinged front speakeasy flap, deadbolt, knocker, and toggleable security hardware.

export const meta = {
  id: 'peephole_door',
  name: 'Peephole Door',
  pack: 'modular_building_kit',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_door', 'peephole_viewer', 'customizable_colorway'],
  sceneTags: ['door', 'peephole', 'speakeasy', 'apartment', 'security', 'modular', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular wall mating anchor',
    snap_right: 'Right 2.0m modular wall mating anchor',
    wall_mount: 'Front door face mount for plaques, wreaths, or warning tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_speakeasy',
      options: ['walnut_speakeasy', 'steel_security', 'mahogany_apartment']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.4,
      step: 0.2
    },
    hasSecurityHardware: {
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
    peepholeOpen: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Speakeasy Door',
      values: {
        colorway: 'walnut_speakeasy',
        accentColor: '',
        wallHeight: 3.0,
        hasSecurityHardware: true,
        openAmount: 0.0,
        peepholeOpen: 0.35,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Bare Steel Door',
      values: {
        colorway: 'steel_security',
        accentColor: '',
        wallHeight: 2.6,
        hasSecurityHardware: false,
        openAmount: 0.0,
        peepholeOpen: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Open Apartment Entry',
      values: {
        colorway: 'mahogany_apartment',
        accentColor: '',
        wallHeight: 3.4,
        hasSecurityHardware: true,
        openAmount: 0.6,
        peepholeOpen: 1.0,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Late-Night Speakeasy Check',
      values: {
        colorway: 'walnut_speakeasy',
        accentColor: '#FF9E2C',
        wallHeight: 2.8,
        hasSecurityHardware: true,
        openAmount: 0.2,
        peepholeOpen: 0.8,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Tall Clean Mahogany Entry',
      values: {
        colorway: 'mahogany_apartment',
        accentColor: '#00E5FF',
        wallHeight: 3.2,
        hasSecurityHardware: false,
        openAmount: 0.4,
        peepholeOpen: 0.6,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'modular_hallway_wall',
    'brass_wall_sconce',
    'apartment_mailbox_bank',
    'security_keypad_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_speakeasy', 'steel_security', 'mahogany_apartment'], 'walnut_speakeasy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
  const hasSecurityHardware = options.hasSecurityHardware !== undefined ? Boolean(options.hasSecurityHardware) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const peepholeOpen = clamp(options.peepholeOpen, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, hasSecurityHardware, openAmount, peepholeOpen, nightMode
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
    walnut_speakeasy: {
      wall: '#8B867E',
      wallTrim: '#5B5650',
      door: '#6B4226',
      doorPanel: '#56341D',
      iron: '#353C45',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    steel_security: {
      wall: '#78828E',
      wallTrim: '#4E5661',
      door: '#4A5563',
      doorPanel: '#3B4450',
      iron: '#2C323B',
      brass: '#B8C4D0',
      glow: '#00E5FF'
    },
    mahogany_apartment: {
      wall: '#C8BEB0',
      wallTrim: '#7D6E5D',
      door: '#7A332A',
      doorPanel: '#61251E',
      iron: '#3A3E46',
      brass: '#E0AE52',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_speakeasy;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    wallW: 2.0,
    wallH: wallHeight,
    wallD: 0.32,
    dadoH: 0.44,
    corniceH: 0.20,
    doorW: 1.04,
    doorH: 2.06,
    sidePierW: 0.48,
    leafW: 0.96,
    leafH: 2.02,
    leafD: 0.064,
    peepY: 1.54,
    handleY: 0.98,
    deadboltY: 1.14,
    knockerY: 1.29,
    rLens: 0.034,
    rBezel: 0.042,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matWall = makeMat('mat_peep_wall', 'stone_mineral', {
    color: pal.wall, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
  });
  const matWallTrim = makeMat('mat_peep_wall_trim', 'stone_mineral', {
    color: pal.wallTrim, roughness: 0.82, metalness: 0.04, aoYRange: [0, L.wallH]
  });
  const matDoor = makeMat('mat_peep_door', 'wood_natural', {
    color: pal.door,
    roughness: colorway === 'steel_security' ? 0.46 : 0.72,
    metalness: colorway === 'steel_security' ? 0.34 : 0.03
  });
  const matDoorPanel = makeMat('mat_peep_door_panel', 'wood_natural', {
    color: pal.doorPanel,
    roughness: colorway === 'steel_security' ? 0.50 : 0.68,
    metalness: colorway === 'steel_security' ? 0.30 : 0.04
  });
  const matIron = makeMat('mat_peep_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_peep_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_peep_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.56, depthWrite: false
  });
  const matGlow = makeMat('mat_peep_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_speakeasy;
    const gHex = rHex(applied.accentColor, p.glow);
    const isSteel = applied.colorway === 'steel_security';
    if (matByName.mat_peep_wall) matByName.mat_peep_wall.color.set(p.wall);
    if (matByName.mat_peep_wall_trim) matByName.mat_peep_wall_trim.color.set(p.wallTrim);
    if (matByName.mat_peep_door) {
      matByName.mat_peep_door.color.set(p.door);
      setBasePbr(matByName.mat_peep_door, { roughness: isSteel ? 0.46 : 0.72, metalness: isSteel ? 0.34 : 0.03 });
    }
    if (matByName.mat_peep_door_panel) {
      matByName.mat_peep_door_panel.color.set(p.doorPanel);
      setBasePbr(matByName.mat_peep_door_panel, { roughness: isSteel ? 0.50 : 0.68, metalness: isSteel ? 0.30 : 0.04 });
    }
    if (matByName.mat_peep_iron) matByName.mat_peep_iron.color.set(p.iron);
    if (matByName.mat_peep_brass) matByName.mat_peep_brass.color.set(p.brass);
    if (matByName.mat_peep_glow) {
      matByName.mat_peep_glow.color.set(gHex);
      setDayEmissive(matByName.mat_peep_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_peep_glow, gHex, 1.45);
    }
  });

  // ---- Primary Architecture: 2.0m Modular Wall Bay & Recessed Vestibule ----
  const pierH = L.wallH - L.corniceH;
  const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
  const dadoGeo = makeRoundedBox(L.sidePierW - 0.016, L.dadoH, L.wallD + 0.032, 0.010, 1, 2.5);
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.doorH + 0.08, L.wallD + 0.044, 0.012, 1, 2.6));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

    const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
    pier.position.set(pierX, pierH * 0.5, 0);
    animGroup.add(pier);

    const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matWallTrim);
    dado.position.set(pierX, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matWallTrim);
    pilaster.position.set(sgn * (L.doorW * 0.5 + 0.055), (L.doorH + 0.08) * 0.5, 0);
    animGroup.add(pilaster);
  }
  pierGeo.dispose(); dadoGeo.dispose(); pilasterGeo.dispose();

  const headerH = pierH - L.doorH;
  const headerGeo = makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
  const headerMesh = markNamedPart(makeMesh('wall_header', headerGeo, matWall));
  headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
  const corniceMesh = markNamedPart(makeMesh('wall_cornice', corniceGeo, matWallTrim));
  corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.26, 0.11, L.wallD + 0.056, 0.012, 1, 2.6));
  const lintelMesh = markNamedPart(makeMesh('wall_lintel_trim', lintelGeo, matWallTrim));
  lintelMesh.position.set(0, L.doorH + 0.06, 0);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const reliefCoords = [[-0.80, 1.12, 0.165], [0.78, 1.56, 0.165], [-0.77, 1.98, -0.165], [0.80, 0.94, -0.165]];
  const reliefGeo = makeRoundedBox(0.22, 0.11, 0.018, 0.006, 1, 2.4);
  for (let i = 0; i < reliefCoords.length; i++) {
    const block = makeMesh(`wall_relief_${i + 1}`, reliefGeo, matWallTrim);
    block.position.set(reliefCoords[i][0], reliefCoords[i][1], reliefCoords[i][2]);
    animGroup.add(block);
  }
  reliefGeo.dispose();

  const vestibuleGeo = makeRecessedPanel(L.doorW - 0.016, L.doorH, 0.24, 0.055, 0.20, 0.008, { upAxis: '+z' });
  const vestibule = markNamedPart(makeMesh('door_vestibule', vestibuleGeo, matWallTrim));
  vestibule.position.set(0, L.doorH * 0.5, -0.02);
  vestibule.userData.aoOccluder = false;
  animGroup.add(vestibule);
  vestibuleGeo.dispose();

  const thresholdGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.012, 0.024, L.wallD + 0.036, 0.006, 1, 2.8));
  const threshold = makeMesh('door_threshold', thresholdGeo, matIron);
  threshold.position.set(0, 0.012, 0);
  animGroup.add(threshold);
  thresholdGeo.dispose();

  // ---- Articulated Door Leaf (`door_l_pivot`) ----
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.04, 0, L.wallD * 0.5 - 0.036], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const leafGeo = makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.010, 2, L.smoothness);
  const doorLeaf = markNamedPart(makeMesh('door_leaf_body', leafGeo, matDoor));
  doorLeaf.position.set(L.leafW * 0.5, L.leafH * 0.5 + 0.024, 0);
  doorOff.add(doorLeaf);
  leafGeo.dispose();

  // Front & back recessed architectural panels (4-view polish)
  const lowerPanelFGeo = makeRecessedPanel(L.leafW * 0.70, 0.68, 0.024, 0.044, 0.010, 0.005, { upAxis: '+z' });
  const lowerPanelF = makeMesh('door_panel_lower_f', lowerPanelFGeo, matDoorPanel);
  lowerPanelF.position.set(L.leafW * 0.5, 0.58, L.leafD * 0.5 + 0.004);
  doorOff.add(lowerPanelF);
  lowerPanelFGeo.dispose();

  const lowerPanelBGeo = makeRecessedPanel(L.leafW * 0.70, 0.68, 0.024, 0.044, 0.010, 0.005, { upAxis: '-z' });
  const lowerPanelB = makeMesh('door_panel_lower_b', lowerPanelBGeo, matDoorPanel);
  lowerPanelB.position.set(L.leafW * 0.5, 0.58, -(L.leafD * 0.5 + 0.004));
  doorOff.add(lowerPanelB);
  lowerPanelBGeo.dispose();

  const upperPanelBGeo = makeRecessedPanel(L.leafW * 0.70, 0.42, 0.022, 0.040, 0.010, 0.005, { upAxis: '-z' });
  const upperPanelB = makeMesh('door_panel_upper_b', upperPanelBGeo, matDoorPanel);
  upperPanelB.position.set(L.leafW * 0.5, 1.32, -(L.leafD * 0.5 + 0.004));
  doorOff.add(upperPanelB);
  upperPanelBGeo.dispose();

  // 3 sculpted barrel hinge knuckles along hinge axis
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.11, 10);
  for (const [hi, hy] of [[1, 0.34], [2, 1.04], [3, 1.74]]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${hi}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(0.004, hy, L.leafD * 0.5 + 0.004);
    doorOff.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // ---- Hero Focal Feature: Recessed Peephole Grille, Optical Lens & Hinged Flap ----
  const peepFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.24, 0.18, 0.030, 0.028, 0.016, 0.006, { upAxis: '+z' }));
  const peepFrame = markNamedPart(makeMesh('peephole_frame_front', peepFrameGeo, matIron));
  peepFrame.position.set(L.leafW * 0.5, L.peepY, L.leafD * 0.5 + 0.006);
  doorOff.add(peepFrame);
  peepFrameGeo.dispose();

  const peepBarGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.145, 8);
  for (const [bi, bx] of [[1, -0.068], [2, 0.068]]) {
    const bar = makeMesh(`peephole_grille_bar_${bi}`, peepBarGeo, matIron);
    bar.position.set(L.leafW * 0.5 + bx, L.peepY, L.leafD * 0.5 + 0.014);
    doorOff.add(bar);
  }
  peepBarGeo.dispose();

  const glowDiskGeo = new THREE.CylinderGeometry(L.rLens * 0.88, L.rLens * 0.88, 0.008, 12);
  const peepGlow = markNamedPart(makeMesh('peephole_inner_glow', glowDiskGeo, matGlow, false));
  peepGlow.rotation.x = Math.PI * 0.5;
  peepGlow.position.set(L.leafW * 0.5, L.peepY, L.leafD * 0.5 + 0.009);
  doorOff.add(peepGlow);
  glowDiskGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rBezel, 0.011, 8, 18);
  const peepBezel = markNamedPart(makeMesh('peephole_lens_bezel', bezelGeo, matBrass));
  peepBezel.position.set(L.leafW * 0.5, L.peepY, L.leafD * 0.5 + 0.013);
  doorOff.add(peepBezel);
  bezelGeo.dispose();

  const lensGeo = new THREE.SphereGeometry(L.rLens, 12, 8);
  const peepLens = makeMesh('peephole_lens_glass', lensGeo, matGlass, false);
  peepLens.scale.set(1, 1, 0.45);
  peepLens.position.set(L.leafW * 0.5, L.peepY, L.leafD * 0.5 + 0.014);
  doorOff.add(peepLens);
  lensGeo.dispose();

  // Articulated front speakeasy peephole cover (`peephole_flap_pivot`)
  const flapPivot = markNamedPart(mountPivotAtLocal('peephole_flap_pivot', doorOff, [L.leafW * 0.5, L.peepY + 0.072, L.leafD * 0.5 + 0.024], {
    role: 'peephole_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: peepholeOpen
  }));
  const flapOff = makeOffsetGroup(flapPivot, 'peephole_flap_offset', { rot: [-peepholeOpen * 1.75, 0, 0] });

  const flapPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.145, 0.016, 0.005, 1, 2.8));
  const flapPlate = markNamedPart(makeMesh('peephole_flap_plate', flapPlateGeo, matBrass));
  flapPlate.position.set(0, -0.072, 0.008);
  flapOff.add(flapPlate);
  flapPlateGeo.dispose();

  const flapTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.022, 0.024, 0.006, 1, 2.6));
  const flapTab = makeMesh('peephole_flap_tab', flapTabGeo, matIron);
  flapTab.position.set(0, -0.132, 0.018);
  flapOff.add(flapTab);
  flapTabGeo.dispose();

  const flapHingeGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.032, 8);
  for (const [fi, fx] of [[1, -0.058], [2, 0.058]]) {
    const fh = makeMesh(`peephole_flap_hinge_${fi}`, flapHingeGeo, matIron);
    fh.rotation.z = Math.PI * 0.5;
    fh.position.set(fx, 0, 0.004);
    flapOff.add(fh);
  }
  flapHingeGeo.dispose();

  // Back-side optical eyepiece barrel & privacy slider (`back_34` detail)
  const eyepieceGeo = makeLatheProfile([
    [0, 0], [0.038, 0], [0.038, 0.012], [0.024, 0.016], [0.022, 0.034], [0, 0.034]
  ], 14);
  const eyepiece = makeMesh('peephole_back_eyepiece', eyepieceGeo, matBrass);
  eyepiece.rotation.x = -Math.PI * 0.5;
  eyepiece.position.set(L.leafW * 0.5, L.peepY, -(L.leafD * 0.5 - 0.004));
  doorOff.add(eyepiece);
  eyepieceGeo.dispose();

  // ---- Door Handles, Deadbolt, Knocker, Chain Guard & Number Plaque ----
  const handleX = L.leafW * 0.84;
  const rosetteGeo = new THREE.CylinderGeometry(0.038, 0.042, 0.016, 12);
  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125, 0.026, 0.022, 0.008, 1, 2.5));
  const deadboltGeo = new THREE.CylinderGeometry(0.032, 0.034, 0.022, 12);

  for (const sgn of [1, -1]) {
    const side = sgn > 0 ? 'f' : 'b';
    const zBase = sgn * (L.leafD * 0.5);

    const rosette = makeMesh(`door_rosette_${side}`, rosetteGeo, matBrass);
    rosette.rotation.x = Math.PI * 0.5;
    rosette.position.set(handleX, L.handleY, zBase + sgn * 0.006);
    doorOff.add(rosette);

    const neck = makeMesh(`door_lever_neck_${side}`, new THREE.CylinderGeometry(0.012, 0.012, 0.042, 8), matBrass);
    neck.rotation.x = Math.PI * 0.5;
    neck.position.set(handleX, L.handleY, zBase + sgn * 0.022);
    doorOff.add(neck);

    const lever = markNamedPart(makeMesh(`door_lever_${side}`, leverGeo, matBrass));
    lever.position.set(handleX - 0.052, L.handleY, zBase + sgn * 0.042);
    doorOff.add(lever);

    const deadbolt = makeMesh(`door_deadbolt_${side}`, deadboltGeo, matBrass);
    deadbolt.rotation.x = Math.PI * 0.5;
    deadbolt.position.set(handleX, L.deadboltY, zBase + sgn * 0.009);
    doorOff.add(deadbolt);
  }
  rosetteGeo.dispose(); leverGeo.dispose(); deadboltGeo.dispose();

  // Back interior thumb-turn & security chain bracket
  const thumbTurnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.016, 0.016, 0.005, 1, 2.6));
  const thumbTurn = makeMesh('door_deadbolt_thumbturn', thumbTurnGeo, matIron);
  thumbTurn.position.set(handleX, L.deadboltY, -(L.leafD * 0.5 + 0.024));
  doorOff.add(thumbTurn);
  thumbTurnGeo.dispose();

  const chainTrackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.036, 0.018, 0.005, 1, 2.6));
  const chainTrack = makeMesh('door_chain_track', chainTrackGeo, matBrass);
  chainTrack.position.set(handleX - 0.04, 1.32, -(L.leafD * 0.5 + 0.008));
  doorOff.add(chainTrack);
  chainTrackGeo.dispose();

  const chainLoopGeo = makeTaperedTube([
    [handleX - 0.09, 1.32, -(L.leafD * 0.5 + 0.016)],
    [handleX - 0.04, 1.24, -(L.leafD * 0.5 + 0.024)],
    [handleX + 0.02, 1.32, -(L.leafD * 0.5 + 0.016)]
  ], [0.006, 0.007, 0.006], 10, 6);
  const chainLoop = makeMesh('door_chain_loop', chainLoopGeo, matIron);
  doorOff.add(chainLoop);
  chainLoopGeo.dispose();

  // Front brass door knocker below peephole
  const knockerMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.068, 0.022, 0.010, 1, 2.4));
  const knockerMount = makeMesh('door_knocker_mount', knockerMountGeo, matBrass);
  knockerMount.position.set(L.leafW * 0.5, L.knockerY, L.leafD * 0.5 + 0.008);
  doorOff.add(knockerMount);
  knockerMountGeo.dispose();

  const knockerRingGeo = new THREE.TorusGeometry(0.048, 0.011, 8, 16);
  const knockerRing = makeMesh('door_knocker_ring', knockerRingGeo, matBrass);
  knockerRing.position.set(L.leafW * 0.5, L.knockerY - 0.046, L.leafD * 0.5 + 0.024);
  doorOff.add(knockerRing);
  knockerRingGeo.dispose();

  // Door Number Plaque Decal (`mountSurfaceDecal` + `maxWidth` safe text)
  const matPlaqueDecal = makeCanvasDecal('mat_door_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241B14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D07A';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APT 4B', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('door_number_plaque', doorLeaf, matPlaqueDecal, [0.22, 0.095], {
    face: '+z',
    offsetUV: [0, 0.72],
    surfaceOffset: 0.0045,
    parent: doorOff
  });

  // ---- Toggleable Structure Package (`hasSecurityHardware`) ----
  if (hasSecurityHardware) {
    // Brass kickplates on both faces
    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.04, 0.16, 0.010, 0.003, 1, 2.8));
    for (const sgn of [1, -1]) {
      const kick = makeMesh(`door_kickplate_${sgn > 0 ? 'f' : 'b'}`, kickGeo, matBrass);
      kick.position.set(L.leafW * 0.5, 0.105, sgn * (L.leafD * 0.5 + 0.004));
      doorOff.add(kick);
    }
    kickGeo.dispose();

    // Heavy iron cross straps & domed rivets on front face
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.06, 0.056, 0.016, 0.005, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.010, 8, 6);
    for (const [si, sy] of [[1, 0.24], [2, 1.92]]) {
      const strap = makeMesh(`door_iron_strap_${si}`, strapGeo, matIron);
      strap.position.set(L.leafW * 0.5, sy, L.leafD * 0.5 + 0.006);
      doorOff.add(strap);

      for (const [ri, rx] of [[1, 0.12], [2, L.leafW - 0.12]]) {
        const rivet = makeMesh(`door_strap_rivet_${si}_${ri}`, rivetGeo, matBrass);
        rivet.position.set(rx, sy, L.leafD * 0.5 + 0.015);
        doorOff.add(rivet);
      }
    }
    strapGeo.dispose(); rivetGeo.dispose();

    // Hallway bulkhead sconce lamp above lintel
    const sconceBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.14, 0.04, 0.010, 1, 2.6));
    const sconceBack = markNamedPart(makeMesh('hall_sconce_base', sconceBackGeo, matIron));
    sconceBack.position.set(0, L.doorH + 0.28, L.wallD * 0.5 + 0.018);
    animGroup.add(sconceBack);
    sconceBackGeo.dispose();

    const sconceBulbGeo = new THREE.SphereGeometry(0.052, 12, 8);
    const sconceBulb = makeMesh('hall_sconce_bulb', sconceBulbGeo, matGlow, false);
    sconceBulb.scale.set(1.4, 0.85, 0.72);
    sconceBulb.position.set(0, L.doorH + 0.28, L.wallD * 0.5 + 0.044);
    animGroup.add(sconceBulb);
    sconceBulbGeo.dispose();

    const sconceCageGeo = new THREE.TorusGeometry(0.064, 0.008, 6, 14);
    const sconceCage = makeMesh('hall_sconce_cage', sconceCageGeo, matIron);
    sconceCage.scale.set(1.25, 0.82, 1.0);
    sconceCage.position.set(0, L.doorH + 0.28, L.wallD * 0.5 + 0.052);
    animGroup.add(sconceCage);
    sconceCageGeo.dispose();

    // Wall-mounted buzzer / intercom plate on right pier
    const intercomGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.20, 0.032, 0.008, 1, 2.6));
    const intercom = markNamedPart(makeMesh('intercom_box', intercomGeo, matIron));
    intercom.position.set(0.76, 1.32, L.wallD * 0.5 + 0.014);
    animGroup.add(intercom);
    intercomGeo.dispose();

    const buzzerBtnGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.014, 10);
    const buzzerBtn = makeMesh('intercom_call_btn', buzzerBtnGeo, matGlow, false);
    buzzerBtn.rotation.x = Math.PI * 0.5;
    buzzerBtn.position.set(0.76, 1.27, L.wallD * 0.5 + 0.032);
    animGroup.add(buzzerBtn);
    buzzerBtnGeo.dispose();

    const matIntercomDecal = makeCanvasDecal('mat_intercom_grille_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E232A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#8E99A8';
      for (let row = 0; row < 4; row++) {
        ctx2d.fillRect(16, 18 + row * 16, w - 32, 6);
      }
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('BUZZ', w * 0.5, h - 14, w - 20);
    }, { width: 128, height: 128, roughness: 0.35, metalness: 0.28 });

    mountSurfaceDecal('intercom_grille_decal', intercom, matIntercomDecal, [0.088, 0.088], {
      face: '+z',
      offsetUV: [0, 0.032],
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // ---- Standard Modular Sockets & Analytical Colliders ----
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('wall_mount', doorOff, [L.leafW * 0.5, 1.05, L.leafD * 0.5 + 0.008], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_peephole_wall',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(doorOff, {
    name: 'col_peephole_door_leaf',
    type: 'box',
    parentNode: doorOff,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}