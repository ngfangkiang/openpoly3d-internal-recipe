// Asset: crystal_shortbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi crystal recurve shortbow with faceted limbs, riser core & skinned charm tassel.
export const meta = {
    id: 'crystal_shortbow',
    name: 'Crystal Shortbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'shortbow', 'crystal', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowSpan: { type: 'number', group: 'proportion', default: 1.08, min: 0.88, max: 1.28, step: 0.08 },
        recurveDepth: { type: 'number', group: 'proportion', default: 0.28, min: 0.20, max: 0.36, step: 0.04 },
        limbStyle: { type: 'select', group: 'structure', default: 'crystal_spurs', options: ['sleek_recurve', 'crystal_spurs', 'royal_crest'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Crystal Bow', values: { rarity: 'legendary', accentColor: '', bowSpan: 1.08, recurveDepth: 0.28, limbStyle: 'crystal_spurs', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Shortbow', values: { rarity: 'rare', accentColor: '', bowSpan: 0.88, recurveDepth: 0.20, limbStyle: 'sleek_recurve', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Prism Bow', values: { rarity: 'legendary', accentColor: '', bowSpan: 1.28, recurveDepth: 0.36, limbStyle: 'royal_crest', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Frostbow', values: { rarity: 'epic', accentColor: '#00E5FF', bowSpan: 1.12, recurveDepth: 0.28, limbStyle: 'crystal_spurs', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Shard Bow', values: { rarity: 'epic', accentColor: '#FF3B6B', bowSpan: 1.00, recurveDepth: 0.34, limbStyle: 'royal_crest', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['crystal_arrow_quiver', 'crystal_fletched_arrow', 'elven_ranger_hero', 'arcane_crystal_dagger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowSpan = clamp(options.bowSpan, 0.88, 1.28, 1.08);
    const recurveDepth = clamp(options.recurveDepth, 0.20, 0.36, 0.28);
    const limbStyle = pick(options.limbStyle, ['sleek_recurve', 'crystal_spurs', 'royal_crest'], 'crystal_spurs');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bowSpan, recurveDepth, limbStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { crystal: '#5FC3F0', metal: '#B8C4D0', core: '#2E3642', grip: '#5A3A22', tassel: '#2F6FD6', glow: '#38D6FF' },
        epic: { crystal: '#9B6BFF', metal: '#C6B8DC', core: '#262336', grip: '#432B3A', tassel: '#A371F7', glow: '#C46BFF' },
        legendary: { crystal: '#6EE2F5', metal: '#D4A24C', core: '#2B313C', grip: '#5A3A22', tassel: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = bowSpan * 0.5 * S;
    const recurveZ = recurveDepth * S;
    const riserHalfH = 0.165 * S;
    const nockZ = -recurveZ;
    const stringZ = nockZ + 0.012 * S;

    const L = strictLayout({
        S,
        halfSpan,
        recurveZ,
        gripLen: 0.185 * S,
        rGrip: 0.023 * S,
        riserHalfH,
        riserThickX: 0.054 * S,
        riserFwdZ: 0.096 * S,
        limbThickX: 0.042 * S,
        nockZ,
        stringZ,
        arrowRestY: 0.072 * S,
        rString: 0.0052 * S,
        rRivet: 0.0095 * S,
        rCore: 0.034 * S
    });

    const matCrystal = makeMat('mat_bow_crystal', 'stone_mineral', {
        color: pal.crystal, roughness: 0.14, metalness: 0.12,
        clearcoat: 0.65, clearcoatRoughness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.28 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.28, nightUseAccent: true
    });
    const matMetal = makeMat('mat_bow_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_bow_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_bow_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_bow_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matString = makeMat('mat_bow_string', 'emissive_core', {
        color: '#E8FAFF', roughness: 0.32, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_crystal) {
            matByName.mat_bow_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_bow_crystal, g, 0.06);
            setNightEmissive(matByName.mat_bow_crystal, g, 0.28);
        }
        if (matByName.mat_bow_metal) matByName.mat_bow_metal.color.set(p.metal);
        if (matByName.mat_bow_core) matByName.mat_bow_core.color.set(p.core);
        if (matByName.mat_bow_grip) matByName.mat_bow_grip.color.set(p.grip);
        if (matByName.mat_bow_tassel) matByName.mat_bow_tassel.color.set(p.tassel);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.35);
            setNightEmissive(matByName.mat_bow_gem, g, 1.50);
        }
        if (matByName.mat_bow_string) {
            setDayEmissive(matByName.mat_bow_string, g, 0.22);
            setNightEmissive(matByName.mat_bow_string, g, 1.15);
        }
    });

    // Layer 4: Ergonomic spiral-wrapped grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'bow_grip_assembly'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Layer 1: Dark-metal sculpted riser core arch (frames grip and sweeps forward +Z)
    const riserPts = [
        [-0.022 * S, -L.riserHalfH],
        [0.068 * S, -L.riserHalfH],
        [L.riserFwdZ, -0.092 * S],
        [L.riserFwdZ + 0.012 * S, 0],
        [L.riserFwdZ, 0.092 * S],
        [0.068 * S, L.riserHalfH],
        [-0.022 * S, L.riserHalfH],
        [-0.018 * S, 0.088 * S],
        [0.044 * S, 0.056 * S],
        [0.052 * S, 0],
        [0.044 * S, -0.056 * S],
        [-0.018 * S, -0.088 * S]
    ];
    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(riserPts, L.riserThickX, 0.010 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.14);
    const riserMesh = markNamedPart(makeMesh('bow_riser_core', riserGeo, matCore));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    // Layer 3: Sculpted gilded riser cheek plates, arrow shelf, limb collars & domed rivets
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.125 * S, 0.066 * S, 0.008 * S, 2, 2.45), 0.14);
    let cheekPlusX = null;
    for (const sx of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`bow_riser_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matMetal));
        cheek.position.set(sx * (L.riserThickX * 0.50 + 0.002 * S), 0, L.riserFwdZ - 0.024 * S);
        animGroup.add(cheek);
        if (sx > 0) cheekPlusX = cheek;
    }
    cheekGeo.dispose();

    // Forward arrow rest shelf positioned cleanly on +X shoulder above grip (zero +Z bore obstruction)
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.064 * S, 0.006 * S, 2, 2.4), 0.12);
    const shelfMesh = markNamedPart(makeMesh('bow_arrow_shelf', shelfGeo, matMetal));
    shelfMesh.position.set(L.riserThickX * 0.36, L.arrowRestY - 0.014 * S, L.riserFwdZ - 0.014 * S);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    // 256px Heraldic Crystal Ranger Crest Decal on outer +X riser cheek
    const crestMat = makeCanvasDecal('mat_bow_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.26);
        ctx2d.lineTo(w * 0.5, h * 0.74);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    if (cheekPlusX) {
        mountSurfaceDecal('bow_riser_crest_decal', cheekPlusX, crestMat, [0.044 * S, 0.072 * S], {
            face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    // Forward energy-core bezel & core_pivot spinning crystal gem
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, -0.056 * S], [0.022 * S, -0.056 * S],
        [0.034 * S, 0], [0.022 * S, 0.056 * S],
        [-0.022 * S, 0.056 * S], [-0.034 * S, 0]
    ], 0.026 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const bezelMesh = markNamedPart(makeMesh('bow_core_bezel', bezelGeo, matMetal));
    bezelMesh.position.set(0, 0, L.riserFwdZ + 0.006 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.riserFwdZ + 0.024 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    const coreGem = makeMesh('bow_core_gem', gemGeo, matGem, false);
    coreGem.scale.set(0.72, 1.32, 0.72);
    corePivot.add(coreGem);
    gemGeo.dispose();

    // Layer 2 & 3: Upper (+1) and Lower (-1) Faceted Crystal Recurve Limbs, Collars, Spines & Siyah Caps
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.18, 0.058 * S, 0.098 * S, 0.012 * S, 2, 2.5), 0.15);
    const nockCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.limbThickX * 1.12, 0.044 * S, 0.052 * S, 0.010 * S, 2, 2.4), 0.14);
    const spurGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)), 0.18);

    const spanArm = L.halfSpan - L.riserHalfH;
    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'upper' : 'lower';

        // Chunky limb clamping collar at riser shoulder
        const collar = markNamedPart(makeMesh(`bow_limb_collar_${tag}`, collarGeo, matMetal));
        collar.position.set(0, sy * (L.riserHalfH - 0.004 * S), 0.026 * S);
        animGroup.add(collar);

        for (const sx of [-1, 1]) {
            const rivF = makeMesh(`bow_collar_rivet_${tag}_${sx > 0 ? 'l' : 'r'}_f`, rivetGeo, matCore);
            rivF.position.set(sx * (L.riserThickX * 0.60), sy * (L.riserHalfH - 0.004 * S), 0.054 * S);
            animGroup.add(rivF);
            const rivB = makeMesh(`bow_collar_rivet_${tag}_${sx > 0 ? 'l' : 'r'}_b`, rivetGeo, matCore);
            rivB.position.set(sx * (L.riserThickX * 0.60), sy * (L.riserHalfH - 0.004 * S), -0.004 * S);
            animGroup.add(rivB);
        }

        // Sculpted recurve crystal limb profile in 2D (z, y) extruded along X
        const y0 = L.riserHalfH - 0.022 * S;
        const y1 = L.riserHalfH + spanArm * 0.34;
        const y2 = L.riserHalfH + spanArm * 0.72;
        const y3 = L.halfSpan - 0.022 * S;
        const yTip = L.halfSpan;

        const zOuter0 = 0.060 * S;
        const zOuter1 = 0.024 * S - L.recurveZ * 0.22;
        const zOuter2 = -L.recurveZ * 0.66;
        const zOuter3 = L.nockZ + 0.026 * S;
        const zTip = L.nockZ + 0.004 * S;

        const zInner0 = -0.010 * S;
        const zInner1 = -0.036 * S - L.recurveZ * 0.22;
        const zInner2 = -L.recurveZ * 0.78 - 0.022 * S;
        const zInner3 = L.nockZ - 0.010 * S;

        const rawLimbPts = [
            [zInner0, sy * y0],
            [zOuter0, sy * y0],
            [zOuter1, sy * y1],
            [zOuter2, sy * y2],
            [zOuter3, sy * y3],
            [zTip, sy * yTip],
            [zInner3, sy * (y3 - 0.006 * S)],
            [zInner2, sy * y2],
            [zInner1, sy * y1]
        ];
        const limbPts = sy > 0 ? rawLimbPts : rawLimbPts.slice().reverse();
        const limbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(limbPts, L.limbThickX, 0.009 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.16);
        const limbMesh = markNamedPart(makeMesh(`bow_crystal_limb_${tag}`, limbGeo, matCrystal));
        animGroup.add(limbMesh);
        limbGeo.dispose();

        // Dark-steel inner backing spine embedded along the belly of each crystal limb
        const spinePts = [
            [0, sy * (y0 + 0.008 * S), (zInner0 + zOuter0) * 0.25],
            [0, sy * y1, zInner1 + 0.014 * S],
            [0, sy * y2, zInner2 + 0.016 * S],
            [0, sy * (y3 - 0.012 * S), zInner3 + 0.014 * S]
        ];
        const spineGeo = makeTaperedTube(spinePts, [0.016 * S, 0.014 * S, 0.012 * S, 0.009 * S], 14, 8, {
            profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, -1]
        });
        const spineMesh = markNamedPart(makeMesh(`bow_limb_spine_${tag}`, spineGeo, matCore));
        animGroup.add(spineMesh);
        spineGeo.dispose();

        // Chunky gilded siyah nock tip cap
        const nockCap = markNamedPart(makeMesh(`bow_nock_cap_${tag}`, nockCapGeo, matMetal));
        nockCap.position.set(0, sy * (L.halfSpan - 0.020 * S), L.nockZ + 0.008 * S);
        nockCap.rotation.x = sy * 0.28;
        animGroup.add(nockCap);

        // Structure variations: crystal limb spurs ('crystal_spurs' & 'royal_crest')
        if (limbStyle === 'crystal_spurs' || limbStyle === 'royal_crest') {
            const spurA = markNamedPart(makeMesh(`bow_crystal_spur_${tag}_1`, spurGeo, matCrystal));
            spurA.position.set(0, sy * (L.riserHalfH + spanArm * 0.28), zOuter1 + 0.014 * S);
            spurA.scale.set(0.68, 1.85, 0.92);
            spurA.rotation.x = sy * 0.42;
            animGroup.add(spurA);

            const spurB = markNamedPart(makeMesh(`bow_crystal_spur_${tag}_2`, spurGeo, matGem));
            spurB.position.set(0, sy * (L.riserHalfH + spanArm * 0.56), (zOuter1 + zOuter2) * 0.52 + 0.012 * S);
            spurB.scale.set(0.55, 1.45, 0.78);
            spurB.rotation.x = sy * 0.58;
            animGroup.add(spurB);
        }

        // Royal crest wing-fin stabilizers on riser shoulders ('royal_crest' only)
        if (limbStyle === 'royal_crest') {
            const finPtsRaw = [
                [0.036 * S, sy * (L.riserHalfH - 0.036 * S)],
                [0.142 * S, sy * (L.riserHalfH + 0.026 * S)],
                [0.118 * S, sy * (L.riserHalfH + 0.072 * S)],
                [0.042 * S, sy * (L.riserHalfH + 0.040 * S)]
            ];
            const finPts = sy > 0 ? finPtsRaw : finPtsRaw.slice().reverse();
            const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, L.riserThickX * 0.62, 0.007 * S, {
                axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
            }), 0.15);
            const finMesh = markNamedPart(makeMesh(`bow_royal_fin_${tag}`, finGeo, matMetal));
            animGroup.add(finMesh);
            finGeo.dispose();
        }
    }
    rivetGeo.dispose();
    collarGeo.dispose();
    nockCapGeo.dispose();
    spurGeo.dispose();

    // Taut glowing crystal bowstring + sculpted center nocking serving wrap
    const stringTopY = L.halfSpan - 0.026 * S;
    const stringGeo = makeTaperedTube([
        [0, stringTopY, L.stringZ],
        [0, 0, L.stringZ],
        [0, -stringTopY, L.stringZ]
    ], [L.rString, L.rString * 1.15, L.rString], 12, 8, { profile: 'round' });
    const stringMesh = markNamedPart(makeMesh('bow_string', stringGeo, matString, false));
    animGroup.add(stringMesh);
    stringGeo.dispose();

    const servingGeo = makeLatheProfile([
        [0, -0.038 * S], [0.009 * S, -0.036 * S], [0.011 * S, -0.024 * S],
        [0.011 * S, 0.024 * S], [0.009 * S, 0.036 * S], [0, 0.038 * S]
    ], 10);
    const servingMesh = markNamedPart(makeMesh('bow_nock_serving', servingGeo, matGrip));
    servingMesh.position.set(0, 0, L.stringZ);
    animGroup.add(servingMesh);
    servingGeo.dispose();

    // Layer 5: Skinned charm ribbon tassel hanging from lower riser shoulder ('crystal_spurs' & 'royal_crest')
    if (limbStyle !== 'sleek_recurve' && roleProfile.enableTasselOrPlume !== false) {
        const ringGeo = new THREE.TorusGeometry(0.019 * S, 0.0055 * S, 6, 12);
        const lanyardRing = markNamedPart(makeMesh('bow_lanyard_ring', ringGeo, matMetal));
        lanyardRing.position.set(0, -L.riserHalfH - 0.018 * S, 0.056 * S);
        lanyardRing.rotation.y = Math.PI * 0.5;
        animGroup.add(lanyardRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.riserHalfH - 0.024 * S, 0.056 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('bow_charm_tassel', [
            [0, 0, 0], [0.006 * S, -0.068 * S, 0.010 * S], [0.012 * S, -0.142 * S, 0.016 * S]
        ], [0.015 * S, 0.022 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Standard Weapon Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0, L.stringZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.arrowRestY, L.riserFwdZ + 0.065 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}