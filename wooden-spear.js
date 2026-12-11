// Asset: wooden_spear | Pack: loot_pack | OpenPoly3D V1.0 Recipe

export const meta = {
    id: 'wooden_spear',
    name: 'Carved Wooden Spear',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'spear', 'polearm', 'wood', 'ranger', 'hunter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.18, min: 0.95, max: 1.42, step: 0.05 },
        headLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.54, step: 0.04 },
        hasCollarTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Woodland Hunter Spear', values: { rarity: 'rare', accentColor: '', shaftLength: 1.18, headLength: 0.42, hasCollarTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Short Spear', values: { rarity: 'common', accentColor: '', shaftLength: 0.95, headLength: 0.30, hasCollarTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Elder War Pike', values: { rarity: 'epic', accentColor: '', shaftLength: 1.42, headLength: 0.54, hasCollarTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Spiritwood Night Spear', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.22, headLength: 0.44, hasCollarTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Boar Hunter Javelin', values: { rarity: 'common', accentColor: '#FF9E2C', shaftLength: 1.08, headLength: 0.38, hasCollarTassel: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['wooden_round_shield', 'hunter_shortbow', 'camping_quiver_pack', 'stylized_woodland_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeDiamondBlade, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.95, 1.42, 1.18);
    const headLength = clamp(options.headLength, 0.30, 0.54, 0.42);
    const hasCollarTassel = options.hasCollarTassel !== undefined ? Boolean(options.hasCollarTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headLength, hasCollarTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { shaft: '#9C6B3F', blade: '#6E4726', collar: '#4A515C', core: '#2E343D', leather: '#5A3A22', tassel: '#3B8C5A', glow: '#FF9E2C' },
        rare: { shaft: '#946237', blade: '#5C381E', collar: '#B88B44', core: '#2B3038', leather: '#52341F', tassel: '#C93B4B', glow: '#F2A93B' },
        epic: { shaft: '#7A4F2B', blade: '#462815', collar: '#D4A24C', core: '#242933', leather: '#3F281A', tassel: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftLenS = shaftLength * S;
    const shaftBotY = -0.44 * shaftLenS;
    const shaftTopY = 0.56 * shaftLenS;
    const collarY = shaftTopY + 0.024 * S;
    const lugY = collarY + 0.012 * S;
    const tangY = collarY + 0.072 * S;
    const bladeBaseY = tangY + 0.014 * S;
    const headLenS = headLength * S;

    const L = strictLayout({
        S,
        shaftLen: shaftLenS,
        shaftBotY,
        shaftTopY,
        rShaft: 0.024 * S,
        rGrip: 0.027 * S,
        offhandY: -0.32 * S,
        collarY,
        collarThickX: 0.064 * S,
        collarH: 0.112 * S,
        collarW: 0.088 * S,
        lugY,
        lugSpan: 0.215 * S,
        lugThickX: 0.048 * S,
        tangY,
        bladeBaseY,
        headLen: headLenS,
        bladeWBase: 0.088 * S,
        bladeWShoulder: 0.152 * S,
        bladeThickX: 0.042 * S,
        tipY: bladeBaseY + headLenS
    });

    const matShaft = makeMat('mat_spear_shaft', 'wood_natural', {
        color: pal.shaft, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matBlade = makeMat('mat_spear_blade', 'wood_natural', {
        color: pal.blade, roughness: 0.44, metalness: 0.06, microKind: 'wood', weathering: 'subtle'
    });
    const matCollar = makeMat('mat_spear_collar', 'metal_hardware', {
        color: pal.collar, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_spear_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.80
    });
    const matLeather = makeMat('mat_spear_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matTassel = makeMat('mat_spear_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_spear_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spear_shaft) matByName.mat_spear_shaft.color.set(p.shaft);
        if (matByName.mat_spear_blade) matByName.mat_spear_blade.color.set(p.blade);
        if (matByName.mat_spear_collar) matByName.mat_spear_collar.color.set(p.collar);
        if (matByName.mat_spear_tassel) matByName.mat_spear_tassel.color.set(p.tassel);
        if (matByName.mat_spear_gem) {
            matByName.mat_spear_gem.color.set(g);
            setDayEmissive(matByName.mat_spear_gem, g, 0.28);
            setNightEmissive(matByName.mat_spear_gem, g, 1.45);
        }
    });

    const shaftProfile = [
        [0, L.shaftBotY],
        [L.rShaft * 0.96, L.shaftBotY],
        [L.rShaft * 1.06, L.shaftBotY + 0.06 * S],
        [L.rShaft * 0.94, L.offhandY - 0.11 * S],
        [L.rGrip * 1.02, L.offhandY],
        [L.rShaft * 0.95, L.offhandY + 0.11 * S],
        [L.rShaft * 0.96, -0.12 * S],
        [L.rGrip * 1.06, 0],
        [L.rShaft * 0.96, 0.12 * S],
        [L.rShaft * 1.02, L.shaftTopY * 0.54],
        [L.rShaft * 1.12, L.shaftTopY - 0.10 * S],
        [L.rShaft * 1.28, L.shaftTopY],
        [0, L.shaftTopY]
    ];
    const shaftGeo = makeLatheProfile(shaftProfile, 16);
    const shaftMesh = markNamedPart(makeMesh('spear_wood_shaft', shaftGeo, matShaft));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const makeCarvedBand = (name, yPos, rOuter, bandH, mat) => {
        const g = makeLatheProfile([
            [0, -bandH * 0.5],
            [rOuter * 0.90, -bandH * 0.5],
            [rOuter, -bandH * 0.18],
            [rOuter, bandH * 0.18],
            [rOuter * 0.90, bandH * 0.5],
            [0, bandH * 0.5]
        ], 14);
        const m = makeMesh(name, g, mat);
        m.position.set(0, yPos, 0);
        animGroup.add(m);
        g.dispose();
        return m;
    };

    const mainWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.04, -0.105 * S, 0.105 * S, {
        turns: 5.5, samples: 44, thickness: 0.007 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('spear_grip_wrap_main', mainWrapGeo, matLeather)));
    mainWrapGeo.dispose();

    makeCarvedBand('spear_grip_bolster_top', 0.122 * S, L.rGrip * 1.30, 0.028 * S, matCollar);
    makeCarvedBand('spear_grip_bolster_bot', -0.122 * S, L.rGrip * 1.30, 0.028 * S, matCollar);

    const offWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.00, L.offhandY - 0.085 * S, L.offhandY + 0.085 * S, {
        turns: 4.5, samples: 36, thickness: 0.0065 * S, width: 0.021 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('spear_grip_wrap_offhand', offWrapGeo, matLeather)));
    offWrapGeo.dispose();

    makeCarvedBand('spear_offhand_band_top', L.offhandY + 0.100 * S, L.rShaft * 1.24, 0.022 * S, matCore);
    makeCarvedBand('spear_offhand_band_bot', L.offhandY - 0.100 * S, L.rShaft * 1.24, 0.022 * S, matCore);
    makeCarvedBand('spear_wood_knot_ring', L.shaftTopY * 0.54, L.rShaft * 1.22, 0.026 * S, matBlade);

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBotY - 0.115 * S],
        [0.010 * S, L.shaftBotY - 0.095 * S],
        [L.rShaft * 1.22, L.shaftBotY - 0.042 * S],
        [L.rShaft * 1.36, L.shaftBotY - 0.008 * S],
        [L.rShaft * 1.18, L.shaftBotY + 0.032 * S],
        [0, L.shaftBotY + 0.032 * S]
    ], 14), 0.12);
    animGroup.add(markNamedPart(makeMesh('spear_butt_ferrule', ferruleGeo, matCollar)));
    ferruleGeo.dispose();

    const buttCollarY = L.shaftBotY + 0.046 * S;
    makeCarvedBand('spear_butt_collar', buttCollarY, L.rShaft * 1.28, 0.024 * S, matCore);

    const lashingGeo = wrapRibbonOnSurface(L.rShaft * 1.18, L.shaftTopY - 0.135 * S, L.shaftTopY - 0.022 * S, {
        turns: 4.5, samples: 36, thickness: 0.008 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('spear_neck_lashing', lashingGeo, matLeather)));
    lashingGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX, L.collarH, L.collarW, 0.012 * S, 2, 2.5), 0.12);
    const socketCollar = markNamedPart(makeMesh('spear_socket_collar', collarGeo, matCollar));
    socketCollar.position.set(0, L.collarY, 0);
    animGroup.add(socketCollar);
    collarGeo.dispose();

    const hw = L.lugSpan * 0.5;
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.012 * S], [-hw * 0.65, -0.020 * S], [0, -0.028 * S],
        [hw * 0.65, -0.020 * S], [hw, 0.012 * S], [hw * 0.88, 0.036 * S],
        [hw * 0.36, 0.022 * S], [0, 0.038 * S], [-hw * 0.36, 0.022 * S], [-hw * 0.88, 0.036 * S]
    ], L.lugThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const lugMesh = markNamedPart(makeMesh('spear_cross_lugs', lugGeo, matCore));
    lugMesh.position.set(0, L.lugY, 0);
    animGroup.add(lugMesh);
    lugGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lugThickX * 0.82, 0.036 * S, 0.034 * S, 0.009 * S, 2, 2.5), 0.12);
        const cap = makeMesh(`spear_lug_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matCollar);
        cap.position.set(0, L.lugY + 0.020 * S, sz * (hw - 0.008 * S));
        animGroup.add(cap);
        capGeo.dispose();

        const buttRiv = makeMesh(`spear_butt_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matCollar);
        buttRiv.position.set(0, buttCollarY, sz * (L.rShaft * 1.24));
        animGroup.add(buttRiv);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`spear_collar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.collarThickX * 0.48), L.collarY - 0.028 * S, sz * (L.collarW * 0.34));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const emblemMat = makeCanvasDecal('mat_spear_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.collar;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.54);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.54);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.30);
        ctx2d.lineTo(w * 0.64, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.70);
        ctx2d.lineTo(w * 0.36, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.25 });
    mountSurfaceDecal('spear_collar_emblem_l', socketCollar, emblemMat, [0.056 * S, 0.056 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('spear_collar_emblem_r', socketCollar, emblemMat, [0.056 * S, 0.056 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX * 0.80, 0.084 * S, L.bladeWBase * 0.94, 0.010 * S, 2, 2.5), 0.12);
    const tangMesh = markNamedPart(makeMesh('spear_blade_tang', tangGeo, matCore));
    tangMesh.position.set(0, L.tangY, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tangY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    corePivot.add(makeMesh('spear_spirit_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.headLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.36), 0.16);
    const bladeMesh = markNamedPart(makeMesh('spear_wood_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const ridgeLen = L.headLen * 0.56;
    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, ridgeLen, 0.022 * S, 0.004 * S, 2, 2.5), 0.14);
    for (const sx of [-1, 1]) {
        const ridge = makeMesh(`spear_blade_ridge_${sx > 0 ? 'l' : 'r'}`, ridgeGeo, matCollar);
        ridge.position.set(sx * (L.bladeThickX * 0.44), L.bladeBaseY + ridgeLen * 0.54, 0);
        animGroup.add(ridge);
    }
    ridgeGeo.dispose();

    if (rarity !== 'common' || nightMode) {
        const runeGeo = makeFaceted(makeRoundedBox(0.008 * S, L.headLen * 0.24, 0.012 * S, 0.003 * S, 1, 2.2));
        for (const sx of [-1, 1]) {
            const rune = makeMesh(`spear_blade_rune_${sx > 0 ? 'l' : 'r'}`, runeGeo, matGem, false);
            rune.position.set(sx * (L.bladeThickX * 0.52), L.bladeBaseY + L.headLen * 0.34, 0);
            animGroup.add(rune);
        }
        runeGeo.dispose();
    }

    if (hasCollarTassel) {
        const tasselZ = L.lugSpan * 0.36;
        const ringGeo = new THREE.TorusGeometry(0.019 * S, 0.0055 * S, 6, 12);
        const ringMesh = makeMesh('spear_tassel_ring', ringGeo, matCollar);
        ringMesh.position.set(0, L.lugY - 0.022 * S, tasselZ);
        ringMesh.rotation.y = Math.PI * 0.5;
        animGroup.add(ringMesh);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.lugY - 0.028 * S, tasselZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('spear_collar_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.072 * S, 0.014 * S],
            [0.010 * S, -0.148 * S, 0.024 * S]
        ], [0.015 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_spear_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}