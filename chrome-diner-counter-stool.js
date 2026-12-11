// Asset: chrome_diner_counter_stool | Pack: interior | OpenPoly3D V1.0 Recipe
// 1950s Retro Chrome Diner Counter Stool (Swivel Cushion, Dual Base Styles & Optional Curved Backrest)
// Archetype: ergonomic_furniture | Rig: static_diorama (autonomous seat_swivel_pivot) | Pivot: bottom-center

export const meta = {
    id: 'chrome_diner_counter_stool',
    name: 'Chrome Diner Counter Stool',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.32,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['seating_stool', 'swivel_seat', 'diner_counter'],
    sceneTags: ['diner', 'stool', 'chrome', 'retro', 'furniture', 'seating', 'cafe', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'cherry_chrome',
            options: ['cherry_chrome', 'mint_cream', 'midnight_diner']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatHeight: { type: 'number', group: 'proportion', default: 0.52, min: 0.44, max: 0.68, step: 0.04 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        baseStyle: {
            type: 'select',
            group: 'structure',
            default: 'pedestal_trumpet',
            options: ['pedestal_trumpet', 'four_leg_ring']
        },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cherry Diner Hero',
            values: {
                colorway: 'cherry_chrome',
                accentColor: '',
                seatHeight: 0.52,
                hasBackrest: true,
                baseStyle: 'pedestal_trumpet',
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Counter Stool',
            values: {
                colorway: 'mint_cream',
                accentColor: '',
                seatHeight: 0.44,
                hasBackrest: false,
                baseStyle: 'pedestal_trumpet',
                nightMode: false,
                scale: 0.90
            }
        },
        grand_max: {
            label: 'Tall Soda Bar Stool',
            values: {
                colorway: 'midnight_diner',
                accentColor: '',
                seatHeight: 0.68,
                hasBackrest: true,
                baseStyle: 'four_leg_ring',
                nightMode: false,
                scale: 1.10
            }
        },
        night_or_state: {
            label: 'Midnight Neon Diner',
            values: {
                colorway: 'cherry_chrome',
                accentColor: '#00E5FF',
                seatHeight: 0.56,
                hasBackrest: true,
                baseStyle: 'pedestal_trumpet',
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Retro Four-Leg Stool',
            values: {
                colorway: 'mint_cream',
                accentColor: '#FF9E2C',
                seatHeight: 0.52,
                hasBackrest: false,
                baseStyle: 'four_leg_ring',
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'retro_diner_counter',
        'chrome_diner_booth_table',
        'vintage_countertop_jukebox',
        'neon_diner_menu_board'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cherry_chrome', 'mint_cream', 'midnight_diner'], 'cherry_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatHeight = clamp(options.seatHeight, 0.44, 0.68, 0.52);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const baseStyle = pick(options.baseStyle, ['pedestal_trumpet', 'four_leg_ring'], 'pedestal_trumpet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway, accentColor, seatHeight, hasBackrest, baseStyle, nightMode, scale: S
    });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cherry_chrome: {
            vinyl: '#C93B4B',
            piping: '#FFF6E5',
            chrome: '#D6E0EA',
            darkIron: '#323842',
            glow: '#00E5FF',
            badgeBg: '#A62838'
        },
        mint_cream: {
            vinyl: '#4BB8A6',
            piping: '#FFF6E5',
            chrome: '#DCE5EE',
            darkIron: '#363E48',
            glow: '#FF9E2C',
            badgeBg: '#2F887A'
        },
        midnight_diner: {
            vinyl: '#2C323C',
            piping: '#D4A24C',
            chrome: '#CED8E3',
            darkIron: '#20242C',
            glow: '#FF3B6B',
            badgeBg: '#1D222A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cherry_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatH = seatHeight * S;
    const cushionThick = 0.105 * S;
    const panThick = 0.024 * S;
    const swivelY = seatH - cushionThick - panThick;
    const L = strictLayout({
        S,
        seatH,
        swivelY,
        seatTopLocalY: cushionThick + panThick,
        panThick,
        cushionThick,
        rSeat: 0.185 * S,
        rApron: 0.190 * S,
        rPiping: 0.009 * S,
        rBase: 0.215 * S,
        rCol: 0.036 * S,
        rFootrest: 0.205 * S,
        rTubeFoot: 0.013 * S,
        rTubeLeg: 0.015 * S,
        rTubeBack: 0.012 * S,
        footrestY: Math.max(0.14 * S, seatH * 0.34),
        upperRingY: Math.max(0.24 * S, seatH * 0.56),
        backW: 0.33 * S,
        backH: 0.165 * S,
        backThick: 0.044 * S,
        backCenterY: cushionThick + panThick + 0.215 * S,
        backCenterZ: -0.175 * S,
        backCurvX: -0.042 * S,
        hasBackrest,
        isPedestal: baseStyle === 'pedestal_trumpet'
    });

    const matVinyl = makeMat('mat_stool_vinyl', 'primary_surface', {
        color: pal.vinyl,
        roughness: 0.44,
        metalness: 0.04,
        clearcoat: 0.26,
        clearcoatRoughness: 0.32,
        microTexture: true,
        microKind: 'leather',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matPiping = makeMat('mat_stool_piping', 'secondary_trim', {
        color: pal.piping,
        roughness: 0.48,
        metalness: 0.02,
        microTexture: true,
        microKind: 'leather'
    });
    const matChrome = makeMat('mat_stool_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.16,
        metalness: 0.58,
        hdrMetalness: 0.94,
        hdrClearcoat: 0.25,
        hdrClearcoatRoughness: 0.10,
        aoMode: 'cool'
    });
    const matRubber = makeMat('mat_stool_rubber', 'secondary_trim', {
        color: pal.darkIron,
        roughness: 0.86,
        metalness: 0.04,
        microTexture: true,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stool_neon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_diner_badge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = pal.badgeBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.piping;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.77, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.piping;
        ctx.font = `bold ${Math.round(w * 0.17)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DINER', cx, cy - h * 0.11, w * 0.62);

        ctx.fillStyle = glowHex;
        ctx.font = `bold ${Math.round(w * 0.22)}px sans-serif`;
        ctx.fillText('55', cx, cy + h * 0.14, w * 0.45);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.22,
        metalness: 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cherry_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_vinyl) matByName.mat_stool_vinyl.color.set(p.vinyl);
        if (matByName.mat_stool_piping) matByName.mat_stool_piping.color.set(p.piping);
        if (matByName.mat_stool_chrome) matByName.mat_stool_chrome.color.set(p.chrome);
        if (matByName.mat_stool_rubber) matByName.mat_stool_rubber.color.set(p.darkIron);
        if (matByName.mat_stool_neon) {
            matByName.mat_stool_neon.color.set(g);
            setDayEmissive(matByName.mat_stool_neon, g, 0.18);
            setNightEmissive(matByName.mat_stool_neon, g, 1.65);
        }
        if (matByName.mat_diner_badge_decal) {
            setDayEmissive(matByName.mat_diner_badge_decal, g, 0.08);
            setNightEmissive(matByName.mat_diner_badge_decal, g, 0.85);
        }
    });

    const segRound = lodSeg(22, 14);
    const segSmall = lodSeg(10, 6);
    const makeClosedRingPoints = (radius, yVal, count = 24) => {
        const pts = [];
        for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, yVal, Math.sin(a) * radius]);
        }
        return pts;
    };

    // ---- 1. BASE STRUCTURE (TRUMPET PEDESTAL OR FOUR-LEG CHROME FRAME) ----
    if (L.isPedestal) {
        const gasketGeo = makeLatheProfile([
            [0, 0],
            [L.rBase + 0.006 * S, 0],
            [L.rBase + 0.008 * S, 0.007 * S],
            [L.rBase + 0.003 * S, 0.014 * S],
            [0, 0.014 * S]
        ], segRound);
        const gasket = markNamedPart(makeMesh('stool_base_gasket', gasketGeo, matRubber));
        animGroup.add(gasket);
        gasketGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0, 0.008 * S],
            [L.rBase, 0.008 * S],
            [L.rBase, 0.022 * S],
            [L.rBase * 0.90, 0.036 * S],
            [L.rBase * 0.68, 0.058 * S],
            [L.rBase * 0.44, 0.088 * S],
            [L.rCol * 1.48, 0.118 * S],
            [L.rCol * 1.24, 0.132 * S],
            [0, 0.132 * S]
        ], segRound);
        const pedestalBase = markNamedPart(makeMesh('stool_pedestal_base', bakeConvexEdgeHighlight(baseGeo, 0.06), matChrome));
        animGroup.add(pedestalBase);
        baseGeo.dispose();

        const boltGeo = makeLatheProfile([
            [0, 0],
            [0.011 * S, 0],
            [0.011 * S, 0.007 * S],
            [0.007 * S, 0.013 * S],
            [0, 0.014 * S]
        ], 8);
        const rBoltRing = L.rBase * 0.80;
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const bolt = makeMesh(`stool_base_bolt_${i}`, boltGeo, matChrome);
            bolt.position.set(Math.cos(ang) * rBoltRing, 0.034 * S, Math.sin(ang) * rBoltRing);
            animGroup.add(bolt);
        }
        boltGeo.dispose();

        const colBotY = 0.112 * S;
        const colTopY = L.swivelY + 0.014 * S;
        const colMidY = (colBotY + colTopY) * 0.5;
        const colGeo = makeLatheProfile([
            [0, colBotY],
            [L.rCol * 1.26, colBotY],
            [L.rCol * 1.26, colBotY + 0.022 * S],
            [L.rCol, colBotY + 0.030 * S],
            [L.rCol, colMidY - 0.018 * S],
            [L.rCol * 1.18, colMidY - 0.010 * S],
            [L.rCol * 1.18, colMidY + 0.010 * S],
            [L.rCol, colMidY + 0.018 * S],
            [L.rCol, colTopY - 0.024 * S],
            [L.rCol * 1.32, colTopY - 0.016 * S],
            [L.rCol * 1.32, colTopY],
            [0, colTopY]
        ], segRound);
        const columnMesh = markNamedPart(makeMesh('stool_pedestal_column', colGeo, matChrome));
        animGroup.add(columnMesh);
        colGeo.dispose();

        const hubGeo = makeLatheProfile([
            [0, L.footrestY - 0.022 * S],
            [L.rCol * 1.44, L.footrestY - 0.018 * S],
            [L.rCol * 1.52, L.footrestY],
            [L.rCol * 1.44, L.footrestY + 0.018 * S],
            [0, L.footrestY + 0.022 * S]
        ], segRound);
        const footHub = markNamedPart(makeMesh('stool_footrest_hub', hubGeo, matChrome));
        animGroup.add(footHub);
        hubGeo.dispose();

        const ringPts = makeClosedRingPoints(L.rFootrest, L.footrestY, lodSeg(24, 16));
        const footRingGeo = makeTaperedTube(ringPts, L.rTubeFoot, lodSeg(28, 18), segSmall, { closed: true });
        const footRing = markNamedPart(makeMesh('stool_footrest_ring', footRingGeo, matChrome));
        animGroup.add(footRing);
        footRingGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = Math.cos(ang);
            const sz = Math.sin(ang);
            makeStrutBetween(
                `stool_footrest_spoke_${i}`,
                [cx * (L.rCol * 0.85), L.footrestY, sz * (L.rCol * 0.85)],
                [cx * L.rFootrest, L.footrestY, sz * L.rFootrest],
                [0.011 * S, 0.009 * S],
                matChrome,
                { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
            );
            const gripArcPts = [];
            const arcHalf = 0.24;
            for (let k = 0; k <= 5; k++) {
                const ga = ang + Math.PI * 0.25 - arcHalf + (k / 5) * (arcHalf * 2);
                gripArcPts.push([Math.cos(ga) * L.rFootrest, L.footrestY, Math.sin(ga) * L.rFootrest]);
            }
            const gripGeo = makeTaperedTube(gripArcPts, L.rTubeFoot * 1.24, 8, 8);
            const gripMesh = makeMesh(`stool_footrest_grip_${i}`, gripGeo, matRubber);
            animGroup.add(gripMesh);
            gripGeo.dispose();
        }
    } else {
        const rTopMount = 0.118 * S;
        const rFloorSpread = 0.218 * S;
        const rMidLower = rTopMount + (rFloorSpread - rTopMount) * (1 - L.footrestY / L.swivelY) + 0.006 * S;
        const rMidUpper = rTopMount + (rFloorSpread - rTopMount) * (1 - L.upperRingY / L.swivelY) + 0.004 * S;

        const glideGeo = makeLatheProfile([
            [0, 0],
            [0.022 * S, 0],
            [0.023 * S, 0.010 * S],
            [0.018 * S, 0.024 * S],
            [0, 0.024 * S]
        ], 10);
        const ferruleGeo = makeLatheProfile([
            [0, 0.020 * S],
            [0.019 * S, 0.020 * S],
            [0.018 * S, 0.048 * S],
            [0, 0.048 * S]
        ], 10);
        const clampGeo = makeLatheProfile([
            [0, -0.014 * S],
            [0.020 * S, -0.012 * S],
            [0.021 * S, 0],
            [0.020 * S, 0.012 * S],
            [0, 0.014 * S]
        ], 10);

        const legTags = ['fl', 'fr', 'br', 'bl'];
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = Math.cos(ang);
            const sz = Math.sin(ang);
            const legPts = [
                [cx * (rTopMount * 0.72), L.swivelY + 0.006 * S, sz * (rTopMount * 0.72)],
                [cx * rTopMount, L.swivelY - 0.012 * S, sz * rTopMount],
                [cx * rMidUpper, L.upperRingY, sz * rMidUpper],
                [cx * rMidLower, L.footrestY, sz * rMidLower],
                [cx * rFloorSpread, 0.016 * S, sz * rFloorSpread]
            ];
            const legGeo = makeTaperedTube(legPts, L.rTubeLeg, lodSeg(16, 10), segSmall);
            const legMesh = markNamedPart(makeMesh(`stool_leg_${legTags[i]}`, legGeo, matChrome));
            animGroup.add(legMesh);
            legGeo.dispose();

            const glide = makeMesh(`stool_foot_glide_${legTags[i]}`, glideGeo, matRubber);
            glide.position.set(cx * rFloorSpread, 0, sz * rFloorSpread);
            const ferrule = makeMesh(`stool_leg_ferrule_${legTags[i]}`, ferruleGeo, matChrome);
            ferrule.position.set(cx * rFloorSpread, 0, sz * rFloorSpread);
            const clampMesh = makeMesh(`stool_ring_clamp_${legTags[i]}`, clampGeo, matChrome);
            clampMesh.position.set(cx * rMidLower, L.footrestY, sz * rMidLower);
            animGroup.add(glide, ferrule, clampMesh);

            makeStrutBetween(
                `stool_spider_strut_${legTags[i]}`,
                [0, L.swivelY - 0.010 * S, 0],
                [cx * rTopMount, L.swivelY - 0.010 * S, sz * rTopMount],
                0.012 * S,
                matRubber,
                { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
            );
        }
        glideGeo.dispose();
        ferruleGeo.dispose();
        clampGeo.dispose();

        const lowerRingPts = makeClosedRingPoints(rMidLower, L.footrestY, lodSeg(24, 16));
        const lowerRingGeo = makeTaperedTube(lowerRingPts, L.rTubeFoot, lodSeg(28, 18), segSmall, { closed: true });
        const lowerRing = markNamedPart(makeMesh('stool_footrest_ring_lower', lowerRingGeo, matChrome));
        animGroup.add(lowerRing);
        lowerRingGeo.dispose();

        const upperRingPts = makeClosedRingPoints(rMidUpper, L.upperRingY, lodSeg(24, 16));
        const upperRingGeo = makeTaperedTube(upperRingPts, L.rTubeFoot * 0.82, lodSeg(24, 16), segSmall, { closed: true });
        const upperRing = markNamedPart(makeMesh('stool_stretcher_ring_upper', upperRingGeo, matChrome));
        animGroup.add(upperRing);
        upperRingGeo.dispose();
    }

    const swivelHousingGeo = makeLatheProfile([
        [0, L.swivelY - 0.026 * S],
        [0.068 * S, L.swivelY - 0.026 * S],
        [0.082 * S, L.swivelY - 0.014 * S],
        [0.088 * S, L.swivelY + 0.004 * S],
        [0, L.swivelY + 0.004 * S]
    ], segRound);
    const swivelHousing = markNamedPart(makeMesh('stool_swivel_housing', swivelHousingGeo, matRubber));
    animGroup.add(swivelHousing);
    swivelHousingGeo.dispose();

    // ---- 2. SWIVEL SEAT ASSEMBLY (AUTONOMOUS Y-SWIVEL PIVOT) ----
    const seatSwivelPivot = markNamedPart(mountPivotAtLocal('seat_swivel_pivot', animGroup, [0, L.swivelY, 0], {
        role: 'swivel_seat',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const underPanGeo = makeLatheProfile([
        [0, -0.004 * S],
        [L.rSeat * 0.78, -0.004 * S],
        [L.rSeat * 0.96, 0.012 * S],
        [L.rSeat * 0.98, L.panThick],
        [0, L.panThick]
    ], segRound);
    const underPan = markNamedPart(makeMesh('stool_seat_under_pan', underPanGeo, matRubber));
    seatSwivelPivot.add(underPan);
    underPanGeo.dispose();

    const neonPts = makeClosedRingPoints(L.rSeat * 0.89, 0.006 * S, lodSeg(24, 16));
    const neonGeo = makeTaperedTube(neonPts, 0.0065 * S, lodSeg(24, 16), 8, { closed: true });
    const neonRing = markNamedPart(makeMesh('stool_under_neon_ring', neonGeo, matGlow, false));
    seatSwivelPivot.add(neonRing);
    neonGeo.dispose();

    const apronY0 = L.panThick - 0.006 * S;
    const apronY1 = L.panThick + L.cushionThick * 0.56;
    const apronMid = (apronY0 + apronY1) * 0.5;
    const apronGeo = makeLatheProfile([
        [0, apronY0],
        [L.rApron * 0.96, apronY0],
        [L.rApron, apronY0 + 0.008 * S],
        [L.rApron + 0.006 * S, apronMid - 0.010 * S],
        [L.rApron, apronMid],
        [L.rApron + 0.006 * S, apronMid + 0.010 * S],
        [L.rApron, apronY1 - 0.006 * S],
        [L.rSeat * 0.97, apronY1],
        [0, apronY1]
    ], segRound);
    const chromeApron = markNamedPart(makeMesh('stool_chrome_apron', bakeConvexEdgeHighlight(apronGeo, 0.06), matChrome));
    seatSwivelPivot.add(chromeApron);
    apronGeo.dispose();

    const rivetGeo = makeLatheProfile([
        [0, 0],
        [0.0075 * S, 0],
        [0.0075 * S, 0.003 * S],
        [0.0045 * S, 0.0065 * S],
        [0, 0.0075 * S]
    ], 8);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rivet = makeMesh(`stool_apron_rivet_${i}`, rivetGeo, matChrome);
        rivet.position.set(Math.cos(ang) * (L.rApron + 0.001 * S), apronMid, Math.sin(ang) * (L.rApron + 0.001 * S));
        rivet.rotation.set(0, -ang + Math.PI * 0.5, -Math.PI * 0.5);
        seatSwivelPivot.add(rivet);
    }
    rivetGeo.dispose();

    const cBot = L.panThick + L.cushionThick * 0.42;
    const cTop = L.seatTopLocalY;
    const cushionGeo = makeLatheProfile([
        [0, cBot],
        [L.rSeat * 0.96, cBot],
        [L.rSeat, cBot + 0.014 * S],
        [L.rSeat + 0.004 * S, cBot + 0.032 * S],
        [L.rSeat * 0.96, cTop - 0.016 * S],
        [L.rSeat * 0.84, cTop - 0.005 * S],
        [L.rSeat * 0.52, cTop],
        [0, cTop + 0.002 * S]
    ], segRound);
    const seatCushion = markNamedPart(makeMesh('stool_seat_cushion', cushionGeo, matVinyl));
    seatSwivelPivot.add(seatCushion);
    cushionGeo.dispose();

    const topPipingPts = makeClosedRingPoints(L.rSeat * 0.94, cTop - 0.014 * S, lodSeg(24, 16));
    const topPipingGeo = makeTaperedTube(topPipingPts, L.rPiping, lodSeg(26, 16), 8, { closed: true });
    const topPiping = markNamedPart(makeMesh('stool_seat_piping_top', topPipingGeo, matPiping));
    seatSwivelPivot.add(topPiping);
    topPipingGeo.dispose();

    const midPipingPts = makeClosedRingPoints(L.rSeat * 0.995, apronY1 + 0.001 * S, lodSeg(24, 16));
    const midPipingGeo = makeTaperedTube(midPipingPts, L.rPiping * 0.86, lodSeg(24, 16), 8, { closed: true });
    const midPiping = makeMesh('stool_seat_piping_mid', midPipingGeo, matPiping);
    seatSwivelPivot.add(midPiping);
    midPipingGeo.dispose();

    const btnGeo = makeLatheProfile([
        [0, cTop - 0.003 * S],
        [0.022 * S, cTop - 0.003 * S],
        [0.023 * S, cTop + 0.004 * S],
        [0.016 * S, cTop + 0.009 * S],
        [0, cTop + 0.010 * S]
    ], 12);
    const centerBtn = makeMesh('stool_seat_center_button', btnGeo, matPiping);
    seatSwivelPivot.add(centerBtn);
    btnGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const cx = Math.cos(ang);
        const sz = Math.sin(ang);
        const seamPts = [
            [cx * 0.016 * S, cTop + 0.001 * S, sz * 0.016 * S],
            [cx * (L.rSeat * 0.45), cTop + 0.001 * S, sz * (L.rSeat * 0.45)],
            [cx * (L.rSeat * 0.80), cTop - 0.004 * S, sz * (L.rSeat * 0.80)],
            [cx * (L.rSeat * 0.93), cTop - 0.014 * S, sz * (L.rSeat * 0.93)]
        ];
        const seamGeo = makeTaperedTube(seamPts, 0.0042 * S, 8, 6);
        const seamMesh = makeMesh(`stool_seat_seam_${i}`, seamGeo, matPiping);
        seatSwivelPivot.add(seamMesh);
        seamGeo.dispose();
    }

    // ---- 3. OPTIONAL RETRO CURVED BACKREST + REAR DINER MEDALLION ----
    if (L.hasBackrest) {
        const uprightSpanX = 0.095 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const uPts = [
                [sgn * (uprightSpanX * 0.82), L.panThick * 0.35, -0.055 * S],
                [sgn * uprightSpanX, L.panThick * 0.35, -L.rSeat * 0.92],
                [sgn * uprightSpanX, L.panThick + 0.032 * S, L.backCenterZ - 0.036 * S],
                [sgn * uprightSpanX, L.backCenterY - 0.015 * S, L.backCenterZ - 0.022 * S],
                [sgn * uprightSpanX, L.backCenterY + 0.025 * S, L.backCenterZ - 0.006 * S]
            ];
            const uGeo = makeTaperedTube(uPts, L.rTubeBack, lodSeg(16, 10), segSmall);
            const uMesh = markNamedPart(makeMesh(`stool_back_upright_${tag}`, uGeo, matChrome));
            seatSwivelPivot.add(uMesh);
            uGeo.dispose();
        }

        makeStrutBetween(
            'stool_back_crossbar',
            [-uprightSpanX, L.backCenterY - 0.088 * S, L.backCenterZ - 0.030 * S],
            [uprightSpanX, L.backCenterY - 0.088 * S, L.backCenterZ - 0.030 * S],
            0.009 * S,
            matChrome,
            { parent: seatSwivelPivot, embed: 0.010 * S, radialSeg: 8 }
        );

        const backShellGeo = makeCurvedPatch(
            L.backW + 0.014 * S,
            L.backH + 0.012 * S,
            0.014 * S,
            L.backCurvX,
            -0.006 * S,
            { segX: lodSeg(14, 10), segY: 6, oval: 0.32 }
        );
        const backShell = markNamedPart(makeMesh('stool_back_chrome_shell', bakeConvexEdgeHighlight(backShellGeo, 0.05), matChrome));
        backShell.position.set(0, L.backCenterY, L.backCenterZ - 0.016 * S);
        seatSwivelPivot.add(backShell);
        backShellGeo.dispose();

        const backCushionGeo = makeCurvedPatch(
            L.backW,
            L.backH,
            L.backThick,
            L.backCurvX,
            -0.006 * S,
            { segX: lodSeg(14, 10), segY: 6, oval: 0.32 }
        );
        const backCushion = markNamedPart(makeMesh('stool_back_cushion', backCushionGeo, matVinyl));
        backCushion.position.set(0, L.backCenterY, L.backCenterZ + 0.008 * S);
        seatSwivelPivot.add(backCushion);
        backCushionGeo.dispose();

        const backPipingPts = [];
        const pCount = 24;
        const hw = L.backW * 0.49;
        const hh = L.backH * 0.48;
        for (let i = 0; i < pCount; i++) {
            const a = (i / pCount) * Math.PI * 2;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const px = Math.sign(ca) * Math.pow(Math.abs(ca), 0.78) * hw;
            const py = Math.sign(sa) * Math.pow(Math.abs(sa), 0.78) * hh;
            const nx = px / hw;
            const bendZ = -L.backCurvX * (nx * nx);
            backPipingPts.push([px, L.backCenterY + py, L.backCenterZ + 0.004 * S + bendZ]);
        }
        const backPipingGeo = makeTaperedTube(backPipingPts, L.rPiping * 0.85, lodSeg(26, 18), 8, { closed: true });
        const backPiping = makeMesh('stool_back_piping', backPipingGeo, matPiping);
        seatSwivelPivot.add(backPiping);
        backPipingGeo.dispose();

        const rBadge = 0.044 * S;
        const badgeGeo = makeLatheProfile([
            [0, 0],
            [rBadge, 0],
            [rBadge, 0.009 * S],
            [rBadge * 0.90, 0.014 * S],
            [0, 0.014 * S]
        ], 16);
        badgeGeo.rotateX(-Math.PI * 0.5);
        const badgeBezel = markNamedPart(makeMesh('stool_rear_diner_badge', badgeGeo, matChrome));
        mountOnBounds(badgeBezel, backShell, '-z', 0.005 * S, [0, 0, 0], seatSwivelPivot);
        badgeGeo.dispose();

        const decalSize = rBadge * 1.66;
        mountSurfaceDecal('stool_rear_badge_decal', badgeBezel, matBadgeDecal, [decalSize, decalSize], {
            face: '-z',
            shape: 'circle',
            surfaceOffset: 0.0045,
            parent: seatSwivelPivot
        });
    }

    // ---- 4. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('seat_point', seatSwivelPivot, [0, L.seatTopLocalY, 0], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addAutoCollider(animGroup, {
        name: 'col_stool_base',
        type: 'capsule',
        parentNode: animGroup,
        layer: 'prop'
    });
    addAutoCollider(seatSwivelPivot, {
        name: 'col_stool_seat',
        type: 'box',
        parentNode: seatSwivelPivot,
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}