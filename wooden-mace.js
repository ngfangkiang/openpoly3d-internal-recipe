// Asset: wooden_mace | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl_chibi oakheart studded mace with forged iron hoops, modular impact head, and skinned pommel tassel.

export const meta = {
    id: 'wooden_mace',
    name: 'Wooden Studded Mace',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'mace', 'wooden', 'club', 'medieval', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'dark_walnut', 'ash_ironwood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.68, min: 0.54, max: 0.86, step: 0.04 },
        headSize: { type: 'number', group: 'proportion', default: 0.145, min: 0.115, max: 0.185, step: 0.01 },
        spikeStyle: { type: 'select', group: 'structure', default: 'iron_spikes', options: ['blunt_studs', 'iron_spikes', 'flanged_ribs'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oakheart Spiked Mace', values: { woodFinish: 'warm_oak', accentColor: '', shaftLength: 0.68, headSize: 0.145, spikeStyle: 'iron_spikes', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Studded Club', values: { woodFinish: 'warm_oak', accentColor: '', shaftLength: 0.54, headSize: 0.115, spikeStyle: 'blunt_studs', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Ironwood War Maul', values: { woodFinish: 'ash_ironwood', accentColor: '', shaftLength: 0.84, headSize: 0.180, spikeStyle: 'iron_spikes', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Forged Mace', values: { woodFinish: 'dark_walnut', accentColor: '#FF9E2C', shaftLength: 0.72, headSize: 0.150, spikeStyle: 'iron_spikes', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Walnut Flanged Mace', values: { woodFinish: 'dark_walnut', accentColor: '#00E5FF', shaftLength: 0.64, headSize: 0.160, spikeStyle: 'flanged_ribs', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['oak_round_shield', 'forged_battle_axe', 'dwarven_smith_hammer', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['warm_oak', 'dark_walnut', 'ash_ironwood'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.54, 0.86, 0.68);
    const headSize = clamp(options.headSize, 0.115, 0.185, 0.145);
    const spikeStyle = pick(options.spikeStyle, ['blunt_studs', 'iron_spikes', 'flanged_ribs'], 'iron_spikes');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, shaftLength, headSize, spikeStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        warm_oak: { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#434B56', brass: '#D4A24C', leather: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' },
        dark_walnut: { wood: '#6B442A', woodDark: '#472B1A', iron: '#343A44', brass: '#C8923E', leather: '#3F281A', tassel: '#2F6FD6', glow: '#FF7B29' },
        ash_ironwood: { wood: '#8B7963', woodDark: '#5B4E3F', iron: '#56606E', brass: '#DFB15B', leather: '#4D3828', tassel: '#3B8C5A', glow: '#00E5FF' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.026 * S,
        shaftLen: shaftLength * S,
        rShaftBot: 0.029 * S,
        rShaftMid: 0.026 * S,
        rShaftTop: 0.044 * S,
        rHead: headSize * S,
        headH: headSize * 2.15 * S,
        rSpike: headSize * 0.21 * S,
        spikeH: headSize * 0.56 * S,
        rStud: headSize * 0.20 * S,
        studH: headSize * 0.22 * S
    });

    const matWood = makeMat('mat_mace_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_mace_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.80, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_mace_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_mace_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_mace_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_mace_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_mace_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mace_wood) matByName.mat_mace_wood.color.set(p.wood);
        if (matByName.mat_mace_wood_dark) matByName.mat_mace_wood_dark.color.set(p.woodDark);
        if (matByName.mat_mace_iron) matByName.mat_mace_iron.color.set(p.iron);
        if (matByName.mat_mace_brass) matByName.mat_mace_brass.color.set(p.brass);
        if (matByName.mat_mace_leather) matByName.mat_mace_leather.color.set(p.leather);
        if (matByName.mat_mace_tassel) matByName.mat_mace_tassel.color.set(p.tassel);
        if (matByName.mat_mace_ember) {
            matByName.mat_mace_ember.color.set(g);
            setDayEmissive(matByName.mat_mace_ember, g, 0.28);
            setNightEmissive(matByName.mat_mace_ember, g, 1.55);
        }
    });

    // 1. Ergonomic Grip & Pommel (strictly centered at grip [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Skinned pommel ring + cloth tassel
    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = markNamedPart(makeMesh('mace_pommel_ring', ringGeo, matBrass));
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.011 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('mace_pommel_tassel', [
        [0, 0, 0], [0.009 * S, -0.068 * S, -0.011 * S], [0.016 * S, -0.142 * S, -0.018 * S]
    ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 2. Sculpted Hardwood Shaft & Forged Bolster/Collars
    const shaftBotY = gripRes.topY - 0.012 * S;
    const shaftTopY = shaftBotY + L.shaftLen;
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBot * 0.96, 0],
        [L.rShaftBot * 1.06, L.shaftLen * 0.08],
        [L.rShaftMid, L.shaftLen * 0.26],
        [L.rShaftMid * 1.12, L.shaftLen * 0.50],
        [L.rShaftMid * 1.05, L.shaftLen * 0.64],
        [L.rShaftTop * 0.88, L.shaftLen * 0.84],
        [L.rShaftTop, L.shaftLen * 0.96],
        [L.rShaftTop * 0.92, L.shaftLen],
        [0, L.shaftLen]
    ], 14);
    const shaftMesh = markNamedPart(makeMesh('mace_oak_shaft', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftBotY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Lower handguard bolster flange
    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftBot * 1.35, 0],
        [L.rShaftBot * 1.72, 0.018 * S],
        [L.rShaftBot * 1.56, 0.040 * S],
        [L.rShaftBot * 1.18, 0.056 * S],
        [0, 0.056 * S]
    ], 12), 0.12);
    const bolster = markNamedPart(makeMesh('mace_lower_bolster', bolsterGeo, matIron));
    bolster.position.set(0, shaftBotY - 0.004 * S, 0);
    animGroup.add(bolster);
    bolsterGeo.dispose();

    // Mid-shaft iron cinch band
    const midBandY = shaftBotY + L.shaftLen * 0.48;
    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S],
        [L.rShaftMid * 1.24, -0.022 * S],
        [L.rShaftMid * 1.36, -0.010 * S],
        [L.rShaftMid * 1.36, 0.010 * S],
        [L.rShaftMid * 1.24, 0.022 * S],
        [0, 0.022 * S]
    ], 12), 0.12);
    const midBand = markNamedPart(makeMesh('mace_mid_band', midBandGeo, matIron));
    midBand.position.set(0, midBandY, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();

    // Upper neck socket collar
    const collarY = shaftTopY - 0.068 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftTop * 1.18, 0],
        [L.rShaftTop * 1.32, 0.020 * S],
        [L.rShaftTop * 1.38, 0.058 * S],
        [L.rShaftTop * 1.52, 0.088 * S],
        [0, 0.088 * S]
    ], 14), 0.12);
    const upperCollar = markNamedPart(makeMesh('mace_upper_collar', collarGeo, matIron));
    upperCollar.position.set(0, collarY, 0);
    animGroup.add(upperCollar);
    collarGeo.dispose();

    // Forged iron langets (side shaft reinforcement straps along +Z/-Z) + brass rivets
    const langetLen = L.shaftLen * 0.34;
    const langetY = collarY - langetLen * 0.42;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, langetLen, 0.014 * S, 0.004 * S, 2, 2.4), 0.10);
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const langet = markNamedPart(makeMesh(`mace_langet_${tag}`, langetGeo, matIron));
        langet.position.set(0, langetY, sz * (L.rShaftTop * 0.84));
        animGroup.add(langet);
        for (const [ri, frac] of [-0.30, 0.25].entries()) {
            const riv = makeMesh(`mace_langet_rivet_${tag}_${ri}`, rivetGeo, matBrass);
            riv.position.set(0, langetY + langetLen * frac, sz * (L.rShaftTop * 0.96));
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    // Asymmetric artisan heraldic collar boss (+X) + guild rune decal
    const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.064 * S, 0.008 * S, 2, 2.4), 0.12);
    const crestPlate = markNamedPart(makeMesh('mace_collar_crest_plate', crestPlateGeo, matBrass));
    crestPlate.position.set(L.rShaftTop * 1.24, collarY + 0.044 * S, 0);
    animGroup.add(crestPlate);
    crestPlateGeo.dispose();

    const crestMat = makeCanvasDecal('mat_mace_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.wood;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.34, h * 0.5);
        ctx2d.lineTo(w * 0.66, h * 0.5);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.35 });
    mountSurfaceDecal('mace_collar_crest_decal', crestPlate, crestMat, [0.052 * S, 0.052 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric wooden repair staple on -X mid-shaft
    const patchGeo = makeRoundedBox(0.016 * S, 0.056 * S, 0.032 * S, 0.005 * S, 2, 2.3);
    const repairPatch = makeMesh('mace_wood_repair_clamp', patchGeo, matWoodDark);
    repairPatch.position.set(-L.rShaftMid * 1.04, midBandY - 0.052 * S, 0);
    repairPatch.rotation.z = 0.05;
    animGroup.add(repairPatch);
    patchGeo.dispose();
    for (const [si, sy] of [-0.016 * S, 0.016 * S].entries()) {
        const sRiv = makeMesh(`mace_repair_rivet_${si}`, rivetGeo, matBrass);
        sRiv.position.set(-L.rShaftMid * 1.28, midBandY - 0.052 * S + sy, 0);
        animGroup.add(sRiv);
    }

    // 3. Chunky Wooden Mace Head Core & Forged Iron Hoops
    const headBaseY = shaftTopY - 0.022 * S;
    const headCenterY = headBaseY + L.headH * 0.50;
    const headTopY = headBaseY + L.headH;

    const headCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rHead * 0.44, 0],
        [L.rHead * 0.72, L.headH * 0.14],
        [L.rHead * 0.96, L.headH * 0.34],
        [L.rHead * 1.02, L.headH * 0.50],
        [L.rHead * 0.95, L.headH * 0.68],
        [L.rHead * 0.76, L.headH * 0.86],
        [L.rHead * 0.50, L.headH * 0.96],
        [L.rHead * 0.36, L.headH],
        [0, L.headH]
    ], 16), 0.08);
    const headCore = markNamedPart(makeMesh('mace_wood_head_core', headCoreGeo, matWood));
    headCore.position.set(0, headBaseY, 0);
    animGroup.add(headCore);
    headCoreGeo.dispose();

    // Lower head hoop, equatorial belly hoop, and upper crown hoop
    const lowerHoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S],
        [L.rHead * 0.78, -0.016 * S],
        [L.rHead * 0.84, -0.007 * S],
        [L.rHead * 0.84, 0.007 * S],
        [L.rHead * 0.78, 0.016 * S],
        [0, 0.016 * S]
    ], 16), 0.14);
    const lowerHoop = markNamedPart(makeMesh('mace_head_lower_hoop', lowerHoopGeo, matIron));
    lowerHoop.position.set(0, headBaseY + L.headH * 0.18, 0);
    animGroup.add(lowerHoop);
    lowerHoopGeo.dispose();

    const bellyHoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S],
        [L.rHead * 1.03, -0.024 * S],
        [L.rHead * 1.11, -0.012 * S],
        [L.rHead * 1.11, 0.012 * S],
        [L.rHead * 1.03, 0.024 * S],
        [0, 0.024 * S]
    ], 16), 0.14);
    const bellyHoop = markNamedPart(makeMesh('mace_head_belly_hoop', bellyHoopGeo, matIron));
    bellyHoop.position.set(0, headCenterY, 0);
    animGroup.add(bellyHoop);
    bellyHoopGeo.dispose();

    const crownHoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S],
        [L.rHead * 0.78, -0.016 * S],
        [L.rHead * 0.84, -0.007 * S],
        [L.rHead * 0.84, 0.007 * S],
        [L.rHead * 0.78, 0.016 * S],
        [0, 0.016 * S]
    ], 16), 0.14);
    const crownHoop = markNamedPart(makeMesh('mace_head_crown_hoop', crownHoopGeo, matIron));
    crownHoop.position.set(0, headBaseY + L.headH * 0.84, 0);
    animGroup.add(crownHoop);
    crownHoopGeo.dispose();

    // 4. Modular Structural Impact Hardware (spikeStyle knob adds/removes/swaps meshes)
    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();

    if (spikeStyle === 'iron_spikes') {
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.018 * S],
            [L.rSpike * 1.05, -0.012 * S],
            [L.rSpike * 0.92, 0.004 * S],
            [L.rSpike * 0.50, L.spikeH * 0.56],
            [0, L.spikeH]
        ], 6)), 0.16);
        const washerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S],
            [L.rSpike * 1.32, -0.006 * S],
            [L.rSpike * 1.24, 0.012 * S],
            [L.rSpike * 0.90, 0.016 * S],
            [0, 0.016 * S]
        ], 8), 0.12);

        const spikeRows = [
            { y: headCenterY, r: L.rHead * 1.06, count: 6, phase: 0, tiltY: 0.0 },
            { y: headBaseY + L.headH * 0.74, r: L.rHead * 0.86, count: 6, phase: Math.PI / 6, tiltY: 0.34 }
        ];
        for (const [rowIdx, row] of spikeRows.entries()) {
            for (let i = 0; i < row.count; i++) {
                const ang = row.phase + (i / row.count) * Math.PI * 2;
                const microTilt = (rand() - 0.5) * 0.04;
                dirVec.set(Math.sin(ang), row.tiltY + microTilt, Math.cos(ang)).normalize();
                const sx = Math.sin(ang) * row.r;
                const sz = Math.cos(ang) * row.r;

                const washer = makeMesh(`mace_spike_washer_${rowIdx}_${i}`, washerGeo, matBrass);
                washer.position.set(sx, row.y, sz);
                washer.quaternion.setFromUnitVectors(upVec, dirVec);
                animGroup.add(washer);

                const spike = makeMesh(`mace_iron_spike_${rowIdx}_${i}`, spikeGeo, matIron);
                spike.position.set(sx, row.y, sz);
                spike.quaternion.setFromUnitVectors(upVec, dirVec);
                animGroup.add(spike);
            }
        }
        spikeGeo.dispose();
        washerGeo.dispose();
    } else if (spikeStyle === 'blunt_studs') {
        const studGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.015 * S],
            [L.rStud * 1.06, -0.010 * S],
            [L.rStud * 1.02, L.studH * 0.35],
            [L.rStud * 0.76, L.studH * 0.78],
            [L.rStud * 0.34, L.studH * 0.96],
            [0, L.studH]
        ], 10), 0.14);

        const studRows = [
            { y: headCenterY, r: L.rHead * 1.06, count: 6, phase: 0, tiltY: 0.0 },
            { y: headBaseY + L.headH * 0.74, r: L.rHead * 0.86, count: 6, phase: Math.PI / 6, tiltY: 0.32 }
        ];
        for (const [rowIdx, row] of studRows.entries()) {
            for (let i = 0; i < row.count; i++) {
                const ang = row.phase + (i / row.count) * Math.PI * 2;
                dirVec.set(Math.sin(ang), row.tiltY, Math.cos(ang)).normalize();
                const stud = makeMesh(`mace_blunt_stud_${rowIdx}_${i}`, studGeo, rowIdx === 0 ? matBrass : matIron);
                stud.position.set(Math.sin(ang) * row.r, row.y, Math.cos(ang) * row.r);
                stud.quaternion.setFromUnitVectors(upVec, dirVec);
                animGroup.add(stud);
            }
        }
        studGeo.dispose();

        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const bRiv = makeMesh(`mace_belly_rivet_${i}`, rivetGeo, matBrass);
            bRiv.position.set(Math.sin(ang) * (L.rHead * 1.11), headCenterY, Math.cos(ang) * (L.rHead * 1.11));
            animGroup.add(bRiv);
        }
    } else {
        // flanged_ribs: 6 sculpted vertical beveled iron flanges radially arrayed
        const fh = L.headH * 0.44;
        const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [L.rHead * 0.56, -fh],
            [L.rHead * 1.06, -fh * 0.88],
            [L.rHead * 1.44, -fh * 0.18],
            [L.rHead * 1.48, fh * 0.22],
            [L.rHead * 1.12, fh * 0.82],
            [L.rHead * 0.52, fh]
        ], 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);

        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const flange = markNamedPart(makeMesh(`mace_flange_rib_${i}`, flangeGeo, matIron));
            flange.position.set(0, headCenterY, 0);
            flange.rotation.y = ang;
            animGroup.add(flange);

            const bRiv = makeMesh(`mace_flange_rivet_${i}`, rivetGeo, matBrass);
            bRiv.position.set(Math.sin(ang + Math.PI / 6) * (L.rHead * 1.11), headCenterY, Math.cos(ang + Math.PI / 6) * (L.rHead * 1.11));
            animGroup.add(bRiv);
        }
        flangeGeo.dispose();
    }
    rivetGeo.dispose();

    // 5. Crown Cradle, 4 Iron Prongs & Standard Energy Core (`core_pivot`)
    const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [L.rHead * 0.54, -0.014 * S],
        [L.rHead * 0.58, 0.012 * S],
        [L.rHead * 0.44, 0.028 * S],
        [0, 0.028 * S]
    ], 12), 0.14);
    const crownCap = markNamedPart(makeMesh('mace_crown_cap', crownCapGeo, matBrass));
    crownCap.position.set(0, headTopY - 0.006 * S, 0);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.rHead * 0.24, -0.012 * S],
        [L.rHead * 0.44, 0.0],
        [L.rHead * 0.48, 0.048 * S],
        [L.rHead * 0.28, 0.072 * S],
        [L.rHead * 0.20, 0.056 * S],
        [L.rHead * 0.30, 0.022 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    for (let i = 0; i < 4; i++) {
        const prong = makeMesh(`mace_crown_prong_${i}`, prongGeo, matIron);
        prong.position.set(0, headTopY + 0.004 * S, 0);
        prong.rotation.y = (i / 4) * Math.PI * 2 + Math.PI / 4;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const coreY = headTopY + 0.042 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHead * 0.26, 0)), 0.15);
    corePivot.add(makeMesh('mace_crown_ember_gem', emberGeo, matEmber, false));
    emberGeo.dispose();

    // Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, 0.16 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, coreY + L.rHead * 0.32, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_mace_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}