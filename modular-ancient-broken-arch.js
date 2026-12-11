// Asset: modular_ancient_broken_arch | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | Pivot: bottom-center | Grid: 2.0m locked
// Features: 2.000m flat-mating piers, voussoir broken arch, 3 damage states, climbing vines, rune brazier & decal

export const meta = {
    id: 'modular_ancient_broken_arch',
    name: 'Modular Ancient Broken Arch',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall', 'ruin_cover'],
    sceneTags: ['dungeon', 'ancient', 'ruin', 'arch', 'broken', 'modular', 'stone', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_ruin', options: ['mossy_ruin', 'sandstone_temple', 'obsidian_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        damageLevel: { type: 'select', group: 'structure', default: 'breached', options: ['cracked', 'breached', 'collapsed'] },
        hasVineOvergrowth: { type: 'boolean', group: 'structure', default: true },
        hasRuneBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Breached Mossy Arch',
            values: { colorway: 'mossy_ruin', accentColor: '', wallHeight: 3.0, damageLevel: 'breached', hasVineOvergrowth: true, hasRuneBrazier: true, nightMode: false }
        },
        compact_min: {
            label: 'Collapsed Bare Ruin',
            values: { colorway: 'mossy_ruin', accentColor: '', wallHeight: 2.6, damageLevel: 'collapsed', hasVineOvergrowth: false, hasRuneBrazier: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Cracked Temple Arch',
            values: { colorway: 'sandstone_temple', accentColor: '', wallHeight: 3.4, damageLevel: 'cracked', hasVineOvergrowth: true, hasRuneBrazier: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Obsidian Crypt Night',
            values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', wallHeight: 3.0, damageLevel: 'breached', hasVineOvergrowth: false, hasRuneBrazier: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Overgrown Desert Collapse',
            values: { colorway: 'sandstone_temple', accentColor: '#FF9E2C', wallHeight: 3.2, damageLevel: 'collapsed', hasVineOvergrowth: true, hasRuneBrazier: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_ancient_broken_wall', 'modular_ancient_flagstone_floor', 'ancient_rune_obelisk_pillar', 'stylized_dungeon_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_ruin', 'sandstone_temple', 'obsidian_crypt'], 'mossy_ruin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const damageLevel = pick(options.damageLevel, ['cracked', 'breached', 'collapsed'], 'breached');
    const hasVineOvergrowth = options.hasVineOvergrowth !== undefined ? Boolean(options.hasVineOvergrowth) : true;
    const hasRuneBrazier = options.hasRuneBrazier !== undefined ? Boolean(options.hasRuneBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, damageLevel, hasVineOvergrowth, hasRuneBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_ruin: {
            stone: '#737D7A', trim: '#535C59', innerCore: '#454C4A',
            moss: '#467D42', vine: '#2E5C32', iron: '#363C45', brass: '#B88D44', glow: '#3FB950'
        },
        sandstone_temple: {
            stone: '#C6AA80', trim: '#977C58', innerCore: '#7A6345',
            moss: '#637A42', vine: '#485E32', iron: '#3E3A36', brass: '#D4A24C', glow: '#FF9E2C'
        },
        obsidian_crypt: {
            stone: '#4B5260', trim: '#343A46', innerCore: '#262B34',
            moss: '#3A5E58', vine: '#264540', iron: '#2A303A', brass: '#9E8752', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_ruin;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.38,
        archSpanW: 1.12,
        sidePierW: 0.44,
        dadoH: 0.44,
        impostY: Math.min(wallHeight - 0.96, 1.88),
        rArch: 0.56,
        corniceH: 0.20,
        thresholdH: 0.048,
        pierHL: damageLevel === 'collapsed' ? wallHeight * 0.78 : wallHeight - 0.20,
        pierHR: damageLevel === 'collapsed' ? wallHeight * 0.60 : (damageLevel === 'breached' ? wallHeight * 0.76 : wallHeight - 0.20)
    });

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_arch_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_arch_core', 'stone_mineral', {
        color: pal.innerCore, roughness: 0.92, metalness: 0.01, aoYRange: [0, L.wallH]
    });
    const matMoss = makeMat('mat_arch_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.80, metalness: 0.01, microTexture: true, microKind: 'bark', aoYRange: [0, L.wallH]
    });
    const matVine = makeMat('mat_arch_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'bark'
    });
    const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_arch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_arch_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.42;
        ctx.strokeStyle = '#1E242B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.moveTo(cx - r * 0.42, cy - r * 0.18);
        ctx.lineTo(cx, cy - r * 0.52);
        ctx.lineTo(cx + r * 0.42, cy - r * 0.18);
        ctx.moveTo(cx - r * 0.34, cy + r * 0.26);
        ctx.lineTo(cx + r * 0.34, cy + r * 0.26);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.72, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_ruin;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_core) matByName.mat_arch_core.color.set(p.innerCore);
        if (matByName.mat_arch_moss) matByName.mat_arch_moss.color.set(p.moss);
        if (matByName.mat_arch_vine) matByName.mat_arch_vine.color.set(p.vine);
        if (matByName.mat_arch_iron) matByName.mat_arch_iron.color.set(p.iron);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_glow) {
            matByName.mat_arch_glow.color.set(g);
            setDayEmissive(matByName.mat_arch_glow, g, 0.28);
            setNightEmissive(matByName.mat_arch_glow, g, 1.55);
        }
        if (matByName.mat_arch_rune_decal) {
            setDayEmissive(matByName.mat_arch_rune_decal, g, 0.12);
            setNightEmissive(matByName.mat_arch_rune_decal, g, 0.95);
        }
    });

    const leftColParts = [];
    const rightColParts = [];
    const headerColParts = [];

    // 1. Primary 2.000m Grid-Locked Structural Piers (flatAxes: ['x'] flush at x = +-1.000m)
    const pierConfigs = [
        { tag: 'l', sgn: -1, h: L.pierHL, bucket: leftColParts },
        { tag: 'r', sgn: 1, h: L.pierHR, bucket: rightColParts }
    ];
    for (const cfg of pierConfigs) {
        const cx = cfg.sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(
            `arch_pier_${cfg.tag}`,
            makeRoundedBox(L.sidePierW, cfg.h, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matStone
        ));
        pier.position.set(cx, cfg.h * 0.5, 0);
        animGroup.add(pier);
        cfg.bucket.push(pier);

        // Stepped base dado plinth (strictly inset to |x| <= 0.992m)
        const dadoW = L.sidePierW - 0.016;
        const dado = markNamedPart(makeMesh(
            `arch_dado_${cfg.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(dadoW, L.dadoH, L.wallD + 0.064, 0.014, 1, smooth)),
            matTrim
        ));
        dado.position.set(cfg.sgn * (0.992 - dadoW * 0.5), L.dadoH * 0.5, 0);
        animGroup.add(dado);
        cfg.bucket.push(dado);

        // Inner jamb pilaster lining the archway
        const pilH = Math.min(L.impostY, cfg.h - 0.04);
        const pilaster = markNamedPart(makeMesh(
            `arch_pilaster_${cfg.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.13, pilH, L.wallD + 0.042, 0.012, 1, smooth)),
            matTrim
        ));
        pilaster.position.set(cfg.sgn * (L.archSpanW * 0.5 + 0.065), pilH * 0.5, 0);
        animGroup.add(pilaster);
        cfg.bucket.push(pilaster);

        // Impost capital block supporting the arch springing
        if (cfg.h >= L.impostY - 0.05) {
            const impW = L.sidePierW - 0.018;
            const impost = markNamedPart(makeMesh(
                `arch_impost_${cfg.tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(impW, 0.14, L.wallD + 0.088, 0.014, 1, smooth)),
                matTrim
            ));
            impost.position.set(cfg.sgn * (0.992 - impW * 0.5), L.impostY, 0);
            animGroup.add(impost);
            cfg.bucket.push(impost);
        }

        // Back-face wrought-iron masonry tie-clamp for back_34 richness
        const anchorPlate = makeMesh(
            `rear_tie_plate_${cfg.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.16, 0.024, 0.008, 1, 2.4)),
            matIron
        );
        anchorPlate.position.set(cx, L.dadoH + 0.62, -(L.wallD * 0.5 + 0.010));
        animGroup.add(anchorPlate);

        const anchorPin = makeMesh(
            `rear_tie_pin_${cfg.tag}`,
            makeRoundedBox(0.036, 0.24, 0.036, 0.008, 1, 2.4),
            matBrass
        );
        anchorPin.position.set(cx, L.dadoH + 0.62, -(L.wallD * 0.5 + 0.024));
        animGroup.add(anchorPin);
    }

    // 2. Walkable Cracked Threshold Flagstones (between piers, zero coplanar overlap)
    const flagSpecs = [
        { x: -0.34, w: 0.38, d: L.wallD + 0.11, ry: 0.02 },
        { x: 0.02, w: 0.32, d: L.wallD + 0.09, ry: -0.03 },
        { x: 0.36, w: 0.36, d: L.wallD + 0.12, ry: 0.015 }
    ];
    for (let i = 0; i < flagSpecs.length; i++) {
        const fs = flagSpecs[i];
        const slab = makeMesh(
            `threshold_flagstone_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(fs.w, L.thresholdH, fs.d, 0.010, 1, 2.3)),
            i === 1 ? matStone : matTrim
        );
        slab.position.set(fs.x, L.thresholdH * 0.5, (rand() - 0.5) * 0.018);
        slab.rotation.y = fs.ry;
        animGroup.add(slab);
    }

    // 3. Sculpted Arch Voussoirs (9-wedge semicircular arch; selectively sheared by damageLevel)
    const archCenterY = L.impostY + 0.04;
    const voussoirCount = 9;
    const activeVoussoirs = damageLevel === 'cracked'
        ? [0, 1, 2, 3, 4, 5, 6, 7, 8]
        : (damageLevel === 'breached' ? [0, 1, 2, 3, 4, 7, 8] : [0, 1, 2, 8]);

    for (const idx of activeVoussoirs) {
        const ang = Math.PI - ((idx + 0.5) / voussoirCount) * Math.PI;
        const isKeystone = idx === 4;
        const wedgeH = isKeystone ? 0.30 : (0.22 + (idx % 2) * 0.025);
        const wedgeBotW = isKeystone ? 0.11 : 0.095;
        const wedgeTopW = isKeystone ? 0.18 : 0.145;
        const wedgeD = L.wallD + (isKeystone ? 0.092 : (idx % 2 === 0 ? 0.058 : 0.044));

        const pts = [
            [-wedgeBotW, -wedgeH * 0.5],
            [wedgeBotW, -wedgeH * 0.5],
            [wedgeTopW, wedgeH * 0.5],
            [-wedgeTopW, wedgeH * 0.5]
        ];
        const vGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, wedgeD, 0.012, { axis: 'z', cornerRadius: 0.010 }));
        const vMesh = markNamedPart(makeMesh(isKeystone ? 'arch_keystone' : `arch_voussoir_${idx + 1}`, vGeo, isKeystone ? matTrim : matStone));
        const rMid = L.rArch + wedgeH * 0.44;
        const droop = (damageLevel === 'breached' && idx === 4) ? -0.028 : 0;
        vMesh.position.set(Math.cos(ang) * rMid, archCenterY + Math.sin(ang) * rMid + droop, 0);
        vMesh.rotation.z = ang - Math.PI * 0.5 + (damageLevel === 'breached' && idx === 4 ? -0.09 : (rand() - 0.5) * 0.025);
        animGroup.add(vMesh);
        if (damageLevel === 'cracked') headerColParts.push(vMesh);
        vGeo.dispose();
    }

    // 4. Upper Spandrel / Cornice & Jagged Fracture Masonry by damageLevel
    if (damageLevel === 'cracked') {
        const spandrelH = Math.max(0.24, L.wallH - L.corniceH - (archCenterY + L.rArch * 0.65));
        const spandrelL = markNamedPart(makeMesh(
            'arch_spandrel_l',
            makeRoundedBox(0.36, spandrelH, L.wallD - 0.016, 0.010, 1, smooth),
            matStone
        ));
        spandrelL.position.set(-0.56, L.wallH - L.corniceH - spandrelH * 0.5, 0);
        const spandrelR = markNamedPart(makeMesh(
            'arch_spandrel_r',
            makeRoundedBox(0.36, spandrelH, L.wallD - 0.016, 0.010, 1, smooth),
            matStone
        ));
        spandrelR.position.set(0.56, L.wallH - L.corniceH - spandrelH * 0.5, 0);
        animGroup.add(spandrelL, spandrelR);

        // Full 2.000m flat-mating cornice cap with central hairline crack reveal
        const corniceL = markNamedPart(makeMesh(
            'arch_cornice_l',
            makeRoundedBox(1.06, L.corniceH, L.wallD + 0.082, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matTrim
        ));
        corniceL.position.set(-0.47, L.wallH - L.corniceH * 0.5, 0);
        const corniceR = markNamedPart(makeMesh(
            'arch_cornice_r',
            makeRoundedBox(0.92, L.corniceH, L.wallD + 0.082, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matTrim
        ));
        corniceR.position.set(0.54, L.wallH - L.corniceH * 0.5, 0);
        animGroup.add(corniceL, corniceR);
        headerColParts.push(spandrelL, spandrelR, corniceL, corniceR);
    } else if (damageLevel === 'breached') {
        // Left cornice stub flush at x = -1.000m, sheared off near the keystone
        const stubW = 0.78;
        const corniceStub = markNamedPart(makeMesh(
            'arch_cornice_stub_l',
            makeRoundedBox(stubW, L.corniceH, L.wallD + 0.082, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matTrim
        ));
        corniceStub.position.set(-1.0 + stubW * 0.5, L.wallH - L.corniceH * 0.5, 0);
        animGroup.add(corniceStub);
        leftColParts.push(corniceStub);

        // Jagged inner rubble core & broken crown blocks along the breach
        const breachBlocks = [
            { x: -0.22, y: L.wallH - 0.24, w: 0.20, h: 0.16, d: L.wallD - 0.04, rz: -0.14 },
            { x: -0.44, y: L.wallH - 0.36, w: 0.24, h: 0.18, d: L.wallD - 0.02, rz: -0.06 },
            { x: 0.74, y: L.pierHR + 0.05, w: 0.32, h: 0.15, d: L.wallD - 0.02, rz: 0.08 },
            { x: 0.62, y: L.pierHR + 0.12, w: 0.18, h: 0.14, d: L.wallD - 0.08, rz: -0.12 }
        ];
        for (let i = 0; i < breachBlocks.length; i++) {
            const bb = breachBlocks[i];
            const blk = makeMesh(
                `breach_fracture_stone_${i + 1}`,
                bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(bb.w, bb.h, bb.d, 0.018, 1, 2.2))),
                i % 2 === 0 ? matCore : matStone
            );
            blk.position.set(bb.x, bb.y, (rand() - 0.5) * 0.02);
            blk.rotation.z = bb.rz;
            animGroup.add(blk);
        }
    } else {
        // Collapsed state: rugged jagged crowns on both shortened piers
        const collapseCrowns = [
            { x: -0.80, y: L.pierHL + 0.06, w: 0.30, h: 0.16, d: L.wallD - 0.02, rz: 0.06 },
            { x: -0.62, y: L.pierHL + 0.11, w: 0.20, h: 0.18, d: L.wallD - 0.06, rz: -0.11 },
            { x: 0.80, y: L.pierHR + 0.05, w: 0.30, h: 0.15, d: L.wallD - 0.02, rz: -0.07 },
            { x: 0.64, y: L.pierHR + 0.09, w: 0.18, h: 0.14, d: L.wallD - 0.08, rz: 0.14 }
        ];
        for (let i = 0; i < collapseCrowns.length; i++) {
            const cc = collapseCrowns[i];
            const blk = makeMesh(
                `collapsed_crown_stone_${i + 1}`,
                bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(cc.w, cc.h, cc.d, 0.018, 1, 2.2))),
                i % 2 === 0 ? matStone : matCore
            );
            blk.position.set(cc.x, cc.y, (rand() - 0.5) * 0.02);
            blk.rotation.z = cc.rz;
            animGroup.add(blk);
        }
    }

    // 5. Anti-Tiling Ashlar Relief Stones (front +Z and back -Z, strictly inboard of |x| <= 0.96m)
    const ashlarSpecs = [
        { x: -0.78, y: 0.78, z: L.wallD * 0.5 + 0.010, w: 0.26, h: 0.14 },
        { x: -0.76, y: 1.44, z: L.wallD * 0.5 + 0.012, w: 0.22, h: 0.13 },
        { x: 0.77, y: 0.96, z: L.wallD * 0.5 + 0.011, w: 0.25, h: 0.14 },
        { x: -0.77, y: 1.58, z: -(L.wallD * 0.5 + 0.011), w: 0.26, h: 0.15 },
        { x: 0.78, y: 1.28, z: -(L.wallD * 0.5 + 0.010), w: 0.24, h: 0.14 },
        { x: 0.76, y: 0.66, z: -(L.wallD * 0.5 + 0.012), w: 0.22, h: 0.12 }
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const as = ashlarSpecs[i];
        if (as.y > (as.x < 0 ? L.pierHL - 0.16 : L.pierHR - 0.16)) continue;
        const block = makeMesh(
            `wall_ashlar_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(as.w, as.h, 0.026, 0.008, 1, 2.4)),
            i % 2 === 0 ? matTrim : matStone
        );
        block.position.set(as.x, as.y, as.z);
        block.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(block);
    }

    // 6. Ancient Carved Rune Medallion Boss + Decal on Left Pier Front Face
    const medallion = markNamedPart(makeMesh(
        'rune_medallion_boss',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.115, 0], [0.115, 0.022], [0.098, 0.034], [0, 0.034]
        ], 16)),
        matTrim
    ));
    medallion.rotation.x = Math.PI * 0.5;
    medallion.position.set(-0.77, 1.12, L.wallD * 0.5 - 0.004);
    animGroup.add(medallion);

    mountSurfaceDecal('rune_medallion_decal', medallion, matRuneDecal, [0.175, 0.175], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 7. Fallen Carved Arch Debris & Rubble (for breached / collapsed states, strictly within |x| <= 0.92m)
    if (damageLevel !== 'cracked') {
        const fallenSpecs = [
            { x: 0.64, z: 0.34, w: 0.26, h: 0.18, d: 0.22, ry: 0.42, mat: matStone },
            { x: 0.42, z: 0.44, w: 0.16, h: 0.11, d: 0.14, ry: -0.58, mat: matTrim },
            { x: -0.58, z: -0.34, w: 0.24, h: 0.16, d: 0.20, ry: 0.76, mat: matCore },
            { x: 0.56, z: -0.30, w: 0.18, h: 0.12, d: 0.15, ry: -0.32, mat: matStone }
        ];
        if (damageLevel === 'collapsed') {
            fallenSpecs.push({ x: -0.44, z: 0.38, w: 0.22, h: 0.15, d: 0.18, ry: 1.12, mat: matTrim });
        }
        for (let i = 0; i < fallenSpecs.length; i++) {
            const fb = fallenSpecs[i];
            const rubble = makeMesh(
                `fallen_rubble_${i + 1}`,
                bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(fb.w, fb.h, fb.d, 0.022, 1, 2.2))),
                fb.mat
            );
            rubble.position.set(fb.x, fb.h * 0.5 - 0.008, fb.z);
            rubble.rotation.set((rand() - 0.5) * 0.06, fb.ry, (rand() - 0.5) * 0.06);
            animGroup.add(rubble);
        }
    }

    // 8. Climbing Vines & Moss Cushions (structure toggle: hasVineOvergrowth)
    if (hasVineOvergrowth) {
        const vinePtsL = [
            [-0.86, 0.04, L.wallD * 0.5 + 0.012],
            [-0.82, 0.62, L.wallD * 0.5 + 0.022],
            [-0.70, 1.24, L.wallD * 0.5 + 0.018],
            [-0.64, 1.86, L.wallD * 0.5 + 0.024],
            [-0.56, Math.min(L.pierHL - 0.06, 2.38), L.wallD * 0.5 + 0.012],
            [-0.52, Math.min(L.pierHL + 0.02, 2.46), 0.02]
        ];
        const vineL = markNamedPart(makeMesh(
            'ruin_vine_stem_l',
            makeTaperedTube(vinePtsL, [0.028, 0.024, 0.020, 0.016, 0.014, 0.010], 18, 6),
            matVine
        ));
        animGroup.add(vineL);

        const vinePtsR = [
            [0.82, 0.04, -(L.wallD * 0.5 + 0.012)],
            [0.76, 0.58, -(L.wallD * 0.5 + 0.022)],
            [0.68, 1.18, -(L.wallD * 0.5 + 0.018)],
            [0.66, Math.min(L.pierHR - 0.04, 1.88), -(L.wallD * 0.5 + 0.014)],
            [0.64, Math.min(L.pierHR + 0.03, 1.96), 0.0]
        ];
        const vineR = markNamedPart(makeMesh(
            'ruin_vine_stem_r',
            makeTaperedTube(vinePtsR, [0.024, 0.020, 0.016, 0.012, 0.009], 14, 6),
            matVine
        ));
        animGroup.add(vineR);

        const mossSpecs = [
            { x: -0.76, y: L.dadoH + 0.01, z: L.wallD * 0.5 + 0.01, sx: 1.5, sy: 0.45, sz: 0.85, r: 0.11 },
            { x: -0.62, y: Math.min(L.pierHL, 2.48), z: 0.04, sx: 1.6, sy: 0.42, sz: 1.1, r: 0.12 },
            { x: 0.72, y: L.pierHR + 0.02, z: -0.03, sx: 1.4, sy: 0.45, sz: 1.0, r: 0.11 },
            { x: 0.74, y: L.dadoH + 0.01, z: -(L.wallD * 0.5 + 0.01), sx: 1.3, sy: 0.42, sz: 0.8, r: 0.10 }
        ];
        for (let i = 0; i < mossSpecs.length; i++) {
            const ms = mossSpecs[i];
            const pad = makeMesh(
                `ruin_moss_pad_${i + 1}`,
                makeSmoothBlob(ms.r, { wSeg: 10, hSeg: 7, amp: 0.16, freq: 2.6, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: 31 + i * 17 }),
                matMoss
            );
            pad.position.set(ms.x, ms.y, ms.z);
            animGroup.add(pad);
        }
    }

    // 9. Wrought-Iron Rune Brazier Sconce (structure toggle: hasRuneBrazier)
    if (hasRuneBrazier) {
        const brazierSides = damageLevel === 'cracked' ? [-1, 1] : [-1];
        for (const sgn of brazierSides) {
            const tag = sgn < 0 ? 'l' : 'r';
            const bx = sgn * 0.76;
            const by = 1.62;
            const bz = L.wallD * 0.5;

            const wallPlate = markNamedPart(makeMesh(
                `brazier_plate_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.22, 0.026, 0.008, 1, 2.4)),
                matIron
            ));
            wallPlate.position.set(bx, by, bz + 0.010);
            animGroup.add(wallPlate);

            const armHoriz = makeStrutBetween(
                `brazier_arm_${tag}`,
                [bx, by + 0.05, bz - 0.01],
                [bx, by + 0.05, bz + 0.18],
                0.016, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
            );
            const armBrace = makeStrutBetween(
                `brazier_brace_${tag}`,
                [bx, by - 0.08, bz + 0.005],
                [bx, by + 0.05, bz + 0.15],
                0.012, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
            );
            if (armHoriz && armBrace) { /* mounted via parent */ }

            const bowl = markNamedPart(makeMesh(
                `brazier_bowl_${tag}`,
                bakeConvexEdgeHighlight(makeLatheProfile([
                    [0, 0], [0.036, 0.01], [0.072, 0.045], [0.088, 0.095], [0.074, 0.105], [0.052, 0.068], [0, 0.058]
                ], 12)),
                matBrass
            ));
            bowl.position.set(bx, by + 0.04, bz + 0.18);
            animGroup.add(bowl);

            const crystal = markNamedPart(makeMesh(
                `brazier_rune_ember_${tag}`,
                makeFaceted(new THREE.OctahedronGeometry(0.054, 0)),
                matGlow, false
            ));
            crystal.scale.set(0.85, 1.35, 0.85);
            crystal.position.set(bx, by + 0.145, bz + 0.18);
            animGroup.add(crystal);
        }
    }

    // 10. Standard 2.000m Modular Snap Sockets & Walkthrough Architecture Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.12], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(leftColParts, { name: 'col_arch_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rightColParts, { name: 'col_arch_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (headerColParts.length > 0) {
        addAutoCollider(headerColParts, { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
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