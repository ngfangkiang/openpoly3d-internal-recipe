// Asset: spiked_war_hammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Dwarf-veteran chunky spiked war hammer | Pivot: grip-center [0,0,0] | Tip: +Y, Face: +Z
// Rig: handheld_showcase (core_pivot + skinned tassel_pivot -> tassel_1..3_bone + grip / grip_offhand / tip_fx)

export const meta = {
    id: 'spiked_war_hammer',
    name: 'Spiked War Hammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'hammer', 'war_hammer', 'spiked', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.76, min: 0.56, max: 0.96, step: 0.05 },
        headScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasRearSpike: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forgebreaker Spiked Hammer', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.76, headScale: 1.0, hasRearSpike: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ironclad Hand Hammer', values: { rarity: 'rare', accentColor: '', shaftLength: 0.56, headScale: 0.85, hasRearSpike: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Colossus Siege Maul', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.96, headScale: 1.22, hasRearSpike: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Emberforge Nightbreaker', values: { rarity: 'epic', accentColor: '#FF6B00', shaftLength: 0.80, headScale: 1.05, hasRearSpike: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twin-Face War Maul', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.72, headScale: 1.15, hasRearSpike: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dwarven_forge_shield', 'runic_battle_axe', 'ironclad_dwarf_smith', 'anvil_forge_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, wrapRibbonOnSurface,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.56, 0.96, 0.76);
    const headScale = clamp(options.headScale, 0.80, 1.25, 1.0);
    const hasRearSpike = options.hasRearSpike !== undefined ? Boolean(options.hasRearSpike) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headScale, hasRearSpike, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { iron: '#7E8A98', trim: '#A8B2BE', core: '#2E343D', wood: '#6E4726', grip: '#4A3222', cloth: '#2F6FD6', glow: '#38BDF8' },
        epic: { iron: '#5B6272', trim: '#8A6BBE', core: '#232630', wood: '#5A3A28', grip: '#3B2838', cloth: '#7C3AED', glow: '#A855F7' },
        legendary: { iron: '#4B5462', trim: '#D4A24C', core: '#272C35', wood: '#7D4E2A', grip: '#5A3A22', cloth: '#C93B4B', glow: '#FF6B00' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const HS = S * headScale;
    const L = strictLayout({
        S,
        HS,
        hasRearSpike,
        gripLen: 0.25 * S,
        rGrip: 0.026 * S,
        shaftTopY: shaftLength * S,
        rShaftBot: 0.024 * S,
        rShaftTop: 0.032 * S,
        offhandY: Math.min(0.26 * S, (shaftLength * 0.36) * S),
        headY: (shaftLength - 0.02) * S,
        eyeW: 0.132 * HS,
        eyeH: 0.155 * HS,
        eyeD: 0.125 * HS,
        frontLen: 0.225 * HS,
        frontFaceH: 0.195 * HS,
        frontFaceW: 0.165 * HS,
        beakLen: 0.275 * HS,
        crownH: 0.185 * HS,
        rCrownBase: 0.044 * HS,
        rFaceSpike: 0.024 * HS,
        faceSpikeLen: 0.062 * HS,
        rSideSpike: 0.022 * HS,
        sideSpikeLen: 0.068 * HS,
        tipY: (shaftLength - 0.02) * S + 0.078 * HS + 0.185 * HS
    });

    const matIron = makeMat('mat_wpn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_wpn_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matWood = makeMat('mat_wpn_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_wpn_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_wpn_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_iron) matByName.mat_wpn_iron.color.set(p.iron);
        if (matByName.mat_wpn_trim) matByName.mat_wpn_trim.color.set(p.trim);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_wood) matByName.mat_wpn_wood.color.set(p.wood);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_cloth) matByName.mat_wpn_cloth.color.set(p.cloth);
        if (matByName.mat_wpn_ember) {
            matByName.mat_wpn_ember.color.set(g);
            setDayEmissive(matByName.mat_wpn_ember, g, 0.35);
            setNightEmissive(matByName.mat_wpn_ember, g, 1.45);
        }
    });

    // 1. Ergonomic Grip, Pommel Spike & Skinned Tassel
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pomSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0.015 * S], [0.026 * S, 0.015 * S], [0.030 * S, -0.005 * S],
        [0.018 * S, -0.035 * S], [0, -0.068 * S]
    ], 6)), 0.14);
    const pomSpike = markNamedPart(makeMesh('hammer_pommel_spike', pomSpikeGeo, matIron));
    pomSpike.position.set(0, gripRes.pommelBottomY + 0.006 * S, 0);
    animGroup.add(pomSpike);
    pomSpikeGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pomRing = makeMesh('hammer_pommel_ring', ringGeo, matTrim);
    pomRing.position.set(0, gripRes.pommelBottomY - 0.004 * S, -0.024 * S);
    pomRing.rotation.y = Math.PI * 0.5;
    animGroup.add(pomRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.014 * S, -0.030 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('hammer_tassel', [
        [0, 0, 0], [0.006 * S, -0.065 * S, -0.014 * S], [0.010 * S, -0.135 * S, -0.022 * S]
    ], [0.015 * S, 0.023 * S, 0.009 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 2. Sculpted Ash Haft, Mid-Collar, Offhand Leather Wrap & Steel Langets
    const haftStartY = gripRes.topY - 0.025 * S;
    const haftEndY = L.headY + L.eyeH * 0.42;
    const haftGeo = makeLatheProfile([
        [0, haftStartY],
        [L.rShaftBot, haftStartY],
        [L.rShaftBot * 1.08, L.offhandY - 0.04 * S],
        [L.rShaftBot * 1.15, L.offhandY + 0.06 * S],
        [L.rShaftTop * 0.96, L.headY - L.eyeH * 0.72],
        [L.rShaftTop, haftEndY],
        [0, haftEndY]
    ], 8);
    const haftMesh = markNamedPart(makeMesh('hammer_haft', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const midCollarY = gripRes.topY + 0.032 * S;
    const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rShaftBot * 1.28, -0.022 * S], [L.rShaftBot * 1.48, 0],
        [L.rShaftBot * 1.32, 0.024 * S], [0, 0.024 * S]
    ], 8), 0.12);
    const midCollar = markNamedPart(makeMesh('hammer_mid_collar', midCollarGeo, matTrim));
    midCollar.position.set(0, midCollarY, 0);
    animGroup.add(midCollar);
    midCollarGeo.dispose();

    const offWrapGeo = wrapRibbonOnSurface(L.rShaftBot * 1.14, L.offhandY - 0.055 * S, L.offhandY + 0.065 * S, {
        turns: 3.5, thickness: 0.007 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('hammer_offhand_wrap', offWrapGeo, matGrip)));
    offWrapGeo.dispose();

    const langetLen = Math.max(0.14 * S, (L.headY - L.eyeH * 0.42) - (L.offhandY + 0.08 * S));
    const langetMidY = (L.headY - L.eyeH * 0.46) - langetLen * 0.5;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, langetLen, 0.032 * S, 0.004 * S, 2, 2.4), 0.12);
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const langet = makeMesh(`hammer_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matIron);
        langet.position.set(sx * (L.rShaftTop * 0.94), langetMidY, 0);
        animGroup.add(langet);
        for (let i = 0; i < 3; i++) {
            const frac = (i - 1) * 0.34;
            const riv = makeMesh(`langet_rivet_${sx > 0 ? 'l' : 'r'}_${i}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.rShaftTop * 0.94 + 0.008 * S), langetMidY + frac * langetLen, 0);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    // 3. Hammer Head Group (Neck Collar, Eye Socket, Front Spiked Face, Rear Beak/Maul, Crown Spike)
    const headGroup = markNamedPart(makeGroup('hammer_head_assembly'));
    animGroup.add(headGroup);

    const neckCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.068 * HS, -0.028 * HS], [0.068 * HS, -0.028 * HS],
        [0.088 * HS, 0.028 * HS], [-0.088 * HS, 0.028 * HS]
    ], L.eyeW * 0.86, 0.010 * HS, { axis: 'x', cornerRadius: 0.010 * HS, bevelSegments: 2 }), 0.14);
    const neckCollar = makeMesh('hammer_neck_collar', neckCollarGeo, matTrim);
    neckCollar.position.set(0, L.headY - L.eyeH * 0.56, 0);
    headGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const eyeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.eyeD * 0.52, -L.eyeH * 0.44], [L.eyeD * 0.52, -L.eyeH * 0.44],
        [L.eyeD * 0.62, 0], [L.eyeD * 0.52, L.eyeH * 0.48],
        [-L.eyeD * 0.52, L.eyeH * 0.48], [-L.eyeD * 0.62, 0]
    ], L.eyeW, 0.014 * HS, { axis: 'x', cornerRadius: 0.012 * HS, bevelSegments: 2 }), 0.16);
    const eyeMesh = markNamedPart(makeMesh('hammer_eye_block', eyeGeo, matCore));
    eyeMesh.position.set(0, L.headY, 0);
    headGroup.add(eyeMesh);
    eyeGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.052 * HS, 0], [0.056 * HS, 0.012 * HS], [0.044 * HS, 0.018 * HS], [0, 0.018 * HS]
    ], 8), 0.12);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`hammer_cheek_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matTrim);
        bezel.position.set(sx * (L.eyeW * 0.50), L.headY, 0);
        bezel.rotation.z = -sx * Math.PI * 0.5;
        headGroup.add(bezel);
    }
    bezelGeo.dispose();

    // Front Flared Striking Block (+Z)
    const frontBlockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.015 * HS, -L.eyeH * 0.36],
        [L.frontLen * 0.72, -L.frontFaceH * 0.44],
        [L.frontLen, -L.frontFaceH * 0.48],
        [L.frontLen, L.frontFaceH * 0.48],
        [L.frontLen * 0.72, L.frontFaceH * 0.44],
        [0.015 * HS, L.eyeH * 0.38]
    ], L.frontFaceW * 0.88, 0.014 * HS, { axis: 'x', cornerRadius: 0.010 * HS, bevelSegments: 2 }), 0.16);
    const frontBlock = markNamedPart(makeMesh('hammer_front_block', frontBlockGeo, matIron));
    frontBlock.position.set(0, L.headY, 0);
    headGroup.add(frontBlock);
    frontBlockGeo.dispose();

    const fhw = L.frontFaceW * 0.52;
    const fhh = L.frontFaceH * 0.52;
    const cham = 0.032 * HS;
    const facePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-fhw + cham, -fhh], [fhw - cham, -fhh],
        [fhw, -fhh + cham], [fhw, fhh - cham],
        [fhw - cham, fhh], [-fhw + cham, fhh],
        [-fhw, fhh - cham], [-fhw, -fhh + cham]
    ], 0.038 * HS, 0.009 * HS, { axis: 'z', cornerRadius: 0.008 * HS, bevelSegments: 2 }), 0.16);
    const facePlate = markNamedPart(makeMesh('hammer_front_face_plate', facePlateGeo, matTrim));
    facePlate.position.set(0, L.headY, L.frontLen + 0.008 * HS);
    headGroup.add(facePlate);
    facePlateGeo.dispose();

    const faceSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.rFaceSpike, L.faceSpikeLen, 4)), 0.18);
    const spikeOffX = L.frontFaceW * 0.24;
    const spikeOffY = L.frontFaceH * 0.24;
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const sp = makeMesh(`front_spike_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, faceSpikeGeo, matIron);
            sp.position.set(sx * spikeOffX, L.headY + sy * spikeOffY, L.frontLen + 0.018 * HS + L.faceSpikeLen * 0.42);
            sp.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.25);
            headGroup.add(sp);
        }
    }
    const centerBossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.rFaceSpike * 1.25, L.faceSpikeLen * 1.15, 4)), 0.18);
    const centerBoss = makeMesh('front_center_spike', centerBossGeo, matIron);
    centerBoss.position.set(0, L.headY, L.frontLen + 0.018 * HS + L.faceSpikeLen * 0.46);
    centerBoss.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.25);
    headGroup.add(centerBoss);
    centerBossGeo.dispose();

    // Rear War-Pick Spike or Heavy Twin-Maul Rear Face (-Z)
    const rearCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeW * 0.84, L.eyeH * 0.64, 0.044 * HS, 0.010 * HS, 2, 2.4), 0.14);
    const rearCollar = makeMesh('hammer_rear_collar', rearCollarGeo, matTrim);
    rearCollar.position.set(0, L.headY, -L.eyeD * 0.48);
    headGroup.add(rearCollar);
    rearCollarGeo.dispose();

    if (L.hasRearSpike) {
        const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.015 * HS, -L.eyeH * 0.26],
            [-L.beakLen * 0.48, -L.eyeH * 0.20],
            [-L.beakLen, -L.eyeH * 0.34],
            [-L.beakLen * 0.62, L.eyeH * 0.06],
            [-L.beakLen * 0.26, L.eyeH * 0.22],
            [-0.015 * HS, L.eyeH * 0.28]
        ], L.eyeW * 0.44, 0.012 * HS, { axis: 'x', cornerRadius: 0.008 * HS, bevelSegments: 2 }), 0.18);
        const rearBeak = markNamedPart(makeMesh('hammer_rear_beak_spike', beakGeo, matIron));
        rearBeak.position.set(0, L.headY, 0);
        headGroup.add(rearBeak);
        beakGeo.dispose();

        const sideSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.rSideSpike, L.sideSpikeLen, 4)), 0.18);
        for (const sx of [-1, 1]) {
            const sideSp = makeMesh(`hammer_cheek_spike_${sx > 0 ? 'l' : 'r'}`, sideSpikeGeo, matIron);
            sideSp.position.set(sx * (L.eyeW * 0.50 + L.sideSpikeLen * 0.38), L.headY + L.eyeH * 0.26, -0.010 * HS);
            sideSp.rotation.z = -sx * Math.PI * 0.5;
            headGroup.add(sideSp);
        }
        sideSpikeGeo.dispose();
    } else {
        const rearMaulGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.015 * HS, -L.eyeH * 0.34],
            [-L.frontLen * 0.82, -L.frontFaceH * 0.42],
            [-L.frontLen * 0.82, L.frontFaceH * 0.42],
            [-0.015 * HS, L.eyeH * 0.36]
        ], L.frontFaceW * 0.82, 0.013 * HS, { axis: 'x', cornerRadius: 0.010 * HS, bevelSegments: 2 }), 0.16);
        const rearMaul = markNamedPart(makeMesh('hammer_rear_maul_block', rearMaulGeo, matIron));
        rearMaul.position.set(0, L.headY, 0);
        headGroup.add(rearMaul);
        rearMaulGeo.dispose();

        const rearBoss = makeMesh('hammer_rear_boss_spike', faceSpikeGeo, matIron);
        rearBoss.position.set(0, L.headY, -L.frontLen * 0.82 - L.faceSpikeLen * 0.38);
        rearBoss.rotation.set(-Math.PI * 0.5, 0, Math.PI * 0.25);
        headGroup.add(rearBoss);

        for (const sx of [-1, 1]) {
            const stud = makeMesh(`hammer_cheek_stud_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
            stud.scale.setScalar(1.65);
            stud.position.set(sx * (L.eyeW * 0.52), L.headY + L.eyeH * 0.28, 0);
            headGroup.add(stud);
        }
    }
    faceSpikeGeo.dispose();
    rivetGeo.dispose();

    // Crown Collar & Vertical Diamond Spike (+Y)
    const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCrownBase * 1.42, 0], [L.rCrownBase * 1.50, 0.022 * HS],
        [L.rCrownBase * 1.15, 0.044 * HS], [0, 0.044 * HS]
    ], 8), 0.14);
    const crownCollar = markNamedPart(makeMesh('hammer_crown_collar', crownCollarGeo, matTrim));
    crownCollar.position.set(0, L.headY + L.eyeH * 0.44, 0);
    headGroup.add(crownCollar);
    crownCollarGeo.dispose();

    const crownSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rCrownBase * 0.96, 0], [L.rCrownBase * 1.05, 0.032 * HS],
        [L.rCrownBase * 0.55, L.crownH * 0.58], [0, L.crownH]
    ], 4)), 0.18);
    const crownSpike = markNamedPart(makeMesh('hammer_crown_spike', crownSpikeGeo, matIron));
    crownSpike.position.set(0, L.headY + L.eyeH * 0.44 + 0.034 * HS, 0);
    crownSpike.rotation.y = Math.PI * 0.25;
    headGroup.add(crownSpike);
    crownSpikeGeo.dispose();

    // 4. Central Forge-Ember Energy Core (core_pivot) & Forged Rune Decals
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * HS, 0)), 0.14);
    coreGeo.scale(2.15, 1.0, 1.0);
    corePivot.add(makeMesh('hammer_ember_core', coreGeo, matEmber, false));
    coreGeo.dispose();

    const runeMat = makeCanvasDecal('mat_hammer_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.18);
        ctx2d.lineTo(w * 0.50, h * 0.82);
        ctx2d.moveTo(w * 0.26, h * 0.36);
        ctx2d.lineTo(w * 0.50, h * 0.18);
        ctx2d.lineTo(w * 0.74, h * 0.36);
        ctx2d.moveTo(w * 0.30, h * 0.62);
        ctx2d.lineTo(w * 0.70, h * 0.62);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, roughness: 0.26, metalness: 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('hammer_rune_l', frontBlock, runeMat, [0.088 * HS, 0.088 * HS], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('hammer_rune_r', frontBlock, runeMat, [0.088 * HS, 0.088 * HS], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 5. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_weapon_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}