// Asset: school_flagpole | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Ceremonial campus flagpole with tiered stone plinth, dedication plaque, optional courtyard planter ring, uplights, and hoistable skinned school flag.

export const meta = {
  id: 'school_flagpole',
  name: 'School Flagpole',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'campus_landmark',
    'hoistable_flag',
    'night_illuminated',
    'customizable_colorway'
  ],
  sceneTags: ['school', 'campus', 'flagpole', 'flag', 'courtyard', 'public_fixture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front courtyard approach facing the dedication plaque',
    plinth_display_l: 'Left plinth ledge for ceremonial wreaths or potted plants',
    plinth_display_r: 'Right plinth ledge for ceremonial wreaths or potted plants'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'academy_crimson',
      options: ['academy_crimson', 'royal_blue_crest', 'emerald_collegiate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 4.6,
      min: 3.4,
      max: 5.8,
      step: 0.2
    },
    hasPlanterRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    flagRaise: {
      type: 'number',
      group: 'state',
      default: 1.0,
      min: 0.2,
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
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Academy Courtyard Hero',
      values: {
        colorway: 'academy_crimson',
        accentColor: '',
        poleHeight: 4.6,
        hasPlanterRing: true,
        flagRaise: 1.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Minimal Plinth',
      values: {
        colorway: 'royal_blue_crest',
        accentColor: '',
        poleHeight: 3.4,
        hasPlanterRing: false,
        flagRaise: 0.8,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Ceremonial Mast',
      values: {
        colorway: 'emerald_collegiate',
        accentColor: '',
        poleHeight: 5.8,
        hasPlanterRing: true,
        flagRaise: 1.0,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Evening Half-Staff Tribute',
      values: {
        colorway: 'academy_crimson',
        accentColor: '#FF9E2C',
        poleHeight: 4.8,
        hasPlanterRing: true,
        flagRaise: 0.5,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Clean Plaza Flagpole',
      values: {
        colorway: 'royal_blue_crest',
        accentColor: '#00E5FF',
        poleHeight: 4.2,
        hasPlanterRing: false,
        flagRaise: 1.0,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'school_courtyard_bench',
    'campus_notice_board',
    'school_entrance_arch',
    'trophy_display_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['academy_crimson', 'royal_blue_crest', 'emerald_collegiate'], 'academy_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 3.4, 5.8, 4.6);
  const hasPlanterRing = options.hasPlanterRing !== undefined ? Boolean(options.hasPlanterRing) : true;
  const flagRaise = clamp(options.flagRaise, 0.2, 1.0, 1.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    poleHeight,
    hasPlanterRing,
    flagRaise,
    nightMode,
    scale: scaleVal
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
    academy_crimson: {
      stone: '#C8C3B8',
      stoneDark: '#8A857C',
      pole: '#DCE4EC',
      brass: '#D8A648',
      iron: '#3A414A',
      flag: '#B82E3D',
      flagStripe: '#F6E7C8',
      foliage: '#4C9A46',
      flower: '#F26B5B',
      glow: '#FF9E2C'
    },
    royal_blue_crest: {
      stone: '#CFD4DC',
      stoneDark: '#7F8896',
      pole: '#E2E9F0',
      brass: '#E0B454',
      iron: '#323A46',
      flag: '#2558B0',
      flagStripe: '#FFF6E5',
      foliage: '#3F8E52',
      flower: '#FFD166',
      glow: '#FFCC66'
    },
    emerald_collegiate: {
      stone: '#C6C8BD',
      stoneDark: '#7A8076',
      pole: '#D4DEE6',
      brass: '#D4A24C',
      iron: '#343D3A',
      flag: '#2B7A52',
      flagStripe: '#F5E4B8',
      foliage: '#56A846',
      flower: '#FF8A80',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.academy_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const lowerW = 1.18 * S;
  const lowerH = 0.16 * S;
  const upperW = 0.82 * S;
  const upperH = 0.44 * S;
  const capW = 0.90 * S;
  const capH = 0.08 * S;
  const plinthTopY = lowerH + upperH + capH;
  const mastBaseY = plinthTopY - 0.015 * S;
  const mastH = Math.max(2.6 * S, poleHeight * S - plinthTopY);
  const mastTopY = mastBaseY + mastH;
  const rPoleBase = 0.068 * S;
  const rPoleTip = 0.036 * S;
  const rFinial = 0.088 * S;
  const flagW = 1.18 * S;
  const flagH = 0.72 * S;
  const flagMaxY = mastTopY - flagH * 0.5 - 0.12 * S;
  const hoistTravel = Math.max(0.85 * S, mastH * 0.44);
  const cleatY = plinthTopY + 0.74 * S;
  const planterOuterW = 1.72 * S;
  const planterH = 0.24 * S;

  const L = strictLayout({
    S,
    lowerW,
    lowerH,
    upperW,
    upperH,
    capW,
    capH,
    plinthTopY,
    mastBaseY,
    mastH,
    mastTopY,
    rPoleBase,
    rPoleTip,
    rFinial,
    flagW,
    flagH,
    flagMaxY,
    hoistTravel,
    cleatY,
    planterOuterW,
    planterH
  });

  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_plinth_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matSoil = makeMat('mat_planter_soil', 'stone_mineral', {
    color: '#5C4634',
    roughness: 0.92,
    metalness: 0.0
  });
  const matPole = makeMat('mat_pole_metal', 'metal_hardware', {
    color: pal.pole,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matRope = makeMat('mat_halyard_rope', 'cloth_accent', {
    color: '#E9DFC8',
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'cloth'
  });
  const matFoliage = makeMat('mat_planter_foliage', 'primary_surface', {
    color: pal.foliage,
    roughness: 0.78,
    metalness: 0.02
  });
  const matFlower = makeMat('mat_planter_flower', 'cloth_accent', {
    color: pal.flower,
    roughness: 0.62,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_uplight_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matFlag = makeCanvasDecal('mat_flag_cloth', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.flag;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = pal.flagStripe;
    ctx2d.fillRect(0, h * 0.14, w, h * 0.10);
    ctx2d.fillRect(0, h * 0.76, w, h * 0.10);

    ctx2d.fillStyle = '#F2E7D0';
    ctx2d.fillRect(0, 0, w * 0.06, h);

    const cx = w * 0.44;
    const cy = h * 0.50;
    const sw = h * 0.36;
    const sh = h * 0.44;
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - sw * 0.5, cy - sh * 0.46);
    ctx2d.lineTo(cx + sw * 0.5, cy - sh * 0.46);
    ctx2d.lineTo(cx + sw * 0.46, cy + sh * 0.12);
    ctx2d.lineTo(cx, cy + sh * 0.52);
    ctx2d.lineTo(cx - sw * 0.46, cy + sh * 0.12);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.flag;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - sw * 0.36, cy - sh * 0.34);
    ctx2d.lineTo(cx + sw * 0.36, cy - sh * 0.34);
    ctx2d.lineTo(cx + sw * 0.33, cy + sh * 0.08);
    ctx2d.lineTo(cx, cy + sh * 0.38);
    ctx2d.lineTo(cx - sw * 0.33, cy + sh * 0.08);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.flagStripe;
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? sh * 0.22 : sh * 0.095;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.80,
    metalness: 0.02
  });

  const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#382B1C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B454';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#B88934';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = '#F2CA6B';
    ctx2d.font = 'bold 44px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ACADEMY', w * 0.5, h * 0.40, w - 96);

    ctx2d.fillStyle = '#E6D6B0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('EST. 1968', w * 0.5, h * 0.68, w - 120);
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.30,
    metalness: 0.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.academy_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_plinth_stone_dark) matByName.mat_plinth_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_pole_metal) matByName.mat_pole_metal.color.set(p.pole);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_planter_foliage) matByName.mat_planter_foliage.color.set(p.foliage);
    if (matByName.mat_planter_flower) matByName.mat_planter_flower.color.set(p.flower);
    if (matByName.mat_uplight_glow) {
      matByName.mat_uplight_glow.color.set(gHex);
      setDayEmissive(matByName.mat_uplight_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_uplight_glow, gHex, 1.55);
    }
  });

  // 1. Tiered Architectural Stone Plinth
  const plinthLowerGeo = makeRoundedBox(L.lowerW, L.lowerH, L.lowerW, 0.022 * S, 2, 2.5, 0.96);
  const plinthLower = markNamedPart(makeMesh('plinth_lower', plinthLowerGeo, matStoneDark));
  plinthLower.position.set(0, L.lowerH * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = makeRoundedBox(L.upperW, L.upperH, L.upperW, 0.020 * S, 2, 2.4, 0.94);
  const plinthUpper = markNamedPart(makeMesh('plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.lowerH + L.upperH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capW, 0.018 * S, 2, 2.5, 1.03));
  const plinthCap = markNamedPart(makeMesh('plinth_cap', plinthCapGeo, matStoneDark));
  plinthCap.position.set(0, L.lowerH + L.upperH + L.capH * 0.5 - 0.012 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  // Front Dedication Plaque (+Z)
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, 0.028 * S, 0.008 * S, 2, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('plaque_frame', plaqueFrameGeo, matBrass));
  mountOnBounds(plaqueFrame, plinthUpper, '+z', 0.006 * S, [0, 0.01 * S, 0], animGroup);
  plaqueFrameGeo.dispose();

  mountSurfaceDecal('plaque_decal', plaqueFrame, matPlaqueDecal, [0.40 * S, 0.19 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`plaque_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(
        plaqueFrame.position.x + sx * 0.205 * S,
        plaqueFrame.position.y + sy * 0.095 * S,
        plaqueFrame.position.z + 0.014 * S
      );
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // Back Service Hatch (-Z) & Side Relief Panels (±X)
  const rearHatchGeo = makeRecessedPanel(0.32 * S, 0.24 * S, 0.036 * S, 0.026 * S, 0.018 * S, 0.006 * S);
  const rearHatch = markNamedPart(makeMesh('rear_service_hatch', rearHatchGeo, matIron));
  rearHatch.rotation.y = Math.PI;
  rearHatch.position.set(0, L.lowerH + L.upperH * 0.48, -L.upperW * 0.5 - 0.004 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const hatchKnobGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.016 * S], [0.010 * S, 0.022 * S], [0, 0.022 * S]], 8);
  const hatchKnob = makeMesh('rear_hatch_knob', hatchKnobGeo, matBrass);
  hatchKnob.rotation.x = -Math.PI * 0.5;
  hatchKnob.position.set(0.09 * S, L.lowerH + L.upperH * 0.48, -L.upperW * 0.5 - 0.016 * S);
  animGroup.add(hatchKnob);
  hatchKnobGeo.dispose();

  const sidePanelGeo = makeRecessedPanel(0.032 * S, 0.22 * S, 0.38 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: '+x' });
  const sidePanelL = makeMesh('plinth_panel_l', sidePanelGeo, matStoneDark);
  sidePanelL.position.set(L.upperW * 0.5 - 0.004 * S, L.lowerH + L.upperH * 0.50, 0);
  animGroup.add(sidePanelL);
  sidePanelGeo.dispose();

  const sidePanelRGeo = makeRecessedPanel(0.032 * S, 0.22 * S, 0.38 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: '-x' });
  const sidePanelR = makeMesh('plinth_panel_r', sidePanelRGeo, matStoneDark);
  sidePanelR.position.set(-L.upperW * 0.5 + 0.004 * S, L.lowerH + L.upperH * 0.50, 0);
  animGroup.add(sidePanelR);
  sidePanelRGeo.dispose();

  // 2. Optional Courtyard Planter Ring & Uplights
  if (hasPlanterRing) {
    const curbThick = 0.14 * S;
    const curbSpan = L.planterOuterW;
    const curbInnerSpan = curbSpan - curbThick * 2;
    const curbFBGeo = makeRoundedBox(curbSpan, L.planterH, curbThick, 0.018 * S, 2, 2.5);
    const curbLRGeo = makeRoundedBox(curbThick, L.planterH, curbInnerSpan - 0.012 * S, 0.018 * S, 2, 2.5);

    const curbF = markNamedPart(makeMesh('planter_curb_f', curbFBGeo, matStone));
    curbF.position.set(0, L.planterH * 0.5, curbSpan * 0.5 - curbThick * 0.5);
    const curbB = makeMesh('planter_curb_b', curbFBGeo, matStone);
    curbB.position.set(0, L.planterH * 0.5, -curbSpan * 0.5 + curbThick * 0.5);
    const curbL = makeMesh('planter_curb_l', curbLRGeo, matStone);
    curbL.position.set(curbSpan * 0.5 - curbThick * 0.5, L.planterH * 0.5, 0);
    const curbR = makeMesh('planter_curb_r', curbLRGeo, matStone);
    curbR.position.set(-curbSpan * 0.5 + curbThick * 0.5, L.planterH * 0.5, 0);
    animGroup.add(curbF, curbB, curbL, curbR);
    curbFBGeo.dispose();
    curbLRGeo.dispose();

    const soilGeo = makeRoundedBox(curbInnerSpan + 0.02 * S, L.planterH * 0.68, curbInnerSpan + 0.02 * S, 0.010 * S, 1, 2.6);
    const soilMesh = markNamedPart(makeMesh('planter_soil', soilGeo, matSoil));
    soilMesh.position.set(0, L.planterH * 0.34, 0);
    animGroup.add(soilMesh);
    soilGeo.dispose();

    const bushCoords = [
      [0.64, 0.64, 0.18], [-0.64, 0.64, 0.17], [0.64, -0.64, 0.19], [-0.64, -0.64, 0.17],
      [0.67, 0.06, 0.15], [-0.67, -0.05, 0.16], [0.08, -0.67, 0.16], [-0.14, 0.67, 0.14]
    ];
    for (let i = 0; i < bushCoords.length; i++) {
      const [bx, bz, rBush] = bushCoords[i];
      const bGeo = makeSmoothBlob(rBush * S, {
        wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.08, scaleY: 0.88, scaleZ: 1.05, seed: 11 + i * 7
      });
      const bush = makeMesh(`planter_bush_${i + 1}`, bGeo, matFoliage);
      bush.position.set(bx * S, L.planterH * 0.72 + rBush * 0.42 * S, bz * S);
      bush.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
      animGroup.add(bush);
      bGeo.dispose();
    }

    const flowerGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 4.0, scaleY: 0.72, seed: 31 });
    const flowerCoords = [[0.56, 0.70], [-0.56, 0.70], [0.70, -0.52], [-0.70, -0.52]];
    for (let i = 0; i < flowerCoords.length; i++) {
      const [fx, fz] = flowerCoords[i];
      const fl = makeMesh(`planter_flower_${i + 1}`, flowerGeo, matFlower);
      fl.position.set(fx * S, L.planterH * 0.92 + 0.06 * S, fz * S);
      animGroup.add(fl);
    }
    flowerGeo.dispose();

    // Twin Brass Courtyard Uplights aimed toward the mast
    const lampBodyGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.056 * S, 0.03 * S], [0.044 * S, 0.12 * S], [0.056 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    const lampLensGeo = new THREE.SphereGeometry(0.040 * S, 10, 8);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const ux = sgn * 0.56 * S;
      const uz = 0.56 * S;
      const housing = markNamedPart(makeMesh(`uplight_housing_${tag}`, lampBodyGeo, matIron));
      housing.position.set(ux, L.planterH * 0.62, uz);
      housing.rotation.set(-0.32, sgn * -0.55, 0);
      const lens = makeMesh(`uplight_lens_${tag}`, lampLensGeo, matGlow, false);
      lens.position.set(ux - sgn * 0.025 * S, L.planterH * 0.62 + 0.135 * S, uz - 0.038 * S);
      animGroup.add(housing, lens);
    }
    lampBodyGeo.dispose();
    lampLensGeo.dispose();
  } else {
    // Compact plinth corner uplight pucks so nightMode always illuminates cleanly
    const puckGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.042 * S, 0.045 * S], [0, 0.045 * S]], 10);
    const lensGeo = new THREE.SphereGeometry(0.030 * S, 8, 6);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const px = sgn * (L.lowerW * 0.5 - 0.10 * S);
      const pz = L.lowerW * 0.5 - 0.10 * S;
      const puck = makeMesh(`plinth_uplight_${tag}`, puckGeo, matIron);
      puck.position.set(px, L.lowerH - 0.008 * S, pz);
      const lens = makeMesh(`plinth_uplight_lens_${tag}`, lensGeo, matGlow, false);
      lens.position.set(px, L.lowerH + 0.036 * S, pz);
      animGroup.add(puck, lens);
    }
    puckGeo.dispose();
    lensGeo.dispose();
  }

  // 3. Tapered Flagpole Mast, Collar, Cleat, Halyard & Golden Finial
  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.165 * S, 0],
    [0.165 * S, 0.045 * S],
    [0.128 * S, 0.085 * S],
    [0.112 * S, 0.155 * S],
    [0.082 * S, 0.215 * S],
    [0, 0.215 * S]
  ], 16);
  const baseCollar = markNamedPart(makeMesh('pole_base_collar', collarGeo, matBrass));
  baseCollar.position.set(0, L.plinthTopY - 0.018 * S, 0);
  animGroup.add(baseCollar);
  collarGeo.dispose();

  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBase, 0],
    [L.rPoleBase * 0.88, L.mastH * 0.35],
    [L.rPoleTip * 1.18, L.mastH * 0.72],
    [L.rPoleTip, L.mastH],
    [0, L.mastH]
  ], 16);
  const mastMesh = markNamedPart(makeMesh('pole_mast', mastGeo, matPole));
  mastMesh.position.set(0, L.mastBaseY, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rPoleBase * 0.94, 0.012 * S, 8, 16);
  const lowRing = makeMesh('pole_ring_low', ringGeo, matBrass);
  lowRing.rotation.x = Math.PI * 0.5;
  lowRing.position.set(0, L.mastBaseY + L.mastH * 0.26, 0);
  const midRingGeo = new THREE.TorusGeometry(L.rPoleBase * 0.76, 0.011 * S, 8, 16);
  const midRing = makeMesh('pole_ring_mid', midRingGeo, matBrass);
  midRing.rotation.x = Math.PI * 0.5;
  midRing.position.set(0, L.mastBaseY + L.mastH * 0.58, 0);
  animGroup.add(lowRing, midRing);
  ringGeo.dispose();
  midRingGeo.dispose();

  // Halyard Cleat & Coiled Rope (mounted on +X/+Z side for asymmetric focal detail)
  const cleatX = L.rPoleBase * 0.92;
  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.14 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  const cleatBase = markNamedPart(makeMesh('halyard_cleat_base', cleatBaseGeo, matBrass));
  cleatBase.position.set(cleatX + 0.008 * S, L.cleatY, 0);
  animGroup.add(cleatBase);
  cleatBaseGeo.dispose();

  const cleatHornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.016 * S, -0.095 * S], [0.022 * S, -0.075 * S], [0.018 * S, -0.018 * S],
    [0.018 * S, 0.018 * S], [0.022 * S, 0.075 * S], [-0.016 * S, 0.095 * S],
    [-0.024 * S, 0.068 * S], [-0.010 * S, 0.014 * S], [-0.010 * S, -0.014 * S], [-0.024 * S, -0.068 * S]
  ], 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const cleatHorns = makeMesh('halyard_cleat_horns', cleatHornGeo, matBrass);
  cleatHorns.position.set(cleatX + 0.036 * S, L.cleatY, 0);
  animGroup.add(cleatHorns);
  cleatHornGeo.dispose();

  const coilPts = [
    [cleatX + 0.032 * S, L.cleatY + 0.055 * S, 0.016 * S],
    [cleatX + 0.044 * S, L.cleatY, 0.020 * S],
    [cleatX + 0.032 * S, L.cleatY - 0.055 * S, 0.014 * S],
    [cleatX + 0.022 * S, L.cleatY - 0.055 * S, -0.014 * S],
    [cleatX + 0.040 * S, L.cleatY, -0.018 * S],
    [cleatX + 0.024 * S, L.cleatY + 0.055 * S, -0.014 * S]
  ];
  const coilGeo = makeTaperedTube(coilPts, 0.010 * S, 18, 8, { closed: true });
  const ropeCoil = makeMesh('halyard_rope_coil', coilGeo, matRope);
  animGroup.add(ropeCoil);
  coilGeo.dispose();

  // Pulley Truck & Golden Orb Finial at Mast Top
  const truckGeo = makeLatheProfile([
    [0, 0], [L.rPoleTip * 1.45, 0], [L.rPoleTip * 1.65, 0.04 * S], [L.rPoleTip * 1.15, 0.09 * S], [0, 0.09 * S]
  ], 14);
  const truckMesh = markNamedPart(makeMesh('pole_pulley_truck', truckGeo, matIron));
  truckMesh.position.set(0, L.mastTopY - 0.02 * S, 0);
  animGroup.add(truckMesh);
  truckGeo.dispose();

  const pulleyWheelGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 12);
  const pulleyWheel = makeMesh('pole_pulley_wheel', pulleyWheelGeo, matBrass);
  pulleyWheel.position.set(L.rPoleTip + 0.028 * S, L.mastTopY + 0.02 * S, 0);
  animGroup.add(pulleyWheel);
  pulleyWheelGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.022 * S, 0.045 * S],
    [L.rFinial * 0.72, 0.085 * S],
    [L.rFinial, 0.135 * S],
    [L.rFinial * 0.78, 0.185 * S],
    [0.026 * S, 0.220 * S],
    [0.008 * S, 0.265 * S],
    [0, 0.278 * S]
  ], 16);
  const finialMesh = markNamedPart(makeMesh('pole_finial_orb', finialGeo, matBrass));
  finialMesh.position.set(0, L.mastTopY + 0.055 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // Taut Halyard Lines connecting Pulley Truck to Cleat
  makeStrutBetween(
    'halyard_line_outer',
    [L.rPoleTip + 0.044 * S, L.mastTopY + 0.015 * S, 0.008 * S],
    [cleatX + 0.036 * S, L.cleatY + 0.04 * S, 0.012 * S],
    0.007 * S,
    matRope,
    { parent: animGroup, embed: 0.010 * S }
  );
  makeStrutBetween(
    'halyard_line_inner',
    [L.rPoleTip + 0.026 * S, L.mastTopY + 0.015 * S, -0.008 * S],
    [cleatX + 0.026 * S, L.cleatY + 0.04 * S, -0.012 * S],
    0.007 * S,
    matRope,
    { parent: animGroup, embed: 0.010 * S }
  );

  // 4. Hoistable Skinned School Flag (prismatic_slide + 3-bone cloth chain)
  const dropMeters = (1.0 - flagRaise) * L.hoistTravel;
  const flagHoistPivot = markNamedPart(mountPivotAtLocal('flag_hoist_pivot', animGroup, [0, L.flagMaxY, 0], {
    role: 'flag_hoist',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.hoistTravel, 0] },
    defaultOpenRatio: 1.0 - flagRaise
  }));
  const hoistOffset = makeOffsetGroup(flagHoistPivot, 'flag_hoist_offset', { pos: [0, -dropMeters, 0] });

  const snapRingGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 8, 12);
  for (const [rIdx, ry] of [[1, L.flagH * 0.42], [2, -L.flagH * 0.42]]) {
    const snapRing = makeMesh(`flag_snap_ring_${rIdx}`, snapRingGeo, matBrass);
    snapRing.position.set(L.rPoleTip + 0.036 * S, ry, 0);
    hoistOffset.add(snapRing);
  }
  snapRingGeo.dispose();

  const flagGeo = makeSubdividedSheet(L.flagW, L.flagH, 0.014 * S, {
    segX: 12,
    segY: 6,
    topWidthRatio: 1.0,
    bottomWidthRatio: 1.0,
    curveZ: 0.075 * S,
    pleatAmp: 0.042 * S,
    pleatCount: 2.5,
    centered: true
  });
  flagGeo.translate(L.flagW * 0.5 + L.rPoleTip + 0.046 * S, 0, 0);

  const flagRig = bindAutoSkinByAxis('flag_cloth', flagGeo, matFlag, {
    boneCount: 3,
    bonePrefix: 'flag_',
    axis: 'x',
    invert: false,
    pinRoot: true,
    parent: hoistOffset
  });
  markNamedPart(flagRig.mesh);
  flagGeo.dispose();

  // Sockets & Analytical Colliders
  const frontZ = hasPlanterRing ? L.planterOuterW * 0.5 + 0.18 * S : L.lowerW * 0.5 + 0.18 * S;
  addSocket('front_entry', animGroup, [0, 0, frontZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('plinth_display_l', animGroup, [L.capW * 0.34, L.plinthTopY, L.capW * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('plinth_display_r', animGroup, [-L.capW * 0.34, L.plinthTopY, L.capW * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthLower, plinthUpper, plinthCap], {
    name: 'col_flagpole_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(mastMesh, {
    name: 'col_flagpole_mast',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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