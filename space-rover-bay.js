// Asset: space_rover_bay | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Monumental planetary rover hangar bay with deep recessed garage, telemetry spire, cryo farm & solar array
export const meta = {
    id: 'space_rover_bay',
    name: 'Space Rover Bay',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 11.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'rover_hangar'],
    sceneTags: ['space', 'rover', 'bay', 'hangar', 'outpost', 'launchpad', 'scifi', 'landmark'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_white', options: ['lunar_white', 'mars_ochre', 'orbital_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasSolarArray: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lunar Outpost Bay', values: { colorway: 'lunar_white', accentColor: '', spireRatio: 1.0, hasSolarArray: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Frontier Bay', values: { colorway: 'mars_ochre', accentColor: '', spireRatio: 0.9, hasSolarArray: false, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Command Hangar', values: { colorway: 'lunar_white', accentColor: '#00E5FF', spireRatio: 1.15, hasSolarArray: true, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Orbital Bay', values: { colorway: 'orbital_slate', accentColor: '#00E5FF', spireRatio: 1.05, hasSolarArray: true, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mars Industrial Bay', values: { colorway: 'mars_ochre', accentColor: '#FF9E2C', spireRatio: 1.0, hasSolarArray: false, hasFloodlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['space_exploration_rover', 'lunar_habitat_dome', 'orbital_cargo_lander', 'deep_space_relay_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, makeTaperedTube, wrapRibbonOnSurface,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_white', 'mars_ochre', 'orbital_slate'], 'lunar_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const hasSolarArray = options.hasSolarArray !== undefined ? Boolean(options.hasSolarArray) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasSolarArray, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lunar_white: { primary: '#E8EDF2', secondary: '#9AA7B6', darkMetal: '#3A414A', pad: '#454C56', trim: '#D98A2B', solar: '#1E467A', glass: '#8FD3F4', glow: '#00E5FF' },
        mars_ochre: { primary: '#D8B998', secondary: '#8E6248', darkMetal: '#3E3634', pad: '#584840', trim: '#E07A2E', solar: '#233D66', glass: '#9ACCE8', glow: '#FF9E2C' },
        orbital_slate: { primary: '#566375', secondary: '#3B4452', darkMetal: '#262C36', pad: '#323842', trim: '#D4A24C', solar: '#1B3A63', glass: '#7BC8F0', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        apronW: 20.4 * S,
        apronH: 0.85 * S,
        apronD: 18.6 * S,
        deckW: 18.0 * S,
        deckH: 0.55 * S,
        deckD: 15.6 * S,
        deckTopY: (0.85 + 0.55 - 0.04) * S,
        hullW: 12.6 * S,
        hullH: 7.8 * S,
        hullD: 10.6 * S,
        hullX: -0.6 * S,
        hullZ: -0.9 * S,
        alcoveW: 7.4 * S,
        alcoveH: 5.2 * S,
        alcoveD: 2.2 * S,
        towerX: 6.1 * S,
        towerZ: -3.2 * S,
        towerPedW: 4.5 * S,
        towerPedH: 3.4 * S,
        towerShaftW: 3.4 * S,
        towerShaftH: 15.0 * S * spireRatio,
        podH: 2.3 * S,
        mastH: 5.6 * S * spireRatio,
        rTank: 1.05 * S,
        tankH: 4.6 * S,
        rDish: 1.65 * S,
        rBeacon: 0.34 * S,
        hasSolarArray,
        hasFloodlights
    });

    const smoothVal = roleProfile.smoothness || 2.35;
    const matPadDark = makeMat('mat_bay_pad', 'stone_mineral', { color: pal.pad, roughness: 0.88, metalness: 0.03 });
    const matHullPrimary = makeMat('mat_bay_hull', 'primary_surface', { color: pal.primary, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines' });
    const matHullSecondary = makeMat('mat_bay_secondary', 'secondary_trim', { color: pal.secondary, roughness: 0.56, metalness: 0.24 });
    const matDarkMetal = makeMat('mat_bay_dark_metal', 'metal_hardware', { color: pal.darkMetal, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matTrim = makeMat('mat_bay_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matSolar = makeMat('mat_bay_solar', 'primary_surface', { color: pal.solar, roughness: 0.16, metalness: 0.45, hdrMetalness: 0.72, microKind: 'panel_lines' });
    const matGlass = makeMat('mat_bay_glass', 'glass_clear', { color: pal.glass, roughness: 0.10, metalness: 0.28, transparent: true, opacity: 0.62, depthWrite: false });
    const matGlow = makeMat('mat_bay_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bay_pad) matByName.mat_bay_pad.color.set(p.pad);
        if (matByName.mat_bay_hull) matByName.mat_bay_hull.color.set(p.primary);
        if (matByName.mat_bay_secondary) matByName.mat_bay_secondary.color.set(p.secondary);
        if (matByName.mat_bay_dark_metal) matByName.mat_bay_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_bay_trim) matByName.mat_bay_trim.color.set(p.trim);
        if (matByName.mat_bay_solar) matByName.mat_bay_solar.color.set(p.solar);
        if (matByName.mat_bay_glass) matByName.mat_bay_glass.color.set(p.glass);
        if (matByName.mat_bay_glow) {
            matByName.mat_bay_glow.color.set(g);
            setDayEmissive(matByName.mat_bay_glow, g, 0.35);
            setNightEmissive(matByName.mat_bay_glow, g, 1.65);
        }
    });

    // 1. Stepped Reinforced Apron & Rover Access Ramp
    const apronBase = markNamedPart(makeMesh('bay_apron_foundation', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.18 * S, 2, smoothVal), matPadDark));
    apronBase.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apronBase);

    const deckPlinth = markNamedPart(makeMesh('bay_main_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.14 * S, 2, smoothVal), matHullSecondary));
    deckPlinth.position.set(0, L.apronH + L.deckH * 0.5 - 0.04 * S, -0.4 * S);
    animGroup.add(deckPlinth);

    const rampLen = 3.2 * S;
    const rampGeo = makeBeveledExtrude([
        [0, 0], [rampLen, 0], [rampLen, 0.14 * S], [0, L.deckTopY]
    ], 6.4 * S, 0.06 * S, { axis: 'x', cornerRadius: 0.04 * S });
    const entryRamp = markNamedPart(makeMesh('bay_entry_ramp', rampGeo, matDarkMetal));
    entryRamp.position.set(L.hullX, 0, L.deckD * 0.5 - 0.55 * S);
    animGroup.add(entryRamp);
    rampGeo.dispose();

    const curbGeo = makeRoundedBox(0.32 * S, 0.38 * S, rampLen * 0.92, 0.06 * S, 1, smoothVal);
    const guideGeo = makeRoundedBox(0.16 * S, 0.08 * S, rampLen * 0.78, 0.02 * S, 1, smoothVal);
    for (const sx of [-1, 1]) {
        const curb = makeMesh(`bay_ramp_curb_${sx > 0 ? 'l' : 'r'}`, curbGeo, matTrim);
        curb.position.set(L.hullX + sx * 3.38 * S, L.deckTopY * 0.44, L.deckD * 0.5 - 0.55 * S + rampLen * 0.48);
        curb.rotation.x = 0.38;
        animGroup.add(curb);

        const guide = makeMesh(`bay_ramp_guide_${sx > 0 ? 'l' : 'r'}`, guideGeo, matGlow, false);
        guide.position.set(L.hullX + sx * 2.55 * S, L.deckTopY * 0.52 + 0.06 * S, L.deckD * 0.5 - 0.55 * S + rampLen * 0.48);
        guide.rotation.x = 0.38;
        animGroup.add(guide);
    }
    curbGeo.dispose();
    guideGeo.dispose();

    const padDecalMat = makeCanvasDecal('mat_bay_pad_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PAD 04', w * 0.5, h * 0.46, w - 80);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.25, h * 0.62, w * 0.5, 22);
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.05 });
    mountSurfaceDecal('bay_apron_pad_marking', deckPlinth, padDecalMat, [4.6 * S, 2.2 * S], {
        face: '+y', offsetUV: [L.hullX, -5.85 * S], surfaceOffset: 0.020 * S, parent: animGroup
    });

    // 2. Pressurized Hangar Vault, Exo-Ribs & Deep Recessed Rover Alcove
    const hullMesh = markNamedPart(makeMesh(
        'bay_hangar_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.32 * S, 2, smoothVal, 0.88)),
        matHullPrimary
    ));
    hullMesh.position.set(L.hullX, L.deckTopY + L.hullH * 0.5 - 0.05 * S, L.hullZ);
    animGroup.add(hullMesh);

    const hullTopY = L.deckTopY + L.hullH - 0.05 * S;
    const roofDeck = markNamedPart(makeMesh('bay_hangar_roof_cap', makeRoundedBox(L.hullW * 0.84, 0.58 * S, L.hullD * 0.84, 0.14 * S, 2, smoothVal), matHullSecondary));
    roofDeck.position.set(L.hullX, hullTopY + 0.24 * S, L.hullZ);
    animGroup.add(roofDeck);

    const ribGeo = makeRoundedBox(L.hullW + 0.52 * S, L.hullH + 0.38 * S, 0.62 * S, 0.14 * S, 2, smoothVal, 0.88);
    for (let i = 0; i < 4; i++) {
        const rz = L.hullZ - L.hullD * 0.36 + i * (L.hullD * 0.24);
        const rib = makeMesh(`bay_exo_rib_${i + 1}`, ribGeo, matDarkMetal);
        rib.position.set(L.hullX, L.deckTopY + L.hullH * 0.5 + 0.06 * S, rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const hullFrontZ = L.hullZ + L.hullD * 0.5;
    const garageAlcove = markNamedPart(makeMesh(
        'bay_garage_alcove',
        makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.58 * S, 1.65 * S, 0.08 * S),
        matDarkMetal
    ));
    garageAlcove.position.set(L.hullX, L.deckTopY + L.alcoveH * 0.5 - 0.04 * S, hullFrontZ + L.alcoveD * 0.5 - 0.32 * S);
    animGroup.add(garageAlcove);

    // Interior rover charging pad & overhead gantry crane inside the recessed alcove
    const chargeBase = markNamedPart(makeMesh('bay_charging_dock', makeRoundedBox(4.8 * S, 0.24 * S, 1.35 * S, 0.06 * S, 1, smoothVal), matHullSecondary));
    chargeBase.position.set(L.hullX, L.deckTopY + 0.10 * S, hullFrontZ + 0.92 * S);
    animGroup.add(chargeBase);

    const chargeCore = makeMesh('bay_charging_strip', makeRoundedBox(3.6 * S, 0.10 * S, 0.38 * S, 0.03 * S, 1, smoothVal), matGlow, false);
    chargeCore.position.set(L.hullX, L.deckTopY + 0.23 * S, hullFrontZ + 0.92 * S);
    animGroup.add(chargeCore);

    const gantryRail = markNamedPart(makeMesh('bay_overhead_gantry', makeRoundedBox(L.alcoveW - 1.3 * S, 0.36 * S, 0.44 * S, 0.06 * S, 1, smoothVal), matTrim));
    gantryRail.position.set(L.hullX, L.deckTopY + L.alcoveH - 0.85 * S, hullFrontZ + 1.15 * S);
    animGroup.add(gantryRail);

    // Articulated Prismatic Blast Door inside the garage alcove (Zeroed Rest Pose)
    const doorPivot = mountPivotAtLocal('bay_blast_door_pivot', animGroup, [L.hullX, L.deckTopY + 2.15 * S, hullFrontZ + 0.52 * S], {
        role: 'door_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, 3.0 * S] }, slideAxis: [0, 1, 0], defaultOpenRatio: 0.7
    });
    const doorOffset = makeOffsetGroup(doorPivot, 'bay_blast_door_offset', [0, 0, 0], [0, 1.65 * S, 0]);
    const blastDoor = markNamedPart(makeMesh('bay_blast_door_leaf', makeRoundedBox(L.alcoveW - 1.24 * S, 2.2 * S, 0.28 * S, 0.06 * S, 1, smoothVal), matHullSecondary));
    doorOffset.add(blastDoor);
    const doorHazardBar = makeMesh('bay_blast_door_bar', makeRoundedBox(L.alcoveW - 1.44 * S, 0.26 * S, 0.34 * S, 0.04 * S, 1, smoothVal), matTrim);
    doorHazardBar.position.set(0, -0.82 * S, 0);
    doorOffset.add(doorHazardBar);

    // Hangar Portal Header & 512px Identification Signage
    const portalHeader = markNamedPart(makeMesh('bay_portal_header', makeRoundedBox(L.alcoveW + 0.6 * S, 1.35 * S, 1.15 * S, 0.12 * S, 2, smoothVal), matHullSecondary));
    portalHeader.position.set(L.hullX, L.deckTopY + L.alcoveH + 0.55 * S, hullFrontZ + 0.42 * S);
    animGroup.add(portalHeader);

    const headerSignMat = makeCanvasDecal('mat_bay_header_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(24, 24, 34, h - 48);
        ctx2d.fillRect(w - 58, 24, 34, h - 48);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ROVER BAY 04', w * 0.5, h * 0.54, w - 150);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('EVA PRESSURIZED HANGAR', w * 0.5, h * 0.80, w - 150);
    }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('bay_header_plaque', portalHeader, headerSignMat, [5.4 * S, 1.05 * S], {
        face: '+z', surfaceOffset: 0.020 * S, parent: animGroup
    });

    // Side Mission Emblem Decals (Circular)
    const emblemMat = makeCanvasDecal('mat_bay_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202833';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 16;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.42, w * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('EVA-04', w * 0.5, h * 0.74, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });

    const flankPodGeo = makeRoundedBox(0.45 * S, 2.6 * S, 2.6 * S, 0.12 * S, 1, smoothVal);
    const flankPodL = makeMesh('bay_flank_badge_plate_l', flankPodGeo, matDarkMetal);
    flankPodL.position.set(L.hullX - L.hullW * 0.5 - 0.02 * S, L.deckTopY + L.hullH * 0.54, L.hullZ + 1.8 * S);
    animGroup.add(flankPodL);
    mountSurfaceDecal('bay_side_emblem_l', flankPodL, emblemMat, [1.85 * S, 1.85 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.020 * S, parent: animGroup });
    flankPodGeo.dispose();

    // Portal Beacon Sconces
    const sconceGeo = makeRoundedBox(0.42 * S, 0.65 * S, 0.36 * S, 0.06 * S, 1, smoothVal);
    const sconceLensGeo = new THREE.SphereGeometry(0.16 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const sc = makeMesh(`bay_portal_sconce_${sx > 0 ? 'l' : 'r'}`, sconceGeo, matTrim);
        sc.position.set(L.hullX + sx * (L.alcoveW * 0.5 + 0.38 * S), L.deckTopY + 3.6 * S, hullFrontZ + 1.25 * S);
        animGroup.add(sc);
        const sl = makeMesh(`bay_portal_sconce_lens_${sx > 0 ? 'l' : 'r'}`, sconceLensGeo, matGlow, false);
        sl.position.set(sc.position.x, sc.position.y, sc.position.z + 0.18 * S);
        animGroup.add(sl);
    }
    sconceGeo.dispose();
    sconceLensGeo.dispose();

    // 3. Asymmetric Telemetry & Deep-Space Comms Spire (24-34m Landmark Crown)
    const towerPed = markNamedPart(makeMesh('bay_tower_pedestal', makeRoundedBox(L.towerPedW, L.towerPedH, L.towerPedW, 0.18 * S, 2, smoothVal, 0.90), matDarkMetal));
    towerPed.position.set(L.towerX, L.deckTopY + L.towerPedH * 0.5 - 0.04 * S, L.towerZ);
    animGroup.add(towerPed);

    const shaftBaseY = L.deckTopY + L.towerPedH - 0.08 * S;
    const towerShaft = markNamedPart(makeMesh(
        'bay_tower_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerShaftW, L.towerShaftH, L.towerShaftW, 0.16 * S, 2, smoothVal, 0.60)),
        matHullPrimary
    ));
    towerShaft.position.set(L.towerX, shaftBaseY + L.towerShaftH * 0.5, L.towerZ);
    animGroup.add(towerShaft);

    // Structural bridge linking Hangar Hull to Telemetry Tower
    const skyBridge = markNamedPart(makeMesh('bay_tower_bridge', makeRoundedBox(2.4 * S, 2.2 * S, 2.6 * S, 0.14 * S, 1, smoothVal), matHullSecondary));
    skyBridge.position.set(L.hullX + L.hullW * 0.5 + 0.45 * S, L.deckTopY + 5.2 * S, L.towerZ);
    animGroup.add(skyBridge);

    // Helical Power Conduit wrapping the tapered telemetry spire
    const conduitGeo = wrapRibbonOnSurface(
        (y, t) => (L.towerShaftW * 0.56) * (1 - 0.40 * t) + 0.10 * S,
        shaftBaseY + 1.0 * S,
        shaftBaseY + L.towerShaftH - 1.0 * S,
        { turns: 1.5, samples: 28, thickness: 0.14 * S, width: 0.34 * S, embed: 0.02 * S }
    );
    const conduitMesh = markNamedPart(makeMesh('bay_tower_helical_conduit', conduitGeo, matTrim));
    conduitMesh.position.set(L.towerX, 0, L.towerZ);
    animGroup.add(conduitMesh);
    conduitGeo.dispose();

    // Stepped Tower Structural Collars & Glowing Telemetry Slits
    const collarGeo = makeRoundedBox(1, 0.34 * S, 1, 0.06 * S, 1, smoothVal);
    const slitGeo = makeRoundedBox(0.38 * S, 1.05 * S, 0.16 * S, 0.04 * S, 1, smoothVal);
    for (let bi = 1; bi <= 4; bi++) {
        const t = bi / 5;
        const bw = L.towerShaftW * (1 - 0.40 * t) + 0.28 * S;
        const cy = shaftBaseY + L.towerShaftH * t;
        const collar = makeMesh(`bay_tower_collar_${bi}`, collarGeo, matDarkMetal);
        collar.scale.set(bw, 1, bw);
        collar.position.set(L.towerX, cy, L.towerZ);
        animGroup.add(collar);

        const slZ = L.towerShaftW * 0.5 * (1 - 0.40 * t) + 0.04 * S;
        const slitF = makeMesh(`bay_tower_slit_f_${bi}`, slitGeo, matGlow, false);
        slitF.position.set(L.towerX, cy + 0.95 * S, L.towerZ + slZ);
        animGroup.add(slitF);
        const slitB = makeMesh(`bay_tower_slit_b_${bi}`, slitGeo, matGlow, false);
        slitB.position.set(L.towerX, cy + 0.95 * S, L.towerZ - slZ);
        animGroup.add(slitB);
    }
    collarGeo.dispose();
    slitGeo.dispose();

    // Elevated Flight Control Observation Pod at Tower Top
    const podBaseY = shaftBaseY + L.towerShaftH - 0.06 * S;
    const controlPodBase = markNamedPart(makeMesh('bay_control_pod_base', makeRoundedBox(3.8 * S, 0.65 * S, 3.8 * S, 0.12 * S, 2, smoothVal), matDarkMetal));
    controlPodBase.position.set(L.towerX, podBaseY + 0.32 * S, L.towerZ);
    animGroup.add(controlPodBase);

    const controlPodCore = makeMesh('bay_control_pod_core', makeRoundedBox(2.4 * S, L.podH * 0.72, 2.4 * S, 0.10 * S, 1, smoothVal), matGlow, false);
    controlPodCore.position.set(L.towerX, podBaseY + 0.65 * S + L.podH * 0.36, L.towerZ);
    animGroup.add(controlPodCore);

    const controlPodGlass = markNamedPart(makeMesh('bay_control_pod_glass', makeRoundedBox(3.45 * S, L.podH * 0.74, 3.45 * S, 0.14 * S, 2, smoothVal, 1.08), matGlass, false));
    controlPodGlass.position.set(L.towerX, podBaseY + 0.65 * S + L.podH * 0.37, L.towerZ);
    animGroup.add(controlPodGlass);

    const controlPodRoof = markNamedPart(makeMesh('bay_control_pod_roof', makeRoundedBox(4.1 * S, 0.58 * S, 4.1 * S, 0.14 * S, 2, smoothVal, 0.86), matHullSecondary));
    controlPodRoof.position.set(L.towerX, podBaseY + 0.65 * S + L.podH * 0.74 + 0.22 * S, L.towerZ);
    animGroup.add(controlPodRoof);

    // Watertight Spire Mast & Parabolic Deep-Space Comms Dish
    const mastBaseY = controlPodRoof.position.y + 0.24 * S;
    const mastGeo = makeLatheProfile([
        [0, 0], [0.68 * S, 0], [0.56 * S, 0.45 * S], [0.34 * S, L.mastH * 0.45],
        [0.18 * S, L.mastH * 0.88], [0.09 * S, L.mastH], [0, L.mastH]
    ], 12);
    const spireMast = markNamedPart(makeMesh('bay_tower_mast', mastGeo, matDarkMetal));
    spireMast.position.set(L.towerX, mastBaseY, L.towerZ);
    animGroup.add(spireMast);
    mastGeo.dispose();

    const spireTipY = mastBaseY + L.mastH;
    const aviationBeacon = makeMesh('bay_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false);
    aviationBeacon.position.set(L.towerX, spireTipY + L.rBeacon * 0.65, L.towerZ);
    animGroup.add(aviationBeacon);

    const dishMountY = mastBaseY + L.mastH * 0.36;
    const dishGeo = makeLatheProfile([
        [0, 0], [0.35 * S, 0.04 * S], [L.rDish * 0.62, 0.22 * S], [L.rDish, 0.62 * S],
        [L.rDish * 0.94, 0.72 * S], [L.rDish * 0.55, 0.32 * S], [0.22 * S, 0.16 * S], [0, 0.14 * S]
    ], 16);
    const commsDish = markNamedPart(makeMesh('bay_comms_dish', dishGeo, matHullPrimary));
    commsDish.position.set(L.towerX - 0.85 * S, dishMountY, L.towerZ + 0.95 * S);
    commsDish.rotation.set(0.92, -0.45, 0.28);
    animGroup.add(commsDish);
    dishGeo.dispose();

    animGroup.add(makeStrutBetween(
        'bay_dish_arm',
        [L.towerX, dishMountY - 0.15 * S, L.towerZ],
        [commsDish.position.x, commsDish.position.y, commsDish.position.z],
        [0.16 * S, 0.13 * S],
        matTrim,
        { embed: 0.08 * S }
    ));

    // 4. Left Flank (-X): Twin Cryo-Propellant Tanks & Coolant Pipes
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.82, 0.08 * S], [L.rTank, 0.55 * S], [L.rTank, L.tankH - 0.65 * S],
        [L.rTank * 0.78, L.tankH - 0.15 * S], [0.34 * S, L.tankH], [0, L.tankH]
    ], 14);
    const tankRingGeo = makeRoundedBox(L.rTank * 2.16, 0.28 * S, L.rTank * 2.16, 0.08 * S, 1, smoothVal);
    const tankX = L.hullX - L.hullW * 0.5 - 1.55 * S;
    for (let ti = 0; ti < 2; ti++) {
        const tz = L.hullZ - 1.75 * S + ti * 3.1 * S;
        const tank = markNamedPart(makeMesh(`bay_cryo_tank_${ti + 1}`, tankGeo, matHullPrimary));
        tank.position.set(tankX, L.deckTopY - 0.04 * S, tz);
        animGroup.add(tank);

        const ring = makeMesh(`bay_cryo_collar_${ti + 1}`, tankRingGeo, matTrim);
        ring.position.set(tankX, L.deckTopY + L.tankH * 0.52, tz);
        animGroup.add(ring);

        const pipeGeo = makeTaperedTube([
            [tankX, L.deckTopY + L.tankH - 0.25 * S, tz],
            [tankX, L.deckTopY + L.tankH + 0.55 * S, tz],
            [L.hullX - L.hullW * 0.46, L.deckTopY + L.tankH + 0.55 * S, tz]
        ], 0.18 * S, 14, 8);
        animGroup.add(makeMesh(`bay_cryo_pipe_${ti + 1}`, pipeGeo, matDarkMetal));
        pipeGeo.dispose();
    }
    tankGeo.dispose();
    tankRingGeo.dispose();

    // 5. Rear Facade (-Z): Recessed EVA Airlock & Twin Radiator Louvers (Back-3/4 Polish)
    const hullBackZ = L.hullZ - L.hullD * 0.5;
    const rearAirlock = markNamedPart(makeMesh(
        'bay_rear_airlock',
        makeRecessedPanel(3.2 * S, 3.6 * S, 1.35 * S, 0.36 * S, 0.85 * S, 0.06 * S, { face: '-z' }),
        matDarkMetal
    ));
    rearAirlock.position.set(L.hullX - 1.8 * S, L.deckTopY + 1.8 * S - 0.04 * S, hullBackZ - 0.52 * S);
    animGroup.add(rearAirlock);

    const radGeo = makeRoundedBox(2.4 * S, 3.8 * S, 0.85 * S, 0.10 * S, 1, smoothVal);
    const finGeo = makeRoundedBox(2.1 * S, 0.18 * S, 0.32 * S, 0.03 * S, 1, smoothVal);
    for (let ri = 0; ri < 2; ri++) {
        const rx = L.hullX + 1.4 * S + ri * 2.75 * S;
        const rad = makeMesh(`bay_rear_radiator_${ri + 1}`, radGeo, matHullSecondary);
        rad.position.set(rx, L.deckTopY + 2.4 * S, hullBackZ - 0.25 * S);
        animGroup.add(rad);
        for (let fi = 0; fi < 4; fi++) {
            const fin = makeMesh(`bay_rear_louver_${ri + 1}_${fi + 1}`, finGeo, matDarkMetal);
            fin.position.set(rx, L.deckTopY + 1.15 * S + fi * 0.82 * S, hullBackZ - 0.62 * S);
            animGroup.add(fin);
        }
    }
    radGeo.dispose();
    finGeo.dispose();

    // 6. Rooftop Pressure Dome & Optional Solar Array Wing (Top-Down Polish)
    const domeGeo = makeLatheProfile([
        [0, 0], [1.65 * S, 0], [1.55 * S, 0.65 * S], [1.15 * S, 1.32 * S], [0.45 * S, 1.62 * S], [0, 1.68 * S]
    ], 16);
    const roofDome = markNamedPart(makeMesh('bay_roof_hvac_dome', domeGeo, matHullPrimary));
    roofDome.position.set(L.hullX + 2.6 * S, hullTopY + 0.45 * S, L.hullZ + 1.6 * S);
    animGroup.add(roofDome);
    domeGeo.dispose();

    if (L.hasSolarArray) {
        const solarPivotY = hullTopY + 1.45 * S;
        const solarX = L.hullX - 2.3 * S;
        const solarZ = L.hullZ - 0.4 * S;
        const solarSpine = markNamedPart(makeMesh('bay_solar_spine', makeRoundedBox(0.38 * S, 0.36 * S, 6.4 * S, 0.06 * S, 1, smoothVal), matDarkMetal));
        solarSpine.position.set(solarX, solarPivotY, solarZ);
        animGroup.add(solarSpine);

        const panelGeo = makeRoundedBox(2.55 * S, 0.14 * S, 5.8 * S, 0.04 * S, 1, smoothVal);
        const frameGeo = makeRoundedBox(2.75 * S, 0.10 * S, 6.0 * S, 0.04 * S, 1, smoothVal);
        for (const sx of [-1, 1]) {
            const pFrame = makeMesh(`bay_solar_frame_${sx > 0 ? 'l' : 'r'}`, frameGeo, matTrim);
            pFrame.position.set(solarX + sx * 1.48 * S, solarPivotY + 0.14 * S, solarZ);
            pFrame.rotation.z = sx * -0.18;
            animGroup.add(pFrame);

            const pCell = markNamedPart(makeMesh(`bay_solar_panel_${sx > 0 ? 'l' : 'r'}`, panelGeo, matSolar));
            pCell.position.set(solarX + sx * 1.48 * S, solarPivotY + 0.21 * S, solarZ);
            pCell.rotation.z = sx * -0.18;
            animGroup.add(pCell);
        }
        panelGeo.dispose();
        frameGeo.dispose();

        for (const sz of [-2.1 * S, 2.1 * S]) {
            animGroup.add(makeStrutBetween(
                `bay_solar_strut_${sz > 0 ? 'f' : 'b'}`,
                [solarX, hullTopY + 0.35 * S, solarZ + sz],
                [solarX, solarPivotY, solarZ + sz],
                [0.20 * S, 0.16 * S],
                matDarkMetal,
                { embed: 0.08 * S }
            ));
        }
    }

    // 7. Optional Perimeter Floodlight Stanchions (Seated Strictly on Apron Plinth)
    if (L.hasFloodlights) {
        const postGeo = makeRoundedBox(0.46 * S, 2.35 * S, 0.46 * S, 0.08 * S, 1, smoothVal);
        const headGeo = makeRoundedBox(0.82 * S, 0.52 * S, 0.56 * S, 0.08 * S, 1, smoothVal);
        const lensGeo = makeRoundedBox(0.64 * S, 0.34 * S, 0.16 * S, 0.04 * S, 1, smoothVal);
        for (const [fx, fz] of [[-0.86, 0.86], [0.86, 0.86], [-0.86, -0.86], [0.86, -0.86]]) {
            const tag = `${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`;
            const post = makeMesh(`bay_floodlight_post_${tag}`, postGeo, matDarkMetal);
            placeOnPlinth(post, apronBase, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.05 * S });
            animGroup.add(post);

            const yaw = Math.atan2(-post.position.x, -post.position.z);
            const head = makeMesh(`bay_floodlight_head_${tag}`, headGeo, matTrim);
            head.position.set(post.position.x, post.position.y + 1.24 * S, post.position.z);
            head.rotation.y = yaw;
            animGroup.add(head);

            const lens = makeMesh(`bay_floodlight_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(
                head.position.x + Math.sin(yaw) * 0.28 * S,
                head.position.y,
                head.position.z + Math.cos(yaw) * 0.28 * S
            );
            lens.rotation.y = yaw;
            animGroup.add(lens);
        }
        postGeo.dispose();
        headGeo.dispose();
        lensGeo.dispose();
    }

    // 8. Standard Hardware Sockets & Analytical Physics Colliders
    addSocket('front_entry', animGroup, [L.hullX, L.deckTopY, L.deckD * 0.5 + 2.4 * S], [0, 0, 0], { accepts: ['character_driver', 'character_rider'] });
    addSocket('roof_mount', animGroup, [L.towerX, spireTipY + 0.85 * S, L.towerZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('interior_socket', animGroup, [L.hullX, L.deckTopY + 0.28 * S, hullFrontZ + 0.92 * S], [0, 0, 0], { accepts: ['prop_small', 'character_driver'] });

    addAutoCollider([apronBase, deckPlinth], { name: 'col_bay_apron', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hullMesh, garageAlcove], { name: 'col_bay_hangar', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerPed, towerShaft, controlPodRoof], { name: 'col_bay_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}