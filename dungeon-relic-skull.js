// Asset: dungeon_relic_skull | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_relic_skull',
  name: 'Dungeon Relic Skull',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'arcane_relic', 'customizable_colorway'],
  sceneTags: ['dungeon', 'skull', 'relic', 'arcane', 'prop', 'fantasy', 'crypt', 'ossuary'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow cranium vault for soul gems, scrolls, or relic pickups',
    top_stack: 'Top crown of the hinged skull cap for candles or small dungeon props',
    mouth_fx: 'Inside articulated mandible for arcane breath or mist status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_ivory',
      options: ['aged_ivory', 'obsidian_relic', 'gilded_ossuary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    craniumWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasCrownAndCandle: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Ivory Relic',
      values: {
        colorway: 'aged_ivory', accentColor: '', craniumWidth: 0.36,
        hasCrownAndCandle: true, openAmount: 0.0, nightMode: false, scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Bare Skull',
      values: {
        colorway: 'aged_ivory', accentColor: '', craniumWidth: 0.28,
        hasCrownAndCandle: false, openAmount: 0.0, nightMode: false, scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Gilded Ossuary',
      values: {
        colorway: 'gilded_ossuary', accentColor: '', craniumWidth: 0.44,
        hasCrownAndCandle: true, openAmount: 0.55, nightMode: false, scale: 1.3
      }
    },
    night_or_state: {
      label: 'Awakened Obsidian Skull',
      values: {
        colorway: 'obsidian_relic', accentColor: '#00E5FF', craniumWidth: 0.38,
        hasCrownAndCandle: true, openAmount: 0.7, nightMode: true, scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Wide Uncrowned Relic',
      values: {
        colorway: 'obsidian_relic', accentColor: '#FF3B6B', craniumWidth: 0.42,
        hasCrownAndCandle: false, openAmount: 0.35, nightMode: false, scale: 1.0
      }
    }
  },
  relatedAssets: [
    'dungeon_iron_candelabra',
    'arcane_ritual_altar',
    'ancient_spell_tome',
    'crypt_stone_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_ivory', 'obsidian_relic', 'gilded_ossuary'], 'aged_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const craniumWidth = clamp(options.craniumWidth, 0.28, 0.44, 0.36);
  const hasCrownAndCandle = options.hasCrownAndCandle !== undefined ? Boolean(options.hasCrownAndCandle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, craniumWidth, hasCrownAndCandle, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    aged_ivory: {
      bone: '#E6DBC5', tooth: '#F5EFE0', cavity: '#2A2322', stone: '#6C737E',
      metal: '#B98C45', iron: '#3A404A', wax: '#EAD9B7', ember: '#00E5FF', flame: '#FF9E2C'
    },
    obsidian_relic: {
      bone: '#3F434D', tooth: '#C7CCD4', cavity: '#181A20', stone: '#464C57',
      metal: '#98A4B5', iron: '#282C34', wax: '#D6CFC4', ember: '#FF3B6B', flame: '#FF7043'
    },
    gilded_ossuary: {
      bone: '#E8D2A6', tooth: '#FFF7E2', cavity: '#33231D', stone: '#7C7468',
      metal: '#DFB14B', iron: '#4B3C2E', wax: '#F2E0C2', ember: '#FF9E2C', flame: '#FFC857'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_ivory;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const plinthBotH = 0.052 * S;
  const plinthTopH = 0.042 * S;
  const plinthH = plinthBotH + plinthTopH;
  const plinthR = (craniumWidth * 0.62 + 0.06) * S;
  const cradleH = 0.095 * S;
  const skullBaseY = plinthH + cradleH;
  const cranRx = craniumWidth * 0.5 * S;
  const cranRz = cranRx * 1.18;
  const cranH = craniumWidth * 0.88 * S;
  const cranCenterY = skullBaseY + cranH * 0.54;
  const lidHingeY = cranCenterY + cranH * 0.24;
  const lidHingeZ = -cranRz * 0.84;
  const jawHingeY = skullBaseY + cranH * 0.22;
  const jawHingeZ = -cranRz * 0.22;

  const L = strictLayout({
    S, plinthBotH, plinthTopH, plinthH, plinthR, cradleH, skullBaseY,
    cranRx, cranRz, cranH, cranCenterY, lidHingeY, lidHingeZ, jawHingeY, jawHingeZ
  });

  const matBone = makeMat('mat_skull_bone', 'primary_surface', {
    color: pal.bone, roughness: 0.56, metalness: 0.03,
    microTexture: true, microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
  });
  const matTooth = makeMat('mat_skull_tooth', 'secondary_trim', {
    color: pal.tooth, roughness: 0.36, metalness: 0.04,
    microTexture: true, microKind: 'horn_bone'
  });
  const matCavity = makeMat('mat_skull_cavity', 'secondary_trim', {
    color: pal.cavity, roughness: 0.90, metalness: 0.0
  });
  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_relic_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_relic_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.35, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWax = makeMat('mat_candle_wax', 'cloth_accent', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matEmber = makeMat('mat_soul_ember', 'emissive_core', {
    color: emberHex, roughness: 0.12, metalness: 0.14,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.24,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.14, metalness: 0.05,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.55 : 0.48,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.48,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_ivory;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
    if (matByName.mat_skull_tooth) matByName.mat_skull_tooth.color.set(p.tooth);
    if (matByName.mat_skull_cavity) matByName.mat_skull_cavity.color.set(p.cavity);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_relic_metal) matByName.mat_relic_metal.color.set(p.metal);
    if (matByName.mat_relic_iron) matByName.mat_relic_iron.color.set(p.iron);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_soul_ember) {
      matByName.mat_soul_ember.color.set(eHex);
      setDayEmissive(matByName.mat_soul_ember, eHex, 0.24);
      setNightEmissive(matByName.mat_soul_ember, eHex, 1.45);
    }
    if (matByName.mat_candle_flame) {
      matByName.mat_candle_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_candle_flame, p.flame, 0.48);
      setNightEmissive(matByName.mat_candle_flame, p.flame, 1.55);
    }
  });

  // ---- 1. Carved Octagonal Stone Plinth & Pedestal Cradle ----
  const octPts = (r) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return pts;
  };

  const plinthBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.plinthR), L.plinthBotH, 0.009 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const plinthBotMesh = markNamedPart(makeMesh('plinth_base_slab', plinthBotGeo, matStone));
  plinthBotMesh.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBotMesh);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.plinthR * 0.84), L.plinthTopH, 0.008 * S, {
    axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const plinthTopMesh = markNamedPart(makeMesh('plinth_upper_tier', plinthTopGeo, matStone));
  plinthTopMesh.position.set(0, L.plinthBotH + L.plinthTopH * 0.5, 0);
  animGroup.add(plinthTopMesh);
  plinthTopGeo.dispose();

  const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.plinthBotH * 0.92, 0.036 * S, 0.007 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const cx = Math.cos(a) * (L.plinthR * 0.86);
    const cz = Math.sin(a) * (L.plinthR * 0.86);
    const claw = makeMesh(`plinth_corner_clamp_${i + 1}`, clawGeo, matMetal);
    claw.position.set(cx, L.plinthBotH * 0.5 + 0.004 * S, cz);
    claw.rotation.y = -a;
    animGroup.add(claw);

    const rv = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matIron);
    rv.position.set(Math.cos(a) * (L.plinthR * 0.91), L.plinthBotH * 0.72, Math.sin(a) * (L.plinthR * 0.91));
    animGroup.add(rv);
  }
  clawGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_plinth_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C89B4B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = emberHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 20);
    ctx2d.lineTo(w * 0.68, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 20);
    ctx2d.lineTo(w * 0.32, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6DBC5';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MEMENTO', w * 0.5, h * 0.5, w - 44);
  }, {
    width: 256, height: 112, roughness: 0.38, metalness: 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.12,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.75,
    nightUseAccent: true
  });
  mountSurfaceDecal('plinth_front_rune', plinthBotMesh, matRuneDecal, [L.plinthR * 0.62, L.plinthBotH * 0.72], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const cradleStemGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.088 * S, 0.018 * S], [0.056 * S, 0.042 * S],
    [0.048 * S, L.cradleH * 0.72], [0.072 * S, L.cradleH], [0.096 * S, L.cradleH + 0.022 * S], [0, L.cradleH + 0.022 * S]
  ], 16);
  const cradleStem = markNamedPart(makeMesh('pedestal_neck_cradle', cradleStemGeo, matIron));
  cradleStem.position.set(0, L.plinthH - 0.008 * S, -0.028 * S);
  animGroup.add(cradleStem);
  cradleStemGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `cradle_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.085 * S, L.plinthH + 0.008 * S, -0.025 * S],
      [sx * (L.cranRx * 0.58), L.skullBaseY + 0.068 * S, -0.032 * S],
      [0.014 * S, 0.011 * S], matMetal, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // ---- 2. Main Cranium Vault, Maxilla, Cheekbones & Facial Anatomy ----
  const craniumLowerGeo = makeLatheProfile([
    [0, -L.cranH * 0.42],
    [L.cranRx * 0.48, -L.cranH * 0.40],
    [L.cranRx * 0.74, -L.cranH * 0.24],
    [L.cranRx * 0.94, -L.cranH * 0.02],
    [L.cranRx * 1.02, L.cranH * 0.18],
    [L.cranRx * 0.98, L.cranH * 0.25],
    [L.cranRx * 0.80, L.cranH * 0.25],
    [L.cranRx * 0.74, L.cranH * 0.06],
    [L.cranRx * 0.56, -L.cranH * 0.14],
    [0, -L.cranH * 0.18]
  ], 22, [1.0, 1.0, L.cranRz / L.cranRx]);
  const craniumMesh = markNamedPart(makeMesh('skull_cranium_base', craniumLowerGeo, matBone));
  craniumMesh.position.set(0, L.cranCenterY, -0.018 * S);
  animGroup.add(craniumMesh);
  craniumLowerGeo.dispose();

  const vaultLiningGeo = makeLatheProfile([
    [0, -L.cranH * 0.16],
    [L.cranRx * 0.54, -L.cranH * 0.12],
    [L.cranRx * 0.70, L.cranH * 0.08],
    [L.cranRx * 0.76, L.cranH * 0.22],
    [0, L.cranH * 0.22]
  ], 16, [1.0, 1.0, L.cranRz / L.cranRx]);
  const vaultLining = makeMesh('skull_vault_lining', vaultLiningGeo, matCavity);
  vaultLining.position.set(0, L.cranCenterY, -0.018 * S);
  animGroup.add(vaultLining);
  vaultLiningGeo.dispose();

  // Occipital back-ridge + asymmetric forged iron mend-staples (back-3/4 focal polish)
  const occiputGeo = makeRoundedBox(L.cranRx * 1.15, L.cranH * 0.34, L.cranRz * 0.38, 0.028 * S, 2, 2.35);
  const occiputMesh = makeMesh('skull_occipital_boss', occiputGeo, matBone);
  occiputMesh.position.set(0, L.cranCenterY - L.cranH * 0.08, -L.cranRz * 0.86);
  animGroup.add(occiputMesh);
  occiputGeo.dispose();

  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  for (const [si, sy, srot] of [[1, 0.055, 0.28], [2, -0.015, 0.18]]) {
    const staple = makeMesh(`skull_back_staple_${si}`, stapleGeo, matIron);
    staple.position.set(L.cranRx * 0.42, L.cranCenterY + sy * S, -L.cranRz * 0.88);
    staple.rotation.set(0, -0.45, srot);
    animGroup.add(staple);
  }
  stapleGeo.dispose();

  // Sculpted Brow Ridge (Supraorbital Arch)
  const browGeo = makeTaperedTube([
    [-L.cranRx * 0.82, 0.004 * S, -0.015 * S],
    [-L.cranRx * 0.46, 0.022 * S, 0.042 * S],
    [0, 0.008 * S, 0.052 * S],
    [L.cranRx * 0.46, 0.022 * S, 0.042 * S],
    [L.cranRx * 0.82, 0.004 * S, -0.015 * S]
  ], [0.016 * S, 0.025 * S, 0.022 * S, 0.025 * S, 0.016 * S], 18, 10, { profile: 'd_trim', normalHint: [0, 1, 0] });
  const browMesh = markNamedPart(makeMesh('skull_brow_ridge', browGeo, matBone));
  browMesh.position.set(0, L.cranCenterY + L.cranH * 0.11, L.cranRz * 0.72);
  animGroup.add(browMesh);
  browGeo.dispose();

  // Maxilla (Upper Jaw & Cheek Faceplate)
  const maxillaGeo = makeRoundedBox(L.cranRx * 1.18, L.cranH * 0.34, L.cranRz * 0.56, 0.026 * S, 2, 2.35, 0.86);
  const maxillaMesh = markNamedPart(makeMesh('skull_maxilla', maxillaGeo, matBone));
  maxillaMesh.position.set(0, L.cranCenterY - L.cranH * 0.25, L.cranRz * 0.56);
  animGroup.add(maxillaMesh);
  maxillaGeo.dispose();

  // Recessed Eye Sockets, Orbital Rims, Glowing Soul Embers & Zygomatic Cheekbones
  const rEyeOrbit = L.cranRx * 0.29;
  const rEyeOrb = rEyeOrbit * 0.48;
  const orbitCupGeo = makeLatheProfile([
    [0, -0.028 * S], [rEyeOrbit * 0.72, -0.022 * S], [rEyeOrbit, 0.006 * S], [0, 0.006 * S]
  ], 14);
  const orbitRimGeo = new THREE.TorusGeometry(rEyeOrbit * 0.96, 0.015 * S, 8, 16);
  const eyeOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rEyeOrb, 1)));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ex = sx * L.cranRx * 0.41;
    const ey = L.cranCenterY - L.cranH * 0.02;
    const ez = L.cranRz * 0.78;

    const cup = markNamedPart(makeMesh(`skull_orbit_cup_${tag}`, orbitCupGeo, matCavity));
    cup.position.set(ex, ey, ez);
    cup.rotation.set(Math.PI * 0.5 + 0.08, 0, -sx * 0.16);
    animGroup.add(cup);

    const rim = makeMesh(`skull_orbit_rim_${tag}`, orbitRimGeo, matBone);
    rim.position.set(ex, ey, ez + 0.004 * S);
    rim.rotation.set(0.08, sx * 0.26, -sx * 0.10);
    animGroup.add(rim);

    const orb = markNamedPart(makeMesh(`skull_eye_ember_${tag}`, eyeOrbGeo, matEmber, false));
    orb.position.set(ex, ey, ez - 0.004 * S);
    orb.rotation.set(0.3, sx * 0.5, 0.2);
    animGroup.add(orb);

    const zygoGeo = makeTaperedTube([
      [sx * L.cranRx * 0.54, L.cranCenterY - L.cranH * 0.15, L.cranRz * 0.72],
      [sx * L.cranRx * 0.98, L.cranCenterY - L.cranH * 0.17, L.cranRz * 0.34],
      [sx * L.cranRx * 0.88, L.cranCenterY - L.cranH * 0.14, -L.cranRz * 0.18]
    ], [0.024 * S, 0.022 * S, 0.017 * S], 12, 8);
    const zygo = makeMesh(`skull_zygomatic_arch_${tag}`, zygoGeo, matBone);
    animGroup.add(zygo);
    zygoGeo.dispose();
  }
  orbitCupGeo.dispose(); orbitRimGeo.dispose(); eyeOrbGeo.dispose();

  // Inverted-Heart Nasal Aperture + Central Septum
  const nasalGeo = makeBeveledExtrude([
    [0, 0.036 * S], [0.022 * S, -0.006 * S], [0.016 * S, -0.028 * S],
    [0, -0.020 * S], [-0.016 * S, -0.028 * S], [-0.022 * S, -0.006 * S]
  ], 0.032 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 });
  const nasalMesh = makeMesh('skull_nasal_cavity', nasalGeo, matCavity);
  nasalMesh.position.set(0, L.cranCenterY - L.cranH * 0.17, L.cranRz * 0.82);
  animGroup.add(nasalMesh);
  nasalGeo.dispose();

  const septumGeo = makeRoundedBox(0.009 * S, 0.044 * S, 0.022 * S, 0.003 * S, 1, 2.5);
  const septum = makeMesh('skull_nasal_septum', septumGeo, matBone);
  septum.position.set(0, L.cranCenterY - L.cranH * 0.17, L.cranRz * 0.835);
  animGroup.add(septum);
  septumGeo.dispose();

  // Upper Row of Stylized Teeth (8 sculpted teeth embedded in Maxilla)
  const upperToothGeo = makeRoundedBox(0.024 * S, 0.038 * S, 0.022 * S, 0.006 * S, 1, 2.5, 0.88);
  const fangToothGeo = makeRoundedBox(0.022 * S, 0.048 * S, 0.022 * S, 0.006 * S, 1, 2.4, 0.65);
  for (let ti = 0; ti < 8; ti++) {
    const u = (ti / 7) * 2 - 1;
    const ang = u * 1.05;
    const tx = Math.sin(ang) * (L.cranRx * 0.48);
    const tz = L.cranRz * 0.56 + Math.cos(ang) * (L.cranRz * 0.29);
    const isFang = ti === 1 || ti === 6;
    const tooth = makeMesh(`skull_upper_tooth_${ti + 1}`, isFang ? fangToothGeo : upperToothGeo, matTooth);
    tooth.position.set(tx, L.cranCenterY - L.cranH * 0.43 - (isFang ? 0.005 * S : 0), tz);
    tooth.rotation.set(0.06, ang, (rand() - 0.5) * 0.07);
    animGroup.add(tooth);
  }
  upperToothGeo.dispose(); fangToothGeo.dispose();

  // ---- 3. Recessed Arcane Soul Core (`core_pivot`) ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cranCenterY + 0.015 * S, -0.012 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('arcane_soul_crystal', coreCrystalGeo, matEmber, false));
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(0.068 * S, 0.0065 * S, 6, 18);
  const coreRing = makeMesh('arcane_soul_ring', coreRingGeo, matMetal);
  coreRing.rotation.set(Math.PI * 0.35, 0.3, 0);
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  // ---- 4. Articulated Lower Mandible (`jaw_pivot` -> `jaw_open_offset`) ----
  const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', animGroup, [0, L.jawHingeY, L.jawHingeZ], {
    role: 'jaw_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 24] },
    defaultOpenRatio: openAmount
  }));
  const jawOffset = makeOffsetGroup(jawPivot, 'jaw_open_offset', { rot: [openAmount * 0.38, 0, 0] });

  const jawDz = L.cranRz * 0.94 - L.jawHingeZ;
  const jawDy = -(L.jawHingeY - L.skullBaseY) + 0.016 * S;
  const mandibleArchGeo = makeTaperedTube([
    [-L.cranRx * 0.72, 0.004 * S, 0],
    [-L.cranRx * 0.66, jawDy * 0.72, jawDz * 0.34],
    [-L.cranRx * 0.42, jawDy, jawDz * 0.78],
    [0, jawDy - 0.006 * S, jawDz * 0.96],
    [L.cranRx * 0.42, jawDy, jawDz * 0.78],
    [L.cranRx * 0.66, jawDy * 0.72, jawDz * 0.34],
    [L.cranRx * 0.72, 0.004 * S, 0]
  ], [0.020 * S, 0.026 * S, 0.028 * S, 0.032 * S, 0.028 * S, 0.026 * S, 0.020 * S], 20, 10, {
    profile: 'd_trim', normalHint: [0, 1, 0]
  });
  const mandibleMesh = markNamedPart(makeMesh('skull_mandible', mandibleArchGeo, matBone));
  jawOffset.add(mandibleMesh);
  mandibleArchGeo.dispose();

  const chinGeo = makeRoundedBox(L.cranRx * 0.66, 0.056 * S, 0.048 * S, 0.014 * S, 2, 2.35, 0.88);
  const chinMesh = makeMesh('skull_chin_boss', chinGeo, matBone);
  chinMesh.position.set(0, jawDy - 0.004 * S, jawDz * 0.92);
  jawOffset.add(chinMesh);
  chinGeo.dispose();

  const lowerToothGeo = makeRoundedBox(0.021 * S, 0.032 * S, 0.019 * S, 0.005 * S, 1, 2.5);
  for (let li = 0; li < 6; li++) {
    const u = (li / 5) * 2 - 1;
    const ang = u * 0.92;
    const lx = Math.sin(ang) * (L.cranRx * 0.42);
    const lz = jawDz * 0.68 + Math.cos(ang) * (jawDz * 0.26);
    const lt = makeMesh(`skull_lower_tooth_${li + 1}`, lowerToothGeo, matTooth);
    lt.position.set(lx, jawDy + 0.028 * S, lz);
    lt.rotation.set(-0.08, ang, (rand() - 0.5) * 0.06);
    jawOffset.add(lt);
  }
  lowerToothGeo.dispose();

  const tmjPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.046 * S, 0.036 * S, 0.005 * S, 1, 2.8));
  const tmjPinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.028 * S, 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`jaw_hinge_plate_${tag}`, tmjPlateGeo, matMetal);
    plate.position.set(sx * (L.cranRx * 0.78), L.jawHingeY, L.jawHingeZ);
    animGroup.add(plate);

    const pin = makeMesh(`jaw_hinge_pin_${tag}`, tmjPinGeo, matIron);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * (L.cranRx * 0.79), L.jawHingeY, L.jawHingeZ);
    animGroup.add(pin);
  }
  tmjPlateGeo.dispose(); tmjPinGeo.dispose();

  // ---- 5. Hinged Cranium Crown Cap (`lid_pivot` -> `lid_open_offset`) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const capCenterZ = -L.lidHingeZ - 0.018 * S;
  const capH = L.cranH * 0.42;
  const capGeo = makeLatheProfile([
    [0, 0.012 * S],
    [L.cranRx * 0.74, 0.012 * S],
    [L.cranRx * 0.97, 0],
    [L.cranRx * 0.99, capH * 0.24],
    [L.cranRx * 0.90, capH * 0.56],
    [L.cranRx * 0.66, capH * 0.84],
    [L.cranRx * 0.34, capH * 0.96],
    [0, capH]
  ], 22, [1.0, 1.0, L.cranRz / L.cranRx]);
  const capMesh = markNamedPart(makeMesh('skull_cranium_lid', capGeo, matBone));
  capMesh.position.set(0, 0, capCenterZ);
  lidOffset.add(capMesh);
  capGeo.dispose();

  // Rear Hinge Knuckle + Front Clasp Hasp + Rim Trim Ring
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.032 * S, 0.034 * S, 0.007 * S, 1, 2.8));
  const hingeKnuckle = makeMesh('lid_rear_hinge_knuckle', hingeKnuckleGeo, matMetal);
  hingeKnuckle.position.set(0, 0, -0.010 * S);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const rimPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    rimPts.push([Math.cos(a) * L.cranRx * 0.99, 0.006 * S, capCenterZ + Math.sin(a) * L.cranRz * 0.99]);
  }
  const lidRimGeo = makeTaperedTube(rimPts, 0.012 * S, 24, 8, { closed: true });
  const lidRimMesh = makeMesh('lid_bronze_rim', lidRimGeo, matMetal);
  lidOffset.add(lidRimMesh);
  lidRimGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.026 * S, 0.024 * S], [0.026 * S, 0.024 * S], [0.020 * S, -0.028 * S],
    [0, -0.042 * S], [-0.020 * S, -0.028 * S]
  ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const claspMesh = makeMesh('lid_front_clasp', claspGeo, matMetal);
  claspMesh.position.set(0, 0.008 * S, capCenterZ + L.cranRz * 1.01);
  lidOffset.add(claspMesh);
  claspGeo.dispose();

  // Top-down suture accent ridge
  const sutureGeo = makeTaperedTube([
    [0, capH * 0.74, capCenterZ - L.cranRz * 0.56],
    [0.006 * S, capH * 0.98, capCenterZ - L.cranRz * 0.10],
    [-0.005 * S, capH * 0.94, capCenterZ + L.cranRz * 0.34]
  ], [0.005 * S, 0.006 * S, 0.005 * S], 10, 6);
  const sutureMesh = makeMesh('lid_cranial_suture', sutureGeo, matCavity);
  lidOffset.add(sutureMesh);
  sutureGeo.dispose();

  // ---- 6. Structure Knob: Relic Crown Diadem & Melted Dungeon Candle ----
  if (hasCrownAndCandle) {
    const crownY = capH * 0.52;
    const crownRx = L.cranRx * 0.88;
    const crownRz = L.cranRz * 0.88;
    const crownPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      crownPts.push([Math.cos(a) * crownRx, crownY, capCenterZ + Math.sin(a) * crownRz]);
    }
    const crownBandGeo = makeTaperedTube(crownPts, 0.016 * S, 24, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
    const crownBand = markNamedPart(makeMesh('relic_crown_band', crownBandGeo, matMetal));
    lidOffset.add(crownBand);
    crownBandGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.018 * S, 0], [0.018 * S, 0], [0.009 * S, 0.068 * S], [0, 0.088 * S], [-0.009 * S, 0.068 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
    for (let pi = 0; pi < 5; pi++) {
      const ang = ((pi - 2) / 4) * Math.PI * 1.15;
      const px = Math.sin(ang) * crownRx * 0.99;
      const pz = capCenterZ + Math.cos(ang) * crownRz * 0.99;
      const prong = makeMesh(`relic_crown_prong_${pi + 1}`, prongGeo, matMetal);
      prong.position.set(px, crownY + 0.008 * S, pz);
      prong.rotation.set(-0.14, ang, 0);
      if (pi === 2) prong.scale.set(1.22, 1.25, 1.15);
      lidOffset.add(prong);
    }
    prongGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
    const crownGem = makeMesh('relic_crown_gem', crownGemGeo, matEmber, false);
    crownGem.position.set(0, crownY + 0.036 * S, capCenterZ + crownRz * 1.04);
    lidOffset.add(crownGem);
    crownGemGeo.dispose();

    // Asymmetric Melted Dungeon Candle perched slightly off-center on crown
    const candleGroup = makeOffsetGroup(lidOffset, 'candle_tilt_offset', {
      rot: [0.04, 0.25, -0.07],
      pos: [-L.cranRx * 0.14, capH * 0.94, capCenterZ + L.cranRz * 0.06]
    });

    const waxPoolGeo = makeSmoothBlob(0.056 * S, {
      wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 1.15, scaleY: 0.26, scaleZ: 1.08, seed: 13
    });
    const waxPool = makeMesh('candle_wax_pool', waxPoolGeo, matWax);
    waxPool.position.set(0, 0.004 * S, 0);
    candleGroup.add(waxPool);
    waxPoolGeo.dispose();

    const candleBodyGeo = makeLatheProfile([
      [0, -0.008 * S], [0.034 * S, -0.008 * S], [0.032 * S, 0.045 * S],
      [0.029 * S, 0.095 * S], [0.033 * S, 0.118 * S], [0.024 * S, 0.126 * S],
      [0.016 * S, 0.116 * S], [0, 0.116 * S]
    ], 14);
    const candleBody = markNamedPart(makeMesh('relic_candle_body', candleBodyGeo, matWax));
    candleGroup.add(candleBody);
    candleBodyGeo.dispose();

    const wickGeo = new THREE.CylinderGeometry(0.003 * S, 0.0035 * S, 0.020 * S, 6);
    const wick = makeMesh('relic_candle_wick', wickGeo, matCavity);
    wick.position.set(0, 0.124 * S, 0);
    candleGroup.add(wick);
    wickGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0.008 * S], [0.014 * S, 0.022 * S],
      [0.009 * S, 0.042 * S], [0.003 * S, 0.056 * S], [0, 0.064 * S]
    ], 10);
    const flame = markNamedPart(makeMesh('relic_candle_flame', flameGeo, matFlame, false));
    flame.position.set(0, 0.130 * S, 0);
    candleGroup.add(flame);
    flameGeo.dispose();
  }
  rivetGeo.dispose();

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.cranCenterY + 0.015 * S, -0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, capH + (hasCrownAndCandle ? 0.14 * S : 0.005 * S), capCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('mouth_fx', jawOffset, [0, jawDy + 0.035 * S, jawDz * 0.75], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_status']
  });

  addAutoCollider([plinthBotMesh, plinthTopMesh], {
    name: 'col_skull_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([craniumMesh, maxillaMesh, capMesh], {
    name: 'col_skull_cranium',
    type: 'sphere',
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