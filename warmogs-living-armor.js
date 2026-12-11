// Asset: warmogs_living_armor | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Living organic-plated heroic cuirass with pulsing emerald vitality heart core, gnarled vines & dorsal spine.

export const meta = {
    id: 'warmogs_living_armor',
    name: "Warmog's Living Armor",
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equip_armor_relic', 'vitality_regeneration'],
    sceneTags: ['armor', 'cuirass', 'living_armor', 'warmog', 'loot', 'pickup', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_heart', options: ['emerald_heart', 'crimson_titan', 'runic_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pauldronBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        hasLivingVines: { type: 'boolean', group: 'structure', default: true },
        hasVitalityRing: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: "Warmog's Living Heart",
            values: { colorway: 'emerald_heart', accentColor: '', pauldronBulk: 1.0, hasLivingVines: true, hasVitalityRing: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stripped Scout Cuirass',
            values: { colorway: 'emerald_heart', accentColor: '', pauldronBulk: 0.75, hasLivingVines: false, hasVitalityRing: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Overgrown Titan Plate',
            values: { colorway: 'emerald_heart', accentColor: '', pauldronBulk: 1.3, hasLivingVines: true, hasVitalityRing: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Awakened Vitality Night',
            values: { colorway: 'runic_obsidian', accentColor: '#00E5FF', pauldronBulk: 1.1, hasLivingVines: true, hasVitalityRing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Crimson Warlord Plate',
            values: { colorway: 'crimson_titan', accentColor: '#FF9E2C', pauldronBulk: 1.15, hasLivingVines: false, hasVitalityRing: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_aegis_greatsword', 'golden_elixir_flask', 'paladin_helm', 'aegis_kite_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, mountPivotAtLocal, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        createHumanoidTorsoSpec, makeConformedGarmentShell, inferPropVfxRoleProfile,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_heart', 'crimson_titan', 'runic_obsidian'], 'emerald_heart');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pauldronBulk = clamp(options.pauldronBulk, 0.75, 1.3, 1.0);
    const hasLivingVines = options.hasLivingVines !== undefined ? Boolean(options.hasLivingVines) : true;
    const hasVitalityRing = options.hasVitalityRing !== undefined ? Boolean(options.hasVitalityRing) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pauldronBulk, hasLivingVines, hasVitalityRing, nightMode, scale: S });

    const PALETTES = {
        emerald_heart: { plate: '#2F6F54', plateAlt: '#245240', trim: '#D4A24C', liner: '#4B3221', vine: '#3B7A3E', stone: '#4B525C', core: '#22FF88' },
        crimson_titan: { plate: '#7A2834', plateAlt: '#561C26', trim: '#E0AC4F', liner: '#3E2720', vine: '#6E3B2E', stone: '#4A464C', core: '#FF9E2C' },
        runic_obsidian: { plate: '#363D49', plateAlt: '#252A34', trim: '#B8C4D0', liner: '#2D2730', vine: '#2C5E5A', stone: '#323740', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_heart;
    const coreHex = resolveHex(accentColor, pal.core);

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'legendary'
    });

    const torsoH = 0.42 * S;
    const torsoBaseY = 0.088 * S;
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH,
        buildWidth: 1.12,
        chestRx: 0.168 * S,
        chestRz: 0.122 * S,
        waistTuck: 0.74,
        hipFlare: 0.94,
        lordosisArch: 0.014 * S
    });

    const chestSlice = torsoSpec.evalAtY(torsoH * 0.64);
    const waistSlice = torsoSpec.evalAtY(torsoH * 0.24);
    const neckSlice = torsoSpec.evalAtY(torsoH * 0.96);

    const L = strictLayout({
        S,
        torsoH,
        torsoBaseY,
        rBase: 0.148 * S,
        baseH: 0.044 * S,
        postH: 0.16 * S,
        heartY: torsoBaseY + torsoH * 0.64,
        heartZ: chestSlice.cz + chestSlice.rz + 0.040 * S,
        rHeart: 0.050 * S,
        beltY: torsoBaseY + torsoH * 0.24,
        waistRx: waistSlice.rx,
        waistRz: waistSlice.rz,
        waistCz: waistSlice.cz,
        chestRx: chestSlice.rx,
        chestRz: chestSlice.rz,
        chestCz: chestSlice.cz,
        rNeck: Math.max(neckSlice.rx, neckSlice.rz) + 0.018 * S,
        neckY: torsoBaseY + torsoH * 0.94,
        pauldronW: 0.148 * S * pauldronBulk,
        pauldronH: 0.142 * S * pauldronBulk,
        pauldronX: chestSlice.rx + 0.032 * S,
        pauldronY: torsoBaseY + torsoH * 0.78,
        rRing: Math.max(chestSlice.rx + 0.125 * S * pauldronBulk, 0.285 * S) + 0.038 * S,
        rRivet: 0.0085 * S,
        weatherStrength: roleProfile.weatheringPreset === 'worn' ? 0.4 : 0.22
    });

    const matPlate = makeMat('mat_armor_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.44, metalness: 0.40, hdrMetalness: 0.74,
        microKind: 'scales', weathering: 'subtle', aoMode: 'warm'
    });
    const matPlateAlt = makeMat('mat_armor_plate_alt', 'secondary_trim', {
        color: pal.plateAlt, roughness: 0.50, metalness: 0.34, hdrMetalness: 0.64,
        microKind: 'panel_lines', weathering: 'subtle', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_armor_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: 'subtle'
    });
    const matLiner = makeMat('mat_armor_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.78, metalness: 0.04,
        microKind: 'leather', aoMode: 'warm'
    });
    const matVine = makeMat('mat_living_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.84, metalness: 0.02,
        microKind: 'bark', aoMode: 'warm'
    });
    const matStone = makeMat('mat_relic_base', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        microKind: 'stone', aoMode: 'cool'
    });
    const matCore = makeMat('mat_heart_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_warmog_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#23362D';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.lineTo(cx + r * 0.34, cy - r * 0.04);
        ctx.lineTo(cx, cy + r * 0.54);
        ctx.lineTo(cx - r * 0.34, cy - r * 0.04);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.32);
        ctx.lineTo(cx, cy + r * 0.34);
        ctx.moveTo(cx - r * 0.18, cy - r * 0.02);
        ctx.lineTo(cx + r * 0.18, cy - r * 0.02);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.30, metalness: 0.20,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.70, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_heart;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_armor_plate) matByName.mat_armor_plate.color.set(p.plate);
        if (matByName.mat_armor_plate_alt) matByName.mat_armor_plate_alt.color.set(p.plateAlt);
        if (matByName.mat_armor_trim) matByName.mat_armor_trim.color.set(p.trim);
        if (matByName.mat_armor_liner) matByName.mat_armor_liner.color.set(p.liner);
        if (matByName.mat_living_vine) matByName.mat_living_vine.color.set(p.vine);
        if (matByName.mat_relic_base) matByName.mat_relic_base.color.set(p.stone);
        if (matByName.mat_heart_core) {
            matByName.mat_heart_core.color.set(c);
            setDayEmissive(matByName.mat_heart_core, c, 0.38);
            setNightEmissive(matByName.mat_heart_core, c, 1.65);
        }
        if (matByName.mat_warmog_crest_decal) {
            setDayEmissive(matByName.mat_warmog_crest_decal, c, 0.12);
            setNightEmissive(matByName.mat_warmog_crest_decal, c, 0.70);
        }
    });

    // 1. Grounded Forged Relic Plinth & Internal Support Post
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase * 0.96, L.baseH * 0.45],
        [L.rBase * 0.80, L.baseH * 0.85], [L.rBase * 0.66, L.baseH], [0, L.baseH]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('relic_plinth_base', plinthGeo, matStone)));
    plinthGeo.dispose();

    const plinthRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH * 0.72], [L.rBase * 0.86, L.baseH * 0.72],
        [L.rBase * 0.88, L.baseH * 0.96], [L.rBase * 0.62, L.baseH + 0.008 * S], [0, L.baseH + 0.008 * S]
    ], 18));
    animGroup.add(makeMesh('relic_plinth_collar', plinthRingGeo, matTrim));
    plinthRingGeo.dispose();

    const postGeo = makeLatheProfile([
        [0, L.baseH * 0.5], [0.032 * S, L.baseH * 0.5],
        [0.024 * S, L.baseH + L.postH], [0, L.baseH + L.postH]
    ], 12);
    animGroup.add(makeMesh('relic_stand_post', postGeo, matLiner));
    postGeo.dispose();

    // 2. Inner Leather Under-Cuirass & Primary Conformed Armor Breastplate
    const linerGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 16, radialSeg: 18, smoothCapNormals: true });
    const linerMesh = markNamedPart(makeMesh('cuirass_inner_liner', linerGeo, matLiner));
    linerMesh.position.set(0, L.torsoBaseY, 0);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, torsoH * 0.16, torsoH * 0.95, {
        segY: 14, segA: 22, clearance: 0.012 * S, thickness: 0.016 * S, hemFlare: 0.010 * S, isArmorPlate: true
    }));
    const cuirassMesh = markNamedPart(makeMesh('warmog_cuirass_shell', cuirassGeo, matPlate));
    cuirassMesh.position.set(0, L.torsoBaseY, 0);
    animGroup.add(cuirassMesh);
    cuirassGeo.dispose();

    // Layered Abdominal Lamellar Ribs (Lower Chest)
    for (let i = 0; i < 2; i++) {
        const y0 = torsoH * (0.28 + i * 0.11);
        const y1 = y0 + torsoH * 0.085;
        const ribGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, y0, y1, {
            segY: 6, segA: 20, clearance: 0.008 * S, thickness: 0.010 * S, hemFlare: 0.006 * S, isTrimBand: true
        }));
        const ribMesh = makeMesh(`cuirass_lamellar_rib_${i + 1}`, ribGeo, matPlateAlt);
        ribMesh.position.set(0, L.torsoBaseY, 0);
        animGroup.add(ribMesh);
        ribGeo.dispose();
    }

    // 3. Sculpted Flared Gorget Collar
    const gorgetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rNeck * 0.88, 0], [L.rNeck * 1.18, 0.018 * S],
        [L.rNeck * 1.24, 0.056 * S], [L.rNeck * 1.02, 0.068 * S],
        [L.rNeck * 0.86, 0.048 * S], [0, 0.012 * S]
    ], 18));
    const gorgetMesh = markNamedPart(makeMesh('cuirass_gorget_collar', gorgetGeo, matTrim));
    gorgetMesh.position.set(0, L.neckY - 0.012 * S, L.chestCz * 0.4);
    animGroup.add(gorgetMesh);
    gorgetGeo.dispose();

    // 4. Heavy Waist Belt, Buckled Medallion & Overlapping Tasset Plates
    const beltOuter = torsoSpec.evalOuterAtY(torsoH * 0.22, 0.006 * S);
    const beltGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, torsoH * 0.16, torsoH * 0.28, {
        segY: 5, segA: 20, clearance: 0.006 * S, thickness: 0.012 * S, overOuterGarment: true
    }));
    const beltMesh = markNamedPart(makeMesh('cuirass_waist_belt', beltGeo, matLiner));
    beltMesh.position.set(0, L.torsoBaseY, 0);
    animGroup.add(beltMesh);
    beltGeo.dispose();

    const medallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.078 * S, 0.022 * S, 0.010 * S, { segments: 2, smoothness: 2.5, flatZ: true }));
    const medallionMesh = markNamedPart(makeMesh('belt_crest_medallion', medallionGeo, matTrim));
    medallionMesh.position.set(0, L.beltY, beltOuter.cz + beltOuter.rz + 0.010 * S);
    animGroup.add(medallionMesh);
    medallionGeo.dispose();

    mountSurfaceDecal('warmog_crest_decal', medallionMesh, matCrestDecal, [0.056 * S, 0.056 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Rear Belt Clasp (Back-3/4 polish)
    const rearClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.020 * S, 0.008 * S, 2, 2.5));
    const rearClasp = makeMesh('belt_rear_clasp', rearClaspGeo, matTrim);
    rearClasp.position.set(0, L.beltY, beltOuter.cz - beltOuter.rz - 0.008 * S);
    animGroup.add(rearClasp);
    rearClaspGeo.dispose();

    // Tassets (Front, Left, Right, Back)
    const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.118 * S, 0.122 * S, 0.015 * S, 0.020 * S, 0.012 * S, { segX: 8, segY: 6, oval: 0.25 }));
    const tassetTrimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.102 * S, 0.022 * S, 0.018 * S, 0.018 * S, 0.004 * S, { segX: 8, segY: 3 }));
    const tassetConfigs = [
        { tag: 'front', pos: [0, L.beltY - 0.068 * S, beltOuter.cz + beltOuter.rz + 0.014 * S], rot: [-0.14, 0, 0] },
        { tag: 'back', pos: [0, L.beltY - 0.068 * S, beltOuter.cz - beltOuter.rz - 0.014 * S], rot: [-0.14, Math.PI, 0] },
        { tag: 'l', pos: [beltOuter.rx + 0.014 * S, L.beltY - 0.064 * S, beltOuter.cz], rot: [-0.16, Math.PI * 0.5, 0] },
        { tag: 'r', pos: [-(beltOuter.rx + 0.014 * S), L.beltY - 0.064 * S, beltOuter.cz], rot: [-0.16, -Math.PI * 0.5, 0] }
    ];
    for (const tc of tassetConfigs) {
        const tm = makeMesh(`tasset_plate_${tc.tag}`, tassetGeo, matPlate);
        tm.position.set(tc.pos[0], tc.pos[1], tc.pos[2]);
        tm.rotation.set(tc.rot[0], tc.rot[1], tc.rot[2]);
        const trimBand = makeMesh(`tasset_trim_${tc.tag}`, tassetTrimGeo, matTrim);
        trimBand.position.set(0, -0.044 * S, 0.005 * S);
        tm.add(trimBand);
        animGroup.add(tm);
    }
    tassetGeo.dispose();
    tassetTrimGeo.dispose();

    // 5. Sculpted Layered Shoulder Pauldrons (With Asymmetric Hero Crest on Left)
    const pauldronOuterGeo = bakeConvexEdgeHighlight(makeCurvedPatch(L.pauldronW, L.pauldronH, 0.018 * S, 0.036 * S, 0.030 * S, { segX: 10, segY: 8, oval: 0.30 }));
    const pauldronInnerGeo = bakeConvexEdgeHighlight(makeCurvedPatch(L.pauldronW * 0.84, L.pauldronH * 0.72, 0.016 * S, 0.028 * S, 0.022 * S, { segX: 8, segY: 6, oval: 0.25 }));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pGroup = markNamedPart(makeMesh(`pauldron_main_${tag}`, pauldronOuterGeo, matPlate));
        pGroup.position.set(sgn * L.pauldronX, L.pauldronY, L.chestCz + 0.006 * S);
        pGroup.rotation.set(0.06, sgn * Math.PI * 0.5, -sgn * 0.36);

        const pSub = makeMesh(`pauldron_lower_tier_${tag}`, pauldronInnerGeo, matPlateAlt);
        pSub.position.set(0, -L.pauldronH * 0.36, -0.010 * S);
        pSub.rotation.set(0.14, 0, 0);
        pGroup.add(pSub);

        const pRidge = makeMesh(`pauldron_ridge_${tag}`, makeRoundedBox(0.024 * S, L.pauldronH * 0.92, 0.026 * S, 0.008 * S, 2, 2.5), matTrim);
        pRidge.position.set(0, 0.006 * S, 0.010 * S);
        pGroup.add(pRidge);

        for (let r = -1; r <= 1; r++) {
            const rv = makeMesh(`pauldron_rivet_${tag}_${r + 2}`, rivetGeo, matTrim);
            rv.position.set(r * L.pauldronW * 0.30, -L.pauldronH * 0.28, 0.006 * S);
            pGroup.add(rv);
        }

        // Hero asymmetry: taller organic horn-crest on left pauldron, twin notch clasp on right
        if (idx === 0) {
            const crestPts = [[0, L.pauldronH * 0.25, 0.012 * S], [0, L.pauldronH * 0.56, 0.032 * S], [0, L.pauldronH * 0.78, 0.014 * S]];
            const crestGeo = makeTaperedTube(crestPts, [0.020 * S, 0.014 * S, 0.005 * S], 10, 8);
            pGroup.add(makeMesh('pauldron_l_living_horn', crestGeo, matTrim));
            crestGeo.dispose();
        } else {
            const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.5));
            const clasp = makeMesh('pauldron_r_battle_clasp', claspGeo, matTrim);
            clasp.position.set(0.024 * S, L.pauldronH * 0.16, 0.014 * S);
            clasp.rotation.set(0, 0, 0.22);
            pGroup.add(clasp);
            claspGeo.dispose();
        }

        animGroup.add(pGroup);
    }
    pauldronOuterGeo.dispose();
    pauldronInnerGeo.dispose();

    // 6. Dorsal Vertebral Spine & Scapula Plates (Back-3/4 & Top-Down Detail)
    for (let i = 0; i < 5; i++) {
        const frac = 0.34 + i * 0.12;
        const sl = torsoSpec.evalOuterAtY(torsoH * frac, 0.005 * S);
        const vW = (0.048 - i * 0.003) * S;
        const vGeo = bakeConvexEdgeHighlight(makeRoundedBox(vW, 0.036 * S, 0.028 * S, 0.008 * S, 2, 2.4));
        const vMesh = makeMesh(`dorsal_spine_plate_${i + 1}`, vGeo, i % 2 === 0 ? matTrim : matPlateAlt);
        vMesh.position.set(0, L.torsoBaseY + torsoH * frac, sl.cz - sl.rz - 0.006 * S);
        vMesh.rotation.set(0.18, 0, 0);
        animGroup.add(vMesh);
        vGeo.dispose();
    }
    const scapGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.105 * S, 0.014 * S, 0.016 * S, 0.010 * S, { segX: 6, segY: 6, oval: 0.2 }));
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sc = makeMesh(`dorsal_scapula_${tag}`, scapGeo, matPlateAlt);
        sc.position.set(sgn * L.chestRx * 0.54, L.torsoBaseY + torsoH * 0.68, L.chestCz - L.chestRz - 0.018 * S);
        sc.rotation.set(0.08, Math.PI + sgn * 0.24, 0);
        animGroup.add(sc);
    }
    scapGeo.dispose();

    // 7. Warmog's Vitality Heart Bezel & Articulated `core_pivot`
    const bezelPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const rx = L.rHeart * 1.38;
        const ry = L.rHeart * 1.56;
        bezelPts.push([Math.cos(a) * rx, Math.sin(a) * ry]);
    }
    const holePts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        holePts.push([Math.cos(a) * L.rHeart * 0.92, Math.sin(a) * L.rHeart * 1.08]);
    }
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelPts, 0.026 * S, 0.007 * S, {
        axis: 'z', bevelSegments: 2, holes: [holePts]
    }));
    const bezelMesh = markNamedPart(makeMesh('vitality_heart_bezel', bezelGeo, matTrim));
    bezelMesh.position.set(0, L.heartY, L.heartZ - 0.016 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    // 4 Organic Rib-Claws Cradling the Heart Core
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const clawPts = [
            [c * L.rHeart * 1.34, s * L.rHeart * 1.48, -0.010 * S],
            [c * L.rHeart * 1.12, s * L.rHeart * 1.20, 0.016 * S],
            [c * L.rHeart * 0.72, s * L.rHeart * 0.80, 0.024 * S]
        ];
        const clawGeo = makeTaperedTube(clawPts, [0.012 * S, 0.009 * S, 0.004 * S], 8, 6);
        const claw = makeMesh(`heart_cradle_claw_${i + 1}`, clawGeo, matTrim);
        claw.position.set(0, L.heartY, L.heartZ - 0.008 * S);
        animGroup.add(claw);
        clawGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.heartY, L.heartZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const heartGemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rHeart, 0));
    heartGemGeo.scale(0.84, 1.14, 0.62);
    corePivot.add(markNamedPart(makeMesh('warmog_vitality_heart', heartGemGeo, matCore, false)));
    heartGemGeo.dispose();

    const heartInnerRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rHeart * 0.56, -0.008 * S], [L.rHeart * 0.62, 0.008 * S], [0, 0.008 * S]
    ], 10));
    const heartBacking = makeMesh('warmog_heart_backing', heartInnerRingGeo, matPlateAlt);
    heartBacking.rotation.x = Math.PI * 0.5;
    heartBacking.position.set(0, 0, -0.018 * S);
    corePivot.add(heartBacking);
    heartInnerRingGeo.dispose();

    // 8. Living Gnarled Vines, Carved Leaf Plates & Vitality Buds (`hasLivingVines`)
    if (hasLivingVines) {
        const vinePaths = [
            // Front-left vine climbing from heart over left shoulder onto back
            [
                [0.048 * S, L.heartY + 0.022 * S, L.heartZ - 0.010 * S],
                [0.108 * S, L.heartY + 0.068 * S, L.chestCz + L.chestRz + 0.022 * S],
                [0.132 * S, L.neckY - 0.014 * S, L.chestCz + 0.026 * S],
                [0.098 * S, L.neckY - 0.020 * S, L.chestCz - L.chestRz - 0.014 * S],
                [0.044 * S, L.torsoBaseY + torsoH * 0.54, L.chestCz - L.chestRz - 0.024 * S]
            ],
            // Front-right vine sweeping down toward waist belt
            [
                [-0.048 * S, L.heartY - 0.024 * S, L.heartZ - 0.010 * S],
                [-0.104 * S, L.heartY - 0.078 * S, L.chestCz + L.chestRz + 0.018 * S],
                [-0.118 * S, L.beltY + 0.026 * S, beltOuter.cz + beltOuter.rz * 0.72 + 0.018 * S],
                [-0.066 * S, L.beltY + 0.012 * S, beltOuter.cz + beltOuter.rz + 0.016 * S]
            ],
            // Secondary upper-right tendril wrapping collar
            [
                [-0.042 * S, L.heartY + 0.036 * S, L.heartZ - 0.012 * S],
                [-0.092 * S, L.heartY + 0.088 * S, L.chestCz + L.chestRz + 0.014 * S],
                [-0.105 * S, L.neckY - 0.022 * S, L.chestCz + 0.010 * S]
            ]
        ];
        for (let vi = 0; vi < vinePaths.length; vi++) {
            const vGeo = makeTaperedTube(vinePaths[vi], [0.013 * S, 0.010 * S, 0.008 * S, 0.005 * S], 14, 7);
            animGroup.add(makeMesh(`living_vine_branch_${vi + 1}`, vGeo, matVine));
            vGeo.dispose();
        }

        const leafPts = [[0, 0], [0.018 * S, 0.018 * S], [0.012 * S, 0.046 * S], [0, 0.062 * S], [-0.012 * S, 0.046 * S], [-0.018 * S, 0.018 * S]];
        const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.007 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
        const leafPlacements = [
            { pos: [0.112 * S, L.heartY + 0.072 * S, L.chestCz + L.chestRz + 0.026 * S], rot: [0.18, 0.42, -0.58] },
            { pos: [-0.106 * S, L.heartY - 0.072 * S, L.chestCz + L.chestRz + 0.024 * S], rot: [0.15, -0.45, 2.35] },
            { pos: [0.056 * S, L.torsoBaseY + torsoH * 0.56, L.chestCz - L.chestRz - 0.028 * S], rot: [-0.20, Math.PI - 0.25, -0.42] }
        ];
        for (let li = 0; li < leafPlacements.length; li++) {
            const lp = leafPlacements[li];
            const lm = makeMesh(`living_vine_leaf_${li + 1}`, leafGeo, matVine);
            lm.position.set(lp.pos[0], lp.pos[1], lp.pos[2]);
            lm.rotation.set(lp.rot[0] + (rand() - 0.5) * 0.08, lp.rot[1], lp.rot[2] + (rand() - 0.5) * 0.08);
            animGroup.add(lm);
        }
        leafGeo.dispose();

        const budGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        for (const [bi, bx, by, bz] of [
            [1, 0.116 * S, L.heartY + 0.064 * S, L.chestCz + L.chestRz + 0.030 * S],
            [2, -0.102 * S, L.heartY - 0.082 * S, L.chestCz + L.chestRz + 0.026 * S],
            [3, 0.044 * S, L.torsoBaseY + torsoH * 0.54, L.chestCz - L.chestRz - 0.028 * S]
        ]) {
            const bud = makeMesh(`vitality_vine_bud_${bi}`, budGeo, matCore, false);
            bud.position.set(bx, by, bz);
            animGroup.add(bud);
        }
        budGeo.dispose();
    }

    // 9. Optional Orbiting Vitality Rune Ring (`hasVitalityRing`)
    if (hasVitalityRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.heartY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.65 }
        }));
        const ringPts = [];
        for (let i = 0; i <= 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rRing, Math.sin(a * 2) * 0.014 * S, Math.sin(a) * L.rRing]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.007 * S, 28, 6, { closed: true, profile: 'strap' });
        const ringMesh = makeMesh('vitality_orbit_ring', ringGeo, matTrim, false);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const pipGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const pip = makeMesh(`vitality_ring_pip_${i + 1}`, pipGeo, matCore, false);
            pip.position.set(Math.cos(a) * L.rRing, Math.sin(a * 2) * 0.014 * S, Math.sin(a) * L.rRing);
            pip.userData.allowFloat = true;
            ringPivot.add(pip);
        }
        pipGeo.dispose();
    }

    rivetGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.heartY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_warmog_armor', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}