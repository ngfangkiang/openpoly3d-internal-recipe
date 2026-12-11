// Asset: rts_resource_depot | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Role: Armored RTS Resource Drop-Off Depot with twin mineral silos, recessed harvester bay, ore hopper & optional rotating scanner/crane.
// Rig: static_diorama (zeroed bay_door_pivot & optional radar_pivot, bottom-center pivot, vinyl_chibi proportions).

export const meta = {
    id: 'rts_resource_depot',
    name: 'RTS Resource Depot',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'resource_dropoff', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['rts', 'depot', 'resource', 'refinery', 'base', 'building', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_vanguard', options: ['cobalt_vanguard', 'crimson_dominion', 'amber_syndicate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        siloTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasRadarAndCrane: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cobalt Vanguard Depot',
            values: { colorway: 'cobalt_vanguard', accentColor: '', footprintWidth: 4.6, siloTier: 2, hasRadarAndCrane: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Outpost Depot',
            values: { colorway: 'cobalt_vanguard', accentColor: '', footprintWidth: 4.0, siloTier: 1, hasRadarAndCrane: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Dominion Refinery',
            values: { colorway: 'crimson_dominion', accentColor: '', footprintWidth: 5.2, siloTier: 2, hasRadarAndCrane: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Syndicate',
            values: { colorway: 'amber_syndicate', accentColor: '#00E5FF', footprintWidth: 4.6, siloTier: 1, hasRadarAndCrane: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Armored Bulk Silo',
            values: { colorway: 'crimson_dominion', accentColor: '#FF9E2C', footprintWidth: 4.9, siloTier: 2, hasRadarAndCrane: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_harvester_truck', 'rts_command_center', 'rts_laser_turret', 'rts_crystal_node'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_vanguard', 'crimson_dominion', 'amber_syndicate'], 'cobalt_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const siloTier = clampInt(options.siloTier, 1, 2, 2);
    const hasRadarAndCrane = options.hasRadarAndCrane !== undefined ? Boolean(options.hasRadarAndCrane) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, siloTier, hasRadarAndCrane, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cobalt_vanguard: { armor: '#2F6FD6', trim: '#3D4654', concrete: '#727A86', ore: '#00E5FF', glow: '#00E5FF', brass: '#D4A24C' },
        crimson_dominion: { armor: '#C43A47', trim: '#383B44', concrete: '#6C7078', ore: '#FF9E2C', glow: '#FF9E2C', brass: '#D6A448' },
        amber_syndicate: { armor: '#D4902A', trim: '#394048', concrete: '#757B82', ore: '#4CE08A', glow: '#FF9E2C', brass: '#C8B060' }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_vanguard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hallW = footprintWidth * 0.72 * S;
    const hallH = 2.35 * S;
    const hallD = 2.85 * S;
    const plinthW = (footprintWidth + 1.15) * S;
    const plinthH = 0.28 * S;
    const plinthD = 4.95 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const hallZ = -0.32 * S;
    const roofCapH = 0.24 * S;
    const roofTopY = wallBaseY + hallH + roofCapH - 0.04 * S;

    const L = strictLayout({
        S,
        plinthW, plinthH, plinthD,
        hallW, hallH, hallD, hallZ, wallBaseY,
        roofCapH, roofTopY,
        wallTaper: 0.91,
        bayW: Math.min(hallW * 0.56, 2.05 * S),
        bayH: 1.56 * S,
        bayD: 0.42 * S,
        rSilo: (siloTier >= 2 ? 0.56 : 0.48) * S,
        siloH: (siloTier >= 2 ? 2.65 : 1.78) * S,
        siloX: hallW * 0.30,
        siloZ: hallZ - hallD * 0.5 - 0.36 * S,
        hopperX: -(hallW * 0.5 + 0.56 * S),
        hopperZ: hallZ + 0.22 * S,
        hopperW: 0.92 * S,
        hopperH: 1.08 * S,
        hopperD: 1.18 * S,
        craneX: hallW * 0.5 + 0.54 * S,
        craneZ: hallZ + 0.34 * S,
        rBollard: 0.095 * S,
        rStack: 0.14 * S,
        rDish: 0.52 * S,
        smoothness: roleProfile.smoothness || 2.38
    });

    const matConcrete = makeMat('mat_depot_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matAsphalt = makeMat('mat_depot_asphalt', 'stone_mineral', {
        color: '#343A44', roughness: 0.88, metalness: 0.02
    });
    const matArmor = makeMat('mat_depot_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_depot_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.24, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_depot_metal', 'metal_hardware', {
        color: '#A4B2C2', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_depot_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_depot_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_depot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matOre = makeMat('mat_depot_ore', 'emissive_core', {
        color: pal.ore, roughness: 0.18, metalness: 0.10,
        emissive: pal.ore, emissiveIntensity: nightMode ? 1.35 : 0.42,
        dayEmissive: pal.ore, dayEmissiveIntensity: 0.42,
        nightEmissive: pal.ore, nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_vanguard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_depot_armor) matByName.mat_depot_armor.color.set(p.armor);
        if (matByName.mat_depot_trim) matByName.mat_depot_trim.color.set(p.trim);
        if (matByName.mat_depot_concrete) matByName.mat_depot_concrete.color.set(p.concrete);
        if (matByName.mat_depot_brass) matByName.mat_depot_brass.color.set(p.brass);
        if (matByName.mat_depot_ore) {
            matByName.mat_depot_ore.color.set(p.ore);
            setDayEmissive(matByName.mat_depot_ore, p.ore, 0.42);
            setNightEmissive(matByName.mat_depot_ore, p.ore, 1.35);
        }
        if (matByName.mat_depot_glow) {
            matByName.mat_depot_glow.color.set(g);
            setDayEmissive(matByName.mat_depot_glow, g, 0.35);
            setNightEmissive(matByName.mat_depot_glow, g, 1.55);
        }
    });

    // 1. Concrete Foundation Plinth & Forward Harvester Loading Apron
    const plinth = markNamedPart(makeMesh('depot_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, L.smoothness), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apronW = Math.min(L.plinthW - 0.72 * S, L.bayW + 1.15 * S);
    const apronD = 1.48 * S;
    const apronZ = L.plinthD * 0.5 - apronD * 0.5 - 0.16 * S;
    const apronPad = markNamedPart(makeMesh('depot_loading_apron', makeRoundedBox(apronW, 0.05 * S, apronD, 0.02 * S, 1, 2.5), matAsphalt));
    apronPad.position.set(0, L.plinthH + 0.012 * S, apronZ);
    animGroup.add(apronPad);

    const apronDecalMat = makeCanvasDecal('mat_depot_apron_stripes', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        const stripeW = 46;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + stripeW, 0);
            ctx2d.lineTo(x + stripeW + 64, 72);
            ctx2d.lineTo(x + 64, 72);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(x, h - 72);
            ctx2d.lineTo(x + stripeW, h - 72);
            ctx2d.lineTo(x + stripeW + 64, h);
            ctx2d.lineTo(x + 64, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = 'rgba(235, 240, 248, 0.85)';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 96, w - 48, h - 192);
        ctx2d.fillStyle = '#EBF0F8';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DROP ZONE', w * 0.5, h * 0.5, w - 96);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.05 });
    mountSurfaceDecal('depot_apron_decal', apronPad, apronDecalMat, [apronW * 0.86, apronD * 0.78], {
        face: '+y', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Corner Safety Bollards (clamped strictly inside plinth)
    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.25, 0], [L.rBollard * 1.25, 0.08 * S],
        [L.rBollard, 0.11 * S], [L.rBollard * 0.92, 0.36 * S],
        [L.rBollard * 0.65, 0.42 * S], [0, 0.43 * S]
    ], lodSeg(12, 8));
    const bolX = L.plinthW * 0.5 - 0.28 * S;
    const bolZ = L.plinthD * 0.5 - 0.28 * S;
    for (const [bi, bx, bz] of [[1, bolX, bolZ], [2, -bolX, bolZ], [3, bolX, -bolZ], [4, -bolX, -bolZ]]) {
        const bol = makeMesh(`depot_bollard_${bi}`, bollardGeo, matBrass);
        bol.position.set(bx, L.plinthH - 0.02 * S, bz);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // 2. Primary Armored Depot Hall, Dado Skirt, Corner Buttresses & Stepped Roof Cap
    const hull = markNamedPart(makeMesh('depot_main_hull', makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.14 * S, 2, L.smoothness, L.wallTaper), matArmor));
    hull.position.set(0, L.wallBaseY + L.hallH * 0.5, L.hallZ);
    animGroup.add(hull);

    const dadoH = 0.50 * S;
    const dado = makeMesh('depot_armor_dado', makeRoundedBox(L.hallW + 0.12 * S, dadoH, L.hallD + 0.12 * S, 0.06 * S, 2, 2.45), matTrim);
    dado.position.set(0, L.wallBaseY + dadoH * 0.5, L.hallZ);
    animGroup.add(dado);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.hallH * 0.88, 0.32 * S, 0.04 * S, 2, 2.5, 0.78));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bt = makeMesh(`depot_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTrim);
            bt.position.set(sx * (L.hallW * 0.46), L.wallBaseY + L.hallH * 0.44, L.hallZ + sz * (L.hallD * 0.46));
            animGroup.add(bt);
        }
    }
    buttressGeo.dispose();

    const roofCapW = L.hallW * L.wallTaper + 0.18 * S;
    const roofCapD = L.hallD * L.wallTaper + 0.18 * S;
    const roofCap = markNamedPart(makeMesh('depot_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(roofCapW, L.roofCapH, roofCapD, 0.06 * S, 2, 2.4)), matTrim));
    roofCap.position.set(0, L.wallBaseY + L.hallH + L.roofCapH * 0.5 - 0.04 * S, L.hallZ);
    animGroup.add(roofCap);

    // Top-Down Roof Details: Recessed Cooling Vent + Circular Helipad/Depot Emblem + 4 Corner Beacons
    const roofVent = makeMesh('depot_roof_vent', makeRecessedPanel(1.18 * S, 0.16 * S, 0.86 * S, 0.10 * S, 0.09 * S, 0.02 * S, { upAxis: '+y' }), matMetal);
    roofVent.position.set(-L.hallW * 0.18, L.roofTopY + 0.06 * S, L.hallZ - 0.24 * S);
    animGroup.add(roofVent);

    const roofEmblemPad = makeMesh('depot_roof_emblem_pad', makeLatheProfile([
        [0, 0], [0.56 * S, 0], [0.56 * S, 0.04 * S], [0.52 * S, 0.06 * S], [0, 0.06 * S]
    ], lodSeg(20, 12)), matTrim);
    roofEmblemPad.position.set(-L.hallW * 0.18, L.roofTopY - 0.01 * S, L.hallZ + 0.56 * S);
    animGroup.add(roofEmblemPad);

    const roofEmblemMat = makeCanvasDecal('mat_depot_roof_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
            bgColor: pal.trim, primaryColor: pal.brass, accentColor: glowHex
        });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 124px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('R', w * 0.5, h * 0.52, w * 0.65);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('depot_roof_emblem_decal', roofEmblemPad, roofEmblemMat, [0.92 * S, 0.92 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const beaconBaseGeo = makeRoundedBox(0.18 * S, 0.10 * S, 0.18 * S, 0.02 * S, 1, 2.5);
    const beaconLensGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.065 * S, 0.09 * S], [0.042 * S, 0.13 * S], [0, 0.14 * S]
    ], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * (roofCapW * 0.44);
            const bz = L.hallZ + sz * (roofCapD * 0.44);
            const bBase = makeMesh(`depot_beacon_base_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, beaconBaseGeo, matMetal);
            bBase.position.set(bx, L.roofTopY + 0.03 * S, bz);
            const bLens = makeMesh(`depot_beacon_lens_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, beaconLensGeo, matGlow, false);
            bLens.position.set(bx, L.roofTopY + 0.07 * S, bz);
            animGroup.add(bBase, bLens);
        }
    }
    beaconBaseGeo.dispose(); beaconLensGeo.dispose();

    // 3. Front Recessed Harvester Loading Bay + Articulated Blast Shutter (Zero Blind-Sealed Door)
    const bayCenterY = L.wallBaseY + L.bayH * 0.5 + 0.04 * S;
    const wallFrontAtBayBot = L.hallZ + L.hallD * 0.5;
    const bayZ = wallFrontAtBayBot + 0.12 * S;
    const bayFrame = markNamedPart(makeMesh('depot_loading_bay', makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.16 * S, 0.28 * S, 0.028 * S), matTrim));
    bayFrame.position.set(0, bayCenterY, bayZ);
    animGroup.add(bayFrame);

    const bayGlowStrip = makeMesh('depot_bay_intake_glow', makeRoundedBox(L.bayW - 0.40 * S, 0.10 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlow, false);
    bayGlowStrip.position.set(0, bayCenterY + L.bayH * 0.36, bayZ + 0.04 * S);
    animGroup.add(bayGlowStrip);

    // Articulated vertical-sliding blast shutter inside bay recess
    const bayDoorPivot = mountPivotAtLocal('bay_door_pivot', animGroup, [0, bayCenterY - 0.06 * S, bayZ + 0.04 * S], {
        role: 'bay_shutter',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['y'],
        limitsMeters: { y: [0, 0.88 * S] },
        defaultOpenRatio: 0.25
    });
    const bayDoorOffset = makeOffsetGroup(bayDoorPivot, 'bay_door_offset', { rot: [0, 0, 0], pos: [0, 0.22 * S, 0] });
    const shutterPanel = markNamedPart(makeMesh('depot_blast_shutter', makeRoundedBox(L.bayW - 0.36 * S, L.bayH * 0.62, 0.07 * S, 0.018 * S, 1, 2.5), matMetal));
    bayDoorOffset.add(shutterPanel);
    for (const ry of [-0.26 * S, 0, 0.26 * S]) {
        const rib = makeMesh(`depot_shutter_rib_${ry > 0 ? 't' : ry < 0 ? 'b' : 'm'}`, makeRoundedBox(L.bayW - 0.42 * S, 0.06 * S, 0.095 * S, 0.012 * S, 1, 2.6), matTrim);
        rib.position.set(0, ry, 0.01 * S);
        bayDoorOffset.add(rib);
    }

    // Bay Overhead Canopy & Struts + Lintel Plaque Decal
    const canopyY = bayCenterY + L.bayH * 0.5 + 0.14 * S;
    const bayCanopy = markNamedPart(makeMesh('depot_bay_canopy', makeRoundedBox(L.bayW + 0.42 * S, 0.16 * S, 0.74 * S, 0.035 * S, 2, 2.4), matArmor));
    bayCanopy.position.set(0, canopyY, bayZ + 0.26 * S);
    bayCanopy.rotation.x = 0.16;
    animGroup.add(bayCanopy);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `depot_canopy_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.bayW * 0.46), canopyY - 0.44 * S, bayZ + 0.06 * S],
            [sx * (L.bayW * 0.46), canopyY - 0.04 * S, bayZ + 0.52 * S],
            0.045 * S, matMetal, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const headerPlaque = makeMesh('depot_header_plaque', makeRoundedBox(L.bayW * 0.72, 0.28 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTrim);
    headerPlaque.position.set(0, canopyY + 0.20 * S, bayZ + 0.04 * S);
    animGroup.add(headerPlaque);

    const plaqueMat = makeCanvasDecal('mat_depot_header_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DEPOT 01', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('depot_header_decal', headerPlaque, plaqueMat, [L.bayW * 0.66, 0.22 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 4. Twin Rear Armored Resource Silos (Driven by siloTier structure knob)
    const siloProfile = [
        [0, 0], [L.rSilo * 1.12, 0], [L.rSilo * 1.12, 0.16 * S],
        [L.rSilo, 0.22 * S], [L.rSilo, L.siloH - 0.34 * S],
        [L.rSilo * 0.90, L.siloH - 0.12 * S], [L.rSilo * 0.56, L.siloH - 0.03 * S],
        [0, L.siloH]
    ];
    const siloGeo = makeLatheProfile(siloProfile, lodSeg(18, 12));
    const siloBandGeo = makeLatheProfile([
        [0, 0], [L.rSilo * 1.07, 0], [L.rSilo * 1.07, 0.12 * S], [0, 0.12 * S]
    ], lodSeg(18, 12));
    const siloMeshes = [];
    for (const [si, sx] of [[-1, -L.siloX], [1, L.siloX]]) {
        const tag = si > 0 ? 'l' : 'r';
        const silo = markNamedPart(makeMesh(`depot_silo_${tag}`, siloGeo, matMetal));
        silo.position.set(sx, L.wallBaseY, L.siloZ);
        animGroup.add(silo);
        siloMeshes.push(silo);

        const bandCount = siloTier >= 2 ? 3 : 2;
        for (let b = 0; b < bandCount; b++) {
            const by = L.wallBaseY + (0.48 + b * (siloTier >= 2 ? 0.72 : 0.64)) * S;
            const band = makeMesh(`depot_silo_${tag}_band_${b + 1}`, siloBandGeo, matArmor);
            band.position.set(sx, by, L.siloZ);
            animGroup.add(band);
        }

        // Transfer pipe bridging silo into main hull
        makeStrutBetween(
            `depot_silo_${tag}_pipe`,
            [sx, L.wallBaseY + L.siloH * 0.58, L.siloZ + L.rSilo * 0.65],
            [sx * 0.86, L.wallBaseY + L.siloH * 0.52, L.hallZ - L.hallD * 0.36],
            0.095 * S, matTrim, { parent: animGroup, embed: 0.04 * S }
        );

        // Tier 2 upgrade: Glowing vertical resource level sight-glass
        if (siloTier >= 2) {
            const gaugeCore = makeMesh(`depot_silo_${tag}_gauge_core`, makeRoundedBox(0.14 * S, 1.15 * S, 0.10 * S, 0.02 * S, 1, 2.5), matOre, false);
            gaugeCore.position.set(sx, L.wallBaseY + 1.24 * S, L.siloZ - L.rSilo - 0.01 * S);
            const gaugeGlass = makeMesh(`depot_silo_${tag}_gauge_glass`, makeRoundedBox(0.20 * S, 1.22 * S, 0.14 * S, 0.03 * S, 1, 2.5), matGlass, false);
            gaugeGlass.position.set(sx, L.wallBaseY + 1.24 * S, L.siloZ - L.rSilo - 0.02 * S);
            animGroup.add(gaugeCore, gaugeGlass);
        }
    }
    siloGeo.dispose(); siloBandGeo.dispose();

    if (siloTier >= 2) {
        const bridge = markNamedPart(makeMesh('depot_silo_catwalk', makeRoundedBox(L.siloX * 2.0 + 0.32 * S, 0.10 * S, 0.42 * S, 0.02 * S, 1, 2.5), matTrim));
        bridge.position.set(0, L.wallBaseY + L.siloH - 0.42 * S, L.siloZ);
        animGroup.add(bridge);
    }

    // 5. Rear Exhaust Stacks & Cooling Manifold (Back-3/4 Polish)
    const rearRad = makeMesh('depot_rear_radiator', makeRecessedPanel(1.12 * S, 0.72 * S, 0.22 * S, 0.09 * S, 0.12 * S, 0.02 * S, { upAxis: '-z' }), matTrim);
    rearRad.position.set(0, L.wallBaseY + 1.18 * S, L.hallZ - L.hallD * 0.5 - 0.04 * S);
    animGroup.add(rearRad);

    const stackGeo = makeLatheProfile([
        [0, 0], [L.rStack * 1.15, 0], [L.rStack * 1.05, 0.16 * S],
        [L.rStack * 0.88, 0.88 * S], [L.rStack * 1.08, 0.96 * S],
        [L.rStack * 0.96, 1.04 * S], [0, 1.04 * S]
    ], lodSeg(14, 8));
    for (const [ei, ex] of [[1, L.hallW * 0.24], [2, L.hallW * 0.36]]) {
        const stack = makeMesh(`depot_exhaust_stack_${ei}`, stackGeo, matTrim);
        stack.position.set(ex, L.roofTopY - 0.06 * S, L.hallZ - L.hallD * 0.30);
        animGroup.add(stack);
    }
    stackGeo.dispose();

    // 6. Hero Asymmetric Side Ore Crusher Hopper (-X flank, strictly inside plinth)
    const hopperPed = makeMesh('depot_hopper_pedestal', makeRoundedBox(L.hopperW + 0.12 * S, 0.34 * S, L.hopperD + 0.12 * S, 0.04 * S, 1, 2.5), matTrim);
    hopperPed.position.set(L.hopperX, L.wallBaseY + 0.17 * S, L.hopperZ);
    const hopperBin = markNamedPart(makeMesh('depot_ore_hopper', makeRoundedBox(L.hopperW, L.hopperH, L.hopperD, 0.06 * S, 2, 2.4, 1.18), matArmor));
    hopperBin.position.set(L.hopperX, L.wallBaseY + 0.30 * S + L.hopperH * 0.5, L.hopperZ);
    animGroup.add(hopperPed, hopperBin);

    // Chiseled glowing ore crystals nested inside the hopper top
    const oreOffsets = [[-0.18, 0.02, -0.22], [0.16, 0.06, -0.10], [-0.04, 0.10, 0.16], [0.20, -0.02, 0.24], [-0.22, 0.04, 0.06]];
    for (let oi = 0; oi < oreOffsets.length; oi++) {
        const [ox, oy, oz] = oreOffsets[oi];
        const oreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob((0.17 + (oi % 3) * 0.03) * S, {
            wSeg: 6, hSeg: 5, amp: 0.22, scaleX: 1.0, scaleY: 1.35, scaleZ: 0.9, seed: 41 + oi * 17
        })));
        const oreChunk = makeMesh(`depot_ore_chunk_${oi + 1}`, oreGeo, matOre);
        oreChunk.position.set(L.hopperX + ox * S, L.wallBaseY + 0.30 * S + L.hopperH + oy * S, L.hopperZ + oz * S);
        oreChunk.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
        animGroup.add(oreChunk);
    }

    // Conveyor chute linking ore hopper into main hull
    const chute = makeMesh('depot_ore_chute', makeRoundedBox(0.72 * S, 0.34 * S, 0.58 * S, 0.04 * S, 1, 2.5), matMetal);
    chute.position.set(L.hopperX + L.hopperW * 0.52, L.wallBaseY + 0.98 * S, L.hopperZ);
    chute.rotation.z = 0.26;
    animGroup.add(chute);

    // 7. Optional Roof Scanner Radar + Side Gantry Crane (Driven by hasRadarAndCrane structure knob)
    if (hasRadarAndCrane) {
        const radarBaseX = L.hallW * 0.20;
        const radarBaseZ = L.hallZ + 0.28 * S;
        const radarPed = makeMesh('depot_radar_pedestal', makeLatheProfile([
            [0, 0], [0.34 * S, 0], [0.30 * S, 0.28 * S], [0.22 * S, 0.34 * S], [0, 0.34 * S]
        ], lodSeg(14, 10)), matTrim);
        radarPed.position.set(radarBaseX, L.roofTopY - 0.02 * S, radarBaseZ);
        animGroup.add(radarPed);

        const radarPivot = mountPivotAtLocal('radar_pivot', animGroup, [radarBaseX, L.roofTopY + 0.32 * S, radarBaseZ], {
            role: 'radar_scanner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const radarOffset = makeOffsetGroup(radarPivot, 'radar_dish_offset', { rot: [0.34, 0, 0], pos: [0, 0.24 * S, 0] });
        const radarMast = makeMesh('depot_radar_mast', makeRoundedBox(0.16 * S, 0.36 * S, 0.16 * S, 0.03 * S, 1, 2.5), matMetal);
        radarMast.position.set(0, 0.14 * S, 0);
        radarPivot.add(radarMast);

        const dishGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.02 * S], [L.rDish * 0.65, 0.09 * S],
            [L.rDish, 0.22 * S], [L.rDish * 0.96, 0.25 * S],
            [L.rDish * 0.56, 0.13 * S], [0, 0.07 * S]
        ], lodSeg(18, 12));
        dishGeo.rotateX(Math.PI * 0.5);
        const radarDish = markNamedPart(makeMesh('depot_radar_dish', dishGeo, matMetal));
        const feedHorn = makeMesh('depot_radar_feed', makeLatheProfile([
            [0, 0], [0.05 * S, 0], [0.035 * S, 0.28 * S], [0.06 * S, 0.32 * S], [0, 0.35 * S]
        ], lodSeg(10, 8)), matGlow, false);
        feedHorn.rotation.x = Math.PI * 0.5;
        feedHorn.position.set(0, 0, 0.05 * S);
        radarOffset.add(radarDish, feedHorn);

        // Side Overhead Loading Gantry Crane (+X flank, strictly inside plinth)
        const gantryH = 2.05 * S;
        const postDz = 0.72 * S;
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `depot_crane_leg_${sz > 0 ? 'f' : 'b'}`,
                [L.craneX + 0.18 * S, L.wallBaseY, L.craneZ + sz * postDz],
                [L.craneX + 0.06 * S, L.wallBaseY + gantryH, L.craneZ + sz * postDz],
                0.075 * S, matBrass, { parent: animGroup, embed: 0.04 * S }
            );
            makeStrutBetween(
                `depot_crane_tie_${sz > 0 ? 'f' : 'b'}`,
                [L.craneX + 0.06 * S, L.wallBaseY + gantryH - 0.08 * S, L.craneZ + sz * postDz],
                [L.hallW * 0.44, L.wallBaseY + gantryH - 0.08 * S, L.craneZ + sz * postDz],
                0.065 * S, matTrim, { parent: animGroup, embed: 0.04 * S }
            );
        }
        const gantryBeam = markNamedPart(makeMesh('depot_crane_beam', makeRoundedBox(0.24 * S, 0.22 * S, postDz * 2.25, 0.03 * S, 1, 2.5), matBrass));
        gantryBeam.position.set(L.craneX + 0.06 * S, L.wallBaseY + gantryH, L.craneZ);
        const hoistCarriage = makeMesh('depot_crane_hoist', makeRoundedBox(0.34 * S, 0.26 * S, 0.40 * S, 0.04 * S, 1, 2.5), matTrim);
        hoistCarriage.position.set(L.craneX + 0.06 * S, L.wallBaseY + gantryH - 0.18 * S, L.craneZ + 0.12 * S);
        const magClamp = makeMesh('depot_crane_magnet', makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.24 * S, 0.09 * S], [0.16 * S, 0.15 * S], [0, 0.16 * S]
        ], lodSeg(14, 8)), matMetal);
        magClamp.position.set(L.craneX + 0.06 * S, L.wallBaseY + gantryH - 0.72 * S, L.craneZ + 0.12 * S);
        makeStrutBetween(
            'depot_crane_cable',
            [L.craneX + 0.06 * S, L.wallBaseY + gantryH - 0.26 * S, L.craneZ + 0.12 * S],
            [L.craneX + 0.06 * S, L.wallBaseY + gantryH - 0.60 * S, L.craneZ + 0.12 * S],
            0.024 * S, matMetal, { parent: animGroup, embed: 0.03 * S }
        );
        animGroup.add(gantryBeam, hoistCarriage, magClamp);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, apronZ + apronD * 0.25], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [-L.hallW * 0.18, L.roofTopY + 0.06 * S, L.hallZ + 0.56 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [0, L.wallBaseY + 0.65 * S, L.hallZ - L.hallD * 0.5 - 0.16 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [L.hallW * 0.24, L.roofTopY + 0.98 * S, L.hallZ - L.hallD * 0.30], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_depot_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hull, roofCap, bayFrame], { name: 'col_depot_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(siloMeshes, { name: 'col_depot_silos', type: 'box', parentNode: animGroup, layer: 'architecture' });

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