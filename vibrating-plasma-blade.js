// Asset: vibrating_plasma_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'vibrating_plasma_blade',
    name: 'Vibrating Plasma Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'plasma', 'vibroblade', 'scifi', 'cyberpunk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.66, max: 1.06, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.40, step: 0.04 },
        hasPlasmaShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Overclocked Plasma Edge', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.86, guardWidth: 0.30, hasPlasmaShroud: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tactical Vibro-Tanto', values: { rarity: 'rare', accentColor: '', bladeLength: 0.66, guardWidth: 0.22, hasPlasmaShroud: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Breaker Claymore', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.06, guardWidth: 0.40, hasPlasmaShroud: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Crimson Overdrive', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.90, guardWidth: 0.32, hasPlasmaShroud: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Spec-Ops Blade', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.78, guardWidth: 0.38, hasPlasmaShroud: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cyber_tactical_trooper', 'plasma_energy_shield', 'cyber_jet_wings', 'scifi_weapon_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeDiamondBlade, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.66, 1.06, 0.86);
    const guardWidth = clamp(options.guardWidth, 0.22, 0.40, 0.30);
    const hasPlasmaShroud = options.hasPlasmaShroud !== undefined ? Boolean(options.hasPlasmaShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPlasmaShroud, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CDD8', guard: '#4C5868', core: '#272D36', trim: '#8FA2B8', grip: '#2C313A', strap: '#2F6FD6', plasma: '#00E5FF' },
        epic: { blade: '#B8C4D4', guard: '#483D66', core: '#222630', trim: '#C99A5B', grip: '#282B34', strap: '#7A42C4', plasma: '#FF3B6B' },
        legendary: { blade: '#D8E2EC', guard: '#3B4454', core: '#232832', trim: '#D4A24C', grip: '#2B3038', strap: '#C93B4B', plasma: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const plasmaHex = resolveHex(accentColor, pal.plasma);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardThickX: 0.072 * S,
        housingW: 0.155 * S,
        housingH: 0.135 * S,
        housingThickX: 0.064 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.138 * S,
        bladeWShoulder: 0.158 * S,
        bladeThickX: 0.048 * S,
        rCap: 0.017 * S,
        rCore: 0.036 * S,
        rRivet: 0.011 * S,
        rRing: 0.022 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matGuard = makeMat('mat_wpn_guard', 'primary_surface', {
        color: pal.guard, roughness: 0.36, metalness: 0.42, hdrMetalness: 0.74, microKind: 'panel_lines'
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matTrim = makeMat('mat_wpn_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matStrap = makeMat('mat_wpn_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPlasma = makeMat('mat_wpn_plasma', 'emissive_core', {
        color: plasmaHex, roughness: 0.10, metalness: 0.12,
        emissive: plasmaHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: plasmaHex, dayEmissiveIntensity: 0.45,
        nightEmissive: plasmaHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matPlasma, { pulseHz: 2.2, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.plasma);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_trim) matByName.mat_wpn_trim.color.set(p.trim);
        if (matByName.mat_wpn_strap) matByName.mat_wpn_strap.color.set(p.strap);
        if (matByName.mat_wpn_plasma) {
            matByName.mat_wpn_plasma.color.set(g);
            setDayEmissive(matByName.mat_wpn_plasma, g, 0.45);
            setNightEmissive(matByName.mat_wpn_plasma, g, 1.55);
        }
    });

    // 1. Sculpted Ergonomic Grip + Pommel Power Cell + Tactical Lanyard
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matPlasma }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.072 * S, 0.012 * S, 2, 2.5));
    const pommelCell = markNamedPart(makeMesh('weapon_pommel_cell', pommelCellGeo, matGuard));
    pommelCell.position.set(0, gripRes.pommelBottomY - 0.018 * S, 0);
    animGroup.add(pommelCell);
    pommelCellGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.032 * S, 0.022 * S, 0.006 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const latch = makeMesh(`pommel_latch_${sz > 0 ? 'f' : 'b'}`, latchGeo, matTrim);
        latch.position.set(0, gripRes.pommelBottomY - 0.018 * S, sz * 0.030 * S);
        animGroup.add(latch);
    }
    latchGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matTrim);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.056 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.062 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const lanyard = makeSkinnedTube('weapon_tactical_lanyard', [
        [0, 0, 0], [0.008 * S, -0.062 * S, -0.012 * S], [0.014 * S, -0.128 * S, -0.018 * S]
    ], [0.013 * S, 0.018 * S, 0.009 * S], matStrap, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.28
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 2. Asymmetric Vibro-Emitter Crossguard & Harmonic Housing
    const guardY = gripRes.topY + 0.026 * S;
    const hwFront = L.guardW * 0.56;
    const hwBack = L.guardW * 0.44;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hwBack, 0.018 * S], [-hwBack * 0.65, -0.032 * S], [0, -0.044 * S],
        [hwFront * 0.62, -0.030 * S], [hwFront, 0.036 * S], [hwFront * 0.88, 0.068 * S],
        [hwFront * 0.34, 0.042 * S], [0, 0.054 * S], [-hwBack * 0.38, 0.040 * S], [-hwBack * 0.86, 0.048 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('weapon_emitter_guard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const housingY = guardY + 0.072 * S;
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingThickX, L.housingH, L.housingW, 0.014 * S, 2, 2.5));
    const housingMesh = markNamedPart(makeMesh('weapon_emitter_housing', housingGeo, matCore));
    housingMesh.position.set(0, housingY, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    for (const sx of [-1, 1]) {
        const bayGeo = makeRecessedPanel(0.018 * S, 0.078 * S, 0.092 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const bayMesh = makeMesh(`emitter_bay_${sx > 0 ? 'l' : 'r'}`, bayGeo, matTrim);
        bayMesh.position.set(sx * (L.housingThickX * 0.5 + 0.002 * S), housingY, 0);
        animGroup.add(bayMesh);
        bayGeo.dispose();
    }

    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.82, 0.046 * S, 0.048 * S, 0.010 * S, 2, 2.5));
    const frontCap = makeMesh('guard_emitter_nozzle_f', tipCapGeo, matTrim);
    frontCap.position.set(0, guardY + 0.042 * S, hwFront - 0.010 * S);
    animGroup.add(frontCap);
    const rearCap = makeMesh('guard_counterweight_b', tipCapGeo, matCore);
    rearCap.position.set(0, guardY + 0.022 * S, -hwBack + 0.010 * S);
    animGroup.add(rearCap);
    tipCapGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const zPos of [hwFront * 0.58, -hwBack * 0.56]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${zPos > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.006 * S, zPos);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const telemetryMat = makeCanvasDecal('mat_wpn_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = plasmaHex;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('V-9kHz', w * 0.5, h * 0.34, w - 44);
        ctx2d.strokeStyle = plasmaHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        for (let i = 0; i <= 12; i++) {
            const px = 36 + (i / 12) * (w - 72);
            const py = h * 0.58 + (i % 2 === 0 ? -24 : 24);
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        for (let i = 0; i < 5; i++) {
            ctx2d.fillStyle = i < 4 ? plasmaHex : '#384354';
            ctx2d.fillRect(42 + i * 36, h * 0.74, 26, 26);
        }
    }, {
        width: 256, height: 256, roughness: 0.24, metalness: 0.20,
        transparent: false, emissive: plasmaHex, emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: plasmaHex, dayEmissiveIntensity: 0.25, nightEmissive: plasmaHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('emitter_telemetry_decal', housingMesh, telemetryMat, [0.064 * S, 0.056 * S], {
        face: '+x', offsetUV: [0, 0], surfaceOffset: 0.013 * S, parent: animGroup
    });

    // 3. Harmonic Oscillator Core (core_pivot) & Focus Rings
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 26, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('weapon_plasma_core', coreGeo, matPlasma, false));
    coreGeo.dispose();

    const collarRingGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.007 * S, 6, 16);
    for (const sx of [-1, 1]) {
        const ring = makeMesh(`core_focus_ring_${sx > 0 ? 'l' : 'r'}`, collarRingGeo, matTrim);
        ring.rotation.y = Math.PI * 0.5;
        ring.position.set(sx * (L.guardThickX * 0.44), guardY + 0.008 * S, 0);
        animGroup.add(ring);
    }
    collarRingGeo.dispose();

    // 4. Faceted Vibro-Blade, Heavy Dorsal Spine, Recessed Fullers & Plasma Edge
    const bladeStartY = housingY + L.housingH * 0.42;
    const diamondGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
        L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.24
    ), 0.15);
    const bladeMesh = markNamedPart(makeMesh('weapon_vibro_blade', diamondGeo, matBlade));
    bladeMesh.position.set(0, bladeStartY, 0);
    animGroup.add(bladeMesh);
    diamondGeo.dispose();

    const spineLen = L.bladeLen * 0.78;
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeWBase * 0.56, 0],
        [-L.bladeWBase * 0.24, 0],
        [-L.bladeWShoulder * 0.20, spineLen * 0.86],
        [-L.bladeWShoulder * 0.42, spineLen],
        [-L.bladeWShoulder * 0.60, spineLen * 0.76],
        [-L.bladeWBase * 0.62, spineLen * 0.14]
    ], L.bladeThickX * 1.18, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const spineMesh = markNamedPart(makeMesh('weapon_vibro_spine', spineGeo, matCore));
    spineMesh.position.set(0, bladeStartY - 0.010 * S, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const plasmaEdgeGeo = makeBeveledExtrude([
        [L.bladeWBase * 0.34, 0.015 * S],
        [L.bladeWBase * 0.56, 0.025 * S],
        [L.bladeWShoulder * 0.58, L.bladeLen * 0.75],
        [0.010 * S, L.bladeLen + 0.012 * S],
        [-0.014 * S, L.bladeLen * 0.94],
        [L.bladeWShoulder * 0.36, L.bladeLen * 0.73]
    ], L.bladeThickX * 0.34, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 });
    const plasmaEdge = markNamedPart(makeMesh('weapon_plasma_edge', plasmaEdgeGeo, matPlasma, false));
    plasmaEdge.position.set(0, bladeStartY, 0);
    animGroup.add(plasmaEdge);
    plasmaEdgeGeo.dispose();

    const fullerH = L.bladeLen * 0.46;
    const fullerY = bladeStartY + fullerH * 0.54;
    const nodeGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const fullerGeo = makeRecessedPanel(0.012 * S, fullerH, 0.036 * S, 0.007 * S, 0.006 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const fullerMesh = makeMesh(`blade_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matCore);
        fullerMesh.position.set(sx * (L.bladeThickX * 0.36), fullerY, 0.004 * S);
        animGroup.add(fullerMesh);
        fullerGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const pip = makeMesh(`blade_conduit_pip_${sx > 0 ? 'l' : 'r'}_${i}`, nodeGeo, matPlasma, false);
            pip.position.set(sx * (L.bladeThickX * 0.44), bladeStartY + (0.14 + i * 0.14) * L.bladeLen, 0.004 * S);
            animGroup.add(pip);
        }
    }
    nodeGeo.dispose();

    // 5. Conditional Structure: Magnetic Plasma Shroud, Heat-Sink Fins & Twin Capacitors
    if (hasPlasmaShroud) {
        const railLen = L.bladeLen * 0.44;
        const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.018 * S, 0], [0.022 * S, 0.014 * S],
            [0.014 * S, railLen], [-0.010 * S, railLen * 0.88]
        ], 0.016 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        for (const sx of [-1, 1]) {
            const rail = markNamedPart(makeMesh(`plasma_shroud_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matGuard));
            rail.position.set(sx * (L.housingThickX * 0.56), housingY + 0.025 * S, 0.044 * S);
            animGroup.add(rail);
        }
        railGeo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.48, 0.026 * S, 0.046 * S, 0.006 * S, 2, 2.4));
        for (let i = 0; i < 3; i++) {
            const fin = makeMesh(`spine_heatsink_fin_${i + 1}`, finGeo, matTrim);
            fin.position.set(0, bladeStartY + (0.14 + i * 0.13) * L.bladeLen, -L.bladeWBase * 0.54);
            fin.rotation.x = -0.26;
            animGroup.add(fin);
        }
        finGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.052 * S], [L.rCap * 0.72, -0.052 * S], [L.rCap, -0.040 * S],
            [L.rCap, 0.040 * S], [L.rCap * 0.72, 0.052 * S], [0, 0.052 * S]
        ], 12), 0.12);
        for (const sx of [-1, 1]) {
            const capX = sx * (L.housingThickX * 0.62 + L.rCap);
            const capY = housingY + 0.010 * S;
            const capZ = -0.036 * S;
            const capMesh = makeMesh(`plasma_capacitor_${sx > 0 ? 'l' : 'r'}`, capGeo, matTrim);
            capMesh.position.set(capX, capY, capZ);
            animGroup.add(capMesh);

            makeStrutBetween(
                `capacitor_strut_${sx > 0 ? 'l' : 'r'}`,
                [sx * (L.housingThickX * 0.42), capY, capZ],
                [capX, capY, capZ],
                0.011 * S, matCore, { embed: 0.010 * S, parent: animGroup }
            );
        }
        capGeo.dispose();

        const stabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.052 * S, 0], [0.010 * S, 0], [0.010 * S, 0.075 * S], [-0.038 * S, 0.095 * S]
        ], L.housingThickX * 0.70, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        const stabMesh = makeMesh('dorsal_harmonic_fin', stabGeo, matGuard);
        stabMesh.position.set(0, housingY + 0.048 * S, -L.housingW * 0.46);
        animGroup.add(stabMesh);
        stabGeo.dispose();
    }

    // 6. Standard Hardware Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeStartY + L.bladeLen + 0.012 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}