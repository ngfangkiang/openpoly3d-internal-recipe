// Asset: gunpowder_supply_wagon | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Hero Historical Ordnance Supply Wagon (16A wheeled_vehicle)
// Features: 4-wheel steer/roll rig, articulated tailgate, optional canvas canopy, lashed powder kegs, asymmetric lantern & spare wheel.

export const meta = {
    id: 'gunpowder_supply_wagon',
    name: 'Gunpowder Supply Wagon',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.35,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'openable_tailgate', 'cargo_transport'],
    sceneTags: ['vehicle', 'wagon', 'ordnance', 'gunpowder', 'supply', 'historical', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'imperial_oak',
            options: ['imperial_oak', 'frontier_cedar', 'siege_ironwood']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        wagonLength: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Ordnance Covered',
            values: { colorway: 'imperial_oak', accentColor: '', wagonLength: 3.0, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Caisson',
            values: { colorway: 'frontier_cedar', accentColor: '', wagonLength: 2.6, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Supply Open Gate',
            values: { colorway: 'imperial_oak', accentColor: '', wagonLength: 3.4, hasCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Siege Convoy',
            values: { colorway: 'siege_ironwood', accentColor: '#FF9E2C', wagonLength: 3.0, hasCanopy: true, openAmount: 0.2, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Munitions Unloading',
            values: { colorway: 'frontier_cedar', accentColor: '#C93B4B', wagonLength: 3.2, hasCanopy: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'field_artillery_cannon',
        'fortified_munitions_depot',
        'powder_keg_crate_stack',
        'cobblestone_supply_road'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_oak', 'frontier_cedar', 'siege_ironwood'], 'imperial_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wagonLength = clamp(options.wagonLength, 2.6, 3.4, 3.0);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wagonLength, hasCanopy, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        imperial_oak: {
            woodMain: '#8F5E34',
            woodDark: '#5A381D',
            kegWood: '#7A4C28',
            iron: '#363C44',
            brass: '#D4A24C',
            canvas: '#E7DCC4',
            leather: '#5E3920',
            accent: '#C93B4B',
            glow: '#FF9E2C'
        },
        frontier_cedar: {
            woodMain: '#A66A3C',
            woodDark: '#6B3F20',
            kegWood: '#87512A',
            iron: '#3E4249',
            brass: '#CFA049',
            canvas: '#EFE6D2',
            leather: '#6B4226',
            accent: '#B8333E',
            glow: '#FFAE42'
        },
        siege_ironwood: {
            woodMain: '#5C4A3D',
            woodDark: '#3A2E26',
            kegWood: '#4E3B2E',
            iron: '#2C3138',
            brass: '#C69545',
            canvas: '#C5BDAC',
            leather: '#452D1D',
            accent: '#D94B38',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_oak;
    const bannerHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedLen = wagonLength * S;
    const bedW = 1.56 * S;
    const rWheel = 0.50 * S;
    const tireW = 0.13 * S;
    const railY = rWheel + 0.18 * S;
    const bedY = railY + 0.12 * S;
    const deckThick = 0.085 * S;
    const bedTopY = bedY + deckThick * 0.5;
    const sideWallH = 0.56 * S;
    const wallTopY = bedTopY + sideWallH;

    const L = strictLayout({
        S,
        bedLen,
        bedW,
        rWheel,
        tireW,
        railY,
        bedY,
        deckThick,
        bedTopY,
        sideWallH,
        wallTopY,
        frontAxleZ: bedLen * 0.30,
        rearAxleZ: -bedLen * 0.30,
        trackHalfW: bedW * 0.5 + 0.21 * S,
        cargoFrontZ: bedLen * 0.24,
        cargoRearZ: -bedLen * 0.45,
        canopyArchH: 0.82 * S,
        hasCanopy,
        openAmount
    });

    const matWood = makeMat('mat_wagon_wood', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_wagon_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matKegWood = makeMat('mat_keg_wood', 'wood_natural', {
        color: pal.kegWood, roughness: 0.70, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_wagon_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_wagon_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCanvas = makeMat('mat_wagon_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_wagon_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.64, metalness: 0.04, microKind: 'leather'
    });
    const matRope = makeMat('mat_wagon_rope', 'secondary_trim', {
        color: '#C7A977', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBanner = makeMat('mat_wagon_banner', 'cloth_accent', {
        color: bannerHex, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x'
    });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_wheel_hub', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#F5E4B8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.48,
        side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_flame', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const matSidePlacard = makeCanvasDecal('mat_decal_side_placard', (ctx, w, h) => {
        ctx.fillStyle = '#2B221C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(24, 24, w - 48, 44);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ORDNANCE · BLACK POWDER', w * 0.5, 46, w - 64);
        ctx.fillStyle = '#E8C678';
        ctx.font = 'bold 42px serif';
        ctx.fillText('DANGER · NO SPARKS', w * 0.5, h * 0.64, w - 64);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('BATTALION SUPPLY NO. 07', w * 0.5, h * 0.86, w - 64);
    }, { width: 512, height: 192, roughness: 0.72, metalness: 0.04, transparent: false });

    const matRearPlacard = makeCanvasDecal('mat_decal_rear_placard', (ctx, w, h) => {
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POWDER WAGON', w * 0.5, h * 0.36, w - 56);
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('KEEP CLEAR · FLAMMABLE', w * 0.5, h * 0.70, w - 56);
    }, { width: 512, height: 192, roughness: 0.70, metalness: 0.04, transparent: false });

    const matKegStencil = makeCanvasDecal('mat_decal_keg_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('XXX', w * 0.5, h * 0.42, w * 0.65);
        ctx.fillStyle = '#E8C678';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('POWDER', w * 0.5, h * 0.68, w * 0.68);
    }, { width: 256, height: 256, roughness: 0.75, metalness: 0.02, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_oak;
        const bx = rHex(applied.accentColor, p.accent);
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wagon_wood) matByName.mat_wagon_wood.color.set(p.woodMain);
        if (matByName.mat_wagon_wood_dark) matByName.mat_wagon_wood_dark.color.set(p.woodDark);
        if (matByName.mat_keg_wood) matByName.mat_keg_wood.color.set(p.kegWood);
        if (matByName.mat_wagon_iron) matByName.mat_wagon_iron.color.set(p.iron);
        if (matByName.mat_wagon_brass) matByName.mat_wagon_brass.color.set(p.brass);
        if (matByName.mat_wagon_canvas) matByName.mat_wagon_canvas.color.set(p.canvas);
        if (matByName.mat_wagon_leather) matByName.mat_wagon_leather.color.set(p.leather);
        if (matByName.mat_wagon_banner) matByName.mat_wagon_banner.color.set(bx);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.woodMain);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
        if (matByName.mat_wheel_hub) matByName.mat_wheel_hub.color.set(p.brass);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(gx);
            setDayEmissive(matByName.mat_lantern_flame, gx, 0.28);
            setNightEmissive(matByName.mat_lantern_flame, gx, 1.85);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Undercarriage Rails, Bolsters, Leaf Springs, Axles & Draft Hitch
    const railX = L.bedW * 0.34;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`chassis_rail_${tag}`, bakeConvexEdgeHighlight(
            makeRoundedBox(0.11 * S, 0.12 * S, L.bedLen * 0.94, 0.018 * S, 2, 2.5)
        ), matWoodDark);
        rail.position.set(sgn * railX, L.railY, 0);
        chassisPivot.add(rail);
    }

    for (const [bTag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        const bolster = makeMesh(`bolster_beam_${bTag}`, bakeConvexEdgeHighlight(
            makeRoundedBox(L.bedW * 0.88, 0.11 * S, 0.16 * S, 0.018 * S, 2, 2.5)
        ), matWoodDark);
        bolster.position.set(0, L.railY + 0.03 * S, zPos);
        chassisPivot.add(bolster);

        makeStrutBetween(`axle_shaft_${bTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matIron, {
            embed: 0.035 * S, parent: chassisPivot
        });

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const springPts = [
                [sgn * railX, L.railY - 0.02 * S, zPos - 0.30 * S],
                [sgn * railX, L.rWheel + 0.035 * S, zPos],
                [sgn * railX, L.railY - 0.02 * S, zPos + 0.30 * S]
            ];
            const springGeo = makeTaperedTube(springPts, 0.034 * S, 10, 6, { profile: 'strap', aspect: 0.55, normalHint: [0, 1, 0] });
            chassisPivot.add(makeMesh(`leaf_spring_${bTag}${sideTag}`, springGeo, matIron));
            springGeo.dispose();

            const clampBox = makeMesh(`spring_clamp_${bTag}${sideTag}`, makeRoundedBox(0.08 * S, 0.11 * S, 0.08 * S, 0.012 * S, 1, 2.5), matIron);
            clampBox.position.set(sgn * railX, L.rWheel + 0.035 * S, zPos);
            chassisPivot.add(clampBox);
        }
    }

    const hitchEndZ = L.bedLen * 0.5 + 0.92 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `draft_pole_${tag}`,
            [sgn * 0.34 * S, L.railY, L.bedLen * 0.38],
            [sgn * 0.24 * S, L.railY - 0.04 * S, hitchEndZ],
            [0.042 * S, 0.032 * S],
            matWoodDark,
            { embed: 0.04 * S, parent: chassisPivot }
        );
        const hitchRing = makeMesh(`hitch_ring_${tag}`, new THREE.TorusGeometry(0.042 * S, 0.011 * S, 6, 12), matIron);
        hitchRing.rotation.y = Math.PI * 0.5;
        hitchRing.position.set(sgn * 0.24 * S, L.railY - 0.04 * S, hitchEndZ + 0.02 * S);
        chassisPivot.add(hitchRing);
    }
    const evener = makeMesh('draft_evener_bar', bakeConvexEdgeHighlight(
        makeRoundedBox(0.92 * S, 0.065 * S, 0.075 * S, 0.014 * S, 2, 2.5)
    ), matWood);
    evener.position.set(0, L.railY - 0.01 * S, L.bedLen * 0.5 + 0.24 * S);
    const towHook = makeMesh('rear_tow_pintle', new THREE.TorusGeometry(0.055 * S, 0.014 * S, 6, 12), matIron);
    towHook.rotation.x = Math.PI * 0.5;
    towHook.position.set(0, L.railY, -L.bedLen * 0.5 - 0.03 * S);
    chassisPivot.add(evener, towHook);

    // 2. Wagon Bed, Sideboards, Stakes, Iron Straps & Driver's Bench
    const deck = markNamedPart(makeMesh('wagon_bed_deck', bakeConvexEdgeHighlight(
        makeRoundedBox(L.bedW, L.deckThick, L.bedLen, 0.018 * S, 2, 2.4)
    ), matWood));
    deck.position.set(0, L.bedY, 0);
    chassisPivot.add(deck);

    const wallThick = 0.075 * S;
    const cargoLen = L.cargoFrontZ - L.cargoRearZ;
    const cargoMidZ = (L.cargoFrontZ + L.cargoRearZ) * 0.5;
    const sideWallMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sw = makeMesh(`side_wall_${tag}`, bakeConvexEdgeHighlight(
            makeRoundedBox(wallThick, L.sideWallH, L.bedLen * 0.96, 0.016 * S, 2, 2.4)
        ), matWood);
        sw.position.set(sgn * (L.bedW * 0.5 - wallThick * 0.5), L.bedTopY + L.sideWallH * 0.5 - 0.012 * S, 0);
        chassisPivot.add(sw);
        sideWallMeshes[tag] = sw;

        const topCap = makeMesh(`side_rail_cap_${tag}`, bakeConvexEdgeHighlight(
            makeRoundedBox(wallThick + 0.022 * S, 0.055 * S, L.bedLen * 0.98, 0.012 * S, 2, 2.5)
        ), matWoodDark);
        topCap.position.set(sgn * (L.bedW * 0.5 - wallThick * 0.5), L.wallTopY, 0);
        chassisPivot.add(topCap);

        const ironStrap = makeMesh(`side_iron_strap_${tag}`, makeRoundedBox(0.016 * S, 0.048 * S, L.bedLen * 0.94, 0.005 * S, 1, 2.6), matIron);
        ironStrap.position.set(sgn * (L.bedW * 0.5 + 0.004 * S), L.bedTopY + L.sideWallH * 0.16, 0);
        chassisPivot.add(ironStrap);

        for (let i = 0; i < 4; i++) {
            const zStake = -L.bedLen * 0.44 + (L.bedLen * 0.88 * i) / 3;
            const stake = makeMesh(`side_stake_${tag}_${i}`, makeRoundedBox(0.052 * S, L.sideWallH + 0.06 * S, 0.068 * S, 0.010 * S, 1, 2.4), matWoodDark);
            stake.position.set(sgn * (L.bedW * 0.5 + 0.016 * S), L.bedTopY + L.sideWallH * 0.46, zStake);
            chassisPivot.add(stake);

            const cornerStrap = makeMesh(`stake_bracket_${tag}_${i}`, makeRoundedBox(0.064 * S, 0.055 * S, 0.082 * S, 0.008 * S, 1, 2.5), matIron);
            cornerStrap.position.set(sgn * (L.bedW * 0.5 + 0.018 * S), L.bedY + 0.02 * S, zStake);
            chassisPivot.add(cornerStrap);
        }
    }

    mountSurfaceDecal('decal_placard_l', sideWallMeshes.l, matSidePlacard, [0.96 * S, 0.34 * S], {
        face: '+x', surfaceOffset: 0.006 * S, offsetUV: [0.06 * S, 0.04 * S], parent: chassisPivot
    });
    mountSurfaceDecal('decal_placard_r', sideWallMeshes.r, matSidePlacard, [0.96 * S, 0.34 * S], {
        face: '-x', surfaceOffset: 0.006 * S, offsetUV: [-0.06 * S, 0.04 * S], parent: chassisPivot
    });

    const frontBulkhead = makeMesh('front_bulkhead', bakeConvexEdgeHighlight(
        makeRoundedBox(L.bedW - wallThick * 1.4, L.sideWallH * 0.92, wallThick, 0.016 * S, 2, 2.4)
    ), matWood);
    frontBulkhead.position.set(0, L.bedTopY + L.sideWallH * 0.44, L.bedLen * 0.48 - wallThick * 0.5);
    const cargoDivider = makeMesh('cargo_divider_wall', bakeConvexEdgeHighlight(
        makeRoundedBox(L.bedW - wallThick * 1.6, L.sideWallH * 0.82, 0.065 * S, 0.014 * S, 2, 2.4)
    ), matWoodDark);
    cargoDivider.position.set(0, L.bedTopY + L.sideWallH * 0.40, L.cargoFrontZ + 0.04 * S);
    const footboard = makeMesh('driver_footboard', bakeConvexEdgeHighlight(
        makeRoundedBox(L.bedW * 0.86, 0.055 * S, 0.30 * S, 0.012 * S, 2, 2.4)
    ), matWoodDark);
    footboard.rotation.x = -0.32;
    footboard.position.set(0, L.bedTopY + 0.09 * S, L.bedLen * 0.5 + 0.10 * S);

    const benchZ = L.cargoFrontZ + 0.34 * S;
    const benchY = L.wallTopY - 0.04 * S;
    const driverBench = makeMesh('driver_bench', bakeConvexEdgeHighlight(
        makeRoundedBox(L.bedW - 0.06 * S, 0.075 * S, 0.42 * S, 0.016 * S, 2, 2.4)
    ), matWood);
    driverBench.position.set(0, benchY, benchZ);
    const seatCushion = makeMesh('driver_cushion', bakeConvexEdgeHighlight(
        makeRoundedBox(L.bedW * 0.72, 0.085 * S, 0.34 * S, 0.028 * S, 2, 2.2)
    ), matLeather);
    seatCushion.position.set(0, benchY + 0.065 * S, benchZ);
    const backrest = makeMesh('driver_backrest', bakeConvexEdgeHighlight(
        makeRoundedBox(L.bedW * 0.78, 0.14 * S, 0.055 * S, 0.016 * S, 2, 2.4)
    ), matWoodDark);
    backrest.position.set(0, benchY + 0.28 * S, benchZ - 0.18 * S);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `backrest_post_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * L.bedW * 0.32, benchY, benchZ - 0.17 * S],
            [sgn * L.bedW * 0.32, benchY + 0.28 * S, benchZ - 0.18 * S],
            0.018 * S,
            matIron,
            { embed: 0.02 * S, parent: chassisPivot }
        );
    }
    chassisPivot.add(frontBulkhead, cargoDivider, footboard, driverBench, seatCushion, backrest);

    // 3. Articulated Rear Tailgate (tailgate_pivot -> tailgate_offset)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedTopY, -L.bedLen * 0.48], {
        role: 'tailgate_hinge',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 105] },
        defaultOpenRatio: openAmount
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', {
        rot: [openAmount * 1.62, 0, 0]
    });
    const tailgatePanel = makeMesh('tailgate_panel', bakeConvexEdgeHighlight(
        makeRoundedBox(L.bedW - wallThick * 2.1, L.sideWallH * 0.94, 0.068 * S, 0.014 * S, 2, 2.4)
    ), matWood);
    tailgatePanel.position.set(0, L.sideWallH * 0.47, 0);
    tailgateOffset.add(tailgatePanel);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeStrap = makeMesh(`tailgate_hinge_${tag}`, makeRoundedBox(0.065 * S, L.sideWallH * 0.78, 0.088 * S, 0.008 * S, 1, 2.5), matIron);
        hingeStrap.position.set(sgn * (L.bedW * 0.32), L.sideWallH * 0.38, -0.006 * S);
        const hasp = makeMesh(`tailgate_hasp_${tag}`, makeRoundedBox(0.055 * S, 0.085 * S, 0.055 * S, 0.010 * S, 1, 2.5), matBrass);
        hasp.position.set(sgn * (L.bedW * 0.42), L.sideWallH * 0.84, -0.032 * S);
        tailgateOffset.add(hingeStrap, hasp);
    }
    mountSurfaceDecal('decal_rear_placard', tailgatePanel, matRearPlacard, [0.76 * S, 0.28 * S], {
        face: '-z', surfaceOffset: 0.005 * S, offsetUV: [0, 0.02 * S], parent: tailgateOffset
    });

    // 4. Sculpted Gunpowder Kegs, Munitions Crate & Lashing Straps
    const kegH = 0.58 * S;
    const rKegEnd = 0.185 * S;
    const rKegMid = 0.235 * S;
    const kegProfile = [
        [0, 0],
        [rKegEnd, 0],
        [rKegEnd + 0.008 * S, 0.02 * S],
        [rKegMid * 0.94, kegH * 0.22],
        [rKegMid, kegH * 0.50],
        [rKegMid * 0.94, kegH * 0.78],
        [rKegEnd + 0.008 * S, kegH - 0.02 * S],
        [rKegEnd, kegH],
        [rKegEnd * 0.86, kegH],
        [rKegEnd * 0.86, kegH - 0.018 * S],
        [0, kegH - 0.018 * S]
    ];
    const kegGeo = makeLatheProfile(kegProfile, 14);
    const hoopGeo = new THREE.TorusGeometry(rKegMid * 0.955, 0.015 * S, 6, 14);
    hoopGeo.rotateX(Math.PI * 0.5);

    const kegPositions = [
        [-0.32 * S, cargoMidZ + cargoLen * 0.24],
        [0.32 * S, cargoMidZ + cargoLen * 0.24],
        [-0.32 * S, cargoMidZ - cargoLen * 0.04],
        [0.32 * S, cargoMidZ - cargoLen * 0.04],
        [-0.28 * S, cargoMidZ - cargoLen * 0.30]
    ];
    kegPositions.forEach(([kx, kz], idx) => {
        const kegGroup = new THREE.Group();
        kegGroup.position.set(kx, L.bedTopY - 0.006 * S, kz);
        kegGroup.rotation.y = (rand() - 0.5) * 0.6;
        const kegMesh = makeMesh(`powder_keg_${idx}`, kegGeo, matKegWood);
        kegGroup.add(kegMesh);
        for (const [hIdx, hy] of [kegH * 0.24, kegH * 0.76].entries()) {
            const hoop = makeMesh(`keg_hoop_${idx}_${hIdx}`, hoopGeo, matIron);
            hoop.position.y = hy;
            kegGroup.add(hoop);
        }
        if (idx === 0 || idx === 3) {
            mountSurfaceDecal(`decal_keg_top_${idx}`, kegMesh, matKegStencil, [rKegEnd * 1.48, rKegEnd * 1.48], {
                face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: kegGroup
            });
        }
        chassisPivot.add(kegGroup);
    });
    kegGeo.dispose();
    hoopGeo.dispose();

    const crateW = 0.44 * S;
    const crateH = 0.36 * S;
    const crateD = 0.46 * S;
    const ammoCrate = makeMesh('munitions_crate', bakeConvexEdgeHighlight(
        makeRoundedBox(crateW, crateH, crateD, 0.016 * S, 2, 2.4)
    ), matWoodDark);
    ammoCrate.position.set(0.30 * S, L.bedTopY + crateH * 0.5 - 0.006 * S, cargoMidZ - cargoLen * 0.30);
    ammoCrate.rotation.y = 0.06;
    const crateClasp = makeMesh('crate_brass_clasp', makeRoundedBox(0.08 * S, 0.09 * S, 0.03 * S, 0.008 * S, 1, 2.5), matBrass);
    crateClasp.position.set(0.30 * S, L.bedTopY + crateH * 0.68, cargoMidZ - cargoLen * 0.30 - crateD * 0.5 - 0.006 * S);
    chassisPivot.add(ammoCrate, crateClasp);

    for (const [sIdx, sz] of [cargoMidZ + cargoLen * 0.12, cargoMidZ - cargoLen * 0.18].entries()) {
        const strapPts = [
            [-L.bedW * 0.46, L.wallTopY - 0.02 * S, sz],
            [-L.bedW * 0.30, L.bedTopY + kegH + 0.04 * S, sz],
            [0, L.bedTopY + kegH + 0.06 * S, sz],
            [L.bedW * 0.30, L.bedTopY + kegH + 0.04 * S, sz],
            [L.bedW * 0.46, L.wallTopY - 0.02 * S, sz]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.024 * S, 12, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
        chassisPivot.add(makeMesh(`cargo_lashing_${sIdx}`, strapGeo, matLeather));
        strapGeo.dispose();
    }

    // 5. Optional Arched Canvas Canopy Cover (hasCanopy structure knob)
    if (L.hasCanopy) {
        const canopyFrontZ = L.cargoFrontZ + 0.06 * S;
        const canopyRearZ = -L.bedLen * 0.47;
        const archHalfW = L.bedW * 0.47;
        const archBaseY = L.wallTopY - 0.02 * S;
        const hoopCount = 4;

        for (let i = 0; i < hoopCount; i++) {
            const hz = canopyRearZ + ((canopyFrontZ - canopyRearZ) * i) / (hoopCount - 1);
            const hoopPts = [];
            for (let k = 0; k <= 10; k++) {
                const ang = (Math.PI * k) / 10;
                hoopPts.push([
                    Math.cos(ang) * (archHalfW - 0.015 * S),
                    archBaseY + Math.sin(ang) * (L.canopyArchH - 0.02 * S),
                    hz
                ]);
            }
            const hoopTube = makeTaperedTube(hoopPts, 0.022 * S, 12, 6, { normalHint: [0, 0, 1] });
            chassisPivot.add(makeMesh(`canopy_hoop_${i}`, hoopTube, matWoodDark));
            hoopTube.dispose();
        }

        const ridgePole = makeMesh('canopy_ridge_pole', makeRoundedBox(0.048 * S, 0.048 * S, canopyFrontZ - canopyRearZ + 0.04 * S, 0.010 * S, 1, 2.4), matWoodDark);
        ridgePole.position.set(0, archBaseY + L.canopyArchH - 0.035 * S, (canopyFrontZ + canopyRearZ) * 0.5);
        chassisPivot.add(ridgePole);

        const archOuterR = archHalfW + 0.018 * S;
        const archThick = 0.034 * S;
        const tarpProfile = [];
        const arcSegs = 12;
        for (let k = 0; k <= arcSegs; k++) {
            const ang = (Math.PI * k) / arcSegs;
            tarpProfile.push([Math.cos(ang) * archOuterR, Math.sin(ang) * (L.canopyArchH + 0.015 * S)]);
        }
        for (let k = arcSegs; k >= 0; k--) {
            const ang = (Math.PI * k) / arcSegs;
            tarpProfile.push([Math.cos(ang) * (archOuterR - archThick), Math.sin(ang) * (L.canopyArchH + 0.015 * S - archThick)]);
        }

        const tarpStations = [
            { t: 0.0, profile: tarpProfile, scaleX: 1.0, scaleY: 1.0 },
            { t: 0.17, profile: tarpProfile, scaleX: 0.985, scaleY: 0.965 },
            { t: 0.33, profile: tarpProfile, scaleX: 1.0, scaleY: 1.0 },
            { t: 0.50, profile: tarpProfile, scaleX: 0.985, scaleY: 0.965 },
            { t: 0.67, profile: tarpProfile, scaleX: 1.0, scaleY: 1.0 },
            { t: 0.83, profile: tarpProfile, scaleX: 0.985, scaleY: 0.965 },
            { t: 1.0, profile: tarpProfile, scaleX: 1.0, scaleY: 1.0 }
        ];
        const tarpGeo = makeLoftSurface(
            [[0, archBaseY, canopyRearZ - 0.03 * S], [0, archBaseY, canopyFrontZ + 0.03 * S]],
            tarpStations,
            { tubularSeg: 16, closed: false, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
        );
        chassisPivot.add(markNamedPart(makeMesh('canopy_canvas_tarp', tarpGeo, matCanvas)));
        tarpGeo.dispose();
    }

    // 6. Hero Asymmetry: Left Storm Lantern & Rope Coil | Right Spare Wheel, Brake Lever & Warning Flag
    const lanternAnchor = [L.bedW * 0.5 + 0.14 * S, L.wallTopY + 0.24 * S, L.bedLen * 0.42];
    makeStrutBetween(
        'lantern_iron_bracket',
        [L.bedW * 0.5 - 0.02 * S, L.wallTopY - 0.08 * S, L.bedLen * 0.42],
        lanternAnchor,
        0.016 * S,
        matIron,
        { embed: 0.025 * S, parent: chassisPivot }
    );
    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', chassisPivot, lanternAnchor, {
        role: 'lantern_pendulum',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-20, 20], z: [-18, 18] }
    }));
    const lanternCapGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.072 * S, 0.025 * S], [0.032 * S, 0.075 * S], [0, 0.09 * S]
    ], 10);
    const lanternCap = makeMesh('lantern_brass_cap', lanternCapGeo, matBrass);
    lanternCap.position.y = -0.095 * S;
    const lanternBase = makeMesh('lantern_brass_base', makeRoundedBox(0.11 * S, 0.045 * S, 0.11 * S, 0.014 * S, 1, 2.4), matBrass);
    lanternBase.position.y = -0.245 * S;
    const lanternGlassGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.056 * S, 0.06 * S], [0.050 * S, 0.13 * S], [0, 0.13 * S]], 10);
    const lanternGlass = makeMesh('lantern_glass_globe', lanternGlassGeo, matGlass, false);
    lanternGlass.position.y = -0.225 * S;
    const lanternFlame = makeMesh('lantern_flame_core', new THREE.OctahedronGeometry(0.028 * S, 1), matGlow, false);
    lanternFlame.position.y = -0.165 * S;
    lanternPivot.add(lanternCap, lanternBase, lanternGlass, lanternFlame);
    lanternCapGeo.dispose();
    lanternGlassGeo.dispose();

    const ropeCoil = makeMesh('side_coiled_rope', new THREE.TorusGeometry(0.14 * S, 0.032 * S, 6, 14), matRope);
    ropeCoil.rotation.y = Math.PI * 0.5;
    ropeCoil.position.set(L.bedW * 0.5 + 0.042 * S, L.bedTopY + 0.26 * S, -L.bedLen * 0.34);
    const ropeHook = makeMesh('rope_iron_hook', makeRoundedBox(0.07 * S, 0.035 * S, 0.035 * S, 0.008 * S, 1, 2.4), matIron);
    ropeHook.position.set(L.bedW * 0.5 + 0.02 * S, L.bedTopY + 0.39 * S, -L.bedLen * 0.34);
    chassisPivot.add(ropeCoil, ropeHook);

    // Right-side Hand Brake Lever
    makeStrutBetween(
        'brake_lever_shaft',
        [-L.bedW * 0.5 - 0.02 * S, benchY - 0.12 * S, benchZ + 0.06 * S],
        [-L.bedW * 0.5 - 0.09 * S, benchY + 0.34 * S, benchZ + 0.18 * S],
        0.016 * S,
        matIron,
        { embed: 0.02 * S, parent: chassisPivot }
    );
    const brakeGrip = makeMesh('brake_lever_grip', makeRoundedBox(0.038 * S, 0.09 * S, 0.038 * S, 0.012 * S, 1, 2.4), matLeather);
    brakeGrip.position.set(-L.bedW * 0.5 - 0.095 * S, benchY + 0.36 * S, benchZ + 0.19 * S);
    chassisPivot.add(brakeGrip);

    // Right-side Mounted Spare Wheel
    const spareR = L.rWheel * 0.68;
    const sparePos = [-L.bedW * 0.5 - 0.075 * S, L.bedTopY + 0.32 * S, -L.bedLen * 0.28];
    const spareRim = makeMesh('spare_wheel_rim', new THREE.TorusGeometry(spareR, 0.038 * S, 6, 14), matIron);
    spareRim.rotation.y = Math.PI * 0.5;
    spareRim.position.set(sparePos[0], sparePos[1], sparePos[2]);
    const spareHub = makeMesh('spare_wheel_hub', makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.022 * S, 1, 2.4), matBrass);
    spareHub.position.set(sparePos[0], sparePos[1], sparePos[2]);
    for (let k = 0; k < 3; k++) {
        const sp = makeMesh(`spare_wheel_spoke_${k}`, makeRoundedBox(0.028 * S, spareR * 1.92, 0.036 * S, 0.008 * S, 1, 2.4), matWoodDark);
        sp.position.set(sparePos[0], sparePos[1], sparePos[2]);
        sp.rotation.x = (Math.PI * k) / 3;
        chassisPivot.add(sp);
    }
    chassisPivot.add(spareRim, spareHub);

    // Rear-Right Danger Pennant Staff
    const flagX = -L.bedW * 0.47;
    const flagZ = -L.bedLen * 0.45;
    makeStrutBetween('warning_flag_staff', [flagX, L.wallTopY - 0.06 * S, flagZ], [flagX, L.wallTopY + 0.72 * S, flagZ - 0.06 * S], 0.015 * S, matIron, {
        embed: 0.02 * S, parent: chassisPivot
    });
    const flagPts = [
        [flagX, L.wallTopY + 0.62 * S, flagZ - 0.06 * S],
        [flagX - 0.04 * S, L.wallTopY + 0.58 * S, flagZ - 0.26 * S],
        [flagX + 0.03 * S, L.wallTopY + 0.52 * S, flagZ - 0.48 * S]
    ];
    const flagGeo = makeTaperedTube(flagPts, [0.095 * S, 0.062 * S, 0.012 * S], 8, 6, {
        profile: 'ribbon', aspect: 0.16, normalHint: [1, 0, 0]
    });
    chassisPivot.add(makeMesh('warning_red_pennant', flagGeo, matBanner));
    flagGeo.dispose();

    // 7. Four Articulated Wooden Spoked Artillery Wheels (radial_x AO)
    const wheelIronGeo = new THREE.TorusGeometry(L.rWheel - 0.026 * S, 0.028 * S, 8, 18);
    wheelIronGeo.rotateY(Math.PI * 0.5);
    wheelIronGeo.scale(L.tireW / (0.056 * S), 1, 1);

    const wheelFelloeGeo = new THREE.TorusGeometry(L.rWheel - 0.068 * S, 0.034 * S, 8, 18);
    wheelFelloeGeo.rotateY(Math.PI * 0.5);
    wheelFelloeGeo.scale((L.tireW * 0.84) / (0.068 * S), 1, 1);

    const hubGeo = makeLatheProfile([
        [0, -0.105 * S], [0.088 * S, -0.105 * S], [0.105 * S, -0.05 * S],
        [0.105 * S, 0.05 * S], [0.088 * S, 0.105 * S], [0, 0.105 * S]
    ], 12);
    hubGeo.rotateZ(Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.046 * S, 0.042 * S], [0, 0.052 * S]
    ], 10);
    hubCapGeo.rotateZ(-Math.PI * 0.5);

    const spokeGeo = makeRoundedBox(0.042 * S, (L.rWheel - 0.075 * S) * 2, 0.050 * S, 0.010 * S, 1, 2.4);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] }
                })
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            wPivot.add(makeMesh(`wheel_tire_${axleTag}${side}`, wheelIronGeo, matWheelIron));
            wPivot.add(makeMesh(`wheel_felloe_${axleTag}${side}`, wheelFelloeGeo, matWheelWood));
            wPivot.add(makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelWood));

            const cap = makeMesh(`wheel_hubcap_${axleTag}${side}`, hubCapGeo, matWheelHub);
            cap.position.x = sgn * 0.102 * S;
            if (sgn < 0) cap.rotation.y = Math.PI;
            wPivot.add(cap);

            for (let s = 0; s < 4; s++) {
                const sp = makeMesh(`wheel_spoke_${axleTag}${side}_${s}`, spokeGeo, matWheelWood);
                sp.rotation.x = (Math.PI * s) / 4;
                wPivot.add(sp);
            }
        }
    }
    wheelIronGeo.dispose();
    wheelFelloeGeo.dispose();
    hubGeo.dispose();
    hubCapGeo.dispose();
    spokeGeo.dispose();

    // 8. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0.22 * S, benchY + 0.11 * S, benchZ], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('cargo_slot_1', chassisPivot, [0, L.bedTopY + 0.02 * S, cargoMidZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('hitch_point', chassisPivot, [0, L.railY - 0.04 * S, hitchEndZ + 0.04 * S], [0, 0, 0], {
        accepts: ['reins_anchor']
    });

    addAutoCollider(chassisPivot, { name: 'col_wagon_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(tailgateOffset, { name: 'col_wagon_tailgate', type: 'box', parentNode: tailgateOffset, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}