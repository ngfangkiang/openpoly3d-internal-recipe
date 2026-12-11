// Asset: volcanic_basalt_column | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure | Rig: static_diorama | Style: vinyl_chibi miniature diorama
// Stepped hexagonal basalt column cluster with cooled scoria crust, magma fissures, and obsidian spire.

export const meta = {
    id: 'volcanic_basalt_column',
    name: 'Volcanic Basalt Column',
    pack: 'volcanic_lava',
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
    affordances: ['volcanic_landmark', 'lava_fissures', 'equippable_sockets'],
    sceneTags: ['volcanic', 'basalt', 'column', 'lava', 'rock', 'biome', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'obsidian_magma',
            options: ['obsidian_magma', 'ash_ember', 'sulfur_vent']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        columnHeight: {
            type: 'number',
            group: 'proportion',
            default: 3.2,
            min: 2.2,
            max: 4.2,
            step: 0.2
        },
        columnClusterSize: {
            type: 'number',
            group: 'structure',
            default: 7,
            min: 5,
            max: 11,
            step: 2
        },
        hasObsidianSpireAndFissures: {
            type: 'boolean',
            group: 'structure',
            default: true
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
            min: 0.85,
            max: 1.15,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Magma Spire',
            values: {
                colorway: 'obsidian_magma',
                accentColor: '',
                columnHeight: 3.2,
                columnClusterSize: 7,
                hasObsidianSpireAndFissures: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Basalt Outcrop',
            values: {
                colorway: 'ash_ember',
                accentColor: '',
                columnHeight: 2.2,
                columnClusterSize: 5,
                hasObsidianSpireAndFissures: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Caldera Monolith',
            values: {
                colorway: 'obsidian_magma',
                accentColor: '',
                columnHeight: 4.2,
                columnClusterSize: 11,
                hasObsidianSpireAndFissures: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Sulfur Night Fissure',
            values: {
                colorway: 'sulfur_vent',
                accentColor: '#FF5A1F',
                columnHeight: 3.4,
                columnClusterSize: 9,
                hasObsidianSpireAndFissures: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Ash Basalt Causeway',
            values: {
                colorway: 'ash_ember',
                accentColor: '#FF9E2C',
                columnHeight: 3.8,
                columnClusterSize: 9,
                hasObsidianSpireAndFissures: false,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'lava_geyser_vent',
        'obsidian_crystal_cluster',
        'magma_stone_bridge',
        'volcanic_brazier_shrine'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'ash_ember', 'sulfur_vent'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const columnHeight = clamp(options.columnHeight, 2.2, 4.2, 3.2);
    const rawCluster = clampInt(options.columnClusterSize, 5, 11, 7);
    const columnClusterSize = rawCluster % 2 === 0 ? clampInt(rawCluster + 1, 5, 11, 7) : rawCluster;
    const hasObsidianSpireAndFissures = options.hasObsidianSpireAndFissures !== undefined
        ? Boolean(options.hasObsidianSpireAndFissures)
        : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        columnHeight,
        columnClusterSize,
        hasObsidianSpireAndFissures,
        nightMode,
        scale: S
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_magma: {
            basalt: '#3A3F4A',
            crust: '#262A32',
            ashCap: '#58606E',
            mineral: '#B86A36',
            obsidian: '#181C26',
            glow: '#FF6B1A'
        },
        ash_ember: {
            basalt: '#4B4A4F',
            crust: '#312E30',
            ashCap: '#726E6B',
            mineral: '#A85C32',
            obsidian: '#221E24',
            glow: '#FF9E2C'
        },
        sulfur_vent: {
            basalt: '#3B4244',
            crust: '#272D2E',
            ashCap: '#5D665C',
            mineral: '#D4A838',
            obsidian: '#1B2226',
            glow: '#FF4F1F'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.52 * S,
        plinthH: 0.28 * S,
        rHeroHex: 0.36 * S,
        heroH: columnHeight * S,
        rSubHex: 0.29 * S,
        rOuterHex: 0.25 * S,
        columnClusterSize,
        hasObsidianSpireAndFissures: hasObsidianSpireAndFissures ? 1 : 0,
        embedDepth: 0.12 * S
    });

    const matBasalt = makeMat('mat_volcanic_basalt', 'stone_mineral', {
        color: pal.basalt,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCrust = makeMat('mat_volcanic_crust', 'secondary_trim', {
        color: pal.crust,
        roughness: 0.91,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matAshCap = makeMat('mat_volcanic_ash_cap', 'primary_surface', {
        color: pal.ashCap,
        roughness: 0.84,
        metalness: 0.03,
        microKind: 'stone'
    });
    const matMineral = makeMat('mat_volcanic_mineral', 'secondary_trim', {
        color: pal.mineral,
        roughness: 0.56,
        metalness: 0.14,
        microKind: 'stone'
    });
    const matObsidian = makeMat('mat_volcanic_obsidian', 'glass_clear', {
        color: pal.obsidian,
        roughness: 0.12,
        metalness: 0.36,
        hdrMetalness: 0.68,
        clearcoat: 0.55,
        clearcoatRoughness: 0.12
    });
    const matMagma = makeMat('mat_volcanic_magma', 'emissive_core', {
        color: glowHex,
        roughness: 0.22,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.72,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerMaterialEffect(matMagma, {
        pulseHz: 0.55,
        pulseAmpRange: [0.86, 1.28]
    });

    const runeDecalMat = makeCanvasDecal('mat_volcanic_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3 - Math.PI / 2;
            const px = w * 0.5 + Math.cos(ang) * w * 0.36;
            const py = h * 0.5 + Math.sin(ang) * h * 0.36;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();

        ctx2d.lineWidth = w * 0.032;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.20);
        ctx2d.lineTo(w * 0.5, h * 0.80);
        ctx2d.moveTo(w * 0.33, h * 0.42);
        ctx2d.lineTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.67, h * 0.42);
        ctx2d.moveTo(w * 0.35, h * 0.62);
        ctx2d.lineTo(w * 0.5, h * 0.74);
        ctx2d.lineTo(w * 0.65, h * 0.62);
        ctx2d.stroke();

        ctx2d.fillStyle = '#FFF0C2';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.065, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512,
        height: 512,
        roughness: 0.40,
        metalness: 0.14,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_volcanic_basalt) matByName.mat_volcanic_basalt.color.set(p.basalt);
        if (matByName.mat_volcanic_crust) matByName.mat_volcanic_crust.color.set(p.crust);
        if (matByName.mat_volcanic_ash_cap) matByName.mat_volcanic_ash_cap.color.set(p.ashCap);
        if (matByName.mat_volcanic_mineral) matByName.mat_volcanic_mineral.color.set(p.mineral);
        if (matByName.mat_volcanic_obsidian) matByName.mat_volcanic_obsidian.color.set(p.obsidian);
        if (matByName.mat_volcanic_magma) {
            matByName.mat_volcanic_magma.color.set(g);
            setDayEmissive(matByName.mat_volcanic_magma, g, 0.72);
            setNightEmissive(matByName.mat_volcanic_magma, g, 1.65);
        }
        if (matByName.mat_volcanic_rune_decal) {
            setDayEmissive(matByName.mat_volcanic_rune_decal, g, 0.38);
            setNightEmissive(matByName.mat_volcanic_rune_decal, g, 1.25);
        }
    });

    const buildRoundedHexProfile = (radius, cornerChamfer = 0.16, rotOffsetRad = 0) => {
        const pts = [];
        const corners = [];
        for (let i = 0; i < 6; i++) {
            const a = rotOffsetRad + (i * Math.PI) / 3;
            corners.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        for (let i = 0; i < 6; i++) {
            const prev = corners[(i + 5) % 6];
            const curr = corners[i];
            const next = corners[(i + 1) % 6];
            const pA = [
                curr[0] + (prev[0] - curr[0]) * cornerChamfer,
                curr[1] + (prev[1] - curr[1]) * cornerChamfer
            ];
            const pM = [
                curr[0] * (1 - cornerChamfer * 0.24),
                curr[1] * (1 - cornerChamfer * 0.24)
            ];
            const pB = [
                curr[0] + (next[0] - curr[0]) * cornerChamfer,
                curr[1] + (next[1] - curr[1]) * cornerChamfer
            ];
            pts.push(pA, pM, pB);
        }
        return pts;
    };

    const makeHexColumnGeo = (rCol, hCol, opts = {}) => {
        const bevelH = Math.min(0.09 * S, hCol * 0.12);
        const topTaper = opts.topTaper !== undefined ? opts.topTaper : 0.94;
        const rotRad = opts.rotRad || 0;
        const prof = buildRoundedHexProfile(rCol, 0.15, rotRad);
        const geo = makeLoftSurface(
            [
                [0, 0, 0],
                [0, hCol * 0.35, 0],
                [0, hCol - bevelH, 0],
                [0, hCol, 0]
            ],
            [
                { t: 0.0, profile: prof, scale: 1.04 },
                { t: 0.35, profile: prof, scale: 0.99 },
                { t: 0.93, profile: prof, scale: topTaper },
                { t: 1.0, profile: prof, scale: topTaper * 0.84 }
            ],
            {
                tubularSeg: 6,
                radialSeg: 18,
                normalHint: [1, 0, 0],
                binormalHint: [0, 0, 1],
                smoothCapNormals: false
            }
        );
        return bakeConvexEdgeHighlight(geo, 0.14, 0.45);
    };

    const plinthProf = buildRoundedHexProfile(L.rPlinth, 0.22, Math.PI / 6);
    const plinthGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, 0, 0], [0, L.plinthH * 0.72, 0], [0, L.plinthH, 0]],
        [
            { t: 0.0, profile: plinthProf, scale: 1.02 },
            { t: 0.72, profile: plinthProf, scale: 0.98 },
            { t: 1.0, profile: plinthProf, scale: 0.92 }
        ],
        { tubularSeg: 4, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
    ), 0.10, 0.42);
    const plinthMesh = markNamedPart(makeMesh('basalt_plinth', plinthGeo, matCrust));
    plinthMesh.position.set(0, 0, 0);
    animGroup.add(plinthMesh);

    const crustBlobGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [0, 0.22 * S, 0], rx: 1.08 * S, ry: 0.26 * S, rz: 1.02 * S },
        { op: 'add', pos: [-0.52 * S, 0.20 * S, -0.34 * S], rx: 0.56 * S, ry: 0.28 * S, rz: 0.54 * S },
        { op: 'add', pos: [0.58 * S, 0.19 * S, -0.22 * S], rx: 0.54 * S, ry: 0.24 * S, rz: 0.52 * S },
        { op: 'add', pos: [-0.36 * S, 0.18 * S, 0.56 * S], rx: 0.48 * S, ry: 0.22 * S, rz: 0.46 * S },
        { op: 'add', pos: [0.42 * S, 0.18 * S, 0.48 * S], rx: 0.46 * S, ry: 0.21 * S, rz: 0.44 * S },
        { op: 'sub', pos: [0.06 * S, 0.36 * S, 0.54 * S], r: 0.30 * S }
    ], { resolution: 20, blend: 0.18, noiseAmp: 0.025, noiseFreq: 2.8, creaseAO: 0.24, seed }), 0.08, 0.42);
    const crustMound = markNamedPart(makeMesh('volcanic_scoria_mound', crustBlobGeo, matCrust));
    crustMound.position.set(0, L.plinthH * 0.55, 0);
    animGroup.add(crustMound);

    const colBaseY = L.plinthH * 0.42;
    const heroColMesh = markNamedPart(makeMesh('basalt_hero_column', makeHexColumnGeo(L.rHeroHex, L.heroH, { topTaper: 0.93, rotRad: Math.PI / 6 }), matBasalt));
    heroColMesh.position.set(0, colBaseY, -0.06 * S);
    animGroup.add(heroColMesh);

    const heroCapH = 0.24 * S;
    const heroCapMesh = markNamedPart(makeMesh('basalt_hero_cap', makeHexColumnGeo(L.rHeroHex * 0.82, heroCapH, { topTaper: 0.90, rotRad: Math.PI / 6 }), matAshCap));
    heroCapMesh.position.set(0.03 * S, colBaseY + L.heroH - 0.05 * S, -0.09 * S);
    animGroup.add(heroCapMesh);

    for (const [ci, frac] of [0.36, 0.68].entries()) {
        const collarH = 0.11 * S;
        const rCollar = L.rHeroHex * (1.03 - frac * 0.05);
        const collarMesh = makeMesh(`basalt_fracture_collar_${ci + 1}`, makeHexColumnGeo(rCollar, collarH, { topTaper: 0.96, rotRad: Math.PI / 6 }), matCrust);
        collarMesh.position.set(0, colBaseY + L.heroH * frac, -0.06 * S);
        animGroup.add(collarMesh);
    }

    const innerColumnSpecs = [
        { name: 'basalt_col_inner_fl', x: 0.54 * S, z: 0.24 * S, r: L.rSubHex * 1.02, h: L.heroH * 0.66, tiltX: 0.035, tiltZ: -0.04, mat: matBasalt },
        { name: 'basalt_col_inner_fr', x: -0.52 * S, z: 0.28 * S, r: L.rSubHex * 0.98, h: L.heroH * 0.54, tiltX: 0.04, tiltZ: 0.035, mat: matAshCap },
        { name: 'basalt_col_inner_bl', x: 0.48 * S, z: -0.48 * S, r: L.rSubHex * 1.05, h: L.heroH * 0.78, tiltX: -0.03, tiltZ: -0.03, mat: matBasalt },
        { name: 'basalt_col_inner_br', x: -0.50 * S, z: -0.44 * S, r: L.rSubHex * 0.96, h: L.heroH * 0.72, tiltX: -0.035, tiltZ: 0.04, mat: matBasalt }
    ];

    const colColliderTargets = [heroColMesh, heroCapMesh];
    for (let i = 0; i < innerColumnSpecs.length; i++) {
        const sp = innerColumnSpecs[i];
        const m = markNamedPart(makeMesh(sp.name, makeHexColumnGeo(sp.r, sp.h, { topTaper: 0.94, rotRad: Math.PI / 6 + (rand() - 0.5) * 0.14 }), sp.mat));
        m.position.set(sp.x, colBaseY, sp.z);
        m.rotation.set(sp.tiltX, 0, sp.tiltZ);
        animGroup.add(m);
        colColliderTargets.push(m);
    }

    const outerColumnSpecs = [
        { name: 'basalt_col_outer_1', x: 0.92 * S, z: -0.10 * S, r: L.rOuterHex * 1.02, h: L.heroH * 0.44, tiltX: 0.02, tiltZ: -0.055, mat: matAshCap },
        { name: 'basalt_col_outer_2', x: -0.90 * S, z: -0.08 * S, r: L.rOuterHex * 0.96, h: L.heroH * 0.38, tiltX: -0.02, tiltZ: 0.05, mat: matBasalt },
        { name: 'basalt_col_outer_3', x: 0.02 * S, z: -0.86 * S, r: L.rOuterHex * 1.04, h: L.heroH * 0.50, tiltX: -0.05, tiltZ: 0.015, mat: matAshCap },
        { name: 'basalt_col_outer_4', x: 0.56 * S, z: 0.76 * S, r: L.rOuterHex * 0.90, h: L.heroH * 0.28, tiltX: 0.05, tiltZ: -0.03, mat: matBasalt },
        { name: 'basalt_col_outer_5', x: -0.60 * S, z: 0.74 * S, r: L.rOuterHex * 0.88, h: L.heroH * 0.32, tiltX: 0.045, tiltZ: 0.04, mat: matAshCap },
        { name: 'basalt_col_outer_6', x: 0.04 * S, z: 0.84 * S, r: L.rOuterHex * 0.92, h: L.heroH * 0.20, tiltX: 0.03, tiltZ: 0.0, mat: matBasalt }
    ];
    const outerCount = Math.max(0, L.columnClusterSize - 5);
    for (let i = 0; i < outerCount && i < outerColumnSpecs.length; i++) {
        const sp = outerColumnSpecs[i];
        const m = makeMesh(sp.name, makeHexColumnGeo(sp.r, sp.h, { topTaper: 0.95, rotRad: Math.PI / 6 + (rand() - 0.5) * 0.16 }), sp.mat);
        m.position.set(sp.x, colBaseY, sp.z);
        m.rotation.set(sp.tiltX, 0, sp.tiltZ);
        animGroup.add(m);
        colColliderTargets.push(m);
    }

    const magmaPoolGeo = makeSmoothBlob(0.30 * S, { wSeg: 12, hSeg: 8, amp: 0.07, scaleX: 1.35, scaleY: 0.22, scaleZ: 1.15, seed: seed + 11 });
    const magmaPool = markNamedPart(makeMesh('volcanic_magma_pool', magmaPoolGeo, matMagma, false));
    magmaPool.position.set(0.04 * S, L.plinthH + 0.09 * S, 0.48 * S);
    animGroup.add(magmaPool);

    const fissureRoutes = [
        {
            name: 'magma_fissure_front',
            pts: [
                [0.06 * S, L.plinthH + 0.06 * S, 0.40 * S],
                [0.14 * S, colBaseY + L.heroH * 0.22, 0.26 * S],
                [0.18 * S, colBaseY + L.heroH * 0.42, 0.18 * S],
                [0.24 * S, colBaseY + L.heroH * 0.56, 0.06 * S]
            ],
            radii: [0.042 * S, 0.036 * S, 0.028 * S, 0.016 * S]
        },
        {
            name: 'magma_fissure_left',
            pts: [
                [-0.22 * S, L.plinthH + 0.08 * S, 0.34 * S],
                [-0.28 * S, colBaseY + L.heroH * 0.20, 0.14 * S],
                [-0.31 * S, colBaseY + L.heroH * 0.38, -0.08 * S],
                [-0.26 * S, colBaseY + L.heroH * 0.52, -0.22 * S]
            ],
            radii: [0.038 * S, 0.032 * S, 0.024 * S, 0.014 * S]
        },
        {
            name: 'magma_fissure_rear',
            pts: [
                [0.14 * S, L.plinthH + 0.08 * S, -0.58 * S],
                [0.20 * S, colBaseY + L.heroH * 0.26, -0.40 * S],
                [0.16 * S, colBaseY + L.heroH * 0.48, -0.34 * S]
            ],
            radii: [0.036 * S, 0.028 * S, 0.016 * S]
        }
    ];
    for (const f of fissureRoutes) {
        const veinMesh = makeMesh(f.name, makeTaperedTube(f.pts, f.radii, 12, 6, { capEnds: true }), matMagma, false);
        animGroup.add(veinMesh);
    }

    const boulderPositions = [
        [0.86 * S, 0.58 * S, 0.17 * S, 1.25, 0.72, 1.05],
        [-0.88 * S, 0.52 * S, 0.15 * S, 1.15, 0.68, 1.18],
        [0.72 * S, -0.78 * S, 0.18 * S, 1.20, 0.76, 1.02],
        [-0.74 * S, -0.76 * S, 0.16 * S, 1.12, 0.70, 1.16]
    ];
    for (let bi = 0; bi < boulderPositions.length; bi++) {
        const [bx, bz, rBoulder, sx, sy, sz] = boulderPositions[bi];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rBoulder, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: seed + 30 + bi
        })), 0.12, 0.42);
        const bMesh = makeMesh(`scoria_boulder_${bi + 1}`, bGeo, bi % 2 === 0 ? matCrust : matBasalt);
        bMesh.position.set(bx, L.plinthH + rBoulder * sy * 0.42, bz);
        bMesh.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI * 2, (rand() - 0.5) * 0.2);
        animGroup.add(bMesh);
    }

    const tabletMesh = markNamedPart(makeMesh('basalt_rune_tablet', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.46 * S, 0.11 * S, 0.025 * S, 2, 2.45)), matCrust));
    tabletMesh.position.set(0.54 * S, colBaseY + 0.56 * S, 0.52 * S);
    tabletMesh.rotation.set(-0.04, 0.18, 0);
    animGroup.add(tabletMesh);
    mountSurfaceDecal('basalt_rune_glyph', tabletMesh, runeDecalMat, [0.28 * S, 0.28 * S], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const fumarolePos = [-0.46 * S, colBaseY + L.heroH * 0.54, 0.28 * S];
    if (hasObsidianSpireAndFissures) {
        const makeShardGeo = (rShard, hShard) => {
            const hexPts = [];
            for (let i = 0; i < 6; i++) {
                const a = (i * Math.PI) / 3;
                hexPts.push([Math.cos(a) * rShard, Math.sin(a) * rShard]);
            }
            const loft = makeLoftSurface(
                [[0, 0, 0], [0, hShard * 0.74, 0], [0, hShard, 0]],
                [
                    { t: 0.0, profile: hexPts, scale: 0.92 },
                    { t: 0.74, profile: hexPts, scale: 1.05 },
                    { t: 1.0, profile: hexPts, scale: 0.06 }
                ],
                { tubularSeg: 4, radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
            );
            return bakeConvexEdgeHighlight(makeFaceted(loft), 0.18, 0.45);
        };

        const shardSpecs = [
            { name: 'obsidian_spire_main', x: -0.34 * S, y: colBaseY + L.heroH * 0.62, z: -0.28 * S, r: 0.13 * S, h: 1.08 * S, rx: -0.24, ry: 0.4, rz: 0.36 },
            { name: 'obsidian_spire_mid', x: -0.46 * S, y: colBaseY + L.heroH * 0.56, z: -0.18 * S, r: 0.10 * S, h: 0.78 * S, rx: -0.12, ry: 1.1, rz: 0.54 },
            { name: 'obsidian_spire_low', x: -0.22 * S, y: colBaseY + L.heroH * 0.52, z: -0.42 * S, r: 0.085 * S, h: 0.62 * S, rx: -0.44, ry: -0.5, rz: 0.22 }
        ];
        for (const sh of shardSpecs) {
            const sMesh = markNamedPart(makeMesh(sh.name, makeShardGeo(sh.r, sh.h), matObsidian));
            sMesh.position.set(sh.x, sh.y, sh.z);
            sMesh.rotation.set(sh.rx, sh.ry, sh.rz);
            animGroup.add(sMesh);
        }

        const ventRingProf = buildRoundedHexProfile(0.20 * S, 0.18, 0);
        const ventChimneyGeo = bakeConvexEdgeHighlight(makeLoftSurface(
            [[0, 0, 0], [0, 0.22 * S, 0], [0, 0.30 * S, 0]],
            [
                { t: 0.0, profile: ventRingProf, scale: 1.14 },
                { t: 0.74, profile: ventRingProf, scale: 0.88 },
                { t: 1.0, profile: ventRingProf, scale: 0.76 }
            ],
            { tubularSeg: 4, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
        ), 0.10, 0.42);
        const ventChimney = markNamedPart(makeMesh('sulfur_fumarole_vent', ventChimneyGeo, matMineral));
        ventChimney.position.set(fumarolePos[0], fumarolePos[1] - 0.06 * S, fumarolePos[2]);
        animGroup.add(ventChimney);

        const ventCore = makeMesh('sulfur_fumarole_core', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0 }), matMagma, false);
        ventCore.position.set(fumarolePos[0], fumarolePos[1] + 0.22 * S, fumarolePos[2]);
        animGroup.add(ventCore);

        const capCrustSpecs = [
            { name: 'mineral_crust_hero', x: -0.10 * S, y: colBaseY + L.heroH + heroCapH - 0.06 * S, z: -0.02 * S, r: 0.12 * S },
            { name: 'mineral_crust_side', x: 0.48 * S, y: colBaseY + L.heroH * 0.78 - 0.03 * S, z: -0.46 * S, r: 0.11 * S }
        ];
        for (const mc of capCrustSpecs) {
            const mcMesh = makeMesh(mc.name, bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(mc.r, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.18, scaleY: 0.42, scaleZ: 1.08 }))), matMineral);
            mcMesh.position.set(mc.x, mc.y, mc.z);
            animGroup.add(mcMesh);
        }
    }

    addSocket('front_entry', animGroup, [0.04 * S, L.plinthH, L.rPlinth * 0.78], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0.03 * S, colBaseY + L.heroH + heroCapH - 0.05 * S, -0.09 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_emitter', animGroup, [fumarolePos[0], fumarolePos[1] + (hasObsidianSpireAndFissures ? 0.28 * S : 0.04 * S), fumarolePos[2]], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider(colColliderTargets, { name: 'col_basalt_columns', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(plinthMesh, { name: 'col_basalt_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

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