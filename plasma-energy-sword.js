// Asset: plasma_energy_sword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi cyber-forged plasma energy sword with twin emitter prongs, orbital core bezel, and 512px charge telemetry.

export const meta = {
    id: 'plasma_energy_sword',
    name: 'Plasma Energy Sword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'energy_sword', 'plasma', 'scifi', 'cyber', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.66, max: 1.06, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.40, step: 0.04 },
        hasTwinProngs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ion Vanguard Blade', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.86, guardWidth: 0.30, hasTwinProngs: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tactical Plasma Edge', values: { rarity: 'rare', accentColor: '', bladeLength: 0.66, guardWidth: 0.22, hasTwinProngs: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Overdrive Greatsword', values: { rarity: 'legendary', accentColor: '#FF3B6B', bladeLength: 1.06, guardWidth: 0.40, hasTwinProngs: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cyber Night Surge', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.90, guardWidth: 0.30, hasTwinProngs: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solar Breacher', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.78, guardWidth: 0.38, hasTwinProngs: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cyber_trooper_hero', 'plasma_aegis_shield', 'pulse_carbine_rifle', 'energy_cell_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.66, 1.06, 0.86);
    const guardWidth = clamp(options.guardWidth, 0.22, 0.40, 0.30);
    const hasTwinProngs = options.hasTwinProngs !== undefined ? Boolean(options.hasTwinProngs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasTwinProngs, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#B8C6D6', guard: '#68768A', core: '#2A303B', grip: '#252A32', coil: '#C89B54', tether: '#2F6FD6', glow: '#00E5FF' },
        epic: { blade: '#C2CCE0', guard: '#4C4E6E', core: '#232634', grip: '#262430', coil: '#D4A24C', tether: '#7E57C2', glow: '#FF3B6B' },
        legendary: { blade: '#DCE6F0', guard: '#8A98AA', core: '#262C36', grip: '#242830', coil: '#D4A24C', tether: '#0097A7', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.092 * S,
        guardThickX: 0.068 * S,
        housingW: 0.062 * S,
        housingH: 0.112 * S,
        housingD: 0.168 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.142 * S,
        bladeWShoulder: 0.168 * S,
        bladeThickX: 0.050 * S,
        rCore: 0.040 * S,
        rRing: 0.036 * S,
        rRivet: 0.011 * S,
        prongLen: bladeLength * 0.30 * S
    });

    const matBlade = makeMat('mat_eswd_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGuard = makeMat('mat_eswd_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_eswd_core', 'primary_surface', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matCoil = makeMat('mat_eswd_coil', 'metal_hardware', {
        color: pal.coil, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_eswd_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matTether = makeMat('mat_eswd_tether', 'cloth_accent', {
        color: pal.tether, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matEnergy = makeMat('mat_eswd_energy', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_eswd_blade) matByName.mat_eswd_blade.color.set(p.blade);
        if (matByName.mat_eswd_guard) matByName.mat_eswd_guard.color.set(p.guard);
        if (matByName.mat_eswd_core) matByName.mat_eswd_core.color.set(p.core);
        if (matByName.mat_eswd_coil) matByName.mat_eswd_coil.color.set(p.coil);
        if (matByName.mat_eswd_tether) matByName.mat_eswd_tether.color.set(p.tether);
        if (matByName.mat_eswd_energy) {
            matByName.mat_eswd_energy.color.set(g);
            setDayEmissive(matByName.mat_eswd_energy, g, 0.40);
            setNightEmissive(matByName.mat_eswd_energy, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matEnergy }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'energy_sword_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rGrip * 1.55, 0], [L.rGrip * 1.82, 0.012 * S],
        [L.rGrip * 1.68, 0.032 * S], [0, 0.032 * S]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('emitter_collar_ring', collarGeo, matCoil));
    collarMesh.position.set(0, gripRes.topY - 0.014 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.024 * S, 0.006 * S, 2, 2.5));
    const switchPad = markNamedPart(makeMesh('ignition_switch_pad', switchGeo, matCore));
    switchPad.position.set(L.rGrip * 1.05, gripRes.topY - 0.056 * S, 0.012 * S);
    animGroup.add(switchPad);
    switchGeo.dispose();

    const switchLedGeo = makeRoundedBox(0.008 * S, 0.018 * S, 0.010 * S, 0.003 * S, 2, 2.4);
    const switchLed = makeMesh('ignition_switch_led', switchLedGeo, matEnergy, false);
    switchLed.position.set(L.rGrip * 1.05 + 0.011 * S, gripRes.topY - 0.056 * S, 0.012 * S);
    animGroup.add(switchLed);
    switchLedGeo.dispose();

    const guardY = gripRes.topY + 0.030 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.034 * S], [-hw * 0.72, -0.024 * S], [-hw * 0.30, -0.042 * S],
        [hw * 0.30, -0.042 * S], [hw * 0.72, -0.024 * S], [hw, 0.034 * S],
        [hw * 0.86, 0.058 * S], [hw * 0.34, 0.038 * S], [0, 0.054 * S],
        [-hw * 0.34, 0.038 * S], [-hw * 0.86, 0.058 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('emitter_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.013 * S, 2, 2.55));
    const housingMesh = markNamedPart(makeMesh('emitter_housing', housingGeo, matCore));
    housingMesh.position.set(0, guardY + 0.068 * S, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    for (const sz of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.040 * S, 0.066 * S, 0.020 * S, 0.008 * S, 0.007 * S, 0.004 * S, {
            upAxis: sz > 0 ? '+z' : '-z'
        });
        const vent = makeMesh(`emitter_vent_${sz > 0 ? 'f' : 'b'}`, ventGeo, matGuard);
        vent.position.set(0, guardY + 0.068 * S, sz * (L.housingD * 0.5 + 0.006 * S));
        animGroup.add(vent);
        ventGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.046 * S, 0.042 * S, 0.010 * S, 2, 2.5));
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matCore);
        cap.position.set(0, guardY + 0.034 * S, sz * (hw - 0.010 * S));
        animGroup.add(cap);
        capGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matCoil);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.008 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const telemetryMat = makeCanvasDecal('mat_eswd_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.coil;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 5; i++) {
            ctx2d.fillRect(38 + i * 54, h * 0.24, 38, h * 0.34);
        }
        ctx2d.fillStyle = '#DCE6F0';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ION-98%', w * 0.5, h * 0.82, w - 56);
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.15, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    mountSurfaceDecal('emitter_telemetry_l', housingMesh, telemetryMat, [0.092 * S, 0.048 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('emitter_telemetry_r', housingMesh, telemetryMat, [0.092 * S, 0.048 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('plasma_reactor_core', gemGeo, matEnergy, false));
    gemGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: -22, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bezelGeo = new THREE.TorusGeometry(L.rRing, 0.0065 * S, 8, 18);
    bezelGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCoil);
        bezel.position.set(sx * (L.guardThickX * 0.51), 0, 0);
        ringPivot.add(bezel);
    }
    bezelGeo.dispose();

    const finGeo = makeRoundedBox(0.010 * S, 0.012 * S, 0.018 * S, 0.003 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const fin = makeMesh(`bezel_fin_${sx > 0 ? 'l' : 'r'}_${i}`, finGeo, matGuard);
            fin.position.set(sx * (L.guardThickX * 0.52), Math.sin(ang) * (L.rRing + 0.004 * S), Math.cos(ang) * (L.rRing + 0.004 * S));
            fin.rotation.x = -ang;
            ringPivot.add(fin);
        }
    }
    finGeo.dispose();

    const bladeBaseY = guardY + 0.088 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matEnergy }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore, name: 'plasma_blade_core'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.bladeLen * 0.42, 0.030 * S, 0.005 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`blade_spine_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matCore);
        rib.position.set(sx * (L.bladeThickX * 0.44), bladeBaseY + L.bladeLen * 0.24, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    if (hasTwinProngs) {
        const coilGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.024 * S, 0.016 * S], [0.020 * S, 0.032 * S], [0, 0.032 * S]
        ], 12);
        const nozzleGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
        for (const sz of [-1, 1]) {
            const prongPts = [
                [0, 0],
                [sz * 0.044 * S, 0.012 * S],
                [sz * 0.056 * S, L.prongLen * 0.56],
                [sz * 0.024 * S, L.prongLen],
                [sz * 0.004 * S, L.prongLen * 0.88],
                [sz * 0.022 * S, L.prongLen * 0.45],
                [sz * 0.008 * S, 0.034 * S]
            ];
            const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, 0.032 * S, 0.007 * S, {
                axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
            }), 0.14);
            const prong = markNamedPart(makeMesh(`emitter_prong_${sz > 0 ? 'f' : 'b'}`, prongGeo, matGuard));
            prong.position.set(0, guardY + 0.042 * S, sz * (L.bladeWBase * 0.48));
            animGroup.add(prong);
            prongGeo.dispose();

            const coil = makeMesh(`prong_coil_${sz > 0 ? 'f' : 'b'}`, coilGeo, matCoil);
            coil.position.set(0, guardY + 0.072 * S, sz * (L.bladeWBase * 0.58 + 0.022 * S));
            animGroup.add(coil);

            const nozzle = makeMesh(`prong_arc_node_${sz > 0 ? 'f' : 'b'}`, nozzleGeo, matEnergy, false);
            nozzle.position.set(0, guardY + 0.042 * S + L.prongLen * 0.94, sz * (L.bladeWBase * 0.48 + 0.022 * S));
            animGroup.add(nozzle);
        }
        coilGeo.dispose();
        nozzleGeo.dispose();
    }

    const ringGeo = new THREE.TorusGeometry(0.021 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('pommel_lanyard_ring', ringGeo, matCoil);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tether = makeSkinnedTube('weapon_power_tether', [
        [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.140 * S, -0.014 * S]
    ], [0.014 * S, 0.020 * S, 0.008 * S], matTether, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.25
    });
    for (const b of tether.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_energy_sword', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}