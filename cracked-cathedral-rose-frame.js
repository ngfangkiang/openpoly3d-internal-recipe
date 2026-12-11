// Asset: cracked_cathedral_rose_frame | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m grid-locked Gothic cathedral rose window wall module with open circular tracery, fracture states, stained-glass shards & votive candles.

export const meta = {
    id: 'cracked_cathedral_rose_frame',
    name: 'Cracked Cathedral Rose Frame',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'window_aperture', 'destructible_ruin'],
    sceneTags: ['cathedral', 'gothic', 'rose_window', 'ruin', 'cracked', 'dungeon', 'modular', 'stone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_limestone', options: ['cathedral_limestone', 'obsidian_abbey', 'mossy_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        fractureSeverity: { type: 'select', group: 'structure', default: 'cracked', options: ['weathered', 'cracked', 'shattered'] },
        hasStainedGlass: { type: 'boolean', group: 'structure', default: true },
        hasVotiveCandles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cracked Limestone Rose',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 3.0, fractureSeverity: 'cracked', hasStainedGlass: true, hasVotiveCandles: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Weathered Frame',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 2.6, fractureSeverity: 'weathered', hasStainedGlass: false, hasVotiveCandles: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Obsidian Abbey',
            values: { colorway: 'obsidian_abbey', accentColor: '#9B4DFF', wallHeight: 3.4, fractureSeverity: 'cracked', hasStainedGlass: true, hasVotiveCandles: true, nightMode: false }
        },
        night_or_state: {
            label: 'Candlelit Shattered Night',
            values: { colorway: 'obsidian_abbey', accentColor: '#FF9E2C', wallHeight: 3.0, fractureSeverity: 'shattered', hasStainedGlass: true, hasVotiveCandles: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Shattered Ruin',
            values: { colorway: 'mossy_ruin', accentColor: '#3FB950', wallHeight: 3.2, fractureSeverity: 'shattered', hasStainedGlass: false, hasVotiveCandles: true, nightMode: false }
        }
    },
    relatedAssets: [
        'gothic_vaulted_arch_wall',
        'broken_stone_gargoyle_plinth',
        'cathedral_pew_bench',
        'iron_cathedral_candelabra'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_limestone', 'obsidian_abbey', 'mossy_ruin'], 'cathedral_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const fractureSeverity = pick(options.fractureSeverity, ['weathered', 'cracked', 'shattered'], 'cracked');
    const hasStainedGlass = options.hasStainedGlass !== undefined ? Boolean(options.hasStainedGlass) : true;
    const hasVotiveCandles = options.hasVotiveCandles !== undefined ? Boolean(options.hasVotiveCandles) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, fractureSeverity, hasStainedGlass, hasVotiveCandles, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cathedral_limestone: {
            stone: '#8B857B',
            trim: '#69645C',
            darkStone: '#4B4843',
            iron: '#323842',
            brass: '#C99A48',
            glassA: '#C93B4B',
            glassB: '#2F6FD6',
            wax: '#F2E7D0',
            flame: '#FF9E2C'
        },
        obsidian_abbey: {
            stone: '#585F6B',
            trim: '#3D434D',
            darkStone: '#2B3038',
            iron: '#282E36',
            brass: '#B88D44',
            glassA: '#8E3BD6',
            glassB: '#2C72C9',
            wax: '#EAE1D0',
            flame: '#FF9E2C'
        },
        mossy_ruin: {
            stone: '#6B7669',
            trim: '#4D584C',
            darkStone: '#384237',
            iron: '#2F363B',
            brass: '#A6894A',
            glassA: '#3B8C5A',
            glassB: '#3D7C9E',
            wax: '#E8DFC8',
            flame: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_limestone;
    const flameHex = resolveHex(accentColor, pal.flame);
    const glassAccentHex = resolveHex(accentColor, pal.glassA);

    const bodyTopY = wallHeight - 0.22;
    const sillY = wallHeight * 0.28;
    const rRose = clamp(0.54 + (wallHeight - 2.6) * 0.09, 0.54, 0.60);
    const roseCenterY = sillY + (bodyTopY - sillY) * 0.50;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        pierW: 0.22,
        dadoH: 0.42,
        corniceH: 0.22,
        bodyTopY,
        sillY,
        rRose,
        rOculus: 0.145,
        roseCenterY,
        spandrelHalfW: 0.782,
        spandrelBot: roseCenterY - sillY,
        spandrelTop: bodyTopY - roseCenterY,
        spandrelD: 0.312,
        spokeCount: 12,
        isCracked: fractureSeverity !== 'weathered',
        isShattered: fractureSeverity === 'shattered'
    });

    const matStone = makeMat('mat_rose_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_rose_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone'
    });
    const matDarkStone = makeMat('mat_rose_dark', 'stone_mineral', {
        color: pal.darkStone,
        roughness: 0.90,
        metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_rose_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_rose_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matWax = makeMat('mat_rose_wax', 'primary_surface', {
        color: pal.wax,
        roughness: 0.46,
        metalness: 0.02
    });
    const matGlassRuby = makeMat('mat_rose_glass_ruby', 'glass_clear', {
        color: glassAccentHex,
        roughness: 0.12,
        metalness: 0.14,
        transparent: true,
        opacity: 0.76,
        depthWrite: false,
        side: THREE.FrontSide,
        emissive: glassAccentHex,
        emissiveIntensity: nightMode ? 0.55 : 0.04,
        dayEmissive: glassAccentHex,
        dayEmissiveIntensity: 0.04,
        nightEmissive: glassAccentHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });
    const matGlassCobalt = makeMat('mat_rose_glass_cobalt', 'glass_clear', {
        color: pal.glassB,
        roughness: 0.12,
        metalness: 0.14,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
        side: THREE.FrontSide,
        emissive: pal.glassB,
        emissiveIntensity: nightMode ? 0.35 : 0.03,
        dayEmissive: pal.glassB,
        dayEmissiveIntensity: 0.03,
        nightEmissive: pal.glassB,
        nightEmissiveIntensity: 0.35
    });
    const matFlame = makeMat('mat_rose_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.04,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.40,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalReliefMat = makeCanvasDecal('mat_rose_relief_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(38, 34, 30, 0.72)';
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.lineWidth = 4;
        ctx.strokeStyle = 'rgba(235, 226, 210, 0.38)';
        ctx.strokeRect(32, 32, w - 64, h - 64);

        const cx = w * 0.5;
        const cy = h * 0.5;
        const rLobe = h * 0.22;
        ctx.strokeStyle = 'rgba(42, 38, 34, 0.78)';
        ctx.lineWidth = 7;
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * rLobe * 0.9, cy + Math.sin(ang) * rLobe * 0.9, rLobe * 0.78, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, rLobe * 0.42, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(48, 44, 40, 0.52)';
        ctx.fill();
        ctx.stroke();

        for (const sx of [-1, 1]) {
            const ax = cx + sx * w * 0.29;
            ctx.beginPath();
            ctx.moveTo(ax - 32, h - 38);
            ctx.lineTo(ax - 32, cy - 8);
            ctx.quadraticCurveTo(ax, 34, ax + 32, cy - 8);
            ctx.lineTo(ax + 32, h - 38);
            ctx.stroke();
        }

        ctx.strokeStyle = 'rgba(26, 24, 22, 0.85)';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.64, 18);
        ctx.lineTo(w * 0.58, h * 0.38);
        ctx.lineTo(w * 0.62, h * 0.62);
        ctx.lineTo(w * 0.54, h - 18);
        ctx.stroke();
    }, { width: 512, height: 256, roughness: 0.86, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_limestone;
        const f = rHex(applied.accentColor, p.flame);
        const gA = rHex(applied.accentColor, p.glassA);
        if (matByName.mat_rose_stone) matByName.mat_rose_stone.color.set(p.stone);
        if (matByName.mat_rose_trim) matByName.mat_rose_trim.color.set(p.trim);
        if (matByName.mat_rose_dark) matByName.mat_rose_dark.color.set(p.darkStone);
        if (matByName.mat_rose_iron) matByName.mat_rose_iron.color.set(p.iron);
        if (matByName.mat_rose_brass) matByName.mat_rose_brass.color.set(p.brass);
        if (matByName.mat_rose_wax) matByName.mat_rose_wax.color.set(p.wax);
        if (matByName.mat_rose_glass_ruby) {
            matByName.mat_rose_glass_ruby.color.set(gA);
            setDayEmissive(matByName.mat_rose_glass_ruby, gA, 0.04);
            setNightEmissive(matByName.mat_rose_glass_ruby, gA, 0.55);
        }
        if (matByName.mat_rose_glass_cobalt) {
            matByName.mat_rose_glass_cobalt.color.set(p.glassB);
            setDayEmissive(matByName.mat_rose_glass_cobalt, p.glassB, 0.03);
            setNightEmissive(matByName.mat_rose_glass_cobalt, p.glassB, 0.35);
        }
        if (matByName.mat_rose_flame) {
            matByName.mat_rose_flame.color.set(f);
            setDayEmissive(matByName.mat_rose_flame, f, 0.40);
            setNightEmissive(matByName.mat_rose_flame, f, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Masonry Shell (Flat X-Mating Faces)
    const dadoPlinth = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.048, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    dadoPlinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoPlinth);

    const pierH = L.bodyTopY - L.dadoH;
    const pierGeo = makeRoundedBox(L.pierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - L.pierW * 0.5), L.dadoH + pierH * 0.5, 0);
        animGroup.add(pier);

        const pilaster = markNamedPart(makeMesh(
            `buttress_pilaster_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.145, pierH - 0.04, L.wallD + 0.068, 0.014, 2, 2.5)),
            matTrim
        ));
        pilaster.position.set(sgn * 0.84, L.dadoH + pierH * 0.5, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(
            `pilaster_capital_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.185, 0.11, L.wallD + 0.095, 0.012, 1, 2.6, 1.16)),
            matTrim
        );
        cap.position.set(sgn * 0.84, L.bodyTopY - 0.055, 0);
        animGroup.add(cap);
    }
    pierGeo.dispose();

    const lowerApronH = L.sillY - L.dadoH;
    const lowerApron = markNamedPart(makeMesh(
        'wall_lower_apron',
        makeRecessedPanel(L.spandrelHalfW * 2, lowerApronH, L.spandrelD, 0.075, 0.036, 0.010, { face: '+z' }),
        matStone
    ));
    lowerApron.position.set(0, L.dadoH + lowerApronH * 0.5, 0);
    animGroup.add(lowerApron);

    mountSurfaceDecal('dado_gothic_relief', lowerApron, decalReliefMat, [0.76, Math.min(0.28, lowerApronH * 0.72)], {
        face: '+z',
        surfaceOffset: 0.0045,
        insideRecess: true,
        recessDepth: 0.036,
        conformToSurface: 'auto'
    });

    const sillLedge = markNamedPart(makeMesh(
        'rose_window_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(1.66, 0.088, L.wallD + 0.11, 0.014, 2, 2.5)),
        matTrim
    ));
    sillLedge.position.set(0, L.sillY, 0);
    animGroup.add(sillLedge);

    const outerSpandrelPts = [
        [-L.spandrelHalfW, -L.spandrelBot],
        [L.spandrelHalfW, -L.spandrelBot],
        [L.spandrelHalfW, L.spandrelTop],
        [-L.spandrelHalfW, L.spandrelTop]
    ];
    const roseHolePts = [];
    const holeSegs = 24;
    for (let i = 0; i < holeSegs; i++) {
        const ang = -(i / holeSegs) * Math.PI * 2;
        roseHolePts.push([Math.cos(ang) * L.rRose, Math.sin(ang) * L.rRose]);
    }
    const spandrelGeo = makeBeveledExtrude(outerSpandrelPts, L.spandrelD, 0.008, {
        axis: 'z',
        bevelSegments: 2,
        holes: [roseHolePts]
    });
    const spandrelMesh = markNamedPart(makeMesh('wall_rose_spandrel', spandrelGeo, matStone));
    spandrelMesh.position.set(0, L.roseCenterY, 0);
    animGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.085, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const copingGeo = makeRoundedBox(0.38, 0.042, L.wallD + 0.02, 0.008, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const cx = -0.66 + i * 0.44;
        const coping = makeMesh(`cornice_coping_${i + 1}`, copingGeo, matStone);
        coping.position.set(cx, L.wallH + 0.015, 0);
        if (L.isCracked && i === 2) {
            coping.rotation.z = -0.08;
            coping.position.y -= 0.012;
        }
        animGroup.add(coping);
    }
    copingGeo.dispose();

    // 2. Moulded Rose Frame Voussoirs, Gothic Hood Arch & Fracture Gaps
    const missingVoussoirs = L.isShattered ? new Set([1, 2]) : new Set();
    const crackedVoussoirs = L.isCracked ? new Set([1, 2, 11]) : new Set();
    const voussoirCount = 12;
    const vSegAngle = (Math.PI * 2) / voussoirCount;
    const vChord = 2 * (L.rRose + 0.032) * Math.sin(vSegAngle * 0.46);
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(vChord, 0.095, L.wallD + 0.052, 0.012, 2, 2.4));

    for (let i = 0; i < voussoirCount; i++) {
        if (missingVoussoirs.has(i)) continue;
        const ang = (i + 0.5) * vSegAngle;
        const rRing = L.rRose + 0.028;
        const vx = Math.cos(ang) * rRing;
        const vy = L.roseCenterY + Math.sin(ang) * rRing;
        const vMesh = makeMesh(`rose_voussoir_${i + 1}`, voussoirGeo, i % 2 === 0 ? matTrim : matStone);
        vMesh.position.set(vx, vy, 0);
        vMesh.rotation.z = ang - Math.PI * 0.5;
        if (crackedVoussoirs.has(i)) {
            vMesh.position.x += Math.cos(ang) * 0.018;
            vMesh.position.y += Math.sin(ang) * 0.018;
            vMesh.rotation.z += (i === 1 ? -0.11 : 0.07);
            vMesh.rotation.y = (i === 1 ? 0.09 : -0.05);
        } else {
            vMesh.rotation.z += (rand() - 0.5) * 0.025;
        }
        animGroup.add(vMesh);
    }
    voussoirGeo.dispose();

    // Gothic Pointed Drip-Mold Hood Arch on Both +Z and -Z Faces
    const archSpan = L.rRose + 0.14;
    const hoodPts = [
        [-archSpan, 0.0],
        [-archSpan + 0.06, 0.34],
        [-archSpan * 0.52, 0.62],
        [0, 0.80],
        [archSpan * 0.52, 0.62],
        [archSpan - 0.06, 0.34],
        [archSpan, 0.0],
        [archSpan - 0.075, 0.0],
        [archSpan - 0.12, 0.29],
        [archSpan * 0.45, 0.54],
        [0, 0.70],
        [-archSpan * 0.45, 0.54],
        [-archSpan + 0.12, 0.29],
        [-archSpan + 0.075, 0.0]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, 0.052, 0.008, { axis: 'z', bevelSegments: 2 }));
    for (const [si, zSgn] of [[1, 1], [2, -1]]) {
        const hood = markNamedPart(makeMesh(`gothic_hood_arch_${si}`, hoodGeo, matTrim));
        hood.position.set(0, L.roseCenterY + 0.04, zSgn * (L.spandrelD * 0.5 + 0.012));
        animGroup.add(hood);
    }
    hoodGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.095, 0.11], [0.095, 0.11], [0.062, -0.10], [-0.062, -0.10]], L.wallD + 0.088, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    const keystone = markNamedPart(makeMesh('rose_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.roseCenterY + 0.76, 0);
    if (L.isCracked) keystone.rotation.z = -0.05;
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // 3. Hero Rose Window Stone Tracery (Oculus Hub + 12 Radial Spokes + Cusped Petals)
    const oculusOuterPts = [];
    const oculusHolePts = [];
    for (let i = 0; i < 16; i++) {
        const aOut = (i / 16) * Math.PI * 2;
        const aIn = -(i / 16) * Math.PI * 2;
        oculusOuterPts.push([Math.cos(aOut) * L.rOculus, Math.sin(aOut) * L.rOculus]);
        oculusHolePts.push([Math.cos(aIn) * (L.rOculus * 0.54), Math.sin(aIn) * (L.rOculus * 0.54)]);
    }
    const oculusGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(oculusOuterPts, 0.15, 0.008, { axis: 'z', bevelSegments: 2, holes: [oculusHolePts] }));
    const oculusMesh = markNamedPart(makeMesh('rose_oculus_hub', oculusGeo, matTrim));
    oculusMesh.position.set(0, L.roseCenterY, 0);
    animGroup.add(oculusMesh);
    oculusGeo.dispose();

    const brokenSpokes = L.isShattered
        ? new Set([1, 2, 3, 11])
        : (L.isCracked ? new Set([1, 2]) : new Set());

    const spokeFullLen = L.rRose - L.rOculus + 0.025;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, spokeFullLen, 0.115, 0.007, 1, 2.5));
    const stubGeo = makeFaceted(makeRoundedBox(0.036, spokeFullLen * 0.34, 0.105, 0.006, 1, 2.4));
    const petalArchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.034, 0.095, 0.006, 1, 2.5));

    for (let i = 0; i < L.spokeCount; i++) {
        const ang = (i / L.spokeCount) * Math.PI * 2;
        const dirX = Math.cos(ang);
        const dirY = Math.sin(ang);

        if (brokenSpokes.has(i)) {
            const innerStub = makeMesh(`rose_spoke_stub_in_${i + 1}`, stubGeo, matTrim);
            const rIn = L.rOculus + spokeFullLen * 0.14;
            innerStub.position.set(dirX * rIn, L.roseCenterY + dirY * rIn, 0);
            innerStub.rotation.z = ang - Math.PI * 0.5 + (rand() - 0.5) * 0.12;
            animGroup.add(innerStub);

            if (!L.isShattered || i % 2 === 0) {
                const outerStub = makeMesh(`rose_spoke_stub_out_${i + 1}`, stubGeo, matDarkStone);
                const rOut = L.rRose - spokeFullLen * 0.14;
                outerStub.position.set(dirX * rOut, L.roseCenterY + dirY * rOut, 0);
                outerStub.rotation.z = ang - Math.PI * 0.5 + (rand() - 0.5) * 0.16;
                animGroup.add(outerStub);
            }
        } else {
            const spoke = makeMesh(`rose_spoke_${i + 1}`, spokeGeo, matTrim);
            const rMid = L.rOculus + spokeFullLen * 0.48;
            spoke.position.set(dirX * rMid, L.roseCenterY + dirY * rMid, 0);
            spoke.rotation.z = ang - Math.PI * 0.5 + (rand() - 0.5) * 0.02;
            animGroup.add(spoke);
        }

        const nextIdx = (i + 1) % L.spokeCount;
        if (!brokenSpokes.has(i) && !brokenSpokes.has(nextIdx)) {
            const midAng = ((i + 0.5) / L.spokeCount) * Math.PI * 2;
            const rPetal = L.rRose * 0.78;
            const petal = makeMesh(`rose_petal_cusp_${i + 1}`, petalArchGeo, matStone);
            petal.position.set(Math.cos(midAng) * rPetal, L.roseCenterY + Math.sin(midAng) * rPetal, 0);
            petal.rotation.z = midAng - Math.PI * 0.5;
            animGroup.add(petal);
        }
    }
    spokeGeo.dispose();
    stubGeo.dispose();
    petalArchGeo.dispose();

    // 4. Stained Glass Leadlight Panes & Jagged Broken Shards
    if (hasStainedGlass) {
        const oculusGlass = makeMesh(
            'rose_oculus_glass',
            new THREE.CylinderGeometry(L.rOculus * 0.58, L.rOculus * 0.58, 0.016, 12),
            matGlassRuby,
            false
        );
        oculusGlass.rotation.x = Math.PI * 0.5;
        oculusGlass.position.set(0, L.roseCenterY, 0);
        animGroup.add(oculusGlass);

        const rInnerG = L.rOculus + 0.015;
        const rOuterG = L.rRose - 0.02;
        for (let i = 0; i < L.spokeCount; i++) {
            const nextIdx = (i + 1) % L.spokeCount;
            const a0 = (i / L.spokeCount) * Math.PI * 2 + 0.055;
            const a1 = ((i + 1) / L.spokeCount) * Math.PI * 2 - 0.055;
            const aMid = (a0 + a1) * 0.5;
            const paneBroken = brokenSpokes.has(i) || brokenSpokes.has(nextIdx);
            const gMat = i % 2 === 0 ? matGlassRuby : matGlassCobalt;

            if (paneBroken) {
                if (i % 2 === 0) {
                    const shardPts = [
                        [Math.cos(a0) * rOuterG, Math.sin(a0) * rOuterG],
                        [Math.cos(aMid) * (rOuterG * 0.72), Math.sin(aMid) * (rOuterG * 0.72)],
                        [Math.cos(a1) * rOuterG, Math.sin(a1) * rOuterG]
                    ];
                    const shardGeo = makeBeveledExtrude(shardPts, 0.012, 0.002, { axis: 'z', bevelSegments: 1 });
                    const shard = makeMesh(`stained_glass_shard_${i + 1}`, shardGeo, gMat, false);
                    shard.position.set(0, L.roseCenterY, 0);
                    animGroup.add(shard);
                    shardGeo.dispose();
                }
            } else {
                const panePts = [
                    [Math.cos(a0) * rInnerG, Math.sin(a0) * rInnerG],
                    [Math.cos(a0) * rOuterG, Math.sin(a0) * rOuterG],
                    [Math.cos(aMid) * (rOuterG + 0.015), Math.sin(aMid) * (rOuterG + 0.015)],
                    [Math.cos(a1) * rOuterG, Math.sin(a1) * rOuterG],
                    [Math.cos(a1) * rInnerG, Math.sin(a1) * rInnerG]
                ];
                const paneGeo = makeBeveledExtrude(panePts, 0.014, 0.002, { axis: 'z', bevelSegments: 1 });
                const pane = makeMesh(`stained_glass_pane_${i + 1}`, paneGeo, gMat, false);
                pane.position.set(0, L.roseCenterY, 0);
                animGroup.add(pane);
                paneGeo.dispose();
            }
        }
    }

    // 5. Masonry Fracture Fissures, Protruding Ashlar Blocks & Fallen Rubble
    const ashlarSpecs = [
        [-0.64, L.roseCenterY + 0.56, 0.160, 0.22, 0.12],
        [0.62, L.roseCenterY - 0.56, 0.160, 0.24, 0.13],
        [-0.62, L.roseCenterY - 0.54, -0.160, 0.22, 0.12],
        [0.64, L.roseCenterY + 0.54, -0.160, 0.20, 0.12]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.028, 0.007, 1, 2.5), matTrim);
        block.position.set(ax, ay, az);
        block.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(block);
    }

    if (L.isCracked) {
        const crackSpecs = [
            [0.44, L.roseCenterY + 0.54, 0.162, 0.22, 0.032, 0.72],
            [0.62, L.roseCenterY + 0.70, 0.162, 0.18, 0.026, 0.48],
            [0.44, L.roseCenterY + 0.54, -0.162, 0.22, 0.030, 0.72],
            [-0.48, L.roseCenterY - 0.52, 0.162, 0.18, 0.024, -0.62]
        ];
        for (let i = 0; i < crackSpecs.length; i++) {
            const [cx, cy, cz, cw, ch, rotZ] = crackSpecs[i];
            const crack = makeMesh(`masonry_crack_${i + 1}`, makeFaceted(makeRoundedBox(cw, ch, 0.018, 0.004, 1, 2.2)), matDarkStone);
            crack.position.set(cx, cy, cz);
            crack.rotation.z = rotZ;
            animGroup.add(crack);
        }

        const rubbleCoords = L.isShattered
            ? [[0.38, L.sillY + 0.055, 0.09, 0.13, 0.075], [0.54, 0.045, 0.25, 0.16, 0.095], [0.34, 0.038, 0.28, 0.11, 0.075], [-0.46, 0.042, 0.24, 0.14, 0.085]]
            : [[0.42, L.sillY + 0.052, 0.08, 0.11, 0.068], [0.48, 0.042, 0.25, 0.14, 0.085]];
        for (let i = 0; i < rubbleCoords.length; i++) {
            const [rx, ry, rz, rw, rh] = rubbleCoords[i];
            const chunk = makeMesh(
                `fallen_stone_rubble_${i + 1}`,
                makeFaceted(makeRoundedBox(rw, rh, rw * 0.78, 0.012, 1, 2.2)),
                i % 2 === 0 ? matTrim : matStone
            );
            chunk.position.set(rx, ry, rz);
            chunk.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
            animGroup.add(chunk);
        }
    }

    // 6. Wrought-Iron Sconce & Sill Votive Candles (Asymmetric Focal Accents)
    if (hasVotiveCandles) {
        const bracketPlate = markNamedPart(makeMesh('iron_sconce_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.078, 0.24, 0.032, 0.008, 1, 2.6)), matIron));
        bracketPlate.position.set(-0.84, L.sillY + 0.56, L.wallD * 0.5 + 0.045);
        animGroup.add(bracketPlate);

        const bracketArm = makeMesh('iron_sconce_arm', makeRoundedBox(0.028, 0.032, 0.14, 0.006, 1, 2.6), matIron);
        bracketArm.position.set(-0.84, L.sillY + 0.50, L.wallD * 0.5 + 0.105);
        animGroup.add(bracketArm);

        const dishGeo = makeLatheProfile([[0, 0], [0.048, 0.004], [0.054, 0.020], [0.042, 0.024], [0, 0.016]], 10);
        const sconceDish = makeMesh('iron_sconce_dish', dishGeo, matBrass);
        sconceDish.position.set(-0.84, L.sillY + 0.515, L.wallD * 0.5 + 0.16);
        animGroup.add(sconceDish);

        const candleSpecs = [
            [-0.84, L.sillY + 0.53, L.wallD * 0.5 + 0.16, 0.022, 0.135],
            [-0.56, L.sillY + 0.040, L.wallD * 0.5 + 0.01, 0.026, 0.145],
            [-0.47, L.sillY + 0.040, L.wallD * 0.5 + 0.022, 0.022, 0.095],
            [0.56, L.sillY + 0.040, L.wallD * 0.5 + 0.012, 0.024, 0.115]
        ];
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.026, 0));
        for (let i = 0; i < candleSpecs.length; i++) {
            const [cx, cy, cz, rCandle, cH] = candleSpecs[i];
            const candleGeo = makeLatheProfile([
                [0, 0],
                [rCandle, 0],
                [rCandle * 0.96, cH * 0.85],
                [rCandle * 0.82, cH],
                [0, cH - 0.008]
            ], 8);
            const candle = makeMesh(`votive_candle_${i + 1}`, candleGeo, matWax);
            candle.position.set(cx, cy, cz);
            animGroup.add(candle);
            candleGeo.dispose();

            const flame = makeMesh(`votive_flame_${i + 1}`, flameGeo, matFlame, false);
            flame.scale.set(0.75, 1.55, 0.75);
            flame.position.set(cx, cy + cH + 0.032, cz);
            animGroup.add(flame);
        }
        dishGeo.dispose();
        flameGeo.dispose();
    }

    // 7. Standard Modular 2m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.sillY + 0.044, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({ name: 'col_dado_base', type: 'box', parentNode: animGroup, center: [0, L.sillY * 0.5, 0], halfExtents: [1.0, L.sillY * 0.5, L.wallD * 0.5 + 0.03], layer: 'architecture' });
    addCollider({ name: 'col_pier_l', type: 'box', parentNode: animGroup, center: [0.85, L.wallH * 0.5, 0], halfExtents: [0.15, L.wallH * 0.5, L.wallD * 0.5 + 0.03], layer: 'architecture' });
    addCollider({ name: 'col_pier_r', type: 'box', parentNode: animGroup, center: [-0.85, L.wallH * 0.5, 0], halfExtents: [0.15, L.wallH * 0.5, L.wallD * 0.5 + 0.03], layer: 'architecture' });
    addCollider({ name: 'col_cornice_top', type: 'box', parentNode: animGroup, center: [0, L.wallH - L.corniceH * 0.5, 0], halfExtents: [1.0, L.corniceH * 0.5 + 0.02, L.wallD * 0.5 + 0.04], layer: 'architecture' });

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