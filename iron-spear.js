// Asset: iron_spear | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi forged iron spear with contoured ash shaft, twin leather wraps, bolster lugs, and skinned collar tassel.

export const meta = {
    id: 'iron_spear',
    name: 'Iron Spear',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'spear', 'polearm', 'iron', 'medieval', 'blacksmith', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.32, min: 1.05, max: 1.58, step: 0.04 },
        headLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        guardStyle: { type: 'select', group: 'structure', default: 'winged_tassel', options: ['plain_socket', 'winged_lugs', 'winged_tassel'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Iron Spear', values: { rarity: 'common', accentColor: '', shaftLength: 1.32, headLength: 0.44, guardStyle: 'winged_tassel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Militia Short Spear', values: { rarity: 'common', accentColor: '', shaftLength: 1.05, headLength: 0.34, guardStyle: 'plain_socket', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Battle Pike', values: { rarity: 'rare', accentColor: '', shaftLength: 1.56, headLength: 0.56, guardStyle: 'winged_tassel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Forged Spear', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 1.36, headLength: 0.46, guardStyle: 'winged_tassel', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Winged Boar Spear', values: { rarity: 'rare', accentColor: '#2F81F7', shaftLength: 1.24, headLength: 0.50, guardStyle: 'winged_lugs', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['round_iron_shield', 'iron_broadsword', 'medieval_footman_knight', 'wooden_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildHeroBlade, wrapRibbonOnSurface,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'common');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.05, 1.58, 1.32);
    const headLength = clamp(options.headLength, 0.34, 0.56, 0.44);
    const guardStyle = pick(options.guardStyle, ['plain_socket', 'winged_lugs', 'winged_tassel'], 'winged_tassel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headLength, guardStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#AEB8C4', iron: '#3E4652', brass: '#C99848', wood: '#8C5C34', leather: '#4E311E', tassel: '#C93B4B', glow: '#FF9E2C' },
        rare: { blade: '#CBD6E2', iron: '#344154', brass: '#D4A850', wood: '#7A4E2C', leather: '#3B2820', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#9BA8BC', iron: '#2A2F3D', brass: '#D4A24C', wood: '#5A3A26', leather: '#362432', tassel: '#8E3B6E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.common;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasWingedLugs = guardStyle === 'winged_lugs' || guardStyle === 'winged_tassel';
    const hasTassel = guardStyle === 'winged_tassel';
    const shaftLenScaled = shaftLength * S;
    const shaftBotY = -0.52 * shaftLenScaled;
    const shaftTopY = 0.48 * shaftLenScaled;

    const L = strictLayout({
        S,
        shaftLen: shaftLenScaled,
        shaftBotY,
        shaftTopY,
        rShaft: 0.022 * S,
        rGrip: 0.026 * S,
        primaryGripH: 0.24 * S,
        offhandY: -0.32 * shaftLenScaled,
        offhandGripH: 0.20 * S,
        buttLen: 0.135 * S,
        rButt: 0.029 * S,
        socketLen: 0.15 * S,
        rSocketBot: 0.029 * S,
        rSocketTop: 0.036 * S,
        bolsterY: shaftTopY + 0.075 * S,
        bolsterW: (hasWingedLugs ? 0.24 : 0.115) * S,
        bolsterH: 0.072 * S,
        bolsterThickX: 0.064 * S,
        ricassoY: shaftTopY + 0.132 * S,
        bladeLen: headLength * S,
        bladeWBase: 0.108 * S,
        bladeWShoulder: 0.146 * S,
        bladeThickX: 0.044 * S,
        hasWingedLugs,
        hasTassel
    });

    const matBlade = makeMat('mat_spear_blade', 'metal_hardware', { color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset });
    const matIron = makeMat('mat_spear_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset });
    const matBrass = makeMat('mat_spear_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matWood = makeMat('mat_spear_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_spear_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_spear_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_spear_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spear_blade) matByName.mat_spear_blade.color.set(p.blade);
        if (matByName.mat_spear_iron) matByName.mat_spear_iron.color.set(p.iron);
        if (matByName.mat_spear_brass) matByName.mat_spear_brass.color.set(p.brass);
        if (matByName.mat_spear_wood) matByName.mat_spear_wood.color.set(p.wood);
        if (matByName.mat_spear_leather) matByName.mat_spear_leather.color.set(p.leather);
        if (matByName.mat_spear_tassel) matByName.mat_spear_tassel.color.set(p.tassel);
        if (matByName.mat_spear_gem) {
            matByName.mat_spear_gem.color.set(g);
            setDayEmissive(matByName.mat_spear_gem, g, 0.25);
            setNightEmissive(matByName.mat_spear_gem, g, 1.45);
        }
    });

    // 1. Contoured Ashwood Shaft
    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY],
        [L.rShaft * 0.92, L.shaftBotY],
        [L.rShaft * 0.98, L.offhandY],
        [L.rShaft * 1.05, 0],
        [L.rShaft * 0.96, L.shaftTopY * 0.55],
        [L.rShaft * 1.08, L.shaftTopY],
        [0, L.shaftTopY]
    ], 14);
    const shaftMesh = markNamedPart(makeMesh('spear_wood_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 2. Primary Grip (centered strictly at y = 0) & Offhand Grip
    const buildGripSection = (prefix, centerY, gripH, turns) => {
        const halfH = gripH * 0.5;
        const sleeveGeo = makeLatheProfile([
            [0, centerY - halfH],
            [L.rGrip * 0.96, centerY - halfH],
            [L.rGrip * 1.04, centerY],
            [L.rGrip * 0.96, centerY + halfH],
            [0, centerY + halfH]
        ], 14);
        animGroup.add(markNamedPart(makeMesh(`${prefix}_sleeve`, sleeveGeo, matLeather)));
        sleeveGeo.dispose();

        const wrapGeo = wrapRibbonOnSurface(
            (y) => L.rGrip * (1.0 + 0.04 * (1 - Math.abs(y - centerY) / halfH)),
            centerY - halfH + 0.012 * S,
            centerY + halfH - 0.012 * S,
            { turns, samples: 44, thickness: 0.005 * S, width: 0.018 * S, embed: 0.002 * S, profile: 'strap' }
        );
        animGroup.add(makeMesh(`${prefix}_wrap`, wrapGeo, matLeather));
        wrapGeo.dispose();

        for (const [idx, sy] of [-1, 1].entries()) {
            const ry = centerY + sy * (halfH + 0.006 * S);
            const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, ry - 0.012 * S],
                [L.rGrip * 1.02, ry - 0.012 * S],
                [L.rGrip * 1.18, ry],
                [L.rGrip * 1.02, ry + 0.012 * S],
                [0, ry + 0.012 * S]
            ], 12), 0.12);
            animGroup.add(makeMesh(`${prefix}_collar_${idx === 0 ? 'bot' : 'top'}`, ringGeo, matIron));
            ringGeo.dispose();
        }
    };
    buildGripSection('spear_grip_primary', 0, L.primaryGripH, 5.5);
    buildGripSection('spear_grip_offhand', L.offhandY, L.offhandGripH, 4.5);

    // Mid-shaft iron reinforcement band with 4 brass rivets
    const midBandY = L.shaftTopY * 0.48;
    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, midBandY - 0.022 * S],
        [L.rShaft * 1.16, midBandY - 0.022 * S],
        [L.rShaft * 1.24, midBandY],
        [L.rShaft * 1.16, midBandY + 0.022 * S],
        [0, midBandY + 0.022 * S]
    ], 12), 0.12);
    animGroup.add(markNamedPart(makeMesh('spear_mid_band', midBandGeo, matIron)));
    midBandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const riv = makeMesh(`spear_band_rivet_${i}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(ang) * L.rShaft * 1.20, midBandY, Math.sin(ang) * L.rShaft * 1.20);
        animGroup.add(riv);
    }

    // 3. Forged Iron Butt Counterweight & Faceted Butt-Spike
    const buttTopY = L.shaftBotY + 0.032 * S;
    const buttFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBotY - 0.048 * S],
        [L.rButt * 1.12, L.shaftBotY - 0.042 * S],
        [L.rButt * 1.22, L.shaftBotY - 0.016 * S],
        [L.rShaft * 1.14, buttTopY],
        [0, buttTopY]
    ], 12), 0.14);
    animGroup.add(markNamedPart(makeMesh('spear_butt_ferrule', buttFerruleGeo, matIron)));
    buttFerruleGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.shaftBotY - L.buttLen],
        [L.rButt * 0.42, L.shaftBotY - L.buttLen * 0.65],
        [L.rButt * 0.96, L.shaftBotY - 0.044 * S],
        [0, L.shaftBotY - 0.044 * S]
    ], 6)), 0.14);
    animGroup.add(markNamedPart(makeMesh('spear_butt_spike', buttSpikeGeo, matBlade)));
    buttSpikeGeo.dispose();

    // 4. Tapered Spearhead Socket Collar & Forged Languet Straps
    const sockBotY = L.shaftTopY - L.socketLen * 0.62;
    const sockTopY = L.bolsterY - 0.016 * S;
    const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, sockBotY],
        [L.rSocketBot, sockBotY],
        [L.rSocketBot * 1.08, sockBotY + 0.018 * S],
        [L.rSocketTop * 0.96, sockTopY - 0.018 * S],
        [L.rSocketTop * 1.12, sockTopY],
        [0, sockTopY]
    ], 12), 0.13);
    animGroup.add(markNamedPart(makeMesh('spear_socket_collar', socketGeo, matIron)));
    socketGeo.dispose();

    const langLen = 0.15 * S;
    const langGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, langLen, 0.014 * S, 0.004 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const lang = makeMesh(`spear_languet_${sz > 0 ? 'f' : 'b'}`, langGeo, matIron);
        lang.position.set(0, sockBotY - langLen * 0.36, sz * (L.rShaft * 1.02));
        animGroup.add(lang);
        for (const [rIdx, ryOff] of [-0.032 * S, 0.022 * S].entries()) {
            const riv = makeMesh(`spear_lang_rivet_${sz > 0 ? 'f' : 'b'}_${rIdx}`, rivetGeo, matBrass);
            riv.position.set(0, sockBotY - langLen * 0.36 + ryOff, sz * (L.rShaft * 1.02 + 0.006 * S));
            animGroup.add(riv);
        }
    }
    langGeo.dispose();

    // 5. Sculpted Bolster Guard / Optional Boar-Spear Winged Cross-Lugs
    const hw = L.bolsterW * 0.5;
    const bolsterPts = L.hasWingedLugs ? [
        [-hw, 0.016 * S], [-hw * 0.68, -0.024 * S], [0, -0.036 * S],
        [hw * 0.68, -0.024 * S], [hw, 0.016 * S], [hw * 0.84, 0.044 * S],
        [hw * 0.36, 0.028 * S], [0, 0.046 * S], [-hw * 0.36, 0.028 * S], [-hw * 0.84, 0.044 * S]
    ] : [
        [-hw, -0.018 * S], [0, -0.034 * S], [hw, -0.018 * S],
        [hw * 0.92, 0.026 * S], [0, 0.042 * S], [-hw * 0.92, 0.026 * S]
    ];
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        bolsterPts, L.bolsterThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }
    ), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('spear_bolster_guard', bolsterGeo, matIron));
    bolsterMesh.position.set(0, L.bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    if (L.hasWingedLugs) {
        const lugCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX * 0.72, 0.040 * S, 0.036 * S, 0.010 * S, 2, 2.5));
        for (const sz of [-1, 1]) {
            const cap = makeMesh(`spear_lug_cap_${sz > 0 ? 'f' : 'b'}`, lugCapGeo, matBrass);
            cap.position.set(0, L.bolsterY + 0.022 * S, sz * (hw - 0.010 * S));
            animGroup.add(cap);
            for (const sx of [-1, 1]) {
                const riv = makeMesh(`spear_lug_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(sx * (L.bolsterThickX * 0.50), L.bolsterY + 0.006 * S, sz * (hw * 0.54));
                animGroup.add(riv);
            }
        }
        lugCapGeo.dispose();
    }
    rivetGeo.dispose();

    // 6. Forged Ricasso Plaque + 256px Forge Emblem Decal
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX * 0.84, 0.088 * S, L.bladeWBase * 1.06, 0.012 * S, 2, 2.5));
    const ricassoMesh = markNamedPart(makeMesh('spear_ricasso_plaque', ricassoGeo, matIron));
    ricassoMesh.position.set(0, L.ricassoY, 0);
    animGroup.add(ricassoMesh);
    ricassoGeo.dispose();

    const crestMat = makeCanvasDecal('mat_spear_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.blade;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.68, h * 0.56);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.32, h * 0.56);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.52, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32, clipCircle: true });
    mountSurfaceDecal('spear_ricasso_crest', ricassoMesh, crestMat, [0.056 * S, 0.056 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 7. Bolster Energy / Forge-Ember Core Pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bolsterY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    corePivot.add(makeMesh('spear_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 8. Faceted Chunky Iron Spearhead Blade
    const bladeBaseY = L.ricassoY + 0.022 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matIron, emissive: matGem }, {
        scale: S,
        length: L.bladeLen,
        widthBase: L.bladeWBase,
        widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX,
        hasFuller: true,
        hasRunes: rarity === 'epic' || nightMode || roleProfile.enableEnergyCore,
        name: 'spear_head_blade'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    // 9. Optional Skinned Cloth Collar Tassel (<= 0.16m hang)
    if (L.hasTassel) {
        const tieY = L.bolsterY - 0.034 * S;
        const ringGeo = new THREE.TorusGeometry(L.rSocketTop * 1.06, 0.0065 * S, 6, 14);
        const tieRing = makeMesh('spear_tassel_ring', ringGeo, matBrass);
        tieRing.rotation.x = Math.PI * 0.5;
        tieRing.position.set(0, tieY, 0);
        animGroup.add(tieRing);
        ringGeo.dispose();

        const knotGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.022 * S, 0.007 * S, 2, 2.4);
        const knot = makeMesh('spear_tassel_knot', knotGeo, matTassel);
        knot.position.set(0, tieY - 0.006 * S, -L.rSocketTop * 1.10);
        animGroup.add(knot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, tieY - 0.010 * S, -L.rSocketTop * 1.12], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('spear_tassel_cloth', [
            [0, 0, 0],
            [0.010 * S, -0.064 * S, -0.022 * S],
            [0.018 * S, -0.130 * S, -0.036 * S]
        ], [0.015 * S, 0.024 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 10. Strongly-Bound Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_iron_spear_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}