// Asset: siege_supply_wagon | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 16A wheeled_vehicle | Single-root chassis_pivot -> steered/rolling iron-shod spoked wheels, articulated tailgate ramp, supply chest & siege cargo

export const meta = {
    id: 'siege_supply_wagon',
    name: 'Siege Supply Wagon',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_tailgate', 'cargo_transport'],
    sceneTags: ['vehicle', 'wagon', 'siege', 'medieval', 'supply', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'iron_vanguard', 'ashen_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wagonLength: { type: 'number', group: 'proportion', default: 3.6, min: 3.2, max: 4.2, step: 0.2 },
        hasCanopyTarp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Siege Wagon', values: { colorway: 'royal_oak', accentColor: '', wagonLength: 3.6, hasCanopyTarp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Munitions Cart', values: { colorway: 'iron_vanguard', accentColor: '', wagonLength: 3.2, hasCanopyTarp: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Supply Train Open', values: { colorway: 'royal_oak', accentColor: '', wagonLength: 4.2, hasCanopyTarp: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Siege Convoy', values: { colorway: 'ashen_siege', accentColor: '#FF9E2C', wagonLength: 3.8, hasCanopyTarp: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Artillery Cart', values: { colorway: 'iron_vanguard', accentColor: '#C93B4B', wagonLength: 3.6, hasCanopyTarp: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_battering_ram', 'siege_trebuchet_cart', 'ironclad_war_horse', 'medieval_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeVaultedChestBox, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'iron_vanguard', 'ashen_siege'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wagonLength = clamp(options.wagonLength, 3.2, 4.2, 3.6);
    const hasCanopyTarp = options.hasCanopyTarp !== undefined ? Boolean(options.hasCanopyTarp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wagonLength, hasCanopyTarp, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { wood: '#9C6B3F', woodDark: '#6E4726', canvas: '#E8DCC4', cloth: '#C93B4B', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        iron_vanguard: { wood: '#7D5434', woodDark: '#4F341F', canvas: '#D5CBB8', cloth: '#2F6FD6', iron: '#2C323B', brass: '#C79B46', glow: '#FF9E2C' },
        ashen_siege: { wood: '#695849', woodDark: '#44382E', canvas: '#C5BEB2', cloth: '#8B323C', iron: '#252930', brass: '#B88940', glow: '#FF7B29' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const clothHex = resolveHex(accentColor, pal.cloth);
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedLenVal = wagonLength * 0.72 * S;
    const bedWVal = 1.60 * S;
    const rWheelVal = 0.48 * S;
    const bedFloorYVal = rWheelVal + 0.25 * S;
    const bedWallHVal = 0.62 * S;

    const L = strictLayout({
        S,
        wagonLen: wagonLength * S,
        bedLen: bedLenVal,
        bedW: bedWVal,
        rWheel: rWheelVal,
        tireW: 0.16 * S,
        trackHalfW: bedWVal * 0.5 + 0.19 * S,
        axleY: rWheelVal,
        frontAxleZ: bedLenVal * 0.33,
        rearAxleZ: -bedLenVal * 0.35,
        bedFloorY: bedFloorYVal,
        bedWallH: bedWallHVal,
        bedTopY: bedFloorYVal + bedWallHVal,
        canopyH: 0.94 * S,
        hasCanopyTarp
    });

    const matWood = makeMat('mat_wagon_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_wagon_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood' });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matIron = makeMat('mat_wagon_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal' });
    const matTireIron = makeMat('mat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', aoAxis: 'radial_x' });
    const matBrass = makeMat('mat_wagon_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matBrassStatic = makeMat('mat_wagon_brass_static', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matCanvas = makeMat('mat_wagon_canvas', 'primary_surface', { color: pal.canvas, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matCloth = makeMat('mat_wagon_cloth', 'cloth_accent', { color: clothHex, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matRope = makeMat('mat_wagon_rope', 'secondary_trim', { color: '#B59461', roughness: 0.86, metalness: 0.0, microKind: 'woven_basket' });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#FFF0C8', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const decalHeraldry = makeCanvasDecal('decal_siege_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.woodDark, primaryColor: clothHex, accentColor: pal.brass, transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('IV SIEGE', w * 0.5, h - 54, w - 96);
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const cx = rHex(applied.accentColor, p.cloth);
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wagon_wood) matByName.mat_wagon_wood.color.set(p.wood);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
        if (matByName.mat_wagon_wood_dark) matByName.mat_wagon_wood_dark.color.set(p.woodDark);
        if (matByName.mat_wagon_canvas) matByName.mat_wagon_canvas.color.set(p.canvas);
        if (matByName.mat_wagon_cloth) matByName.mat_wagon_cloth.color.set(cx);
        if (matByName.mat_wagon_iron) matByName.mat_wagon_iron.color.set(p.iron);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
        if (matByName.mat_wagon_brass) matByName.mat_wagon_brass.color.set(p.brass);
        if (matByName.mat_wagon_brass_static) matByName.mat_wagon_brass_static.color.set(p.brass);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(gx);
            setDayEmissive(matByName.mat_lantern_core, gx, 0.32);
            setNightEmissive(matByName.mat_lantern_core, gx, 1.75);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-6, 6] }
    }));

    // Undercarriage beams, cross-bolsters, leaf springs & draft shafts
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const beam = makeMesh(`chassis_beam_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, L.bedLen * 1.02, 0.016 * S, 2, 2.4)), matWoodDark);
        beam.position.set(sgn * L.bedW * 0.36, L.bedFloorY - 0.10 * S, 0);
        chassisPivot.add(beam);

        const shaft = makeMesh(`draft_shaft_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.085 * S, 1.18 * S, 0.016 * S, 2, 2.4)), matWoodDark);
        shaft.position.set(sgn * 0.44 * S, L.bedFloorY - 0.08 * S, L.bedLen * 0.5 + 0.52 * S);
        shaft.rotation.x = -0.06;
        chassisPivot.add(shaft);

        const ring = makeMesh(`hitch_ring_${tag}`, new THREE.TorusGeometry(0.055 * S, 0.014 * S, 6, 12), matIron);
        ring.position.set(sgn * 0.44 * S, L.bedFloorY - 0.04 * S, L.bedLen * 0.5 + 1.09 * S);
        chassisPivot.add(ring);
    }

    const yokeBar = makeMesh('draft_yoke_bar', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.095 * S, 0.10 * S, 0.018 * S, 2, 2.4)), matWood);
    yokeBar.position.set(0, L.bedFloorY - 0.05 * S, L.bedLen * 0.5 + 0.94 * S);
    chassisPivot.add(yokeBar);

    for (const [bTag, zPos] of [['front', L.frontAxleZ], ['mid', 0], ['rear', L.rearAxleZ]]) {
        const bolster = makeMesh(`cross_bolster_${bTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.94, 0.11 * S, 0.14 * S, 0.016 * S, 2, 2.4)), matWoodDark);
        bolster.position.set(0, L.bedFloorY - 0.12 * S, zPos);
        chassisPivot.add(bolster);
    }

    const turntableRing = makeMesh('front_turntable_ring', new THREE.TorusGeometry(0.32 * S, 0.032 * S, 6, 16), matIron);
    turntableRing.rotation.x = Math.PI * 0.5;
    turntableRing.position.set(0, L.axleY + 0.09 * S, L.frontAxleZ);
    chassisPivot.add(turntableRing);

    const springGeo = makeTaperedTube([[-0.0, 0.08 * S, -0.26 * S], [0, -0.02 * S, 0], [0, 0.08 * S, 0.26 * S]], 0.032 * S, 8, 6, { profile: 'rect', aspect: 0.55 });
    for (const [aTag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        for (const sgn of [-1, 1]) {
            const sp = makeMesh(`leaf_spring_${aTag}${sgn > 0 ? 'l' : 'r'}`, springGeo, matIron);
            sp.position.set(sgn * L.bedW * 0.36, L.axleY + 0.05 * S, zPos);
            chassisPivot.add(sp);
        }
    }
    springGeo.dispose();

    // Main Wagon Bed Deck & Flared Sideboards
    const bedDeck = markNamedPart(makeMesh('wagon_bed_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, 0.09 * S, L.bedLen, 0.016 * S, 2, 2.4)), matWood));
    bedDeck.position.set(0, L.bedFloorY - 0.03 * S, 0);
    chassisPivot.add(bedDeck);

    const frontBulkhead = markNamedPart(makeMesh('front_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.98, L.bedWallH * 1.12, 0.095 * S, 0.016 * S, 2, 2.4)), matWood));
    frontBulkhead.position.set(0, L.bedFloorY + L.bedWallH * 0.54, L.bedLen * 0.5 - 0.04 * S);
    chassisPivot.add(frontBulkhead);
    mountSurfaceDecal('decal_front_crest', frontBulkhead, decalHeraldry, [0.46 * S, 0.46 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const boardX = sgn * (L.bedW * 0.5 - 0.03 * S);
        const sideboard = markNamedPart(makeMesh(`sideboard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.bedWallH, L.bedLen, 0.014 * S, 2, 2.4)), matWood));
        sideboard.position.set(boardX, L.bedFloorY + L.bedWallH * 0.48, 0);
        sideboard.rotation.z = -sgn * 0.07;
        chassisPivot.add(sideboard);

        for (const [bIdx, yFrac] of [[0, 0.18], [1, 0.84]]) {
            const band = makeMesh(`iron_band_${tag}_${bIdx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.035 * S, 0.068 * S, L.bedLen * 0.99, 0.008 * S, 1, 2.5)), matIron);
            band.position.set(boardX + sgn * (0.042 * S + yFrac * 0.035 * S), L.bedFloorY + L.bedWallH * yFrac, 0);
            chassisPivot.add(band);
        }

        for (let i = 0; i < 4; i++) {
            const u = -0.45 + (i / 3) * 0.90;
            const post = makeMesh(`stanchion_${tag}_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.bedWallH * 1.12, 0.085 * S, 0.012 * S, 1, 2.4)), matWoodDark);
            post.position.set(boardX + sgn * 0.052 * S, L.bedFloorY + L.bedWallH * 0.50, u * L.bedLen);
            post.rotation.z = -sgn * 0.07;
            chassisPivot.add(post);
        }

        const pavise = makeMesh(`pavise_shield_${tag}`, makeRecessedPanel(0.055 * S, 0.42 * S, 0.58 * S, 0.038 * S, 0.022 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matIron);
        pavise.position.set(boardX + sgn * 0.095 * S, L.bedFloorY + L.bedWallH * 0.50, -0.06 * S);
        chassisPivot.add(pavise);
        mountSurfaceDecal(`decal_pavise_${tag}`, pavise, decalHeraldry, [0.42 * S, 0.30 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // Elevated Driver's Box Bench & Footboard
    const driverSeatY = L.bedTopY + 0.04 * S;
    const driverSeatZ = L.bedLen * 0.5 + 0.14 * S;
    const benchBase = makeMesh('driver_bench_base', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.84, 0.34 * S, 0.40 * S, 0.02 * S, 2, 2.4)), matWoodDark);
    benchBase.position.set(0, driverSeatY - 0.18 * S, driverSeatZ);
    const benchCushion = makeMesh('driver_bench_seat', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.88, 0.09 * S, 0.44 * S, 0.022 * S, 2, 2.3)), matCloth);
    benchCushion.position.set(0, driverSeatY, driverSeatZ);
    const benchBack = makeMesh('driver_bench_back', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.86, 0.30 * S, 0.075 * S, 0.018 * S, 2, 2.4)), matWood);
    benchBack.position.set(0, driverSeatY + 0.16 * S, driverSeatZ - 0.19 * S);
    const footboard = makeMesh('driver_footboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.78, 0.065 * S, 0.38 * S, 0.014 * S, 2, 2.4)), matWoodDark);
    footboard.position.set(0, L.bedFloorY + 0.14 * S, L.bedLen * 0.5 + 0.34 * S);
    footboard.rotation.x = 0.28;
    const reinsBar = makeMesh('reins_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.76, 0.05 * S, 0.05 * S, 0.012 * S, 1, 2.4)), matIron);
    reinsBar.position.set(0, L.bedFloorY + 0.42 * S, L.bedLen * 0.5 + 0.48 * S);
    chassisPivot.add(benchBase, benchCushion, benchBack, footboard, reinsBar);

    // Articulated Rear Tailgate Ramp (opens backward/downward with -X rotation)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedFloorY, -L.bedLen * 0.5], {
        role: 'tailgate_ramp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-openAmount * 1.48, 0, 0] });
    const gateSlab = makeMesh('tailgate_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.90, L.bedWallH * 0.96, 0.085 * S, 0.015 * S, 2, 2.4)), matWood);
    gateSlab.position.set(0, L.bedWallH * 0.48, 0);
    tailgateOffset.add(gateSlab);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strap = makeMesh(`tailgate_strap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.bedWallH * 0.88, 0.105 * S, 0.01 * S, 1, 2.4)), matIron);
        strap.position.set(sgn * L.bedW * 0.30, L.bedWallH * 0.46, 0);
        const hinge = makeMesh(`tailgate_hinge_${tag}`, new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.14 * S, 8), matBrassStatic);
        hinge.rotation.z = Math.PI * 0.5;
        hinge.position.set(sgn * L.bedW * 0.30, 0, 0);
        tailgateOffset.add(strap, hinge);
    }

    // Articulated Side Supply Chest (inside front-left bed)
    const chestX = 0.42 * S;
    const chestZ = L.bedLen * 0.24;
    const chestBase = makeMesh('supply_chest_base', makeRecessedPanel(0.46 * S, 0.32 * S, 0.58 * S, 0.04 * S, 0.06 * S, 0.01 * S, { upAxis: '+y' }), matWoodDark);
    chestBase.position.set(chestX, L.bedFloorY + 0.16 * S, chestZ);
    chassisPivot.add(chestBase);
    const supplyLidPivot = markNamedPart(mountPivotAtLocal('supply_lid_pivot', chassisPivot, [chestX, L.bedFloorY + 0.32 * S, chestZ - 0.27 * S], {
        role: 'chest_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const supplyLidOffset = makeOffsetGroup(supplyLidPivot, 'supply_lid_offset', { rot: [-openAmount * 1.15, 0, 0] });
    const lidGeo = makeVaultedChestBox(0.47 * S, 0.45 * S, 0.10 * S, 0.59 * S, 0.56 * S, 0.08 * S, { hollow: true, wallThickness: 0.03 * S });
    const supplyLidMesh = makeMesh('supply_chest_lid', lidGeo, matWood);
    supplyLidMesh.position.set(0, 0.04 * S, 0.27 * S);
    const supplyClasp = makeMesh('supply_chest_clasp', makeRoundedBox(0.08 * S, 0.09 * S, 0.04 * S, 0.008 * S, 1, 2.4), matBrassStatic);
    supplyClasp.position.set(0, 0.01 * S, 0.56 * S);
    supplyLidOffset.add(supplyLidMesh, supplyClasp);
    lidGeo.dispose();

    // Siege Munitions Cargo Load (Powder Kegs, Ammo Crate, Cannonballs, Spare Timber, Rope)
    const kegGeo = makeLatheProfile([
        [0, 0], [0.17 * S, 0], [0.22 * S, 0.12 * S], [0.23 * S, 0.27 * S],
        [0.22 * S, 0.42 * S], [0.17 * S, 0.54 * S], [0, 0.54 * S]
    ], 14);
    const kegHoopGeo = new THREE.TorusGeometry(0.222 * S, 0.016 * S, 6, 14);
    kegHoopGeo.rotateX(Math.PI * 0.5);
    for (const [kIdx, kx, kz] of [[1, -0.40 * S, L.bedLen * 0.22], [2, -0.42 * S, -0.10 * S]]) {
        const keg = makeMesh(`powder_keg_${kIdx}`, kegGeo, matWoodDark);
        keg.position.set(kx, L.bedFloorY + 0.01 * S, kz);
        keg.rotation.y = (rand() - 0.5) * 0.4;
        chassisPivot.add(keg);
        for (const [hIdx, hy] of [[0, 0.13 * S], [1, 0.41 * S]]) {
            const hoop = makeMesh(`keg_hoop_${kIdx}_${hIdx}`, kegHoopGeo, matIron);
            hoop.position.set(kx, L.bedFloorY + hy, kz);
            chassisPivot.add(hoop);
        }
    }
    kegGeo.dispose();
    kegHoopGeo.dispose();

    const ammoCrate = makeMesh('siege_ammo_crate', makeRecessedPanel(0.56 * S, 0.44 * S, 0.56 * S, 0.055 * S, 0.03 * S, 0.01 * S, { upAxis: '+y' }), matWood);
    ammoCrate.position.set(0.32 * S, L.bedFloorY + 0.22 * S, -L.bedLen * 0.20);
    ammoCrate.rotation.y = 0.06;
    chassisPivot.add(ammoCrate);

    const ballRack = makeMesh('cannonball_rack', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.07 * S, 0.52 * S, 0.012 * S, 1, 2.4)), matWoodDark);
    ballRack.position.set(-0.34 * S, L.bedFloorY + 0.035 * S, -L.bedLen * 0.26);
    chassisPivot.add(ballRack);

    const rBall = 0.105 * S;
    const ballGeo = new THREE.SphereGeometry(rBall, 12, 10);
    const ballOffsets = [[-0.11 * S, rBall, -0.11 * S], [0.11 * S, rBall, -0.11 * S], [-0.11 * S, rBall, 0.11 * S], [0.11 * S, rBall, 0.11 * S], [0, rBall * 2.42, 0]];
    for (const [bIdx, [bx, by, bz]] of ballOffsets.entries()) {
        const ball = makeMesh(`siege_ball_${bIdx}`, ballGeo, matIron);
        ball.position.set(-0.34 * S + bx, L.bedFloorY + 0.04 * S + by, -L.bedLen * 0.26 + bz);
        chassisPivot.add(ball);
    }
    ballGeo.dispose();

    const timberGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.08 * S, 0.96 * S], [0, 0.96 * S]], 10);
    timberGeo.rotateX(Math.PI * 0.5);
    for (const [tIdx, tx] of [[0, -0.06 * S], [1, 0.10 * S]]) {
        const log = makeMesh(`spare_timber_${tIdx}`, timberGeo, matWood);
        log.position.set(tx, L.bedFloorY + 0.085 * S, -0.44 * S);
        chassisPivot.add(log);
    }
    timberGeo.dispose();

    const ropeCoil = makeMesh('siege_rope_coil', new THREE.TorusGeometry(0.16 * S, 0.045 * S, 8, 16), matRope);
    ropeCoil.rotation.x = Math.PI * 0.5;
    ropeCoil.position.set(0.32 * S, L.bedFloorY + 0.47 * S, -L.bedLen * 0.20);
    chassisPivot.add(ropeCoil);

    // Optional Arched Canvas Canopy Tarp (Structure Knob)
    if (L.hasCanopyTarp) {
        const hoopHalfW = L.bedW * 0.5 + 0.02 * S;
        const hoopPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * (i / 10);
            hoopPts.push([Math.cos(ang) * hoopHalfW, L.bedTopY - 0.04 * S + Math.sin(ang) * L.canopyH, 0]);
        }
        const hoopGeo = makeTaperedTube(hoopPts, 0.032 * S, 16, 6);
        for (let i = 0; i < 4; i++) {
            const zPos = (-0.46 + (i / 3) * 0.92) * L.bedLen;
            const hoop = makeMesh(`canopy_hoop_${i}`, hoopGeo, matWoodDark);
            hoop.position.set(0, 0, zPos);
            chassisPivot.add(hoop);
        }
        hoopGeo.dispose();

        const ridgePole = makeMesh('canopy_ridge_pole', bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.065 * S, L.bedLen * 0.98, 0.012 * S, 1, 2.4)), matWoodDark);
        ridgePole.position.set(0, L.bedTopY + L.canopyH - 0.07 * S, 0);
        chassisPivot.add(ridgePole);

        const archOuter = [];
        const archInner = [];
        const rOuterX = hoopHalfW + 0.055 * S;
        const rOuterY = L.canopyH + 0.045 * S;
        const rInnerX = hoopHalfW - 0.005 * S;
        const rInnerY = L.canopyH - 0.015 * S;
        for (let i = 0; i <= 14; i++) {
            const a = -0.06 + (Math.PI + 0.12) * (i / 14);
            archOuter.push([Math.cos(a) * rOuterX, Math.sin(a) * rOuterY]);
        }
        for (let i = 14; i >= 0; i--) {
            const a = -0.06 + (Math.PI + 0.12) * (i / 14);
            archInner.push([Math.cos(a) * rInnerX, Math.sin(a) * rInnerY]);
        }
        const tarpGeo = makeBeveledExtrude([...archOuter, ...archInner], L.bedLen * 0.96, 0.018 * S, { axis: 'z', bevelSegments: 2 });
        const tarpMesh = markNamedPart(makeMesh('canopy_tarp', tarpGeo, matCanvas));
        tarpMesh.position.set(0, L.bedTopY - 0.03 * S, 0);
        chassisPivot.add(tarpMesh);
        tarpGeo.dispose();

        for (const sgn of [-1, 1]) {
            for (const [rIdx, zFrac] of [[0, -0.34], [1, 0], [2, 0.34]]) {
                makeStrutBetween(
                    `tarp_tie_rope_${sgn > 0 ? 'l' : 'r'}_${rIdx}`,
                    [sgn * (hoopHalfW + 0.04 * S), L.bedTopY - 0.02 * S, zFrac * L.bedLen],
                    [sgn * (L.bedW * 0.5 + 0.05 * S), L.bedFloorY + 0.12 * S, zFrac * L.bedLen],
                    0.012 * S, matRope, { parent: chassisPivot }
                );
            }
        }
    }

    // Hero Macro Asymmetry: Right Front Hanging Brass Siege Lantern + Left Rear War Banner & Side Pioneer Axe
    const lanternAnchor = [-L.bedW * 0.5 - 0.24 * S, L.bedTopY + 0.34 * S, L.bedLen * 0.5 + 0.02 * S];
    makeStrutBetween('lantern_bracket_arm', [-L.bedW * 0.5 + 0.02 * S, L.bedTopY - 0.04 * S, L.bedLen * 0.5 - 0.04 * S], lanternAnchor, 0.022 * S, matIron, { parent: chassisPivot });
    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', chassisPivot, lanternAnchor, {
        role: 'hanging_lantern', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-22, 22], z: [-22, 22] }
    }));
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.06 * S, 0.08 * S], [0.025 * S, 0.11 * S], [0, 0.11 * S]], 8);
    const lanternCap = makeMesh('lantern_cap', lanternCapGeo, matBrassStatic);
    lanternCap.position.set(0, -0.11 * S, 0);
    const lanternBase = makeMesh('lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.045 * S, 0.18 * S, 0.01 * S, 1, 2.4)), matBrassStatic);
    lanternBase.position.set(0, -0.32 * S, 0);
    const lanternGlass = makeMesh('lantern_glass', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.014 * S, 1, 2.4), matGlass, false);
    lanternGlass.position.set(0, -0.21 * S, 0);
    const lanternCore = makeMesh('lantern_flame_core', new THREE.SphereGeometry(0.045 * S, 8, 8), matLanternCore, false);
    lanternCore.position.set(0, -0.21 * S, 0);
    lanternPivot.add(lanternCap, lanternBase, lanternGlass, lanternCore);
    lanternCapGeo.dispose();

    const bannerX = L.bedW * 0.5 + 0.07 * S;
    const bannerZ = -L.bedLen * 0.42;
    const bannerPole = makeMesh('war_banner_pole', new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 1.85 * S, 8), matWoodDark);
    bannerPole.position.set(bannerX, L.bedFloorY + 0.96 * S, bannerZ);
    const bannerFinial = makeMesh('war_banner_finial', new THREE.OctahedronGeometry(0.06 * S, 0), matBrassStatic);
    bannerFinial.position.set(bannerX, L.bedFloorY + 1.91 * S, bannerZ);
    const bannerGeo = makeBeveledExtrude([[0, 0], [0, 0.36 * S], [-0.58 * S, 0.24 * S], [-0.46 * S, 0.18 * S], [-0.58 * S, 0.12 * S]], 0.022 * S, 0.005 * S, { axis: 'x' });
    const bannerFlag = makeMesh('war_banner_flag', bannerGeo, matCloth);
    bannerFlag.position.set(bannerX, L.bedFloorY + 1.48 * S, bannerZ);
    chassisPivot.add(bannerPole, bannerFinial, bannerFlag);
    bannerGeo.dispose();

    const axeHaft = makeMesh('pioneer_axe_haft', makeRoundedBox(0.036 * S, 0.048 * S, 0.78 * S, 0.01 * S, 1, 2.4), matWoodDark);
    axeHaft.position.set(L.bedW * 0.5 + 0.10 * S, L.bedFloorY + 0.16 * S, L.bedLen * 0.22);
    axeHaft.rotation.x = 0.18;
    const axeBlade = makeMesh('pioneer_axe_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.18 * S, 0.16 * S, 0.008 * S, 1, 2.5)), matIron);
    axeBlade.position.set(L.bedW * 0.5 + 0.105 * S, L.bedFloorY + 0.18 * S, L.bedLen * 0.22 + 0.30 * S);
    chassisPivot.add(axeHaft, axeBlade);

    // 4 Articulated Spoked Iron-Shod Wagon Wheels & Curved Iron Fenders
    const wheelRimGeo = makeLatheProfile([
        [L.rWheel - 0.03 * S, -L.tireW * 0.5], [L.rWheel, -L.tireW * 0.5],
        [L.rWheel, L.tireW * 0.5], [L.rWheel - 0.03 * S, L.tireW * 0.5],
        [L.rWheel - 0.03 * S, -L.tireW * 0.5]
    ], 18);
    wheelRimGeo.rotateZ(Math.PI * 0.5);

    const felloeGeo = makeLatheProfile([
        [L.rWheel - 0.105 * S, -L.tireW * 0.44], [L.rWheel - 0.028 * S, -L.tireW * 0.44],
        [L.rWheel - 0.028 * S, L.tireW * 0.44], [L.rWheel - 0.105 * S, L.tireW * 0.44],
        [L.rWheel - 0.105 * S, -L.tireW * 0.44]
    ], 18);
    felloeGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -0.14 * S], [0.105 * S, -0.14 * S], [0.135 * S, -0.06 * S],
        [0.135 * S, 0.06 * S], [0.105 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    hubGeo.rotateZ(Math.PI * 0.5);

    const spokeGeo = makeRoundedBox(0.048 * S, L.rWheel * 0.82, 0.056 * S, 0.01 * S, 1, 2.4);
    const fenderGeo = new THREE.TorusGeometry(L.rWheel + 0.08 * S, 0.034 * S, 6, 14, Math.PI * 0.82);
    fenderGeo.rotateY(Math.PI * 0.5);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.axleY, zPos], [L.trackHalfW, L.axleY, zPos], 0.055 * S, matIron, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fender = makeMesh(`wheel_fender_${axleTag}${side}`, fenderGeo, matIron);
            fender.position.set(sgn * (L.trackHalfW - 0.02 * S), L.axleY, zPos);
            fender.rotation.x = Math.PI * 0.09;
            chassisPivot.add(fender);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.axleY, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.axleY, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });

            wPivot.add(
                makeMesh(`wheel_tire_${axleTag}${side}`, wheelRimGeo, matTireIron),
                makeMesh(`wheel_felloe_${axleTag}${side}`, felloeGeo, matWheelWood),
                makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matTireIron)
            );
            const cap = makeMesh(`wheel_cap_${axleTag}${side}`, new THREE.CylinderGeometry(0.055 * S, 0.068 * S, 0.06 * S, 8), matBrass);
            cap.rotation.z = Math.PI * 0.5;
            cap.position.set(sgn * 0.145 * S, 0, 0);
            wPivot.add(cap);

            for (let k = 0; k < 8; k++) {
                const ang = (k / 8) * Math.PI * 2;
                const spoke = makeMesh(`wheel_spoke_${axleTag}${side}_${k}`, spokeGeo, matWheelWood);
                spoke.rotation.x = ang;
                spoke.position.set(0, Math.cos(ang) * L.rWheel * 0.44, Math.sin(ang) * L.rWheel * 0.44);
                wPivot.add(spoke);
            }
        }
    }
    wheelRimGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();
    spokeGeo.dispose();
    fenderGeo.dispose();

    // Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, driverSeatY + 0.05 * S, driverSeatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('reins_anchor', chassisPivot, [0, L.bedFloorY + 0.02 * S, L.bedLen * 0.5 + 0.94 * S], [0, 0, 0], { accepts: ['reins_anchor'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.bedFloorY + 0.05 * S, 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [0, L.bedFloorY + 0.05 * S, -0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_wagon_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(tailgateOffset, { name: 'col_wagon_tailgate', type: 'box', parentNode: tailgatePivot, layer: 'vehicle' });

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