// Asset: radish | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center
// Primary: two-tone vinyl radish bulb + taproot | Secondary: leaf rosette + twine/tag + slice | Tertiary: dew drops, lenticels, rootlets

export const meta = {
    id: 'radish',
    name: 'Fresh Garden Radish',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['radish', 'vegetable', 'food', 'farm', 'produce', 'garden', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'cherry_belle', options: ['cherry_belle', 'french_breakfast', 'purple_plum', 'golden_daikon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bulbPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.06 },
        leafCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        hasMarketTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cherry Belle Harvest',
            values: { variety: 'cherry_belle', accentColor: '', bulbPlumpness: 1.0, leafCount: 5, hasMarketTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Baby Garden Radish',
            values: { variety: 'french_breakfast', accentColor: '', bulbPlumpness: 0.84, leafCount: 4, hasMarketTag: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Prize Giant Radish',
            values: { variety: 'cherry_belle', accentColor: '', bulbPlumpness: 1.24, leafCount: 7, hasMarketTag: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Moonlit Dew Radish',
            values: { variety: 'purple_plum', accentColor: '#00E5FF', bulbPlumpness: 1.06, leafCount: 6, hasMarketTag: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Golden Tapered Daikon',
            values: { variety: 'golden_daikon', accentColor: '#FF9E2C', bulbPlumpness: 0.78, leafCount: 5, hasMarketTag: false, nightMode: false, scale: 1.10 }
        }
    },
    relatedAssets: ['garden_carrot_bundle', 'wooden_harvest_crate', 'glazed_turnip_soup', 'fresh_cabbage_head'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeCurvedPatch, wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['cherry_belle', 'french_breakfast', 'purple_plum', 'golden_daikon'], 'cherry_belle');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bulbPlumpness = clamp(options.bulbPlumpness, 0.78, 1.28, 1.0);
    const leafCount = clampInt(options.leafCount, 4, 7, 5);
    const hasMarketTag = options.hasMarketTag !== undefined ? Boolean(options.hasMarketTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, bulbPlumpness, leafCount, hasMarketTag, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: 'uncommon'
    });

    const PALETTES = {
        cherry_belle: { skin: '#D92B4B', flesh: '#F8F1E3', leaf: '#489E44', stem: '#6CC258', glow: '#FF9E2C', tag: '#D9B684' },
        french_breakfast: { skin: '#E84A5F', flesh: '#FFF8EC', leaf: '#56A846', stem: '#78CC62', glow: '#FFB84D', tag: '#DFC08E' },
        purple_plum: { skin: '#7D3FA6', flesh: '#F2ECF8', leaf: '#3B8C5A', stem: '#5CB07A', glow: '#00E5FF', tag: '#D6B88D' },
        golden_daikon: { skin: '#E5A93B', flesh: '#FFF6E5', leaf: '#5EA842', stem: '#84C95E', glow: '#FF9E2C', tag: '#CFA874' }
    };
    const pal = PALETTES[variety] || PALETTES.cherry_belle;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bulbPlumpness,
        leafCount,
        tipH: 0.052 * S,
        bulbH: 0.205 * S,
        totalBulbH: 0.257 * S,
        rBulb: 0.112 * S * bulbPlumpness,
        rCrown: 0.036 * S,
        rSlice: 0.052 * S,
        sliceH: 0.022 * S
    });

    const matSkin = makeMat('mat_radish_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.34, metalness: 0.04,
        aoMode: 'warm', aoBottom: 0.76, aoTop: 1.06
    });
    const matFlesh = makeMat('mat_radish_flesh', 'primary_surface', {
        color: pal.flesh, roughness: 0.28, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.80, aoTop: 1.04
    });
    const matLeaf = makeMat('mat_radish_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.64, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm', aoBottom: 0.78, aoTop: 1.06
    });
    const matStem = makeMat('mat_radish_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.50, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.80, aoTop: 1.04
    });
    const matSoil = makeMat('mat_radish_soil', 'stone_mineral', {
        color: '#5A3A22', roughness: 0.90, metalness: 0.0,
        microKind: 'cork', aoMode: 'warm'
    });
    const matTwine = makeMat('mat_radish_twine', 'wood_natural', {
        color: '#B58954', roughness: 0.88, metalness: 0.0,
        microKind: 'woven_basket'
    });
    const matTagWood = makeMat('mat_radish_tag', 'wood_natural', {
        color: pal.tag, roughness: 0.78, metalness: 0.02,
        microKind: 'cork'
    });
    const matBrass = makeMat('mat_radish_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDew = makeMat('mat_radish_dew', 'glass_clear', {
        color: '#E6F9FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.58, side: THREE.FrontSide, depthWrite: false
    });
    const matGlowBud = makeMat('mat_radish_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_radish_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(64, h * 0.52, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#489E44';
        ctx.beginPath();
        ctx.ellipse(54, h * 0.24, 14, 7, -0.5, 0, Math.PI * 2);
        ctx.ellipse(74, h * 0.24, 14, 7, 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4A2E19';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', 102, h * 0.42, w - 120);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillStyle = '#7A502C';
        ctx.fillText('FARM PICK', 102, h * 0.72, w - 120);
    }, {
        width: 256, height: 176, roughness: 0.72, metalness: 0.0,
        transparent: true, alphaTest: 0.12
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.cherry_belle;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radish_skin) matByName.mat_radish_skin.color.set(p.skin);
        if (matByName.mat_radish_flesh) matByName.mat_radish_flesh.color.set(p.flesh);
        if (matByName.mat_radish_leaf) matByName.mat_radish_leaf.color.set(p.leaf);
        if (matByName.mat_radish_stem) matByName.mat_radish_stem.color.set(p.stem);
        if (matByName.mat_radish_tag) matByName.mat_radish_tag.color.set(p.tag);
        if (matByName.mat_radish_glow) {
            matByName.mat_radish_glow.color.set(g);
            setDayEmissive(matByName.mat_radish_glow, g, 0.14);
            setNightEmissive(matByName.mat_radish_glow, g, 1.35);
        }
    });

    const evalBulbR = (y) => {
        if (y <= L.tipH) {
            const t = Math.max(0, Math.min(1, y / L.tipH));
            return (0.022 * S) + (L.rBulb * 0.72 - 0.022 * S) * Math.pow(t, 0.72);
        }
        const u = Math.max(0, Math.min(1, (y - L.tipH) / L.bulbH));
        if (u < 0.52) {
            const k = u / 0.52;
            return L.rBulb * (0.72 + 0.28 * Math.sin(k * Math.PI * 0.5));
        }
        const k = (u - 0.52) / 0.48;
        return L.rCrown + (L.rBulb - L.rCrown) * Math.cos(k * Math.PI * 0.5);
    };

    const tipGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0.002 * S],
        [L.rBulb * 0.44, L.tipH * 0.42],
        [L.rBulb * 0.68, L.tipH * 0.88],
        [L.rBulb * 0.66, L.tipH + 0.010 * S],
        [0, L.tipH + 0.010 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('radish_root_tip', tipGeo, matFlesh)));
    tipGeo.dispose();

    const bulbPts = [[0, L.tipH - 0.004 * S]];
    for (let i = 0; i <= 12; i++) {
        const y = L.tipH + (i / 12) * L.bulbH;
        bulbPts.push([evalBulbR(y), y]);
    }
    bulbPts.push([0, L.totalBulbH + 0.004 * S]);
    const bulbGeo = makeLatheProfile(bulbPts, 22);
    const bulbMesh = markNamedPart(makeMesh('radish_bulb_upper', bulbGeo, matSkin));
    animGroup.add(bulbMesh);
    bulbGeo.dispose();

    const taprootGeo = makeTaperedTube([
        [0, 0.016 * S, 0],
        [0.012 * S, 0.008 * S, 0.032 * S],
        [0.048 * S, 0.008 * S, 0.054 * S],
        [0.082 * S, 0.010 * S, 0.040 * S]
    ], [0.016 * S, 0.011 * S, 0.007 * S, 0.003 * S], 12, 8);
    animGroup.add(markNamedPart(makeMesh('radish_taproot_tail', taprootGeo, matFlesh)));
    taprootGeo.dispose();

    const rootletAngles = [-2.15, 0.92, 2.45];
    for (let i = 0; i < rootletAngles.length; i++) {
        const a = rootletAngles[i];
        const rStart = L.rBulb * 0.36;
        const c = Math.cos(a), s = Math.sin(a);
        const rlGeo = makeTaperedTube([
            [c * rStart * 0.55, 0.020 * S, s * rStart * 0.55],
            [c * (rStart + 0.022 * S), 0.012 * S, s * (rStart + 0.022 * S)],
            [c * (rStart + 0.044 * S) - s * 0.014 * S, 0.008 * S, s * (rStart + 0.044 * S) + c * 0.014 * S]
        ], [0.005 * S, 0.0032 * S, 0.0018 * S], 8, 6);
        animGroup.add(makeMesh(`radish_rootlet_${i + 1}`, rlGeo, matFlesh));
        rlGeo.dispose();
    }

    const clodSpecs = [
        { ang: -0.78, dist: L.rBulb * 0.44, r: 0.018 * S, sy: 0.62 },
        { ang: 2.05, dist: L.rBulb * 0.48, r: 0.015 * S, sy: 0.58 },
        { ang: -2.42, dist: L.rBulb * 0.42, r: 0.014 * S, sy: 0.65 }
    ];
    for (let i = 0; i < clodSpecs.length; i++) {
        const cs = clodSpecs[i];
        const clodGeo = makeSmoothBlob(cs.r, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 2.4, scaleX: 1.15, scaleY: cs.sy, scaleZ: 0.95, seed: 31 + i * 7 });
        const clod = makeMesh(`radish_soil_clod_${i + 1}`, clodGeo, matSoil);
        clod.position.set(Math.sin(cs.ang) * cs.dist, cs.r * cs.sy * 0.72, Math.cos(cs.ang) * cs.dist);
        clod.rotation.y = cs.ang + (rand() - 0.5) * 0.4;
        animGroup.add(clod);
        clodGeo.dispose();
    }

    const lenticelSpecs = [
        { y: L.tipH + L.bulbH * 0.34, ang: -0.35, len: 0.036 * S },
        { y: L.tipH + L.bulbH * 0.62, ang: 0.72, len: 0.030 * S },
        { y: L.tipH + L.bulbH * 0.46, ang: 2.35, len: 0.038 * S },
        { y: L.tipH + L.bulbH * 0.58, ang: -2.10, len: 0.032 * S }
    ];
    for (let i = 0; i < lenticelSpecs.length; i++) {
        const ls = lenticelSpecs[i];
        const rSurf = evalBulbR(ls.y) - 0.0015 * S;
        const dAng = ls.len / Math.max(0.03, rSurf);
        const pts = [];
        for (let k = -2; k <= 2; k++) {
            const a = ls.ang + (k / 2) * dAng * 0.5;
            pts.push([Math.sin(a) * rSurf, ls.y + Math.sin(k) * 0.0015 * S, Math.cos(a) * rSurf]);
        }
        const lGeo = makeTaperedTube(pts, [0.002 * S, 0.0036 * S, 0.004 * S, 0.0036 * S, 0.002 * S], 8, 6);
        animGroup.add(makeMesh(`radish_lenticel_${i + 1}`, lGeo, matFlesh));
        lGeo.dispose();
    }

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.totalBulbH - 0.012 * S],
        [L.rCrown * 1.12, L.totalBulbH - 0.008 * S],
        [L.rCrown * 1.24, L.totalBulbH + 0.008 * S],
        [L.rCrown * 1.06, L.totalBulbH + 0.024 * S],
        [0, L.totalBulbH + 0.020 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('radish_crown_collar', collarGeo, matStem)));
    collarGeo.dispose();

    const sproutGeo = makeTaperedTube([
        [0, L.totalBulbH + 0.008 * S, 0],
        [0.006 * S, L.totalBulbH + 0.048 * S, 0.005 * S],
        [-0.004 * S, L.totalBulbH + 0.082 * S, 0.014 * S]
    ], [0.009 * S, 0.007 * S, 0.004 * S], 10, 8);
    animGroup.add(markNamedPart(makeMesh('radish_center_sprout', sproutGeo, matStem)));
    sproutGeo.dispose();

    const glowBudGeo = makeSmoothBlob(0.015 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.0, scaleX: 0.92, scaleY: 1.22, scaleZ: 0.92, seed: 19 });
    const glowBud = markNamedPart(makeMesh('radish_glow_bud', glowBudGeo, matGlowBud));
    glowBud.position.set(-0.004 * S, L.totalBulbH + 0.086 * S, 0.014 * S);
    animGroup.add(glowBud);
    glowBudGeo.dispose();

    for (let i = 0; i < L.leafCount; i++) {
        const ang = (i / L.leafCount) * Math.PI * 2 + 0.42;
        const c = Math.sin(ang);
        const s = Math.cos(ang);
        const tierBoost = (i % 2 === 0) ? 1.08 : 0.92;
        const stemH = 0.098 * S * tierBoost;
        const stemReach = 0.064 * S * tierBoost;
        const rBase = L.rCrown * 0.46;

        const p0 = [c * rBase, L.totalBulbH - 0.006 * S, s * rBase];
        const p1 = [c * (rBase + stemReach * 0.42), L.totalBulbH + stemH * 0.56, s * (rBase + stemReach * 0.42)];
        const p2 = [c * (rBase + stemReach), L.totalBulbH + stemH, s * (rBase + stemReach)];
        const stemGeo = makeTaperedTube([p0, p1, p2], [0.0095 * S, 0.0072 * S, 0.0055 * S], 10, 7);
        animGroup.add(makeMesh(`radish_leaf_stem_${i + 1}`, stemGeo, matStem));
        stemGeo.dispose();

        const leafW = 0.072 * S * tierBoost;
        const leafL = 0.128 * S * tierBoost;
        const leafGroup = makeGroup(`radish_leaf_group_${i + 1}`);
        leafGroup.position.set(p2[0] - c * 0.010 * S, p2[1] - 0.008 * S, p2[2] - s * 0.010 * S);
        leafGroup.rotation.order = 'YXZ';
        leafGroup.rotation.y = ang;
        leafGroup.rotation.x = 0.68 + (i % 2 === 0 ? -0.10 : 0.14) + (rand() - 0.5) * 0.06;
        leafGroup.rotation.z = (rand() - 0.5) * 0.10;
        animGroup.add(leafGroup);

        const bladeGeo = makeCurvedPatch(leafW, leafL, 0.009 * S, 0.020 * S, 0.018 * S, { segX: 6, segY: 8, oval: 0.78 });
        const bladeMesh = makeMesh(`radish_leaf_blade_${i + 1}`, bladeGeo, matLeaf);
        bladeMesh.position.set(0, leafL * 0.42, 0);
        leafGroup.add(bladeMesh);
        bladeGeo.dispose();

        const veinGeo = makeTaperedTube([
            [0, 0, -0.003 * S],
            [0, leafL * 0.44, -0.008 * S],
            [0, leafL * 0.84, -0.014 * S]
        ], [0.0048 * S, 0.0032 * S, 0.0016 * S], 8, 6);
        leafGroup.add(makeMesh(`radish_leaf_vein_${i + 1}`, veinGeo, matStem));
        veinGeo.dispose();
    }

    const dewSpecs = [
        { y: L.tipH + L.bulbH * 0.74, ang: -0.22, r: 0.011 * S },
        { y: L.tipH + L.bulbH * 0.66, ang: 0.16, r: 0.0085 * S },
        { y: L.tipH + L.bulbH * 0.70, ang: 2.55, r: 0.0095 * S },
        { y: L.tipH + L.bulbH * 0.60, ang: -1.85, r: 0.008 * S }
    ];
    for (let i = 0; i < dewSpecs.length; i++) {
        const ds = dewSpecs[i];
        const rSurf = evalBulbR(ds.y) + ds.r * 0.35;
        const dewGeo = makeSmoothBlob(ds.r, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 1.5, scaleX: 1.0, scaleY: 1.18, scaleZ: 0.82, seed: 50 + i });
        const dewMesh = makeMesh(`radish_dew_${i + 1}`, dewGeo, matDew, false);
        dewMesh.position.set(Math.sin(ds.ang) * rSurf, ds.y, Math.cos(ds.ang) * rSurf);
        dewMesh.rotation.y = ds.ang;
        animGroup.add(dewMesh);
        dewGeo.dispose();
    }

    if (hasMarketTag) {
        const twineGeo = wrapRibbonOnSurface(L.rCrown * 1.18, L.totalBulbH + 0.006 * S, L.totalBulbH + 0.032 * S, {
            turns: 2.5, samples: 40, thickness: 0.005 * S, width: 0.008 * S, embed: 0.001 * S, profile: 'round'
        });
        animGroup.add(markNamedPart(makeMesh('radish_twine_wrap', twineGeo, matTwine)));
        twineGeo.dispose();

        const tagAng = 0.52;
        const sinT = Math.sin(tagAng);
        const cosT = Math.cos(tagAng);
        const knotR = L.rCrown * 1.28;
        const knotY = L.totalBulbH + 0.018 * S;
        const knotGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2, seed: 88 });
        const knotMesh = makeMesh('radish_twine_knot', knotGeo, matTwine);
        knotMesh.position.set(sinT * knotR, knotY, cosT * knotR);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        const rTag = L.rBulb + 0.022 * S;
        const tagY = L.tipH + L.bulbH * 0.52;
        const stringGeo = makeTaperedTube([
            [sinT * knotR, knotY, cosT * knotR],
            [sinT * (rTag * 0.88), L.totalBulbH - 0.006 * S, cosT * (rTag * 0.88)],
            [sinT * rTag, tagY + 0.020 * S, cosT * rTag]
        ], 0.0028 * S, 10, 6);
        animGroup.add(makeMesh('radish_tag_string', stringGeo, matTwine));
        stringGeo.dispose();

        const tagGroup = makeGroup('radish_market_tag_group');
        tagGroup.position.set(sinT * rTag, tagY, cosT * rTag);
        tagGroup.rotation.order = 'YXZ';
        tagGroup.rotation.y = tagAng;
        tagGroup.rotation.z = -0.08;
        animGroup.add(tagGroup);

        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.046 * S, 0.009 * S, 0.003 * S, 2, 2.3));
        const tagMesh = markNamedPart(makeMesh('radish_market_tag', tagGeo, matTagWood));
        tagGroup.add(tagMesh);
        tagGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.003 * S, -0.0055 * S],
            [0.0065 * S, -0.0055 * S],
            [0.0065 * S, 0.0055 * S],
            [0.003 * S, 0.0055 * S],
            [0.003 * S, -0.0055 * S]
        ], 12));
        const grommet = makeMesh('radish_tag_grommet', grommetGeo, matBrass);
        grommet.rotation.x = Math.PI * 0.5;
        grommet.position.set(0, 0.016 * S, 0);
        tagGroup.add(grommet);
        grommetGeo.dispose();

        mountSurfaceDecal('radish_tag_decal', tagMesh, matTagDecal, [0.058 * S, 0.036 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tagGroup
        });

        const sliceGroup = makeGroup('radish_companion_slice');
        sliceGroup.position.set(-L.rBulb - L.rSlice * 0.72, 0, L.rBulb * 0.58);
        sliceGroup.rotation.y = 0.42;
        animGroup.add(sliceGroup);

        const rindGeo = makeLatheProfile([
            [0, 0],
            [L.rSlice * 0.94, 0],
            [L.rSlice, L.sliceH * 0.50],
            [L.rSlice * 0.94, L.sliceH],
            [0, L.sliceH]
        ], 18);
        sliceGroup.add(markNamedPart(makeMesh('radish_slice_rind', rindGeo, matSkin)));
        rindGeo.dispose();

        const fleshTopGeo = makeLatheProfile([
            [0, L.sliceH - 0.002 * S],
            [L.rSlice * 0.84, L.sliceH - 0.002 * S],
            [L.rSlice * 0.80, L.sliceH + 0.0035 * S],
            [0, L.sliceH + 0.0045 * S]
        ], 18);
        sliceGroup.add(makeMesh('radish_slice_flesh', fleshTopGeo, matFlesh));
        fleshTopGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalBulbH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_radish_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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