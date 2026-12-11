// Asset: mason_jar_preserves | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted artisan mason jar preserves with clear glass, opaque glossy fruit jam, suspended chunks,
// ribbed metal canning lid with wire bail clasp, conformed front/back orchard labels, and optional gingham bonnet.

export const meta = {
    id: 'mason_jar_preserves',
    name: 'Mason Jar Preserves',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'pantry_prop'],
    sceneTags: ['mason_jar', 'preserves', 'jam', 'food', 'pantry', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'strawberry', options: ['strawberry', 'honey_peach', 'blueberry', 'marmalade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.45, max: 0.90, step: 0.05 },
        jarHeight: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.42, step: 0.02 },
        hasClothBonnet: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Strawberry Country Jam',
            values: { flavor: 'strawberry', accentColor: '', fillRatio: 0.78, jarHeight: 0.32, hasClothBonnet: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Small Honey Pot',
            values: { flavor: 'honey_peach', accentColor: '', fillRatio: 0.55, jarHeight: 0.24, hasClothBonnet: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Tall Blueberry Reserve',
            values: { flavor: 'blueberry', accentColor: '', fillRatio: 0.88, jarHeight: 0.40, hasClothBonnet: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Candlelit Honey Glow',
            values: { flavor: 'honey_peach', accentColor: '#FF9E2C', fillRatio: 0.80, jarHeight: 0.34, hasClothBonnet: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Seville Marmalade',
            values: { flavor: 'marmalade', accentColor: '', fillRatio: 0.72, jarHeight: 0.36, hasClothBonnet: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['artisan_sourdough_loaf', 'honeycomb_dipper_pot', 'rustic_picnic_basket', 'wooden_pantry_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['strawberry', 'honey_peach', 'blueberry', 'marmalade'], 'strawberry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.90, 0.78);
    const jarHeight = clamp(options.jarHeight, 0.24, 0.42, 0.32);
    const hasClothBonnet = options.hasClothBonnet !== undefined ? Boolean(options.hasClothBonnet) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, fillRatio, jarHeight, hasClothBonnet, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        strawberry: {
            title: 'STRAWBERRY', subtitle: 'ORCHARD PRESERVES', batch: 'BATCH #14 · NET 450G',
            jam: '#C6283B', chunk: '#7F1222', cloth: '#D4424E', lid: '#D4A24C',
            seal: '#B82535', sealGlow: '#FF6B7A', labelAccent: '#C6283B', gasket: '#D97B59'
        },
        honey_peach: {
            title: 'HONEY PEACH', subtitle: 'SUN-RIPENED JAM', batch: 'BATCH #08 · NET 450G',
            jam: '#E09226', chunk: '#F5B84B', cloth: '#5B9A68', lid: '#D8A94E',
            seal: '#C97A1E', sealGlow: '#FFAE38', labelAccent: '#D17D1B', gasket: '#E6CFA8'
        },
        blueberry: {
            title: 'BLUEBERRY', subtitle: 'WILD BERRY COMPOTE', batch: 'BATCH #22 · NET 450G',
            jam: '#3D2C7A', chunk: '#1F1547', cloth: '#4A77CC', lid: '#B8C4D0',
            seal: '#4B3A94', sealGlow: '#8C7BFF', labelAccent: '#3D2C7A', gasket: '#C8B8A6'
        },
        marmalade: {
            title: 'MARMALADE', subtitle: 'SEVILLE CITRUS PEEL', batch: 'BATCH #05 · NET 450G',
            jam: '#DE6218', chunk: '#F29F24', cloth: '#D49828', lid: '#C98544',
            seal: '#C45314', sealGlow: '#FF9436', labelAccent: '#C95412', gasket: '#DFC59B'
        }
    };
    const pal = PALETTES[flavor] || PALETTES.strawberry;
    const jamHex = resolveHex(accentColor, pal.jam);
    const glowHex = resolveHex(accentColor, pal.sealGlow);

    const L = strictLayout({
        S,
        bodyH: jarHeight * S,
        rBody: 0.116 * S,
        rBase: 0.100 * S,
        rNeck: 0.086 * S,
        neckH: 0.052 * S,
        lidH: 0.034 * S,
        rLid: 0.098 * S,
        jamBotY: 0.016 * S,
        jamTopY: 0.016 * S + (jarHeight * S * 0.80 - 0.016 * S) * fillRatio,
        topY: jarHeight * S + 0.052 * S + 0.034 * S
    });

    const evalOuterR = (y) => {
        if (y <= 0.012 * S) return L.rBase * 0.84 + (L.rBase - L.rBase * 0.84) * Math.max(0, y / (0.012 * S));
        if (y <= 0.044 * S) {
            const u = (y - 0.012 * S) / (0.032 * S);
            return L.rBase + (L.rBody - L.rBase) * Math.sin(u * Math.PI * 0.5);
        }
        if (y <= L.bodyH * 0.76) return L.rBody;
        if (y <= L.bodyH) {
            const u = (y - L.bodyH * 0.76) / (L.bodyH * 0.24);
            return L.rBody + (L.rNeck - L.rBody) * (0.5 - 0.5 * Math.cos(u * Math.PI));
        }
        if (y <= L.bodyH + L.neckH * 0.78) return L.rNeck;
        return L.rNeck * 1.07;
    };

    const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
        color: '#E4F5FF', roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false, renderOrder: 4
    });
    const matJam = makeMat('mat_preserves_jam', 'organic_skin', {
        color: jamHex, roughness: 0.14, metalness: 0.04,
        aoMode: 'warm', aoBottom: 0.78, aoTop: 1.04
    });
    const matChunk = makeMat('mat_fruit_chunk', 'organic_skin', {
        color: pal.chunk, roughness: 0.22, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.82, aoTop: 1.02
    });
    const matLidMetal = makeMat('mat_lid_metal', 'metal_hardware', {
        color: pal.lid, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matGasket = makeMat('mat_rubber_gasket', 'secondary_trim', {
        color: pal.gasket, roughness: 0.78, metalness: 0.0, microKind: 'rubber'
    });
    const matCloth = makeMat('mat_cloth_bonnet', 'cloth_accent', {
        color: pal.cloth, roughness: 0.85, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTwine = makeMat('mat_twine_hemp', 'wood_natural', {
        color: '#B8956A', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matKraft = makeMat('mat_kraft_tag', 'wood_natural', {
        color: '#E5CFA8', roughness: 0.82, metalness: 0.0, microKind: 'cork'
    });
    const matSeal = makeMat('mat_seal_emissive', 'emissive_core', {
        color: pal.seal, roughness: 0.28, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matFrontLabel = makeCanvasDecal('mat_jar_front_label', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 16;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, 22);
        ctx.fill();
        ctx.strokeStyle = pal.labelAccent;
        ctx.lineWidth = 8;
        ctx.stroke();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(pad + 14, pad + 14, w - (pad + 14) * 2, h - (pad + 14) * 2, 14);
        ctx.stroke();

        ctx.fillStyle = pal.labelAccent;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.28, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4B8B46';
        ctx.beginPath();
        ctx.ellipse(w * 0.5 - 12, h * 0.17, 14, 7, -0.45, 0, Math.PI * 2);
        ctx.ellipse(w * 0.5 + 12, h * 0.17, 14, 7, 0.45, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#3B281E';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.fillText(pal.title, w * 0.5, h * 0.56, w - 96);

        ctx.fillStyle = pal.labelAccent;
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText(pal.subtitle, w * 0.5, h * 0.72, w - 96);

        ctx.fillStyle = '#7A6252';
        ctx.font = 'bold 16px monospace';
        ctx.fillText('HOMEMADE · EST. 1924', w * 0.5, h * 0.84, w - 110);
    }, { width: 512, height: 384, roughness: 0.78, metalness: 0.0 });

    const matBackLabel = makeCanvasDecal('mat_jar_back_label', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 16;
        ctx.fillStyle = '#FAF0DC';
        ctx.beginPath();
        ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, 16);
        ctx.fill();
        ctx.strokeStyle = '#9C7B5C';
        ctx.lineWidth = 5;
        ctx.stroke();

        ctx.fillStyle = '#3B281E';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('SMALL-BATCH PANTRY', w * 0.5, h * 0.26, w - 64);

        ctx.fillStyle = '#6E5542';
        ctx.font = '18px monospace';
        ctx.fillText('FRUIT · CANE SUGAR · LEMON', w * 0.5, h * 0.50, w - 64);
        ctx.fillText(pal.batch, w * 0.5, h * 0.72, w - 64);
    }, { width: 384, height: 256, roughness: 0.80, metalness: 0.0 });

    const matLidStamp = makeCanvasDecal('mat_jar_lid_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E6C27A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#8F6422';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#5C3C14';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 30px Georgia, serif';
        ctx.fillText('FRESH', w * 0.5, h * 0.40, w * 0.62);
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('SEALED', w * 0.5, h * 0.60, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.strawberry;
        const jHex = rHex(applied.accentColor, p.jam);
        const gHex = rHex(applied.accentColor, p.sealGlow);
        if (matByName.mat_preserves_jam) matByName.mat_preserves_jam.color.set(jHex);
        if (matByName.mat_fruit_chunk) matByName.mat_fruit_chunk.color.set(p.chunk);
        if (matByName.mat_cloth_bonnet) matByName.mat_cloth_bonnet.color.set(p.cloth);
        if (matByName.mat_lid_metal) matByName.mat_lid_metal.color.set(p.lid);
        if (matByName.mat_rubber_gasket) matByName.mat_rubber_gasket.color.set(p.gasket);
        if (matByName.mat_seal_emissive) {
            matByName.mat_seal_emissive.color.set(p.seal);
            setDayEmissive(matByName.mat_seal_emissive, gHex, 0.06);
            setNightEmissive(matByName.mat_seal_emissive, gHex, 1.35);
        }
    });

    // Primary: Outer Clear Mason Glass Body (Watertight Lathe Profile)
    const glassPts = [
        [0, 0],
        [L.rBase * 0.84, 0],
        [L.rBase, 0.012 * S],
        [L.rBody, 0.044 * S],
        [L.rBody, L.bodyH * 0.76],
        [L.rBody * 0.95, L.bodyH * 0.86],
        [L.rNeck * 1.04, L.bodyH * 0.95],
        [L.rNeck, L.bodyH],
        [L.rNeck, L.bodyH + L.neckH * 0.76],
        [L.rNeck * 1.07, L.bodyH + L.neckH * 0.88],
        [L.rNeck * 0.88, L.bodyH + L.neckH],
        [0, L.bodyH + L.neckH]
    ];
    const glassGeo = makeLatheProfile(glassPts, 24);
    const glassMesh = markNamedPart(makeMesh('jar_outer_glass', glassGeo, matGlass, false));
    animGroup.add(glassMesh);
    glassGeo.dispose();

    // Subtle Embossed Corner Glass Flutes (Staggered at 45° + 90°k, clear of front/back labels)
    const fluteH = L.bodyH * 0.62;
    const fluteGeo = makeRoundedBox(0.014 * S, fluteH, 0.010 * S, 0.004 * S, 2, 2.3);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const flute = makeMesh(`jar_embossed_rib_${i + 1}`, fluteGeo, matGlass, false);
        flute.position.set(Math.cos(ang) * (L.rBody + 0.001 * S), L.bodyH * 0.42, Math.sin(ang) * (L.rBody + 0.001 * S));
        flute.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    // Primary Interior: Opaque Glossy Preserves Core + Meniscus (Zero Z-Sort Flicker)
    const rJamBase = L.rBase * 0.86;
    const rJamBody = L.rBody * 0.88;
    const rJamTop = evalOuterR(L.jamTopY) * 0.86;
    const jamGeo = makeLatheProfile([
        [0, L.jamBotY],
        [rJamBase, L.jamBotY],
        [rJamBody, Math.min(L.jamTopY * 0.45, 0.052 * S)],
        [rJamBody, Math.max(L.jamBotY + 0.02 * S, Math.min(L.jamTopY - 0.012 * S, L.bodyH * 0.74))],
        [rJamTop, L.jamTopY],
        [rJamTop * 0.76, L.jamTopY - 0.005 * S],
        [0, L.jamTopY - 0.007 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('jar_preserves_body', jamGeo, matJam, false)));
    jamGeo.dispose();

    // Glossy Preserves Meniscus Bead Ring
    const meniscusGeo = makeLatheProfile([
        [rJamTop * 0.84, L.jamTopY - 0.004 * S],
        [rJamTop * 1.01, L.jamTopY - 0.002 * S],
        [rJamTop * 1.01, L.jamTopY + 0.006 * S],
        [rJamTop * 0.86, L.jamTopY + 0.003 * S]
    ], 18);
    animGroup.add(makeMesh('jar_preserves_meniscus', meniscusGeo, matJam, false));
    meniscusGeo.dispose();

    // Suspended & Floating Fruit Chunks (Visible through glass + top-down meniscus)
    const chunkLayouts = [
        [0.45, 0.28, 0.78, 0.022],
        [1.35, 0.52, 0.76, 0.020],
        [2.25, 0.34, 0.78, 0.023],
        [3.15, 0.64, 0.75, 0.019],
        [4.05, 0.40, 0.78, 0.021],
        [5.05, 0.58, 0.76, 0.020],
        [0.95, 0.98, 0.42, 0.019],
        [3.75, 0.98, 0.36, 0.018]
    ];
    for (let i = 0; i < chunkLayouts.length; i++) {
        const [ang, hFrac, rFrac, rChunk] = chunkLayouts[i];
        const cy = hFrac >= 0.95
            ? L.jamTopY - 0.002 * S
            : L.jamBotY + (L.jamTopY - L.jamBotY - 0.024 * S) * hFrac + 0.010 * S;
        const maxR = Math.min(rJamBody, evalOuterR(cy) * 0.86) - rChunk * S * 0.5;
        const rad = Math.max(0.01 * S, maxR * rFrac);
        const cGeo = makeSmoothBlob(rChunk * S, {
            wSeg: 10, hSeg: 8, amp: 0.18, freq: 2.2,
            scaleX: 1.15, scaleY: 0.78, scaleZ: 0.95, seed: 101 + i * 17
        });
        const chunk = makeMesh(`jar_fruit_chunk_${i + 1}`, cGeo, matChunk, false);
        chunk.position.set(Math.cos(ang) * rad, cy, Math.sin(ang) * rad);
        chunk.rotation.set((rand() - 0.5) * 0.6, ang, (rand() - 0.5) * 0.5);
        animGroup.add(chunk);
        cGeo.dispose();
    }

    // Secondary: Rubber Sealing Gasket & Ribbed Metal Canning Lid
    const gasketGeo = makeLatheProfile([
        [L.rNeck * 0.94, L.bodyH + L.neckH * 0.22],
        [L.rLid * 1.03, L.bodyH + L.neckH * 0.24],
        [L.rLid * 1.03, L.bodyH + L.neckH * 0.38],
        [L.rNeck * 0.94, L.bodyH + L.neckH * 0.40]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('jar_rubber_gasket', gasketGeo, matGasket)));
    gasketGeo.dispose();

    const lidBandY0 = L.bodyH + L.neckH * 0.36;
    const lidBandY1 = L.topY;
    const lidBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, lidBandY0],
        [L.rLid, lidBandY0 + 0.004 * S],
        [L.rLid, lidBandY1 - 0.006 * S],
        [L.rLid * 0.90, lidBandY1],
        [L.rLid * 0.84, lidBandY1],
        [L.rLid * 0.84, lidBandY1 - 0.007 * S],
        [L.rNeck * 0.96, lidBandY1 - 0.007 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('jar_lid_band', lidBandGeo, matLidMetal)));
    lidBandGeo.dispose();

    const lidDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, lidBandY1 - 0.012 * S],
        [L.rLid * 0.85, lidBandY1 - 0.012 * S],
        [L.rLid * 0.85, lidBandY1 - 0.005 * S],
        [L.rLid * 0.68, lidBandY1 - 0.002 * S],
        [0, lidBandY1 - 0.002 * S]
    ], 20));
    const lidDiscMesh = markNamedPart(makeMesh('jar_lid_disc', lidDiscGeo, matLidMetal));
    animGroup.add(lidDiscMesh);
    lidDiscGeo.dispose();

    // Knurled Grip Ribs around Metal Screw Band (12x)
    const lidRibGeo = makeRoundedBox(0.008 * S, (lidBandY1 - lidBandY0) * 0.68, 0.006 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const rib = makeMesh(`jar_lid_rib_${i + 1}`, lidRibGeo, matLidMetal);
        rib.position.set(Math.cos(a) * (L.rLid + 0.001 * S), (lidBandY0 + lidBandY1) * 0.5, Math.sin(a) * (L.rLid + 0.001 * S));
        rib.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(rib);
    }
    lidRibGeo.dispose();

    // Vintage Wire Bail Clasp Hardware (Side Lugs + Rear Hinge + Front Shoulder Lever)
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.018 * S, 0.004 * S, 2, 2.3));
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const lug = makeMesh(`jar_bail_lug_${tag}`, lugGeo, matLidMetal);
        lug.position.set(sgn * (L.rNeck + 0.008 * S), L.bodyH + L.neckH * 0.24, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const rearBailPts = [
        [L.rNeck + 0.008 * S, L.bodyH + L.neckH * 0.24, 0],
        [L.rLid * 0.96, L.bodyH + L.neckH * 0.44, -L.rLid * 0.72],
        [0, L.bodyH + L.neckH * 0.52, -(L.rLid + 0.012 * S)],
        [-L.rLid * 0.96, L.bodyH + L.neckH * 0.44, -L.rLid * 0.72],
        [-(L.rNeck + 0.008 * S), L.bodyH + L.neckH * 0.24, 0]
    ];
    const rearBailGeo = makeTaperedTube(rearBailPts, 0.0045 * S, 14, 6);
    animGroup.add(makeMesh('jar_bail_rear_wire', rearBailGeo, matLidMetal));
    rearBailGeo.dispose();

    const leverY = L.bodyH * 0.87;
    const leverR = evalOuterR(leverY) + 0.014 * S;
    const frontBailPts = [
        [L.rNeck + 0.008 * S, L.bodyH + L.neckH * 0.24, 0],
        [L.rBody * 0.84, L.bodyH * 0.94, L.rBody * 0.68],
        [0.026 * S, leverY, leverR],
        [-0.026 * S, leverY, leverR],
        [-L.rBody * 0.84, L.bodyH * 0.94, L.rBody * 0.68],
        [-(L.rNeck + 0.008 * S), L.bodyH + L.neckH * 0.24, 0]
    ];
    const frontBailGeo = makeTaperedTube(frontBailPts, 0.0045 * S, 16, 6);
    animGroup.add(makeMesh('jar_bail_front_lever', frontBailGeo, matLidMetal));
    frontBailGeo.dispose();

    // Conformed Front & Back Orchard Labels
    mountSurfaceDecal('jar_front_label_decal', glassMesh, matFrontLabel, [L.rBody * 1.48, L.bodyH * 0.44], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -L.bodyH * 0.06]
    });
    mountSurfaceDecal('jar_back_label_decal', glassMesh, matBackLabel, [L.rBody * 1.18, L.bodyH * 0.30], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -L.bodyH * 0.08]
    });

    // Structure Branch: Artisanal Cloth Bonnet + Twine Bow + Hanging Kraft Tag vs Bare Stamped Lid
    if (hasClothBonnet) {
        const bonnetGeo = makeLatheProfile([
            [0, lidBandY1 + 0.008 * S],
            [L.rLid * 0.92, lidBandY1 + 0.007 * S],
            [L.rLid * 1.07, lidBandY1 - 0.006 * S],
            [L.rLid * 1.09, L.bodyH + L.neckH * 0.42],
            [L.rNeck * 1.13, L.bodyH + L.neckH * 0.24],
            [L.rBody * 1.06, L.bodyH * 0.94],
            [L.rBody * 1.09, L.bodyH * 0.87],
            [L.rBody * 0.99, L.bodyH * 0.87]
        ], 24);
        animGroup.add(markNamedPart(makeMesh('jar_cloth_bonnet', bonnetGeo, matCloth)));
        bonnetGeo.dispose();

        // 12 Scalloped Cloth Pleat Frills around Bonnet Hem
        const pleatGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.0, scaleX: 1.05, scaleY: 1.35, scaleZ: 0.55, seed: 42 });
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const pleat = makeMesh(`jar_bonnet_pleat_${i + 1}`, pleatGeo, matCloth);
            pleat.position.set(Math.cos(a) * (L.rBody * 1.04), L.bodyH * 0.90, Math.sin(a) * (L.rBody * 1.04));
            pleat.rotation.set(0.28 + (rand() - 0.5) * 0.08, -a + Math.PI * 0.5, (rand() - 0.5) * 0.08);
            animGroup.add(pleat);
        }
        pleatGeo.dispose();

        // Braided Hemp Twine Wrap around Bonnet Neck
        const twineGeo = wrapRibbonOnSurface(L.rNeck * 1.15, L.bodyH + L.neckH * 0.16, L.bodyH + L.neckH * 0.34, {
            turns: 2.5, samples: 40, thickness: 0.006 * S, width: 0.007 * S, embed: 0.001 * S, profile: 'round'
        });
        animGroup.add(markNamedPart(makeMesh('jar_twine_wrap', twineGeo, matTwine)));
        twineGeo.dispose();

        // Front Asymmetric Twine Bow + Wax Seal Charm
        const bowY = L.bodyH + L.neckH * 0.25;
        const bowZ = L.rNeck * 1.19;
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const loopPts = [
                [0, bowY, bowZ],
                [sgn * 0.022 * S, bowY + 0.016 * S, bowZ + 0.016 * S],
                [sgn * 0.038 * S, bowY + 0.004 * S, bowZ + 0.010 * S],
                [sgn * 0.024 * S, bowY - 0.010 * S, bowZ + 0.014 * S],
                [0, bowY, bowZ]
            ];
            const loopGeo = makeTaperedTube(loopPts, 0.0045 * S, 12, 6);
            animGroup.add(makeMesh(`jar_twine_bow_${tag}`, loopGeo, matTwine));
            loopGeo.dispose();
        }

        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.020 * S, 0.004 * S], [0.015 * S, 0.008 * S], [0, 0.008 * S]
        ], 14));
        const sealMesh = markNamedPart(makeMesh('jar_wax_seal', sealGeo, matSeal));
        sealMesh.position.set(0, bowY, bowZ + 0.006 * S);
        sealMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(sealMesh);
        sealGeo.dispose();

        // Hanging Kraft Paper Tag (Staggered at +34° azimuth, full-height clearance outside glass)
        const tagAng = 0.60;
        const tagYTop = L.bodyH * 0.72;
        const tagYBot = L.bodyH * 0.48;
        const tagMaxR = Math.max(evalOuterR(tagYTop), evalOuterR(tagYBot), L.rBody) + 0.014 * S;
        const tagX = Math.sin(tagAng) * tagMaxR;
        const tagZ = Math.cos(tagAng) * tagMaxR;

        const cordGeo = makeTaperedTube([
            [0, bowY, bowZ],
            [tagX * 0.62, L.bodyH * 0.90, tagZ * 0.96],
            [tagX, tagYTop + 0.008 * S, tagZ]
        ], 0.0028 * S, 10, 6);
        animGroup.add(makeMesh('jar_tag_cord', cordGeo, matTwine));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(0.044 * S, tagYTop - tagYBot, 0.005 * S, 0.002 * S, 1, 2.3);
        const tagMesh = markNamedPart(makeMesh('jar_hanging_tag', tagGeo, matKraft));
        tagMesh.position.set(tagX, (tagYTop + tagYBot) * 0.5, tagZ);
        tagMesh.rotation.set(0.04, tagAng, -0.07 + (rand() - 0.5) * 0.05);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        const eyeletGeo = new THREE.TorusGeometry(0.0045 * S, 0.0016 * S, 6, 12);
        const eyelet = makeMesh('jar_tag_eyelet', eyeletGeo, matLidMetal);
        eyelet.position.set(tagX, tagYTop - 0.006 * S, tagZ + Math.cos(tagAng) * 0.002 * S);
        eyelet.rotation.y = tagAng;
        animGroup.add(eyelet);
        eyeletGeo.dispose();
    } else {
        // Bare Canning Lid Top Stamp Decal + Small Neck Seal Charm
        mountSurfaceDecal('jar_lid_stamp_decal', lidDiscMesh, matLidStamp, [L.rLid * 1.48, L.rLid * 1.48], {
            face: '+y', shape: 'circle', surfaceOffset: 0.004
        });
        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.017 * S, 0.004 * S], [0.012 * S, 0.007 * S], [0, 0.007 * S]
        ], 14));
        const sealMesh = markNamedPart(makeMesh('jar_wax_seal', sealGeo, matSeal));
        sealMesh.position.set(0, leverY, leverR + 0.002 * S);
        sealMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(sealMesh);
        sealGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('top_stack', animGroup, [0, L.topY + (hasClothBonnet ? 0.008 * S : 0), 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_mason_jar_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}