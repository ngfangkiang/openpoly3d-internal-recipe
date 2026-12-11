// Asset: modular_lava_channel_straight | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (water_floor_channel) | Rig: static_diorama | 2.000m Grid-Locked

export const meta = {
    id: 'modular_lava_channel_straight',
    name: 'Modular Lava Channel Straight',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'lava_channel', 'tiling_floor', 'hazard_terrain'],
    sceneTags: ['dungeon', 'lava', 'channel', 'modular', 'volcanic', 'basalt', 'floor', 'hazard'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'basalt_forge', 'fel_brimstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        channelWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.84, max: 1.36, step: 0.08 },
        troughDepth: { type: 'number', group: 'proportion', default: 0.36, min: 0.24, max: 0.48, step: 0.06 },
        hasIronGrate: { type: 'boolean', group: 'structure', default: true },
        hasCurbRunes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Magma Channel',
            values: { colorway: 'obsidian_magma', accentColor: '', channelWidth: 1.12, troughDepth: 0.36, hasIronGrate: true, hasCurbRunes: true, nightMode: false }
        },
        compact_min: {
            label: 'Narrow Bare Trough',
            values: { colorway: 'obsidian_magma', accentColor: '', channelWidth: 0.84, troughDepth: 0.24, hasIronGrate: false, hasCurbRunes: false, nightMode: false }
        },
        grand_max: {
            label: 'Wide Forge Conduit',
            values: { colorway: 'basalt_forge', accentColor: '', channelWidth: 1.36, troughDepth: 0.48, hasIronGrate: true, hasCurbRunes: true, nightMode: false }
        },
        night_or_state: {
            label: 'Glowing Night Magma',
            values: { colorway: 'obsidian_magma', accentColor: '#FF5A1F', channelWidth: 1.12, troughDepth: 0.42, hasIronGrate: true, hasCurbRunes: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Fel Brimstone Trench',
            values: { colorway: 'fel_brimstone', accentColor: '#76FF03', channelWidth: 1.24, troughDepth: 0.30, hasIronGrate: false, hasCurbRunes: true, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_lava_channel_corner',
        'modular_lava_channel_t_junction',
        'modular_lava_sluice_gate',
        'volcanic_obsidian_bridge_2m'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSubdividedSheet,
        makeSmoothBlob, makeFaceted, makeBeveledExtrude, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'basalt_forge', 'fel_brimstone'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const channelWidth = clamp(options.channelWidth, 0.84, 1.36, 1.12);
    const troughDepth = clamp(options.troughDepth, 0.24, 0.48, 0.36);
    const hasIronGrate = options.hasIronGrate !== undefined ? Boolean(options.hasIronGrate) : true;
    const hasCurbRunes = options.hasCurbRunes !== undefined ? Boolean(options.hasCurbRunes) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, channelWidth, troughDepth, hasIronGrate, hasCurbRunes, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_magma: {
            basalt: '#3F444E',
            obsidian: '#262A32',
            bedCrust: '#2B1F1D',
            iron: '#363C46',
            brass: '#C89242',
            lava: '#FF6B1A',
            lavaHot: '#FFD166',
            rune: '#FF8C24'
        },
        basalt_forge: {
            basalt: '#545B66',
            obsidian: '#363B44',
            bedCrust: '#34241E',
            iron: '#434A54',
            brass: '#D4A24C',
            lava: '#FF7B24',
            lavaHot: '#FFE07A',
            rune: '#FF9E2C'
        },
        fel_brimstone: {
            basalt: '#3A4440',
            obsidian: '#222A27',
            bedCrust: '#1D2922',
            iron: '#2F3A36',
            brass: '#9EA84E',
            lava: '#69F026',
            lavaHot: '#D4FF66',
            rune: '#76FF03'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const lavaHex = resolveHex(accentColor, pal.lava);
    const runeHex = resolveHex(accentColor, pal.rune);

    const bankDepth = (2.0 - channelWidth) * 0.5;
    const baseThick = 0.16;
    const deckThick = 0.08;
    const lavaDrop = Math.min(troughDepth * 0.42, 0.16);
    const totalH = troughDepth + baseThick;

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        channelW: channelWidth,
        bankD: bankDepth,
        troughD: troughDepth,
        baseThick,
        deckThick,
        lavaDrop,
        totalH,
        smoothness: roleProfile.smoothness || 2.4,
        hasIronGrate: hasIronGrate ? 1 : 0,
        hasCurbRunes: hasCurbRunes ? 1 : 0
    });

    const aoRange = [-L.totalH, 0.22];
    const matBasalt = makeMat('mat_ch_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: aoRange
    });
    const matObsidian = makeMat('mat_ch_obsidian', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.64, metalness: 0.08,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: aoRange
    });
    const matBedCrust = makeMat('mat_ch_bed_crust', 'stone_mineral', {
        color: pal.bedCrust, roughness: 0.76, metalness: 0.04,
        emissive: lavaHex, emissiveIntensity: nightMode ? 0.28 : 0.12,
        dayEmissive: lavaHex, dayEmissiveIntensity: 0.12,
        nightEmissive: lavaHex, nightEmissiveIntensity: 0.28,
        nightUseAccent: true, aoYRange: aoRange
    });
    const matIron = makeMat('mat_ch_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_ch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });

    const lavaTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256,
        wrap: 'repeat',
        steps: 5,
        seed: 41,
        colorRamp: [pal.bedCrust, lavaHex, pal.lavaHot, '#FFF5CC']
    });
    lavaTex.repeat.set(2.0, 1.0);
    const matLavaFlow = makeMat('mat_ch_lava_flow', 'emissive_core', {
        color: '#FFFFFF',
        map: lavaTex,
        alphaTest: 0.35,
        roughness: 0.16,
        metalness: 0.04,
        emissive: lavaHex,
        emissiveIntensity: nightMode ? 1.45 : 0.68,
        dayEmissive: lavaHex,
        dayEmissiveIntensity: 0.68,
        nightEmissive: lavaHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    registerMaterialEffect(matLavaFlow, {
        scrollUV: [0.22, 0.0],
        pulseHz: 0.65,
        pulseAmpRange: [0.85, 1.28]
    });

    const matEmberCore = makeMat('mat_ch_ember_core', 'emissive_core', {
        color: runeHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: runeHex,
        emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const runeDecalMat = makeCanvasDecal('mat_ch_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = 10;
        ctx.lineJoin = 'round';
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 44);
        ctx.lineTo(w * 0.72, h * 0.5);
        ctx.lineTo(w * 0.5, h - 44);
        ctx.lineTo(w * 0.28, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.lavaHot;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256,
        height: 256,
        roughness: 0.35,
        metalness: 0.1,
        alphaTest: 0.25,
        emissive: runeHex,
        emissiveIntensity: nightMode ? 1.25 : 0.35,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const lHex = rHex(applied.accentColor, p.lava);
        const rColor = rHex(applied.accentColor, p.rune);
        if (matByName.mat_ch_basalt) matByName.mat_ch_basalt.color.set(p.basalt);
        if (matByName.mat_ch_obsidian) matByName.mat_ch_obsidian.color.set(p.obsidian);
        if (matByName.mat_ch_iron) matByName.mat_ch_iron.color.set(p.iron);
        if (matByName.mat_ch_brass) matByName.mat_ch_brass.color.set(p.brass);
        if (matByName.mat_ch_bed_crust) {
            matByName.mat_ch_bed_crust.color.set(p.bedCrust);
            setDayEmissive(matByName.mat_ch_bed_crust, lHex, 0.12);
            setNightEmissive(matByName.mat_ch_bed_crust, lHex, 0.28);
        }
        if (matByName.mat_ch_lava_flow) {
            setDayEmissive(matByName.mat_ch_lava_flow, lHex, 0.68);
            setNightEmissive(matByName.mat_ch_lava_flow, lHex, 1.45);
        }
        if (matByName.mat_ch_ember_core) {
            matByName.mat_ch_ember_core.color.set(rColor);
            setDayEmissive(matByName.mat_ch_ember_core, rColor, 0.42);
            setNightEmissive(matByName.mat_ch_ember_core, rColor, 1.55);
        }
        if (matByName.mat_ch_rune_decal) {
            setDayEmissive(matByName.mat_ch_rune_decal, rColor, 0.35);
            setNightEmissive(matByName.mat_ch_rune_decal, rColor, 1.25);
        }
    });

    // 1. Primary Structure: Foundation plinth, banks, walkways, inner ledges & lava bed
    const basePlinth = markNamedPart(makeMesh(
        'channel_base_plinth',
        makeRoundedBox(L.tileW, L.baseThick, L.tileD, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matObsidian
    ));
    basePlinth.position.set(0, -L.troughD - L.baseThick * 0.5, 0);
    animGroup.add(basePlinth);

    const bankWallH = L.troughD - L.deckThick;
    const bankWallGeo = makeRoundedBox(L.tileW, bankWallH, L.bankD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const deckOverhang = 0.024;
    const deckGeo = makeRoundedBox(L.tileW, L.deckThick, L.bankD + deckOverhang, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const outerTrimH = Math.min(bankWallH * 0.42, 0.14);
    const outerTrimGeo = makeRoundedBox(L.tileW, outerTrimH, 0.032, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const ledgeH = Math.max(0.06, L.troughD - L.lavaDrop - 0.03);
    const ledgeGeo = makeRoundedBox(L.tileW, ledgeH, 0.075, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });

    const bankDeckRefs = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const bankCenterZ = sgn * (L.tileD * 0.5 - L.bankD * 0.5);

        const bankWall = markNamedPart(makeMesh(`bank_wall_${tag}`, bankWallGeo, matBasalt));
        bankWall.position.set(0, -L.deckThick - bankWallH * 0.5, bankCenterZ);
        animGroup.add(bankWall);

        const deck = markNamedPart(makeMesh(`walkway_deck_${tag}`, deckGeo, matBasalt));
        deck.position.set(0, -L.deckThick * 0.5, bankCenterZ - sgn * (deckOverhang * 0.5));
        animGroup.add(deck);
        bankDeckRefs[tag] = deck;

        const outerTrim = makeMesh(`outer_trim_${tag}`, outerTrimGeo, matObsidian);
        outerTrim.position.set(0, -L.troughD + outerTrimH * 0.5, sgn * (L.tileD * 0.5 - 0.004));
        animGroup.add(outerTrim);

        const ledge = makeMesh(`trough_ledge_${tag}`, ledgeGeo, matObsidian);
        ledge.position.set(0, -L.troughD + ledgeH * 0.5, sgn * (L.channelW * 0.5 - 0.03));
        animGroup.add(ledge);
    }
    bankWallGeo.dispose();
    deckGeo.dispose();
    outerTrimGeo.dispose();
    ledgeGeo.dispose();

    const lavaBed = markNamedPart(makeMesh(
        'lava_bed_crust',
        makeRoundedBox(L.tileW, 0.036, L.channelW + 0.02, 0.008, { segments: 1, smoothness: 2.2, flatAxes: ['x'] }),
        matBedCrust
    ));
    lavaBed.position.set(0, -L.lavaDrop - 0.022, 0);
    animGroup.add(lavaBed);

    const lavaSheetGeo = makeSubdividedSheet(L.tileW, L.channelW + 0.016, 0.008, {
        segX: 10,
        segY: 6,
        pleatAmp: 0.006,
        pleatCount: 2,
        centered: true
    });
    lavaSheetGeo.rotateX(-Math.PI * 0.5);
    const lavaSurface = markNamedPart(makeMesh('water_surface', lavaSheetGeo, matLavaFlow, false));
    lavaSurface.position.set(0, -L.lavaDrop + 0.004, 0);
    animGroup.add(lavaSurface);

    // 2. Secondary Architectural Masonry: Curbs, flagstones, flank buttresses, sluice niches & crust rafts
    const curbXs = [-0.62, 0.0, 0.62];
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.056, 0.12, 0.012, 1, 2.5));
    const curbCenterMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const curbZ = sgn * (L.channelW * 0.5 + 0.07);
        for (let i = 0; i < curbXs.length; i++) {
            const curb = makeMesh(`curb_stone_${tag}_${i + 1}`, curbGeo, matObsidian);
            const jitterY = (rand() - 0.5) * 0.006;
            curb.position.set(curbXs[i], 0.020 + jitterY, curbZ);
            curb.rotation.z = (rand() - 0.5) * 0.025;
            animGroup.add(curb);
            if (i === 1) curbCenterMeshes[tag] = curb;
        }
    }
    curbGeo.dispose();

    const paverD = Math.max(0.12, L.bankD - 0.16);
    const paverGeo = makeRoundedBox(0.46, 0.018, paverD, 0.008, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const paverZ = sgn * (L.tileD * 0.5 - paverD * 0.5 - 0.045);
        for (const [idx, px] of [[-0.44, 1], [0.44, 2]].entries()) {
            const paver = makeMesh(`paver_slab_${tag}_${idx + 1}`, paverGeo, matObsidian);
            paver.position.set(px[0], 0.006, paverZ);
            animGroup.add(paver);
        }
    }
    paverGeo.dispose();

    const buttressPts = [[-0.08, 0.0], [0.08, 0.0], [0.06, -L.totalH * 0.88], [-0.08, -L.totalH * 0.88]];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.16, 0.012, { axis: 'x', cornerRadius: 0.010 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        for (const [bTag, bx] of [['l', -0.66], ['r', 0.66]]) {
            const buttress = makeMesh(`buttress_${tag}_${bTag}`, buttressGeo, matObsidian);
            buttress.position.set(bx, -0.02, sgn * (L.tileD * 0.5 - 0.04));
            if (sgn < 0) buttress.rotation.y = Math.PI;
            animGroup.add(buttress);
        }

        const sluice = makeMesh(
            `drain_sluice_${tag}`,
            makeRecessedPanel(0.42, Math.min(0.24, bankWallH), 0.08, 0.045, 0.045, 0.008, { upAxis: sgn > 0 ? '+z' : '-z' }),
            matObsidian
        );
        sluice.position.set(0, -L.deckThick - bankWallH * 0.5, sgn * (L.tileD * 0.5 - 0.02));
        animGroup.add(sluice);
    }
    buttressGeo.dispose();

    const raftConfigs = [
        { name: 'magma_raft_1', x: -0.34, z: 0.14, r: 0.14, sx: 1.45, sy: 0.28, sz: 0.92, rotY: 0.35 },
        { name: 'magma_raft_2', x: 0.42, z: -0.16, r: 0.12, sx: 1.35, sy: 0.26, sz: 0.88, rotY: -0.48 }
    ];
    for (let i = 0; i < raftConfigs.length; i++) {
        const cfg = raftConfigs[i];
        const rGeo = makeFaceted(makeSmoothBlob(cfg.r, {
            wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.4,
            scaleX: cfg.sx, scaleY: cfg.sy, scaleZ: cfg.sz, seed: 70 + i * 19
        }));
        const raft = makeMesh(cfg.name, rGeo, matObsidian);
        raft.position.set(cfg.x, -L.lavaDrop - 0.004, cfg.z);
        raft.rotation.y = cfg.rotY;
        animGroup.add(raft);
    }

    // 3. Structure Knob 1: Forged iron cross-grate & catwalk bars
    if (hasIronGrate) {
        const beamXs = [-0.54, 0.0, 0.54];
        const beamSpanZ = L.channelW + 0.14;
        const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.044, beamSpanZ, 0.008, 1, 2.6));
        const anchorGeo = makeRoundedBox(0.14, 0.028, 0.12, 0.006, 1, 2.6);
        const rBolt = 0.016;
        const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.022, 6);

        for (let i = 0; i < beamXs.length; i++) {
            const bx = beamXs[i];
            const beam = markNamedPart(makeMesh(`grate_beam_${i + 1}`, beamGeo, matIron));
            beam.position.set(bx, -0.026, 0);
            animGroup.add(beam);

            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'f' : 'b';
                const anchor = makeMesh(`grate_anchor_${tag}_${i + 1}`, anchorGeo, matIron);
                anchor.position.set(bx, 0.006, sgn * (L.channelW * 0.5 + 0.04));
                animGroup.add(anchor);
            }
        }

        const railLenX = 1.24;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railLenX, 0.026, 0.056, 0.006, 1, 2.6));
        for (const [rTag, rz] of [['l', -L.channelW * 0.24], ['r', L.channelW * 0.24]]) {
            const rail = markNamedPart(makeMesh(`grate_walk_rail_${rTag}`, railGeo, matIron));
            rail.position.set(0, 0.008, rz);
            animGroup.add(rail);
        }

        const boltCoords = [
            [-0.54, -L.channelW * 0.24], [0.54, -L.channelW * 0.24],
            [-0.54, L.channelW * 0.24], [0.54, L.channelW * 0.24]
        ];
        for (let i = 0; i < boltCoords.length; i++) {
            const bolt = makeMesh(`grate_rivet_${i + 1}`, boltGeo, matBrass);
            bolt.position.set(boltCoords[i][0], 0.024, boltCoords[i][1]);
            animGroup.add(bolt);
        }

        beamGeo.dispose();
        anchorGeo.dispose();
        railGeo.dispose();
        boltGeo.dispose();
    }

    // 4. Structure Knob 2: Carved obsidian rune bollards & volcanic glyph plaques
    if (hasCurbRunes) {
        const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.18, 0.15, 0.014, 1, 2.5, 0.86));
        const capGeo = makeFaceted(new THREE.ConeGeometry(0.088, 0.064, 4));
        capGeo.rotateY(Math.PI * 0.25);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.032, 0));

        let bIdx = 0;
        for (const sgn of [-1, 1]) {
            const zTag = sgn > 0 ? 'f' : 'b';
            const bz = sgn * Math.min(L.tileD * 0.5 - 0.12, L.channelW * 0.5 + L.bankD * 0.56);
            for (const [xTag, bx] of [['l', -0.82], ['r', 0.82]]) {
                bIdx += 1;
                const bollard = markNamedPart(makeMesh(`rune_bollard_${zTag}_${xTag}`, bollardGeo, matObsidian));
                bollard.position.set(bx, 0.082, bz);
                animGroup.add(bollard);

                const cap = makeMesh(`bollard_cap_${bIdx}`, capGeo, matBrass);
                cap.position.set(bx, 0.194, bz);
                animGroup.add(cap);

                const ember = makeMesh(`bollard_ember_${bIdx}`, emberGeo, matEmberCore, false);
                ember.position.set(bx, 0.105, bz - sgn * 0.068);
                animGroup.add(ember);
            }
        }
        bollardGeo.dispose();
        capGeo.dispose();
        emberGeo.dispose();

        if (curbCenterMeshes.f) {
            mountSurfaceDecal('rune_decal_front', curbCenterMeshes.f, runeDecalMat, [0.16, 0.042], {
                face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        }
        if (curbCenterMeshes.b) {
            mountSurfaceDecal('rune_decal_back', curbCenterMeshes.b, runeDecalMat, [0.16, 0.042], {
                face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        }
    }

    // 5. Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    const bankCenterAbsZ = L.tileD * 0.5 - L.bankD * 0.5;
    addCollider({
        name: 'col_bank_front',
        type: 'box',
        parentNode: animGroup,
        center: [0, -L.troughD * 0.5, bankCenterAbsZ],
        halfExtents: [1.0, L.troughD * 0.5, L.bankD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_bank_back',
        type: 'box',
        parentNode: animGroup,
        center: [0, -L.troughD * 0.5, -bankCenterAbsZ],
        halfExtents: [1.0, L.troughD * 0.5, L.bankD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_channel_bed',
        type: 'box',
        parentNode: animGroup,
        center: [0, -L.troughD - L.baseThick * 0.5, 0],
        halfExtents: [1.0, L.baseThick * 0.5, L.tileD * 0.5],
        layer: 'terrain'
    });
    if (hasIronGrate) {
        addCollider({
            name: 'col_grate_bridge',
            type: 'box',
            parentNode: animGroup,
            center: [0, -0.01, 0],
            halfExtents: [0.62, 0.03, L.channelW * 0.5],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}