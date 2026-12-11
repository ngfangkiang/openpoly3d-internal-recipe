// Asset: harvest_russet_potato | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'harvest_russet_potato',
    name: 'Harvest Russet Potato',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['potato', 'vegetable', 'crop', 'harvest', 'food', 'farm', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'russet', options: ['russet', 'yukon_gold', 'red_bliss', 'purple_majesty'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasSprout: { type: 'boolean', group: 'structure', default: true },
        hasCompanionSpuds: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Harvest Russet Bundle',
            values: { variety: 'russet', accentColor: '', plumpness: 1.0, hasSprout: true, hasCompanionSpuds: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Single Bare Spud',
            values: { variety: 'russet', accentColor: '', plumpness: 0.85, hasSprout: false, hasCompanionSpuds: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Prize Harvest Platter',
            values: { variety: 'yukon_gold', accentColor: '#D4A24C', plumpness: 1.20, hasSprout: true, hasCompanionSpuds: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Moonlit Dew Harvest',
            values: { variety: 'purple_majesty', accentColor: '#FF9E2C', plumpness: 1.05, hasSprout: true, hasCompanionSpuds: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sprouting Red Bliss',
            values: { variety: 'red_bliss', accentColor: '#56A846', plumpness: 1.15, hasSprout: true, hasCompanionSpuds: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['rustic_harvest_carrot_bundle', 'artisan_sourdough_loaf', 'golden_butter_croissant', 'cozy_farm_wooden_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeSmoothBlob, makeRoundedBox, makeTaperedTube,
        makeLatheProfile, makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['russet', 'yukon_gold', 'red_bliss', 'purple_majesty'], 'russet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.80, 1.25, 1.0);
    const hasSprout = options.hasSprout !== undefined ? Boolean(options.hasSprout) : true;
    const hasCompanionSpuds = options.hasCompanionSpuds !== undefined ? Boolean(options.hasCompanionSpuds) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, plumpness, hasSprout, hasCompanionSpuds, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        russet: { skin: '#B58352', skinDark: '#7C522E', freckle: '#94653A', sprout: '#58A946', dew: '#FFE7A3', label: 'RUSSET' },
        yukon_gold: { skin: '#D9AE5B', skinDark: '#9A722C', freckle: '#C29342', sprout: '#67B84E', dew: '#FFF0B8', label: 'YUKON' },
        red_bliss: { skin: '#B84B47', skinDark: '#7A2A27', freckle: '#9E3834', sprout: '#52A447', dew: '#FFD4B8', label: 'RED BLISS' },
        purple_majesty: { skin: '#674E78', skinDark: '#3E2B4C', freckle: '#523B63', sprout: '#6BC26B', dew: '#E0C8FF', label: 'MAJESTY' }
    };
    const pal = PALETTES[variety] || PALETTES.russet;
    const glowHex = resolveHex(accentColor, '#FF9E2C');
    const sproutHex = resolveHex(accentColor && !nightMode ? accentColor : '', pal.sprout);

    const L = strictLayout({
        S,
        plumpness,
        hasSprout,
        hasCompanionSpuds,
        boardW: 0.44 * S,
        boardH: 0.032 * S,
        boardD: 0.32 * S,
        baseY: hasCompanionSpuds ? 0.032 * S : 0,
        rPotatoX: 0.135 * S,
        rPotatoY: 0.096 * S * plumpness,
        rPotatoZ: 0.102 * S,
        rBabyX: 0.068 * S,
        rBabyY: 0.052 * S * plumpness,
        rBabyZ: 0.056 * S,
        rEye: 0.015 * S,
        rDew: 0.011 * S,
        rRivet: 0.008 * S,
        heroX: hasCompanionSpuds ? -0.042 * S : 0,
        heroZ: hasCompanionSpuds ? 0.008 * S : 0
    });

    const matSkin = makeMat('mat_potato_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.78, metalness: 0.0, aoMode: 'warm',
        microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matEye = makeMat('mat_potato_eye', 'organic_skin', {
        color: pal.skinDark, roughness: 0.88, metalness: 0.0, aoMode: 'warm'
    });
    const matFreckle = makeMat('mat_potato_freckle', 'organic_skin', {
        color: pal.freckle, roughness: 0.82, metalness: 0.0, aoMode: 'warm'
    });
    const matSoil = makeMat('mat_soil_clod', 'stone_mineral', {
        color: '#4F3A2A', roughness: 0.90, metalness: 0.0, aoMode: 'warm'
    });
    const matSprout = makeMat('mat_sprout_leaf', 'cloth_accent', {
        color: sproutHex, roughness: 0.34, metalness: 0.02, aoMode: 'warm'
    });
    const matDew = makeMat('mat_dewdrop_gloss', 'emissive_core', {
        color: pal.dew, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matBoard = makeMat('mat_harvest_board', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matTwine = makeMat('mat_hemp_twine', 'secondary_trim', {
        color: '#C7A97B', roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
    });
    const matTagPaper = makeMat('mat_tag_card', 'secondary_trim', {
        color: '#F6E8CC', roughness: 0.82, metalness: 0.0
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });

    const matTagDecal = makeCanvasDecal('mat_harvest_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#7C522E';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#B58352';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.42, 42, 26, -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#58A946';
        ctx.beginPath();
        ctx.ellipse(w * 0.54, h * 0.26, 16, 8, -0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4A311D';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, w * 0.5, h * 0.76, w - 48);
    }, { width: 256, height: 192, roughness: 0.80, metalness: 0.0, transparent: true, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.russet;
        const gHex = rHex(applied.accentColor, '#FF9E2C');
        const spHex = rHex(applied.accentColor && !applied.nightMode ? applied.accentColor : '', p.sprout);
        if (matByName.mat_potato_skin) matByName.mat_potato_skin.color.set(p.skin);
        if (matByName.mat_potato_eye) matByName.mat_potato_eye.color.set(p.skinDark);
        if (matByName.mat_potato_freckle) matByName.mat_potato_freckle.color.set(p.freckle);
        if (matByName.mat_sprout_leaf) matByName.mat_sprout_leaf.color.set(spHex);
        if (matByName.mat_dewdrop_gloss) {
            matByName.mat_dewdrop_gloss.color.set(p.dew);
            setDayEmissive(matByName.mat_dewdrop_gloss, gHex, 0.0);
            setNightEmissive(matByName.mat_dewdrop_gloss, gHex, 1.35);
        }
    });

    const heroCenterY = L.baseY + L.rPotatoY * 0.88;
    const evalHeroSurface = (azDeg, elDeg, offset = 0) => {
        const az = (azDeg * Math.PI) / 180;
        const el = (elDeg * Math.PI) / 180;
        const ce = Math.cos(el);
        const nx = ce * Math.sin(az);
        const ny = Math.sin(el);
        const nz = ce * Math.cos(az);
        return [
            L.heroX + nx * (L.rPotatoX + offset),
            heroCenterY + ny * (L.rPotatoY + offset),
            L.heroZ + nz * (L.rPotatoZ + offset)
        ];
    };

    // Primary Hero Potato Tuber (dual-lobe organic silhouette)
    const heroMainGeo = makeSmoothBlob(1.0, {
        wSeg: 18, hSeg: 14, amp: 0.13, freq: 2.2,
        scaleX: L.rPotatoX, scaleY: L.rPotatoY, scaleZ: L.rPotatoZ, seed: 41
    });
    const heroMain = markNamedPart(makeMesh('potato_hero_body', heroMainGeo, matSkin));
    heroMain.position.set(L.heroX, heroCenterY, L.heroZ);
    heroMain.rotation.set(0.03, -0.14, 0.04);
    animGroup.add(heroMain);
    heroMainGeo.dispose();

    const heroLobeGeo = makeSmoothBlob(1.0, {
        wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.5,
        scaleX: L.rPotatoX * 0.68, scaleY: L.rPotatoY * 0.74, scaleZ: L.rPotatoZ * 0.72, seed: 73
    });
    const heroLobe = makeMesh('potato_hero_lobe', heroLobeGeo, matSkin);
    heroLobe.position.set(L.heroX + 0.046 * S, heroCenterY - 0.008 * S, L.heroZ - 0.012 * S);
    heroLobe.rotation.set(-0.04, 0.22, -0.05);
    animGroup.add(heroLobe);
    heroLobeGeo.dispose();

    // Sculpted Potato Eyes (front, sides, top, and back for 4-view detail)
    const eyeSpecs = [
        [24, 28, 1.05], [-38, 18, 0.95], [76, 8, 0.90], [-105, 22, 1.0],
        [145, 26, 0.92], [-152, -4, 0.88], [10, 62, 0.86]
    ];
    const eyeRingGeo = makeLatheProfile([
        [0, 0], [L.rEye * 0.55, 0], [L.rEye, L.rEye * 0.35],
        [L.rEye * 0.72, L.rEye * 0.65], [0, L.rEye * 0.42]
    ], 10);
    for (let i = 0; i < eyeSpecs.length; i++) {
        const [az, el, sc] = eyeSpecs[i];
        const pt = evalHeroSurface(az, el, -0.004 * S);
        const eyeMesh = makeMesh(`potato_eye_${i + 1}`, eyeRingGeo, matEye);
        eyeMesh.position.set(pt[0], pt[1], pt[2]);
        eyeMesh.lookAt(pt[0] + (pt[0] - L.heroX), pt[1] + (pt[1] - heroCenterY), pt[2] + (pt[2] - L.heroZ));
        eyeMesh.rotateX(Math.PI * 0.5);
        eyeMesh.scale.setScalar(sc);
        animGroup.add(eyeMesh);
    }
    eyeRingGeo.dispose();

    // Organic Skin Freckles / Lenticel Patches
    const freckleGeo = makeSmoothBlob(1.0, {
        wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.0,
        scaleX: 0.022 * S, scaleY: 0.007 * S, scaleZ: 0.016 * S, seed: 19
    });
    const freckleAngles = [[52, 42], [-66, 36], [122, 14], [-128, 44]];
    for (let i = 0; i < freckleAngles.length; i++) {
        const [az, el] = freckleAngles[i];
        const pt = evalHeroSurface(az, el, -0.003 * S);
        const patch = makeMesh(`potato_skin_patch_${i + 1}`, freckleGeo, matFreckle);
        patch.position.set(pt[0], pt[1], pt[2]);
        patch.lookAt(pt[0] + (pt[0] - L.heroX), pt[1] + (pt[1] - heroCenterY), pt[2] + (pt[2] - L.heroZ));
        patch.rotateX(Math.PI * 0.5);
        animGroup.add(patch);
    }
    freckleGeo.dispose();

    // Fine Earthy Root Tendrils & Loam Soil Crumbs at Base
    const rootConfigs = [
        [[-0.06, -0.05, 0.05], [-0.09, -0.075, 0.08], [-0.115, -0.082, 0.095]],
        [[0.07, -0.05, -0.04], [0.105, -0.074, -0.062], [0.128, -0.080, -0.078]],
        [[-0.02, -0.055, -0.06], [-0.035, -0.076, -0.095], [-0.042, -0.082, -0.115]]
    ];
    for (let i = 0; i < rootConfigs.length; i++) {
        const pts = rootConfigs[i].map(([rx, ry, rz]) => [
            L.heroX + rx * S,
            Math.max(L.baseY + 0.004 * S, heroCenterY + ry * S),
            L.heroZ + rz * S
        ]);
        const rootGeo = makeTaperedTube(pts, [0.0045 * S, 0.0028 * S, 0.0014 * S], 8, 6);
        animGroup.add(makeMesh(`potato_rootlet_${i + 1}`, rootGeo, matSoil));
        rootGeo.dispose();
    }

    // Localized Glossy Morning Dewdrops (soft glow in nightMode, <= 10% surface area)
    const dewGeo = new THREE.SphereGeometry(L.rDew, 8, 6);
    const dewSpecs = [[16, 56, 1.0], [-28, 48, 0.78]];
    for (let i = 0; i < dewSpecs.length; i++) {
        const [az, el, sc] = dewSpecs[i];
        const pt = evalHeroSurface(az, el, -0.002 * S);
        const dew = makeMesh(`potato_dewdrop_${i + 1}`, dewGeo, matDew, false);
        dew.position.set(pt[0], pt[1], pt[2]);
        dew.scale.set(sc, sc * 0.72, sc);
        animGroup.add(dew);
    }
    dewGeo.dispose();

    // Optional Fresh Curling Green Sprout
    if (hasSprout) {
        const anchor = evalHeroSurface(12, 74, -0.012 * S);
        const stemMainGeo = makeTaperedTube([
            anchor,
            [anchor[0] + 0.006 * S, anchor[1] + 0.042 * S, anchor[2] + 0.010 * S],
            [anchor[0] + 0.016 * S, anchor[1] + 0.082 * S, anchor[2] + 0.018 * S]
        ], [0.009 * S, 0.0065 * S, 0.004 * S], 10, 6);
        animGroup.add(markNamedPart(makeMesh('potato_sprout_stem_main', stemMainGeo, matSprout)));
        stemMainGeo.dispose();

        const stemSideGeo = makeTaperedTube([
            [anchor[0] + 0.004 * S, anchor[1] + 0.028 * S, anchor[2] + 0.006 * S],
            [anchor[0] - 0.018 * S, anchor[1] + 0.056 * S, anchor[2] - 0.008 * S],
            [anchor[0] - 0.032 * S, anchor[1] + 0.072 * S, anchor[2] - 0.014 * S]
        ], [0.006 * S, 0.0045 * S, 0.0028 * S], 8, 6);
        animGroup.add(makeMesh('potato_sprout_stem_side', stemSideGeo, matSprout));
        stemSideGeo.dispose();

        const leafGeo = makeCurvedPatch(0.046 * S, 0.068 * S, 0.006 * S, 0.014 * S, 0.018 * S, { segX: 6, segY: 6, oval: 0.92 });
        const leafDefs = [
            { pos: [anchor[0] + 0.028 * S, anchor[1] + 0.088 * S, anchor[2] + 0.026 * S], rot: [0.92, 0.45, -0.35], sc: 1.0 },
            { pos: [anchor[0] - 0.038 * S, anchor[1] + 0.078 * S, anchor[2] - 0.018 * S], rot: [0.85, -2.35, 0.25], sc: 0.86 },
            { pos: [anchor[0] + 0.008 * S, anchor[1] + 0.094 * S, anchor[2] - 0.008 * S], rot: [0.65, 2.55, -0.18], sc: 0.72 }
        ];
        for (let i = 0; i < leafDefs.length; i++) {
            const ld = leafDefs[i];
            const leaf = makeMesh(`potato_sprout_leaf_${i + 1}`, leafGeo, matSprout);
            leaf.position.set(ld.pos[0], ld.pos[1], ld.pos[2]);
            leaf.rotation.set(ld.rot[0], ld.rot[1], ld.rot[2]);
            leaf.scale.setScalar(ld.sc);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        const budGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.0, scaleY: 1.35, seed: 55 });
        const bud = makeMesh('potato_sprout_bud', budGeo, matSprout);
        bud.position.set(anchor[0] + 0.014 * S, anchor[1] + 0.086 * S, anchor[2] + 0.014 * S);
        animGroup.add(bud);
        budGeo.dispose();
    }

    // Optional Harvest Board, Companion Baby Spuds & Twine Market Tag
    if (hasCompanionSpuds) {
        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.010 * S, 2, 2.4));
        const boardMesh = markNamedPart(makeMesh('harvest_wood_board', boardGeo, matBoard));
        boardMesh.position.set(0, L.boardH * 0.5, 0);
        animGroup.add(boardMesh);
        boardGeo.dispose();

        // Corner Brass Studs on Board
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        const rxOff = L.boardW * 0.43;
        const rzOff = L.boardD * 0.41;
        let rIdx = 1;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const riv = makeMesh(`board_brass_rivet_${rIdx++}`, rivetGeo, matBrass);
                riv.position.set(sx * rxOff, L.boardH + 0.001 * S, sz * rzOff);
                riv.scale.set(1.0, 0.55, 1.0);
                animGroup.add(riv);
            }
        }
        rivetGeo.dispose();

        // Two Nestled Baby Companion Potatoes
        const babySpecs = [
            { pos: [0.125 * S, L.baseY + L.rBabyY * 0.84, 0.062 * S], rot: [0.06, 0.52, -0.05], sc: 1.0, seed: 88 },
            { pos: [0.102 * S, L.baseY + L.rBabyY * 0.78, -0.072 * S], rot: [-0.05, -0.68, 0.04], sc: 0.88, seed: 104 }
        ];
        const babyEyeGeo = new THREE.SphereGeometry(0.007 * S, 6, 5);
        for (let i = 0; i < babySpecs.length; i++) {
            const bs = babySpecs[i];
            const bGeo = makeSmoothBlob(1.0, {
                wSeg: 14, hSeg: 10, amp: 0.12, freq: 2.3,
                scaleX: L.rBabyX * bs.sc, scaleY: L.rBabyY * bs.sc, scaleZ: L.rBabyZ * bs.sc, seed: bs.seed
            });
            const baby = markNamedPart(makeMesh(`potato_baby_${i + 1}`, bGeo, matSkin));
            baby.position.set(bs.pos[0], bs.pos[1], bs.pos[2]);
            baby.rotation.set(bs.rot[0], bs.rot[1], bs.rot[2]);
            animGroup.add(baby);
            bGeo.dispose();

            for (const [ei, ex, ey, ez] of [[1, 0.025, 0.028, 0.022], [2, -0.028, 0.020, -0.018]]) {
                const bEye = makeMesh(`potato_baby_${i + 1}_eye_${ei}`, babyEyeGeo, matEye);
                bEye.position.set(bs.pos[0] + ex * S * bs.sc, bs.pos[1] + ey * S * bs.sc, bs.pos[2] + ez * S * bs.sc);
                animGroup.add(bEye);
            }
        }
        babyEyeGeo.dispose();

        // Rustic Market Tag + Brass Eyelet + Twine Cord + Botanical Decal
        const tagW = 0.098 * S;
        const tagH = 0.010 * S;
        const tagD = 0.068 * S;
        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.003 * S, 1, 2.4);
        const tagMesh = markNamedPart(makeMesh('harvest_market_tag', tagGeo, matTagPaper));
        tagMesh.position.set(-0.140 * S, L.baseY + tagH * 0.46, 0.102 * S);
        tagMesh.rotation.set(0, 0.24 + (rand() - 0.5) * 0.06, 0);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('harvest_market_tag_label', tagMesh, matTagDecal, [tagW * 0.88, tagD * 0.86], {
            face: '+y',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const eyeletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.008 * S, 0], [0.009 * S, 0.006 * S], [0, 0.006 * S]
        ], 10));
        const eyelet = makeMesh('harvest_tag_eyelet', eyeletGeo, matBrass);
        eyelet.position.set(-0.106 * S, L.baseY + tagH * 0.72, 0.088 * S);
        animGroup.add(eyelet);
        eyeletGeo.dispose();

        const twineGeo = makeTaperedTube([
            [-0.106 * S, L.baseY + tagH * 0.95, 0.088 * S],
            [-0.088 * S, L.baseY + 0.020 * S, 0.072 * S],
            [-0.072 * S, L.baseY + 0.022 * S, 0.056 * S]
        ], 0.004 * S, 8, 6);
        animGroup.add(makeMesh('harvest_tag_twine', twineGeo, matTwine));
        twineGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, heroCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_potato_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}