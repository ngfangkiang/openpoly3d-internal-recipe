// Asset: golden_longbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z forward)
export const meta = {
    id: 'golden_longbow',
    name: 'Golden Longbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_bow', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'longbow', 'archer', 'ranger', 'golden', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowHeight: { type: 'number', group: 'proportion', default: 1.46, min: 1.18, max: 1.70, step: 0.06 },
        recurveDepth: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.04 },
        hasLimbWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Sovereign Longbow', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.46, recurveDepth: 0.34, hasLimbWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Recurve Bow', values: { rarity: 'rare', accentColor: '', bowHeight: 1.18, recurveDepth: 0.24, hasLimbWings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Imperial Warbow', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.70, recurveDepth: 0.44, hasLimbWings: true, nightMode: false, scale: 1.14 } },
        night_or_state: { label: 'Astral Starbow', values: { rarity: 'epic', accentColor: '#00E5FF', bowHeight: 1.52, recurveDepth: 0.36, hasLimbWings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hunting Greatbow', values: { rarity: 'epic', accentColor: '#FF9E2C', bowHeight: 1.34, recurveDepth: 0.28, hasLimbWings: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['golden_fletched_arrow', 'ranger_leather_quiver', 'golden_vinyl_ranger', 'aegis_kite_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowHeight = clamp(options.bowHeight, 1.18, 1.70, 1.46);
    const recurveDepth = clamp(options.recurveDepth, 0.24, 0.44, 0.34);
    const hasLimbWings = options.hasLimbWings !== undefined ? Boolean(options.hasLimbWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bowHeight, recurveDepth, hasLimbWings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { gold: '#C4D0DC', wood: '#8B5A34', dark: '#363E4A', grip: '#4A3222', string: '#E6DEC8', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { gold: '#C99AE8', wood: '#5E3B56', dark: '#2A2538', grip: '#3A2838', string: '#EAE0F2', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { gold: '#D8A848', wood: '#7E4C2A', dark: '#38343E', grip: '#5A3620', string: '#EFE4CC', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfH = bowHeight * 0.5 * S;
    const depth = recurveDepth * S;
    const L = strictLayout({
        S,
        halfH,
        depth,
        gripLen: 0.22 * S,
        rGrip: 0.022 * S,
        riserHalfH: 0.21 * S,
        riserThickX: 0.056 * S,
        riserFrontZ: 0.068 * S,
        limbBaseZ: 0.036 * S,
        tipY: halfH * 0.94,
        tipZ: -depth * 0.82,
        nockY: halfH * 0.985,
        nockZ: -depth * 0.72,
        rLimbBase: 0.028 * S,
        rLimbMid: 0.021 * S,
        rLimbTip: 0.013 * S,
        rString: 0.0042 * S,
        rServing: 0.0072 * S,
        rRivet: 0.0085 * S,
        rGem: 0.030 * S
    });

    const matGold = makeMat('mat_bow_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_bow_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matDark = makeMat('mat_bow_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_bow_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matString = makeMat('mat_bow_string', 'cloth_accent', {
        color: pal.string, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTassel = makeMat('mat_bow_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_gold) matByName.mat_bow_gold.color.set(p.gold);
        if (matByName.mat_bow_wood) matByName.mat_bow_wood.color.set(p.wood);
        if (matByName.mat_bow_dark) matByName.mat_bow_dark.color.set(p.dark);
        if (matByName.mat_bow_grip) matByName.mat_bow_grip.color.set(p.grip);
        if (matByName.mat_bow_string) matByName.mat_bow_string.color.set(p.string);
        if (matByName.mat_bow_tassel) matByName.mat_bow_tassel.color.set(p.tassel);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.35);
            setNightEmissive(matByName.mat_bow_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, -L.riserHalfH],
        [L.riserFrontZ * 0.78, -L.riserHalfH * 0.68],
        [L.riserFrontZ, -0.055 * S],
        [L.riserFrontZ * 1.06, 0.0],
        [L.riserFrontZ, 0.055 * S],
        [L.riserFrontZ * 0.78, L.riserHalfH * 0.68],
        [0.012 * S, L.riserHalfH],
        [-0.022 * S, L.riserHalfH * 0.90],
        [0.014 * S, L.riserHalfH * 0.44],
        [0.014 * S, -L.riserHalfH * 0.44],
        [-0.022 * S, -L.riserHalfH * 0.90]
    ], L.riserThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const riserMesh = markNamedPart(makeMesh('bow_riser_spine', riserGeo, matGold));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 0.92, 0.14 * S, 0.068 * S, 0.010 * S, 2, 2.45));
    const riserPlate = markNamedPart(makeMesh('bow_riser_plate', plateGeo, matDark));
    riserPlate.position.set(0, 0, 0.036 * S);
    animGroup.add(riserPlate);
    plateGeo.dispose();

    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.18, 0.026 * S, 0.072 * S, 0.008 * S, 2, 2.4));
    const arrowShelf = markNamedPart(makeMesh('bow_arrow_shelf', shelfGeo, matGold));
    arrowShelf.position.set(0, 0.062 * S, 0.044 * S);
    animGroup.add(arrowShelf);
    shelfGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const recessGeo = makeRecessedPanel(0.014 * S, 0.092 * S, 0.044 * S, 0.009 * S, 0.006 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const recessMesh = makeMesh(`bow_riser_recess_${tag}`, recessGeo, matGold);
        recessMesh.position.set(sx * (L.riserThickX * 0.48), 0, 0.036 * S);
        animGroup.add(recessMesh);
        recessGeo.dispose();
    }

    const crestMat = makeCanvasDecal('mat_bow_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.68, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.32, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.34, clipCircle: true });
    mountSurfaceDecal('bow_crest_l', riserPlate, crestMat, [0.056 * S, 0.056 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('bow_crest_r', riserPlate, crestMat, [0.056 * S, 0.056 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bezelGeo = new THREE.TorusGeometry(L.rGem * 1.15, 0.008 * S, 8, 16);
    const coreBezel = makeMesh('bow_core_bezel', bezelGeo, matGold);
    coreBezel.position.set(0, 0, L.riserFrontZ + 0.006 * S);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.riserFrontZ + 0.014 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('bow_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sy of [1, -1]) {
        const tag = sy > 0 ? 'upper' : 'lower';

        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.16, 0.068 * S, 0.074 * S, 0.012 * S, 2, 2.45));
        const collarMesh = markNamedPart(makeMesh(`bow_collar_${tag}`, collarGeo, matDark));
        collarMesh.position.set(0, sy * (L.riserHalfH - 0.008 * S), 0.012 * S);
        collarMesh.rotation.x = sy * 0.22;
        animGroup.add(collarMesh);
        collarGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`bow_collar_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matGold);
            riv.position.set(sx * (L.riserThickX * 0.58), sy * (L.riserHalfH - 0.008 * S), 0.020 * S);
            animGroup.add(riv);
        }

        const woodPts = [
            [0, sy * (L.riserHalfH - 0.025 * S), 0.012 * S],
            [0, sy * (L.halfH * 0.34), -L.depth * 0.14],
            [0, sy * (L.halfH * 0.56), -L.depth * 0.44],
            [0, sy * (L.halfH * 0.78), -L.depth * 0.78],
            [0, sy * L.tipY, L.tipZ]
        ];
        const woodGeo = makeTaperedTube(woodPts, [L.rLimbBase, L.rLimbBase * 0.90, L.rLimbMid, L.rLimbMid * 0.78, L.rLimbTip], 18, 8, {
            profile: 'rect', squareness: 0.62, aspect: 1.48, normalHint: [1, 0, 0]
        });
        animGroup.add(markNamedPart(makeMesh(`bow_limb_wood_${tag}`, woodGeo, matWood)));
        woodGeo.dispose();

        const goldPts = [
            [0, sy * (L.riserHalfH - 0.012 * S), 0.028 * S],
            [0, sy * (L.halfH * 0.35), -L.depth * 0.14 + 0.018 * S],
            [0, sy * (L.halfH * 0.57), -L.depth * 0.44 + 0.016 * S],
            [0, sy * (L.halfH * 0.79), -L.depth * 0.78 + 0.014 * S],
            [0, sy * (L.tipY - sy * 0.01 * S), L.tipZ + 0.012 * S]
        ];
        const goldGeo = bakeConvexEdgeHighlight(makeTaperedTube(goldPts, [L.rLimbBase * 0.74, L.rLimbBase * 0.66, L.rLimbMid * 0.64, L.rLimbMid * 0.56, L.rLimbTip * 0.68], 18, 8, {
            profile: 'd_trim', aspect: 1.05, normalHint: [1, 0, 0]
        }), 0.12);
        animGroup.add(markNamedPart(makeMesh(`bow_limb_gold_${tag}`, goldGeo, matGold)));
        goldGeo.dispose();

        const bandY = sy * (L.halfH * 0.56);
        const bandZ = -L.depth * 0.44 + 0.004 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rLimbMid * 3.3, 0.044 * S, 0.058 * S, 0.009 * S, 2, 2.4));
        const bandMesh = makeMesh(`bow_band_${tag}`, bandGeo, matDark);
        bandMesh.position.set(0, bandY, bandZ);
        bandMesh.rotation.x = sy * 0.62;
        animGroup.add(bandMesh);
        bandGeo.dispose();

        for (const sx of [-1, 1]) {
            const bandRiv = makeMesh(`bow_band_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matGold);
            bandRiv.position.set(sx * (L.rLimbMid * 1.65), bandY, bandZ + 0.006 * S);
            animGroup.add(bandRiv);
        }

        const tipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.022 * S, -sy * 0.042 * S],
            [0.024 * S, -sy * 0.028 * S],
            [0.068 * S, sy * 0.028 * S],
            [0.088 * S, sy * 0.072 * S],
            [0.048 * S, sy * 0.064 * S],
            [0.012 * S, sy * 0.024 * S],
            [-0.024 * S, sy * 0.008 * S]
        ], 0.032 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.15);
        const tipMesh = markNamedPart(makeMesh(`bow_tip_${tag}`, tipGeo, matGold));
        tipMesh.position.set(0, sy * L.tipY, L.tipZ);
        animGroup.add(tipMesh);
        tipGeo.dispose();

        const nockCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.026 * S, 0.030 * S, 0.007 * S, 2, 2.4));
        const nockCap = makeMesh(`bow_nock_cap_${tag}`, nockCapGeo, matDark);
        nockCap.position.set(0, sy * L.nockY, L.nockZ + 0.008 * S);
        animGroup.add(nockCap);
        nockCapGeo.dispose();

        if (hasLimbWings) {
            const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [-0.010 * S, 0],
                [0.062 * S, sy * 0.038 * S],
                [0.095 * S, sy * 0.135 * S],
                [0.042 * S, sy * 0.215 * S],
                [-0.018 * S, sy * 0.185 * S],
                [-0.026 * S, sy * 0.075 * S]
            ], 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.15);
            const wingMesh = markNamedPart(makeMesh(`bow_wing_${tag}`, wingGeo, matGold));
            wingMesh.position.set(0, sy * (L.riserHalfH + 0.012 * S), 0.008 * S);
            animGroup.add(wingMesh);
            wingGeo.dispose();

            const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
            const runeMesh = makeMesh(`bow_rune_${tag}`, runeGeo, matGem, false);
            runeMesh.scale.set(0.7, 1.5, 0.7);
            runeMesh.position.set(0, bandY, bandZ + 0.026 * S);
            animGroup.add(runeMesh);
            runeGeo.dispose();
        }
    }

    if (hasLimbWings) {
        const sightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.0, -0.028 * S],
            [0.052 * S, -0.016 * S],
            [0.058 * S, 0.038 * S],
            [0.018 * S, 0.052 * S],
            [-0.008 * S, 0.022 * S]
        ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        const sightFin = markNamedPart(makeMesh('bow_sight_fin', sightGeo, matGold));
        sightFin.position.set(L.riserThickX * 0.56, 0.115 * S, 0.032 * S);
        animGroup.add(sightFin);
        sightGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const tasselRing = makeMesh('bow_tassel_ring', ringGeo, matGold);
        tasselRing.position.set(0, -L.riserHalfH - 0.024 * S, 0.036 * S);
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.riserHalfH - 0.030 * S, 0.036 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('bow_tassel', [
            [0, 0, 0], [0.006 * S, -0.068 * S, 0.008 * S], [0.012 * S, -0.138 * S, 0.014 * S]
        ], [0.014 * S, 0.020 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    rivetGeo.dispose();

    const stringGeo = makeTaperedTube([
        [0, L.nockY, L.nockZ],
        [0, L.nockY * 0.45, L.nockZ - 0.004 * S],
        [0, 0, L.nockZ - 0.006 * S],
        [0, -L.nockY * 0.45, L.nockZ - 0.004 * S],
        [0, -L.nockY, L.nockZ]
    ], L.rString, 16, 6, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('bow_string', stringGeo, matString, false)));
    stringGeo.dispose();

    const servingGeo = makeTaperedTube([
        [0, -0.055 * S, L.nockZ - 0.006 * S],
        [0, 0.020 * S, L.nockZ - 0.006 * S],
        [0, 0.095 * S, L.nockZ - 0.006 * S]
    ], L.rServing, 8, 8, { profile: 'round' });
    animGroup.add(makeMesh('bow_string_serving', servingGeo, matGrip, false));
    servingGeo.dispose();

    for (const sy of [1, -1]) {
        const silGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.024 * S, 0.020 * S, 0.008 * S, 2, 2.5));
        const sil = makeMesh(`bow_silencer_${sy > 0 ? 'upper' : 'lower'}`, silGeo, matTassel, false);
        sil.position.set(0, sy * (L.nockY * 0.68), L.nockZ - 0.003 * S);
        animGroup.add(sil);
        silGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0.02 * S, L.nockZ - 0.006 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, 0.088 * S, L.riserFrontZ + 0.055 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_bow_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}