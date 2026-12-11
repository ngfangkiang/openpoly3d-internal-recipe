// Asset: arena_crystal_rock | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Sculpted basalt arena crag on a stepped stone plinth with faceted crystal cluster & rune collar.
// Rig: static_diorama + core_pivot (energy_core) | 4 Colorways | 5 Distinct Presets

export const meta = {
    id: 'arena_crystal_rock',
    name: 'Arena Crystal Rock',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.85,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['arena_cover', 'crystal_beacon', 'night_glow', 'equippable_sockets'],
    sceneTags: ['arena', 'crystal', 'rock', 'boulder', 'fantasy', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'arcane_cyan',
            options: ['arcane_cyan', 'solar_amber', 'void_magenta', 'emerald_mana']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 1.65, min: 1.15, max: 2.25, step: 0.15 },
        spireCount: { type: 'integer', group: 'structure', default: 6, min: 3, max: 9, step: 1 },
        hasRuneRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Arena Crag',
            values: {
                colorway: 'arcane_cyan',
                accentColor: '',
                crystalHeight: 1.65,
                spireCount: 6,
                hasRuneRing: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Low Emerald Outcrop',
            values: {
                colorway: 'emerald_mana',
                accentColor: '',
                crystalHeight: 1.15,
                spireCount: 3,
                hasRuneRing: false,
                nightMode: false,
                scale: 0.8
            }
        },
        grand_max: {
            label: 'Grand Solar Monolith',
            values: {
                colorway: 'solar_amber',
                accentColor: '',
                crystalHeight: 2.25,
                spireCount: 9,
                hasRuneRing: true,
                nightMode: false,
                scale: 1.25
            }
        },
        night_or_state: {
            label: 'Void Night Beacon',
            values: {
                colorway: 'void_magenta',
                accentColor: '#FF3B6B',
                crystalHeight: 1.8,
                spireCount: 7,
                hasRuneRing: true,
                nightMode: true,
                scale: 1.05
            }
        },
        alt_silhouette: {
            label: 'Raw Wild Spire Cluster',
            values: {
                colorway: 'arcane_cyan',
                accentColor: '#00E5FF',
                crystalHeight: 2.0,
                spireCount: 5,
                hasRuneRing: false,
                nightMode: false,
                scale: 0.95
            }
        }
    },
    relatedAssets: [
        'arena_stone_pillar',
        'arena_brazier_pedestal',
        'arena_rune_obelisk',
        'arena_broken_archway'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeImplicitBlob, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, mountPivotAtLocal,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_cyan', 'solar_amber', 'void_magenta', 'emerald_mana'], 'arcane_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 1.15, 2.25, 1.65);
    const spireCount = clampInt(options.spireCount, 3, 9, 6);
    const hasRuneRing = options.hasRuneRing !== undefined ? Boolean(options.hasRuneRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, crystalHeight, spireCount, hasRuneRing, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        arcane_cyan: {
            basalt: '#525B68',
            plinth: '#757E8B',
            crystal: '#2AB8E6',
            core: '#00E5FF',
            bronze: '#C99848',
            moss: '#488E56'
        },
        solar_amber: {
            basalt: '#5A524C',
            plinth: '#84786B',
            crystal: '#E88B28',
            core: '#FFB838',
            bronze: '#D4A24C',
            moss: '#6A8A42'
        },
        void_magenta: {
            basalt: '#474357',
            plinth: '#69647A',
            crystal: '#C43278',
            core: '#FF3B6B',
            bronze: '#B88C54',
            moss: '#3E7A6E'
        },
        emerald_mana: {
            basalt: '#4B5754',
            plinth: '#6F7E78',
            crystal: '#28B872',
            core: '#42FF9E',
            bronze: '#C69E52',
            moss: '#56A846'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_cyan;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        plinthH: 0.22 * S,
        plinthStepH: 0.14 * S,
        rPlinthBot: 1.48 * S,
        rPlinthTop: 1.24 * S,
        rockBaseY: 0.26 * S,
        rockPeakY: 1.18 * S,
        heroSpireH: crystalHeight * S,
        rHeroSpire: 0.27 * S,
        ringY: 0.42 * S,
        rRing: 1.06 * S,
        coreY: (0.95 + crystalHeight * 0.76) * S,
        peakY: (0.85 + crystalHeight) * S
    });

    const matBasalt = makeMat('mat_rock_basalt', 'stone_mineral', {
        color: pal.basalt,
        roughness: 0.89,
        metalness: 0.02,
        microKind: roleProfile.primaryMicroKind || 'stone',
        weathering: 'subtle',
        aoBottom: 0.52,
        aoTop: 1.0
    });
    const matPlinth = makeMat('mat_rock_plinth', 'secondary_trim', {
        color: pal.plinth,
        roughness: 0.84,
        metalness: 0.03,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matCrystal = makeMat('mat_crystal_body', 'primary_surface', {
        color: pal.crystal,
        roughness: 0.13,
        metalness: 0.16,
        clearcoat: 0.65,
        clearcoatRoughness: 0.12,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 0.24 : 0.06,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.06,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.24,
        nightUseAccent: true
    });
    const matCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.10,
        metalness: 0.12,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.48,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matBronze = makeMat('mat_arena_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
        color: '#3A414A',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.84
    });
    const matMoss = makeMat('mat_arena_moss', 'cloth_accent', {
        color: pal.moss,
        roughness: 0.86,
        metalness: 0.02
    });

    registerMaterialEffect(matCore, {
        pulseHz: 0.75,
        pulseAmpRange: [0.85, 1.25]
    });

    const runeDecalMat = makeCanvasDecal('mat_arena_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: '#363C46',
            primaryColor: pal.bronze,
            accentColor: coreHex
        });
    }, {
        width: 512,
        height: 512,
        roughness: 0.36,
        metalness: 0.22,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 0.65 : 0.12,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_cyan;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_rock_basalt) matByName.mat_rock_basalt.color.set(p.basalt);
        if (matByName.mat_rock_plinth) matByName.mat_rock_plinth.color.set(p.plinth);
        if (matByName.mat_arena_bronze) matByName.mat_arena_bronze.color.set(p.bronze);
        if (matByName.mat_arena_moss) matByName.mat_arena_moss.color.set(p.moss);
        if (matByName.mat_crystal_body) {
            matByName.mat_crystal_body.color.set(p.crystal);
            setDayEmissive(matByName.mat_crystal_body, cHex, 0.06);
            setNightEmissive(matByName.mat_crystal_body, cHex, 0.24);
        }
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(cHex);
            setDayEmissive(matByName.mat_crystal_core, cHex, 0.48);
            setNightEmissive(matByName.mat_crystal_core, cHex, 1.55);
        }
        if (matByName.mat_arena_rune_decal) {
            setDayEmissive(matByName.mat_arena_rune_decal, cHex, 0.12);
            setNightEmissive(matByName.mat_arena_rune_decal, cHex, 0.65);
        }
    });

    const plinthColliders = [];
    const formationColliders = [];

    // 1. Stepped octagonal arena stone plinth (strictly y >= 0, stepped tiers >= 0.015m)
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot * 0.96, L.plinthH * 0.85],
        [L.rPlinthBot * 0.91, L.plinthH],
        [0, L.plinthH]
    ], 8)), 0.08);
    const plinthBase = markNamedPart(makeMesh('arena_plinth_base', plinthBaseGeo, matPlinth));
    plinthBase.rotation.y = Math.PI / 8;
    animGroup.add(plinthBase);
    plinthColliders.push(plinthBase);

    const plinthTierGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinthTop, 0],
        [L.rPlinthTop * 0.95, L.plinthStepH * 0.82],
        [L.rPlinthTop * 0.89, L.plinthStepH],
        [0, L.plinthStepH]
    ], 8)), 0.08);
    const plinthTier = markNamedPart(makeMesh('arena_plinth_tier', plinthTierGeo, matBasalt));
    plinthTier.position.set(0, L.plinthH - 0.015 * S, 0);
    plinthTier.rotation.y = Math.PI / 8;
    animGroup.add(plinthTier);
    plinthColliders.push(plinthTier);

    // 2. Organic sculpted basalt hero crag via makeImplicitBlob + makeFaceted
    const heroCragGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0.0, 0.56 * S, -0.04 * S], rx: 0.72 * S, ry: 0.44 * S, rz: 0.66 * S },
        { op: 'add', pos: [-0.34 * S, 0.72 * S, -0.18 * S], rx: 0.46 * S, ry: 0.48 * S, rz: 0.44 * S },
        { op: 'add', pos: [0.38 * S, 0.62 * S, 0.14 * S], rx: 0.44 * S, ry: 0.36 * S, rz: 0.42 * S },
        { op: 'add', pos: [0.06 * S, 0.92 * S, -0.24 * S], rx: 0.38 * S, ry: 0.42 * S, rz: 0.36 * S },
        { op: 'sub', pos: [0.02 * S, 0.86 * S, 0.34 * S], r: 0.24 * S }
    ], { resolution: 20, blend: 0.24, noiseAmp: 0.032, noiseFreq: 2.3, creaseAO: 0.35, seed: 107 })), 0.10);
    const heroCrag = markNamedPart(makeMesh('arena_hero_crag', heroCragGeo, matBasalt));
    animGroup.add(heroCrag);
    formationColliders.push(heroCrag);

    // 3. Surrounding chiseled crag boulders (non-overlapping perimeter, back_34 & top_down silhouette)
    const cragSpecs = [
        { name: 'crag_boulder_fl', pos: [0.76 * S, 0.38 * S, 0.56 * S], r: 0.28 * S, sx: 1.25, sy: 0.76, sz: 1.05, rot: [0.05, 0.4, -0.06] },
        { name: 'crag_boulder_fr', pos: [-0.74 * S, 0.36 * S, 0.54 * S], r: 0.26 * S, sx: 1.15, sy: 0.72, sz: 1.2, rot: [-0.04, -0.5, 0.05] },
        { name: 'crag_boulder_bl', pos: [0.68 * S, 0.46 * S, -0.62 * S], r: 0.34 * S, sx: 1.18, sy: 0.95, sz: 1.08, rot: [0.06, 1.1, 0.04] },
        { name: 'crag_boulder_br', pos: [-0.72 * S, 0.52 * S, -0.52 * S], r: 0.36 * S, sx: 1.12, sy: 1.12, sz: 0.98, rot: [-0.06, -0.9, -0.05] },
        { name: 'crag_boulder_rear', pos: [0.04 * S, 0.48 * S, -0.78 * S], r: 0.32 * S, sx: 1.35, sy: 0.88, sz: 0.92, rot: [0.08, 0.15, 0.02] }
    ];
    for (let i = 0; i < cragSpecs.length; i++) {
        const c = cragSpecs[i];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(c.r, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.0,
            scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: 30 + i * 17
        })), 0.09);
        const bMesh = makeMesh(c.name, bGeo, i % 2 === 0 ? matBasalt : matPlinth);
        bMesh.position.set(c.pos[0], c.pos[1], c.pos[2]);
        bMesh.rotation.set(c.rot[0], c.rot[1], c.rot[2]);
        animGroup.add(bMesh);
        formationColliders.push(bMesh);
    }

    // 4. Primary Hero Crystal Spire + Radial Faceted Crystal Cluster (structure knob: spireCount)
    const makeCrystalSpireGeo = (h, rBot, rShoulder) => bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [rBot, 0.02 * S],
        [rShoulder, h * 0.72],
        [rShoulder * 0.82, h * 0.82],
        [0, h]
    ], 6)), 0.15);

    const heroSpire = markNamedPart(makeMesh(
        'crystal_spire_hero',
        makeCrystalSpireGeo(L.heroSpireH, L.rHeroSpire, L.rHeroSpire * 0.82),
        matCrystal
    ));
    heroSpire.position.set(-0.08 * S, 0.76 * S, -0.08 * S);
    heroSpire.rotation.set(0.08, 0.26, -0.11);
    animGroup.add(heroSpire);
    formationColliders.push(heroSpire);

    // Secondary accent spire angled asymmetrically for strong front/back 3/4 silhouette
    const twinSpire = markNamedPart(makeMesh(
        'crystal_spire_twin',
        makeCrystalSpireGeo(L.heroSpireH * 0.74, L.rHeroSpire * 0.76, L.rHeroSpire * 0.62),
        matCrystal
    ));
    twinSpire.position.set(0.30 * S, 0.68 * S, -0.22 * S);
    twinSpire.rotation.set(-0.14, 0.85, -0.24);
    animGroup.add(twinSpire);
    formationColliders.push(twinSpire);

    const secondaryCount = Math.max(1, spireCount - 2);
    for (let i = 0; i < secondaryCount; i++) {
        const ang = (i / secondaryCount) * Math.PI * 2 + 0.42;
        const rDist = (0.36 + (i % 3) * 0.14) * S;
        const sx = Math.cos(ang) * rDist;
        const sz = Math.sin(ang) * rDist;
        const hFrac = 0.34 + ((i * 37) % 100) / 100 * 0.34;
        const rFrac = 0.42 + ((i * 53) % 100) / 100 * 0.24;
        const spireGeo = makeCrystalSpireGeo(
            L.heroSpireH * hFrac,
            L.rHeroSpire * rFrac,
            L.rHeroSpire * rFrac * 0.80
        );
        const isAccentCore = i === 0 || i === 3;
        const spireMesh = makeMesh(`crystal_spire_${i + 1}`, spireGeo, isAccentCore ? matCore : matCrystal);
        spireMesh.position.set(sx, (0.46 + (i % 2) * 0.12) * S, sz);
        const tiltOut = 0.24 + (i % 3) * 0.12;
        spireMesh.rotation.set(Math.sin(ang) * tiltOut, ang * 0.7, -Math.cos(ang) * tiltOut);
        animGroup.add(spireMesh);
        formationColliders.push(spireMesh);
    }

    // 5. Energy Core Pivot (core_pivot) — hovering crystal heart when hasRuneRing, seated core gem otherwise
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, hasRuneRing ? L.coreY : 0.88 * S, hasRuneRing ? 0.04 * S : 0.18 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: hasRuneRing
            ? { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.7 }
            : { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.22 * S],
        [0.14 * S, -0.04 * S],
        [0.15 * S, 0.05 * S],
        [0, 0.26 * S]
    ], 6)), 0.16);
    const coreGem = markNamedPart(makeMesh('arena_energy_core', coreGemGeo, matCore));
    if (hasRuneRing) {
        coreGem.userData.allowFloat = true;
    }
    corePivot.add(coreGem);

    // 6. Optional Arena Rune Ring, Bronze Clamp Pylons, Carved Rune Tablet & Orbiting Shards (hasRuneRing)
    if (hasRuneRing) {
        const pylonAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
        const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.52 * S, 0.22 * S, 0.03 * S, 2, 2.5, 0.86), 0.10);
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.09 * S, 0.26 * S, 0.02 * S, 2, 2.5), 0.10);
        const pylonTops = [];
        for (let i = 0; i < pylonAngles.length; i++) {
            const a = pylonAngles[i];
            const px = Math.cos(a) * L.rRing;
            const pz = Math.sin(a) * L.rRing;
            const pylon = makeMesh(`arena_rune_pylon_${i + 1}`, pylonGeo, matIron);
            pylon.position.set(px, L.plinthH + 0.24 * S, pz);
            pylon.rotation.y = -a + Math.PI * 0.25;
            const cap = makeMesh(`arena_rune_pylon_cap_${i + 1}`, capGeo, matBronze);
            cap.position.set(px, L.plinthH + 0.51 * S, pz);
            cap.rotation.y = -a + Math.PI * 0.25;
            animGroup.add(pylon, cap);
            pylonTops.push([px, L.plinthH + 0.42 * S, pz]);
        }
        pylonGeo.dispose();
        capGeo.dispose();

        // Connecting bronze arena ring rails between pylons
        for (let i = 0; i < pylonTops.length; i++) {
            const pA = pylonTops[i];
            const pB = pylonTops[(i + 1) % pylonTops.length];
            makeStrutBetween(`arena_ring_rail_${i + 1}`, pA, pB, 0.028 * S, matBronze, {
                parent: animGroup,
                embed: 0.04 * S
            });
        }

        // Front carved arena rune tablet seated firmly on plinth, proud of front crag
        const runeTablet = markNamedPart(makeMesh(
            'arena_rune_tablet',
            makeRecessedPanel(0.58 * S, 0.64 * S, 0.18 * S, 0.07 * S, 0.06 * S, 0.018 * S),
            matPlinth
        ));
        runeTablet.position.set(0, L.plinthH + 0.30 * S, L.rPlinthTop * 0.86);
        runeTablet.rotation.x = -0.14;
        animGroup.add(runeTablet);

        mountSurfaceDecal('arena_rune_tablet_face', runeTablet, runeDecalMat, [0.40 * S, 0.46 * S], {
            face: '+z',
            insideRecess: true,
            recessDepth: 0.06 * S,
            surfaceOffset: 0.006 * S,
            parent: animGroup
        });

        // Twin bronze clamp brackets hugging the hero crag base
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.24 * S, 0.025 * S, 2, 2.5), 0.10);
        for (const sgn of [-1, 1]) {
            const br = makeMesh(`crag_bronze_clamp_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matBronze);
            br.position.set(sgn * 0.62 * S, 0.54 * S, 0.16 * S);
            br.rotation.set(0.08, sgn * 0.42, -sgn * 0.26);
            animGroup.add(br);
        }
        bracketGeo.dispose();

        // Two levitating micro-shards orbiting core_pivot
        const shardGeo = makeCrystalSpireGeo(0.28 * S, 0.065 * S, 0.052 * S);
        for (let i = 0; i < 2; i++) {
            const sgn = i === 0 ? 1 : -1;
            const shard = makeMesh(`orbit_crystal_shard_${i + 1}`, shardGeo, matCore);
            shard.position.set(sgn * 0.42 * S, (i === 0 ? 0.08 : -0.06) * S, sgn * 0.14 * S);
            shard.rotation.set(0.18 * sgn, i * 1.4, -0.32 * sgn);
            shard.userData.allowFloat = true;
            corePivot.add(shard);
        }
        shardGeo.dispose();
    }

    // 7. Grounded moss cushions & mineral scatter pebbles (tertiary detail + top/back interest)
    const mossSpecs = [
        [0.54 * S, L.plinthH + L.plinthStepH - 0.02 * S, 0.72 * S, 0.22 * S],
        [-0.64 * S, L.plinthH + L.plinthStepH - 0.02 * S, 0.36 * S, 0.19 * S],
        [0.34 * S, L.plinthH + L.plinthStepH - 0.02 * S, -0.82 * S, 0.24 * S],
        [-0.48 * S, L.plinthH + L.plinthStepH - 0.02 * S, -0.74 * S, 0.20 * S]
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const [mx, my, mz, mr] = mossSpecs[i];
        const mGeo = makeSmoothBlob(mr, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.3, scaleY: 0.45, scaleZ: 1.15, seed: 80 + i * 13 });
        const mMesh = makeMesh(`arena_moss_tuft_${i + 1}`, mGeo, matMoss);
        mMesh.position.set(mx, my, mz);
        mMesh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(mMesh);
    }

    const pebbleGeo = makeFaceted(makeSmoothBlob(0.11 * S, { wSeg: 6, hSeg: 5, amp: 0.16, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.05, seed: 99 }));
    const pebblePos = [
        [1.04 * S, L.plinthH + 0.03 * S, 0.68 * S],
        [-1.02 * S, L.plinthH + 0.03 * S, 0.74 * S],
        [0.92 * S, L.plinthH + 0.03 * S, -0.82 * S],
        [-0.96 * S, L.plinthH + 0.03 * S, -0.68 * S]
    ];
    for (let i = 0; i < pebblePos.length; i++) {
        const [px, py, pz] = pebblePos[i];
        const pb = makeMesh(`arena_scatter_pebble_${i + 1}`, pebbleGeo, i % 2 === 0 ? matBasalt : matCrystal);
        pb.position.set(px, py, pz);
        pb.rotation.set(rand() * 0.2, rand() * Math.PI * 2, rand() * 0.2);
        animGroup.add(pb);
    }
    pebbleGeo.dispose();

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinthBot + 0.16 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, L.peakY + 0.08 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_impact']
    });
    addSocket('vfx_core', corePivot, [0, 0, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_impact']
    });

    addAutoCollider(plinthColliders, {
        name: 'col_arena_plinth',
        type: 'box',
        parentNode: animGroup,
        layer: 'terrain'
    });
    addAutoCollider(formationColliders, {
        name: 'col_crystal_formation',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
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