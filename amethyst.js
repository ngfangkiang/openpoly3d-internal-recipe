// Asset: amethyst | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase
// Faceted amethyst crystal cluster on basalt geode matrix with optional gilded cradle & orbiting rune ring.

export const meta = {
    id: 'amethyst',
    name: 'Amethyst Crystal Cluster',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_gemstone', 'crafting_mineral'],
    sceneTags: ['amethyst', 'crystal', 'gem', 'mineral', 'loot', 'pickup', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasGildedCradle: { type: 'boolean', group: 'structure', default: true },
        spireHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Amethyst Cluster',
            values: { rarity: 'epic', accentColor: '', spireCount: 5, hasGildedCradle: true, spireHeight: 1.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Raw Lilac Shard',
            values: { rarity: 'rare', accentColor: '', spireCount: 3, hasGildedCradle: false, spireHeight: 0.80, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Imperial Geode Crown',
            values: { rarity: 'legendary', accentColor: '', spireCount: 7, hasGildedCradle: true, spireHeight: 1.24, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Arcane Heart',
            values: { rarity: 'epic', accentColor: '#C864FF', spireCount: 6, hasGildedCradle: true, spireHeight: 1.05, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Uncut Crimson Geode',
            values: { rarity: 'legendary', accentColor: '#FF4FD8', spireCount: 5, hasGildedCradle: false, spireHeight: 1.12, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'golden_arcane_vortex_rune', 'emerald_crystal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireCount = clampInt(options.spireCount, 3, 7, 5);
    const hasGildedCradle = options.hasGildedCradle !== undefined ? Boolean(options.hasGildedCradle) : true;
    const spireHeight = clamp(options.spireHeight, 0.78, 1.28, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, spireCount, hasGildedCradle, spireHeight, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { crystal: '#9A6BE8', deep: '#6339A8', core: '#C8A2FF', druzy: '#D8CEF0', rock: '#525A68', brass: '#B6C2D0' },
        epic: { crystal: '#8A3FFC', deep: '#521A9E', core: '#D47AFF', druzy: '#D6C4EC', rock: '#484E5C', brass: '#D4A24C' },
        legendary: { crystal: '#B52CE6', deep: '#6A128F', core: '#FF5CE6', druzy: '#E8CBEF', rock: '#3E4250', brass: '#E6B84C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const crystalHex = resolveHex(accentColor, pal.crystal);
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        spireCount,
        hasGildedCradle,
        spireHeight,
        rRock: 0.165 * S,
        rockH: 0.115 * S,
        rHero: 0.056 * S,
        heroH: 0.285 * S * spireHeight,
        rOrbit: 0.235 * S,
        orbitY: 0.195 * S * Math.min(1.12, 0.88 + 0.12 * spireHeight),
        coreY: (0.105 + 0.285 * spireHeight + 0.058) * S,
        rMedallion: 0.036 * S
    });

    const matRock = makeMat('mat_geode_matrix', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        aoMode: 'warm'
    });
    const matDruzy = makeMat('mat_druzy_crust', 'secondary_trim', {
        color: pal.druzy,
        roughness: 0.56,
        metalness: 0.05,
        microKind: 'stone',
        aoMode: 'warm'
    });
    const matCrystal = makeMat('mat_amethyst_crystal', 'stone_mineral', {
        color: crystalHex,
        roughness: 0.14,
        metalness: 0.18,
        clearcoat: 0.72,
        clearcoatRoughness: 0.10,
        hdrClearcoat: 0.88,
        hdrClearcoatRoughness: 0.08,
        aoMode: 'cool'
    });
    const matCrystalDeep = makeMat('mat_amethyst_deep', 'primary_surface', {
        color: pal.deep,
        roughness: 0.22,
        metalness: 0.14,
        clearcoat: 0.55,
        clearcoatRoughness: 0.14,
        aoMode: 'cool'
    });
    const matCore = makeMat('mat_amethyst_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.10,
        metalness: 0.10,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matBrass = makeMat('mat_gilded_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matOrbitBrass = makeMat('mat_orbit_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });

    const matRuneDecal = makeCanvasDecal('mat_amethyst_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#2B1648';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(ang) * r * (i % 2 === 0 ? 0.56 : 0.44);
            const py = cy + Math.sin(ang) * r * (i % 2 === 0 ? 0.56 : 0.44);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.022;
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.26,
        metalness: 0.18,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 0.65 : 0.12,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.crystal);
        const gHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_geode_matrix) matByName.mat_geode_matrix.color.set(p.rock);
        if (matByName.mat_druzy_crust) matByName.mat_druzy_crust.color.set(p.druzy);
        if (matByName.mat_amethyst_crystal) matByName.mat_amethyst_crystal.color.set(cHex);
        if (matByName.mat_amethyst_deep) matByName.mat_amethyst_deep.color.set(p.deep);
        if (matByName.mat_gilded_brass) matByName.mat_gilded_brass.color.set(p.brass);
        if (matByName.mat_orbit_brass) matByName.mat_orbit_brass.color.set(p.brass);
        if (matByName.mat_amethyst_core) {
            matByName.mat_amethyst_core.color.set(gHex);
            setDayEmissive(matByName.mat_amethyst_core, gHex, 0.32);
            setNightEmissive(matByName.mat_amethyst_core, gHex, 1.45);
        }
        if (matByName.mat_amethyst_sigil) {
            setDayEmissive(matByName.mat_amethyst_sigil, gHex, 0.12);
            setNightEmissive(matByName.mat_amethyst_sigil, gHex, 0.65);
        }
    });

    const makeCrystalSpireGeo = (rBot, rShoulder, hTotal, tipRatio = 0.72, sides = 6) => {
        const raw = makeLatheProfile([
            [0, 0],
            [rBot, 0],
            [rBot * 0.96, hTotal * 0.34],
            [rShoulder, hTotal * tipRatio],
            [rShoulder * 0.58, hTotal * (tipRatio + (1 - tipRatio) * 0.56)],
            [0, hTotal]
        ], sides);
        const faceted = makeFaceted(raw, true);
        return bakeConvexEdgeHighlight(faceted, 0.24, 0.28);
    };

    const makeDoublePointGeo = (rMid, halfH, sides = 6) => {
        const raw = makeLatheProfile([
            [0, -halfH],
            [rMid * 0.78, -halfH * 0.36],
            [rMid, 0],
            [rMid * 0.78, halfH * 0.36],
            [0, halfH]
        ], sides);
        const faceted = makeFaceted(raw, true);
        return bakeConvexEdgeHighlight(faceted, 0.26, 0.26);
    };

    const flattenRockBottom = (geo, minY) => {
        const pos = geo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
            const y = pos.getY(i);
            if (y < minY) pos.setY(i, minY);
        }
        pos.needsUpdate = true;
        return geo;
    };

    // Primary Massing: Basalt Geode Matrix + Asymmetric Rock Outcrops
    const baseRockRaw = makeSmoothBlob(L.rRock, {
        wSeg: 18, hSeg: 12, amp: 0.16, freq: 2.3,
        scaleX: 1.06, scaleY: 0.54, scaleZ: 0.98, seed: 101
    });
    flattenRockBottom(baseRockRaw, -L.rockH * 0.42);
    const baseRockGeo = bakeConvexEdgeHighlight(makeFaceted(baseRockRaw, true), 0.14, 0.34);
    const baseRockMesh = markNamedPart(makeMesh('amethyst_geode_base', baseRockGeo, matRock));
    baseRockMesh.position.set(0, L.rockH * 0.42, 0);
    animGroup.add(baseRockMesh);
    baseRockGeo.dispose();

    const rockLedges = [
        { name: 'amethyst_rock_ledge_l', pos: [0.11 * S, L.rockH * 0.34, 0.05 * S], rot: [0.06, 0.52, -0.10], r: 0.088 * S, sy: 0.56, seed: 202 },
        { name: 'amethyst_rock_ledge_r', pos: [-0.105 * S, L.rockH * 0.36, 0.03 * S], rot: [-0.05, -0.68, 0.12], r: 0.082 * S, sy: 0.58, seed: 303 },
        { name: 'amethyst_rock_ledge_back', pos: [0.015 * S, L.rockH * 0.38, -0.105 * S], rot: [-0.08, 2.85, 0.05], r: 0.094 * S, sy: 0.62, seed: 404 }
    ];
    for (const lg of rockLedges) {
        const lgRaw = makeSmoothBlob(lg.r, { wSeg: 14, hSeg: 10, amp: 0.18, freq: 2.5, scaleX: 1.08, scaleY: lg.sy, scaleZ: 0.96, seed: lg.seed });
        flattenRockBottom(lgRaw, -lg.r * lg.sy * 0.65);
        const lgGeo = bakeConvexEdgeHighlight(makeFaceted(lgRaw, true), 0.12, 0.34);
        const lgMesh = makeMesh(lg.name, lgGeo, matRock);
        lgMesh.position.set(lg.pos[0], lg.pos[1], lg.pos[2]);
        lgMesh.rotation.set(lg.rot[0], lg.rot[1], lg.rot[2]);
        animGroup.add(lgMesh);
        lgGeo.dispose();
    }

    // Secondary: Druzy Quartz Mineral Cushion
    const druzyRaw = makeSmoothBlob(L.rRock * 0.78, {
        wSeg: 16, hSeg: 10, amp: 0.12, freq: 3.1,
        scaleX: 1.02, scaleY: 0.36, scaleZ: 0.96, seed: 505
    });
    const druzyGeo = bakeConvexEdgeHighlight(makeFaceted(druzyRaw, true), 0.16, 0.32);
    const druzyMesh = markNamedPart(makeMesh('amethyst_druzy_collar', druzyGeo, matDruzy));
    druzyMesh.position.set(0, L.rockH * 0.82, 0);
    animGroup.add(druzyMesh);
    druzyGeo.dispose();

    // Primary Hero Central Amethyst Spire
    const heroSpireGeo = makeCrystalSpireGeo(L.rHero, L.rHero * 0.92, L.heroH, 0.72, 6);
    const heroSpire = markNamedPart(makeMesh('amethyst_hero_spire', heroSpireGeo, matCrystal));
    heroSpire.position.set(0.008 * S, L.rockH * 0.68, -0.006 * S);
    heroSpire.rotation.set(0.04, 0.28, -0.05);
    animGroup.add(heroSpire);
    heroSpireGeo.dispose();

    // Secondary Hexagonal Amethyst Spires (driven by spireCount: 3..7)
    const spireSpecs = [
        { ang: 0.35, rOff: 0.068, hMul: 0.74, rMul: 0.76, tilt: 0.24, twist: 0.4, mat: matCrystal },
        { ang: 2.28, rOff: 0.072, hMul: 0.68, rMul: 0.72, tilt: 0.28, twist: 1.1, mat: matCrystal },
        { ang: 4.18, rOff: 0.066, hMul: 0.62, rMul: 0.68, tilt: 0.30, twist: 2.0, mat: matCrystalDeep },
        { ang: 1.32, rOff: 0.082, hMul: 0.56, rMul: 0.62, tilt: 0.34, twist: 0.8, mat: matCrystalDeep },
        { ang: 3.24, rOff: 0.078, hMul: 0.52, rMul: 0.60, tilt: 0.36, twist: 1.7, mat: matCrystal },
        { ang: 5.22, rOff: 0.080, hMul: 0.48, rMul: 0.56, tilt: 0.38, twist: 2.5, mat: matCrystalDeep },
        { ang: 0.88, rOff: 0.094, hMul: 0.44, rMul: 0.50, tilt: 0.42, twist: 1.4, mat: matCrystal }
    ];
    for (let i = 0; i < L.spireCount; i++) {
        const sp = spireSpecs[i];
        const sH = L.heroH * sp.hMul;
        const rSpire = L.rHero * sp.rMul;
        const spireGeo = makeCrystalSpireGeo(rSpire, rSpire * 0.90, sH, 0.70, 6);
        const spireMesh = markNamedPart(makeMesh(`amethyst_spire_${i + 1}`, spireGeo, sp.mat));
        const cx = Math.cos(sp.ang) * sp.rOff * S;
        const cz = Math.sin(sp.ang) * sp.rOff * S;
        spireMesh.position.set(cx, L.rockH * 0.64, cz);
        const tiltJitter = (rand() - 0.5) * 0.05;
        spireMesh.rotation.set(
            Math.sin(sp.ang) * (sp.tilt + tiltJitter),
            sp.twist,
            -Math.cos(sp.ang) * (sp.tilt + tiltJitter)
        );
        animGroup.add(spireMesh);
        spireGeo.dispose();
    }

    // Tertiary: Basal Micro-Crystal Shards (360-degree front/back/top polish)
    const shardSpecs = [
        { ang: 0.05, rOff: 0.095, h: 0.082, r: 0.022, tilt: 0.54, mat: matCrystalDeep },
        { ang: 1.05, rOff: 0.102, h: 0.074, r: 0.020, tilt: 0.58, mat: matCrystal },
        { ang: 2.08, rOff: 0.098, h: 0.078, r: 0.021, tilt: 0.52, mat: matCrystalDeep },
        { ang: 3.12, rOff: 0.104, h: 0.070, r: 0.019, tilt: 0.60, mat: matCrystal },
        { ang: 4.12, rOff: 0.096, h: 0.076, r: 0.020, tilt: 0.56, mat: matCrystalDeep },
        { ang: 5.18, rOff: 0.100, h: 0.072, r: 0.019, tilt: 0.55, mat: matCrystal }
    ];
    for (let i = 0; i < shardSpecs.length; i++) {
        const sh = shardSpecs[i];
        const shGeo = makeCrystalSpireGeo(sh.r * S, sh.r * 0.88 * S, sh.h * S, 0.66, 6);
        const shMesh = makeMesh(`amethyst_shard_${i + 1}`, shGeo, sh.mat);
        shMesh.position.set(Math.cos(sh.ang) * sh.rOff * S, L.rockH * 0.66, Math.sin(sh.ang) * sh.rOff * S);
        shMesh.rotation.set(Math.sin(sh.ang) * sh.tilt, i * 0.7, -Math.cos(sh.ang) * sh.tilt);
        animGroup.add(shMesh);
        shGeo.dispose();
    }

    // Localized Emissive Heart Buds embedded in druzy throat (<= 10% emissive accent)
    const heartBudSpecs = [
        { ang: 0.72, rOff: 0.044, h: 0.075, r: 0.015, tilt: 0.28 },
        { ang: 2.82, rOff: 0.046, h: 0.070, r: 0.014, tilt: 0.30 },
        { ang: 4.88, rOff: 0.042, h: 0.068, r: 0.014, tilt: 0.26 }
    ];
    for (let i = 0; i < heartBudSpecs.length; i++) {
        const hb = heartBudSpecs[i];
        const hbGeo = makeCrystalSpireGeo(hb.r * S, hb.r * 0.86 * S, hb.h * S, 0.66, 6);
        const hbMesh = makeMesh(`amethyst_heart_bud_${i + 1}`, hbGeo, matCore, false);
        hbMesh.position.set(Math.cos(hb.ang) * hb.rOff * S, L.rockH * 0.74, Math.sin(hb.ang) * hb.rOff * S);
        hbMesh.rotation.set(Math.sin(hb.ang) * hb.tilt, i * 1.1, -Math.cos(hb.ang) * hb.tilt);
        animGroup.add(hbMesh);
        hbGeo.dispose();
    }

    // Energy Core Pivot (floating apex amethyst prism)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion?.spinRpm || 14,
            spinAxis: 'y',
            bobAmpMeters: 0.008 * S,
            bobHz: 0.85
        }
    });
    const coreGemGeo = makeDoublePointGeo(0.022 * S, 0.042 * S, 6);
    const coreGemMesh = markNamedPart(makeMesh('amethyst_heart_core', coreGemGeo, matCore, false));
    coreGemMesh.userData.allowFloat = true;
    corePivot.add(coreGemMesh);
    coreGemGeo.dispose();

    // Optional Gilded Cradle, Prong Claws, Arcane Medallion & Orbiting Ring
    if (L.hasGildedCradle) {
        const rBaseOuter = L.rRock * 1.08;
        const rBaseInner = L.rRock * 0.88;
        const cradleRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rBaseInner, 0],
            [rBaseOuter, 0],
            [rBaseOuter * 1.03, 0.016 * S],
            [rBaseOuter * 0.99, 0.036 * S],
            [rBaseInner, 0.036 * S],
            [rBaseInner, 0]
        ], 20), 0.18, 0.30);
        animGroup.add(markNamedPart(makeMesh('amethyst_cradle_base_ring', cradleRingGeo, matBrass)));
        cradleRingGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const rv = makeMesh(`amethyst_cradle_rivet_${i + 1}`, rivetGeo, matBrass);
            rv.position.set(Math.cos(a) * rBaseOuter * 1.01, 0.018 * S, Math.sin(a) * rBaseOuter * 1.01);
            animGroup.add(rv);
        }
        rivetGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const clawPts = [
                [c * (rBaseOuter * 0.98), 0.020 * S, s * (rBaseOuter * 0.98)],
                [c * (L.rRock * 1.12), L.rockH * 0.54, s * (L.rRock * 1.12)],
                [c * (L.rRock * 1.02), L.rockH * 0.92, s * (L.rRock * 1.02)],
                [c * (L.rRock * 0.84), L.rockH * 1.06, s * (L.rRock * 0.84)]
            ];
            const clawGeo = makeTaperedTube(clawPts, [0.012 * S, 0.011 * S, 0.009 * S, 0.006 * S], 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`amethyst_cradle_claw_${i + 1}`, clawGeo, matBrass));
            clawGeo.dispose();
        }

        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rMedallion, 0],
            [L.rMedallion * 1.06, 0.008 * S],
            [L.rMedallion * 0.94, 0.014 * S],
            [0, 0.014 * S]
        ], 16), 0.16, 0.30);
        medGeo.rotateX(Math.PI * 0.5);
        const medallionMesh = markNamedPart(makeMesh('amethyst_front_medallion', medGeo, matBrass));
        medallionMesh.position.set(0, 0.032 * S, rBaseOuter * 0.98);
        animGroup.add(medallionMesh);
        medGeo.dispose();

        mountSurfaceDecal('amethyst_medallion_decal', medallionMesh, matRuneDecal, [L.rMedallion * 1.65, L.rMedallion * 1.65], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbitY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.22, 0, -0.14] });
        const orbitRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rOrbit - 0.008 * S, -0.005 * S],
            [L.rOrbit + 0.008 * S, -0.005 * S],
            [L.rOrbit + 0.010 * S, 0],
            [L.rOrbit + 0.008 * S, 0.005 * S],
            [L.rOrbit - 0.008 * S, 0.005 * S],
            [L.rOrbit - 0.010 * S, 0],
            [L.rOrbit - 0.008 * S, -0.005 * S]
        ], 24), 0.20, 0.30);
        const orbitRingMesh = markNamedPart(makeMesh('amethyst_orbit_ring', orbitRingGeo, matOrbitBrass, false));
        orbitRingMesh.userData.allowFloat = true;
        ring1Offset.add(orbitRingMesh);
        orbitRingGeo.dispose();

        const pipGeo = makeDoublePointGeo(0.012 * S, 0.022 * S, 6);
        for (let i = 0; i < 2; i++) {
            const a = i * Math.PI;
            const pip = makeMesh(`amethyst_orbit_pip_${i + 1}`, pipGeo, matCore, false);
            pip.position.set(Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit);
            pip.userData.allowFloat = true;
            ring1Offset.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.rockH + L.heroH * 0.42, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_amethyst_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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