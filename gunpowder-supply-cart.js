// Asset: gunpowder_supply_cart | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft (wheeled_vehicle) | Timber & Iron Powder Wagon

export const meta = {
    id: 'gunpowder_supply_cart',
    name: 'Gunpowder Supply Cart',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_tailgate', 'explosive_cargo'],
    sceneTags: ['military', 'cart', 'wagon', 'gunpowder', 'ordnance', 'supply', 'logistics'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_ordnance', options: ['imperial_ordnance', 'pirate_corsair', 'iron_siege'] },
        cartLength: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.0, step: 0.2 },
        barrelCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Powder Wagon', values: { colorway: 'imperial_ordnance', cartLength: 2.6, barrelCount: 4, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Skirmish Cart', values: { colorway: 'pirate_corsair', cartLength: 2.2, barrelCount: 2, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Siege Train', values: { colorway: 'iron_siege', cartLength: 3.0, barrelCount: 6, hasCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Convoy Watch', values: { colorway: 'imperial_ordnance', cartLength: 2.8, barrelCount: 4, hasCanopy: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Cargo Corsair', values: { colorway: 'pirate_corsair', cartLength: 2.6, barrelCount: 6, hasCanopy: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['field_artillery_cannon', 'munitions_ammo_crate', 'wooden_barricade_wall', 'ordnance_watch_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeLoftSurface,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_ordnance', 'pirate_corsair', 'iron_siege'], 'imperial_ordnance');
    const cartLength = clamp(options.cartLength, 2.2, 3.0, 2.6);
    const barrelCount = clampInt(options.barrelCount, 2, 6, 4);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, cartLength, barrelCount, hasCanopy, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_ordnance: {
            woodMain: '#9C6B3F', woodDark: '#6B4423', barrelWood: '#8A562E',
            iron: '#3A414A', brass: '#D4A24C', hazard: '#C93B4B',
            canvas: '#DFD2B8', rope: '#C8A977', lantern: '#FF9E2C'
        },
        pirate_corsair: {
            woodMain: '#7E5434', woodDark: '#4F321E', barrelWood: '#6E4226',
            iron: '#2F353D', brass: '#DFAD52', hazard: '#B8333D',
            canvas: '#C9BEA8', rope: '#B89764', lantern: '#FFB347'
        },
        iron_siege: {
            woodMain: '#6A5B4E', woodDark: '#473D35', barrelWood: '#5E4634',
            iron: '#343B44', brass: '#C29345', hazard: '#D15B2E',
            canvas: '#B8B4AA', rope: '#A68B62', lantern: '#FF8C24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_ordnance;

    const L = strictLayout({
        S,
        length: cartLength * S,
        halfL: cartLength * 0.5 * S,
        bedW: 1.34 * S,
        bedHalfW: 0.67 * S,
        rWheel: 0.44 * S,
        tireW: 0.105 * S,
        rHub: 0.092 * S,
        rAxle: 0.036 * S,
        trackHalfW: 0.84 * S,
        frontAxleZ: cartLength * 0.30 * S,
        rearAxleZ: -cartLength * 0.30 * S,
        bedFloorY: 0.62 * S,
        floorThick: 0.065 * S,
        sideWallH: 0.46 * S,
        railThick: 0.055 * S,
        shaftLen: 0.92 * S,
        canopyArchH: 0.72 * S,
        rKegBelly: 0.225 * S,
        kegH: 0.56 * S,
        barrelCount,
        hasCanopy: hasCanopy ? 1 : 0,
        smoothness: roleProfile.smoothness || 2.45
    });

    const weather = roleProfile.weatheringPreset || 'subtle';

    const matWood = makeMat('mat_cart_wood', 'wood_natural', { color: pal.woodMain, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: weather });
    const matWoodDark = makeMat('mat_cart_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.82, metalness: 0.03, microKind: 'wood', weathering: weather });
    const matBarrelWood = makeMat('mat_keg_wood', 'wood_natural', { color: pal.barrelWood, roughness: 0.72, metalness: 0.04, microKind: 'wood', weathering: weather });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x', weathering: weather });
    const matIron = makeMat('mat_cart_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, weathering: weather });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x', weathering: weather });
    const matBrass = makeMat('mat_cart_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matHazard = makeMat('mat_cart_hazard', 'primary_surface', { color: pal.hazard, roughness: 0.46, metalness: 0.06 });
    const matCanvas = makeMat('mat_cart_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', weathering: weather });
    const matRope = makeMat('mat_cart_rope', 'secondary_trim', { color: pal.rope, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket' });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#D8EEF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: pal.lantern, roughness: 0.12, metalness: 0.04,
        emissive: pal.lantern, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: pal.lantern, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.lantern, nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matRearLamp = makeMat('mat_rear_lamp', 'emissive_core', {
        color: '#FF3B30', roughness: 0.14, metalness: 0.04,
        emissive: '#FF3B30', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF3B30', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF3B30', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matPlaqueDecal = makeCanvasDecal('decal_powder_warning', (ctx, w, h) => {
        ctx.fillStyle = '#2B241E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.moveTo(96, 36);
        ctx.lineTo(152, h * 0.5);
        ctx.lineTo(96, h - 36);
        ctx.lineTo(40, h * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(96, h * 0.54, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.moveTo(96, h * 0.54 - 22);
        ctx.lineTo(108, h * 0.54 - 44);
        ctx.lineTo(96, h * 0.54 - 34);
        ctx.lineTo(84, h * 0.54 - 42);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POWDER', w * 0.63, h * 0.40, w * 0.54);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('DANGER · NO FIRE', w * 0.63, h * 0.72, w * 0.54);
    }, { width: 512, height: 256, roughness: 0.68, metalness: 0.04, transparent: false });

    const matKegStencil = makeCanvasDecal('decal_keg_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(16, h * 0.16, w - 32, h * 0.68);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, h * 0.22, w - 48, h * 0.56);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 52px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('XXX', w * 0.5, h * 0.52, w * 0.76);
    }, { width: 256, height: 128, roughness: 0.64, metalness: 0.02, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_ordnance;
        if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.woodMain);
        if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.woodDark);
        if (matByName.mat_keg_wood) matByName.mat_keg_wood.color.set(p.barrelWood);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.woodDark);
        if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
        if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
        if (matByName.mat_cart_hazard) matByName.mat_cart_hazard.color.set(p.hazard);
        if (matByName.mat_cart_canvas) matByName.mat_cart_canvas.color.set(p.canvas);
        if (matByName.mat_cart_rope) matByName.mat_cart_rope.color.set(p.rope);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(p.lantern);
            setDayEmissive(matByName.mat_lantern_glow, p.lantern, 0.28);
            setNightEmissive(matByName.mat_lantern_glow, p.lantern, 1.65);
        }
        if (matByName.mat_rear_lamp) {
            setDayEmissive(matByName.mat_rear_lamp, '#FF3B30', 0.22);
            setNightEmissive(matByName.mat_rear_lamp, '#FF3B30', 1.45);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    // 1. Undercarriage: longitudinal frame beams, bolsters, and iron axle cradles
    const frameBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.095 * S, L.length * 0.96, 0.014 * S, 2, L.smoothness));
    for (const sgn of [-1, 1]) {
        const beam = makeMesh(`chassis_rail_${sgn > 0 ? 'l' : 'r'}`, frameBeamGeo, matWoodDark);
        beam.position.set(sgn * (L.bedHalfW - 0.16 * S), L.bedFloorY - L.floorThick * 0.5 - 0.045 * S, 0);
        chassisPivot.add(beam);
    }
    frameBeamGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.98, 0.085 * S, 0.12 * S, 0.014 * S, 2, L.smoothness));
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.105 * S, 0.11 * S, 0.012 * S, 2, 2.6));
    for (const [tag, zPos] of [['front', L.frontAxleZ], ['rear', L.rearAxleZ]]) {
        const bolster = makeMesh(`axle_bolster_${tag}`, bolsterGeo, matWoodDark);
        bolster.position.set(0, L.rWheel + 0.068 * S, zPos);
        chassisPivot.add(bolster);
        makeStrutBetween(`axle_shaft_${tag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], L.rAxle, matIron, { embed: 0.03 * S, parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            const cradle = makeMesh(`axle_cradle_${tag}_${sgn > 0 ? 'l' : 'r'}`, cradleGeo, matIron);
            cradle.position.set(sgn * (L.bedHalfW - 0.16 * S), L.rWheel + 0.052 * S, zPos);
            chassisPivot.add(cradle);
        }
    }
    bolsterGeo.dispose();
    cradleGeo.dispose();

    // 2. Wagon Bed Deck, Front Bulkhead & Slatted Side Walls
    const bedDeck = markNamedPart(makeMesh('wagon_bed_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.floorThick, L.length, 0.014 * S, 2, L.smoothness)), matWood));
    bedDeck.position.set(0, L.bedFloorY, 0);
    chassisPivot.add(bedDeck);

    const bedTopY = L.bedFloorY + L.floorThick * 0.5;
    const frontBulkhead = markNamedPart(makeMesh('wagon_front_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.02 * S, L.sideWallH, L.railThick, 0.012 * S, 2, L.smoothness)), matWood));
    frontBulkhead.position.set(0, bedTopY + L.sideWallH * 0.5 - 0.01 * S, L.halfL - L.railThick * 0.5);
    chassisPivot.add(frontBulkhead);

    const frontCap = makeMesh('wagon_front_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.02 * S, 0.055 * S, L.railThick + 0.022 * S, 0.012 * S, 2, 2.5)), matWoodDark);
    frontCap.position.set(0, bedTopY + L.sideWallH + 0.01 * S, L.halfL - L.railThick * 0.5);
    chassisPivot.add(frontCap);

    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, 0.125 * S, L.length - 0.03 * S, 0.010 * S, 2, L.smoothness));
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick + 0.024 * S, 0.056 * S, L.length + 0.02 * S, 0.012 * S, 2, 2.5));
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.sideWallH + 0.08 * S, 0.072 * S, 0.010 * S, 2, 2.6));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.075 * S, 0.086 * S, 0.008 * S, 1, 2.6));
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.25 * S, 0.56 * S, 0.006 * S, 1, 2.6));

    const stanchionZs = [-L.halfL + 0.06 * S, -L.halfL * 0.34, L.halfL * 0.34, L.halfL - 0.06 * S];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wallX = sgn * (L.bedHalfW - L.railThick * 0.5);
        for (let r = 0; r < 3; r++) {
            const slat = makeMesh(`side_slat_${side}_${r}`, slatGeo, r === 1 ? matWood : matWoodDark);
            slat.position.set(wallX, bedTopY + (0.072 + r * 0.145) * S, 0);
            chassisPivot.add(slat);
        }
        const topRail = makeMesh(`side_top_rail_${side}`, topRailGeo, matWoodDark);
        topRail.position.set(wallX, bedTopY + L.sideWallH + 0.012 * S, 0);
        chassisPivot.add(topRail);

        for (let idx = 0; idx < stanchionZs.length; idx++) {
            const st = makeMesh(`stanchion_${side}_${idx}`, stanchionGeo, matWoodDark);
            st.position.set(sgn * (L.bedHalfW + 0.012 * S), bedTopY + L.sideWallH * 0.5 - 0.02 * S, stanchionZs[idx]);
            chassisPivot.add(st);
            if (idx === 0 || idx === stanchionZs.length - 1) {
                const brk = makeMesh(`corner_iron_${side}_${idx}`, bracketGeo, matIron);
                brk.position.set(sgn * (L.bedHalfW + 0.012 * S), bedTopY + L.sideWallH - 0.04 * S, stanchionZs[idx]);
                chassisPivot.add(brk);
            }
        }

        const plaque = makeMesh(`hazard_plaque_${side}`, plaqueGeo, matIron);
        plaque.position.set(sgn * (L.bedHalfW + 0.018 * S), bedTopY + L.sideWallH * 0.5, -0.02 * S);
        chassisPivot.add(plaque);
        mountSurfaceDecal(`powder_sign_${side}`, plaque, matPlaqueDecal, [0.50 * S, 0.21 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: chassisPivot
        });
    }
    slatGeo.dispose();
    topRailGeo.dispose();
    stanchionGeo.dispose();
    bracketGeo.dispose();
    plaqueGeo.dispose();

    // 3. Articulated Rear Tailgate (Zeroed Rest Pose -> tailgate_offset)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, bedTopY, -L.halfL + 0.02 * S], {
        role: 'cargo_tailgate', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-100, 0] }, defaultOpenRatio: openAmount
    }));
    const tailgateAng = -openAmount * (88 * Math.PI / 180);
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [tailgateAng, 0, 0] });

    const gatePanel = makeMesh('tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.14 * S, L.sideWallH - 0.02 * S, L.railThick, 0.012 * S, 2, L.smoothness)), matWood);
    gatePanel.position.set(0, L.sideWallH * 0.5, 0);
    const gateStripe = makeMesh('tailgate_hazard_stripe', makeRoundedBox(L.bedW - 0.24 * S, 0.075 * S, L.railThick + 0.014 * S, 0.008 * S, 1, 2.6), matHazard);
    gateStripe.position.set(0, L.sideWallH * 0.56, 0);
    tailgateOffset.add(gatePanel, gateStripe);

    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.sideWallH * 0.86, L.railThick + 0.022 * S, 0.008 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const strap = makeMesh(`tailgate_strap_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matIron);
        strap.position.set(sgn * (L.bedHalfW - 0.24 * S), L.sideWallH * 0.48, 0);
        tailgateOffset.add(strap);
    }
    hingeGeo.dispose();

    // 4. Driver's Bench Seat, Footboard & Front Pull Shafts
    const seatZ = L.halfL - 0.28 * S;
    const seatY = bedTopY + L.sideWallH + 0.06 * S;
    const seatBench = markNamedPart(makeMesh('driver_bench', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.08 * S, 0.072 * S, 0.36 * S, 0.014 * S, 2, L.smoothness)), matWood));
    seatBench.position.set(0, seatY, seatZ);
    const seatBack = makeMesh('driver_backrest', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.06 * S, 0.24 * S, 0.055 * S, 0.012 * S, 2, L.smoothness)), matWoodDark);
    seatBack.position.set(0, seatY + 0.16 * S, seatZ - 0.16 * S);
    seatBack.rotation.x = -0.14;
    const footboard = makeMesh('driver_footboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.92, 0.052 * S, 0.24 * S, 0.012 * S, 2, 2.5)), matWoodDark);
    footboard.position.set(0, bedTopY + 0.16 * S, L.halfL + 0.11 * S);
    footboard.rotation.x = 0.22;
    chassisPivot.add(seatBench, seatBack, footboard);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`seat_support_${sgn > 0 ? 'l' : 'r'}`, [sgn * (L.bedHalfW - 0.12 * S), bedTopY + L.sideWallH - 0.02 * S, seatZ], [sgn * (L.bedHalfW - 0.12 * S), seatY, seatZ], 0.032 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`pull_shaft_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.36 * S, L.bedFloorY - 0.04 * S, L.halfL - 0.18 * S], [sgn * 0.32 * S, L.bedFloorY + 0.06 * S, L.halfL + L.shaftLen], [0.042 * S, 0.032 * S], matWoodDark, { embed: 0.02 * S, parent: chassisPivot });
    }
    const whiffletree = makeMesh('pull_whiffletree', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.068 * S, 0.085 * S, 0.014 * S, 2, 2.5)), matWood);
    whiffletree.position.set(0, L.bedFloorY - 0.01 * S, L.halfL + 0.26 * S);
    const hitchRing = makeMesh('front_hitch_ring', new THREE.TorusGeometry(0.055 * S, 0.014 * S, 6, 12), matIron);
    hitchRing.position.set(0, L.bedFloorY - 0.01 * S, L.halfL + 0.32 * S);
    hitchRing.rotation.x = Math.PI * 0.5;
    chassisPivot.add(whiffletree, hitchRing);

    // 5. Four Iron-Shod Spoked Wooden Wheels (Front Steerable + Rear Rolling)
    const rRimOuter = L.rWheel;
    const rRimInner = L.rWheel - 0.026 * S;
    const rFelloeInner = L.rWheel - 0.088 * S;
    const hw = L.tireW * 0.5;

    const ironTireGeo = makeLatheProfile([
        [rRimInner, -hw], [rRimOuter, -hw], [rRimOuter, hw], [rRimInner, hw], [rRimInner, -hw]
    ], lodSeg(22, 14));
    ironTireGeo.rotateZ(Math.PI * 0.5);

    const felloeGeo = makeLatheProfile([
        [rFelloeInner, -hw * 0.92], [rRimInner + 0.005 * S, -hw * 0.92],
        [rRimInner + 0.005 * S, hw * 0.92], [rFelloeInner, hw * 0.92], [rFelloeInner, -hw * 0.92]
    ], lodSeg(22, 14));
    felloeGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rHub * 0.72, -0.095 * S], [L.rHub, -0.045 * S],
        [L.rHub, 0.045 * S], [L.rHub * 0.72, 0.095 * S], [0, 0.095 * S]
    ], lodSeg(14, 10));
    hubGeo.rotateZ(Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.044 * S, 0.042 * S], [0, 0.055 * S]
    ], lodSeg(10, 8));

    const spokeLen = rFelloeInner - L.rHub * 0.72 + 0.03 * S;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, spokeLen, 0.042 * S, 0.008 * S, 1, 2.5));
    const spokeCount = 8;

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
                }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            wPivot.add(
                makeMesh(`wheel_tire_${axleTag}${side}`, ironTireGeo, matWheelIron),
                makeMesh(`wheel_felloe_${axleTag}${side}`, felloeGeo, matWheelWood),
                makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelWood)
            );
            const cap = makeMesh(`wheel_cap_${axleTag}${side}`, hubCapGeo, matWheelIron);
            cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            cap.position.set(sgn * 0.088 * S, 0, 0);
            wPivot.add(cap);

            for (let k = 0; k < spokeCount; k++) {
                const ang = (k / spokeCount) * Math.PI * 2;
                const sp = makeMesh(`wheel_spoke_${axleTag}${side}_${k}`, spokeGeo, matWheelWood);
                const rMid = (L.rHub * 0.72 + rFelloeInner) * 0.5;
                sp.position.set(0, Math.cos(ang) * rMid, Math.sin(ang) * rMid);
                sp.rotation.x = ang;
                wPivot.add(sp);
            }
        }
    }
    ironTireGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();
    hubCapGeo.dispose();
    spokeGeo.dispose();

    // 6. Gunpowder Kegs (Sum-of-Radii Spaced inside Bed) & Ordnance Supply Crate
    const rKegEnd = L.rKegBelly * 0.80;
    const kegGeo = makeLatheProfile([
        [0, 0], [rKegEnd, 0], [rKegEnd, 0.03 * S], [L.rKegBelly * 0.94, L.kegH * 0.22],
        [L.rKegBelly, L.kegH * 0.50], [L.rKegBelly * 0.94, L.kegH * 0.78],
        [rKegEnd, L.kegH - 0.03 * S], [rKegEnd, L.kegH], [rKegEnd * 0.84, L.kegH],
        [rKegEnd * 0.84, L.kegH - 0.025 * S], [0, L.kegH - 0.025 * S]
    ], lodSeg(16, 12));

    const hoopGeoBot = new THREE.TorusGeometry(L.rKegBelly * 0.935, 0.013 * S, 6, lodSeg(16, 12));
    hoopGeoBot.rotateX(Math.PI * 0.5);
    const hoopGeoMid = new THREE.TorusGeometry(L.rKegBelly * 1.005, 0.015 * S, 6, lodSeg(16, 12));
    hoopGeoMid.rotateX(Math.PI * 0.5);
    const bungGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.032 * S], [0, 0.032 * S]], 8);

    const cargoGroup = makeGroup('gunpowder_cargo_group');
    chassisPivot.add(cargoGroup);

    const kegSpacingX = L.rKegBelly * 2 + 0.065 * S;
    const kegSpacingZ = L.rKegBelly * 2 + 0.075 * S;
    const kegRows = Math.max(1, Math.floor(barrelCount / 2));
    const cargoCenterZ = -0.18 * S;

    let kegIdx = 0;
    for (let row = 0; row < kegRows; row++) {
        const zKeg = cargoCenterZ + (row - (kegRows - 1) * 0.5) * kegSpacingZ;
        for (const sgn of [-1, 1]) {
            if (kegIdx >= barrelCount) break;
            const kegUnit = makeGroup(`gunpowder_keg_${kegIdx}`);
            const xKeg = sgn * (kegSpacingX * 0.5);
            kegUnit.position.set(xKeg, bedTopY - 0.008 * S, zKeg);
            kegUnit.rotation.y = (rand() - 0.5) * 0.25;

            const body = makeMesh(`keg_body_${kegIdx}`, kegGeo, matBarrelWood);
            const h1 = makeMesh(`keg_hoop_bot_${kegIdx}`, hoopGeoBot, matIron);
            h1.position.y = L.kegH * 0.18;
            const h2 = makeMesh(`keg_hoop_mid_${kegIdx}`, hoopGeoMid, matHazard);
            h2.position.y = L.kegH * 0.50;
            const h3 = makeMesh(`keg_hoop_top_${kegIdx}`, hoopGeoBot, matIron);
            h3.position.y = L.kegH * 0.82;
            const bung = makeMesh(`keg_bung_${kegIdx}`, bungGeo, matBrass);
            bung.position.set(0.06 * S, L.kegH - 0.028 * S, 0.04 * S);
            kegUnit.add(body, h1, h2, h3, bung);
            cargoGroup.add(kegUnit);

            if (row === 0) {
                mountSurfaceDecal(`keg_stencil_${kegIdx}`, body, matKegStencil, [0.18 * S, 0.095 * S], {
                    face: '-z', surfaceOffset: 0.006 * S, parent: kegUnit
                });
            }
            kegIdx++;
        }
    }
    kegGeo.dispose();
    hoopGeoBot.dispose();
    hoopGeoMid.dispose();
    bungGeo.dispose();

    // Fuse & Primer Ammo Crate behind driver bulkhead (when space allows)
    const frontCargoZ = cargoCenterZ + ((kegRows - 1) * 0.5) * kegSpacingZ + L.rKegBelly + 0.22 * S;
    if (frontCargoZ + 0.16 * S < L.halfL - 0.18 * S) {
        const crate = makeMesh('primer_ammo_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.34 * S, 0.30 * S, 0.012 * S, 2, L.smoothness)), matWoodDark);
        crate.position.set(-0.14 * S, bedTopY + 0.165 * S, frontCargoZ);
        const crateBand = makeMesh('primer_crate_band', makeRoundedBox(0.68 * S, 0.06 * S, 0.315 * S, 0.006 * S, 1, 2.6), matHazard);
        crateBand.position.set(-0.14 * S, bedTopY + 0.19 * S, frontCargoZ);
        const crateClasp = makeMesh('primer_crate_clasp', makeRoundedBox(0.08 * S, 0.09 * S, 0.03 * S, 0.006 * S, 1, 2.5), matBrass);
        crateClasp.position.set(-0.14 * S, bedTopY + 0.25 * S, frontCargoZ - 0.155 * S);
        cargoGroup.add(crate, crateBand, crateClasp);
    }

    // Rope cargo lashing across the bed
    const lashY = bedTopY + L.kegH + 0.012 * S;
    const lashCurve = [
        [-L.bedHalfW + 0.02 * S, bedTopY + L.sideWallH * 0.72, cargoCenterZ],
        [-L.bedHalfW * 0.55, lashY, cargoCenterZ],
        [0, lashY + 0.02 * S, cargoCenterZ],
        [L.bedHalfW * 0.55, lashY, cargoCenterZ],
        [L.bedHalfW - 0.02 * S, bedTopY + L.sideWallH * 0.72, cargoCenterZ]
    ];
    const lashGeo = makeTaperedTube(lashCurve, 0.018 * S, 14, 6, { profile: 'strap', aspect: 0.7 });
    chassisPivot.add(makeMesh('cargo_lashing_strap', lashGeo, matRope));
    lashGeo.dispose();

    // 7. Optional Arched Canvas Cover Canopy (Structure Knob)
    const canopyGroup = makeGroup('wagon_canopy_group');
    chassisPivot.add(canopyGroup);
    if (hasCanopy) {
        const bowBaseY = bedTopY + L.sideWallH - 0.02 * S;
        const bowHalfW = L.bedHalfW - 0.02 * S;
        const bowZs = [-L.halfL + 0.12 * S, -L.halfL * 0.22, L.halfL * 0.34];
        const bowPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = (i / 10) * Math.PI;
            bowPts.push([Math.cos(ang) * bowHalfW, bowBaseY + Math.sin(ang) * L.canopyArchH, 0]);
        }
        const bowGeo = makeTaperedTube(bowPts, 0.026 * S, 16, 6, { profile: 'round' });
        for (let b = 0; b < bowZs.length; b++) {
            const bow = makeMesh(`canopy_bow_${b}`, bowGeo, matWoodDark);
            bow.position.z = bowZs[b];
            canopyGroup.add(bow);
        }
        bowGeo.dispose();

        const zBack = bowZs[0] - 0.06 * S;
        const zFront = bowZs[bowZs.length - 1] + 0.06 * S;
        const archPts = [];
        const tarpSegs = 12;
        const rOuter = bowHalfW + 0.028 * S;
        const hOuter = L.canopyArchH + 0.032 * S;
        const tThick = 0.026 * S;
        for (let i = 0; i <= tarpSegs; i++) {
            const a = (i / tarpSegs) * Math.PI;
            archPts.push([Math.cos(a) * rOuter, Math.sin(a) * hOuter]);
        }
        for (let i = tarpSegs; i >= 0; i--) {
            const a = (i / tarpSegs) * Math.PI;
            archPts.push([Math.cos(a) * (rOuter - tThick), Math.sin(a) * (hOuter - tThick)]);
        }

        const canopyPath = [
            [0, bowBaseY, zBack],
            [0, bowBaseY, (zBack + zFront) * 0.5],
            [0, bowBaseY, zFront]
        ];
        const canopyStations = [
            { t: 0, profile: archPts, scaleX: 1.0, scaleY: 1.0 },
            { t: 0.5, profile: archPts, scaleX: 1.015, scaleY: 0.985 },
            { t: 1, profile: archPts, scaleX: 1.0, scaleY: 1.0 }
        ];
        const tarpGeo = makeLoftSurface(canopyPath, canopyStations, {
            tubularSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
        });
        canopyGroup.add(markNamedPart(makeMesh('canopy_canvas_tarp', tarpGeo, matCanvas)));
        tarpGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`canopy_ridge_pole_${sgn > 0 ? 'l' : 'r'}`, [sgn * bowHalfW * 0.65, bowBaseY + L.canopyArchH * 0.72, bowZs[0]], [sgn * bowHalfW * 0.65, bowBaseY + L.canopyArchH * 0.72, bowZs[bowZs.length - 1]], 0.018 * S, matWoodDark, { embed: 0.02 * S, parent: canopyGroup });
        }
    }

    // 8. Hero Asymmetry: Left-Front Brass Storm Lantern + Right-Side Tool & Fuse Spool + Rear Red Lamp
    const lanternMountX = L.bedHalfW + 0.04 * S;
    const lanternMountY = bedTopY + L.sideWallH + 0.34 * S;
    const lanternMountZ = L.halfL - 0.14 * S;
    makeStrutBetween('lantern_pole', [L.bedHalfW + 0.01 * S, bedTopY + L.sideWallH * 0.5, lanternMountZ], [L.bedHalfW + 0.01 * S, lanternMountY + 0.06 * S, lanternMountZ], 0.018 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('lantern_arm', [L.bedHalfW + 0.01 * S, lanternMountY + 0.04 * S, lanternMountZ], [lanternMountX + 0.14 * S, lanternMountY + 0.04 * S, lanternMountZ], 0.015 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', chassisPivot, [lanternMountX + 0.13 * S, lanternMountY + 0.02 * S, lanternMountZ], {
        role: 'hanging_lantern', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-18, 18] }
    }));
    const lCapGeo = makeLatheProfile([[0, 0], [0.088 * S, -0.05 * S], [0.068 * S, -0.065 * S], [0, -0.065 * S]], 10);
    const lGlassGeo = makeLatheProfile([[0, -0.06 * S], [0.062 * S, -0.06 * S], [0.072 * S, -0.14 * S], [0.056 * S, -0.22 * S], [0, -0.22 * S]], 10);
    const lBaseGeo = makeLatheProfile([[0, -0.215 * S], [0.068 * S, -0.215 * S], [0.074 * S, -0.26 * S], [0, -0.26 * S]], 10);
    const lCoreGeo = makeLatheProfile([[0, -0.10 * S], [0.026 * S, -0.14 * S], [0.018 * S, -0.19 * S], [0, -0.19 * S]], 8);
    lanternPivot.add(
        makeMesh('lantern_cap', lCapGeo, matBrass),
        makeMesh('lantern_glass', lGlassGeo, matGlass, false),
        makeMesh('lantern_base', lBaseGeo, matBrass),
        makeMesh('lantern_flame_core', lCoreGeo, matLanternGlow, false)
    );
    lCapGeo.dispose();
    lGlassGeo.dispose();
    lBaseGeo.dispose();
    lCoreGeo.dispose();

    // Right-side mounted fuse spool & wheel chock/rammer (asymmetric balance)
    const spoolX = -(L.bedHalfW + 0.075 * S);
    const fuseCoil = makeMesh('side_fuse_coil', new THREE.TorusGeometry(0.11 * S, 0.028 * S, 8, 14), matRope);
    fuseCoil.position.set(spoolX, bedTopY + L.sideWallH * 0.56, L.halfL * 0.42);
    fuseCoil.rotation.y = Math.PI * 0.5;
    const spoolPeg = makeMesh('side_spool_peg', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.5)), matIron);
    spoolPeg.position.set(-(L.bedHalfW + 0.04 * S), bedTopY + L.sideWallH * 0.56, L.halfL * 0.42);
    chassisPivot.add(fuseCoil, spoolPeg);

    makeStrutBetween('side_rammer_handle', [-(L.bedHalfW + 0.075 * S), bedTopY + L.sideWallH * 0.85, -L.halfL * 0.65], [-(L.bedHalfW + 0.075 * S), bedTopY + L.sideWallH * 0.85, L.halfL * 0.15], 0.018 * S, matWood, { parent: chassisPivot });
    const rammerHead = makeMesh('side_rammer_head', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.075 * S, 0.12 * S, 0.012 * S, 1, 2.5)), matBrass);
    rammerHead.position.set(-(L.bedHalfW + 0.075 * S), bedTopY + L.sideWallH * 0.85, -L.halfL * 0.68);
    chassisPivot.add(rammerHead);

    // Rear-right warning tail lamp
    const rearLampHostX = -(L.bedHalfW + 0.04 * S);
    const rearLampY = bedTopY + L.sideWallH - 0.04 * S;
    const rearLampZ = -L.halfL - 0.02 * S;
    const rearHousing = makeMesh('rear_lamp_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.115 * S, 0.085 * S, 0.012 * S, 1, 2.6)), matIron);
    rearHousing.position.set(rearLampHostX, rearLampY, rearLampZ);
    const rearLens = makeMesh('rear_lamp_lens', makeRoundedBox(0.065 * S, 0.072 * S, 0.024 * S, 0.008 * S, 1, 2.5), matRearLamp, false);
    rearLens.position.set(rearLampHostX, rearLampY, rearLampZ - 0.042 * S);
    chassisPivot.add(rearHousing, rearLens);

    // 9. Sockets & Colliders
    addSocket('driver_seat', chassisPivot, [0, seatY + 0.04 * S, seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, bedTopY + L.kegH + 0.02 * S, cargoCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('hitch_front', chassisPivot, [0, L.bedFloorY + 0.02 * S, L.halfL + L.shaftLen * 0.9], [0, 0, 0], { accepts: ['reins_anchor'] });

    addAutoCollider([bedDeck, frontBulkhead], { name: 'col_cart_chassis', type: 'box', parentNode: chassisPivot, pad: 0.08 * S, layer: 'vehicle' });
    addAutoCollider([whiffletree, hitchRing], { name: 'col_cart_shafts', type: 'box', parentNode: chassisPivot, pad: 0.06 * S, layer: 'vehicle' });
    if (hasCanopy) {
        addAutoCollider(canopyGroup, { name: 'col_cart_canopy', type: 'box', parentNode: chassisPivot, pad: 0.03 * S, layer: 'vehicle' });
    }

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