// Asset: cabbage | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'cabbage',
    name: 'Fresh Harvest Cabbage',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'farm_produce'],
    sceneTags: ['cabbage', 'vegetable', 'produce', 'food', 'farm', 'culinary', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'green_savoy', options: ['green_savoy', 'purple_red', 'napa_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        leafSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        leafLayers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasMarketTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Garden Green Savoy', values: { variety: 'green_savoy', accentColor: '', leafSpread: 1.0, leafLayers: 2, hasMarketTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tight Baby Cabbage', values: { variety: 'green_savoy', accentColor: '', leafSpread: 0.75, leafLayers: 1, hasMarketTag: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Prize Purple Harvest', values: { variety: 'purple_red', accentColor: '', leafSpread: 1.25, leafLayers: 3, hasMarketTag: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Morning Dew Glow', values: { variety: 'green_savoy', accentColor: '#7CFF6B', leafSpread: 1.05, leafLayers: 2, hasMarketTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crisp Napa Head', values: { variety: 'napa_cream', accentColor: '#E07A5F', leafSpread: 1.15, leafLayers: 3, hasMarketTag: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['harvest_carrot_bundle', 'artisan_bread_loaf', 'golden_apple_basket', 'farmhouse_produce_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeSmoothBlob, makeLatheProfile, makeCurvedPatch,
        makeTaperedTube, makeRoundedBox, makeStrutBetween, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['green_savoy', 'purple_red', 'napa_cream'], 'green_savoy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const leafSpread = clamp(options.leafSpread, 0.75, 1.30, 1.0);
    const leafLayers = clampInt(options.leafLayers, 1, 3, 2);
    const hasMarketTag = options.hasMarketTag !== undefined ? Boolean(options.hasMarketTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, leafSpread, leafLayers, hasMarketTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags
    });

    const PALETTES = {
        green_savoy: {
            outerLeaf: '#4FA348',
            midLeaf: '#68B852',
            innerHeart: '#9BD66E',
            midrib: '#E6F2C2',
            stem: '#DFE8B5',
            stemPith: '#F7F9E1',
            twine: '#B88952',
            tagCard: '#EEDAB5',
            dew: '#A8F5FF'
        },
        purple_red: {
            outerLeaf: '#6E2B6B',
            midLeaf: '#893884',
            innerHeart: '#B55BA8',
            midrib: '#E6C2E8',
            stem: '#DEC8DF',
            stemPith: '#F5EAF6',
            twine: '#C2935B',
            tagCard: '#F2E0C4',
            dew: '#E0B8FF'
        },
        napa_cream: {
            outerLeaf: '#7BB850',
            midLeaf: '#A2CF6B',
            innerHeart: '#DCE89A',
            midrib: '#F5F7DC',
            stem: '#EFF2D4',
            stemPith: '#FCFDF2',
            twine: '#A67846',
            tagCard: '#F0DEC0',
            dew: '#C4FAFF'
        }
    };

    const pal = PALETTES[variety] || PALETTES.green_savoy;
    const dewHex = resolveHex(accentColor, pal.dew);
    const isNapa = variety === 'napa_cream';

    const L = strictLayout({
        S,
        leafSpread,
        leafLayers,
        stemH: 0.044 * S,
        rStemBot: 0.046 * S,
        rStemTop: 0.058 * S,
        rCore: (isNapa ? 0.118 : 0.132) * S,
        coreScaleY: isNapa ? 1.18 : 0.88,
        coreY: (isNapa ? 0.168 : 0.148) * S,
        leafThickness: 0.015 * S,
        rDew: 0.014 * S,
        tagW: 0.072 * S,
        tagH: 0.092 * S,
        tagD: 0.010 * S
    });

    const matOuterLeaf = makeMat('mat_cabbage_outer', 'organic_skin', {
        color: pal.outerLeaf, roughness: 0.46, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.56, aoTop: 1.04, microKind: 'cloth_fold', normalScale: 0.32
    });
    const matMidLeaf = makeMat('mat_cabbage_mid', 'organic_skin', {
        color: pal.midLeaf, roughness: 0.42, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.60, aoTop: 1.04, microKind: 'cloth_fold', normalScale: 0.26
    });
    const matInnerHeart = makeMat('mat_cabbage_inner', 'organic_skin', {
        color: pal.innerHeart, roughness: 0.38, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.64, aoTop: 1.05
    });
    const matMidrib = makeMat('mat_cabbage_midrib', 'secondary_trim', {
        color: pal.midrib, roughness: 0.34, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.70, aoTop: 1.04
    });
    const matStem = makeMat('mat_cabbage_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.78, metalness: 0.02, microKind: 'cork', normalScale: 0.35
    });
    const matStemPith = makeMat('mat_cabbage_pith', 'secondary_trim', {
        color: pal.stemPith, roughness: 0.74, metalness: 0.0
    });
    const matTwine = makeMat('mat_harvest_twine', 'cloth_accent', {
        color: pal.twine, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket', normalScale: 0.45
    });
    const matTagCard = makeMat('mat_market_tag', 'wood_natural', {
        color: pal.tagCard, roughness: 0.76, metalness: 0.02, microKind: 'wood', normalScale: 0.20
    });
    const matBrass = makeMat('mat_tag_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDew = makeMat('mat_morning_dew', 'emissive_core', {
        color: dewHex, roughness: 0.08, metalness: 0.14,
        emissive: dewHex, emissiveIntensity: nightMode ? 1.25 : 0.08,
        dayEmissive: dewHex, dayEmissiveIntensity: 0.08,
        nightEmissive: dewHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F7E7C8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);

        ctx.fillStyle = '#3B8C5A';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.34, w * 0.18, h * 0.11, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(w * 0.54, h * 0.38, w * 0.15, h * 0.09, 0.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E6F2C2';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.42, h * 0.42);
        ctx.lineTo(w * 0.58, h * 0.28);
        ctx.stroke();

        ctx.fillStyle = '#4A311A';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', w * 0.5, h * 0.64, w * 0.78);
        ctx.fillStyle = '#C93B4B';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('FARM #1', w * 0.5, h * 0.80, w * 0.78);
    }, {
        width: 256, height: 256, roughness: 0.72, metalness: 0.0,
        transparent: false,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: dewHex, nightEmissiveIntensity: 0.22
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.green_savoy;
        const dHex = rHex(applied.accentColor, p.dew);
        if (matByName.mat_cabbage_outer) matByName.mat_cabbage_outer.color.set(p.outerLeaf);
        if (matByName.mat_cabbage_mid) matByName.mat_cabbage_mid.color.set(p.midLeaf);
        if (matByName.mat_cabbage_inner) matByName.mat_cabbage_inner.color.set(p.innerHeart);
        if (matByName.mat_cabbage_midrib) matByName.mat_cabbage_midrib.color.set(p.midrib);
        if (matByName.mat_cabbage_stem) matByName.mat_cabbage_stem.color.set(p.stem);
        if (matByName.mat_cabbage_pith) matByName.mat_cabbage_pith.color.set(p.stemPith);
        if (matByName.mat_harvest_twine) matByName.mat_harvest_twine.color.set(p.twine);
        if (matByName.mat_market_tag) matByName.mat_market_tag.color.set(p.tagCard);
        if (matByName.mat_morning_dew) {
            matByName.mat_morning_dew.color.set(dHex);
            setDayEmissive(matByName.mat_morning_dew, dHex, 0.08);
            setNightEmissive(matByName.mat_morning_dew, dHex, 1.25);
        }
        if (matByName.mat_tag_decal) {
            setDayEmissive(matByName.mat_tag_decal, '#000000', 0.0);
            setNightEmissive(matByName.mat_tag_decal, dHex, 0.22);
        }
    });

    // 1. Cut Stem Base & Calyx Collar (Grounds cabbage cleanly at y = 0)
    const stemGeo = makeLatheProfile([
        [0, 0],
        [L.rStemBot, 0],
        [L.rStemBot * 1.05, L.stemH * 0.28],
        [L.rStemTop, L.stemH * 0.85],
        [L.rStemTop * 1.18, L.stemH + 0.022 * S],
        [0, L.stemH + 0.028 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('cabbage_stem_base', stemGeo, matStem)));
    stemGeo.dispose();

    const pithGeo = makeLatheProfile([
        [0, 0.001 * S],
        [L.rStemBot * 0.68, 0.001 * S],
        [L.rStemBot * 0.62, 0.009 * S],
        [0, 0.009 * S]
    ], 12);
    animGroup.add(makeMesh('cabbage_stem_pith', pithGeo, matStemPith));
    pithGeo.dispose();

    const calyxGeo = makeLatheProfile([
        [0, L.stemH * 0.65],
        [L.rStemTop * 1.15, L.stemH * 0.70],
        [L.rCore * 0.72, L.stemH + 0.032 * S],
        [L.rCore * 0.56, L.stemH + 0.056 * S],
        [0, L.stemH + 0.056 * S]
    ], 16);
    animGroup.add(makeMesh('cabbage_base_calyx', calyxGeo, matMidrib));
    calyxGeo.dispose();

    // 2. Plump Inner Cabbage Heart
    const coreGeo = makeSmoothBlob(L.rCore, {
        wSeg: 18, hSeg: 14, amp: 0.055, freq: 2.8,
        scaleX: 1.04, scaleY: L.coreScaleY, scaleZ: 1.02, seed: 42
    });
    const coreMesh = markNamedPart(makeMesh('cabbage_inner_core', coreGeo, matInnerHeart));
    coreMesh.position.set(0, L.coreY, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    // 3. Tightly Overlapping Crown Petals (Top-Down Spiral Signature)
    const crownCount = 3;
    const crownH = L.rCore * L.coreScaleY * 1.25;
    const crownW = L.rCore * 1.48;
    for (let i = 0; i < crownCount; i++) {
        const ang = (i * Math.PI * 2) / crownCount + 0.35;
        const rOff = L.rCore * 0.56 + i * 0.008 * S;
        const crownGeo = makeCurvedPatch(crownW, crownH, L.leafThickness * 0.92, 0.32, 0.34, {
            segX: 7, segY: 7, oval: 0.90
        });
        const crownMesh = makeMesh(`cabbage_crown_leaf_${i + 1}`, crownGeo, i === 0 ? matInnerHeart : matMidLeaf);
        crownMesh.position.set(
            Math.sin(ang) * rOff,
            L.coreY + L.rCore * L.coreScaleY * 0.42 + i * 0.005 * S,
            Math.cos(ang) * rOff
        );
        crownMesh.rotation.order = 'YXZ';
        crownMesh.rotation.set(
            -0.92 + (rand() - 0.5) * 0.08,
            ang,
            (rand() - 0.5) * 0.14
        );
        animGroup.add(crownMesh);
        crownGeo.dispose();
    }

    // 4. Multi-Tier Cupped Outer Leaves + Sculpted Creamy Midrib Veins
    let maxOuterRadius = L.rCore * 1.08;
    const dewAnchors = [];

    for (let tier = 0; tier < L.leafLayers; tier++) {
        const isOutermost = tier === L.leafLayers - 1;
        const count = tier === 0 ? 5 : 6;
        const tierFrac = L.leafLayers === 1 ? 1.0 : tier / (L.leafLayers - 1);
        const rRing = L.rCore * (0.94 + tier * 0.145 * L.leafSpread);
        const leafW = L.rCore * (1.42 + tier * 0.16 * L.leafSpread);
        const leafH = L.rCore * L.coreScaleY * (1.62 + tier * 0.15);
        const tiltOut = (-0.20 + tier * 0.22) * L.leafSpread;
        const leafMat = tier === 0 ? matMidLeaf : matOuterLeaf;
        const azOffset = tier * (Math.PI / count) + 0.18;

        if (rRing + L.leafThickness > maxOuterRadius) {
            maxOuterRadius = rRing + L.leafThickness + 0.015 * S * L.leafSpread;
        }

        for (let i = 0; i < count; i++) {
            const ang = azOffset + (i * Math.PI * 2) / count + (rand() - 0.5) * 0.09;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const yJitter = (rand() - 0.5) * 0.010 * S;
            const leafCenterY = L.coreY - 0.012 * S + tier * 0.008 * S + yJitter;

            const leafGeo = makeCurvedPatch(
                leafW, leafH, L.leafThickness,
                0.28 - tier * 0.04,
                0.24 - tier * 0.03,
                { segX: 6, segY: 6, oval: 0.88 }
            );
            const leafMesh = makeMesh(`cabbage_leaf_t${tier + 1}_${i + 1}`, leafGeo, leafMat);
            leafMesh.position.set(s * rRing, leafCenterY, c * rRing);
            leafMesh.rotation.order = 'YXZ';
            leafMesh.rotation.set(
                tiltOut + (rand() - 0.5) * 0.08,
                ang,
                (rand() - 0.5) * 0.10
            );
            animGroup.add(leafMesh);
            leafGeo.dispose();

            // Thick Crisp Midrib Vein running from base stem up the outer spine of each leaf
            const ribPts = [];
            const ribRadii = [];
            for (let k = 0; k <= 4; k++) {
                const u = k / 4;
                const yRib = L.stemH * 0.85 + u * (leafH * 0.78);
                const flareFactor = Math.sin(u * Math.PI * 0.72);
                const rRib = L.rStemTop * 0.92 + (rRing - L.rStemTop * 0.92 + 0.009 * S + u * 0.022 * S * L.leafSpread * tierFrac) * flareFactor;
                ribPts.push([s * rRib, yRib, c * rRib]);
                ribRadii.push((0.0145 - u * 0.0095) * S);
            }
            const ribGeo = makeTaperedTube(ribPts, ribRadii, 6, 5, { profile: 'd_trim' });
            animGroup.add(makeMesh(`cabbage_midrib_t${tier + 1}_${i + 1}`, ribGeo, matMidrib));
            ribGeo.dispose();

            if (isOutermost && i < 4) {
                const uDew = 0.56 + (i % 2) * 0.14;
                const dewR = rRing + 0.010 * S + tierFrac * 0.014 * S * L.leafSpread;
                dewAnchors.push([
                    s * dewR + c * (i % 2 === 0 ? 0.022 : -0.022) * S,
                    leafCenterY + leafH * (uDew - 0.42),
                    c * dewR - s * (i % 2 === 0 ? 0.022 : -0.022) * S
                ]);
            }
        }
    }

    // 5. Glossy Morning Dewdrops (Embedded 30% into outer leaf faces; subtle night accent)
    const dewGeo = makeSmoothBlob(L.rDew, {
        wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0,
        scaleX: 1.0, scaleY: 1.15, scaleZ: 0.78, seed: 7
    });
    for (let i = 0; i < dewAnchors.length; i++) {
        const [dx, dy, dz] = dewAnchors[i];
        const dewMesh = makeMesh(`cabbage_dewdrop_${i + 1}`, dewGeo, matDew, false);
        dewMesh.position.set(dx, dy, dz);
        dewMesh.scale.setScalar(0.82 + (i % 3) * 0.14);
        dewMesh.lookAt(dx * 2.0, dy + 0.04 * S, dz * 2.0);
        animGroup.add(dewMesh);
    }
    dewGeo.dispose();

    // 6. Optional Farm Twine Wrap & Market Harvest Tag (Structure Knob)
    if (hasMarketTag) {
        const twineY0 = L.coreY - 0.036 * S;
        const twineY1 = L.coreY + 0.012 * S;
        const rTwineBase = maxOuterRadius + 0.004 * S;

        const twineGeo = wrapRibbonOnSurface(
            (_y, t) => rTwineBase + Math.sin(t * Math.PI) * 0.008 * S,
            twineY0, twineY1,
            { turns: 1.35, samples: 40, thickness: 0.009 * S, width: 0.011 * S, embed: 0.003 * S, profile: 'round' }
        );
        animGroup.add(markNamedPart(makeMesh('cabbage_twine_band', twineGeo, matTwine)));
        twineGeo.dispose();

        const tagAng = 0.46;
        const sinT = Math.sin(tagAng);
        const cosT = Math.cos(tagAng);
        const knotPos = [sinT * (rTwineBase + 0.006 * S), L.coreY - 0.006 * S, cosT * (rTwineBase + 0.006 * S)];

        const knotGeo = makeSmoothBlob(0.014 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.2, scaleY: 0.9, scaleZ: 1.0, seed: 19 });
        const knotMesh = makeMesh('cabbage_twine_knot', knotGeo, matTwine);
        knotMesh.position.set(knotPos[0], knotPos[1], knotPos[2]);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        const rTagOuter = rTwineBase + 0.026 * S;
        const tagCenterY = Math.max(L.tagH * 0.56, L.coreY - 0.042 * S);
        const tagPos = [sinT * rTagOuter, tagCenterY, cosT * rTagOuter];
        const eyeletPos = [sinT * (rTagOuter - 0.002 * S), tagCenterY + L.tagH * 0.38, cosT * (rTagOuter - 0.002 * S)];

        makeStrutBetween('cabbage_tag_cord', knotPos, eyeletPos, 0.0045 * S, matTwine, {
            embed: 0.006 * S, radialSeg: 6, parent: animGroup
        });

        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.004 * S, 2, 2.4));
        const tagMesh = markNamedPart(makeMesh('cabbage_market_tag', tagGeo, matTagCard));
        tagMesh.position.set(tagPos[0], tagPos[1], tagPos[2]);
        tagMesh.rotation.order = 'YXZ';
        tagMesh.rotation.set(-0.14, tagAng, 0.06);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        const eyeletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.004 * S, -0.006 * S], [0.009 * S, -0.006 * S],
            [0.009 * S, 0.006 * S], [0.004 * S, 0.006 * S], [0.004 * S, -0.006 * S]
        ], 10));
        const eyeletMesh = makeMesh('cabbage_tag_eyelet', eyeletGeo, matBrass);
        eyeletMesh.position.set(0, L.tagH * 0.38, 0);
        eyeletMesh.rotation.x = Math.PI * 0.5;
        tagMesh.add(eyeletMesh);
        eyeletGeo.dispose();

        mountSurfaceDecal('cabbage_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.86, L.tagH * 0.78], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.006 * S], conformToSurface: 'auto'
        });
    }

    // 7. Standard Pickup Socket & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], {
        provides: 'pickup',
        envelope: { radius: Number(maxOuterRadius.toFixed(3)), height: Number((L.coreY * 2).toFixed(3)) }
    });
    addAutoCollider(animGroup, {
        name: 'col_cabbage_main', type: 'sphere', parentNode: animGroup, layer: 'pickup'
    });

    void roleProfile;

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}