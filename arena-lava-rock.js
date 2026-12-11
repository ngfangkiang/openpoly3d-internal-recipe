// Asset: arena_lava_rock | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure (static_diorama) | Volcanic Arena Cover Rock
// Features: Implicit chiseled basalt spire, hexagonal columns, pulsing magma fissures, obsidian shards, arena mooring ring

export const meta = {
    id: 'arena_lava_rock',
    name: 'Arena Lava Rock',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.2,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['combat_cover', 'arena_obstacle', 'glowing_magma_fissures', 'equippable_sockets'],
    sceneTags: ['arena', 'lava', 'rock', 'volcanic', 'basalt', 'magma', 'obsidian', 'cover', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'basalt_magma',
            options: ['basalt_magma', 'obsidian_crimson', 'ash_sulfur']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        peakHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.5, max: 3.0, step: 0.25 },
        hasObsidianSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Basalt Magma Cover',
            values: { colorway: 'basalt_magma', accentColor: '', peakHeight: 2.2, hasObsidianSpikes: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Low Scoria Mound',
            values: { colorway: 'basalt_magma', accentColor: '', peakHeight: 1.5, hasObsidianSpikes: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Obsidian Boss Spire',
            values: { colorway: 'obsidian_crimson', accentColor: '', peakHeight: 3.0, hasObsidianSpikes: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Molten Night Arena',
            values: { colorway: 'basalt_magma', accentColor: '#FF5A1F', peakHeight: 2.25, hasObsidianSpikes: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Sulfur Crag Cluster',
            values: { colorway: 'ash_sulfur', accentColor: '#FFB82E', peakHeight: 2.0, hasObsidianSpikes: false, nightMode: false, scale: 1.1 }
        }
    },
    relatedAssets: ['volcanic_lava_brazier', 'obsidian_arena_pillar', 'magma_geyser_vent', 'basalt_bridge_segment'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeSmoothBlob, makeImplicitBlob, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['basalt_magma', 'obsidian_crimson', 'ash_sulfur'], 'basalt_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const peakHeight = clamp(options.peakHeight, 1.5, 3.0, 2.2);
    const hasObsidianSpikes = options.hasObsidianSpikes !== undefined ? Boolean(options.hasObsidianSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, peakHeight, hasObsidianSpikes, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        basalt_magma: { basalt: '#444954', crust: '#2B2E36', obsidian: '#1A1C24', iron: '#3A414A', magma: '#FF6A1A', rune: '#FFB347' },
        obsidian_crimson: { basalt: '#35323E', crust: '#211E28', obsidian: '#14121C', iron: '#443B47', magma: '#FF2E4C', rune: '#FF6B7E' },
        ash_sulfur: { basalt: '#5E5B55', crust: '#3D3A34', obsidian: '#252320', iron: '#4B4842', magma: '#FFA81C', rune: '#FFE066' }
    };
    const pal = PALETTES[colorway] || PALETTES.basalt_magma;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const plinthHVal = 0.24 * S;
    const spireHVal = peakHeight * S;
    const rBaseVal = 1.58 * S;

    const L = strictLayout({
        S,
        plinthH: plinthHVal,
        rBase: rBaseVal,
        spireH: spireHVal,
        spireBaseY: plinthHVal - 0.06 * S,
        peakY: plinthHVal - 0.06 * S + spireHVal,
        craterX: 0.14 * S,
        craterY: plinthHVal + spireHVal * 0.72,
        craterZ: 0.12 * S,
        hasObsidianSpikes: hasObsidianSpikes ? 1 : 0
    });

    const matBasalt = makeMat('mat_lava_basalt', 'stone_mineral', {
        color: pal.basalt,
        roughness: 0.90,
        metalness: 0.03,
        microKind: roleProfile.primaryMicroKind || 'stone',
        aoMode: 'cool',
        aoBottom: 0.56,
        aoTop: 1.04
    });
    const matCrust = makeMat('mat_lava_crust', 'secondary_trim', {
        color: pal.crust,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        aoMode: 'cool',
        aoBottom: 0.52,
        aoTop: 1.02
    });
    const matObsidian = makeMat('mat_lava_obsidian', 'glass_clear', {
        color: pal.obsidian,
        roughness: 0.12,
        metalness: 0.34,
        hdrMetalness: 0.48,
        aoMode: 'cool',
        aoBottom: 0.72,
        aoTop: 1.08
    });
    const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.32,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matMagma = makeMat('mat_lava_magma', 'emissive_core', {
        color: magmaHex,
        roughness: 0.18,
        metalness: 0.04,
        emissive: magmaHex,
        emissiveIntensity: nightMode ? 1.55 : 0.68,
        dayEmissive: magmaHex,
        dayEmissiveIntensity: 0.68,
        nightEmissive: magmaHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.45, pulseAmpRange: [0.86, 1.14] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.basalt_magma;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_lava_basalt) matByName.mat_lava_basalt.color.set(p.basalt);
        if (matByName.mat_lava_crust) matByName.mat_lava_crust.color.set(p.crust);
        if (matByName.mat_lava_obsidian) matByName.mat_lava_obsidian.color.set(p.obsidian);
        if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
        if (matByName.mat_lava_magma) {
            matByName.mat_lava_magma.color.set(mHex);
            setDayEmissive(matByName.mat_lava_magma, mHex, 0.68);
            setNightEmissive(matByName.mat_lava_magma, mHex, 1.55);
        }
    });

    const hexPoly = (radius, jitter = 0) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const rr = radius * (1 + (jitter ? (rand() - 0.5) * jitter : 0));
            pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
        }
        return pts;
    };

    const octPoly = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const rScale = i % 2 === 0 ? 1.04 : 0.94;
            pts.push([Math.cos(a) * radius * rScale, Math.sin(a) * radius * rScale]);
        }
        return pts;
    };

    const plinthGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(octPoly(L.rBase), L.plinthH, 0.045 * S, { axis: 'y', cornerRadius: 0.14 * S, bevelSegments: 2 }),
        0.10
    );
    const plinth = markNamedPart(makeMesh('lava_base_plinth', plinthGeo, matCrust));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const upperDeckGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(hexPoly(L.rBase * 0.78, 0.08), 0.14 * S, 0.03 * S, { axis: 'y', cornerRadius: 0.10 * S, bevelSegments: 2 }),
        0.10
    );
    const upperDeck = makeMesh('lava_upper_crust', upperDeckGeo, matBasalt);
    upperDeck.position.set(-0.06 * S, L.plinthH + 0.05 * S, -0.04 * S);
    animGroup.add(upperDeck);

    const magmaPoolGeo = makeLatheProfile([
        [0, 0],
        [0.42 * S, 0],
        [0.46 * S, 0.04 * S],
        [0.38 * S, 0.065 * S],
        [0, 0.072 * S]
    ], 12);
    const magmaPool = markNamedPart(makeMesh('lava_magma_pool', magmaPoolGeo, matMagma, false));
    magmaPool.position.set(0.54 * S, L.plinthH - 0.01 * S, 0.52 * S);
    animGroup.add(magmaPool);

    const heroBlobRaw = makeImplicitBlob([
        { op: 'add', a: [-0.08 * S, 0.12 * S, -0.08 * S], b: [0.06 * S, L.spireH * 0.88, -0.04 * S], r: [0.78 * S, 0.36 * S] },
        { op: 'add', a: [-0.36 * S, 0.14 * S, 0.16 * S], b: [-0.18 * S, L.spireH * 0.56, 0.04 * S], r: [0.56 * S, 0.34 * S] },
        { op: 'add', a: [0.34 * S, 0.12 * S, -0.22 * S], b: [0.22 * S, L.spireH * 0.64, -0.10 * S], r: [0.52 * S, 0.28 * S] },
        { op: 'add', pos: [0.08 * S, L.spireH * 0.42, 0.26 * S], r: 0.44 * S },
        { op: 'sub', pos: [0.18 * S, L.spireH * 0.74, 0.18 * S], r: 0.24 * S },
        { op: 'sub', pos: [-0.28 * S, L.spireH * 0.44, -0.34 * S], r: 0.22 * S }
    ], { resolution: 20, blend: 0.16 * S, noiseAmp: 0.032 * S, noiseFreq: 2.8, seed: 41 });
    const heroRockGeo = bakeConvexEdgeHighlight(makeFaceted(heroBlobRaw, true), 0.15);
    const heroRock = markNamedPart(makeMesh('lava_rock_hero', heroRockGeo, matBasalt));
    heroRock.position.set(0, L.spireBaseY, -0.06 * S);
    animGroup.add(heroRock);

    const flankConfigs = [
        { name: 'lava_flank_boulder_l', pos: [-0.82 * S, L.plinthH + 0.24 * S, 0.26 * S], r: 0.46 * S, sx: 1.18, sy: 0.88, sz: 1.05, ry: 0.45, mat: matBasalt, seed: 11 },
        { name: 'lava_flank_boulder_r', pos: [0.84 * S, L.plinthH + 0.18 * S, -0.18 * S], r: 0.42 * S, sx: 1.12, sy: 0.80, sz: 1.20, ry: -0.62, mat: matCrust, seed: 17 },
        { name: 'lava_rear_buttress', pos: [-0.12 * S, L.plinthH + 0.34 * S, -0.82 * S], r: 0.52 * S, sx: 1.24, sy: 1.02, sz: 0.92, ry: 0.22, mat: matBasalt, seed: 23 }
    ];
    const flankMeshes = [];
    for (const cfg of flankConfigs) {
        const raw = makeSmoothBlob(cfg.r, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2, scaleX: cfg.sx, scaleY: cfg.sy, scaleZ: cfg.sz, seed: cfg.seed });
        const geo = bakeConvexEdgeHighlight(makeFaceted(raw, true), 0.13);
        const m = markNamedPart(makeMesh(cfg.name, geo, cfg.mat));
        m.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
        m.rotation.set((rand() - 0.5) * 0.08, cfg.ry, (rand() - 0.5) * 0.08);
        animGroup.add(m);
        flankMeshes.push(m);
    }

    const colSpecs = [
        { name: 'basalt_column_1', x: 0.72 * S, z: -0.64 * S, r: 0.24 * S, h: L.spireH * 0.62, tiltX: -0.05, tiltZ: -0.06, mat: matCrust },
        { name: 'basalt_column_2', x: 0.98 * S, z: -0.42 * S, r: 0.20 * S, h: L.spireH * 0.42, tiltX: 0.04, tiltZ: -0.09, mat: matBasalt },
        { name: 'basalt_column_3', x: 0.46 * S, z: -0.88 * S, r: 0.22 * S, h: L.spireH * 0.50, tiltX: -0.07, tiltZ: 0.03, mat: matBasalt },
        { name: 'basalt_column_4', x: -0.78 * S, z: -0.66 * S, r: 0.22 * S, h: L.spireH * 0.54, tiltX: -0.06, tiltZ: 0.07, mat: matCrust },
        { name: 'basalt_column_5', x: -1.02 * S, z: -0.34 * S, r: 0.18 * S, h: L.spireH * 0.34, tiltX: 0.03, tiltZ: 0.08, mat: matBasalt },
        { name: 'basalt_column_6', x: 0.92 * S, z: 0.26 * S, r: 0.19 * S, h: L.spireH * 0.30, tiltX: 0.06, tiltZ: -0.05, mat: matCrust }
    ];
    for (const c of colSpecs) {
        const colGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(hexPoly(c.r, 0.04), c.h, 0.024 * S, { axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2 }),
            0.14
        );
        const col = makeMesh(c.name, colGeo, c.mat);
        col.position.set(c.x, L.plinthH + c.h * 0.5 - 0.08 * S, c.z);
        col.rotation.set(c.tiltX, rand() * Math.PI, c.tiltZ);
        animGroup.add(col);
    }

    const craterCoreGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.1 });
    const craterCore = markNamedPart(makeMesh('magma_crater_core', craterCoreGeo, matMagma, false));
    craterCore.position.set(L.craterX, L.craterY, L.craterZ);
    animGroup.add(craterCore);

    const veinSpecs = [
        {
            name: 'magma_vein_front',
            pts: [
                [L.craterX, L.craterY - 0.04 * S, L.craterZ + 0.06 * S],
                [0.28 * S, L.plinthH + L.spireH * 0.46, 0.44 * S],
                [0.44 * S, L.plinthH + L.spireH * 0.22, 0.54 * S],
                [0.52 * S, L.plinthH + 0.02 * S, 0.52 * S]
            ],
            radii: [0.055 * S, 0.045 * S, 0.052 * S, 0.065 * S]
        },
        {
            name: 'magma_vein_left',
            pts: [
                [-0.08 * S, L.plinthH + L.spireH * 0.54, 0.28 * S],
                [-0.38 * S, L.plinthH + L.spireH * 0.34, 0.46 * S],
                [-0.64 * S, L.plinthH + 0.14 * S, 0.56 * S],
                [-0.78 * S, L.plinthH + 0.02 * S, 0.72 * S]
            ],
            radii: [0.042 * S, 0.036 * S, 0.040 * S, 0.032 * S]
        },
        {
            name: 'magma_vein_back',
            pts: [
                [0.06 * S, L.plinthH + L.spireH * 0.58, -0.34 * S],
                [0.24 * S, L.plinthH + L.spireH * 0.36, -0.56 * S],
                [0.14 * S, L.plinthH + 0.18 * S, -0.78 * S],
                [0.22 * S, L.plinthH + 0.02 * S, -0.96 * S]
            ],
            radii: [0.044 * S, 0.038 * S, 0.042 * S, 0.034 * S]
        }
    ];
    for (const v of veinSpecs) {
        const vGeo = makeTaperedTube(v.pts, v.radii, 10, 6, { capEnds: true });
        const vMesh = makeMesh(v.name, vGeo, matMagma, false);
        animGroup.add(vMesh);
    }

    const slabW = 0.64 * S, slabH = 0.72 * S, slabD = 0.34 * S;
    const runeSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(slabW, slabH, slabD, 0.04 * S, 2, 2.5, 0.90), 0.12);
    const runeSlab = markNamedPart(makeMesh('arena_rune_slab', runeSlabGeo, matCrust));
    runeSlab.position.set(-0.24 * S, L.plinthH + slabH * 0.5 - 0.04 * S, 0.78 * S);
    animGroup.add(runeSlab);

    const runePanelGeo = makeRecessedPanel(0.46 * S, 0.46 * S, 0.09 * S, 0.055 * S, 0.045 * S, 0.012 * S);
    const runePanel = markNamedPart(makeMesh('arena_rune_panel', runePanelGeo, matIron));
    runePanel.position.set(-0.24 * S, L.plinthH + slabH * 0.5 + 0.02 * S, 0.78 * S + slabD * 0.5 + 0.025 * S);
    animGroup.add(runePanel);

    const matRuneDecal = makeCanvasDecal('mat_arena_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#20232B';
        ctx2d.fillRect(24, 24, w - 48, h - 48);
        ctx2d.strokeStyle = pal.rune;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(46, 46, w - 92, h - 92);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 92);
        ctx2d.lineTo(w * 0.78, h * 0.52);
        ctx2d.lineTo(w * 0.5, h - 92);
        ctx2d.lineTo(w * 0.22, h * 0.52);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = magmaHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 160);
        ctx2d.lineTo(w * 0.64, h * 0.52);
        ctx2d.lineTo(w * 0.5, h - 160);
        ctx2d.lineTo(w * 0.36, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 512,
        height: 512,
        roughness: 0.34,
        metalness: 0.20,
        dayEmissive: pal.rune,
        dayEmissiveIntensity: 0.35,
        nightEmissive: magmaHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    mountSurfaceDecal('arena_rune_decal', runePanel, matRuneDecal, [0.34 * S, 0.34 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.045 * S,
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    const bracketPlate = markNamedPart(makeMesh(
        'arena_mooring_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.28 * S, 0.10 * S, 0.025 * S, 2, 2.5), 0.12),
        matIron
    ));
    bracketPlate.position.set(-0.88 * S, L.plinthH + 0.34 * S, 0.62 * S);
    bracketPlate.rotation.y = -0.42;
    animGroup.add(bracketPlate);

    const ringPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ringPts.push([Math.cos(a) * 0.13 * S, Math.sin(a) * 0.13 * S - 0.11 * S, 0.06 * S]);
    }
    const mooringRingGeo = makeTaperedTube(ringPts, 0.026 * S, 14, 6, { closed: true });
    const mooringRing = markNamedPart(makeMesh('arena_mooring_ring', mooringRingGeo, matIron));
    mooringRing.position.set(-0.91 * S, L.plinthH + 0.32 * S, 0.66 * S);
    mooringRing.rotation.set(0.18, -0.42, 0);
    animGroup.add(mooringRing);

    const rivetGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.018 * S], [0.014 * S, 0.030 * S], [0, 0.032 * S]], 6);
    for (const [ri, rx, ry] of [[1, -0.09 * S, 0.09 * S], [2, 0.09 * S, 0.09 * S]]) {
        const rv = makeMesh(`arena_mooring_rivet_${ri}`, rivetGeo, matIron);
        rv.position.set(
            -0.88 * S + rx * Math.cos(-0.42) + 0.048 * S * Math.sin(-0.42),
            L.plinthH + 0.34 * S + ry,
            0.62 * S - rx * Math.sin(-0.42) + 0.048 * S * Math.cos(-0.42)
        );
        rv.rotation.set(Math.PI * 0.5, 0, 0.42);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    if (hasObsidianSpikes) {
        const spikeSpecs = [
            { name: 'obsidian_spike_crown', pos: [-0.14 * S, L.spireBaseY + L.spireH * 0.78, -0.06 * S], r: 0.14 * S, h: 0.68 * S, rx: -0.14, rz: 0.24 },
            { name: 'obsidian_spike_right', pos: [0.44 * S, L.spireBaseY + L.spireH * 0.46, 0.10 * S], r: 0.12 * S, h: 0.56 * S, rx: 0.22, rz: -0.52 },
            { name: 'obsidian_spike_left', pos: [-0.56 * S, L.spireBaseY + L.spireH * 0.36, -0.14 * S], r: 0.11 * S, h: 0.48 * S, rx: -0.18, rz: 0.58 },
            { name: 'obsidian_spike_rear', pos: [0.16 * S, L.spireBaseY + L.spireH * 0.54, -0.44 * S], r: 0.11 * S, h: 0.52 * S, rx: -0.48, rz: -0.16 },
            { name: 'obsidian_spike_base', pos: [0.76 * S, L.plinthH + 0.12 * S, 0.46 * S], r: 0.09 * S, h: 0.38 * S, rx: 0.36, rz: -0.42 }
        ];
        for (const sp of spikeSpecs) {
            const rawSpike = makeLatheProfile([
                [0, 0],
                [sp.r * 0.85, 0],
                [sp.r, sp.h * 0.26],
                [sp.r * 0.62, sp.h * 0.72],
                [0, sp.h]
            ], 6);
            const spGeo = bakeConvexEdgeHighlight(makeFaceted(rawSpike, true), 0.18);
            const spMesh = markNamedPart(makeMesh(sp.name, spGeo, matObsidian));
            spMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            spMesh.rotation.set(sp.rx, rand() * Math.PI, sp.rz);
            animGroup.add(spMesh);
        }

        const ventRimGeo = bakeConvexEdgeHighlight(
            makeLatheProfile([
                [0, 0],
                [0.24 * S, 0],
                [0.22 * S, 0.16 * S],
                [0.16 * S, 0.24 * S],
                [0.10 * S, 0.24 * S],
                [0.09 * S, 0.14 * S],
                [0, 0.14 * S]
            ], 8),
            0.12
        );
        const ventRim = markNamedPart(makeMesh('volcanic_vent_chimney', ventRimGeo, matCrust));
        ventRim.position.set(-0.56 * S, L.plinthH + 0.16 * S, -0.58 * S);
        ventRim.rotation.set(-0.08, 0.3, 0.10);
        animGroup.add(ventRim);

        const ventCoreGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.09 * S, 0.06 * S], [0, 0.075 * S]], 8);
        const ventCore = makeMesh('volcanic_vent_ember', ventCoreGeo, matMagma, false);
        ventCore.position.set(-0.56 * S, L.plinthH + 0.30 * S, -0.58 * S);
        animGroup.add(ventCore);
    }

    const pebbleCoords = [
        [1, 0.18 * S, 1.04 * S, 0.14 * S],
        [2, 0.98 * S, 0.64 * S, 0.13 * S],
        [3, -0.96 * S, 0.72 * S, 0.12 * S],
        [4, -0.44 * S, -1.04 * S, 0.15 * S]
    ];
    for (const [pi, px, pz, pr] of pebbleCoords) {
        const pRaw = makeSmoothBlob(pr, { wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 70 + pi * 7 });
        const pGeo = bakeConvexEdgeHighlight(makeFaceted(pRaw, true), 0.12);
        const pb = makeMesh(`scoria_pebble_${pi}`, pGeo, pi % 2 === 0 ? matCrust : matBasalt);
        pb.position.set(px, L.plinthH + pr * 0.42, pz);
        pb.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
        animGroup.add(pb);
    }

    addSocket('front_entry', animGroup, [0, 0.02 * S, L.rBase + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.peakY, -0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'vfx_impact'] });
    addSocket('vfx_emitter', animGroup, [L.craterX, L.craterY + 0.08 * S, L.craterZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([plinth, ...flankMeshes], { name: 'col_lava_rock_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([heroRock], { name: 'col_lava_rock_spire', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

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