// Asset: space_habitat_dome | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Monumental pressurized biodome outpost (16D_world_landmark) with recessed airlock, hydroponic interior, and comms spire.

export const meta = {
    id: 'space_habitat_dome',
    name: 'Space Habitat Dome',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 9.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['space', 'habitat', 'dome', 'colony', 'scifi', 'landmark', 'biodome', 'outpost'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_white', options: ['lunar_white', 'martian_ochre', 'orbital_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.03 },
        hasSolarAndComms: { type: 'boolean', group: 'structure', default: true },
        hasHydroponicRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lunar Biodome Outpost', values: { colorway: 'lunar_white', accentColor: '', domeRatio: 1.0, hasSolarAndComms: true, hasHydroponicRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Core Survey Dome', values: { colorway: 'lunar_white', accentColor: '', domeRatio: 0.91, hasSolarAndComms: false, hasHydroponicRing: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Mars Colony', values: { colorway: 'martian_ochre', accentColor: '', domeRatio: 1.12, hasSolarAndComms: true, hasHydroponicRing: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Orbital Beacon', values: { colorway: 'orbital_slate', accentColor: '#00E5FF', domeRatio: 1.03, hasSolarAndComms: true, hasHydroponicRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cryo Supply Biodome', values: { colorway: 'martian_ochre', accentColor: '#FF9E2C', domeRatio: 0.97, hasSolarAndComms: false, hasHydroponicRing: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lunar_cargo_rover', 'orbital_launch_gantry', 'space_solar_relay_tower', 'colony_airlock_corridor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_white', 'martian_ochre', 'orbital_slate'], 'lunar_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeRatio = clamp(options.domeRatio, 0.88, 1.15, 1.0);
    const hasSolarAndComms = options.hasSolarAndComms !== undefined ? Boolean(options.hasSolarAndComms) : true;
    const hasHydroponicRing = options.hasHydroponicRing !== undefined ? Boolean(options.hasHydroponicRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, domeRatio, hasSolarAndComms, hasHydroponicRing, nightMode, scale: S });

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
        lunar_white: { plinth: '#5C6470', hull: '#E9EEF5', trim: '#39424F', metal: '#D4A24C', foliage: '#4AA858', solar: '#1E4278', glow: '#00E5FF' },
        martian_ochre: { plinth: '#6E4C3E', hull: '#E5DDD0', trim: '#463A38', metal: '#C8893E', foliage: '#52A44D', solar: '#1B3A63', glow: '#FF9E2C' },
        orbital_slate: { plinth: '#343C48', hull: '#B6C2D2', trim: '#252B34', metal: '#9EB0C4', foliage: '#3FA270', solar: '#152F59', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        domeRatio,
        rPlinthBot: 9.4 * S,
        rPlinthTop: 9.0 * S,
        plinthH: 0.92 * S,
        rUpperBot: 7.25 * S,
        rUpperTop: 6.85 * S,
        upperH: 1.32 * S,
        rDrum: 6.25 * S,
        drumH: 2.35 * S,
        rDome: 5.95 * S,
        domeH: 6.5 * S * domeRatio,
        rCrown: 2.15 * S,
        obsH: 2.45 * S,
        spireH: 10.6 * S * domeRatio,
        rSpireBase: 0.92 * S,
        rSpireTop: 0.24 * S,
        airlockW: 4.15 * S,
        airlockH: 3.35 * S,
        airlockD: 3.55 * S
    });

    const matPlinth = makeMat('mat_hab_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.04 });
    const matHull = makeMat('mat_hab_hull', 'primary_surface', { color: pal.hull, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_hab_trim', 'secondary_trim', { color: pal.trim, roughness: 0.36, metalness: 0.46, hdrMetalness: 0.78 });
    const matMetal = makeMat('mat_hab_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matFoliage = makeMat('mat_hab_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.82, metalness: 0.02 });
    const matSolar = makeMat('mat_hab_solar', 'secondary_trim', { color: pal.solar, roughness: 0.18, metalness: 0.42, hdrMetalness: 0.74 });
    const matGlass = makeMat('mat_hab_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_hab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hab_plinth) matByName.mat_hab_plinth.color.set(p.plinth);
        if (matByName.mat_hab_hull) matByName.mat_hab_hull.color.set(p.hull);
        if (matByName.mat_hab_trim) matByName.mat_hab_trim.color.set(p.trim);
        if (matByName.mat_hab_metal) matByName.mat_hab_metal.color.set(p.metal);
        if (matByName.mat_hab_solar) matByName.mat_hab_solar.color.set(p.solar);
        if (matByName.mat_hab_glow) {
            matByName.mat_hab_glow.color.set(g);
            setDayEmissive(matByName.mat_hab_glow, g, 0.32);
            setNightEmissive(matByName.mat_hab_glow, g, 1.65);
        }
    });

    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rPlinthBot, 0], [L.rPlinthBot, L.plinthH * 0.55],
        [L.rPlinthTop, L.plinthH], [0, L.plinthH]
    ], 8);
    plinthGeo.rotateY(Math.PI / 8);
    const plinth = markNamedPart(makeMesh('habitat_plinth_base', plinthGeo, matPlinth));
    animGroup.add(plinth);

    const upperBaseY = L.plinthH - 0.04 * S;
    const upperGeo = makeLatheProfile([
        [0, 0], [L.rUpperBot, 0], [L.rUpperBot, L.upperH * 0.68],
        [L.rUpperTop, L.upperH], [0, L.upperH]
    ], 8);
    upperGeo.rotateY(Math.PI / 8);
    const upperPlinth = markNamedPart(makeMesh('habitat_plinth_upper', upperGeo, matTrim));
    upperPlinth.position.y = upperBaseY;
    animGroup.add(upperPlinth);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.15 * S, L.upperH + 0.72 * S, 1.85 * S, 0.08 * S, 1, 2.5, 0.78));
    for (let bi = 0; bi < 4; bi++) {
        const ang = Math.PI * 0.25 + bi * Math.PI * 0.5;
        const bMesh = makeMesh(`habitat_buttress_${bi + 1}`, buttressGeo, matHull);
        bMesh.position.set(Math.sin(ang) * (L.rUpperTop - 0.15 * S), upperBaseY + (L.upperH + 0.52 * S) * 0.5, Math.cos(ang) * (L.rUpperTop - 0.15 * S));
        bMesh.rotation.y = ang;
        animGroup.add(bMesh);
    }
    buttressGeo.dispose();

    const drumBaseY = upperBaseY + L.upperH - 0.04 * S;
    const drumGeo = makeLatheProfile([
        [0, 0], [L.rDrum, 0], [L.rDrum + 0.12 * S, L.drumH * 0.45],
        [L.rDrum, L.drumH], [0, L.drumH]
    ], 16);
    const drumMesh = markNamedPart(makeMesh('habitat_pressure_drum', drumGeo, matHull));
    drumMesh.position.y = drumBaseY;
    animGroup.add(drumMesh);

    const beltGeo = makeLatheProfile([
        [L.rDrum - 0.12 * S, 0], [L.rDrum + 0.24 * S, 0.06 * S],
        [L.rDrum + 0.24 * S, 0.34 * S], [L.rDrum - 0.12 * S, 0.40 * S],
        [L.rDrum - 0.12 * S, 0]
    ], 16);
    const drumBelt = makeMesh('habitat_equator_belt', beltGeo, matTrim);
    drumBelt.position.y = drumBaseY + L.drumH * 0.62;
    animGroup.add(drumBelt);

    const domeBaseY = drumBaseY + L.drumH - 0.06 * S;
    const domePts = [[0, 0], [L.rDome, 0]];
    for (let k = 1; k <= 10; k++) {
        const t = k / 10;
        const theta = t * (Math.PI * 0.44);
        const rx = Math.max(L.rCrown * 0.86, Math.cos(theta) * L.rDome);
        const ry = Math.sin(theta) * L.domeH;
        domePts.push([rx, ry]);
    }
    domePts.push([0, L.domeH * 0.99]);
    const domeGeo = makeLatheProfile(domePts, 16);
    const domeShell = markNamedPart(makeMesh('habitat_biodome_glass', domeGeo, matGlass, false));
    domeShell.position.y = domeBaseY;
    animGroup.add(domeShell);

    const evalDomeProfile = (t) => {
        const theta = t * (Math.PI * 0.44);
        const r = Math.max(L.rCrown * 0.88, Math.cos(theta) * L.rDome);
        const y = domeBaseY + Math.sin(theta) * L.domeH;
        return { r, y };
    };

    for (let ri = 0; ri < 8; ri++) {
        const ang = (ri / 8) * Math.PI * 2 + Math.PI / 8;
        const ribPts = [];
        for (let s = 0; s <= 7; s++) {
            const p = evalDomeProfile(s / 7);
            const rOff = p.r + 0.07 * S;
            ribPts.push([Math.sin(ang) * rOff, p.y, Math.cos(ang) * rOff]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.16 * S, 0.14 * S, 0.11 * S], 10, 6, { profile: 'rect', aspect: 1.35 });
        animGroup.add(makeMesh(`habitat_dome_rib_${ri + 1}`, ribGeo, matTrim));
    }

    for (const [li, frac] of [[1, 0.34], [2, 0.68]]) {
        const p = evalDomeProfile(frac);
        const ringGeo = makeLatheProfile([
            [p.r - 0.06 * S, -0.10 * S], [p.r + 0.16 * S, -0.07 * S],
            [p.r + 0.16 * S, 0.07 * S], [p.r - 0.06 * S, 0.10 * S],
            [p.r - 0.06 * S, -0.10 * S]
        ], 16);
        const ringMesh = makeMesh(`habitat_dome_lat_ring_${li}`, ringGeo, matMetal);
        ringMesh.position.y = p.y;
        animGroup.add(ringMesh);
    }

    const coreDeckGeo = makeLatheProfile([
        [0, 0], [L.rDome * 0.86, 0], [L.rDome * 0.82, 0.42 * S], [0, 0.42 * S]
    ], 12);
    const coreDeck = makeMesh('habitat_interior_deck', coreDeckGeo, matPlinth);
    coreDeck.position.y = domeBaseY - 0.02 * S;
    animGroup.add(coreDeck);

    const coreTowerH = L.domeH * 0.96;
    const coreTowerGeo = makeLatheProfile([
        [0, 0], [1.45 * S, 0], [1.18 * S, coreTowerH * 0.5],
        [1.32 * S, coreTowerH], [0, coreTowerH]
    ], 10);
    const coreTower = markNamedPart(makeMesh('habitat_interior_core', coreTowerGeo, matHull));
    coreTower.position.y = domeBaseY + 0.35 * S;
    animGroup.add(coreTower);

    for (const [gi, gyFrac] of [[1, 0.32], [2, 0.68]]) {
        const glowRingGeo = makeLatheProfile([
            [1.18 * S, -0.14 * S], [1.38 * S, -0.10 * S],
            [1.38 * S, 0.10 * S], [1.18 * S, 0.14 * S],
            [1.18 * S, -0.14 * S]
        ], 12);
        const gRing = makeMesh(`habitat_core_glow_ring_${gi}`, glowRingGeo, matGlow, false);
        gRing.position.y = domeBaseY + 0.35 * S + coreTowerH * gyFrac;
        animGroup.add(gRing);
    }

    const canopyGeo = makeSmoothBlob(1.15 * S, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15 });
    for (let fi = 0; fi < 4; fi++) {
        const fang = fi * Math.PI * 0.5 + 0.42;
        const fr = L.rDome * 0.52;
        const cluster = makeMesh(`habitat_hydro_canopy_${fi + 1}`, canopyGeo, matFoliage);
        cluster.position.set(Math.sin(fang) * fr, domeBaseY + 1.05 * S, Math.cos(fang) * fr);
        animGroup.add(cluster);
    }
    canopyGeo.dispose();

    const airlockZ = L.rDrum + L.airlockD * 0.32;
    const airlockTunnel = markNamedPart(makeMesh('habitat_airlock_bay', bakeConvexEdgeHighlight(makeRoundedBox(L.airlockW, L.airlockH, L.airlockD, 0.14 * S, 2, 2.5, 0.92)), matHull));
    airlockTunnel.position.set(0, upperBaseY + L.airlockH * 0.5 + 0.28 * S, airlockZ);
    animGroup.add(airlockTunnel);

    const airlockFrontZ = airlockZ + L.airlockD * 0.5;
    const blastDoor = markNamedPart(makeMesh('habitat_airlock_door', makeRecessedPanel(2.35 * S, 2.25 * S, 0.68 * S, 0.28 * S, 0.44 * S, 0.05 * S), matTrim));
    blastDoor.position.set(0, upperBaseY + 1.48 * S, airlockFrontZ + 0.08 * S);
    animGroup.add(blastDoor);

    const airlockCanopy = makeMesh('habitat_airlock_canopy', makeRoundedBox(L.airlockW + 0.35 * S, 0.26 * S, 1.35 * S, 0.06 * S, 1, 2.5), matTrim);
    airlockCanopy.position.set(0, upperBaseY + L.airlockH + 0.18 * S, airlockFrontZ + 0.52 * S);
    animGroup.add(airlockCanopy);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `airlock_canopy_strut_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.airlockW * 0.40), upperBaseY + 2.25 * S, airlockFrontZ - 0.06 * S],
            [sgn * (L.airlockW * 0.40), upperBaseY + L.airlockH + 0.12 * S, airlockFrontZ + 0.98 * S],
            0.09 * S, matMetal, { parent: animGroup, embed: 0.05 * S }
        );
    }

    const lintelLight = makeMesh('habitat_airlock_lintel_glow', makeRoundedBox(2.25 * S, 0.16 * S, 0.18 * S, 0.04 * S, 1, 2.5), matGlow, false);
    lintelLight.position.set(0, upperBaseY + 2.74 * S, airlockFrontZ + 0.24 * S);
    animGroup.add(lintelLight);

    const rampStep1 = makeMesh('habitat_entry_ramp_upper', makeRoundedBox(3.15 * S, 0.52 * S, 1.35 * S, 0.06 * S, 1, 2.5), matPlinth);
    rampStep1.position.set(0, L.plinthH + 0.22 * S, airlockFrontZ + 0.62 * S);
    const rampStep2 = makeMesh('habitat_entry_ramp_lower', makeRoundedBox(3.65 * S, 0.46 * S, 1.45 * S, 0.06 * S, 1, 2.5), matTrim);
    rampStep2.position.set(0, 0.23 * S, L.rPlinthTop + 0.42 * S);
    animGroup.add(rampStep1, rampStep2);

    const matPlaque = makeCanvasDecal('mat_hab_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(34, 42, 18, h - 84);
        ctx2d.fillStyle = '#F2F6FC';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HAB-01', 76, h * 0.42, w - 110);
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('BIO-SECTOR', 78, h * 0.72, w - 110);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('habitat_sector_plaque', airlockTunnel, matPlaque, [2.15 * S, 0.68 * S], { face: '+z', offsetUV: [0, 1.26 * S], surfaceOffset: 0.022 * S, parent: animGroup });

    const rearZ = -(L.rDrum + 1.05 * S);
    const scrubberBay = markNamedPart(makeMesh('habitat_rear_scrubber', makeRoundedBox(3.85 * S, 2.95 * S, 2.35 * S, 0.12 * S, 2, 2.5, 0.94), matTrim));
    scrubberBay.position.set(0, upperBaseY + 1.65 * S, rearZ);
    const scrubberLouvers = makeMesh('habitat_rear_louvers', makeRecessedPanel(2.65 * S, 1.85 * S, 0.45 * S, 0.22 * S, 0.28 * S, 0.04 * S), matHull);
    scrubberLouvers.position.set(0, upperBaseY + 1.72 * S, rearZ - 1.18 * S);
    scrubberLouvers.rotation.y = Math.PI;
    animGroup.add(scrubberBay, scrubberLouvers);

    const radPts = [[-0.55 * S, 0], [0.55 * S, 0], [0.35 * S, 3.65 * S], [-0.35 * S, 3.65 * S]];
    const radGeo = makeBeveledExtrude(radPts, 0.16 * S, 0.03 * S, { axis: 'x', cornerRadius: 0.04 * S });
    for (const sgn of [-1, 1]) {
        const radFin = makeMesh(`habitat_rear_radiator_${sgn > 0 ? 'l' : 'r'}`, radGeo, matMetal);
        radFin.position.set(sgn * 1.15 * S, upperBaseY + 2.85 * S, rearZ - 0.15 * S);
        animGroup.add(radFin);
        makeStrutBetween(
            `rear_exhaust_pipe_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 1.45 * S, upperBaseY + 2.55 * S, rearZ + 0.45 * S],
            [sgn * 1.15 * S, drumBaseY + L.drumH + 0.25 * S, -(L.rDrum - 0.45 * S)],
            0.16 * S, matTrim, { parent: animGroup, embed: 0.08 * S }
        );
    }
    radGeo.dispose();

    const crownBaseY = domeBaseY + L.domeH - 0.28 * S;
    const crownGeo = makeLatheProfile([
        [0, 0], [L.rCrown + 0.35 * S, 0], [L.rCrown + 0.18 * S, 0.72 * S],
        [L.rCrown - 0.08 * S, 1.05 * S], [0, 1.05 * S]
    ], 8);
    crownGeo.rotateY(Math.PI / 8);
    const crownRing = markNamedPart(makeMesh('habitat_crown_oculus', crownGeo, matTrim));
    crownRing.position.y = crownBaseY;
    animGroup.add(crownRing);

    const obsBaseY = crownBaseY + 0.96 * S;
    const obsGeo = makeLatheProfile([
        [0, 0], [L.rCrown * 0.88, 0], [L.rCrown * 0.94, L.obsH * 0.55],
        [L.rCrown * 0.72, L.obsH], [0, L.obsH]
    ], 8);
    obsGeo.rotateY(Math.PI / 8);
    const obsDeck = markNamedPart(makeMesh('habitat_observatory_deck', obsGeo, matHull));
    obsDeck.position.y = obsBaseY;
    animGroup.add(obsDeck);

    const slitGeo = makeRoundedBox(0.95 * S, 0.44 * S, 0.16 * S, 0.04 * S, 1, 2.5);
    for (let si = 0; si < 4; si++) {
        const ang = si * Math.PI * 0.5;
        const rSlit = L.rCrown * 0.86;
        const slit = makeMesh(`habitat_obs_window_${si + 1}`, slitGeo, matGlow, false);
        slit.position.set(Math.sin(ang) * rSlit, obsBaseY + L.obsH * 0.52, Math.cos(ang) * rSlit);
        slit.rotation.y = ang;
        animGroup.add(slit);
    }
    slitGeo.dispose();

    const spireBaseY = obsBaseY + L.obsH - 0.08 * S;
    const spireGeo = makeLatheProfile([
        [0, 0], [L.rSpireBase, 0], [L.rSpireBase * 0.72, L.spireH * 0.35],
        [L.rSpireTop * 1.45, L.spireH * 0.78], [L.rSpireTop, L.spireH], [0, L.spireH]
    ], 12);
    const spireMast = markNamedPart(makeMesh('habitat_comms_spire', spireGeo, matHull));
    spireMast.position.y = spireBaseY;
    animGroup.add(spireMast);

    const ribbonGeo = wrapRibbonOnSurface((_y, t) => L.rSpireBase * (1 - 0.68 * t) + 0.08 * S, spireBaseY + 0.85 * S, spireBaseY + L.spireH * 0.82, {
        turns: 2.0, samples: 28, thickness: 0.09 * S, width: 0.22 * S, embed: 0.02 * S
    });
    animGroup.add(markNamedPart(makeMesh('habitat_spire_conduit', ribbonGeo, matMetal)));
    ribbonGeo.dispose();

    for (const [ci, tH, rRing] of [[1, 0.38, 1.25 * S], [2, 0.72, 0.88 * S]]) {
        const colGeo = makeLatheProfile([
            [rRing - 0.22 * S, -0.10 * S], [rRing, -0.06 * S],
            [rRing, 0.06 * S], [rRing - 0.22 * S, 0.10 * S],
            [rRing - 0.22 * S, -0.10 * S]
        ], 12);
        const colMesh = makeMesh(`habitat_spire_ring_${ci}`, colGeo, matTrim);
        colMesh.position.y = spireBaseY + L.spireH * tH;
        animGroup.add(colMesh);
    }

    for (let st = 0; st < 4; st++) {
        const ang = st * Math.PI * 0.5 + Math.PI * 0.25;
        makeStrutBetween(
            `spire_brace_${st + 1}`,
            [Math.sin(ang) * (L.rCrown * 0.68), obsBaseY + L.obsH - 0.18 * S, Math.cos(ang) * (L.rCrown * 0.68)],
            [Math.sin(ang) * (L.rSpireBase * 0.58), spireBaseY + L.spireH * 0.38, Math.cos(ang) * (L.rSpireBase * 0.58)],
            0.08 * S, matTrim, { parent: animGroup, embed: 0.05 * S }
        );
    }

    const beaconTopY = spireBaseY + L.spireH;
    const beacon = markNamedPart(makeMesh('habitat_aviation_beacon', new THREE.SphereGeometry(0.38 * S, 10, 8), matGlow, false));
    beacon.position.set(0, beaconTopY + 0.24 * S, 0);
    animGroup.add(beacon);

    if (hasSolarAndComms) {
        const pylonX = L.rDrum + 1.05 * S;
        const solarPylon = markNamedPart(makeMesh('habitat_solar_pylon', makeRoundedBox(0.92 * S, 5.4 * S, 1.05 * S, 0.08 * S, 1, 2.5, 0.82), matTrim));
        solarPylon.position.set(pylonX, L.plinthH + 2.65 * S, -0.55 * S);
        animGroup.add(solarPylon);

        const wingFrameGeo = makeRoundedBox(4.2 * S, 0.14 * S, 2.15 * S, 0.04 * S, 1, 2.5);
        const wingCellGeo = makeRoundedBox(3.85 * S, 0.08 * S, 1.85 * S, 0.02 * S, 1, 2.5);
        for (const [wi, dz] of [[1, -1.25 * S], [2, 1.25 * S]]) {
            const wFrame = makeMesh(`habitat_solar_frame_${wi}`, wingFrameGeo, matMetal);
            wFrame.position.set(pylonX + 1.45 * S, L.plinthH + 5.25 * S, -0.55 * S + dz);
            wFrame.rotation.z = -0.34;
            const wCell = makeMesh(`habitat_solar_cells_${wi}`, wingCellGeo, matSolar);
            wCell.position.set(pylonX + 1.49 * S, L.plinthH + 5.33 * S, -0.55 * S + dz);
            wCell.rotation.z = -0.34;
            animGroup.add(wFrame, wCell);
        }
        wingFrameGeo.dispose();
        wingCellGeo.dispose();

        makeStrutBetween('solar_bridge_arm', [L.rDrum - 0.25 * S, drumBaseY + 1.45 * S, -0.55 * S], [pylonX, L.plinthH + 3.65 * S, -0.55 * S], 0.18 * S, matHull, { parent: animGroup, embed: 0.10 * S });

        const dishX = -(L.rDrum + 0.95 * S);
        const dishZ = 1.15 * S;
        const dishBase = markNamedPart(makeMesh('habitat_comms_pedestal', makeRoundedBox(1.25 * S, 4.2 * S, 1.25 * S, 0.08 * S, 1, 2.5, 0.80), matTrim));
        dishBase.position.set(dishX, L.plinthH + 2.05 * S, dishZ);
        animGroup.add(dishBase);

        const dishGeo = makeLatheProfile([
            [0, 0], [0.35 * S, 0.04 * S], [1.45 * S, 0.42 * S],
            [1.52 * S, 0.56 * S], [0.32 * S, 0.18 * S], [0, 0.14 * S]
        ], 14);
        const dishMesh = markNamedPart(makeMesh('habitat_comms_dish', dishGeo, matHull));
        dishMesh.position.set(dishX - 0.15 * S, L.plinthH + 4.45 * S, dishZ + 0.15 * S);
        dishMesh.rotation.set(0.68, -0.45, 0.35);
        animGroup.add(dishMesh);

        makeStrutBetween('comms_dish_feed', [dishX - 0.15 * S, L.plinthH + 4.45 * S, dishZ + 0.15 * S], [dishX - 0.72 * S, L.plinthH + 5.18 * S, dishZ + 0.72 * S], 0.07 * S, matMetal, { parent: animGroup, embed: 0.06 * S });

        const floodGeo = makeRoundedBox(0.56 * S, 0.95 * S, 0.56 * S, 0.06 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.22 * S, 8, 6);
        for (const [fi, fx, fz] of [[1, -0.63, 0.63], [2, 0.63, 0.63], [3, -0.63, -0.63], [4, 0.63, -0.63]]) {
            const post = makeMesh(`habitat_floodlight_${fi}`, floodGeo, matTrim);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.04 * S });
            animGroup.add(post);
            const lens = makeMesh(`habitat_flood_lens_${fi}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.55 * S, post.position.z);
            animGroup.add(lens);
        }
        floodGeo.dispose();
        lensGeo.dispose();
    }

    if (hasHydroponicRing) {
        const tankGeo = makeLatheProfile([
            [0, 0], [0.58 * S, 0.14 * S], [0.68 * S, 0.45 * S],
            [0.68 * S, 2.25 * S], [0.58 * S, 2.56 * S], [0, 2.70 * S]
        ], 10);
        const bollardGeo = makeRoundedBox(0.46 * S, 0.88 * S, 0.46 * S, 0.06 * S, 1, 2.5);
        for (const [ti, sx, sz] of [[1, -1, -1], [2, -1, 0.28], [3, 1, -0.82], [4, 1, 0.55]]) {
            const tx = sx * (L.rDrum + 0.65 * S);
            const tz = sz * 2.65 * S;
            const tank = makeMesh(`habitat_cryo_tank_${ti}`, tankGeo, matMetal);
            tank.position.set(tx, upperBaseY + L.upperH * 0.45, tz);
            animGroup.add(tank);
            makeStrutBetween(
                `cryo_tank_pipe_${ti}`,
                [tx, upperBaseY + L.upperH * 0.45 + 1.85 * S, tz],
                [sx * (L.rDrum - 0.15 * S), drumBaseY + 1.45 * S, tz],
                0.11 * S, matTrim, { parent: animGroup, embed: 0.08 * S }
            );
            const bol = makeMesh(`habitat_perimeter_bollard_${ti}`, bollardGeo, matHull);
            placeOnPlinth(bol, plinth, { xRatio: sx * 0.84, zRatio: sz * 0.42, margin: 0.45 * S, embed: 0.04 * S });
            animGroup.add(bol);
        }
        tankGeo.dispose();
        bollardGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinthTop + 1.15 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, beaconTopY + 0.65 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('pipe_port_rear', animGroup, [0, upperBaseY + 1.45 * S, rearZ - 1.32 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, upperPlinth, drumMesh, domeShell, airlockTunnel, scrubberBay], { name: 'col_habitat_dome_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([crownRing, obsDeck, spireMast], { name: 'col_habitat_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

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