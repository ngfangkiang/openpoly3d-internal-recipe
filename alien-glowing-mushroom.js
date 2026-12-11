// Asset: alien_glowing_mushroom | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama | Style: vinyl_chibi
// Procedural bioluminescent exoplanet mushroom cluster with curved stalks, gill lamellae, veil collar, crystals & spores.

export const meta = {
    id: 'alien_glowing_mushroom',
    name: 'Alien Glowing Mushroom',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.45,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['bioluminescent_flora', 'night_glow', 'equippable_sockets'],
    sceneTags: ['alien', 'mushroom', 'bioluminescent', 'exoplanet', 'flora', 'glowing', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'cyan_abyss',
            options: ['cyan_abyss', 'magenta_nebula', 'amber_spore']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        capSpread: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.8,
            max: 1.25,
            step: 0.05
        },
        stalkHeight: {
            type: 'number',
            group: 'proportion',
            default: 1.85,
            min: 1.35,
            max: 2.45,
            step: 0.1
        },
        clusterTier: {
            type: 'select',
            group: 'structure',
            default: 'trio',
            options: ['solo', 'trio', 'colony']
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.8,
            max: 1.2,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Cyan Abyss Trio',
            values: {
                colorway: 'cyan_abyss',
                accentColor: '',
                capSpread: 1.0,
                stalkHeight: 1.85,
                clusterTier: 'trio',
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Solo Sprout',
            values: {
                colorway: 'cyan_abyss',
                accentColor: '',
                capSpread: 0.8,
                stalkHeight: 1.35,
                clusterTier: 'solo',
                nightMode: false,
                scale: 0.8
            }
        },
        grand_max: {
            label: 'Grand Nebula Colony',
            values: {
                colorway: 'magenta_nebula',
                accentColor: '',
                capSpread: 1.25,
                stalkHeight: 2.45,
                clusterTier: 'colony',
                nightMode: false,
                scale: 1.2
            }
        },
        night_or_state: {
            label: 'Bioluminescent Night',
            values: {
                colorway: 'cyan_abyss',
                accentColor: '#00E5FF',
                capSpread: 1.05,
                stalkHeight: 1.95,
                clusterTier: 'trio',
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Amber Umbrella Colony',
            values: {
                colorway: 'amber_spore',
                accentColor: '#FF9E2C',
                capSpread: 1.2,
                stalkHeight: 1.55,
                clusterTier: 'colony',
                nightMode: false,
                scale: 0.95
            }
        }
    },
    relatedAssets: [
        'alien_crystal_cluster',
        'exoplanet_spore_pod',
        'bioluminescent_vine_arch',
        'alien_research_beacon'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, lodSeg,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferWorldTerrainRoleProfile,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyan_abyss', 'magenta_nebula', 'amber_spore'], 'cyan_abyss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const capSpread = clamp(options.capSpread, 0.8, 1.25, 1.0);
    const stalkHeight = clamp(options.stalkHeight, 1.35, 2.45, 1.85);
    const clusterTier = pick(options.clusterTier, ['solo', 'trio', 'colony'], 'trio');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, capSpread, stalkHeight, clusterTier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cyan_abyss: {
            cap: '#243B6B',
            capRim: '#1B5E8A',
            stalk: '#D6D9E8',
            gill: '#53C7E8',
            soil: '#363C4D',
            rock: '#4C5366',
            moss: '#2D6B68',
            crystal: '#3EE8FF',
            glow: '#00E5FF'
        },
        magenta_nebula: {
            cap: '#5B2261',
            capRim: '#8C2D7A',
            stalk: '#E3D5E8',
            gill: '#F26BAA',
            soil: '#3D3448',
            rock: '#554A63',
            moss: '#4A366E',
            crystal: '#FF6EC7',
            glow: '#FF3B6B'
        },
        amber_spore: {
            cap: '#5E3422',
            capRim: '#8C4E27',
            stalk: '#E8DEC8',
            gill: '#F5B041',
            soil: '#3F3A34',
            rock: '#5B544B',
            moss: '#526B3A',
            crystal: '#FFC857',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cyan_abyss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasTrio = clusterTier === 'trio' || clusterTier === 'colony';
    const hasColony = clusterTier === 'colony';

    const L = strictLayout({
        S,
        rPlinth: (hasColony ? 1.18 : hasTrio ? 1.02 : 0.78) * S,
        plinthH: 0.22 * S,
        heroH: stalkHeight * S,
        rHeroStalkBase: 0.21 * S,
        rHeroStalkMid: 0.125 * S,
        rHeroStalkTop: 0.165 * S,
        rHeroCap: 0.78 * capSpread * S,
        heroCapH: 0.56 * S,
        heroTopX: 0.12 * S,
        heroTopZ: 0.08 * S,
        heroTopY: (0.22 + stalkHeight) * S,
        hasTrio,
        hasColony
    });

    const matSoil = makeMat('mat_alien_soil', 'stone_mineral', {
        color: pal.soil,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_alien_rock', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'stone'
    });
    const matMoss = makeMat('mat_alien_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matStalk = makeMat('mat_shroom_stalk', 'organic_skin', {
        color: pal.stalk,
        roughness: 0.54,
        metalness: 0.03,
        microKind: 'hide_wrinkle',
        aoBottom: 0.62,
        aoTop: 1.02
    });
    const matCap = makeMat('mat_shroom_cap', 'primary_surface', {
        color: pal.cap,
        roughness: 0.38,
        metalness: 0.06,
        clearcoat: 0.32,
        clearcoatRoughness: 0.28,
        aoBottom: 0.68,
        aoTop: 1.06
    });
    const matCapRim = makeMat('mat_shroom_rim', 'secondary_trim', {
        color: pal.capRim,
        roughness: 0.42,
        metalness: 0.06
    });
    const matGill = makeMat('mat_shroom_gills', 'cloth_accent', {
        color: pal.gill,
        roughness: 0.46,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.52 : 0.12,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.52,
        nightUseAccent: true
    });
    const matGlow = makeMat('mat_biolum_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.34,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matCrystal = makeMat('mat_alien_crystal', 'glass_clear', {
        color: pal.crystal,
        roughness: 0.12,
        metalness: 0.18,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerMaterialEffect(matGlow, {
        pulseHz: 0.6,
        pulseAmpRange: [0.76, 1.32]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyan_abyss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_soil) matByName.mat_alien_soil.color.set(p.soil);
        if (matByName.mat_alien_rock) matByName.mat_alien_rock.color.set(p.rock);
        if (matByName.mat_alien_moss) matByName.mat_alien_moss.color.set(p.moss);
        if (matByName.mat_shroom_stalk) matByName.mat_shroom_stalk.color.set(p.stalk);
        if (matByName.mat_shroom_cap) matByName.mat_shroom_cap.color.set(p.cap);
        if (matByName.mat_shroom_rim) matByName.mat_shroom_rim.color.set(p.capRim);
        if (matByName.mat_shroom_gills) {
            matByName.mat_shroom_gills.color.set(p.gill);
            setDayEmissive(matByName.mat_shroom_gills, g, 0.12);
            setNightEmissive(matByName.mat_shroom_gills, g, 0.52);
        }
        if (matByName.mat_biolum_core) {
            matByName.mat_biolum_core.color.set(g);
            setDayEmissive(matByName.mat_biolum_core, g, 0.34);
            setNightEmissive(matByName.mat_biolum_core, g, 1.55);
        }
        if (matByName.mat_alien_crystal) {
            matByName.mat_alien_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_alien_crystal, g, 0.18);
            setNightEmissive(matByName.mat_alien_crystal, g, 0.85);
        }
    });

    // 1. Alien Basalt & Moss Plinth Mound (bottom strictly at y = 0)
    const plinthPairs = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.34],
        [L.rPlinth * 0.95, L.plinthH * 0.76],
        [L.rPlinth * 0.80, L.plinthH * 0.96],
        [L.rPlinth * 0.42, L.plinthH * 1.04],
        [0, L.plinthH * 1.06]
    ];
    const plinthMesh = markNamedPart(makeMesh('alien_soil_plinth', makeLatheProfile(plinthPairs, lodSeg(20, 12)), matSoil));
    animGroup.add(plinthMesh);

    const mossPadPairs = [
        [0, L.plinthH * 0.72],
        [L.rPlinth * 0.76, L.plinthH * 0.78],
        [L.rPlinth * 0.72, L.plinthH * 1.02],
        [L.rPlinth * 0.38, L.plinthH * 1.12],
        [0, L.plinthH * 1.14]
    ];
    const mossPad = markNamedPart(makeMesh('alien_moss_mound', makeLatheProfile(mossPadPairs, lodSeg(18, 12)), matMoss));
    animGroup.add(mossPad);

    const rockConfigs = [
        { ang: 0.45, dist: 0.72, r: 0.18, sy: 0.62 },
        { ang: 2.15, dist: 0.74, r: 0.22, sy: 0.72 },
        { ang: 3.65, dist: 0.70, r: 0.16, sy: 0.58 },
        { ang: 5.15, dist: 0.73, r: 0.20, sy: 0.68 }
    ];
    for (let i = 0; i < rockConfigs.length; i++) {
        const rc = rockConfigs[i];
        const rRad = rc.r * S;
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRad, {
            wSeg: 8,
            hSeg: 6,
            amp: 0.18,
            scaleX: 1.2,
            scaleY: rc.sy,
            scaleZ: 1.05,
            seed: 101 + i * 17
        })));
        const rock = makeMesh(`plinth_basalt_rock_${i + 1}`, rGeo, matRock);
        const rx = Math.cos(rc.ang) * L.rPlinth * rc.dist;
        const rz = Math.sin(rc.ang) * L.rPlinth * rc.dist;
        const ry = Math.max(rRad * rc.sy + 0.015 * S, L.plinthH * 0.86);
        rock.position.set(rx, ry, rz);
        rock.rotation.set((rand() - 0.5) * 0.18, rc.ang + 0.5, (rand() - 0.5) * 0.18);
        animGroup.add(rock);
    }

    // 2. Helper builder inside buildAsset for modular mushroom cap + gills + glowing pustules
    const buildCapAssembly = (prefix, rCap, capH, gillCount, spotCount, isHero) => {
        const capGroup = K.makeGroup(`${prefix}_cap_group`);
        const capPairs = [
            [0, capH * 0.16],
            [rCap * 0.34, capH * 0.18],
            [rCap * 0.72, capH * 0.10],
            [rCap * 0.94, 0.0],
            [rCap * 1.02, capH * 0.08],
            [rCap * 0.96, capH * 0.28],
            [rCap * 0.78, capH * 0.58],
            [rCap * 0.48, capH * 0.86],
            [rCap * 0.18, capH * 0.98],
            [0, capH]
        ];
        const capMesh = makeMesh(`${prefix}_cap_dome`, makeLatheProfile(capPairs, lodSeg(isHero ? 24 : 18, 12)), matCap);
        if (isHero) markNamedPart(capMesh);
        capGroup.add(capMesh);

        // Thickened vinyl rim collar around cap edge
        const rimPairs = [
            [0, capH * 0.04],
            [rCap * 0.88, capH * 0.03],
            [rCap * 1.035, capH * 0.09],
            [rCap * 0.99, capH * 0.18],
            [rCap * 0.86, capH * 0.14],
            [0, capH * 0.14]
        ];
        const rimMesh = makeMesh(`${prefix}_cap_rim`, makeLatheProfile(rimPairs, lodSeg(isHero ? 22 : 16, 12)), matCapRim);
        capGroup.add(rimMesh);

        // Glowing underside gill core disc
        const gillDiscPairs = [
            [0, capH * 0.07],
            [rCap * 0.82, capH * 0.07],
            [rCap * 0.76, capH * 0.17],
            [0, capH * 0.19]
        ];
        const gillDisc = makeMesh(`${prefix}_gill_core`, makeLatheProfile(gillDiscPairs, lodSeg(18, 10)), matGill);
        capGroup.add(gillDisc);

        // Radial sculpted gill lamellae
        const finLen = rCap * 0.68;
        const finGeo = makeRoundedBox(0.024 * S, capH * 0.13, finLen, 0.008 * S, 1, 2.3);
        for (let g = 0; g < gillCount; g++) {
            const ang = (g / gillCount) * Math.PI * 2;
            const fin = makeMesh(`${prefix}_gill_fin_${g + 1}`, finGeo, matGill);
            const midR = rCap * 0.44;
            fin.position.set(Math.sin(ang) * midR, capH * 0.11, Math.cos(ang) * midR);
            fin.rotation.y = ang;
            capGroup.add(fin);
        }
        finGeo.dispose();

        // Bioluminescent dome spots seated strictly on cap surface
        const spotGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.56, scaleZ: 1.0, seed: 42 });
        for (let s = 0; s < spotCount; s++) {
            const tier = s % 2 === 0 ? 0.54 : 0.78;
            const ang = (s / spotCount) * Math.PI * 2 + (isHero ? 0.35 : 0.85);
            const rSurf = rCap * tier;
            const ySurf = tier < 0.65 ? capH * 0.74 : capH * 0.44;
            const spotR = (isHero ? 0.075 : 0.048) * (0.82 + (s % 3) * 0.18) * S;
            const spot = makeMesh(`${prefix}_glow_spot_${s + 1}`, spotGeo, matGlow);
            spot.scale.set(spotR, spotR, spotR);
            spot.position.set(Math.cos(ang) * rSurf, ySurf, Math.sin(ang) * rSurf);
            const tiltRad = tier < 0.65 ? 0.52 : 0.92;
            spot.rotation.set(Math.sin(ang) * tiltRad, 0, -Math.cos(ang) * tiltRad);
            capGroup.add(spot);
        }
        spotGeo.dispose();

        return { capGroup, capMesh };
    };

    // 3. Hero Mushroom Stalk, Flared Roots, Annulus Veil Collar & Cap
    const heroPts = [
        [0, L.plinthH * 0.78, 0],
        [-0.04 * S, L.plinthH + L.heroH * 0.28, -0.02 * S],
        [0.03 * S, L.plinthH + L.heroH * 0.62, 0.04 * S],
        [L.heroTopX, L.heroTopY + 0.08 * S, L.heroTopZ]
    ];
    const heroRadii = [
        L.rHeroStalkBase,
        L.rHeroStalkMid * 1.12,
        L.rHeroStalkMid,
        L.rHeroStalkTop
    ];
    const heroStalk = markNamedPart(makeMesh('hero_mushroom_stalk', makeTaperedTube(heroPts, heroRadii, lodSeg(16, 10), lodSeg(14, 10), { capEnds: true }), matStalk));
    animGroup.add(heroStalk);

    // 5 Flared Organic Mycelial Root Buttresses
    for (let r = 0; r < 5; r++) {
        const ang = (r / 5) * Math.PI * 2 + 0.25;
        const rootPts = [
            [Math.cos(ang) * L.rHeroStalkBase * 0.52, L.plinthH + 0.26 * S, Math.sin(ang) * L.rHeroStalkBase * 0.52],
            [Math.cos(ang) * L.rHeroStalkBase * 1.18, L.plinthH + 0.08 * S, Math.sin(ang) * L.rHeroStalkBase * 1.18],
            [Math.cos(ang) * L.rHeroStalkBase * 1.85, L.plinthH * 0.68, Math.sin(ang) * L.rHeroStalkBase * 1.85]
        ];
        const rootMesh = makeMesh(`hero_root_buttress_${r + 1}`, makeTaperedTube(rootPts, [0.068 * S, 0.052 * S, 0.024 * S], 8, 8, { capEnds: true }), matStalk);
        animGroup.add(rootMesh);
    }

    // Chunky Annulus Veil Collar around upper-mid stalk
    const veilY = L.plinthH + L.heroH * 0.64;
    const veilPairs = [
        [0, 0],
        [L.rHeroStalkMid * 1.95, -0.05 * S],
        [L.rHeroStalkMid * 2.08, 0.01 * S],
        [L.rHeroStalkMid * 1.55, 0.09 * S],
        [L.rHeroStalkMid * 1.12, 0.14 * S],
        [0, 0.14 * S]
    ];
    const veilMesh = markNamedPart(makeMesh('hero_veil_collar', makeLatheProfile(veilPairs, lodSeg(18, 12)), matCapRim));
    veilMesh.position.set(0.03 * S, veilY, 0.04 * S);
    veilMesh.rotation.set(0.08, 0, -0.10);
    animGroup.add(veilMesh);

    // Glowing spore ring accent tucked under veil collar
    const veilGlowPairs = [
        [0, 0],
        [L.rHeroStalkMid * 1.62, 0],
        [L.rHeroStalkMid * 1.68, 0.035 * S],
        [0, 0.04 * S]
    ];
    const veilGlow = makeMesh('hero_veil_glow_ring', makeLatheProfile(veilGlowPairs, lodSeg(16, 10)), matGlow);
    veilGlow.position.set(0.03 * S, veilY - 0.03 * S, 0.04 * S);
    veilGlow.rotation.set(0.08, 0, -0.10);
    animGroup.add(veilGlow);

    // Mount Hero Cap Assembly
    const heroCapAsm = buildCapAssembly('hero', L.rHeroCap, L.heroCapH, 12, 8, true);
    heroCapAsm.capGroup.position.set(L.heroTopX, L.heroTopY - 0.04 * S, L.heroTopZ);
    heroCapAsm.capGroup.rotation.set(0.08, 0, -0.11);
    animGroup.add(heroCapAsm.capGroup);

    // Bioluminescent Apex Ring Decal on Hero Cap Crown
    const capMotifMat = makeCanvasDecal('mat_shroom_crown_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        const grad = ctx2d.createRadialGradient(cx, cy, w * 0.04, cx, cy, w * 0.44);
        grad.addColorStop(0, glowHex);
        grad.addColorStop(0.45, pal.gill);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.035;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
        ctx2d.stroke();

        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30, w * 0.036, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.20,
        metalness: 0.05,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const rCrownDecal = L.rHeroCap * 0.56;
    mountSurfaceDecal('hero_cap_crown_sigil', heroCapAsm.capMesh, capMotifMat, [rCrownDecal, rCrownDecal], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: heroCapAsm.capGroup
    });

    // 4. Secondary & Tertiary Satellite Mushrooms (clusterTier: 'trio' | 'colony')
    if (L.hasTrio) {
        const satellites = [
            {
                id: 'sat_left',
                baseX: -0.44 * S,
                baseZ: 0.24 * S,
                topX: -0.68 * S,
                topY: L.plinthH + L.heroH * 0.52,
                topZ: 0.38 * S,
                rBase: 0.11 * S,
                rTop: 0.08 * S,
                rCap: 0.40 * capSpread * S,
                capH: 0.30 * S,
                rotX: 0.18,
                rotZ: 0.24
            },
            {
                id: 'sat_right',
                baseX: 0.42 * S,
                baseZ: -0.30 * S,
                topX: 0.64 * S,
                topY: L.plinthH + L.heroH * 0.38,
                topZ: -0.46 * S,
                rBase: 0.095 * S,
                rTop: 0.068 * S,
                rCap: 0.32 * capSpread * S,
                capH: 0.24 * S,
                rotX: -0.22,
                rotZ: -0.22
            }
        ];

        for (const sat of satellites) {
            const midX = (sat.baseX + sat.topX) * 0.5;
            const midY = L.plinthH + (sat.topY - L.plinthH) * 0.52;
            const midZ = (sat.baseZ + sat.topZ) * 0.5;
            const sPts = [
                [sat.baseX, L.plinthH * 0.72, sat.baseZ],
                [midX, midY, midZ],
                [sat.topX, sat.topY + 0.04 * S, sat.topZ]
            ];
            const sStalk = makeMesh(`${sat.id}_stalk`, makeTaperedTube(sPts, [sat.rBase, sat.rBase * 0.72, sat.rTop], 10, 10, { capEnds: true }), matStalk);
            animGroup.add(sStalk);

            const sCap = buildCapAssembly(sat.id, sat.rCap, sat.capH, 8, 5, false);
            sCap.capGroup.position.set(sat.topX, sat.topY - 0.02 * S, sat.topZ);
            sCap.capGroup.rotation.set(sat.rotX, 0, sat.rotZ);
            animGroup.add(sCap.capGroup);
        }
    }

    // 5. Colony Expansion: Bioluminescent Crystal Shards, Baby Sprouts & Mycelial Veins
    if (L.hasColony) {
        const crystals = [
            { x: 0.58 * S, z: 0.42 * S, h: 0.48 * S, r: 0.095 * S, rx: 0.22, rz: -0.28 },
            { x: 0.72 * S, z: 0.26 * S, h: 0.34 * S, r: 0.072 * S, rx: 0.14, rz: -0.38 },
            { x: -0.56 * S, z: -0.46 * S, h: 0.40 * S, r: 0.082 * S, rx: -0.24, rz: 0.26 }
        ];
        for (let c = 0; c < crystals.length; c++) {
            const cr = crystals[c];
            const crPairs = [
                [0, 0],
                [cr.r * 0.85, 0],
                [cr.r, cr.h * 0.68],
                [0, cr.h]
            ];
            const crGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(crPairs, 6)));
            const crMesh = makeMesh(`colony_crystal_${c + 1}`, crGeo, matCrystal);
            crMesh.position.set(cr.x, L.plinthH * 0.84, cr.z);
            crMesh.rotation.set(cr.rx, c * 1.1, cr.rz);
            animGroup.add(crMesh);
        }

        const sprouts = [
            { bx: -0.22 * S, bz: 0.56 * S, tx: -0.30 * S, ty: L.plinthH + 0.36 * S, tz: 0.68 * S, rCap: 0.17 * S, capH: 0.15 * S },
            { bx: 0.26 * S, bz: 0.52 * S, tx: 0.34 * S, ty: L.plinthH + 0.28 * S, tz: 0.62 * S, rCap: 0.14 * S, capH: 0.12 * S }
        ];
        for (let sp = 0; sp < sprouts.length; sp++) {
            const pr = sprouts[sp];
            const spStalk = makeMesh(`colony_sprout_stalk_${sp + 1}`, makeTaperedTube(
                [[pr.bx, L.plinthH * 0.76, pr.bz], [pr.tx, pr.ty + 0.02 * S, pr.tz]],
                [0.052 * S, 0.036 * S], 6, 8, { capEnds: true }
            ), matStalk);
            const spCapPairs = [
                [0, pr.capH * 0.14],
                [pr.rCap, pr.capH * 0.06],
                [pr.rCap * 0.72, pr.capH * 0.62],
                [0, pr.capH]
            ];
            const spCap = makeMesh(`colony_sprout_cap_${sp + 1}`, makeLatheProfile(spCapPairs, 12), matCap);
            spCap.position.set(pr.tx, pr.ty - 0.01 * S, pr.tz);
            animGroup.add(spStalk, spCap);
        }

        // Glowing mycelial ground tendrils hugging the plinth top
        for (let v = 0; v < 3; v++) {
            const a0 = v * 2.1 + 0.6;
            const vPts = [
                [Math.cos(a0) * 0.18 * S, L.plinthH * 1.02, Math.sin(a0) * 0.18 * S],
                [Math.cos(a0 + 0.22) * 0.48 * S, L.plinthH * 1.04, Math.sin(a0 + 0.22) * 0.48 * S],
                [Math.cos(a0 + 0.45) * 0.78 * S, L.plinthH * 0.90, Math.sin(a0 + 0.45) * 0.78 * S]
            ];
            const vein = makeMesh(`colony_mycelium_vein_${v + 1}`, makeTaperedTube(vPts, [0.028 * S, 0.022 * S, 0.012 * S], 8, 6, { capEnds: true }), matGlow);
            animGroup.add(vein);
        }
    }

    // 6. Floating Bioluminescent Spore Orbs (marked allowFloat for VFX levitation)
    const sporeCount = L.hasColony ? 6 : 4;
    const sporeGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.05 });
    for (let f = 0; f < sporeCount; f++) {
        const ang = (f / sporeCount) * Math.PI * 2 + 0.4;
        const rOrb = L.rHeroCap * (0.72 + (f % 2) * 0.28);
        const yOrb = L.heroTopY - 0.16 * S - (f % 3) * 0.16 * S;
        const orb = makeMesh(`floating_spore_orb_${f + 1}`, sporeGeo, matGlow, false);
        orb.position.set(L.heroTopX + Math.cos(ang) * rOrb, yOrb, L.heroTopZ + Math.sin(ang) * rOrb);
        const sc = 0.75 + (f % 3) * 0.22;
        orb.scale.set(sc, sc, sc);
        orb.userData.allowFloat = true;
        animGroup.add(orb);
    }
    sporeGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH * 1.05, L.rPlinth * 0.82], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [L.heroTopX, L.heroTopY + L.heroCapH - 0.02 * S, L.heroTopZ], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('vfx_emitter', animGroup, [L.heroTopX, L.heroTopY - 0.08 * S, L.heroTopZ], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider([plinthMesh, heroStalk, heroCapAsm.capMesh], {
        name: 'col_alien_mushroom_main',
        type: 'capsule',
        parentNode: animGroup,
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