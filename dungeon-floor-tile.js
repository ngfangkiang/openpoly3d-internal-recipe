// Asset: dungeon_floor_tile | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m x 2.0m dungeon flagstone floor tile (top-center y=0, grid-locked)

export const meta = {
    id: 'dungeon_floor_tile',
    name: 'Dungeon Floor Tile',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_floor'],
    sceneTags: ['dungeon', 'floor', 'tile', 'modular', 'flagstone', 'grate', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'mossy_ruin', 'obsidian_vault'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        centerFeature: { type: 'select', group: 'structure', default: 'iron_grate', options: ['iron_grate', 'arcane_seal', 'solid_flagstone'] },
        hasCornerBrackets: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Drain Tile',
            values: { colorway: 'crypt_slate', accentColor: '', slabThickness: 0.24, centerFeature: 'iron_grate', hasCornerBrackets: true, nightMode: false }
        },
        compact_min: {
            label: 'Bare Flagstone Tile',
            values: { colorway: 'crypt_slate', accentColor: '', slabThickness: 0.18, centerFeature: 'solid_flagstone', hasCornerBrackets: false, nightMode: false }
        },
        grand_max: {
            label: 'Sandstone Arcane Seal',
            values: { colorway: 'sandstone_keep', accentColor: '', slabThickness: 0.32, centerFeature: 'arcane_seal', hasCornerBrackets: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Obsidian Rune',
            values: { colorway: 'obsidian_vault', accentColor: '#00E5FF', slabThickness: 0.26, centerFeature: 'arcane_seal', hasCornerBrackets: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Sewer Grate',
            values: { colorway: 'mossy_ruin', accentColor: '#3FB950', slabThickness: 0.28, centerFeature: 'iron_grate', hasCornerBrackets: false, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_arch_wall', 'dungeon_corner_pillar', 'dungeon_stone_stairs', 'dungeon_wall_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'mossy_ruin', 'obsidian_vault'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.18, 0.32, 0.24);
    const centerFeature = pick(options.centerFeature, ['iron_grate', 'arcane_seal', 'solid_flagstone'], 'iron_grate');
    const hasCornerBrackets = options.hasCornerBrackets !== undefined ? Boolean(options.hasCornerBrackets) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, centerFeature, hasCornerBrackets, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: {
            stone: '#6B7482', stoneAlt: '#5C6472', mortar: '#3F4550',
            iron: '#343A44', brass: '#C89B4B', sump: '#1E2730', glow: '#FF9E2C', moss: '#4C664A'
        },
        sandstone_keep: {
            stone: '#C6AA80', stoneAlt: '#B4966B', mortar: '#7D6648',
            iron: '#3D414A', brass: '#D4A24C', sump: '#2A2520', glow: '#FF9E2C', moss: '#6E7A48'
        },
        mossy_ruin: {
            stone: '#627067', stoneAlt: '#536158', mortar: '#3A443E',
            iron: '#2F353C', brass: '#B69554', sump: '#1B2B24', glow: '#3FB950', moss: '#3F7A48'
        },
        obsidian_vault: {
            stone: '#424754', stoneAlt: '#363A46', mortar: '#252832',
            iron: '#2B303A', brass: '#D0A452', sump: '#161B24', glow: '#00E5FF', moss: '#38545A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabH: slabThickness,
        mortarTopY: -0.018,
        plinthH: 0.038,
        stoneH: 0.044,
        stoneY: -0.020,
        cornerSize: 0.56,
        cornerOffset: 0.70,
        baySize: 0.76,
        grateSize: 0.62,
        rSeal: 0.37,
        rSealRing: 0.29,
        rKeystone: 0.16,
        smooth: roleProfile.smoothness || 2.45
    });

    const aoRange = [-L.slabH, 0.02];

    const matStone = makeMat('mat_tile_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, aoYRange: aoRange
    });
    const matStoneAlt = makeMat('mat_tile_stone_alt', 'stone_mineral', {
        color: pal.stoneAlt, roughness: 0.89, metalness: 0.02, aoYRange: aoRange
    });
    const matMortar = makeMat('mat_tile_mortar', 'stone_mineral', {
        color: pal.mortar, roughness: 0.92, metalness: 0.01, aoYRange: aoRange
    });
    const matIron = makeMat('mat_tile_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tile_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matSump = makeMat('mat_tile_sump', 'glass_clear', {
        color: pal.sump, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.28 : 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.28, nightUseAccent: true
    });
    const matGlow = makeMat('mat_tile_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matMoss = makeMat('mat_tile_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.90, metalness: 0.01, aoYRange: aoRange
    });

    const makeOctagonPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i + 0.5) * (Math.PI / 4);
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    let matSealDecal = null;
    if (centerFeature === 'arcane_seal') {
        matSealDecal = makeCanvasDecal('mat_tile_seal_decal', (ctx, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            const r = w * 0.44;
            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = glowHex;
            ctx.lineWidth = w * 0.024;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();

            ctx.lineWidth = w * 0.014;
            ctx.beginPath();
            ctx.arc(cx, cy, r * 0.74, 0, Math.PI * 2);
            ctx.stroke();

            for (let i = 0; i < 8; i++) {
                const a0 = (i * Math.PI) / 4;
                const a1 = ((i + 3) * Math.PI) / 4;
                ctx.beginPath();
                ctx.moveTo(cx + Math.cos(a0) * r * 0.72, cy + Math.sin(a0) * r * 0.72);
                ctx.lineTo(cx + Math.cos(a1) * r * 0.72, cy + Math.sin(a1) * r * 0.72);
                ctx.stroke();
            }

            ctx.fillStyle = pal.brass;
            ctx.beginPath();
            ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = glowHex;
            ctx.beginPath();
            ctx.arc(cx, cy, r * 0.08, 0, Math.PI * 2);
            ctx.fill();
        }, {
            size: 512, clipCircle: true, roughness: 0.34, metalness: 0.18,
            emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
    } else if (centerFeature === 'solid_flagstone') {
        matSealDecal = makeCanvasDecal('mat_tile_keystone_decal', (ctx, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            const r = w * 0.42;
            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = pal.mortar;
            ctx.lineWidth = w * 0.032;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();

            ctx.beginPath();
            for (let i = 0; i < 4; i++) {
                const a = (i * Math.PI) / 2;
                ctx.moveTo(cx + Math.cos(a) * r * 0.28, cy + Math.sin(a) * r * 0.28);
                ctx.lineTo(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92);
            }
            ctx.stroke();

            ctx.fillStyle = pal.brass;
            ctx.beginPath();
            ctx.arc(cx, cy, r * 0.20, 0, Math.PI * 2);
            ctx.fill();
        }, { size: 256, clipCircle: true, roughness: 0.78, metalness: 0.12 });
    }

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tile_stone) matByName.mat_tile_stone.color.set(p.stone);
        if (matByName.mat_tile_stone_alt) matByName.mat_tile_stone_alt.color.set(p.stoneAlt);
        if (matByName.mat_tile_mortar) matByName.mat_tile_mortar.color.set(p.mortar);
        if (matByName.mat_tile_iron) matByName.mat_tile_iron.color.set(p.iron);
        if (matByName.mat_tile_brass) matByName.mat_tile_brass.color.set(p.brass);
        if (matByName.mat_tile_moss) matByName.mat_tile_moss.color.set(p.moss);
        if (matByName.mat_tile_sump) {
            matByName.mat_tile_sump.color.set(p.sump);
            setDayEmissive(matByName.mat_tile_sump, g, 0.04);
            setNightEmissive(matByName.mat_tile_sump, g, 0.28);
        }
        if (matByName.mat_tile_glow) {
            matByName.mat_tile_glow.color.set(g);
            setDayEmissive(matByName.mat_tile_glow, g, 0.35);
            setNightEmissive(matByName.mat_tile_glow, g, 1.55);
        }
        if (matByName.mat_tile_seal_decal) {
            setDayEmissive(matByName.mat_tile_seal_decal, g, 0.25);
            setNightEmissive(matByName.mat_tile_seal_decal, g, 1.35);
        }
    });

    // 1. Primary 2.000m x 2.000m flush mortar sub-base (flat X & Z mating faces)
    const subH = L.slabH - 0.048;
    const subbaseGeo = makeRoundedBox(L.tileW, subH, L.tileD, 0.008, {
        segments: 1, smoothness: 2.5, flatAxes: ['x', 'z']
    });
    const subbase = markNamedPart(makeMesh('tile_mortar_subbase', subbaseGeo, matMortar));
    subbase.position.set(0, L.mortarTopY - subH * 0.5, 0);
    animGroup.add(subbase);
    subbaseGeo.dispose();

    // Underside stepped footing plinth (inset 0.03m so zero coplanar faces)
    const plinthGeo = makeRoundedBox(L.tileW - 0.06, L.plinthH, L.tileD - 0.06, 0.012, 1, 2.5);
    const plinth = markNamedPart(makeMesh('tile_under_plinth', plinthGeo, matStoneAlt));
    plinth.position.set(0, -L.slabH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    // 2. Perimeter Flagstones (4 corners + 8 asymmetric side stones, strictly inboard |x|,|z| <= 0.985m)
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerSize, L.stoneH, L.cornerSize, 0.016, 2, L.smooth));
    const cornerSigns = [[-1, -1, 'nw'], [1, -1, 'ne'], [-1, 1, 'sw'], [1, 1, 'se']];
    for (let i = 0; i < cornerSigns.length; i++) {
        const [sx, sz, tag] = cornerSigns[i];
        const mat = i % 2 === 0 ? matStone : matStoneAlt;
        const stone = markNamedPart(makeMesh(`flagstone_corner_${tag}`, cornerGeo, mat));
        const dy = (rand() - 0.5) * 0.003;
        stone.position.set(sx * L.cornerOffset, L.stoneY + dy, sz * L.cornerOffset);
        stone.rotation.set((rand() - 0.5) * 0.012, 0, (rand() - 0.5) * 0.012);
        animGroup.add(stone);
    }
    cornerGeo.dispose();

    const sideWideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44, L.stoneH, 0.56, 0.015, 2, L.smooth));
    const sideNarrowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, L.stoneH, 0.56, 0.015, 2, L.smooth));
    const sideSpecs = [
        { name: 'flagstone_n_1', x: -0.182, z: -L.cornerOffset, rotY: 0, wide: true, alt: true },
        { name: 'flagstone_n_2', x: 0.224, z: -L.cornerOffset, rotY: 0, wide: false, alt: false },
        { name: 'flagstone_s_1', x: 0.182, z: L.cornerOffset, rotY: 0, wide: true, alt: false },
        { name: 'flagstone_s_2', x: -0.224, z: L.cornerOffset, rotY: 0, wide: false, alt: true },
        { name: 'flagstone_w_1', x: -L.cornerOffset, z: 0.182, rotY: Math.PI * 0.5, wide: true, alt: false },
        { name: 'flagstone_w_2', x: -L.cornerOffset, z: -0.224, rotY: Math.PI * 0.5, wide: false, alt: true },
        { name: 'flagstone_e_1', x: L.cornerOffset, z: -0.182, rotY: Math.PI * 0.5, wide: true, alt: true },
        { name: 'flagstone_e_2', x: L.cornerOffset, z: 0.224, rotY: Math.PI * 0.5, wide: false, alt: false }
    ];
    for (const s of sideSpecs) {
        const mesh = makeMesh(s.name, s.wide ? sideWideGeo : sideNarrowGeo, s.alt ? matStoneAlt : matStone);
        const dy = (rand() - 0.5) * 0.003;
        mesh.position.set(s.x, L.stoneY + dy, s.z);
        mesh.rotation.set((rand() - 0.5) * 0.010, s.rotY, (rand() - 0.5) * 0.010);
        animGroup.add(mesh);
    }
    sideWideGeo.dispose();
    sideNarrowGeo.dispose();

    // 3. Center Feature Bay (0.80m x 0.80m interior)
    if (centerFeature === 'iron_grate') {
        const drainFrameGeo = makeRecessedPanel(L.baySize, 0.072, L.baySize, 0.085, 0.052, 0.010, { upAxis: '+y' });
        const drainFrame = markNamedPart(makeMesh('drain_stone_curb', drainFrameGeo, matStoneAlt));
        drainFrame.position.set(0, -0.034, 0);
        animGroup.add(drainFrame);
        drainFrameGeo.dispose();

        const sumpGeo = makeRoundedBox(0.56, 0.012, 0.56, 0.004, 1, 2.4);
        const sump = markNamedPart(makeMesh('drain_sump_water', sumpGeo, matSump, false));
        sump.position.set(0, -0.046, 0);
        animGroup.add(sump);
        sumpGeo.dispose();

        const grateCollarGeo = bakeConvexEdgeHighlight(
            makeRecessedPanel(L.grateSize, 0.026, L.grateSize, 0.044, 0.026, 0.006, { upAxis: '+y', omitBack: true })
        );
        const grateCollar = markNamedPart(makeMesh('drain_iron_collar', grateCollarGeo, matIron));
        grateCollar.position.set(0, -0.009, 0);
        animGroup.add(grateCollar);
        grateCollarGeo.dispose();

        const barZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.020, 0.54, 0.005, 1, 2.6));
        const barXs = [-0.20, -0.10, 0.0, 0.10, 0.20];
        for (let i = 0; i < barXs.length; i++) {
            const bar = makeMesh(`drain_grate_bar_${i + 1}`, barZGeo, matIron);
            bar.position.set(barXs[i], -0.007, 0);
            animGroup.add(bar);
        }
        barZGeo.dispose();

        const crossXGeo = makeRoundedBox(0.54, 0.014, 0.024, 0.004, 1, 2.6);
        for (const [ci, cz] of [[1, -0.14], [2, 0.14]]) {
            const cross = makeMesh(`drain_grate_cross_${ci}`, crossXGeo, matIron);
            cross.position.set(0, -0.015, cz);
            animGroup.add(cross);
        }
        crossXGeo.dispose();

        const boltGeo = new THREE.CylinderGeometry(0.018, 0.021, 0.014, 6);
        for (const [sx, sz, tag] of cornerSigns) {
            const bolt = makeMesh(`drain_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * 0.285, 0.006, sz * 0.285);
            animGroup.add(bolt);
        }
        boltGeo.dispose();
    } else if (centerFeature === 'arcane_seal') {
        const sealGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(makeOctagonPts(L.rSeal), 0.048, 0.008, { axis: 'y', cornerRadius: 0.010 })
        );
        const sealPlinth = markNamedPart(makeMesh('arcane_seal_plinth', sealGeo, matStoneAlt));
        sealPlinth.position.set(0, -0.022, 0);
        animGroup.add(sealPlinth);
        sealGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(L.rSealRing, 0.014, 8, 24);
        const brassRing = markNamedPart(makeMesh('arcane_seal_ring', ringGeo, matBrass));
        brassRing.rotation.x = Math.PI * 0.5;
        brassRing.position.set(0, 0.004, 0);
        animGroup.add(brassRing);
        ringGeo.dispose();

        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.022, 0.095, 0.006, 1, 2.5));
        const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.028, 0));
        const cardinals = [[0, -1, 0, 'n'], [1, 0, Math.PI * 0.5, 'e'], [0, 1, Math.PI, 's'], [-1, 0, -Math.PI * 0.5, 'w']];
        for (const [dx, dz, ry, tag] of cardinals) {
            const lug = makeMesh(`arcane_lug_${tag}`, lugGeo, matIron);
            lug.position.set(dx * 0.31, -0.002, dz * 0.31);
            lug.rotation.y = ry;
            animGroup.add(lug);

            const gem = makeMesh(`arcane_crystal_${tag}`, crystalGeo, matGlow, false);
            gem.position.set(dx * 0.31, 0.012, dz * 0.31);
            gem.scale.set(1.0, 0.72, 1.0);
            animGroup.add(gem);
        }
        lugGeo.dispose();
        crystalGeo.dispose();

        if (matSealDecal) {
            mountSurfaceDecal('arcane_seal_decal', sealPlinth, matSealDecal, [0.50, 0.50], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        }
    } else {
        const innerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.365, L.stoneH, 0.365, 0.014, 2, L.smooth));
        for (let i = 0; i < cornerSigns.length; i++) {
            const [sx, sz, tag] = cornerSigns[i];
            const inner = makeMesh(`flagstone_center_${tag}`, innerGeo, i % 2 === 0 ? matStoneAlt : matStone);
            inner.position.set(sx * 0.195, L.stoneY + (rand() - 0.5) * 0.002, sz * 0.195);
            animGroup.add(inner);
        }
        innerGeo.dispose();

        const keyGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(makeOctagonPts(L.rKeystone), 0.048, 0.007, { axis: 'y', cornerRadius: 0.008 })
        );
        const keystone = markNamedPart(makeMesh('flagstone_keystone', keyGeo, matStone));
        keystone.position.set(0, -0.020, 0);
        animGroup.add(keystone);
        keyGeo.dispose();

        const inlayGeo = makeRoundedBox(0.088, 0.046, 0.088, 0.008, 1, 2.5);
        for (const [sx, sz, tag] of cornerSigns) {
            const inlay = makeMesh(`flagstone_inlay_${tag}`, inlayGeo, matStoneAlt);
            inlay.position.set(sx * 0.39, -0.021, sz * 0.39);
            inlay.rotation.y = Math.PI * 0.25;
            animGroup.add(inlay);
        }
        inlayGeo.dispose();

        if (matSealDecal) {
            mountSurfaceDecal('keystone_crest_decal', keystone, matSealDecal, [0.22, 0.22], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        }
    }

    // 4. Forged Corner Clasp Brackets + Chunky Rivets (Structure Knob, strictly inside ±0.98m)
    if (hasCornerBrackets) {
        const lPts = [[-0.08, -0.08], [0.08, -0.08], [0.08, -0.02], [-0.02, -0.02], [-0.02, 0.08], [-0.08, 0.08]];
        const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lPts, 0.016, 0.004, { axis: 'y', cornerRadius: 0.006 }));
        const rivetGeo = new THREE.CylinderGeometry(0.015, 0.018, 0.012, 6);
        const bracketDefs = [
            { tag: 'nw', x: -0.84, z: -0.84, ry: 0, rx1: -0.89, rz1: -0.79, rx2: -0.79, rz2: -0.89 },
            { tag: 'ne', x: 0.84, z: -0.84, ry: -Math.PI * 0.5, rx1: 0.89, rz1: -0.79, rx2: 0.79, rz2: -0.89 },
            { tag: 'se', x: 0.84, z: 0.84, ry: Math.PI, rx1: 0.89, rz1: 0.79, rx2: 0.79, rz2: 0.89 },
            { tag: 'sw', x: -0.84, z: 0.84, ry: Math.PI * 0.5, rx1: -0.89, rz1: 0.79, rx2: -0.79, rz2: 0.89 }
        ];
        for (const b of bracketDefs) {
            const br = makeMesh(`corner_bracket_${b.tag}`, bracketGeo, matIron);
            br.position.set(b.x, 0.001, b.z);
            br.rotation.y = b.ry;
            animGroup.add(br);

            const r1 = makeMesh(`corner_rivet_${b.tag}_a`, rivetGeo, matBrass);
            r1.position.set(b.rx1, 0.010, b.rz1);
            const r2 = makeMesh(`corner_rivet_${b.tag}_b`, rivetGeo, matBrass);
            r2.position.set(b.rx2, 0.010, b.rz2);
            animGroup.add(r1, r2);
        }
        bracketGeo.dispose();
        rivetGeo.dispose();
    }

    // 5. Tertiary Mortar Joint Pebbles / Moss Accents (anti-tiling tactile detail)
    const pebbleSpots = [
        [-0.41, -0.68, 0.036, 0.014, 0.028],
        [0.41, 0.64, 0.032, 0.012, 0.026],
        [-0.66, 0.41, 0.034, 0.013, 0.024],
        [0.68, -0.41, 0.030, 0.012, 0.025]
    ];
    for (let i = 0; i < pebbleSpots.length; i++) {
        const [px, pz, sx, sy, sz] = pebbleSpots[i];
        const pGeo = makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + i * 17 });
        const pMat = colorway === 'mossy_ruin' ? matMoss : matStoneAlt;
        const pebble = makeMesh(`mortar_detail_${i + 1}`, pGeo, pMat);
        pebble.position.set(px, -0.014, pz);
        pebble.rotation.y = rand() * Math.PI;
        animGroup.add(pebble);
        pGeo.dispose();
    }

    // 6. Modular 2m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_floor_tile', type: 'box', parentNode: animGroup, layer: 'architecture' });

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