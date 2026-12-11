// Asset: energy_laser_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi sci-fi plasma laser blade with sculpted emitter guard, rotating energy core & skinned lanyard.
// Rig: handheld_showcase | Pivot: grip-center ([0,0,0]) | Tip: +Y | Cutting Edge: ±Z | Spine: X

export const meta = {
    id: 'energy_laser_blade',
    name: 'Energy Laser Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'laser_blade', 'scifi', 'cyber', 'energy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.66, max: 1.12, step: 0.06 },
        emitterWidth: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.40, step: 0.04 },
        hasSideQuillons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ion Vanguard Blade', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.90, emitterWidth: 0.30, hasSideQuillons: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pulse Shortblade', values: { rarity: 'rare', accentColor: '', bladeLength: 0.66, emitterWidth: 0.22, hasSideQuillons: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Overdrive Greatsaber', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.12, emitterWidth: 0.40, hasSideQuillons: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Crimson Plasma Surge', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.96, emitterWidth: 0.32, hasSideQuillons: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Striker', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.78, emitterWidth: 0.38, hasSideQuillons: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cyber_trooper_hero', 'plasma_aegis_buckler', 'holo_energy_cell', 'cyber_pulse_rifle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeDiamondBlade, makeTaperedTube, makeLatheProfile, makeFaceted,
        makeVolumetricShellPair, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerMaterialEffect,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.66, 1.12, 0.90);
    const emitterWidth = clamp(options.emitterWidth, 0.22, 0.40, 0.30);
    const hasSideQuillons = options.hasSideQuillons !== undefined ? Boolean(options.hasSideQuillons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, emitterWidth, hasSideQuillons, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper' });

    const PALETTES = {
        rare: { titanium: '#C2CEDB', trim: '#566478', frame: '#2B313C', grip: '#262A32', lanyard: '#2F6FD6', glow: '#00E5FF' },
        epic: { titanium: '#B8C2D4', trim: '#534572', frame: '#232632', grip: '#2A2530', lanyard: '#A371F7', glow: '#FF3B6B' },
        legendary: { titanium: '#DCE4EE', trim: '#D4A24C', frame: '#2A303B', grip: '#252930', lanyard: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.27 * S,
        rGrip: 0.025 * S,
        guardW: emitterWidth * S,
        guardH: 0.092 * S,
        guardThickX: 0.072 * S,
        housingThickX: 0.068 * S,
        housingH: 0.115 * S,
        housingD: 0.145 * S,
        crownH: 0.056 * S,
        rCore: 0.032 * S,
        rRing: 0.058 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.132 * S,
        bladeWShoulder: 0.156 * S,
        bladeThickX: 0.048 * S,
        hasSideQuillons
    });

    const matTitanium = makeMat('mat_laser_titanium', 'primary_surface', {
        color: pal.titanium, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_laser_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matFrame = makeMat('mat_laser_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80,
        microKind: 'carbon_weave'
    });
    const matGrip = makeMat('mat_laser_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matLanyard = makeMat('mat_laser_lanyard', 'cloth_accent', {
        color: pal.lanyard, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_laser_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matPlasmaCore = makeMat('mat_laser_plasma', 'emissive_core', {
        color: '#E8FCFF', roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.58,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.58,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matPlasmaHalo = makeMat('mat_laser_halo', 'glass_clear', {
        color: glowHex, roughness: 0.08, metalness: 0.06,
        transparent: true, opacity: 0.26, depthWrite: false,
        side: THREE.FrontSide, transparentLayer: 'outer',
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerMaterialEffect(matCore, { pulseHz: 1.8, pulseAmpRange: [0.85, 1.15] });
    registerMaterialEffect(matPlasmaCore, { pulseHz: 2.4, pulseAmpRange: [0.88, 1.12] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_laser_titanium) matByName.mat_laser_titanium.color.set(p.titanium);
        if (matByName.mat_laser_trim) matByName.mat_laser_trim.color.set(p.trim);
        if (matByName.mat_laser_frame) matByName.mat_laser_frame.color.set(p.frame);
        if (matByName.mat_laser_lanyard) matByName.mat_laser_lanyard.color.set(p.lanyard);
        if (matByName.mat_laser_core) {
            matByName.mat_laser_core.color.set(g);
            setDayEmissive(matByName.mat_laser_core, g, 0.48);
            setNightEmissive(matByName.mat_laser_core, g, 1.55);
        }
        if (matByName.mat_laser_plasma) {
            setDayEmissive(matByName.mat_laser_plasma, g, 0.58);
            setNightEmissive(matByName.mat_laser_plasma, g, 1.35);
        }
        if (matByName.mat_laser_halo) {
            matByName.mat_laser_halo.color.set(g);
            setDayEmissive(matByName.mat_laser_halo, g, 0.35);
            setNightEmissive(matByName.mat_laser_halo, g, 0.95);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'weapon_hilt_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.024 * S], [-hw * 0.68, -0.032 * S], [0, -0.044 * S],
        [hw * 0.68, -0.032 * S], [hw, 0.024 * S], [hw * 0.88, 0.056 * S],
        [hw * 0.36, 0.038 * S], [0, 0.054 * S], [-hw * 0.36, 0.038 * S], [-hw * 0.88, 0.056 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('emitter_crossguard', guardGeo, matTitanium));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const housingY = guardY + 0.082 * S;
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingThickX, L.housingH, L.housingD, 0.012 * S, 2, 2.55));
    const housingMesh = markNamedPart(makeMesh('emitter_core_housing', housingGeo, matFrame));
    housingMesh.position.set(0, housingY, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    const crownY = housingY + L.housingH * 0.5 + L.crownH * 0.32;
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.crownH * 0.5],
        [0.052 * S, -L.crownH * 0.5],
        [0.058 * S, -L.crownH * 0.12],
        [0.046 * S, L.crownH * 0.35],
        [0.050 * S, L.crownH * 0.5],
        [0, L.crownH * 0.5]
    ], 16, [0.76, 1.0, 1.24], 32), 0.12);
    const crownMesh = markNamedPart(makeMesh('emitter_collar_crown', crownGeo, matTrim));
    crownMesh.position.set(0, crownY, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const ventGeoZPos = bakeConvexEdgeHighlight(makeRecessedPanel(0.044 * S, 0.068 * S, 0.016 * S, 0.008 * S, 0.009 * S, 0.003 * S, { upAxis: '+z' }));
    const ventF = makeMesh('emitter_vent_front', ventGeoZPos, matTitanium);
    ventF.position.set(0, housingY, L.housingD * 0.5 + 0.006 * S);
    animGroup.add(ventF);
    ventGeoZPos.dispose();

    const ventGeoZNeg = bakeConvexEdgeHighlight(makeRecessedPanel(0.044 * S, 0.068 * S, 0.016 * S, 0.008 * S, 0.009 * S, 0.003 * S, { upAxis: '-z' }));
    const ventB = makeMesh('emitter_vent_rear', ventGeoZNeg, matTitanium);
    ventB.position.set(0, housingY, -(L.housingD * 0.5 + 0.006 * S));
    animGroup.add(ventB);
    ventGeoZNeg.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.14, 0.014 * S, 0.036 * S, 0.004 * S, 2, 2.4));
    for (const [idx, fy] of [-0.022 * S, 0.016 * S].entries()) {
        for (const sz of [-1, 1]) {
            const fin = makeMesh(`emitter_cooling_fin_${sz > 0 ? 'f' : 'b'}_${idx + 1}`, finGeo, matTrim);
            fin.position.set(0, guardY + fy, sz * (hw * 0.56));
            animGroup.add(fin);
        }
    }
    finGeo.dispose();

    const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`emitter_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
            bolt.position.set(sx * (L.guardThickX * 0.51), guardY + 0.008 * S, sz * (hw * 0.72));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const hudDecalMat = makeCanvasDecal('mat_laser_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 4; i++) {
            ctx2d.fillRect(46 + i * 96, 56, 72, 130);
        }
        ctx2d.fillStyle = '#E8F4FF';
        ctx2d.font = 'bold 64px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('980nm', w * 0.5, 290, w - 64);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(46, 336, w - 92, 24);
        ctx2d.fillStyle = '#E8F4FF';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('ION-MK4', w * 0.5, 434, w - 64);
    }, {
        width: 512, height: 512, roughness: 0.24, metalness: 0.20,
        transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('emitter_hud_decal_l', housingMesh, hudDecalMat, [L.housingD * 0.62, L.housingH * 0.56], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const badgeDecalMat = makeCanvasDecal('mat_laser_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = pal.trim;
        for (let i = 0; i < 5; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(40 + i * 86, 48);
            ctx2d.lineTo(84 + i * 86, 48);
            ctx2d.lineTo(54 + i * 86, 148);
            ctx2d.lineTo(10 + i * 86, 148);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 58px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CLASS-IV', w * 0.5, 290, w - 64);
        ctx2d.fillStyle = '#C8D6E5';
        ctx2d.font = 'bold 44px monospace';
        ctx2d.fillText('CAUTION', w * 0.5, 396, w - 64);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24, transparent: false });
    mountSurfaceDecal('emitter_hud_decal_r', housingMesh, badgeDecalMat, [L.housingD * 0.58, L.housingH * 0.52], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.088 * S, 0.044 * S, 0.009 * S, 2, 2.5));
    const batteryPod = markNamedPart(makeMesh('hilt_battery_pod', podGeo, matFrame));
    batteryPod.position.set(-L.rGrip * 1.12, gripRes.topY - 0.048 * S, -L.rGrip * 0.72);
    animGroup.add(batteryPod);
    podGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [-L.rGrip * 1.12, gripRes.topY - 0.018 * S, -L.rGrip * 0.72],
        [-L.guardThickX * 0.66, guardY + 0.010 * S, -L.housingD * 0.42],
        [-L.housingThickX * 0.42, housingY - 0.008 * S, -L.housingD * 0.36]
    ], [0.011 * S, 0.012 * S, 0.010 * S], 14, 8, { profile: 'round' });
    const powerConduit = markNamedPart(makeMesh('emitter_power_conduit', conduitGeo, matTrim));
    animGroup.add(powerConduit);
    conduitGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.026 * S, 0.005 * S, 2, 2.4));
    const clampBot = makeMesh('conduit_clamp_bot', clampGeo, matTitanium);
    clampBot.position.set(-L.rGrip * 1.12, gripRes.topY - 0.012 * S, -L.rGrip * 0.72);
    animGroup.add(clampBot);
    const clampTop = makeMesh('conduit_clamp_top', clampGeo, matTitanium);
    clampTop.position.set(-L.housingThickX * 0.46, housingY - 0.008 * S, -L.housingD * 0.38);
    animGroup.add(clampTop);
    clampGeo.dispose();

    if (L.hasSideQuillons) {
        const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.032 * S, 0.022 * S], [0.024 * S, 0.056 * S], [0.018 * S, 0.068 * S], [0, 0.068 * S]
        ], 12, null, 34), 0.12);
        const ventBladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.095 * S, 0.028 * S, 0.022 * S, 0.018 * S, 0.25), 0.12);
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const nozzle = markNamedPart(makeMesh(`quillon_nozzle_${tag}`, nozzleGeo, matFrame));
            nozzle.position.set(0, guardY + 0.028 * S, sz * (hw - 0.014 * S));
            nozzle.rotation.x = sz * (Math.PI * 0.5 - 0.18);
            animGroup.add(nozzle);

            const spike = makeMesh(`quillon_plasma_${tag}`, ventBladeGeo, matPlasmaCore, false);
            spike.position.set(0, guardY + 0.038 * S, sz * (hw + 0.042 * S));
            spike.rotation.x = sz * (Math.PI * 0.5 - 0.18);
            animGroup.add(spike);
        }
        nozzleGeo.dispose();
        ventBladeGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('emitter_core_crystal', gemGeo, matCore, false));
    gemGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, crownY + 0.008 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.007 * S, 8, 18);
    const ringMesh = makeMesh('emitter_focus_ring', ringGeo, matTrim);
    ringMesh.rotation.x = Math.PI * 0.5;
    ringPivot.add(ringMesh);
    ringGeo.dispose();

    const bladeBaseY = crownY + L.crownH * 0.22;
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0], [0.016 * S, 0], [0.024 * S, 0.16 * S],
        [0.012 * S, 0.25 * S], [-0.010 * S, 0.22 * S], [-0.020 * S, 0.09 * S]
    ], 0.028 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const prong = markNamedPart(makeMesh(`blade_focus_rail_${sz > 0 ? 'f' : 'b'}`, prongGeo, matTitanium));
        prong.position.set(0, bladeBaseY - 0.018 * S, sz * (L.bladeWBase * 0.44));
        if (sz < 0) prong.rotation.y = Math.PI;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
        L.bladeLen * 0.62, L.bladeWBase * 0.42, L.bladeWShoulder * 0.34, L.bladeThickX * 0.88, 0.18
    ), 0.16);
    const spineMesh = markNamedPart(makeMesh('blade_magnetic_spine', spineGeo, matFrame));
    spineMesh.position.set(0, bladeBaseY - 0.010 * S, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const plasmaBladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
        L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.16
    ), 0.15);
    const plasmaPair = makeVolumetricShellPair('blade_plasma_beam', plasmaBladeGeo, matPlasmaCore, matPlasmaHalo, {
        coreScale: 0.78, gltfSafeOpaqueCore: true
    });
    plasmaPair.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(plasmaPair.group));
    plasmaBladeGeo.dispose();

    const dRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', dRingGeo, matTrim);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    dRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyard = makeSkinnedTube('weapon_tactical_lanyard', [
        [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.140 * S, -0.015 * S]
    ], [0.014 * S, 0.020 * S, 0.008 * S], matLanyard, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(guardMesh, { name: 'col_weapon_guard', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}