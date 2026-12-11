// Asset: crumbling_scarlet_rot_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Crumbling gothic stone arch bridge overgrown with creeping scarlet rot tendrils, fungal shelves, and glowing spore pods.
// Strictly 6.0m modular grid-locked span with flat Z mating seams, recessed spandrel reliefs, and asymmetric fractured parapets.

export const meta = {
    id: 'crumbling_scarlet_rot_bridge',
    name: 'Crumbling Scarlet Rot Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_span', 'tiling_surface'],
    sceneTags: ['bridge', 'ruin', 'scarlet_rot', 'dark_fantasy', 'gothic', 'crumbling', 'fungal', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_blight', options: ['crimson_blight', 'ashen_caelid', 'ochre_decay'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.65, step: 0.05 },
        parapetStyle: { type: 'select', group: 'structure', default: 'broken_battlement', options: ['broken_battlement', 'crumbled_posts', 'collapsed_rim'] },
        hasRotGrowth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crimson Rot Span', values: { colorway: 'crimson_blight', accentColor: '', archHeight: 1.25, parapetStyle: 'broken_battlement', hasRotGrowth: true, nightMode: false } },
        compact_min: { label: 'Collapsed Low Span', values: { colorway: 'ashen_caelid', accentColor: '', archHeight: 0.95, parapetStyle: 'collapsed_rim', hasRotGrowth: false, nightMode: false } },
        grand_max: { label: 'High Blighted Arch', values: { colorway: 'crimson_blight', accentColor: '', archHeight: 1.65, parapetStyle: 'broken_battlement', hasRotGrowth: true, nightMode: false } },
        night_or_state: { label: 'Nocturnal Spore Glow', values: { colorway: 'crimson_blight', accentColor: '#FF3B6B', archHeight: 1.35, parapetStyle: 'crumbled_posts', hasRotGrowth: true, nightMode: true } },
        alt_silhouette: { label: 'Ochre Ruined Posts', values: { colorway: 'ochre_decay', accentColor: '#FF9E2C', archHeight: 1.15, parapetStyle: 'crumbled_posts', hasRotGrowth: false, nightMode: false } }
    },
    relatedAssets: ['scarlet_rot_monolith_gate', 'blighted_stone_aqueduct', 'rot_bloom_swamp_shrine', 'crumbling_gothic_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeSmoothBlob, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_blight', 'ashen_caelid', 'ochre_decay'], 'crimson_blight');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.95, 1.65, 1.25);
    const parapetStyle = pick(options.parapetStyle, ['broken_battlement', 'crumbled_posts', 'collapsed_rim'], 'broken_battlement');
    const hasRotGrowth = options.hasRotGrowth !== undefined ? Boolean(options.hasRotGrowth) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, parapetStyle, hasRotGrowth, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_blight: {
            stone: '#6B6364', trim: '#4A4347', rot: '#A8323E', rotShelf: '#C84B47',
            iron: '#363940', brass: '#B88A44', glow: '#FF3B6B', stain: '#8F2434'
        },
        ashen_caelid: {
            stone: '#736D68', trim: '#4F4A46', rot: '#993D35', rotShelf: '#BF5E44',
            iron: '#3B3E44', brass: '#A68049', glow: '#FF5E4D', stain: '#7D2E28'
        },
        ochre_decay: {
            stone: '#7D715E', trim: '#544A3C', rot: '#B04A2E', rotShelf: '#D1703F',
            iron: '#3E3A36', brass: '#C79646', glow: '#FF9E2C', stain: '#8C3B22'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_blight;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        roadW: 3.80,
        curbW: 0.56,
        deckH: 0.24,
        curbStepH: 0.16,
        archH: archHeight,
        deckBotY: archHeight - 0.04,
        deckTopY: archHeight + 0.20,
        curbTopY: archHeight + 0.36,
        pierD: 1.12,
        pierW: 4.78,
        archW: 4.70,
        archSpanHalfZ: 1.98,
        smooth: roleProfile.smoothness || 2.35
    });

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matRot = makeMat('mat_rot_flesh', 'organic_skin', {
        color: pal.rot, roughness: 0.44, metalness: 0.05,
        microTexture: true, microKind: 'bark', aoMode: 'warm'
    });
    const matRotShelf = makeMat('mat_rot_shelf', 'cloth_accent', {
        color: pal.rotShelf, roughness: 0.50, metalness: 0.04,
        microTexture: true, microKind: 'leather', aoMode: 'warm'
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSpore = makeMat('mat_rot_spore', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDeckDecal = makeCanvasDecal('mat_deck_rot_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(28, 22, 24, 0.72)';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        const fissures = [
            [[0.46, 0.06], [0.52, 0.24], [0.40, 0.42], [0.55, 0.64], [0.48, 0.86], [0.54, 0.95]],
            [[0.52, 0.24], [0.74, 0.34], [0.84, 0.46]],
            [[0.40, 0.42], [0.22, 0.52], [0.16, 0.66]],
            [[0.55, 0.64], [0.76, 0.72], [0.85, 0.82]]
        ];
        for (const pts of fissures) {
            ctx.beginPath();
            pts.forEach(([u, v], idx) => {
                if (idx === 0) ctx.moveTo(u * w, v * h);
                else ctx.lineTo(u * w, v * h);
            });
            ctx.stroke();
        }
        ctx.fillStyle = pal.stain;
        ctx.globalAlpha = 0.58;
        const blotches = [
            [0.50, 0.26, 0.11], [0.42, 0.45, 0.14], [0.57, 0.66, 0.12],
            [0.24, 0.54, 0.08], [0.75, 0.38, 0.09], [0.48, 0.84, 0.09]
        ];
        for (const [u, v, rad] of blotches) {
            const grad = ctx.createRadialGradient(u * w, v * h, rad * w * 0.15, u * w, v * h, rad * w);
            grad.addColorStop(0, pal.stain);
            grad.addColorStop(1, 'rgba(143, 36, 52, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(u * w, v * h, rad * w, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 0.82;
        ctx.fillStyle = pal.rotShelf;
        for (let i = 0; i < 18; i++) {
            const ang = i * 2.399;
            const su = 0.5 + Math.cos(ang) * (0.06 + (i % 5) * 0.065);
            const sv = 0.14 + (i / 18) * 0.72;
            ctx.beginPath();
            ctx.arc(su * w, sv * h, 4 + (i % 3) * 3, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 512, roughness: 0.86, metalness: 0.02, transparent: true, polygonOffset: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_blight;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_rot_flesh) matByName.mat_rot_flesh.color.set(p.rot);
        if (matByName.mat_rot_shelf) matByName.mat_rot_shelf.color.set(p.rotShelf);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_rot_spore) {
            matByName.mat_rot_spore.color.set(g);
            setDayEmissive(matByName.mat_rot_spore, g, 0.28);
            setNightEmissive(matByName.mat_rot_spore, g, 1.55);
        }
    });

    // 1. Primary Structural Piers (z = ±3.0m flush seams via flatAxes: ['z'])
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.archH, L.pierD, 0.028, { segments: 2, smoothness: L.smooth, flatAxes: ['z'] }));
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.24, 0.26, L.pierD + 0.14, 0.026, { segments: 2, smoothness: L.smooth, flatAxes: ['z'] }));

    const pierNorth = markNamedPart(makeMesh('bridge_pier_north', pierGeo, matStone));
    pierNorth.position.set(0, L.archH * 0.5, -L.halfSnap + L.pierD * 0.5);
    animGroup.add(pierNorth);

    const pierSouth = markNamedPart(makeMesh('bridge_pier_south', pierGeo, matStone));
    pierSouth.position.set(0, L.archH * 0.5, L.halfSnap - L.pierD * 0.5);
    animGroup.add(pierSouth);

    const footN = makeMesh('bridge_footing_north', footingGeo, matTrim);
    footN.position.set(0, 0.13, -L.halfSnap + (L.pierD + 0.14) * 0.5);
    animGroup.add(footN);

    const footS = makeMesh('bridge_footing_south', footingGeo, matTrim);
    footS.position.set(0, 0.13, L.halfSnap - (L.pierD + 0.14) * 0.5);
    animGroup.add(footS);
    pierGeo.dispose();
    footingGeo.dispose();

    // 2. Sculpted Pointed Gothic Vault Arch Span (inset on X from piers to prevent coplanar faces)
    const archTopY = L.archH;
    const archCrownUnderY = Math.max(0.56, L.archH - 0.30);
    const archSpringY = Math.max(0.24, archCrownUnderY * 0.42);
    const spanZ = L.archSpanHalfZ;
    const archPts = [
        [-spanZ, archTopY],
        [spanZ, archTopY],
        [spanZ, archSpringY],
        [spanZ * 0.86, archSpringY + (archCrownUnderY - archSpringY) * 0.44],
        [spanZ * 0.56, archSpringY + (archCrownUnderY - archSpringY) * 0.80],
        [spanZ * 0.22, archCrownUnderY - 0.04],
        [0, archCrownUnderY + 0.03],
        [-spanZ * 0.22, archCrownUnderY - 0.04],
        [-spanZ * 0.56, archSpringY + (archCrownUnderY - archSpringY) * 0.80],
        [-spanZ * 0.86, archSpringY + (archCrownUnderY - archSpringY) * 0.44],
        [-spanZ, archSpringY]
    ];
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.archW, 0.022, { axis: 'x', bevelSegments: 2, cornerRadius: 0.02 }));
    const archSpan = markNamedPart(makeMesh('bridge_vault_arch', archGeo, matStone));
    archSpan.position.set(0, 0, 0);
    animGroup.add(archSpan);

    // Voussoir Keystone & Twin Side Spandrel Reliefs
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.archW + 0.14, 0.32, 0.34, 0.024, 2, L.smooth));
    const keystone = markNamedPart(makeMesh('bridge_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, archCrownUnderY + 0.12, 0);
    animGroup.add(keystone);

    const spandrelGeo = makeRecessedPanel(0.08, 0.34, 0.62, 0.055, 0.045, 0.008, { upAxis: '+x' });
    const spandrelGeoNeg = makeRecessedPanel(0.08, 0.34, 0.62, 0.055, 0.045, 0.008, { upAxis: '-x' });
    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.22, 0.22, 0.02, 2, L.smooth));
    const pierButtressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, L.archH * 0.72, 0.44, 0.024, 2, L.smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flankX = sgn * (L.archW * 0.5 + 0.04);
        for (const sz of [-1.25, 1.25]) {
            const sp = makeMesh(`bridge_spandrel_${tag}_${sz > 0 ? 's' : 'n'}`, sgn > 0 ? spandrelGeo : spandrelGeoNeg, matTrim);
            sp.position.set(flankX, L.archH - 0.24, sz);
            animGroup.add(sp);
        }
        for (const cz of [-2.4, -1.2, 0, 1.2, 2.4]) {
            const corbel = makeMesh(`bridge_corbel_${tag}_${Math.round(cz * 10)}`, corbelGeo, matTrim);
            corbel.position.set(sgn * (L.archW * 0.5 + 0.06), L.deckBotY - 0.08, cz);
            animGroup.add(corbel);
        }
        for (const bz of [-2.44, 2.44]) {
            const buttress = makeMesh(`bridge_buttress_${tag}_${bz > 0 ? 's' : 'n'}`, pierButtressGeo, matTrim);
            buttress.position.set(sgn * (L.pierW * 0.5 + 0.08), L.archH * 0.36, bz);
            animGroup.add(buttress);
        }
    }
    spandrelGeo.dispose();
    spandrelGeoNeg.dispose();
    corbelGeo.dispose();
    pierButtressGeo.dispose();

    // 3. Main Bridge Deck Slab, Overhanging Curbs, Flagstones & Expansion Joints
    const roadDeck = markNamedPart(makeMesh('bridge_road_deck', makeRoundedBox(L.roadW, L.deckH, L.snap, 0.018, { segments: 2, smoothness: L.smooth, flatAxes: ['z'] }), matStone));
    roadDeck.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    mountSurfaceDecal('deck_rot_fissure_decal', roadDeck, matDeckDecal, [1.95, 4.4], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const curbH = L.deckH + L.curbStepH;
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, curbH, L.snap, 0.022, { segments: 2, smoothness: L.smooth, flatAxes: ['z'] }));
    const scupperGeo = makeRecessedPanel(0.28, 0.045, 0.42, 0.036, 0.032, 0.005, { upAxis: '+y' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curb = markNamedPart(makeMesh(`bridge_curb_${tag}`, curbGeo, matTrim));
        curb.position.set(sgn * (L.roadW * 0.5 + L.curbW * 0.5), L.deckBotY + curbH * 0.5, 0);
        animGroup.add(curb);

        const scupper = makeMesh(`bridge_scupper_${tag}`, scupperGeo, matIron);
        scupper.position.set(sgn * (L.roadW * 0.5 - 0.18), L.deckTopY - 0.015, sgn * 1.15);
        animGroup.add(scupper);
    }
    curbGeo.dispose();
    scupperGeo.dispose();

    // Raised outer flagstone pavers (clear of central decal zone) + iron expansion joints
    const paverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.024, 0.64, 0.008, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < 6; i++) {
            if (sgn < 0 && i === 3) continue; // deliberate missing crumbled stone
            const pz = -2.30 + i * 0.92;
            const px = sgn * (1.36 + (i % 2) * 0.08);
            const paver = makeMesh(`bridge_flagstone_${tag}_${i + 1}`, paverGeo, i % 3 === 0 ? matTrim : matStone);
            paver.position.set(px, L.deckTopY + 0.008, pz);
            paver.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.03);
            animGroup.add(paver);
        }
    }
    paverGeo.dispose();

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.08, 0.018, 0.11, 0.004, 1, 2.5));
    const rivetGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.016, 6);
    for (const jz of [-2.72, 2.72]) {
        const tag = jz < 0 ? 'n' : 's';
        const strip = markNamedPart(makeMesh(`bridge_expansion_joint_${tag}`, expJointGeo, matIron));
        strip.position.set(0, L.deckTopY + 0.009, jz);
        animGroup.add(strip);
        for (const rx of [-1.45, -0.72, 0, 0.72, 1.45]) {
            const rv = makeMesh(`bridge_joint_rivet_${tag}_${Math.round(rx * 10)}`, rivetGeo, matBrass, false);
            rv.position.set(rx, L.deckTopY + 0.019, jz);
            animGroup.add(rv);
        }
    }
    expJointGeo.dispose();
    rivetGeo.dispose();

    // 4. Parapet Architecture (Structure Knob: broken_battlement | crumbled_posts | collapsed_rim)
    const curbX = L.roadW * 0.5 + L.curbW * 0.5;
    if (parapetStyle === 'broken_battlement') {
        const wallFullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.64, 1.24, 0.022, 2, L.smooth));
        const wallChippedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.36, 0.96, 0.024, 2, L.smooth));
        const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.40, 0.11, 1.32, 0.016, 2, L.smooth));
        const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.92, 0.42, 0.024, 2, L.smooth));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50, 0.12, 0.50, 0.018, 2, L.smooth));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * curbX;
            const bays = sgn > 0
                ? [{ z: -1.72, full: true }, { z: 0.0, full: false }, { z: 1.72, full: true }]
                : [{ z: -1.72, full: false }, { z: 0.0, full: true }, { z: 1.72, full: true }];

            bays.forEach((b, idx) => {
                if (b.full) {
                    const seg = markNamedPart(makeMesh(`parapet_wall_${tag}_${idx + 1}`, wallFullGeo, matStone));
                    seg.position.set(px, L.curbTopY + 0.30, b.z);
                    animGroup.add(seg);
                    const cope = makeMesh(`parapet_coping_${tag}_${idx + 1}`, copingGeo, matTrim);
                    cope.position.set(px, L.curbTopY + 0.64, b.z);
                    animGroup.add(cope);
                } else {
                    const chip = makeMesh(`parapet_chipped_${tag}_${idx + 1}`, wallChippedGeo, matStone);
                    chip.position.set(px, L.curbTopY + 0.16, b.z + sgn * 0.08);
                    chip.rotation.set(0.04 * sgn, 0.03, -0.05 * sgn);
                    animGroup.add(chip);
                }
            });

            // Corner sentinel piers + iron brazier lanterns (asymmetric tilt on one pier)
            for (const pz of [-2.68, 2.68]) {
                const pTag = pz < 0 ? 'n' : 's';
                const tilted = (sgn < 0 && pz > 0);
                const pillar = markNamedPart(makeMesh(`parapet_pillar_${tag}_${pTag}`, pillarGeo, matTrim));
                pillar.position.set(px, L.curbTopY + 0.44, pz);
                if (tilted) pillar.rotation.set(0.05, 0.04, 0.08);
                animGroup.add(pillar);

                const cap = makeMesh(`parapet_cap_${tag}_${pTag}`, capGeo, matStone);
                cap.position.set(px, L.curbTopY + 0.92, pz);
                if (tilted) cap.rotation.set(0.05, 0.04, 0.08);
                animGroup.add(cap);

                if ((sgn > 0 && pz < 0) || (sgn < 0 && pz > 0)) {
                    const baseY = L.curbTopY + 0.98;
                    const lanternCage = markNamedPart(makeMesh(`brazier_cage_${tag}_${pTag}`, makeRoundedBox(0.24, 0.30, 0.24, 0.02, 1, 2.4), matIron));
                    lanternCage.position.set(px, baseY + 0.14, pz);
                    animGroup.add(lanternCage);

                    const emberCore = makeMesh(`brazier_ember_${tag}_${pTag}`, makeSmoothBlob(0.085, { wSeg: 8, hSeg: 6, amp: 0.14, seed: sgn * 17 + pz }), matSpore, false);
                    emberCore.position.set(px, baseY + 0.15, pz);
                    animGroup.add(emberCore);

                    const finial = makeMesh(`brazier_collar_${tag}_${pTag}`, makeRoundedBox(0.30, 0.06, 0.30, 0.012, 1, 2.4), matBrass);
                    finial.position.set(px, baseY + 0.30, pz);
                    animGroup.add(finial);
                }
            }
        }
        wallFullGeo.dispose();
        wallChippedGeo.dispose();
        copingGeo.dispose();
        pillarGeo.dispose();
        capGeo.dispose();
    } else if (parapetStyle === 'crumbled_posts') {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.72, 0.28, 0.022, 2, L.smooth));
        const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.09, 0.34, 0.014, 1, 2.5));
        const postZs = [-2.55, -0.85, 0.85, 2.55];

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * curbX;
            postZs.forEach((pz, idx) => {
                const post = markNamedPart(makeMesh(`stanchion_post_${tag}_${idx + 1}`, postGeo, matTrim));
                post.position.set(px, L.curbTopY + 0.34, pz);
                post.rotation.set((rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.08);
                animGroup.add(post);

                const cap = makeMesh(`stanchion_cap_${tag}_${idx + 1}`, postCapGeo, matStone);
                cap.position.set(px, L.curbTopY + 0.71, pz);
                animGroup.add(cap);
            });

            // Wrought-iron rail struts between posts (one bay broken/sagging for crumbling silhouette)
            for (let i = 0; i < postZs.length - 1; i++) {
                const z0 = postZs[i];
                const z1 = postZs[i + 1];
                const brokenBay = (sgn < 0 && i === 1);
                if (brokenBay) {
                    makeStrutBetween(`iron_rail_snapped_${tag}_a`, [px, L.curbTopY + 0.52, z0], [px - sgn * 0.04, L.curbTopY + 0.20, z0 + 0.62], 0.032, matIron, { embed: 0.04, radialSeg: 7, parent: animGroup });
                } else {
                    makeStrutBetween(`iron_rail_top_${tag}_${i + 1}`, [px, L.curbTopY + 0.54, z0], [px, L.curbTopY + 0.54, z1], 0.034, matIron, { embed: 0.04, radialSeg: 7, parent: animGroup });
                    makeStrutBetween(`iron_rail_mid_${tag}_${i + 1}`, [px, L.curbTopY + 0.30, z0], [px, L.curbTopY + 0.30, z1], 0.024, matBrass, { embed: 0.04, radialSeg: 6, parent: animGroup });
                }
            }
        }
        postGeo.dispose();
        postCapGeo.dispose();
    } else {
        // collapsed_rim: low jagged shattered curb stones & fallen masonry chunks
        const rimChunkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.24, 0.76, 0.022, 2, L.smooth));
        const rubbleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.16, 0.42, 0.02, 1, 2.2));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * curbX;
            for (const cz of [-2.25, -0.45, 1.85]) {
                const chunk = makeMesh(`collapsed_rim_${tag}_${Math.round(cz * 10)}`, rimChunkGeo, matStone);
                chunk.position.set(px, L.curbTopY + 0.10, cz);
                chunk.rotation.set(0.03 * sgn, 0.05, -0.04 * sgn);
                animGroup.add(chunk);
            }
            const rubble = markNamedPart(makeMesh(`fallen_rubble_${tag}`, rubbleGeo, matTrim));
            rubble.position.set(sgn * (L.roadW * 0.5 - 0.16), L.deckTopY + 0.06, sgn * 0.92);
            rubble.rotation.set(0.08, 0.42 * sgn, -0.06);
            animGroup.add(rubble);
        }
        rimChunkGeo.dispose();
        rubbleGeo.dispose();
    }

    // 5. Scarlet Rot Infestation (Structure Knob: hasRotGrowth)
    if (hasRotGrowth) {
        const segT = lodSeg(14, 10);
        const segR = lodSeg(7, 6);

        // Creeping organic tendrils climbing piers & spilling onto bridge deck
        const tendrilPaths = [
            {
                name: 'rot_tendril_left_main',
                pts: [
                    [L.pierW * 0.46, 0.08, -2.35],
                    [L.pierW * 0.50, L.archH * 0.55, -1.95],
                    [L.roadW * 0.5 + 0.26, L.curbTopY + 0.04, -1.15],
                    [L.roadW * 0.5 - 0.10, L.deckTopY + 0.03, -0.35],
                    [L.roadW * 0.5 - 0.62, L.deckTopY + 0.02, 0.48]
                ],
                radii: [0.11, 0.09, 0.075, 0.055, 0.028]
            },
            {
                name: 'rot_tendril_right_arch',
                pts: [
                    [-L.pierW * 0.46, 0.10, 2.25],
                    [-L.pierW * 0.49, L.archH * 0.62, 1.65],
                    [-L.roadW * 0.5 - 0.22, L.curbTopY + 0.02, 0.88],
                    [-L.roadW * 0.5 + 0.18, L.deckTopY + 0.03, 0.12],
                    [-L.roadW * 0.5 + 0.54, L.deckTopY + 0.015, -0.78]
                ],
                radii: [0.10, 0.085, 0.07, 0.05, 0.025]
            },
            {
                name: 'rot_tendril_under_vault',
                pts: [
                    [L.archW * 0.48, archSpringY + 0.14, 1.75],
                    [L.archW * 0.49, archCrownUnderY + 0.06, 0.65],
                    [L.archW * 0.48, archCrownUnderY + 0.12, -0.25],
                    [L.roadW * 0.5 + 0.28, L.curbTopY - 0.02, -0.85]
                ],
                radii: [0.085, 0.07, 0.06, 0.032]
            }
        ];

        for (const t of tendrilPaths) {
            const tGeo = makeTaperedTube(t.pts, t.radii, segT, segR, { capEnds: true });
            const tMesh = markNamedPart(makeMesh(t.name, tGeo, matRot));
            animGroup.add(tMesh);
        }

        // Layered bracket fungal shelves clinging to piers, keystone, and deck curbs
        const shelfPlacements = [
            { pos: [L.pierW * 0.50, L.archH * 0.52, -2.02], rx: 0.34, ry: 0.10, rz: 0.28, yaw: 0.2 },
            { pos: [L.pierW * 0.51, L.archH * 0.66, -1.84], rx: 0.26, ry: 0.08, rz: 0.22, yaw: -0.3 },
            { pos: [L.roadW * 0.5 + 0.16, L.curbTopY + 0.04, -0.95], rx: 0.30, ry: 0.09, rz: 0.26, yaw: 0.5 },
            { pos: [-L.pierW * 0.50, L.archH * 0.58, 1.78], rx: 0.36, ry: 0.10, rz: 0.30, yaw: -0.25 },
            { pos: [-L.roadW * 0.5 - 0.14, L.curbTopY + 0.03, 0.72], rx: 0.28, ry: 0.08, rz: 0.24, yaw: 0.4 },
            { pos: [L.archW * 0.48, archCrownUnderY + 0.10, 0.12], rx: 0.24, ry: 0.07, rz: 0.20, yaw: 0.1 },
            { pos: [-L.roadW * 0.5 + 0.28, L.deckTopY + 0.02, -0.18], rx: 0.22, ry: 0.07, rz: 0.20, yaw: -0.6 }
        ];

        shelfPlacements.forEach((s, idx) => {
            const sGeo = makeSmoothBlob(1.0, {
                wSeg: 10, hSeg: 7, amp: 0.15, freq: 2.6,
                scaleX: s.rx, scaleY: s.ry, scaleZ: s.rz, seed: 31 + idx * 13
            });
            const shelf = makeMesh(`rot_fungal_shelf_${idx + 1}`, sGeo, idx % 2 === 0 ? matRotShelf : matRot);
            shelf.position.set(s.pos[0], s.pos[1], s.pos[2]);
            shelf.rotation.set((rand() - 0.5) * 0.12, s.yaw, (rand() - 0.5) * 0.12);
            animGroup.add(shelf);
        });

        // Localized bioluminescent rot spore polyps (<= 10% emissive accent budget)
        const sporePositions = [
            [L.roadW * 0.5 + 0.18, L.curbTopY + 0.11, -0.92, 0.072],
            [L.roadW * 0.5 - 0.28, L.deckTopY + 0.04, -0.22, 0.058],
            [-L.roadW * 0.5 - 0.16, L.curbTopY + 0.10, 0.70, 0.070],
            [-L.roadW * 0.5 + 0.30, L.deckTopY + 0.04, -0.16, 0.055],
            [L.pierW * 0.52, L.archH * 0.60, -1.94, 0.064],
            [-L.pierW * 0.52, L.archH * 0.64, 1.72, 0.064]
        ];
        sporePositions.forEach(([sx, sy, sz, rad], idx) => {
            const pGeo = makeSmoothBlob(rad, { wSeg: 8, hSeg: 6, amp: 0.12, seed: 71 + idx * 19 });
            const pod = makeMesh(`rot_spore_pod_${idx + 1}`, pGeo, matSpore, false);
            pod.position.set(sx, sy, sz);
            animGroup.add(pod);
        });
    }

    // 6. Standard Modular Road/Bridge Ports & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(roadDeck, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNorth, { name: 'col_pier_north', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierSouth, { name: 'col_pier_south', type: 'box', parentNode: animGroup, layer: 'architecture' });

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