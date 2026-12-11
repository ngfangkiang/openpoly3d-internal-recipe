// Asset: modular_ice_fortress_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | Grid-Locked 2.000m Fortified Ice Wall
// Supports 3-tier glacial masonry, rear rampart walkway, customizable parapet crowns, and frost braziers.

export const meta = {
    id: 'modular_ice_fortress_wall',
    name: 'Modular Ice Fortress Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'fortress_rampart', 'night_beacon'],
    sceneTags: ['ice', 'fortress', 'wall', 'modular', 'dungeon', 'glacial', 'arctic', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_blue', options: ['glacial_blue', 'frost_slate', 'obsidian_rime'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenelated', options: ['crenelated', 'ice_spires', 'flat_parapet'] },
        hasFrostBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Glacial Battlement',
            values: { colorway: 'glacial_blue', accentColor: '', wallHeight: 3.0, topTrimStyle: 'crenelated', hasFrostBraziers: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Parapet',
            values: { colorway: 'frost_slate', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_parapet', hasFrostBraziers: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Crystal Rampart',
            values: { colorway: 'glacial_blue', accentColor: '', wallHeight: 3.6, topTrimStyle: 'ice_spires', hasFrostBraziers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Rime Night',
            values: { colorway: 'obsidian_rime', accentColor: '#00E5FF', wallHeight: 3.2, topTrimStyle: 'ice_spires', hasFrostBraziers: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Frost Keep Walkway',
            values: { colorway: 'frost_slate', accentColor: '#7CE8FF', wallHeight: 3.0, topTrimStyle: 'flat_parapet', hasFrostBraziers: true, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_ice_fortress_gate',
        'modular_ice_fortress_corner_tower',
        'frost_brazier_pillar',
        'glacial_rune_obelisk'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_blue', 'frost_slate', 'obsidian_rime'], 'glacial_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['crenelated', 'ice_spires', 'flat_parapet'], 'crenelated');
    const hasFrostBraziers = options.hasFrostBraziers !== undefined ? Boolean(options.hasFrostBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasFrostBraziers, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        glacial_blue: {
            wall: '#A9C8DC',
            trim: '#6B8CA6',
            crystal: '#8FD8F8',
            snow: '#EEF6FC',
            iron: '#333C48',
            core: '#00E5FF'
        },
        frost_slate: {
            wall: '#8B9AA8',
            trim: '#566473',
            crystal: '#9EE2FA',
            snow: '#EAF2F8',
            iron: '#383F49',
            core: '#5CE1FF'
        },
        obsidian_rime: {
            wall: '#4A5566',
            trim: '#2F3847',
            crystal: '#67BFE8',
            snow: '#DCE9F5',
            iron: '#242A33',
            core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_blue;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.44,
        dadoH: 0.56,
        corniceH: 0.24,
        shaftH: wallHeight - 0.56 - 0.24,
        buttressX: 0.74,
        buttressW: 0.28,
        buttressD: 0.14,
        alcoveW: 0.84,
        alcoveH: Math.min(1.32, (wallHeight - 0.80) * 0.62),
        alcoveY: 0.56 + (wallHeight - 0.80) * 0.50,
        walkwayD: 0.30,
        walkwayH: 0.10,
        walkwayY: wallHeight - 0.24 - 0.14,
        merlonH: 0.42,
        merlonW: 0.42,
        merlonD: 0.26,
        rRivet: 0.016,
        rCrystalCore: 0.056
    });

    const matWall = makeMat('mat_ice_wall', 'stone_mineral', {
        color: pal.wall,
        roughness: 0.86,
        metalness: 0.02,
        aoMode: 'cool',
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_ice_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.04,
        aoMode: 'cool',
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matSnow = makeMat('mat_snow_drift', 'secondary_trim', {
        color: pal.snow,
        roughness: 0.90,
        metalness: 0.0,
        aoMode: 'cool',
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_frost_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matCrystal = makeMat('mat_glacial_crystal', 'glass_clear', {
        color: pal.crystal,
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.84,
        side: THREE.FrontSide,
        depthWrite: false,
        aoMode: 'cool',
        aoYRange: [0, L.wallH]
    });
    const matCore = makeMat('mat_rune_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const decalMat = makeCanvasDecal('mat_frost_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.38;

        ctx.strokeStyle = '#D9F4FF';
        ctx.lineWidth = w * 0.032;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.strokeStyle = '#7CE8FF';
        ctx.lineWidth = w * 0.024;
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3 - Math.PI * 0.5;
            const cosA = Math.cos(ang);
            const sinA = Math.sin(ang);
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + cosA * r * 0.88, cy + sinA * r * 0.88);
            ctx.stroke();

            const bx = cx + cosA * r * 0.52;
            const by = cy + sinA * r * 0.52;
            for (const sgn of [-1, 1]) {
                const bAng = ang + sgn * 0.65;
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(bAng) * r * 0.24, by + Math.sin(bAng) * r * 0.24);
                ctx.stroke();
            }
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        roughness: 0.22,
        metalness: 0.15,
        alphaTest: 0.2,
        transparent: true,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_blue;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_ice_wall) matByName.mat_ice_wall.color.set(p.wall);
        if (matByName.mat_ice_trim) matByName.mat_ice_trim.color.set(p.trim);
        if (matByName.mat_glacial_crystal) matByName.mat_glacial_crystal.color.set(p.crystal);
        if (matByName.mat_snow_drift) matByName.mat_snow_drift.color.set(p.snow);
        if (matByName.mat_frost_iron) matByName.mat_frost_iron.color.set(p.iron);
        if (matByName.mat_rune_core) {
            matByName.mat_rune_core.color.set(cHex);
            setDayEmissive(matByName.mat_rune_core, cHex, 0.30);
            setNightEmissive(matByName.mat_rune_core, cHex, 1.50);
        }
        if (matByName.mat_frost_crest_decal) {
            setDayEmissive(matByName.mat_frost_crest_decal, cHex, 0.18);
            setNightEmissive(matByName.mat_frost_crest_decal, cHex, 1.15);
        }
    });

    // ---- 1. PRIMARY 3-TIER GRID-LOCKED WALL MASSING (x in [-1.000, +1.000], flatAxes: ['x']) ----
    const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.08, 0.014, { segments: 2, smoothness: 2.5, flatAxes: ['x'] });
    const dadoMesh = markNamedPart(makeMesh('wall_dado_base', dadoGeo, matTrim));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);
    dadoGeo.dispose();

    const shaftGeo = makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.012, { segments: 2, smoothness: 2.5, flatAxes: ['x'] });
    const shaftMesh = markNamedPart(makeMesh('wall_shaft_core', shaftGeo, matWall));
    shaftMesh.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.14, 0.016, { segments: 2, smoothness: 2.5, flatAxes: ['x'] });
    const corniceMesh = markNamedPart(makeMesh('wall_cornice_deck', corniceGeo, matTrim));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);
    corniceGeo.dispose();

    // Inset horizontal frost-stone stringcourse belt (strictly |x| <= 0.992m)
    const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.984, 0.072, L.wallD + 0.056, 0.010, 2, 2.5));
    const beltMesh = makeMesh('wall_dado_cap_belt', beltGeo, matSnow);
    beltMesh.position.set(0, L.dadoH + 0.022, 0);
    animGroup.add(beltMesh);
    beltGeo.dispose();

    // ---- 2. SECONDARY FRONT BUTTRESSES, RECESSED ALCOVE & PORTCULLIS GRATE ----
    const buttressH = L.shaftH + 0.04;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW, buttressH, L.buttressD + 0.04, 0.016, {
        segments: 2, smoothness: 2.4, taper: 0.84, taperAnchor: 'bottom'
    }));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW + 0.04, L.dadoH + 0.04, L.buttressD + 0.09, 0.016, 2, 2.5));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW + 0.03, 0.09, L.buttressD + 0.06, 0.012, 2, 2.5));
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.018, 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * L.buttressX;

        const shoe = makeMesh(`buttress_shoe_${tag}`, shoeGeo, matTrim);
        shoe.position.set(bx, (L.dadoH + 0.04) * 0.5, L.wallD * 0.5 + 0.05);
        animGroup.add(shoe);

        const col = markNamedPart(makeMesh(`wall_buttress_${tag}`, buttressGeo, matWall));
        col.position.set(bx, L.dadoH + buttressH * 0.5 - 0.02, L.wallD * 0.5 + L.buttressD * 0.42);
        animGroup.add(col);

        const cap = makeMesh(`buttress_cap_${tag}`, capGeo, matTrim);
        cap.position.set(bx, L.wallH - L.corniceH - 0.04, L.wallD * 0.5 + L.buttressD * 0.46);
        animGroup.add(cap);

        const ironBand = makeMesh(`buttress_iron_band_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW + 0.014, 0.058, L.buttressD + 0.056, 0.008, 1, 2.6)), matIron);
        ironBand.position.set(bx, L.dadoH + L.shaftH * 0.34, L.wallD * 0.5 + L.buttressD * 0.42);
        animGroup.add(ironBand);

        for (const rOff of [-0.075, 0.075]) {
            const rv = makeMesh(`buttress_rivet_${tag}_${rOff > 0 ? 1 : 2}`, rivetGeo, matIron);
            rv.position.set(bx + rOff, L.dadoH + L.shaftH * 0.34, L.wallD * 0.5 + L.buttressD * 0.42 + (L.buttressD + 0.056) * 0.5);
            animGroup.add(rv);
        }
    }
    buttressGeo.dispose();
    shoeGeo.dispose();
    capGeo.dispose();
    rivetGeo.dispose();

    // Central recessed embrasure alcove on +Z (back plane stays proud of wallD * 0.5)
    const alcoveD = 0.14;
    const alcoveZ = L.wallD * 0.5 + alcoveD * 0.5 - 0.015;
    const alcoveGeo = makeRecessedPanel(L.alcoveW, L.alcoveH, alcoveD, 0.085, 0.095, 0.012, { face: '+z' });
    const alcoveMesh = markNamedPart(makeMesh('wall_frost_alcove', alcoveGeo, matTrim));
    alcoveMesh.position.set(0, L.alcoveY, alcoveZ);
    animGroup.add(alcoveMesh);
    alcoveGeo.dispose();

    // Recessed frost-iron grate bars inside the alcove (vertical + horizontal offset in Z for zero Z-fighting)
    const grateZ = alcoveZ + 0.010;
    const vBarGeo = makeRoundedBox(0.026, L.alcoveH - 0.15, 0.026, 0.006, 1, 2.4);
    for (const [idx, gx] of [-0.20, 0.0, 0.20].entries()) {
        const vBar = makeMesh(`alcove_grate_v_${idx + 1}`, vBarGeo, matIron);
        vBar.position.set(gx, L.alcoveY, grateZ);
        animGroup.add(vBar);
    }
    vBarGeo.dispose();

    const hBarGeo = makeRoundedBox(L.alcoveW - 0.15, 0.028, 0.024, 0.006, 1, 2.4);
    for (const [idx, gy] of [-0.22, 0.22].entries()) {
        const hBar = makeMesh(`alcove_grate_h_${idx + 1}`, hBarGeo, matIron);
        hBar.position.set(0, L.alcoveY + gy, grateZ + 0.016);
        animGroup.add(hBar);
    }
    hBarGeo.dispose();

    // Nordic pointed arch keystone + rune crest tablet above alcove
    const keystonePts = [
        [-0.18, -0.06], [0.18, -0.06], [0.22, 0.08], [0.0, 0.24], [-0.22, 0.08]
    ];
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, 0.14, 0.014, { axis: 'z', cornerRadius: 0.012 }));
    const keystoneMesh = markNamedPart(makeMesh('wall_frost_keystone', keystoneGeo, matTrim));
    keystoneMesh.position.set(0, L.alcoveY + L.alcoveH * 0.5 + 0.04, L.wallD * 0.5 + 0.055);
    animGroup.add(keystoneMesh);
    keystoneGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.28, 0.044, 0.010, 2, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('wall_rune_plaque', plaqueGeo, matWall));
    plaqueMesh.position.set(0, L.alcoveY, L.wallD * 0.5 + 0.015);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('wall_frost_crest_decal', plaqueMesh, decalMat, [0.23, 0.23], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // ---- 3. REAR RAMPART WALKWAY, CORBELS & GUARD RAIL (-Z BACK-3/4 POLISH) ----
    const walkwayGeo = makeRoundedBox(1.984, L.walkwayH, L.walkwayD, 0.012, 2, 2.5);
    const walkwayMesh = markNamedPart(makeMesh('rear_rampart_walkway', walkwayGeo, matTrim));
    walkwayMesh.position.set(0, L.walkwayY, -(L.wallD * 0.5 + L.walkwayD * 0.5 - 0.02));
    animGroup.add(walkwayMesh);
    walkwayGeo.dispose();

    const corbelPts = [
        [0, 0], [0.28, 0], [0.28, -0.09], [0.12, -0.24], [0, -0.34]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.12, 0.010, { axis: 'x', cornerRadius: 0.008 }));
    corbelGeo.rotateY(Math.PI);
    for (const [idx, cx] of [-0.66, 0.0, 0.66].entries()) {
        const corbel = makeMesh(`rear_corbel_${idx + 1}`, corbelGeo, matTrim);
        corbel.position.set(cx, L.walkwayY - L.walkwayH * 0.45, -L.wallD * 0.5 + 0.02);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // Rear recessed inspection niche & iron tie rings
    const rearNicheGeo = makeRecessedPanel(0.92, Math.min(1.02, L.shaftH * 0.48), 0.10, 0.07, 0.06, 0.010, { face: '-z' });
    const rearNiche = makeMesh('rear_wall_niche', rearNicheGeo, matTrim);
    rearNiche.position.set(0, L.dadoH + L.shaftH * 0.36, -(L.wallD * 0.5 + 0.03));
    animGroup.add(rearNiche);
    rearNicheGeo.dispose();

    // Rear forged-iron walkway stanchions + handrail
    const railZ = -(L.wallD * 0.5 + L.walkwayD - 0.055);
    const railTopY = L.walkwayY + 0.46;
    const postGeo = makeRoundedBox(0.042, 0.48, 0.042, 0.008, 1, 2.5);
    for (const [idx, rx] of [-0.78, 0.0, 0.78].entries()) {
        const post = makeMesh(`rear_rail_post_${idx + 1}`, postGeo, matIron);
        post.position.set(rx, L.walkwayY + 0.24, railZ);
        animGroup.add(post);
    }
    postGeo.dispose();

    const topRailGeo = makeRoundedBox(1.88, 0.042, 0.048, 0.008, 1, 2.5);
    const topRail = makeMesh('rear_handrail_bar', topRailGeo, matIron);
    topRail.position.set(0, railTopY, railZ);
    animGroup.add(topRail);
    topRailGeo.dispose();

    // ---- 4. ANTI-TILING CHISELED ASHLAR BLOCKS & ASYMMETRIC GLACIAL CRYSTALS ----
    const ashlarSpecs = [
        [-0.36, L.dadoH + L.shaftH * 0.82, L.wallD * 0.5 + 0.008, 0.26, 0.14],
        [0.42, L.dadoH + L.shaftH * 0.18, L.wallD * 0.5 + 0.008, 0.24, 0.13],
        [-0.48, L.dadoH + L.shaftH * 0.22, -(L.wallD * 0.5 + 0.008), 0.28, 0.14],
        [0.54, L.dadoH + L.shaftH * 0.72, -(L.wallD * 0.5 + 0.008), 0.25, 0.13],
        [-0.76, L.dadoH + L.shaftH * 0.62, -(L.wallD * 0.5 + 0.008), 0.22, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const blockGeo = makeRoundedBox(aw, ah, 0.028, 0.007, 1, 2.4);
        const block = makeMesh(`wall_ashlar_block_${i + 1}`, blockGeo, i % 2 === 0 ? matTrim : matWall);
        block.position.set(ax, ay, az);
        block.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(block);
        blockGeo.dispose();
    }

    // Asymmetric glacial crystal cluster at lower-left buttress foot (strictly |x| <= 0.94)
    const shardSpecs = [
        [0.54, 0.24, L.wallD * 0.5 + 0.11, 0.075, 0.44, 0.18, -0.22],
        [0.44, 0.16, L.wallD * 0.5 + 0.13, 0.055, 0.30, 0.26, 0.16],
        [0.62, 0.14, L.wallD * 0.5 + 0.16, 0.048, 0.24, -0.14, -0.34]
    ];
    for (let i = 0; i < shardSpecs.length; i++) {
        const [sx, sy, sz, sr, sh, rx, rz] = shardSpecs[i];
        const shardGeo = makeFaceted(new THREE.ConeGeometry(sr, sh, 6));
        const shard = makeMesh(`glacial_crystal_base_${i + 1}`, shardGeo, matCrystal);
        shard.position.set(sx, sy, sz);
        shard.rotation.set(rx, rand() * 1.4, rz);
        animGroup.add(shard);
    }

    // Hanging faceted icicles under front cornice overhang (strictly |x| <= 0.92)
    const icicleXs = [-0.84, -0.46, -0.12, 0.28, 0.62, 0.88];
    for (let i = 0; i < icicleXs.length; i++) {
        const ih = 0.16 + (i % 3) * 0.07;
        const ir = 0.022 + (i % 2) * 0.008;
        const iciGeo = makeFaceted(new THREE.ConeGeometry(ir, ih, 5));
        iciGeo.rotateX(Math.PI);
        const ici = makeMesh(`cornice_icicle_${i + 1}`, iciGeo, matCrystal);
        ici.position.set(icicleXs[i], L.wallH - L.corniceH - ih * 0.44, L.wallD * 0.5 + 0.042);
        animGroup.add(ici);
    }

    // ---- 5. STRUCTURE KNOB 1: TOP PARAPET CROWN (crenelated | ice_spires | flat_parapet) ----
    if (topTrimStyle === 'crenelated') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.merlonW, L.merlonH, L.merlonD, 0.016, {
            segments: 2, smoothness: 2.4, taper: 0.90, taperAnchor: 'bottom'
        }));
        const capSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.merlonW + 0.04, 0.068, L.merlonD + 0.04, 0.012, 2, 2.5));
        const snowCapGeo = makeSmoothBlob(0.16, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.4, scaleX: 1.25, scaleY: 0.26, scaleZ: 0.78, seed: 17 });

        for (const [idx, mx] of [-0.66, 0.0, 0.66].entries()) {
            const m = markNamedPart(makeMesh(`parapet_merlon_${idx + 1}`, merlonGeo, matWall));
            m.position.set(mx, L.wallH + L.merlonH * 0.5 - 0.015, 0.08);
            animGroup.add(m);

            const mCap = makeMesh(`parapet_merlon_cap_${idx + 1}`, capSlabGeo, matTrim);
            mCap.position.set(mx, L.wallH + L.merlonH + 0.012, 0.08);
            animGroup.add(mCap);

            const mSnow = makeMesh(`parapet_merlon_snow_${idx + 1}`, snowCapGeo, matSnow);
            mSnow.position.set(mx, L.wallH + L.merlonH + 0.048, 0.08);
            animGroup.add(mSnow);
        }
        merlonGeo.dispose();
        capSlabGeo.dispose();
        snowCapGeo.dispose();
    } else if (topTrimStyle === 'ice_spires') {
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.28, 0.26, 0.014, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pl = markNamedPart(makeMesh(`spire_plinth_${tag}`, plinthGeo, matTrim));
            pl.position.set(sgn * 0.68, L.wallH + 0.13, 0.06);
            animGroup.add(pl);

            const spikeGeo = makeFaceted(new THREE.ConeGeometry(0.085, 0.48, 6));
            const spike = makeMesh(`spire_crystal_side_${tag}`, spikeGeo, matCrystal);
            spike.position.set(sgn * 0.68, L.wallH + 0.46, 0.06);
            spike.rotation.z = sgn * -0.10;
            animGroup.add(spike);
        }
        plinthGeo.dispose();

        const centerPlinth = markNamedPart(makeMesh('spire_center_plinth', bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.22, 0.28, 0.014, 2, 2.5)), matTrim));
        centerPlinth.position.set(0, L.wallH + 0.10, 0.06);
        animGroup.add(centerPlinth);

        const crownSpireSpecs = [
            [0.0, 0.50, 0.06, 0.12, 0.68, 0.04, 0.0],
            [-0.14, 0.36, 0.04, 0.075, 0.44, 0.08, 0.24],
            [0.15, 0.34, 0.08, 0.070, 0.40, -0.06, -0.26]
        ];
        for (let i = 0; i < crownSpireSpecs.length; i++) {
            const [cx, cy, cz, cr, ch, rx, rz] = crownSpireSpecs[i];
            const cGeo = makeFaceted(new THREE.ConeGeometry(cr, ch, 6));
            const cMesh = makeMesh(`crown_ice_spire_${i + 1}`, cGeo, matCrystal);
            cMesh.position.set(cx, L.wallH + cy, cz);
            cMesh.rotation.set(rx, i * 0.9, rz);
            animGroup.add(cMesh);
        }
    } else {
        const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.98, 0.14, L.wallD + 0.02, 0.016, 2, 2.5));
        const coping = markNamedPart(makeMesh('parapet_flat_coping', copingGeo, matSnow));
        coping.position.set(0, L.wallH + 0.06, 0.02);
        animGroup.add(coping);
        copingGeo.dispose();

        const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.18, 0.11, 0.014, 1, 2.5));
        for (const [idx, bx] of [-0.74, -0.25, 0.25, 0.74].entries()) {
            const bol = makeMesh(`parapet_bollard_${idx + 1}`, bollardGeo, matIron);
            bol.position.set(bx, L.wallH + 0.20, 0.08);
            animGroup.add(bol);
        }
        bollardGeo.dispose();
    }

    // ---- 6. STRUCTURE KNOB 2: FORGED IRON FROST BRAZIERS (hasFrostBraziers) ----
    if (hasFrostBraziers) {
        const sconceY = L.dadoH + L.shaftH * 0.68;
        const sconceZ = L.wallD * 0.5 + L.buttressD + 0.04;
        const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.22, 0.036, 0.008, 1, 2.6));
        const bowlGeo = makeFaceted(new THREE.CylinderGeometry(0.088, 0.048, 0.09, 6));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * L.buttressX;

            const plate = makeMesh(`brazier_plate_${tag}`, backplateGeo, matIron);
            plate.position.set(bx, sconceY, L.wallD * 0.5 + L.buttressD - 0.015);
            animGroup.add(plate);

            makeStrutBetween(
                `brazier_arm_${tag}`,
                [bx, sconceY - 0.05, L.wallD * 0.5 + L.buttressD - 0.02],
                [bx, sconceY + 0.03, sconceZ + 0.06],
                [0.016, 0.014],
                matIron,
                { embed: 0.015, radialSeg: 6, parent: animGroup }
            );

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, sconceY + 0.06, sconceZ + 0.06);
            animGroup.add(bowl);

            const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCrystalCore, 0));
            const core = markNamedPart(makeMesh(`brazier_frost_core_${tag}`, coreGeo, matCore, false));
            core.position.set(bx, sconceY + 0.14, sconceZ + 0.06);
            core.scale.set(0.85, 1.35, 0.85);
            animGroup.add(core);
        }

        // Rear walkway lantern sconce on -Z for back_34 night readability
        const rearLanternY = L.walkwayY + 0.52;
        makeStrutBetween(
            'rear_lantern_arm',
            [0.36, rearLanternY, -L.wallD * 0.5 + 0.02],
            [0.36, rearLanternY, -(L.wallD * 0.5 + 0.14)],
            [0.014, 0.012],
            matIron,
            { embed: 0.015, radialSeg: 6, parent: animGroup }
        );
        const rearBowl = makeMesh('rear_lantern_cap', bowlGeo, matIron);
        rearBowl.position.set(0.36, rearLanternY - 0.04, -(L.wallD * 0.5 + 0.14));
        animGroup.add(rearBowl);

        const rearCore = makeMesh('rear_lantern_core', makeFaceted(new THREE.OctahedronGeometry(0.044, 0)), matCore, false);
        rearCore.position.set(0.36, rearLanternY - 0.11, -(L.wallD * 0.5 + 0.14));
        animGroup.add(rearCore);

        backplateGeo.dispose();
        bowlGeo.dispose();
    }

    // ---- 7. SOCKETS, COLLIDER & FINALIZATION ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.alcoveY, L.wallD * 0.5 + 0.08], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_ice_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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