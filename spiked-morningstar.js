// Asset: spiked_morningstar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-layer vinyl_chibi hero morningstar with forged langets, ember-core cage, faceted spikes, and skinned tassel.

export const meta = {
    id: 'spiked_morningstar',
    name: 'Spiked Morningstar',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'mace', 'morningstar', 'medieval', 'dwarf', 'knight', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.50, min: 0.38, max: 0.66, step: 0.04 },
        headRadius: { type: 'number', group: 'proportion', default: 0.115, min: 0.09, max: 0.14, step: 0.005 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Iron Morningstar', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.50, headRadius: 0.115, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Footman Cudgel', values: { rarity: 'rare', accentColor: '', shaftLength: 0.38, headRadius: 0.095, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Crusher', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.66, headRadius: 0.138, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Forge-Ember Mace', values: { rarity: 'epic', accentColor: '#FF6B00', shaftLength: 0.54, headRadius: 0.120, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Sentinel Star', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.44, headRadius: 0.132, hasPommelTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'dwarf_warhammer', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.38, 0.66, 0.50);
    const headRadius = clamp(options.headRadius, 0.09, 0.14, 0.115);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headRadius, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#C2CEDB', iron: '#3B424D', brass: '#9AA4B2', wood: '#7D5432', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { steel: '#B9C5D6', iron: '#2A2D3B', brass: '#7E6BA8', wood: '#5D3C28', grip: '#3A2838', tassel: '#8B5CF6', glow: '#A371F7' },
        legendary: { steel: '#D8E1EB', iron: '#343A44', brass: '#D4A24C', wood: '#6E4726', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.26 * S;
    const shaftStartY = 0.125 * S;
    const shaftLen = shaftLength * S;
    const shaftEndY = shaftStartY + shaftLen;
    const cageBotY = shaftEndY - 0.012 * S;
    const cageH = 0.092 * S;
    const cageTopY = cageBotY + cageH;
    const rHead = headRadius * S;
    const headCenterY = cageTopY + rHead * 0.84;
    const spikeLen = 0.082 * S;
    const crownSpikeLen = 0.132 * S;

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.026 * S,
        rShaft: 0.029 * S,
        shaftStartY,
        shaftLen,
        shaftEndY,
        cageBotY,
        cageH,
        cageTopY,
        rCage: 0.048 * S,
        rHead,
        headCenterY,
        rSpikeBase: 0.025 * S,
        rCrownBase: 0.032 * S,
        spikeLen,
        crownSpikeLen,
        tipY: headCenterY + rHead + crownSpikeLen
    });

    const matSteel = makeMat('mat_wpn_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_wpn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_wpn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_wpn_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_steel) matByName.mat_wpn_steel.color.set(p.steel);
        if (matByName.mat_wpn_iron) matByName.mat_wpn_iron.color.set(p.iron);
        if (matByName.mat_wpn_brass) matByName.mat_wpn_brass.color.set(p.brass);
        if (matByName.mat_wpn_wood) matByName.mat_wpn_wood.color.set(p.wood);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.35);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.55);
        }
    });

    // 1. Ergonomic wrapped grip & pommel anchored at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted bolster collar & asymmetric knuckle-bow handguard
    const bolsterY = gripRes.topY + 0.014 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rGrip * 1.15, -0.022 * S], [L.rGrip * 1.75, -0.008 * S],
        [L.rGrip * 2.05, 0.008 * S], [L.rGrip * 1.65, 0.024 * S], [L.rShaft * 1.12, 0.036 * S], [0, 0.036 * S]
    ], 12), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('weapon_grip_bolster', bolsterGeo, matBrass));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const bowPts = [
        [0, bolsterY + 0.006 * S, L.rGrip * 1.65],
        [0, bolsterY - 0.035 * S, L.rGrip * 3.15],
        [0, 0.0, L.rGrip * 3.35],
        [0, gripRes.pommelBottomY + 0.065 * S, L.rGrip * 2.85],
        [0, gripRes.pommelBottomY + 0.032 * S, L.rGrip * 1.25]
    ];
    const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, [0.011 * S, 0.014 * S, 0.015 * S, 0.013 * S, 0.010 * S], 14, 8, {
        profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1]
    }), 0.12);
    animGroup.add(markNamedPart(makeMesh('weapon_knuckle_bow', bowGeo, matIron)));
    bowGeo.dispose();

    // 3. Tapered oak haft with reinforcement rings & forged iron langets
    const haftGeo = makeLatheProfile([
        [0, L.shaftStartY - 0.012 * S],
        [L.rShaft * 0.96, L.shaftStartY - 0.012 * S],
        [L.rShaft * 1.02, L.shaftStartY + L.shaftLen * 0.35],
        [L.rShaft * 1.18, L.shaftStartY + L.shaftLen * 0.78],
        [L.rShaft * 1.32, L.shaftEndY + 0.016 * S],
        [0, L.shaftEndY + 0.016 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('weapon_wood_haft', haftGeo, matWood)));
    haftGeo.dispose();

    const ringY1 = L.shaftStartY + L.shaftLen * 0.36;
    const ringY2 = L.shaftStartY + L.shaftLen * 0.72;
    const shaftBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rShaft * 1.26, -0.016 * S], [L.rShaft * 1.38, 0],
        [L.rShaft * 1.26, 0.016 * S], [0, 0.016 * S]
    ], 12), 0.12);
    for (const [idx, ry] of [ringY1, ringY2].entries()) {
        const band = makeMesh(`shaft_reinforce_band_${idx + 1}`, shaftBandGeo, matBrass);
        band.position.set(0, ry, 0);
        animGroup.add(band);
    }
    shaftBandGeo.dispose();

    const langetLen = L.shaftLen * 0.56;
    const langetY = L.shaftEndY - langetLen * 0.5;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, langetLen, 0.010 * S, 0.003 * S, 2, 2.4), 0.12);
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const rLang = L.rShaft * 1.12;
        const strap = makeMesh(`shaft_langet_${i + 1}`, langetGeo, matSteel);
        strap.position.set(Math.sin(ang) * rLang, langetY, Math.cos(ang) * rLang);
        strap.rotation.y = ang;
        animGroup.add(strap);

        for (const [rIdx, frac] of [-0.32, 0.24].entries()) {
            const riv = makeMesh(`langet_rivet_${i + 1}_${rIdx + 1}`, rivetGeo, matBrass);
            riv.position.set(Math.sin(ang) * (rLang + 0.006 * S), langetY + langetLen * frac, Math.cos(ang) * (rLang + 0.006 * S));
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    // 4. Sculpted neck socket, heraldic crest plate & ember-core lantern cage
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S], [L.rShaft * 1.38, -0.024 * S], [L.rCage * 1.18, -0.004 * S],
        [L.rCage * 1.24, 0.014 * S], [L.rCage * 1.05, 0.028 * S], [0, 0.028 * S]
    ], 12), 0.14);
    const neckBase = markNamedPart(makeMesh('weapon_neck_collar', neckCollarGeo, matIron));
    neckBase.position.set(0, L.cageBotY, 0);
    animGroup.add(neckBase);
    neckCollarGeo.dispose();

    const crownSeatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [L.rCage * 1.08, -0.018 * S], [L.rCage * 1.36, 0.0],
        [L.rCage * 1.24, 0.022 * S], [0, 0.022 * S]
    ], 12), 0.14);
    const crownSeat = markNamedPart(makeMesh('weapon_head_seat', crownSeatGeo, matBrass));
    crownSeat.position.set(0, L.cageTopY, 0);
    animGroup.add(crownSeat);
    crownSeatGeo.dispose();

    const crestPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, 0.032 * S], [0.032 * S, 0.032 * S], [0.028 * S, -0.010 * S],
        [0, -0.038 * S], [-0.028 * S, -0.010 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const crestPlate = markNamedPart(makeMesh('weapon_heraldic_crest', crestPlateGeo, matIron));
    crestPlate.position.set(0, L.cageBotY - 0.046 * S, L.rShaft * 1.22);
    animGroup.add(crestPlate);
    crestPlateGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? w * 0.34 : w * 0.15;
            const px = w * 0.5 + Math.cos(a) * rad;
            const py = h * 0.5 + Math.sin(a) * rad;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('weapon_crest_decal', crestPlate, crestMat, [0.044 * S, 0.044 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const pA = [Math.sin(ang) * L.rCage * 0.96, L.cageBotY + 0.006 * S, Math.cos(ang) * L.rCage * 0.96];
        const pB = [Math.sin(ang) * L.rCage * 1.06, L.cageTopY - 0.006 * S, Math.cos(ang) * L.rCage * 1.06];
        makeStrutBetween(`cage_rib_${i + 1}`, pA, pB, [0.009 * S, 0.011 * S], matIron, {
            embed: 0.014 * S, radialSeg: 8, parent: animGroup
        });
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cageBotY + L.cageH * 0.5, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), 0.15);
    corePivot.add(makeMesh('weapon_ember_core', gemGeo, matGem, false));
    gemGeo.dispose();

    // 5. Heavy banded morningstar iron orb & multi-tier faceted spikes
    const orbProfile = [];
    const orbSteps = 12;
    for (let i = 0; i <= orbSteps; i++) {
        const t = i / orbSteps;
        const theta = -Math.PI * 0.5 + t * Math.PI;
        const r = Math.max(0, Math.cos(theta) * L.rHead);
        const y = Math.sin(theta) * L.rHead;
        orbProfile.push([i === 0 || i === orbSteps ? 0 : r, y]);
    }
    const orbGeo = bakeConvexEdgeHighlight(makeLatheProfile(orbProfile, 16), 0.10);
    const orbMesh = markNamedPart(makeMesh('weapon_spiked_orb', orbGeo, matIron));
    orbMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(orbMesh);
    orbGeo.dispose();

    const eqBandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rHead * 0.99, 0.013 * S, 8, 24), 0.14);
    const eqBand = makeMesh('orb_equatorial_band', eqBandGeo, matBrass);
    eqBand.position.set(0, L.headCenterY, 0);
    eqBand.rotation.x = Math.PI * 0.5;
    animGroup.add(eqBand);

    for (let m = 0; m < 2; m++) {
        const merBand = makeMesh(`orb_meridian_band_${m + 1}`, eqBandGeo, matBrass);
        merBand.position.set(0, L.headCenterY, 0);
        merBand.rotation.y = m * Math.PI * 0.5;
        animGroup.add(merBand);
    }
    eqBandGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.020 * S],
        [L.rSpikeBase, -0.020 * S],
        [L.rSpikeBase, 0.005 * S],
        [L.rSpikeBase * 0.68, L.spikeLen * 0.32],
        [L.rSpikeBase * 0.30, L.spikeLen * 0.72],
        [0.004 * S, L.spikeLen],
        [0, L.spikeLen]
    ], 4)), 0.16);

    const spikeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.015 * S],
        [L.rSpikeBase * 1.38, -0.015 * S],
        [L.rSpikeBase * 1.44, 0.004 * S],
        [L.rSpikeBase * 1.12, 0.015 * S],
        [0, 0.015 * S]
    ], 8), 0.12);

    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    const quat = new THREE.Quaternion();

    const mountSpike = (tag, azRad, elRad) => {
        dirVec.set(
            Math.cos(elRad) * Math.sin(azRad),
            Math.sin(elRad),
            Math.cos(elRad) * Math.cos(azRad)
        ).normalize();
        quat.setFromUnitVectors(upVec, dirVec);
        const px = dirVec.x * L.rHead;
        const py = L.headCenterY + dirVec.y * L.rHead;
        const pz = dirVec.z * L.rHead;

        const colMesh = makeMesh(`spike_collar_${tag}`, spikeCollarGeo, matBrass);
        colMesh.position.set(px, py, pz);
        colMesh.quaternion.copy(quat);
        animGroup.add(colMesh);

        const spMesh = makeMesh(`spike_blade_${tag}`, spikeGeo, matSteel);
        spMesh.position.set(px, py, pz);
        spMesh.quaternion.copy(quat);
        animGroup.add(spMesh);
    };

    for (let i = 0; i < 6; i++) {
        mountSpike(`eq_${i + 1}`, (i * Math.PI * 2) / 6, 0);
    }
    for (let i = 0; i < 4; i++) {
        const az = (i * Math.PI * 2) / 4 + Math.PI * 0.25;
        mountSpike(`up_${i + 1}`, az, 0.66);
        mountSpike(`lo_${i + 1}`, az, -0.62);
    }
    spikeGeo.dispose();
    spikeCollarGeo.dispose();

    const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [L.rCrownBase * 1.42, -0.018 * S],
        [L.rCrownBase * 1.48, 0.006 * S],
        [L.rCrownBase * 1.14, 0.020 * S],
        [0, 0.020 * S]
    ], 8), 0.14);
    const crownCollar = makeMesh('weapon_crown_collar', crownCollarGeo, matBrass);
    crownCollar.position.set(0, L.headCenterY + L.rHead, 0);
    animGroup.add(crownCollar);
    crownCollarGeo.dispose();

    const crownSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.022 * S],
        [L.rCrownBase, -0.022 * S],
        [L.rCrownBase, 0.008 * S],
        [L.rCrownBase * 0.66, L.crownSpikeLen * 0.34],
        [L.rCrownBase * 0.28, L.crownSpikeLen * 0.74],
        [0.004 * S, L.crownSpikeLen],
        [0, L.crownSpikeLen]
    ], 4)), 0.18);
    const crownSpike = markNamedPart(makeMesh('weapon_crown_spike', crownSpikeGeo, matSteel));
    crownSpike.position.set(0, L.headCenterY + L.rHead, 0);
    animGroup.add(crownSpike);
    crownSpikeGeo.dispose();

    // 6. Optional pommel ring & skinned cloth tassel
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.142 * S, -0.016 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }
    rivetGeo.dispose();

    // 7. Standard sockets & analytical colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_weapon_head', type: 'sphere', parentNode: animGroup,
        center: [0, L.headCenterY, 0], radius: L.rHead + L.spikeLen * 0.85, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}