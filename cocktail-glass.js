// Asset: cocktail_glass | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center
// Primary: Cork coaster + crystal glass + glossy liquid | Secondary: Brass collar, meniscus foam, ice | Tertiary: Citrus wheel, skewer, straw, parasol

export const meta = {
    id: 'cocktail_glass',
    name: 'Stylized Cocktail Glass',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_beverage'],
    sceneTags: ['cocktail', 'drink', 'glass', 'beverage', 'food', 'bar', 'tropical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        drinkStyle: { type: 'select', group: 'style', default: 'sunset_martini', options: ['sunset_martini', 'emerald_mojito', 'blue_lagoon', 'berry_cosmopolitan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.76, min: 0.45, max: 0.90, step: 0.05 },
        glassStyle: { type: 'select', group: 'structure', default: 'martini', options: ['martini', 'coupe', 'hurricane'] },
        hasGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunset Martini', values: { drinkStyle: 'sunset_martini', accentColor: '', fillRatio: 0.76, glassStyle: 'martini', hasGarnish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Neat Tasting Coupe', values: { drinkStyle: 'berry_cosmopolitan', accentColor: '', fillRatio: 0.50, glassStyle: 'coupe', hasGarnish: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Resort Hurricane', values: { drinkStyle: 'blue_lagoon', accentColor: '', fillRatio: 0.88, glassStyle: 'hurricane', hasGarnish: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Neon Lounge Glow', values: { drinkStyle: 'blue_lagoon', accentColor: '#00E5FF', fillRatio: 0.80, glassStyle: 'martini', hasGarnish: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Classic Emerald Coupe', values: { drinkStyle: 'emerald_mojito', accentColor: '', fillRatio: 0.70, glassStyle: 'coupe', hasGarnish: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['classic_burger_platter', 'iced_matcha_latte', 'glazed_berry_donut', 'bar_charcuterie_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const drinkStyle = pick(options.drinkStyle, ['sunset_martini', 'emerald_mojito', 'blue_lagoon', 'berry_cosmopolitan'], 'sunset_martini');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.90, 0.76);
    const glassStyle = pick(options.glassStyle, ['martini', 'coupe', 'hurricane'], 'martini');
    const hasGarnish = options.hasGarnish !== undefined ? Boolean(options.hasGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ drinkStyle, accentColor, fillRatio, glassStyle, hasGarnish, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        sunset_martini: { liquid: '#FF6B4A', foam: '#FFF3DC', citrusPeel: '#F58A1F', citrusFlesh: '#FFB347', garnish: '#C93B4B', umbrella: '#E84A5F', straw: '#FF9E2C', core: '#FFB84D' },
        emerald_mojito: { liquid: '#3EC97A', foam: '#F0FFF4', citrusPeel: '#4EA832', citrusFlesh: '#9EE065', garnish: '#56A846', umbrella: '#2F9E68', straw: '#3B8C5A', core: '#7BFFB2' },
        blue_lagoon: { liquid: '#1FA8E0', foam: '#EEF8FF', citrusPeel: '#E8C52E', citrusFlesh: '#FFF07C', garnish: '#D9385A', umbrella: '#2F6FD6', straw: '#00B8D9', core: '#00E5FF' },
        berry_cosmopolitan: { liquid: '#D6336C', foam: '#FFE8F0', citrusPeel: '#D9534F', citrusFlesh: '#FF8A9B', garnish: '#A81E4A', umbrella: '#C93B4B', straw: '#FF5C8D', core: '#FF6B9D' }
    };
    const pal = PALETTES[drinkStyle] || PALETTES.sunset_martini;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const coreHex = resolveHex(accentColor, pal.core);

    const isCoupe = glassStyle === 'coupe';
    const isHurricane = glassStyle === 'hurricane';

    const coasterH = 0.022 * S;
    const footBotY = 0.012 * S;
    const footTopY = 0.036 * S;
    const bowlBotY = (isHurricane ? 0.115 : isCoupe ? 0.215 : 0.205) * S;
    const rimY = (isHurricane ? 0.395 : isCoupe ? 0.345 : 0.365) * S;
    const rFoot = (isHurricane ? 0.076 : 0.086) * S;
    const rStem = (isHurricane ? 0.017 : 0.013) * S;
    const rRim = (isHurricane ? 0.110 : isCoupe ? 0.128 : 0.142) * S;
    const wallT = 0.008 * S;
    const bowlFloorY = bowlBotY + 0.016 * S;
    const liqBotY = bowlFloorY + 0.012 * S;
    const liqTopY = liqBotY + (rimY - liqBotY - 0.020 * S) * fillRatio;

    const L = strictLayout({
        S, coasterH, rCoaster: 0.128 * S, footBotY, footTopY, bowlBotY, rimY,
        rFoot, rStem, rRim, wallT, bowlFloorY, liqBotY, liqTopY,
        knopY: (footTopY + bowlBotY) * 0.56,
        collarY: bowlBotY - 0.014 * S,
        rCitrus: 0.046 * S,
        rUmbrella: 0.082 * S
    });

    const evalOuterBowlR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.bowlBotY) / (L.rimY - L.bowlBotY)));
        if (isCoupe) {
            return L.rStem * 1.45 + (L.rRim - L.rStem * 1.45) * Math.pow(Math.sin(u * Math.PI * 0.5), 0.62);
        }
        if (isHurricane) {
            const belly = Math.sin(u * Math.PI) * 0.048 * S;
            const waist = -Math.sin(Math.pow(u, 1.35) * Math.PI) * 0.026 * S;
            const flare = Math.pow(u, 2.2) * (L.rRim - 0.056 * S);
            return 0.056 * S + belly + waist + flare;
        }
        return L.rStem * 1.35 + (L.rRim - L.rStem * 1.35) * Math.pow(u, 0.92);
    };
    const evalInnerBowlR = (y) => Math.max(0.008 * S, evalOuterBowlR(y) - L.wallT);

    const matCoaster = makeMat('mat_coaster_cork', 'wood_natural', { color: '#9C6B3F', roughness: 0.86, metalness: 0.0, microKind: 'cork', aoMode: 'warm' });
    const matBrass = makeMat('mat_cocktail_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_cocktail_glass', 'glass_clear', { color: '#E2F5FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false });
    const matLiquid = makeMat('mat_cocktail_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.12, metalness: 0.06,
        emissive: liqHex, emissiveIntensity: nightMode ? 0.58 : 0.12,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.12, nightEmissive: liqHex, nightEmissiveIntensity: 0.58, nightUseAccent: true
    });
    const matCore = makeMat('mat_cocktail_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.14,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.32, nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matFoam = makeMat('mat_cocktail_foam', 'organic_skin', { color: pal.foam, roughness: 0.64, metalness: 0.02, aoMode: 'warm' });
    const matIce = makeMat('mat_cocktail_ice', 'secondary_trim', { color: '#DCF4FF', roughness: 0.16, metalness: 0.10 });
    const matCitrusPeel = makeMat('mat_citrus_peel', 'organic_skin', { color: pal.citrusPeel, roughness: 0.56, metalness: 0.02, aoMode: 'warm' });
    const matGarnish = makeMat('mat_garnish_berry', 'organic_skin', { color: pal.garnish, roughness: 0.16, metalness: 0.04, aoMode: 'warm' });
    const matBamboo = makeMat('mat_bamboo_wood', 'wood_natural', { color: '#D4B07A', roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matUmbrella = makeMat('mat_umbrella_paper', 'cloth_accent', { color: pal.umbrella, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matStraw = makeMat('mat_cocktail_straw', 'secondary_trim', { color: pal.straw, roughness: 0.38, metalness: 0.04 });
    const matMint = makeMat('mat_mint_leaf', 'organic_skin', { color: '#3B8C5A', roughness: 0.52, metalness: 0.02, aoMode: 'warm' });

    const matCitrusDecal = makeCanvasDecal('mat_citrus_face_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.48;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.citrusFlesh;
        const segs = 8;
        for (let i = 0; i < segs; i++) {
            const a0 = (i / segs) * Math.PI * 2 + 0.08;
            const a1 = ((i + 1) / segs) * Math.PI * 2 - 0.08;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos((a0 + a1) * 0.5) * r * 0.10, cy + Math.sin((a0 + a1) * 0.5) * r * 0.10);
            ctx2d.arc(cx, cy, r * 0.84, a0, a1);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#FFF6E5';
            const am = (a0 + a1) * 0.5;
            ctx2d.beginPath();
            ctx2d.ellipse(cx + Math.cos(am) * r * 0.32, cy + Math.sin(am) * r * 0.32, r * 0.055, r * 0.032, am, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = pal.citrusFlesh;
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.drinkStyle] || PALETTES.sunset_martini;
        const lHex = rHex(applied.accentColor, p.liquid);
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_cocktail_liquid) {
            matByName.mat_cocktail_liquid.color.set(lHex);
            setDayEmissive(matByName.mat_cocktail_liquid, lHex, 0.12);
            setNightEmissive(matByName.mat_cocktail_liquid, lHex, 0.58);
        }
        if (matByName.mat_cocktail_core) {
            matByName.mat_cocktail_core.color.set(cHex);
            setDayEmissive(matByName.mat_cocktail_core, cHex, 0.32);
            setNightEmissive(matByName.mat_cocktail_core, cHex, 1.55);
        }
        if (matByName.mat_cocktail_foam) matByName.mat_cocktail_foam.color.set(p.foam);
        if (matByName.mat_citrus_peel) matByName.mat_citrus_peel.color.set(p.citrusPeel);
        if (matByName.mat_garnish_berry) matByName.mat_garnish_berry.color.set(p.garnish);
        if (matByName.mat_umbrella_paper) matByName.mat_umbrella_paper.color.set(p.umbrella);
        if (matByName.mat_cocktail_straw) matByName.mat_cocktail_straw.color.set(p.straw);
    });

    const coasterGeo = makeLatheProfile([
        [0, 0], [L.rCoaster * 0.94, 0], [L.rCoaster, 0.005 * S], [L.rCoaster, L.coasterH - 0.005 * S],
        [L.rCoaster * 0.95, L.coasterH], [L.rCoaster * 0.80, L.coasterH],
        [L.rCoaster * 0.77, L.coasterH - 0.007 * S], [0, L.coasterH - 0.007 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('cocktail_coaster_base', coasterGeo, matCoaster)));
    coasterGeo.dispose();

    const coasterRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCoaster * 0.84, L.coasterH - 0.001 * S], [L.rCoaster * 0.93, L.coasterH - 0.001 * S],
        [L.rCoaster * 0.93, L.coasterH + 0.005 * S], [L.rCoaster * 0.84, L.coasterH + 0.005 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('cocktail_coaster_brass_ring', coasterRingGeo, matBrass)));
    coasterRingGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5 + Math.PI * 0.25;
        const stud = makeMesh(`cocktail_coaster_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rCoaster * 0.97, L.coasterH * 0.52, Math.sin(a) * L.rCoaster * 0.97);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const glassPairs = [
        [0, L.footBotY],
        [L.rFoot, L.footBotY],
        [L.rFoot * 0.96, L.footBotY + 0.008 * S],
        [L.rFoot * 0.44, L.footTopY],
        [L.rStem, L.footTopY + 0.014 * S],
        [L.rStem * 1.48, L.knopY],
        [L.rStem * 0.96, L.bowlBotY - 0.022 * S],
        [evalOuterBowlR(L.bowlBotY), L.bowlBotY]
    ];
    const bowlSteps = 8;
    for (let i = 1; i <= bowlSteps; i++) {
        const y = L.bowlBotY + (i / bowlSteps) * (L.rimY - L.bowlBotY);
        glassPairs.push([evalOuterBowlR(y), y]);
    }
    glassPairs.push([L.rRim - L.wallT * 0.5, L.rimY + 0.003 * S]);
    glassPairs.push([L.rRim - L.wallT, L.rimY]);
    for (let i = bowlSteps - 1; i >= 1; i--) {
        const y = L.bowlFloorY + (i / bowlSteps) * (L.rimY - L.bowlFloorY);
        glassPairs.push([evalInnerBowlR(y), y]);
    }
    glassPairs.push([0, L.bowlFloorY]);

    const glassGeo = makeLatheProfile(glassPairs, 24);
    animGroup.add(markNamedPart(makeMesh('cocktail_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const stemCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rStem * 0.92, L.collarY - 0.008 * S], [L.rStem * 1.85, L.collarY - 0.004 * S],
        [L.rStem * 1.85, L.collarY + 0.006 * S], [L.rStem * 0.92, L.collarY + 0.010 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('cocktail_stem_brass_collar', stemCollarGeo, matBrass)));
    stemCollarGeo.dispose();

    const liqPairs = [[0, L.liqBotY]];
    const liqSteps = 6;
    for (let i = 0; i <= liqSteps; i++) {
        const y = L.liqBotY + (i / liqSteps) * (L.liqTopY - L.liqBotY);
        liqPairs.push([Math.max(0.006 * S, evalInnerBowlR(y) - 0.004 * S), y]);
    }
    liqPairs.push([0, L.liqTopY]);
    const liqGeo = makeLatheProfile(liqPairs, 20);
    animGroup.add(markNamedPart(makeMesh('cocktail_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rLiqSurface = Math.max(0.025 * S, evalInnerBowlR(L.liqTopY) - 0.005 * S);
    const foamGeo = makeLatheProfile([
        [rLiqSurface * 0.62, L.liqTopY - 0.003 * S], [rLiqSurface * 0.98, L.liqTopY - 0.002 * S],
        [rLiqSurface * 0.96, L.liqTopY + 0.006 * S], [rLiqSurface * 0.70, L.liqTopY + 0.005 * S],
        [rLiqSurface * 0.60, L.liqTopY - 0.002 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('cocktail_meniscus_foam', foamGeo, matFoam, false)));
    foamGeo.dispose();

    const bubGeo = makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0.08, seed: 11 });
    for (const [bi, ang, radFrac, sc] of [
        [1, 0.35, 0.72, 1.05],
        [2, 1.85, 0.66, 0.85],
        [3, 3.40, 0.74, 0.95],
        [4, 4.95, 0.62, 0.78]
    ]) {
        const bub = makeMesh(`cocktail_foam_bubble_${bi}`, bubGeo, matFoam, false);
        bub.position.set(Math.cos(ang) * rLiqSurface * radFrac, L.liqTopY + 0.002 * S, Math.sin(ang) * rLiqSurface * radFrac);
        bub.scale.setScalar(sc);
        animGroup.add(bub);
    }
    bubGeo.dispose();

    const iceSize = Math.min(0.032 * S, rLiqSurface * 0.42);
    const iceGeo = makeRoundedBox(iceSize, iceSize * 0.92, iceSize, iceSize * 0.24, 2, 2.35);
    for (const [ii, ang, radFrac, rx, ry] of [
        [1, 2.55, 0.34, 0.22, 0.48],
        [2, 5.40, 0.38, -0.18, 1.15]
    ]) {
        const ice = makeMesh(`cocktail_ice_cube_${ii}`, iceGeo, matIce);
        ice.position.set(Math.cos(ang) * rLiqSurface * radFrac, L.liqTopY - iceSize * 0.28, Math.sin(ang) * rLiqSurface * radFrac);
        ice.rotation.set(rx, ry, (rand() - 0.5) * 0.20);
        animGroup.add(ice);
    }
    iceGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.liqTopY - 0.022 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.8 }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(Math.min(0.018 * S, rLiqSurface * 0.28), 0)));
    corePivot.add(markNamedPart(makeMesh('cocktail_glow_crystal', coreGeo, matCore, false)));
    coreGeo.dispose();

    if (hasGarnish) {
        const citrusAng = 0.45;
        const citrusGroup = new THREE.Group();
        citrusGroup.name = 'cocktail_citrus_group';
        const citrusT = 0.011 * S;
        const citrusGeo = makeLatheProfile([
            [0, -citrusT * 0.5], [L.rCitrus * 0.92, -citrusT * 0.5], [L.rCitrus, -citrusT * 0.22],
            [L.rCitrus, citrusT * 0.22], [L.rCitrus * 0.92, citrusT * 0.5], [0, citrusT * 0.5]
        ], 18);
        const citrusMesh = makeMesh('cocktail_citrus_wheel', citrusGeo, matCitrusPeel);
        citrusGroup.add(markNamedPart(citrusMesh));
        citrusGeo.dispose();

        const citrusD = L.rCitrus * 1.72;
        mountSurfaceDecal('cocktail_citrus_face', citrusMesh, matCitrusDecal, [citrusD, citrusD], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0025 * S, parent: citrusGroup
        });
        citrusGroup.position.set(
            Math.cos(citrusAng) * (L.rRim - 0.006 * S),
            L.rimY + 0.008 * S,
            Math.sin(citrusAng) * (L.rRim - 0.006 * S)
        );
        citrusGroup.rotation.set(Math.PI * 0.44, -citrusAng + Math.PI * 0.5, 0.22);
        animGroup.add(citrusGroup);

        const pStart = [-rLiqSurface * 0.32, L.liqTopY - 0.036 * S, rLiqSurface * 0.24];
        const pEnd = [-L.rRim * 0.96, L.rimY + 0.044 * S, L.rRim * 0.42];
        const skewerGeo = makeTaperedTube([pStart, pEnd], [0.0022 * S, 0.0032 * S], 8, 6);
        animGroup.add(markNamedPart(makeMesh('cocktail_skewer_pick', skewerGeo, matBamboo)));
        skewerGeo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(0.0085 * S, 10, 8));
        const finialMesh = makeMesh('cocktail_skewer_finial', finialGeo, matBrass);
        finialMesh.position.set(pEnd[0], pEnd[1], pEnd[2]);
        animGroup.add(finialMesh);
        finialGeo.dispose();

        const berryGeo = makeSmoothBlob(0.0155 * S, { wSeg: 10, hSeg: 8, amp: 0.05, seed: 23 });
        for (const [bi, t] of [[1, 0.46], [2, 0.68]]) {
            const bx = pStart[0] + (pEnd[0] - pStart[0]) * t;
            const by = pStart[1] + (pEnd[1] - pStart[1]) * t;
            const bz = pStart[2] + (pEnd[2] - pStart[2]) * t;
            const berry = makeMesh(`cocktail_garnish_berry_${bi}`, berryGeo, matGarnish);
            berry.position.set(bx, by, bz);
            animGroup.add(berry);
        }
        berryGeo.dispose();

        const strawPts = [
            [-rLiqSurface * 0.22, L.liqBotY + 0.012 * S, -rLiqSurface * 0.18],
            [-L.rRim * 0.52, L.rimY - 0.006 * S, -L.rRim * 0.44],
            [-L.rRim * 0.68, L.rimY + 0.048 * S, -L.rRim * 0.58],
            [-L.rRim * 0.96, L.rimY + 0.068 * S, -L.rRim * 0.78]
        ];
        const strawGeo = makeTaperedTube(strawPts, 0.0055 * S, 14, 8);
        animGroup.add(markNamedPart(makeMesh('cocktail_bent_straw', strawGeo, matStraw)));
        strawGeo.dispose();

        const umbBase = [rLiqSurface * 0.26, L.liqTopY - 0.030 * S, -rLiqSurface * 0.28];
        const umbTop = [L.rRim * 0.72, L.rimY + 0.088 * S, -L.rRim * 0.62];
        const umbDir = new THREE.Vector3(umbTop[0] - umbBase[0], umbTop[1] - umbBase[1], umbTop[2] - umbBase[2]).normalize();
        const umbStickGeo = makeTaperedTube([umbBase, umbTop], 0.0026 * S, 8, 6);
        animGroup.add(markNamedPart(makeMesh('cocktail_umbrella_stick', umbStickGeo, matBamboo)));
        umbStickGeo.dispose();

        const umbGroup = new THREE.Group();
        umbGroup.name = 'cocktail_umbrella_top';
        umbGroup.position.set(umbTop[0], umbTop[1], umbTop[2]);
        umbGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), umbDir);

        const canopyGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0.018 * S], [L.rUmbrella * 0.45, 0.006 * S], [L.rUmbrella, -0.024 * S],
            [L.rUmbrella * 0.94, -0.028 * S], [L.rUmbrella * 0.42, 0.001 * S], [0, 0.012 * S]
        ], 8)));
        umbGroup.add(markNamedPart(makeMesh('cocktail_umbrella_canopy', canopyGeo, matUmbrella)));
        canopyGeo.dispose();

        const capGeo = makeLatheProfile([[0, 0.014 * S], [0.007 * S, 0.016 * S], [0.004 * S, 0.028 * S], [0, 0.030 * S]], 8);
        umbGroup.add(makeMesh('cocktail_umbrella_cap', capGeo, matBrass));
        capGeo.dispose();
        animGroup.add(umbGroup);

        const leafGeo = makeCurvedPatch(0.026 * S, 0.044 * S, 0.003 * S, 0.006 * S, 0.008 * S, { segX: 4, segY: 5, oval: 0.92 });
        for (const [li, lx, lz, ry, rx] of [
            [1, -rLiqSurface * 0.36, -rLiqSurface * 0.06, 0.65, -0.58],
            [2, -rLiqSurface * 0.14, -rLiqSurface * 0.34, 1.55, -0.46]
        ]) {
            const leaf = makeMesh(`cocktail_mint_leaf_${li}`, leafGeo, matMint);
            leaf.position.set(lx, L.liqTopY + 0.008 * S, lz);
            leaf.rotation.set(rx, ry, (rand() - 0.5) * 0.25);
            animGroup.add(leaf);
        }
        leafGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.rimY * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_cocktail_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}