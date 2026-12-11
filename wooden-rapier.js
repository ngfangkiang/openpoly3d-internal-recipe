// Asset: wooden_rapier | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi hardwood training rapier with sculpted swept/bell guard, brass ferrules, guild crest, and safety tip.
// Rig: handheld_showcase (grip-center [0,0,0], blade +Y, core_pivot energy/charm boss, optional skinned ribbon tassel).

export const meta = {
    id: 'wooden_rapier',
    name: 'Wooden Rapier',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'practice_duel', 'swept_hilt'],
    sceneTags: ['weapon', 'sword', 'rapier', 'wooden', 'training', 'duelist', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'oak', options: ['oak', 'walnut', 'birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.68, max: 1.04, step: 0.06 },
        guardStyle: { type: 'select', group: 'structure', default: 'swept_cup', options: ['simple_cross', 'swept_cup', 'bell_basket'] },
        hasRibbonTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oak Duelist Foil',
            values: { woodFinish: 'oak', accentColor: '', bladeLength: 0.86, guardStyle: 'swept_cup', hasRibbonTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Birch Practice Foil',
            values: { woodFinish: 'birch', accentColor: '', bladeLength: 0.68, guardStyle: 'simple_cross', hasRibbonTassel: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Walnut Master Basket',
            values: { woodFinish: 'walnut', accentColor: '', bladeLength: 1.04, guardStyle: 'bell_basket', hasRibbonTassel: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Sparring Rapier',
            values: { woodFinish: 'walnut', accentColor: '#FF9E2C', bladeLength: 0.92, guardStyle: 'swept_cup', hasRibbonTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Academy Bell Guard',
            values: { woodFinish: 'birch', accentColor: '#2F6FD6', bladeLength: 0.80, guardStyle: 'bell_basket', hasRibbonTassel: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['wooden_buckler_shield', 'training_dummy_post', 'duelist_feather_hat', 'weapon_rack_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeDiamondBlade,
        makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['oak', 'walnut', 'birch'], 'oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.68, 1.04, 0.86);
    const guardStyle = pick(options.guardStyle, ['simple_cross', 'swept_cup', 'bell_basket'], 'swept_cup');
    const hasRibbonTassel = options.hasRibbonTassel !== undefined ? Boolean(options.hasRibbonTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, bladeLength, guardStyle, hasRibbonTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: guardStyle === 'bell_basket' ? 'epic' : 'rare'
    });

    const FINISHES = {
        oak: { wood: '#B07B46', woodDark: '#734A26', brass: '#D4A24C', leather: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' },
        walnut: { wood: '#6F4929', woodDark: '#472C17', brass: '#C8923E', leather: '#3E2618', cloth: '#2F6FD6', glow: '#00E5FF' },
        birch: { wood: '#D6B686', woodDark: '#9A7245', brass: '#B8C4D0', leather: '#6C492C', cloth: '#3B8C5A', glow: '#FF9E2C' }
    };
    const pal = FINISHES[woodFinish] || FINISHES.oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.21 * S,
        rGrip: 0.022 * S,
        guardW: (guardStyle === 'simple_cross' ? 0.25 : 0.29) * S,
        guardThickX: 0.044 * S,
        rCup: (guardStyle === 'bell_basket' ? 0.098 : 0.084) * S,
        cupH: (guardStyle === 'bell_basket' ? 0.092 : 0.074) * S,
        ricassoH: 0.088 * S,
        ricassoW: 0.072 * S,
        ricassoThickX: 0.040 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.068 * S,
        bladeWShoulder: 0.058 * S,
        bladeThickX: 0.032 * S,
        rTip: 0.024 * S,
        rRivet: 0.009 * S
    });

    const matWood = makeMat('mat_rapier_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matWoodDark = makeMat('mat_rapier_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_rapier_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_rapier_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_rapier_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_rapier_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const f = FINISHES[applied.woodFinish] || FINISHES.oak;
        const g = rHex(applied.accentColor, f.glow);
        if (matByName.mat_rapier_wood) matByName.mat_rapier_wood.color.set(f.wood);
        if (matByName.mat_rapier_wood_dark) matByName.mat_rapier_wood_dark.color.set(f.woodDark);
        if (matByName.mat_rapier_brass) matByName.mat_rapier_brass.color.set(f.brass);
        if (matByName.mat_rapier_leather) matByName.mat_rapier_leather.color.set(f.leather);
        if (matByName.mat_rapier_cloth) matByName.mat_rapier_cloth.color.set(f.cloth);
        if (matByName.mat_rapier_gem) {
            matByName.mat_rapier_gem.color.set(g);
            setDayEmissive(matByName.mat_rapier_gem, g, 0.24);
            setNightEmissive(matByName.mat_rapier_gem, g, 1.35);
        }
    });

    // 1. Ergonomic wrapped wooden grip & counterweight pommel (centered at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [0.028 * S, -0.022 * S], [0.036 * S, -0.008 * S],
        [0.034 * S, 0.010 * S], [0.024 * S, 0.022 * S], [0, 0.022 * S]
    ], 16), 0.10);
    const pommelCollar = markNamedPart(makeMesh('rapier_pommel_wood', pommelCollarGeo, matWoodDark));
    pommelCollar.position.set(0, gripRes.pommelBottomY + 0.026 * S, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    const pommelFerruleGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.029 * S, 0.012 * S], [0.025 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const pommelFerrule = makeMesh('rapier_pommel_ferrule', pommelFerruleGeo, matBrass);
    pommelFerrule.position.set(0, gripRes.pommelBottomY + 0.048 * S, 0);
    animGroup.add(pommelFerrule);
    pommelFerruleGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const stud = makeMesh(`pommel_stud_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        stud.position.set(sx * 0.035 * S, gripRes.pommelBottomY + 0.024 * S, 0);
        animGroup.add(stud);
    }

    // 2. Sculpted wooden crossguard quillons & bolster
    const guardY = gripRes.topY + 0.022 * S;
    const hw = L.guardW * 0.5;
    const quillonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, -0.014 * S], [-hw * 0.72, -0.028 * S], [-hw * 0.28, -0.022 * S],
        [0, -0.030 * S], [hw * 0.28, -0.022 * S], [hw * 0.72, -0.012 * S],
        [hw, 0.022 * S], [hw * 0.86, 0.042 * S], [hw * 0.48, 0.018 * S],
        [0, 0.032 * S], [-hw * 0.48, 0.016 * S], [-hw * 0.86, 0.012 * S]
    ], L.guardThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const quillonMesh = markNamedPart(makeMesh('rapier_crossguard', quillonGeo, matWoodDark));
    quillonMesh.position.set(0, guardY, 0);
    animGroup.add(quillonMesh);
    quillonGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.24, 0.056 * S, 0.092 * S, 0.012 * S, 2, 2.5));
    const bolsterMesh = markNamedPart(makeMesh('rapier_guard_bolster', bolsterGeo, matBrass));
    bolsterMesh.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const knobGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.86, 0.034 * S, 0.034 * S, 0.010 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const knob = makeMesh(`quillon_knob_${sz > 0 ? 'f' : 'b'}`, knobGeo, matBrass);
        knob.position.set(0, guardY + (sz > 0 ? 0.028 * S : -0.002 * S), sz * (hw - 0.008 * S));
        animGroup.add(knob);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.002 * S, sz * (hw * 0.50));
            animGroup.add(riv);
        }
    }
    knobGeo.dispose();

    // 3. Structural guard variants: simple_cross vs swept_cup vs bell_basket
    if (guardStyle === 'simple_cross') {
        const fingerRingGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, guardY + 0.008 * S, 0.034 * S],
            [0, guardY + 0.042 * S, 0.068 * S],
            [0, guardY + 0.066 * S, 0.036 * S]
        ], [0.009 * S, 0.011 * S, 0.009 * S], 14, 8), 0.10);
        animGroup.add(markNamedPart(makeMesh('rapier_finger_ring', fingerRingGeo, matWood)));
        fingerRingGeo.dispose();
    } else {
        // Thick-walled watertight wooden cup guard opening toward -Y over the hand
        const wall = 0.012 * S;
        const rInnerTop = Math.max(0.020 * S, L.rGrip * 1.1);
        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S],
            [rInnerTop, -0.008 * S],
            [L.rCup * 0.72 - wall, -L.cupH * 0.36],
            [L.rCup - wall, -L.cupH],
            [L.rCup, -L.cupH],
            [L.rCup * 0.80, -L.cupH * 0.32],
            [L.rCup * 0.44, 0.012 * S],
            [0, 0.012 * S]
        ], 20), 0.12);
        const cupMesh = markNamedPart(makeMesh('rapier_cup_guard', cupGeo, matWood));
        cupMesh.position.set(0, guardY + 0.012 * S, 0);
        animGroup.add(cupMesh);
        cupGeo.dispose();

        const rimGeo = new THREE.TorusGeometry(L.rCup - wall * 0.45, 0.009 * S, 8, 24);
        const rimMesh = makeMesh('rapier_cup_rim', rimGeo, matBrass);
        rimMesh.rotation.x = Math.PI * 0.5;
        rimMesh.position.set(0, guardY + 0.012 * S - L.cupH, 0);
        animGroup.add(rimMesh);
        rimGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const cupRiv = makeMesh(`cup_rivet_${i}`, rivetGeo, matBrass);
            cupRiv.position.set(
                Math.cos(ang) * (L.rCup * 0.88),
                guardY + 0.012 * S - L.cupH * 0.58,
                Math.sin(ang) * (L.rCup * 0.88)
            );
            animGroup.add(cupRiv);
        }

        // Swept wooden knuckle bow curving along +Z from guard down to pommel neck
        const bowPts = [
            [0, guardY + 0.012 * S, hw * 0.72],
            [0, guardY - 0.048 * S, L.rCup + 0.026 * S],
            [0, -0.010 * S, L.rCup + 0.022 * S],
            [0, gripRes.pommelBottomY + 0.068 * S, 0.066 * S],
            [0, gripRes.pommelBottomY + 0.044 * S, 0.016 * S]
        ];
        const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, [0.012 * S, 0.013 * S, 0.012 * S, 0.011 * S, 0.010 * S], 18, 8), 0.12);
        animGroup.add(markNamedPart(makeMesh('rapier_knuckle_bow', bowGeo, matWoodDark)));
        bowGeo.dispose();

        const bowClampGeo = makeRoundedBox(0.030 * S, 0.026 * S, 0.030 * S, 0.007 * S, 2, 2.4);
        const bowClamp = makeMesh('knuckle_bow_clamp', bowClampGeo, matBrass);
        bowClamp.position.set(0, -0.010 * S, L.rCup + 0.022 * S);
        animGroup.add(bowClamp);
        bowClampGeo.dispose();

        // Swept side counter-guard rings on ±X
        for (const sx of [-1, 1]) {
            const ringPts = [
                [sx * 0.020 * S, guardY + 0.014 * S, 0.056 * S],
                [sx * (L.rCup * 1.06), guardY - 0.018 * S, 0.026 * S],
                [sx * (L.rCup * 0.96), guardY - 0.042 * S, -0.034 * S],
                [sx * 0.024 * S, guardY - 0.008 * S, -0.058 * S]
            ];
            const sideRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, [0.009 * S, 0.011 * S, 0.010 * S, 0.009 * S], 16, 8), 0.10);
            animGroup.add(makeMesh(`swept_ring_${sx > 0 ? 'l' : 'r'}`, sideRingGeo, matBrass));
            sideRingGeo.dispose();
        }

        if (guardStyle === 'bell_basket') {
            for (const sx of [-1, 1]) {
                const ribPts = [
                    [sx * (L.rCup * 0.68), guardY + 0.012 * S - L.cupH * 0.88, 0.044 * S],
                    [sx * (L.rCup * 0.82), -0.026 * S, 0.068 * S],
                    [sx * 0.042 * S, gripRes.pommelBottomY + 0.068 * S, 0.056 * S],
                    [0, gripRes.pommelBottomY + 0.050 * S, 0.024 * S]
                ];
                const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, [0.009 * S, 0.011 * S, 0.010 * S, 0.009 * S], 16, 8), 0.10);
                animGroup.add(makeMesh(`basket_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matWoodDark));
                ribGeo.dispose();

                for (let k = 0; k < 2; k++) {
                    const stud = makeMesh(`basket_stud_${sx > 0 ? 'l' : 'r'}_${k}`, rivetGeo, matBrass);
                    stud.position.set(
                        sx * (k === 0 ? L.rCup * 0.80 : 0.052 * S),
                        k === 0 ? -0.018 * S : gripRes.pommelBottomY + 0.072 * S,
                        k === 0 ? 0.068 * S : 0.056 * S
                    );
                    animGroup.add(stud);
                }
            }
        }
    }

    // 4. Ricasso block, brass binding collars & Academy Guild Crest decals
    const ricassoY = guardY + 0.026 * S + L.ricassoH * 0.5;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ricassoThickX, L.ricassoH, L.ricassoW, 0.009 * S, 2, 2.5));
    const ricassoMesh = markNamedPart(makeMesh('rapier_ricasso', ricassoGeo, matWoodDark));
    ricassoMesh.position.set(0, ricassoY, 0);
    animGroup.add(ricassoMesh);
    ricassoGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ricassoThickX + 0.012 * S, 0.018 * S, L.ricassoW + 0.012 * S, 0.005 * S, 2, 2.4));
    for (const [idx, by] of [ricassoY - L.ricassoH * 0.38, ricassoY + L.ricassoH * 0.40].entries()) {
        const band = makeMesh(`ricasso_band_${idx}`, bandGeo, matBrass);
        band.position.set(0, by, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const crestMat = makeCanvasDecal('mat_rapier_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.woodDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.48);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.22, h * 0.48);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.wood;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DUEL', w * 0.5, h * 0.50, w * 0.64);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('rapier_crest_l', ricassoMesh, crestMat, [0.052 * S, 0.052 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('rapier_crest_r', ricassoMesh, crestMat, [0.052 * S, 0.052 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 5. Core pivot: faceted academy lacquer charm gem seated on guard bolster front
    const coreZ = 0.048 * S;
    const bezelGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.008 * S], [0.018 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const bezelMesh = makeMesh('rapier_core_bezel', bezelGeo, matBrass);
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(0, guardY + 0.006 * S, coreZ - 0.008 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, coreZ + 0.006 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    corePivot.add(makeMesh('rapier_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 6. Faceted hardwood diamond rapier blade, fuller inlays, practice wraps & safety tip button
    const bladeBaseY = ricassoY + L.ricassoH * 0.42;
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
        L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.22
    ), 0.14);
    const bladeMesh = markNamedPart(makeMesh('rapier_wooden_blade', bladeGeo, matWood));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const fullerLen = L.bladeLen * 0.46;
    const fullerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, fullerLen, 0.018 * S, 0.003 * S, 2, 2.3));
    for (const sx of [-1, 1]) {
        const fuller = makeMesh(`blade_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matWoodDark);
        fuller.position.set(sx * (L.bladeThickX * 0.42), bladeBaseY + fullerLen * 0.5 + 0.024 * S, 0);
        animGroup.add(fuller);
    }
    fullerGeo.dispose();

    const wrapGeo = makeRoundedBox(L.bladeThickX + 0.010 * S, 0.016 * S, L.bladeWBase * 0.96, 0.005 * S, 2, 2.4);
    for (const [idx, frac] of [0.06, 0.14].entries()) {
        const wrap = makeMesh(`blade_leather_wrap_${idx}`, wrapGeo, matLeather);
        wrap.position.set(0, bladeBaseY + L.bladeLen * frac, 0);
        animGroup.add(wrap);
    }
    wrapGeo.dispose();

    // Blunted leather training safety button at blade tip
    const tipBaseY = bladeBaseY + L.bladeLen - 0.022 * S;
    const tipFerruleGeo = makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.017 * S, 0.010 * S], [0.016 * S, 0.020 * S], [0, 0.020 * S]
    ], 14);
    const tipFerrule = makeMesh('rapier_tip_ferrule', tipFerruleGeo, matBrass);
    tipFerrule.position.set(0, tipBaseY, 0);
    animGroup.add(tipFerrule);
    tipFerruleGeo.dispose();

    const tipButtonGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.016 * S, 0], [L.rTip, 0.014 * S], [L.rTip * 0.96, 0.032 * S],
        [L.rTip * 0.62, 0.044 * S], [0, 0.048 * S]
    ], 16), 0.10);
    const tipButton = markNamedPart(makeMesh('rapier_safety_tip', tipButtonGeo, matLeather));
    tipButton.position.set(0, tipBaseY + 0.018 * S, 0);
    animGroup.add(tipButton);
    tipButtonGeo.dispose();

    rivetGeo.dispose();

    // 7. Optional skinned duelist ribbon tassel at pommel
    if (hasRibbonTassel) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const pommelRing = makeMesh('rapier_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.008 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.014 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('rapier_ribbon_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.142 * S, -0.016 * S]
        ], [0.014 * S, 0.022 * S, 0.007 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 8. Hardware sockets & analytical collider
    const tipTopY = tipBaseY + 0.066 * S;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}