// Asset: mid_hay_cart | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'mid_hay_cart',
    name: 'Medieval Hay Cart',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.85,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['cargo_storage', 'night_lantern', 'equippable_sockets', 'village_prop'],
    sceneTags: ['cart', 'hay', 'wagon', 'medieval', 'farm', 'harvest', 'village', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'harvest_oak',
            options: ['harvest_oak', 'royal_walnut', 'weathered_pine']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 2.1, min: 1.7, max: 2.5, step: 0.2 },
        hayLoadTier: {
            type: 'select',
            group: 'structure',
            default: 'full_stack',
            options: ['empty_bed', 'half_load', 'full_stack']
        },
        hasLanternAndTools: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Harvest Hay Cart',
            values: {
                colorway: 'harvest_oak',
                accentColor: '',
                bedLength: 2.1,
                hayLoadTier: 'full_stack',
                hasLanternAndTools: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Empty Farm Cart',
            values: {
                colorway: 'weathered_pine',
                accentColor: '',
                bedLength: 1.7,
                hayLoadTier: 'empty_bed',
                hasLanternAndTools: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Harvest Cart',
            values: {
                colorway: 'royal_walnut',
                accentColor: '',
                bedLength: 2.5,
                hayLoadTier: 'full_stack',
                hasLanternAndTools: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Lantern Night Cart',
            values: {
                colorway: 'royal_walnut',
                accentColor: '#FF9E2C',
                bedLength: 2.1,
                hayLoadTier: 'half_load',
                hasLanternAndTools: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Bare Hay Hauler',
            values: {
                colorway: 'weathered_pine',
                accentColor: '#E8A838',
                bedLength: 2.3,
                hayLoadTier: 'full_stack',
                hasLanternAndTools: false,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'medieval_hay_bale_stack',
        'medieval_wooden_wheelbarrow',
        'medieval_village_barn',
        'medieval_market_stall'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harvest_oak', 'royal_walnut', 'weathered_pine'], 'harvest_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.7, 2.5, 2.1);
    const hayLoadTier = pick(options.hayLoadTier, ['empty_bed', 'half_load', 'full_stack'], 'full_stack');
    const hasLanternAndTools = options.hasLanternAndTools !== undefined ? Boolean(options.hasLanternAndTools) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        bedLength,
        hayLoadTier,
        hasLanternAndTools,
        nightMode,
        scale: S
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        harvest_oak: {
            wood: '#9C6B3F',
            woodDark: '#6E4726',
            hay: '#D9AC48',
            hayShade: '#C49435',
            burlap: '#C7A97C',
            crestAccent: '#B5383E',
            glow: '#FF9E2C'
        },
        royal_walnut: {
            wood: '#7A4E2D',
            woodDark: '#4F301A',
            hay: '#DFB654',
            hayShade: '#C89B3B',
            burlap: '#BFA075',
            crestAccent: '#2F5FA8',
            glow: '#FFAE38'
        },
        weathered_pine: {
            wood: '#A68866',
            woodDark: '#735B41',
            hay: '#D4B15B',
            hayShade: '#BA9440',
            burlap: '#C2AD88',
            crestAccent: '#3B7D52',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.harvest_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rWheel: 0.52 * S,
        wheelW: 0.11 * S,
        tireThick: 0.022 * S,
        felloeThick: 0.068 * S,
        rHub: 0.115 * S,
        hubW: 0.24 * S,
        axleY: 0.52 * S,
        axleZ: -0.10 * S,
        bedW: 1.24 * S,
        bedD: bedLength * S,
        deckY: 0.70 * S,
        deckThick: 0.06 * S,
        railH: 0.56 * S,
        shaftLen: 1.18 * S,
        wheelX: 0.76 * S,
        frontZ: bedLength * 0.5 * S,
        rearZ: -bedLength * 0.5 * S,
        benchY: 0.96 * S
    });

    const smoothVal = roleProfile.smoothness || 2.4;
    const weatherVal = roleProfile.weatheringPreset || 'subtle';

    const matWood = makeMat('mat_cart_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        weathering: weatherVal
    });
    const matWoodDark = makeMat('mat_cart_wood_dark', 'wood_natural', {
        color: pal.woodDark,
        roughness: 0.78,
        metalness: 0.02,
        weathering: weatherVal
    });
    const matWheelWood = makeMat('mat_cart_wheel_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        aoAxis: 'radial_x',
        weathering: weatherVal
    });
    const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
        color: '#3A414A',
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        weathering: weatherVal
    });
    const matWheelIron = makeMat('mat_cart_wheel_iron', 'metal_hardware', {
        color: '#353B44',
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_x',
        weathering: weatherVal
    });
    const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matHay = makeMat('mat_cart_hay', 'primary_surface', {
        color: pal.hay,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'woven_basket',
        normalScale: 0.9
    });
    const matHayShade = makeMat('mat_cart_hay_shade', 'secondary_trim', {
        color: pal.hayShade,
        roughness: 0.90,
        metalness: 0.0,
        microKind: 'woven_basket',
        normalScale: 0.85
    });
    const matRope = makeMat('mat_cart_rope', 'cloth_accent', {
        color: '#B89A68',
        roughness: 0.84,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matBurlap = makeMat('mat_cart_burlap', 'cloth_accent', {
        color: pal.burlap,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_cart_lantern_glass', 'glass_clear', {
        color: '#FFECC7',
        roughness: 0.12,
        metalness: 0.08,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matGlow = makeMat('mat_cart_lantern_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harvest_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
        if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cart_wheel_wood) matByName.mat_cart_wheel_wood.color.set(p.wood);
        if (matByName.mat_cart_hay) matByName.mat_cart_hay.color.set(p.hay);
        if (matByName.mat_cart_hay_shade) matByName.mat_cart_hay_shade.color.set(p.hayShade);
        if (matByName.mat_cart_burlap) matByName.mat_cart_burlap.color.set(p.burlap);
        if (matByName.mat_cart_lantern_glow) {
            matByName.mat_cart_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_cart_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_cart_lantern_glow, g, 1.65);
        }
    });

    const cartBodyGroup = makeGroup('cart_body_group');
    animGroup.add(cartBodyGroup);

    // ---- 1. Undercarriage: Axle, Bolster, Spoked Wooden Wheels & Front Support Stand ----
    const axleSpan = (L.wheelX + L.hubW * 0.42) * 2;
    const axleBeam = markNamedPart(makeMesh(
        'cart_axle_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(axleSpan, 0.11 * S, 0.11 * S, 0.02 * S, 2, smoothVal)),
        matWoodDark
    ));
    axleBeam.position.set(0, L.axleY, L.axleZ);
    cartBodyGroup.add(axleBeam);

    const bolsterH = L.deckY - L.axleY - 0.03 * S;
    const bolster = makeMesh(
        'cart_axle_bolster',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.08 * S, bolsterH, 0.16 * S, 0.02 * S, 2, smoothVal)),
        matWoodDark
    );
    bolster.position.set(0, L.axleY + bolsterH * 0.5 + 0.01 * S, L.axleZ);
    cartBodyGroup.add(bolster);

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, bolsterH + 0.09 * S, 0.19 * S, 0.008 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const strap = makeMesh(`axle_iron_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
        strap.position.set(sx * (L.bedW * 0.36), L.axleY + bolsterH * 0.44, L.axleZ);
        cartBodyGroup.add(strap);
    }
    strapGeo.dispose();

    const makeCirclePts = (r, segs, reverse = false) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2 * (reverse ? -1 : 1);
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const rTireOut = L.rWheel;
    const rTireIn = L.rWheel - L.tireThick;
    const rFelloeIn = rTireIn - L.felloeThick;
    const wheelSegs = 24;

    const tireRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCirclePts(rTireOut, wheelSegs, false),
        L.wheelW + 0.012 * S,
        0.008 * S,
        { axis: 'x', holes: [makeCirclePts(rTireIn - 0.004 * S, wheelSegs, true)], cornerRadius: 0 }
    ));
    const felloeRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCirclePts(rTireIn + 0.004 * S, wheelSegs, false),
        L.wheelW,
        0.012 * S,
        { axis: 'x', holes: [makeCirclePts(rFelloeIn, wheelSegs, true)], cornerRadius: 0 }
    ));
    const hubLatheGeo = makeLatheProfile([
        [0, -L.hubW * 0.5],
        [L.rHub * 0.72, -L.hubW * 0.5],
        [L.rHub * 0.88, -L.hubW * 0.34],
        [L.rHub, -L.hubW * 0.14],
        [L.rHub, L.hubW * 0.14],
        [L.rHub * 0.88, L.hubW * 0.34],
        [L.rHub * 0.72, L.hubW * 0.5],
        [0, L.hubW * 0.5]
    ], 16);
    const hubCapGeo = makeLatheProfile([
        [0, -0.025 * S],
        [L.rHub * 0.56, -0.025 * S],
        [L.rHub * 0.56, 0.02 * S],
        [L.rHub * 0.32, 0.045 * S],
        [0, 0.048 * S]
    ], 12);

    const spokeCount = 8;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wGroup = markNamedPart(makeGroup(`cart_wheel_${tag}`));
        wGroup.position.set(sgn * L.wheelX, L.axleY, L.axleZ);
        cartBodyGroup.add(wGroup);

        const tire = makeMesh(`wheel_tire_${tag}`, tireRingGeo, matWheelIron);
        const felloe = makeMesh(`wheel_felloe_${tag}`, felloeRingGeo, matWheelWood);
        const hub = makeMesh(`wheel_hub_${tag}`, hubLatheGeo, matWheelWood);
        hub.rotation.z = Math.PI * 0.5;
        const hubCap = makeMesh(`wheel_hubcap_${tag}`, hubCapGeo, matBrass);
        hubCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        hubCap.position.set(sgn * (L.hubW * 0.5 + 0.005 * S), 0, 0);
        wGroup.add(tire, felloe, hub, hubCap);

        for (let k = 0; k < spokeCount; k++) {
            const ang = (k / spokeCount) * Math.PI * 2 + (sgn > 0 ? 0.12 : -0.08);
            const rStart = L.rHub * 0.65;
            const rEnd = rFelloeIn + 0.025 * S;
            makeStrutBetween(
                `wheel_spoke_${tag}_${k + 1}`,
                [0, Math.sin(ang) * rStart, Math.cos(ang) * rStart],
                [0, Math.sin(ang) * rEnd, Math.cos(ang) * rEnd],
                [0.028 * S, 0.020 * S],
                matWheelWood,
                { parent: wGroup, embed: 0.015 * S, radialSeg: 8 }
            );
        }
    }
    tireRingGeo.dispose();
    felloeRingGeo.dispose();
    hubLatheGeo.dispose();
    hubCapGeo.dispose();

    // Front wooden rest leg / kickstand touching y = 0 cleanly
    const restLegZ = L.frontZ - 0.16 * S;
    const restLegH = L.deckY - 0.02 * S;
    const restFoot = makeMesh(
        'cart_rest_foot',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.07 * S, 0.11 * S, 0.015 * S, 2, smoothVal)),
        matWoodDark
    );
    restFoot.position.set(0, 0.035 * S, restLegZ);
    cartBodyGroup.add(restFoot);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `cart_rest_leg_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.20 * S, 0.04 * S, restLegZ],
            [sx * 0.28 * S, restLegH, restLegZ - 0.04 * S],
            [0.032 * S, 0.036 * S],
            matWoodDark,
            { parent: cartBodyGroup, embed: 0.02 * S, radialSeg: 8 }
        );
    }

    // ---- 2. Chassis Sills, Deck Planks & Front Draft Shafts ----
    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.095 * S, L.bedD + 0.06 * S, 0.014 * S, 2, smoothVal));
    for (const sx of [-1, 1]) {
        const sill = makeMesh(`cart_sill_${sx > 0 ? 'l' : 'r'}`, sillGeo, matWoodDark);
        sill.position.set(sx * (L.bedW * 0.40), L.deckY - 0.048 * S, 0);
        cartBodyGroup.add(sill);
    }
    sillGeo.dispose();

    const plankCount = 6;
    const plankGap = 0.008 * S;
    const plankW = (L.bedW - plankGap * (plankCount - 1)) / plankCount;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, L.deckThick, L.bedD, 0.01 * S, 1, smoothVal));
    for (let i = 0; i < plankCount; i++) {
        const px = -L.bedW * 0.5 + plankW * 0.5 + i * (plankW + plankGap);
        const plank = makeMesh(`cart_deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(px, L.deckY + L.deckThick * 0.5, 0);
        plank.rotation.z = (rand() - 0.5) * 0.012;
        cartBodyGroup.add(plank);
    }
    plankGeo.dispose();

    // Curved wooden draft shafts extending forward (+Z) + crossbar & hitch rings
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const baseX = sx * (L.bedW * 0.39);
        const tipX = sx * (L.bedW * 0.30);
        const shaftPts = [
            [baseX, L.deckY - 0.04 * S, L.frontZ - 0.24 * S],
            [baseX, L.deckY - 0.03 * S, L.frontZ + L.shaftLen * 0.28],
            [(baseX + tipX) * 0.5, L.deckY + 0.03 * S, L.frontZ + L.shaftLen * 0.66],
            [tipX, L.deckY + 0.07 * S, L.frontZ + L.shaftLen]
        ];
        const shaftGeo = makeTaperedTube(shaftPts, [0.044 * S, 0.042 * S, 0.035 * S, 0.028 * S], 14, 10, {
            profile: 'round',
            capEnds: true
        });
        const shaft = markNamedPart(makeMesh(`cart_draft_shaft_${tag}`, shaftGeo, matWoodDark));
        animGroup.add(shaft);

        const tipCap = makeMesh(
            `shaft_iron_tip_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.10 * S, 0.012 * S, 1, 2.5)),
            matIron
        );
        tipCap.position.set(tipX, L.deckY + 0.07 * S, L.frontZ + L.shaftLen - 0.03 * S);
        animGroup.add(tipCap);
    }

    const singletree = makeMesh(
        'cart_singletree_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.72, 0.065 * S, 0.08 * S, 0.014 * S, 2, smoothVal)),
        matWood
    );
    singletree.position.set(0, L.deckY - 0.02 * S, L.frontZ + L.shaftLen * 0.34);
    animGroup.add(singletree);

    const hitchRingGeo = makeTaperedTube(
        [
            [0, 0.042 * S, 0],
            [0.042 * S, 0, 0],
            [0, -0.042 * S, 0],
            [-0.042 * S, 0, 0]
        ],
        0.012 * S,
        12,
        6,
        { closed: true }
    );
    const hitchRing = makeMesh('cart_hitch_ring', hitchRingGeo, matIron);
    hitchRing.position.set(0, L.deckY - 0.02 * S, L.frontZ + L.shaftLen * 0.34 + 0.055 * S);
    hitchRing.rotation.x = Math.PI * 0.35;
    animGroup.add(hitchRing);
    hitchRingGeo.dispose();

    // ---- 3. Flared Slatted Side Rails, Front Headboard, Driver Bench & Rear Tailgate ----
    const stakeCount = Math.max(4, Math.round(bedLength * 2.2));
    const sideFlareRad = 0.14;
    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.railH + 0.06 * S, 0.062 * S, 0.012 * S, 1, smoothVal));
    const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.085 * S, 0.082 * S, 0.01 * S, 1, 2.5));
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.095 * S, L.bedD + 0.04 * S, 0.008 * S, 1, smoothVal));
    const railMidY = [0.15 * S, 0.33 * S, 0.51 * S];

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideGroup = markNamedPart(makeGroup(`cart_side_rail_${tag}`));
        sideGroup.position.set(sx * (L.bedW * 0.5 - 0.02 * S), L.deckY + L.deckThick - 0.01 * S, 0);
        sideGroup.rotation.z = -sx * sideFlareRad;
        cartBodyGroup.add(sideGroup);

        for (let k = 0; k < stakeCount; k++) {
            const zPos = L.rearZ + 0.09 * S + (k / (stakeCount - 1)) * (L.bedD - 0.18 * S);
            const st = makeMesh(`side_stake_${tag}_${k + 1}`, stakeGeo, matWoodDark);
            st.position.set(0, L.railH * 0.5, zPos);
            const pk = makeMesh(`stake_pocket_${tag}_${k + 1}`, pocketGeo, matIron);
            pk.position.set(0, 0.04 * S, zPos);
            sideGroup.add(st, pk);
        }

        for (const [ri, ry] of railMidY.entries()) {
            const slat = makeMesh(`side_slat_${tag}_${ri + 1}`, sideRailGeo, matWood);
            slat.position.set(sx * 0.038 * S, ry, 0);
            sideGroup.add(slat);
        }
    }
    stakeGeo.dispose();
    pocketGeo.dispose();
    sideRailGeo.dispose();

    // Front headboard & driver bench
    const frontBoard = markNamedPart(makeMesh(
        'cart_front_headboard',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.04 * S, L.railH * 0.92, 0.075 * S, 0.014 * S, 2, smoothVal)),
        matWood
    ));
    frontBoard.position.set(0, L.deckY + L.deckThick + L.railH * 0.45, L.frontZ - 0.02 * S);
    cartBodyGroup.add(frontBoard);

    const benchPlank = markNamedPart(makeMesh(
        'cart_driver_bench',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.14 * S, 0.065 * S, 0.30 * S, 0.016 * S, 2, smoothVal)),
        matWoodDark
    ));
    benchPlank.position.set(0, L.benchY, L.frontZ - 0.14 * S);
    cartBodyGroup.add(benchPlank);

    // Rear tailgate with iron strap hinges & brass rivets (Back-3/4 visual anchor)
    const rearGate = markNamedPart(makeMesh(
        'cart_rear_tailgate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.04 * S, L.railH * 0.86, 0.072 * S, 0.014 * S, 2, smoothVal)),
        matWood
    ));
    rearGate.position.set(0, L.deckY + L.deckThick + L.railH * 0.42, L.rearZ + 0.02 * S);
    cartBodyGroup.add(rearGate);

    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.railH * 0.72, 0.024 * S, 0.006 * S, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hx = sx * (L.bedW * 0.34);
        const hBar = makeMesh(`rear_hinge_strap_${tag}`, hingeGeo, matIron);
        hBar.position.set(hx, L.deckY + L.deckThick + L.railH * 0.40, L.rearZ - 0.026 * S);
        cartBodyGroup.add(hBar);

        for (const [ri, dy] of [-0.14 * S, 0, 0.14 * S].entries()) {
            const rv = makeMesh(`rear_rivet_${tag}_${ri + 1}`, rivetGeo, matBrass);
            rv.position.set(hx, L.deckY + L.deckThick + L.railH * 0.40 + dy, L.rearZ - 0.038 * S);
            cartBodyGroup.add(rv);
        }

        // Corner iron bracket & tailgate latch chain
        makeStrutBetween(
            `tailgate_chain_${tag}`,
            [sx * (L.bedW * 0.5 + 0.05 * S), L.deckY + L.deckThick + L.railH * 0.80, L.rearZ + 0.14 * S],
            [sx * (L.bedW * 0.48), L.deckY + L.deckThick + L.railH * 0.72, L.rearZ - 0.02 * S],
            0.012 * S,
            matIron,
            { parent: cartBodyGroup, embed: 0.014 * S, radialSeg: 6 }
        );
    }
    hingeGeo.dispose();
    rivetGeo.dispose();

    // 512px Medieval Guild / Harvest Heraldry Decals (front headboard + rear tailgate)
    const crestMat = makeCanvasDecal('mat_cart_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.woodDark,
            primaryColor: '#E6B84C',
            accentColor: pal.crestAccent
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });

    mountSurfaceDecal('cart_front_crest', frontBoard, crestMat, [0.34 * S, 0.34 * S], {
        face: '+z',
        surfaceOffset: 0.006 * S,
        parent: cartBodyGroup
    });
    mountSurfaceDecal('cart_rear_crest', rearGate, crestMat, [0.32 * S, 0.32 * S], {
        face: '-z',
        surfaceOffset: 0.006 * S,
        parent: cartBodyGroup
    });

    // ---- 4. Sculpted Hay Load & Braided Rope Lashings ----
    let topStackY = L.deckY + L.deckThick + 0.04 * S;
    if (hayLoadTier !== 'empty_bed') {
        const hayGroup = markNamedPart(makeGroup('cart_hay_load'));
        cartBodyGroup.add(hayGroup);

        const baleW = 0.52 * S;
        const baleH = 0.34 * S;
        const baleD = Math.min(0.68 * S, (L.bedD - 0.56 * S) * 0.52);
        const baleGeo = makeRoundedBox(baleW, baleH, baleD, 0.08 * S, 2, 2.15);

        const twineLoopPts = (bw, bh) => [
            [-bw * 0.505, -bh * 0.49, 0],
            [bw * 0.505, -bh * 0.49, 0],
            [bw * 0.505, bh * 0.49, 0],
            [-bw * 0.505, bh * 0.49, 0]
        ];
        const twineGeo = makeTaperedTube(twineLoopPts(baleW, baleH), 0.011 * S, 16, 6, { closed: true });

        const baseDeckTop = L.deckY + L.deckThick;
        const zBackRow = L.rearZ + 0.14 * S + baleD * 0.5;
        const zFrontRow = zBackRow + baleD + 0.03 * S;

        // Tier 1: 4 base hay bales
        const tier1Coords = [
            [-baleW * 0.52, baseDeckTop + baleH * 0.48, zBackRow, 0.04],
            [baleW * 0.52, baseDeckTop + baleH * 0.48, zBackRow, -0.05],
            [-baleW * 0.52, baseDeckTop + baleH * 0.48, zFrontRow, -0.03],
            [baleW * 0.52, baseDeckTop + baleH * 0.48, zFrontRow, 0.05]
        ];
        for (const [bi, [bx, by, bz, yaw]] of tier1Coords.entries()) {
            const bale = makeMesh(`hay_bale_t1_${bi + 1}`, baleGeo, bi % 2 === 0 ? matHay : matHayShade);
            bale.position.set(bx, by, bz);
            bale.rotation.set((rand() - 0.5) * 0.04, yaw, (rand() - 0.5) * 0.04);
            hayGroup.add(bale);
            for (const tz of [-baleD * 0.25, baleD * 0.25]) {
                const tw = makeMesh(`hay_twine_t1_${bi + 1}_${tz > 0 ? 'f' : 'b'}`, twineGeo, matRope);
                tw.position.set(0, 0, tz);
                bale.add(tw);
            }
        }
        topStackY = baseDeckTop + baleH;

        if (hayLoadTier === 'full_stack') {
            // Tier 2: 2 angled upper bales
            const tier2Y = baseDeckTop + baleH * 1.40;
            const tier2ZMid = (zBackRow + zFrontRow) * 0.5;
            for (const [ui, [bx, bz, yaw]] of [
                [-baleW * 0.44, tier2ZMid - 0.04 * S, 0.09],
                [baleW * 0.44, tier2ZMid + 0.05 * S, -0.08]
            ].entries()) {
                const bale = makeMesh(`hay_bale_t2_${ui + 1}`, baleGeo, ui === 0 ? matHayShade : matHay);
                bale.position.set(bx, tier2Y, bz);
                bale.rotation.set((rand() - 0.5) * 0.05, yaw, (rand() - 0.5) * 0.05);
                hayGroup.add(bale);
                const tw = makeMesh(`hay_twine_t2_${ui + 1}`, twineGeo, matRope);
                bale.add(tw);
            }

            // Tier 3: Organic golden hay crown tufts (soft vinyl silhouette)
            const crownY = baseDeckTop + baleH * 1.98;
            const tuftSpecs = [
                [0, crownY, tier2ZMid, 0.42 * S, 1.32, 0.72, 1.48],
                [-0.24 * S, crownY - 0.08 * S, zBackRow + 0.06 * S, 0.28 * S, 1.18, 0.74, 1.15],
                [0.26 * S, crownY - 0.09 * S, zFrontRow - 0.06 * S, 0.27 * S, 1.15, 0.70, 1.12]
            ];
            for (const [ti, [tx, ty, tz, rad, sx, sy, sz]] of tuftSpecs.entries()) {
                const tuftGeo = makeSmoothBlob(rad, {
                    wSeg: 12,
                    hSeg: 9,
                    amp: 0.10,
                    scaleX: sx,
                    scaleY: sy,
                    scaleZ: sz,
                    seed: 21 + ti * 13
                });
                const tuft = makeMesh(`hay_crown_tuft_${ti + 1}`, tuftGeo, ti === 0 ? matHay : matHayShade);
                tuft.position.set(tx, ty, tz);
                hayGroup.add(tuft);
            }
            topStackY = crownY + 0.28 * S;

            // Twin rope lashings draped over the full hay stack and anchored into side rails
            const railAnchorX = L.bedW * 0.5 + 0.04 * S;
            const railAnchorY = L.deckY + L.deckThick + 0.34 * S;
            for (const [li, lz] of [zBackRow + 0.06 * S, zFrontRow - 0.06 * S].entries()) {
                const ropePts = [
                    [-railAnchorX, railAnchorY, lz],
                    [-L.bedW * 0.42, crownY - 0.02 * S, lz],
                    [0, crownY + 0.30 * S, lz],
                    [L.bedW * 0.42, crownY - 0.02 * S, lz],
                    [railAnchorX, railAnchorY, lz]
                ];
                const lashGeo = makeTaperedTube(ropePts, 0.017 * S, 18, 7, { profile: 'round', capEnds: true });
                const lash = makeMesh(`hay_rope_lashing_${li + 1}`, lashGeo, matRope);
                hayGroup.add(lash);
            }
        }

        baleGeo.dispose();
        twineGeo.dispose();
    }

    // ---- 5. Hero Asymmetry: Front-Left Brass Farm Lantern + Rear-Right Pitchfork & Burlap Sack ----
    if (hasLanternAndTools) {
        // Front-left wrought-iron lantern crane + suspended brass lantern
        const postX = L.bedW * 0.5 + 0.06 * S;
        const postZ = L.frontZ - 0.04 * S;
        const postBaseY = L.deckY + L.deckThick + L.railH * 0.55;
        const hookTopY = postBaseY + 0.66 * S;
        const lanternX = postX + 0.20 * S;
        const lanternZ = postZ + 0.14 * S;

        const cranePts = [
            [postX - 0.04 * S, postBaseY - 0.06 * S, postZ],
            [postX + 0.02 * S, postBaseY + 0.34 * S, postZ + 0.02 * S],
            [postX + 0.08 * S, hookTopY, postZ + 0.07 * S],
            [lanternX, hookTopY - 0.04 * S, lanternZ]
        ];
        const craneGeo = makeTaperedTube(cranePts, [0.022 * S, 0.019 * S, 0.016 * S, 0.014 * S], 14, 8, { capEnds: true });
        const crane = markNamedPart(makeMesh('cart_lantern_crane', craneGeo, matIron));
        cartBodyGroup.add(crane);

        const lanternGroup = markNamedPart(makeGroup('cart_brass_lantern'));
        lanternGroup.position.set(lanternX, hookTopY - 0.24 * S, lanternZ);
        cartBodyGroup.add(lanternGroup);

        makeStrutBetween(
            'lantern_hang_link',
            [lanternX, hookTopY - 0.04 * S, lanternZ],
            [lanternX, hookTopY - 0.12 * S, lanternZ],
            0.010 * S,
            matIron,
            { parent: cartBodyGroup, embed: 0.012 * S, radialSeg: 6 }
        );

        const lCapGeo = makeLatheProfile([
            [0, 0.08 * S],
            [0.095 * S, 0.08 * S],
            [0.085 * S, 0.12 * S],
            [0.032 * S, 0.155 * S],
            [0, 0.165 * S]
        ], 12);
        const lBaseGeo = makeLatheProfile([
            [0, -0.11 * S],
            [0.085 * S, -0.11 * S],
            [0.092 * S, -0.075 * S],
            [0, -0.075 * S]
        ], 12);
        const lGlassGeo = makeLatheProfile([
            [0, -0.075 * S],
            [0.068 * S, -0.075 * S],
            [0.074 * S, 0.0],
            [0.068 * S, 0.08 * S],
            [0, 0.08 * S]
        ], 12);
        const lCoreGeo = makeLatheProfile([
            [0, -0.055 * S],
            [0.034 * S, -0.04 * S],
            [0.038 * S, 0.01 * S],
            [0.018 * S, 0.052 * S],
            [0, 0.062 * S]
        ], 10);

        lanternGroup.add(
            makeMesh('lantern_cap', lCapGeo, matBrass),
            makeMesh('lantern_base', lBaseGeo, matBrass),
            makeMesh('lantern_glass', lGlassGeo, matGlass, false),
            makeMesh('lantern_flame_core', lCoreGeo, matGlow, false)
        );
        for (let k = 0; k < 4; k++) {
            const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            makeStrutBetween(
                `lantern_cage_${k + 1}`,
                [Math.cos(a) * 0.078 * S, -0.08 * S, Math.sin(a) * 0.078 * S],
                [Math.cos(a) * 0.078 * S, 0.085 * S, Math.sin(a) * 0.078 * S],
                0.008 * S,
                matBrass,
                { parent: lanternGroup, embed: 0.01 * S, radialSeg: 6 }
            );
        }

        // Rear-right medieval pitchfork resting against the cart rail/hay
        const forkGroup = markNamedPart(makeGroup('cart_pitchfork'));
        forkGroup.position.set(-L.bedW * 0.42, L.deckY + L.deckThick + 0.16 * S, L.rearZ + 0.18 * S);
        forkGroup.rotation.set(-0.34, 0.18, 0.22);
        cartBodyGroup.add(forkGroup);

        const handlePts = [
            [0, -0.18 * S, 0],
            [0, 0.45 * S, 0.01 * S],
            [0, 1.08 * S, 0]
        ];
        const handleGeo = makeTaperedTube(handlePts, [0.020 * S, 0.022 * S, 0.024 * S], 10, 8, { capEnds: true });
        forkGroup.add(makeMesh('pitchfork_handle', handleGeo, matWood));

        const forkCollar = makeMesh(
            'pitchfork_collar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.09 * S, 0.065 * S, 0.012 * S, 1, 2.5)),
            matIron
        );
        forkCollar.position.set(0, 1.08 * S, 0);
        forkGroup.add(forkCollar);

        const forkCross = makeMesh(
            'pitchfork_crossbar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.5)),
            matIron
        );
        forkCross.position.set(0, 1.13 * S, 0);
        forkGroup.add(forkCross);

        for (const [ti, tx] of [-0.105 * S, 0, 0.105 * S].entries()) {
            const tinePts = [
                [tx, 1.12 * S, 0],
                [tx, 1.28 * S, 0.03 * S],
                [tx * 0.94, 1.44 * S, 0.08 * S]
            ];
            const tineGeo = makeTaperedTube(tinePts, [0.012 * S, 0.009 * S, 0.003 * S], 8, 6, { capEnds: true });
            forkGroup.add(makeMesh(`pitchfork_tine_${ti + 1}`, tineGeo, matIron));
        }

        // Plump tied burlap grain sack tucked at rear-right corner
        const sackX = -L.bedW * 0.25;
        const sackZ = L.rearZ + 0.26 * S;
        const sackY = hayLoadTier === 'empty_bed' ? L.deckY + L.deckThick + 0.18 * S : L.deckY + L.deckThick + 0.46 * S;
        const sackBody = markNamedPart(makeMesh(
            'cart_burlap_sack',
            makeSmoothBlob(0.21 * S, { wSeg: 12, hSeg: 9, amp: 0.08, scaleX: 1.05, scaleY: 1.18, scaleZ: 0.96, seed: 77 }),
            matBurlap
        ));
        sackBody.position.set(sackX, sackY, sackZ);
        sackBody.rotation.set(0.14, 0.35, -0.18);
        cartBodyGroup.add(sackBody);

        const sackTie = makeMesh(
            'burlap_sack_tie',
            makeTaperedTube(
                [
                    [0.062 * S, 0, 0],
                    [0, 0, 0.062 * S],
                    [-0.062 * S, 0, 0],
                    [0, 0, -0.062 * S]
                ],
                0.014 * S,
                12,
                6,
                { closed: true }
            ),
            matRope
        );
        sackTie.position.set(0, 0.20 * S, 0);
        sackBody.add(sackTie);

        const sackCrown = makeMesh(
            'burlap_sack_frill',
            makeLatheProfile([
                [0, 0],
                [0.055 * S, 0.01 * S],
                [0.092 * S, 0.085 * S],
                [0.065 * S, 0.095 * S],
                [0, 0.05 * S]
            ], 10),
            matBurlap
        );
        sackCrown.position.set(0, 0.20 * S, 0);
        sackBody.add(sackCrown);
    }

    // ---- 6. Strongly-Bound Sockets & Analytical Physics Colliders ----
    addSocket('driver_seat', animGroup, [0, L.benchY + 0.04 * S, L.frontZ - 0.14 * S], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider']
    });
    addSocket('reins_anchor', animGroup, [0, L.deckY + 0.04 * S, L.frontZ + L.shaftLen * 0.72], [0, 0, 0], {
        accepts: ['reins_anchor']
    });
    addSocket('top_stack', animGroup, [0, topStackY, -0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('cargo_slot_1', animGroup, [L.bedW * 0.24, L.deckY + L.deckThick + 0.04 * S, L.rearZ + 0.30 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'tool']
    });

    addAutoCollider(cartBodyGroup, {
        name: 'col_hay_cart_body',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });
    addCollider({
        name: 'col_hay_cart_shafts',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckY + 0.01 * S, L.frontZ + L.shaftLen * 0.5],
        halfExtents: [L.bedW * 0.38, 0.12 * S, L.shaftLen * 0.5],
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