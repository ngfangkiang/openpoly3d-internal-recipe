// Asset: modular_wooden_dock_pier | Pack: water_river | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Modular Wooden Dock Pier (Pilings, Planks, Bollards, Rope/Timber Rail, Lantern Post, Scrolling Water)
// Archetype: modular_2m_kit | Rig: static_diorama | Align: locked

export const meta = {
    id: 'modular_wooden_dock_pier',
    name: 'Modular Wooden Dock Pier',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_deck', 'boat_mooring', 'water_pier'],
    sceneTags: ['dock', 'pier', 'wooden', 'water', 'river', 'harbor', 'modular', 'cozy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_oak', options: ['harbor_oak', 'weathered_driftwood', 'painted_marina'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.88, step: 0.08 },
        deckDepth: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.0, step: 0.2 },
        railingStyle: { type: 'select', group: 'structure', default: 'rope_posts', options: ['rope_posts', 'timber_rail', 'open_edge'] },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Harbor Oak Pier',
            values: { colorway: 'harbor_oak', accentColor: '', deckHeight: 0.72, deckDepth: 1.8, railingStyle: 'rope_posts', hasLanternPost: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Open Landing',
            values: { colorway: 'weathered_driftwood', accentColor: '', deckHeight: 0.56, deckDepth: 1.4, railingStyle: 'open_edge', hasLanternPost: false, nightMode: false }
        },
        grand_max: {
            label: 'High Marina Promenade',
            values: { colorway: 'painted_marina', accentColor: '', deckHeight: 0.88, deckDepth: 2.0, railingStyle: 'timber_rail', hasLanternPost: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lanternlit Night Pier',
            values: { colorway: 'harbor_oak', accentColor: '#FF9E2C', deckHeight: 0.80, deckDepth: 1.8, railingStyle: 'timber_rail', hasLanternPost: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Driftwood Fishing Pier',
            values: { colorway: 'weathered_driftwood', accentColor: '#00E5FF', deckHeight: 0.64, deckDepth: 1.6, railingStyle: 'rope_posts', hasLanternPost: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_wooden_dock_corner', 'cozy_wooden_rowboat', 'harbor_fishing_crate_stack', 'riverside_stone_retaining_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, registerStyleUpdater, registerMaterialEffect,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_oak', 'weathered_driftwood', 'painted_marina'], 'harbor_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckHeight = clamp(options.deckHeight, 0.56, 0.88, 0.72);
    const deckDepth = clamp(options.deckDepth, 1.4, 2.0, 1.8);
    const railingStyle = pick(options.railingStyle, ['rope_posts', 'timber_rail', 'open_edge'], 'rope_posts');
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckHeight, deckDepth, railingStyle, hasLanternPost, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        harbor_oak: {
            deckA: '#9C6B3F',
            deckB: '#865A34',
            beam: '#6E4726',
            stone: '#6D767E',
            rope: '#C9AE7E',
            iron: '#3A414A',
            brass: '#D4A24C',
            water: '#2F88A8',
            plaqueBg: '#4C331D',
            glow: '#FF9E2C'
        },
        weathered_driftwood: {
            deckA: '#8E8375',
            deckB: '#7A7064',
            beam: '#5C544B',
            stone: '#636D68',
            rope: '#BDA988',
            iron: '#363C44',
            brass: '#B89352',
            water: '#347A8F',
            plaqueBg: '#443E38',
            glow: '#FFAA3B'
        },
        painted_marina: {
            deckA: '#A87A4C',
            deckB: '#94683E',
            beam: '#EAE4D8',
            stone: '#737D87',
            rope: '#D4BC90',
            iron: '#2F3D4E',
            brass: '#D9AA4E',
            water: '#2A95B8',
            plaqueBg: '#264463',
            glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        deckD: deckDepth,
        deckY: deckHeight,
        plankH: 0.056,
        plankCount: 8,
        stringerH: 0.11,
        stringerW: 0.095,
        curbH: 0.078,
        curbW: 0.092,
        rPiling: 0.088,
        pilingX: 0.76,
        pilingZ: deckDepth * 0.5 - 0.16,
        bollardRise: 0.34,
        railH: 0.78,
        lanternPostH: 1.32,
        waterY: 0.085,
        deckTopY: deckHeight + 0.028
    });

    const smoothVal = roleProfile.smoothness || 2.4;

    const matDeckA = makeMat('mat_pier_deck_a', 'wood_natural', {
        color: pal.deckA, roughness: 0.74, metalness: 0.03,
        aoYRange: [0, L.deckTopY + 0.15]
    });
    const matDeckB = makeMat('mat_pier_deck_b', 'wood_natural', {
        color: pal.deckB, roughness: 0.77, metalness: 0.02,
        aoYRange: [0, L.deckTopY + 0.15]
    });
    const matBeam = makeMat('mat_pier_beam', 'wood_natural', {
        color: pal.beam, roughness: 0.78, metalness: 0.03,
        aoYRange: [0, L.deckTopY + L.lanternPostH]
    });
    const matStone = makeMat('mat_pier_footing', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        aoYRange: [0, 0.28]
    });
    const matRope = makeMat('mat_pier_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.01,
        microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_pier_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_pier_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_pier_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pier_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const waterTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 42,
        colorRamp: ['#195A74', pal.water, '#64C2DE', '#E4F9FF']
    });
    const matWater = makeMat('mat_pier_water', 'glass_clear', {
        color: pal.water, map: waterTex, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.64, depthWrite: false, side: THREE.FrontSide
    });
    registerMaterialEffect(matWater, { scrollUV: [0.055, 0.028] });

    const matPlaqueDecal = makeCanvasDecal('mat_pier_berth_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        drawCivilizationMotif(ctx, h, h, 'maritime_anchor', {
            primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: true
        });
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PIER 04', w * 0.62, h * 0.52, w * 0.58);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pier_deck_a) matByName.mat_pier_deck_a.color.set(p.deckA);
        if (matByName.mat_pier_deck_b) matByName.mat_pier_deck_b.color.set(p.deckB);
        if (matByName.mat_pier_beam) matByName.mat_pier_beam.color.set(p.beam);
        if (matByName.mat_pier_footing) matByName.mat_pier_footing.color.set(p.stone);
        if (matByName.mat_pier_rope) matByName.mat_pier_rope.color.set(p.rope);
        if (matByName.mat_pier_iron) matByName.mat_pier_iron.color.set(p.iron);
        if (matByName.mat_pier_brass) matByName.mat_pier_brass.color.set(p.brass);
        if (matByName.mat_pier_water) matByName.mat_pier_water.color.set(p.water);
        if (matByName.mat_pier_lantern_glow) {
            matByName.mat_pier_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_pier_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_pier_lantern_glow, g, 1.65);
        }
    });

    // 1. Water Surface Layer (2.000m flush X mating)
    const waterGeo = makeRoundedBox(L.tileW, 0.022, L.deckD + 0.14, 0.004, { segments: 1, smoothness: 2.2, flatAxes: ['x'] });
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, L.waterY, 0);
    waterMesh.userData.aoOccluder = false;
    animGroup.add(waterMesh);
    waterGeo.dispose();

    // 2. Pilings, Barnacle/Stone Footings & Substructure Bearers
    const frontPilingH = L.deckTopY + L.bollardRise;
    const rearPilingH = L.deckY - L.stringerH * 0.25;
    const pilingFrontGeo = makeLatheProfile([
        [0, 0], [L.rPiling * 1.06, 0], [L.rPiling * 1.04, 0.16],
        [L.rPiling * 0.96, L.deckY], [L.rPiling * 0.92, frontPilingH - 0.03],
        [L.rPiling * 0.72, frontPilingH - 0.008], [0, frontPilingH]
    ], 12);
    const pilingRearGeo = makeLatheProfile([
        [0, 0], [L.rPiling * 1.06, 0], [L.rPiling * 1.02, 0.16],
        [L.rPiling * 0.94, rearPilingH - 0.012], [0, rearPilingH]
    ], 12);
    const footingGeo = makeSmoothBlob(L.rPiling * 1.38, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.05, scaleY: 0.62, scaleZ: 1.05, seed: 11 });
    const bandGeo = makeLatheProfile([
        [0, -0.022], [L.rPiling * 1.02, -0.022], [L.rPiling * 1.02, 0.022], [0, 0.022]
    ], 12);

    const pilingCoords = [
        { tag: 'fl', x: L.pilingX, z: L.pilingZ, isFront: true },
        { tag: 'fr', x: -L.pilingX, z: L.pilingZ, isFront: true },
        { tag: 'rl', x: L.pilingX, z: -L.pilingZ, isFront: false },
        { tag: 'rr', x: -L.pilingX, z: -L.pilingZ, isFront: false }
    ];

    for (const p of pilingCoords) {
        const piling = markNamedPart(makeMesh(`piling_${p.tag}`, p.isFront ? pilingFrontGeo : pilingRearGeo, matBeam));
        piling.position.set(p.x, 0, p.z);
        animGroup.add(piling);

        const foot = makeMesh(`piling_foot_${p.tag}`, footingGeo, matStone);
        foot.position.set(p.x, 0.058, p.z);
        animGroup.add(foot);

        if (p.isFront) {
            const band = makeMesh(`bollard_band_${p.tag}`, bakeConvexEdgeHighlight(bandGeo), matIron);
            band.position.set(p.x, L.deckTopY + L.bollardRise * 0.62, p.z);
            animGroup.add(band);
        }
    }
    pilingFrontGeo.dispose();
    pilingRearGeo.dispose();
    footingGeo.dispose();
    bandGeo.dispose();

    // Transverse Bearer Beams & Diagonal X-Bracing (offset in Z so crossing struts never Z-fight)
    const bearerY = L.deckY - L.plankH * 0.5 - L.stringerH - 0.042;
    const bearerGeo = makeRoundedBox(0.11, 0.095, L.deckD - 0.14, 0.010, 1, smoothVal);
    for (const [tag, sx] of [['l', L.pilingX], ['r', -L.pilingX]]) {
        const bearer = markNamedPart(makeMesh(`pier_bearer_${tag}`, bearerGeo, matBeam));
        bearer.position.set(sx, bearerY, 0);
        animGroup.add(bearer);
    }
    bearerGeo.dispose();

    const braceLowY = L.waterY + 0.07;
    const braceHighY = bearerY - 0.015;
    for (const [tag, sz] of [['front', L.pilingZ], ['rear', -L.pilingZ]]) {
        makeStrutBetween(`pier_brace_${tag}_a`, [-L.pilingX, braceLowY, sz + 0.022], [L.pilingX, braceHighY, sz + 0.022], 0.028, matBeam, { embed: 0.02, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`pier_brace_${tag}_b`, [L.pilingX, braceLowY, sz - 0.022], [-L.pilingX, braceHighY, sz - 0.022], 0.028, matBeam, { embed: 0.02, radialSeg: 8, parent: animGroup });
    }

    // 3. Longitudinal Stringers (Exact 2.000m flush X mating)
    const stringerY = L.deckY - L.plankH * 0.5 - L.stringerH * 0.5 + 0.008;
    const stringerGeo = makeRoundedBox(L.tileW, L.stringerH, L.stringerW, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const stringerZs = [L.pilingZ, 0, -L.pilingZ];
    const stringerTags = ['front', 'mid', 'rear'];
    for (let i = 0; i < stringerZs.length; i++) {
        const st = markNamedPart(makeMesh(`pier_stringer_${stringerTags[i]}`, stringerGeo, matBeam));
        st.position.set(0, stringerY, stringerZs[i]);
        animGroup.add(st);
    }
    stringerGeo.dispose();

    // 4. Individual Transverse Deck Planks (8 chunky beveled planks with micro-variation)
    const plankStep = (L.tileW - 0.016) / L.plankCount;
    const plankW = plankStep - 0.018;
    const plankGeo = makeRoundedBox(plankW, L.plankH, L.deckD - 0.016, 0.009, 2, smoothVal);
    for (let i = 0; i < L.plankCount; i++) {
        const px = -L.tileW * 0.5 + 0.008 + plankStep * (i + 0.5);
        const tiltZ = (rand() - 0.5) * 0.018;
        const tiltX = (rand() - 0.5) * 0.012;
        const yJitter = (rand() - 0.5) * 0.005;
        const plank = markNamedPart(makeMesh(`pier_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matDeckA : matDeckB));
        plank.position.set(px, L.deckY + yJitter, 0);
        plank.rotation.set(tiltX, 0, tiltZ);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // 5. Front & Rear Edge Curb Rails (Exact 2.000m flush X mating) + Chunky Iron Bolts
    const curbY = L.deckTopY + L.curbH * 0.5 - 0.010;
    const curbZ = L.deckD * 0.5 - L.curbW * 0.5;
    const curbGeo = makeRoundedBox(L.tileW, L.curbH, L.curbW, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const curbFront = markNamedPart(makeMesh('pier_curb_front', curbGeo, matBeam));
    curbFront.position.set(0, curbY, curbZ);
    const curbRear = markNamedPart(makeMesh('pier_curb_rear', curbGeo, matBeam));
    curbRear.position.set(0, curbY, -curbZ);
    animGroup.add(curbFront, curbRear);
    curbGeo.dispose();

    const rBolt = 0.018;
    const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [rBolt, 0], [rBolt, 0.016], [rBolt * 0.78, 0.022], [0, 0.022]
    ], 6));
    const boltXs = [-0.62, 0.0, 0.62];
    for (let i = 0; i < boltXs.length; i++) {
        const bFront = makeMesh(`curb_bolt_f_${i + 1}`, boltGeo, matIron);
        bFront.position.set(boltXs[i], curbY + L.curbH * 0.5 - 0.004, curbZ);
        const bRear = makeMesh(`curb_bolt_r_${i + 1}`, boltGeo, matIron);
        bRear.position.set(boltXs[i], curbY + L.curbH * 0.5 - 0.004, -curbZ);
        animGroup.add(bFront, bRear);
    }
    boltGeo.dispose();

    // 6. Front Harbor Berth Plaque & Decal (Unobstructed +Z face)
    const plaqueMesh = markNamedPart(makeMesh('pier_berth_plaque', makeRoundedBox(0.38, 0.18, 0.032, 0.008, 1, smoothVal), matBeam));
    plaqueMesh.position.set(0.24, L.deckY - 0.06, L.deckD * 0.5 + 0.006);
    animGroup.add(plaqueMesh);
    mountSurfaceDecal('pier_berth_decal', plaqueMesh, matPlaqueDecal, [0.33, 0.14], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 7. Mooring Cleat (Asymmetric Front-Right) & Coiled Rope (Front-Left Bollard)
    const cleatBase = markNamedPart(makeMesh('mooring_cleat_base', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.032, 0.072, 0.008, 1, 2.5)), matIron));
    cleatBase.position.set(-0.36, curbY + L.curbH * 0.5 + 0.008, curbZ);
    animGroup.add(cleatBase);

    const cleatHornGeo = makeTaperedTube([
        [-0.14, 0.068, 0], [-0.07, 0.056, 0], [0, 0.054, 0], [0.07, 0.056, 0], [0.14, 0.068, 0]
    ], [0.014, 0.022, 0.024, 0.022, 0.014], 12, 8);
    const cleatHorn = makeMesh('mooring_cleat_horn', cleatHornGeo, matIron);
    cleatHorn.position.set(-0.36, curbY + L.curbH * 0.5 + 0.008, curbZ);
    animGroup.add(cleatHorn);
    cleatHornGeo.dispose();

    for (const sgn of [-1, 1]) {
        const stem = makeMesh(`mooring_cleat_stem_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028, 0.048, 0.036, 0.006, 1, 2.4), matIron);
        stem.position.set(-0.36 + sgn * 0.044, curbY + L.curbH * 0.5 + 0.036, curbZ);
        animGroup.add(stem);
    }

    // Coiled mooring rope resting flush on deck near front-left bollard
    const coilPts = [];
    const coilTurns = 2.6;
    const coilSteps = 28;
    for (let i = 0; i <= coilSteps; i++) {
        const t = i / coilSteps;
        const ang = t * Math.PI * 2 * coilTurns;
        const rad = 0.075 + t * 0.115;
        coilPts.push([Math.cos(ang) * rad, 0.016 + Math.sin(t * Math.PI) * 0.008, Math.sin(ang) * rad]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.020, 28, 8);
    const ropeCoil = markNamedPart(makeMesh('deck_rope_coil', coilGeo, matRope));
    ropeCoil.position.set(0.46, L.deckTopY - 0.006, L.deckD * 0.5 - 0.36);
    animGroup.add(ropeCoil);
    coilGeo.dispose();

    // Bollard rope wrap around front-left piling
    const wrapRingGeo = new THREE.TorusGeometry(L.rPiling * 1.08, 0.018, 8, 16);
    for (let i = 0; i < 2; i++) {
        const wrap = makeMesh(`bollard_rope_wrap_${i + 1}`, wrapRingGeo, matRope);
        wrap.rotation.x = Math.PI * 0.5 + (i === 0 ? 0.06 : -0.05);
        wrap.position.set(L.pilingX, L.deckTopY + 0.12 + i * 0.036, L.pilingZ);
        animGroup.add(wrap);
    }
    wrapRingGeo.dispose();

    // Rear Mooring Ring (Back-3/4 detail)
    const tieRingPlate = makeMesh('rear_tie_plate', makeRoundedBox(0.085, 0.085, 0.022, 0.008, 1, 2.5), matIron);
    tieRingPlate.position.set(-0.24, L.deckY - 0.05, -L.deckD * 0.5 - 0.004);
    const tieRingGeo = new THREE.TorusGeometry(0.044, 0.011, 8, 14);
    const tieRing = makeMesh('rear_tie_ring', tieRingGeo, matIron);
    tieRing.position.set(-0.24, L.deckY - 0.08, -L.deckD * 0.5 - 0.022);
    tieRing.rotation.x = 0.25;
    animGroup.add(tieRingPlate, tieRing);
    tieRingGeo.dispose();

    // 8. Structure Knob: Railing System ('rope_posts' | 'timber_rail' | 'open_edge')
    const railZ = -curbZ;
    if (railingStyle === 'rope_posts' || railingStyle === 'timber_rail') {
        const postXs = [-L.pilingX, 0.0, L.pilingX];
        const postGeo = makeRoundedBox(0.088, L.railH, 0.088, 0.012, 2, smoothVal);
        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.062, 0], [0.064, 0.022], [0.044, 0.046], [0, 0.056]
        ], 8));

        for (let i = 0; i < postXs.length; i++) {
            const px = postXs[i];
            if (hasLanternPost && i === 2) continue;
            const post = markNamedPart(makeMesh(`rail_post_${i + 1}`, postGeo, matBeam));
            post.position.set(px, L.deckTopY + L.railH * 0.5 - 0.015, railZ);
            animGroup.add(post);

            const cap = makeMesh(`rail_post_cap_${i + 1}`, capGeo, matBrass);
            cap.position.set(px, L.deckTopY + L.railH - 0.018, railZ);
            animGroup.add(cap);
        }
        postGeo.dispose();
        capGeo.dispose();

        if (railingStyle === 'rope_posts') {
            const ropeY = L.deckTopY + L.railH - 0.14;
            for (const [tag, x0, x1] of [['r', -L.pilingX, 0.0], ['l', 0.0, L.pilingX]]) {
                const xm = (x0 + x1) * 0.5;
                const sagGeo = makeTaperedTube([
                    [x0, ropeY, railZ],
                    [x0 * 0.72 + x1 * 0.28, ropeY - 0.10, railZ + 0.012],
                    [xm, ropeY - 0.14, railZ + 0.016],
                    [x0 * 0.28 + x1 * 0.72, ropeY - 0.10, railZ + 0.012],
                    [x1, ropeY, railZ]
                ], 0.022, 16, 8);
                const ropeMesh = markNamedPart(makeMesh(`rail_rope_${tag}`, sagGeo, matRope));
                animGroup.add(ropeMesh);
                sagGeo.dispose();
            }
        } else {
            const topRailGeo = makeRoundedBox(L.tileW, 0.062, 0.072, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
            const midRailGeo = makeRoundedBox(L.tileW, 0.048, 0.048, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
            const topRail = markNamedPart(makeMesh('rail_timber_top', topRailGeo, matDeckA));
            topRail.position.set(0, L.deckTopY + L.railH - 0.08, railZ);
            const midRail = markNamedPart(makeMesh('rail_timber_mid', midRailGeo, matDeckB));
            midRail.position.set(0, L.deckTopY + L.railH * 0.48, railZ);
            animGroup.add(topRail, midRail);
            topRailGeo.dispose();
            midRailGeo.dispose();
        }
    } else {
        // 'open_edge' low timber bumper stops
        const stopGeo = makeRoundedBox(0.28, 0.056, 0.074, 0.010, 1, smoothVal);
        for (const [tag, sx] of [['l', 0.58], ['r', -0.58]]) {
            const stop = markNamedPart(makeMesh(`open_bumper_stop_${tag}`, stopGeo, matDeckB));
            stop.position.set(sx, curbY + L.curbH * 0.5 + 0.018, railZ);
            animGroup.add(stop);
        }
        stopGeo.dispose();
    }

    // 9. Structure Knob: Harbor Lantern Post (Asymmetric Rear-Left Hero Accent)
    if (hasLanternPost) {
        const lpX = L.pilingX;
        const lpZ = railZ;
        const postBaseY = L.deckTopY - 0.018;
        const postTopY = postBaseY + L.lanternPostH;

        const lPost = markNamedPart(makeMesh('lantern_post_shaft', makeRoundedBox(0.105, L.lanternPostH, 0.105, 0.014, 2, smoothVal), matBeam));
        lPost.position.set(lpX, postBaseY + L.lanternPostH * 0.5, lpZ);
        animGroup.add(lPost);

        const lBaseCollar = makeMesh('lantern_post_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.09, 0.145, 0.012, 1, 2.5)), matIron);
        lBaseCollar.position.set(lpX, postBaseY + 0.045, lpZ);
        animGroup.add(lBaseCollar);

        const lFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.068, 0], [0.062, 0.032], [0.034, 0.068], [0.022, 0.095], [0, 0.11]
        ], 10));
        const lFinial = makeMesh('lantern_post_finial', lFinialGeo, matBrass);
        lFinial.position.set(lpX, postTopY - 0.01, lpZ);
        animGroup.add(lFinial);
        lFinialGeo.dispose();

        // Forged iron scroll arm extending inward toward deck (+Z, -X)
        const armY = postTopY - 0.12;
        const armEndZ = lpZ + 0.34;
        const armGeo = makeTaperedTube([
            [lpX, armY - 0.02, lpZ],
            [lpX, armY + 0.04, lpZ + 0.14],
            [lpX, armY + 0.05, armEndZ - 0.04],
            [lpX, armY - 0.02, armEndZ]
        ], [0.020, 0.018, 0.016, 0.014], 14, 8);
        const armMesh = markNamedPart(makeMesh('lantern_arm_bracket', armGeo, matIron));
        animGroup.add(armMesh);
        armGeo.dispose();

        makeStrutBetween('lantern_arm_brace', [lpX, armY - 0.22, lpZ + 0.03], [lpX, armY + 0.02, lpZ + 0.20], 0.013, matIron, { embed: 0.015, radialSeg: 8, parent: animGroup });

        // Hanging Harbor Lantern Assembly
        const lCenterY = armY - 0.18;
        const rLantern = 0.088;
        const lCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [rLantern * 1.18, 0], [rLantern * 1.10, 0.022],
            [rLantern * 0.56, 0.068], [rLantern * 0.24, 0.092], [0, 0.10]
        ], 10));
        const lCap = markNamedPart(makeMesh('lantern_hood_cap', lCapGeo, matBrass));
        lCap.position.set(lpX, lCenterY + 0.075, armEndZ);
        animGroup.add(lCap);
        lCapGeo.dispose();

        const lBaseGeo = makeLatheProfile([
            [0, 0], [rLantern * 0.58, 0], [rLantern * 0.96, 0.028], [rLantern * 0.96, 0.052], [0, 0.052]
        ], 10);
        const lBase = makeMesh('lantern_base_cup', lBaseGeo, matIron);
        lBase.position.set(lpX, lCenterY - 0.115, armEndZ);
        animGroup.add(lBase);
        lBaseGeo.dispose();

        const lGlassGeo = makeLatheProfile([
            [0, -0.068], [rLantern * 0.78, -0.068], [rLantern * 0.88, 0.0],
            [rLantern * 0.82, 0.078], [0, 0.078]
        ], 10);
        const lGlass = markNamedPart(makeMesh('lantern_glass_globe', lGlassGeo, matGlass, false));
        lGlass.position.set(lpX, lCenterY, armEndZ);
        lGlass.renderOrder = 3;
        animGroup.add(lGlass);
        lGlassGeo.dispose();

        const lCore = markNamedPart(makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.044, 0)), matGlow, false));
        lCore.position.set(lpX, lCenterY - 0.008, armEndZ);
        lCore.scale.set(0.85, 1.35, 0.85);
        animGroup.add(lCore);

        const hookRingGeo = new THREE.TorusGeometry(0.022, 0.006, 6, 12);
        const hookRing = makeMesh('lantern_hang_ring', hookRingGeo, matIron);
        hookRing.position.set(lpX, armY - 0.036, armEndZ);
        hookRing.rotation.y = Math.PI * 0.5;
        animGroup.add(hookRing);
        hookRingGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_pier', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_pier', 'modular_wall'] });
    addSocket('front_entry', animGroup, [0, L.deckTopY, L.deckD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'character_rider'] });
    addSocket('prop_slot_1', animGroup, [-0.32, L.deckTopY, -0.18], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_pier_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckY, 0],
        halfExtents: [L.tileW * 0.5, 0.08, L.deckD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_pilings',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckY * 0.5, 0],
        halfExtents: [L.pilingX + L.rPiling, L.deckY * 0.5, L.pilingZ + L.rPiling],
        layer: 'architecture'
    });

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