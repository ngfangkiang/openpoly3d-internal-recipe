// Asset: rts_factory_bay | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama + bay_door_pivot & radar_yaw_pivot
// Features: Deep recessed assembly bay, sliding blast shutter, gantry frame, asymmetric fuel silo & rotating radar

export const meta = {
    id: 'rts_factory_bay',
    name: 'RTS Factory Bay',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'articulated_bay_door', 'rotating_radar', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'factory', 'bay', 'hangar', 'base', 'building', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_blue', options: ['vanguard_blue', 'crimson_forge', 'desert_corps'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.0, step: 0.4 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasRadarAndSilo: { type: 'boolean', group: 'structure', default: true },
        bayDoorOpen: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Factory Bay',
            values: { colorway: 'vanguard_blue', accentColor: '', footprintWidth: 5.2, scale: 1.0, hasRadarAndSilo: true, bayDoorOpen: 0.35, nightMode: false }
        },
        compact_min: {
            label: 'Compact Field Bay',
            values: { colorway: 'desert_corps', accentColor: '', footprintWidth: 4.4, scale: 0.85, hasRadarAndSilo: false, bayDoorOpen: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Armor Plant',
            values: { colorway: 'crimson_forge', accentColor: '', footprintWidth: 6.0, scale: 1.15, hasRadarAndSilo: true, bayDoorOpen: 0.85, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Assembly',
            values: { colorway: 'vanguard_blue', accentColor: '#00E5FF', footprintWidth: 5.2, scale: 1.05, hasRadarAndSilo: true, bayDoorOpen: 0.9, nightMode: true }
        },
        alt_silhouette: {
            label: 'Wide Bare Hangar',
            values: { colorway: 'desert_corps', accentColor: '#FF9E2C', footprintWidth: 5.6, scale: 1.0, hasRadarAndSilo: false, bayDoorOpen: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['rts_command_bunker', 'rts_power_generator', 'rts_turret_emplacement', 'rts_armored_harvester'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_blue', 'crimson_forge', 'desert_corps'], 'vanguard_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.4, 6.0, 5.2);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const hasRadarAndSilo = options.hasRadarAndSilo !== undefined ? Boolean(options.hasRadarAndSilo) : true;
    const bayDoorOpen = clamp(options.bayDoorOpen, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, footprintWidth, scale: S, hasRadarAndSilo, bayDoorOpen, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_blue: { hull: '#386296', roof: '#4A5666', concrete: '#78808C', trim: '#2E3540', hazard: '#E8A825', silo: '#C8D1DC', glow: '#00E5FF' },
        crimson_forge: { hull: '#9E383F', roof: '#46424A', concrete: '#72757E', trim: '#2B2D34', hazard: '#F0AE28', silo: '#C6C2BC', glow: '#FF9E2C' },
        desert_corps: { hull: '#B59668', roof: '#5A554C', concrete: '#8E8474', trim: '#3B3936', hazard: '#E09222', silo: '#D5C7AE', glow: '#FFBE3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallH = 2.65 * S;
    const wallD = 3.8 * S;
    const plinthH = 0.28 * S;
    const plinthW = (footprintWidth + (hasRadarAndSilo ? 2.15 : 1.15)) * S;
    const plinthD = 5.45 * S;
    const wallCenterX = hasRadarAndSilo ? -0.34 * S : 0;
    const wallCenterZ = -0.35 * S;
    const wallBaseY = plinthH - 0.03 * S;
    const bayW = Math.min(2.75 * S, wallW * 0.56);
    const bayH = 1.94 * S;
    const bayD = 0.78 * S;
    const portalCenterZ = wallCenterZ + wallD * 0.5 + 0.24 * S;
    const portalFrontZ = portalCenterZ + bayD * 0.5;
    const roofBaseY = wallBaseY + wallH - 0.04 * S;
    const roofThick = 0.24 * S;
    const clerestoryH = 0.66 * S;
    const roofTopY = roofBaseY + roofThick + clerestoryH;
    const doorH = 1.48 * S;
    const doorMaxSlide = 0.96 * S;
    const siloX = wallCenterX + wallW * 0.5 + 0.66 * S;
    const siloZ = wallCenterZ - 0.15 * S;
    const rSilo = 0.52 * S;
    const siloH = 2.42 * S;
    const stackX = wallCenterX - wallW * 0.34;
    const stackZ = wallCenterZ - wallD * 0.5 - 0.24 * S;
    const stackTopY = wallBaseY + wallH + 0.92 * S;

    const L = strictLayout({
        S,
        plinthW, plinthH, plinthD,
        wallW, wallH, wallD, wallCenterX, wallCenterZ, wallBaseY,
        bayW, bayH, bayD, portalCenterZ, portalFrontZ,
        roofBaseY, roofThick, clerestoryH, roofTopY,
        doorH, doorMaxSlide,
        siloX, siloZ, rSilo, siloH,
        stackX, stackZ, stackTopY,
        hasRadarAndSilo
    });

    const matHull = makeMat('mat_factory_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.48, metalness: 0.14, hdrMetalness: 0.32, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matRoof = makeMat('mat_factory_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.56, metalness: 0.18, hdrMetalness: 0.42, microKind: 'panel_lines'
    });
    const matConcrete = makeMat('mat_factory_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matTrim = makeMat('mat_factory_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.42, hdrMetalness: 0.78
    });
    const matHazard = makeMat('mat_factory_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.44, metalness: 0.08
    });
    const matSilo = makeMat('mat_factory_silo', 'primary_surface', {
        color: pal.silo, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.58
    });
    const matSteel = makeMat('mat_factory_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_factory_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_factory_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.16, transparent: true, opacity: 0.74, depthWrite: false
    });
    const matGlow = makeMat('mat_factory_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_factory_hull) matByName.mat_factory_hull.color.set(p.hull);
        if (matByName.mat_factory_roof) matByName.mat_factory_roof.color.set(p.roof);
        if (matByName.mat_factory_concrete) matByName.mat_factory_concrete.color.set(p.concrete);
        if (matByName.mat_factory_trim) matByName.mat_factory_trim.color.set(p.trim);
        if (matByName.mat_factory_hazard) matByName.mat_factory_hazard.color.set(p.hazard);
        if (matByName.mat_factory_silo) matByName.mat_factory_silo.color.set(p.silo);
        if (matByName.mat_factory_glow) {
            matByName.mat_factory_glow.color.set(g);
            setDayEmissive(matByName.mat_factory_glow, g, 0.28);
            setNightEmissive(matByName.mat_factory_glow, g, 1.55);
        }
    });

    // 1. Stepped Reinforced Concrete Plinth & Rollout Apron
    const plinth = markNamedPart(makeMesh('factory_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apronW = L.bayW + 0.52 * S;
    const apronD = 0.92 * S;
    const apronPad = makeMesh('factory_rollout_apron', makeRoundedBox(apronW, 0.08 * S, apronD, 0.02 * S, 2, 2.5), matTrim);
    apronPad.position.set(L.wallCenterX, L.plinthH + 0.02 * S, L.portalFrontZ + apronD * 0.42);
    animGroup.add(apronPad);

    const apronDecalMat = makeCanvasDecal('mat_apron_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        const stripeW = 46;
        for (let i = -h; i < w + h; i += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + stripeW, 0);
            ctx2d.lineTo(i + stripeW - 72, h * 0.26);
            ctx2d.lineTo(i - 72, h * 0.26);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(i, h);
            ctx2d.lineTo(i + stripeW, h);
            ctx2d.lineTo(i + stripeW - 72, h * 0.74);
            ctx2d.lineTo(i - 72, h * 0.74);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EE';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(24, h * 0.34, w - 48, h * 0.32);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ROLLOUT ZONE // BAY-01', w * 0.5, h * 0.5, w - 76);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.04 });
    mountSurfaceDecal('apron_hazard_marking', apronPad, apronDecalMat, [apronW * 0.90, apronD * 0.82], {
        face: '+y', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. Primary Tapered Factory Hull, Dado & Corner Buttresses
    const hull = markNamedPart(makeMesh('factory_hull', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.10 * S, 2, 2.45, 0.92), matHull));
    hull.position.set(L.wallCenterX, L.wallBaseY + L.wallH * 0.5, L.wallCenterZ);
    animGroup.add(hull);

    const dadoH = 0.64 * S;
    const dado = makeMesh('factory_concrete_dado', makeRoundedBox(L.wallW + 0.12 * S, dadoH, L.wallD + 0.12 * S, 0.06 * S, 2, 2.5), matConcrete);
    dado.position.set(L.wallCenterX, L.wallBaseY + dadoH * 0.5, L.wallCenterZ);
    animGroup.add(dado);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.wallH + 0.08 * S, 0.36 * S, 0.05 * S, 2, 2.5, 0.90));
    const capRivetGeo = makeRoundedBox(0.12 * S, 0.08 * S, 0.12 * S, 0.02 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = L.wallCenterX + sx * (L.wallW * 0.47);
            const bz = L.wallCenterZ + sz * (L.wallD * 0.47);
            const buttress = makeMesh(`corner_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTrim);
            buttress.position.set(bx, L.wallBaseY + (L.wallH + 0.08 * S) * 0.5, bz);
            animGroup.add(buttress);

            const cap = makeMesh(`corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capRivetGeo, matBrass);
            cap.position.set(bx, L.wallBaseY + L.wallH + 0.09 * S, bz);
            animGroup.add(cap);
        }
    }
    buttressGeo.dispose();
    capRivetGeo.dispose();

    // 3. Deep Recessed Vehicle Assembly Bay Portal & Interior
    const bayPortal = markNamedPart(makeMesh('factory_bay_portal', makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.18 * S, 0.58 * S, 0.03 * S), matTrim));
    bayPortal.position.set(L.wallCenterX, L.wallBaseY + L.bayH * 0.5, L.portalCenterZ);
    animGroup.add(bayPortal);

    const bayHeaderH = 0.96 * S;
    const bayHeader = markNamedPart(makeMesh('bay_shutter_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.26 * S, bayHeaderH, L.bayD + 0.18 * S, 0.06 * S, 2, 2.45)), matHull));
    bayHeader.position.set(L.wallCenterX, L.wallBaseY + L.bayH + bayHeaderH * 0.42, L.portalCenterZ + 0.05 * S);
    animGroup.add(bayHeader);

    const headerTrim = makeMesh('bay_header_stripe', makeRoundedBox(L.bayW + 0.30 * S, 0.14 * S, L.bayD + 0.22 * S, 0.03 * S, 2, 2.5), matHazard);
    headerTrim.position.set(L.wallCenterX, L.wallBaseY + L.bayH - 0.02 * S, L.portalCenterZ + 0.05 * S);
    animGroup.add(headerTrim);

    const beaconBar = makeMesh('bay_header_beacon', makeRoundedBox(L.bayW * 0.56, 0.12 * S, 0.14 * S, 0.03 * S, 2, 2.4), matGlow, false);
    beaconBar.position.set(L.wallCenterX, L.wallBaseY + L.bayH + bayHeaderH * 0.66, L.portalFrontZ + 0.11 * S);
    animGroup.add(beaconBar);

    const interiorLight = makeMesh('bay_interior_light', makeRoundedBox(L.bayW * 0.62, 0.09 * S, 0.14 * S, 0.02 * S, 1, 2.5), matGlow, false);
    interiorLight.position.set(L.wallCenterX, L.wallBaseY + L.bayH - 0.24 * S, L.portalCenterZ + 0.08 * S);
    animGroup.add(interiorLight);

    const trackGeo = makeRoundedBox(0.14 * S, 0.05 * S, 0.52 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const track = makeMesh(`bay_floor_track_${sgn > 0 ? 'l' : 'r'}`, trackGeo, matSteel);
        track.position.set(L.wallCenterX + sgn * (L.bayW * 0.24), L.plinthH + 0.02 * S, L.portalCenterZ + 0.08 * S);
        animGroup.add(track);
    }
    trackGeo.dispose();

    const innerConsoleMat = makeCanvasDecal('mat_bay_inner_console', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#1B2430', primaryColor: '#4BA3E3', accentColor: glowHex });
        ctx2d.fillStyle = '#EAF6FF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CHASSIS READY', w * 0.5, h * 0.5, w - 64);
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.12, emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.25, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true });
    mountSurfaceDecal('bay_inner_console', bayPortal, innerConsoleMat, [L.bayW * 0.64, L.bayH * 0.44], {
        face: '+z', insideRecess: true, recessDepth: 0.58 * S, surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 4. Articulated Vertical Sliding Blast Door (Zeroed Rest Pose + Offset Sink)
    const bayDoorPivot = mountPivotAtLocal('bay_door_pivot', animGroup, [L.wallCenterX, L.wallBaseY + 0.18 * S, L.portalFrontZ - 0.12 * S], {
        role: 'bay_shutter',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.doorMaxSlide] },
        defaultOpenRatio: bayDoorOpen
    });
    const bayDoorOffset = makeOffsetGroup(bayDoorPivot, 'bay_door_offset', { rot: [0, 0, 0], pos: [0, bayDoorOpen * L.doorMaxSlide, 0] });

    const doorPanelW = L.bayW - 0.38 * S;
    const doorSlab = markNamedPart(makeMesh('bay_blast_door', bakeConvexEdgeHighlight(makeRoundedBox(doorPanelW, L.doorH, 0.12 * S, 0.025 * S, 2, 2.45)), matSilo));
    doorSlab.position.set(0, L.doorH * 0.5, 0);
    bayDoorOffset.add(doorSlab);

    const doorRibGeo = makeRoundedBox(doorPanelW - 0.08 * S, 0.10 * S, 0.16 * S, 0.02 * S, 1, 2.5);
    for (let r = 0; r < 3; r++) {
        const rib = makeMesh(`bay_door_rib_${r + 1}`, doorRibGeo, matTrim);
        rib.position.set(0, 0.24 * S + r * 0.48 * S, 0.01 * S);
        bayDoorOffset.add(rib);
    }
    doorRibGeo.dispose();

    const doorDecalMat = makeCanvasDecal('mat_bay_door_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.hull;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(0, 0, w, 44);
        ctx2d.fillRect(0, h - 44, w, 44);
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(24, 64, w - 48, h - 128);
        ctx2d.fillStyle = '#F5F8FC';
        ctx2d.font = 'bold 76px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BAY 01', w * 0.5, h * 0.44, w - 80);
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillText('ARMOR ASSEMBLY', w * 0.5, h * 0.67, w - 80);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.12 });
    mountSurfaceDecal('bay_door_stencil', doorSlab, doorDecalMat, [doorPanelW * 0.72, L.doorH * 0.46], {
        face: '+z', offsetUV: [0, 0.06 * S], surfaceOffset: 0.028 * S, parent: bayDoorOffset
    });

    // 5. Exterior Overhead Gantry Frame & Safety Bollards
    const gantryHalfX = L.bayW * 0.5 + 0.22 * S;
    const gantryFrontZ = L.portalFrontZ + 0.34 * S;
    const gantryTopY = L.wallBaseY + L.bayH + 0.54 * S;
    for (const sgn of [-1, 1]) {
        const gx = L.wallCenterX + sgn * gantryHalfX;
        makeStrutBetween(`gantry_leg_${sgn > 0 ? 'l' : 'r'}`, [gx, L.plinthH - 0.02 * S, gantryFrontZ], [gx, gantryTopY, gantryFrontZ], 0.095 * S, matTrim, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`gantry_tie_${sgn > 0 ? 'l' : 'r'}`, [gx, gantryTopY - 0.08 * S, gantryFrontZ], [gx, gantryTopY - 0.08 * S, L.portalCenterZ], 0.075 * S, matTrim, { parent: animGroup, embed: 0.03 * S });
    }
    const gantryBeam = markNamedPart(makeMesh('gantry_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(gantryHalfX * 2 + 0.36 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.45)), matHazard));
    gantryBeam.position.set(L.wallCenterX, gantryTopY, gantryFrontZ);
    animGroup.add(gantryBeam);

    const hoistBlock = makeMesh('gantry_hoist_trolley', makeRoundedBox(0.36 * S, 0.24 * S, 0.28 * S, 0.04 * S, 2, 2.5), matTrim);
    hoistBlock.position.set(L.wallCenterX + 0.36 * S, gantryTopY - 0.16 * S, gantryFrontZ);
    animGroup.add(hoistBlock);

    const rBollard = 0.095 * S;
    const bollardGeo = makeLatheProfile([[0, 0], [rBollard * 1.25, 0], [rBollard * 1.15, 0.08 * S], [rBollard, 0.10 * S], [rBollard * 0.92, 0.44 * S], [0, 0.48 * S]], 12);
    const bollardZ = Math.min(L.plinthD * 0.5 - rBollard - 0.10 * S, gantryFrontZ + 0.26 * S);
    for (const sgn of [-1, 1]) {
        const bx = clamp(L.wallCenterX + sgn * (gantryHalfX + 0.16 * S), -L.plinthW * 0.5 + rBollard + 0.08 * S, L.plinthW * 0.5 - rBollard - 0.08 * S, 0);
        const bollard = makeMesh(`apron_bollard_${sgn > 0 ? 'l' : 'r'}`, bollardGeo, matHazard);
        bollard.position.set(bx, L.plinthH - 0.02 * S, bollardZ);
        animGroup.add(bollard);
    }
    bollardGeo.dispose();

    // 6. Stepped Armored Roof, Structural Ribs & Skylight Clerestory
    const roofDeck = markNamedPart(makeMesh('factory_roof_deck', makeRoundedBox(L.wallW + 0.16 * S, L.roofThick, L.wallD + 0.16 * S, 0.07 * S, 2, 2.45), matRoof));
    roofDeck.position.set(L.wallCenterX, L.roofBaseY + L.roofThick * 0.5, L.wallCenterZ);
    animGroup.add(roofDeck);

    const roofRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.16 * S, L.wallD + 0.24 * S, 0.04 * S, 2, 2.5));
    for (let i = 0; i < 4; i++) {
        const rx = L.wallCenterX - L.wallW * 0.36 + (i / 3) * (L.wallW * 0.72);
        const rib = makeMesh(`roof_rib_${i + 1}`, roofRibGeo, matTrim);
        rib.position.set(rx, L.roofBaseY + L.roofThick + 0.04 * S, L.wallCenterZ);
        animGroup.add(rib);
    }
    roofRibGeo.dispose();

    const clereW = L.wallW * 0.62;
    const clereD = L.wallD * 0.46;
    const clerestory = markNamedPart(makeMesh('factory_clerestory', makeRoundedBox(clereW, L.clerestoryH, clereD, 0.07 * S, 2, 2.45, 0.86), matRoof));
    clerestory.position.set(L.wallCenterX, L.roofBaseY + L.roofThick + L.clerestoryH * 0.46, L.wallCenterZ + 0.12 * S);
    animGroup.add(clerestory);

    const clereGlassGeo = makeRoundedBox(clereW * 0.78, L.clerestoryH * 0.44, 0.06 * S, 0.015 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const cg = makeMesh(`clerestory_glow_${sz > 0 ? 'f' : 'b'}`, clereGlassGeo, matGlow, false);
        cg.position.set(L.wallCenterX, L.roofBaseY + L.roofThick + L.clerestoryH * 0.48, L.wallCenterZ + 0.12 * S + sz * (clereD * 0.48));
        animGroup.add(cg);
    }
    clereGlassGeo.dispose();

    // 7. Side Armored Viewports (+/-X) & Rear Industrial Cooling Wall (-Z)
    const sideWinY = L.wallBaseY + 1.56 * S;
    const taperAtSide = 1 - 0.08 * ((sideWinY - L.wallBaseY) / L.wallH);
    for (const sgn of [-1, 1]) {
        const wx = L.wallCenterX + sgn * (L.wallW * 0.5 * taperAtSide + 0.05 * S);
        const frame = makeMesh(`side_viewport_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.22 * S, 0.72 * S, 1.32 * S, 0.09 * S, 0.12 * S, 0.02 * S, { face: sgn > 0 ? '+x' : '-x' }), matTrim);
        frame.position.set(wx, sideWinY, L.wallCenterZ + 0.18 * S);
        const glass = makeMesh(`side_glass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.05 * S, 0.50 * S, 1.08 * S, 0.01 * S, 1, 2.5), matGlass, false);
        glass.position.set(wx + sgn * 0.02 * S, sideWinY, L.wallCenterZ + 0.18 * S);
        animGroup.add(frame, glass);
    }

    const rearZ = L.wallCenterZ - L.wallD * 0.5;
    const radPanel = markNamedPart(makeMesh('rear_coolant_radiator', makeRecessedPanel(1.62 * S, 1.18 * S, 0.26 * S, 0.12 * S, 0.16 * S, 0.025 * S, { face: '-z' }), matTrim));
    radPanel.position.set(L.wallCenterX + 0.55 * S, L.wallBaseY + 1.44 * S, rearZ - 0.04 * S);
    animGroup.add(radPanel);

    const louverGeo = makeRoundedBox(1.32 * S, 0.07 * S, 0.12 * S, 0.015 * S, 1, 2.5);
    for (let lv = 0; lv < 4; lv++) {
        const louver = makeMesh(`rear_louver_${lv + 1}`, louverGeo, matSteel);
        louver.position.set(L.wallCenterX + 0.55 * S, L.wallBaseY + 1.08 * S + lv * 0.24 * S, rearZ - 0.09 * S);
        louver.rotation.x = 0.35;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const rearHatch = makeMesh('rear_service_hatch', makeRecessedPanel(0.92 * S, 1.12 * S, 0.22 * S, 0.09 * S, 0.12 * S, 0.02 * S, { face: '-z' }), matSilo);
    rearHatch.position.set(L.wallCenterX - 0.92 * S, L.wallBaseY + 0.92 * S, rearZ - 0.03 * S);
    animGroup.add(rearHatch);

    const rearWarnMat = makeCanvasDecal('mat_rear_warn', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = '#1E232B';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION', w * 0.5, h * 0.36, w - 64);
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('THERMAL VENT', w * 0.5, h * 0.66, w - 64);
    }, { width: 256, height: 192, roughness: 0.52, metalness: 0.06 });
    mountSurfaceDecal('rear_hatch_warning', rearHatch, rearWarnMat, [0.56 * S, 0.42 * S], {
        face: '-z', insideRecess: true, recessDepth: 0.12 * S, surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Twin Rear Exhaust Stacks
    const rStack = 0.17 * S;
    const stackH = L.wallH + 0.92 * S;
    const stackGeo = makeLatheProfile([
        [0, 0], [rStack * 1.35, 0], [rStack * 1.35, 0.18 * S],
        [rStack, 0.24 * S], [rStack * 0.92, stackH - 0.28 * S],
        [rStack * 1.18, stackH - 0.14 * S], [rStack * 1.12, stackH], [0, stackH]
    ], 14);
    for (const [si, dx] of [[-0.24 * S, 0], [0.24 * S, 1]].map(([d, i]) => [i + 1, d])) {
        const sx = L.stackX + dx;
        const st = markNamedPart(makeMesh(`exhaust_stack_${si}`, stackGeo, matTrim));
        st.position.set(sx, L.wallBaseY, L.stackZ);
        animGroup.add(st);
        makeStrutBetween(`stack_brace_${si}`, [sx, L.wallBaseY + 1.85 * S, L.stackZ], [sx, L.wallBaseY + 1.85 * S, rearZ + 0.10 * S], 0.045 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
    }
    stackGeo.dispose();

    // 8. Hero Asymmetric Focal Accents: Side Fuel Silo + Rotating Roof Radar (Structure Knob)
    let siloMesh = null;
    if (L.hasRadarAndSilo) {
        const siloGeo = makeLatheProfile([
            [0, 0], [L.rSilo * 1.12, 0], [L.rSilo * 1.12, 0.16 * S],
            [L.rSilo, 0.22 * S], [L.rSilo, L.siloH - 0.36 * S],
            [L.rSilo * 0.86, L.siloH - 0.14 * S], [L.rSilo * 0.42, L.siloH - 0.03 * S], [0, L.siloH]
        ], 18);
        siloMesh = markNamedPart(makeMesh('factory_fuel_silo', siloGeo, matSilo));
        siloMesh.position.set(L.siloX, L.plinthH - 0.02 * S, L.siloZ);
        animGroup.add(siloMesh);

        const bandGeo = makeLatheProfile([
            [0, 0], [L.rSilo + 0.045 * S, 0], [L.rSilo + 0.045 * S, 0.11 * S], [0, 0.11 * S]
        ], 18);
        for (const by of [0.58 * S, 1.56 * S]) {
            const band = makeMesh(`silo_band_${by > S ? 'top' : 'bot'}`, bandGeo, matBrass);
            band.position.set(L.siloX, L.plinthH + by, L.siloZ);
            animGroup.add(band);
        }
        bandGeo.dispose();

        const rPipe = 0.08 * S;
        makeStrutBetween('silo_pipe_upper', [L.siloX - L.rSilo * 0.72, L.plinthH + 1.72 * S, L.siloZ], [L.wallCenterX + L.wallW * 0.45, L.plinthH + 1.72 * S, L.siloZ], rPipe, matSteel, { parent: animGroup, embed: 0.05 * S });
        makeStrutBetween('silo_pipe_lower', [L.siloX - L.rSilo * 0.72, L.plinthH + 0.92 * S, L.siloZ], [L.wallCenterX + L.wallW * 0.45, L.plinthH + 0.92 * S, L.siloZ], rPipe, matSteel, { parent: animGroup, embed: 0.05 * S });

        const gaugeBox = makeMesh('silo_gauge_bezel', makeRoundedBox(0.32 * S, 0.32 * S, 0.10 * S, 0.03 * S, 2, 2.5), matTrim);
        gaugeBox.position.set(L.siloX, L.plinthH + 1.15 * S, L.siloZ + L.rSilo - 0.02 * S);
        animGroup.add(gaugeBox);

        const gaugeMat = makeCanvasDecal('mat_silo_gauge', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#2B313B';
            ctx2d.lineWidth = 14;
            ctx2d.stroke();
            ctx2d.strokeStyle = '#D93B3B';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r * 0.76, -Math.PI * 0.25, Math.PI * 0.15);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#1E232B';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + r * 0.56, cy - r * 0.34);
            ctx2d.stroke();
            ctx2d.fillStyle = '#D4A24C';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, 16, 0, Math.PI * 2);
            ctx2d.fill();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.08 });
        mountSurfaceDecal('silo_pressure_dial', gaugeBox, gaugeMat, [0.24 * S, 0.24 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
        });

        // Rotating Roof Radar Pedestal & Parabolic Dish (Full 360° Sweep Clearance)
        const radarX = L.wallCenterX - L.wallW * 0.28;
        const radarZ = L.wallCenterZ - L.wallD * 0.26;
        const pedBaseY = L.roofBaseY + L.roofThick - 0.02 * S;
        const pedH = L.clerestoryH + 0.34 * S;
        const radarPed = markNamedPart(makeMesh('radar_pedestal', makeRoundedBox(0.54 * S, pedH, 0.54 * S, 0.06 * S, 2, 2.5, 0.84), matTrim));
        radarPed.position.set(radarX, pedBaseY + pedH * 0.5, radarZ);
        animGroup.add(radarPed);

        const radarYawPivot = mountPivotAtLocal('radar_yaw_pivot', animGroup, [radarX, pedBaseY + pedH + 0.04 * S, radarZ], {
            role: 'radar_spinner',
            kind: 'rigid_pivot',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const radarHub = makeMesh('radar_turret_hub', makeRoundedBox(0.30 * S, 0.26 * S, 0.30 * S, 0.05 * S, 2, 2.5), matHull);
        radarHub.position.set(0, 0.12 * S, 0);
        radarYawPivot.add(radarHub);

        const rDish = 0.56 * S;
        const dishGeo = makeLatheProfile([
            [0, 0], [rDish * 0.35, 0.03 * S], [rDish * 0.72, 0.11 * S],
            [rDish, 0.24 * S], [rDish * 0.96, 0.28 * S], [rDish * 0.65, 0.16 * S], [0, 0.08 * S]
        ], 18);
        const dishMesh = markNamedPart(makeMesh('radar_dish', dishGeo, matSilo));
        dishMesh.position.set(0, 0.28 * S, 0.10 * S);
        dishMesh.rotation.x = Math.PI * 0.36;
        radarYawPivot.add(dishMesh);

        makeStrutBetween('radar_feed_arm', [0, 0.28 * S, 0.10 * S], [0, 0.44 * S, 0.44 * S], 0.032 * S, matSteel, { parent: radarYawPivot, embed: 0.02 * S });
        const feedTip = makeMesh('radar_feed_beacon', makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.03 * S, 1, 2.4), matGlow, false);
        feedTip.position.set(0, 0.44 * S, 0.44 * S);
        radarYawPivot.add(feedTip);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.wallCenterX, L.plinthH, L.plinthD * 0.5 - 0.12 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.wallCenterX, L.roofTopY + 0.02 * S, L.wallCenterZ + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallCenterX, L.wallBaseY + L.bayH + 0.36 * S, L.portalFrontZ + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [L.stackX, L.stackTopY, L.stackZ], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_factory_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hull, roofDeck, clerestory, bayPortal], { name: 'col_factory_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (siloMesh) {
        addAutoCollider(siloMesh, { name: 'col_factory_silo', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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