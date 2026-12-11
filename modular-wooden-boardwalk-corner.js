// Asset: modular_wooden_boardwalk_corner | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m x 2m grid-locked 90-degree wooden boardwalk corner with mitered planks, pilings, L-railing & optional harbor lantern.
// Top deck surface locked at y = 0.000 (pivot: top-center, alignMode: locked) for seamless modular waterfront snapping.

export const meta = {
    id: 'modular_wooden_boardwalk_corner',
    name: 'Modular Wooden Boardwalk Corner',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_deck', 'corner_turn', 'tiling_floor'],
    sceneTags: ['boardwalk', 'wooden', 'modular', 'corner', 'pier', 'dock', 'timber'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_cedar', options: ['warm_cedar', 'weathered_driftwood', 'dark_harbor_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pilingDepth: { type: 'number', group: 'proportion', default: 0.85, min: 0.45, max: 1.25, step: 0.2 },
        railingStyle: { type: 'select', group: 'structure', default: 'rope_rail', options: ['rope_rail', 'timber_rail', 'open_curb'] },
        hasCornerLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cedar Rope Corner', values: { colorway: 'warm_cedar', accentColor: '', pilingDepth: 0.85, railingStyle: 'rope_rail', hasCornerLantern: true, nightMode: false } },
        compact_min: { label: 'Low Open Driftwood', values: { colorway: 'weathered_driftwood', accentColor: '', pilingDepth: 0.45, railingStyle: 'open_curb', hasCornerLantern: false, nightMode: false } },
        grand_max: { label: 'Deep Oak Timber Rail', values: { colorway: 'dark_harbor_oak', accentColor: '', pilingDepth: 1.25, railingStyle: 'timber_rail', hasCornerLantern: true, nightMode: false } },
        night_or_state: { label: 'Harbor Night Lantern', values: { colorway: 'dark_harbor_oak', accentColor: '#FF9E2C', pilingDepth: 1.05, railingStyle: 'rope_rail', hasCornerLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Driftwood Timber Corner', values: { colorway: 'weathered_driftwood', accentColor: '#00E5FF', pilingDepth: 0.65, railingStyle: 'timber_rail', hasCornerLantern: false, nightMode: false } }
    },
    relatedAssets: [
        'modular_wooden_boardwalk_straight',
        'modular_wooden_boardwalk_t_junction',
        'modular_wooden_boardwalk_stairs',
        'harbor_mooring_bollard'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_cedar', 'weathered_driftwood', 'dark_harbor_oak'], 'warm_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pilingDepth = clamp(options.pilingDepth, 0.45, 1.25, 0.85);
    const railingStyle = pick(options.railingStyle, ['rope_rail', 'timber_rail', 'open_curb'], 'rope_rail');
    const hasCornerLantern = options.hasCornerLantern !== undefined ? Boolean(options.hasCornerLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pilingDepth, railingStyle, hasCornerLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_cedar: { plank: '#9C6B3F', timber: '#6E4726', rope: '#C8AE82', iron: '#383F48', brass: '#D4A24C', glow: '#FF9E2C' },
        weathered_driftwood: { plank: '#8F8578', timber: '#635C52', rope: '#B8AD98', iron: '#3A414A', brass: '#B6955B', glow: '#FF9E2C' },
        dark_harbor_oak: { plank: '#6F4E32', timber: '#48311E', rope: '#BFA274', iron: '#2E343C', brass: '#D6A448', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileSize: 2.0,
        halfTile: 1.0,
        plankThick: 0.052,
        subDeckThick: 0.062,
        fasciaH: 0.145,
        fasciaThick: 0.088,
        pilingDepth,
        rPiling: 0.095,
        rPost: 0.072,
        postInset: 0.82,
        railHeight: 0.92,
        curbH: 0.092,
        curbW: 0.11,
        rRope: 0.024,
        rLantern: 0.115
    });

    const aoRange = [-L.pilingDepth, L.railHeight + 0.55];
    const matPlank = makeMat('mat_bw_plank', 'wood_natural', {
        color: pal.plank, roughness: 0.74, metalness: 0.02, aoYRange: aoRange, weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_bw_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.78, metalness: 0.02, aoYRange: aoRange, weathering: roleProfile.weatheringPreset
    });
    const matRope = makeMat('mat_bw_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket', aoYRange: aoRange
    });
    const matIron = makeMat('mat_bw_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_bw_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_bw_glass', 'glass_clear', {
        color: '#9FD8F4', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_bw_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F6E8CC';
        ctx.font = 'bold 62px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PIER 04', w * 0.5, h * 0.42, w - 56);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('NORTH WALK', w * 0.5, h * 0.72, w - 56);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bw_plank) matByName.mat_bw_plank.color.set(p.plank);
        if (matByName.mat_bw_timber) matByName.mat_bw_timber.color.set(p.timber);
        if (matByName.mat_bw_rope) matByName.mat_bw_rope.color.set(p.rope);
        if (matByName.mat_bw_iron) matByName.mat_bw_iron.color.set(p.iron);
        if (matByName.mat_bw_brass) matByName.mat_bw_brass.color.set(p.brass);
        if (matByName.mat_bw_glow) {
            matByName.mat_bw_glow.color.set(g);
            setDayEmissive(matByName.mat_bw_glow, g, 0.35);
            setNightEmissive(matByName.mat_bw_glow, g, 1.65);
        }
    });

    // 1. Flush 2.000m x 2.000m structural sub-deck ledger slab (guarantees exact 2m grid snap)
    const subDeckGeo = makeRoundedBox(L.tileSize, L.subDeckThick, L.tileSize, 0.008, {
        segments: 1, smoothness: 2.4, flatAxes: ['x', 'z']
    });
    const subDeck = markNamedPart(makeMesh('boardwalk_subdeck', subDeckGeo, matTimber));
    subDeck.position.set(0, -L.plankThick - L.subDeckThick * 0.5 + 0.004, 0);
    animGroup.add(subDeck);
    subDeckGeo.dispose();

    // 2. Perimeter fascia skirt beams (strictly within [-1.000, +1.000])
    const fasciaY = -L.plankThick - L.fasciaH * 0.5 - 0.004;
    const fasciaLenInner = L.tileSize - L.fasciaThick * 2 - 0.008;
    const fasciaZGeo = makeRoundedBox(L.tileSize, L.fasciaH, L.fasciaThick, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const [tag, zPos] of [['back', -L.halfTile + L.fasciaThick * 0.5], ['front', L.halfTile - L.fasciaThick * 0.5]]) {
        const beam = makeMesh(`fascia_beam_${tag}`, fasciaZGeo, matTimber);
        beam.position.set(0, fasciaY, zPos);
        animGroup.add(beam);
    }
    fasciaZGeo.dispose();

    const fasciaXGeo = makeRoundedBox(L.fasciaThick, L.fasciaH - 0.012, fasciaLenInner, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    for (const [tag, xPos] of [['left', -L.halfTile + L.fasciaThick * 0.5], ['right', L.halfTile - L.fasciaThick * 0.5]]) {
        const beam = makeMesh(`fascia_beam_${tag}`, fasciaXGeo, matTimber);
        beam.position.set(xPos, fasciaY - 0.006, 0);
        animGroup.add(beam);
    }
    fasciaXGeo.dispose();

    // 3. Mitered 90-degree corner boardwalk planks (walkable top at y = 0.000)
    const plankCount = 7;
    const plankPitch = 1.94 / plankCount;
    const plankW = plankPitch - 0.022;
    const spineHalfW = 0.068;

    for (let i = 0; i < plankCount; i++) {
        const coord = -0.97 + plankPitch * (i + 0.5);
        const yJitter = (rand() - 0.5) * 0.003;
        const rollJitter = (rand() - 0.5) * 0.014;

        // Region A (x > z): planks span Z from outer -Z edge (-0.992) to diagonal spine
        const zEndA = Math.min(0.992, coord - spineHalfW * 0.72);
        const lenA = zEndA - (-0.992);
        if (lenA > 0.09) {
            const pGeoA = makeRoundedBox(plankW, L.plankThick, lenA, 0.010, 1, 2.35);
            const pMeshA = makeMesh(`deck_plank_east_${i + 1}`, pGeoA, i % 3 === 0 ? matTimber : matPlank);
            pMeshA.position.set(coord, -L.plankThick * 0.5 + yJitter, -0.992 + lenA * 0.5);
            pMeshA.rotation.z = rollJitter;
            animGroup.add(pMeshA);
            pGeoA.dispose();
        }

        // Region B (z > x): planks span X from outer -X edge (-0.992) to diagonal spine
        const xEndB = Math.min(0.992, coord - spineHalfW * 0.72);
        const lenB = xEndB - (-0.992);
        if (lenB > 0.09) {
            const pGeoB = makeRoundedBox(lenB, L.plankThick, plankW, 0.010, 1, 2.35);
            const pMeshB = makeMesh(`deck_plank_south_${i + 1}`, pGeoB, i % 3 === 1 ? matTimber : matPlank);
            pMeshB.position.set(-0.992 + lenB * 0.5, -L.plankThick * 0.5 + yJitter, coord);
            pMeshB.rotation.x = -rollJitter;
            animGroup.add(pMeshB);
            pGeoB.dispose();
        }
    }

    // Diagonal miter spine plank along x = z (strictly clamped within |x|,|z| <= 0.968)
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(spineHalfW * 2, L.plankThick + 0.006, 2.58, 0.011, 2, 2.4));
    const spineMesh = markNamedPart(makeMesh('deck_miter_spine', spineGeo, matTimber));
    spineMesh.position.set(0, -L.plankThick * 0.5 + 0.003, 0);
    spineMesh.rotation.y = Math.PI * 0.25;
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // Iron bolt heads along diagonal miter spine
    const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.014, 0.016, 0.014, 6));
    for (const [bi, dPos] of [[-0.68, -0.68], [-0.24, -0.24], [0.24, 0.24], [0.68, 0.68]].entries()) {
        const bolt = makeMesh(`spine_bolt_${bi + 1}`, boltGeo, matIron);
        bolt.position.set(dPos[0], 0.008, dPos[1]);
        animGroup.add(bolt);
    }

    // 4. Four submerged timber pilings + sub-deck cross braces
    const pilingProfile = [
        [0, -L.pilingDepth],
        [L.rPiling * 0.86, -L.pilingDepth],
        [L.rPiling * 0.96, -L.pilingDepth + 0.06],
        [L.rPiling, -0.06],
        [L.rPiling * 0.92, -0.02],
        [0, -0.02]
    ];
    const pilingGeo = makeLatheProfile(pilingProfile, 12);
    const pilingCoords = [
        ['outer_corner', -L.postInset, -L.postInset],
        ['north_right', L.postInset, -L.postInset],
        ['west_front', -L.postInset, L.postInset],
        ['inner_corner', L.postInset, L.postInset]
    ];
    for (const [tag, px, pz] of pilingCoords) {
        const piling = markNamedPart(makeMesh(`piling_${tag}`, pilingGeo, matTimber));
        piling.position.set(px, 0, pz);
        animGroup.add(piling);
    }
    pilingGeo.dispose();

    // Diagonal sub-deck timber cross-braces between pilings
    const braceBotY = -L.pilingDepth + 0.14;
    const braceTopY = -0.18;
    makeStrutBetween('sub_brace_north', [-L.postInset, braceBotY, -L.postInset], [L.postInset, braceTopY, -L.postInset], [0.036, 0.036], matTimber, { embed: 0.03, parent: animGroup });
    makeStrutBetween('sub_brace_west', [-L.postInset, braceTopY, -L.postInset], [-L.postInset, braceBotY, L.postInset], [0.036, 0.036], matTimber, { embed: 0.03, parent: animGroup });
    makeStrutBetween('sub_brace_diag', [-L.postInset, braceBotY + 0.06, -L.postInset], [L.postInset, braceTopY, L.postInset], [0.032, 0.032], matTimber, { embed: 0.03, parent: animGroup });

    // Iron corner L-brackets on outer fascia
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.12, 0.018, 0.005, 1, 2.6));
    const brNorth = makeMesh('fascia_iron_bracket_north', bracketGeo, matIron);
    brNorth.position.set(-0.84, fasciaY, -0.985);
    const brWest = makeMesh('fascia_iron_bracket_west', bracketGeo, matIron);
    brWest.position.set(-0.985, fasciaY, -0.84);
    brWest.rotation.y = Math.PI * 0.5;
    animGroup.add(brNorth, brWest);
    bracketGeo.dispose();

    // 5. Outer L-curbs + inner corner bumper post
    const curbLen = 1.72;
    const curbNorthGeo = makeRoundedBox(curbLen, L.curbH, L.curbW, 0.014, 1, 2.4);
    const curbNorth = markNamedPart(makeMesh('curb_beam_north', curbNorthGeo, matPlank));
    curbNorth.position.set(0.08, L.curbH * 0.5 - 0.008, -0.90);
    animGroup.add(curbNorth);
    curbNorthGeo.dispose();

    const curbWestGeo = makeRoundedBox(L.curbW, L.curbH - 0.008, curbLen - 0.10, 0.014, 1, 2.4);
    const curbWest = markNamedPart(makeMesh('curb_beam_west', curbWestGeo, matPlank));
    curbWest.position.set(-0.90, (L.curbH - 0.008) * 0.5 - 0.008, 0.04);
    animGroup.add(curbWest);
    curbWestGeo.dispose();

    // Inner turning corner guard bollard (+0.82, +0.82)
    const innerPostGeo = makeLatheProfile([
        [0, -0.02], [0.072, -0.02], [0.068, 0.22], [0.056, 0.26], [0, 0.26]
    ], 10);
    const innerPost = markNamedPart(makeMesh('inner_corner_bumper', innerPostGeo, matTimber));
    innerPost.position.set(L.postInset, 0, L.postInset);
    animGroup.add(innerPost);
    innerPostGeo.dispose();

    const innerCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.245], [0.064, 0.245], [0.066, 0.268], [0.048, 0.282], [0, 0.282]
    ], 10));
    const innerCap = makeMesh('inner_bumper_brass_cap', innerCapGeo, matBrass);
    innerCap.position.set(L.postInset, 0, L.postInset);
    animGroup.add(innerCap);
    innerCapGeo.dispose();

    // 6. Railing & Mooring Bollard Variants (Structure Knob)
    const cornerPostTopY = railingStyle === 'open_curb' ? 0.48 : L.railHeight + 0.14;
    const cornerPostGeo = makeLatheProfile([
        [0, -0.02],
        [L.rPiling * 1.02, -0.02],
        [L.rPiling * 0.96, cornerPostTopY - 0.06],
        [L.rPiling * 0.84, cornerPostTopY],
        [0, cornerPostTopY]
    ], 12);
    const cornerPost = markNamedPart(makeMesh('outer_corner_bollard', cornerPostGeo, matTimber));
    cornerPost.position.set(-L.postInset, 0, -L.postInset);
    animGroup.add(cornerPost);
    cornerPostGeo.dispose();

    const cornerCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, cornerPostTopY - 0.02],
        [L.rPiling * 0.94, cornerPostTopY - 0.02],
        [L.rPiling * 0.98, cornerPostTopY + 0.015],
        [L.rPiling * 0.72, cornerPostTopY + 0.042],
        [0, cornerPostTopY + 0.042]
    ], 12));
    const cornerCap = makeMesh('outer_corner_cap', cornerCapGeo, matBrass);
    cornerCap.position.set(-L.postInset, 0, -L.postInset);
    animGroup.add(cornerCap);
    cornerCapGeo.dispose();

    // Coiled mooring rope around outer corner bollard
    const coilPts = [];
    const coilTurns = 3.2;
    const coilSamples = 32;
    const coilBaseY = railingStyle === 'open_curb' ? 0.16 : 0.22;
    for (let s = 0; s <= coilSamples; s++) {
        const t = s / coilSamples;
        const ang = t * Math.PI * 2 * coilTurns;
        const rWrap = L.rPiling + 0.015;
        coilPts.push([-L.postInset + Math.cos(ang) * rWrap, coilBaseY + t * 0.135, -L.postInset + Math.sin(ang) * rWrap]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.019, 36, 8);
    const coilMesh = markNamedPart(makeMesh('mooring_rope_coil', coilGeo, matRope));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    if (railingStyle === 'rope_rail' || railingStyle === 'timber_rail') {
        const endPostGeo = makeRoundedBox(L.rPost * 2, L.railHeight, L.rPost * 2, 0.016, 1, 2.4);
        const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.18, 0.036, L.rPost * 2.18, 0.008, 1, 2.6));
        const endPosts = [
            ['north_end', L.postInset, -L.postInset],
            ['west_end', -L.postInset, L.postInset]
        ];
        for (const [tag, ex, ez] of endPosts) {
            const p = markNamedPart(makeMesh(`rail_post_${tag}`, endPostGeo, matTimber));
            p.position.set(ex, L.railHeight * 0.5 - 0.015, ez);
            const cap = makeMesh(`rail_cap_${tag}`, endCapGeo, matBrass);
            cap.position.set(ex, L.railHeight + 0.002, ez);
            animGroup.add(p, cap);
        }
        endPostGeo.dispose();
        endCapGeo.dispose();

        if (railingStyle === 'rope_rail') {
            const ringGeo = new THREE.TorusGeometry(0.032, 0.009, 6, 12);
            const eyelets = [
                [-L.postInset + L.rPiling, 0.78, -L.postInset, 0],
                [L.postInset - L.rPost, 0.78, -L.postInset, 0],
                [-L.postInset, 0.78, -L.postInset + L.rPiling, Math.PI * 0.5],
                [-L.postInset, 0.78, L.postInset - L.rPost, Math.PI * 0.5]
            ];
            for (let ei = 0; ei < eyelets.length; ei++) {
                const ring = makeMesh(`rope_eyelet_${ei + 1}`, ringGeo, matIron);
                ring.position.set(eyelets[ei][0], eyelets[ei][1], eyelets[ei][2]);
                ring.rotation.y = eyelets[ei][3];
                animGroup.add(ring);
            }
            ringGeo.dispose();

            // Draped catenary hemp ropes along -Z and -X spans
            const ropeSpanN = [];
            const ropeSpanW = [];
            for (let k = 0; k <= 12; k++) {
                const u = k / 12;
                const sag = Math.sin(u * Math.PI) * 0.16;
                const spanCoord = -L.postInset + 0.09 + u * (L.postInset * 2 - 0.17);
                ropeSpanN.push([spanCoord, 0.78 - sag, -L.postInset]);
                ropeSpanW.push([-L.postInset, 0.78 - sag, spanCoord]);
            }
            const ropeGeoN = makeTaperedTube(ropeSpanN, L.rRope, 20, 8);
            const ropeGeoW = makeTaperedTube(ropeSpanW, L.rRope, 20, 8);
            const ropeN = markNamedPart(makeMesh('railing_rope_north', ropeGeoN, matRope));
            const ropeW = markNamedPart(makeMesh('railing_rope_west', ropeGeoW, matRope));
            animGroup.add(ropeN, ropeW);
            ropeGeoN.dispose();
            ropeGeoW.dispose();
        } else {
            // Timber rail mode: intermediate balusters + top handrail & mid guard rail
            const balusterGeo = makeRoundedBox(0.082, L.railHeight - 0.08, 0.082, 0.012, 1, 2.4);
            const balN = makeMesh('rail_baluster_north', balusterGeo, matTimber);
            balN.position.set(0.0, (L.railHeight - 0.08) * 0.5 - 0.01, -L.postInset);
            const balW = makeMesh('rail_baluster_west', balusterGeo, matTimber);
            balW.position.set(-L.postInset, (L.railHeight - 0.08) * 0.5 - 0.01, 0.0);
            animGroup.add(balN, balW);
            balusterGeo.dispose();

            const topRailNGeo = makeRoundedBox(L.tileSize - 0.14, 0.068, 0.115, 0.014, 1, 2.4);
            const topRailN = markNamedPart(makeMesh('timber_handrail_north', topRailNGeo, matPlank));
            topRailN.position.set(0.04, L.railHeight - 0.04, -L.postInset);
            animGroup.add(topRailN);
            topRailNGeo.dispose();

            const topRailWGeo = makeRoundedBox(0.115, 0.060, L.tileSize - 0.28, 0.014, 1, 2.4);
            const topRailW = markNamedPart(makeMesh('timber_handrail_west', topRailWGeo, matPlank));
            topRailW.position.set(-L.postInset, L.railHeight - 0.046, 0.10);
            animGroup.add(topRailW);
            topRailWGeo.dispose();

            const midRailNGeo = makeRoundedBox(L.postInset * 2 - 0.06, 0.056, 0.058, 0.010, 1, 2.4);
            const midRailN = makeMesh('timber_midrail_north', midRailNGeo, matTimber);
            midRailN.position.set(0.0, 0.46, -L.postInset);
            animGroup.add(midRailN);
            midRailNGeo.dispose();

            const midRailWGeo = makeRoundedBox(0.058, 0.050, L.postInset * 2 - 0.10, 0.010, 1, 2.4);
            const midRailW = makeMesh('timber_midrail_west', midRailWGeo, matTimber);
            midRailW.position.set(-L.postInset, 0.454, 0.02);
            animGroup.add(midRailW);
            midRailWGeo.dispose();
        }
    } else {
        // Open curb mode: add cast-iron mooring cleat on -Z curb
        const cleatBase = makeMesh('mooring_cleat_base', makeRoundedBox(0.16, 0.028, 0.072, 0.008, 1, 2.5), matIron);
        cleatBase.position.set(0.24, L.curbH + 0.002, -0.90);
        const cleatHorn = makeMesh('mooring_cleat_horn', bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.032, 0.042, 0.012, 1, 2.6)), matIron);
        cleatHorn.position.set(0.24, L.curbH + 0.046, -0.90);
        const cleatNeck = makeMesh('mooring_cleat_neck', makeRoundedBox(0.09, 0.042, 0.038, 0.008, 1, 2.5), matIron);
        cleatNeck.position.set(0.24, L.curbH + 0.024, -0.90);
        animGroup.add(cleatBase, cleatHorn, cleatNeck);
    }

    // 7. Timber pier-number sign board + canvas stencil decal
    const signY = railingStyle === 'open_curb' ? 0.30 : 0.62;
    const signBoard = markNamedPart(makeMesh('pier_sign_board', makeRoundedBox(0.32, 0.16, 0.026, 0.006, 1, 2.5), matTimber));
    signBoard.position.set(-L.postInset + 0.072, signY, -L.postInset + 0.072);
    signBoard.rotation.y = Math.PI * 0.25;
    animGroup.add(signBoard);
    mountSurfaceDecal('pier_sign_decal', signBoard, matPlaque, [0.29, 0.14], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: signBoard
    });

    // 8. Optional Harbor Corner Lantern (Structure Knob)
    if (hasCornerLantern) {
        const lanBaseY = cornerPostTopY + 0.03;
        const armPts = [
            [-L.postInset, lanBaseY - 0.12, -L.postInset],
            [-L.postInset, lanBaseY + 0.22, -L.postInset],
            [-L.postInset + 0.11, lanBaseY + 0.36, -L.postInset + 0.11],
            [-L.postInset + 0.24, lanBaseY + 0.34, -L.postInset + 0.24],
            [-L.postInset + 0.27, lanBaseY + 0.26, -L.postInset + 0.27]
        ];
        const armGeo = makeTaperedTube(armPts, [0.024, 0.022, 0.018, 0.016, 0.014], 20, 8);
        const armMesh = markNamedPart(makeMesh('lantern_shepherd_arm', armGeo, matIron));
        animGroup.add(armMesh);
        armGeo.dispose();

        const lx = -L.postInset + 0.27;
        const lz = -L.postInset + 0.27;
        const lanCenterY = lanBaseY + 0.08;

        const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.16], [0.022, 0.16], [0.036, 0.13], [L.rLantern * 1.08, 0.075],
            [L.rLantern * 1.12, 0.055], [0, 0.055]
        ], 6));
        const hoodMesh = markNamedPart(makeMesh('lantern_hood', hoodGeo, matIron));
        hoodMesh.position.set(lx, lanCenterY, lz);
        animGroup.add(hoodMesh);
        hoodGeo.dispose();

        const lanBaseGeo = makeLatheProfile([
            [0, -0.105], [L.rLantern * 0.72, -0.105], [L.rLantern * 0.96, -0.075], [0, -0.075]
        ], 6);
        const lanBase = makeMesh('lantern_base_cup', lanBaseGeo, matIron);
        lanBase.position.set(lx, lanCenterY, lz);
        animGroup.add(lanBase);
        lanBaseGeo.dispose();

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci + 0.5) * Math.PI * 0.5;
            const cx = lx + Math.cos(ang) * (L.rLantern * 0.88);
            const cz = lz + Math.sin(ang) * (L.rLantern * 0.88);
            makeStrutBetween(`lantern_cage_rib_${ci + 1}`, [cx, lanCenterY - 0.082, cz], [cx, lanCenterY + 0.062, cz], [0.008, 0.008], matIron, { embed: 0.01, parent: animGroup });
        }

        const glassGeo = makeLatheProfile([
            [0, -0.074], [L.rLantern * 0.78, -0.074], [L.rLantern * 0.82, 0.054], [0, 0.054]
        ], 8);
        const glassMesh = makeMesh('lantern_glass_globe', glassGeo, matGlass, false);
        glassMesh.position.set(lx, lanCenterY, lz);
        animGroup.add(glassMesh);
        glassGeo.dispose();

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.044, 0));
        const coreMesh = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matGlow, false));
        coreMesh.position.set(lx, lanCenterY - 0.012, lz);
        animGroup.add(coreMesh);
        coreGeo.dispose();
    }

    boltGeo.dispose();

    // 9. Modular 2m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_floor'] });
    addSocket('tile_center', animGroup, [0, 0.006, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_boardwalk_deck', type: 'box', parentNode: animGroup,
        center: [0, -0.10, 0], halfExtents: [1.0, 0.10, 1.0], layer: 'architecture'
    });
    addCollider({
        name: 'col_boardwalk_pilings', type: 'box', parentNode: animGroup,
        center: [0, -(L.pilingDepth + 0.14) * 0.5, 0], halfExtents: [0.92, Math.max(0.12, (L.pilingDepth - 0.14) * 0.5), 0.92], layer: 'architecture'
    });
    if (railingStyle !== 'open_curb') {
        addCollider({
            name: 'col_rail_north', type: 'box', parentNode: animGroup,
            center: [0, L.railHeight * 0.5, -L.postInset], halfExtents: [0.94, L.railHeight * 0.5, 0.10], layer: 'architecture'
        });
        addCollider({
            name: 'col_rail_west', type: 'box', parentNode: animGroup,
            center: [-L.postInset, L.railHeight * 0.5, 0], halfExtents: [0.10, L.railHeight * 0.5, 0.94], layer: 'architecture'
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