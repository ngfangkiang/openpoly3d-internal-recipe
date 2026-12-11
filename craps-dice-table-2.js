// Asset: craps_dice_table | Pack: interior | OpenPoly3D V1.0 Recipe
// High-walled stadium craps dice table with 512px baize layout, rubber pyramid bumpers, padded leather rail, brass footrest, and sliding bank drawer.
// Ergonomic playfield height 0.76m, zeroed prismatic drawer rig, localized under-rail night accent.

export const meta = {
    id: 'craps_dice_table',
    name: 'Craps Dice Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gaming_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['craps', 'dice', 'table', 'casino', 'lounge', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_mahogany', options: ['emerald_mahogany', 'royal_blue_walnut', 'crimson_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 2.30, min: 1.90, max: 2.70, step: 0.20 },
        hasDrinkRailAndProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Mahogany Hero', values: { colorway: 'emerald_mahogany', accentColor: '', tableLength: 2.30, hasDrinkRailAndProps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Lounge Table', values: { colorway: 'royal_blue_walnut', accentColor: '', tableLength: 1.90, hasDrinkRailAndProps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand High-Roller Open', values: { colorway: 'crimson_ebony', accentColor: '', tableLength: 2.70, hasDrinkRailAndProps: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Glow', values: { colorway: 'emerald_mahogany', accentColor: '#FF9E2C', tableLength: 2.30, hasDrinkRailAndProps: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Stripped Table', values: { colorway: 'royal_blue_walnut', accentColor: '#00E5FF', tableLength: 2.10, hasDrinkRailAndProps: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['blackjack_card_table', 'roulette_wheel_table', 'casino_bar_stool', 'brass_table_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_mahogany', 'royal_blue_walnut', 'crimson_ebony'], 'emerald_mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.90, 2.70, 2.30);
    const hasDrinkRailAndProps = options.hasDrinkRailAndProps !== undefined ? Boolean(options.hasDrinkRailAndProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasDrinkRailAndProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_mahogany: {
            wood: '#6A3822', woodDark: '#482314', felt: '#1D6E49', feltLine: '#F5E6B8',
            leather: '#2C221E', brass: '#D4A24C', rubber: '#1F4D37', iron: '#343A42',
            chipAccent: '#C93B4B', dice: '#B81D2B', glow: '#FF9E2C'
        },
        royal_blue_walnut: {
            wood: '#7A4F2B', woodDark: '#52341B', felt: '#1E4E8C', feltLine: '#F2E8CF',
            leather: '#272B33', brass: '#C8B078', rubber: '#193966', iron: '#2F3640',
            chipAccent: '#D97B29', dice: '#C82838', glow: '#00E5FF'
        },
        crimson_ebony: {
            wood: '#3A2C2A', woodDark: '#241B1A', felt: '#8C2332', feltLine: '#F6E7C1',
            leather: '#1F1B1C', brass: '#DEB15C', rubber: '#5E1822', iron: '#282C34',
            chipAccent: '#2F6FD6', dice: '#D42230', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);

    const lenX = tableLength * S;
    const depthZ = 1.14 * S;
    const rOuterEnd = depthZ * 0.5;
    const halfStraight = Math.max(0.28 * S, lenX * 0.5 - rOuterEnd);
    const wallThick = 0.085 * S;
    const rInnerEnd = rOuterEnd - wallThick;

    const L = strictLayout({
        S,
        lenX,
        depthZ,
        rOuterEnd,
        rInnerEnd,
        halfStraight,
        wallThick,
        feltY: 0.76 * S,
        bedThick: 0.065 * S,
        tubWallH: 0.215 * S,
        railH: 0.068 * S,
        railOverhang: 0.036 * S,
        apronH: 0.165 * S,
        plinthH: 0.085 * S,
        pedW: 0.34 * S,
        pedD: 0.66 * S,
        pedX: Math.max(0.46 * S, halfStraight * 0.88),
        drawerW: 0.46 * S,
        drawerH: 0.115 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.28 * S,
        rCup: 0.044 * S,
        rPuck: 0.038 * S,
        rChip: 0.022 * S,
        hasDrinkRailAndProps
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matWood = makeMat('mat_craps_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_craps_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matFelt = makeMat('mat_craps_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_craps_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.48, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_craps_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_craps_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matIron = makeMat('mat_craps_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
    });
    const matIvory = makeMat('mat_craps_ivory', 'secondary_trim', {
        color: '#F4EFE4', roughness: 0.32, metalness: 0.04
    });
    const matChipAccent = makeMat('mat_craps_chip_accent', 'cloth_accent', {
        color: pal.chipAccent, roughness: 0.36, metalness: 0.04
    });
    const matDice = makeMat('mat_craps_dice', 'glass_clear', {
        color: pal.dice, roughness: 0.12, metalness: 0.08, clearcoat: 0.75, clearcoatRoughness: 0.10
    });
    const matGlow = makeMat('mat_craps_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalFeltMat = makeCanvasDecal('dec_craps_layout', (ctx, w, h) => {
        ctx.fillStyle = pal.felt;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.feltLine;
        ctx.lineWidth = 4;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeRect(38, 36, w - 76, h - 72);
        // Center proposition box
        const cx = w * 0.5, propW = w * 0.24, propH = h * 0.62;
        ctx.fillStyle = 'rgba(0,0,0,0.16)';
        ctx.fillRect(cx - propW * 0.5, (h - propH) * 0.5, propW, propH);
        ctx.strokeRect(cx - propW * 0.5, (h - propH) * 0.5, propW, propH);
        ctx.fillStyle = pal.feltLine;
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('HARDWAYS', cx, h * 0.34, propW - 16);
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText('ANY SEVEN  4-1', cx, h * 0.46, propW - 16);
        ctx.fillText('ANY CRAPS  7-1', cx, h * 0.68, propW - 16);
        // Point boxes on both wings
        const nums = ['4', '5', 'SIX', '8', 'NINE', '10'];
        for (const side of [-1, 1]) {
            const bx0 = side < 0 ? 48 : cx + propW * 0.5 + 14;
            const boxAreaW = cx - propW * 0.5 - 62;
            const cellW = boxAreaW / 6;
            for (let i = 0; i < 6; i++) {
                const x0 = bx0 + i * cellW;
                ctx.strokeRect(x0, 42, cellW, 48);
                ctx.font = 'bold 15px sans-serif';
                ctx.fillText(nums[i], x0 + cellW * 0.5, 72, cellW - 6);
            }
            ctx.strokeRect(bx0, 96, boxAreaW, 44);
            ctx.font = 'bold 17px sans-serif';
            ctx.fillText('COME', bx0 + boxAreaW * 0.5, 124, boxAreaW - 12);
            ctx.strokeRect(bx0, 146, boxAreaW, 38);
            ctx.font = 'bold 14px sans-serif';
            ctx.fillText('FIELD  2·3·4·9·10·11·12', bx0 + boxAreaW * 0.5, 170, boxAreaW - 12);
            ctx.font = 'bold 15px sans-serif';
            ctx.fillText('PASS LINE', bx0 + boxAreaW * 0.5, h - 22, boxAreaW - 12);
        }
    }, { width: 512, height: 256, roughness: 0.88, metalness: 0.0, transparent: false });

    const decalPlaqueMat = makeCanvasDecal('dec_craps_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#241811';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.fillText('GRAND CRAPS', w * 0.5, h * 0.48, w - 44);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('MIN 25  ·  MAX 5000', w * 0.5, h * 0.78, w - 44);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.42, transparent: false });

    const decalPuckMat = makeCanvasDecal('dec_craps_puck', (ctx, w, h) => {
        ctx.fillStyle = '#F7F3E8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E2228';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#1E2228';
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ON', w * 0.5, h * 0.52, w * 0.68);
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.04, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_craps_wood) matByName.mat_craps_wood.color.set(p.wood);
        if (matByName.mat_craps_wood_dark) matByName.mat_craps_wood_dark.color.set(p.woodDark);
        if (matByName.mat_craps_felt) matByName.mat_craps_felt.color.set(p.felt);
        if (matByName.mat_craps_leather) matByName.mat_craps_leather.color.set(p.leather);
        if (matByName.mat_craps_brass) matByName.mat_craps_brass.color.set(p.brass);
        if (matByName.mat_craps_rubber) matByName.mat_craps_rubber.color.set(p.rubber);
        if (matByName.mat_craps_chip_accent) matByName.mat_craps_chip_accent.color.set(p.chipAccent);
        if (matByName.mat_craps_dice) matByName.mat_craps_dice.color.set(p.dice);
        if (matByName.mat_craps_glow) {
            matByName.mat_craps_glow.color.set(g);
            setDayEmissive(matByName.mat_craps_glow, g, 0.18);
            setNightEmissive(matByName.mat_craps_glow, g, 1.45);
        }
    });

    const makeStadiumPts = (halfStr, rad, arcSegs, ccw = true) => {
        const pts = [];
        const n = Math.max(6, arcSegs);
        for (let i = 0; i <= n; i++) {
            const a = -Math.PI * 0.5 + (i / n) * Math.PI;
            pts.push([halfStr + Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        for (let i = 0; i <= n; i++) {
            const a = Math.PI * 0.5 + (i / n) * Math.PI;
            pts.push([-halfStr + Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        if (!ccw) pts.reverse();
        return pts;
    };

    const arcSegs = lodSeg(12, 8);
    const pedColH = L.feltY - L.bedThick - L.apronH - L.plinthH + 0.03 * S;
    const pedColY = L.plinthH + pedColH * 0.5 - 0.01 * S;
    const apronY = L.feltY - L.bedThick - L.apronH * 0.5 + 0.012 * S;

    // 1. Twin Sculpted Pedestals with Front & Back Recessed Wainscoting Panels
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * L.pedX;

        const plinth = markNamedPart(makeMesh(
            `craps_pedestal_plinth_${tag}`,
            makeRoundedBox(L.pedW + 0.12 * S, L.plinthH, L.pedD + 0.14 * S, 0.018 * S, 2, smooth),
            matWoodDark
        ));
        plinth.position.set(px, L.plinthH * 0.5, 0);

        const toeKick = makeMesh(
            `craps_pedestal_brass_kick_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.14 * S, 0.026 * S, L.pedD + 0.16 * S, 0.008 * S, 1, 2.6)),
            matBrass
        );
        toeKick.position.set(px, 0.014 * S, 0);

        const col = markNamedPart(makeMesh(
            `craps_pedestal_col_${tag}`,
            makeRoundedBox(L.pedW, pedColH, L.pedD, 0.020 * S, 2, smooth, 0.90),
            matWood
        ));
        col.position.set(px, pedColY, 0);

        const cap = makeMesh(
            `craps_pedestal_cap_${tag}`,
            makeRoundedBox(L.pedW + 0.09 * S, 0.055 * S, L.pedD + 0.10 * S, 0.014 * S, 2, smooth),
            matWoodDark
        );
        cap.position.set(px, L.plinthH + pedColH - 0.022 * S, 0);

        const panelW = L.pedW * 0.72;
        const panelH = pedColH * 0.68;
        const frontWainscot = makeMesh(
            `craps_pedestal_wainscot_f_${tag}`,
            makeRecessedPanel(panelW, panelH, 0.026 * S, 0.024 * S, 0.014 * S, 0.005 * S, { face: '+z' }),
            matWoodDark
        );
        frontWainscot.position.set(px, pedColY, L.pedD * 0.5 - 0.002 * S);

        const backWainscot = makeMesh(
            `craps_pedestal_wainscot_b_${tag}`,
            makeRecessedPanel(panelW, panelH, 0.026 * S, 0.024 * S, 0.014 * S, 0.005 * S, { face: '-z' }),
            matWoodDark
        );
        backWainscot.position.set(px, pedColY, -L.pedD * 0.5 + 0.002 * S);

        animGroup.add(plinth, toeKick, col, cap, frontWainscot, backWainscot);
    }

    // 2. Center Stretcher Beam & Twin Brass Player Footrest Rails
    const stretcherW = L.pedX * 2 - L.pedW * 0.5;
    const stretcher = markNamedPart(makeMesh(
        'craps_stretcher_beam',
        makeRoundedBox(stretcherW, 0.095 * S, 0.16 * S, 0.016 * S, 2, smooth),
        matWoodDark
    ));
    stretcher.position.set(0, 0.20 * S, 0);
    animGroup.add(stretcher);

    const footRailY = 0.16 * S;
    const footRailZ = L.pedD * 0.5 + 0.15 * S;
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'front' : 'back';
        const rz = sz * footRailZ;
        makeStrutBetween(
            `craps_footrest_rail_${zTag}`,
            [-L.pedX - 0.14 * S, footRailY, rz],
            [L.pedX + 0.14 * S, footRailY, rz],
            0.018 * S, matBrass, { parent: animGroup, embed: 0.0 }
        );
        for (const sx of [-1, 1]) {
            const bx = sx * L.pedX;
            makeStrutBetween(
                `craps_footrest_bracket_${zTag}_${sx > 0 ? 'l' : 'r'}`,
                [bx, footRailY, sz * (L.pedD * 0.5 - 0.02 * S)],
                [bx, footRailY, rz],
                0.014 * S, matBrass, { parent: animGroup, embed: 0.015 * S }
            );
            const footCap = makeMesh(
                `craps_footrest_cap_${zTag}_${sx > 0 ? 'l' : 'r'}`,
                new THREE.SphereGeometry(0.024 * S, 8, 6),
                matBrass
            );
            footCap.position.set(sx * (L.pedX + 0.14 * S), footRailY, rz);
            animGroup.add(footCap);
        }
    }

    // 3. Under-Table Stadium Apron & Felt Playfield Bed
    const apronPts = makeStadiumPts(L.halfStraight, L.rOuterEnd - 0.065 * S, arcSegs, true);
    const apronMesh = markNamedPart(makeMesh(
        'craps_apron_body',
        makeBeveledExtrude(apronPts, L.apronH, 0.014 * S, { axis: 'y', bevelSegments: 2 }),
        matWood
    ));
    apronMesh.position.set(0, apronY, 0);

    const bedOuterPts = makeStadiumPts(L.halfStraight, L.rOuterEnd - 0.015 * S, arcSegs, true);
    const bedBase = markNamedPart(makeMesh(
        'craps_tub_floor_base',
        makeBeveledExtrude(bedOuterPts, L.bedThick, 0.010 * S, { axis: 'y', bevelSegments: 2 }),
        matWoodDark
    ));
    bedBase.position.set(0, L.feltY - L.bedThick * 0.5 - 0.006 * S, 0);

    const feltPts = makeStadiumPts(L.halfStraight, L.rInnerEnd + 0.012 * S, arcSegs, true);
    const feltBed = markNamedPart(makeMesh(
        'craps_felt_bed',
        makeBeveledExtrude(feltPts, 0.020 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }),
        matFelt
    ));
    feltBed.position.set(0, L.feltY - 0.010 * S, 0);
    animGroup.add(apronMesh, bedBase, feltBed);

    const feltDecalW = Math.min(L.halfStraight * 2 + L.rInnerEnd * 1.15, L.lenX - L.wallThick * 2 - 0.16 * S);
    const feltDecalD = L.rInnerEnd * 1.62;
    mountSurfaceDecal('craps_felt_decal', feltBed, decalFeltMat, [feltDecalW, feltDecalD], {
        face: '+y', surfaceOffset: 0.0045, clampToHost: true
    });

    // 4. Hollow High-Walled Craps Tub & Padded Leather Armrest Rail
    const tubOuterPts = makeStadiumPts(L.halfStraight, L.rOuterEnd, arcSegs, true);
    const tubInnerHole = makeStadiumPts(L.halfStraight, L.rInnerEnd, arcSegs, false);
    const tubWall = markNamedPart(makeMesh(
        'craps_tub_wall',
        makeBeveledExtrude(tubOuterPts, L.tubWallH, 0.012 * S, { axis: 'y', holes: [tubInnerHole], bevelSegments: 2 }),
        matWood
    ));
    tubWall.position.set(0, L.feltY + L.tubWallH * 0.5 - 0.012 * S, 0);

    const railOuterPts = makeStadiumPts(L.halfStraight, L.rOuterEnd + L.railOverhang, arcSegs, true);
    const railInnerHole = makeStadiumPts(L.halfStraight, L.rInnerEnd + 0.014 * S, arcSegs, false);
    const railY = L.feltY + L.tubWallH + L.railH * 0.5 - 0.022 * S;
    const armrestRail = markNamedPart(makeMesh(
        'craps_armrest_rail',
        makeBeveledExtrude(railOuterPts, L.railH, 0.022 * S, { axis: 'y', holes: [railInnerHole], bevelSegments: 3 }),
        matLeather
    ));
    armrestRail.position.set(0, railY, 0);

    // Brass trim band around outer tub mid-wall
    const trimOuterPts = makeStadiumPts(L.halfStraight, L.rOuterEnd + 0.009 * S, arcSegs, true);
    const trimInnerHole = makeStadiumPts(L.halfStraight, L.rOuterEnd - 0.012 * S, arcSegs, false);
    const brassBand = makeMesh(
        'craps_tub_brass_band',
        makeBeveledExtrude(trimOuterPts, 0.024 * S, 0.005 * S, { axis: 'y', holes: [trimInnerHole], bevelSegments: 1 }),
        matBrass
    );
    brassBand.position.set(0, L.feltY + L.tubWallH * 0.42, 0);
    animGroup.add(tubWall, armrestRail, brassBand);

    // 5. Rubber Pyramid Bounce Bumpers at Left & Right Curved Tub Ends
    const bumperSegCount = 7;
    const bumperH = L.tubWallH * 0.68;
    const bumperY = L.feltY + bumperH * 0.5 + 0.004 * S;
    const bumperBlockGeo = makeRoundedBox(0.022 * S, bumperH, 0.105 * S, 0.005 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        for (let i = 0; i < bumperSegCount; i++) {
            const ang = -Math.PI * 0.36 + (i / (bumperSegCount - 1)) * (Math.PI * 0.72);
            const rB = L.rInnerEnd - 0.008 * S;
            const bx = sx * (L.halfStraight + Math.cos(ang) * rB);
            const bz = Math.sin(ang) * rB;
            const bump = makeMesh(`craps_rubber_bumper_${tag}_${i + 1}`, bumperBlockGeo, matRubber);
            bump.position.set(bx, bumperY, bz);
            bump.rotation.y = sx > 0 ? -ang : Math.PI + ang;
            animGroup.add(bump);
        }
    }
    bumperBlockGeo.dispose();

    // 6. Front Heritage Brass Plaque (Mounted strictly proud of +Z tub wall)
    const plaqueW = 0.42 * S, plaqueH = 0.12 * S;
    const plaqueFrame = markNamedPart(makeMesh(
        'craps_front_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.020 * S, 0.006 * S, 1, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, tubWall, '+z', 0.002 * S, [0, -0.005 * S, 0], animGroup);
    mountSurfaceDecal('craps_front_plaque_decal', plaqueFrame, decalPlaqueMat, [plaqueW * 0.88, plaqueH * 0.82], {
        face: '+z', surfaceOffset: 0.0045
    });

    // 7. Rear (-Z) Boxman Chip Bank Tray & Recessed Drop-Box Service Panel (Back-3/4 Polish)
    const bankW = Math.min(0.68 * S, L.halfStraight * 1.45);
    const bankTray = markNamedPart(makeMesh(
        'craps_boxman_bank_tray',
        makeRecessedPanel(bankW, 0.048 * S, 0.14 * S, 0.016 * S, 0.032 * S, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    bankTray.position.set(0, L.feltY + L.tubWallH - 0.022 * S, -L.rInnerEnd - 0.045 * S);

    const dropPanel = markNamedPart(makeMesh(
        'craps_rear_dropbox_panel',
        makeRecessedPanel(0.42 * S, L.apronH * 0.82, 0.030 * S, 0.022 * S, 0.016 * S, 0.005 * S, { face: '-z' }),
        matIron
    ));
    dropPanel.position.set(0, apronY, -(L.rOuterEnd - 0.068 * S));

    const dropSlot = makeMesh(
        'craps_rear_dropbox_slot',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.026 * S, 0.016 * S, 0.004 * S, 1, 2.6)),
        matBrass
    );
    dropSlot.position.set(0, apronY + 0.022 * S, -(L.rOuterEnd - 0.052 * S));
    animGroup.add(bankTray, dropPanel, dropSlot);

    // 8. Sliding Chip & Bank Vault Drawer (Front +Z Apron, Prismatic Slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_bank_pivot', animGroup,
        [0, apronY, L.rOuterEnd - 0.068 * S],
        {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_bank_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'craps_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'craps_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, smooth)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerPull = makeMesh(
        'craps_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.6)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.028 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // 9. Localized Under-Rail Night Accent LED Strips (<= 5% surface area)
    const ledLen = L.halfStraight * 1.65;
    for (const sz of [-1, 1]) {
        const led = makeMesh(
            `craps_underrail_led_${sz > 0 ? 'front' : 'back'}`,
            makeRoundedBox(ledLen, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matGlow, false
        );
        led.position.set(0, railY - L.railH * 0.5 - 0.004 * S, sz * (L.rOuterEnd + 0.012 * S));
        animGroup.add(led);
    }

    // 10. Optional Tertiary Props (Drink Holders, ON/OFF Puck, Ruby Dice, Dice Boat, Chip Stacks, Croupier Stick)
    if (L.hasDrinkRailAndProps) {
        // 4 Brass Cup Holders at curved rail shoulders
        const cupGeo = makeLatheProfile([
            [0, 0], [L.rCup * 0.85, 0], [L.rCup * 0.90, 0.062 * S],
            [L.rCup * 1.18, 0.068 * S], [L.rCup * 1.18, 0.076 * S],
            [L.rCup * 0.82, 0.076 * S], [L.rCup * 0.78, 0.014 * S], [0, 0.014 * S]
        ], 12);
        const cupR = L.rOuterEnd + 0.008 * S;
        const cupAngles = [0.42, -0.42];
        for (const sx of [-1, 1]) {
            for (const [idx, ang] of cupAngles.entries()) {
                const cx = sx * (L.halfStraight + Math.cos(ang) * cupR);
                const cz = Math.sin(ang) * cupR;
                const cup = makeMesh(`craps_cupholder_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, cupGeo, matBrass);
                cup.position.set(cx, railY - L.railH * 0.45, cz);
                animGroup.add(cup);
            }
        }
        cupGeo.dispose();

        // ON/OFF Dealer Puck on felt
        const puckGeo = makeLatheProfile([
            [0, 0], [L.rPuck, 0], [L.rPuck, 0.018 * S], [L.rPuck * 0.92, 0.022 * S], [0, 0.022 * S]
        ], 14);
        const puck = markNamedPart(makeMesh('craps_dealer_puck', puckGeo, matIvory));
        puck.position.set(-L.halfStraight * 0.52, L.feltY, -L.rInnerEnd * 0.48);
        animGroup.add(puck);
        mountSurfaceDecal('craps_puck_decal', puck, decalPuckMat, [L.rPuck * 1.72, L.rPuck * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.003
        });
        puckGeo.dispose();

        // Pair of Translucent Ruby Casino Dice on felt
        const dieSize = 0.032 * S;
        const dieGeo = makeRoundedBox(dieSize, dieSize, dieSize, 0.004 * S, 2, 2.6);
        const dieCoords = [
            [L.halfStraight * 0.44, L.rInnerEnd * 0.16, 0.35 + (rand() - 0.5) * 0.18],
            [L.halfStraight * 0.54, L.rInnerEnd * 0.28, -0.52 + (rand() - 0.5) * 0.18]
        ];
        for (const [i, [dx, dz, rotY]] of dieCoords.entries()) {
            const die = markNamedPart(makeMesh(`craps_casino_die_${i + 1}`, dieGeo, matDice));
            die.position.set(dx, L.feltY + dieSize * 0.5, dz);
            die.rotation.y = rotY;
            animGroup.add(die);
        }
        dieGeo.dispose();

        // Wooden Dice Boat on -Z Stickman Ledge
        const diceBoat = makeMesh(
            'craps_dice_boat',
            makeRecessedPanel(0.16 * S, 0.036 * S, 0.095 * S, 0.016 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' }),
            matWood
        );
        diceBoat.position.set(bankW * 0.5 + 0.14 * S, L.feltY + 0.018 * S, -L.rInnerEnd * 0.72);
        diceBoat.rotation.y = 0.12;
        animGroup.add(diceBoat);

        // Stacked Casino Chips (Boxman Bank + Felt Pass Line)
        const chipStackGeo = makeLatheProfile([
            [0, 0], [L.rChip, 0], [L.rChip, 0.036 * S], [L.rChip * 0.92, 0.038 * S], [0, 0.038 * S]
        ], 12);
        const chipStacks = [
            [-0.18 * S, L.feltY + L.tubWallH - 0.026 * S, -L.rInnerEnd - 0.045 * S, matChipAccent],
            [-0.11 * S, L.feltY + L.tubWallH - 0.026 * S, -L.rInnerEnd - 0.045 * S, matIvory],
            [-0.04 * S, L.feltY + L.tubWallH - 0.026 * S, -L.rInnerEnd - 0.045 * S, matChipAccent],
            [0.04 * S, L.feltY + L.tubWallH - 0.026 * S, -L.rInnerEnd - 0.045 * S, matIvory],
            [0.11 * S, L.feltY + L.tubWallH - 0.026 * S, -L.rInnerEnd - 0.045 * S, matBrass],
            [-L.halfStraight * 0.62, L.feltY, L.rInnerEnd * 0.62, matChipAccent],
            [-L.halfStraight * 0.54, L.feltY, L.rInnerEnd * 0.65, matIvory],
            [L.halfStraight * 0.58, L.feltY, L.rInnerEnd * 0.60, matChipAccent]
        ];
        for (const [i, [cx, cy, cz, cMat]] of chipStacks.entries()) {
            const stack = makeMesh(`craps_chip_stack_${i + 1}`, chipStackGeo, cMat);
            stack.position.set(cx, cy, cz);
            animGroup.add(stack);
        }
        chipStackGeo.dispose();

        // Croupier Rattan Dice Stick resting across the -Z rail
        const stickY = railY + L.railH * 0.5 + 0.010 * S;
        const stickPts = [
            [-0.36 * S, stickY, -L.rInnerEnd - 0.06 * S],
            [0.02 * S, stickY, -L.rInnerEnd + 0.04 * S],
            [0.24 * S, stickY - 0.008 * S, -L.rInnerEnd + 0.14 * S],
            [0.32 * S, stickY - 0.012 * S, -L.rInnerEnd + 0.08 * S]
        ];
        const diceStick = markNamedPart(makeMesh(
            'craps_croupier_stick',
            makeTaperedTube(stickPts, [0.009 * S, 0.008 * S, 0.007 * S, 0.006 * S], 14, 8),
            matWood
        ));
        animGroup.add(diceStick);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.feltY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot_1', animGroup, [L.halfStraight + Math.cos(0.42) * (L.rOuterEnd + 0.008 * S), railY + L.railH * 0.5, Math.sin(0.42) * (L.rOuterEnd + 0.008 * S)], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot_2', animGroup, [-(L.halfStraight + Math.cos(0.42) * (L.rOuterEnd + 0.008 * S)), railY + L.railH * 0.5, Math.sin(0.42) * (L.rOuterEnd + 0.008 * S)], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_craps_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}