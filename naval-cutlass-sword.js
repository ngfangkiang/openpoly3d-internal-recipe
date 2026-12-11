// Asset: naval_cutlass_sword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +Z edge)

export const meta = {
    id: 'naval_cutlass_sword',
    name: 'Naval Cutlass Sword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed', 'basket_guard', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'cutlass', 'naval', 'pirate', 'maritime', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'royal_brass', options: ['royal_brass', 'weathered_iron', 'corsair_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.94, step: 0.08 },
        bladeCurve: { type: 'number', group: 'proportion', default: 0.10, min: 0.04, max: 0.16, step: 0.03 },
        guardStyle: { type: 'select', group: 'structure', default: 'full_basket', options: ['knuckle_bow', 'half_basket', 'full_basket'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Navy Cutlass', values: { finish: 'royal_brass', accentColor: '', bladeLength: 0.78, bladeCurve: 0.10, guardStyle: 'full_basket', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Deckhand Short Saber', values: { finish: 'weathered_iron', accentColor: '', bladeLength: 0.62, bladeCurve: 0.05, guardStyle: 'knuckle_bow', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Admiral Heavy Cutlass', values: { finish: 'corsair_gold', accentColor: '', bladeLength: 0.94, bladeCurve: 0.15, guardStyle: 'full_basket', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ghost Ship Cutlass', values: { finish: 'weathered_iron', accentColor: '#00E5FF', bladeLength: 0.82, bladeCurve: 0.12, guardStyle: 'half_basket', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Privateer Boarding Blade', values: { finish: 'corsair_gold', accentColor: '#FF9E2C', bladeLength: 0.72, bladeCurve: 0.14, guardStyle: 'half_basket', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['flintlock_boarding_pistol', 'buccaneer_tricorne_hat', 'brass_naval_spyglass', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeCurvedPatch,
        makeRecessedPanel, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['royal_brass', 'weathered_iron', 'corsair_gold'], 'royal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.62, 0.94, 0.78);
    const bladeCurve = clamp(options.bladeCurve, 0.04, 0.16, 0.10);
    const guardStyle = pick(options.guardStyle, ['knuckle_bow', 'half_basket', 'full_basket'], 'full_basket');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, bladeCurve, guardStyle, nightMode, scale: S });

    const rarityMap = { weathered_iron: 'rare', royal_brass: 'epic', corsair_gold: 'legendary' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'epic'
    });

    const PALETTES = {
        royal_brass: { blade: '#C8D4E0', spine: '#363E4A', brass: '#D4A24C', grip: '#4E311E', lanyard: '#1E4C8A', glow: '#2FD8F5' },
        weathered_iron: { blade: '#9EAAB8', spine: '#282E36', brass: '#6D7682', grip: '#3A281E', lanyard: '#8C323B', glow: '#00E5FF' },
        corsair_gold: { blade: '#DCE5EE', spine: '#2C313B', brass: '#E2B24E', grip: '#5A2C22', lanyard: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.royal_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.235 * S,
        rGrip: 0.025 * S,
        bladeLen: bladeLength * S,
        curveZ: bladeCurve * S,
        bladeWBase: 0.098 * S,
        bladeWBelly: 0.132 * S,
        bladeThickX: 0.028 * S,
        spineThickX: 0.044 * S,
        ricassoW: 0.056 * S,
        ricassoH: 0.088 * S,
        ricassoD: 0.112 * S,
        rRivet: 0.010 * S,
        rRing: 0.021 * S,
        rBead: 0.014 * S,
        hasHalfBasket: guardStyle === 'half_basket' || guardStyle === 'full_basket',
        hasFullBasket: guardStyle === 'full_basket'
    });

    const matBlade = makeMat('mat_cutlass_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matSpine = makeMat('mat_cutlass_spine', 'metal_hardware', {
        color: pal.spine, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_cutlass_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_cutlass_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matLanyard = makeMat('mat_cutlass_lanyard', 'cloth_accent', {
        color: pal.lanyard, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_cutlass_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.royal_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cutlass_blade) matByName.mat_cutlass_blade.color.set(p.blade);
        if (matByName.mat_cutlass_spine) matByName.mat_cutlass_spine.color.set(p.spine);
        if (matByName.mat_cutlass_brass) matByName.mat_cutlass_brass.color.set(p.brass);
        if (matByName.mat_cutlass_grip) matByName.mat_cutlass_grip.color.set(p.grip);
        if (matByName.mat_cutlass_lanyard) matByName.mat_cutlass_lanyard.color.set(p.lanyard);
        if (matByName.mat_cutlass_gem) {
            matByName.mat_cutlass_gem.color.set(g);
            setDayEmissive(matByName.mat_cutlass_gem, g, 0.32);
            setNightEmissive(matByName.mat_cutlass_gem, g, 1.50);
        }
    });

    // 1. Ergonomic wrapped naval grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.018 * S;

    // 2. Saucer guard plate & stepped rim (asymmetric forward +Z hand cover)
    const guardPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const rx = 0.072 * S;
        const rz = Math.sin(a) >= 0 ? 0.118 * S : 0.078 * S;
        guardPts.push([Math.cos(a) * rx, Math.sin(a) * rz]);
    }
    const guardPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.022 * S, 0.008 * S, {
        axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.14);
    const guardPlate = markNamedPart(makeMesh('weapon_guard_plate', guardPlateGeo, matBrass));
    guardPlate.position.set(0, guardY, 0);
    animGroup.add(guardPlate);
    guardPlateGeo.dispose();

    const rimPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const rx = 0.064 * S;
        const rz = Math.sin(a) >= 0 ? 0.106 * S : 0.068 * S;
        rimPts.push([Math.cos(a) * rx, Math.sin(a) * rz]);
    }
    const guardRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimPts, 0.016 * S, 0.005 * S, {
        axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.12);
    const guardRim = makeMesh('weapon_guard_rim', guardRimGeo, matSpine);
    guardRim.position.set(0, guardY + 0.018 * S, 0);
    animGroup.add(guardRim);
    guardRimGeo.dispose();

    // 3. Swept -Z rear quillon scroll & brass finial
    const quillonGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, guardY, -0.058 * S],
        [0, guardY - 0.006 * S, -0.095 * S],
        [0, guardY - 0.032 * S, -0.118 * S],
        [0, guardY - 0.048 * S, -0.104 * S]
    ], [0.018 * S, 0.016 * S, 0.013 * S, 0.011 * S], 14, 10, {
        profile: 'strap', aspect: 0.55, normalHint: [0, 1, 0]
    }), 0.12);
    animGroup.add(markNamedPart(makeMesh('weapon_quillon_tail', quillonGeo, matBrass)));
    quillonGeo.dispose();

    const finialGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
    const finial = makeMesh('weapon_quillon_finial', finialGeo, matBrass);
    finial.position.set(0, guardY - 0.048 * S, -0.102 * S);
    animGroup.add(finial);
    finialGeo.dispose();

    // 4. Primary +Z Knuckle Bow anchoring guard plate to brass pommel
    const pommelAnchorY = gripRes.pommelBottomY + 0.022 * S;
    const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, guardY + 0.002 * S, 0.096 * S],
        [0, guardY - 0.048 * S, 0.128 * S],
        [0, -0.008 * S, 0.124 * S],
        [0, pommelAnchorY + 0.038 * S, 0.096 * S],
        [0, pommelAnchorY, 0.006 * S]
    ], [0.019 * S, 0.023 * S, 0.021 * S, 0.017 * S, 0.014 * S], 20, 10, {
        profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1]
    }), 0.14);
    animGroup.add(markNamedPart(makeMesh('weapon_knuckle_bow', bowGeo, matBrass)));
    bowGeo.dispose();

    // 5. Optional Naval Basket Shell & Cage Bars (guardStyle structure toggle)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    if (L.hasHalfBasket) {
        const shellGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.142 * S, 0.132 * S, 0.012 * S, 4.6 / S, 2.0 / S, {
            segX: 12, segY: 8, oval: 0.76
        }), 0.14);
        const basketShell = markNamedPart(makeMesh('weapon_basket_shell', shellGeo, matBrass));
        basketShell.position.set(0, guardY - 0.056 * S, 0.114 * S);
        animGroup.add(basketShell);
        shellGeo.dispose();

        const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.058 * S, 0.018 * S, 0.016 * S, 2, 2.5));
        const medallion = markNamedPart(makeMesh('weapon_basket_medallion', medGeo, matSpine));
        medallion.position.set(0, guardY - 0.052 * S, 0.124 * S);
        animGroup.add(medallion);
        medGeo.dispose();

        const basketCrestMat = makeCanvasDecal('mat_cutlass_anchor_crest', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
                bgColor: pal.spine, primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
            });
        }, { width: 256, height: 256, roughness: 0.28, metalness: 0.34, clipCircle: true });
        mountSurfaceDecal('weapon_basket_crest', medallion, basketCrestMat, [0.044 * S, 0.044 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const barGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                [sx * 0.054 * S, guardY - 0.002 * S, 0.022 * S],
                [sx * 0.068 * S, guardY - 0.052 * S, 0.066 * S],
                [sx * 0.046 * S, pommelAnchorY + 0.055 * S, 0.090 * S],
                [0, pommelAnchorY + 0.028 * S, 0.088 * S]
            ], [0.012 * S, 0.013 * S, 0.012 * S, 0.010 * S], 16, 8, {
                profile: 'round'
            }), 0.12);
            animGroup.add(makeMesh(`weapon_basket_bar_${sideTag}`, barGeo, matBrass));
            barGeo.dispose();
        }
    }

    if (L.hasFullBasket) {
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const strutGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                [sx * 0.064 * S, guardY - 0.046 * S, 0.068 * S],
                [sx * 0.054 * S, guardY - 0.095 * S, 0.096 * S],
                [0, guardY - 0.118 * S, 0.118 * S]
            ], [0.010 * S, 0.011 * S, 0.010 * S], 12, 8, { profile: 'round' }), 0.12);
            animGroup.add(makeMesh(`weapon_cage_strut_${sideTag}`, strutGeo, matBrass));
            strutGeo.dispose();

            const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.056 * S, 0.048 * S, 0.007 * S, 2, 2.5));
            const wing = makeMesh(`weapon_basket_wing_${sideTag}`, wingGeo, matSpine);
            wing.position.set(sx * 0.064 * S, guardY - 0.042 * S, 0.062 * S);
            wing.rotation.y = sx * 0.42;
            animGroup.add(wing);
            wingGeo.dispose();

            const bRiv = makeMesh(`weapon_basket_rivet_${sideTag}`, rivetGeo, matBlade);
            bRiv.position.set(sx * 0.052 * S, guardY - 0.022 * S, 0.108 * S);
            animGroup.add(bRiv);
        }
    }

    // 6. Chunky Sculpted Ricasso, Throat Collar & Recessed Side Bezels
    const ricassoY = guardY + 0.052 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ricassoW, L.ricassoH, L.ricassoD, 0.012 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matSpine));
    ricasso.position.set(0, ricassoY, 0.004 * S);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ricassoW * 1.14, 0.024 * S, L.ricassoD * 1.08, 0.008 * S, 2, 2.4));
    const collar = makeMesh('weapon_ricasso_collar', collarGeo, matBrass);
    collar.position.set(0, ricassoY + L.ricassoH * 0.46, 0.004 * S);
    animGroup.add(collar);
    collarGeo.dispose();

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.014 * S, L.ricassoH * 0.62, L.ricassoD * 0.64, 0.008 * S, 0.005 * S, 0.003 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        ));
        const bezel = makeMesh(`weapon_ricasso_bezel_${sideTag}`, bezelGeo, matBrass);
        bezel.position.set(sx * (L.ricassoW * 0.50 + 0.004 * S), ricassoY - 0.004 * S, 0.004 * S);
        animGroup.add(bezel);
        bezelGeo.dispose();

        for (const sz of [-1, 1]) {
            const riv = makeMesh(`weapon_ricasso_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.ricassoW * 0.56), ricassoY + L.ricassoH * 0.46, 0.004 * S + sz * (L.ricassoD * 0.36));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const ricassoCrestMat = makeCanvasDecal('mat_cutlass_ricasso_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.spine, primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.30, clipCircle: true });
    mountSurfaceDecal('weapon_ricasso_crest', ricasso, ricassoCrestMat, [0.044 * S, 0.044 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0085 * S, parent: animGroup
    });

    // 7. Localized Energy Core (core_pivot) mounted at guard-ricasso front bezel
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, ricassoY - 0.004 * S, L.ricassoD * 0.52], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreBezelGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 16);
    const coreBezel = makeMesh('weapon_core_bezel', coreBezelGeo, matBrass);
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 8. Curved Naval Cutlass Blade (+Y tip, +Z curved belly cutting edge, -Z forged spine)
    const bladeBaseY = ricassoY + L.ricassoH * 0.40;
    const len = L.bladeLen;
    const c = L.curveZ;
    const wB = L.bladeWBase;
    const wM = L.bladeWBelly;
    const tipZ = -c * 0.62;

    const bladePts = [
        [-wB * 0.44, 0],
        [wB * 0.56, 0],
        [wB * 0.60 - c * 0.14, len * 0.28],
        [wM * 0.66 - c * 0.34, len * 0.60],
        [wM * 0.52 - c * 0.56, len * 0.84],
        [tipZ, len],
        [-wB * 0.36 - c * 1.00, len * 0.83],
        [-wB * 0.46 - c * 0.72, len * 0.58],
        [-wB * 0.48 - c * 0.26, len * 0.28]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('weapon_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spinePts = [
        [-wB * 0.46, 0],
        [-wB * 0.20, 0],
        [-wB * 0.22 - c * 0.26, len * 0.28],
        [-wB * 0.20 - c * 0.72, len * 0.58],
        [-wB * 0.18 - c * 0.96, len * 0.79],
        [-wB * 0.38 - c * 0.99, len * 0.81],
        [-wB * 0.48 - c * 0.72, len * 0.58],
        [-wB * 0.50 - c * 0.26, len * 0.28]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, L.spineThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.14);
    const spineMesh = markNamedPart(makeMesh('weapon_blade_spine', spineGeo, matSpine));
    spineMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const bladeCheekX = L.bladeThickX * 0.5 + 0.009 * S;
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const fullerGeo = makeTaperedTube([
            [sx * bladeCheekX, bladeBaseY + len * 0.06, -wB * 0.04],
            [sx * bladeCheekX, bladeBaseY + len * 0.30, -wB * 0.04 - c * 0.22],
            [sx * bladeCheekX, bladeBaseY + len * 0.56, -wB * 0.02 - c * 0.56],
            [sx * bladeCheekX, bladeBaseY + len * 0.74, -wB * 0.04 - c * 0.76]
        ], [0.0055 * S, 0.0075 * S, 0.0065 * S, 0.0035 * S], 16, 8, { profile: 'round' });
        animGroup.add(makeMesh(`weapon_fuller_${sideTag}`, fullerGeo, matSpine));
        fullerGeo.dispose();

        const runeGeo = makeTaperedTube([
            [sx * (bladeCheekX + 0.002 * S), bladeBaseY + len * 0.10, wB * 0.16 - c * 0.04],
            [sx * (bladeCheekX + 0.002 * S), bladeBaseY + len * 0.28, wB * 0.18 - c * 0.16],
            [sx * (bladeCheekX + 0.002 * S), bladeBaseY + len * 0.44, wB * 0.18 - c * 0.32]
        ], [0.0035 * S, 0.0045 * S, 0.0030 * S], 10, 6, { profile: 'round' });
        animGroup.add(makeMesh(`weapon_rune_inlay_${sideTag}`, runeGeo, matGem, false));
        runeGeo.dispose();
    }

    // 9. Pommel Ring & Skinned Naval Wrist Lanyard Tassel (<= 0.15 m hang)
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.011 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(L.rBead, 8, 6);
    const lanyardBead = makeMesh('weapon_lanyard_bead', beadGeo, matBrass);
    lanyardBead.position.set(0, gripRes.pommelBottomY - 0.026 * S, 0);
    animGroup.add(lanyardBead);
    beadGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.026 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('weapon_tassel', [
        [0, 0, 0],
        [0.006 * S, -0.062 * S, -0.010 * S],
        [0.012 * S, -0.132 * S, -0.016 * S]
    ], [0.014 * S, 0.022 * S, 0.007 * S], matLanyard, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 10. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + len, tipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}