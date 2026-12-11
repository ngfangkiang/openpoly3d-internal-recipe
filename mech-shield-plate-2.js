// Asset: mech_shield_plate | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky tactical mech shield plate with layered ceramic-titanium glacis, reactive side wings,
// spinning energy deflector core, and full rear grip/forearm harness rigging.

export const meta = {
    id: 'mech_shield_plate',
    name: 'Mech Shield Plate',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'reactive_armor', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'mech', 'scifi', 'tactical', 'armor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.12, min: 0.88, max: 1.36, step: 0.08 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.66, min: 0.52, max: 0.82, step: 0.06 },
        hasReactiveWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aegis Vanguard Plate', values: { rarity: 'epic', accentColor: '', shieldHeight: 1.12, shieldWidth: 0.66, hasReactiveWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Buckler Plate', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.88, shieldWidth: 0.52, hasReactiveWings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Siege Bulwark', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.36, shieldWidth: 0.82, hasReactiveWings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Ops Deflector', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 1.16, shieldWidth: 0.68, hasReactiveWings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Breacher Slab', values: { rarity: 'legendary', accentColor: '#FF9E2C', shieldHeight: 1.04, shieldWidth: 0.76, hasReactiveWings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['heavy_assault_mech', 'mech_plasma_rifle', 'tactical_mech_blade', 'mech_thruster_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.88, 1.36, 1.12);
    const shieldWidth = clamp(options.shieldWidth, 0.52, 0.82, 0.66);
    const hasReactiveWings = options.hasReactiveWings !== undefined ? Boolean(options.hasReactiveWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, hasReactiveWings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { armor: '#B8C4D0', frame: '#3A414A', metal: '#C8D2DC', trim: '#2F6FD6', grip: '#2C313A', glow: '#00E5FF', unit: 'R-07' },
        epic: { armor: '#DCE4EC', frame: '#353C46', metal: '#B8C4D0', trim: '#C93B4B', grip: '#2A2F38', glow: '#00E5FF', unit: 'A-04' },
        legendary: { armor: '#46505E', frame: '#282E36', metal: '#D4A24C', trim: '#D4A24C', grip: '#252930', glow: '#FF9E2C', unit: 'T-01' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        h: shieldHeight * S,
        w: shieldWidth * S,
        halfH: shieldHeight * 0.5 * S,
        halfW: shieldWidth * 0.5 * S,
        gripLen: 0.24 * S,
        rGrip: 0.024 * S,
        chassisZ: 0.115 * S,
        chassisThick: 0.058 * S,
        glacisZ: 0.168 * S,
        glacisThick: 0.048 * S,
        bossY: 0.02 * S,
        bossZ: 0.206 * S,
        rCore: 0.054 * S,
        rBolt: 0.013 * S,
        wingW: 0.155 * S,
        wingH: shieldHeight * 0.48 * S,
        wingThick: 0.036 * S,
        wingSlideMax: 0.072 * S
    });

    const matArmor = makeMat('mat_shd_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.22, hdrMetalness: 0.46,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_shd_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_shd_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_shd_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.34
    });
    const matGrip = makeMat('mat_shd_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_shd_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_shd_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shd_armor) matByName.mat_shd_armor.color.set(p.armor);
        if (matByName.mat_shd_frame) matByName.mat_shd_frame.color.set(p.frame);
        if (matByName.mat_shd_metal) matByName.mat_shd_metal.color.set(p.metal);
        if (matByName.mat_shd_trim) matByName.mat_shd_trim.color.set(p.trim);
        if (matByName.mat_shd_glow) {
            matByName.mat_shd_glow.color.set(g);
            setDayEmissive(matByName.mat_shd_glow, g, 0.38);
            setNightEmissive(matByName.mat_shd_glow, g, 1.55);
        }
    });

    // 1. Ergonomic Grip centered strictly at [0, 0, 0] + Rear Forearm Harness (-Z detail)
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'shield_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const rearChassisZ = L.chassisZ - L.chassisThick * 0.5;
    for (const sy of [-1, 1]) {
        const stanchion = makeStrutBetween(
            `grip_stanchion_${sy > 0 ? 'top' : 'bot'}`,
            [0, sy * (L.gripLen * 0.44), 0],
            [0, sy * (L.gripLen * 0.56), rearChassisZ + 0.018 * S],
            [0.018 * S, 0.022 * S],
            matFrame,
            { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(stanchion);
    }

    // Rear vertical structural spine & twin cross-ribs
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, L.h * 0.78, 0.036 * S, 0.012 * S, 2, 2.5));
    const spineMesh = markNamedPart(makeMesh('shield_rear_spine', spineGeo, matFrame));
    spineMesh.position.set(0, 0, rearChassisZ - 0.008 * S);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const crossRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.76, 0.068 * S, 0.032 * S, 0.010 * S, 2, 2.5));
    for (const [idx, yFrac] of [0.24, -0.24].entries()) {
        const rib = makeMesh(`shield_rear_rib_${idx + 1}`, crossRibGeo, matFrame);
        rib.position.set(0, L.h * yFrac, rearChassisZ - 0.006 * S);
        animGroup.add(rib);
    }
    crossRibGeo.dispose();

    // Rear cushioned forearm brace pad & twin tactical harness straps (-Z)
    const padY = -L.h * 0.25;
    const padGeo = makeRoundedBox(0.19 * S, 0.16 * S, 0.044 * S, 0.018 * S, 2, 2.4);
    const padMesh = markNamedPart(makeMesh('shield_forearm_pad', padGeo, matGrip));
    padMesh.position.set(0, padY, rearChassisZ - 0.028 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.5));
    for (const [idx, dy] of [-0.042 * S, 0.042 * S].entries()) {
        const yStrap = padY + dy;
        const strapGeo = makeTaperedTube([
            [-0.105 * S, yStrap, rearChassisZ - 0.008 * S],
            [-0.088 * S, yStrap, rearChassisZ - 0.068 * S],
            [0, yStrap, rearChassisZ - 0.094 * S],
            [0.088 * S, yStrap, rearChassisZ - 0.068 * S],
            [0.105 * S, yStrap, rearChassisZ - 0.008 * S]
        ], 0.015 * S, 16, 8, { profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`shield_arm_strap_${idx + 1}`, strapGeo, matGrip));
        strapGeo.dispose();

        const buckle = makeMesh(`shield_strap_buckle_${idx + 1}`, buckleGeo, matMetal);
        buckle.position.set(0, yStrap, rearChassisZ - 0.096 * S);
        animGroup.add(buckle);
    }
    buckleGeo.dispose();

    // Upper rear capacitor pack + angled stabilizer struts + rear spec decal
    const packY = L.h * 0.26;
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.165 * S, 0.056 * S, 0.014 * S, 2, 2.55));
    const packMesh = markNamedPart(makeMesh('shield_rear_powerpack', packGeo, matArmor));
    packMesh.position.set(0, packY, rearChassisZ - 0.026 * S);
    animGroup.add(packMesh);
    packGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `rear_damper_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.068 * S, L.gripLen * 0.36, rearChassisZ - 0.012 * S],
            [sx * (L.halfW * 0.62), L.h * 0.24, rearChassisZ + 0.006 * S],
            [0.014 * S, 0.014 * S],
            matMetal,
            { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const rearDecalMat = makeCanvasDecal('mat_shd_rear_spec', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(22, 24, w - 44, 24);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(`SHD-${pal.unit}`, w * 0.5, h * 0.54, w - 44);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('DEFLECTOR CORE', w * 0.5, h * 0.78, w - 44);
    }, { width: 256, height: 192, roughness: 0.32, metalness: 0.24 });
    mountSurfaceDecal('shield_rear_spec_decal', packMesh, rearDecalMat, [0.18 * S, 0.12 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Primary Inner Chassis Frame (octagonal beveled slab)
    const hw = L.halfW;
    const hh = L.halfH;
    const chassisPts = [
        [-hw * 0.64, hh],
        [hw * 0.64, hh],
        [hw * 0.94, hh * 0.58],
        [hw * 0.96, -hh * 0.22],
        [hw * 0.68, -hh * 0.84],
        [0, -hh],
        [-hw * 0.68, -hh * 0.84],
        [-hw * 0.96, -hh * 0.22],
        [-hw * 0.94, hh * 0.58]
    ];
    const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chassisPts, L.chassisThick, 0.014 * S, {
        axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2
    }), 0.12);
    const chassisMesh = markNamedPart(makeMesh('shield_chassis_frame', chassisGeo, matFrame));
    chassisMesh.position.set(0, 0, L.chassisZ);
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    // 3. Stepped Front Glacis Armor Plates (Upper + Lower, non-coplanar Z relief)
    const upperPts = [
        [-hw * 0.56, hh * 0.92],
        [hw * 0.56, hh * 0.92],
        [hw * 0.84, hh * 0.54],
        [hw * 0.82, hh * 0.14],
        [hw * 0.44, hh * 0.08],
        [-hw * 0.44, hh * 0.08],
        [-hw * 0.82, hh * 0.14],
        [-hw * 0.84, hh * 0.54]
    ];
    const upperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(upperPts, L.glacisThick, 0.015 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.15);
    const upperPlate = markNamedPart(makeMesh('shield_upper_glacis', upperGeo, matArmor));
    upperPlate.position.set(0, 0, L.glacisZ);
    animGroup.add(upperPlate);
    upperGeo.dispose();

    const lowerPts = [
        [-hw * 0.80, -hh * 0.08],
        [-hw * 0.44, -hh * 0.04],
        [hw * 0.44, -hh * 0.04],
        [hw * 0.80, -hh * 0.08],
        [hw * 0.84, -hh * 0.26],
        [hw * 0.58, -hh * 0.78],
        [0, -hh * 0.94],
        [-hw * 0.58, -hh * 0.78],
        [-hw * 0.84, -hh * 0.26]
    ];
    const lowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lowerPts, L.glacisThick, 0.015 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.15);
    const lowerPlate = markNamedPart(makeMesh('shield_lower_glacis', lowerGeo, matArmor));
    lowerPlate.position.set(0, 0, L.glacisZ);
    animGroup.add(lowerPlate);
    lowerGeo.dispose();

    // Recessed Tactical Viewport Slit + Armored Brow + Sensor Glass on Upper Glacis
    const viewY = hh * 0.66;
    const viewW = L.w * 0.48;
    const viewH = 0.082 * S;
    const viewDepth = 0.032 * S;
    const viewZ = L.glacisZ + L.glacisThick * 0.5 + 0.008 * S;
    const viewGeo = bakeConvexEdgeHighlight(makeRecessedPanel(viewW, viewH, viewDepth, 0.016 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }), 0.10);
    const viewHousing = markNamedPart(makeMesh('shield_viewport_frame', viewGeo, matFrame));
    viewHousing.position.set(0, viewY, viewZ);
    animGroup.add(viewHousing);
    viewGeo.dispose();

    const glassGeo = makeRoundedBox(viewW - 0.034 * S, viewH - 0.034 * S, 0.010 * S, 0.004 * S, 2, 2.4);
    const viewGlass = markNamedPart(makeMesh('shield_viewport_glass', glassGeo, matGlass, false));
    viewGlass.position.set(0, viewY, viewZ + 0.004 * S);
    animGroup.add(viewGlass);
    glassGeo.dispose();

    const sensorStripGeo = makeRoundedBox(viewW - 0.056 * S, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.4);
    const sensorStrip = makeMesh('shield_viewport_emitter', sensorStripGeo, matGlow, false);
    sensorStrip.position.set(0, viewY, viewZ - 0.002 * S);
    animGroup.add(sensorStrip);
    sensorStripGeo.dispose();

    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(viewW * 1.12, 0.034 * S, 0.052 * S, 0.010 * S, 2, 2.55));
    const browMesh = markNamedPart(makeMesh('shield_viewport_brow', browGeo, matTrim));
    browMesh.position.set(0, viewY + viewH * 0.56, viewZ + 0.008 * S);
    animGroup.add(browMesh);
    browGeo.dispose();

    // 4. Central Octagonal Boss Housing + Spinning Energy Core (`core_pivot`)
    const bossR = 0.145 * S;
    const bossPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI * 2) / 8 + Math.PI / 8;
        bossPts.push([Math.cos(ang) * bossR, Math.sin(ang) * bossR]);
    }
    const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bossPts, 0.056 * S, 0.014 * S, {
        axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    }), 0.16);
    const bossMesh = markNamedPart(makeMesh('shield_center_boss', bossGeo, matFrame));
    bossMesh.position.set(0, L.bossY, L.bossZ - 0.012 * S);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const bossTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.72, 0.052 * S, 0.032 * S, 0.010 * S, 2, 2.5));
    const bossCrossBar = markNamedPart(makeMesh('shield_boss_crossbar', bossTrimGeo, matTrim));
    bossCrossBar.position.set(0, L.bossY, L.glacisZ + L.glacisThick * 0.5 + 0.004 * S);
    animGroup.add(bossCrossBar);
    bossTrimGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bossY, L.bossZ + 0.018 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGeo.scale(1.0, 1.0, 0.55);
    corePivot.add(makeMesh('shield_energy_core', coreGeo, matGlow, false));
    coreGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.058 * S, 0.026 * S, 0.007 * S, 2, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const prong = makeMesh(`core_containment_prong_${i + 1}`, prongGeo, matMetal);
        prong.position.set(Math.cos(ang) * (L.rCore * 1.18), Math.sin(ang) * (L.rCore * 1.18), -0.002 * S);
        prong.rotation.z = ang + Math.PI / 2;
        corePivot.add(prong);
    }
    prongGeo.dispose();

    // 5. Lower V-Keel Ridge, Twin Ramming Teeth, ERA Bricks, Corner Bumpers & Asymmetric Sensor Mast
    const keelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, hh * 0.62, 0.034 * S, 0.014 * S, 2, 2.5));
    const keelMesh = markNamedPart(makeMesh('shield_lower_keel', keelGeo, matTrim));
    keelMesh.position.set(0, -hh * 0.44, L.glacisZ + L.glacisThick * 0.5 + 0.006 * S);
    animGroup.add(keelMesh);
    keelGeo.dispose();

    const toothPts = [
        [-0.028 * S, 0.06 * S],
        [0.032 * S, 0.06 * S],
        [0.044 * S, -0.02 * S],
        [0.012 * S, -0.095 * S],
        [-0.024 * S, -0.065 * S]
    ];
    const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(toothPts, 0.052 * S, 0.009 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    for (const sx of [-1, 1]) {
        const tooth = markNamedPart(makeMesh(`shield_ram_tooth_${sx > 0 ? 'l' : 'r'}`, toothGeo, matMetal));
        tooth.position.set(sx * (hw * 0.36), -hh * 0.88, L.chassisZ + 0.022 * S);
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    // Chunky ERA Reactive Armor Bricks & Corner Bumpers
    const eraGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.078 * S, 0.028 * S, 0.009 * S, 2, 2.55));
    const eraCoords = [
        [-hw * 0.48, -hh * 0.34],
        [-hw * 0.44, -hh * 0.52],
        [hw * 0.48, -hh * 0.34],
        [hw * 0.44, -hh * 0.52]
    ];
    for (const [idx, [ex, ey]] of eraCoords.entries()) {
        const brick = makeMesh(`shield_era_brick_${idx + 1}`, eraGeo, matFrame);
        brick.position.set(ex, ey, L.glacisZ + L.glacisThick * 0.5 + 0.006 * S);
        brick.rotation.z = ex > 0 ? -0.14 : 0.14;
        animGroup.add(brick);
    }
    eraGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.074 * S, 0.016 * S, 2, 2.55));
    const bumperCoords = [
        [hw * 0.82, hh * 0.54],
        [-hw * 0.82, hh * 0.54],
        [hw * 0.84, -hh * 0.24],
        [-hw * 0.84, -hh * 0.24]
    ];
    for (const [idx, [bx, by]] of bumperCoords.entries()) {
        const bump = makeMesh(`shield_corner_bumper_${idx + 1}`, bumperGeo, matMetal);
        bump.position.set(bx, by, L.chassisZ + 0.018 * S);
        animGroup.add(bump);
    }
    bumperGeo.dispose();

    // Oversized Domed Hex Bolts (1.6x vinyl hardware rule)
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.018 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const boltCoords = [
        [-hw * 0.52, hh * 0.78], [hw * 0.52, hh * 0.78],
        [-hw * 0.66, hh * 0.24], [hw * 0.66, hh * 0.24],
        [-hw * 0.64, -hh * 0.18], [hw * 0.64, -hh * 0.18],
        [-hw * 0.36, -hh * 0.72], [hw * 0.36, -hh * 0.72]
    ];
    for (const [idx, [rx, ry]] of boltCoords.entries()) {
        const bolt = makeMesh(`shield_armor_bolt_${idx + 1}`, boltGeo, matMetal);
        bolt.position.set(rx, ry, L.glacisZ + L.glacisThick * 0.5 + 0.004 * S);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Asymmetric Hero Focal Accent: Upper-Left (+X) Tactical Sensor Antenna & Shoulder Collar
    const mastBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.056 * S, 0.012 * S, 2, 2.5));
    const mastBase = markNamedPart(makeMesh('shield_sensor_pod', mastBaseGeo, matFrame));
    mastBase.position.set(hw * 0.56, hh * 0.94, L.chassisZ + 0.008 * S);
    animGroup.add(mastBase);
    mastBaseGeo.dispose();

    const mastGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.016 * S, 0.04 * S], [0.011 * S, 0.11 * S],
        [0.014 * S, 0.135 * S], [0.007 * S, 0.165 * S], [0, 0.172 * S]
    ], 10);
    const mastMesh = markNamedPart(makeMesh('shield_comm_antenna', mastGeo, matMetal));
    mastMesh.position.set(hw * 0.56, hh * 0.96, L.chassisZ + 0.008 * S);
    animGroup.add(mastMesh);
    mastGeo.dispose();

    // 512px Front Tactical Unit Emblem Decal on Upper Glacis
    const frontDecalMat = makeCanvasDecal('mat_shd_front_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.16, h * 0.24);
        ctx2d.lineTo(w * 0.34, h * 0.24);
        ctx2d.lineTo(w * 0.24, h * 0.76);
        ctx2d.lineTo(w * 0.06, h * 0.76);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(pal.unit, w * 0.58, h * 0.58, w * 0.56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('AEGIS // MK-IV', w * 0.58, h * 0.80, w * 0.56);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.20 });
    mountSurfaceDecal('shield_unit_emblem', upperPlate, frontDecalMat, [L.w * 0.44, 0.125 * S], {
        face: '+z', offsetUV: [0, -0.055 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Optional Deployable Reactive Side Wing Plates (`hasReactiveWings` structure knob)
    if (hasReactiveWings) {
        const wingPts = [
            [-L.wingW * 0.46, L.wingH * 0.48],
            [L.wingW * 0.34, L.wingH * 0.36],
            [L.wingW * 0.50, 0],
            [L.wingW * 0.32, -L.wingH * 0.42],
            [-L.wingW * 0.46, -L.wingH * 0.48]
        ];
        const wingGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, L.wingThick, 0.011 * S, {
            axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
        }), 0.14);
        const wingPtsR = wingPts.map(([x, y]) => [-x, y]).reverse();
        const wingGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPtsR, L.wingThick, 0.011 * S, {
            axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
        }), 0.14);
        const wingTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.wingH * 0.62, L.wingThick * 0.72, 0.008 * S, 2, 2.5));
        const wingGlowGeo = makeRoundedBox(0.016 * S, L.wingH * 0.42, 0.014 * S, 0.004 * S, 1, 2.4);

        for (const sx of [1, -1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const pivotName = `wing_${sideTag}_pivot`;
            const limitsX = sx > 0 ? [0, L.wingSlideMax] : [-L.wingSlideMax, 0];
            const wingPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sx * (hw * 0.92), L.bossY, L.chassisZ + 0.014 * S], {
                role: 'reactive_wing_slide', kind: 'prismatic_slide', axes: ['x'],
                limitsMeters: { x: limitsX }, defaultOpenRatio: 0.25
            }));
            const wingOffset = makeOffsetGroup(wingPivot, `wing_${sideTag}_offset`, {
                rot: [0, 0, 0], pos: [sx * (0.018 * S), 0, 0]
            });

            const wingMesh = markNamedPart(makeMesh(`shield_reactive_wing_${sideTag}`, sx > 0 ? wingGeoL : wingGeoR, matArmor));
            wingMesh.position.set(sx * (L.wingW * 0.44), 0, 0);
            wingOffset.add(wingMesh);

            const wingTrim = makeMesh(`shield_wing_trim_${sideTag}`, wingTrimGeo, matTrim);
            wingTrim.position.set(sx * (L.wingW * 0.76), 0, 0.008 * S);
            wingOffset.add(wingTrim);

            const wingGlow = makeMesh(`shield_wing_glow_${sideTag}`, wingGlowGeo, matGlow, false);
            wingGlow.position.set(sx * (L.wingW * 0.52), 0, L.wingThick * 0.5 + 0.004 * S);
            wingOffset.add(wingGlow);

            for (const sy of [-1, 1]) {
                makeStrutBetween(
                    `shield_wing_rail_${sideTag}_${sy > 0 ? 'top' : 'bot'}`,
                    [-sx * (L.wingSlideMax + 0.045 * S), sy * (L.wingH * 0.26), -0.010 * S],
                    [sx * (L.wingW * 0.36), sy * (L.wingH * 0.26), -0.010 * S],
                    [0.014 * S, 0.014 * S],
                    matMetal,
                    { embed: 0.010 * S, radialSeg: 8, parent: wingOffset }
                );
            }
        }
        wingGeoL.dispose();
        wingGeoR.dispose();
        wingTrimGeo.dispose();
        wingGlowGeo.dispose();
    }

    // 7. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.bossY, L.bossZ + 0.045 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_mech_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}