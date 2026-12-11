// Asset: mining_pickaxe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'mining_pickaxe',
    name: 'Dwarven Mining Pickaxe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'mining_tool', 'energy_core'],
    sceneTags: ['weapon', 'tool', 'pickaxe', 'mining', 'dwarf', 'blacksmith', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.68, max: 1.06, step: 0.06 },
        headSpan: { type: 'number', group: 'proportion', default: 0.54, min: 0.42, max: 0.68, step: 0.04 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forge-Master Pickaxe', values: { rarity: 'epic', accentColor: '', haftLength: 0.86, headSpan: 0.54, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Prospector Hand-Pick', values: { rarity: 'common', accentColor: '', haftLength: 0.68, headSpan: 0.42, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Deep-Delver Greatpick', values: { rarity: 'legendary', accentColor: '', haftLength: 1.06, headSpan: 0.68, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Rune Pickaxe', values: { rarity: 'epic', accentColor: '#FF6B00', haftLength: 0.92, headSpan: 0.58, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crystal-Vein Mattock', values: { rarity: 'rare', accentColor: '#00E5FF', haftLength: 0.80, headSpan: 0.64, hasPommelTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dwarven_miner_hero', 'mining_lantern_prop', 'ore_minecart_vehicle', 'glowing_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.68, 1.06, 0.86);
    const headSpan = clamp(options.headSpan, 0.42, 0.68, 0.54);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, headSpan, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#9AA4B0', iron: '#434A54', brass: '#A68856', wood: '#8B5E3C', grip: '#4E3422', tassel: '#6B4E3D', glow: '#FF9E2C' },
        rare: { blade: '#B8C8D8', iron: '#3A4454', brass: '#C49A52', wood: '#7D5434', grip: '#3E2C22', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { blade: '#C2CCD8', iron: '#363C46', brass: '#D4A24C', wood: '#9C6B3F', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF6B00' },
        legendary: { blade: '#DCE4EC', iron: '#2C313A', brass: '#E2B254', wood: '#6E4726', grip: '#4A2B1C', tassel: '#B82E42', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        headY: (haftLength - 0.14) * S,
        hubThickX: 0.084 * S,
        pickThickX: 0.048 * S,
        adzeThickX: 0.056 * S,
        frontSpan: headSpan * 0.56 * S,
        rearSpan: headSpan * 0.44 * S,
        rShaftBot: 0.024 * S,
        rShaftTop: 0.030 * S,
        rRivet: 0.010 * S,
        rGem: 0.030 * S
    });

    const matBlade = makeMat('mat_pick_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_pick_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_pick_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_pick_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_pick_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_pick_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_pick_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pick_blade) matByName.mat_pick_blade.color.set(p.blade);
        if (matByName.mat_pick_iron) matByName.mat_pick_iron.color.set(p.iron);
        if (matByName.mat_pick_brass) matByName.mat_pick_brass.color.set(p.brass);
        if (matByName.mat_pick_wood) matByName.mat_pick_wood.color.set(p.wood);
        if (matByName.mat_pick_grip) matByName.mat_pick_grip.color.set(p.grip);
        if (matByName.mat_pick_tassel) matByName.mat_pick_tassel.color.set(p.tassel);
        if (matByName.mat_pick_gem) {
            matByName.mat_pick_gem.color.set(g);
            setDayEmissive(matByName.mat_pick_gem, g, 0.35);
            setNightEmissive(matByName.mat_pick_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const shaftBotY = gripRes.topY - 0.024 * S;
    const shaftTopY = L.headY + 0.052 * S;
    const shaftMidY = shaftBotY + (shaftTopY - shaftBotY) * 0.45;
    const haftGeo = makeLatheProfile([
        [0, shaftBotY],
        [L.rShaftBot, shaftBotY],
        [L.rShaftBot * 0.94, shaftMidY],
        [L.rShaftTop * 0.92, L.headY - 0.14 * S],
        [L.rShaftTop, L.headY - 0.04 * S],
        [L.rShaftTop * 0.96, shaftTopY],
        [0, shaftTopY]
    ], 14, [0.86, 1.0, 1.18]);
    const haftMesh = markNamedPart(makeMesh('pickaxe_haft', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const offhandY = gripRes.topY + (L.headY - gripRes.topY) * 0.40;
    const bandGeo = makeLatheProfile([
        [0, -0.028 * S],
        [0.029 * S, -0.028 * S],
        [0.034 * S, -0.020 * S],
        [0.032 * S, 0],
        [0.034 * S, 0.020 * S],
        [0.029 * S, 0.028 * S],
        [0, 0.028 * S]
    ], 12, [0.88, 1.0, 1.18]);
    const offhandBand = markNamedPart(makeMesh('pickaxe_offhand_band', bandGeo, matBrass));
    offhandBand.position.set(0, offhandY, 0);
    animGroup.add(offhandBand);
    bandGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hubThickX * 0.86, 0.076 * S, 0.098 * S, 0.012 * S, 2, 2.5));
    const bolsterMesh = markNamedPart(makeMesh('pickaxe_bolster', bolsterGeo, matBrass));
    bolsterMesh.position.set(0, L.headY - 0.076 * S, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.175 * S, 0.036 * S, 0.005 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bandRiv = makeMesh(`offhand_rivet_${tag}`, rivetGeo, matIron);
        bandRiv.position.set(sx * 0.030 * S, offhandY, 0);
        animGroup.add(bandRiv);

        const langet = makeMesh(`pickaxe_langet_${tag}`, langetGeo, matIron);
        langet.position.set(sx * 0.025 * S, L.headY - 0.145 * S, 0);
        animGroup.add(langet);

        for (const [idx, ry] of [L.headY - 0.125 * S, L.headY - 0.195 * S].entries()) {
            const lRiv = makeMesh(`langet_rivet_${tag}_${idx}`, rivetGeo, matBrass);
            lRiv.position.set(sx * 0.033 * S, ry, 0);
            animGroup.add(lRiv);
        }
    }
    langetGeo.dispose();

    const hubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.070 * S, -0.044 * S], [-0.048 * S, -0.058 * S], [0.048 * S, -0.058 * S], [0.070 * S, -0.044 * S],
        [0.074 * S, 0.042 * S], [0.046 * S, 0.062 * S], [-0.046 * S, 0.062 * S], [-0.074 * S, 0.042 * S]
    ], L.hubThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const hubMesh = markNamedPart(makeMesh('pickaxe_eye_hub', hubGeo, matIron));
    hubMesh.position.set(0, L.headY, 0);
    animGroup.add(hubMesh);
    hubGeo.dispose();

    for (const sx of [-1, 1]) {
        const cheekGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.018 * S, 0.074 * S, 0.088 * S, 0.014 * S, 0.008 * S, 0.004 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        ), 0.12);
        const cheek = makeMesh(`pickaxe_hub_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBrass);
        cheek.position.set(sx * (L.hubThickX * 0.5 + 0.005 * S), L.headY + 0.002 * S, 0);
        animGroup.add(cheek);
        cheekGeo.dispose();
    }

    const fSpan = L.frontSpan;
    const pickTipY = L.headY - 0.098 * S;
    const pickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.035 * S, 0.046 * S],
        [fSpan * 0.42, 0.044 * S],
        [fSpan * 0.78, 0.008 * S],
        [fSpan, -0.088 * S],
        [fSpan * 0.94, -0.106 * S],
        [fSpan * 0.62, -0.036 * S],
        [fSpan * 0.28, -0.022 * S],
        [0.035 * S, -0.034 * S]
    ], L.pickThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.16);
    const pickMesh = markNamedPart(makeMesh('pickaxe_front_tine', pickGeo, matBlade));
    pickMesh.position.set(0, L.headY, 0);
    animGroup.add(pickMesh);
    pickGeo.dispose();

    const frontCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hubThickX * 0.84, 0.092 * S, 0.038 * S, 0.009 * S, 2, 2.5));
    const frontCollar = makeMesh('pickaxe_front_collar', frontCollarGeo, matBrass);
    frontCollar.position.set(0, L.headY + 0.004 * S, 0.082 * S);
    animGroup.add(frontCollar);
    frontCollarGeo.dispose();

    const runeStripGeo = makeRoundedBox(0.008 * S, 0.016 * S, fSpan * 0.34, 0.003 * S, 2, 2.2);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fRiv = makeMesh(`front_collar_rivet_${tag}`, rivetGeo, matBlade);
        fRiv.position.set(sx * (L.hubThickX * 0.42), L.headY + 0.004 * S, 0.082 * S);
        animGroup.add(fRiv);

        if (roleProfile.enableEnergyCore || rarity !== 'common') {
            const rune = makeMesh(`pickaxe_rune_inlay_${tag}`, runeStripGeo, matGem, false);
            rune.position.set(sx * (L.pickThickX * 0.5 + 0.002 * S), L.headY + 0.002 * S, fSpan * 0.48);
            rune.rotation.x = 0.24;
            animGroup.add(rune);
        }
    }
    runeStripGeo.dispose();

    const rSpan = L.rearSpan;
    const adzeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.035 * S, 0.044 * S],
        [-rSpan * 0.48, 0.038 * S],
        [-rSpan * 0.86, 0.006 * S],
        [-rSpan, -0.056 * S],
        [-rSpan * 0.88, -0.074 * S],
        [-rSpan * 0.46, -0.024 * S],
        [-0.035 * S, -0.034 * S]
    ], L.adzeThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
    const adzeMesh = markNamedPart(makeMesh('pickaxe_rear_adze', adzeGeo, matBlade));
    adzeMesh.position.set(0, L.headY, 0);
    animGroup.add(adzeMesh);
    adzeGeo.dispose();

    const adzeEdgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.046 * S, 0.052 * S, 0.009 * S, 2, 2.4, 0.82));
    const adzeEdge = markNamedPart(makeMesh('pickaxe_adze_chisel', adzeEdgeGeo, matBlade));
    adzeEdge.position.set(0, L.headY - 0.042 * S, -rSpan * 0.88);
    adzeEdge.rotation.x = -0.58;
    animGroup.add(adzeEdge);
    adzeEdgeGeo.dispose();

    const rearCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hubThickX * 0.86, 0.090 * S, 0.038 * S, 0.009 * S, 2, 2.5));
    const rearCollar = makeMesh('pickaxe_rear_collar', rearCollarGeo, matBrass);
    rearCollar.position.set(0, L.headY + 0.004 * S, -0.078 * S);
    animGroup.add(rearCollar);
    rearCollarGeo.dispose();

    for (const sx of [-1, 1]) {
        const rRiv = makeMesh(`rear_collar_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBlade);
        rRiv.position.set(sx * (L.hubThickX * 0.43), L.headY + 0.004 * S, -0.078 * S);
        animGroup.add(rRiv);
    }
    rivetGeo.dispose();

    const crownBaseGeo = makeLatheProfile([
        [0, 0],
        [0.046 * S, 0],
        [0.042 * S, 0.016 * S],
        [0.032 * S, 0.028 * S],
        [0, 0.028 * S]
    ], 12);
    const crownBase = markNamedPart(makeMesh('pickaxe_crown_base', crownBaseGeo, matBrass));
    crownBase.position.set(0, L.headY + 0.056 * S, 0);
    animGroup.add(crownBase);
    crownBaseGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.014 * S, 0], [0.016 * S, 0], [0.024 * S, 0.042 * S],
        [0.008 * S, 0.078 * S], [-0.010 * S, 0.072 * S], [-0.004 * S, 0.036 * S]
    ], 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const prong = makeMesh(`pickaxe_crown_prong_${sz > 0 ? 'f' : 'b'}`, prongGeo, matIron);
        prong.position.set(0, L.headY + 0.070 * S, sz * 0.034 * S);
        if (sz < 0) prong.rotation.y = Math.PI;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY + 0.116 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.18);
    corePivot.add(makeMesh('pickaxe_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const crestMat = makeCanvasDecal('mat_pick_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.78, h * 0.46);
        ctx2d.lineTo(w * 0.64, h * 0.80);
        ctx2d.lineTo(w * 0.36, h * 0.80);
        ctx2d.lineTo(w * 0.22, h * 0.46);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('pickaxe_guild_crest', bolsterMesh, crestMat, [0.048 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('pickaxe_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
        const bead = makeMesh('pickaxe_tassel_bead', beadGeo, matIron);
        bead.position.set(0, gripRes.pommelBottomY - 0.026 * S, 0);
        animGroup.add(bead);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.024 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('pickaxe_tassel', [
            [0, 0, 0], [0.007 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.142 * S, -0.016 * S]
        ], [0.015 * S, 0.022 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, pickTipY, fSpan], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_pickaxe_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}