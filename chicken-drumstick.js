// Asset: chicken_drumstick | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi roasted chicken drumstick pickup with crispy crust blisters,
// twin-condyle bone handle, optional chef paper frill, rustic wooden platter, ramekin & herb garnish.

export const meta = {
    id: 'chicken_drumstick',
    name: 'Roasted Chicken Drumstick',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['food', 'chicken', 'drumstick', 'meat', 'culinary', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        glazeStyle: { type: 'select', group: 'style', default: 'honey_roast', options: ['honey_roast', 'crispy_fried', 'spicy_bbq'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        meatPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasPaperFrillAndPlatter: { type: 'boolean', group: 'structure', default: true },
        hasHerbGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Honey Roast Platter',
            values: { glazeStyle: 'honey_roast', accentColor: '', meatPlumpness: 1.0, hasPaperFrillAndPlatter: true, hasHerbGarnish: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Crispy Drumstick',
            values: { glazeStyle: 'crispy_fried', accentColor: '', meatPlumpness: 0.85, hasPaperFrillAndPlatter: false, hasHerbGarnish: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Jumbo Feast Drumstick',
            values: { glazeStyle: 'honey_roast', accentColor: '', meatPlumpness: 1.20, hasPaperFrillAndPlatter: true, hasHerbGarnish: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Sizzling Spicy BBQ',
            values: { glazeStyle: 'spicy_bbq', accentColor: '#FF6B2B', meatPlumpness: 1.05, hasPaperFrillAndPlatter: true, hasHerbGarnish: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Herbed Golden Fry',
            values: { glazeStyle: 'crispy_fried', accentColor: '', meatPlumpness: 1.12, hasPaperFrillAndPlatter: false, hasHerbGarnish: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['glazed_roast_ham', 'crispy_fried_chicken_bucket', 'tavern_wooden_platter', 'honey_butter_corn_cob'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeGroup, makeMat, makeMesh,
        makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const glazeStyle = pick(options.glazeStyle, ['honey_roast', 'crispy_fried', 'spicy_bbq'], 'honey_roast');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const meatPlumpness = clamp(options.meatPlumpness, 0.82, 1.22, 1.0);
    const hasPaperFrillAndPlatter = options.hasPaperFrillAndPlatter !== undefined ? Boolean(options.hasPaperFrillAndPlatter) : true;
    const hasHerbGarnish = options.hasHerbGarnish !== undefined ? Boolean(options.hasHerbGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ glazeStyle, accentColor, meatPlumpness, hasPaperFrillAndPlatter, hasHerbGarnish, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        honey_roast: { meat: '#B85C24', blister: '#C96D2E', glaze: '#D97B1E', char: '#542612', sauce: '#C4451E', ember: '#FF9E2C', meatRough: 0.42 },
        crispy_fried: { meat: '#D48A36', blister: '#E3A14A', glaze: '#E69B32', char: '#7A461C', sauce: '#D99B26', ember: '#FFB347', meatRough: 0.72 },
        spicy_bbq: { meat: '#8F2D18', blister: '#A83B1E', glaze: '#B82814', char: '#3B150C', sauce: '#9E1F14', ember: '#FF4E1B', meatRough: 0.28 }
    };
    const pal = PALETTES[glazeStyle] || PALETTES.honey_roast;
    const emberHex = resolveHex(accentColor, pal.ember);
    const sauceHex = resolveHex(accentColor, pal.sauce);

    const L = strictLayout({
        S,
        meatLen: 0.235 * S,
        rMeat: 0.082 * S * meatPlumpness,
        boneLen: 0.135 * S,
        rBone: 0.017 * S,
        rCondyle: 0.024 * S,
        platterW: 0.50 * S,
        platterD: 0.34 * S,
        platterH: 0.028 * S,
        rCup: 0.044 * S,
        cupH: 0.038 * S,
        rLemon: 0.036 * S,
        drumY: hasPaperFrillAndPlatter ? (0.028 * S + 0.072 * S * meatPlumpness) : (0.080 * S * meatPlumpness),
        drumZ: hasPaperFrillAndPlatter ? -0.028 * S : 0,
        drumYaw: hasPaperFrillAndPlatter ? -0.14 : -0.08,
        drumPitch: hasPaperFrillAndPlatter ? 0.09 : 0.05,
        centerY: hasPaperFrillAndPlatter ? (0.028 * S + 0.075 * S * meatPlumpness) : (0.082 * S * meatPlumpness)
    });

    const matMeat = makeMat('mat_drumstick_meat', 'organic_skin', {
        color: pal.meat, roughness: pal.meatRough, metalness: 0.02,
        clearcoat: glazeStyle === 'crispy_fried' ? 0.06 : 0.34, clearcoatRoughness: 0.24,
        aoMode: 'warm', aoBottom: 0.66, aoTop: 1.04, weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
    });
    const matBlister = makeMat('mat_drumstick_crust', 'organic_skin', {
        color: pal.blister, roughness: Math.min(0.84, pal.meatRough + 0.14), metalness: 0.01,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matGlaze = makeMat('mat_drumstick_glaze', 'primary_surface', {
        color: pal.glaze, roughness: 0.14, metalness: 0.04,
        clearcoat: 0.65, clearcoatRoughness: 0.12, aoMode: 'warm'
    });
    const matChar = makeMat('mat_drumstick_sear', 'secondary_trim', {
        color: pal.char, roughness: 0.84, metalness: 0.0
    });
    const matBone = makeMat('mat_drumstick_bone', 'organic_skin', {
        color: '#F4ECDC', roughness: 0.54, metalness: 0.0, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matPaper = makeMat('mat_paper_frill', 'cloth_accent', {
        color: '#FFF9F0', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTwine = makeMat('mat_frill_twine', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.78, metalness: 0.0
    });
    const matWood = makeMat('mat_platter_wood', 'wood_natural', {
        color: '#8D5B34', roughness: 0.74, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matHardware = makeMat('mat_platter_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCeramic = makeMat('mat_ramekin_ceramic', 'stone_mineral', {
        color: '#EFE8DC', roughness: 0.22, metalness: 0.04
    });
    const matSauce = makeMat('mat_dipping_sauce', 'primary_surface', {
        color: sauceHex, roughness: 0.12, metalness: 0.04, clearcoat: 0.70, clearcoatRoughness: 0.10
    });
    const matHerb = makeMat('mat_herb_garnish', 'cloth_accent', {
        color: '#3B8C4A', roughness: 0.68, metalness: 0.0
    });
    const matLemonRind = makeMat('mat_lemon_rind', 'organic_skin', {
        color: '#F2C53D', roughness: 0.48, metalness: 0.0, aoMode: 'warm'
    });
    const matLemonPulp = makeMat('mat_lemon_pulp', 'organic_skin', {
        color: '#FFF0A6', roughness: 0.24, metalness: 0.02
    });
    const matEmberSpice = makeMat('mat_spice_ember', 'emissive_core', {
        color: emberHex, roughness: 0.28, metalness: 0.04,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.35 : 0.08,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.08,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.glazeStyle] || PALETTES.honey_roast;
        const eHex = rHex(applied.accentColor, p.ember);
        const sHex = rHex(applied.accentColor, p.sauce);
        if (matByName.mat_drumstick_meat) {
            matByName.mat_drumstick_meat.color.set(p.meat);
            setBasePbr(matByName.mat_drumstick_meat, { roughness: p.meatRough });
        }
        if (matByName.mat_drumstick_crust) {
            matByName.mat_drumstick_crust.color.set(p.blister);
            setBasePbr(matByName.mat_drumstick_crust, { roughness: Math.min(0.84, p.meatRough + 0.14) });
        }
        if (matByName.mat_drumstick_glaze) matByName.mat_drumstick_glaze.color.set(p.glaze);
        if (matByName.mat_drumstick_sear) matByName.mat_drumstick_sear.color.set(p.char);
        if (matByName.mat_dipping_sauce) matByName.mat_dipping_sauce.color.set(sHex);
        if (matByName.mat_spice_ember) {
            matByName.mat_spice_ember.color.set(eHex);
            setDayEmissive(matByName.mat_spice_ember, eHex, 0.08);
            setNightEmissive(matByName.mat_spice_ember, eHex, 1.35);
        }
    });

    const evalMeatR = (t) => {
        const u = Math.max(0, Math.min(1, t));
        if (u <= 0.38) return L.rMeat * Math.pow(Math.sin((u / 0.38) * Math.PI * 0.5), 0.72);
        const v = (u - 0.38) / 0.62;
        return L.rMeat * (0.26 + 0.74 * Math.pow(Math.cos(v * Math.PI * 0.5), 1.35));
    };

    const drumstickGroup = makeGroup('drumstick_assembly');
    drumstickGroup.position.set(-0.015 * S, L.drumY, L.drumZ);
    drumstickGroup.rotation.set(0, L.drumYaw, L.drumPitch);
    animGroup.add(drumstickGroup);

    const meatStartX = -L.meatLen * 0.56;
    const meatEndX = meatStartX + L.meatLen;

    const meatProfile = [[0, 0]];
    for (let i = 1; i <= 12; i++) {
        const t = i / 13;
        meatProfile.push([evalMeatR(t), t * L.meatLen]);
    }
    meatProfile.push([L.rBone * 1.35, L.meatLen]);
    meatProfile.push([0, L.meatLen]);

    const meatGeo = makeLatheProfile(meatProfile, 20, [1.0, 1.0, 0.94]);
    const meatMesh = markNamedPart(makeMesh('drumstick_meat_body', meatGeo, matMeat));
    meatMesh.rotation.z = -Math.PI * 0.5;
    meatMesh.position.x = meatStartX;
    drumstickGroup.add(meatMesh);
    meatGeo.dispose();

    const blisterSpecs = [
        [0.24, 0.25, 0.028, 1.15, 0.78, 1.05],
        [0.36, 1.35, 0.032, 1.20, 0.74, 1.00],
        [0.48, 2.55, 0.029, 1.10, 0.76, 1.08],
        [0.32, 3.65, 0.030, 1.18, 0.75, 0.96],
        [0.54, 4.75, 0.026, 1.05, 0.78, 1.04],
        [0.66, 0.85, 0.022, 1.12, 0.72, 0.95]
    ];
    for (let i = 0; i < blisterSpecs.length; i++) {
        const [t, ang, rad, sx, sy, sz] = blisterSpecs[i];
        const rSurf = evalMeatR(t);
        const bGeo = makeSmoothBlob(rad * S * meatPlumpness, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + i * 17 });
        const bMesh = makeMesh(`drumstick_skin_blister_${i + 1}`, bGeo, matBlister);
        const embedR = rSurf - rad * S * 0.42;
        bMesh.position.set(meatStartX + t * L.meatLen, Math.sin(ang) * embedR, Math.cos(ang) * embedR * 0.94);
        bMesh.rotation.set((rand() - 0.5) * 0.22, (rand() - 0.5) * 0.22, (rand() - 0.5) * 0.18);
        drumstickGroup.add(bMesh);
        bGeo.dispose();
    }

    for (let i = 0; i < 3; i++) {
        const t = 0.26 + i * 0.18;
        const rSurf = evalMeatR(t);
        const xPos = meatStartX + t * L.meatLen;
        const arcPts = [];
        for (let k = 0; k <= 6; k++) {
            const a = -0.75 + (k / 6) * 1.50;
            const xArc = xPos + Math.sin(a * 1.2) * 0.008 * S;
            arcPts.push([xArc, Math.cos(a) * (rSurf + 0.002 * S), Math.sin(a) * (rSurf * 0.94 + 0.002 * S)]);
        }
        const searGeo = makeTaperedTube(arcPts, [0.0035 * S, 0.0065 * S, 0.0035 * S], 10, 6, { profile: 'strap' });
        drumstickGroup.add(makeMesh(`drumstick_sear_mark_${i + 1}`, searGeo, matChar));
        searGeo.dispose();
    }

    const glazeRibbonPts = [];
    for (let k = 0; k <= 8; k++) {
        const u = k / 8;
        const t = 0.16 + u * 0.62;
        const ang = 0.55 + Math.sin(u * Math.PI * 2.2) * 0.52;
        const rSurf = evalMeatR(t) + 0.0035 * S;
        glazeRibbonPts.push([meatStartX + t * L.meatLen, Math.cos(ang) * rSurf, Math.sin(ang) * rSurf * 0.94]);
    }
    const glazeGeo = makeTaperedTube(glazeRibbonPts, [0.004 * S, 0.008 * S, 0.005 * S, 0.007 * S, 0.0035 * S], 14, 6, { profile: 'ribbon' });
    drumstickGroup.add(markNamedPart(makeMesh('drumstick_glaze_drizzle', glazeGeo, matGlaze)));
    glazeGeo.dispose();

    const dropSpecs = [
        [0.34, 0.42, 0.011],
        [0.52, -0.58, 0.0095]
    ];
    for (let i = 0; i < dropSpecs.length; i++) {
        const [t, ang, rDrop] = dropSpecs[i];
        const rSurf = evalMeatR(t) - rDrop * S * 0.22;
        const dGeo = makeSmoothBlob(rDrop * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.35, scaleY: 0.85, scaleZ: 0.95, seed: 88 + i * 7 });
        const dMesh = makeMesh(`drumstick_glaze_drop_${i + 1}`, dGeo, matGlaze);
        dMesh.position.set(meatStartX + t * L.meatLen, Math.cos(ang) * rSurf, Math.sin(ang) * rSurf * 0.94);
        drumstickGroup.add(dMesh);
        dGeo.dispose();
    }

    const cuffGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rBone * 1.85, -0.012 * S], [L.rBone * 1.72, 0.008 * S],
        [L.rBone * 1.36, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const cuffMesh = makeMesh('drumstick_knuckle_collar', cuffGeo, matBlister);
    cuffMesh.rotation.z = -Math.PI * 0.5;
    cuffMesh.position.x = meatEndX - 0.010 * S;
    drumstickGroup.add(cuffMesh);
    cuffGeo.dispose();

    const boneStartX = meatEndX - 0.025 * S;
    const boneEndX = meatEndX + L.boneLen;
    const shaftLen = boneEndX - boneStartX;
    const boneGeo = makeLatheProfile([
        [0, 0], [L.rBone * 1.15, 0], [L.rBone * 0.92, shaftLen * 0.45],
        [L.rBone * 1.02, shaftLen * 0.82], [L.rBone * 1.24, shaftLen], [0, shaftLen]
    ], 14);
    const boneMesh = markNamedPart(makeMesh('drumstick_bone_shaft', boneGeo, matBone));
    boneMesh.rotation.z = -Math.PI * 0.5;
    boneMesh.position.x = boneStartX;
    drumstickGroup.add(boneMesh);
    boneGeo.dispose();

    const condyleGeo = makeSmoothBlob(L.rCondyle, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.08, scaleY: 0.92, scaleZ: 0.98, seed: 55 });
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const condyle = makeMesh(`drumstick_bone_condyle_${side}`, condyleGeo, matBone);
        condyle.position.set(boneEndX + 0.004 * S, 0, sgn * L.rCondyle * 0.66);
        drumstickGroup.add(condyle);
    }
    condyleGeo.dispose();

    const bridgeGeo = makeRoundedBox(L.rCondyle * 1.15, L.rCondyle * 1.25, L.rCondyle * 1.45, L.rCondyle * 0.42, 2, 2.3);
    const bridgeMesh = makeMesh('drumstick_bone_bridge', bridgeGeo, matBone);
    bridgeMesh.position.set(boneEndX - 0.002 * S, 0, 0);
    drumstickGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    if (hasPaperFrillAndPlatter) {
        const frillX = boneEndX - 0.028 * S;
        const frillCuffGeo = makeLatheProfile([
            [L.rBone * 0.95, 0], [L.rBone * 1.45, 0], [L.rBone * 2.15, 0.044 * S],
            [L.rBone * 1.92, 0.046 * S], [L.rBone * 1.12, 0.006 * S]
        ], 16);
        const frillCuff = markNamedPart(makeMesh('bone_paper_frill_cuff', frillCuffGeo, matPaper));
        frillCuff.rotation.z = -Math.PI * 0.5;
        frillCuff.position.x = frillX;
        drumstickGroup.add(frillCuff);
        frillCuffGeo.dispose();

        const petalGeo = makeRoundedBox(0.036 * S, 0.006 * S, 0.024 * S, 0.0025 * S, 1, 2.3);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const rPetal = L.rBone * 2.08;
            const petal = makeMesh(`bone_frill_petal_${i + 1}`, petalGeo, matPaper);
            petal.position.set(frillX + 0.042 * S, Math.cos(ang) * rPetal, Math.sin(ang) * rPetal);
            petal.rotation.set(ang, 0, 0.28);
            drumstickGroup.add(petal);
        }
        petalGeo.dispose();

        const twineGeo = makeLatheProfile([
            [L.rBone * 1.22, 0], [L.rBone * 1.56, 0.002 * S],
            [L.rBone * 1.56, 0.011 * S], [L.rBone * 1.22, 0.013 * S]
        ], 14);
        const twineMesh = makeMesh('bone_frill_band', twineGeo, matTwine);
        twineMesh.rotation.z = -Math.PI * 0.5;
        twineMesh.position.x = frillX - 0.002 * S;
        drumstickGroup.add(twineMesh);
        twineGeo.dispose();

        const platterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.platterW, L.platterH, L.platterD, L.platterH * 0.42, 2, 2.35));
        const platterMesh = markNamedPart(makeMesh('platter_wood_board', platterGeo, matWood));
        platterMesh.position.set(0, L.platterH * 0.5, 0);
        animGroup.add(platterMesh);
        platterGeo.dispose();

        const rimPts = [];
        for (let k = 0; k < 24; k++) {
            const a = (k / 24) * Math.PI * 2;
            const cx = Math.cos(a);
            const sz = Math.sin(a);
            const sx = Math.sign(cx) * Math.pow(Math.abs(cx), 0.72) * (L.platterW * 0.465);
            const tz = Math.sign(sz) * Math.pow(Math.abs(sz), 0.72) * (L.platterD * 0.455);
            rimPts.push([sx, L.platterH + 0.002 * S, tz]);
        }
        const rimGeo = makeTaperedTube(rimPts, 0.009 * S, 28, 6, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
        animGroup.add(makeMesh('platter_raised_rim', rimGeo, matWood));
        rimGeo.dispose();

        for (const [side, sgn] of [['l', -1], ['r', 1]]) {
            const hx = sgn * (L.platterW * 0.5 - 0.006 * S);
            const hPts = [
                [hx, L.platterH * 0.52, -0.052 * S],
                [hx + sgn * 0.028 * S, L.platterH * 0.58, -0.036 * S],
                [hx + sgn * 0.032 * S, L.platterH * 0.60, 0],
                [hx + sgn * 0.028 * S, L.platterH * 0.58, 0.036 * S],
                [hx, L.platterH * 0.52, 0.052 * S]
            ];
            const hGeo = makeTaperedTube(hPts, 0.0075 * S, 12, 6, { profile: 'round' });
            animGroup.add(makeMesh(`platter_handle_${side}`, hGeo, matHardware));
            hGeo.dispose();
        }

        const brandDecalMat = makeCanvasDecal('mat_platter_brand', (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = '#5B3418';
            ctx.lineWidth = w * 0.045;
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = '#5B3418';
            ctx.font = `bold ${Math.round(w * 0.22)}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('ROAST', w * 0.5, h * 0.44, w * 0.68);
            ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
            ctx.fillText('HOUSE', w * 0.5, h * 0.66, w * 0.60);
        }, { size: 256, clipCircle: true, roughness: 0.80, metalness: 0.0 });
        mountSurfaceDecal('platter_brand_stamp', platterMesh, brandDecalMat, [0.068 * S, 0.068 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0.165 * S, -0.095 * S]
        });

        const cupX = -0.155 * S;
        const cupZ = 0.095 * S;
        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCup * 0.80, 0], [L.rCup, L.cupH * 0.86],
            [L.rCup * 1.04, L.cupH], [L.rCup * 0.84, L.cupH],
            [L.rCup * 0.78, L.cupH * 0.25], [0, L.cupH * 0.25]
        ], 18));
        const cupMesh = markNamedPart(makeMesh('sauce_ramekin_cup', cupGeo, matCeramic));
        cupMesh.position.set(cupX, L.platterH - 0.005 * S, cupZ);
        animGroup.add(cupMesh);
        cupGeo.dispose();

        const dipGeo = makeLatheProfile([
            [0, L.cupH * 0.22], [L.rCup * 0.82, L.cupH * 0.22],
            [L.rCup * 0.85, L.cupH * 0.84], [L.rCup * 0.36, L.cupH * 0.90], [0, L.cupH * 0.93]
        ], 16);
        const dipMesh = makeMesh('sauce_ramekin_dip', dipGeo, matSauce);
        dipMesh.position.set(cupX, L.platterH - 0.005 * S, cupZ);
        animGroup.add(dipMesh);
        dipGeo.dispose();

        const lemonGroup = makeGroup('lemon_wedge_group');
        lemonGroup.position.set(0.065 * S, L.platterH + 0.006 * S, 0.102 * S);
        lemonGroup.rotation.set(0.18, 0.42, -0.12);
        animGroup.add(lemonGroup);

        const rindGeo = makeSmoothBlob(L.rLemon, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.28, scaleY: 0.56, scaleZ: 0.62, seed: 91 });
        lemonGroup.add(makeMesh('lemon_wedge_rind', rindGeo, matLemonRind));
        rindGeo.dispose();

        const pulpGeo = makeRoundedBox(L.rLemon * 1.75, L.rLemon * 0.42, L.rLemon * 0.72, L.rLemon * 0.16, 1, 2.3);
        const pulpMesh = makeMesh('lemon_wedge_pulp', pulpGeo, matLemonPulp);
        pulpMesh.position.set(0, L.rLemon * 0.24, 0);
        lemonGroup.add(pulpMesh);
        pulpGeo.dispose();
    }

    if (hasHerbGarnish) {
        const leafGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.55, scaleY: 0.28, scaleZ: 0.85, seed: 44 });
        const herbAnchors = [
            [0.32, 0.18, 0.35, 0.22],
            [0.44, -0.35, -0.25, 0.45],
            [0.56, 0.24, 0.40, -0.30]
        ];
        for (let i = 0; i < herbAnchors.length; i++) {
            const [t, ang, ry, rz] = herbAnchors[i];
            const rSurf = evalMeatR(t) + 0.002 * S;
            const leaf = makeMesh(`herb_leaf_${i + 1}`, leafGeo, matHerb);
            leaf.position.set(meatStartX + t * L.meatLen, Math.cos(ang) * rSurf, Math.sin(ang) * rSurf * 0.94);
            leaf.rotation.set(ang * 0.6, ry, rz);
            drumstickGroup.add(leaf);
        }
        leafGeo.dispose();

        const sprigPts = [
            [meatStartX + 0.26 * L.meatLen, evalMeatR(0.26) + 0.004 * S, -0.012 * S],
            [meatStartX + 0.42 * L.meatLen, evalMeatR(0.42) + 0.006 * S, 0.006 * S],
            [meatStartX + 0.60 * L.meatLen, evalMeatR(0.60) + 0.005 * S, 0.016 * S]
        ];
        const sprigGeo = makeTaperedTube(sprigPts, [0.0028 * S, 0.0032 * S, 0.0022 * S], 10, 5, { profile: 'round' });
        drumstickGroup.add(makeMesh('rosemary_sprig_stem', sprigGeo, matHerb));
        sprigGeo.dispose();

        const speckGeo = new THREE.SphereGeometry(0.0048 * S, 6, 6);
        const speckCoords = [
            [0.22, -0.45], [0.38, 0.52], [0.50, -0.15], [0.64, 0.40]
        ];
        for (let i = 0; i < speckCoords.length; i++) {
            const [t, ang] = speckCoords[i];
            const rSurf = evalMeatR(t) + 0.0015 * S;
            const speck = makeMesh(`spice_ember_flake_${i + 1}`, speckGeo, matEmberSpice);
            speck.position.set(meatStartX + t * L.meatLen, Math.cos(ang) * rSurf, Math.sin(ang) * rSurf * 0.94);
            speck.scale.set(1.2, 0.55, 0.9);
            drumstickGroup.add(speck);
        }
        speckGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_drumstick_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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