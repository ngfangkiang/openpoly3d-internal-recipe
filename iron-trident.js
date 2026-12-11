// Asset: iron_trident | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed forged iron trident polearm with sculpted crescent yoke, barbed tines, dual spiral leather grips, energy core, and skinned pommel tassel.

export const meta = {
    id: 'iron_trident',
    name: 'Iron Trident',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_polearm', 'energy_core'],
    sceneTags: ['weapon', 'trident', 'polearm', 'iron', 'fantasy', 'maritime', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'sea_bronze', 'abyssal_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.28, min: 1.04, max: 1.52, step: 0.08 },
        headWidth: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.04 },
        hasBarbGuards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Trident', values: { finish: 'forged_iron', accentColor: '', shaftLength: 1.28, headWidth: 0.42, hasBarbGuards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Harpoon Fork', values: { finish: 'forged_iron', accentColor: '', shaftLength: 1.04, headWidth: 0.32, hasBarbGuards: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Sea-Lord Trident', values: { finish: 'sea_bronze', accentColor: '', shaftLength: 1.52, headWidth: 0.54, hasBarbGuards: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Tide Trident', values: { finish: 'abyssal_steel', accentColor: '#00E5FF', shaftLength: 1.36, headWidth: 0.46, hasBarbGuards: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gladiator Retiarius Fork', values: { finish: 'sea_bronze', accentColor: '#FF9E2C', shaftLength: 1.20, headWidth: 0.50, hasBarbGuards: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['abyssal_sea_guardian', 'coral_kite_shield', 'sunken_treasure_chest', 'nautilus_war_horn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeDiamondBlade,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_iron', 'sea_bronze', 'abyssal_steel'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.04, 1.52, 1.28);
    const headWidth = clamp(options.headWidth, 0.32, 0.54, 0.42);
    const hasBarbGuards = options.hasBarbGuards !== undefined ? Boolean(options.hasBarbGuards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, headWidth, hasBarbGuards, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'abyssal_steel' ? 'epic' : 'rare'
    });

    const PALETTES = {
        forged_iron: { prong: '#9AA5B2', core: '#3A414A', trim: '#C89B54', wood: '#6E4726', grip: '#4A301E', cloth: '#2B5E8C', glow: '#38D9F5' },
        sea_bronze: { prong: '#C49A5C', core: '#4B3E33', trim: '#D4A24C', wood: '#7A5230', grip: '#523420', cloth: '#C93B4B', glow: '#FF9E2C' },
        abyssal_steel: { prong: '#8EA8BF', core: '#26303D', trim: '#6A839E', wood: '#463830', grip: '#2D2838', cloth: '#1F7A8C', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.forged_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftLen = shaftLength * S;
    const shaftBotY = -shaftLen * 0.56;
    const shaftTopY = shaftLen * 0.44;
    const offhandY = -Math.min(0.34, shaftLength * 0.28) * S;
    const yokeY = shaftTopY + 0.065 * S;
    const centerProngLen = 0.44 * S;

    const L = strictLayout({
        S,
        shaftLen,
        shaftBotY,
        shaftTopY,
        offhandY,
        yokeY,
        headW: headWidth * S,
        yokeThickX: 0.056 * S,
        prongThickX: 0.038 * S,
        centerProngLen,
        rShaft: 0.021 * S,
        rGrip: 0.026 * S,
        rRivet: 0.011 * S,
        rGem: 0.042 * S,
        hasBarbGuards: hasBarbGuards ? 1 : 0
    });

    const matProng = makeMat('mat_trident_prong', 'metal_hardware', {
        color: pal.prong, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_trident_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.82, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_trident_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_trident_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matGrip = makeMat('mat_trident_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_trident_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_trident_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trident_prong) matByName.mat_trident_prong.color.set(p.prong);
        if (matByName.mat_trident_core) matByName.mat_trident_core.color.set(p.core);
        if (matByName.mat_trident_trim) matByName.mat_trident_trim.color.set(p.trim);
        if (matByName.mat_trident_wood) matByName.mat_trident_wood.color.set(p.wood);
        if (matByName.mat_trident_grip) matByName.mat_trident_grip.color.set(p.grip);
        if (matByName.mat_trident_cloth) matByName.mat_trident_cloth.color.set(p.cloth);
        if (matByName.mat_trident_gem) {
            matByName.mat_trident_gem.color.set(g);
            setDayEmissive(matByName.mat_trident_gem, g, 0.25);
            setNightEmissive(matByName.mat_trident_gem, g, 1.45);
        }
    });

    // 1. Main Pole Shaft (Watertight Lathe Profile)
    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY],
        [L.rShaft * 0.96, L.shaftBotY],
        [L.rShaft * 1.02, L.shaftBotY + L.shaftLen * 0.18],
        [L.rShaft * 0.94, L.shaftBotY + L.shaftLen * 0.50],
        [L.rShaft * 1.05, L.shaftTopY - 0.08 * S],
        [L.rShaft * 1.16, L.shaftTopY],
        [0, L.shaftTopY]
    ], 14);
    const shaftMesh = markNamedPart(makeMesh('trident_shaft_main', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 2. Dual Ergonomic Grips (Main at y=0, Offhand at y=offhandY) + Spiral Leather Wraps + Ferrules
    const buildGripSection = (tag, centerY, halfLen) => {
        const gCoreGeo = makeLatheProfile([
            [0, centerY - halfLen],
            [L.rGrip * 0.92, centerY - halfLen],
            [L.rGrip * 1.04, centerY - halfLen * 0.55],
            [L.rGrip * 0.98, centerY],
            [L.rGrip * 1.04, centerY + halfLen * 0.55],
            [L.rGrip * 0.92, centerY + halfLen],
            [0, centerY + halfLen]
        ], 14);
        const gCore = markNamedPart(makeMesh(`trident_grip_core_${tag}`, gCoreGeo, matCore));
        animGroup.add(gCore);
        gCoreGeo.dispose();

        const wrapGeo = wrapRibbonOnSurface(
            (y, t) => L.rGrip * (0.98 + 0.05 * Math.sin(t * Math.PI)),
            centerY - halfLen * 0.92,
            centerY + halfLen * 0.92,
            { turns: tag === 'main' ? 6.5 : 5.5, samples: 44, thickness: 0.0045 * S, width: 0.020 * S, embed: 0.0015 * S, profile: 'strap' }
        );
        const wrapMesh = makeMesh(`trident_grip_wrap_${tag}`, wrapGeo, matGrip);
        animGroup.add(wrapMesh);
        wrapGeo.dispose();
    };
    buildGripSection('main', 0, 0.125 * S);
    buildGripSection('offhand', L.offhandY, 0.105 * S);

    const ferruleSpecs = [
        { name: 'trident_ferrule_top', y: 0.132 * S, r: L.rGrip * 1.24, h: 0.036 * S },
        { name: 'trident_ferrule_mid', y: -0.132 * S, r: L.rGrip * 1.20, h: 0.032 * S },
        { name: 'trident_ferrule_off_top', y: L.offhandY + 0.112 * S, r: L.rGrip * 1.18, h: 0.028 * S },
        { name: 'trident_ferrule_off_bot', y: L.offhandY - 0.112 * S, r: L.rGrip * 1.22, h: 0.032 * S }
    ];
    for (const f of ferruleSpecs) {
        const fGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, f.y - f.h * 0.5],
            [f.r * 0.88, f.y - f.h * 0.5],
            [f.r, f.y - f.h * 0.22],
            [f.r, f.y + f.h * 0.22],
            [f.r * 0.88, f.y + f.h * 0.5],
            [0, f.y + f.h * 0.5]
        ], 14), 0.12);
        animGroup.add(makeMesh(f.name, fGeo, matTrim));
        fGeo.dispose();
    }

    // 3. Forged Counterweight Pommel Spike + Skinned Tassel
    const pommelTopY = L.shaftBotY + 0.025 * S;
    const pommelBotY = L.shaftBotY - 0.145 * S;
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, pommelBotY],
        [0.014 * S, pommelBotY + 0.032 * S],
        [0.036 * S, pommelBotY + 0.075 * S],
        [0.044 * S, pommelBotY + 0.105 * S],
        [0.032 * S, pommelTopY - 0.016 * S],
        [0.028 * S, pommelTopY],
        [0, pommelTopY]
    ], 12), 0.14);
    const pommelMesh = markNamedPart(makeMesh('trident_pommel_cap', pommelGeo, matCore));
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const pommelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('trident_pommel_ring', pommelRingGeo, matTrim);
    pommelRing.position.set(0, pommelBotY - 0.008 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelBotY - 0.015 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('trident_tassel', [
        [0, 0, 0], [0.006 * S, -0.068 * S, -0.012 * S], [0.012 * S, -0.142 * S, -0.020 * S]
    ], [0.014 * S, 0.022 * S, 0.008 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 4. Trident Head Group (Neck Bolster, Sculpted Crescent Yoke, Central & Outer Prongs)
    const headGroup = markNamedPart(makeGroup('trident_head_group'));
    animGroup.add(headGroup);

    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftTopY - 0.032 * S],
        [L.rShaft * 1.38, L.shaftTopY - 0.032 * S],
        [L.rShaft * 1.62, L.shaftTopY + 0.005 * S],
        [L.rShaft * 1.95, L.shaftTopY + 0.042 * S],
        [L.rShaft * 2.15, L.yokeY + 0.008 * S],
        [0, L.yokeY + 0.008 * S]
    ], 14), 0.13);
    const bolsterMesh = markNamedPart(makeMesh('trident_neck_bolster', bolsterGeo, matTrim));
    headGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    // Asymmetric forged anchor-shackle ring on neck bolster (+Z side)
    const shackleGeo = new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 8, 14);
    const shackleMesh = makeMesh('trident_shackle_ring', shackleGeo, matProng);
    shackleMesh.position.set(0, L.shaftTopY + 0.006 * S, L.rShaft * 1.95);
    shackleMesh.rotation.set(0.28, Math.PI * 0.5, 0);
    headGroup.add(shackleMesh);
    shackleGeo.dispose();

    // Sculpted Crescent Cross-Yoke (axis: 'x' -> 2D (u, v) maps to 3D (z, y))
    const hw = L.headW * 0.5;
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.90, 0.072 * S],
        [-hw * 0.72, 0.004 * S],
        [-hw * 0.36, -0.036 * S],
        [0, -0.046 * S],
        [hw * 0.36, -0.036 * S],
        [hw * 0.72, 0.004 * S],
        [hw * 0.90, 0.072 * S],
        [hw * 0.78, 0.098 * S],
        [hw * 0.56, 0.046 * S],
        [hw * 0.24, 0.026 * S],
        [0, 0.048 * S],
        [-hw * 0.24, 0.026 * S],
        [-hw * 0.56, 0.046 * S],
        [-hw * 0.78, 0.098 * S]
    ], L.yokeThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const yokeMesh = markNamedPart(makeMesh('trident_yoke_crossbar', yokeGeo, matCore));
    yokeMesh.position.set(0, L.yokeY, 0);
    headGroup.add(yokeMesh);
    yokeGeo.dispose();

    // Central Yoke Socket Housing (proud of yokeThickX by >= 0.006*S on each side)
    const housingThickX = L.yokeThickX + 0.014 * S;
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(housingThickX, 0.112 * S, 0.124 * S, 0.014 * S, 2, 2.5));
    const housingMesh = markNamedPart(makeMesh('trident_yoke_housing', housingGeo, matCore));
    housingMesh.position.set(0, L.yokeY + 0.012 * S, 0);
    headGroup.add(housingMesh);
    housingGeo.dispose();

    // Recessed Side Plates on Yoke Housing + Core Gem Bezels
    const bezelGeo = new THREE.TorusGeometry(L.rGem * 0.98, 0.008 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const recessGeo = makeRecessedPanel(0.014 * S, 0.088 * S, 0.098 * S, 0.012 * S, 0.007 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const recessMesh = makeMesh(`trident_yoke_recess_${tag}`, recessGeo, matTrim);
        recessMesh.position.set(sx * (housingThickX * 0.5 + 0.001 * S), L.yokeY + 0.012 * S, 0);
        headGroup.add(recessMesh);
        recessGeo.dispose();

        const bezel = makeMesh(`trident_core_bezel_${tag}`, bezelGeo, matTrim);
        bezel.position.set(sx * (housingThickX * 0.5 + 0.009 * S), L.yokeY + 0.012 * S, 0);
        bezel.rotation.y = Math.PI * 0.5;
        headGroup.add(bezel);
    }
    bezelGeo.dispose();

    // Energy Core Pivot & Faceted Sea-Crystal Gem
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headGroup, [0, L.yokeY + 0.012 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('trident_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Unobstructed Upper Ricasso Plaque + Forged Heraldry Canvas Decal (Front/Back X Faces)
    const ricassoY = L.yokeY + 0.105 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeThickX * 0.94, 0.082 * S, 0.096 * S, 0.012 * S, 2, 2.5));
    const ricassoMesh = markNamedPart(makeMesh('trident_ricasso_plaque', ricassoGeo, matCore));
    ricassoMesh.position.set(0, ricassoY, 0);
    headGroup.add(ricassoMesh);
    ricassoGeo.dispose();

    const crestMat = makeCanvasDecal('mat_trident_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.5, h * 0.20);
        ctx2d.moveTo(w * 0.26, h * 0.34);
        ctx2d.quadraticCurveTo(w * 0.26, h * 0.56, w * 0.5, h * 0.56);
        ctx2d.quadraticCurveTo(w * 0.74, h * 0.56, w * 0.74, h * 0.34);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('trident_crest_decal_l', ricassoMesh, crestMat, [0.068 * S, 0.058 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: headGroup });
    mountSurfaceDecal('trident_crest_decal_r', ricassoMesh, crestMat, [0.068 * S, 0.058 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: headGroup });

    // Central Spearhead Prong (Faceted Diamond Blade + Fuller + Forged Lateral Barbs)
    const centerProngBaseY = L.yokeY + 0.115 * S;
    const centerBladeGeo = bakeConvexEdgeHighlight(
        makeDiamondBlade(L.centerProngLen, 0.088 * S, 0.116 * S, L.prongThickX * 1.15, 0.34),
        0.15
    );
    const centerProng = markNamedPart(makeMesh('trident_center_prong', centerBladeGeo, matProng));
    centerProng.position.set(0, centerProngBaseY, 0);
    headGroup.add(centerProng);
    centerBladeGeo.dispose();

    const fullerGeo = makeRoundedBox(L.prongThickX * 1.28, L.centerProngLen * 0.44, 0.026 * S, 0.006 * S, 2, 2.4);
    const fullerMesh = makeMesh('trident_center_fuller', fullerGeo, matCore);
    fullerMesh.position.set(0, centerProngBaseY + L.centerProngLen * 0.30, 0);
    headGroup.add(fullerMesh);
    fullerGeo.dispose();

    const barbPts = [
        [-0.084 * S, -0.022 * S], [-0.044 * S, 0.006 * S], [0, 0.042 * S],
        [0.044 * S, 0.006 * S], [0.084 * S, -0.022 * S], [0.062 * S, 0.026 * S],
        [0.028 * S, 0.062 * S], [-0.028 * S, 0.062 * S], [-0.062 * S, 0.026 * S]
    ];
    const centerBarbsGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(barbPts, L.prongThickX * 0.92, 0.008 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }),
        0.14
    );
    const centerBarbs = makeMesh('trident_center_barbs', centerBarbsGeo, matProng);
    centerBarbs.position.set(0, centerProngBaseY + 0.036 * S, 0);
    headGroup.add(centerBarbs);
    centerBarbsGeo.dispose();

    // Sweeping Curved Barbed Outer Prongs (+Z and -Z, true mirrored points, zero negative scale)
    const outerPtsPos = [
        [hw * 0.66, 0.048 * S],
        [hw * 0.88, 0.078 * S],
        [hw * 1.04, 0.165 * S],
        [hw * 0.98, 0.285 * S],
        [hw * 0.84, 0.388 * S],
        [hw * 0.74, 0.295 * S],
        [hw * 0.82, 0.242 * S],
        [hw * 0.68, 0.210 * S],
        [hw * 0.78, 0.155 * S],
        [hw * 0.62, 0.088 * S]
    ];
    const outerPtsNeg = outerPtsPos.slice().reverse().map(([u, v]) => [-u, v]);

    for (const [tag, pts] of [['f', outerPtsPos], ['b', outerPtsNeg]]) {
        const tineGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(pts, L.prongThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }),
            0.15
        );
        const tineMesh = markNamedPart(makeMesh(`trident_outer_prong_${tag}`, tineGeo, matProng));
        tineMesh.position.set(0, L.yokeY, 0);
        headGroup.add(tineMesh);
        tineGeo.dispose();
    }

    // Domed Hardware Rivets on Cross-Yoke
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            const riv = makeMesh(`trident_yoke_rivet_${xTag}_${zTag}`, rivetGeo, matProng);
            riv.position.set(sx * (L.yokeThickX * 0.50), L.yokeY + 0.015 * S, sz * (hw * 0.58));
            headGroup.add(riv);
        }
    }

    // 5. Optional Structure Toggle: Forged Side Barb Guards & Mid-Shaft Iron Reinforcement Sleeve
    if (hasBarbGuards) {
        const guardPtsPos = [
            [hw * 0.42, -0.026 * S],
            [hw * 0.86, -0.044 * S],
            [hw * 1.10, 0.026 * S],
            [hw * 0.94, 0.056 * S],
            [hw * 0.72, 0.012 * S],
            [hw * 0.48, 0.006 * S]
        ];
        const guardPtsNeg = guardPtsPos.slice().reverse().map(([u, v]) => [-u, v]);
        for (const [tag, pts] of [['f', guardPtsPos], ['b', guardPtsNeg]]) {
            const gGeo = bakeConvexEdgeHighlight(
                makeBeveledExtrude(pts, L.yokeThickX * 0.76, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }),
                0.13
            );
            const gMesh = markNamedPart(makeMesh(`trident_barb_guard_${tag}`, gGeo, matTrim));
            gMesh.position.set(0, L.yokeY, 0);
            headGroup.add(gMesh);
            gGeo.dispose();
        }

        const midSleeveY = (L.shaftTopY + 0.14 * S) * 0.52;
        const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, midSleeveY - 0.048 * S],
            [L.rShaft * 1.24, midSleeveY - 0.048 * S],
            [L.rShaft * 1.38, midSleeveY - 0.026 * S],
            [L.rShaft * 1.32, midSleeveY],
            [L.rShaft * 1.38, midSleeveY + 0.026 * S],
            [L.rShaft * 1.24, midSleeveY + 0.048 * S],
            [0, midSleeveY + 0.048 * S]
        ], 14), 0.12);
        const sleeveMesh = markNamedPart(makeMesh('trident_mid_sleeve', sleeveGeo, matCore));
        animGroup.add(sleeveMesh);
        sleeveGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const sRiv = makeMesh(`trident_sleeve_rivet_${i}`, rivetGeo, matTrim);
            sRiv.position.set(Math.cos(ang) * L.rShaft * 1.34, midSleeveY, Math.sin(ang) * L.rShaft * 1.34);
            animGroup.add(sRiv);
        }
    }
    rivetGeo.dispose();

    // 6. Sockets & Analytical Colliders
    const tipY = centerProngBaseY + L.centerProngLen;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(shaftMesh, { name: 'col_trident_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_trident_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}