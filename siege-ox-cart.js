// Asset: siege_ox_cart | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Rig: wheeled_vehicle | Sub-Archetype: 16A_wheeled_aircraft | Pivot: bottom-center
// Articulation: chassis_pivot, steer_fl/fr_pivot, wheel_fl/fr/rl/rr_pivot, tailgate_pivot, yoke_pivot, lantern_pivot

export const meta = {
    id: 'siege_ox_cart',
    name: 'Siege Ox Cart',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_tailgate', 'cargo_transport'],
    sceneTags: ['vehicle', 'medieval', 'siege', 'cart', 'wagon', 'wooden', 'armored'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironwood_siege', options: ['ironwood_siege', 'crimson_vanguard', 'royal_supply'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.3, step: 0.15 },
        hasArmorCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironwood Siege Cart', values: { colorway: 'ironwood_siege', accentColor: '', bedLength: 2.8, hasArmorCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Supply Cart', values: { colorway: 'royal_supply', accentColor: '', bedLength: 2.4, hasArmorCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Vanguard Open', values: { colorway: 'crimson_vanguard', accentColor: '', bedLength: 3.3, hasArmorCanopy: true, openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Siege Convoy', values: { colorway: 'ironwood_siege', accentColor: '#FF9E2C', bedLength: 2.95, hasArmorCanopy: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Assault Wagon', values: { colorway: 'crimson_vanguard', accentColor: '#FF3B6B', bedLength: 2.65, hasArmorCanopy: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['siege_battering_ram', 'armored_war_ox', 'medieval_supply_crate', 'wooden_siege_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeLoftSurface, makeSubdividedSheet, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironwood_siege', 'crimson_vanguard', 'royal_supply'], 'ironwood_siege');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 2.4, 3.3, 2.8);
    const hasArmorCanopy = options.hasArmorCanopy !== undefined ? Boolean(options.hasArmorCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasArmorCanopy, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ironwood_siege: { wood: '#9C6B3F', woodDark: '#5E3C20', iron: '#3A414A', brass: '#D4A24C', canopy: '#D8C7A8', banner: '#C93B4B', glow: '#FF9E2C' },
        crimson_vanguard: { wood: '#7D4F2D', woodDark: '#472B17', iron: '#2E333B', brass: '#E0AC4E', canopy: '#9E323C', banner: '#E0AC4E', glow: '#FF6B2C' },
        royal_supply: { wood: '#AD7B4A', woodDark: '#6A4524', iron: '#4A5360', brass: '#D4A24C', canopy: '#E6DEC8', banner: '#2F6FD6', glow: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.ironwood_siege;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bedLen: bedLength * S,
        bedHalfL: bedLength * 0.5 * S,
        bedW: 1.46 * S,
        bedHalfW: 0.73 * S,
        bedFloorY: 0.80 * S,
        wallH: 0.78 * S,
        wallThick: 0.095 * S,
        rWheel: 0.54 * S,
        tireW: 0.16 * S,
        rHub: 0.13 * S,
        trackHalfW: 0.96 * S,
        frontAxleZ: bedLength * 0.30 * S,
        rearAxleZ: -bedLength * 0.32 * S,
        yokeHingeY: 0.68 * S,
        yokeLen: 1.52 * S,
        yokeBarW: 1.62 * S,
        canopyTopY: 2.38 * S,
        seatY: 1.18 * S,
        seatZ: (bedLength * 0.5 - 0.36) * S,
        lanternHookY: 1.72 * S,
        hasArmorCanopy
    });

    const matWood = makeMat('mat_cart_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matWoodDark = makeMat('mat_cart_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matIron = makeMat('mat_cart_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle' });
    const matBrass = makeMat('mat_cart_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matCanopy = makeMat('mat_cart_canopy', 'cloth_accent', { color: pal.canopy, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBanner = makeMat('mat_cart_banner', 'cloth_accent', { color: pal.banner, roughness: 0.82, metalness: 0.02, microKind: 'cloth', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_cart_leather', 'secondary_trim', { color: '#5A3A22', roughness: 0.66, metalness: 0.04, microKind: 'leather' });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#FFE4A8', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_siege_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.banner,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5',
            transparentBg: false
        });
        ctx.strokeStyle = pal.iron;
        ctx.lineWidth = Math.round(w * 0.04);
        ctx.strokeRect(w * 0.04, h * 0.04, w * 0.92, h * 0.92);
    }, { width: 512, height: 512, roughness: 0.68, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironwood_siege;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
        if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
        if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
        if (matByName.mat_cart_canopy) matByName.mat_cart_canopy.color.set(p.canopy);
        if (matByName.mat_cart_banner) matByName.mat_cart_banner.color.set(p.banner);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(gx);
            setDayEmissive(matByName.mat_lantern_glow, gx, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, gx, 1.85);
        }
    });

    // 1. Primary Single-Root Chassis Pivot
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 2. Undercarriage Frame, Axles & Front Siege Ram Bumper
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.14 * S, L.bedLen + 0.18 * S, 0.018 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`chassis_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matWoodDark);
        rail.position.set(sgn * 0.44 * S, L.bedFloorY - 0.10 * S, 0);
        chassisPivot.add(rail);
    }
    railGeo.dispose();

    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.10 * S, 0.11 * S, 0.12 * S, 0.016 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const zPos = -L.bedHalfL + 0.24 * S + (i / 3) * (L.bedLen - 0.48 * S);
        const beam = makeMesh(`cross_bearer_${i + 1}`, crossGeo, matWoodDark);
        beam.position.set(0, L.bedFloorY - 0.075 * S, zPos);
        chassisPivot.add(beam);
    }
    crossGeo.dispose();

    const deckBase = markNamedPart(makeMesh('cart_floor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, 0.08 * S, L.bedLen, 0.016 * S, 2, 2.4)), matWood));
    deckBase.position.set(0, L.bedFloorY, 0);
    chassisPivot.add(deckBase);

    const plankGeo = makeRoundedBox(0.24 * S, 0.022 * S, L.bedLen - 0.08 * S, 0.006 * S, 1, 2.3);
    for (let i = 0; i < 5; i++) {
        const xOff = (-2 + i) * 0.265 * S;
        const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(xOff, L.bedFloorY + 0.044 * S, 0);
        plank.rotation.z = (rand() - 0.5) * 0.012;
        chassisPivot.add(plank);
    }
    plankGeo.dispose();

    // Front iron-shod spiked siege bumper
    const bumper = markNamedPart(makeMesh('front_siege_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.16 * S, 0.18 * S, 0.14 * S, 0.02 * S, 2, 2.3)), matIron));
    bumper.position.set(0, L.bedFloorY + 0.04 * S, L.bedHalfL + 0.07 * S);
    chassisPivot.add(bumper);

    const spikeGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.036 * S, 0.04 * S], [0, 0.19 * S]], 8);
    spikeGeo.rotateX(Math.PI * 0.5);
    for (let i = -1; i <= 1; i++) {
        const spike = makeMesh(`bumper_spike_${i + 2}`, spikeGeo, matIron);
        spike.position.set(i * 0.48 * S, L.bedFloorY + 0.04 * S, L.bedHalfL + 0.12 * S);
        chassisPivot.add(spike);
    }
    spikeGeo.dispose();

    // 3. Armored Side Walls, Stanchions, Front Bulkhead & Driver Bench
    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, L.wallH, L.bedLen - 0.04 * S, 0.018 * S, 2, 2.4));
    const strapHGeo = makeRoundedBox(L.wallThick + 0.026 * S, 0.075 * S, L.bedLen - 0.06 * S, 0.008 * S, 1, 2.3);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.wallH + 0.12 * S, 0.115 * S, 0.016 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.022 * S, 6, 5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.bedHalfW - L.wallThick * 0.45);
        const wall = markNamedPart(makeMesh(`side_wall_${tag}`, sideWallGeo, matWood));
        wall.position.set(wallX, L.bedFloorY + L.wallH * 0.5 + 0.02 * S, 0);
        wall.rotation.z = -sgn * 0.055;
        chassisPivot.add(wall);

        for (let b = 0; b < 2; b++) {
            const strap = makeMesh(`side_iron_strap_${tag}_${b + 1}`, strapHGeo, matIron);
            strap.position.set(wallX + sgn * 0.008 * S, L.bedFloorY + (0.24 + b * 0.42) * S, 0);
            strap.rotation.z = -sgn * 0.055;
            chassisPivot.add(strap);
        }

        for (let p = 0; p < 4; p++) {
            const pz = -L.bedHalfL + 0.12 * S + (p / 3) * (L.bedLen - 0.24 * S);
            const post = makeMesh(`side_post_${tag}_${p + 1}`, postGeo, matWoodDark);
            post.position.set(wallX + sgn * 0.025 * S, L.bedFloorY + L.wallH * 0.5 + 0.05 * S, pz);
            post.rotation.z = -sgn * 0.055;
            chassisPivot.add(post);

            const rvt = makeMesh(`post_rivet_${tag}_${p + 1}`, rivetGeo, matBrass);
            rvt.position.set(wallX + sgn * 0.085 * S, L.bedFloorY + L.wallH * 0.72, pz);
            chassisPivot.add(rvt);
        }

        // Exterior Pavise Siege Shield with 512px Heraldry Decal
        const shield = markNamedPart(makeMesh(`side_pavise_shield_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.62 * S, 0.54 * S, 0.016 * S, 2, 2.3)), matIron));
        shield.position.set(wallX + sgn * 0.105 * S, L.bedFloorY + L.wallH * 0.54, -0.06 * S);
        shield.rotation.z = -sgn * 0.055;
        chassisPivot.add(shield);

        mountSurfaceDecal(`heraldry_decal_${tag}`, shield, matHeraldry, [0.42 * S, 0.48 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.005,
            conformToSurface: 'auto',
            parent: chassisPivot
        });
    }
    sideWallGeo.dispose();
    strapHGeo.dispose();
    postGeo.dispose();
    rivetGeo.dispose();

    // Front Armored Breastwork Bulkhead
    const frontBulkhead = markNamedPart(makeMesh('front_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.04 * S, L.wallH + 0.12 * S, 0.11 * S, 0.018 * S, 2, 2.4)), matWood));
    frontBulkhead.position.set(0, L.bedFloorY + (L.wallH + 0.12 * S) * 0.5 + 0.02 * S, L.bedHalfL - 0.04 * S);
    chassisPivot.add(frontBulkhead);

    const frontTrim = makeMesh('front_iron_plate', makeRecessedPanel(L.bedW * 0.78, 0.44 * S, 0.055 * S, 0.045 * S, 0.024 * S, 0.008 * S), matIron);
    frontTrim.position.set(0, L.bedFloorY + 0.46 * S, L.bedHalfL + 0.022 * S);
    chassisPivot.add(frontTrim);

    // Driver Bench Seat & Cushion
    const seatPlank = makeMesh('driver_bench_wood', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.18 * S, 0.08 * S, 0.40 * S, 0.016 * S, 2, 2.4)), matWoodDark);
    seatPlank.position.set(0, L.seatY - 0.06 * S, L.seatZ);
    const seatCushion = makeMesh('driver_bench_cushion', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.72, 0.075 * S, 0.34 * S, 0.024 * S, 2, 2.5)), matLeather);
    seatCushion.position.set(0, L.seatY + 0.008 * S, L.seatZ);
    const seatBack = makeMesh('driver_bench_back', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.24 * S, 0.30 * S, 0.07 * S, 0.016 * S, 2, 2.4)), matWood);
    seatBack.position.set(0, L.seatY + 0.14 * S, L.seatZ - 0.20 * S);
    chassisPivot.add(seatPlank, seatCushion, seatBack);

    // 4. Hinged Rear Siege Loading Ramp / Tailgate (Negative -X swings outward to -Z)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedFloorY + 0.02 * S, -L.bedHalfL + 0.02 * S], {
        role: 'tailgate_ramp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-openAmount * 1.65, 0, 0] });
    const rampPanel = markNamedPart(makeMesh('tailgate_ramp_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.14 * S, L.wallH, 0.09 * S, 0.016 * S, 2, 2.4)), matWood));
    rampPanel.position.set(0, L.wallH * 0.5, 0);
    tailgateOffset.add(rampPanel);

    const hingeGeo = makeLatheProfile([[0, -0.05 * S], [0.036 * S, -0.05 * S], [0.036 * S, 0.05 * S], [0, 0.05 * S]], 8);
    hingeGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tgStrap = makeMesh(`tailgate_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, L.wallH - 0.06 * S, 0.115 * S, 0.008 * S, 1, 2.3), matIron);
        tgStrap.position.set(sgn * 0.44 * S, L.wallH * 0.5, 0);
        const hinge = makeMesh(`tailgate_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
        hinge.position.set(sgn * 0.44 * S, 0, -0.04 * S);
        tailgateOffset.add(tgStrap, hinge);
    }
    hingeGeo.dispose();

    // 5. Four Heavy Iron-Bound Wooden Siege Wheels (Radial-X AO Protected)
    const buildSiegeWheel = (namePrefix, parentPivot) => {
        const wheelGroup = makeGroup(`${namePrefix}_assembly`);
        const tireGeo = new THREE.TorusGeometry(L.rWheel - 0.03 * S, 0.036 * S, 8, 20);
        tireGeo.rotateY(Math.PI * 0.5);
        const tire = makeMesh(`${namePrefix}_iron_tire`, tireGeo, matWheelIron);
        tireGeo.dispose();

        const felloeGeo = new THREE.TorusGeometry(L.rWheel - 0.08 * S, 0.052 * S, 8, 20);
        felloeGeo.rotateY(Math.PI * 0.5);
        const felloe = makeMesh(`${namePrefix}_wood_felloe`, felloeGeo, matWheelWood);
        felloeGeo.dispose();

        const hubGeo = makeLatheProfile([
            [0, -L.tireW * 0.72],
            [L.rHub * 0.78, -L.tireW * 0.72],
            [L.rHub, -L.tireW * 0.35],
            [L.rHub, L.tireW * 0.35],
            [L.rHub * 0.78, L.tireW * 0.72],
            [0, L.tireW * 0.72]
        ], 12);
        hubGeo.rotateZ(Math.PI * 0.5);
        const hub = makeMesh(`${namePrefix}_hub`, hubGeo, matWheelWood);
        hubGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, -L.tireW * 0.84],
            [L.rHub * 0.52, -L.tireW * 0.84],
            [L.rHub * 0.52, L.tireW * 0.84],
            [0, L.tireW * 0.84]
        ], 10);
        capGeo.rotateZ(Math.PI * 0.5);
        const cap = makeMesh(`${namePrefix}_hub_iron`, capGeo, matWheelIron);
        capGeo.dispose();

        wheelGroup.add(tire, felloe, hub, cap);

        const spokeLen = (L.rWheel - 0.08 * S) * 2;
        const spokeGeo = makeRoundedBox(0.056 * S, spokeLen, 0.068 * S, 0.012 * S, 1, 2.3);
        for (let k = 0; k < 4; k++) {
            const spoke = makeMesh(`${namePrefix}_spoke_${k + 1}`, spokeGeo, matWheelWood);
            spoke.rotation.x = (k / 4) * Math.PI;
            wheelGroup.add(spoke);
        }
        spokeGeo.dispose();

        parentPivot.add(wheelGroup);
        return wheelGroup;
    };

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 1.62, 0.14 * S, 0.16 * S, 0.018 * S, 2, 2.4));
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        const bolster = makeMesh(`axle_bolster_${axleTag}`, bolsterGeo, matWoodDark);
        bolster.position.set(0, L.rWheel + 0.11 * S, zPos);
        chassisPivot.add(bolster);

        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matIron, { embed: 0.03 * S, parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`axle_brace_${axleTag}${side}`, [sgn * 0.44 * S, L.bedFloorY - 0.08 * S, zPos + (canSteer ? -0.32 * S : 0.32 * S)], [sgn * 0.64 * S, L.rWheel + 0.08 * S, zPos], 0.038 * S, matWoodDark, { embed: 0.025 * S, parent: chassisPivot });

            const host = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
                }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildSiegeWheel(`wheel_${axleTag}${side}`, wPivot);
        }
    }
    bolsterGeo.dispose();

    // 6. Articulated Front Ox Yoke & Draft Poles
    const yokePivot = markNamedPart(mountPivotAtLocal('yoke_pivot', chassisPivot, [0, L.yokeHingeY, L.bedHalfL + 0.04 * S], {
        role: 'yoke_hitch', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-18, 18], y: [-24, 24] }
    }));

    makeStrutBetween('draft_center_tongue', [0, 0, -0.08 * S], [0, 0.14 * S, L.yokeLen], [0.062 * S, 0.048 * S], matWoodDark, { embed: 0.03 * S, parent: yokePivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`draft_pole_${tag}`, [sgn * 0.42 * S, 0.02 * S, -0.06 * S], [sgn * 0.22 * S, 0.13 * S, L.yokeLen - 0.16 * S], 0.038 * S, matWood, { embed: 0.025 * S, parent: yokePivot });
    }

    const yokeCurvePts = [];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const x = (t - 0.5) * L.yokeBarW;
        const dip = Math.sin(t * Math.PI * 2) * 0.055 * S;
        const arch = Math.cos((t - 0.5) * Math.PI) * 0.06 * S;
        yokeCurvePts.push([x, 0.18 * S + arch - Math.abs(dip) * 0.35, L.yokeLen - 0.04 * S]);
    }
    const yokeBar = markNamedPart(makeMesh('ox_yoke_bar', makeTaperedTube(yokeCurvePts, 0.064 * S, 16, 8), matWood));
    yokePivot.add(yokeBar);

    const neckBowGeo = new THREE.TorusGeometry(0.19 * S, 0.024 * S, 6, 14, Math.PI);
    neckBowGeo.rotateZ(Math.PI);
    const hitchRingGeo = new THREE.TorusGeometry(0.058 * S, 0.014 * S, 6, 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bow = makeMesh(`ox_neck_bow_${tag}`, neckBowGeo, matWoodDark);
        bow.position.set(sgn * 0.48 * S, 0.17 * S, L.yokeLen - 0.04 * S);
        const ring = makeMesh(`yoke_hitch_ring_${tag}`, hitchRingGeo, matBrass);
        ring.position.set(sgn * 0.48 * S, 0.24 * S, L.yokeLen + 0.03 * S);
        yokePivot.add(bow, ring);
    }
    neckBowGeo.dispose();
    hitchRingGeo.dispose();

    // 7. Siege Cargo Inside Bed + Asymmetric Exterior Water Cask
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [0.19 * S, 0],
        [0.24 * S, 0.28 * S],
        [0.19 * S, 0.56 * S],
        [0, 0.56 * S]
    ], 12);
    const hoopGeo = new THREE.TorusGeometry(0.228 * S, 0.014 * S, 6, 14);
    hoopGeo.rotateX(Math.PI * 0.5);
    const barrelPositions = [
        [-0.36 * S, L.bedFloorY + 0.035 * S, -0.34 * S],
        [-0.30 * S, L.bedFloorY + 0.035 * S, -0.88 * S]
    ];
    for (let i = 0; i < barrelPositions.length; i++) {
        const [bx, by, bz] = barrelPositions[i];
        const barrel = makeMesh(`cargo_barrel_${i + 1}`, barrelGeo, matWoodDark);
        barrel.position.set(bx, by, bz);
        const hBot = makeMesh(`cargo_barrel_hoop_b_${i + 1}`, hoopGeo, matIron);
        hBot.position.set(bx, by + 0.16 * S, bz);
        const hTop = makeMesh(`cargo_barrel_hoop_t_${i + 1}`, hoopGeo, matIron);
        hTop.position.set(bx, by + 0.40 * S, bz);
        chassisPivot.add(barrel, hBot, hTop);
    }
    barrelGeo.dispose();
    hoopGeo.dispose();

    const crate = markNamedPart(makeMesh('cargo_munitions_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.46 * S, 0.64 * S, 0.018 * S, 2, 2.4)), matWood));
    crate.position.set(0.28 * S, L.bedFloorY + 0.265 * S, -0.46 * S);
    crate.rotation.y = 0.08;
    const crateLidTrim = makeMesh('cargo_crate_trim', makeRoundedBox(0.59 * S, 0.055 * S, 0.67 * S, 0.012 * S, 1, 2.3), matIron);
    crateLidTrim.position.set(0.28 * S, L.bedFloorY + 0.47 * S, -0.46 * S);
    crateLidTrim.rotation.y = 0.08;
    chassisPivot.add(crate, crateLidTrim);

    // Spare battering timber lashed on bed floor
    const ramLogGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 1.15 * S], [0.085 * S, 1.24 * S], [0, 1.24 * S]], 10);
    ramLogGeo.rotateX(Math.PI * 0.5);
    const ramLog = makeMesh('cargo_spare_log', ramLogGeo, matWoodDark);
    ramLog.position.set(0.32 * S, L.bedFloorY + 0.145 * S, 0.08 * S);
    chassisPivot.add(ramLog);
    ramLogGeo.dispose();

    // Asymmetric Exterior Right-Rear Water Cask
    const caskGeo = makeLatheProfile([[0, 0], [0.12 * S, 0], [0.15 * S, 0.20 * S], [0.12 * S, 0.40 * S], [0, 0.40 * S]], 10);
    caskGeo.rotateX(Math.PI * 0.5);
    const cask = makeMesh('side_water_cask', caskGeo, matWoodDark);
    cask.position.set(-L.bedHalfW - 0.16 * S, L.bedFloorY + 0.48 * S, -L.bedHalfL + 0.42 * S);
    const caskStrap = makeMesh('side_cask_strap', makeRoundedBox(0.32 * S, 0.06 * S, 0.10 * S, 0.008 * S, 1, 2.3), matLeather);
    caskStrap.position.set(-L.bedHalfW - 0.10 * S, L.bedFloorY + 0.48 * S, -L.bedHalfL + 0.62 * S);
    chassisPivot.add(cask, caskStrap);
    caskGeo.dispose();

    // 8. Asymmetric Front-Left Hanging Storm Lantern (Localized Night Emissive)
    const cranePts = [
        [L.bedHalfW - 0.02 * S, L.bedFloorY + L.wallH - 0.06 * S, L.bedHalfL - 0.14 * S],
        [L.bedHalfW + 0.10 * S, L.lanternHookY + 0.12 * S, L.bedHalfL - 0.10 * S],
        [L.bedHalfW + 0.24 * S, L.lanternHookY + 0.04 * S, L.bedHalfL - 0.08 * S]
    ];
    const lanternCrane = makeMesh('lantern_crane_arm', makeTaperedTube(cranePts, 0.022 * S, 10, 6), matIron);
    chassisPivot.add(lanternCrane);

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', chassisPivot, [L.bedHalfW + 0.24 * S, L.lanternHookY + 0.02 * S, L.bedHalfL - 0.08 * S], {
        role: 'lantern_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-20, 20] }
    }));
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.04 * S, 0], [0.11 * S, -0.07 * S], [0.11 * S, -0.10 * S], [0, -0.10 * S]], 8);
    const lanternCap = makeMesh('lantern_cap', lanternCapGeo, matBrass);
    const lanternBaseGeo = makeLatheProfile([[0, -0.32 * S], [0.095 * S, -0.32 * S], [0.095 * S, -0.27 * S], [0, -0.27 * S]], 8);
    const lanternBase = makeMesh('lantern_base', lanternBaseGeo, matBrass);
    const lanternGlassGeo = makeLatheProfile([[0, -0.27 * S], [0.08 * S, -0.27 * S], [0.088 * S, -0.10 * S], [0, -0.10 * S]], 8);
    const lanternGlass = makeMesh('lantern_glass', lanternGlassGeo, matGlass, false);
    const lanternFlame = makeMesh('lantern_flame_core', new THREE.SphereGeometry(0.045 * S, 8, 6), matGlow, false);
    lanternFlame.position.set(0, -0.19 * S, 0);
    lanternPivot.add(lanternCap, lanternBase, lanternGlass, lanternFlame);
    lanternCapGeo.dispose();
    lanternBaseGeo.dispose();
    lanternGlassGeo.dispose();

    // 9. Structure Knob: Armored Arched Siege Canopy & Heraldic Pennant
    if (L.hasArmorCanopy) {
        const archHalfW = L.bedHalfW + 0.03 * S;
        const archBaseY = L.bedFloorY + L.wallH - 0.02 * S;
        const archRise = L.canopyTopY - archBaseY;

        for (let r = 0; r < 4; r++) {
            const rz = -L.bedHalfL + 0.14 * S + (r / 3) * (L.bedLen - 0.28 * S);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const ang = (k / 8) * Math.PI;
                ribPts.push([Math.cos(ang) * archHalfW, archBaseY + Math.sin(ang) * archRise, rz]);
            }
            const rib = makeMesh(`canopy_rib_${r + 1}`, makeTaperedTube(ribPts, 0.032 * S, 14, 6), matIron);
            chassisPivot.add(rib);
        }

        const canopyProfile = [];
        for (let k = 0; k <= 10; k++) {
            const ang = (k / 10) * Math.PI;
            canopyProfile.push([Math.cos(ang) * (archHalfW + 0.035 * S), Math.sin(ang) * (archRise + 0.035 * S)]);
        }
        for (let k = 10; k >= 0; k--) {
            const ang = (k / 10) * Math.PI;
            canopyProfile.push([Math.cos(ang) * (archHalfW - 0.015 * S), Math.sin(ang) * (archRise - 0.015 * S)]);
        }
        const canopyPath = [
            [0, archBaseY, -L.bedHalfL + 0.06 * S],
            [0, archBaseY, L.bedHalfL - 0.06 * S]
        ];
        const canopyGeo = makeLoftSurface(canopyPath, [
            { t: 0, profile: canopyProfile, scale: 1.0 },
            { t: 1, profile: canopyProfile, scale: 1.0 }
        ], { tubularSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
        const canopyShell = markNamedPart(makeMesh('siege_armor_canopy', canopyGeo, matCanopy));
        chassisPivot.add(canopyShell);
        canopyGeo.dispose();

        const ridgeBeam = makeMesh('canopy_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.08 * S, L.bedLen + 0.04 * S, 0.014 * S, 2, 2.3)), matWoodDark);
        ridgeBeam.position.set(0, L.canopyTopY + 0.045 * S, 0);
        chassisPivot.add(ridgeBeam);

        for (const sgn of [-1, 1]) {
            const slat = makeMesh(`canopy_armor_slat_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.06 * S, 0.14 * S, L.bedLen - 0.10 * S, 0.01 * S, 1, 2.3), matWood);
            slat.position.set(sgn * (archHalfW * 0.72), archBaseY + archRise * 0.72, 0);
            slat.rotation.z = sgn * 0.78;
            chassisPivot.add(slat);
        }

        // Asymmetric Right-Rear Tall Heraldic Siege Pennant
        const poleX = -L.bedHalfW - 0.04 * S;
        const poleZ = -L.bedHalfL + 0.16 * S;
        makeStrutBetween('siege_banner_pole', [poleX, L.bedFloorY + 0.20 * S, poleZ], [poleX, L.canopyTopY + 0.92 * S, poleZ], [0.024 * S, 0.018 * S], matWoodDark, { embed: 0.02 * S, parent: chassisPivot });
        const poleFinial = makeMesh('siege_banner_finial', new THREE.SphereGeometry(0.042 * S, 8, 6), matBrass);
        poleFinial.position.set(poleX, L.canopyTopY + 0.94 * S, poleZ);
        const bannerGeo = makeSubdividedSheet(0.02 * S, 0.72 * S, 0.012 * S, {
            segX: 2, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.25,
            curveZ: -0.14 * S, pleatAmp: 0.02 * S, pleatCount: 2, centered: false
        });
        bannerGeo.rotateY(Math.PI * 0.5);
        bannerGeo.rotateZ(-Math.PI * 0.5);
        const bannerMesh = markNamedPart(makeMesh('siege_banner_cloth', bannerGeo, matBanner));
        bannerMesh.position.set(poleX, L.canopyTopY + 0.76 * S, poleZ - 0.02 * S);
        chassisPivot.add(poleFinial, bannerMesh);
        bannerGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.045 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.bedFloorY + 0.05 * S, -0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('reins_anchor', yokePivot, [0, 0.24 * S, L.yokeLen], [0, 0, 0], { accepts: ['reins_anchor'] });

    addAutoCollider(chassisPivot, { name: 'col_cart_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(yokePivot, { name: 'col_yoke_hitch', type: 'box', parentNode: yokePivot, layer: 'vehicle' });
    addAutoCollider(tailgateOffset, { name: 'col_tailgate', type: 'box', parentNode: tailgatePivot, layer: 'vehicle' });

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