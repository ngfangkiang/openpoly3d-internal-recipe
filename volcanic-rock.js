// Asset: volcanic_rock | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Sculpted porous basalt monolith with columnar strata, molten magma veins, obsidian shards & fumarole vent.
// Archetype: nature_structure (#15) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'volcanic_rock',
    name: 'Volcanic Basalt Rock',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_scatter', 'magma_fissures', 'emissive_night_glow', 'equippable_sockets'],
    sceneTags: ['volcanic', 'rock', 'basalt', 'lava', 'obsidian', 'magma', 'biome_scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'basalt_magma', options: ['basalt_magma', 'obsidian_crimson', 'sulfur_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rockHeight: { type: 'number', group: 'proportion', default: 1.35, min: 0.95, max: 1.85, step: 0.15 },
        hasCrystalsAndVent: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Basalt Magma Crag', values: { colorway: 'basalt_magma', accentColor: '', rockHeight: 1.35, hasCrystalsAndVent: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sulfur Ash Boulder', values: { colorway: 'sulfur_ash', accentColor: '', rockHeight: 0.95, hasCrystalsAndVent: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Obsidian Spire Outcrop', values: { colorway: 'obsidian_crimson', accentColor: '', rockHeight: 1.85, hasCrystalsAndVent: true, nightMode: false, scale: 1.35 } },
        night_or_state: { label: 'Active Magma Glow', values: { colorway: 'basalt_magma', accentColor: '#FF6A1A', rockHeight: 1.50, hasCrystalsAndVent: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Weathered Slag Mound', values: { colorway: 'obsidian_crimson', accentColor: '#FF3B6B', rockHeight: 1.25, hasCrystalsAndVent: false, nightMode: false, scale: 1.10 } }
    },
    relatedAssets: ['volcanic_lava_geyser', 'obsidian_crystal_cluster', 'basalt_arch_bridge', 'magma_forge_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeSmoothBlob, makeImplicitBlob, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['basalt_magma', 'obsidian_crimson', 'sulfur_ash'], 'basalt_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rockHeight = clamp(options.rockHeight, 0.95, 1.85, 1.35);
    const hasCrystalsAndVent = options.hasCrystalsAndVent !== undefined ? Boolean(options.hasCrystalsAndVent) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ colorway, accentColor, rockHeight, hasCrystalsAndVent, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        basalt_magma: { basalt: '#3E434D', basaltDark: '#2A2E36', ash: '#5A5854', obsidian: '#1D222B', glow: '#FF7A1A', rimTint: '#6A5B4D' },
        obsidian_crimson: { basalt: '#333442', basaltDark: '#21222D', ash: '#4D4756', obsidian: '#171824', glow: '#FF3B5C', rimTint: '#594250' },
        sulfur_ash: { basalt: '#4A4D46', basaltDark: '#343732', ash: '#78755C', obsidian: '#252A26', glow: '#FFB82E', rimTint: '#8C844F' }
    };
    const pal = PALETTES[colorway] || PALETTES.basalt_magma;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hScale = rockHeight / 1.35;
    const L = strictLayout({
        S,
        hScale,
        baseRadius: 1.08 * S,
        plinthH: 0.24 * S,
        peakY: rockHeight * S,
        ventX: 0.44 * S,
        ventY: (0.68 * hScale + 0.16) * S,
        ventZ: -0.22 * S,
        ventH: 0.34 * S,
        ventTopY: (0.68 * hScale + 0.16 + 0.34) * S,
        rVentBase: 0.24 * S,
        rVentRim: 0.17 * S
    });

    const matBasalt = makeMat('mat_volc_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm', aoBottom: 0.56, aoTop: 1.04
    });
    const matBasaltDark = makeMat('mat_volc_basalt_dark', 'stone_mineral', {
        color: pal.basaltDark, roughness: 0.86, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle', aoBottom: 0.52, aoTop: 1.0
    });
    const matAsh = makeMat('mat_volc_ash_crust', 'secondary_trim', {
        color: pal.ash, roughness: 0.92, metalness: 0.0,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.58, aoTop: 1.05
    });
    const matObsidian = makeMat('mat_volc_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.32, hdrMetalness: 0.62,
        surfaceFinish: 'glossy', aoMode: 'cool', aoBottom: 0.68, aoTop: 1.08
    });
    const matMagma = makeMat('mat_volc_magma', 'emissive_core', {
        color: glowHex, roughness: 0.22, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 2.05 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68,
        nightEmissive: glowHex, nightEmissiveIntensity: 2.05, nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.45, pulseAmpRange: [0.84, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.basalt_magma;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_volc_basalt) matByName.mat_volc_basalt.color.set(p.basalt);
        if (matByName.mat_volc_basalt_dark) matByName.mat_volc_basalt_dark.color.set(p.basaltDark);
        if (matByName.mat_volc_ash_crust) matByName.mat_volc_ash_crust.color.set(p.ash);
        if (matByName.mat_volc_obsidian) matByName.mat_volc_obsidian.color.set(p.obsidian);
        if (matByName.mat_volc_magma) {
            matByName.mat_volc_magma.color.set(g);
            setDayEmissive(matByName.mat_volc_magma, g, 0.68);
            setNightEmissive(matByName.mat_volc_magma, g, 2.05);
        }
    });

    // Primary: Grounded Scoria Base Plinth & Ash Collar
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.baseRadius, {
        wSeg: 14, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 1.08, scaleY: 0.22, scaleZ: 0.98, seed: 11
    })), 0.10);
    const plinth = markNamedPart(makeMesh('volcanic_scoria_plinth', plinthGeo, matAsh));
    plinth.position.set(0, L.plinthH * 0.56, 0);
    animGroup.add(plinth);

    const apronGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.baseRadius * 0.84, {
        wSeg: 12, hSeg: 8, amp: 0.07, freq: 2.5, scaleX: 1.04, scaleY: 0.26, scaleZ: 0.94, seed: 23
    })), 0.10);
    const apron = makeMesh('volcanic_ash_apron', apronGeo, matBasaltDark);
    apron.position.set(-0.04 * S, L.plinthH * 0.92, 0.02 * S);
    animGroup.add(apron);

    // Primary: Porous Sculpted Basalt Hero Monolith via Implicit SDF
    const heroRawGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.36 * S * hScale, 0], rx: 0.72 * S, ry: 0.44 * S * hScale, rz: 0.66 * S },
        { op: 'add', a: [-0.08 * S, 0.34 * S * hScale, -0.04 * S], b: [-0.14 * S, 0.96 * S * hScale, -0.08 * S], r0: 0.48 * S, r1: 0.24 * S },
        { op: 'add', a: [0.22 * S, 0.28 * S * hScale, -0.10 * S], b: [0.42 * S, 0.70 * S * hScale, -0.20 * S], r0: 0.38 * S, r1: 0.22 * S },
        { op: 'add', a: [-0.18 * S, 0.26 * S * hScale, 0.24 * S], b: [-0.30 * S, 0.56 * S * hScale, 0.38 * S], r0: 0.34 * S, r1: 0.20 * S },
        { op: 'add', a: [0.16 * S, 0.24 * S * hScale, 0.28 * S], b: [0.24 * S, 0.46 * S * hScale, 0.38 * S], r0: 0.28 * S, r1: 0.16 * S },
        { op: 'sub', pos: [0.12 * S, 0.52 * S * hScale, 0.42 * S], r: 0.24 * S },
        { op: 'sub', pos: [-0.26 * S, 0.68 * S * hScale, -0.34 * S], r: 0.22 * S },
        { op: 'sub', pos: [0.34 * S, 0.38 * S * hScale, 0.16 * S], r: 0.17 * S }
    ], { resolution: 22, blend: 0.16 * S, noiseAmp: 0.032 * S, noiseFreq: 3.4, creaseAO: 0.42, seed: 47 });
    const heroGeo = bakeConvexEdgeHighlight(makeFaceted(heroRawGeo), 0.14);
    const heroMonolith = markNamedPart(makeMesh('volcanic_hero_monolith', heroGeo, matBasalt));
    heroMonolith.position.set(0, L.plinthH * 0.48, 0);
    animGroup.add(heroMonolith);

    // Secondary: Columnar Basalt Hexagonal Strata Pillars (360-degree silhouette detail)
    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        hexPts.push([Math.cos(a), Math.sin(a)]);
    }
    const columnDefs = [
        { id: 'col_front_r', x: -0.56 * S, z: 0.42 * S, rCol: 0.22 * S, h: 0.62 * S * hScale, rx: 0.04, rz: 0.06, mat: matBasaltDark, isDecalHost: true },
        { id: 'col_front_l', x: 0.62 * S, z: 0.34 * S, rCol: 0.18 * S, h: 0.46 * S * hScale, rx: 0.05, rz: -0.05, mat: matBasalt, isDecalHost: false },
        { id: 'col_mid_r', x: -0.72 * S, z: -0.08 * S, rCol: 0.21 * S, h: 0.78 * S * hScale, rx: -0.03, rz: 0.07, mat: matBasalt, isDecalHost: false },
        { id: 'col_back_r', x: -0.44 * S, z: -0.56 * S, rCol: 0.24 * S, h: 0.88 * S * hScale, rx: -0.06, rz: 0.04, mat: matBasaltDark, isDecalHost: false },
        { id: 'col_back_l', x: 0.48 * S, z: -0.54 * S, rCol: 0.20 * S, h: 0.68 * S * hScale, rx: -0.05, rz: -0.06, mat: matBasalt, isDecalHost: false }
    ];
    let decalHostCol = null;
    let decalHostDiameter = 0.36 * S;
    for (const c of columnDefs) {
        const pts2d = hexPts.map(([px, pz]) => [px * c.rCol, pz * c.rCol]);
        const cGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts2d, c.h, 0.028 * S, {
            axis: 'y', cornerRadius: 0.025 * S, cornerSegments: 2, bevelSegments: 2
        }), 0.12);
        const colMesh = makeMesh(`basalt_${c.id}`, cGeo, c.mat);
        colMesh.position.set(c.x, L.plinthH * 0.45 + c.h * 0.5, c.z);
        colMesh.rotation.set(c.rx, (rand() - 0.5) * 0.35, c.rz);
        animGroup.add(colMesh);
        if (c.isDecalHost) {
            decalHostCol = colMesh;
            decalHostDiameter = c.rCol * 1.65;
        }
    }

    // Secondary: Localized Molten Magma Core & Lava Fissure Veins (<= 10% emissive budget)
    const magmaPoolGeo = makeSmoothBlob(0.16 * S, {
        wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.85, seed: 71
    });
    const magmaPool = markNamedPart(makeMesh('magma_core_pool', magmaPoolGeo, matMagma, false));
    magmaPool.position.set(0.11 * S, L.plinthH * 0.48 + 0.46 * S * hScale, 0.30 * S);
    animGroup.add(magmaPool);

    const veinPaths = [
        {
            name: 'magma_vein_front_a',
            pts: [
                [0.10 * S, L.plinthH * 0.48 + 0.46 * S * hScale, 0.30 * S],
                [0.18 * S, L.plinthH * 0.48 + 0.32 * S * hScale, 0.44 * S],
                [0.28 * S, L.plinthH * 0.85, 0.56 * S],
                [0.34 * S, L.plinthH * 0.52, 0.68 * S]
            ],
            radii: [0.042 * S, 0.032 * S, 0.026 * S, 0.016 * S]
        },
        {
            name: 'magma_vein_front_b',
            pts: [
                [0.08 * S, L.plinthH * 0.48 + 0.44 * S * hScale, 0.32 * S],
                [-0.08 * S, L.plinthH * 0.48 + 0.28 * S * hScale, 0.52 * S],
                [-0.18 * S, L.plinthH * 0.76, 0.64 * S]
            ],
            radii: [0.036 * S, 0.026 * S, 0.016 * S]
        },
        {
            name: 'magma_vein_back',
            pts: [
                [-0.22 * S, L.plinthH * 0.48 + 0.62 * S * hScale, -0.26 * S],
                [-0.18 * S, L.plinthH * 0.48 + 0.36 * S * hScale, -0.44 * S],
                [-0.08 * S, L.plinthH * 0.78, -0.58 * S]
            ],
            radii: [0.034 * S, 0.026 * S, 0.016 * S]
        }
    ];
    for (const vp of veinPaths) {
        const vGeo = makeTaperedTube(vp.pts, vp.radii, 12, 7, { profile: 'd_trim', dFlat: 0.45, capEnds: true });
        animGroup.add(makeMesh(vp.name, vGeo, matMagma, false));
    }

    // Tertiary: Surrounding Scoria & Pumice Scatter Boulders
    const boulderDefs = [
        { id: 'boulder_1', x: 0.78 * S, z: -0.06 * S, rB: 0.22 * S, sy: 0.68, seed: 31, mat: matBasaltDark },
        { id: 'boulder_2', x: 0.14 * S, z: 0.78 * S, rB: 0.19 * S, sy: 0.62, seed: 37, mat: matBasalt },
        { id: 'boulder_3', x: -0.74 * S, z: 0.52 * S, rB: 0.17 * S, sy: 0.72, seed: 41, mat: matAsh },
        { id: 'boulder_4', x: 0.04 * S, z: -0.78 * S, rB: 0.23 * S, sy: 0.66, seed: 43, mat: matBasaltDark }
    ];
    for (const b of boulderDefs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(b.rB, {
            wSeg: 9, hSeg: 7, amp: 0.14, freq: 2.6, scaleX: 1.15, scaleY: b.sy, scaleZ: 0.92, seed: b.seed
        })), 0.10);
        const bm = makeMesh(`slag_${b.id}`, bGeo, b.mat);
        bm.position.set(b.x, L.plinthH * 0.52 + b.rB * b.sy * 0.46, b.z);
        bm.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(bm);
    }

    // Tertiary: 512px Volcanic Heat-Crust & Sulfur Ring Decal on Flat Basalt Column Top
    const crustDecalMat = makeCanvasDecal('mat_volc_crust_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx2d.fillStyle = pal.basaltDark;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.rimTint;
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.028;
        for (let k = 0; k < 5; k++) {
            const ang = (k / 5) * Math.PI * 2 + 0.3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + Math.cos(ang) * rad * 0.42, cy + Math.sin(ang) * rad * 0.42);
            ctx2d.lineTo(cx + Math.cos(ang + 0.22) * rad * 0.72, cy + Math.sin(ang + 0.22) * rad * 0.72);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.72, metalness: 0.05, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    if (decalHostCol) {
        mountSurfaceDecal('volcanic_column_crust_decal', decalHostCol, crustDecalMat, [decalHostDiameter * 0.82, decalHostDiameter * 0.82], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    // Structure Toggle: Asymmetric Fumarole Chimney Vent + Glossy Obsidian Crystal Cluster
    if (hasCrystalsAndVent) {
        const ventProfile = [
            [0, 0],
            [L.rVentBase, 0],
            [L.rVentBase * 0.92, L.ventH * 0.35],
            [L.rVentRim * 1.12, L.ventH * 0.78],
            [L.rVentRim, L.ventH],
            [L.rVentRim * 0.56, L.ventH],
            [L.rVentRim * 0.46, L.ventH * 0.62],
            [0, L.ventH * 0.62]
        ];
        const ventGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(ventProfile, 9)), 0.12);
        const ventMesh = markNamedPart(makeMesh('fumarole_vent_chimney', ventGeo, matBasaltDark));
        ventMesh.position.set(L.ventX, L.ventY - 0.06 * S, L.ventZ);
        ventMesh.rotation.set(-0.08, 0.35, -0.14);
        animGroup.add(ventMesh);

        const ventCoreGeo = makeLatheProfile([
            [0, 0], [L.rVentRim * 0.50, 0], [L.rVentRim * 0.46, 0.08 * S], [0, 0.10 * S]
        ], 8);
        const ventCore = makeMesh('fumarole_vent_core', ventCoreGeo, matMagma, false);
        ventCore.position.set(L.ventX + 0.03 * S, L.ventY + L.ventH * 0.64, L.ventZ + 0.01 * S);
        ventCore.rotation.copy(ventMesh.rotation);
        animGroup.add(ventCore);

        // Glossy Obsidian Volcanic Glass Shards (asymmetric focal cluster on -X flank)
        const shardSpecs = [
            { id: 'obsidian_shard_1', x: -0.34 * S, y: L.plinthH * 0.55 + 0.62 * S * hScale, z: 0.16 * S, rS: 0.11 * S, h: 0.58 * S, rx: 0.24, ry: 0.40, rz: 0.34 },
            { id: 'obsidian_shard_2', x: -0.48 * S, y: L.plinthH * 0.55 + 0.52 * S * hScale, z: 0.06 * S, rS: 0.09 * S, h: 0.44 * S, rx: 0.14, ry: 1.10, rz: 0.52 },
            { id: 'obsidian_shard_3', x: -0.26 * S, y: L.plinthH * 0.55 + 0.74 * S * hScale, z: -0.18 * S, rS: 0.10 * S, h: 0.52 * S, rx: -0.28, ry: 2.20, rz: 0.26 },
            { id: 'obsidian_shard_4', x: -0.58 * S, y: L.plinthH * 0.55 + 0.38 * S * hScale, z: -0.22 * S, rS: 0.08 * S, h: 0.36 * S, rx: -0.20, ry: 0.85, rz: 0.48 },
            { id: 'obsidian_shard_5', x: 0.22 * S, y: L.plinthH * 0.55 + 0.72 * S * hScale, z: 0.14 * S, rS: 0.075 * S, h: 0.34 * S, rx: 0.32, ry: -0.50, rz: -0.28 }
        ];
        for (const sh of shardSpecs) {
            const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -0.06 * S],
                [sh.rS * 0.85, -0.06 * S],
                [sh.rS, sh.h * 0.32],
                [sh.rS * 0.72, sh.h * 0.74],
                [0, sh.h]
            ], 5)), 0.18);
            const shard = markNamedPart(makeMesh(sh.id, sGeo, matObsidian));
            shard.position.set(sh.x, sh.y, sh.z);
            shard.rotation.set(sh.rx, sh.ry, sh.rz);
            animGroup.add(shard);
        }

        const ledgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.28 * S, {
            wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.4, scaleX: 1.35, scaleY: 0.44, scaleZ: 0.95, seed: 89
        })), 0.10);
        const ledge = makeMesh('scoria_back_ledge', ledgeGeo, matAsh);
        ledge.position.set(0.18 * S, L.plinthH * 0.55 + 0.46 * S * hScale, -0.46 * S);
        ledge.rotation.set(0.12, -0.25, -0.08);
        animGroup.add(ledge);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH * 0.35, L.baseRadius * 1.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_impact'] });
    addSocket('roof_mount', animGroup, [-0.14 * S, L.plinthH * 0.48 + 1.18 * S * hScale, -0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (hasCrystalsAndVent) {
        addSocket('vfx_emitter', animGroup, [L.ventX + 0.04 * S, L.ventTopY - 0.04 * S, L.ventZ + 0.02 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });
    }

    addAutoCollider(heroMonolith, { name: 'col_volcanic_monolith', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(plinth, { name: 'col_volcanic_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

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