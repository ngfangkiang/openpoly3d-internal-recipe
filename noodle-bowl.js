// Asset: noodle_bowl | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Ramen Noodle Bowl with Ceramic Lacquer, Layered Noodles, Toppings & Utensils
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'noodle_bowl',
    name: 'Ramen Noodle Bowl',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['food', 'noodle', 'ramen', 'bowl', 'culinary', 'meal', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        brothStyle: { type: 'select', group: 'style', default: 'tonkotsu', options: ['tonkotsu', 'shoyu', 'miso', 'spicy_tantan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowlHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasChopsticksAndSpoon: { type: 'boolean', group: 'structure', default: true },
        hasRichToppings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tonkotsu Hero Bowl',
            values: { brothStyle: 'tonkotsu', accentColor: '', bowlHeight: 1.0, hasChopsticksAndSpoon: true, hasRichToppings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Simple Shoyu Cup',
            values: { brothStyle: 'shoyu', accentColor: '', bowlHeight: 0.82, hasChopsticksAndSpoon: false, hasRichToppings: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Miso Feast',
            values: { brothStyle: 'miso', accentColor: '#D4A24C', bowlHeight: 1.22, hasChopsticksAndSpoon: true, hasRichToppings: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Midnight Spicy Tantan',
            values: { brothStyle: 'spicy_tantan', accentColor: '#FF9E2C', bowlHeight: 1.05, hasChopsticksAndSpoon: true, hasRichToppings: true, nightMode: true, scale: 1.02 }
        },
        alt_silhouette: {
            label: 'Indigo Shoyu Bowl',
            values: { brothStyle: 'shoyu', accentColor: '#2F6FD6', bowlHeight: 0.92, hasChopsticksAndSpoon: false, hasRichToppings: true, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['bento_lunch_box', 'dumpling_steamer_basket', 'matcha_tea_set', 'ramen_stall_counter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeGroup, makeMat, makeMesh,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeSubdividedSheet, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const brothStyle = pick(options.brothStyle, ['tonkotsu', 'shoyu', 'miso', 'spicy_tantan'], 'tonkotsu');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowlHeight = clamp(options.bowlHeight, 0.80, 1.25, 1.0);
    const hasChopsticksAndSpoon = options.hasChopsticksAndSpoon !== undefined ? Boolean(options.hasChopsticksAndSpoon) : true;
    const hasRichToppings = options.hasRichToppings !== undefined ? Boolean(options.hasRichToppings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ brothStyle, accentColor, bowlHeight, hasChopsticksAndSpoon, hasRichToppings, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        tonkotsu: { outer: '#262B34', inner: '#C93B4B', broth: '#E8C58E', oil: '#F2B84B', steamGlow: '#FFE2B0', trim: '#D4A24C' },
        shoyu: { outer: '#2B2320', inner: '#B8333D', broth: '#7A4322', oil: '#C87E32', steamGlow: '#FFD49A', trim: '#D4A24C' },
        miso: { outer: '#3D2A22', inner: '#E8D8BE', broth: '#C47E35', oil: '#E59B38', steamGlow: '#FFCF88', trim: '#E0AE52' },
        spicy_tantan: { outer: '#231F26', inner: '#A8242C', broth: '#C23822', oil: '#FF5A26', steamGlow: '#FF9E2C', trim: '#E5B24A' }
    };
    const pal = PALETTES[brothStyle] || PALETTES.tonkotsu;
    const trimHex = resolveHex(accentColor, pal.trim);
    const glowHex = resolveHex(accentColor, pal.steamGlow);

    const coasterH = 0.016 * S;
    const bowlBaseY = coasterH - 0.002 * S;
    const bowlH = 0.185 * S * bowlHeight;
    const rFoot = 0.088 * S;
    const rRim = 0.195 * S;
    const wallT = 0.017 * S;
    const rInnerRim = rRim - wallT;
    const brothY = bowlBaseY + bowlH * 0.77;

    const L = strictLayout({
        S,
        coasterH,
        rCoaster: 0.122 * S,
        bowlBaseY,
        bowlH,
        footH: 0.022 * S,
        rFoot,
        rRim,
        wallT,
        rInnerRim,
        brothY,
        rBroth: rInnerRim * 0.905,
        rimTopY: bowlBaseY + bowlH,
        crestSize: 0.072 * S,
        rChashu: 0.048 * S,
        rEgg: 0.036 * S,
        rNaruto: 0.026 * S,
        rStickBase: 0.0068 * S,
        rStickTip: 0.0030 * S,
        stickLen: 0.34 * S
    });

    const matCoaster = makeMat('mat_bowl_coaster', 'wood_natural', { color: '#6E4726', roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matBowlOuter = makeMat('mat_bowl_outer', 'primary_surface', { color: pal.outer, roughness: 0.22, metalness: 0.06, clearcoat: 0.45, clearcoatRoughness: 0.18 });
    const matBowlInner = makeMat('mat_bowl_inner', 'secondary_trim', { color: pal.inner, roughness: 0.18, metalness: 0.04 });
    const matGoldTrim = makeMat('mat_bowl_gold_trim', 'metal_hardware', { color: trimHex, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matBroth = makeMat('mat_ramen_broth', 'secondary_trim', { color: pal.broth, roughness: 0.12, metalness: 0.04, aoMode: 'warm' });
    const matOil = makeMat('mat_broth_oil', 'secondary_trim', { color: pal.oil, roughness: 0.10, metalness: 0.06, aoMode: 'warm' });
    const matNoodle = makeMat('mat_ramen_noodle', 'organic_skin', { color: '#F2D28B', roughness: 0.56, metalness: 0.0, aoMode: 'warm' });
    const matChashu = makeMat('mat_chashu_meat', 'organic_skin', { color: '#CE9272', roughness: 0.48, metalness: 0.02, aoMode: 'warm' });
    const matChashuRind = makeMat('mat_chashu_rind', 'organic_skin', { color: '#6E3B20', roughness: 0.72, metalness: 0.02, aoMode: 'warm' });
    const matEggWhite = makeMat('mat_egg_white', 'organic_skin', { color: '#FAF3E4', roughness: 0.42, metalness: 0.0, aoMode: 'warm' });
    const matEggYolk = makeMat('mat_egg_yolk', 'organic_skin', { color: '#FF8C1A', roughness: 0.14, metalness: 0.02, aoMode: 'warm' });
    const matNaruto = makeMat('mat_naruto_cake', 'organic_skin', { color: '#FFF6EB', roughness: 0.44, metalness: 0.0, aoMode: 'warm' });
    const matNori = makeMat('mat_nori_seaweed', 'cloth_accent', { color: '#1F2B22', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
    const matScallion = makeMat('mat_scallion_green', 'organic_skin', { color: '#4CA844', roughness: 0.46, metalness: 0.0, aoMode: 'warm' });
    const matMenma = makeMat('mat_menma_shoot', 'organic_skin', { color: '#B88248', roughness: 0.58, metalness: 0.02, aoMode: 'warm' });
    const matBamboo = makeMat('mat_bamboo_stick', 'wood_natural', { color: '#C89E64', roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matSpoon = makeMat('mat_ceramic_spoon', 'secondary_trim', { color: '#F5ECE0', roughness: 0.18, metalness: 0.04 });
    const matSteam = makeMat('mat_ramen_steam', 'emissive_core', {
        color: '#FFF6E8', roughness: 0.35, metalness: 0.0,
        transparent: true, opacity: nightMode ? 0.46 : 0.30, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.12,
        dayEmissive: '#FFF6E8', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_bowl_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8BE62';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF5E0';
        ctx.lineWidth = w * 0.026;
        for (let row = -1; row <= 1; row++) {
            const wy = cy + row * r * 0.34;
            ctx.beginPath();
            ctx.arc(cx - r * 0.28, wy, r * 0.24, Math.PI * 1.15, Math.PI * 1.85);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx + r * 0.28, wy, r * 0.24, Math.PI * 1.15, Math.PI * 1.85);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFE49E';
        ctx.font = `bold ${Math.round(w * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('麺', cx, cy + h * 0.02, w * 0.60);
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.12,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.32
    });

    const matNarutoDecal = makeCanvasDecal('mat_naruto_swirl_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx.fillStyle = '#FFF6EB';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F27C96';
        ctx.lineWidth = w * 0.075;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = 0; i <= 54; i++) {
            const t = i / 54;
            const ang = t * Math.PI * 4.2;
            const rad = t * w * 0.34;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.brothStyle] || PALETTES.tonkotsu;
        const tHex = rHex(applied.accentColor, p.trim);
        const gHex = rHex(applied.accentColor, p.steamGlow);
        if (matByName.mat_bowl_outer) matByName.mat_bowl_outer.color.set(p.outer);
        if (matByName.mat_bowl_inner) matByName.mat_bowl_inner.color.set(p.inner);
        if (matByName.mat_bowl_gold_trim) matByName.mat_bowl_gold_trim.color.set(tHex);
        if (matByName.mat_ramen_broth) matByName.mat_ramen_broth.color.set(p.broth);
        if (matByName.mat_broth_oil) matByName.mat_broth_oil.color.set(p.oil);
        if (matByName.mat_ramen_steam) {
            matByName.mat_ramen_steam.opacity = applied.nightMode ? 0.46 : 0.30;
            setDayEmissive(matByName.mat_ramen_steam, '#FFF6E8', 0.12);
            setNightEmissive(matByName.mat_ramen_steam, gHex, 0.85);
        }
        if (matByName.mat_bowl_crest_decal) {
            setDayEmissive(matByName.mat_bowl_crest_decal, '#000000', 0.0);
            setNightEmissive(matByName.mat_bowl_crest_decal, '#FF9E2C', 0.32);
        }
    });

    const segBowl = lodSeg(24, 16);

    const coasterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCoaster * 0.94, 0],
        [L.rCoaster, L.coasterH * 0.38],
        [L.rCoaster * 0.96, L.coasterH],
        [L.rFoot * 1.06, L.coasterH],
        [L.rFoot * 1.02, L.coasterH * 0.72],
        [0, L.coasterH * 0.72]
    ], lodSeg(20, 12)));
    const coasterMesh = markNamedPart(makeMesh('bowl_wood_coaster', coasterGeo, matCoaster));
    animGroup.add(coasterMesh);
    coasterGeo.dispose();

    const bowlOuterGeo = makeLatheProfile([
        [0, L.bowlBaseY],
        [L.rFoot, L.bowlBaseY],
        [L.rFoot * 1.03, L.bowlBaseY + L.footH],
        [L.rFoot * 1.30, L.bowlBaseY + L.bowlH * 0.24],
        [L.rRim * 0.82, L.bowlBaseY + L.bowlH * 0.52],
        [L.rRim * 0.95, L.bowlBaseY + L.bowlH * 0.80],
        [L.rRim, L.rimTopY - 0.008 * S],
        [L.rRim * 0.985, L.rimTopY],
        [L.rInnerRim, L.rimTopY],
        [L.rInnerRim * 0.98, L.rimTopY - 0.012 * S],
        [L.rInnerRim * 0.72, L.bowlBaseY + L.bowlH * 0.36],
        [L.rFoot * 0.76, L.bowlBaseY + L.footH + 0.012 * S],
        [0, L.bowlBaseY + L.footH + 0.012 * S]
    ], segBowl);
    const bowlMesh = markNamedPart(makeMesh('bowl_ceramic_body', bowlOuterGeo, matBowlOuter));
    animGroup.add(bowlMesh);
    bowlOuterGeo.dispose();

    const innerLinerGeo = makeLatheProfile([
        [0, L.bowlBaseY + L.footH + 0.016 * S],
        [L.rFoot * 0.72, L.bowlBaseY + L.footH + 0.016 * S],
        [L.rInnerRim * 0.70, L.bowlBaseY + L.bowlH * 0.37],
        [L.rInnerRim * 0.95, L.rimTopY - 0.014 * S],
        [L.rInnerRim * 0.975, L.rimTopY - 0.003 * S],
        [L.rInnerRim * 0.955, L.rimTopY - 0.003 * S],
        [L.rInnerRim * 0.93, L.rimTopY - 0.014 * S],
        [L.rInnerRim * 0.68, L.bowlBaseY + L.bowlH * 0.37],
        [L.rFoot * 0.68, L.bowlBaseY + L.footH + 0.020 * S],
        [0, L.bowlBaseY + L.footH + 0.020 * S]
    ], segBowl);
    animGroup.add(makeMesh('bowl_inner_glaze', innerLinerGeo, matBowlInner));
    innerLinerGeo.dispose();

    const goldRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInnerRim * 0.985, L.rimTopY - 0.002 * S],
        [L.rRim * 1.008, L.rimTopY - 0.004 * S],
        [L.rRim * 1.012, L.rimTopY + 0.004 * S],
        [L.rInnerRim * 0.992, L.rimTopY + 0.004 * S]
    ], segBowl));
    animGroup.add(markNamedPart(makeMesh('bowl_gold_rim', goldRimGeo, matGoldTrim)));
    goldRimGeo.dispose();

    const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFoot * 0.98, L.bowlBaseY + 0.003 * S],
        [L.rFoot * 1.06, L.bowlBaseY + 0.005 * S],
        [L.rFoot * 1.06, L.bowlBaseY + L.footH * 0.78],
        [L.rFoot * 0.98, L.bowlBaseY + L.footH * 0.82]
    ], lodSeg(20, 12)));
    animGroup.add(makeMesh('bowl_foot_ring', footRingGeo, matGoldTrim));
    footRingGeo.dispose();

    mountSurfaceDecal('bowl_crest_front', bowlMesh, matCrestDecal, [L.crestSize, L.crestSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [0, 0.012 * S], parent: animGroup
    });
    mountSurfaceDecal('bowl_crest_back', bowlMesh, matCrestDecal, [L.crestSize, L.crestSize], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [0, 0.012 * S], parent: animGroup
    });

    const brothGeo = makeLatheProfile([
        [0, L.brothY - 0.022 * S],
        [L.rBroth * 0.90, L.brothY - 0.022 * S],
        [L.rBroth, L.brothY - 0.002 * S],
        [L.rBroth * 0.97, L.brothY + 0.002 * S],
        [0, L.brothY]
    ], lodSeg(20, 14));
    animGroup.add(markNamedPart(makeMesh('bowl_broth_surface', brothGeo, matBroth)));
    brothGeo.dispose();

    const noodleBaseGeo = makeSmoothBlob(L.rBroth * 0.74, {
        wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.4,
        scaleX: 1.02, scaleY: 0.24, scaleZ: 0.98, seed: 19
    });
    const noodleBase = markNamedPart(makeMesh('noodle_mound_base', noodleBaseGeo, matNoodle));
    noodleBase.position.set(0, L.brothY - 0.004 * S, 0.006 * S);
    animGroup.add(noodleBase);
    noodleBaseGeo.dispose();

    const strandConfigs = [
        [-0.085, 0.075, -0.055, 0.060, 0.022, 0.014],
        [-0.070, 0.085, 0.015, 0.040, 0.026, -0.012],
        [-0.095, 0.055, 0.045, -0.035, 0.020, 0.016],
        [-0.045, 0.092, -0.062, 0.022, 0.024, -0.015],
        [-0.060, 0.065, -0.012, 0.078, 0.028, 0.010],
        [-0.090, 0.045, -0.025, 0.055, 0.019, -0.014],
        [-0.032, 0.088, 0.035, -0.055, 0.023, 0.013],
        [-0.078, 0.078, 0.058, 0.012, 0.021, -0.010]
    ];
    for (let i = 0; i < strandConfigs.length; i++) {
        const [x0, x1, z0, z1, peakH, waveZ] = strandConfigs[i];
        const pts = [];
        const steps = 8;
        for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            const px = (x0 + (x1 - x0) * u) * S;
            const pz = (z0 + (z1 - z0) * u + Math.sin(u * Math.PI * 2.5 + i) * waveZ) * S;
            const arch = Math.sin(u * Math.PI);
            const py = L.brothY - 0.014 * S + arch * (peakH + 0.014) * S;
            pts.push([px, py, pz]);
        }
        const strandGeo = makeTaperedTube(pts, 0.0068 * S, 12, 6, { profile: 'round' });
        animGroup.add(makeMesh(`noodle_strand_${i + 1}`, strandGeo, matNoodle));
        strandGeo.dispose();
    }

    const oilDropGeo = makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.0, scaleX: 1.1, scaleY: 0.25, scaleZ: 0.95, seed: 31 });
    const oilCoords = [
        [0.095, 0.062, 1.0],
        [-0.088, 0.082, 0.85],
        [0.032, 0.115, 0.90],
        [-0.035, -0.105, 0.80],
        [0.108, -0.042, 0.75]
    ];
    for (let i = 0; i < oilCoords.length; i++) {
        const [ox, oz, sc] = oilCoords[i];
        const drop = makeMesh(`broth_oil_drop_${i + 1}`, oilDropGeo, matOil, false);
        drop.position.set(ox * S, L.brothY + 0.0005 * S, oz * S);
        drop.scale.setScalar(sc);
        animGroup.add(drop);
    }
    oilDropGeo.dispose();

    if (hasRichToppings) {
        const chashuGeo = makeLatheProfile([
            [0, 0],
            [L.rChashu * 0.92, 0],
            [L.rChashu * 0.96, 0.006 * S],
            [L.rChashu * 0.92, 0.012 * S],
            [0, 0.013 * S]
        ], lodSeg(16, 10), [1.18, 1.0, 0.86]);
        const chashuRindGeo = makeLatheProfile([
            [L.rChashu * 0.86, -0.001 * S],
            [L.rChashu * 1.02, 0.001 * S],
            [L.rChashu * 1.04, 0.0065 * S],
            [L.rChashu * 1.01, 0.0125 * S],
            [L.rChashu * 0.86, 0.0125 * S]
        ], lodSeg(16, 10), [1.18, 1.0, 0.86]);

        const chashuSpecs = [
            { idx: 1, pos: [-0.068 * S, L.brothY + 0.010 * S, 0.032 * S], rot: [0.34, 0.42, -0.26] },
            { idx: 2, pos: [-0.042 * S, L.brothY + 0.018 * S, -0.012 * S], rot: [0.28, 0.72, -0.18] }
        ];
        for (const c of chashuSpecs) {
            const g = makeGroup(`chashu_group_${c.idx}`);
            g.position.set(...c.pos);
            g.rotation.set(c.rot[0] + (rand() - 0.5) * 0.06, c.rot[1], c.rot[2] + (rand() - 0.5) * 0.06);
            g.add(markNamedPart(makeMesh(`chashu_slice_${c.idx}`, chashuGeo, matChashu)));
            g.add(makeMesh(`chashu_rind_${c.idx}`, chashuRindGeo, matChashuRind));
            animGroup.add(g);
        }
        chashuGeo.dispose();
        chashuRindGeo.dispose();

        const eggWhiteGeo = makeLatheProfile([
            [0, -0.022 * S],
            [L.rEgg * 0.52, -0.020 * S],
            [L.rEgg * 0.90, -0.010 * S],
            [L.rEgg, 0],
            [L.rEgg * 0.96, 0.003 * S],
            [L.rEgg * 0.56, 0.003 * S],
            [L.rEgg * 0.50, -0.002 * S],
            [0, -0.002 * S]
        ], lodSeg(16, 10), [0.88, 1.0, 1.18]);
        const eggYolkGeo = makeSmoothBlob(L.rEgg * 0.54, {
            wSeg: 12, hSeg: 8, amp: 0.02, freq: 2.0,
            scaleX: 0.92, scaleY: 0.46, scaleZ: 1.04, seed: 47
        });

        const eggSpecs = [
            { idx: 1, pos: [0.062 * S, L.brothY + 0.016 * S, 0.042 * S], rot: [0.22, -0.45, 0.18] },
            { idx: 2, pos: [0.082 * S, L.brothY + 0.012 * S, -0.026 * S], rot: [0.16, -1.15, 0.24] }
        ];
        for (const e of eggSpecs) {
            const eg = makeGroup(`ajitama_egg_${e.idx}`);
            eg.position.set(...e.pos);
            eg.rotation.set(e.rot[0] + (rand() - 0.5) * 0.05, e.rot[1], e.rot[2]);
            eg.add(markNamedPart(makeMesh(`egg_white_${e.idx}`, eggWhiteGeo, matEggWhite)));
            const yolk = makeMesh(`egg_yolk_${e.idx}`, eggYolkGeo, matEggYolk);
            yolk.position.set(0, 0.0025 * S, 0.004 * S);
            eg.add(yolk);
            animGroup.add(eg);
        }
        eggWhiteGeo.dispose();
        eggYolkGeo.dispose();

        const scallopPts = [];
        const lobes = 12;
        const totalPts = lobes * 3;
        for (let i = 0; i < totalPts; i++) {
            const a = (i / totalPts) * Math.PI * 2;
            const wave = 1.0 + 0.08 * Math.sin(a * lobes);
            scallopPts.push([Math.cos(a) * L.rNaruto * wave, Math.sin(a) * L.rNaruto * wave]);
        }
        const narutoGeo = makeBeveledExtrude(scallopPts, 0.009 * S, 0.002 * S, { axis: 'y', bevelSegments: 2 });

        const narutoSpecs = [
            { idx: 1, pos: [0.004 * S, L.brothY + 0.022 * S, 0.068 * S], rot: [0.36, 0.20, -0.08] },
            { idx: 2, pos: [0.036 * S, L.brothY + 0.020 * S, -0.068 * S], rot: [-0.22, 1.05, 0.18] }
        ];
        for (const n of narutoSpecs) {
            const ng = makeGroup(`naruto_group_${n.idx}`);
            const nm = markNamedPart(makeMesh(`narutomaki_${n.idx}`, narutoGeo, matNaruto));
            ng.add(nm);
            mountSurfaceDecal(`naruto_swirl_${n.idx}`, nm, matNarutoDecal, [L.rNaruto * 1.62, L.rNaruto * 1.62], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0025, conformToSurface: false, parent: ng
            });
            ng.position.set(...n.pos);
            ng.rotation.set(n.rot[0] + (rand() - 0.5) * 0.06, n.rot[1], n.rot[2]);
            animGroup.add(ng);
        }
        narutoGeo.dispose();

        const noriGeo = makeSubdividedSheet(0.068 * S, 0.092 * S, 0.0035 * S, {
            segX: 5, segY: 5, topWidthRatio: 0.96, bottomWidthRatio: 1.0,
            curveZ: 0.010 * S, wrapCurvX: 1.2, centered: false
        });
        const noriSpecs = [
            { idx: 1, pos: [-0.078 * S, L.brothY - 0.018 * S, -0.105 * S], rot: [-0.26, 0.58, 0.06] },
            { idx: 2, pos: [-0.018 * S, L.brothY - 0.018 * S, -0.128 * S], rot: [-0.28, 0.14, -0.04] }
        ];
        for (const nr of noriSpecs) {
            const nm = markNamedPart(makeMesh(`nori_sheet_${nr.idx}`, noriGeo, matNori));
            nm.position.set(...nr.pos);
            nm.rotation.set(...nr.rot);
            animGroup.add(nm);
        }
        noriGeo.dispose();

        const menmaGeo = makeRoundedBox(0.013 * S, 0.008 * S, 0.056 * S, 0.003 * S, 1, 2.3);
        const menmaSpecs = [
            { idx: 1, pos: [0.054 * S, L.brothY + 0.008 * S, -0.088 * S], rot: [0.10, -0.35, 0.08] },
            { idx: 2, pos: [0.072 * S, L.brothY + 0.011 * S, -0.072 * S], rot: [0.16, -0.62, -0.06] },
            { idx: 3, pos: [0.036 * S, L.brothY + 0.009 * S, -0.096 * S], rot: [0.08, -0.12, 0.12] }
        ];
        for (const m of menmaSpecs) {
            const mm = makeMesh(`menma_shoot_${m.idx}`, menmaGeo, matMenma);
            mm.position.set(...m.pos);
            mm.rotation.set(...m.rot);
            animGroup.add(mm);
        }
        menmaGeo.dispose();

        const scallionGeo = makeLatheProfile([
            [0.0055 * S, 0],
            [0.0095 * S, 0],
            [0.0095 * S, 0.0055 * S],
            [0.0055 * S, 0.0055 * S],
            [0.0055 * S, 0]
        ], 10);
        const scallionPos = [
            [-0.012, 0.025, 0.018],
            [0.018, 0.026, 0.008],
            [-0.028, 0.021, 0.058],
            [0.026, 0.022, -0.024],
            [-0.004, 0.023, -0.042],
            [0.042, 0.016, 0.082]
        ];
        for (let i = 0; i < scallionPos.length; i++) {
            const [sx, sy, sz] = scallionPos[i];
            const sc = makeMesh(`scallion_ring_${i + 1}`, scallionGeo, matScallion);
            sc.position.set(sx * S, L.brothY + sy * S, sz * S);
            sc.rotation.set((rand() - 0.5) * 0.45, rand() * Math.PI, (rand() - 0.5) * 0.45);
            animGroup.add(sc);
        }
        scallionGeo.dispose();
    }

    if (hasChopsticksAndSpoon) {
        const stickRestY = L.rimTopY + L.rStickBase * 0.85;
        const stick1Pts = [
            [0.028 * S, stickRestY + 0.001 * S, -L.stickLen * 0.44],
            [0.072 * S, stickRestY, 0.0],
            [0.116 * S, stickRestY - 0.002 * S, L.stickLen * 0.56]
        ];
        const stick2Pts = [
            [0.046 * S, stickRestY + 0.001 * S, -L.stickLen * 0.44],
            [0.095 * S, stickRestY, 0.0],
            [0.144 * S, stickRestY - 0.002 * S, L.stickLen * 0.56]
        ];
        const stick1Geo = makeTaperedTube(stick1Pts, [L.rStickBase, L.rStickBase * 0.72, L.rStickTip], 10, 6, { profile: 'round' });
        const stick2Geo = makeTaperedTube(stick2Pts, [L.rStickBase, L.rStickBase * 0.72, L.rStickTip], 10, 6, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('chopstick_inner', stick1Geo, matBamboo)));
        animGroup.add(markNamedPart(makeMesh('chopstick_outer', stick2Geo, matBamboo)));
        stick1Geo.dispose();
        stick2Geo.dispose();

        const spoonHandlePts = [
            [-0.175 * S, L.rimTopY + 0.042 * S, 0.088 * S],
            [-0.142 * S, L.rimTopY + 0.006 * S, 0.074 * S],
            [-0.096 * S, L.brothY + 0.004 * S, 0.056 * S]
        ];
        const spoonHandleGeo = makeTaperedTube(spoonHandlePts, [0.011 * S, 0.010 * S, 0.012 * S], 10, 6, { profile: 'strap', aspect: 0.45 });
        animGroup.add(markNamedPart(makeMesh('renge_spoon_handle', spoonHandleGeo, matSpoon)));
        spoonHandleGeo.dispose();

        const spoonScoopGeo = makeSmoothBlob(0.030 * S, {
            wSeg: 12, hSeg: 8, amp: 0.04, freq: 2.0,
            scaleX: 1.25, scaleY: 0.36, scaleZ: 0.85, seed: 73
        });
        const spoonScoop = makeMesh('renge_spoon_scoop', spoonScoopGeo, matSpoon);
        spoonScoop.position.set(-0.086 * S, L.brothY - 0.001 * S, 0.052 * S);
        spoonScoop.rotation.set(0.18, 0.36, -0.32);
        animGroup.add(spoonScoop);
        spoonScoopGeo.dispose();
    }

    const steamDefs = [
        { idx: 1, x: -0.032, z: -0.015, h: 0.145, amp: 0.016, phase: 0.0 },
        { idx: 2, x: 0.022, z: 0.012, h: 0.165, amp: 0.018, phase: 1.8 },
        { idx: 3, x: -0.004, z: -0.042, h: 0.125, amp: 0.014, phase: 3.4 }
    ];
    for (const st of steamDefs) {
        const pts = [];
        for (let k = 0; k <= 6; k++) {
            const u = k / 6;
            const px = (st.x + Math.sin(u * Math.PI * 2 + st.phase) * st.amp) * S;
            const py = L.brothY + 0.038 * S + u * st.h * S;
            const pz = (st.z + Math.cos(u * Math.PI * 1.5 + st.phase) * st.amp * 0.7) * S;
            pts.push([px, py, pz]);
        }
        const steamGeo = makeTaperedTube(pts, [0.002 * S, 0.009 * S, 0.011 * S, 0.008 * S, 0.002 * S], 12, 6, { profile: 'ribbon', aspect: 0.35 });
        const steamMesh = makeMesh(`ramen_steam_wisp_${st.idx}`, steamGeo, matSteam, false);
        steamMesh.userData.allowFloat = true;
        animGroup.add(steamMesh);
        steamGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bowlBaseY + L.bowlH * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider([coasterMesh, bowlMesh], { name: 'col_noodle_bowl_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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