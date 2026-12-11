// Asset: crystal_recurve_bow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi crystal recurve bow with faceted limb shards, rotating core_pivot, and skinned tassel.

export const meta = {
    id: 'crystal_recurve_bow',
    name: 'Crystal Recurve Bow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'recurve', 'crystal', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowHeight: { type: 'number', group: 'proportion', default: 1.24, min: 0.98, max: 1.48, step: 0.06 },
        recurveDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.32, step: 0.04 },
        hasCrystalSpurs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Crystal Bow', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.24, recurveDepth: 0.24, hasCrystalSpurs: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Shortbow', values: { rarity: 'rare', accentColor: '', bowHeight: 0.98, recurveDepth: 0.16, hasCrystalSpurs: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Greatbow', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.48, recurveDepth: 0.32, hasCrystalSpurs: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Nightbow', values: { rarity: 'epic', accentColor: '#00E5FF', bowHeight: 1.28, recurveDepth: 0.24, hasCrystalSpurs: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Recurve', values: { rarity: 'epic', accentColor: '#FF3B6B', bowHeight: 1.12, recurveDepth: 0.30, hasCrystalSpurs: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'crystal_fletched_arrow', 'elven_leaf_quiver', 'arcane_rune_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowHeight = clamp(options.bowHeight, 0.98, 1.48, 1.24);
    const recurveDepth = clamp(options.recurveDepth, 0.16, 0.32, 0.24);
    const hasCrystalSpurs = options.hasCrystalSpurs !== undefined ? Boolean(options.hasCrystalSpurs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bowHeight, recurveDepth, hasCrystalSpurs, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { limb: '#63B4E8', crystal: '#8FD3F4', metal: '#B8C4D0', core: '#2E3440', grip: '#4A3222', tassel: '#2F6FD6', string: '#DDE6F0', glow: '#00E5FF' },
        epic: { limb: '#8F6AD8', crystal: '#C59BFF', metal: '#C4CAD8', core: '#252436', grip: '#3C283A', tassel: '#A371F7', string: '#E6DEF8', glow: '#D55EFF' },
        legendary: { limb: '#5CC9E0', crystal: '#A6F0FF', metal: '#D4A24C', core: '#2A313D', grip: '#5A3A22', tassel: '#C93B4B', string: '#F5EEDB', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfH = bowHeight * 0.5 * S;
    const pocketY = Math.min(0.20 * S, halfH * 0.34);
    const limbSpan = halfH - pocketY;
    const L = strictLayout({
        S,
        halfH,
        pocketY,
        limbSpan,
        recurveD: recurveDepth * S,
        gripLen: 0.21 * S,
        rGrip: 0.023 * S,
        riserThickX: 0.056 * S,
        limbThickX: 0.044 * S,
        arrowRestY: 0.118 * S,
        nockY: halfH - 0.055 * S,
        stringZ: -recurveDepth * S,
        rString: 0.0052 * S,
        rRivet: 0.009 * S,
        rCore: 0.036 * S,
        hasCrystalSpurs
    });

    const matLimb = makeMat('mat_bow_limb', 'primary_surface', {
        color: pal.limb, roughness: 0.28, metalness: 0.16, clearcoat: 0.65, clearcoatRoughness: 0.16
    });
    const matCrystal = makeMat('mat_bow_crystal', 'stone_mineral', {
        color: pal.crystal, roughness: 0.12, metalness: 0.14, clearcoat: 0.90, clearcoatRoughness: 0.08
    });
    const matMetal = makeMat('mat_bow_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_bow_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_bow_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_bow_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matString = makeMat('mat_bow_string', 'secondary_trim', {
        color: pal.string, roughness: 0.64, metalness: 0.10, microKind: 'cloth'
    });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_limb) matByName.mat_bow_limb.color.set(p.limb);
        if (matByName.mat_bow_crystal) matByName.mat_bow_crystal.color.set(p.crystal);
        if (matByName.mat_bow_metal) matByName.mat_bow_metal.color.set(p.metal);
        if (matByName.mat_bow_tassel) matByName.mat_bow_tassel.color.set(p.tassel);
        if (matByName.mat_bow_string) matByName.mat_bow_string.color.set(p.string);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.35);
            setNightEmissive(matByName.mat_bow_gem, g, 1.45);
        }
    });

    // Layer 4: Ergonomic leather-wrapped grip strictly centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Layer 1 & 3: Dark steel inner riser spine + sculpted forward knuckle-guard riser frame
    const riserSpineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.018 * S, -L.pocketY - 0.01 * S],
        [0.056 * S, -L.pocketY - 0.01 * S],
        [0.088 * S, -0.075 * S],
        [0.098 * S, 0.0],
        [0.086 * S, 0.075 * S],
        [0.056 * S, L.pocketY + 0.01 * S],
        [-0.018 * S, L.pocketY + 0.01 * S],
        [0.020 * S, 0.075 * S],
        [0.022 * S, -0.075 * S]
    ], L.riserThickX * 0.72, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const riserSpine = markNamedPart(makeMesh('bow_riser_core', riserSpineGeo, matCore));
    animGroup.add(riserSpine);
    riserSpineGeo.dispose();

    const riserArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.024 * S, -L.pocketY + 0.015 * S],
        [0.092 * S, -0.105 * S],
        [0.146 * S, -0.036 * S],
        [0.146 * S, 0.036 * S],
        [0.092 * S, 0.092 * S],
        [0.024 * S, L.pocketY - 0.015 * S],
        [0.048 * S, L.pocketY - 0.032 * S],
        [0.106 * S, 0.026 * S],
        [0.106 * S, -0.026 * S],
        [0.048 * S, -L.pocketY + 0.032 * S]
    ], L.riserThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const riserArch = markNamedPart(makeMesh('bow_riser_guard', riserArchGeo, matMetal));
    animGroup.add(riserArch);
    riserArchGeo.dispose();

    // Recessed riser crest boss on forward lower arch + 256px emblem decal
    const crestBossGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.riserThickX * 1.18, 0.078 * S, 0.068 * S, 0.011 * S, 0.009 * S, 0.006 * S, { upAxis: '+x' }), 0.12);
    const crestBoss = markNamedPart(makeMesh('bow_riser_boss', crestBossGeo, matCore));
    crestBoss.position.set(0, -0.092 * S, 0.064 * S);
    animGroup.add(crestBoss);
    crestBossGeo.dispose();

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
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.32 });
    mountSurfaceDecal('bow_riser_crest_l', crestBoss, crestMat, [0.048 * S, 0.056 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Asymmetric arrow rest shelf (+X side) & crystal sight ring above grip (leaves +Z bore clear)
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.058 * S, 0.006 * S, 2, 2.5), 0.12);
    const arrowShelf = markNamedPart(makeMesh('bow_arrow_shelf', shelfGeo, matMetal));
    arrowShelf.position.set(L.riserThickX * 0.52, L.arrowRestY - 0.014 * S, 0.044 * S);
    animGroup.add(arrowShelf);
    shelfGeo.dispose();

    const sightRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16);
    const sightRing = markNamedPart(makeMesh('bow_sight_ring', sightRingGeo, matMetal));
    sightRing.position.set(L.riserThickX * 0.68, L.arrowRestY + 0.016 * S, 0.072 * S);
    animGroup.add(sightRing);
    sightRingGeo.dispose();

    const sightPinGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    const sightPin = makeMesh('bow_sight_pin', sightPinGeo, matGem, false);
    sightPin.position.set(L.riserThickX * 0.68, L.arrowRestY + 0.016 * S, 0.072 * S);
    animGroup.add(sightPin);
    sightPinGeo.dispose();

    // Energy core crystal & spinning focus ring inside forward knuckle-guard aperture (below arrowRestY)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.0, 0.118 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    corePivot.add(makeMesh('bow_core_crystal', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, 0.0, 0.118 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 20, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const focusRingGeo = new THREE.TorusGeometry(L.rCore * 1.48, 0.0065 * S, 8, 18);
    ringPivot.add(makeMesh('bow_focus_ring', focusRingGeo, matMetal));
    focusRingGeo.dispose();

    // Layer 2: Upper & lower crystal recurve limbs, inner backing spines, pocket collars, and siyah nocks
    const y0 = L.pocketY - 0.018 * S;
    const y1 = L.pocketY + L.limbSpan * 0.28;
    const y2 = L.pocketY + L.limbSpan * 0.66;
    const y3 = L.nockY;
    const yTip = L.halfH;

    const limbPtsUpper = [
        [0.074 * S, y0],
        [0.102 * S, y1],
        [-0.016 * S, y2],
        [L.stringZ + 0.022 * S, y3],
        [L.stringZ + 0.068 * S, yTip],
        [L.stringZ + 0.040 * S, yTip - 0.014 * S],
        [L.stringZ - 0.014 * S, y3 - 0.010 * S],
        [-0.064 * S, y2 - 0.012 * S],
        [0.044 * S, y1 - 0.010 * S],
        [0.014 * S, y0]
    ];

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const nockRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);

    for (const sy of [1, -1]) {
        const tag = sy > 0 ? 'upper' : 'lower';
        const pts = sy > 0 ? limbPtsUpper : limbPtsUpper.slice().reverse().map(([z, y]) => [z, -y]);
        const limbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.limbThickX, 0.009 * S, {
            axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2
        }), 0.16);
        const limbMesh = markNamedPart(makeMesh(`bow_limb_${tag}`, limbGeo, matLimb));
        animGroup.add(limbMesh);
        limbGeo.dispose();

        // Dark metallic inner limb backing spine for strong contrast & silhouette depth
        const spinePts = [
            [0, sy * (y0 + 0.01 * S), 0.036 * S],
            [0, sy * y1, 0.064 * S],
            [0, sy * y2, -0.046 * S],
            [0, sy * y3, L.stringZ + 0.004 * S]
        ];
        const backingGeo = makeTaperedTube(spinePts, [0.020 * S, 0.018 * S, 0.014 * S, 0.010 * S], 16, 8, {
            profile: 'd_trim', normalHint: [0, 0, -1], aspect: 0.72
        });
        animGroup.add(makeMesh(`bow_limb_spine_${tag}`, backingGeo, matCore));
        backingGeo.dispose();

        // Sculpted pocket collar & domed rivets joining riser to limb
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.18, 0.068 * S, 0.088 * S, 0.013 * S, 2, 2.5), 0.14);
        const collar = markNamedPart(makeMesh(`bow_pocket_collar_${tag}`, collarGeo, matMetal));
        collar.position.set(0, sy * L.pocketY, 0.044 * S);
        collar.rotation.x = sy * -0.18;
        animGroup.add(collar);
        collarGeo.dispose();

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const riv = makeMesh(`bow_pocket_rivet_${tag}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matCore);
                riv.position.set(sx * (L.riserThickX * 0.60), sy * L.pocketY, 0.044 * S + sz * 0.022 * S);
                animGroup.add(riv);
            }
        }

        // Recurve siyah nock cap & tip crystal finial
        const nockCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.limbThickX * 1.16, 0.048 * S, 0.052 * S, 0.011 * S, 2, 2.5), 0.14);
        const nockCap = markNamedPart(makeMesh(`bow_nock_cap_${tag}`, nockCapGeo, matMetal));
        nockCap.position.set(0, sy * y3, L.stringZ + 0.008 * S);
        nockCap.rotation.x = sy * 0.42;
        animGroup.add(nockCap);
        nockCapGeo.dispose();

        const tipGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.16);
        const tipGem = makeMesh(`bow_tip_crystal_${tag}`, tipGemGeo, matCrystal);
        tipGem.scale.set(0.75, 1.45, 0.85);
        tipGem.position.set(0, sy * (yTip + 0.004 * S), L.stringZ + 0.056 * S);
        tipGem.rotation.x = sy * 0.55;
        animGroup.add(tipGem);
        tipGemGeo.dispose();

        // Optional structural crystal spurs & riser wing fins (toggled by hasCrystalSpurs)
        if (hasCrystalSpurs) {
            const spurOuterGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
                [0.0, 0.0],
                [0.095 * S, sy * 0.055 * S],
                [0.052 * S, sy * 0.135 * S],
                [-0.018 * S, sy * 0.075 * S]
            ], L.limbThickX * 0.76, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 })), 0.18);
            const spurOuter = markNamedPart(makeMesh(`bow_crystal_spur_outer_${tag}`, spurOuterGeo, matCrystal));
            spurOuter.position.set(0, sy * (y1 - 0.02 * S), 0.066 * S);
            animGroup.add(spurOuter);
            spurOuterGeo.dispose();

            const spurMidGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
                [0.0, 0.0],
                [0.072 * S, sy * 0.068 * S],
                [0.024 * S, sy * 0.118 * S],
                [-0.022 * S, sy * 0.058 * S]
            ], L.limbThickX * 0.64, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 })), 0.18);
            const spurMid = makeMesh(`bow_crystal_spur_mid_${tag}`, spurMidGeo, matCrystal);
            spurMid.position.set(0, sy * (y2 - 0.03 * S), -0.028 * S);
            animGroup.add(spurMid);
            spurMidGeo.dispose();

            const runeInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.limbThickX * 1.12, 0.052 * S, 0.014 * S, 0.004 * S, 2, 2.5), 0.10);
            const runeInlay = makeMesh(`bow_limb_rune_${tag}`, runeInlayGeo, matGem, false);
            runeInlay.position.set(0, sy * (y1 + 0.015 * S), 0.074 * S);
            runeInlay.rotation.x = sy * -0.16;
            animGroup.add(runeInlay);
            runeInlayGeo.dispose();
        }
    }
    rivetGeo.dispose();

    // Taut bowstring, brass serving wraps, and nocking bead
    const stringGeo = makeTaperedTube([
        [0, y3, L.stringZ],
        [0, L.arrowRestY, L.stringZ],
        [0, -y3, L.stringZ]
    ], [L.rString, L.rString * 1.15, L.rString], 14, 8, { profile: 'round' });
    const bowString = markNamedPart(makeMesh('bow_string', stringGeo, matString));
    animGroup.add(bowString);
    stringGeo.dispose();

    const nockBeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.5), 0.12);
    const nockBead = markNamedPart(makeMesh('bow_nocking_bead', nockBeadGeo, matMetal));
    nockBead.position.set(0, L.arrowRestY, L.stringZ);
    animGroup.add(nockBead);
    nockBeadGeo.dispose();

    // Lower-limb tassel ring & skinned cloth tassel (hanging <= 0.145 * S)
    const tasselRing = makeMesh('bow_tassel_ring', nockRingGeo, matMetal);
    tasselRing.position.set(0, -y3 - 0.018 * S, L.stringZ + 0.018 * S);
    animGroup.add(tasselRing);
    nockRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -y3 - 0.024 * S, L.stringZ + 0.018 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('bow_tassel', [
        [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.138 * S, -0.016 * S]
    ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.arrowRestY, L.stringZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.arrowRestY, 0.165 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_bow_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}