// Asset: laser_lance | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sci-fi chunky vinyl_chibi hero Laser Lance with vamplate guard, spinning plasma core,
// counter-rotating containment rings, configurable radial focusing prongs, and faceted hard-light spearhead.

export const meta = {
    id: 'laser_lance',
    name: 'Laser Lance',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'lance', 'laser', 'scifi', 'cyber', 'polearm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lanceLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.88, max: 1.36, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        emitterFins: { type: 'number', group: 'structure', default: 4, min: 2, max: 4, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Pulse Lance', values: { rarity: 'legendary', accentColor: '', lanceLength: 1.12, guardWidth: 0.34, emitterFins: 4, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Beam Pike', values: { rarity: 'rare', accentColor: '', lanceLength: 0.88, guardWidth: 0.26, emitterFins: 2, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Jousting Lance', values: { rarity: 'legendary', accentColor: '', lanceLength: 1.36, guardWidth: 0.44, emitterFins: 4, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overdrive Plasma Lance', values: { rarity: 'epic', accentColor: '#00E5FF', lanceLength: 1.16, guardWidth: 0.36, emitterFins: 3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Breacher', values: { rarity: 'epic', accentColor: '#FF3B6B', lanceLength: 1.00, guardWidth: 0.42, emitterFins: 2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['plasma_buckler_shield', 'cyber_trooper_hero', 'ion_pulse_carbine', 'energy_cell_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeDiamondBlade,
        makeRecessedPanel, makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lanceLength = clamp(options.lanceLength, 0.88, 1.36, 1.12);
    const guardWidth = clamp(options.guardWidth, 0.26, 0.44, 0.34);
    const emitterFins = clampInt(options.emitterFins, 2, 4, 4);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, lanceLength, guardWidth, emitterFins, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { armor: '#B8C4D0', frame: '#363D48', trim: '#8B98A8', grip: '#2C313A', cable: '#3A4656', glow: '#00E5FF' },
        epic: { armor: '#4B4E6D', frame: '#262A36', trim: '#A398C8', grip: '#242730', cable: '#3B3552', glow: '#FF3B6B' },
        legendary: { armor: '#E6ECF2', frame: '#2E3440', trim: '#D4A24C', grip: '#2A2F38', cable: '#3A414A', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelFrac = 0.48;
    const bladeFrac = 0.52;
    const L = strictLayout({
        S,
        emitterFins,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        rShaft: 0.023 * S,
        haftBottomY: -0.46 * S,
        offhandY: -0.28 * S,
        guardW: guardWidth * S,
        guardThickX: 0.082 * S,
        rVamplate: guardWidth * 0.34 * S,
        housingW: 0.104 * S,
        housingH: 0.155 * S,
        housingD: 0.155 * S,
        barrelLen: lanceLength * barrelFrac * S,
        bladeLen: lanceLength * bladeFrac * S,
        rCore: 0.038 * S,
        rRing: 0.068 * S
    });

    const matArmor = makeMat('mat_lance_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.32, metalness: 0.42, hdrMetalness: 0.72,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_lance_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82
    });
    const matTrim = makeMat('mat_lance_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_lance_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matCable = makeMat('mat_lance_cable', 'cloth_accent', {
        color: pal.cable, roughness: 0.76, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_lance_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_lance_halo', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lance_armor) matByName.mat_lance_armor.color.set(p.armor);
        if (matByName.mat_lance_frame) matByName.mat_lance_frame.color.set(p.frame);
        if (matByName.mat_lance_trim) matByName.mat_lance_trim.color.set(p.trim);
        if (matByName.mat_lance_grip) matByName.mat_lance_grip.color.set(p.grip);
        if (matByName.mat_lance_cable) matByName.mat_lance_cable.color.set(p.cable);
        if (matByName.mat_lance_core) {
            matByName.mat_lance_core.color.set(g);
            setDayEmissive(matByName.mat_lance_core, g, 0.38);
            setNightEmissive(matByName.mat_lance_core, g, 1.55);
        }
        if (matByName.mat_lance_halo) {
            matByName.mat_lance_halo.color.set(g);
            setDayEmissive(matByName.mat_lance_halo, g, 0.22);
            setNightEmissive(matByName.mat_lance_halo, g, 0.95);
        }
    });

    // 1. Primary Ergonomic Grip at [0, 0, 0] + Lower Two-Handed Haft & Counterweight
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'lance_primary_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const shaftTopY = gripRes.pommelBottomY + 0.03 * S;
    const shaftGeo = makeLatheProfile([
        [0, L.haftBottomY], [L.rShaft * 1.12, L.haftBottomY],
        [L.rShaft * 1.18, L.haftBottomY + 0.05 * S], [L.rShaft, L.haftBottomY + 0.08 * S],
        [L.rShaft, shaftTopY - 0.02 * S], [L.rShaft * 1.15, shaftTopY], [0, shaftTopY]
    ], 14);
    const lowerShaft = markNamedPart(makeMesh('lance_lower_haft', shaftGeo, matFrame));
    animGroup.add(lowerShaft);
    shaftGeo.dispose();

    const offhandGeo = makeLatheProfile([
        [0, L.offhandY - 0.085 * S], [L.rShaft * 1.24, L.offhandY - 0.085 * S],
        [L.rShaft * 1.32, L.offhandY - 0.065 * S], [L.rShaft * 1.32, L.offhandY + 0.065 * S],
        [L.rShaft * 1.24, L.offhandY + 0.085 * S], [0, L.offhandY + 0.085 * S]
    ], 14);
    const offhandGrip = markNamedPart(makeMesh('lance_offhand_grip', offhandGeo, matGrip));
    animGroup.add(offhandGrip);
    offhandGeo.dispose();

    const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.095 * S, 0.072 * S, 0.014 * S, 2, 2.5));
    const buttCap = markNamedPart(makeMesh('lance_counterweight_butt', buttGeo, matArmor));
    buttCap.position.set(0, L.haftBottomY - 0.025 * S, 0);
    animGroup.add(buttCap);
    buttGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.042 * S], [0.055 * S, -0.028 * S], [0.042 * S, 0.036 * S], [0, 0.044 * S]
    ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    for (const sz of [-1, 1]) {
        const fin = makeMesh(`lance_butt_fin_${sz > 0 ? 'f' : 'b'}`, finGeo, matTrim);
        fin.position.set(0, L.haftBottomY - 0.012 * S, sz * 0.024 * S);
        if (sz < 0) fin.rotation.y = Math.PI;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('lance_pommel_ring', ringGeo, matTrim);
    pommelRing.position.set(0, L.haftBottomY - 0.078 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.haftBottomY - 0.084 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('lance_power_tassel', [
        [0, 0, 0], [0.008 * S, -0.06 * S, -0.008 * S], [0.012 * S, -0.13 * S, -0.014 * S]
    ], [0.014 * S, 0.020 * S, 0.008 * S], matCable, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 2. Oversized Sci-Fi Vamplate Handguard & Capacitor Housing
    const guardY = gripRes.topY + 0.028 * S;
    const vamplateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.042 * S], [0.036 * S, -0.042 * S], [0.056 * S, -0.018 * S],
        [L.rVamplate, 0.016 * S], [L.rVamplate * 0.94, 0.068 * S],
        [0.078 * S, 0.128 * S], [0.064 * S, 0.148 * S], [0, 0.148 * S]
    ], 16), 0.12);
    const vamplate = markNamedPart(makeMesh('lance_vamplate_bell', vamplateGeo, matArmor));
    vamplate.position.set(0, guardY, 0);
    animGroup.add(vamplate);
    vamplateGeo.dispose();

    const hw = L.guardW * 0.5;
    const wingGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.018 * S], [-hw * 0.72, -0.032 * S], [0, -0.042 * S],
        [hw * 0.72, -0.032 * S], [hw, 0.018 * S], [hw * 0.88, 0.082 * S],
        [hw * 0.42, 0.118 * S], [0, 0.132 * S], [-hw * 0.42, 0.118 * S], [-hw * 0.88, 0.082 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const wingGuard = markNamedPart(makeMesh('lance_guard_shroud', wingGuardGeo, matTrim));
    wingGuard.position.set(0, guardY + 0.012 * S, 0);
    animGroup.add(wingGuard);
    wingGuardGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.052 * S, 0.046 * S, 0.012 * S, 2, 2.5));
        const tipCap = makeMesh(`guard_bumper_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matFrame);
        tipCap.position.set(0, guardY + 0.048 * S, sz * (hw - 0.010 * S));
        animGroup.add(tipCap);
        tipCapGeo.dispose();
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matArmor);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.042 * S, sz * (hw * 0.62));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const housingY = guardY + 0.165 * S;
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.016 * S, 2, 2.5));
    const housing = markNamedPart(makeMesh('lance_capacitor_housing', housingGeo, matFrame));
    housing.position.set(0, housingY, 0);
    animGroup.add(housing);
    housingGeo.dispose();

    // Recessed cooling vents on front/back (+Z/-Z) of capacitor housing, leaving +X unobstructed for decal
    for (const sz of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.064 * S, 0.095 * S, 0.018 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: sz > 0 ? '+z' : '-z' });
        const vent = makeMesh(`capacitor_vent_${sz > 0 ? 'f' : 'b'}`, ventGeo, matTrim);
        vent.position.set(0, housingY, sz * (L.housingD * 0.5 + 0.003 * S));
        animGroup.add(vent);
        ventGeo.dispose();

        const stripGeo = makeRoundedBox(0.038 * S, 0.064 * S, 0.008 * S, 0.003 * S, 1, 2.2);
        const strip = makeMesh(`capacitor_glow_${sz > 0 ? 'f' : 'b'}`, stripGeo, matCore, false);
        strip.position.set(0, housingY, sz * (L.housingD * 0.5 + 0.004 * S));
        animGroup.add(strip);
        stripGeo.dispose();
    }

    const telemetryMat = makeCanvasDecal('mat_lance_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.68);
        ctx2d.lineTo(w * 0.22, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.86, w * 0.76);
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.25 });
    mountSurfaceDecal('lance_housing_emblem', housing, telemetryMat, [0.088 * S, 0.088 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Articulated Plasma Core Chamber & Counter-Rotating Containment Rings
    const chamberBaseY = housingY + L.housingH * 0.5 - 0.015 * S;
    const chamberTopY = chamberBaseY + 0.185 * S;
    const coreY = (chamberBaseY + chamberTopY) * 0.5;

    for (const sz of [-1, 1]) {
        makeStrutBetween(`chamber_pylon_${sz > 0 ? 'f' : 'b'}`, [0, chamberBaseY, sz * 0.058 * S], [0, chamberTopY, sz * 0.052 * S], [0.014 * S, 0.012 * S], matArmor, {
            embed: 0.022 * S, radialSeg: 8, parent: animGroup
        });
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const corePair = makeVolumetricShellPair('lance_plasma_core', crystalGeo, matCore, matHalo, { coreScale: 1.0 });
    corePivot.add(corePair.group);
    crystalGeo.dispose();

    const ringSpecs = [
        { name: 'ring_1_pivot', y: coreY - 0.030 * S, rpm: 18, r: L.rRing },
        { name: 'ring_2_pivot', y: coreY + 0.030 * S, rpm: -18, r: L.rRing * 0.92 }
    ];
    for (const rs of ringSpecs) {
        const rPivot = markNamedPart(mountPivotAtLocal(rs.name, animGroup, [0, rs.y, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: rs.rpm, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const torusGeo = new THREE.TorusGeometry(rs.r, 0.009 * S, 8, 20);
        torusGeo.rotateX(Math.PI * 0.5);
        rPivot.add(makeMesh(`${rs.name}_band`, torusGeo, matTrim));
        torusGeo.dispose();

        const nodeGeo = makeRoundedBox(0.018 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.3);
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const node = makeMesh(`${rs.name}_node_${i}`, nodeGeo, matFrame);
            node.position.set(Math.sin(ang) * rs.r, 0, Math.cos(ang) * rs.r);
            node.rotation.y = ang;
            rPivot.add(node);
        }
        nodeGeo.dispose();
    }

    // 4. Stepped Accelerator Barrel & Configurable Radial Focusing Prongs
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.076 * S, 0.025 * S], [0.072 * S, 0.072 * S],
        [0.056 * S, 0.105 * S], [0, 0.105 * S]
    ], 16), 0.12);
    const emitterCollar = markNamedPart(makeMesh('lance_emitter_collar', collarGeo, matArmor));
    emitterCollar.position.set(0, chamberTopY - 0.018 * S, 0);
    animGroup.add(emitterCollar);
    collarGeo.dispose();

    const barrelStartY = chamberTopY + 0.065 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.044 * S, L.barrelLen * 0.25],
        [0.050 * S, L.barrelLen * 0.28], [0.050 * S, L.barrelLen * 0.34],
        [0.038 * S, L.barrelLen * 0.38], [0.034 * S, L.barrelLen * 0.72],
        [0.042 * S, L.barrelLen * 0.76], [0.042 * S, L.barrelLen * 0.86],
        [0.030 * S, L.barrelLen], [0, L.barrelLen]
    ], 14);
    const barrelMesh = markNamedPart(makeMesh('lance_accelerator_barrel', barrelGeo, matFrame));
    barrelMesh.position.set(0, barrelStartY, 0);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const focusRingY = barrelStartY + L.barrelLen * 0.56;
    const focusRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028 * S], [0.062 * S, -0.028 * S], [0.072 * S, -0.012 * S],
        [0.072 * S, 0.012 * S], [0.062 * S, 0.028 * S], [0, 0.028 * S]
    ], 16), 0.12);
    const focusRing = markNamedPart(makeMesh('lance_focus_collar', focusRingGeo, matTrim));
    focusRing.position.set(0, focusRingY, 0);
    animGroup.add(focusRing);
    focusRingGeo.dispose();

    const prongLen = L.barrelLen * 1.08;
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.036 * S, 0], [0.088 * S, 0.045 * S], [0.082 * S, prongLen * 0.42],
        [0.062 * S, prongLen * 0.84], [0.032 * S, prongLen],
        [0.024 * S, prongLen * 0.86], [0.040 * S, prongLen * 0.40], [0.032 * S, 0.04 * S]
    ], 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);

    for (let i = 0; i < L.emitterFins; i++) {
        const ang = (i * Math.PI * 2) / L.emitterFins;
        const prong = makeMesh(`lance_emitter_prong_${i}`, prongGeo, matArmor);
        prong.position.set(0, barrelStartY - 0.02 * S, 0);
        prong.rotation.y = ang;
        animGroup.add(prong);

        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        makeStrutBetween(
            `lance_prong_conduit_${i}`,
            [sx * 0.056 * S, chamberTopY + 0.015 * S, cz * 0.056 * S],
            [sx * 0.062 * S, focusRingY, cz * 0.062 * S],
            0.008 * S, matTrim, { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
        );
    }
    prongGeo.dispose();

    // 5. Faceted Hard-Light Laser Spearhead (+Y tip, ±Z cutting edges)
    const bladeBaseY = barrelStartY + L.barrelLen - 0.05 * S;
    const tipY = bladeBaseY + L.bladeLen;

    const laserBladeGeo = bakeConvexEdgeHighlight(
        makeDiamondBlade(L.bladeLen, 0.092 * S, 0.118 * S, 0.046 * S, 0.36), 0.16
    );
    const laserBlade = markNamedPart(makeMesh('lance_laser_spearhead', laserBladeGeo, matCore, false));
    laserBlade.position.set(0, bladeBaseY, 0);
    animGroup.add(laserBlade);
    laserBladeGeo.dispose();

    const railLen = L.bladeLen * 0.44;
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.028 * S, -0.02 * S], [0.066 * S, 0.03 * S], [0.058 * S, railLen * 0.76],
        [0.034 * S, railLen], [0.024 * S, railLen * 0.72]
    ], 0.028 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`lance_beam_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matFrame);
        rail.position.set(0, bladeBaseY - 0.01 * S, 0);
        if (sz < 0) rail.rotation.y = Math.PI;
        animGroup.add(rail);
    }
    railGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_lance_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([vamplate, wingGuard], { name: 'col_lance_vamplate', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}