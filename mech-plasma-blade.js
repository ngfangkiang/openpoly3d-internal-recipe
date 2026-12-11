// Asset: mech_plasma_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'mech_plasma_blade',
    name: 'Mech Plasma Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.7, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'plasma_emitter'],
    sceneTags: ['weapon', 'sword', 'plasma', 'mech', 'scifi', 'cyber', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.72, max: 1.14, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.03 },
        hasPowerCables: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Plasma Cutter', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.94, guardWidth: 0.36, hasPowerCables: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tactical Vibro-Saber', values: { rarity: 'rare', accentColor: '', bladeLength: 0.72, guardWidth: 0.28, hasPowerCables: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Cleaver MK-IV', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.14, guardWidth: 0.46, hasPowerCables: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overdrive Night Edge', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.98, guardWidth: 0.36, hasPowerCables: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Breacher Blade', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.84, guardWidth: 0.44, hasPowerCables: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mech_vanguard_titan', 'plasma_aegis_buckler', 'jetpack_thruster_wings', 'scifi_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeDiamondBlade, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.72, 1.14, 0.94);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.46, 0.36);
    const hasPowerCables = options.hasPowerCables !== undefined ? Boolean(options.hasPowerCables) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPowerCables, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { armor: '#4E6B8A', blade: '#B8C4D0', trim: '#7A8696', frame: '#2A303B', grip: '#232830', cable: '#3B4656', glow: '#00E5FF' },
        epic: { armor: '#3D3A58', blade: '#C0CCE0', trim: '#D4A24C', frame: '#222630', grip: '#1F222A', cable: '#524472', glow: '#FF3B6B' },
        legendary: { armor: '#DCE4EC', blade: '#C6D2DE', trim: '#D4A24C', frame: '#2C313A', grip: '#252A32', cable: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.026 * S,
        guardW: guardWidth * S,
        guardThickX: 0.074 * S,
        manifoldThickX: 0.064 * S,
        manifoldH: 0.115 * S,
        manifoldD: 0.156 * S,
        collarThickX: 0.056 * S,
        collarH: 0.088 * S,
        collarD: 0.146 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.142 * S,
        bladeWShoulder: 0.168 * S,
        bladeThickX: 0.048 * S,
        rCore: 0.036 * S,
        rRivet: 0.011 * S,
        rCable: 0.012 * S
    });

    const matArmor = makeMat('mat_wpn_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_wpn_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matFrame = makeMat('mat_wpn_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matCable = makeMat('mat_wpn_cable', 'cloth_accent', {
        color: pal.cable, roughness: 0.72, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matPlasma = makeMat('mat_wpn_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_armor) matByName.mat_wpn_armor.color.set(p.armor);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_trim) matByName.mat_wpn_trim.color.set(p.trim);
        if (matByName.mat_wpn_cable) matByName.mat_wpn_cable.color.set(p.cable);
        if (matByName.mat_wpn_plasma) {
            matByName.mat_wpn_plasma.color.set(g);
            setDayEmissive(matByName.mat_wpn_plasma, g, 0.42);
            setNightEmissive(matByName.mat_wpn_plasma, g, 1.5);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matPlasma }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.032 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.92, 0.022 * S],
        [-hw * 0.64, -0.034 * S],
        [0, -0.048 * S],
        [hw * 0.68, -0.034 * S],
        [hw * 1.08, 0.036 * S],
        [hw * 0.96, 0.072 * S],
        [hw * 0.42, 0.050 * S],
        [0, 0.064 * S],
        [-hw * 0.40, 0.044 * S],
        [-hw * 0.82, 0.056 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('emitter_crossguard', guardGeo, matArmor));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const knuckleGeo = makeTaperedTube([
        [0, guardY - 0.018 * S, hw * 0.72],
        [0, guardY - 0.065 * S, hw * 0.68],
        [0, -0.02 * S, 0.098 * S],
        [0, gripRes.pommelBottomY + 0.032 * S, 0.076 * S],
        [0, gripRes.pommelBottomY + 0.020 * S, 0.012 * S]
    ], [0.015 * S, 0.013 * S, 0.012 * S, 0.013 * S, 0.014 * S], 18, 8, { profile: 'rect', aspect: 1.35 });
    const knuckleBar = markNamedPart(makeMesh('knuckle_guard_bar', knuckleGeo, matFrame));
    animGroup.add(knuckleBar);
    knuckleGeo.dispose();

    const knuckleCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.032 * S, 0.046 * S, 0.008 * S, 2, 2.5));
    const knuckleCollar = makeMesh('knuckle_guard_collar', knuckleCollarGeo, matTrim);
    knuckleCollar.position.set(0, -0.02 * S, 0.098 * S);
    animGroup.add(knuckleCollar);
    knuckleCollarGeo.dispose();

    const manifoldY = guardY + 0.095 * S;
    const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.manifoldThickX, L.manifoldH, L.manifoldD, 0.012 * S, 2, 2.55));
    const manifold = markNamedPart(makeMesh('emitter_manifold', manifoldGeo, matFrame));
    manifold.position.set(0, manifoldY, 0);
    animGroup.add(manifold);
    manifoldGeo.dispose();

    const telemetryMat = makeCanvasDecal('mat_wpn_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 34, w - 56, 26);
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('PLASMA-09', 28, 114, w - 56);
        ctx2d.fillStyle = '#FF9E2C';
        for (let i = 0; i < 5; i++) {
            ctx2d.fillRect(28 + i * 40, 148, 26, 48);
        }
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.25 });
    mountSurfaceDecal('emitter_telemetry_decal', manifold, telemetryMat, [0.105 * S, 0.072 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const hazardMat = makeCanvasDecal('mat_wpn_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 32px sans-serif';
        ctx2d.fillText('MK-IV ION', 26, 98, w - 52);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(26, 134, w - 52, 20);
        ctx2d.fillRect(26, 172, (w - 52) * 0.65, 20);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('emitter_hazard_decal', manifold, hazardMat, [0.105 * S, 0.072 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const collarY = manifoldY + L.manifoldH * 0.5 + L.collarH * 0.42;
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX, L.collarH, L.collarD, 0.011 * S, 2, 2.55));
    const coolingCollar = markNamedPart(makeMesh('emitter_cooling_collar', collarGeo, matArmor));
    coolingCollar.position.set(0, collarY, 0);
    animGroup.add(coolingCollar);
    collarGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.010 * S, 0.082 * S, 0.003 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
        const bayGeo = makeRecessedPanel(0.018 * S, 0.066 * S, 0.104 * S, 0.008 * S, 0.007 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const bay = markNamedPart(makeMesh(`radiator_bay_${sx > 0 ? 'l' : 'r'}`, bayGeo, matFrame));
        bay.position.set(sx * (L.collarThickX * 0.5 + 0.005 * S), collarY, 0);
        animGroup.add(bay);
        bayGeo.dispose();

        for (let fi = 0; fi < 3; fi++) {
            const fin = makeMesh(`heatsink_fin_${sx > 0 ? 'l' : 'r'}_${fi}`, finGeo, matTrim);
            fin.position.set(sx * (L.collarThickX * 0.5 + 0.009 * S), collarY + (fi - 1) * 0.018 * S, 0);
            animGroup.add(fin);
        }
    }
    finGeo.dispose();

    const prongFGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.052 * S, 0.018 * S], [0.068 * S, 0.135 * S],
        [0.036 * S, 0.175 * S], [0.008 * S, 0.145 * S], [-0.010 * S, 0.015 * S]
    ], L.collarThickX * 0.72, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const prongF = markNamedPart(makeMesh('emitter_prong_f', prongFGeo, matTrim));
    prongF.position.set(0, guardY + 0.038 * S, hw * 0.62);
    animGroup.add(prongF);
    prongFGeo.dispose();

    const prongBGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [-0.044 * S, 0.016 * S], [-0.056 * S, 0.105 * S],
        [-0.026 * S, 0.135 * S], [-0.006 * S, 0.105 * S], [0.010 * S, 0.015 * S]
    ], L.collarThickX * 0.72, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const prongB = markNamedPart(makeMesh('emitter_prong_b', prongBGeo, matTrim));
    prongB.position.set(0, guardY + 0.032 * S, -hw * 0.56);
    animGroup.add(prongB);
    prongBGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.51), guardY + 0.012 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.012 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('reactor_core_crystal', gemGeo, matPlasma, false));
    gemGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, guardY + 0.012 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 30, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.24, 0.007 * S, 8, 18);
    coreRingGeo.rotateY(Math.PI * 0.5);
    ringPivot.add(makeMesh('core_containment_ring', coreRingGeo, matTrim));
    coreRingGeo.dispose();

    const bladeBaseY = collarY + L.collarH * 0.34;
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.24), 0.16);
    const bladeMesh = markNamedPart(makeMesh('blade_alloy_body', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spineLen = L.bladeLen * 0.74;
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.72, spineLen, 0.042 * S, 0.009 * S, 2, 2.5));
    const spineMesh = markNamedPart(makeMesh('blade_spine_rail', spineGeo, matFrame));
    spineMesh.position.set(0, bladeBaseY + spineLen * 0.5, -L.bladeWBase * 0.48);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const plasmaEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.bladeWBase * 0.32, 0.03 * S],
        [L.bladeWShoulder * 0.62, 0.08 * S],
        [L.bladeWShoulder * 0.68, L.bladeLen * 0.72],
        [L.bladeWShoulder * 0.42, L.bladeLen * 0.90],
        [0.012 * S, L.bladeLen * 0.99],
        [0.002 * S, L.bladeLen * 0.94],
        [L.bladeWBase * 0.32, L.bladeLen * 0.70]
    ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const plasmaEdge = markNamedPart(makeMesh('blade_plasma_edge_f', plasmaEdgeGeo, matPlasma, false));
    plasmaEdge.position.set(0, bladeBaseY, 0);
    animGroup.add(plasmaEdge);
    plasmaEdgeGeo.dispose();

    if (roleProfile.enableEnergyCore || true) {
        const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.92, 0.056 * S, 0.022 * S, 0.005 * S, 1, 2.4));
        for (let vi = 0; vi < 3; vi++) {
            const vent = makeMesh(`blade_plasma_vent_${vi}`, ventGeo, matPlasma, false);
            vent.position.set(0, bladeBaseY + L.bladeLen * (0.18 + vi * 0.19), 0.016 * S);
            animGroup.add(vent);
        }
        ventGeo.dispose();
    }

    if (hasPowerCables) {
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.4));
        for (const sx of [-1, 1]) {
            const cableGeo = makeTaperedTube([
                [sx * (L.guardThickX * 0.36), guardY + 0.022 * S, -0.026 * S],
                [sx * (L.manifoldThickX * 0.66), manifoldY + 0.01 * S, -0.068 * S],
                [sx * (L.collarThickX * 0.58), collarY + 0.018 * S, -0.058 * S],
                [sx * (L.bladeThickX * 0.28), bladeBaseY + 0.065 * S, -L.bladeWBase * 0.42]
            ], [L.rCable, L.rCable * 1.12, L.rCable * 1.05, L.rCable * 0.9], 16, 8, { profile: 'round' });
            const cableMesh = markNamedPart(makeMesh(`conduit_cable_${sx > 0 ? 'l' : 'r'}`, cableGeo, matCable));
            animGroup.add(cableMesh);
            cableGeo.dispose();

            const clampMesh = makeMesh(`conduit_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matTrim);
            clampMesh.position.set(sx * (L.manifoldThickX * 0.64), manifoldY + 0.01 * S, -0.066 * S);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matTrim);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
        }));
        const tether = makeSkinnedTube('weapon_power_tether', [
            [0, 0, 0], [0.007 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.142 * S, -0.014 * S]
        ], [0.015 * S, 0.020 * S, 0.008 * S], matCable, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tether.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.098 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_mech_plasma_blade', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}