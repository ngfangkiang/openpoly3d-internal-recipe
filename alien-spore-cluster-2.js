// Asset: alien_spore_cluster | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'alien_spore_cluster',
    name: 'Alien Spore Cluster',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_flora', 'night_glow', 'equippable_sockets', 'hazard_cover'],
    sceneTags: ['alien', 'spore', 'mushroom', 'bioluminescent', 'exoplanet', 'flora', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'biolum_cyan', options: ['biolum_cyan', 'plasma_magenta', 'acid_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clusterSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        stalkCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 5, step: 1 },
        hasSporeVents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Biolum Cyan Cluster', values: { colorway: 'biolum_cyan', accentColor: '', clusterSpread: 1.0, stalkCount: 4, hasSporeVents: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sprouting Pod Pair', values: { colorway: 'biolum_cyan', accentColor: '', clusterSpread: 0.80, stalkCount: 2, hasSporeVents: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Mega Plasma Colony', values: { colorway: 'plasma_magenta', accentColor: '', clusterSpread: 1.25, stalkCount: 5, hasSporeVents: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nocturnal Spore Bloom', values: { colorway: 'biolum_cyan', accentColor: '#00E5FF', clusterSpread: 1.05, stalkCount: 4, hasSporeVents: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Stalk Trio', values: { colorway: 'acid_amber', accentColor: '#FF9E2C', clusterSpread: 1.15, stalkCount: 3, hasSporeVents: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alien_crystal_spire', 'exoplanet_gas_vent', 'bioluminescent_tendril_tree', 'alien_research_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeImplicitBlob, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['biolum_cyan', 'plasma_magenta', 'acid_amber'], 'biolum_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clusterSpread = clamp(options.clusterSpread, 0.80, 1.25, 1.0);
    const stalkCount = clampInt(options.stalkCount, 2, 5, 4);
    const hasSporeVents = options.hasSporeVents !== undefined ? Boolean(options.hasSporeVents) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, clusterSpread, stalkCount, hasSporeVents, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        biolum_cyan: {
            basalt: '#3E4352', mycelium: '#B8B0C8', cap: '#2E6F8E',
            gill: '#5D9DB8', chitin: '#273043', glow: '#00E5FF', dome: '#8FD3F4'
        },
        plasma_magenta: {
            basalt: '#463C4E', mycelium: '#C8B4C4', cap: '#7E2E68',
            gill: '#B85C96', chitin: '#33243B', glow: '#FF3B6B', dome: '#F49AC2'
        },
        acid_amber: {
            basalt: '#4A463B', mycelium: '#C9C2A8', cap: '#6A7B2C',
            gill: '#A4B54A', chitin: '#323828', glow: '#FF9E2C', dome: '#F5D58E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.biolum_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rMoundVal = 0.88 * clusterSpread * S;
    const moundHVal = 0.36 * S;
    const heroHVal = 1.62 * S;
    const heroCapRVal = 0.56 * S;
    const heroXVal = -0.10 * clusterSpread * S;
    const heroZVal = -0.08 * clusterSpread * S;

    const L = strictLayout({
        S,
        clusterSpread,
        stalkCount,
        hasSporeVents,
        rMound: rMoundVal,
        moundH: moundHVal,
        plinthH: 0.14 * S,
        heroX: heroXVal,
        heroZ: heroZVal,
        heroH: heroHVal,
        rHeroCap: heroCapRVal,
        heroCapTopY: moundHVal * 0.72 + heroHVal + 0.26 * S,
        rHeroStalkBase: 0.21 * S,
        rHeroStalkTop: 0.13 * S
    });

    const matBasalt = makeMat('mat_spore_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.50
    });
    const matMycelium = makeMat('mat_spore_mycelium', 'wood_natural', {
        color: pal.mycelium, roughness: 0.72, metalness: 0.02,
        microKind: 'bark', aoMode: 'warm', aoBottom: 0.56
    });
    const matCap = makeMat('mat_spore_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.44, metalness: 0.05,
        clearcoat: 0.22, clearcoatRoughness: 0.34, aoBottom: 0.62
    });
    const matGill = makeMat('mat_spore_gill', 'secondary_trim', {
        color: pal.gill, roughness: 0.56, metalness: 0.04, aoBottom: 0.58
    });
    const matChitin = makeMat('mat_spore_chitin', 'secondary_trim', {
        color: pal.chitin, roughness: 0.32, metalness: 0.12,
        microKind: 'scales', aoBottom: 0.55
    });
    const matTitanium = makeMat('mat_spore_titanium', 'metal_hardware', {
        color: '#9BA8B8', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.76, 1.28] });

    const matDome = makeMat('mat_spore_dome', 'glass_clear', {
        color: pal.dome, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.biolum_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spore_basalt) matByName.mat_spore_basalt.color.set(p.basalt);
        if (matByName.mat_spore_mycelium) matByName.mat_spore_mycelium.color.set(p.mycelium);
        if (matByName.mat_spore_cap) matByName.mat_spore_cap.color.set(p.cap);
        if (matByName.mat_spore_gill) matByName.mat_spore_gill.color.set(p.gill);
        if (matByName.mat_spore_chitin) matByName.mat_spore_chitin.color.set(p.chitin);
        if (matByName.mat_spore_dome) matByName.mat_spore_dome.color.set(p.dome);
        if (matByName.mat_spore_glow) {
            matByName.mat_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_spore_glow, g, 0.35);
            setNightEmissive(matByName.mat_spore_glow, g, 1.55);
        }
    });

    // 1. Porous Alien Basalt Mound & Stepped Diorama Base (grounded at y >= 0)
    const basePlinth = markNamedPart(makeMesh(
        'spore_basalt_plinth',
        makeRoundedBox(L.rMound * 1.92, L.plinthH, L.rMound * 1.82, 0.06 * S, 2, 2.4, 0.90),
        matBasalt
    ));
    basePlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(basePlinth);

    const moundGeo = makeImplicitBlob([
        { op: 'add', pos: [0, L.moundH * 0.52, 0], rx: L.rMound * 0.92, ry: L.moundH * 0.62, rz: L.rMound * 0.88, k: 0.18 * S },
        { op: 'add', pos: [-L.rMound * 0.36, L.moundH * 0.44, -L.rMound * 0.24], rx: L.rMound * 0.46, ry: L.moundH * 0.52, rz: L.rMound * 0.44, k: 0.16 * S },
        { op: 'add', pos: [L.rMound * 0.38, L.moundH * 0.38, L.rMound * 0.26], rx: L.rMound * 0.42, ry: L.moundH * 0.46, rz: L.rMound * 0.40, k: 0.16 * S },
        { op: 'add', pos: [L.rMound * 0.28, L.moundH * 0.42, -L.rMound * 0.32], rx: L.rMound * 0.36, ry: L.moundH * 0.48, rz: L.rMound * 0.36, k: 0.14 * S },
        { op: 'sub', pos: [L.rMound * 0.22, L.moundH * 0.88, L.rMound * 0.30], r: 0.18 * S, k: 0.06 * S },
        { op: 'sub', pos: [-L.rMound * 0.42, L.moundH * 0.78, L.rMound * 0.22], r: 0.15 * S, k: 0.06 * S }
    ], { resolution: lodSeg(18, 12), blend: 0.14 * S, noiseAmp: 0.025 * S, noiseFreq: 3.2, creaseAO: 0.35, seed: 41 });
    const moundMesh = markNamedPart(makeMesh('spore_basalt_mound', moundGeo, matBasalt));
    moundMesh.position.set(0, L.plinthH * 0.42, 0);
    animGroup.add(moundMesh);

    // Sculpted flanking basalt boulders (clamped safely inside mound footprint)
    const rockSpecs = [
        { id: 'f_l', x: -L.rMound * 0.58, z: L.rMound * 0.46, r: 0.20 * S, sx: 1.25, sy: 0.78, sz: 1.05, ry: 0.4 },
        { id: 'b_r', x: L.rMound * 0.56, z: -L.rMound * 0.48, r: 0.22 * S, sx: 1.15, sy: 0.88, sz: 1.20, ry: -0.6 },
        { id: 'b_l', x: -L.rMound * 0.52, z: -L.rMound * 0.52, r: 0.17 * S, sx: 1.10, sy: 0.72, sz: 0.95, ry: 1.1 }
    ];
    for (const rk of rockSpecs) {
        const rockGeo = bakeConvexEdgeHighlight(makeSmoothBlob(rk.r, {
            wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 5), amp: 0.14, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: Math.floor(rand() * 999)
        }));
        const rockMesh = makeMesh(`spore_rock_${rk.id}`, rockGeo, matBasalt);
        rockMesh.position.set(rk.x, L.plinthH + rk.r * rk.sy * 0.48, rk.z);
        rockMesh.rotation.y = rk.ry;
        animGroup.add(rockMesh);
    }

    // 2. Primary Sovereign Spore Stalk & Domed Bioluminescent Cap
    const heroBaseY = L.moundH * 0.72;
    const heroTopX = L.heroX + 0.08 * S;
    const heroTopY = heroBaseY + L.heroH;
    const heroTopZ = L.heroZ + 0.06 * S;

    const heroStalkPts = [
        [L.heroX, heroBaseY - 0.12 * S, L.heroZ],
        [L.heroX - 0.05 * S, heroBaseY + L.heroH * 0.30, L.heroZ - 0.04 * S],
        [L.heroX + 0.03 * S, heroBaseY + L.heroH * 0.66, L.heroZ + 0.02 * S],
        [heroTopX, heroTopY + 0.08 * S, heroTopZ]
    ];
    const heroStalkGeo = makeTaperedTube(
        heroStalkPts,
        [L.rHeroStalkBase * 1.32, L.rHeroStalkBase * 0.92, L.rHeroStalkTop * 1.06, L.rHeroStalkTop * 0.96],
        lodSeg(16, 10), lodSeg(12, 8), { profile: 'round', capEnds: true }
    );
    const heroStalk = markNamedPart(makeMesh('spore_hero_stalk', heroStalkGeo, matMycelium));
    animGroup.add(heroStalk);

    // Flared mycelial veil collar halfway up the sovereign stalk
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rHeroStalkTop * 1.15, 0],
        [L.rHeroStalkTop * 1.72, 0.05 * S],
        [L.rHeroStalkTop * 1.48, 0.12 * S],
        [L.rHeroStalkTop * 1.05, 0.18 * S],
        [0, 0.18 * S]
    ], lodSeg(16, 10));
    const heroCollar = makeMesh('spore_hero_collar', collarGeo, matGill);
    heroCollar.position.set(L.heroX + 0.02 * S, heroBaseY + L.heroH * 0.62, L.heroZ + 0.01 * S);
    heroCollar.rotation.set(0.06, 0, -0.05);
    animGroup.add(heroCollar);

    // Hero Cap Assembly (watertight lathe dome + fluted gill skirt + chitinous rim ribs + apical vent)
    const heroCapGroup = makeGroup('spore_hero_cap_group');
    heroCapGroup.position.set(heroTopX, heroTopY, heroTopZ);
    heroCapGroup.rotation.set(0.08, 0.15, -0.07);
    animGroup.add(heroCapGroup);

    const heroCapGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rHeroCap * 0.88, -0.06 * S],
        [L.rHeroCap * 1.04, 0.02 * S],
        [L.rHeroCap * 0.94, 0.16 * S],
        [L.rHeroCap * 0.68, 0.28 * S],
        [L.rHeroCap * 0.34, 0.33 * S],
        [L.rHeroCap * 0.22, 0.25 * S],
        [0, 0.23 * S]
    ], lodSeg(22, 12));
    const heroCapMesh = markNamedPart(makeMesh('spore_hero_cap', heroCapGeo, matCap));
    heroCapGroup.add(heroCapMesh);

    const heroGillGeo = makeLatheProfile([
        [0, -0.11 * S],
        [L.rHeroStalkTop * 0.92, -0.11 * S],
        [L.rHeroCap * 0.82, -0.055 * S],
        [L.rHeroCap * 0.86, -0.01 * S],
        [0, -0.01 * S]
    ], lodSeg(20, 10));
    const heroGillMesh = markNamedPart(makeMesh('spore_hero_gills', heroGillGeo, matGill));
    heroCapGroup.add(heroGillMesh);

    // Bioluminescent gill ring tucked cleanly beneath the cap overhang
    const gillRingGeo = makeLatheProfile([
        [0, -0.075 * S],
        [L.rHeroCap * 0.54, -0.075 * S],
        [L.rHeroCap * 0.58, -0.05 * S],
        [L.rHeroCap * 0.44, -0.04 * S],
        [0, -0.04 * S]
    ], lodSeg(18, 10));
    const gillRingMesh = makeMesh('spore_hero_gill_glow', gillRingGeo, matGlow, false);
    heroCapGroup.add(gillRingMesh);

    // Chitinous crown ribs & glowing spore pustules on top of the sovereign cap (top-down & back_34 richness)
    const pustuleGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.15, seed: 12 });
    const ribGeo = makeRoundedBox(0.045 * S, 0.042 * S, L.rHeroCap * 0.54, 0.016 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.22;
        const rSpot = L.rHeroCap * (i % 2 === 0 ? 0.64 : 0.48);
        const ySpot = i % 2 === 0 ? 0.24 * S : 0.29 * S;
        const pustule = makeMesh(`spore_hero_pustule_${i + 1}`, pustuleGeo, matGlow, false);
        pustule.position.set(Math.cos(ang) * rSpot, ySpot, Math.sin(ang) * rSpot);
        pustule.rotation.set(Math.sin(ang) * 0.35, -ang, -Math.cos(ang) * 0.35);
        heroCapGroup.add(pustule);

        if (i % 2 === 0) {
            const rib = makeMesh(`spore_hero_rib_${i / 2 + 1}`, ribGeo, matChitin);
            const rRib = L.rHeroCap * 0.62;
            rib.position.set(Math.cos(ang + 0.52) * rRib, 0.20 * S, Math.sin(ang + 0.52) * rRib);
            rib.rotation.set(0, -(ang + 0.52) + Math.PI * 0.5, 0);
            rib.rotateX(0.38);
            heroCapGroup.add(rib);
        }
    }
    pustuleGeo.dispose();
    ribGeo.dispose();

    // 3. Standard Energy Core Pivot (`core_pivot`) nestled inside the apical crater of the sovereign cap
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [heroTopX + 0.02 * S, heroTopY + 0.29 * S, heroTopZ + 0.02 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.70 }
    });
    const coreOrbGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.88, scaleZ: 1.0, seed: 7 });
    const coreOrb = markNamedPart(makeMesh('spore_apical_core', coreOrbGeo, matGlow, false));
    corePivot.add(coreOrb);

    const domeGeo = makeSmoothBlob(0.16 * S, { wSeg: 12, hSeg: 10, amp: 0.03, scaleX: 1.05, scaleY: 0.86, scaleZ: 1.05, seed: 9 });
    const coreDome = markNamedPart(makeMesh('spore_apical_dome', domeGeo, matDome, false));
    coreDome.position.set(0, 0.015 * S, 0);
    corePivot.add(coreDome);

    // Gnarled root buttresses gripping the basalt mound (guarantees grounded silhouette from front_34 & back_34)
    const rootAngles = [0.45, 2.05, 3.65, 5.15];
    for (let ri = 0; ri < rootAngles.length; ri++) {
        const ra = rootAngles[ri];
        const pStart = [L.heroX + Math.cos(ra) * L.rHeroStalkBase * 0.85, heroBaseY + 0.24 * S, L.heroZ + Math.sin(ra) * L.rHeroStalkBase * 0.85];
        const pMid = [L.heroX + Math.cos(ra) * L.rMound * 0.42, heroBaseY + 0.08 * S, L.heroZ + Math.sin(ra) * L.rMound * 0.42];
        const pEnd = [L.heroX + Math.cos(ra) * L.rMound * 0.64, L.plinthH + 0.02 * S, L.heroZ + Math.sin(ra) * L.rMound * 0.64];
        const rootGeo = makeTaperedTube([pStart, pMid, pEnd], [0.068 * S, 0.052 * S, 0.036 * S], lodSeg(10, 6), lodSeg(8, 6), { capEnds: true });
        animGroup.add(makeMesh(`spore_root_arch_${ri + 1}`, rootGeo, matMycelium));
    }

    // 4. Secondary Spore Stalks (driven by `stalkCount` structure knob, non-overlapping radial slots)
    const stalkSlotDefs = [
        { ang: 0.55, dist: 0.48, h: 1.06, rCap: 0.36, lean: 0.22, tilt: 0.20 },
        { ang: 2.35, dist: 0.52, h: 1.24, rCap: 0.40, lean: 0.20, tilt: 0.16 },
        { ang: 4.10, dist: 0.46, h: 0.92, rCap: 0.31, lean: 0.25, tilt: 0.22 },
        { ang: 5.55, dist: 0.54, h: 0.78, rCap: 0.27, lean: 0.28, tilt: 0.24 },
        { ang: 1.45, dist: 0.56, h: 0.68, rCap: 0.24, lean: 0.26, tilt: 0.26 }
    ];
    const secondaryCount = Math.max(1, stalkCount - 1);
    const subPustuleGeo = makeSmoothBlob(0.036 * S, { wSeg: 6, hSeg: 5, amp: 0.10, scaleX: 1.1, scaleY: 0.65, scaleZ: 1.1, seed: 23 });

    for (let si = 0; si < secondaryCount; si++) {
        const sd = stalkSlotDefs[si];
        const bx = Math.cos(sd.ang) * L.rMound * sd.dist;
        const bz = Math.sin(sd.ang) * L.rMound * sd.dist;
        const by = L.moundH * 0.58;
        const sh = sd.h * S;
        const rCapSub = sd.rCap * S;
        const tx = bx + Math.cos(sd.ang) * sd.lean * S;
        const tz = bz + Math.sin(sd.ang) * sd.lean * S;
        const ty = by + sh;

        const subPts = [
            [bx, by - 0.10 * S, bz],
            [bx + Math.cos(sd.ang) * sd.lean * 0.35 * S, by + sh * 0.48, bz + Math.sin(sd.ang) * sd.lean * 0.35 * S],
            [tx, ty + 0.04 * S, tz]
        ];
        const subStalkGeo = makeTaperedTube(
            subPts,
            [rCapSub * 0.36, rCapSub * 0.24, rCapSub * 0.20],
            lodSeg(12, 7), lodSeg(9, 6), { capEnds: true }
        );
        animGroup.add(makeMesh(`spore_sub_stalk_${si + 1}`, subStalkGeo, matMycelium));

        const subCapGroup = makeGroup(`spore_sub_cap_group_${si + 1}`);
        subCapGroup.position.set(tx, ty, tz);
        subCapGroup.rotation.set(Math.sin(sd.ang) * sd.tilt, -sd.ang, -Math.cos(sd.ang) * sd.tilt);
        animGroup.add(subCapGroup);

        const subCapGeo = makeLatheProfile([
            [0, -0.02 * S],
            [rCapSub * 0.88, -0.03 * S],
            [rCapSub * 1.02, 0.03 * S],
            [rCapSub * 0.84, 0.13 * S],
            [rCapSub * 0.44, 0.20 * S],
            [0, 0.22 * S]
        ], lodSeg(16, 10));
        subCapGroup.add(makeMesh(`spore_sub_cap_${si + 1}`, subCapGeo, matCap));

        const subGillGeo = makeLatheProfile([
            [0, -0.065 * S],
            [rCapSub * 0.24, -0.065 * S],
            [rCapSub * 0.80, -0.025 * S],
            [0, -0.01 * S]
        ], lodSeg(14, 8));
        subCapGroup.add(makeMesh(`spore_sub_gill_${si + 1}`, subGillGeo, matGill));

        for (let pi = 0; pi < 3; pi++) {
            const pa = (pi / 3) * Math.PI * 2 + si * 0.7;
            const pMesh = makeMesh(`spore_sub_pustule_${si + 1}_${pi + 1}`, subPustuleGeo, matGlow, false);
            pMesh.position.set(Math.cos(pa) * rCapSub * 0.56, 0.145 * S, Math.sin(pa) * rCapSub * 0.56);
            subCapGroup.add(pMesh);
        }
    }
    subPustuleGeo.dispose();

    // 5. Optional Spore Chimney Vents, Chitinous Shelf Fungi & Levitating Spore Motes (`hasSporeVents`)
    if (hasSporeVents) {
        const ventDefs = [
            { id: 'f', x: -0.26 * clusterSpread * S, z: L.rMound * 0.52, h: 0.34 * S, r: 0.13 * S, rx: 0.18, rz: 0.12 },
            { id: 'r', x: L.rMound * 0.54, z: 0.08 * clusterSpread * S, h: 0.28 * S, r: 0.11 * S, rx: 0.06, rz: -0.22 },
            { id: 'b', x: -0.14 * clusterSpread * S, z: -L.rMound * 0.56, h: 0.31 * S, r: 0.12 * S, rx: -0.20, rz: 0.08 }
        ];
        for (const vd of ventDefs) {
            const ventGeo = makeLatheProfile([
                [0, 0],
                [vd.r * 1.18, 0],
                [vd.r * 0.92, vd.h * 0.55],
                [vd.r * 1.06, vd.h * 0.92],
                [vd.r * 0.74, vd.h],
                [vd.r * 0.56, vd.h * 0.72],
                [0, vd.h * 0.70]
            ], lodSeg(14, 8));
            const ventMesh = markNamedPart(makeMesh(`spore_vent_pod_${vd.id}`, ventGeo, matChitin));
            ventMesh.position.set(vd.x, L.moundH * 0.46, vd.z);
            ventMesh.rotation.set(vd.rx, 0, vd.rz);
            animGroup.add(ventMesh);

            const ventCore = makeMesh(`spore_vent_glow_${vd.id}`, makeSmoothBlob(vd.r * 0.52, { wSeg: 8, hSeg: 6, amp: 0.06 }), matGlow, false);
            ventCore.position.set(0, vd.h * 0.86, 0);
            ventMesh.add(ventCore);
        }

        // Chitinous back-left shelf fungus tiers for rich back_34 storytelling
        for (let sh = 0; sh < 2; sh++) {
            const shelfR = (0.24 - sh * 0.06) * S;
            const shelfGeo = makeSmoothBlob(shelfR, { wSeg: 10, hSeg: 6, amp: 0.10, scaleX: 1.35, scaleY: 0.24, scaleZ: 0.95, seed: 50 + sh });
            const shelfMesh = makeMesh(`spore_chitin_shelf_${sh + 1}`, shelfGeo, matChitin);
            shelfMesh.position.set(-L.rMound * 0.42, L.moundH * 0.85 + sh * 0.14 * S, -L.rMound * 0.28);
            shelfMesh.rotation.set(-0.12, 0.65 + sh * 0.3, 0.14);
            animGroup.add(shelfMesh);
        }

        // Rising bioluminescent spore motes (explicitly flagged allowFloat)
        const moteGeo = makeSmoothBlob(0.032 * S, { wSeg: 6, hSeg: 5, amp: 0.05 });
        const motePos = [
            [heroTopX + 0.34 * S, heroTopY + 0.42 * S, heroTopZ + 0.18 * S],
            [heroTopX - 0.38 * S, heroTopY + 0.30 * S, heroTopZ - 0.22 * S],
            [0.24 * S, heroTopY - 0.18 * S, 0.48 * S]
        ];
        for (let mi = 0; mi < motePos.length; mi++) {
            const mote = makeMesh(`spore_floating_mote_${mi + 1}`, moteGeo, matGlow, false);
            mote.position.set(motePos[mi][0], motePos[mi][1], motePos[mi][2]);
            mote.userData.allowFloat = true;
            animGroup.add(mote);
        }
        moteGeo.dispose();
    }

    // 6. Hero Asymmetric Focal Accent: Exoplanet Bio-Survey Stake + 512px Containment Plaque
    const stakeX = L.rMound * 0.48;
    const stakeZ = L.rMound * 0.46;
    const stakeBaseY = L.plinthH + 0.04 * S;
    const stakeH = 0.62 * S;

    const stakePost = markNamedPart(makeMesh(
        'spore_survey_stake',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, stakeH, 0.068 * S, 0.016 * S, 2, 2.5)),
        matTitanium
    ));
    stakePost.position.set(stakeX, stakeBaseY + stakeH * 0.42, stakeZ);
    stakePost.rotation.set(0.08, 0.42, -0.06);
    animGroup.add(stakePost);

    const plaqueHousing = markNamedPart(makeMesh(
        'spore_survey_plaque_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.20 * S, 0.052 * S, 0.018 * S, 2, 2.4)),
        matTitanium
    ));
    plaqueHousing.position.set(0, stakeH * 0.36, 0.042 * S);
    plaqueHousing.rotation.x = -0.18;
    stakePost.add(plaqueHousing);

    const stakeLed = makeMesh('spore_survey_led', makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matGlow, false);
    stakeLed.position.set(0, stakeH * 0.51, 0);
    stakePost.add(stakeLed);

    makeStrutBetween(
        'spore_survey_brace',
        [stakeX - 0.14 * S, stakeBaseY + 0.02 * S, stakeZ - 0.10 * S],
        [stakeX, stakeBaseY + stakeH * 0.32, stakeZ],
        0.018 * S, matTitanium, { parent: animGroup, embed: 0.02 * S }
    );

    const plaqueMat = makeCanvasDecal('mat_spore_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#1B2432', primaryColor: pal.glow, accentColor: '#E6F4FA' });
        ctx2d.fillStyle = 'rgba(14, 20, 30, 0.80)';
        ctx2d.fillRect(36, 170, w - 72, 172);
        ctx2d.strokeStyle = pal.glow;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(36, 170, w - 72, 172);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BIO-09', w * 0.5, 232, w - 104);
        ctx2d.fillStyle = pal.glow;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('SPORE ZONE', w * 0.5, 298, w - 104);
    }, { width: 512, height: 384, roughness: 0.26, metalness: 0.14, transparent: false, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true });

    mountSurfaceDecal('spore_survey_decal', plaqueHousing, plaqueMat, [0.22 * S, 0.15 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: plaqueHousing
    });

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rMound * 0.96], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [heroTopX, L.heroCapTopY + 0.04 * S, heroTopZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('vfx_emitter', corePivot, [0, 0.10 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([basePlinth, moundMesh], { name: 'col_spore_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_spore_canopy',
        type: 'capsule',
        parentNode: animGroup,
        center: [L.heroX, heroBaseY + L.heroH * 0.58, L.heroZ],
        radius: L.rHeroCap * 0.92,
        height: L.heroH * 1.05,
        axis: 'y',
        layer: 'foliage'
    });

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