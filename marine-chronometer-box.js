// Asset: marine_chronometer_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Hinged mahogany & brass marine chronometer case with dual-axis gimbaled timepiece,
// 512px Roman dial decal, domed crystal, rear barrel hinges, and optional brass winding key & gimbal lock.

export const meta = {
  id: 'marine_chronometer_box',
  name: 'Marine Chronometer Box',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'openable_container', 'precision_instrument', 'customizable_colorway'],
  sceneTags: ['chronometer', 'nautical', 'brass', 'retro_tech', 'instrument', 'timepiece', 'box'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside velvet-lined chronometer cavity for small relics, keys, or status VFX',
    top_stack: 'Top center of the hinged case lid for stacking compasses, maps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'admiralty_teak', 'obsidian_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.64,
      step: 0.02
    },
    hasWindingKey: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Mahogany Chronometer',
      values: { colorway: 'royal_mahogany', accentColor: '', boxWidth: 0.52, hasWindingKey: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Case',
      values: { colorway: 'admiralty_teak', accentColor: '', boxWidth: 0.42, hasWindingKey: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Admiralty Chronometer',
      values: { colorway: 'royal_mahogany', accentColor: '#FF9E2C', boxWidth: 0.64, hasWindingKey: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Radium Night Watch',
      values: { colorway: 'obsidian_brass', accentColor: '#00E5FF', boxWidth: 0.54, hasWindingKey: true, openAmount: 0.80, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Field Teak Case',
      values: { colorway: 'admiralty_teak', accentColor: '#3FB950', boxWidth: 0.58, hasWindingKey: false, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_maritime_sextant',
    'antique_ship_compass',
    'nautical_chart_table',
    'vintage_oil_binnacle_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'admiralty_teak', 'obsidian_brass'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.42, 0.64, 0.52);
  const hasWindingKey = options.hasWindingKey !== undefined ? Boolean(options.hasWindingKey) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasWindingKey, openAmount, nightMode, scale: scaleVal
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
    royal_mahogany: { wood: '#6E3622', woodTrim: '#4E2416', brass: '#D8A648', darkMetal: '#343B44', velvet: '#1F4B3C', blued: '#284B7A', lume: '#FF9E2C' },
    admiralty_teak: { wood: '#9C6B3F', woodTrim: '#6E4726', brass: '#E2B658', darkMetal: '#3E4652', velvet: '#6B2430', blued: '#243F68', lume: '#3FB950' },
    obsidian_brass: { wood: '#2E323A', woodTrim: '#1F232A', brass: '#CFA04A', darkMetal: '#4B5563', velvet: '#1D2D4C', blued: '#3A74B8', lume: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const lumeHex = resolveHex(accentColor, pal.lume);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseD = boxWidth * 0.88 * S;
  const baseH = 0.22 * S;
  const footH = 0.024 * S;
  const wallThick = 0.038 * S;
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const minInner = Math.min(innerW, innerD);
  const cavityFloorY = footH + baseH * 0.24;
  const lidH = 0.088 * S;
  const lidRecess = lidH * 0.68;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const gimbalY = lidHingeY - 0.044 * S;
  const rGimbal = minInner * 0.375;
  const rGimbalTube = 0.010 * S;
  const rBowl = rGimbal - rGimbalTube - 0.014 * S;
  const rDial = rBowl * 0.84;
  const bowlDepth = 0.062 * S;
  const rRivet = 0.0075 * S;
  const rHandle = 0.036 * S;
  const cornerW = 0.034 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, wallThick, innerW, innerD, minInner,
    cavityFloorY, lidH, lidRecess, lidHingeY, lidHingeZ, gimbalY,
    rGimbal, rGimbalTube, rBowl, rDial, bowlDepth, rRivet, rHandle, cornerW,
    smoothness, hasWindingKey
  });

  const matWood = makeMat('mat_chrono_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWoodDark = makeMat('mat_chrono_wood_trim', 'wood_natural', {
    color: pal.woodTrim, roughness: 0.76, metalness: 0.02
  });
  const matVelvet = makeMat('mat_chrono_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_chrono_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_chrono_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBluedSteel = makeMat('mat_chrono_blued_steel', 'metal_hardware', {
    color: pal.blued, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
  });
  const matLume = makeMat('mat_chrono_lume', 'emissive_core', {
    color: lumeHex, roughness: 0.14, metalness: 0.10,
    emissive: lumeHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: lumeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lumeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_chrono_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });

  const matDialDecal = makeCanvasDecal('mat_chrono_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    ctx2d.fillStyle = '#FAF3E0';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2B2620';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      const r0 = rOuter * (isHour ? 0.84 : 0.88);
      const r1 = rOuter * 0.94;
      ctx2d.strokeStyle = '#1E1B18';
      ctx2d.lineWidth = isHour ? 5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }

    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = '#1A1815';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const rn = rOuter * 0.69;
      ctx2d.fillText(numerals[i], cx + Math.cos(ang) * rn, cy + Math.sin(ang) * rn, 52);
    }

    const drawSubdial = (sx, sy, sr, label, ticks) => {
      ctx2d.fillStyle = '#F2E7CC';
      ctx2d.beginPath();
      ctx2d.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#332C24';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();
      for (let t = 0; t < ticks; t++) {
        const a = (t / ticks) * Math.PI * 2 - Math.PI * 0.5;
        ctx2d.beginPath();
        ctx2d.moveTo(sx + Math.cos(a) * sr * 0.78, sy + Math.sin(a) * sr * 0.78);
        ctx2d.lineTo(sx + Math.cos(a) * sr * 0.96, sy + Math.sin(a) * sr * 0.96);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#2B2620';
      ctx2d.font = 'bold 16px Georgia, serif';
      ctx2d.fillText(label, sx, sy + sr * 0.36, sr * 1.4);
      ctx2d.strokeStyle = '#1E3A68';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(sx, sy);
      ctx2d.lineTo(sx + sr * 0.55, sy - sr * 0.35);
      ctx2d.stroke();
    };
    drawSubdial(cx, cy - rOuter * 0.33, rOuter * 0.17, 'UP / DN', 12);
    drawSubdial(cx, cy + rOuter * 0.34, rOuter * 0.19, '60 SEC', 12);

    ctx2d.fillStyle = '#3A3024';
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.fillText('ROYAL OBSERVATORY', cx, cy - rOuter * 0.08, rOuter * 0.9);
    ctx2d.font = '15px Georgia, serif';
    ctx2d.fillText('NO. 1842 · LONDON', cx, cy + rOuter * 0.08, rOuter * 0.85);
  }, {
    width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.05,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: lumeHex, nightEmissiveIntensity: 0.22, nightUseAccent: true
  });

  const matNameplateDecal = makeCanvasDecal('mat_chrono_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B88934';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A3210';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B1D0A';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MARINE CHRONOMETER', w * 0.5, h * 0.40, w - 36);
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.fillText('NO. 1842 · MK IV', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.45 });

  const matCertDecal = makeCanvasDecal('mat_chrono_cert_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EAD2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A5424';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#C49A45';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#2A1E12';
    ctx2d.font = 'bold 22px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RATE CERTIFICATE', w * 0.5, h * 0.28, w - 48);
    ctx2d.font = '15px Georgia, serif';
    ctx2d.fillText('DAILY GAIN: +0.12 SEC', w * 0.5, h * 0.54, w - 48);
    ctx2d.fillText('COMPENSATED BALANCE · 56 HR', w * 0.5, h * 0.74, w - 48);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const lHex = rHex(applied.accentColor, p.lume);
    if (matByName.mat_chrono_wood) matByName.mat_chrono_wood.color.set(p.wood);
    if (matByName.mat_chrono_wood_trim) matByName.mat_chrono_wood_trim.color.set(p.woodTrim);
    if (matByName.mat_chrono_velvet) matByName.mat_chrono_velvet.color.set(p.velvet);
    if (matByName.mat_chrono_brass) matByName.mat_chrono_brass.color.set(p.brass);
    if (matByName.mat_chrono_dark_metal) matByName.mat_chrono_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_chrono_blued_steel) matByName.mat_chrono_blued_steel.color.set(p.blued);
    if (matByName.mat_chrono_lume) {
      matByName.mat_chrono_lume.color.set(lHex);
      setDayEmissive(matByName.mat_chrono_lume, lHex, 0.16);
      setNightEmissive(matByName.mat_chrono_lume, lHex, 1.45);
    }
    if (matByName.mat_chrono_dial_decal) {
      setDayEmissive(matByName.mat_chrono_dial_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_chrono_dial_decal, lHex, 0.22);
    }
  });

  // 1. Hollow Case Base + Recessed Velvet Cushion
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.baseH * 0.76, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chronometer_case_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.016 * S, 0.022 * S, L.baseD + 0.016 * S, 0.008 * S, 2, L.smoothness));
  const plinthMesh = makeMesh('case_base_plinth', plinthGeo, matWoodDark);
  plinthMesh.position.set(0, L.footH + 0.011 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const velvetGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.018 * S, L.innerD - 0.008 * S, 0.006 * S, 1, 2.2);
  const velvetMesh = markNamedPart(makeMesh('case_velvet_lining', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + 0.008 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  // 2. Corner Feet, Brass Corner Protectors, Rivets & Side Carry Handles
  const footGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.032 * S, L.footH * 0.45], [0.034 * S, L.footH], [0, L.footH]
  ], lodSeg(14, 10));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerW, L.baseH * 0.42, L.cornerW, 0.007 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`case_foot_${tag}`, footGeo, matDarkMetal);
      foot.position.set(sx * (L.baseW * 0.5 - 0.044 * S), 0, sz * (L.baseD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const bracketBot = makeMesh(`case_corner_bot_${tag}`, cornerBracketGeo, matBrass);
      bracketBot.position.set(sx * (L.baseW * 0.5 - L.cornerW * 0.34), L.footH + L.baseH * 0.24, sz * (L.baseD * 0.5 - L.cornerW * 0.34));
      animGroup.add(bracketBot);

      const rivetF = makeMesh(`case_rivet_${tag}`, rivetGeo, matBrass);
      rivetF.position.set(sx * (L.baseW * 0.5 - L.cornerW * 0.32), L.footH + L.baseH * 0.34, sz * (L.baseD * 0.5 + 0.007 * S));
      animGroup.add(rivetF);
    }

    const sideTag = sx > 0 ? 'l' : 'r';
    const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.068 * S, 0.11 * S, 0.004 * S, 1, 2.8));
    const handlePlate = makeMesh(`case_handle_plate_${sideTag}`, handlePlateGeo, matBrass);
    handlePlate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(handlePlate);
    handlePlateGeo.dispose();

    const handleBailGeo = new THREE.TorusGeometry(L.rHandle, 0.0075 * S, 8, lodSeg(16, 12), Math.PI);
    const handleBail = makeMesh(`case_handle_bail_${sideTag}`, handleBailGeo, matBrass);
    handleBail.rotation.set(Math.PI, Math.PI * 0.5, 0);
    handleBail.position.set(sx * (L.baseW * 0.5 + 0.012 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(handleBail);
    handleBailGeo.dispose();
  }
  footGeo.dispose();
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  // 3. Front Brass Escutcheon, Push-Button Clasp & Nameplate Decal
  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.032 * S], [0.044 * S, 0.032 * S], [0.036 * S, -0.036 * S], [0, -0.052 * S], [-0.036 * S, -0.036 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const escMesh = markNamedPart(makeMesh('case_lock_escutcheon', escGeo, matBrass));
  escMesh.position.set(0, L.lidHingeY - 0.042 * S, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(escMesh);
  escGeo.dispose();

  const claspBtnGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.010 * S], [0.011 * S, 0.015 * S], [0, 0.015 * S]
  ], lodSeg(14, 10));
  const claspBtn = makeMesh('case_clasp_button', claspBtnGeo, matLume, false);
  claspBtn.rotation.x = Math.PI * 0.5;
  claspBtn.position.set(0, L.lidHingeY - 0.036 * S, L.baseD * 0.5 + 0.009 * S);
  animGroup.add(claspBtn);
  claspBtnGeo.dispose();

  mountSurfaceDecal('case_front_nameplate', baseMesh, matNameplateDecal, [0.16 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0, -0.048 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Rear Brass Barrel Hinges & Back Serial Plate (Back-3/4 Detail)
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.046 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.058 * S, lodSeg(10, 8));
  for (const [idx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const hPlate = makeMesh(`rear_hinge_plate_${idx}`, hingePlateGeo, matBrass);
    hPlate.position.set(hx, L.lidHingeY - 0.024 * S, L.lidHingeZ - 0.002 * S);
    animGroup.add(hPlate);

    const hBarrel = makeMesh(`rear_hinge_knuckle_${idx}`, hingeBarrelGeo, matBrass);
    hBarrel.rotation.z = Math.PI * 0.5;
    hBarrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(hBarrel);
  }
  hingePlateGeo.dispose();
  hingeBarrelGeo.dispose();

  // 5. Dual-Axis Gimbal Suspension & Marine Chronometer Instrument
  const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.028 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const trunnion = makeMesh(`gimbal_trunnion_${sx > 0 ? 'l' : 'r'}`, trunnionGeo, matBrass);
    trunnion.position.set(sx * (L.innerW * 0.5 - 0.006 * S), L.gimbalY, 0);
    animGroup.add(trunnion);
    makeStrutBetween(`gimbal_axis_pin_${sx > 0 ? 'l' : 'r'}`, [sx * (L.innerW * 0.5 - 0.004 * S), L.gimbalY, 0], [sx * L.rGimbal, L.gimbalY, 0], 0.0065 * S, matBrass, { embed: 0.008 * S, parent: animGroup });
  }
  trunnionGeo.dispose();

  const gimbalRingPivot = markNamedPart(mountPivotAtLocal('gimbal_ring_pivot', animGroup, [0, L.gimbalY, 0], {
    role: 'gimbal_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-26, 26] }
  }));

  const gimbalRingGeo = new THREE.TorusGeometry(L.rGimbal, L.rGimbalTube, lodSeg(12, 8), lodSeg(32, 20));
  const gimbalRingMesh = markNamedPart(makeMesh('chronometer_gimbal_ring', gimbalRingGeo, matBrass));
  gimbalRingMesh.rotation.x = Math.PI * 0.5;
  gimbalRingPivot.add(gimbalRingMesh);
  gimbalRingGeo.dispose();

  for (const sz of [-1, 1]) {
    makeStrutBetween(`gimbal_inner_pin_${sz > 0 ? 'f' : 'b'}`, [0, 0, sz * L.rGimbal], [0, 0, sz * L.rBowl], 0.006 * S, matBrass, { embed: 0.008 * S, parent: gimbalRingPivot });
  }

  const bowlPivot = markNamedPart(mountPivotAtLocal('chronometer_bowl_pivot', gimbalRingPivot, [0, 0, 0], {
    role: 'gimbal_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-26, 26] }
  }));

  const bowlGeo = makeLatheProfile([
    [0, -L.bowlDepth],
    [L.rBowl * 0.62, -L.bowlDepth],
    [L.rBowl * 0.88, -L.bowlDepth * 0.72],
    [L.rBowl, -L.bowlDepth * 0.20],
    [L.rBowl, 0.022 * S],
    [L.rBowl * 1.05, 0.026 * S],
    [L.rBowl * 1.05, 0.034 * S],
    [L.rBowl * 0.92, 0.036 * S],
    [0, 0.024 * S]
  ], lodSeg(28, 18));
  const bowlMesh = markNamedPart(makeMesh('chronometer_brass_bowl', bowlGeo, matBrass));
  bowlPivot.add(bowlMesh);
  bowlGeo.dispose();

  const dialPlateGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.008 * S], [0, 0.008 * S]
  ], lodSeg(24, 16));
  const dialPlate = markNamedPart(makeMesh('chronometer_dial_plate', dialPlateGeo, matDarkMetal));
  dialPlate.position.set(0, 0.022 * S, 0);
  bowlPivot.add(dialPlate);
  dialPlateGeo.dispose();

  mountSurfaceDecal('chronometer_dial_face', dialPlate, matDialDecal, [L.rDial * 1.80, L.rDial * 1.80], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: bowlPivot
  });

  // 3D Clock Hands + Luminous Tips + Central Pinion Cap
  const handY = 0.037 * S;
  const hourHandGeo = makeRoundedBox(0.010 * S, 0.004 * S, L.rDial * 0.54, 0.0015 * S, 1, 2.4);
  const hourHand = makeMesh('chronometer_hour_hand', hourHandGeo, matBluedSteel);
  hourHand.position.set(-L.rDial * 0.16, handY, -L.rDial * 0.14);
  hourHand.rotation.y = Math.PI * 0.28;
  bowlPivot.add(hourHand);
  hourHandGeo.dispose();

  const minHandGeo = makeRoundedBox(0.007 * S, 0.004 * S, L.rDial * 0.78, 0.0015 * S, 1, 2.4);
  const minHand = makeMesh('chronometer_minute_hand', minHandGeo, matBluedSteel);
  minHand.position.set(L.rDial * 0.20, handY + 0.003 * S, -L.rDial * 0.18);
  minHand.rotation.y = -Math.PI * 0.26;
  bowlPivot.add(minHand);
  minHandGeo.dispose();

  const lumePipGeo = new THREE.SphereGeometry(0.0045 * S, 6, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const pip = makeMesh(`dial_lume_pip_${i + 1}`, lumePipGeo, matLume, false);
    pip.position.set(Math.cos(a) * L.rDial * 0.80, 0.035 * S, Math.sin(a) * L.rDial * 0.80);
    bowlPivot.add(pip);
  }
  lumePipGeo.dispose();

  const centerPinGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.007 * S, 0.009 * S], [0, 0.011 * S]
  ], 12);
  const centerPin = makeMesh('chronometer_center_pinion', centerPinGeo, matBrass);
  centerPin.position.set(0, 0.034 * S, 0);
  bowlPivot.add(centerPin);
  centerPinGeo.dispose();

  // Domed Crystal Glass Cover
  const crystalGeo = makeLatheProfile([
    [L.rDial * 1.02, 0.032 * S],
    [L.rDial * 0.86, 0.044 * S],
    [L.rDial * 0.52, 0.051 * S],
    [0, 0.053 * S]
  ], lodSeg(24, 16));
  const crystalMesh = markNamedPart(makeMesh('chronometer_crystal_dome', crystalGeo, matGlass, false));
  bowlPivot.add(crystalMesh);
  crystalGeo.dispose();

  // 6. Optional Structure: Brass Winding Key, Corner Pocket & Gimbal Lock Arm
  if (hasWindingKey) {
    const keyX = -L.innerW * 0.39;
    const keyZ = L.innerD * 0.35;
    const pocketGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.024 * S, 0.026 * S], [0.016 * S, 0.026 * S], [0.016 * S, 0.006 * S], [0, 0.006 * S]
    ], lodSeg(14, 10));
    const pocketMesh = makeMesh('winding_key_pocket', pocketGeo, matBrass);
    pocketMesh.position.set(keyX, L.cavityFloorY + 0.014 * S, keyZ);
    animGroup.add(pocketMesh);
    pocketGeo.dispose();

    const keyStemGeo = makeLatheProfile([
      [0, 0], [0.007 * S, 0], [0.008 * S, 0.044 * S], [0.012 * S, 0.050 * S], [0, 0.052 * S]
    ], 12);
    const keyStem = markNamedPart(makeMesh('chronometer_winding_key', keyStemGeo, matBrass));
    keyStem.position.set(keyX, L.cavityFloorY + 0.020 * S, keyZ);
    animGroup.add(keyStem);
    keyStemGeo.dispose();

    const keyBowGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14);
    const keyBow = makeMesh('winding_key_bow', keyBowGeo, matBrass);
    keyBow.position.set(keyX, L.cavityFloorY + 0.082 * S, keyZ);
    keyBow.rotation.y = Math.PI * 0.25;
    animGroup.add(keyBow);
    keyBowGeo.dispose();

    const lockX = L.innerW * 0.39;
    const lockZ = L.innerD * 0.34;
    const lockPostGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.014 * S, 0.068 * S], [0.018 * S, 0.074 * S], [0.018 * S, 0.086 * S], [0, 0.088 * S]
    ], 12);
    const lockPost = markNamedPart(makeMesh('gimbal_lock_knob', lockPostGeo, matBrass));
    lockPost.position.set(lockX, L.cavityFloorY + 0.014 * S, lockZ);
    animGroup.add(lockPost);
    lockPostGeo.dispose();

    makeStrutBetween('gimbal_lock_arm', [lockX, L.cavityFloorY + 0.082 * S, lockZ], [L.rGimbal * 0.72, L.gimbalY - 0.012 * S, L.rGimbal * 0.72], 0.005 * S, matBrass, { embed: 0.008 * S, parent: animGroup });
  }

  // 7. Articulated Hinged Lid (Zeroed Rest Pose + Hollow Downward Cavity)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallThick, L.lidRecess, 0.012 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('chronometer_case_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerW, L.lidH * 0.52, L.cornerW, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lCorner = makeMesh(`lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matBrass);
      lCorner.position.set(
        sx * (L.baseW * 0.5 - L.cornerW * 0.34),
        L.lidH * 0.72,
        L.baseD * 0.5 + sz * (L.baseD * 0.5 - L.cornerW * 0.34)
      );
      lidOffset.add(lCorner);
    }
  }
  lidCornerGeo.dispose();

  // Top-of-Lid Brass Viewing Bezel Frame + Glazed Medallion (Top-Down Detail)
  const topFrameW = L.baseW * 0.62;
  const topFrameD = L.baseD * 0.60;
  const topFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(topFrameW, 0.014 * S, topFrameD, 0.022 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' }));
  const topFrameMesh = markNamedPart(makeMesh('lid_top_viewing_bezel', topFrameGeo, matBrass));
  topFrameMesh.position.set(0, L.lidH + 0.004 * S, L.baseD * 0.5);
  lidOffset.add(topFrameMesh);
  topFrameGeo.dispose();

  const topGlassGeo = makeRoundedBox(topFrameW - 0.048 * S, 0.006 * S, topFrameD - 0.048 * S, 0.002 * S, 1, 2.2);
  const topGlass = makeMesh('lid_top_viewing_glass', topGlassGeo, matGlass, false);
  topGlass.position.set(0, L.lidH + 0.007 * S, L.baseD * 0.5);
  lidOffset.add(topGlass);
  topGlassGeo.dispose();

  // Inner Lid Certificate Plaque + Decal
  const certPlateGeo = makeRoundedBox(L.innerW * 0.72, 0.008 * S, L.innerD * 0.42, 0.002 * S, 1, 2.2);
  const certPlate = markNamedPart(makeMesh('lid_inner_certificate_plate', certPlateGeo, matBrass));
  certPlate.position.set(0, L.lidRecess - 0.003 * S, L.baseD * 0.5);
  lidOffset.add(certPlate);
  certPlateGeo.dispose();

  mountSurfaceDecal('lid_inner_certificate_decal', certPlate, matCertDecal, [L.innerW * 0.66, L.innerD * 0.36], {
    face: '-y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Front Lid Latch Tongue
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const latchMesh = makeMesh('lid_front_latch', latchGeo, matBrass);
  latchMesh.position.set(0, 0.010 * S, L.baseD + 0.006 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.gimbalY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_chronometer_box',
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