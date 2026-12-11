// Asset: alien_spore_cluster | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi bioluminescent exoplanet spore cluster on porous basalt-mycelium mound.
// Rig: static_diorama | Sockets: front_entry, roof_mount | Colliders: terrain mound + foliage cluster.

export const meta = {
    id: 'alien_spore_cluster',
    name: 'Alien Spore Cluster',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_flora', 'night_glow', 'ambient_scatter'],
    sceneTags: ['alien', 'spore', 'mushroom', 'flora', 'bioluminescent', 'exoplanet', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'biolum_cyan', options: ['biolum_cyan', 'void_magenta', 'amber_pollen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clusterSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        stalkCount: { type: 'integer', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasMycelialVeinsAndPollen: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Biolum Cyan Cluster',
            values: { colorway: 'biolum_cyan', accentColor: '', clusterSpread: 1.0, stalkCount: 5, hasMycelialVeinsAndPollen: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Spore Trio',
            values: { colorway: 'biolum_cyan', accentColor: '', clusterSpread: 0.8, stalkCount: 3, hasMycelialVeinsAndPollen: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Overgrown Void Bloom',
            values: { colorway: 'void_magenta', accentColor: '', clusterSpread: 1.25, stalkCount: 7, hasMycelialVeinsAndPollen: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Nocturnal Bioluminescence',
            values: { colorway: 'biolum_cyan', accentColor: '#00E5FF', clusterSpread: 1.05, stalkCount: 5, hasMycelialVeinsAndPollen: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Amber Pollen Colony',
            values: { colorway: 'amber_pollen', accentColor: '#FF9E2C', clusterSpread: 1.15, stalkCount: 6, hasMycelialVeinsAndPollen: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['exoplanet_crystal_arch', 'bioluminescent_tendril_tree', 'alien_geyser_vent', 'xenobiology_field_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['biolum_cyan', 'void_magenta', 'amber_pollen'], 'biolum_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clusterSpread = clamp(options.clusterSpread, 0.8, 1.25, 1.0);
    const stalkCount = clampInt(options.stalkCount, 3, 7, 5);
    const hasMycelialVeinsAndPollen = options.hasMycelialVeinsAndPollen !== undefined ? Boolean(options.hasMycelialVeinsAndPollen) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, clusterSpread, stalkCount, hasMycelialVeinsAndPollen, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        biolum_cyan: {
            cap: '#2E4C7D', stalk: '#D8CFE8', gill: '#4D3B73',
            soil: '#2E3244', basalt: '#4A5164', crystal: '#57C7E5', glow: '#00E5FF'
        },
        void_magenta: {
            cap: '#5B2868', stalk: '#E7D5E8', gill: '#38224A',
            soil: '#2A2538', basalt: '#484359', crystal: '#D86CE8', glow: '#FF3B6B'
        },
        amber_pollen: {
            cap: '#3B6656', stalk: '#EDE1C8', gill: '#6E4C32',
            soil: '#36332D', basalt: '#56524A', crystal: '#F0B64D', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.biolum_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        clusterSpread,
        stalkCount,
        rPlinth: 0.68 * clusterSpread * S,
        plinthH: 0.16 * S,
        moundH: 0.24 * S,
        heroH: 1.08 * S,
        rHeroBase: 0.145 * S,
        rHeroNeck: 0.082 * S,
        rHeroCap: 0.34 * S,
        heroCapH: 0.30 * S,
        heroLeanX: 0.08 * S,
        heroLeanZ: 0.04 * S
    });

    const matBasalt = makeMat('mat_spore_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matSoil = makeMat('mat_spore_soil', 'primary_surface', {
        color: pal.soil, roughness: 0.88, metalness: 0.02, microKind: 'bark', aoBottom: 0.50
    });
    const matStalk = makeMat('mat_spore_stalk', 'organic_skin', {
        color: pal.stalk, roughness: 0.48, metalness: 0.04, microKind: 'hide_wrinkle', aoBottom: 0.65
    });
    const matCap = makeMat('mat_spore_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.36, metalness: 0.06, aoBottom: 0.62
    });
    const matGill = makeMat('mat_spore_gill', 'secondary_trim', {
        color: pal.gill, roughness: 0.58, metalness: 0.04
    });
    const matCrystal = makeMat('mat_spore_crystal', 'stone_mineral', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18, hdrClearcoat: 0.75, clearcoatRoughness: 0.12
    });
    const matGlow = makeMat('mat_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

    const capDecalMat = makeCanvasDecal('mat_spore_crown_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.12, cx, cy, rad);
        grad.addColorStop(0, glowHex);
        grad.addColorStop(0.45, pal.gill);
        grad.addColorStop(1, pal.cap);
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.025;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.62, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(a) * rad * 0.78, cy + Math.sin(a) * rad * 0.78, w * 0.032, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 512, height: 512, roughness: 0.28, metalness: 0.06, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.biolum_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spore_basalt) matByName.mat_spore_basalt.color.set(p.basalt);
        if (matByName.mat_spore_soil) matByName.mat_spore_soil.color.set(p.soil);
        if (matByName.mat_spore_stalk) matByName.mat_spore_stalk.color.set(p.stalk);
        if (matByName.mat_spore_cap) matByName.mat_spore_cap.color.set(p.cap);
        if (matByName.mat_spore_gill) matByName.mat_spore_gill.color.set(p.gill);
        if (matByName.mat_spore_crystal) matByName.mat_spore_crystal.color.set(p.crystal);
        if (matByName.mat_spore_glow) {
            matByName.mat_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_spore_glow, g, 0.32);
            setNightEmissive(matByName.mat_spore_glow, g, 1.55);
        }
        if (matByName.mat_spore_crown_decal) {
            setDayEmissive(matByName.mat_spore_crown_decal, g, 0.18);
            setNightEmissive(matByName.mat_spore_crown_decal, g, 0.95);
        }
    });

    // 1. Grounded Basalt Plinth & Porous Implicit Mycelium Mound
    const plinthPts = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth * 1.0, L.plinthH * 0.32],
        [L.rPlinth * 0.93, L.plinthH * 0.85],
        [L.rPlinth * 0.82, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('spore_base_plinth', makeLatheProfile(plinthPts, lodSeg(20, 14)), matBasalt));
    animGroup.add(plinthMesh);

    const moundPrims = [
        { op: 'add', pos: [0, L.plinthH * 0.85, 0], rx: L.rPlinth * 0.78, ry: L.moundH * 0.95, rz: L.rPlinth * 0.74 },
        { op: 'add', pos: [0.22 * L.clusterSpread * S, L.plinthH * 0.82, 0.18 * L.clusterSpread * S], rx: 0.34 * S, ry: 0.17 * S, rz: 0.30 * S },
        { op: 'add', pos: [-0.24 * L.clusterSpread * S, L.plinthH * 0.80, -0.16 * L.clusterSpread * S], rx: 0.32 * S, ry: 0.16 * S, rz: 0.34 * S },
        { op: 'sub', pos: [0.28 * S, L.plinthH + 0.14 * S, 0.26 * S], r: 0.09 * S },
        { op: 'sub', pos: [-0.30 * S, L.plinthH + 0.13 * S, 0.22 * S], r: 0.08 * S }
    ];
    const moundGeo = makeImplicitBlob(moundPrims, { resolution: lodSeg(20, 14), blend: 0.11 * S, noiseAmp: 0.018 * S, noiseFreq: 4.2, seed: 17 });
    moundGeo.computeBoundingBox();
    const moundMinY = moundGeo.boundingBox ? moundGeo.boundingBox.min.y : 0;
    const moundMesh = markNamedPart(makeMesh('spore_mycelium_mound', moundGeo, matSoil));
    if (moundMinY < 0.01 * S) moundMesh.position.y = (0.01 * S) - moundMinY;
    animGroup.add(moundMesh);

    const rockSpecs = [
        [0.44 * L.clusterSpread * S, 0.09 * S, 0.34 * L.clusterSpread * S, 0.16 * S, 1.35, 0.78, 1.15, 0.12],
        [-0.46 * L.clusterSpread * S, 0.10 * S, 0.26 * L.clusterSpread * S, 0.18 * S, 1.20, 0.92, 1.05, -0.18],
        [0.14 * L.clusterSpread * S, 0.09 * S, -0.48 * L.clusterSpread * S, 0.17 * S, 1.30, 0.85, 1.10, 0.24]
    ];
    for (let i = 0; i < rockSpecs.length; i++) {
        const [rx, ry, rz, rRad, sx, sy, sz, rotY] = rockSpecs[i];
        const rawRock = makeSmoothBlob(rRad, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + i * 7 });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock), 0.14);
        const rock = makeMesh(`basalt_outcrop_${i + 1}`, rockGeo, matBasalt);
        rock.position.set(rx, ry, rz);
        rock.rotation.set((rand() - 0.5) * 0.08, rotY, (rand() - 0.5) * 0.08);
        animGroup.add(rock);
    }

    // 2. Primary Hero Spore Stalk, Collar, Cap, Bioluminescent Core & Crown Decal
    const stalkBaseY = L.plinthH * 0.65;
    const heroTip = [L.heroLeanX, stalkBaseY + L.heroH, L.heroLeanZ];
    const heroPts = [
        [0, stalkBaseY, 0],
        [-0.03 * S, stalkBaseY + L.heroH * 0.32, 0.02 * S],
        [L.heroLeanX * 0.55, stalkBaseY + L.heroH * 0.68, L.heroLeanZ * 0.65],
        heroTip
    ];
    const heroStalk = markNamedPart(makeMesh(
        'hero_spore_stalk',
        makeTaperedTube(heroPts, [L.rHeroBase * 1.35, L.rHeroBase * 0.92, L.rHeroNeck * 1.12, L.rHeroNeck], lodSeg(14, 10), lodSeg(12, 8)),
        matStalk
    ));
    animGroup.add(heroStalk);

    const collarPts = [
        [0, -0.05 * S],
        [L.rHeroNeck * 1.18, -0.05 * S],
        [L.rHeroCap * 0.62, -0.01 * S],
        [L.rHeroCap * 0.76, 0.05 * S],
        [L.rHeroNeck * 1.25, 0.08 * S],
        [0, 0.08 * S]
    ];
    const heroCollar = markNamedPart(makeMesh('hero_spore_gill_collar', makeLatheProfile(collarPts, lodSeg(18, 12)), matGill));
    heroCollar.position.set(heroTip[0], heroTip[1] - 0.02 * S, heroTip[2]);
    heroCollar.rotation.set(0.05, 0, -0.09);
    animGroup.add(heroCollar);

    const heroCapPts = [
        [0, -0.02 * S],
        [L.rHeroCap * 0.64, -0.02 * S],
        [L.rHeroCap * 0.96, 0.04 * S],
        [L.rHeroCap * 1.0, 0.12 * S],
        [L.rHeroCap * 0.86, 0.21 * S],
        [L.rHeroCap * 0.54, L.heroCapH * 0.94],
        [L.rHeroCap * 0.34, L.heroCapH],
        [L.rHeroCap * 0.28, L.heroCapH * 0.78],
        [0, L.heroCapH * 0.72]
    ];
    const heroCap = markNamedPart(makeMesh('hero_spore_cap', makeLatheProfile(heroCapPts, lodSeg(20, 14)), matCap));
    heroCap.position.set(heroTip[0], heroTip[1] + 0.01 * S, heroTip[2]);
    heroCap.rotation.set(0.05, 0, -0.09);
    animGroup.add(heroCap);

    const heroCore = markNamedPart(makeMesh(
        'hero_spore_glow_core',
        makeSmoothBlob(L.rHeroCap * 0.27, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.86, scaleZ: 1.0, seed: 5 }),
        matGlow,
        false
    ));
    heroCore.position.set(heroTip[0] + 0.015 * S, heroTip[1] + L.heroCapH * 0.82, heroTip[2] + 0.008 * S);
    animGroup.add(heroCore);

    mountSurfaceDecal('hero_cap_crown_pattern', heroCap, capDecalMat, [L.rHeroCap * 0.85, L.rHeroCap * 0.85], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const pustuleGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.12, scaleY: 0.72, scaleZ: 1.08, seed: 11 });
    for (let p = 0; p < 6; p++) {
        const ang = (p / 6) * Math.PI * 2 + 0.35;
        const elev = p % 2 === 0 ? 0.14 * S : 0.21 * S;
        const rDist = p % 2 === 0 ? L.rHeroCap * 0.90 : L.rHeroCap * 0.68;
        const pust = makeMesh(`hero_cap_pustule_${p + 1}`, pustuleGeo, p % 2 === 0 ? matGlow : matStalk, false);
        pust.position.set(
            heroTip[0] + Math.cos(ang) * rDist,
            heroTip[1] + elev,
            heroTip[2] + Math.sin(ang) * rDist
        );
        pust.scale.setScalar(p % 2 === 0 ? 0.92 : 1.15);
        animGroup.add(pust);
    }
    pustuleGeo.dispose();

    // 3. Secondary Flanking Spore Stalks (Structure Knob: stalkCount 3..7)
    const secCount = L.stalkCount - 1;
    const spotGeo = makeSmoothBlob(0.028 * S, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 1.1, scaleY: 0.7, scaleZ: 1.1, seed: 23 });
    for (let i = 0; i < secCount; i++) {
        const ang = (i / secCount) * Math.PI * 2 + 0.52;
        const radial = (0.28 + (i % 2) * 0.12) * L.clusterSpread * S;
        const bx = Math.cos(ang) * radial;
        const bz = Math.sin(ang) * radial;
        const hFrac = 0.44 + ((i * 37) % 10) * 0.038;
        const sH = L.heroH * hFrac;
        const leanDist = (0.14 + (i % 3) * 0.045) * L.clusterSpread * S;
        const tx = bx + Math.cos(ang) * leanDist;
        const tz = bz + Math.sin(ang) * leanDist;
        const ty = stalkBaseY + sH;
        const rStem = L.rHeroBase * (0.58 + hFrac * 0.24);
        const rCap = L.rHeroCap * (0.44 + hFrac * 0.28);
        const capH = rCap * 0.92;

        const sPts = [
            [bx, stalkBaseY, bz],
            [bx + Math.cos(ang) * leanDist * 0.35, stalkBaseY + sH * 0.48, bz + Math.sin(ang) * leanDist * 0.35],
            [tx, ty, tz]
        ];
        const sStalk = makeMesh(
            `sec_spore_stalk_${i + 1}`,
            makeTaperedTube(sPts, [rStem * 1.32, rStem * 0.88, rStem * 0.68], lodSeg(10, 8), lodSeg(10, 8)),
            matStalk
        );
        animGroup.add(sStalk);

        const isChalice = i % 2 === 1;
        const sCapPts = isChalice
            ? [
                [0, -0.02 * S],
                [rCap * 0.56, 0.01 * S],
                [rCap * 1.0, capH * 0.72],
                [rCap * 0.88, capH],
                [rCap * 0.52, capH * 0.64],
                [0, capH * 0.52]
            ]
            : [
                [0, -0.02 * S],
                [rCap * 0.68, -0.01 * S],
                [rCap * 1.0, capH * 0.42],
                [rCap * 0.74, capH * 0.86],
                [rCap * 0.32, capH],
                [0, capH * 0.94]
            ];
        const tiltRad = 0.22 + (i % 2) * 0.08;
        const sCap = makeMesh(`sec_spore_cap_${i + 1}`, makeLatheProfile(sCapPts, lodSeg(14, 10)), matCap);
        sCap.position.set(tx, ty - 0.015 * S, tz);
        sCap.rotation.set(Math.sin(ang) * tiltRad, 0, -Math.cos(ang) * tiltRad);
        animGroup.add(sCap);

        const sCore = makeMesh(
            `sec_spore_core_${i + 1}`,
            makeSmoothBlob(rCap * (isChalice ? 0.36 : 0.28), { wSeg: 8, hSeg: 6, amp: 0.08, seed: 41 + i }),
            isChalice ? matGlow : matGill,
            false
        );
        sCore.position.set(
            tx + Math.cos(ang) * (isChalice ? 0.02 * S : 0),
            ty + (isChalice ? capH * 0.62 : -0.01 * S),
            tz + Math.sin(ang) * (isChalice ? 0.02 * S : 0)
        );
        animGroup.add(sCore);

        const spot = makeMesh(`sec_spore_spot_${i + 1}`, spotGeo, matGlow, false);
        spot.position.set(
            tx + Math.cos(ang + 0.5) * rCap * 0.78,
            ty + capH * 0.48,
            tz + Math.sin(ang + 0.5) * rCap * 0.78
        );
        animGroup.add(spot);
    }
    spotGeo.dispose();

    // 4. Hero Asymmetry: Alien Mineral Crystal Cluster (-X / +Z Flank) & Back-3/4 Fronds + Shelf Fungi (-Z Flank)
    const crysSpecs = [
        [-0.36 * L.clusterSpread * S, L.plinthH * 0.78, 0.30 * L.clusterSpread * S, 0.075 * S, 0.34 * S, 0.16, 0.42, 0.26],
        [-0.44 * L.clusterSpread * S, L.plinthH * 0.76, 0.22 * L.clusterSpread * S, 0.055 * S, 0.24 * S, -0.14, 1.15, 0.36]
    ];
    for (let c = 0; c < crysSpecs.length; c++) {
        const [cx, cy, cz, rC, hC, rx, ry, rz] = crysSpecs[c];
        const cPts = [[0, 0], [rC * 0.92, 0], [rC, hC * 0.68], [rC * 0.35, hC * 0.95], [0, hC]];
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cPts, 6)), 0.18);
        const shard = markNamedPart(makeMesh(`alien_crystal_shard_${c + 1}`, cGeo, matCrystal));
        shard.position.set(cx, cy, cz);
        shard.rotation.set(rx, ry, rz);
        animGroup.add(shard);
    }

    const frondAngles = [Math.PI * 0.82, Math.PI * 1.18];
    for (let f = 0; f < frondAngles.length; f++) {
        const fa = frondAngles[f];
        const fx = Math.cos(fa) * 0.28 * L.clusterSpread * S;
        const fz = Math.sin(fa) * 0.28 * L.clusterSpread * S;
        const dirX = Math.cos(fa), dirZ = Math.sin(fa);
        const fPts = [
            [fx, stalkBaseY, fz],
            [fx + dirX * 0.14 * S, stalkBaseY + 0.24 * S, fz + dirZ * 0.14 * S],
            [fx + dirX * 0.24 * S, stalkBaseY + 0.42 * S, fz + dirZ * 0.24 * S],
            [fx + dirX * 0.19 * S, stalkBaseY + 0.46 * S, fz + dirZ * 0.19 * S],
            [fx + dirX * 0.15 * S, stalkBaseY + 0.38 * S, fz + dirZ * 0.15 * S]
        ];
        const frond = makeMesh(
            `rear_alien_frond_${f + 1}`,
            makeTaperedTube(fPts, [0.036 * S, 0.028 * S, 0.022 * S, 0.018 * S, 0.014 * S], lodSeg(12, 8), 8),
            matGill
        );
        animGroup.add(frond);
    }

    const shelfGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.35, scaleY: 0.36, scaleZ: 1.05, seed: 63 });
    for (const [si, sx, sy, sz, sScale] of [
        [1, -0.06 * S, stalkBaseY + L.heroH * 0.28, -0.10 * S, 1.0],
        [2, 0.05 * S, stalkBaseY + L.heroH * 0.44, -0.09 * S, 0.78]
    ]) {
        const shelf = makeMesh(`rear_shelf_fungus_${si}`, shelfGeo, matCap);
        shelf.position.set(sx, sy, sz);
        shelf.scale.setScalar(sScale);
        animGroup.add(shelf);
    }
    shelfGeo.dispose();

    // 5. Optional Structure Layer: Creeping Mycelial Veins, Micro-Buds & Levitating Pollen Orbs
    if (hasMycelialVeinsAndPollen) {
        for (let v = 0; v < 4; v++) {
            const va = (v / 4) * Math.PI * 2 + 0.28;
            const ca = Math.cos(va), sa = Math.sin(va);
            const vPts = [
                [ca * 0.10 * S, L.plinthH + 0.06 * S, sa * 0.10 * S],
                [ca * 0.34 * L.clusterSpread * S, L.plinthH + 0.07 * S, sa * 0.34 * L.clusterSpread * S],
                [ca * 0.56 * L.clusterSpread * S, L.plinthH * 0.88, sa * 0.56 * L.clusterSpread * S],
                [ca * 0.65 * L.clusterSpread * S, L.plinthH * 0.32, sa * 0.65 * L.clusterSpread * S]
            ];
            const vein = makeMesh(
                `mycelial_vein_${v + 1}`,
                makeTaperedTube(vPts, [0.026 * S, 0.022 * S, 0.016 * S, 0.010 * S], lodSeg(10, 8), 6),
                matGlow,
                false
            );
            animGroup.add(vein);
        }

        const budPts = [[0, 0], [0.036 * S, 0], [0.054 * S, 0.05 * S], [0.044 * S, 0.09 * S], [0, 0.10 * S]];
        const budGeo = makeLatheProfile(budPts, 10);
        for (let b = 0; b < 4; b++) {
            const ba = (b / 4) * Math.PI * 2 + 0.85;
            const br = 0.44 * L.clusterSpread * S;
            const bud = makeMesh(`basal_spore_bud_${b + 1}`, budGeo, b % 2 === 0 ? matCap : matStalk);
            bud.position.set(Math.cos(ba) * br, L.plinthH * 0.86, Math.sin(ba) * br);
            bud.rotation.set((rand() - 0.5) * 0.18, ba, (rand() - 0.5) * 0.18);
            animGroup.add(bud);
        }
        budGeo.dispose();

        const pollenGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.06, seed: 77 });
        const pollenOffsets = [
            [0.08 * S, L.heroCapH + 0.16 * S, 0.06 * S, 1.0],
            [-0.12 * S, L.heroCapH + 0.24 * S, 0.04 * S, 0.82],
            [0.14 * S, L.heroCapH + 0.30 * S, -0.09 * S, 0.72],
            [-0.04 * S, L.heroCapH + 0.36 * S, -0.06 * S, 0.64]
        ];
        for (let k = 0; k < pollenOffsets.length; k++) {
            const [ox, oy, oz, sc] = pollenOffsets[k];
            const orb = makeMesh(`floating_spore_pollen_${k + 1}`, pollenGeo, matGlow, false);
            orb.position.set(heroTip[0] + ox, heroTip[1] + oy, heroTip[2] + oz);
            orb.scale.setScalar(sc);
            orb.userData.allowFloat = true;
            animGroup.add(orb);
        }
        pollenGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH * 0.5, L.rPlinth + 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [heroTip[0], heroTip[1] + L.heroCapH + 0.04 * S, heroTip[2]], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider([plinthMesh, moundMesh], { name: 'col_spore_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([heroStalk, heroCap], { name: 'col_spore_canopy', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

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