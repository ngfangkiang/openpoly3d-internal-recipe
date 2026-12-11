// Asset: modular_volcanic_obsidian_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked volcanic basalt & glossy obsidian modular wall with recessed magma grate & braziers.
// Rig: static_diorama | Pivot: bottom-center | Align: locked (no scale knob)

export const meta = {
    id: 'modular_volcanic_obsidian_wall',
    name: 'Modular Volcanic Obsidian Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'volcanic_hazard_glow'],
    sceneTags: ['volcanic', 'obsidian', 'lava', 'dungeon', 'wall', 'modular', 'basalt'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'basalt_ember', 'sulfur_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'obsidian_spires', options: ['obsidian_spires', 'crenellated', 'flat_cornice'] },
        hasMagmaAlcove: { type: 'boolean', group: 'structure', default: true },
        hasRuneBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Spire Wall',
            values: { colorway: 'obsidian_magma', accentColor: '', wallHeight: 3.0, topTrimStyle: 'obsidian_spires', hasMagmaAlcove: true, hasRuneBrazier: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Basalt Corridor',
            values: { colorway: 'basalt_ember', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_cornice', hasMagmaAlcove: false, hasRuneBrazier: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Citadel Rampart',
            values: { colorway: 'obsidian_magma', accentColor: '', wallHeight: 3.4, topTrimStyle: 'obsidian_spires', hasMagmaAlcove: true, hasRuneBrazier: true, nightMode: false }
        },
        night_or_state: {
            label: 'Molten Night Bastion',
            values: { colorway: 'obsidian_magma', accentColor: '#FF5A1F', wallHeight: 3.0, topTrimStyle: 'crenellated', hasMagmaAlcove: true, hasRuneBrazier: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sulfur Ash Battlement',
            values: { colorway: 'sulfur_ash', accentColor: '#FFB82E', wallHeight: 3.2, topTrimStyle: 'crenellated', hasMagmaAlcove: true, hasRuneBrazier: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_volcanic_obsidian_gate',
        'modular_volcanic_lava_floor',
        'modular_volcanic_obsidian_corner',
        'volcanic_magma_brazier_pillar'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'basalt_ember', 'sulfur_ash'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['obsidian_spires', 'crenellated', 'flat_cornice'], 'obsidian_spires');
    const hasMagmaAlcove = options.hasMagmaAlcove !== undefined ? Boolean(options.hasMagmaAlcove) : true;
    const hasRuneBrazier = options.hasRuneBrazier !== undefined ? Boolean(options.hasRuneBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasMagmaAlcove, hasRuneBrazier, nightMode });

    const role = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_magma: { basalt: '#3B3D47', trim: '#2A2C36', obsidian: '#1D1828', iron: '#353A44', bronze: '#B88342', magma: '#FF5A1F' },
        basalt_ember: { basalt: '#4A4644', trim: '#34302E', obsidian: '#231D22', iron: '#3B393D', bronze: '#C48E48', magma: '#FF8424' },
        sulfur_ash: { basalt: '#545652', trim: '#3E413C', obsidian: '#24222B', iron: '#383C3E', bronze: '#C99B3E', magma: '#FFB82E' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        dadoD: 0.40,
        corniceH: 0.24,
        corniceD: 0.42,
        topCapH: 0.035,
        pilasterX: 0.76,
        pilasterW: 0.22,
        pilasterD: 0.43,
        alcoveW: 0.82,
        alcoveH: 1.24,
        alcoveD: 0.14,
        alcoveCenterY: 1.16,
        hasMagmaAlcove: hasMagmaAlcove ? 1 : 0,
        hasRuneBrazier: hasRuneBrazier ? 1 : 0
    });

    const coreH = L.wallH - L.dadoH - L.corniceH;
    const coreCenterY = L.dadoH + coreH * 0.5;
    const corniceBodyH = L.corniceH - L.topCapH;
    const corniceCenterY = L.wallH - L.corniceH + corniceBodyH * 0.5;
    const smoothVal = role.smoothness || 2.4;

    const matBasalt = makeMat('mat_volc_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_volc_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.05,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matObsidian = makeMat('mat_volc_obsidian', 'primary_surface', {
        color: pal.obsidian, roughness: 0.16, metalness: 0.14,
        clearcoat: 0.45, clearcoatRoughness: 0.18, hdrClearcoat: 0.75, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_volc_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBronze = makeMat('mat_volc_bronze', 'secondary_trim', {
        color: pal.bronze, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matMagma = makeMat('mat_volc_magma', 'emissive_core', {
        color: magmaHex, roughness: 0.14, metalness: 0.04,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.45,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.15] });

    const decalSigilMat = makeCanvasDecal('mat_volc_rune_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 12);
        ctx.stroke();

        ctx.strokeStyle = magmaHex;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 34);
        ctx.lineTo(w * 0.68, h * 0.5);
        ctx.lineTo(w * 0.5, h - 34);
        ctx.lineTo(w * 0.32, h * 0.5);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = magmaHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 18, 0, Math.PI * 2);
        ctx.fill();

        for (const sx of [-1, 1]) {
            ctx.strokeStyle = pal.bronze;
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + sx * 64, h * 0.5);
            ctx.lineTo(w * 0.5 + sx * 102, h * 0.34);
            ctx.lineTo(w * 0.5 + sx * 102, h * 0.66);
            ctx.closePath();
            ctx.stroke();
        }
    }, {
        width: 256, height: 192, roughness: 0.34, metalness: 0.25,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.28,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const m = rHex(applied.accentColor, p.magma);
        if (matByName.mat_volc_basalt) matByName.mat_volc_basalt.color.set(p.basalt);
        if (matByName.mat_volc_trim) matByName.mat_volc_trim.color.set(p.trim);
        if (matByName.mat_volc_obsidian) matByName.mat_volc_obsidian.color.set(p.obsidian);
        if (matByName.mat_volc_iron) matByName.mat_volc_iron.color.set(p.iron);
        if (matByName.mat_volc_bronze) matByName.mat_volc_bronze.color.set(p.bronze);
        if (matByName.mat_volc_magma) {
            matByName.mat_volc_magma.color.set(m);
            setDayEmissive(matByName.mat_volc_magma, m, 0.45);
            setNightEmissive(matByName.mat_volc_magma, m, 1.65);
        }
        if (matByName.mat_volc_rune_sigil) {
            setDayEmissive(matByName.mat_volc_rune_sigil, m, 0.28);
            setNightEmissive(matByName.mat_volc_rune_sigil, m, 1.25);
        }
    });

    // Primary 3-tier grid-locked structural slabs (flush at x = ±1.000m, flatAxes: ['x'])
    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const coreMesh = markNamedPart(makeMesh(
        'wall_core_slab',
        makeRoundedBox(L.wallW, coreH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matBasalt
    ));
    coreMesh.position.set(0, coreCenterY, 0);
    animGroup.add(coreMesh);

    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice_band',
        makeRoundedBox(L.wallW, corniceBodyH, L.corniceD, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, corniceCenterY, 0);
    animGroup.add(corniceMesh);

    const topCapMesh = markNamedPart(makeMesh(
        'wall_top_cap_slab',
        makeRoundedBox(L.wallW - 0.012, L.topCapH, L.corniceD - 0.04, 0.008, 1, smoothVal),
        matBasalt
    ));
    topCapMesh.position.set(0, L.wallH - L.topCapH * 0.5, 0);
    animGroup.add(topCapMesh);

    // Secondary horizontal belt moldings (inset to |x| <= 0.994m to avoid inter-tile Z-fighting)
    const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.068, 0.036, 0.010, 1, 2.5));
    for (const [tag, zSgn] of [['front', 1], ['back', -1]]) {
        const belt = makeMesh(`wall_dado_lip_${tag}`, beltGeo, matObsidian);
        belt.position.set(0, L.dadoH, zSgn * (L.dadoD * 0.5 + 0.004));
        animGroup.add(belt);
    }
    beltGeo.dispose();

    // Top-down basalt coping rails along top cap
    const topRailGeo = makeRoundedBox(L.wallW - 0.06, 0.022, 0.048, 0.006, 1, 2.5);
    for (const [idx, zOff] of [[1, 0.11], [2, -0.11]]) {
        const rail = makeMesh(`wall_top_channel_${idx}`, topRailGeo, matTrim);
        rail.position.set(0, L.wallH + 0.006, zOff);
        animGroup.add(rail);
    }
    topRailGeo.dispose();

    // Twin volcanic buttress pilasters with obsidian crystal inlays
    const plinthH = 0.26;
    const capH = 0.14;
    const shaftH = L.wallH - L.corniceH - plinthH - capH - 0.02;
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, plinthH, 0.48, 0.014, 1, 2.5));
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, shaftH, L.pilasterD, 0.014, 1, 2.5));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.27, capH, 0.46, 0.014, 1, 2.5));
    const shardInlayGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeBeveledExtrude([[0, 0.24], [0.055, 0.08], [0.042, -0.22], [0, -0.26], [-0.042, -0.22], [-0.055, 0.08]], 0.044, 0.008, { axis: 'z' })
    ));
    const veinGeo = makeRoundedBox(0.028, shaftH * 0.62, 0.018, 0.004, 1, 2.2);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const plinth = markNamedPart(makeMesh(`wall_pilaster_plinth_${tag}`, plinthGeo, matTrim));
        plinth.position.set(px, plinthH * 0.5, 0);
        animGroup.add(plinth);

        const shaft = markNamedPart(makeMesh(`wall_pilaster_shaft_${tag}`, shaftGeo, matBasalt));
        shaft.position.set(px, plinthH + shaftH * 0.5, 0);
        animGroup.add(shaft);

        const cap = makeMesh(`wall_pilaster_cap_${tag}`, capGeo, matTrim);
        cap.position.set(px, plinthH + shaftH + capH * 0.5, 0);
        animGroup.add(cap);

        const shard = markNamedPart(makeMesh(`wall_obsidian_shard_${tag}`, shardInlayGeo, matObsidian));
        shard.position.set(px, plinthH + shaftH * 0.38, L.pilasterD * 0.5 + 0.010);
        animGroup.add(shard);

        const vein = makeMesh(`wall_magma_vein_${tag}`, veinGeo, matMagma, false);
        vein.position.set(px - sgn * 0.13, plinthH + shaftH * 0.46, L.wallD * 0.5 + 0.006);
        animGroup.add(vein);
    }
    plinthGeo.dispose();
    shaftGeo.dispose();
    capGeo.dispose();
    shardInlayGeo.dispose();
    veinGeo.dispose();

    // Back-3/4 architectural detail: tapered rear stone ribs + forged iron tie-beam & bolts
    const rearRibGeo = makeBeveledExtrude([[-0.07, 0], [0.07, 0], [0.05, coreH - 0.08], [-0.05, coreH - 0.08]], 0.072, 0.010, { axis: 'z', cornerRadius: 0.008 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rib = makeMesh(`wall_back_buttress_${tag}`, rearRibGeo, matTrim);
        rib.position.set(sgn * 0.34, L.dadoH + 0.04, -L.wallD * 0.5 - 0.024);
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    const tieBeam = markNamedPart(makeMesh(
        'wall_back_tie_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(1.36, 0.075, 0.038, 0.008, 1, 2.5)),
        matIron
    ));
    tieBeam.position.set(0, L.dadoH + coreH * 0.56, -L.wallD * 0.5 - 0.018);
    animGroup.add(tieBeam);

    const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.032, 0.036, 0.034, 6));
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolt = makeMesh(`wall_back_bolt_${tag}`, boltGeo, matBronze);
        bolt.position.set(sgn * 0.58, L.dadoH + coreH * 0.56, -L.wallD * 0.5 - 0.040);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Anti-tiling seed-driven basalt ashlar stone relief blocks (strictly inboard of |x| <= 0.85m)
    const ashlarSpecs = [
        [-0.48, L.dadoH + 0.36, L.wallD * 0.5 + 0.006, 0.26, 0.14],
        [0.46, L.dadoH + 0.96, L.wallD * 0.5 + 0.006, 0.24, 0.13],
        [-0.44, L.wallH - L.corniceH - 0.38, L.wallD * 0.5 + 0.006, 0.25, 0.13],
        [0.50, L.wallH - L.corniceH - 0.24, L.wallD * 0.5 + 0.006, 0.22, 0.12],
        [-0.56, L.dadoH + 0.52, -L.wallD * 0.5 - 0.006, 0.26, 0.14],
        [0.54, L.wallH - L.corniceH - 0.44, -L.wallD * 0.5 - 0.006, 0.28, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.022, 0.006, 1, 2.4);
        const ashlar = makeMesh(`wall_ashlar_${i + 1}`, aGeo, i % 2 === 0 ? matTrim : matObsidian);
        ashlar.position.set(ax, ay, az);
        ashlar.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(ashlar);
        aGeo.dispose();
    }

    // Center frieze runic decal mounted cleanly above the alcove/center core
    const decalTargetY = L.wallH - L.corniceH - 0.19;
    mountSurfaceDecal('wall_rune_decal_front', coreMesh, decalSigilMat, [0.34, 0.24], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.005,
        offsetUV: [0, decalTargetY - coreCenterY],
        conformToSurface: 'auto'
    });

    // Optional Recessed Volcanic Magma Vent Alcove + Iron Grate
    if (hasMagmaAlcove) {
        const alcoveZ = L.wallD * 0.5 + 0.04;
        const alcoveFrame = markNamedPart(makeMesh(
            'magma_alcove_frame',
            makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.085, 0.10, 0.012, { face: '+z' }),
            matTrim
        ));
        alcoveFrame.position.set(0, L.alcoveCenterY, alcoveZ);
        animGroup.add(alcoveFrame);

        const sillMesh = makeMesh(
            'magma_alcove_sill',
            bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.08, 0.085, 0.18, 0.012, 1, 2.5)),
            matObsidian
        );
        sillMesh.position.set(0, L.alcoveCenterY - L.alcoveH * 0.5 - 0.032, alcoveZ + 0.015);
        animGroup.add(sillMesh);

        const keystoneGeo = bakeConvexEdgeHighlight(makeFaceted(
            makeBeveledExtrude([[-0.12, 0.10], [0.12, 0.10], [0.08, -0.10], [-0.08, -0.10]], 0.16, 0.010, { axis: 'z' })
        ));
        const keystone = markNamedPart(makeMesh('magma_alcove_keystone', keystoneGeo, matObsidian));
        keystone.position.set(0, L.alcoveCenterY + L.alcoveH * 0.5 + 0.04, alcoveZ + 0.008);
        animGroup.add(keystone);
        keystoneGeo.dispose();

        const magmaCore = markNamedPart(makeMesh(
            'magma_core_slab',
            makeRoundedBox(L.alcoveW - 0.20, L.alcoveH - 0.20, 0.024, 0.006, 1, 2.2),
            matMagma,
            false
        ));
        magmaCore.position.set(0, L.alcoveCenterY, alcoveZ - 0.018);
        animGroup.add(magmaCore);

        const vBarGeo = makeRoundedBox(0.034, L.alcoveH - 0.16, 0.034, 0.006, 1, 2.6);
        for (const [bi, bx] of [[1, -0.20], [2, 0], [3, 0.20]]) {
            const bar = makeMesh(`magma_grate_bar_${bi}`, vBarGeo, matIron);
            bar.position.set(bx, L.alcoveCenterY, alcoveZ + 0.016);
            animGroup.add(bar);
        }
        vBarGeo.dispose();

        const hBarGeo = makeRoundedBox(L.alcoveW - 0.16, 0.036, 0.026, 0.006, 1, 2.6);
        for (const [ci, cy] of [[1, L.alcoveCenterY - 0.26], [2, L.alcoveCenterY + 0.26]]) {
            const cross = makeMesh(`magma_grate_cross_${ci}`, hBarGeo, matIron);
            cross.position.set(0, cy, alcoveZ + 0.042);
            animGroup.add(cross);
        }
        hBarGeo.dispose();
    }

    // Optional Twin Iron Ember Braziers on Pilasters
    if (hasRuneBrazier) {
        const bowlGeo = makeLatheProfile([
            [0, 0],
            [0.036, 0.005],
            [0.052, 0.04],
            [0.088, 0.095],
            [0.095, 0.125],
            [0.072, 0.125],
            [0.058, 0.075],
            [0, 0.068]
        ], 10);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.16, 0.14, 0.010, 1, 2.6));
        const brazierY = Math.min(L.wallH - L.corniceH - 0.42, 1.84);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * L.pilasterX;
            const bz = L.pilasterD * 0.5 + 0.055;

            const bracket = markNamedPart(makeMesh(`brazier_bracket_${tag}`, bracketGeo, matIron));
            bracket.position.set(bx, brazierY, bz - 0.015);
            animGroup.add(bracket);

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, brazierY + 0.04, bz + 0.035);
            animGroup.add(bowl);

            const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matMagma, false);
            ember.position.set(bx, brazierY + 0.175, bz + 0.035);
            ember.rotation.y = sgn * 0.45;
            animGroup.add(ember);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
        bracketGeo.dispose();
    }

    // Top Trim Silhouette Variations (strictly inset within |x| <= 0.94m)
    if (topTrimStyle === 'obsidian_spires') {
        const spireXs = [-0.76, -0.38, 0, 0.38, 0.76];
        const collarGeo = makeRoundedBox(0.14, 0.055, 0.16, 0.008, 1, 2.5);
        for (let i = 0; i < spireXs.length; i++) {
            const sx = spireXs[i];
            const isCenter = i === 2;
            const sh = isCenter ? 0.36 : (i === 0 || i === 4 ? 0.28 : 0.22);
            const sw = isCenter ? 0.082 : 0.062;
            const spireGeo = bakeConvexEdgeHighlight(makeFaceted(
                makeBeveledExtrude([[-sw, 0], [sw, 0], [sw * 0.65, sh * 0.55], [0, sh], [-sw * 0.65, sh * 0.55]], 0.11, 0.010, { axis: 'z' })
            ));
            const spire = markNamedPart(makeMesh(`wall_obsidian_spire_${i + 1}`, spireGeo, matObsidian));
            spire.position.set(sx, L.wallH - 0.012, 0);
            spire.rotation.z = (i - 2) * -0.055;
            animGroup.add(spire);
            spireGeo.dispose();

            const collar = makeMesh(`wall_spire_collar_${i + 1}`, collarGeo, matBronze);
            collar.position.set(sx, L.wallH + 0.015, 0);
            animGroup.add(collar);
        }
        collarGeo.dispose();
    } else if (topTrimStyle === 'crenellated') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.24, 0.34, 0.014, 1, 2.5));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.055, 0.38, 0.010, 1, 2.5));
        for (const [mi, mx] of [[1, -0.66], [2, 0], [3, 0.66]]) {
            const merlon = markNamedPart(makeMesh(`wall_merlon_${mi}`, merlonGeo, matBasalt));
            merlon.position.set(mx, L.wallH + 0.108, 0);
            animGroup.add(merlon);

            const mCap = makeMesh(`wall_merlon_cap_${mi}`, merlonCapGeo, matObsidian);
            mCap.position.set(mx, L.wallH + 0.245, 0);
            animGroup.add(mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else {
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.048, 0.26, 0.008, 1, 2.5));
        for (const [ri, rx] of [[1, -0.52], [2, 0.52]]) {
            const rib = markNamedPart(makeMesh(`wall_coping_rib_${ri}`, ribGeo, matBronze));
            rib.position.set(rx, L.wallH + 0.016, 0);
            animGroup.add(rib);
        }
        ribGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.wallH - L.corniceH - 0.19, L.wallD * 0.5 + 0.015], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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