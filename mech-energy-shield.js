// Asset: mech_energy_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi sci-fi mecha energy shield with hexagonal armor chassis,
// rotating core_pivot plasma reactor, deployable side emitter wings, and full -Z forearm cradle.

export const meta = {
    id: 'mech_energy_shield',
    name: 'Mech Energy Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'energy_core', 'deployable_wings'],
    sceneTags: ['weapon', 'shield', 'mech', 'scifi', 'energy_shield', 'aegis', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_white', options: ['vanguard_white', 'stealth_obsidian', 'ace_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.64, min: 0.48, max: 0.82, step: 0.06 },
        shieldHeight: { type: 'number', group: 'proportion', default: 0.94, min: 0.72, max: 1.16, step: 0.06 },
        hasSideEmitterWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Aegis', values: { colorway: 'vanguard_white', accentColor: '', shieldWidth: 0.64, shieldHeight: 0.94, hasSideEmitterWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tactical Buckler', values: { colorway: 'stealth_obsidian', accentColor: '', shieldWidth: 0.48, shieldHeight: 0.72, hasSideEmitterWings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Fortress Wall', values: { colorway: 'ace_crimson', accentColor: '', shieldWidth: 0.82, shieldHeight: 1.16, hasSideEmitterWings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharge Matrix', values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', shieldWidth: 0.68, shieldHeight: 0.98, hasSideEmitterWings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Striker Kite Frame', values: { colorway: 'ace_crimson', accentColor: '#FF9E2C', shieldWidth: 0.56, shieldHeight: 1.04, hasSideEmitterWings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['scifi_mech_walker', 'plasma_beam_rifle', 'mech_thruster_pack', 'tactical_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_white', 'stealth_obsidian', 'ace_crimson'], 'vanguard_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldWidth = clamp(options.shieldWidth, 0.48, 0.82, 0.64);
    const shieldHeight = clamp(options.shieldHeight, 0.72, 1.16, 0.94);
    const hasSideEmitterWings = options.hasSideEmitterWings !== undefined ? Boolean(options.hasSideEmitterWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, shieldWidth, shieldHeight, hasSideEmitterWings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic', hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        vanguard_white: { armor: '#E6ECF2', frame: '#3A424E', trim: '#B8C4D0', rubber: '#2B3038', strap: '#4B5360', glow: '#00E5FF', glass: '#58E4FF' },
        stealth_obsidian: { armor: '#353C47', frame: '#232830', trim: '#7E8A9A', rubber: '#1F2329', strap: '#3F4652', glow: '#00E5FF', glass: '#4CC9F0' },
        ace_crimson: { armor: '#C93B4B', frame: '#2E333B', trim: '#D4A24C', rubber: '#282C33', strap: '#4E3830', glow: '#FF9E2C', glass: '#FFB85C' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_white;
    const glowHex = resolveHex(accentColor, pal.glow);
    const glassHex = resolveHex(accentColor, pal.glass);

    const L = strictLayout({
        S,
        w: shieldWidth * S,
        halfW: shieldWidth * 0.5 * S,
        h: shieldHeight * S,
        halfH: shieldHeight * 0.5 * S,
        frameD: 0.068 * S,
        armorD: 0.032 * S,
        chassisZ: 0.088 * S,
        backFaceZ: 0.054 * S,
        frontFaceZ: 0.146 * S,
        coreY: 0.045 * S,
        coreZ: 0.148 * S,
        rCore: 0.052 * S,
        rRing: 0.118 * S,
        rRivet: 0.012 * S,
        gripLen: 0.21 * S,
        rGrip: 0.023 * S,
        wingSpan: 0.165 * S,
        wingH: shieldHeight * 0.54 * S,
        hasSideEmitterWings
    });

    const matArmor = makeMat('mat_shd_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_shd_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_shd_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_shd_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matStrap = makeMat('mat_shd_strap', 'secondary_trim', {
        color: pal.strap, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matEnergyGlass = makeMat('mat_shd_energy_glass', 'glass_clear', {
        color: glassHex, roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matGlow = makeMat('mat_shd_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 1.35, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_white;
        const g = rHex(applied.accentColor, p.glow);
        const gl = rHex(applied.accentColor, p.glass);
        if (matByName.mat_shd_armor) matByName.mat_shd_armor.color.set(p.armor);
        if (matByName.mat_shd_frame) matByName.mat_shd_frame.color.set(p.frame);
        if (matByName.mat_shd_trim) matByName.mat_shd_trim.color.set(p.trim);
        if (matByName.mat_shd_rubber) matByName.mat_shd_rubber.color.set(p.rubber);
        if (matByName.mat_shd_strap) matByName.mat_shd_strap.color.set(p.strap);
        if (matByName.mat_shd_energy_glass) {
            matByName.mat_shd_energy_glass.color.set(gl);
            setDayEmissive(matByName.mat_shd_energy_glass, g, 0.16);
            setNightEmissive(matByName.mat_shd_energy_glass, g, 0.55);
        }
        if (matByName.mat_shd_glow) {
            matByName.mat_shd_glow.color.set(g);
            setDayEmissive(matByName.mat_shd_glow, g, 0.38);
            setNightEmissive(matByName.mat_shd_glow, g, 1.55);
        }
    });

    // ---- 1. Inner Dark Metallic Chassis Frame (Hex-Kite Silhouette) ----
    const hw = L.halfW;
    const hh = L.halfH;
    const chassisPts = [
        [0, hh],
        [hw * 0.74, hh * 0.86],
        [hw, hh * 0.38],
        [hw * 0.92, -hh * 0.28],
        [hw * 0.58, -hh * 0.78],
        [0, -hh],
        [-hw * 0.58, -hh * 0.78],
        [-hw * 0.92, -hh * 0.28],
        [-hw, hh * 0.38],
        [-hw * 0.74, hh * 0.86]
    ];
    const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chassisPts, L.frameD, 0.014 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.14);
    const chassisMesh = markNamedPart(makeMesh('shield_chassis_frame', chassisGeo, matFrame));
    chassisMesh.position.set(0, 0, L.chassisZ);
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    // ---- 2. Stepped Front Armor Plates (Upper Brow, Lower Pike & Side Cheeks) ----
    const browPts = [
        [0, hh * 0.96],
        [hw * 0.68, hh * 0.82],
        [hw * 0.86, hh * 0.44],
        [hw * 0.46, hh * 0.34],
        [0, hh * 0.48],
        [-hw * 0.46, hh * 0.34],
        [-hw * 0.86, hh * 0.44],
        [-hw * 0.68, hh * 0.82]
    ];
    const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(browPts, L.armorD, 0.010 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }), 0.14);
    const browMesh = markNamedPart(makeMesh('shield_brow_armor', browGeo, matArmor));
    browMesh.position.set(0, 0, L.chassisZ + L.frameD * 0.5 + L.armorD * 0.32);
    animGroup.add(browMesh);
    browGeo.dispose();

    const lowerPts = [
        [0, -hh * 0.34],
        [hw * 0.44, -hh * 0.24],
        [hw * 0.78, -hh * 0.34],
        [hw * 0.50, -hh * 0.76],
        [0, -hh * 0.96],
        [-hw * 0.50, -hh * 0.76],
        [-hw * 0.78, -hh * 0.34],
        [-hw * 0.44, -hh * 0.24]
    ];
    const lowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lowerPts, L.armorD, 0.010 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }), 0.14);
    const lowerMesh = markNamedPart(makeMesh('shield_lower_armor', lowerGeo, matArmor));
    lowerMesh.position.set(0, 0, L.chassisZ + L.frameD * 0.5 + L.armorD * 0.32);
    animGroup.add(lowerMesh);
    lowerGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, hh * 0.74, 0.042 * S, 0.014 * S, 2, 2.45));
    const ventGeo = makeRecessedPanel(0.056 * S, 0.11 * S, 0.020 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`shield_cheek_armor_${tag}`, cheekGeo, matArmor));
        cheek.position.set(sx * (hw * 0.80), L.coreY, L.chassisZ + L.frameD * 0.5 + 0.014 * S);
        animGroup.add(cheek);

        const vent = makeMesh(`shield_cheek_vent_${tag}`, ventGeo, matTrim);
        vent.position.set(sx * (hw * 0.80), L.coreY - 0.11 * S, L.chassisZ + L.frameD * 0.5 + 0.036 * S);
        animGroup.add(vent);

        for (const vy of [0.22, -0.22]) {
            const riv = makeMesh(`shield_rivet_${tag}_${vy > 0 ? 'top' : 'bot'}`, rivetGeo, matTrim);
            riv.position.set(sx * (hw * 0.78), L.coreY + vy * S, L.chassisZ + L.frameD * 0.5 + 0.036 * S);
            animGroup.add(riv);
        }
    }
    cheekGeo.dispose();
    ventGeo.dispose();

    // Crown & Pike Heavy Bumper Caps (Top & Bottom Silhouette Accents)
    const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(hw * 0.56, 0.072 * S, L.frameD + 0.028 * S, 0.016 * S, 2, 2.5));
    const crownCap = markNamedPart(makeMesh('shield_crown_bumper', crownCapGeo, matTrim));
    crownCap.position.set(0, hh * 0.94, L.chassisZ + 0.006 * S);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    const pikeCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.085 * S, 0.08 * S], [0.085 * S, 0.08 * S], [0.055 * S, -0.045 * S], [0, -0.095 * S], [-0.055 * S, -0.045 * S]
    ], L.frameD + 0.024 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.15);
    const pikeCap = markNamedPart(makeMesh('shield_pike_bumper', pikeCapGeo, matTrim));
    pikeCap.position.set(0, -hh * 0.92, L.chassisZ + 0.004 * S);
    animGroup.add(pikeCap);
    pikeCapGeo.dispose();

    // Asymmetric Hero Focal Accent: Upper-Left (+X) Tactical Sensor & Antenna Pod
    const sensorPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.105 * S, 0.064 * S, 0.014 * S, 2, 2.4));
    const sensorPod = markNamedPart(makeMesh('shield_sensor_pod_l', sensorPodGeo, matFrame));
    sensorPod.position.set(hw * 0.52, hh * 0.78, L.chassisZ + L.frameD * 0.5 + 0.022 * S);
    animGroup.add(sensorPod);
    sensorPodGeo.dispose();

    const sensorLensGeo = makeRoundedBox(0.042 * S, 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.3);
    const sensorLens = makeMesh('shield_sensor_lens', sensorLensGeo, matGlow, false);
    sensorLens.position.set(hw * 0.52, hh * 0.79, L.chassisZ + L.frameD * 0.5 + 0.054 * S);
    animGroup.add(sensorLens);
    sensorLensGeo.dispose();

    const antennaMast = makeStrutBetween(
        'shield_sensor_antenna',
        [hw * 0.56, hh * 0.80, L.chassisZ + 0.018 * S],
        [hw * 0.62, hh * 1.07, L.chassisZ + 0.008 * S],
        [0.010 * S, 0.005 * S],
        matTrim,
        { embedA: 0.02 * S, embedB: 0, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(antennaMast);

    // Upper-Right (-X) 512px Tactical Unit Stencil Decal on Brow Armor
    const emblemMat = makeCanvasDecal('mat_shd_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.frame;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.08);
        ctx2d.lineTo(w * 0.90, h * 0.30);
        ctx2d.lineTo(w * 0.78, h * 0.84);
        ctx2d.lineTo(w * 0.5, h * 0.94);
        ctx2d.lineTo(w * 0.22, h * 0.84);
        ctx2d.lineTo(w * 0.10, h * 0.30);
        ctx2d.closePath();
        ctx2d.fillStyle = pal.frame;
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 116px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('07', w * 0.5, h * 0.48, w * 0.62);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('AEGIS', w * 0.5, h * 0.74, w * 0.58);
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.22 });
    mountSurfaceDecal('shield_unit_emblem', browMesh, emblemMat, [0.135 * S, 0.135 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [-hw * 0.38, hh * 0.62], parent: animGroup
    });

    // ---- 3. Recessed Emitter Bay, Translucent Energy Field & Rotating Core Reactor ----
    const bayW = hw * 1.18;
    const bayH = hh * 0.86;
    const emitterBayGeo = makeRecessedPanel(bayW, bayH, 0.036 * S, 0.034 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
    const emitterBay = markNamedPart(makeMesh('shield_emitter_bay', emitterBayGeo, matFrame));
    emitterBay.position.set(0, L.coreY, L.chassisZ + L.frameD * 0.5 + 0.012 * S);
    animGroup.add(emitterBay);
    emitterBayGeo.dispose();

    // Hexagonal Hard-Light Energy Barrier Plate (FrontSide, depthWrite: false)
    const fieldPts = [
        [0, hh * 0.42],
        [hw * 0.64, hh * 0.24],
        [hw * 0.64, -hh * 0.20],
        [0, -hh * 0.36],
        [-hw * 0.64, -hh * 0.20],
        [-hw * 0.64, hh * 0.24]
    ];
    const fieldGeo = makeBeveledExtrude(fieldPts, 0.014 * S, 0.004 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    });
    const fieldMesh = markNamedPart(makeMesh('shield_energy_field', fieldGeo, matEnergyGlass, false));
    fieldMesh.position.set(0, L.coreY, L.frontFaceZ + 0.016 * S);
    animGroup.add(fieldMesh);
    fieldGeo.dispose();

    // 4 Corner Localized Emitter Projector Nodes
    const nodeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, 0.036 * S, 0.010 * S, 2, 2.4));
    const nodeLensGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.2);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
            const nx = sx * (bayW * 0.46);
            const ny = L.coreY + sy * (bayH * 0.42);
            const nf = makeMesh(`emitter_node_housing_${tag}`, nodeFrameGeo, matTrim);
            nf.position.set(nx, ny, L.chassisZ + L.frameD * 0.5 + 0.022 * S);
            animGroup.add(nf);

            const nl = makeMesh(`emitter_node_glow_${tag}`, nodeLensGeo, matGlow, false);
            nl.position.set(nx, ny, L.chassisZ + L.frameD * 0.5 + 0.038 * S);
            animGroup.add(nl);
        }
    }
    nodeFrameGeo.dispose();
    nodeLensGeo.dispose();

    // Central core_pivot (role: 'energy_core') + Gyro Ring (ring_1_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.18);
    corePivot.add(makeMesh('shield_core_crystal', coreCrystalGeo, matGlow, false));
    coreCrystalGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, L.coreZ - 0.008 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gyroRingGeo = new THREE.TorusGeometry(L.rRing, 0.015 * S, 8, 24);
    ringPivot.add(makeMesh('shield_gyro_ring', gyroRingGeo, matTrim));
    gyroRingGeo.dispose();

    const gyroTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.024 * S, 0.006 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const tab = makeMesh(`shield_gyro_tab_${i}`, gyroTabGeo, matFrame);
        tab.position.set(Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing, 0);
        tab.rotation.z = ang - Math.PI * 0.5;
        ringPivot.add(tab);
    }
    gyroTabGeo.dispose();

    // ---- 4. Deployable Side Emitter Wings (Structure Knob: hasSideEmitterWings) ----
    if (L.hasSideEmitterWings) {
        const wh = L.wingH * 0.5;
        const ws = L.wingSpan;
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const wingPivot = markNamedPart(mountPivotAtLocal(
                `wing_${tag}_pivot`,
                animGroup,
                [sx * (hw * 0.92), L.coreY, L.chassisZ + 0.008 * S],
                {
                    role: 'deployable_wing', order: 'XYZ', axes: ['y'],
                    limitsDeg: sx > 0 ? { y: [-32, 18] } : { y: [-18, 32] }
                }
            ));
            const wingOffset = makeOffsetGroup(wingPivot, `wing_${tag}_offset`, { rot: [0, sx * -0.18, 0], pos: [0, 0, 0] });

            const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.14 * S, 0.054 * S, 0.012 * S, 2, 2.4));
            const knuckle = makeMesh(`wing_knuckle_${tag}`, knuckleGeo, matTrim);
            knuckle.position.set(sx * 0.006 * S, 0, 0);
            wingOffset.add(knuckle);
            knuckleGeo.dispose();

            const wPts = sx > 0
                ? [[0, wh * 0.72], [ws * 0.85, wh], [ws, wh * 0.42], [ws * 0.78, -wh * 0.65], [ws * 0.26, -wh], [0, -wh * 0.72]]
                : [[0, wh * 0.72], [-ws * 0.85, wh], [-ws, wh * 0.42], [-ws * 0.78, -wh * 0.65], [-ws * 0.26, -wh], [0, -wh * 0.72]];
            const wBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wPts, 0.030 * S, 0.008 * S, {
                axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
            }), 0.14);
            const wBlade = markNamedPart(makeMesh(`wing_armor_${tag}`, wBladeGeo, matArmor));
            wBlade.position.set(sx * 0.018 * S, 0, 0.004 * S);
            wingOffset.add(wBlade);
            wBladeGeo.dispose();

            const wFieldPts = sx > 0
                ? [[ws * 0.72, wh * 0.82], [ws * 1.42, wh * 0.64], [ws * 1.32, -wh * 0.56], [ws * 0.68, -wh * 0.78]]
                : [[-ws * 0.72, wh * 0.82], [-ws * 1.42, wh * 0.64], [-ws * 1.32, -wh * 0.56], [-ws * 0.68, -wh * 0.78]];
            const wFieldGeo = makeBeveledExtrude(wFieldPts, 0.012 * S, 0.003 * S, {
                axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
            });
            const wField = makeMesh(`wing_energy_vane_${tag}`, wFieldGeo, matEnergyGlass, false);
            wField.position.set(sx * 0.018 * S, 0, 0.016 * S);
            wingOffset.add(wField);
            wFieldGeo.dispose();

            const wStripGeo = makeRoundedBox(0.022 * S, wh * 0.92, 0.022 * S, 0.006 * S, 2, 2.2);
            const wStrip = makeMesh(`wing_emitter_strip_${tag}`, wStripGeo, matGlow, false);
            wStrip.position.set(sx * (ws * 0.76), 0, 0.018 * S);
            wingOffset.add(wStrip);
            wStripGeo.dispose();

            makeStrutBetween(
                `wing_brace_${tag}`,
                [-sx * 0.025 * S, 0, -0.006 * S],
                [sx * (ws * 0.55), 0, 0.004 * S],
                [0.014 * S, 0.012 * S],
                matFrame,
                { embedA: 0.018 * S, embedB: 0.018 * S, radialSeg: 8, parent: wingOffset }
            );
        }
    }

    // ---- 5. Detailed -Z Backside Ergonomics (Grip at [0,0,0], Forearm Cradle, Straps & Power Cell) ----
    const gripRes = buildSculptedWeaponGrip({ grip: matRubber, metal: matTrim, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'shield_grip_handle'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Top & Bottom Steel Grip Stanchion Brackets Bridging Grip [0,0,0] into Chassis -Z Back Face
    const stanchionTop = makeStrutBetween(
        'grip_stanchion_top',
        [0, L.gripLen * 0.44, 0],
        [0, L.gripLen * 0.52, L.backFaceZ + 0.024 * S],
        [0.018 * S, 0.022 * S],
        matTrim,
        { embedA: 0.016 * S, embedB: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
    const stanchionBot = makeStrutBetween(
        'grip_stanchion_bot',
        [0, -L.gripLen * 0.44, 0],
        [0, -L.gripLen * 0.52, L.backFaceZ + 0.024 * S],
        [0.018 * S, 0.022 * S],
        matTrim,
        { embedA: 0.016 * S, embedB: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(stanchionTop);
    markNamedPart(stanchionBot);

    // Forearm Cradle Backplate & Cushioned Rubber Arm Pad
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.34 * S, 0.036 * S, 0.012 * S, 2, 2.4));
    const cradle = markNamedPart(makeMesh('shield_forearm_cradle', cradleGeo, matFrame));
    cradle.position.set(0, -0.18 * S, L.backFaceZ - 0.008 * S);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const padGeo = makeRoundedBox(0.145 * S, 0.27 * S, 0.026 * S, 0.010 * S, 2, 2.35);
    const armPad = markNamedPart(makeMesh('shield_forearm_cushion', padGeo, matRubber));
    armPad.position.set(0, -0.18 * S, L.backFaceZ - 0.028 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    // Dual Curved Forearm Locking Straps + Chunky Clasp Buckles
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.022 * S, 0.006 * S, 2, 2.3));
    for (const [idx, sy] of [-0.11 * S, -0.25 * S].entries()) {
        const strapPts = [
            [-0.088 * S, sy, L.backFaceZ + 0.004 * S],
            [-0.095 * S, sy, L.backFaceZ - 0.056 * S],
            [-0.056 * S, sy, L.backFaceZ - 0.112 * S],
            [0, sy, L.backFaceZ - 0.126 * S],
            [0.056 * S, sy, L.backFaceZ - 0.112 * S],
            [0.095 * S, sy, L.backFaceZ - 0.056 * S],
            [0.088 * S, sy, L.backFaceZ + 0.004 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.016 * S, 18, 8, { profile: 'strap', aspect: 0.42 });
        const strapMesh = markNamedPart(makeMesh(`shield_forearm_strap_${idx + 1}`, strapGeo, matStrap));
        animGroup.add(strapMesh);
        strapGeo.dispose();

        const buckle = makeMesh(`shield_strap_buckle_${idx + 1}`, buckleGeo, matTrim);
        buckle.position.set(0, sy, L.backFaceZ - 0.128 * S);
        animGroup.add(buckle);
    }
    buckleGeo.dispose();

    // Upper-Back Reactor Power-Cell Pack, Heat-Sink Fins & Circular Charge Gauge Decal
    const packW = hw * 0.92;
    const packH = hh * 0.44;
    const powerPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(packW, packH, 0.058 * S, 0.014 * S, 2, 2.45));
    const powerPack = markNamedPart(makeMesh('shield_rear_power_pack', powerPackGeo, matArmor));
    powerPack.position.set(0, hh * 0.44, L.backFaceZ - 0.018 * S);
    animGroup.add(powerPack);
    powerPackGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, packH * 0.68, 0.036 * S, 0.005 * S, 2, 2.3));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        for (const fIdx of [0, 1]) {
            const fin = makeMesh(`rear_heatsink_fin_${tag}_${fIdx}`, finGeo, matFrame);
            fin.position.set(sx * (packW * 0.30 + fIdx * 0.032 * S), hh * 0.44, L.backFaceZ - 0.048 * S);
            animGroup.add(fin);
        }
        const bolt = makeMesh(`rear_pack_bolt_${tag}`, rivetGeo, matTrim);
        bolt.position.set(sx * (packW * 0.42), hh * 0.56, L.backFaceZ - 0.046 * S);
        animGroup.add(bolt);
    }
    finGeo.dispose();
    rivetGeo.dispose();

    const gaugeMat = makeCanvasDecal('mat_shd_rear_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 16;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, -Math.PI * 0.75, Math.PI * 0.55);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('98%', w * 0.5, h * 0.52, w * 0.52);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.15, emissive: glowHex, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });
    mountSurfaceDecal('shield_rear_charge_gauge', powerPack, gaugeMat, [0.095 * S, 0.095 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.coreY, L.frontFaceZ + 0.028 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_body', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}