// Asset: farm_wooden_cart | Pack: farm | OpenPoly3D V1.0 Recipe
// Rustic two-wheeled vinyl-chibi farm wooden cart with spoked wheels, hinged tailgate, modular harvest cargo & night lantern.
// Zeroed pivots: wheel_l_pivot, wheel_r_pivot, tailgate_pivot | alignMode: bottom-only

export const meta = {
    id: 'farm_wooden_cart',
    name: 'Farm Wooden Cart',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['farm_prop', 'cargo_carrier', 'rolling_wheels', 'openable_tailgate', 'night_lantern'],
    sceneTags: ['farm', 'cart', 'wagon', 'wooden', 'rustic', 'harvest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'weathered_barn', 'painted_harvest'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.15 },
        cargoLoad: { type: 'select', group: 'structure', default: 'harvest_full', options: ['empty', 'hay_sacks', 'harvest_full'] },
        tailgateOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Harvest Oak Cart',
            values: { colorway: 'warm_oak', accentColor: '', bedLength: 1.55, cargoLoad: 'harvest_full', tailgateOpen: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Empty Handcart',
            values: { colorway: 'weathered_barn', accentColor: '', bedLength: 1.25, cargoLoad: 'empty', tailgateOpen: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Painted Harvest Cart',
            values: { colorway: 'painted_harvest', accentColor: '', bedLength: 1.85, cargoLoad: 'harvest_full', tailgateOpen: 0.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Hay Cart',
            values: { colorway: 'warm_oak', accentColor: '#FF9E2C', bedLength: 1.55, cargoLoad: 'hay_sacks', tailgateOpen: 0.75, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Gate Long Cart',
            values: { colorway: 'painted_harvest', accentColor: '#FF8A3D', bedLength: 1.70, cargoLoad: 'empty', tailgateOpen: 1.0, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['farm_wooden_barn', 'farm_hay_bale_stack', 'farm_stone_water_well', 'farm_scarecrow_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'weathered_barn', 'painted_harvest'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.25, 1.85, 1.55);
    const cargoLoad = pick(options.cargoLoad, ['empty', 'hay_sacks', 'harvest_full'], 'harvest_full');
    const tailgateOpen = clamp(options.tailgateOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, cargoLoad, tailgateOpen, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak: { woodMain: '#9C6B3F', woodDark: '#6E4726', paintTrim: '#7E532E', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        weathered_barn: { woodMain: '#8A735C', woodDark: '#59483A', paintTrim: '#6A5645', iron: '#343A42', brass: '#C4964A', glow: '#FFB347' },
        painted_harvest: { woodMain: '#A6463B', woodDark: '#664124', paintTrim: '#D6A84F', iron: '#383E47', brass: '#DEB156', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rWheelVal = 0.44 * S;
    const axleBeamHVal = 0.11 * S;
    const bolsterHVal = 0.075 * S;
    const floorHVal = 0.07 * S;
    const floorBotYVal = rWheelVal + axleBeamHVal * 0.5 + bolsterHVal - 0.02 * S;
    const floorTopYVal = floorBotYVal + floorHVal;
    const bedWVal = 1.06 * S;
    const bedLVal = bedLength * S;

    const L = strictLayout({
        S,
        rWheel: rWheelVal,
        rFelloeInner: 0.355 * S,
        rTireOuter: 0.456 * S,
        wheelW: 0.095 * S,
        rHub: 0.092 * S,
        rSpoke: 0.022 * S,
        axleY: rWheelVal,
        axleBeamH: axleBeamHVal,
        bolsterH: bolsterHVal,
        bedW: bedWVal,
        bedL: bedLVal,
        wheelX: bedWVal * 0.5 + 0.125 * S,
        floorBotY: floorBotYVal,
        floorH: floorHVal,
        floorTopY: floorTopYVal,
        sideH: 0.48 * S,
        wallThick: 0.048 * S,
        postSize: 0.076 * S,
        shaftLen: 0.88 * S,
        shaftSpreadX: bedWVal * 0.34,
        smooth: roleProfile ? clamp(roleProfile.smoothness, 2.25, 2.55, 2.4) : 2.4
    });

    const matWoodMain = makeMat('mat_cart_wood_main', 'wood_natural', { color: pal.woodMain, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle' });
    const matWoodDark = makeMat('mat_cart_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle' });
    const matWoodTrim = makeMat('mat_cart_wood_trim', 'secondary_trim', { color: pal.paintTrim, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'wood' });
    const matWheelWood = makeMat('mat_cart_wheel_wood', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, aoAxis: 'radial_x', microTexture: true, microKind: 'wood' });
    const matWheelIron = makeMat('mat_cart_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matIron = makeMat('mat_cart_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_cart_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matRope = makeMat('mat_cart_rope', 'cloth_accent', { color: '#C5A572', roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket' });
    const matHay = makeMat('mat_cart_hay', 'cloth_accent', { color: '#D9AE4E', roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'woven_basket' });
    const matBurlap = makeMat('mat_cart_burlap', 'cloth_accent', { color: '#BFA37C', roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold' });
    const matPumpkin = makeMat('mat_cart_pumpkin', 'primary_surface', { color: '#E36C2B', roughness: 0.44, metalness: 0.02 });
    const matStem = makeMat('mat_cart_stem', 'wood_natural', { color: '#4B6B32', roughness: 0.82, metalness: 0.02 });
    const matApple = makeMat('mat_cart_apple', 'primary_surface', { color: '#C93B4B', roughness: 0.26, metalness: 0.04 });
    const matLanternGlow = makeMat('mat_cart_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cart_wood_main) matByName.mat_cart_wood_main.color.set(p.woodMain);
        if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cart_wood_trim) matByName.mat_cart_wood_trim.color.set(p.paintTrim);
        if (matByName.mat_cart_wheel_wood) matByName.mat_cart_wheel_wood.color.set(p.woodDark);
        if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
        if (matByName.mat_cart_wheel_iron) matByName.mat_cart_wheel_iron.color.set(p.iron);
        if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
        if (matByName.mat_cart_lantern_glow) {
            matByName.mat_cart_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_cart_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_cart_lantern_glow, g, 1.65);
        }
    });

    // --- 1. Undercarriage: Axle Beam, Bolsters, Front Pull Shafts & Grounded Kickstand ---
    const axleSpan = (L.wheelX + 0.08 * S) * 2;
    const axleBeam = markNamedPart(makeMesh('cart_axle_beam', bakeConvexEdgeHighlight(makeRoundedBox(axleSpan, L.axleBeamH, 0.12 * S, 0.022 * S, 2, L.smooth)), matWoodDark));
    axleBeam.position.set(0, L.axleY, 0);
    animGroup.add(axleBeam);

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.bolsterH, L.bedL * 0.94, 0.016 * S, 2, L.smooth));
    const axleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.axleBeamH + 0.03 * S, 0.15 * S, 0.014 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const bx = sgn * L.shaftSpreadX;
        const bolster = makeMesh(`cart_bolster_${sgn > 0 ? 'l' : 'r'}`, bolsterGeo, matWoodDark);
        bolster.position.set(bx, L.axleY + L.axleBeamH * 0.5 + L.bolsterH * 0.5 - 0.012 * S, 0);
        const bracket = makeMesh(`cart_axle_bracket_${sgn > 0 ? 'l' : 'r'}`, axleBracketGeo, matIron);
        bracket.position.set(bx, L.axleY + 0.008 * S, 0);
        animGroup.add(bolster, bracket);
    }
    bolsterGeo.dispose();
    axleBracketGeo.dispose();

    const shaftStartZ = L.bedL * 0.35;
    const shaftEndZ = L.bedL * 0.5 + L.shaftLen;
    const shaftY = L.floorBotY + 0.015 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx0 = sgn * L.shaftSpreadX;
        const sx1 = sgn * (L.shaftSpreadX + 0.08 * S);
        const shaftGeo = makeTaperedTube(
            [[sx0, shaftY, shaftStartZ], [sx0 * 1.04, shaftY + 0.035 * S, L.bedL * 0.5 + L.shaftLen * 0.45], [sx1, shaftY + 0.08 * S, shaftEndZ]],
            [0.036 * S, 0.032 * S, 0.026 * S],
            10, 8, { profile: 'rect', squareness: 0.72 }
        );
        const shaftMesh = markNamedPart(makeMesh(`cart_pull_shaft_${tag}`, shaftGeo, matWoodDark));
        animGroup.add(shaftMesh);

        const gripGeo = makeLatheProfile([[0, -0.06 * S], [0.030 * S, -0.055 * S], [0.033 * S, 0], [0.030 * S, 0.055 * S], [0, 0.06 * S]], 10);
        gripGeo.rotateX(Math.PI * 0.5);
        const gripMesh = makeMesh(`cart_shaft_ferrule_${tag}`, gripGeo, matIron);
        gripMesh.position.set(sx1, shaftY + 0.08 * S, shaftEndZ - 0.02 * S);
        animGroup.add(gripMesh);

        // Front kickstand leg descending cleanly to y = 0 for stable 3-point stance
        const legZ = L.bedL * 0.5 + 0.28 * S;
        const legTopY = shaftY + 0.025 * S;
        const legH = legTopY;
        const legMesh = makeMesh(`cart_kickstand_leg_${tag}`, makeRoundedBox(0.058 * S, legH, 0.058 * S, 0.012 * S, 2, L.smooth), matWoodDark);
        legMesh.position.set(sx0, legH * 0.5, legZ);
        const footPad = makeMesh(`cart_kickstand_shoe_${tag}`, makeRoundedBox(0.076 * S, 0.035 * S, 0.082 * S, 0.01 * S, 1, 2.5), matIron);
        footPad.position.set(sx0, 0.0175 * S, legZ);
        animGroup.add(legMesh, footPad);
        makeStrutBetween(`cart_kickstand_brace_${tag}`, [sx0, legH * 0.42, legZ], [sx0, shaftY + 0.01 * S, L.bedL * 0.5 - 0.06 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }

    const crossBarZ = L.bedL * 0.5 + 0.28 * S;
    const crossBar = makeMesh('cart_shaft_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftSpreadX * 2 + 0.14 * S, 0.058 * S, 0.072 * S, 0.014 * S, 2, L.smooth)), matWoodTrim);
    crossBar.position.set(0, shaftY + 0.042 * S, crossBarZ);
    const hitchRingGeo = makeBeveledExtrude(
        Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return [Math.cos(a) * 0.052 * S, Math.sin(a) * 0.052 * S];
        }),
        0.024 * S, 0.006 * S,
        {
            holes: [Array.from({ length: 10 }, (_, i) => {
                const a = (i / 10) * Math.PI * 2;
                return [Math.cos(a) * 0.028 * S, Math.sin(a) * 0.028 * S];
            })]
        }
    );
    const hitchRing = makeMesh('cart_hitch_ring', hitchRingGeo, matIron);
    hitchRing.position.set(0, shaftY + 0.042 * S, crossBarZ + 0.055 * S);
    hitchRing.rotation.x = Math.PI * 0.5;
    animGroup.add(crossBar, hitchRing);

    // --- 2. Cart Bed Floor, Slatted Side Walls, Front Headboard & Emblem Decal ---
    const bedGroup = makeGroup('cart_bed_group');
    animGroup.add(bedGroup);

    const plankCount = 5;
    const plankW = (L.bedW - 0.04 * S) / plankCount;
    const floorPlankGeo = makeRoundedBox(plankW - 0.008 * S, L.floorH, L.bedL, 0.012 * S, 2, L.smooth);
    for (let i = 0; i < plankCount; i++) {
        const px = -L.bedW * 0.5 + 0.02 * S + plankW * (i + 0.5);
        const plank = makeMesh(`cart_floor_plank_${i + 1}`, floorPlankGeo, i % 2 === 0 ? matWoodMain : matWoodTrim);
        plank.position.set(px, L.floorBotY + L.floorH * 0.5, 0);
        bedGroup.add(plank);
    }
    floorPlankGeo.dispose();

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, L.sideH + 0.06 * S, L.postSize, 0.015 * S, 2, L.smooth));
    const postCapGeo = makeRoundedBox(L.postSize + 0.016 * S, 0.026 * S, L.postSize + 0.016 * S, 0.008 * S, 1, 2.5);
    const sideRailGeo = makeRoundedBox(L.wallThick, 0.115 * S, L.bedL - 0.04 * S, 0.012 * S, 2, L.smooth);
    const cornerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize + 0.022 * S, 0.055 * S, L.postSize + 0.022 * S, 0.008 * S, 1, 2.5));
    const rivetGeo = makeSmoothBlob(0.014 * S, { wSeg: 6, hSeg: 5, amp: 0.0 });

    const zPosts = [-L.bedL * 0.5 + L.postSize * 0.5, 0, L.bedL * 0.5 - L.postSize * 0.5];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * (L.bedW * 0.5 - L.postSize * 0.5);
        for (let pi = 0; pi < zPosts.length; pi++) {
            const pz = zPosts[pi];
            const post = makeMesh(`cart_post_${tag}_${pi + 1}`, postGeo, matWoodDark);
            post.position.set(wx, L.floorTopY + L.sideH * 0.5 - 0.01 * S, pz);
            const cap = makeMesh(`cart_post_cap_${tag}_${pi + 1}`, postCapGeo, matIron);
            cap.position.set(wx, L.floorTopY + L.sideH + 0.022 * S, pz);
            bedGroup.add(post, cap);
            if (pi !== 1) {
                for (const sy of [L.floorTopY + 0.09 * S, L.floorTopY + L.sideH - 0.08 * S]) {
                    const strap = makeMesh(`cart_corner_strap_${tag}_${pi}_${sy > L.floorTopY + 0.2 * S ? 't' : 'b'}`, cornerStrapGeo, matIron);
                    strap.position.set(wx, sy, pz);
                    const rv = makeMesh(`cart_rivet_${tag}_${pi}_${sy > L.floorTopY + 0.2 * S ? 't' : 'b'}`, rivetGeo, matBrass);
                    rv.position.set(wx + sgn * (L.postSize * 0.5 + 0.012 * S), sy, pz);
                    bedGroup.add(strap, rv);
                }
            }
        }
        // 3 slatted side rails per side
        for (let ri = 0; ri < 3; ri++) {
            const ry = L.floorTopY + 0.08 * S + ri * 0.155 * S;
            const rail = makeMesh(`cart_side_rail_${tag}_${ri + 1}`, sideRailGeo, ri === 1 ? matWoodTrim : matWoodMain);
            rail.position.set(sgn * (L.bedW * 0.5 - L.wallThick * 0.5), ry, 0);
            rail.rotation.z = (rand() - 0.5) * 0.025;
            bedGroup.add(rail);
        }
        // Exterior angled iron brace from bolster to side top rail
        makeStrutBetween(`cart_side_brace_${tag}`, [sgn * (L.bedW * 0.5 - 0.02 * S), L.floorTopY + L.sideH * 0.85, 0], [sgn * (L.bedW * 0.5 - 0.14 * S), L.floorBotY + 0.01 * S, 0], 0.016 * S, matIron, { parent: bedGroup, embed: 0.015 * S });
    }
    postGeo.dispose();
    postCapGeo.dispose();
    sideRailGeo.dispose();
    cornerStrapGeo.dispose();
    rivetGeo.dispose();

    // Front headboard (+Z) with farm emblem plaque
    const frontBoard = markNamedPart(makeMesh('cart_front_headboard', makeRoundedBox(L.bedW - L.postSize * 1.4, L.sideH + 0.04 * S, L.wallThick * 1.15, 0.014 * S, 2, L.smooth), matWoodMain));
    frontBoard.position.set(0, L.floorTopY + L.sideH * 0.5 + 0.01 * S, L.bedL * 0.5 - L.wallThick * 0.65);
    const frontCapRail = makeMesh('cart_front_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.02 * S, 0.068 * S, 0.085 * S, 0.016 * S, 2, L.smooth)), matWoodTrim);
    frontCapRail.position.set(0, L.floorTopY + L.sideH + 0.04 * S, L.bedL * 0.5 - L.wallThick * 0.65);
    bedGroup.add(frontBoard, frontCapRail);

    const emblemMat = makeCanvasDecal('mat_cart_farm_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#5A3A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = '#C9963A';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(32, 32, w - 64, h - 64);
        // Stylized golden wheat sheaf icon
        ctx2d.fillStyle = '#F2C96B';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.34, 42, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#5A3A22';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.34, 24, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF3D6';
        ctx2d.font = 'bold 54px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SUNNY FARM', w * 0.5, h * 0.66, w - 96);
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.fillText('HARVEST CO-OP', w * 0.5, h * 0.82, w - 96);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('cart_front_emblem', frontBoard, emblemMat, [0.56 * S, 0.28 * S], { face: '+z', surfaceOffset: 0.0045, parent: bedGroup });

    // --- 3. Articulated Rear Tailgate (Zeroed tailgate_pivot -> tailgate_offset) ---
    const tailgatePivot = mountPivotAtLocal('tailgate_pivot', animGroup, [0, L.floorTopY, -L.bedL * 0.5 + 0.025 * S], {
        role: 'hinge_door',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-95, 0] },
        defaultOpenRatio: tailgateOpen
    });
    const tailgateHost = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-tailgateOpen * (Math.PI * 0.48), 0, 0] });
    const gateW = L.bedW - L.postSize * 2.15;
    const gatePlankGeo = makeRoundedBox(gateW, 0.125 * S, L.wallThick, 0.012 * S, 2, L.smooth);
    for (let gi = 0; gi < 3; gi++) {
        const gp = makeMesh(`cart_tailgate_plank_${gi + 1}`, gatePlankGeo, gi === 1 ? matWoodTrim : matWoodMain);
        gp.position.set(0, 0.075 * S + gi * 0.15 * S, 0);
        tailgateHost.add(gp);
    }
    gatePlankGeo.dispose();

    const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.sideH * 0.88, L.wallThick + 0.022 * S, 0.008 * S, 1, 2.5));
    const hingeKnuckleGeo = makeLatheProfile([[0, -0.036 * S], [0.022 * S, -0.032 * S], [0.022 * S, 0.032 * S], [0, 0.036 * S]], 8);
    hingeKnuckleGeo.rotateZ(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const hx = sgn * (gateW * 0.34);
        const hs = makeMesh(`cart_tailgate_strap_${sgn > 0 ? 'l' : 'r'}`, hingeStrapGeo, matIron);
        hs.position.set(hx, L.sideH * 0.44, 0);
        const hk = makeMesh(`cart_tailgate_knuckle_${sgn > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matBrass);
        hk.position.set(hx, 0, -0.012 * S);
        tailgateHost.add(hs, hk);
    }
    hingeStrapGeo.dispose();
    hingeKnuckleGeo.dispose();

    // --- 4. Spoked Wooden Wheels (Zeroed wheel_l_pivot / wheel_r_pivot with radial_x AO) ---
    const wheelSegs = 20;
    const outerRimPts = [];
    const innerRimPts = [];
    const tireOuterPts = [];
    for (let i = 0; i < wheelSegs; i++) {
        const a = (i / wheelSegs) * Math.PI * 2;
        const c = Math.cos(a), sn = Math.sin(a);
        tireOuterPts.push([c * L.rTireOuter, sn * L.rTireOuter]);
        outerRimPts.push([c * L.rWheel, sn * L.rWheel]);
        innerRimPts.push([c * L.rFelloeInner, sn * L.rFelloeInner]);
    }
    const felloeGeo = makeBeveledExtrude(outerRimPts, L.wheelW, 0.012 * S, { axis: 'x', holes: [innerRimPts], bevelSegments: 2 });
    const tireBandGeo = makeBeveledExtrude(tireOuterPts, L.wheelW + 0.008 * S, 0.008 * S, { axis: 'x', holes: [outerRimPts], bevelSegments: 1 });
    const hubGeo = makeLatheProfile([
        [0, -0.095 * S], [0.068 * S, -0.090 * S], [L.rHub, -0.045 * S],
        [L.rHub, 0.045 * S], [0.068 * S, 0.090 * S], [0, 0.095 * S]
    ], 12);
    hubGeo.rotateZ(-Math.PI * 0.5);
    const hubCapGeo = makeLatheProfile([[0, -0.025 * S], [0.044 * S, -0.022 * S], [0.036 * S, 0.022 * S], [0, 0.028 * S]], 10);
    hubCapGeo.rotateZ(-Math.PI * 0.5);

    const spokeCount = 8;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wPivot = mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sgn * L.wheelX, L.axleY, 0], {
            role: 'wheel_roll',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-360, 360] }
        });
        const felloe = markNamedPart(makeMesh(`cart_wheel_felloe_${tag}`, felloeGeo, matWheelWood));
        const tire = makeMesh(`cart_wheel_tire_${tag}`, tireBandGeo, matWheelIron);
        const hub = makeMesh(`cart_wheel_hub_${tag}`, hubGeo, matWheelWood);
        const cap = makeMesh(`cart_wheel_hubcap_${tag}`, hubCapGeo, matBrass);
        cap.position.set(sgn * 0.092 * S, 0, 0);
        wPivot.add(felloe, tire, hub, cap);

        for (let si = 0; si < spokeCount; si++) {
            const ang = (si / spokeCount) * Math.PI * 2;
            const sy = Math.sin(ang);
            const sz = Math.cos(ang);
            makeStrutBetween(
                `cart_wheel_spoke_${tag}_${si + 1}`,
                [0, sy * (L.rHub * 0.65), sz * (L.rHub * 0.65)],
                [0, sy * (L.rFelloeInner + 0.02 * S), sz * (L.rFelloeInner + 0.02 * S)],
                [L.rSpoke * 1.1, L.rSpoke * 0.85],
                matWheelWood,
                { parent: wPivot, radialSeg: 8, embed: 0.012 * S }
            );
        }
    }
    felloeGeo.dispose();
    tireBandGeo.dispose();
    hubGeo.dispose();
    hubCapGeo.dispose();

    // --- 5. Hero Asymmetric Accents: Front-Left Brass Farm Lantern & Rear-Right Rope Coil ---
    const lanX = L.bedW * 0.5 - L.postSize * 0.5;
    const lanBaseY = L.floorTopY + L.sideH + 0.02 * S;
    const lanZ = L.bedL * 0.5 - L.postSize * 0.5;
    const hookPts = [
        [lanX, lanBaseY - 0.04 * S, lanZ],
        [lanX + 0.04 * S, lanBaseY + 0.16 * S, lanZ + 0.04 * S],
        [lanX + 0.14 * S, lanBaseY + 0.24 * S, lanZ + 0.12 * S],
        [lanX + 0.21 * S, lanBaseY + 0.18 * S, lanZ + 0.15 * S]
    ];
    const lanternHook = markNamedPart(makeMesh('cart_lantern_hook', makeTaperedTube(hookPts, 0.014 * S, 10, 8), matIron));
    animGroup.add(lanternHook);

    const lanCenter = [lanX + 0.21 * S, lanBaseY + 0.02 * S, lanZ + 0.15 * S];
    makeStrutBetween('cart_lantern_bail', [lanCenter[0], lanBaseY + 0.18 * S, lanCenter[2]], [lanCenter[0], lanCenter[1] + 0.10 * S, lanCenter[2]], 0.008 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
    const lanTopGeo = makeLatheProfile([[0, 0.105 * S], [0.025 * S, 0.095 * S], [0.088 * S, 0.055 * S], [0.068 * S, 0.045 * S], [0, 0.045 * S]], 10);
    const lanBotGeo = makeLatheProfile([[0, -0.095 * S], [0.072 * S, -0.092 * S], [0.078 * S, -0.062 * S], [0.064 * S, -0.055 * S], [0, -0.055 * S]], 10);
    const lanCoreGeo = makeLatheProfile([[0, -0.058 * S], [0.052 * S, -0.052 * S], [0.058 * S, 0], [0.052 * S, 0.048 * S], [0, 0.052 * S]], 10);
    const lanTop = makeMesh('cart_lantern_hood', lanTopGeo, matBrass);
    const lanBot = makeMesh('cart_lantern_base', lanBotGeo, matBrass);
    const lanCore = markNamedPart(makeMesh('cart_lantern_glow_core', lanCoreGeo, matLanternGlow, false));
    lanTop.position.set(lanCenter[0], lanCenter[1], lanCenter[2]);
    lanBot.position.set(lanCenter[0], lanCenter[1], lanCenter[2]);
    lanCore.position.set(lanCenter[0], lanCenter[1], lanCenter[2]);
    animGroup.add(lanTop, lanBot, lanCore);
    for (let ci = 0; ci < 4; ci++) {
        const ca = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
        const cx = lanCenter[0] + Math.cos(ca) * 0.064 * S;
        const cz = lanCenter[2] + Math.sin(ca) * 0.064 * S;
        makeStrutBetween(`cart_lantern_bar_${ci + 1}`, [cx, lanCenter[1] - 0.062 * S, cz], [cx, lanCenter[1] + 0.055 * S, cz], 0.007 * S, matIron, { parent: animGroup, embed: 0.008 * S });
    }

    // Coiled rope on right-side rear rail (-X)
    const ropePegX = -(L.bedW * 0.5 + 0.025 * S);
    const ropePegY = L.floorTopY + L.sideH * 0.68;
    const ropePegZ = -L.bedL * 0.26;
    makeStrutBetween('cart_rope_peg', [-(L.bedW * 0.5 - 0.03 * S), ropePegY, ropePegZ], [ropePegX - 0.045 * S, ropePegY + 0.015 * S, ropePegZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    const ropeRingPts = Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return [ropePegX - 0.02 * S, ropePegY - 0.09 * S + Math.cos(a) * 0.10 * S, ropePegZ + Math.sin(a) * 0.085 * S];
    });
    const ropeCoil = makeMesh('cart_side_rope_coil', makeTaperedTube(ropeRingPts, 0.022 * S, 16, 8, { closed: true }), matRope);
    animGroup.add(ropeCoil);

    // --- 6. Modular Harvest Cargo (Structure Knob: empty | hay_sacks | harvest_full) ---
    if (cargoLoad === 'hay_sacks' || cargoLoad === 'harvest_full') {
        const hayW = 0.44 * S, hayH = 0.34 * S, hayD = Math.min(0.64 * S, L.bedL * 0.44);
        const hayX = 0.18 * S;
        const hayZ = -L.bedL * 0.16;
        const hayBale = markNamedPart(makeMesh('cargo_hay_bale', makeRoundedBox(hayW, hayH, hayD, 0.055 * S, 2, 2.2), matHay));
        hayBale.position.set(hayX, L.floorTopY + hayH * 0.5 - 0.008 * S, hayZ);
        hayBale.rotation.y = 0.06;
        animGroup.add(hayBale);

        const twineGeo = makeRoundedBox(hayW + 0.022 * S, hayH + 0.022 * S, 0.024 * S, 0.008 * S, 1, 2.4);
        for (const dz of [-hayD * 0.28, hayD * 0.28]) {
            const twine = makeMesh(`cargo_hay_twine_${dz > 0 ? 'f' : 'b'}`, twineGeo, matRope);
            twine.position.set(hayX, L.floorTopY + hayH * 0.5 - 0.008 * S, hayZ + dz);
            twine.rotation.y = 0.06;
            animGroup.add(twine);
        }
        twineGeo.dispose();

        // Two plump burlap grain sacks on the left/front zone
        const sackSpecs = [
            { id: '1', x: -0.22 * S, z: L.bedL * 0.18, r: 0.19 * S, sy: 1.25, ry: 0.22 },
            { id: '2', x: -0.18 * S, z: -L.bedL * 0.22, r: 0.17 * S, sy: 1.15, ry: -0.35 }
        ];
        for (const sk of sackSpecs) {
            const sackBody = makeMesh(`cargo_grain_sack_${sk.id}`, makeSmoothBlob(sk.r, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: sk.sy, scaleZ: 0.96, seed: sk.id === '1' ? 11 : 23 }), matBurlap);
            sackBody.position.set(sk.x, L.floorTopY + sk.r * sk.sy * 0.78, sk.z);
            sackBody.rotation.y = sk.ry;
            const sackTopY = L.floorTopY + sk.r * sk.sy * 1.52;
            const tieGeo = makeLatheProfile([[0, -0.02 * S], [0.055 * S, -0.015 * S], [0.042 * S, 0.01 * S], [0.072 * S, 0.065 * S], [0, 0.055 * S]], 8);
            const sackNeck = makeMesh(`cargo_sack_neck_${sk.id}`, tieGeo, matBurlap);
            sackNeck.position.set(sk.x, sackTopY, sk.z);
            animGroup.add(sackBody, sackNeck);
        }

        if (cargoLoad === 'harvest_full') {
            // Slatted produce crate in front-right zone filled with glossy red apples
            const crateW = 0.36 * S, crateH = 0.24 * S, crateD = 0.34 * S;
            const crateX = 0.21 * S;
            const crateZ = L.bedL * 0.23;
            const crateMesh = markNamedPart(makeMesh('cargo_apple_crate', makeRecessedPanel(crateW, crateH, crateD, 0.036 * S, 0.18 * S, 0.012 * S, { upAxis: '+y' }), matWoodTrim));
            crateMesh.position.set(crateX, L.floorTopY + crateH * 0.5 - 0.008 * S, crateZ);
            crateMesh.rotation.y = -0.08;
            animGroup.add(crateMesh);

            const rApple = 0.054 * S;
            const appleGeo = makeSmoothBlob(rApple, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 0.92 });
            const appleOffsets = [
                [-0.075, 0.16, -0.065], [0.055, 0.16, -0.07], [-0.065, 0.16, 0.065],
                [0.065, 0.16, 0.06], [0.0, 0.225, 0.0]
            ];
            for (let ai = 0; ai < appleOffsets.length; ai++) {
                const [ax, ay, az] = appleOffsets[ai];
                const ap = makeMesh(`cargo_apple_${ai + 1}`, appleGeo, matApple);
                ap.position.set(crateX + ax * S, L.floorTopY + ay * S, crateZ + az * S);
                animGroup.add(ap);
            }
            appleGeo.dispose();

            // 3 plump harvest pumpkins perched cleanly on top of the hay bale & floor
            const pumpkinSpecs = [
                { id: '1', x: hayX - 0.04 * S, y: L.floorTopY + hayH - 0.02 * S, z: hayZ + 0.04 * S, r: 0.145 * S },
                { id: '2', x: hayX + 0.12 * S, y: L.floorTopY + hayH - 0.02 * S, z: hayZ - 0.14 * S, r: 0.105 * S },
                { id: '3', x: -0.06 * S, y: L.floorTopY - 0.008 * S, z: L.bedL * 0.01, r: 0.125 * S }
            ];
            for (const pk of pumpkinSpecs) {
                const pBody = markNamedPart(makeMesh(`cargo_pumpkin_${pk.id}`, makeSmoothBlob(pk.r, { wSeg: 12, hSeg: 8, amp: 0.07, scaleX: 1.18, scaleY: 0.78, scaleZ: 1.15, seed: Number(pk.id) * 17 }), matPumpkin));
                pBody.position.set(pk.x, pk.y + pk.r * 0.74, pk.z);
                const stemPts = [
                    [pk.x, pk.y + pk.r * 1.38, pk.z],
                    [pk.x + 0.015 * S, pk.y + pk.r * 1.65, pk.z + 0.01 * S],
                    [pk.x + 0.045 * S, pk.y + pk.r * 1.76, pk.z + 0.02 * S]
                ];
                const pStem = makeMesh(`cargo_pumpkin_stem_${pk.id}`, makeTaperedTube(stemPts, [0.022 * S, 0.016 * S, 0.011 * S], 6, 6), matStem);
                animGroup.add(pBody, pStem);
            }
        }
    }

    // --- 7. Sockets & Analytical Colliders ---
    addSocket('front_hitch', animGroup, [0, shaftY + 0.06 * S, shaftEndZ - 0.04 * S], [0, 0, 0], { accepts: ['reins_anchor'] });
    addSocket('cargo_slot_1', animGroup, [-0.20 * S, L.floorTopY, L.bedL * 0.15], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', animGroup, [0.18 * S, L.floorTopY, -L.bedL * 0.15], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.floorTopY + L.sideH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(bedGroup, { name: 'col_cart_bed', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_cart_shafts',
        type: 'box',
        parentNode: animGroup,
        center: [0, shaftY * 0.55, L.bedL * 0.5 + L.shaftLen * 0.48],
        halfExtents: [L.shaftSpreadX + 0.10 * S, shaftY * 0.55, L.shaftLen * 0.5],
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