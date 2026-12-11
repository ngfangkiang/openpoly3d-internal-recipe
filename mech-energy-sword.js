// Asset: mech_energy_sword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'mech_energy_sword',
    name: 'Mech Energy Sword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'mech', 'energy', 'scifi', 'cyber', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.68, max: 1.12, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        hasPowerCells: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aegis Plasma Claymore', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.90, guardWidth: 0.34, hasPowerCells: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tactical Plasma Saber', values: { rarity: 'rare', accentColor: '', bladeLength: 0.68, guardWidth: 0.26, hasPowerCells: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Buster Blade', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.12, guardWidth: 0.44, hasPowerCells: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overdrive Neon Edge', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.94, guardWidth: 0.36, hasPowerCells: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Striker Twin-Emitter', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.82, guardWidth: 0.42, hasPowerCells: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mecha_titan_pilot', 'plasma_aegis_shield', 'mech_boost_thruster_wings', 'cyber_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.68, 1.12, 0.90);
    const guardWidth = clamp(options.guardWidth, 0.26, 0.44, 0.34);
    const hasPowerCells = options.hasPowerCells !== undefined ? Boolean(options.hasPowerCells) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPowerCells, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { armor: '#C4CEDB', blade: '#B8C4D0', frame: '#2E3440', trim: '#6D7A8C', grip: '#252A33', glow: '#00E5FF' },
        epic: { armor: '#474E5E', blade: '#B0BCD0', frame: '#222630', trim: '#A371F7', grip: '#1E222A', glow: '#FF3B6B' },
        legendary: { armor: '#DCE4EC', blade: '#CED8E4', frame: '#2C323D', trim: '#D4A24C', grip: '#2A2F38', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.27 * S,
        rGrip: 0.026 * S,
        guardW: guardWidth * S,
        guardH: 0.105 * S,
        guardThickX: 0.078 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.148 * S,
        bladeWShoulder: 0.178 * S,
        bladeThickX: 0.052 * S,
        rCell: 0.024 * S,
        cellH: 0.092 * S,
        rCore: 0.036 * S
    });

    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.32, metalness: 0.46, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matBlade = makeMat('mat_mech_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matFrame = makeMat('mat_mech_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matTrim = makeMat('mat_mech_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_mech_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mech_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matEnergy = makeMat('mat_mech_energy', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_blade) matByName.mat_mech_blade.color.set(p.blade);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_trim) matByName.mat_mech_trim.color.set(p.trim);
        if (matByName.mat_mech_energy) {
            matByName.mat_mech_energy.color.set(g);
            setDayEmissive(matByName.mat_mech_energy, g, 0.40);
            setNightEmissive(matByName.mat_mech_energy, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matEnergy }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;

    const knuckleGeo = makeTaperedTube([
        [0, gripRes.pommelBottomY + 0.022 * S, 0.014 * S],
        [0, gripRes.pommelBottomY + 0.010 * S, 0.072 * S],
        [0, 0.0, 0.088 * S],
        [0, guardY - 0.015 * S, 0.078 * S],
        [0, guardY - 0.010 * S, 0.022 * S]
    ], [0.011 * S, 0.014 * S, 0.015 * S, 0.014 * S, 0.012 * S], 14, 8, { profile: 'rect', aspect: 0.72 });
    animGroup.add(markNamedPart(makeMesh('mech_knuckle_guard', knuckleGeo, matFrame)));
    knuckleGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.018 * S], [-hw * 0.76, -0.036 * S], [-hw * 0.24, -0.048 * S],
        [hw * 0.24, -0.048 * S], [hw * 0.76, -0.036 * S], [hw, 0.018 * S],
        [hw * 0.88, 0.064 * S], [hw * 0.40, 0.044 * S], [0, 0.068 * S],
        [-hw * 0.40, 0.044 * S], [-hw * 0.88, 0.064 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matArmor));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.82, L.guardH * 0.86, L.guardW * 0.56, 0.010 * S, 2, 2.55
    ));
    const chassisMesh = markNamedPart(makeMesh('emitter_chassis_core', chassisGeo, matFrame));
    chassisMesh.position.set(0, guardY + 0.012 * S, 0);
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const intakeGeo = makeRecessedPanel(
            0.018 * S, 0.048 * S, L.guardW * 0.26, 0.006 * S, 0.009 * S, 0.003 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        );
        const intake = makeMesh(`emitter_intake_${tag}`, intakeGeo, matFrame);
        intake.position.set(sx * (L.guardThickX * 0.5 + 0.002 * S), guardY - 0.004 * S, 0);
        animGroup.add(intake);
        intakeGeo.dispose();
    }

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.90, 0.125 * S, L.bladeWBase * 1.18, 0.012 * S, 2, 2.6
    ));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matFrame));
    ricasso.position.set(0, guardY + 0.082 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.guardThickX * 0.78, 0.056 * S, 0.048 * S, 0.010 * S, 2, 2.5
        ));
        const cap = makeMesh(`guard_tip_cap_${zTag}`, capGeo, matTrim);
        cap.position.set(0, guardY + 0.036 * S, sz * (hw - 0.014 * S));
        animGroup.add(cap);
        capGeo.dispose();

        const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.022 * S, 0], [0.022 * S, 0], [0.016 * S, 0.095 * S], [-0.010 * S, 0.072 * S]
        ], L.guardThickX * 0.64, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
        const jaw = makeMesh(`clamp_jaw_${zTag}`, jawGeo, matArmor);
        jaw.position.set(0, guardY + 0.068 * S, sz * (L.bladeWBase * 0.62));
        if (sz < 0) jaw.rotation.y = Math.PI;
        animGroup.add(jaw);
        jawGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${zTag}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.022 * S, sz * (hw * 0.62));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const specDecalMat = makeCanvasDecal('mat_mech_serial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 4; i++) {
            ctx2d.fillRect(36 + i * 48, 38, 34, 46);
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RX-09', w * 0.5, 162, w - 48);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('PLASMA CORE', w * 0.5, 212, w - 48);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.25 });
    mountSurfaceDecal('weapon_emitter_decal_l', ricasso, specDecalMat, [0.088 * S, 0.088 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_emitter_decal_r', ricasso, specDecalMat, [0.088 * S, 0.088 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.012 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matEnergy, false));
    gemGeo.dispose();

    const gyroGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.005 * S, 6, 16);
    const gyroRing = makeMesh('core_ring_outer', gyroGeo, matTrim);
    gyroRing.rotation.x = Math.PI * 0.35;
    corePivot.add(gyroRing);
    gyroGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(L.rCore * 1.05, 12, 8);
    for (const sx of [-1, 1]) {
        const lens = makeMesh(`core_lens_${sx > 0 ? 'l' : 'r'}`, lensGeo, matGlass, false);
        lens.scale.set(0.32, 1.0, 1.0);
        lens.position.set(sx * (L.guardThickX * 0.50), guardY + 0.012 * S, 0);
        animGroup.add(lens);
    }
    lensGeo.dispose();

    const bladeBaseY = guardY + 0.095 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matFrame, emissive: matEnergy }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const cheekH = L.bladeLen * 0.42;
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeWBase * 0.34, 0], [L.bladeWBase * 0.34, 0],
        [L.bladeWBase * 0.24, cheekH], [-L.bladeWBase * 0.24, cheekH * 0.88]
    ], 0.012 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`blade_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matArmor);
        cheek.position.set(sx * (L.bladeThickX * 0.5 + 0.009 * S), bladeBaseY + 0.018 * S, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bladeThickX * 1.24, 0.052 * S, L.bladeWShoulder * 1.06, 0.008 * S, 2, 2.5
    ));
    const bridge = markNamedPart(makeMesh('blade_focus_bridge', bridgeGeo, matTrim));
    bridge.position.set(0, bladeBaseY + L.bladeLen * 0.52, 0);
    animGroup.add(bridge);
    bridgeGeo.dispose();

    if (hasPowerCells) {
        const cellGeo = makeLatheProfile([
            [0, -L.cellH * 0.5], [L.rCell * 0.72, -L.cellH * 0.5], [L.rCell, -L.cellH * 0.38],
            [L.rCell, L.cellH * 0.38], [L.rCell * 0.72, L.cellH * 0.5], [0, L.cellH * 0.5]
        ], 12);
        const bandGeo = new THREE.TorusGeometry(L.rCell * 1.04, 0.005 * S, 6, 12);
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const cellZ = sz * (hw * 0.72);
            const cellY = guardY + 0.068 * S;
            const cell = makeMesh(`power_cell_${zTag}`, cellGeo, matArmor);
            cell.position.set(0, cellY, cellZ);
            cell.rotation.x = sz * 0.18;
            animGroup.add(cell);

            const band = makeMesh(`power_cell_glow_${zTag}`, bandGeo, matEnergy, false);
            band.position.set(0, cellY, cellZ);
            band.rotation.x = Math.PI * 0.5 + sz * 0.18;
            animGroup.add(band);

            const cableGeo = makeTaperedTube([
                [0, cellY + L.cellH * 0.36, cellZ],
                [0, cellY + L.cellH * 0.62, sz * (L.bladeWBase * 0.78)],
                [0, bladeBaseY + 0.055 * S, sz * (L.bladeWBase * 0.42)]
            ], [0.008 * S, 0.007 * S, 0.008 * S], 10, 6);
            animGroup.add(makeMesh(`power_conduit_${zTag}`, cableGeo, matFrame));
            cableGeo.dispose();
        }
        cellGeo.dispose();
        bandGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(
                L.bladeThickX * 1.32, 0.014 * S, 0.036 * S, 0.003 * S, 2, 2.4
            ));
            const fin = makeMesh(`heatsink_fin_${i + 1}`, finGeo, matTrim);
            fin.position.set(0, bladeBaseY + (0.10 + i * 0.042) * S, -L.bladeWBase * 0.44);
            animGroup.add(fin);
            finGeo.dispose();
        }

        const antennaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.022 * S, 0], [0.010 * S, 0.125 * S], [-0.004 * S, 0.110 * S]
        ], 0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
        const antenna = markNamedPart(makeMesh('telemetry_antenna_fin', antennaGeo, matTrim));
        antenna.position.set(L.guardThickX * 0.52, guardY + 0.045 * S, -hw * 0.78);
        animGroup.add(antenna);
        antennaGeo.dispose();
    }

    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('pommel_dock_ring', ringGeo, matTrim);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyard = makeSkinnedTube('weapon_lanyard', [
        [0, 0, 0], [0.006 * S, -0.065 * S, -0.010 * S], [0.012 * S, -0.135 * S, -0.014 * S]
    ], [0.012 * S, 0.016 * S, 0.007 * S], matTrim, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.25
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}