// Asset: alien_flora_bush | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure (static_diorama) | Vinyl Chibi Exoplanet Flora

export const meta = {
    id: 'alien_flora_bush',
    name: 'Alien Flora Bush',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cluster', 'bioluminescent_night', 'nature_scatter'],
    sceneTags: ['alien', 'flora', 'bush', 'exoplanet', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'xenon_teal', options: ['xenon_teal', 'crimson_spore', 'nebula_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSporeTendrils: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Xenon Teal Bush',
            values: { colorway: 'xenon_teal', accentColor: '', foliageSpread: 1.0, canopyTiers: 2, hasSporeTendrils: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sprout',
            values: { colorway: 'xenon_teal', accentColor: '', foliageSpread: 0.8, canopyTiers: 1, hasSporeTendrils: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Nebula Overgrowth',
            values: { colorway: 'nebula_violet', accentColor: '', foliageSpread: 1.25, canopyTiers: 3, hasSporeTendrils: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Bioluminescent Night',
            values: { colorway: 'xenon_teal', accentColor: '#00E5FF', foliageSpread: 1.05, canopyTiers: 2, hasSporeTendrils: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Mound Clump',
            values: { colorway: 'crimson_spore', accentColor: '#FF9E2C', foliageSpread: 1.15, canopyTiers: 3, hasSporeTendrils: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['alien_crystal_spire', 'alien_mushroom_cluster', 'exoplanet_research_pod', 'bioluminescent_vine_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeSmoothBlob, makeTaperedTube, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['xenon_teal', 'crimson_spore', 'nebula_violet'], 'xenon_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 1, 3, 2);
    const hasSporeTendrils = options.hasSporeTendrils !== undefined ? Boolean(options.hasSporeTendrils) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, foliageSpread, canopyTiers, hasSporeTendrils, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        xenon_teal: {
            foliage: '#2A9D8F',
            crown: '#4CC9B0',
            frond: '#1F7A70',
            bark: '#4A3556',
            soil: '#52495E',
            rock: '#3B3647',
            calyx: '#7B4B94',
            glow: '#00E5FF'
        },
        crimson_spore: {
            foliage: '#B83B5E',
            crown: '#E85D75',
            frond: '#8C2747',
            bark: '#4D2C3D',
            soil: '#59464B',
            rock: '#3E3238',
            calyx: '#9E3A63',
            glow: '#FF9E2C'
        },
        nebula_violet: {
            foliage: '#5E4B9E',
            crown: '#8A6FDF',
            frond: '#433378',
            bark: '#352B4D',
            soil: '#4B455C',
            rock: '#332F42',
            calyx: '#A84B8C',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.xenon_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        foliageSpread,
        canopyTiers,
        rMound: 0.52 * S * (0.88 + 0.12 * foliageSpread),
        hMound: 0.16 * S,
        rCore: 0.22 * S,
        hCore: 0.30 * S,
        rLobeBase: 0.27 * S * foliageSpread,
        rLobeMid: 0.23 * S * foliageSpread,
        rLobeTop: 0.19 * S * foliageSpread,
        frondLen: 0.44 * S * foliageSpread,
        frondW: 0.16 * S,
        frondThick: 0.036 * S,
        tendrilH: 0.92 * S
    });

    const matSoil = makeMat('mat_alien_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_alien_basalt', 'stone_mineral', {
        color: pal.rock, roughness: 0.84, metalness: 0.06, microKind: 'stone'
    });
    const matBark = makeMat('mat_alien_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.76, metalness: 0.03, microKind: 'bark'
    });
    const matFoliage = makeMat('mat_alien_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.46, metalness: 0.04, aoBottom: 0.56
    });
    const matCrown = makeMat('mat_alien_crown', 'secondary_trim', {
        color: pal.crown, roughness: 0.42, metalness: 0.05, aoBottom: 0.62
    });
    const matFrond = makeMat('mat_alien_frond', 'primary_surface', {
        color: pal.frond, roughness: 0.48, metalness: 0.04, aoBottom: 0.54
    });
    const matCalyx = makeMat('mat_alien_calyx', 'organic_skin', {
        color: pal.calyx, roughness: 0.50, metalness: 0.04
    });
    const matSporeGlow = makeMat('mat_alien_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matSporeGlow, { pulseHz: 0.55, pulseAmpRange: [0.75, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.xenon_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_soil) matByName.mat_alien_soil.color.set(p.soil);
        if (matByName.mat_alien_basalt) matByName.mat_alien_basalt.color.set(p.rock);
        if (matByName.mat_alien_bark) matByName.mat_alien_bark.color.set(p.bark);
        if (matByName.mat_alien_foliage) matByName.mat_alien_foliage.color.set(p.foliage);
        if (matByName.mat_alien_crown) matByName.mat_alien_crown.color.set(p.crown);
        if (matByName.mat_alien_frond) matByName.mat_alien_frond.color.set(p.frond);
        if (matByName.mat_alien_calyx) matByName.mat_alien_calyx.color.set(p.calyx);
        if (matByName.mat_alien_spore_glow) {
            matByName.mat_alien_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_alien_spore_glow, g, 0.32);
            setNightEmissive(matByName.mat_alien_spore_glow, g, 1.55);
        }
    });

    // 1. Primary: Grounded Exoplanet Soil Mound & Gnarled Woody Root Core
    const moundGeo = makeSmoothBlob(L.rMound, {
        wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.2,
        scaleX: 1.06, scaleY: 0.30, scaleZ: 1.02, seed: 11
    });
    const soilMound = markNamedPart(makeMesh('alien_soil_mound', moundGeo, matSoil));
    soilMound.position.set(0, L.hMound * 0.48, 0);
    animGroup.add(soilMound);

    const coreGeo = makeLatheProfile([
        [0, 0],
        [L.rCore * 1.18, 0.01 * S],
        [L.rCore * 0.96, L.hCore * 0.32],
        [L.rCore * 0.72, L.hCore * 0.72],
        [L.rCore * 0.56, L.hCore],
        [0, L.hCore + 0.02 * S]
    ], 12);
    const rootCore = markNamedPart(makeMesh('alien_root_core', coreGeo, matBark));
    rootCore.position.set(0, L.hMound * 0.42, 0);
    animGroup.add(rootCore);

    // 5 Radiating Gnarled Alien Roots embedded into both core and soil mound
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.25 + (rand() - 0.5) * 0.22;
        const rReach = L.rMound * (0.76 + rand() * 0.14);
        const rPts = [
            [Math.cos(ang) * L.rCore * 0.55, L.hMound + 0.11 * S, Math.sin(ang) * L.rCore * 0.55],
            [Math.cos(ang + 0.14) * rReach * 0.58, L.hMound + 0.06 * S, Math.sin(ang + 0.14) * rReach * 0.58],
            [Math.cos(ang - 0.06) * rReach, L.hMound * 0.36, Math.sin(ang - 0.06) * rReach]
        ];
        const rootGeo = makeTaperedTube(rPts, [0.062 * S, 0.044 * S, 0.022 * S], 10, 8, { capEnds: true });
        const rootMesh = makeMesh(`alien_root_${i + 1}`, rootGeo, matBark);
        animGroup.add(rootMesh);
    }

    // 2. Primary: Layered Cloud-Puff Vinyl Canopy Lobes (Tier 1..canopyTiers)
    const tier1Specs = [
        { ang: 0.18, dist: 0.27, y: 0.34, sx: 1.18, sy: 0.86, sz: 1.10, seed: 21 },
        { ang: 1.42, dist: 0.29, y: 0.32, sx: 1.12, sy: 0.82, sz: 1.16, seed: 22 },
        { ang: 2.68, dist: 0.28, y: 0.36, sx: 1.20, sy: 0.88, sz: 1.08, seed: 23 },
        { ang: 3.92, dist: 0.26, y: 0.33, sx: 1.10, sy: 0.84, sz: 1.18, seed: 24 },
        { ang: 5.18, dist: 0.30, y: 0.31, sx: 1.16, sy: 0.80, sz: 1.12, seed: 25 }
    ];
    for (let i = 0; i < tier1Specs.length; i++) {
        const sp = tier1Specs[i];
        const lobeGeo = makeSmoothBlob(L.rLobeBase, {
            wSeg: 12, hSeg: 10, amp: 0.11, freq: 2.4,
            scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: sp.seed
        });
        const lobe = markNamedPart(makeMesh(`canopy_tier1_lobe_${i + 1}`, lobeGeo, matFoliage));
        lobe.position.set(
            Math.cos(sp.ang) * sp.dist * S * foliageSpread,
            sp.y * S,
            Math.sin(sp.ang) * sp.dist * S * foliageSpread
        );
        lobe.rotation.set((rand() - 0.5) * 0.12, sp.ang, (rand() - 0.5) * 0.12);
        animGroup.add(lobe);
    }

    if (canopyTiers >= 2) {
        const tier2Specs = [
            { ang: 0.78, dist: 0.19, y: 0.54, sx: 1.12, sy: 0.84, sz: 1.06, seed: 31 },
            { ang: 2.35, dist: 0.20, y: 0.57, sx: 1.08, sy: 0.88, sz: 1.14, seed: 32 },
            { ang: 3.95, dist: 0.18, y: 0.53, sx: 1.15, sy: 0.82, sz: 1.08, seed: 33 },
            { ang: 5.52, dist: 0.21, y: 0.55, sx: 1.06, sy: 0.86, sz: 1.12, seed: 34 }
        ];
        for (let i = 0; i < tier2Specs.length; i++) {
            const sp = tier2Specs[i];
            const lobeGeo = makeSmoothBlob(L.rLobeMid, {
                wSeg: 12, hSeg: 10, amp: 0.12, freq: 2.6,
                scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: sp.seed
            });
            const lobe = markNamedPart(makeMesh(`canopy_tier2_lobe_${i + 1}`, lobeGeo, matCrown));
            lobe.position.set(
                Math.cos(sp.ang) * sp.dist * S * foliageSpread,
                sp.y * S,
                Math.sin(sp.ang) * sp.dist * S * foliageSpread
            );
            lobe.rotation.set((rand() - 0.5) * 0.14, sp.ang, (rand() - 0.5) * 0.14);
            animGroup.add(lobe);
        }
    }

    if (canopyTiers >= 3) {
        const tier3Specs = [
            { x: 0.06, y: 0.74, z: 0.04, sx: 1.14, sy: 0.92, sz: 1.08, seed: 41 },
            { x: -0.10, y: 0.69, z: -0.07, sx: 1.02, sy: 0.86, sz: 1.06, seed: 42 }
        ];
        for (let i = 0; i < tier3Specs.length; i++) {
            const sp = tier3Specs[i];
            const lobeGeo = makeSmoothBlob(L.rLobeTop, {
                wSeg: 12, hSeg: 10, amp: 0.12, freq: 2.8,
                scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: sp.seed
            });
            const lobe = markNamedPart(makeMesh(`canopy_tier3_crown_${i + 1}`, lobeGeo, i === 0 ? matCrown : matFoliage));
            lobe.position.set(sp.x * S * foliageSpread, sp.y * S, sp.z * S * foliageSpread);
            animGroup.add(lobe);
        }
    }

    // 3. Secondary: 6 Sculpted Broad Alien Frond Leaves radiating around lower perimeter
    const leafPts = [
        [0, 0],
        [L.frondW * 0.42, L.frondLen * 0.18],
        [L.frondW * 0.52, L.frondLen * 0.54],
        [L.frondW * 0.30, L.frondLen * 0.84],
        [0, L.frondLen],
        [-L.frondW * 0.30, L.frondLen * 0.84],
        [-L.frondW * 0.52, L.frondLen * 0.54],
        [-L.frondW * 0.42, L.frondLen * 0.18]
    ];
    const frondGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, L.frondThick, 0.012 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.52;
        const frond = makeMesh(`alien_frond_${i + 1}`, frondGeo, matFrond);
        frond.position.set(
            Math.cos(ang) * L.rCore * 0.72,
            L.hMound + 0.08 * S,
            Math.sin(ang) * L.rCore * 0.72
        );
        frond.rotation.order = 'YXZ';
        frond.rotation.set(1.08 + (rand() - 0.5) * 0.14, Math.atan2(Math.cos(ang), Math.sin(ang)), (rand() - 0.5) * 0.10);
        animGroup.add(frond);
    }
    frondGeo.dispose();

    // 4. Secondary: 4 Nestled Bioluminescent Spore Calyxes + Glowing Bulbs (all 4 quadrants)
    const calyxGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0.006 * S],
        [0.068 * S, 0.042 * S],
        [0.082 * S, 0.078 * S],
        [0.064 * S, 0.086 * S],
        [0.048 * S, 0.048 * S],
        [0, 0.038 * S]
    ], 10);
    const bulbGeo = makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0, seed: 55 });
    const pocketSpecs = [
        { ang: 0.58, dist: 0.35, y: 0.42, tilt: 0.52 },
        { ang: 2.08, dist: 0.34, y: 0.44, tilt: 0.48 },
        { ang: 3.55, dist: 0.35, y: 0.41, tilt: 0.54 },
        { ang: 5.02, dist: 0.33, y: 0.45, tilt: 0.46 }
    ];
    for (let i = 0; i < pocketSpecs.length; i++) {
        const pk = pocketSpecs[i];
        const px = Math.cos(pk.ang) * pk.dist * S * foliageSpread;
        const pz = Math.sin(pk.ang) * pk.dist * S * foliageSpread;
        const py = pk.y * S;
        const calyx = makeMesh(`spore_calyx_${i + 1}`, calyxGeo, matCalyx);
        calyx.position.set(px, py, pz);
        calyx.rotation.order = 'YXZ';
        calyx.rotation.set(pk.tilt, Math.atan2(px, pz), 0);
        animGroup.add(calyx);

        const dirX = Math.sin(Math.atan2(px, pz)) * Math.sin(pk.tilt);
        const dirY = Math.cos(pk.tilt);
        const dirZ = Math.cos(Math.atan2(px, pz)) * Math.sin(pk.tilt);
        const bulb = makeMesh(`spore_bulb_${i + 1}`, bulbGeo, matSporeGlow, false);
        bulb.position.set(px + dirX * 0.068 * S, py + dirY * 0.068 * S, pz + dirZ * 0.068 * S);
        animGroup.add(bulb);
    }
    calyxGeo.dispose();
    bulbGeo.dispose();

    // 5. Secondary (Hero Asymmetry): Chiseled Basalt Rock Outcrop + Ground Pebbles
    const heroRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.145 * S, {
        wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.2, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.05, seed: 61
    })));
    const heroRock = markNamedPart(makeMesh('alien_basalt_hero', heroRockGeo, matRock));
    heroRock.position.set(-0.34 * S, 0.11 * S, 0.24 * S);
    heroRock.rotation.set(0.08, 0.42, -0.10);
    animGroup.add(heroRock);

    const rockRingSpecs = [
        { x: -0.22, y: 0.08, z: 0.34, r: 0.085, seed: 62 },
        { x: 0.34, y: 0.09, z: -0.24, r: 0.105, seed: 63 },
        { x: 0.26, y: 0.07, z: 0.32, r: 0.072, seed: 64 }
    ];
    for (let i = 0; i < rockRingSpecs.length; i++) {
        const rk = rockRingSpecs[i];
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rk.r * S, {
            wSeg: 7, hSeg: 5, amp: 0.15, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.08, seed: rk.seed
        })));
        const rMesh = makeMesh(`alien_pebble_${i + 1}`, rGeo, matRock);
        rMesh.position.set(rk.x * S, rk.y * S, rk.z * S);
        rMesh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(rMesh);
    }

    // 256px Bioluminescent Spore-Ring Decal on Hero Basalt Rock
    const glyphMat = makeCanvasDecal('mat_alien_rock_lichen', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.42;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(a) * rad * 0.60, cy + Math.sin(a) * rad * 0.60, 11, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.25, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('rock_bio_lichen_decal', heroRock, glyphMat, [0.11 * S, 0.11 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 6. Tertiary & Structural Knob: Arching Bioluminescent Spore Tendrils & Hanging Lantern Pods
    if (hasSporeTendrils) {
        const topAnchorY = (canopyTiers >= 3 ? 0.64 : canopyTiers === 2 ? 0.50 : 0.34) * S;
        const tendrilSpecs = [
            {
                name: 'hero_r',
                pts: [
                    [0.08 * S, topAnchorY - 0.08 * S, 0.04 * S],
                    [0.24 * S * foliageSpread, topAnchorY + 0.24 * S, 0.14 * S * foliageSpread],
                    [0.40 * S * foliageSpread, topAnchorY + 0.36 * S, 0.22 * S * foliageSpread],
                    [0.47 * S * foliageSpread, topAnchorY + 0.26 * S, 0.26 * S * foliageSpread]
                ],
                rLantern: 0.068 * S
            },
            {
                name: 'mid_l',
                pts: [
                    [-0.08 * S, topAnchorY - 0.08 * S, 0.06 * S],
                    [-0.22 * S * foliageSpread, topAnchorY + 0.18 * S, 0.18 * S * foliageSpread],
                    [-0.36 * S * foliageSpread, topAnchorY + 0.24 * S, 0.24 * S * foliageSpread],
                    [-0.41 * S * foliageSpread, topAnchorY + 0.15 * S, 0.28 * S * foliageSpread]
                ],
                rLantern: 0.056 * S
            },
            {
                name: 'rear',
                pts: [
                    [-0.02 * S, topAnchorY - 0.08 * S, -0.08 * S],
                    [-0.06 * S * foliageSpread, topAnchorY + 0.22 * S, -0.26 * S * foliageSpread],
                    [-0.08 * S * foliageSpread, topAnchorY + 0.30 * S, -0.40 * S * foliageSpread],
                    [-0.10 * S * foliageSpread, topAnchorY + 0.21 * S, -0.45 * S * foliageSpread]
                ],
                rLantern: 0.060 * S
            }
        ];

        const capGeo = makeLatheProfile([
            [0, 0.045 * S],
            [0.032 * S, 0.036 * S],
            [0.058 * S, 0.012 * S],
            [0.066 * S, -0.010 * S],
            [0.042 * S, -0.014 * S],
            [0, 0]
        ], 10);

        for (let i = 0; i < tendrilSpecs.length; i++) {
            const ts = tendrilSpecs[i];
            const stemGeo = makeTaperedTube(ts.pts, [0.034 * S, 0.024 * S, 0.018 * S, 0.014 * S], 14, 8, { capEnds: true });
            const stem = markNamedPart(makeMesh(`spore_tendril_${ts.name}`, stemGeo, matBark));
            animGroup.add(stem);

            const tip = ts.pts[ts.pts.length - 1];
            const cap = makeMesh(`tendril_cap_${ts.name}`, capGeo, matCalyx);
            cap.position.set(tip[0], tip[1] - 0.024 * S, tip[2]);
            animGroup.add(cap);

            const podGeo = makeSmoothBlob(ts.rLantern, {
                wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.92, scaleY: 1.28, scaleZ: 0.92, seed: 71 + i
            });
            const pod = markNamedPart(makeMesh(`tendril_lantern_${ts.name}`, podGeo, matSporeGlow, false));
            pod.position.set(tip[0], tip[1] - 0.024 * S - ts.rLantern * 0.82, tip[2]);
            animGroup.add(pod);
        }
        capGeo.dispose();
    }

    // Standard Sockets & Foliage Analytical Collider
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0, L.rMound + 0.10 * S], [0, 0, 0], { accepts: ['pickup', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_alien_flora_bush', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}