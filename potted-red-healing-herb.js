// Asset: potted_red_healing_herb | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'potted_red_healing_herb',
    name: 'Potted Red Healing Herb',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_herb'],
    sceneTags: ['herb', 'healing', 'red_herb', 'pot', 'terracotta', 'loot', 'pickup', 'survival', 'rpg', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        potFinish: { type: 'select', group: 'style', default: 'terracotta', options: ['terracotta', 'glazed_jade', 'dark_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageDensity: { type: 'select', group: 'proportion', default: 'lush', options: ['sprout', 'lush', 'overgrown'] },
        hasBrassBandAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Red Herb', values: { potFinish: 'terracotta', accentColor: '', foliageDensity: 'lush', hasBrassBandAndTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sprout', values: { potFinish: 'terracotta', accentColor: '', foliageDensity: 'sprout', hasBrassBandAndTag: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Apothecary Grand Pot', values: { potFinish: 'glazed_jade', accentColor: '', foliageDensity: 'overgrown', hasBrassBandAndTag: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Moonlit Vital Bloom', values: { potFinish: 'dark_ceramic', accentColor: '#FF3B6B', foliageDensity: 'lush', hasBrassBandAndTag: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wild Jade Planter', values: { potFinish: 'glazed_jade', accentColor: '#E8384F', foliageDensity: 'overgrown', hasBrassBandAndTag: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['potted_green_healing_herb', 'potted_blue_antidote_herb', 'mixed_herb_mortar_bowl', 'crimson_health_vial'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeLoftSurface,
        makeRoundedBox, makeSmoothBlob, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const potFinish = pick(options.potFinish, ['terracotta', 'glazed_jade', 'dark_ceramic'], 'terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageDensity = pick(options.foliageDensity, ['sprout', 'lush', 'overgrown'], 'lush');
    const hasBrassBandAndTag = options.hasBrassBandAndTag !== undefined ? Boolean(options.hasBrassBandAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ potFinish, accentColor, foliageDensity, hasBrassBandAndTag, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: foliageDensity === 'overgrown' ? 'epic' : 'rare'
    });

    const POT_PALETTES = {
        terracotta: { pot: '#C26745', rim: '#D87E5B', saucer: '#A65235', rough: 0.72, metal: 0.02 },
        glazed_jade: { pot: '#3B7A6B', rim: '#549B8A', saucer: '#2C5E52', rough: 0.34, metal: 0.06 },
        dark_ceramic: { pot: '#3D424D', rim: '#565D6B', saucer: '#2A2E36', rough: 0.48, metal: 0.08 }
    };
    const pal = POT_PALETTES[potFinish] || POT_PALETTES.terracotta;
    const herbAccentHex = resolveHex(accentColor, '#D63248');

    const densityScale = foliageDensity === 'sprout' ? 0.78 : (foliageDensity === 'overgrown' ? 1.18 : 1.0);
    const lowerLeafCount = foliageDensity === 'sprout' ? 4 : (foliageDensity === 'overgrown' ? 7 : 5);
    const upperLeafCount = foliageDensity === 'sprout' ? 3 : (foliageDensity === 'overgrown' ? 5 : 4);

    const L = strictLayout({
        S,
        saucerH: 0.028 * S,
        rSaucerBase: 0.105 * S,
        rSaucerTop: 0.128 * S,
        potBotY: 0.014 * S,
        potH: 0.185 * S,
        rPotBase: 0.092 * S,
        rPotMid: 0.118 * S,
        rPotTop: 0.132 * S,
        rRim: 0.146 * S,
        rimH: 0.036 * S,
        soilY: 0.182 * S,
        stemH: 0.145 * S * densityScale,
        crownY: (0.182 + 0.145 * densityScale) * S,
        rStem: 0.015 * S,
        rCore: 0.022 * S * densityScale,
        densityScale,
        lowerLeafCount,
        upperLeafCount
    });

    const matPot = makeMat('mat_herb_pot', 'primary_surface', {
        color: pal.pot, roughness: pal.rough, metalness: pal.metal, aoMode: 'warm', microKind: 'stone'
    });
    const matPotRim = makeMat('mat_herb_pot_rim', 'secondary_trim', {
        color: pal.rim, roughness: Math.max(0.24, pal.rough - 0.10), metalness: pal.metal, aoMode: 'warm'
    });
    const matSaucer = makeMat('mat_herb_saucer', 'secondary_trim', {
        color: pal.saucer, roughness: Math.min(0.84, pal.rough + 0.06), metalness: pal.metal, aoMode: 'warm'
    });
    const matSoil = makeMat('mat_herb_soil', 'stone_mineral', {
        color: '#463326', roughness: 0.90, metalness: 0.0, microKind: 'stone', aoMode: 'warm'
    });
    const matPebble = makeMat('mat_herb_pebble', 'stone_mineral', {
        color: '#8D877E', roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matStem = makeMat('mat_herb_stem', 'wood_natural', {
        color: '#5E2D32', roughness: 0.72, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matLeafDeep = makeMat('mat_herb_leaf_deep', 'organic_skin', {
        color: '#A92439', roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matLeafBright = makeMat('mat_herb_leaf_bright', 'organic_skin', {
        color: herbAccentHex, roughness: 0.38, metalness: 0.04, aoMode: 'warm'
    });
    const matPetal = makeMat('mat_herb_petal', 'cloth_accent', {
        color: '#F25568', roughness: 0.40, metalness: 0.02, aoMode: 'warm'
    });
    const matCore = makeMat('mat_herb_core', 'emissive_core', {
        color: '#FF7A59', roughness: 0.12, metalness: 0.08,
        emissive: herbAccentHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF5E6C', dayEmissiveIntensity: 0.25,
        nightEmissive: herbAccentHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBrass = makeMat('mat_herb_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWoodTag = makeMat('mat_herb_wood_tag', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.76, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matTwine = makeMat('mat_herb_twine', 'cloth_accent', {
        color: '#B89566', roughness: 0.82, metalness: 0.0, microKind: 'woven_basket'
    });

    const decalLabelMat = makeCanvasDecal('mat_herb_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7EAD2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A4F2B';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.42, h * 0.18, w * 0.16, h * 0.44);
        ctx.fillRect(w * 0.28, h * 0.32, w * 0.44, h * 0.16);
        ctx.fillStyle = '#4A2E1A';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('RED HERB', w * 0.5, h * 0.84, w * 0.82);
    }, { width: 256, height: 256, roughness: 0.70, transparent: false });

    const decalSealMat = makeCanvasDecal('mat_herb_seal_decal', (ctx, w, h) => {
        ctx.fillStyle = '#5A2B24';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E85D6E';
        ctx.fillRect(w * 0.43, h * 0.28, w * 0.14, h * 0.44);
        ctx.fillRect(w * 0.28, h * 0.43, w * 0.44, h * 0.14);
    }, { width: 256, height: 256, roughness: 0.42, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = POT_PALETTES[applied.potFinish] || POT_PALETTES.terracotta;
        const aHex = rHex(applied.accentColor, '#D63248');
        if (matByName.mat_herb_pot) {
            matByName.mat_herb_pot.color.set(p.pot);
            matByName.mat_herb_pot.roughness = p.rough;
            matByName.mat_herb_pot.metalness = p.metal;
        }
        if (matByName.mat_herb_pot_rim) {
            matByName.mat_herb_pot_rim.color.set(p.rim);
            matByName.mat_herb_pot_rim.roughness = Math.max(0.24, p.rough - 0.10);
        }
        if (matByName.mat_herb_saucer) {
            matByName.mat_herb_saucer.color.set(p.saucer);
        }
        if (matByName.mat_herb_leaf_bright) {
            matByName.mat_herb_leaf_bright.color.set(aHex);
        }
        if (matByName.mat_herb_core) {
            setDayEmissive(matByName.mat_herb_core, '#FF5E6C', 0.25);
            setNightEmissive(matByName.mat_herb_core, aHex, 1.45);
        }
    });

    const evalPotOuterR = (y) => {
        const yMin = L.potBotY;
        const yRimBot = L.potBotY + L.potH - L.rimH;
        if (y >= yRimBot) return L.rRim;
        const t = Math.max(0, Math.min(1, (y - yMin) / Math.max(0.001, yRimBot - yMin)));
        return L.rPotBase + (L.rPotTop - L.rPotBase) * Math.pow(t, 0.85) + Math.sin(t * Math.PI) * 0.009 * S;
    };

    const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSaucerBase, 0], [L.rSaucerTop, L.saucerH * 0.72],
        [L.rSaucerTop, L.saucerH], [L.rSaucerTop - 0.012 * S, L.saucerH],
        [L.rSaucerBase - 0.006 * S, 0.012 * S], [0, 0.012 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('herb_pot_saucer', saucerGeo, matSaucer)));
    saucerGeo.dispose();

    const potRimBotY = L.potBotY + L.potH - L.rimH;
    const potTopY = L.potBotY + L.potH;
    const potGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.potBotY],
        [L.rPotBase, L.potBotY],
        [evalPotOuterR(L.potBotY + L.potH * 0.35), L.potBotY + L.potH * 0.35],
        [evalPotOuterR(L.potBotY + L.potH * 0.68), L.potBotY + L.potH * 0.68],
        [L.rPotTop, potRimBotY],
        [L.rRim, potRimBotY + 0.006 * S],
        [L.rRim, potTopY - 0.006 * S],
        [L.rRim - 0.008 * S, potTopY],
        [L.rPotTop - 0.014 * S, potTopY],
        [L.rPotTop - 0.018 * S, L.soilY - 0.025 * S],
        [0, L.soilY - 0.025 * S]
    ], 24));
    const potMesh = markNamedPart(makeMesh('herb_pot_body', potGeo, matPot));
    animGroup.add(potMesh);
    potGeo.dispose();

    const rimBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPotTop - 0.002 * S, potRimBotY - 0.004 * S],
        [L.rRim + 0.005 * S, potRimBotY + 0.004 * S],
        [L.rRim + 0.005 * S, potRimBotY + 0.014 * S],
        [L.rPotTop - 0.002 * S, potRimBotY + 0.018 * S]
    ], 24));
    animGroup.add(makeMesh('herb_pot_rim_bead', rimBeadGeo, matPotRim));
    rimBeadGeo.dispose();

    const soilGeo = makeSmoothBlob(L.rPotTop - 0.012 * S, {
        wSeg: 16, hSeg: 12, amp: 0.06, freq: 3.4, scaleX: 1.0, scaleY: 0.32, scaleZ: 1.0, seed: 17
    });
    const soilMesh = markNamedPart(makeMesh('herb_soil_mound', soilGeo, matSoil));
    soilMesh.position.set(0, L.soilY - 0.010 * S, 0);
    animGroup.add(soilMesh);
    soilGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 1.55 + 0.45) + (rand() - 0.5) * 0.25;
        const rad = (0.048 + rand() * 0.036) * S;
        const pGeo = makeSmoothBlob((0.013 + rand() * 0.006) * S, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.2, scaleY: 0.65, scaleZ: 0.95, seed: 31 + i
        });
        const pebble = makeMesh(`herb_soil_pebble_${i + 1}`, pGeo, matPebble);
        pebble.position.set(Math.cos(ang) * rad, L.soilY + 0.006 * S, Math.sin(ang) * rad);
        pebble.rotation.set((rand() - 0.5) * 0.3, rand() * Math.PI, (rand() - 0.5) * 0.3);
        animGroup.add(pebble);
        pGeo.dispose();
    }

    const stemPts = [
        [0, L.soilY - 0.028 * S, 0],
        [0.006 * S, L.soilY + L.stemH * 0.34, -0.004 * S],
        [-0.005 * S, L.soilY + L.stemH * 0.70, 0.005 * S],
        [0, L.crownY + 0.006 * S, 0]
    ];
    const stemGeo = makeTaperedTube(stemPts, [L.rStem * 1.35, L.rStem * 1.05, L.rStem * 0.85, L.rStem * 0.65], 12, 8);
    animGroup.add(markNamedPart(makeMesh('herb_main_stem', stemGeo, matStem)));
    stemGeo.dispose();

    const buildSculptedLeaf = (name, azimuth, yBase, leafLen, leafW, archLift, droopEnd, matLeaf, flipTilt) => {
        const c = Math.cos(azimuth);
        const s = Math.sin(azimuth);
        const path = [
            [c * 0.008 * S, yBase, s * 0.008 * S],
            [c * leafLen * 0.32, yBase + archLift * 0.78, s * leafLen * 0.32],
            [c * leafLen * 0.68, yBase + archLift * 1.04, s * leafLen * 0.68],
            [c * leafLen, yBase + archLift - droopEnd, s * leafLen]
        ];
        const stations = [
            { t: 0.0, profile: 'circle', scaleX: leafW * 0.22, scaleY: 0.007 * S },
            { t: 0.28, profile: 'circle', scaleX: leafW * 0.88, scaleY: 0.011 * S },
            { t: 0.62, profile: 'circle', scaleX: leafW * 1.0, scaleY: 0.010 * S },
            { t: 0.88, profile: 'circle', scaleX: leafW * 0.45, scaleY: 0.006 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.003 * S, scaleY: 0.003 * S }
        ];
        const leafGeo = bakeConvexEdgeHighlight(makeLoftSurface(path, stations, {
            tubularSeg: 10, radialSeg: 8, normalHint: [0, 1, 0], smoothCapNormals: true
        }));
        const mesh = makeMesh(name, leafGeo, matLeaf);
        mesh.rotation.y = flipTilt;
        animGroup.add(mesh);
        leafGeo.dispose();
        return mesh;
    };

    for (let i = 0; i < L.lowerLeafCount; i++) {
        const az = (i / L.lowerLeafCount) * Math.PI * 2 + 0.18 + (rand() - 0.5) * 0.14;
        const len = (0.145 + (i % 2) * 0.022) * S * L.densityScale;
        const wid = (0.044 + (i % 2) * 0.006) * S * L.densityScale;
        const lift = (0.068 + (rand() - 0.5) * 0.014) * S * L.densityScale;
        const droop = (0.036 + (i % 2) * 0.012) * S * L.densityScale;
        buildSculptedLeaf(
            `herb_leaf_lower_${i + 1}`,
            az,
            L.soilY + 0.032 * S,
            len,
            wid,
            lift,
            droop,
            matLeafDeep,
            (rand() - 0.5) * 0.06
        );
    }

    for (let i = 0; i < L.upperLeafCount; i++) {
        const az = ((i + 0.5) / L.upperLeafCount) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.14;
        const len = (0.105 + (i % 2) * 0.014) * S * L.densityScale;
        const wid = 0.034 * S * L.densityScale;
        const lift = (0.072 + (rand() - 0.5) * 0.010) * S * L.densityScale;
        const droop = 0.016 * S * L.densityScale;
        buildSculptedLeaf(
            `herb_leaf_upper_${i + 1}`,
            az,
            L.soilY + L.stemH * 0.56,
            len,
            wid,
            lift,
            droop,
            matLeafBright,
            (rand() - 0.5) * 0.06
        );
    }

    if (foliageDensity === 'overgrown') {
        for (let i = 0; i < 3; i++) {
            const az = (i / 3) * Math.PI * 2 + 0.85;
            buildSculptedLeaf(
                `herb_leaf_trail_${i + 1}`,
                az,
                L.soilY + 0.018 * S,
                0.185 * S,
                0.046 * S,
                0.042 * S,
                0.082 * S,
                matLeafDeep,
                0
            );
        }
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.crownY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.2 }
    });

    const calyxGeo = makeLatheProfile([
        [0, -0.014 * S], [0.018 * S, -0.008 * S], [0.028 * S, 0.006 * S], [0.012 * S, 0.010 * S], [0, 0.004 * S]
    ], 12);
    corePivot.add(makeMesh('herb_blossom_calyx', calyxGeo, matStem));
    calyxGeo.dispose();

    const petalCount = 5;
    for (let i = 0; i < petalCount; i++) {
        const az = (i / petalCount) * Math.PI * 2;
        const c = Math.cos(az);
        const s = Math.sin(az);
        const pLen = 0.048 * S * L.densityScale;
        const petalGeo = bakeConvexEdgeHighlight(makeLoftSurface([
            [c * 0.010 * S, 0.002 * S, s * 0.010 * S],
            [c * pLen * 0.52, 0.024 * S * L.densityScale, s * pLen * 0.52],
            [c * pLen, 0.032 * S * L.densityScale, s * pLen]
        ], [
            { t: 0.0, profile: 'circle', scaleX: 0.012 * S, scaleY: 0.006 * S },
            { t: 0.55, profile: 'circle', scaleX: 0.024 * S * L.densityScale, scaleY: 0.008 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.004 * S, scaleY: 0.004 * S }
        ], { tubularSeg: 8, radialSeg: 8, normalHint: [0, 1, 0], smoothCapNormals: true }));
        corePivot.add(makeMesh(`herb_crown_petal_${i + 1}`, petalGeo, matPetal));
        petalGeo.dispose();
    }

    const coreOrbGeo = makeSmoothBlob(L.rCore, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, seed: 7 });
    const coreOrb = markNamedPart(makeMesh('herb_healing_core', coreOrbGeo, matCore, false));
    coreOrb.position.set(0, 0.018 * S * L.densityScale, 0);
    corePivot.add(coreOrb);
    coreOrbGeo.dispose();

    const dewGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
        const az = (i / 3) * Math.PI * 2 + 0.52;
        const rDew = 0.048 * S * L.densityScale;
        const dew = makeMesh(`herb_vital_dew_${i + 1}`, dewGeo, matCore, false);
        dew.position.set(Math.cos(az) * rDew, 0.034 * S * L.densityScale, Math.sin(az) * rDew);
        corePivot.add(dew);
    }
    dewGeo.dispose();

    const sealHostGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.007 * S], [0.024 * S, 0.011 * S], [0, 0.011 * S]
    ], 16));
    const sealY = L.potBotY + L.potH * 0.44;
    const sealR = evalPotOuterR(sealY);
    const frontSeal = markNamedPart(makeMesh('herb_front_medallion', sealHostGeo, matBrass));
    frontSeal.position.set(0, sealY, sealR - 0.002 * S);
    frontSeal.rotation.x = Math.PI * 0.5;
    animGroup.add(frontSeal);
    mountSurfaceDecal('herb_front_seal_art', frontSeal, decalSealMat, [0.042 * S, 0.042 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: frontSeal
    });

    const backStamp = makeMesh('herb_back_maker_stamp', sealHostGeo, matPotRim);
    backStamp.position.set(0, L.potBotY + L.potH * 0.34, -(evalPotOuterR(L.potBotY + L.potH * 0.34) - 0.003 * S));
    backStamp.rotation.x = -Math.PI * 0.5;
    backStamp.scale.set(0.68, 0.72, 0.68);
    animGroup.add(backStamp);
    sealHostGeo.dispose();

    if (hasBrassBandAndTag) {
        const bandY0 = L.potBotY + L.potH * 0.56;
        const bandY1 = bandY0 + 0.022 * S;
        const rBand0 = evalPotOuterR(bandY0) + 0.005 * S;
        const rBand1 = evalPotOuterR(bandY1) + 0.005 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rBand0 - 0.005 * S, bandY0], [rBand0 + 0.004 * S, bandY0 + 0.003 * S],
            [rBand1 + 0.004 * S, bandY1 - 0.003 * S], [rBand1 - 0.005 * S, bandY1]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('herb_brass_band', bandGeo, matBrass)));
        bandGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const rMid = evalPotOuterR((bandY0 + bandY1) * 0.5) + 0.008 * S;
            const rivet = makeMesh(`herb_band_rivet_${i + 1}`, rivetGeo, matBrass);
            rivet.position.set(Math.cos(ang) * rMid, (bandY0 + bandY1) * 0.5, Math.sin(ang) * rMid);
            animGroup.add(rivet);
        }
        rivetGeo.dispose();

        const twineGeo = wrapRibbonOnSurface(
            (y) => evalPotOuterR(y) + 0.004 * S,
            potRimBotY - 0.024 * S,
            potRimBotY - 0.006 * S,
            { turns: 1.5, samples: 40, thickness: 0.005 * S, width: 0.008 * S, embed: 0.001 * S, profile: 'round' }
        );
        animGroup.add(makeMesh('herb_rim_twine', twineGeo, matTwine));
        twineGeo.dispose();

        const stakeGroup = new THREE.Group();
        stakeGroup.name = 'herb_apothecary_tag_group';
        stakeGroup.position.set(0.062 * S, L.soilY - 0.018 * S, 0.048 * S);
        stakeGroup.rotation.set(0.14, 0.42, -0.18);

        const stakePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.115 * S, 0.009 * S, 0.003 * S, 2, 2.3));
        const stakePost = makeMesh('herb_label_stake', stakePostGeo, matWoodTag);
        stakePost.position.set(0, 0.056 * S, 0);
        stakeGroup.add(stakePost);
        stakePostGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.052 * S, 0.010 * S, 0.004 * S, 2, 2.3));
        const plaqueMesh = markNamedPart(makeMesh('herb_label_plaque', plaqueGeo, matWoodTag));
        plaqueMesh.position.set(0, 0.108 * S, 0.004 * S);
        stakeGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('herb_label_plaque_art', plaqueMesh, decalLabelMat, [0.060 * S, 0.042 * S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045 * S, parent: plaqueMesh
        });
        animGroup.add(stakeGroup);
    }

    addSocket('pickup_center', animGroup, [0, L.potH * 0.65, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_herb_pot_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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