// Asset: modular_stone_dungeon_pillar | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m Stone Dungeon Colonnade Pillar Bay with 3 Shaft Silhouettes, Brazier Sconces & Iron Chains

export const meta = {
    id: 'modular_stone_dungeon_pillar',
    name: 'Modular Stone Dungeon Pillar',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'colonnade_support', 'torch_mount', 'tiling_wall'],
    sceneTags: ['dungeon', 'pillar', 'column', 'stone', 'modular', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'mossy_ruin', 'obsidian_vault'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        shaftStyle: { type: 'select', group: 'structure', default: 'octagonal_banded', options: ['octagonal_banded', 'fluted_square', 'runic_monolith'] },
        hasBrazierSconces: { type: 'boolean', group: 'structure', default: true },
        hasIronChains: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Banded Pillar',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, shaftStyle: 'octagonal_banded', hasBrazierSconces: true, hasIronChains: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Fluted Bare',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, shaftStyle: 'fluted_square', hasBrazierSconces: false, hasIronChains: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Sandstone Colonnade',
            values: { colorway: 'sandstone_keep', accentColor: '', wallHeight: 3.4, shaftStyle: 'octagonal_banded', hasBrazierSconces: true, hasIronChains: true, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Runic Night',
            values: { colorway: 'obsidian_vault', accentColor: '#00E5FF', wallHeight: 3.0, shaftStyle: 'runic_monolith', hasBrazierSconces: true, hasIronChains: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Chained Square',
            values: { colorway: 'mossy_ruin', accentColor: '#3FB950', wallHeight: 3.2, shaftStyle: 'fluted_square', hasBrazierSconces: false, hasIronChains: true, nightMode: false }
        }
    },
    relatedAssets: [
        'golden_dungeon_arch_wall',
        'dungeon_stone_corridor_wall',
        'dungeon_iron_portcullis_gate',
        'dungeon_hanging_brazier'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'mossy_ruin', 'obsidian_vault'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const shaftStyle = pick(options.shaftStyle, ['octagonal_banded', 'fluted_square', 'runic_monolith'], 'octagonal_banded');
    const hasBrazierSconces = options.hasBrazierSconces !== undefined ? Boolean(options.hasBrazierSconces) : true;
    const hasIronChains = options.hasIronChains !== undefined ? Boolean(options.hasIronChains) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, shaftStyle, hasBrazierSconces, hasIronChains, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#6E7785', trim: '#4D5563', carved: '#838D9C', iron: '#343A44', brass: '#C89848', flame: '#FF9E2C' },
        sandstone_keep: { stone: '#C2A67C', trim: '#8F7552', carved: '#D6BE98', iron: '#3A3E46', brass: '#D4A24C', flame: '#FF9E2C' },
        mossy_ruin: { stone: '#5F6E64', trim: '#424F47', carved: '#76877B', iron: '#2F353C', brass: '#B29252', flame: '#3FB950' },
        obsidian_vault: { stone: '#3F4552', trim: '#2B303A', carved: '#565E6E', iron: '#252A33', brass: '#B89050', flame: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const lintelH = 0.28;
    const copingH = 0.022;
    const capH = 0.36;
    const curbH = 0.16;
    const plinth1H = 0.24;
    const plinth2H = 0.16;
    const shaftBotY = curbH + plinth1H + plinth2H - 0.03;
    const capBotY = wallHeight - lintelH - copingH - capH + 0.02;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        curbH,
        curbD: 0.54,
        plinth1W: 0.88,
        plinth1H,
        plinth2W: 0.74,
        plinth2H,
        shaftBotY,
        shaftTopY: capBotY + 0.02,
        shaftH: capBotY - shaftBotY + 0.02,
        shaftW: 0.56,
        shaftHalfD: 0.28,
        rShaft: 0.30,
        capBotY,
        capH,
        lintelH,
        lintelD: 0.50,
        copingH,
        sconceY: shaftBotY + (capBotY - shaftBotY) * 0.56,
        chainY: shaftBotY + (capBotY - shaftBotY) * 0.48,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_pillar_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matCarved = makeMat('mat_pillar_carved', 'stone_mineral', {
        color: pal.carved, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_pillar_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_pillar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCharcoal = makeMat('mat_pillar_charcoal', 'stone_mineral', {
        color: '#25262A', roughness: 0.92, metalness: 0.02
    });
    const matFlame = makeMat('mat_pillar_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.06,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_pillar_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4C3A3';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 34);
        ctx.lineTo(w * 0.82, h * 0.5);
        ctx.lineTo(w * 0.5, h - 34);
        ctx.lineTo(w * 0.18, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#B8A586';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.78, metalness: 0.05 });

    const matRuneDecal = makeCanvasDecal('mat_pillar_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = flameHex;
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        const cx = w * 0.5;
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.08);
        ctx.lineTo(cx, h * 0.92);
        ctx.moveTo(cx - w * 0.24, h * 0.22);
        ctx.lineTo(cx, h * 0.12);
        ctx.lineTo(cx + w * 0.24, h * 0.22);
        ctx.moveTo(cx - w * 0.26, h * 0.44);
        ctx.lineTo(cx + w * 0.26, h * 0.56);
        ctx.moveTo(cx + w * 0.26, h * 0.44);
        ctx.lineTo(cx - w * 0.26, h * 0.56);
        ctx.moveTo(cx - w * 0.20, h * 0.78);
        ctx.lineTo(cx, h * 0.88);
        ctx.lineTo(cx + w * 0.20, h * 0.78);
        ctx.stroke();
    }, {
        width: 256, height: 512, roughness: 0.22, metalness: 0.08,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.28,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
        if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
        if (matByName.mat_pillar_carved) matByName.mat_pillar_carved.color.set(p.carved);
        if (matByName.mat_pillar_iron) matByName.mat_pillar_iron.color.set(p.iron);
        if (matByName.mat_pillar_brass) matByName.mat_pillar_brass.color.set(p.brass);
        if (matByName.mat_pillar_flame) {
            matByName.mat_pillar_flame.color.set(f);
            setDayEmissive(matByName.mat_pillar_flame, f, 0.35);
            setNightEmissive(matByName.mat_pillar_flame, f, 1.55);
        }
        if (matByName.mat_pillar_rune_decal) {
            setDayEmissive(matByName.mat_pillar_rune_decal, f, 0.28);
            setNightEmissive(matByName.mat_pillar_rune_decal, f, 1.45);
        }
    });

    // 1. Base 2.000m Continuous Threshold Curb & Stepped Plinth
    const curbGeo = makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const baseCurb = markNamedPart(makeMesh('pillar_base_curb', curbGeo, matTrim));
    baseCurb.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(baseCurb);
    curbGeo.dispose();

    const plinth1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinth1W, L.plinth1H, L.plinth1W, 0.018, 2, L.smooth));
    const plinth1 = markNamedPart(makeMesh('pillar_plinth_lower', plinth1Geo, matTrim));
    plinth1.position.set(0, L.curbH + L.plinth1H * 0.5 - 0.015, 0);
    animGroup.add(plinth1);
    plinth1Geo.dispose();

    const plinth2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinth2W, L.plinth2H, L.plinth2W, 0.016, 2, L.smooth, 0.86));
    const plinth2 = markNamedPart(makeMesh('pillar_plinth_upper', plinth2Geo, matCarved));
    plinth2.position.set(0, L.curbH + L.plinth1H + L.plinth2H * 0.5 - 0.03, 0);
    animGroup.add(plinth2);
    plinth2Geo.dispose();

    // 2. Main Pillar Shaft (3 Structural Silhouette Variants)
    const shaftMidY = L.shaftBotY + L.shaftH * 0.5;
    const shaftParts = [plinth1, plinth2];

    if (shaftStyle === 'octagonal_banded') {
        const y0 = 0;
        const y1 = L.shaftH;
        const rBase = L.rShaft;
        const rGroove = L.rShaft * 0.90;
        const octPairs = [
            [0, y0], [rBase * 1.03, y0], [rBase, y0 + 0.06],
            [rBase, y1 * 0.28], [rGroove, y1 * 0.30], [rBase, y1 * 0.32],
            [rBase * 0.98, y1 * 0.66], [rGroove, y1 * 0.68], [rBase * 0.97, y1 * 0.70],
            [rBase * 0.96, y1 - 0.05], [rBase * 1.01, y1], [0, y1]
        ];
        const octGeo = bakeConvexEdgeHighlight(makeLatheProfile(octPairs, 8, null, 28));
        const shaftMesh = markNamedPart(makeMesh('pillar_shaft_octagonal', octGeo, matStone));
        shaftMesh.position.set(0, L.shaftBotY, 0);
        shaftMesh.rotation.y = Math.PI / 8;
        animGroup.add(shaftMesh);
        shaftParts.push(shaftMesh);
        octGeo.dispose();

        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.042], [L.rShaft * 1.06, -0.042], [L.rShaft * 1.09, -0.025],
            [L.rShaft * 1.09, 0.025], [L.rShaft * 1.06, 0.042], [0, 0.042]
        ], 8, null, 24));
        const rivetGeo = new THREE.CylinderGeometry(0.015, 0.017, 0.022, 6);
        for (const [bi, frac] of [[1, 0.30], [2, 0.68]]) {
            const by = L.shaftBotY + L.shaftH * frac;
            const band = markNamedPart(makeMesh(`pillar_iron_band_${bi}`, bandGeo, matIron));
            band.position.set(0, by, 0);
            band.rotation.y = Math.PI / 8;
            animGroup.add(band);

            for (let ri = 0; ri < 8; ri++) {
                const ang = (ri / 8) * Math.PI * 2;
                const rDist = L.rShaft * 1.01;
                const rivet = makeMesh(`pillar_band_${bi}_rivet_${ri + 1}`, rivetGeo, matBrass);
                rivet.position.set(Math.sin(ang) * rDist, by, Math.cos(ang) * rDist);
                rivet.rotation.set(Math.PI * 0.5, 0, -ang);
                animGroup.add(rivet);
            }
        }
        bandGeo.dispose();
        rivetGeo.dispose();
    } else if (shaftStyle === 'fluted_square') {
        const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW - 0.04, L.shaftH, L.shaftW - 0.04, 0.016, 2, L.smooth));
        const shaftMesh = markNamedPart(makeMesh('pillar_shaft_square', coreGeo, matStone));
        shaftMesh.position.set(0, shaftMidY, 0);
        animGroup.add(shaftMesh);
        shaftParts.push(shaftMesh);
        coreGeo.dispose();

        const fluteFaces = [
            { tag: 'f', face: '+z', pos: [0, shaftMidY, L.shaftHalfD - 0.02], dims: [0.34, L.shaftH - 0.16, 0.06] },
            { tag: 'b', face: '-z', pos: [0, shaftMidY, -(L.shaftHalfD - 0.02)], dims: [0.34, L.shaftH - 0.16, 0.06] },
            { tag: 'l', face: '+x', pos: [L.shaftHalfD - 0.02, shaftMidY, 0], dims: [0.06, L.shaftH - 0.16, 0.34] },
            { tag: 'r', face: '-x', pos: [-(L.shaftHalfD - 0.02), shaftMidY, 0], dims: [0.06, L.shaftH - 0.16, 0.34] }
        ];
        for (const f of fluteFaces) {
            const pGeo = makeRecessedPanel(f.dims[0], f.dims[1], f.dims[2], 0.055, 0.032, 0.008, { upAxis: f.face });
            const pMesh = markNamedPart(makeMesh(`pillar_flute_panel_${f.tag}`, pGeo, matCarved));
            pMesh.position.set(f.pos[0], f.pos[1], f.pos[2]);
            animGroup.add(pMesh);
            pGeo.dispose();
        }

        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, L.shaftH - 0.06, 0.08, 0.012, 1, L.smooth));
        const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
        for (let ci = 0; ci < corners.length; ci++) {
            const rib = makeMesh(`pillar_corner_rib_${ci + 1}`, ribGeo, matTrim);
            rib.position.set(corners[ci][0] * 0.255, shaftMidY, corners[ci][1] * 0.255);
            rib.rotation.y = Math.PI * 0.25;
            animGroup.add(rib);
        }
        ribGeo.dispose();
    } else {
        const monoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.022, 2, L.smooth, 0.90));
        const shaftMesh = markNamedPart(makeMesh('pillar_shaft_monolith', monoGeo, matStone));
        shaftMesh.position.set(0, shaftMidY, 0);
        animGroup.add(shaftMesh);
        shaftParts.push(shaftMesh);
        monoGeo.dispose();

        for (const [tag, sgn, face] of [['f', 1, '+z'], ['b', -1, '-z']]) {
            const tabletGeo = makeRecessedPanel(0.32, L.shaftH * 0.64, 0.056, 0.045, 0.024, 0.008, { upAxis: face });
            const tablet = markNamedPart(makeMesh(`pillar_rune_tablet_${tag}`, tabletGeo, matTrim));
            tablet.position.set(0, shaftMidY, sgn * (L.shaftHalfD - 0.006));
            animGroup.add(tablet);
            tabletGeo.dispose();

            mountSurfaceDecal(`pillar_rune_glyph_${tag}`, tablet, matRuneDecal, [0.20, L.shaftH * 0.48], {
                face, insideRecess: true, recessDepth: 0.024, surfaceOffset: 0.0045
            });
        }

        const buttressPts = [[0, 0], [0.16, 0], [0.06, 0.56], [0, 0.56]];
        const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.085, 0.010, { axis: 'z', cornerRadius: 0.010 }));
        const bAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
        for (let bi = 0; bi < bAngles.length; bi++) {
            const ang = bAngles[bi];
            const bMesh = makeMesh(`pillar_base_buttress_${bi + 1}`, buttressGeo, matTrim);
            bMesh.position.set(Math.cos(ang) * 0.28, L.shaftBotY - 0.02, -Math.sin(ang) * 0.28);
            bMesh.rotation.y = ang;
            animGroup.add(bMesh);
        }
        buttressGeo.dispose();
    }

    // 3. Tiered Capital & Sculpted Corbel Brackets
    const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.64, 0.08, 0.64, 0.014, 1, L.smooth));
    const neckRing = markNamedPart(makeMesh('pillar_necking_ring', neckGeo, matTrim));
    neckRing.position.set(0, L.capBotY + 0.04, 0);
    animGroup.add(neckRing);
    neckGeo.dispose();

    const bellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.18, 0.76, 0.018, 2, L.smooth, 1.16));
    const capBell = markNamedPart(makeMesh('pillar_capital_bell', bellGeo, matCarved));
    capBell.position.set(0, L.capBotY + 0.16, 0);
    animGroup.add(capBell);
    bellGeo.dispose();

    const abacusGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92, 0.11, 0.90, 0.016, 2, L.smooth));
    const capAbacus = markNamedPart(makeMesh('pillar_capital_abacus', abacusGeo, matTrim));
    capAbacus.position.set(0, L.capBotY + 0.30, 0);
    animGroup.add(capAbacus);
    shaftParts.push(capAbacus);
    abacusGeo.dispose();

    const corbelPts = [[0, 0.30], [0.54, 0.30], [0.54, 0.18], [0.26, 0.12], [0.10, 0], [0, 0]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.34, 0.014, { axis: 'z', cornerRadius: 0.014 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = markNamedPart(makeMesh(`pillar_corbel_${tag}`, corbelGeo, matCarved));
        corbel.position.set(sgn * 0.40, L.capBotY + 0.05, 0);
        if (sgn < 0) corbel.rotation.y = Math.PI;
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // 4. Top 2.000m Architrave Lintel Beam, Frieze, Keystones & Top-Down Coping
    const lintelCenterY = L.wallH - L.copingH - L.lintelH * 0.5;
    const lintelGeo = makeRoundedBox(L.wallW, L.lintelH, L.lintelD, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const lintelBeam = markNamedPart(makeMesh('pillar_lintel_beam', lintelGeo, matStone));
    lintelBeam.position.set(0, lintelCenterY, 0);
    animGroup.add(lintelBeam);
    lintelGeo.dispose();

    const friezeGeo = makeRoundedBox(1.94, 0.09, 0.036, 0.008, 1, L.smooth);
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.13, 0.14], [0.13, 0.14], [0.09, -0.14], [-0.09, -0.14]],
        0.068, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    for (const [tag, sgn, face] of [['f', 1, '+z'], ['b', -1, '-z']]) {
        const frieze = makeMesh(`pillar_frieze_${tag}`, friezeGeo, matTrim);
        frieze.position.set(0, lintelCenterY + 0.05, sgn * (L.lintelD * 0.5 + 0.012));
        animGroup.add(frieze);

        const keystone = markNamedPart(makeMesh(`pillar_keystone_${tag}`, keystoneGeo, matCarved));
        keystone.position.set(0, lintelCenterY - 0.01, sgn * (L.lintelD * 0.5 + 0.022));
        animGroup.add(keystone);

        mountSurfaceDecal(`pillar_crest_decal_${tag}`, keystone, matCrestDecal, [0.15, 0.18], {
            face, surfaceOffset: 0.0045
        });
    }
    friezeGeo.dispose();
    keystoneGeo.dispose();

    const copingGeo = makeRoundedBox(0.62, L.copingH, L.lintelD - 0.04, 0.006, 1, L.smooth);
    for (const [ci, cx] of [[1, -0.65], [2, 0], [3, 0.65]]) {
        const coping = makeMesh(`pillar_top_coping_${ci}`, copingGeo, matTrim);
        coping.position.set(cx, L.wallH - L.copingH * 0.5, 0);
        animGroup.add(coping);
    }
    copingGeo.dispose();

    const topClamp = makeMesh('pillar_top_clamp', makeRoundedBox(0.32, 0.016, 0.18, 0.005, 1, 2.6), matIron);
    topClamp.position.set(0, L.wallH + 0.004, 0);
    animGroup.add(topClamp);

    // 5. Anti-Tiling Chiseled Ashlar Relief Stones (Strictly Inboard of |x| <= 0.88m)
    const ashlarSpecs = [
        [-0.74, L.curbH * 0.52, L.curbD * 0.5 + 0.008],
        [0.72, L.curbH * 0.52, -(L.curbD * 0.5 + 0.008)],
        [-0.24, L.curbH + L.plinth1H * 0.5, L.plinth1W * 0.5 + 0.006],
        [0.24, L.curbH + L.plinth1H * 0.5, -(L.plinth1W * 0.5 + 0.006)],
        [-0.64, lintelCenterY - 0.04, L.lintelD * 0.5 + 0.008],
        [0.64, lintelCenterY - 0.04, -(L.lintelD * 0.5 + 0.008)]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.10, 0.024, 0.007, 1, 2.4);
    for (let ai = 0; ai < ashlarSpecs.length; ai++) {
        const s = ashlarSpecs[ai];
        const block = makeMesh(`pillar_ashlar_${ai + 1}`, ashlarGeo, matCarved);
        block.position.set(s[0], s[1], s[2]);
        block.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    // 6. Optional Twin Forged-Iron Brazier Sconces (Front +Z & Back -Z)
    if (hasBrazierSconces) {
        const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.036, 0.008, 1, 2.6));
        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.042, 0], [0.068, 0.04], [0.105, 0.11], [0.116, 0.135],
            [0.092, 0.135], [0.075, 0.07], [0, 0.065]
        ], 10, null, 25));
        const coalGeo = makeFaceted(new THREE.DodecahedronGeometry(0.064, 0));
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.062, 0));

        for (const [tag, sgn] of [['f', 1], ['b', -1]]) {
            const zMount = sgn * (L.shaftHalfD + 0.008);
            const zBowl = sgn * (L.shaftHalfD + 0.21);

            const plate = markNamedPart(makeMesh(`sconce_plate_${tag}`, backplateGeo, matIron));
            plate.position.set(0, L.sconceY, zMount);
            animGroup.add(plate);

            makeStrutBetween(`sconce_arm_${tag}`, [0, L.sconceY - 0.07, zMount], [0, L.sconceY + 0.03, zBowl], [0.018, 0.014], matIron, {
                embed: 0.015, radialSeg: 6, parent: animGroup
            });
            makeStrutBetween(`sconce_brace_${tag}`, [0, L.sconceY + 0.05, zMount], [0, L.sconceY + 0.06, zBowl - sgn * 0.06], [0.013, 0.012], matIron, {
                embed: 0.012, radialSeg: 6, parent: animGroup
            });

            const bowl = markNamedPart(makeMesh(`sconce_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(0, L.sconceY + 0.01, zBowl);
            animGroup.add(bowl);

            const coal = makeMesh(`sconce_coal_${tag}`, coalGeo, matCharcoal);
            coal.position.set(0, L.sconceY + 0.105, zBowl);
            coal.scale.set(1.0, 0.55, 1.0);
            animGroup.add(coal);

            const flame = markNamedPart(makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false));
            flame.position.set(0, L.sconceY + 0.175, zBowl);
            flame.scale.set(0.85, 1.45, 0.85);
            animGroup.add(flame);
        }
        backplateGeo.dispose();
        bowlGeo.dispose();
        coalGeo.dispose();
        flameGeo.dispose();
    }

    // 7. Optional Forged-Iron Shackle Rings & Hanging Chains (Left +X & Right -X)
    if (hasIronChains) {
        const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.14, 0.14, 0.008, 1, 2.6));
        const rShackle = 0.056;
        const shackleGeo = new THREE.TorusGeometry(rShackle, 0.013, 6, 12);
        const linkGeo = new THREE.TorusGeometry(0.032, 0.009, 6, 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const xMount = sgn * (L.shaftHalfD + 0.006);
            const anchor = markNamedPart(makeMesh(`chain_anchor_${tag}`, anchorGeo, matIron));
            anchor.position.set(xMount, L.chainY, 0);
            animGroup.add(anchor);

            const shackle = markNamedPart(makeMesh(`chain_shackle_${tag}`, shackleGeo, matIron));
            shackle.position.set(xMount + sgn * 0.042, L.chainY - 0.032, 0);
            shackle.rotation.y = Math.PI * 0.5;
            shackle.rotation.z = sgn * 0.22;
            animGroup.add(shackle);

            for (let li = 0; li < 4; li++) {
                const link = makeMesh(`chain_link_${tag}_${li + 1}`, linkGeo, matIron);
                link.position.set(xMount + sgn * (0.055 + li * 0.004), L.chainY - 0.095 - li * 0.046, 0);
                link.rotation.y = li % 2 === 0 ? 0 : Math.PI * 0.5;
                link.scale.set(0.78, 1.25, 1.0);
                animGroup.add(link);
            }
        }
        anchorGeo.dispose();
        shackleGeo.dispose();
        linkGeo.dispose();
    }

    // 8. Standard 2.0m Modular Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.sconceY, L.shaftHalfD + 0.02], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['modular_wall', 'prop_small'] });

    addAutoCollider(baseCurb, { name: 'col_pillar_curb', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftParts, { name: 'col_pillar_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(lintelBeam, { name: 'col_pillar_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });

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