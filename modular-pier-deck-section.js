// Asset: modular_pier_deck_section | Pack: water_river | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Grid-Locked Timber Pier

export const meta = {
    id: 'modular_pier_deck_section',
    name: 'Modular Pier Deck Section',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_deck', 'mooring_point', 'harbor_lighting'],
    sceneTags: ['pier', 'dock', 'water', 'river', 'harbor', 'wooden', 'modular', 'boardwalk'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_oak', options: ['harbor_oak', 'weathered_driftwood', 'tropical_teak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckHeight: { type: 'number', group: 'proportion', default: 0.95, min: 0.70, max: 1.25, step: 0.05 },
        deckDepth: { type: 'number', group: 'proportion', default: 1.80, min: 1.50, max: 2.10, step: 0.15 },
        railingStyle: { type: 'select', group: 'structure', default: 'rope_posts', options: ['none', 'rope_posts', 'timber_rail'] },
        hasHarborLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Harbor Oak Rope Pier',
            values: { colorway: 'harbor_oak', accentColor: '', deckHeight: 0.95, deckDepth: 1.80, railingStyle: 'rope_posts', hasHarborLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Driftwood Dock',
            values: { colorway: 'weathered_driftwood', accentColor: '', deckHeight: 0.70, deckDepth: 1.50, railingStyle: 'none', hasHarborLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Timber Rail Wharf',
            values: { colorway: 'harbor_oak', accentColor: '', deckHeight: 1.25, deckDepth: 2.10, railingStyle: 'timber_rail', hasHarborLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Lantern Wharf',
            values: { colorway: 'weathered_driftwood', accentColor: '#FF9E2C', deckHeight: 0.95, deckDepth: 1.80, railingStyle: 'timber_rail', hasHarborLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Tropical Teak Boardwalk',
            values: { colorway: 'tropical_teak', accentColor: '#00E5FF', deckHeight: 1.10, deckDepth: 1.95, railingStyle: 'rope_posts', hasHarborLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_pier_corner_deck', 'modular_pier_ramp_stairs', 'harbor_mooring_bollard_prop', 'coastal_fishing_rowboat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_oak', 'weathered_driftwood', 'tropical_teak'], 'harbor_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckHeight = clamp(options.deckHeight, 0.70, 1.25, 0.95);
    const deckDepth = clamp(options.deckDepth, 1.50, 2.10, 1.80);
    const railingStyle = pick(options.railingStyle, ['none', 'rope_posts', 'timber_rail'], 'rope_posts');
    const hasHarborLantern = options.hasHarborLantern !== undefined ? Boolean(options.hasHarborLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckHeight, deckDepth, railingStyle, hasHarborLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harbor_oak: {
            woodLight: '#A47143', woodMid: '#8C5C33', woodDark: '#5E3C20',
            stone: '#6D767E', iron: '#353C45', brass: '#D4A24C',
            rope: '#D7BE8E', buoy: '#D94B43', buoyStripe: '#FFF6E5',
            rubber: '#2D323A', glass: '#9CE0FA', flame: '#FF9E2C'
        },
        weathered_driftwood: {
            woodLight: '#8E887F', woodMid: '#746F68', woodDark: '#504C47',
            stone: '#5B6765', iron: '#2F363E', brass: '#B99252',
            rope: '#C7B698', buoy: '#C95A3B', buoyStripe: '#F0EBE0',
            rubber: '#282D34', glass: '#A7D7EC', flame: '#FF9E2C'
        },
        tropical_teak: {
            woodLight: '#B77942', woodMid: '#965A2B', woodDark: '#653A1B',
            stone: '#7E8278', iron: '#3A414A', brass: '#DFB054',
            rope: '#E2CE9F', buoy: '#2F6FD6', buoyStripe: '#FFF6E5',
            rubber: '#313740', glass: '#8FD3F4', flame: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_oak;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        deckW: 2.0,
        deckD: deckDepth,
        deckH: deckHeight,
        plankThick: 0.056,
        stringerH: 0.135,
        stringerD: 0.115,
        curbH: 0.058,
        curbD: 0.095,
        pilingX: 0.74,
        pilingZ: deckDepth * 0.5 - 0.20,
        rPiling: 0.088,
        bollardLift: 0.28,
        railH: 0.88,
        lanternPostH: 1.56,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matWoodLight = makeMat('mat_pier_wood_light', 'wood_natural', {
        color: pal.woodLight, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodMid = makeMat('mat_pier_wood_mid', 'wood_natural', {
        color: pal.woodMid, roughness: 0.75, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_pier_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, aoYRange: [0, L.deckH + 0.3], weathering: 'subtle'
    });
    const matStone = makeMat('mat_pier_footing_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, 0.35]
    });
    const matIron = makeMat('mat_pier_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_pier_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRope = makeMat('mat_pier_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
    });
    const matRubber = makeMat('mat_pier_bumper', 'secondary_trim', {
        color: pal.rubber, roughness: 0.58, metalness: 0.04, microTexture: true, microKind: 'rubber'
    });
    const matBuoy = makeMat('mat_pier_buoy', 'primary_surface', {
        color: pal.buoy, roughness: 0.44, metalness: 0.04
    });
    const matBuoyStripe = makeMat('mat_pier_buoy_stripe', 'cloth_accent', {
        color: pal.buoyStripe, roughness: 0.62, metalness: 0.02
    });
    const matGlass = makeMat('mat_pier_lantern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_pier_lantern_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const berthDecalMat = makeCanvasDecal('decal_pier_berth', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B221B';
        ctx.fillRect(8, 12, w - 16, h - 24);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BERTH 04', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 128, roughness: 0.68, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_oak;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_pier_wood_light) matByName.mat_pier_wood_light.color.set(p.woodLight);
        if (matByName.mat_pier_wood_mid) matByName.mat_pier_wood_mid.color.set(p.woodMid);
        if (matByName.mat_pier_wood_dark) matByName.mat_pier_wood_dark.color.set(p.woodDark);
        if (matByName.mat_pier_footing_stone) matByName.mat_pier_footing_stone.color.set(p.stone);
        if (matByName.mat_pier_iron) matByName.mat_pier_iron.color.set(p.iron);
        if (matByName.mat_pier_brass) matByName.mat_pier_brass.color.set(p.brass);
        if (matByName.mat_pier_rope) matByName.mat_pier_rope.color.set(p.rope);
        if (matByName.mat_pier_buoy) matByName.mat_pier_buoy.color.set(p.buoy);
        if (matByName.mat_pier_buoy_stripe) matByName.mat_pier_buoy_stripe.color.set(p.buoyStripe);
        if (matByName.mat_pier_lantern_flame) {
            matByName.mat_pier_lantern_flame.color.set(f);
            setDayEmissive(matByName.mat_pier_lantern_flame, f, 0.32);
            setNightEmissive(matByName.mat_pier_lantern_flame, f, 1.65);
        }
    });

    const deckMeshes = [];
    const pilingMeshes = [];
    const railMeshes = [];

    // 1. Substructure: 4 Pilings, Stone Footing Collars, Iron Bands & Cross-Bracing
    const frontPilingH = L.deckH + L.bollardLift;
    const rearPilingH = L.deckH - L.plankThick + 0.015;
    const makePilingGeo = (h, hasCrown) => {
        const rBase = L.rPiling * 1.06;
        const rMid = L.rPiling;
        const rTop = L.rPiling * 0.96;
        const pts = [
            [0, 0],
            [rBase, 0.0],
            [rBase * 0.99, h * 0.25],
            [rMid, h * 0.65],
            [rTop, h - (hasCrown ? 0.036 : 0.012)],
            [hasCrown ? rTop * 0.84 : rTop * 0.92, h - 0.008],
            [0, h]
        ];
        return makeLatheProfile(pts, 14);
    };
    const frontPilingGeo = makePilingGeo(frontPilingH, true);
    const rearPilingGeo = makePilingGeo(rearPilingH, false);

    const footingGeo = makeLatheProfile([
        [0, 0],
        [L.rPiling * 1.56, 0],
        [L.rPiling * 1.52, 0.055],
        [L.rPiling * 1.32, 0.14],
        [L.rPiling * 1.12, 0.21],
        [0, 0.21]
    ], 12);

    const bandGeo = makeLatheProfile([
        [0, -0.022],
        [L.rPiling * 1.07, -0.022],
        [L.rPiling * 1.09, 0],
        [L.rPiling * 1.07, 0.022],
        [0, 0.022]
    ], 14);

    const bollardCapGeo = makeLatheProfile([
        [0, 0],
        [L.rPiling * 1.05, 0],
        [L.rPiling * 1.08, 0.026],
        [L.rPiling * 0.92, 0.052],
        [0, 0.062]
    ], 14);

    const pilingCoords = [
        { tag: 'fl', x: L.pilingX, z: L.pilingZ, isFront: true },
        { tag: 'fr', x: -L.pilingX, z: L.pilingZ, isFront: true },
        { tag: 'bl', x: L.pilingX, z: -L.pilingZ, isFront: false },
        { tag: 'br', x: -L.pilingX, z: -L.pilingZ, isFront: false }
    ];

    for (const p of pilingCoords) {
        const piling = markNamedPart(makeMesh(`pier_piling_${p.tag}`, p.isFront ? frontPilingGeo : rearPilingGeo, matWoodDark));
        piling.position.set(p.x, 0, p.z);
        animGroup.add(piling);
        pilingMeshes.push(piling);

        const footing = makeMesh(`piling_footing_${p.tag}`, footingGeo, matStone);
        footing.position.set(p.x, 0, p.z);
        footing.rotation.y = rand() * Math.PI * 2;
        animGroup.add(footing);
        pilingMeshes.push(footing);

        const band = makeMesh(`piling_iron_band_${p.tag}`, bandGeo, matIron);
        band.position.set(p.x, L.deckH - L.plankThick - L.stringerH - 0.05, p.z);
        animGroup.add(band);

        if (p.isFront) {
            const cap = makeMesh(`bollard_cap_${p.tag}`, bollardCapGeo, matIron);
            cap.position.set(p.x, frontPilingH - 0.014, p.z);
            animGroup.add(cap);
        }
    }
    frontPilingGeo.dispose();
    rearPilingGeo.dispose();
    footingGeo.dispose();
    bandGeo.dispose();
    bollardCapGeo.dispose();

    // Diagonal X-bracing between left & right pilings (offset in Z to prevent coplanar intersection)
    const braceBotY = 0.20;
    const braceTopY = L.deckH - L.plankThick - L.stringerH - 0.04;
    for (const [fTag, zPos] of [['front', L.pilingZ], ['rear', -L.pilingZ]]) {
        const s1 = makeStrutBetween(
            `pier_brace_${fTag}_a`,
            [-L.pilingX, braceBotY, zPos + 0.022],
            [L.pilingX, braceTopY, zPos + 0.022],
            0.032, matWoodDark, { embed: 0.024, radialSeg: 8, parent: animGroup }
        );
        const s2 = makeStrutBetween(
            `pier_brace_${fTag}_b`,
            [L.pilingX, braceBotY, zPos - 0.022],
            [-L.pilingX, braceTopY, zPos - 0.022],
            0.032, matWoodDark, { embed: 0.024, radialSeg: 8, parent: animGroup }
        );
        pilingMeshes.push(s1, s2);
    }

    // Transverse cross-bearers linking front and rear pilings
    const bearerY = L.deckH - L.plankThick - L.stringerH - 0.042;
    const bearerGeo = makeRoundedBox(0.11, 0.095, L.pilingZ * 2 + 0.14, 0.010, 1, L.smoothness);
    for (const [bTag, bx] of [['l', L.pilingX], ['r', -L.pilingX]]) {
        const bearer = markNamedPart(makeMesh(`pier_bearer_${bTag}`, bearerGeo, matWoodDark));
        bearer.position.set(bx, bearerY, 0);
        animGroup.add(bearer);
        pilingMeshes.push(bearer);
    }
    bearerGeo.dispose();

    // 2. Grid-Locked 2.000m Longitudinal Stringers & Edge Curbs (flatAxes: ['x'])
    const stringerY = L.deckH - L.plankThick - L.stringerH * 0.5;
    const edgeStringerGeo = makeRoundedBox(L.deckW, L.stringerH, L.stringerD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const frontStringer = markNamedPart(makeMesh('pier_stringer_front', edgeStringerGeo, matWoodMid));
    frontStringer.position.set(0, stringerY, L.deckD * 0.5 - L.stringerD * 0.5 - 0.02);
    const rearStringer = markNamedPart(makeMesh('pier_stringer_rear', edgeStringerGeo, matWoodMid));
    rearStringer.position.set(0, stringerY, -(L.deckD * 0.5 - L.stringerD * 0.5 - 0.02));
    const centerJoist = makeMesh('pier_joist_center', edgeStringerGeo, matWoodDark);
    centerJoist.position.set(0, stringerY, 0);
    animGroup.add(frontStringer, rearStringer, centerJoist);
    deckMeshes.push(frontStringer, rearStringer, centerJoist);
    edgeStringerGeo.dispose();

    // 3. Transverse Timber Deck Planks (8 planks across 2.0m span)
    const plankCount = 8;
    const plankPitch = L.deckW / plankCount;
    const plankW = plankPitch - 0.016;
    const plankLen = L.deckD - 0.02;
    const plankGeo = makeRoundedBox(plankW, L.plankThick, plankLen, 0.008, 1, L.smoothness);
    const boltGeo = new THREE.CylinderGeometry(0.013, 0.015, 0.012, 6);

    for (let i = 0; i < plankCount; i++) {
        const px = -L.deckW * 0.5 + plankPitch * (i + 0.5);
        const plankMat = i % 2 === 0 ? matWoodLight : matWoodMid;
        const plank = makeMesh(`pier_deck_plank_${i + 1}`, plankGeo, plankMat);
        const jitterY = (rand() - 0.5) * 0.004;
        plank.position.set(px, L.deckH - L.plankThick * 0.5 + jitterY, 0);
        plank.rotation.z = (rand() - 0.5) * 0.012;
        animGroup.add(plank);
        deckMeshes.push(plank);

        for (const [sTag, bz] of [['f', L.deckD * 0.5 - 0.24], ['b', -(L.deckD * 0.5 - 0.24)]]) {
            const bolt = makeMesh(`deck_bolt_${i + 1}_${sTag}`, boltGeo, matIron);
            bolt.position.set(px + (rand() - 0.5) * 0.014, L.deckH + 0.003 + jitterY, bz);
            animGroup.add(bolt);
        }
    }
    plankGeo.dispose();
    boltGeo.dispose();

    // Edge Curbs sitting flush on top of deck planks (exact 2.000m flat X mating)
    const curbGeo = makeRoundedBox(L.deckW, L.curbH, L.curbD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const frontCurb = markNamedPart(makeMesh('pier_curb_front', curbGeo, matWoodDark));
    frontCurb.position.set(0, L.deckH + L.curbH * 0.5, L.deckD * 0.5 - L.curbD * 0.5 - 0.012);
    const rearCurb = markNamedPart(makeMesh('pier_curb_rear', curbGeo, matWoodDark));
    rearCurb.position.set(0, L.deckH + L.curbH * 0.5, -(L.deckD * 0.5 - L.curbD * 0.5 - 0.012));
    animGroup.add(frontCurb, rearCurb);
    deckMeshes.push(frontCurb, rearCurb);
    curbGeo.dispose();

    // 4. Harbor Hardware: Cast-Iron Mooring Cleats, Rubber Bumper Fender, Berth Decal, Coiled Ropes & Lifebuoy
    const cleatProfile = [
        [-0.095, 0.048], [0.095, 0.048], [0.072, 0.022],
        [0.036, 0.022], [0.030, 0.0], [-0.030, 0.0],
        [-0.036, 0.022], [-0.072, 0.022]
    ];
    const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cleatProfile, 0.032, 0.005, { axis: 'z', cornerRadius: 0.006 }));
    const cleatBaseGeo = makeRoundedBox(0.11, 0.014, 0.056, 0.004, 1, 2.5);
    for (const [cTag, cx] of [['l', 0.34], ['r', -0.34]]) {
        const cBase = makeMesh(`mooring_cleat_base_${cTag}`, cleatBaseGeo, matIron);
        cBase.position.set(cx, L.deckH + L.curbH + 0.005, L.deckD * 0.5 - L.curbD * 0.5 - 0.012);
        const cleat = markNamedPart(makeMesh(`mooring_cleat_${cTag}`, cleatGeo, matIron));
        cleat.position.set(cx, L.deckH + L.curbH + 0.010, L.deckD * 0.5 - L.curbD * 0.5 - 0.012);
        animGroup.add(cBase, cleat);
    }
    cleatGeo.dispose();
    cleatBaseGeo.dispose();

    // Rubber Dock Bumper Fender on front +Z stringer
    const fenderZ = L.deckD * 0.5 + 0.022;
    const fender = markNamedPart(makeMesh('pier_dock_fender', makeRoundedBox(0.54, 0.145, 0.088, 0.022, 2, 2.4), matRubber));
    fender.position.set(0, stringerY - 0.005, fenderZ);
    animGroup.add(fender);

    const fBracketGeo = makeRoundedBox(0.036, 0.175, 0.105, 0.006, 1, 2.6);
    for (const [bTag, bx] of [['l', 0.18], ['r', -0.18]]) {
        const br = makeMesh(`fender_bracket_${bTag}`, fBracketGeo, matIron);
        br.position.set(bx, stringerY - 0.005, fenderZ - 0.012);
        animGroup.add(br);
    }
    fBracketGeo.dispose();

    // Berth Sign Plaque mounted on front stringer (+Z) with Canvas Decal
    const plaque = markNamedPart(makeMesh('pier_berth_plaque', makeRoundedBox(0.42, 0.105, 0.022, 0.005, 1, 2.6), matWoodDark));
    plaque.position.set(0.50, stringerY, L.deckD * 0.5 - 0.012);
    animGroup.add(plaque);
    mountSurfaceDecal('decal_berth_number', plaque, berthDecalMat, [0.39, 0.092], { face: '+z', surfaceOffset: 0.0045 });

    // Wrapped Mooring Rope around Front-Left Bollard (x = +L.pilingX)
    const bollardWrapGeo = wrapRibbonOnSurface(L.rPiling + 0.004, L.deckH + 0.035, frontPilingH - 0.065, {
        turns: 3.5, samples: 44, thickness: 0.020, width: 0.022, embed: 0.004, profile: 'round'
    });
    const bollardRope = markNamedPart(makeMesh('bollard_rope_wrap', bollardWrapGeo, matRope));
    bollardRope.position.set(L.pilingX, 0, L.pilingZ);
    animGroup.add(bollardRope);
    bollardWrapGeo.dispose();

    // Coiled Rope Bundle resting on deck (asymmetric cozy harbor detail)
    const coilPts = [];
    for (let k = 0; k <= 28; k++) {
        const t = k / 28;
        const ang = t * Math.PI * 5.2;
        const rSpiral = 0.055 + t * 0.115;
        coilPts.push([0.46 + Math.cos(ang) * rSpiral, L.deckH + 0.012 + (1 - t) * 0.016, -L.deckD * 0.5 + 0.42 + Math.sin(ang) * rSpiral]);
    }
    const deckCoilGeo = makeTaperedTube(coilPts, 0.015, 36, 7, { profile: 'round' });
    const deckRopeCoil = markNamedPart(makeMesh('deck_rope_coil', deckCoilGeo, matRope));
    animGroup.add(deckRopeCoil);
    deckCoilGeo.dispose();

    // 5. Conditional Rear Safety Railing (railingStyle: 'none' | 'rope_posts' | 'timber_rail')
    const railZ = -(L.deckD * 0.5 - L.curbD * 0.5 - 0.012);
    const postPositions = [-0.74, 0.0, 0.74];

    if (railingStyle !== 'none') {
        const postGeo = makeRoundedBox(0.088, L.railH, 0.088, 0.012, 1, L.smoothness);
        const capGeo = makeBeveledExtrude([[-0.054, -0.054], [0.054, -0.054], [0.054, 0.054], [-0.054, 0.054]], 0.032, 0.008, { axis: 'y', cornerRadius: 0.010 });

        for (let i = 0; i < postPositions.length; i++) {
            const px = postPositions[i];
            if (hasHarborLantern && i === 0) continue; // Replaced by tall lantern post at x = -0.74
            const post = markNamedPart(makeMesh(`pier_rail_post_${i + 1}`, postGeo, matWoodMid));
            post.position.set(px, L.deckH + L.curbH + L.railH * 0.5 - 0.015, railZ);
            const cap = makeMesh(`pier_rail_cap_${i + 1}`, capGeo, matWoodDark);
            cap.position.set(px, L.deckH + L.curbH + L.railH - 0.005, railZ);
            animGroup.add(post, cap);
            railMeshes.push(post, cap);
        }
        postGeo.dispose();
        capGeo.dispose();

        if (railingStyle === 'rope_posts') {
            const ringGeo = new THREE.TorusGeometry(0.024, 0.007, 6, 10);
            const ropeAttachY = L.deckH + L.curbH + L.railH - 0.12;
            for (const [idx, px] of postPositions.entries()) {
                const ring = makeMesh(`rail_rope_ring_${idx + 1}`, ringGeo, matBrass);
                ring.position.set(px, ropeAttachY, railZ + 0.048);
                animGroup.add(ring);
            }
            ringGeo.dispose();

            for (const [segIdx, [x0, x1]] of [[-0.74, 0.0], [0.0, 0.74]].entries()) {
                const xm = (x0 + x1) * 0.5;
                const swagPts = [
                    [x0, ropeAttachY, railZ + 0.045],
                    [x0 + (x1 - x0) * 0.25, ropeAttachY - 0.11, railZ + 0.055],
                    [xm, ropeAttachY - 0.15, railZ + 0.058],
                    [x0 + (x1 - x0) * 0.75, ropeAttachY - 0.11, railZ + 0.055],
                    [x1, ropeAttachY, railZ + 0.045]
                ];
                const ropeGeo = makeTaperedTube(swagPts, 0.019, 18, 8, { profile: 'round' });
                const swag = markNamedPart(makeMesh(`pier_rail_rope_${segIdx + 1}`, ropeGeo, matRope));
                animGroup.add(swag);
                railMeshes.push(swag);
                ropeGeo.dispose();
            }
        } else if (railingStyle === 'timber_rail') {
            const topRailY = L.deckH + L.curbH + L.railH - 0.06;
            const midRailY = L.deckH + L.curbH + L.railH * 0.48;
            const topRail = markNamedPart(makeMesh('pier_top_handrail', makeRoundedBox(L.deckW, 0.062, 0.098, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }), matWoodLight));
            topRail.position.set(0, topRailY, railZ);
            const midRail = makeMesh('pier_mid_rail', makeRoundedBox(L.deckW, 0.048, 0.068, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }), matWoodMid);
            midRail.position.set(0, midRailY, railZ);
            animGroup.add(topRail, midRail);
            railMeshes.push(topRail, midRail);

            const balusterGeo = makeRoundedBox(0.036, L.railH - 0.12, 0.036, 0.006, 1, L.smoothness);
            for (const [bIdx, bx] of [-0.37, 0.37].entries()) {
                const bal = makeMesh(`pier_baluster_${bIdx + 1}`, balusterGeo, matWoodMid);
                bal.position.set(bx, L.deckH + L.curbH + (L.railH - 0.10) * 0.5, railZ);
                animGroup.add(bal);
                railMeshes.push(bal);
            }
            balusterGeo.dispose();
        }
    }

    // Asymmetric Lifebuoy Ring (hung on rear center post if railing exists, else on front-right bollard)
    const buoyGroup = new THREE.Group();
    buoyGroup.name = 'pier_lifebuoy_group';
    const rBuoy = 0.165;
    const buoyTorus = markNamedPart(makeMesh('pier_lifebuoy_ring', new THREE.TorusGeometry(rBuoy, 0.046, 10, 20), matBuoy));
    buoyGroup.add(buoyTorus);
    const strapGeo = makeRoundedBox(0.056, 0.102, 0.102, 0.008, 1, 2.4);
    for (let s = 0; s < 4; s++) {
        const ang = (s * Math.PI) * 0.5;
        const st = makeMesh(`lifebuoy_strap_${s + 1}`, strapGeo, matBuoyStripe);
        st.position.set(Math.cos(ang) * rBuoy, Math.sin(ang) * rBuoy, 0);
        st.rotation.z = ang;
        buoyGroup.add(st);
    }
    strapGeo.dispose();
    if (railingStyle !== 'none') {
        buoyGroup.position.set(0.0, L.deckH + L.curbH + L.railH * 0.52, railZ + 0.088);
    } else {
        buoyGroup.position.set(-L.pilingX, L.deckH + 0.16, L.pilingZ - L.rPiling - 0.052);
        buoyGroup.rotation.y = Math.PI;
    }
    animGroup.add(buoyGroup);

    // 6. Conditional Harbor Lantern Post (hasHarborLantern)
    if (hasHarborLantern) {
        const lpX = -0.74;
        const lpZ = railZ;
        const postBaseY = L.deckH + L.curbH - 0.015;
        const postTopY = postBaseY + L.lanternPostH;

        const lPost = markNamedPart(makeMesh('harbor_lantern_post', makeRoundedBox(0.098, L.lanternPostH, 0.098, 0.014, 1, L.smoothness), matWoodDark));
        lPost.position.set(lpX, postBaseY + L.lanternPostH * 0.5, lpZ);
        animGroup.add(lPost);
        railMeshes.push(lPost);

        const lPostCap = makeMesh('harbor_lantern_post_cap', makeRoundedBox(0.125, 0.042, 0.125, 0.010, 1, 2.6), matIron);
        lPostCap.position.set(lpX, postTopY + 0.012, lpZ);
        animGroup.add(lPostCap);

        // Hanger Arm extending inward (+X) so it stays strictly within x in [-1.0, +1.0]
        const armLen = 0.34;
        const armY = postTopY - 0.12;
        const arm = markNamedPart(makeMesh('harbor_lantern_arm', makeRoundedBox(armLen, 0.044, 0.044, 0.008, 1, 2.6), matIron));
        arm.position.set(lpX + armLen * 0.5, armY, lpZ);
        animGroup.add(arm);

        makeStrutBetween(
            'harbor_lantern_brace',
            [lpX + 0.03, armY - 0.24, lpZ],
            [lpX + armLen * 0.72, armY - 0.01, lpZ],
            0.016, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
        );

        const lanX = lpX + armLen - 0.04;
        const lanTopY = armY - 0.05;
        const hookRing = makeMesh('lantern_hang_ring', new THREE.TorusGeometry(0.022, 0.006, 6, 10), matBrass);
        hookRing.position.set(lanX, lanTopY, lpZ);
        animGroup.add(hookRing);

        const hoodGeo = makeLatheProfile([
            [0, 0],
            [0.105, 0],
            [0.095, 0.035],
            [0.052, 0.088],
            [0.024, 0.115],
            [0, 0.128]
        ], 6);
        const hood = markNamedPart(makeMesh('harbor_lantern_hood', hoodGeo, matIron));
        hood.position.set(lanX, lanTopY - 0.135, lpZ);
        animGroup.add(hood);
        hoodGeo.dispose();

        const lanternH = 0.19;
        const glassY = lanTopY - 0.135 - lanternH * 0.5;
        const glassGeo = makeLatheProfile([
            [0, -lanternH * 0.5],
            [0.062, -lanternH * 0.5],
            [0.074, 0],
            [0.078, lanternH * 0.5],
            [0, lanternH * 0.5]
        ], 6);
        const glassMesh = markNamedPart(makeMesh('harbor_lantern_glass', glassGeo, matGlass, false));
        glassMesh.position.set(lanX, glassY, lpZ);
        animGroup.add(glassMesh);
        glassGeo.dispose();

        const flameCore = markNamedPart(makeMesh('harbor_lantern_flame', makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matFlame, false));
        flameCore.position.set(lanX, glassY - 0.01, lpZ);
        flameCore.scale.set(0.85, 1.35, 0.85);
        animGroup.add(flameCore);

        const lBaseGeo = makeLatheProfile([
            [0, -0.042],
            [0.028, -0.032],
            [0.072, 0.0],
            [0.078, 0.018],
            [0, 0.018]
        ], 6);
        const lBase = makeMesh('harbor_lantern_base', lBaseGeo, matIron);
        lBase.position.set(lanX, glassY - lanternH * 0.5 - 0.010, lpZ);
        animGroup.add(lBase);
        lBaseGeo.dispose();
    }

    // 7. Standard Modular 2m Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.deckH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(deckMeshes, { name: 'col_pier_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pilingMeshes, { name: 'col_pier_pilings', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (railMeshes.length > 0) {
        addAutoCollider(railMeshes, { name: 'col_pier_railing', type: 'box', parentNode: animGroup, layer: 'architecture' });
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