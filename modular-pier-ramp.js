// Asset: modular_pier_ramp | Pack: water_river | OpenPoly3D V1.0 Recipe
// 2m-grid-locked modular timber pier ramp with sloped plank deck, piling substructure, optional rope railings, mooring cleats & brass dock lantern.
export const meta = {
    id: 'modular_pier_ramp',
    name: 'Modular Pier Ramp',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_ramp', 'harbor_mooring', 'tiling_pier'],
    sceneTags: ['pier', 'dock', 'ramp', 'modular', 'harbor', 'river', 'wood', 'waterfront'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_cedar', options: ['weathered_cedar', 'harbor_pine', 'charred_wharf'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rampRise: { type: 'number', group: 'proportion', default: 0.80, min: 0.50, max: 1.10, step: 0.15 },
        plankRows: { type: 'integer', group: 'proportion', default: 10, min: 8, max: 12, step: 2 },
        sideRailMode: { type: 'select', group: 'structure', default: 'both', options: ['both', 'left_only', 'none'] },
        hasMooringHardware: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Harbor Timber Ramp',
            values: { colorway: 'weathered_cedar', accentColor: '', rampRise: 0.80, plankRows: 10, sideRailMode: 'both', hasMooringHardware: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Boat Launch',
            values: { colorway: 'harbor_pine', accentColor: '', rampRise: 0.50, plankRows: 8, sideRailMode: 'none', hasMooringHardware: false, nightMode: false }
        },
        grand_max: {
            label: 'Steep Wharf Gangway',
            values: { colorway: 'charred_wharf', accentColor: '', rampRise: 1.10, plankRows: 12, sideRailMode: 'both', hasMooringHardware: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Pier Night',
            values: { colorway: 'weathered_cedar', accentColor: '#FF9E2C', rampRise: 0.80, plankRows: 12, sideRailMode: 'both', hasMooringHardware: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Half-Rail Wide Bay',
            values: { colorway: 'harbor_pine', accentColor: '#00E5FF', rampRise: 0.65, plankRows: 10, sideRailMode: 'left_only', hasMooringHardware: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_pier_straight', 'modular_pier_corner', 'wooden_dock_bollard', 'cozy_fishing_rowboat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_cedar', 'harbor_pine', 'charred_wharf'], 'weathered_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rampRise = clamp(options.rampRise, 0.50, 1.10, 0.80);
    const plankRows = clampInt(options.plankRows, 8, 12, 10);
    const sideRailMode = pick(options.sideRailMode, ['both', 'left_only', 'none'], 'both');
    const hasMooringHardware = options.hasMooringHardware !== undefined ? Boolean(options.hasMooringHardware) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rampRise, plankRows, sideRailMode, hasMooringHardware, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_cedar: {
            plank: '#9B6F46', piling: '#64442A', curb: '#7F5835', stone: '#6E7780',
            iron: '#363D46', brass: '#D4A24C', rope: '#C8B088', glass: '#B8E4F9', glow: '#FF9E2C', signBg: '#2E3B4E'
        },
        harbor_pine: {
            plank: '#B48858', piling: '#785434', curb: '#966D44', stone: '#7C858C',
            iron: '#3E454E', brass: '#DCAD56', rope: '#D5C09A', glass: '#C4ECFC', glow: '#FFB03B', signBg: '#274454'
        },
        charred_wharf: {
            plank: '#695342', piling: '#413227', curb: '#554132', stone: '#5B626A',
            iron: '#2C323B', brass: '#C6923E', rope: '#B59E7A', glass: '#9FD3EE', glow: '#FF8A2B', signBg: '#242A32'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasLeftRail = sideRailMode === 'both' || sideRailMode === 'left_only';
    const hasRightRail = sideRailMode === 'both';

    const frontLipY = 0.08;
    const slopeRise = rampRise - frontLipY;
    const tileD = 2.0;
    const slopeAngle = Math.atan2(slopeRise, tileD);
    const slopeLen = Math.hypot(tileD, slopeRise);
    const railHeight = 0.86;
    const aoTopY = Math.max(rampRise + (hasLeftRail || hasRightRail ? railHeight + 0.35 : 0.65), 1.85);

    const L = strictLayout({
        tileW: 2.0,
        tileD,
        frontLipY,
        backDeckY: rampRise,
        slopeRise,
        slopeAngle,
        slopeLen,
        plankThick: 0.048,
        stringerH: 0.135,
        stringerW: 0.095,
        rPiling: 0.088,
        railX: 0.86,
        railHeight,
        curbX: 0.91,
        curbW: 0.12,
        curbH: 0.095,
        aoTopY,
        hasLeftRail,
        hasRightRail
    });

    const deckTopAtZ = (z) => L.frontLipY + ((L.tileD * 0.5 - z) / L.tileD) * L.slopeRise;
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const matPlank = makeMat('mat_pier_plank', 'wood_natural', {
        color: pal.plank, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: 'subtle', aoYRange: [0, L.aoTopY]
    });
    const matPiling = makeMat('mat_pier_piling', 'wood_natural', {
        color: pal.piling, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'bark', weathering: 'subtle', aoYRange: [0, L.aoTopY]
    });
    const matCurb = makeMat('mat_pier_curb', 'wood_natural', {
        color: pal.curb, roughness: 0.75, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.aoTopY]
    });
    const matStone = makeMat('mat_pier_footing', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, 0.35]
    });
    const matIron = makeMat('mat_pier_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.aoTopY]
    });
    const matBrass = makeMat('mat_pier_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRope = makeMat('mat_pier_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.01,
        microTexture: true, microKind: 'woven_basket', aoYRange: [0, L.aoTopY]
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_pier_sign_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
            bgColor: pal.signBg, primaryColor: '#E8D5B0', accentColor: pal.brass
        });
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PIER 04', w * 0.5, h * 0.82, w - 36);
    }, { width: 256, height: 256, roughness: 0.55, metalness: 0.08, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pier_plank) matByName.mat_pier_plank.color.set(p.plank);
        if (matByName.mat_pier_piling) matByName.mat_pier_piling.color.set(p.piling);
        if (matByName.mat_pier_curb) matByName.mat_pier_curb.color.set(p.curb);
        if (matByName.mat_pier_footing) matByName.mat_pier_footing.color.set(p.stone);
        if (matByName.mat_pier_iron) matByName.mat_pier_iron.color.set(p.iron);
        if (matByName.mat_pier_brass) matByName.mat_pier_brass.color.set(p.brass);
        if (matByName.mat_pier_rope) matByName.mat_pier_rope.color.set(p.rope);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.28);
            setNightEmissive(matByName.mat_lantern_core, g, 1.55);
        }
    });

    // --- PRIMARY: Front Threshold Apron (flush 2.000m X mating faces) ---
    const apronPts = [[0.78, 0.0], [1.0, 0.0], [1.0, 0.022], [0.78, L.frontLipY + 0.012]];
    const apronGeo = makeBeveledExtrude(apronPts, L.tileW, 0.0, { axis: 'x', cornerRadius: 0.004 });
    const frontApron = markNamedPart(makeMesh('ramp_front_apron', apronGeo, matCurb));
    animGroup.add(frontApron);
    apronGeo.dispose();

    const apronGripPlate = makeMesh(
        'ramp_apron_iron_lip',
        makeRoundedBox(L.tileW - 0.024, 0.014, 0.085, 0.004, 1, smoothVal),
        matIron
    );
    apronGripPlate.position.set(0, 0.044, 0.91);
    apronGripPlate.rotation.x = Math.atan2(L.frontLipY - 0.014, 0.22);
    animGroup.add(apronGripPlate);

    // --- PRIMARY: Transverse Headstock & Mid Crossbeam (flush 2.000m X) ---
    const rearBeamH = 0.16;
    const rearBeamD = 0.18;
    const rearBeamY = L.backDeckY - L.plankThick - rearBeamH * 0.5;
    const rearHeadstock = markNamedPart(makeMesh(
        'rear_headstock_beam',
        makeRoundedBox(L.tileW, rearBeamH, rearBeamD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matPiling
    ));
    rearHeadstock.position.set(0, rearBeamY, -0.84);
    animGroup.add(rearHeadstock);

    const midBeamH = 0.14;
    const midBeamD = 0.15;
    const midBeamY = Math.max(midBeamH * 0.5 + 0.01, deckTopAtZ(-0.02) - L.plankThick - L.stringerH - midBeamH * 0.35);
    const midCrossbeam = markNamedPart(makeMesh(
        'mid_crossbeam',
        makeRoundedBox(L.tileW, midBeamH, midBeamD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matPiling
    ));
    midCrossbeam.position.set(0, midBeamY, -0.02);
    animGroup.add(midCrossbeam);

    // --- PRIMARY: 4 Longitudinal Sloped Stringers ---
    const stringerXs = [-0.82, -0.27, 0.27, 0.82];
    const stringerLen = L.slopeLen - 0.16;
    const stringerGeo = makeRoundedBox(L.stringerW, L.stringerH, stringerLen, 0.010, 1, smoothVal);
    const midDeckY = (L.frontLipY + L.backDeckY) * 0.5;
    const stringerDrop = L.plankThick + L.stringerH * 0.48;
    for (let i = 0; i < stringerXs.length; i++) {
        const st = makeMesh(`ramp_stringer_${i + 1}`, stringerGeo, matPiling);
        st.position.set(
            stringerXs[i],
            midDeckY - stringerDrop * Math.cos(L.slopeAngle),
            -0.04 - stringerDrop * Math.sin(L.slopeAngle)
        );
        st.rotation.x = L.slopeAngle;
        animGroup.add(st);
    }
    stringerGeo.dispose();

    // --- PRIMARY: Vertical Timber Pilings + Stone Footings (Zero Co-Located Overlap) ---
    const makePilingWithFooting = (name, x, z, topY, hasCap) => {
        const rBase = L.rPiling * 1.06;
        const rTop = L.rPiling * 0.94;
        const pairs = [[0, 0.0], [rBase, 0.0], [rBase * 0.98, topY * 0.45], [rTop, topY - (hasCap ? 0.06 : 0.01)]];
        if (hasCap) {
            pairs.push([rTop * 1.12, topY - 0.055], [rTop * 1.12, topY - 0.022], [rTop * 0.55, topY], [0, topY]);
        } else {
            pairs.push([rTop * 0.88, topY], [0, topY]);
        }
        const postGeo = makeLatheProfile(pairs, 10, null, 28);
        const post = markNamedPart(makeMesh(name, postGeo, matPiling));
        post.position.set(x, 0, z);
        animGroup.add(post);
        postGeo.dispose();

        const footH = Math.min(0.14, topY * 0.45);
        const footGeo = makeLatheProfile([
            [0, 0.0], [rBase * 1.38, 0.0], [rBase * 1.32, footH * 0.55], [rBase * 1.04, footH], [0, footH]
        ], 8, null, 35);
        const foot = makeMesh(`${name}_footing`, footGeo, matStone);
        foot.position.set(x, 0, z);
        animGroup.add(foot);
        footGeo.dispose();

        if (hasCap) {
            const bandGeo = makeLatheProfile([
                [0, 0.0], [rTop * 1.16, 0.0], [rTop * 1.16, 0.042], [0, 0.042]
            ], 10, null, 25);
            const band = makeMesh(`${name}_iron_band`, bandGeo, matIron);
            band.position.set(x, topY - 0.14, z);
            animGroup.add(band);
            bandGeo.dispose();
        }
        return post;
    };

    const pilingZRear = -0.84;
    const pilingZMid = -0.02;
    const pilingZFront = 0.72;
    const pilingOuterX = L.railX;

    // Rear center under-deck piling
    makePilingWithFooting('pier_piling_rear_c', 0, pilingZRear, Math.max(0.24, rearBeamY + 0.04), false);

    // Side pilings (extend into full rail posts when that side's rail is enabled)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railOn = sgn > 0 ? L.hasLeftRail : L.hasRightRail;
        const xPos = sgn * pilingOuterX;
        const rearTop = railOn ? deckTopAtZ(pilingZRear) + L.railHeight + 0.08 : Math.max(0.24, rearBeamY + 0.04);
        const midTop = railOn ? deckTopAtZ(pilingZMid) + L.railHeight + 0.08 : Math.max(0.18, midBeamY + 0.03);
        const frontTop = railOn ? deckTopAtZ(pilingZFront) + L.railHeight + 0.08 : Math.max(0.10, deckTopAtZ(pilingZFront) - L.plankThick);

        makePilingWithFooting(`pier_piling_rear_${tag}`, xPos, pilingZRear, rearTop, railOn);
        makePilingWithFooting(`pier_piling_mid_${tag}`, xPos, pilingZMid, midTop, railOn);
        if (railOn) {
            makePilingWithFooting(`pier_piling_front_${tag}`, xPos, pilingZFront, frontTop, true);
        }
    }

    // --- SECONDARY: Under-Deck Diagonal Cross-Braces (Back-3/4 & Side Engineering) ---
    const braceTopY = Math.max(0.26, rearBeamY - 0.02);
    const braceBotY = 0.12;
    makeStrutBetween('rear_xbrace_1', [-pilingOuterX, braceBotY, pilingZRear], [0, braceTopY, pilingZRear], [0.032, 0.032], matPiling, { embed: 0.04, radialSeg: 6, parent: animGroup });
    makeStrutBetween('rear_xbrace_2', [pilingOuterX, braceBotY, pilingZRear], [0, braceTopY, pilingZRear], [0.032, 0.032], matPiling, { embed: 0.04, radialSeg: 6, parent: animGroup });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * pilingOuterX;
        makeStrutBetween(`side_brace_${tag}`, [sx, 0.14, pilingZMid], [sx, braceTopY, pilingZRear], [0.034, 0.034], matPiling, { embed: 0.04, radialSeg: 6, parent: animGroup });

        // Rear bolted iron tie-plate on back face of headstock
        const tiePlate = makeMesh(`rear_tie_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.14, 0.022, 0.004, 1, 2.6)), matIron);
        tiePlate.position.set(sx, rearBeamY, pilingZRear - rearBeamD * 0.5 - 0.008);
        animGroup.add(tiePlate);
    }

    // --- PRIMARY: Individual Sloped Deck Planks (flush 2.000m X mating faces) ---
    const usableSlopeLen = L.slopeLen - 0.24;
    const plankStep = usableSlopeLen / plankRows;
    const plankDepth = plankStep - 0.014;
    const plankGeo = makeRoundedBox(L.tileW, L.plankThick, plankDepth, 0.009, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.42, 0.018, 0.036, 0.005, 1, 2.5));

    const startZ = 0.80;
    const endZ = -0.94;
    for (let i = 0; i < plankRows; i++) {
        const t = (i + 0.5) / plankRows;
        const pz = startZ + (endZ - startZ) * t;
        const jitterY = (rand() - 0.5) * 0.005;
        const jitterPitch = (rand() - 0.5) * 0.012;
        const py = deckTopAtZ(pz) - L.plankThick * 0.5 + jitterY;

        const plank = makeMesh(`ramp_plank_${i + 1}`, plankGeo, matPlank);
        plank.position.set(0, py, pz);
        plank.rotation.x = L.slopeAngle + jitterPitch;
        animGroup.add(plank);

        // Anti-slip traction battens on every second plank (inset inside |x| <= 0.72)
        if (i % 2 === 1) {
            const cleat = makeMesh(`ramp_traction_cleat_${i + 1}`, cleatGeo, matCurb);
            const normalLift = L.plankThick * 0.5 + 0.006;
            cleat.position.set(
                0,
                py + normalLift * Math.cos(L.slopeAngle),
                pz + normalLift * Math.sin(L.slopeAngle)
            );
            cleat.rotation.x = L.slopeAngle;
            animGroup.add(cleat);
        }
    }
    plankGeo.dispose();
    cleatGeo.dispose();

    // --- SECONDARY: Side Handrails + Draped Hemp Rope Swags OR Low Wheel Curbs ---
    const buildSideRail = (sgn) => {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railX;
        const railSpanLen = Math.hypot(pilingZFront - pilingZRear, deckTopAtZ(pilingZRear) - deckTopAtZ(pilingZFront)) + 0.16;
        const railMidZ = (pilingZFront + pilingZRear) * 0.5;
        const railMidY = (deckTopAtZ(pilingZFront) + deckTopAtZ(pilingZRear)) * 0.5 + L.railHeight - 0.02;

        const handrail = markNamedPart(makeMesh(
            `pier_handrail_${tag}`,
            makeRoundedBox(0.088, 0.068, railSpanLen, 0.012, 2, smoothVal),
            matCurb
        ));
        handrail.position.set(rx, railMidY, railMidZ);
        handrail.rotation.x = L.slopeAngle;
        animGroup.add(handrail);

        // Iron post-to-rail brackets
        const brkGeo = makeRoundedBox(0.106, 0.052, 0.072, 0.006, 1, 2.6);
        for (const [bi, bz] of [[1, pilingZFront], [2, pilingZMid], [3, pilingZRear]]) {
            const brk = makeMesh(`rail_bracket_${tag}_${bi}`, brkGeo, matIron);
            brk.position.set(rx, deckTopAtZ(bz) + L.railHeight - 0.06, bz);
            animGroup.add(brk);
        }
        brkGeo.dispose();

        // Draped catenary hemp rope swags (front-to-mid & mid-to-rear)
        const spans = [[pilingZFront, pilingZMid], [pilingZMid, pilingZRear]];
        for (let si = 0; si < spans.length; si++) {
            const z0 = spans[si][0];
            const z1 = spans[si][1];
            const y0 = deckTopAtZ(z0) + L.railHeight * 0.52;
            const y1 = deckTopAtZ(z1) + L.railHeight * 0.52;
            const pts = [];
            const segs = 7;
            for (let k = 0; k <= segs; k++) {
                const u = k / segs;
                const sag = Math.sin(u * Math.PI) * 0.12;
                pts.push([rx, y0 + (y1 - y0) * u - sag, z0 + (z1 - z0) * u]);
            }
            const ropeGeo = makeTaperedTube(pts, 0.022, 12, 7, { profile: 'round' });
            const rope = makeMesh(`pier_rope_swag_${tag}_${si + 1}`, ropeGeo, matRope);
            animGroup.add(rope);
            ropeGeo.dispose();
        }
    };

    const buildWheelCurb = (sgn) => {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * L.curbX;
        const curbLen = L.slopeLen - 0.20;
        const curbLift = L.curbH * 0.45;
        const curb = markNamedPart(makeMesh(
            `wheel_curb_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, curbLen, 0.014, 1, smoothVal)),
            matCurb
        ));
        curb.position.set(
            cx,
            midDeckY + curbLift * Math.cos(L.slopeAngle),
            -0.02 + curbLift * Math.sin(L.slopeAngle)
        );
        curb.rotation.x = L.slopeAngle;
        animGroup.add(curb);

        const strapGeo = makeRoundedBox(L.curbW + 0.018, L.curbH + 0.012, 0.048, 0.005, 1, 2.6);
        for (const [bi, bz] of [[1, 0.52], [2, -0.58]]) {
            const strap = makeMesh(`curb_strap_${tag}_${bi}`, strapGeo, matIron);
            const sy = deckTopAtZ(bz) + curbLift;
            strap.position.set(cx, sy, bz);
            strap.rotation.x = L.slopeAngle;
            animGroup.add(strap);
        }
        strapGeo.dispose();
    };

    if (L.hasLeftRail) buildSideRail(1); else buildWheelCurb(1);
    if (L.hasRightRail) buildSideRail(-1); else buildWheelCurb(-1);

    // --- TERTIARY & HERO ASYMMETRY: Mooring Hardware, Coiled Rope, Dock Sign & Brass Lantern ---
    if (hasMooringHardware) {
        // Forged Iron Mooring Cleat (mounted on rear-right deck edge)
        const cleatX = L.hasRightRail ? -0.68 : -L.curbX;
        const cleatZ = -0.68;
        const cleatBaseY = deckTopAtZ(cleatZ) + (L.hasRightRail ? 0.008 : L.curbH - 0.008);
        const cleatBase = makeMesh('mooring_cleat_base', makeRoundedBox(0.08, 0.024, 0.16, 0.006, 1, 2.6), matIron);
        cleatBase.position.set(cleatX, cleatBaseY, cleatZ);
        cleatBase.rotation.x = L.slopeAngle;
        animGroup.add(cleatBase);

        const hornPts = [[-0.12, 0.06], [0.12, 0.06], [0.09, 0.032], [0.04, 0.032], [0.03, 0.0], [-0.03, 0.0], [-0.04, 0.032], [-0.09, 0.032]];
        const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hornPts, 0.038, 0.006, { axis: 'x', cornerRadius: 0.006 }));
        const cleatHorn = markNamedPart(makeMesh('mooring_cleat_horn', hornGeo, matIron));
        cleatHorn.position.set(cleatX, cleatBaseY + 0.012, cleatZ);
        cleatHorn.rotation.x = L.slopeAngle;
        animGroup.add(cleatHorn);
        hornGeo.dispose();

        // Coiled Hemp Mooring Rope (asymmetric focal on rear-right deck)
        const coilX = -0.54;
        const coilZ = -0.74;
        const coilY = deckTopAtZ(coilZ) + 0.016;
        for (let r = 0; r < 3; r++) {
            const rCoil = 0.075 + r * 0.032;
            const ringGeo = new THREE.TorusGeometry(rCoil, 0.018, 7, 16);
            const ring = makeMesh(`coiled_rope_ring_${r + 1}`, ringGeo, matRope);
            ring.position.set(coilX, coilY + (r === 2 ? 0.018 : 0.0), coilZ);
            ring.rotation.set(Math.PI * 0.5 + L.slopeAngle, 0, 0);
            animGroup.add(ring);
            ringGeo.dispose();
        }

        // Dock Number / Anchor Signboard + Surface Decal
        const signHostX = L.hasLeftRail ? L.railX : L.curbX - 0.04;
        const signHostZ = L.hasLeftRail ? pilingZFront : 0.48;
        const signBaseY = L.hasLeftRail ? deckTopAtZ(signHostZ) + L.railHeight * 0.54 : deckTopAtZ(signHostZ) + 0.24;
        if (!L.hasLeftRail) {
            const signPost = makeMesh('dock_sign_stanchion', makeRoundedBox(0.055, 0.28, 0.055, 0.008, 1, 2.5), matPiling);
            signPost.position.set(signHostX, deckTopAtZ(signHostZ) + 0.12, signHostZ);
            animGroup.add(signPost);
        }
        const signBoard = markNamedPart(makeMesh(
            'dock_sign_board',
            makeRoundedBox(0.038, 0.24, 0.24, 0.006, 1, 2.6),
            matCurb
        ));
        signBoard.position.set(signHostX - 0.075, signBaseY, signHostZ);
        animGroup.add(signBoard);
        mountSurfaceDecal('dock_sign_decal', signBoard, matSignDecal, [0.20, 0.20], {
            face: '-x', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Brass Harbor Lantern on Rear-Left Piling (Asymmetric Night Accent)
        const lanX = L.railX;
        const lanZ = pilingZRear;
        const postTopY = L.hasLeftRail ? deckTopAtZ(lanZ) + L.railHeight + 0.08 : deckTopAtZ(lanZ) + 0.62;
        if (!L.hasLeftRail) {
            makePilingWithFooting('lantern_bollard_post', lanX, lanZ, postTopY, true);
        }

        const armPts = [
            [lanX, postTopY - 0.06, lanZ],
            [lanX - 0.04, postTopY + 0.14, lanZ + 0.02],
            [lanX - 0.18, postTopY + 0.22, lanZ + 0.04],
            [lanX - 0.24, postTopY + 0.16, lanZ + 0.04]
        ];
        const armGeo = makeTaperedTube(armPts, [0.018, 0.015, 0.013, 0.011], 12, 7, { profile: 'round' });
        const lanArm = markNamedPart(makeMesh('lantern_swan_bracket', armGeo, matIron));
        animGroup.add(lanArm);
        armGeo.dispose();

        const lanCenterX = lanX - 0.24;
        const lanCenterZ = lanZ + 0.04;
        const lanTopY = postTopY + 0.16;

        const hoodGeo = makeLatheProfile([
            [0, 0.0], [0.095, 0.0], [0.082, 0.035], [0.032, 0.072], [0.018, 0.095], [0, 0.095]
        ], 10, null, 28);
        const lanHood = markNamedPart(makeMesh('pier_lantern_hood', hoodGeo, matBrass));
        lanHood.position.set(lanCenterX, lanTopY - 0.09, lanCenterZ);
        animGroup.add(lanHood);
        hoodGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0, 0.0], [0.052, 0.0], [0.074, 0.028], [0.070, 0.046], [0, 0.046]
        ], 10, null, 28);
        const lanBase = makeMesh('pier_lantern_base', baseGeo, matBrass);
        lanBase.position.set(lanCenterX, lanTopY - 0.27, lanCenterZ);
        animGroup.add(lanBase);
        baseGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0.052, 0.0], [0.062, 0.07], [0.058, 0.14]
        ], 10, null, 45);
        const lanGlass = makeMesh('pier_lantern_glass', glassGeo, matGlass, false);
        lanGlass.position.set(lanCenterX, lanTopY - 0.226, lanCenterZ);
        animGroup.add(lanGlass);
        glassGeo.dispose();

        const coreGeo = makeLatheProfile([
            [0, 0.0], [0.024, 0.018], [0.028, 0.055], [0.012, 0.095], [0, 0.105]
        ], 8, null, 40);
        const lanCore = markNamedPart(makeMesh('pier_lantern_core', coreGeo, matGlow, false));
        lanCore.position.set(lanCenterX, lanTopY - 0.21, lanCenterZ);
        animGroup.add(lanCore);
        coreGeo.dispose();

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
            const gx = lanCenterX + Math.cos(ang) * 0.068;
            const gz = lanCenterZ + Math.sin(ang) * 0.068;
            makeStrutBetween(
                `lantern_cage_bar_${ci + 1}`,
                [gx, lanTopY - 0.23, gz],
                [gx, lanTopY - 0.085, gz],
                [0.006, 0.006],
                matBrass,
                { embed: 0.01, radialSeg: 5, parent: animGroup }
            );
        }
    }

    // --- SOCKETS & ANALYTICAL OBB COLLIDERS ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('entry_port', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('exit_port', animGroup, [0, L.backDeckY, -1.0], [0, Math.PI, 0], { accepts: ['prop_small'] });

    // Sloped OBB collider for smooth character/cart traversal
    const colThick = 0.12;
    addCollider({
        name: 'col_ramp_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, midDeckY - (colThick * 0.5) * Math.cos(L.slopeAngle), -(colThick * 0.5) * Math.sin(L.slopeAngle)],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [L.tileW * 0.5, colThick * 0.5, L.slopeLen * 0.5],
        layer: 'architecture'
    });

    // Rear substructure support block
    addCollider({
        name: 'col_rear_substructure',
        type: 'box',
        parentNode: animGroup,
        center: [0, Math.max(0.15, L.backDeckY * 0.45), -0.84],
        halfExtents: [0.92, Math.max(0.15, L.backDeckY * 0.45), 0.14],
        layer: 'architecture'
    });

    if (L.hasLeftRail) {
        addCollider({
            name: 'col_rail_l',
            type: 'box',
            parentNode: animGroup,
            center: [L.railX, midDeckY + L.railHeight * 0.5, -0.06],
            rot: [L.slopeAngle, 0, 0],
            halfExtents: [0.09, L.railHeight * 0.5, L.slopeLen * 0.46],
            layer: 'architecture'
        });
    }
    if (L.hasRightRail) {
        addCollider({
            name: 'col_rail_r',
            type: 'box',
            parentNode: animGroup,
            center: [-L.railX, midDeckY + L.railHeight * 0.5, -0.06],
            rot: [L.slopeAngle, 0, 0],
            halfExtents: [0.09, L.railHeight * 0.5, L.slopeLen * 0.46],
            layer: 'architecture'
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