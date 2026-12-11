// Asset: potted_green_healing_herb | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Potted Green Healing Herb — Stylized survival-RPG healing herb in a glazed terracotta pot with optional apothecary tag & bioluminescent dew.
// Rig: handheld_showcase (core_pivot) | Socket: pickup_center | Collider: col_herb_main

export const meta = {
    id: 'potted_green_healing_herb',
    name: 'Potted Green Healing Herb',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_herb', 'healing_item'],
    sceneTags: ['herb', 'healing', 'plant', 'pot', 'loot', 'pickup', 'survival', 'consumable', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        herbStrain: { type: 'select', group: 'style', default: 'emerald_heal', options: ['emerald_heal', 'crimson_boost', 'azure_antidote'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageDensity: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.3, step: 0.15 },
        hasHerbTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Healing Herb', values: { herbStrain: 'emerald_heal', accentColor: '', foliageDensity: 1.0, hasHerbTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sprout Pot', values: { herbStrain: 'emerald_heal', accentColor: '', foliageDensity: 0.7, hasHerbTag: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Lush Apothecary Herb', values: { herbStrain: 'emerald_heal', accentColor: '', foliageDensity: 1.3, hasHerbTag: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Dew-Lit Night Herb', values: { herbStrain: 'emerald_heal', accentColor: '#4CFF88', foliageDensity: 1.15, hasHerbTag: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Vitality Herb', values: { herbStrain: 'crimson_boost', accentColor: '', foliageDensity: 0.85, hasHerbTag: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['red_herb_blend_pouch', 'first_aid_spray_can', 'apothecary_mortar_pestle', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh,
        makeLatheProfile, makeLoftSurface, makeRoundedBox, makeSmoothBlob, makeFaceted,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const herbStrain = pick(options.herbStrain, ['emerald_heal', 'crimson_boost', 'azure_antidote'], 'emerald_heal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageDensity = clamp(options.foliageDensity, 0.7, 1.3, 1.0);
    const hasHerbTag = options.hasHerbTag !== undefined ? Boolean(options.hasHerbTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ herbStrain, accentColor, foliageDensity, hasHerbTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const STRAINS = {
        emerald_heal: {
            leafOuter: '#2F8A47',
            leafInner: '#58C45E',
            glow: '#62FF8E',
            glaze: '#3E7A56',
            pot: '#C26A46',
            label: 'GREEN HERB',
            sub: '+HP RESTORE'
        },
        crimson_boost: {
            leafOuter: '#9E2B3B',
            leafInner: '#D94B5C',
            glow: '#FF6B7D',
            glaze: '#7D2E3A',
            pot: '#B56345',
            label: 'RED HERB',
            sub: 'POTENCY x2'
        },
        azure_antidote: {
            leafOuter: '#2A629A',
            leafInner: '#4AA6D8',
            glow: '#5CE6FF',
            glaze: '#2F5980',
            pot: '#B86E4E',
            label: 'BLUE HERB',
            sub: 'CURE POISON'
        }
    };
    const strain = STRAINS[herbStrain] || STRAINS.emerald_heal;
    const glowHex = resolveHex(accentColor, strain.glow);

    const L = strictLayout({
        S,
        foliageDensity,
        saucerH: 0.028 * S,
        rSaucerBase: 0.104 * S,
        rSaucerRim: 0.124 * S,
        potBaseY: 0.014 * S,
        potH: 0.195 * S,
        rPotBase: 0.088 * S,
        rPotBelly: 0.126 * S,
        rPotNeck: 0.118 * S,
        rPotRim: 0.138 * S,
        soilTopY: 0.212 * S,
        rSoil: 0.112 * S,
        leafReach: 0.175 * S * foliageDensity,
        leafRise: 0.195 * S * (0.85 + 0.15 * foliageDensity)
    });

    const evalPotOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.potBaseY) / L.potH));
        if (u < 0.55) {
            const t = u / 0.55;
            return L.rPotBase + (L.rPotBelly - L.rPotBase) * Math.sin(t * Math.PI * 0.5);
        }
        if (u < 0.80) {
            const t = (u - 0.55) / 0.25;
            return L.rPotBelly + (L.rPotNeck - L.rPotBelly) * t;
        }
        return L.rPotRim;
    };

    const matTerracotta = makeMat('mat_herb_terracotta', 'stone_mineral', {
        color: strain.pot, roughness: 0.82, metalness: 0.02, microKind: 'stone', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matGlaze = makeMat('mat_herb_glaze', 'secondary_trim', {
        color: strain.glaze, roughness: 0.28, metalness: 0.08, aoMode: 'warm'
    });
    const matSoil = makeMat('mat_herb_soil', 'stone_mineral', {
        color: '#4B3424', roughness: 0.92, metalness: 0.0, microKind: 'stone', aoMode: 'warm'
    });
    const matPebble = makeMat('mat_herb_pebble', 'stone_mineral', {
        color: '#7A828E', roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matLeafOuter = makeMat('mat_herb_leaf_outer', 'organic_skin', {
        color: strain.leafOuter, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matLeafInner = makeMat('mat_herb_leaf_inner', 'organic_skin', {
        color: strain.leafInner, roughness: 0.36, metalness: 0.04, aoMode: 'warm'
    });
    const matTwine = makeMat('mat_herb_twine', 'cloth_accent', {
        color: '#C7A26B', roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
    });
    const matWood = makeMat('mat_herb_wood', 'wood_natural', {
        color: '#A9784B', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_herb_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDew = makeMat('mat_herb_dew', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPotEmblem = makeCanvasDecal('mat_herb_pot_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.045;
        ctx.strokeStyle = strain.glaze;
        ctx.stroke();
        ctx.fillStyle = strain.leafOuter;
        ctx.fillRect(cx - w * 0.075, cy - h * 0.25, w * 0.15, h * 0.50);
        ctx.fillRect(cx - w * 0.25, cy - h * 0.075, w * 0.50, h * 0.15);
        ctx.fillStyle = strain.leafInner;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.04 });

    const matStakeDecal = makeCanvasDecal('mat_herb_stake_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F5E8CC';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = strain.glaze;
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#2B3A2E';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(strain.label, w * 0.5, h * 0.38, w - 56);
        ctx.fillStyle = strain.leafOuter;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText(strain.sub, w * 0.5, h * 0.68, w - 56);
    }, { width: 256, height: 160, roughness: 0.62, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const st = STRAINS[applied.herbStrain] || STRAINS.emerald_heal;
        const g = rHex(applied.accentColor, st.glow);
        if (matByName.mat_herb_terracotta) matByName.mat_herb_terracotta.color.set(st.pot);
        if (matByName.mat_herb_glaze) matByName.mat_herb_glaze.color.set(st.glaze);
        if (matByName.mat_herb_leaf_outer) matByName.mat_herb_leaf_outer.color.set(st.leafOuter);
        if (matByName.mat_herb_leaf_inner) matByName.mat_herb_leaf_inner.color.set(st.leafInner);
        if (matByName.mat_herb_dew) {
            matByName.mat_herb_dew.color.set(g);
            setDayEmissive(matByName.mat_herb_dew, g, 0.32);
            setNightEmissive(matByName.mat_herb_dew, g, 1.45);
        }
    });

    // 1. Terracotta drip saucer (grounded flat at y = 0)
    const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSaucerBase, 0],
        [L.rSaucerRim, L.saucerH * 0.82],
        [L.rSaucerRim * 0.96, L.saucerH],
        [L.rSaucerRim * 0.88, L.saucerH],
        [L.rPotBase * 0.98, L.potBaseY],
        [0, L.potBaseY]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('herb_drip_saucer', saucerGeo, matTerracotta)));
    saucerGeo.dispose();

    // 2. Sculpted terracotta pot body with rolled rim
    const potTopY = L.potBaseY + L.potH;
    const potGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.potBaseY],
        [L.rPotBase, L.potBaseY],
        [L.rPotBelly * 0.94, L.potBaseY + L.potH * 0.28],
        [L.rPotBelly, L.potBaseY + L.potH * 0.56],
        [L.rPotNeck, L.potBaseY + L.potH * 0.78],
        [L.rPotRim, L.potBaseY + L.potH * 0.82],
        [L.rPotRim, potTopY - 0.008 * S],
        [L.rPotRim * 0.95, potTopY],
        [L.rSoil * 0.96, potTopY],
        [L.rSoil * 0.92, L.potBaseY + L.potH * 0.72],
        [0, L.potBaseY + L.potH * 0.72]
    ], 18));
    const potMesh = markNamedPart(makeMesh('herb_terracotta_pot', potGeo, matTerracotta));
    animGroup.add(potMesh);
    potGeo.dispose();

    // 3. Stepped ceramic glaze collar band (proud of belly by >= 0.006*S to prevent coplanar Z-fighting)
    const bandY0 = L.potBaseY + L.potH * 0.58;
    const bandY1 = L.potBaseY + L.potH * 0.72;
    const rBandIn = Math.min(evalPotOuterR(bandY0), evalPotOuterR(bandY1)) - 0.004 * S;
    const rBandOut0 = evalPotOuterR(bandY0) + 0.007 * S;
    const rBandOut1 = evalPotOuterR(bandY1) + 0.007 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rBandIn, bandY0],
        [rBandOut0, bandY0 + 0.003 * S],
        [rBandOut1, bandY1 - 0.003 * S],
        [rBandIn, bandY1],
        [rBandIn, bandY0]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('herb_pot_glaze_band', bandGeo, matGlaze)));
    bandGeo.dispose();

    // 4. Front apothecary emblem decal conformed to pot belly
    mountSurfaceDecal('herb_pot_emblem_decal', potMesh, matPotEmblem, [0.068 * S, 0.068 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005,
        conformToSurface: 'auto',
        offsetUV: [0, -0.016 * S],
        parent: animGroup
    });

    // 5. Mounded dark potting soil + organic clods & pebbles for top-down polish
    const soilGeo = makeSmoothBlob(L.rSoil * 1.04, { wSeg: 12, hSeg: 8, amp: 0.06, freq: 3.2, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 11 });
    const soilMesh = markNamedPart(makeMesh('herb_soil_mound', soilGeo, matSoil));
    soilMesh.position.set(0, L.soilTopY - 0.022 * S, 0);
    animGroup.add(soilMesh);
    soilGeo.dispose();

    const pebbleSpecs = [
        [0.052, 0.044, 0.018, 0.65, matPebble],
        [-0.062, 0.036, 0.015, 0.70, matPebble],
        [0.026, -0.068, 0.017, 0.60, matPebble],
        [-0.048, -0.054, 0.020, 0.55, matLeafOuter],
        [0.070, -0.018, 0.016, 0.58, matLeafOuter]
    ];
    for (let i = 0; i < pebbleSpecs.length; i++) {
        const [px, pz, pr, sy, pMat] = pebbleSpecs[i];
        const pGeo = makeFaceted(makeSmoothBlob(pr * S, { wSeg: 6, hSeg: 5, amp: 0.14, freq: 2.5, scaleX: 1.15, scaleY: sy, scaleZ: 0.92, seed: 20 + i }));
        const pMesh = makeMesh(`herb_soil_detail_${i + 1}`, pGeo, pMat);
        pMesh.position.set(px * S, L.soilTopY - 0.004 * S, pz * S);
        pMesh.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
        animGroup.add(pMesh);
        pGeo.dispose();
    }

    // 6. Sculpted 3-tier healing herb leaf rosette (watertight V-cupped lofted fronds)
    const leafProfile = [
        [0, -0.18],
        [0.55, 0.02],
        [1.0, 0.22],
        [0.50, 0.14],
        [0, 0.02],
        [-0.50, 0.14],
        [-1.0, 0.22],
        [-0.55, 0.02]
    ];

    const buildLeafMesh = (name, len, maxW, riseH, droopEnd, mat, azRad, rStart, yStart, tiltZ) => {
        const pts = [
            [0, 0, 0],
            [0, riseH * 0.46, len * 0.28],
            [0, riseH * 0.90, len * 0.62],
            [0, riseH * 0.96 - droopEnd * 0.35, len * 0.86],
            [0, riseH * 0.82 - droopEnd, len]
        ];
        const thick = 0.011 * S;
        const stations = [
            { t: 0.0, profile: leafProfile, scaleX: 0.008 * S, scaleY: 0.008 * S },
            { t: 0.22, profile: leafProfile, scaleX: maxW * 0.62, scaleY: thick },
            { t: 0.52, profile: leafProfile, scaleX: maxW, scaleY: thick * 0.92 },
            { t: 0.82, profile: leafProfile, scaleX: maxW * 0.55, scaleY: thick * 0.65 },
            { t: 1.0, profile: leafProfile, scaleX: 0.003 * S, scaleY: 0.003 * S }
        ];
        const geo = makeLoftSurface(pts, stations, {
            tubularSeg: 6,
            radialSeg: 8,
            normalHint: [1, 0, 0],
            binormalHint: [0, 1, 0],
            smoothCapNormals: true
        });
        const mesh = makeMesh(name, geo, mat);
        mesh.position.set(Math.sin(azRad) * rStart, yStart, Math.cos(azRad) * rStart);
        mesh.rotation.set(0, azRad, tiltZ);
        animGroup.add(mesh);
        geo.dispose();
        return mesh;
    };

    // Tier 1: 6 broad outer healing fronds arching gracefully over the pot rim
    for (let i = 0; i < 6; i++) {
        const az = (i / 6) * Math.PI * 2 + 0.18 + (rand() - 0.5) * 0.14;
        const len = L.leafReach * (0.94 + rand() * 0.14);
        const w = 0.052 * S * (0.90 + 0.12 * foliageDensity);
        const rise = L.leafRise * (0.62 + rand() * 0.12);
        const droop = 0.045 * S + rand() * 0.018 * S;
        const m = buildLeafMesh(`herb_outer_frond_${i + 1}`, len, w, rise, droop, matLeafOuter, az, 0.016 * S, L.soilTopY - 0.012 * S, (rand() - 0.5) * 0.10);
        if (i === 0) markNamedPart(m);
    }

    // Tier 2: 5 mid-tier upright lush fronds staggered between outer fronds
    for (let i = 0; i < 5; i++) {
        const az = ((i + 0.5) / 5) * Math.PI * 2 + (rand() - 0.5) * 0.16;
        const len = L.leafReach * (0.72 + rand() * 0.12);
        const w = 0.044 * S * (0.90 + 0.10 * foliageDensity);
        const rise = L.leafRise * (0.92 + rand() * 0.14);
        const droop = 0.022 * S + rand() * 0.010 * S;
        const m = buildLeafMesh(`herb_mid_frond_${i + 1}`, len, w, rise, droop, matLeafInner, az, 0.010 * S, L.soilTopY - 0.010 * S, (rand() - 0.5) * 0.08);
        if (i === 0) markNamedPart(m);
    }

    // Tier 3: 3 young curled inner crown shoots surrounding the healing heart
    for (let i = 0; i < 3; i++) {
        const az = (i / 3) * Math.PI * 2 + 0.65;
        const len = L.leafReach * 0.42;
        const w = 0.028 * S;
        const rise = L.leafRise * 1.05;
        buildLeafMesh(`herb_inner_shoot_${i + 1}`, len, w, rise, 0.008 * S, matLeafInner, az, 0.006 * S, L.soilTopY - 0.008 * S, (rand() - 0.5) * 0.06);
    }

    // 7. Central healing energy core (core_pivot) — bud calyx + luminous healing dew crown
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.soilTopY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-180, 180], z: [-12, 12] },
        idleMotion: { swayAmpDeg: 3.5, swayHz: 0.7 }
    });

    const stemH = L.leafRise * 0.68;
    const calyxGeo = makeLatheProfile([
        [0, -0.016 * S],
        [0.014 * S, -0.016 * S],
        [0.010 * S, stemH * 0.68],
        [0.024 * S, stemH * 0.88],
        [0.018 * S, stemH],
        [0, stemH * 0.94]
    ], 10);
    corePivot.add(markNamedPart(makeMesh('herb_heart_calyx', calyxGeo, matLeafOuter)));
    calyxGeo.dispose();

    const budGeo = makeLatheProfile([
        [0, stemH * 0.86],
        [0.022 * S, stemH * 0.96],
        [0.025 * S, stemH + 0.020 * S],
        [0.014 * S, stemH + 0.044 * S],
        [0, stemH + 0.056 * S]
    ], 12);
    corePivot.add(markNamedPart(makeMesh('herb_healing_bud', budGeo, matDew, false)));
    budGeo.dispose();

    const dewGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.4;
        const dew = makeMesh(`herb_dew_pearl_${i + 1}`, dewGeo, matDew, false);
        dew.position.set(Math.cos(a) * 0.024 * S, stemH + 0.008 * S, Math.sin(a) * 0.024 * S);
        dew.scale.set(1.0, 1.25, 1.0);
        corePivot.add(dew);
    }
    dewGeo.dispose();

    // 8. Optional structure knob: twine rim wrap, brass apothecary medallion, & angled wooden garden tag
    if (hasHerbTag) {
        const twineY0 = L.potBaseY + L.potH * 0.725;
        const twineY1 = L.potBaseY + L.potH * 0.795;
        const twineGeo = wrapRibbonOnSurface((y) => evalPotOuterR(y) + 0.004 * S, twineY0, twineY1, {
            turns: 2.2,
            samples: 44,
            thickness: 0.007 * S,
            width: 0.009 * S,
            embed: 0.001 * S,
            profile: 'round'
        });
        animGroup.add(markNamedPart(makeMesh('herb_twine_wrap', twineGeo, matTwine)));
        twineGeo.dispose();

        const knotAng = -0.68;
        const rKnot = evalPotOuterR(twineY0) + 0.012 * S;
        const knotGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.2, scaleY: 0.9, scaleZ: 0.9, seed: 41 });
        const knotMesh = makeMesh('herb_twine_knot', knotGeo, matTwine);
        knotMesh.position.set(Math.sin(knotAng) * rKnot, (twineY0 + twineY1) * 0.5, Math.cos(knotAng) * rKnot);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        // Brass medallion hanging cleanly outside max pot outer radius (zero VESSEL_CLIP)
        const rMedallion = L.rPotRim + 0.008 * S;
        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.005 * S],
            [0.018 * S, -0.005 * S],
            [0.020 * S, 0],
            [0.018 * S, 0.005 * S],
            [0, 0.005 * S]
        ], 12));
        const medMesh = markNamedPart(makeMesh('herb_brass_charm', medGeo, matBrass));
        medMesh.position.set(Math.sin(knotAng) * rMedallion, twineY0 - 0.028 * S, Math.cos(knotAng) * rMedallion);
        medMesh.rotation.set(Math.PI * 0.5, 0, -knotAng);
        animGroup.add(medMesh);
        medGeo.dispose();

        const cordGeo = makeRoundedBox(0.004 * S, 0.032 * S, 0.004 * S, 0.0015 * S, 1, 2.2);
        const cordMesh = makeMesh('herb_charm_cord', cordGeo, matTwine);
        cordMesh.position.set(Math.sin(knotAng) * (rMedallion - 0.002 * S), twineY0 - 0.012 * S, Math.cos(knotAng) * (rMedallion - 0.002 * S));
        animGroup.add(cordMesh);
        cordGeo.dispose();

        // Angled wooden botanical marker stake (hero asymmetry in rear-right quadrant)
        const stakeGroup = makeGroup('herb_tag_stake_group');
        stakeGroup.position.set(0.056 * S, L.soilTopY - 0.008 * S, -0.032 * S);
        stakeGroup.rotation.set(-0.14, 0.42, -0.18);
        animGroup.add(stakeGroup);

        const postGeo = makeRoundedBox(0.016 * S, 0.145 * S, 0.009 * S, 0.003 * S, 1, 2.3);
        const postMesh = makeMesh('herb_tag_post', postGeo, matWood);
        postMesh.position.set(0, 0.052 * S, 0);
        stakeGroup.add(postMesh);
        postGeo.dispose();

        const boardGeo = makeRoundedBox(0.088 * S, 0.054 * S, 0.011 * S, 0.004 * S, 2, 2.4);
        const boardMesh = markNamedPart(makeMesh('herb_tag_board', boardGeo, matWood));
        boardMesh.position.set(0, 0.118 * S, 0.002 * S);
        stakeGroup.add(boardMesh);
        boardGeo.dispose();

        mountSurfaceDecal('herb_tag_label_decal', boardMesh, matStakeDecal, [0.076 * S, 0.044 * S], {
            face: '+z',
            surfaceOffset: 0.0035,
            parent: stakeGroup
        });

        const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 6, 5);
        for (const [ri, rx] of [[-1, -0.032], [1, 0.032]]) {
            const riv = makeMesh(`herb_tag_rivet_${ri < 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            riv.position.set(rx * S, 0.118 * S, 0.008 * S);
            stakeGroup.add(riv);
        }
        rivetGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.potBaseY + L.potH * 0.72, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_herb_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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